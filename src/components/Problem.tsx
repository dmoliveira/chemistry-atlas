import type { Problem as Exercise } from '../content/tutorials/types'
import './problem.css'

export function Problem({ exercise }: { exercise: Exercise }) {
  return (
    <>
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
    </>
  )
}
