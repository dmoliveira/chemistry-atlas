import { LessonLab } from './LessonLab'
import { PlanMarker, PlanNav } from './PlanNav'
import { repo } from '../content/chapters'
import { inWords } from '../content/inWords'
import { glossary } from '../content/glossary'
import { useEffect, useState, useRef } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Headphones,
  Pause,
  Play,
  Square,
} from 'lucide-react'
import { byId, lessons, serial, type Reading } from '../content/course'
import { films } from '../content/films'
import { labById } from '../content/labs'
import { add, complete, today } from '../study/records'
import { useStudy } from '../study/Study'
import { Crumbs, Next, Note, ReadingList, Save, Share } from './Common'
import { Quiz, Recall } from './Questions'

function Listen({ lesson: l }: { lesson: Reading }) {
  const [phase, change] = useState<'ready' | 'speaking' | 'paused' | 'unavailable'>('ready')
  const player = useRef<SpeechSynthesisUtterance | null>(null)
  function stop() {
    if (player.current) {
      player.current.onend = player.current.onerror = null
      player.current = null
      window.speechSynthesis.cancel()
    }
  }
  useEffect(() => stop, [])
  function play() {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      change('unavailable')
      return
    }
    const synth = window.speechSynthesis
    if (phase === 'speaking') {
      synth.pause()
      change('paused')
      return
    }
    if (phase === 'paused') {
      synth.resume()
      change('speaking')
      return
    }
    const chunks = [l.title + '. ' + l.ask, ...l.idea.split('\n\n'), ...l.worked, l.connection]
    function speak(i: number) {
      if (i === chunks.length) {
        change('ready')
        player.current = null
        return
      }
      const a = new SpeechSynthesisUtterance(
        chunks[i]
          .normalize('NFKC')
          .replaceAll('Δ', ' delta ')
          .replaceAll('→', ' yields ')
          .replaceAll('×', ' times ')
          .replaceAll('−', ' minus '),
      )
      player.current = a
      a.lang = 'en-GB'
      a.rate = 0.96
      a.onend = () => speak(i + 1)
      a.onerror = () => {
        change('unavailable')
        player.current = null
      }
      synth.speak(a)
    }
    try {
      change('speaking')
      speak(0)
    } catch {
      change('unavailable')
    }
  }
  const film = films.find((f) => f.lesson === l.id)
  return phase === 'unavailable' ? (
    <small role="status">
      Device speech unavailable. <a href={film ? '#/film/' + film.id : '#/films'}>Open recorded audio</a>
    </small>
  ) : (
    <div className="listen">
      <button
        className="text-link"
        onClick={play}
        title="Read the explanation and worked example using your browser’s voice"
      >
        {phase === 'speaking' ? (
          <>
            <Pause size={17} /> Pause
          </>
        ) : phase === 'paused' ? (
          <>
            <Play size={17} /> Resume
          </>
        ) : (
          <>
            <Headphones size={18} /> Listen
          </>
        )}
      </button>
      {phase !== 'ready' && (
        <button
          className="iconbutton"
          aria-label="Stop narration"
          onClick={() => {
            stop()
            change('ready')
          }}
        >
          <Square size={14} />
        </button>
      )}
    </div>
  )
}
export default function Reader({ lesson: l }: { lesson: Reading }) {
  const { data, update, notify } = useStudy()
  const [size, enlarge] = useState(false)
  const done = data.done.includes(l.id)
  const chapter = l.chapter
  const key = 'lesson/' + l.id
  const prev = lessons[lessons.indexOf(l) - 1]
  const film = films.find((f) => f.lesson === l.id)
  const lab = labById.get(l.lab)!
  useEffect(() => {
    update((d) => ({ ...d, last: l.id, days: add(d.days, today()) }))
  }, [l.id, update])
  return (
    <div className="inner page reader">
      <Crumbs
        items={[
          ['Curriculum', 'curriculum'],
          [chapter.title, 'chapter/' + chapter.id],
          ['Lesson ' + l.position],
        ]}
      />
      <div className="split">
        <article className={size ? 'large-type' : ''}>
          <header className="reading-title">
            <PlanMarker page={key} />
            <div className="label">
              {chapter.level} · {serial(chapter.index)}.{serial(l.position)}
            </div>
            <h1>{l.title}</h1>
            <div className="article-tools">
              <Listen lesson={l} />
              <span className="divider" />
              <button
                className="font-size"
                aria-pressed={size}
                title="Larger text"
                aria-label="Larger text"
                onClick={() => enlarge(!size)}
              >
                Aa
              </button>
              <div className="grow" />
              <Save item={key} full />
              <Share print />
            </div>
          </header>
          <div className="prose">
            <h2>{l.ask}</h2>
            {l.idea.split('\n\n').map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="formula">
              {l.rule}
              <details className="rule-words">
                <summary>Read this rule in words</summary>
                <p>{inWords[l.id]}</p>
              </details>
            </div>
            <h2>Worked example</h2>
            <ol className="steps">
              {l.worked.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
            <div className="aside-note">
              <span className="label">In engineering & computing</span>
              <p>{l.connection}</p>
            </div>
          </div>
          <section className="inset-links">
            <LessonLab lab={lab} />
            {film && (
              <a href={'#/film/' + film.id}>
                <img src={'./films/' + film.id + '.jpg'} width={96} height={54} alt="" loading="lazy" />
                <span className="grow">
                  <small>Film & audio · 1 min</small>
                  <strong>{film.title}</strong>
                </span>
                <ArrowRight size={19} />
              </a>
            )}
          </section>
          <section className="exercises">
            <h2>Check your understanding</h2>
            {l.checks.map((q, i) => (
              <Quiz key={i} index={i + 1} q={q} record={l.id + '/' + i} />
            ))}
          </section>
          <Recall front={l.recall[0]} back={l.recall[1]} />
          <div className="finish">
            <button
              className={'btn ' + (done ? 'completed' : '')}
              aria-pressed={done}
              onClick={() => {
                update((d) => complete(d, l.id))
                notify(done ? 'Lesson reopened' : 'Lesson complete · Added to review')
              }}
            >
              {done ? (
                <>
                  <CheckCircle2 size={20} /> Completed
                </>
              ) : (
                <>
                  <Check size={19} /> Mark as complete
                </>
              )}
            </button>
            <small>
              {done ? (
                <>
                  Ready for <a href="#/review">spaced review</a>. Select again to reopen.
                </>
              ) : (
                'Add this lesson to your spaced review queue.'
              )}
            </small>
          </div>
          <PlanNav page={key}>
            <Next lesson={l} />
            {prev && (
              <a className="text-link previous" href={'#/lesson/' + prev.id}>
                <ArrowLeft size={16} /> {prev.title}
              </a>
            )}
          </PlanNav>
        </article>
        <aside className="stack reader-side">
          <section className="chapter-index">
            <div className={'tile-art ' + chapter.color}>
              <img src={chapter.art} alt="" />
            </div>
            <div>
              <a href={'#/chapter/' + chapter.id} className="label">
                Chapter {serial(chapter.index)} <ChevronRight size={15} />
              </a>
              <h3>
                <a href={'#/chapter/' + chapter.id}>{chapter.title}</a>
              </h3>
              <nav aria-label="Chapter lessons">
                {chapter.lessons.map(({ id }) => (
                  <a key={id} href={'#/lesson/' + id} aria-current={l.id === id ? 'page' : undefined}>
                    {data.done.includes(id) ? (
                      <CheckCircle2 className="solved" size={16} aria-label="Completed" />
                    ) : (
                      <Circle size={13} />
                    )}
                    {byId.get(id)!.title}
                  </a>
                ))}
              </nav>
            </div>
          </section>
          <Note item={key} />
          <section className="panel">
            <span className="label">Key term</span>
            <h3>{glossary[l.id][0]}</h3>
            <p>{glossary[l.id][1]}</p>
            <a href="#/reference" className="text-link">
              Open glossary <ArrowRight size={15} />
            </a>
          </section>
          <ReadingList chapter={chapter} />
          <a
            className="text-link"
            href={
              repo +
              '/discussions/new?category=q-a&title=' +
              encodeURIComponent('Question about ' + l.title)
            }
            target="_blank"
            rel="noreferrer"
          >
            Ask about this lesson on GitHub <ArrowRight size={16} />
          </a>
        </aside>
      </div>
    </div>
  )
}
