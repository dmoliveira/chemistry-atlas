import { useId, useState, type ReactNode } from 'react'
import { Copy, Download, Link2, NotebookPen, RotateCcw } from 'lucide-react'
import type { Lab } from '../content/labs'
import { useStudy } from '../study/Study'
import { today } from '../study/records'
import { download, csv, type Rows } from '../study/export'
import { clamp, fmt, type Metric, type Slider } from './model'
export type Session = { lab: Lab; reset: () => void; preset?: string }

export function Range({
  control: c,
  value,
  set,
}: {
  control: Slider
  value: number
  set: (n: number) => void
}) {
  const id = useId()
  const [draft, edit] = useState<string | null>(null)
  const { min, max, step, label, unit } = c
  function accept() {
    if (draft === null) return
    const x = Number(draft)
    if (draft.trim() && Number.isFinite(x))
      set(Number(clamp(min + Math.round((x - min) / step) * step, min, max).toPrecision(12)))
    edit(null)
  }
  return (
    <div className="range-field">
      <div>
        <label htmlFor={id}>
          {label}
          {unit && <small>{unit}</small>}
        </label>
        <input
          type="number"
          aria-label={label + ' value'}
          min={min}
          max={max}
          step={step}
          value={draft ?? value}
          onChange={(e) => edit(e.currentTarget.value)}
          onBlur={accept}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.currentTarget.blur()
            if (e.key === 'Escape') edit(null)
          }}
        />
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        aria-valuetext={value + ' ' + unit}
        value={value}
        onChange={(e) => {
          edit(null)
          set(Number(e.currentTarget.value))
        }}
      />
      <div aria-hidden="true">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}
export function Bench({
  lab,
  reset,
  children,
  controls,
  metrics,
  rule,
  explanation,
  inputs,
  rows,
  toolbar,
  settings,
}: Session & {
  children: ReactNode
  controls: ReactNode
  metrics: Metric[]
  rule: string
  explanation: ReactNode
  inputs: string[]
  rows?: Rows
  toolbar?: ReactNode
  settings?: string
}) {
  const { data, update, notify } = useStudy()
  const item = 'lab/' + lab.id
  const [sharing, share] = useState(false)
  const link = settings ? new URL(settings, new URL('./', location.href)).href : ''
  function record() {
    const values = metrics
      .map(
        ([label, v, u]) => label + ' = ' + (typeof v === 'number' ? fmt(v, 6) : v) + (u ? ' ' + u : ''),
      )
      .join(' · ')
    const text = [data.notes[item], [today(), ...inputs].join(' · ') + '\n' + values]
      .filter(Boolean)
      .join('\n\n')
    if (text.length > 8000) {
      notify('Note full. Export or shorten it before saving another result.')
      return
    }
    update((d) => ({ ...d, notes: { ...d.notes, [item]: text } }))
    notify('Observation added to lab notes')
  }
  return (
    <div className="bench">
      <div className="experiment">
        <div className="stage">
          {children}
          {toolbar && <div className="scene-tools">{toolbar}</div>}
        </div>
        <div className="readings" aria-live="polite" aria-atomic="true">
          {metrics.map(([name, value, unit]) => (
            <div key={name + unit}>
              <small>{name}</small>
              <strong>
                {typeof value === 'number' ? fmt(value) : value} {unit && <span>{unit}</span>}
              </strong>
            </div>
          ))}
        </div>
      </div>
      <section className="controls">
        <div className="title-row">
          <h2>Controls</h2>
          <button className="text-link" onClick={reset}>
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
        {controls}
      </section>
      <div className="bench-actions">
        <div className="actions">
          <button className="btn secondary compact" disabled={metrics.length === 0} onClick={record}>
            <NotebookPen size={16} />
            Record result
          </button>
          {link && (
            <button className="text-link" aria-expanded={sharing} onClick={() => share(!sharing)}>
              <Link2 size={16} /> Share settings
            </button>
          )}
          {rows && rows.length > 1 && (
            <button
              className="text-link"
              onClick={() =>
                download(csv(rows), 'chemistry-' + lab.id + '.csv', 'text/csv;charset=utf-8')
              }
            >
              <Download size={16} />
              Export CSV
            </button>
          )}
        </div>
        <small>
          Results are appended to <a href="#/notes">your notebook</a>.
        </small>
      </div>
      {sharing && (
        <div className="share-settings">
          <label className="field">
            Experiment link
            <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} />
          </label>
          <button
            className="btn compact secondary"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(link)
                notify('Experiment link copied')
              } catch {
                window.prompt('Copy the experiment link', link)
              }
            }}
          >
            <Copy size={16} /> Copy link
          </button>
          <small>Includes the model settings and view. Your notes and progress stay private.</small>
        </div>
      )}
      <section className="model-notes">
        <span className="label">How to read the model</span>
        <div className="rule">{rule}</div>
        <div className="interpretation">{explanation}</div>
        <p>
          <strong>Assumptions.</strong> {lab.model}
        </p>
      </section>
    </div>
  )
}
