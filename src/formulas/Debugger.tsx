import { Check, ChevronDown, CodeXml, Lightbulb, Play, RotateCcw } from 'lucide-react'
import { useRef, useState } from 'react'
import { add, today } from '../study/records'
import { useStudy } from '../study/Study'
import type { Topic } from '../content/workshops'
import { maximumLength } from './expression'
import { exercises } from './exercises'
import { checkFormula, firstTrials } from './check'
import './debugger.css'

const display = (value: number) => String(Number(value.toPrecision(6))).replaceAll('-', '−')
type Report = ReturnType<typeof checkFormula> & { input: string }

export default function Debugger({ id }: { id: Topic }) {
  const { data, update } = useStudy()
  const exercise = exercises[id]
  const complete = data.debugged.includes(id)
  const [open, expand] = useState(
    () => new URLSearchParams(location.hash.split('?')[1]).get('debug') === '1',
  )
  const [input, edit] = useState(exercise.starter)
  const [report, record] = useState<Report>()
  const [error, warn] = useState('')
  const [tried, attempt] = useState(false)
  const [reveal, keepExtra] = useState(false)
  const [session, restart] = useState(0)
  const field = useRef<HTMLTextAreaElement>(null)
  const names = Object.keys(exercise.inputs)
  const firstMiss = report?.rows.find((row) => !row.pass)
  const changed = report && report.input !== input
  const total = reveal ? exercise.trials.length : firstTrials
  function change(text: string) {
    warn('')
    edit(text)
  }
  function insert(part: string) {
    const node = field.current!
    const start = node.selectionStart,
      end = node.selectionEnd
    const text = input.slice(0, start) + part + input.slice(end)
    if (text.length > maximumLength) {
      warn('Use at most ' + maximumLength + ' characters.')
      return
    }
    change(text)
    node.focus()
    requestAnimationFrame(() => node.setSelectionRange(start + part.length, start + part.length))
  }
  function run() {
    attempt(true)
    let result: Report
    try {
      result = { ...checkFormula(exercise, input, reveal), input }
    } catch (err) {
      warn((err as Error).message)
      record(undefined)
      return
    }
    warn('')
    if (result.rows.length > firstTrials) keepExtra(true)
    record(result)
    if (result.solved)
      update((d) => ({ ...d, debugged: add(d.debugged, id), days: add(d.days, today()) }))
  }
  function reset() {
    change(exercise.starter)
    record(undefined)
    keepExtra(false)
    attempt(false)
    restart((n) => n + 1)
    field.current?.focus()
  }
  return (
    <section className="debug" aria-label="Formula exercise">
      <h2>
        <button
          aria-expanded={open}
          aria-controls="debug-panel"
          className="debug-toggle"
          onClick={() => expand(!open)}
        >
          <span className="debug-icon">
            <CodeXml size={23} />
          </span>
          <span className="grow">
            <span className="label">Debug a formula</span>
            {exercise.title}
          </span>
          {complete && (
            <span className="debug-done">
              <Check size={16} />
              {report?.solved && !changed ? 'Passed' : 'Passed before'}
            </span>
          )}
          <ChevronDown size={20} />
        </button>
      </h2>
      <div id="debug-panel" hidden={!open}>
        <p>{exercise.goal}</p>
        <p className="debug-guide" id="debug-guide">
          Run the starting formula, find a failing case and edit the calculation. Pass the first three
          tests to try two new inputs.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            run()
          }}
          autoComplete="off"
        >
          <div className="debug-vars">
            {Object.entries(exercise.inputs).map(([name, meaning]) => (
              <button
                key={name}
                type="button"
                aria-label={'Insert ' + name + ' ' + meaning}
                onClick={() => insert(name)}
              >
                <code>{name}</code> {meaning}
              </button>
            ))}
          </div>
          <label htmlFor="expression">
            Your formula{exercise.unit && <span> · result in {exercise.unit}</span>}
          </label>
          <div className="debug-editor">
            <textarea
              ref={field}
              id="expression"
              rows={2}
              maxLength={maximumLength}
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              aria-describedby="debug-guide debug-message"
              aria-invalid={!!error}
              value={input}
              onChange={(e) => change(e.currentTarget.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault()
                  run()
                }
              }}
            />
            <div className="debug-keys">
              {['+', '-', '*', '/', '^', '(', ')'].map((op) => (
                <button key={op} type="button" onClick={() => insert(op)} aria-label={'Insert ' + op}>
                  {op}
                </button>
              ))}
            </div>
          </div>
          <details className="debug-syntax">
            <summary>How to enter a formula</summary>
            <p>
              Type the calculation or tap an input name to insert it. Use <code>2 * x</code> to double x
              and <code>x^2</code> to square it. Parentheses group terms. Use a decimal point and omit
              units and the equals sign.
            </p>
            <p>
              Use <code>abs(x)</code> for absolute value, <code>sqrt(x)</code> for square root,{' '}
              <code>ln(x)</code> for natural log and <code>log10(x)</code> for base-ten log.{' '}
              <code>acos(x)</code> gives radians. <code>pi</code> is π.
            </p>
            <p>
              Press Enter to run or Shift + Enter for a new line. Results within 0.01% of the target pass,
              with an absolute allowance of at least 0.0000001 for values close to zero.
            </p>
          </details>
          <div className="actions">
            <button className="btn compact" type="submit">
              <Play size={15} />
              Run tests
            </button>
            <button className="text-link" type="button" onClick={reset}>
              <RotateCcw size={15} />
              Start over
            </button>
          </div>
        </form>
        <div
          className={
            'debug-message' + (error ? ' invalid' : report?.solved && !changed ? ' success' : '')
          }
          id="debug-message"
          role="status"
          aria-atomic="true"
        >
          {error ||
            (report ? (
              <>
                <strong>
                  {changed ? 'Previous run · ' : ''}
                  {report.passed} of {total} passed
                </strong>{' '}
                {changed
                  ? 'Run again to check your changes.'
                  : report.solved
                    ? 'Both new cases passed. Explain why the formula works.'
                    : firstMiss && (
                        <>
                          Check case {report.rows.indexOf(firstMiss) + 1}.{' '}
                          {firstMiss.error ?? firstMiss.clue}
                        </>
                      )}
              </>
            ) : (
              'Compare each result with the expected value.'
            ))}
        </div>
        <table className="debug-results">
          <caption>
            {reveal ? 'All five cases' : 'Starting cases'}
            {exercise.unit ? ' · ' + exercise.unit : ''}
          </caption>
          <thead>
            <tr>
              <th scope="col">Inputs</th>
              <th scope="col">Expected</th>
              <th scope="col">{changed ? 'Last run' : 'Result'}</th>
            </tr>
          </thead>
          <tbody>
            {exercise.trials.slice(0, total).map((row, index) => {
              const finding = report?.rows[index]
              return (
                <tr key={index} className={index === firstTrials ? 'extra' : ''}>
                  <th scope="row">
                    <strong>
                      {index + 1}
                      {index >= firstTrials ? ' · New' : ''}
                    </strong>
                    {names.map((key, i) => (
                      <span key={key}>
                        {key}={display(row.values[i])}
                      </span>
                    ))}
                  </th>
                  <td>{display(row.target)}</td>
                  <td>
                    {finding ? (
                      <>
                        <span>{finding.value !== undefined ? display(finding.value) : 'Undefined'}</span>
                        <strong className={finding.pass ? 'ok' : 'miss'}>
                          {finding.pass ? 'Pass' : 'Check'}
                        </strong>
                      </>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <div className="debug-help" key={session}>
          {report?.solved && !changed ? (
            <p>
              <strong>Try another case.</strong> {exercise.extend}
            </p>
          ) : (
            <details>
              <summary>
                <Lightbulb size={16} /> Get a hint
              </summary>
              <p>{exercise.hint}</p>
            </details>
          )}
          {tried && (
            <details>
              <summary>See one solution and why it works</summary>
              <code>{exercise.solution}</code>
              <p>{exercise.why}</p>
            </details>
          )}
        </div>
        <small>Only a pass is saved. Copy your formula to your notes if you want to keep it.</small>
      </div>
    </section>
  )
}
