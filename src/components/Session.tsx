import { useEffect, useMemo, useRef, useState, useLayoutEffect } from 'react'
import { ArrowDown, ArrowRight, BookOpenCheck, Check, NotebookPen, RotateCcw } from 'lucide-react'
import type { Session } from '../content/sessions/types'
import { displayAnswer, solveStep } from '../study/records'
import { useStudy } from '../study/Study'
import { shuffle } from '../study/shuffle'
import { Quiz } from './Questions'
import './session.css'

export function jumpTo(id: string) {
  const section = document.getElementById(id)
  section?.focus({ preventScroll: true })
  section?.scrollIntoView({ block: 'start' })
}

export function LessonGuide({ goal, further }: { goal: string; further: boolean }) {
  useEffect(() => {
    const q = new URLSearchParams(location.hash.split('?')[1])
    if (q.get('case') === '1') jumpTo('case')
    else if (q.get('problem') === '1') jumpTo('problem')
    else if (q.get('further') === '1') jumpTo('further')
  }, [])
  const parts = [
    ['method', 'Method'],
    ['example', 'Example'],
    ['comparison', 'Compare'],
    ['experiment', 'Experiment'],
    ['checks', 'Questions'],
    ['case', 'Case study'],
    ['problem', 'Problem'],
    ...(further ? [['further', 'Go further']] : []),
  ]
  return (
    <div className="lesson-guide">
      <p>
        <BookOpenCheck size={18} />
        {goal}
      </p>
      <nav aria-label="Jump within the lesson">
        {parts.map(([id, title]) => (
          <button key={id} onClick={() => jumpTo(id)}>
            {title}
            <ArrowDown size={14} />
          </button>
        ))}
      </nav>
    </div>
  )
}

export function Comparison({ example }: { example: Session['comparison'] }) {
  return (
    <section className="comparison" id="comparison" tabIndex={-1}>
      <h2>{example.title}</h2>
      <p>{example.setup}</p>
      <table aria-label={example.title}>
        <thead>
          <tr>
            {example.columns.map((label) => (
              <th scope="col" key={label}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {example.rows.map(([name, left, right]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{left}</td>
              <td>{right}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>{example.conclusion}</p>
    </section>
  )
}

export function ExperimentPrompt({ experiment }: { experiment: Session['experiment'] }) {
  return (
    <div className="experiment-prompt">
      <p>{experiment.prompt}</p>
      <details>
        <summary>Check your prediction</summary>
        <p>{experiment.expected}</p>
      </details>
    </div>
  )
}

function TaskSummary({ task }: { task: Session['investigation']['steps'][number] }) {
  return (
    <div className="task-summary">
      <strong>{task.q.prompt}</strong>
      <p>
        {displayAnswer(task.q)} · {task.q.why}
      </p>
    </div>
  )
}

export function Investigation({ id, study }: { id: string; study: Session['investigation'] }) {
  const { data, update } = useStudy()
  const saved = data.investigations[id] ?? 0
  const [step, move] = useState<0 | 1 | 2 | null>(null)
  const [passed, mark] = useState(false)
  const prompt = useRef<HTMLDivElement>(null)
  const active = step === 0 || step === 1 ? study.steps[step] : undefined
  const paper = useMemo(
    () => study.steps.map(({ q }) => (q.kind === 'choice' ? { ...q, options: shuffle(q.options) } : q)),
    [study],
  )
  useLayoutEffect(() => {
    if (step !== null) prompt.current?.focus()
  }, [step])
  function begin(next: 0 | 1 | 2) {
    mark(false)
    move(next)
  }
  return (
    <section className="lesson-case" id="case" tabIndex={-1} aria-labelledby="case-title">
      <div className="label">Case study</div>
      <h2 id="case-title">{study.title}</h2>
      <p>{study.brief}</p>
      <div className="paper-case">
        <ol>
          {paper.map((q) => (
            <li key={q.prompt}>
              {q.prompt}
              {q.kind === 'choice' ? (
                <ul>
                  {q.options.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              ) : (
                ' (' + q.unit + ')'
              )}
            </li>
          ))}
          <li>{study.reflection}</li>
        </ol>
      </div>
      <div className="case-work" ref={prompt} tabIndex={-1}>
        {step === null && (
          <div className="actions">
            <button className="btn compact" onClick={() => begin(saved)}>
              {saved === 0 ? 'Start case' : saved === 1 ? 'Continue case' : 'Review case'}{' '}
              <ArrowRight size={17} />
            </button>
            <small>
              {saved === 2
                ? 'Both tasks solved'
                : saved === 1
                  ? 'One task solved'
                  : 'Two tasks and a question to explain'}
            </small>
          </div>
        )}
        {step === 1 && (
          <details className="case-recap">
            <summary>Review the first result</summary>
            <TaskSummary task={study.steps[0]} />
          </details>
        )}
        {active && (
          <>
            <Quiz
              key={step}
              label="Task"
              index={step === 0 ? 1 : 2}
              q={active.q}
              hint={active.hint}
              onGrade={() => {
                update((d) => solveStep(d, id, step === 0 ? 1 : 2))
                mark(true)
              }}
            />
            {passed && (
              <button className="btn compact case-forward" onClick={() => begin(step === 0 ? 1 : 2)}>
                {step === 0 ? 'Next task' : 'Explain your result'} <ArrowRight size={17} />
              </button>
            )}
          </>
        )}
        {step === 2 && (
          <>
            <details className="case-recap">
              <summary>Review both results</summary>
              {study.steps.map((t) => (
                <TaskSummary key={t.q.prompt} task={t} />
              ))}
            </details>
            <div className="case-reflection">
              <strong>
                <Check size={18} /> Both tasks solved
              </strong>
              <p>{study.reflection}</p>
              <button className="text-link" onClick={() => jumpTo('note-lesson/' + id)}>
                <NotebookPen size={16} /> Write in my notes
              </button>
              <details>
                <summary>Compare with a worked response</summary>
                <p>{study.answer}</p>
              </details>
            </div>
            <button className="text-link" onClick={() => begin(0)}>
              <RotateCcw size={16} />
              Try the case again
            </button>
          </>
        )}
      </div>
    </section>
  )
}
