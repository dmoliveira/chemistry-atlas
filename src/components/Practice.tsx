import { useState } from 'react'
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react'
import { byId, course, lessons, type Reading } from '../content/course'
import type { Question } from '../content/schema'
import { drill, drillChapters } from '../study/drills'
import { useStudy } from '../study/Study'
import { StudyTabs } from './Notebook'
import { Crumbs, LessonLink, Meter } from './Common'
import { Quiz, shuffle } from './Questions'

type Problem = { lesson: Reading; q: Question; record?: string }
export function Practice() {
  const { data } = useStudy()
  const [chapter, select] = useState('all')
  const [mode, setMode] = useState('quiz')
  const [deck, set] = useState<Problem[]>([])
  const [score, record] = useState<number[]>([])
  const [i, at] = useState(0)
  const [grade, mark] = useState<number | null>(null)
  function begin() {
    const all = chapter === 'all'
    const selected = lessons.filter((l) => all || l.chapter.id === chapter)
    const pool = selected.flatMap((lesson) =>
      lesson.checks.map((q, qIndex) => ({ q, lesson, record: lesson.id + '/' + qIndex })),
    )
    const questions: Problem[] = []
    if (mode === 'drill') {
      const ids = shuffle(drillChapters)
      // Draw without replacement even in single-topic sets.
      for (const first of shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 6)) {
        const topic = all ? ids[questions.length] : chapter
        let draw = 0
        const q = drill(topic, () => (draw++ === 0 ? first / 9 : Math.random()))
        if (!questions.some((p) => p.q.prompt === q.q.prompt)) questions.push(q)
      }
      for (let n = 0; n < 9 && questions.length < 6; n++) {
        const q = drill(all ? ids[questions.length] : chapter, () => ((n % 9) + 0.5) / 9)
        if (!questions.some((p) => p.q.prompt === q.q.prompt)) questions.push(q)
      }
    } else {
      const ordered = shuffle(pool).sort(
        (a, b) => Number(data.checks.includes(a.record)) - Number(data.checks.includes(b.record)),
      )
      questions.push(...ordered.slice(0, 6))
    }
    set(questions)
    record([])
    at(0)
    mark(null)
  }
  const current = deck[i]
  const mistakes = [...new Set(deck.filter((_, n) => score[n] !== 2).map((p) => p.lesson.id))]
  return (
    <div className="inner page study-page">
      <Crumbs items={[['Practice room']]} />
      <h1>Practice room</h1>
      <StudyTabs active="practice" />
      <div className="practice-wrap">
        {!deck.length ? (
          <div className="panel">
            <h2>Build a six-question set</h2>
            <p>
              Use lesson questions to fill gaps in your progress, or practise a calculation with new
              numbers each time.
            </p>
            <label className="field">
              Chapter
              <select value={chapter} onChange={(e) => select(e.target.value)}>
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
              <button className="text-link" onClick={() => set([])}>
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
              <button className="text-link" onClick={() => set([])}>
                Change topic
              </button>
            </div>
          </section>
        )}
        <p className="fine">
          Correct answers to lesson questions are saved in My progress. Numerical drills are for practice
          and leave lesson scores unchanged. Finish this set before leaving to see the summary.
        </p>
      </div>
    </div>
  )
}
