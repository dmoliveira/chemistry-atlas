import { useState, useId, useMemo } from 'react'
import { Check, CheckCircle2, CircleHelp, RotateCcw } from 'lucide-react'
import type { Question } from '../content/schema'
import { add, isCorrect, today } from '../study/records'
import { useStudy } from '../study/Study'
import { Hint } from './Common'

export function shuffle<T>(data: readonly T[]) {
  const a = [...data]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function Quiz({
  q,
  record,
  index,
  onGrade,
}: {
  q: Question
  record?: string
  index: number
  onGrade?: (firstTry: boolean) => void
}) {
  const { data, update } = useStudy()
  const id = useId()
  const [answer, set] = useState('')
  const [status, show] = useState<'idle' | 'correct' | 'wrong' | 'reveal'>('idle')
  const [attempted, mark] = useState(false)
  const options = useMemo(() => (q.kind === 'choice' ? shuffle(q.options) : []), [q])
  const right = status === 'correct'
  function select(x: string) {
    set(x)
    show('idle')
  }
  function grade() {
    const pass = isCorrect(q, answer)
    if (pass) {
      if (record) update((d) => ({ ...d, checks: add(d.checks, record), days: add(d.days, today()) }))
      onGrade?.(!attempted)
    }
    show(pass ? 'correct' : 'wrong')
    mark(true)
  }
  return (
    <form
      className="quiz"
      onSubmit={(e) => {
        e.preventDefault()
        if (answer.trim() && !right) grade()
      }}
    >
      <div className="title-row">
        <span className="label">Question {index}</span>
        {record && data.checks.includes(record) && (
          <span className="solved">
            <CheckCircle2 size={15} /> Solved
          </span>
        )}
      </div>
      <fieldset disabled={right}>
        <legend>{q.prompt}</legend>
        {q.kind === 'choice' ? (
          options.map((option, i) => (
            <label key={option} className={'option ' + (answer === option ? 'selected' : '')}>
              <input
                type="radio"
                name={id}
                value={option}
                checked={answer === option}
                onChange={() => select(option)}
              />
              <span>{String.fromCharCode(65 + i)}</span>
              {option}
            </label>
          ))
        ) : (
          <>
            <label className="number-answer">
              <input
                type="text"
                inputMode="text"
                autoComplete="off"
                aria-label="Your numerical answer"
                placeholder="Enter a number"
                value={answer}
                onChange={(e) => select(e.target.value)}
              />
              {q.unit && <strong>{q.unit}</strong>}
            </label>
            {q.tolerance > 0 && (
              <small>
                Accepted within ±{q.tolerance} {q.unit}. Scientific notation such as 1e-4 works.
              </small>
            )}
          </>
        )}
      </fieldset>
      {status !== 'reveal' && !right && (
        <div className="actions">
          <button type="submit" className="btn compact" disabled={!answer.trim()}>
            Check answer
          </button>
          {status === 'wrong' && (
            <button type="button" className="text-link" onClick={() => show('reveal')}>
              Show solution
            </button>
          )}
        </div>
      )}
      <div aria-live="polite">
        {status === 'wrong' && (
          <div className="feedback incorrect">
            <CircleHelp size={19} /> Try again.{' '}
            {q.kind === 'numeric'
              ? 'Check the sign, units and decimal point. Enter the number only.'
              : 'Revisit the rule above and compare the alternatives.'}
          </div>
        )}
        {(right || status === 'reveal') && (
          <div className={'feedback ' + (right ? 'good' : 'neutral')}>
            <strong>
              {right ? (
                <>
                  <Check size={18} /> Correct
                </>
              ) : (
                'Solution'
              )}{' '}
              · {q.correct} {q.kind === 'numeric' && q.unit}
            </strong>
            <p>{q.why}</p>
            <button type="button" className="text-link" onClick={() => select('')}>
              <RotateCcw size={15} /> Try again
            </button>
          </div>
        )}
      </div>
    </form>
  )
}

export function Recall({ front, back }: { front: string; back: string }) {
  return (
    <div className="panel">
      <span className="label">Recall without looking</span>
      <h3>{front}</h3>
      <Hint>{back}</Hint>
    </div>
  )
}
