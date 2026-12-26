import { loadReading } from '../content/load'
import { use, useState, useRef, useEffect } from 'react'
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react'
import { byId, course } from '../content/catalogue'
import { inWords } from '../content/inWords'
import { questionSet, retrySet, suggestedTopic, type Problem } from '../study/practice'
import { recordAttempt, retries } from '../study/records'
import { drawSet, focusedSet, readSet, setPath, skillsFor } from '../study/drills'
import { Worksheet } from './Worksheet'
import { useStudy } from '../study/Study'
import { StudyTabs } from './Notebook'
import { Crumbs, LessonLink, Meter } from './Common'
import { Quiz } from './Questions'

export default function Practice() {
  const { data, update } = useStudy()
  const queue = retries(data)
  const params = new URLSearchParams(location.hash.split('?')[1])
  const [shared] = useState(() => readSet(params.toString()))
  const topics = new Set(shared?.map(({ lesson }) => lesson.chapter.id))
  const skills = new Set(shared?.map(({ lesson }) => lesson.id))
  const chosen = course.find((c) => c.id === params.get('chapter'))?.id
  const lesson = byId.get(params.get('lesson') ?? '')
  const scope = lesson ? [lesson.id + '/0', lesson.id + '/1'] : undefined
  const drill = lesson?.drill && !params.has('retry')
  const [chapter, select] = useState(
    shared
      ? topics.size === 1
        ? shared[0].lesson.chapter.id
        : 'all'
      : (lesson?.chapter.id ?? chosen ?? suggestedTopic(data)),
  )
  const [mode, setMode] = useState(shared || chosen || drill ? 'drill' : 'quiz')
  const [skill, focus] = useState(
    shared ? (skills.size === 1 ? shared[0].lesson.id : 'all') : drill ? lesson.id : 'all',
  )
  const [deck, set] = useState<Problem[]>(
    () => shared ?? (params.get('retry') === '1' ? retrySet(data, scope) : []),
  )
  const region = useRef<HTMLDivElement>(null)
  const [score, record] = useState<number[]>([])
  const [i, at] = useState(0)
  const [grade, mark] = useState<number | null>(null)
  useEffect(() => {
    if (deck.length) region.current?.focus()
  }, [i, deck])
  function end() {
    if (!shared && params.has('retry')) location.hash = '#/practice'
    else if (shared) location.hash = '#/practice' + (chapter === 'all' ? '' : '?chapter=' + chapter)
    else set([])
  }
  function begin() {
    if (mode === 'drill') {
      location.hash = setPath(drawSet(chapter, skill))
      return
    }
    start(questionSet(data, chapter))
  }
  function start(problems: Problem[]) {
    set(problems)
    record([])
    at(0)
    mark(null)
  }
  const current = deck[i]
  const reading = current?.record ? use(loadReading(current.lesson.id)) : undefined
  const roundRetries = retrySet(
    data,
    deck.flatMap((p, n) => (p.record && score[n] !== 2 ? [p.record] : [])),
  )
  const mistakes = [...new Set(deck.filter((_, n) => score[n] !== 2).map((p) => p.lesson.id))]
  return (
    <div className={'inner page study-page' + (shared ? ' numerical-practice' : '')}>
      <Crumbs items={[['Practice room']]} />
      <h1>Practice room</h1>
      <StudyTabs active="practice" />
      <div className="practice-wrap" ref={region} tabIndex={-1}>
        {!deck.length ? (
          <>
            {queue.length > 0 && (
              <div className="practice-retry">
                <span className="label">
                  <RotateCcw size={16} /> Independent practice
                </span>
                <h2>
                  {queue.length} {queue.length === 1 ? 'question' : 'questions'} to revisit
                </h2>
                <p>
                  These needed a hint, another attempt or a skip. Answer on the first try without help to
                  clear each one. Your earlier work stays credited.
                </p>
                <button className="btn compact" onClick={() => start(retrySet(data))}>
                  Retry {Math.min(6, queue.length)} {queue.length === 1 ? 'question' : 'questions'}{' '}
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
            <div className="panel">
              <h2>Build a six-question set</h2>
              {params.has('set') && !shared && (
                <p role="alert">
                  This practice link is incomplete or unsupported. Choose a new set below.
                </p>
              )}
              <p>
                {mode === 'drill'
                  ? 'Calculate with new values. Share or print your set without affecting lesson scores.'
                  : chapter === 'studied'
                    ? 'Interleave questions from lessons you have completed.'
                    : chapter === 'all'
                      ? 'This mixes every level, from your first particle count to advanced simulations.'
                      : 'Start in lesson order. Revisit difficult questions first, then move on to new ones.'}
              </p>
              <label className="field">
                Chapter
                <select
                  value={chapter}
                  onChange={(e) => {
                    select(e.target.value)
                    focus('all')
                  }}
                >
                  {mode === 'quiz' && data.done.length >= 3 && (
                    <option value="studied">Mix completed lessons</option>
                  )}
                  <option value="all">Mix all chapters</option>
                  {course.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.index} · {c.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                Question type
                <select
                  value={mode}
                  onChange={(e) => {
                    if (chapter === 'studied') select(suggestedTopic(data))
                    setMode(e.target.value)
                  }}
                >
                  <option value="quiz">Lesson questions · unsolved first</option>
                  <option value="drill">Numerical drills · fresh numbers</option>
                </select>
              </label>
              {mode === 'drill' && chapter !== 'all' && (
                <label className="field">
                  Calculation skill
                  <select value={skill} onChange={(e) => focus(e.target.value)}>
                    <option value="all">Mix all three skills</option>
                    {skillsFor(chapter).map((l) => (
                      <option value={l.id} key={l.id}>
                        {l.title}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <button className="btn" onClick={begin}>
                Begin practice <ArrowRight size={17} />
              </button>
            </div>
            <a className="practice-guidance text-link" href="#/checkpoints">
              Unsure which chapter to choose? Try a checkpoint <ArrowRight size={16} />
            </a>
          </>
        ) : current ? (
          <section>
            <div className="title-row">
              <span className="label">{current.lesson.chapter.title}</span>{' '}
              <small>
                {i + 1} of {deck.length}
              </small>
            </div>
            <Meter n={i + (grade !== null ? 1 : 0)} total={deck.length} name="Questions practised" />
            <Quiz
              key={i}
              q={current.q ?? reading!.checks[current.index]}
              hint={current.q ? inWords[current.lesson.id] : reading!.hints[current.index]}
              record={current.record}
              index={i + 1}
              onGrade={(first) => mark((g) => g ?? (first ? 2 : 1))}
            />
            <div className="actions">
              <button
                className={'btn ' + (grade === null ? 'secondary' : '')}
                onClick={() => {
                  if (grade === null && current.record)
                    update((d) => recordAttempt(d, current.record!, 'missed'))
                  record([...score, grade ?? 0])
                  mark(null)
                  at(i + 1)
                }}
              >
                {grade === null
                  ? 'Skip question'
                  : i + 1 === deck.length
                    ? 'View results'
                    : 'Next question'}{' '}
                <ArrowRight size={16} />
              </button>
              <button className="text-link" onClick={end}>
                End practice
              </button>
            </div>
          </section>
        ) : (
          <section className="panel">
            <div className="label">
              <CheckCircle2 size={17} /> Practice complete
            </div>
            <h2>
              {score.filter((s) => s === 2).length} of {deck.length} right on the first try
            </h2>
            <p>
              {score.filter((s) => s === 1).length} solved with help · {score.filter((s) => !s).length}{' '}
              skipped
            </p>
            {mistakes.length > 0 && (
              <>
                <h3>Revisit these ideas</h3>
                {mistakes.map((id) => (
                  <LessonLink key={id} lesson={byId.get(id)!} detail />
                ))}
              </>
            )}
            <div className="actions">
              {mistakes.length > 0 &&
                (shared ? (
                  <button
                    className="btn"
                    onClick={() => {
                      location.hash = setPath(focusedSet(shared, score))
                    }}
                  >
                    Practise missed skills <ArrowRight size={17} />
                  </button>
                ) : (
                  roundRetries.length > 0 && (
                    <button className="btn" onClick={() => start(roundRetries)}>
                      Retry missed questions <ArrowRight size={17} />
                    </button>
                  )
                ))}
              <button className={'btn' + (mistakes.length ? ' secondary' : '')} onClick={begin}>
                <RotateCcw size={17} /> New set
              </button>
              <button className="text-link" onClick={end}>
                Change topic
              </button>
            </div>
          </section>
        )}
        {shared && <Worksheet deck={shared} />}
        <p className="fine">
          Each lesson check saves your latest result on this device. Numerical drills leave your record
          unchanged. Finish the set before leaving to see the summary.
        </p>
      </div>
    </div>
  )
}
