import { mathsTitles } from '../content/maths'
import { forLesson } from '../maths/links'
import { Comparison, Investigation, LessonGuide, jumpTo } from './Session'
import { Problem } from './Problem'
import { Further } from './Further'
import type { Passage } from '../content/tutorials/types'
import { WorkshopLink } from './WorkshopLink'
import { Listen } from './Listen'
import { LessonLab } from './LessonLab'
import { PlanMarker, PlanNav } from './PlanNav'
import { repo } from '../content/chapters'
import { inWords } from '../content/inWords'
import { glossary } from '../content/glossary'
import { lazy, Suspense, use, useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Compass,
  Lightbulb,
  NotebookPen,
  RotateCcw,
} from 'lucide-react'
import type { Reading } from '../content/course'
import { byId, lessons, serial } from '../content/catalogue'
import { loadReading } from '../content/load'
import { films } from '../content/films'
import { labById } from '../content/labs'
import { add, complete, today } from '../study/records'
import { useStudy } from '../study/Study'
import { Crumbs, Next, Note, ReadingList, Save, Share } from './Common'
import { Quiz, Recall } from './Questions'

const MathsTool = lazy(() => import('../maths/Tool'))
function MathsHelp({ id }: { id: string }) {
  const topic = forLesson.get(id)
  const [opened, activate] = useState(false)
  if (!topic) return null
  return (
    <details
      className="rule-words maths-help"
      onToggle={(e) => {
        if (e.currentTarget.open) activate(true)
      }}
    >
      <summary>Maths help · {mathsTitles[topic]}</summary>
      {opened && (
        <Suspense fallback={<p role="status">Opening the diagram…</p>}>
          <MathsTool topic={topic} inline />
        </Suspense>
      )}
    </details>
  )
}
function Explanation({ passage, id }: { passage: Passage; id?: string }) {
  return (
    <section id={id} tabIndex={id ? -1 : undefined}>
      <h2>{passage.heading}</h2>
      {passage.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </section>
  )
}

function Example({ lesson }: { lesson: Reading }) {
  const steps = lesson.worked
  const [shown, show] = useState(1)
  const complete = shown === steps.length
  return (
    <section id="example" tabIndex={-1} className="worked" aria-label="Worked example">
      <div className="title-row">
        <h2>Worked example</h2>
        <button className="text-link" onClick={() => show(complete ? 1 : steps.length)}>
          {complete ? (
            <>
              <RotateCcw size={15} /> Step by step
            </>
          ) : (
            'Show all steps'
          )}
        </button>
      </div>
      <ol className="steps" aria-live="polite" aria-relevant="additions text">
        {steps.map((p, i) => (
          <li key={p} className={i >= shown ? 'pending' : ''}>
            {i === steps.length - 1 && (
              <div className="reasoning">
                <span className="label">
                  <Lightbulb size={16} /> Think it through
                </span>
                {lesson.pause}
              </div>
            )}
            <span className="step-text">{p}</span>
          </li>
        ))}
      </ol>
      <div className="example-controls">
        <button className="text-link" onClick={() => show(complete ? 1 : shown + 1)}>
          {complete ? (
            <>
              <RotateCcw size={15} /> Work it through again
            </>
          ) : (
            <>
              {shown === steps.length - 1 ? 'Reveal final step' : 'Next step'} <ArrowRight size={16} />
            </>
          )}
        </button>
        <small>
          Step {shown} of {steps.length}
        </small>
      </div>
    </section>
  )
}

function CheckSummary({ lesson }: { lesson: Reading }) {
  const { data } = useStudy()
  const checks = lesson.checks.map((_, index) => lesson.id + '/' + index)
  const solved = checks.filter((key) => data.checks.includes(key)).length
  const pending = checks.filter(
    (key) => data.attempts[key] && data.attempts[key].result !== 'independent',
  )
  const independent = checks.filter((key) => data.attempts[key]?.result === 'independent').length
  const drill = byId.get(lesson.id)?.drill
  if (!pending.length && !solved) return null
  return (
    <div className="check-summary">
      <span role="status">
        <strong>
          {solved} of {checks.length} solved
        </strong>
        {independent > 0 && ' · ' + independent + ' independently'}
      </span>
      {pending.length > 0 ? (
        <a className="text-link" href={'#/practice?retry=1&lesson=' + lesson.id}>
          <RotateCcw size={15} />
          Retry {pending.length === 1
            ? 'question ' + (checks.indexOf(pending[0]) + 1)
            : 'both questions'}{' '}
          without help
        </a>
      ) : drill && solved === checks.length ? (
        <a className="text-link" href={'#/practice?lesson=' + lesson.id}>
          Practise with new numbers <ArrowRight size={16} />
        </a>
      ) : independent === checks.length ? (
        <span>Explain the idea from memory below.</span>
      ) : null}
    </div>
  )
}

export default function Reader({ id }: { id: string }) {
  const l = use(loadReading(id))
  const { data, update, notify } = useStudy()
  const [size, enlarge] = useState(false)
  const done = data.done.includes(l.id)
  const chapter = l.chapter
  const session = l.session
  const key = 'lesson/' + l.id
  const revisit = l.revisit ? byId.get(l.revisit) : undefined
  const prev = lessons[lessons.findIndex((item) => item.id === l.id) - 1]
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
          <LessonGuide goal={session.goal} further={!!l.further} />
          {revisit && (
            <div className="brush-up">
              <Compass size={17} />
              <span>
                Need a refresher? <a href={'#/lesson/' + revisit.id}>{revisit.title}</a>
              </span>
            </div>
          )}
          <div className="prose">
            <h2>{l.ask}</h2>
            {l.idea.split('\n\n').map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Explanation passage={{ heading: session.heading, paragraphs: session.explanation }} />
            <Explanation passage={l.tutorial.concept} />
            <div className="formula">
              {l.rule}
              <details className="rule-words">
                <summary>Read this rule in words</summary>
                <p>{inWords[l.id]}</p>
              </details>
              <MathsHelp id={l.id} />
            </div>
            <Explanation passage={l.tutorial.method} id="method" />
            <Example lesson={l} />
            <Comparison example={session.comparison} />
            <div className="aside-note">
              <span className="label">In engineering & computing</span>
              <p>{l.connection}</p>
            </div>
          </div>
          <section className="lesson-experiment" id="experiment" tabIndex={-1}>
            <h2>Test a prediction</h2>
            <p>{session.experiment.prompt}</p>
            <div className="inset-links">
              <LessonLab lab={lab} experiment={session.experiment} />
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
            </div>
            <details>
              <summary>Check your prediction</summary>
              <p>{session.experiment.expected}</p>
            </details>
          </section>
          <section className="exercises" id="checks" tabIndex={-1}>
            <h2>Check your understanding</h2>
            {l.checks.map((q, i) => (
              <Quiz key={i} index={i + 1} q={q} record={l.id + '/' + i} hint={l.hints[i]} />
            ))}
            <CheckSummary lesson={l} />
          </section>
          <Investigation id={l.id} study={session.investigation} />
          <section className="study-problem" id="problem" tabIndex={-1}>
            <h2>{l.tutorial.problem.title}</h2>
            <Problem exercise={l.tutorial.problem} />
            <button className="text-link" onClick={() => jumpTo('note-' + key)}>
              <NotebookPen size={16} /> Write in my notes
            </button>
          </section>
          {l.further && <Further id={l.id} study={l.further} />}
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
            <Next id={l.id} />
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
          <WorkshopLink chapter={chapter.id} />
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
