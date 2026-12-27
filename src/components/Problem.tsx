import { NotebookPen } from 'lucide-react'
import type { Problem as Exercise } from '../content/tutorials/types'
import './problem.css'

export function Problem({ exercise, onWrite }: { exercise: Exercise; onWrite?: () => void }) {
  return (
    <section
      className="study-problem"
      id={onWrite ? 'problem' : undefined}
      tabIndex={onWrite ? -1 : undefined}
    >
      <h2>{exercise.title}</h2>
      <p>{exercise.setup}</p>
      <details className="starting-point">
        <summary>Get a hint</summary>
        <p>{exercise.hint}</p>
      </details>
      <ol>
        {exercise.parts.map(([question, solution], i) => (
          <li key={question}>
            <p>{question}</p>
            <details>
              <summary>Solution for part {i + 1}</summary>
              <p>{solution}</p>
            </details>
          </li>
        ))}
      </ol>
      {onWrite && (
        <button className="text-link" onClick={onWrite}>
          <NotebookPen size={16} /> Write in my notes
        </button>
      )}
    </section>
  )
}
