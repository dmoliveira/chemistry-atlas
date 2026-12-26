import { useState, useRef, useEffect } from 'react'
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react'
import { byId, course, lessons, type Reading } from '../content/course'
import type { Question } from '../content/schema'
import { drawSet, readSet, setPath, skillsFor } from '../study/drills'
import { shuffle } from '../study/shuffle'
import { Worksheet } from './Worksheet'
import { useStudy } from '../study/Study'
import { StudyTabs } from './Notebook'
import { Crumbs, LessonLink, Meter } from './Common'
import { Quiz } from './Questions'

type Problem = { lesson: Reading; q: Question; record?: string }
export default function Practice() {
  const { data } = useStudy()
  const params = new URLSearchParams(location.hash.split('?')[1])
  const [shared] = useState(() => readSet(params.toString()))
  const topics = new Set(shared?.map(({ lesson }) => lesson.chapter.id))
  const skills = new Set(shared?.map(({ lesson }) => lesson.id))
  const chosen = course.find((c) => c.id === params.get('chapter'))?.id
  const [chapter, select] = useState(
    shared ? (topics.size === 1 ? shared[0].lesson.chapter.id : 'all') : (chosen ?? 'all'),
  )
  const [mode, setMode] = useState(shared || chosen ? 'drill' : 'quiz')
  const [skill, focus] = useState(shared && skills.size === 1 ? shared[0].lesson.id : 'all')
  const [deck, set] = useState<Problem[]>(shared ?? [])
  const region = useRef<HTMLDivElement>(null)
  const [score, record] = useState<number[]>([])
  const [i, at] = useState(0)
  const [grade, mark] = useState<number | null>(null)
  useEffect(() => {
    if (deck.length) region.current?.focus()
  }, [i, deck])
  function end() {
    if (shared) location.hash = '#/practice' + (chapter === 'all' ? '' : '?chapter=' + chapter)
    else set([])
  }
  function begin() {
    if (mode === 'drill') {
      location.hash = setPath(drawSet(chapter, skill))
      return
    }
    const all = chapter === 'all'
    const selected = lessons.filter((l) => all || l.chapter.id === chapter)
    const pool = selected.flatMap((lesson) =>
      lesson.checks.map((q, qIndex) => ({ q, lesson, record: lesson.id + '/' + qIndex })),
    )
    const ordered = shuffle(pool).sort(
      (a, b) => Number(data.checks.includes(a.record)) - Number(data.checks.includes(b.record)),
    )
    set(ordered.slice(0, 6))
    record([])
    at(0)
    mark(null)
  }
  const current = deck[i]
  const mistakes = [...new Set(deck.filter((_, n) => score[n] !== 2).map((p) => p.lesson.id))]
  return (
    <div className={'inner page study-page' + (shared ? ' numerical-practice' : '')}>
      <Crumbs items={[['Practice room']]} />
      <h1>Practice room</h1>
      <StudyTabs active="practice" />
      <div className="practice-wrap" ref={region} tabIndex={-1}>
        {!deck.length ? (
          <div className="panel">
            <h2>Build a six-question set</h2>
            {params.has('set') && !shared && (
              <p role="alert">This practice link is incomplete or unsupported. Choose a new set below.</p>
            )}
            <p>
              Use lesson questions to fill gaps in your progress, or practise with fresh numbers.
              Numerical sets can be shared and printed.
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
              <select value={mode} onChange={(e) => setMode(e.target.value)}>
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
              q={current.q}
              record={current.record}
              index={i + 1}
              onGrade={(first) => mark((g) => g ?? (first ? 2 : 1))}
            />
            <div className="actions">
              <button
                className={'btn ' + (grade === null ? 'secondary' : '')}
                onClick={() => {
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
              {score.filter((s) => s === 1).length} solved on retry · {score.filter((s) => !s).length}{' '}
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
              <button className="btn" onClick={begin}>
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
          Correct answers to lesson questions are saved in My progress. Numerical drills are for practice
          and leave lesson scores unchanged. Finish this set before leaving to see the summary.
        </p>
      </div>
    </div>
  )
}
