import { useState } from 'react'
import { ChartLine, Shapes } from 'lucide-react'
import { Bench, Range, type Session } from './Bench'
import { readSettings, settingsPath } from './settings'
import { models } from './models'
import { Plot } from './Plot'
import { diagrams } from './Diagrams'

export function Numerical({ lab, reset, preset = '' }: Session) {
  const model = models[lab.id]
  const Diagram = diagrams[lab.id]
  const [defaults] = useState(() => readSettings(model, preset, !!Diagram && lab.id !== 'titration'))
  const [values, change] = useState(defaults.values)
  const [figure, show] = useState(!!Diagram && defaults.figure)
  const { metrics, explanation, chart } = model.compute(values)
  const inputs = model.controls.map(
    (c) =>
      c.label +
      ' = ' +
      ('options' in c ? c.options.find(([n]) => values[c.key] === n)![1] : values[c.key] + ' ' + c.unit),
  )
  const variables = model.controls.map(
    (c) => c.label + ('unit' in c && c.unit ? ' (' + c.unit + ')' : ''),
  )
  const controls = model.controls.map((c) => {
    const set = (n: number) => change((current) => ({ ...current, [c.key]: n }))
    return 'options' in c ? (
      <label key={c.key} className="field">
        {c.label}
        <select value={values[c.key]} onChange={(e) => set(Number(e.target.value))}>
          {c.options.map(([n, label]) => (
            <option key={n} value={n}>
              {label}
            </option>
          ))}
        </select>
      </label>
    ) : (
      <Range key={c.key} control={c} value={values[c.key]} set={set} />
    )
  })
  const rows = [
    ['Series', chart.x, chart.y, ...variables],
    ...chart.series.flatMap((s) =>
      s.points.map(([x, y]) => [s.name, x, y, ...model.controls.map((c) => values[c.key])]),
    ),
  ]
  return (
    <Bench
      lab={lab}
      reset={reset}
      controls={controls}
      metrics={metrics}
      rule={model.rule}
      explanation={explanation}
      inputs={inputs}
      rows={rows}
      settings={settingsPath(lab.id, model, values, figure)}
      toolbar={
        Diagram && (
          <div className="switcher" role="group" aria-label="Lab view">
            <button aria-pressed={figure} onClick={() => show(true)}>
              <Shapes size={16} />
              Diagram
            </button>
            <button aria-pressed={!figure} onClick={() => show(false)}>
              <ChartLine size={16} />
              Graph
            </button>
          </div>
        )
      }
    >
      {figure && Diagram ? <Diagram {...values} /> : <Plot chart={chart} />}
    </Bench>
  )
}
