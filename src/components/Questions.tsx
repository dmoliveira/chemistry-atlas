import { useState, useId, useMemo } from 'react'
import { Check, CheckCircle2, CircleHelp, Lightbulb, RotateCcw } from 'lucide-react'
import type { Question } from '../content/schema'
import { displayAnswer, isCorrect, numericValue, recordAttempt } from '../study/records'
import { useStudy } from '../study/Study'
import { shuffle } from '../study/shuffle'
import { Hint } from './Common'

export function Quiz({
  q,
  record,
  hint,
  index,
  onGrade,
  label,
  onMiss,
}: {
  q: Question
  record?: string
  hint?: string
  index?: number
  onMiss?: () => void
  label?: string
  onGrade?: (firstTry: boolean) => void
}) {
  const { data, update } = useStudy()
  const id = useId()
  const [answer, set] = useState('')
  const [status, show] = useState<'idle' | 'correct' | 'wrong' | 'reveal'>('idle')
  const [attempted, mark] = useState(false)
  const [helped, hintShown] = useState(false)
  const [solved, finish] = useState(false)
  const [formatError, invalid] = useState(false)
  const options = useMemo(() => (q.kind === 'choice' ? shuffle(q.options) : []), [q])
  const right = status === 'correct'
  function select(x: string) {
    invalid(false)
    set(x)
    show('idle')
  }
  function grade() {
    if (q.kind === 'numeric' && numericValue(answer) === null) {
      invalid(true)
      return
    }
    const pass = isCorrect(q, answer)
    const first = !attempted && !helped
    if (record && !solved)
      update((d) => recordAttempt(d, record, pass ? (first ? 'independent' : 'assisted') : 'missed'))
    if (pass) {
      finish(true)
      onGrade?.(first)
    } else {
      hintShown(true)
      if (!solved && !attempted) onMiss?.()
    }
    show(pass ? 'correct' : 'wrong')
    mark(true)
  }
  let diagnosis = ''
  if (status === 'wrong' && q.kind === 'numeric') {
    const value = numericValue(answer)!
    if (value * q.correct < 0) diagnosis = 'Your sign points in the opposite direction.'
    else if (value && q.correct) {
      const ratio = Math.log10(value / q.correct)
      if (Math.abs(ratio) > 0.9 && Math.abs(ratio - Math.round(ratio)) < 1e-6)
        diagnosis = 'The digits match at another power of ten. Check your unit conversions.'
    }
  }
  return (
    <form
      className="quiz"
      onSubmit={(e) => {
        e.preventDefault()
        if (answer.trim() && !right && status !== 'reveal') grade()
      }}
    >
      {index !== undefined && (
        <div className="title-row">
          <span className="label">
            {label ?? 'Question'} {index}
          </span>
          {record && data.checks.includes(record) && (
            <span className="solved">
              <CheckCircle2 size={15} /> Solved
            </span>
          )}
        </div>
      )}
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
                aria-label={label ? label + ' ' + index + ' answer' : 'Your numerical answer'}
                aria-invalid={formatError}
                aria-describedby={formatError ? id + '-format' : undefined}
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
          {hint && !helped && (
            <button type="button" className="text-link" onClick={() => hintShown(true)}>
              <Lightbulb size={16} /> Hint
            </button>
          )}
          {status === 'wrong' && (
            <button type="button" className="text-link" onClick={() => show('reveal')}>
              Show solution
            </button>
          )}
        </div>
      )}
      <div aria-live="polite">
        {formatError && (
          <div className="feedback incorrect" id={id + '-format'}>
            Enter just the number, without the unit or commas. Try 0.0001, 1e-4 or 1 × 10⁻⁴. This entry
            won’t count as an attempt.
          </div>
        )}
        {helped && (status === 'wrong' || status === 'idle') && (hint || status === 'wrong') && (
          <div className={'feedback ' + (status === 'wrong' ? 'incorrect' : 'neutral')}>
            <strong>
              <CircleHelp size={17} /> {status === 'wrong' ? 'Try again' : 'Hint'}
            </strong>
            {diagnosis && <p>{diagnosis}</p>}
            <p>{hint ?? 'Review the calculation, or reveal the solution and try once more.'}</p>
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
              · {displayAnswer(q)}
            </strong>
            <p>{q.why}</p>
            {right && record && data.attempts[record]?.result === 'assisted' && (
              <p className="retry-message">Solved with help. This question stays in your retry queue.</p>
            )}
            {(!right || !onGrade) && (
              <button type="button" className="text-link" onClick={() => select('')}>
                <RotateCcw size={15} /> Try again
              </button>
            )}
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
