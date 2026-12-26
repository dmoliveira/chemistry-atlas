import { useState } from 'react'
import { ArrowRight, Minus, Plus, RotateCcw } from 'lucide-react'
import { type MathsId } from '../content/maths'
import { concepts, pretty } from './concepts'
import { Sketch } from './Sketch'
import './tool.css'

export default function Tool({ topic, inline = false }: { topic: MathsId; inline?: boolean }) {
  const c = concepts[topic]
  const [step, move] = useState(c.start)
  const x = c.ticks[step]
  const reading = pretty(x) + (c.unit === '°' ? '°' : c.unit ? ' ' + c.unit : '')
  const final = c.ticks.length - 1
  return (
    <div className={'maths-tool' + (inline ? ' embedded' : '')}>
      <div className="maths-prompt">
        <p>{c.idea}</p>
        <span className="label">Predict before you move</span>
        <p>{c.prompt}</p>
      </div>
      <div className="maths-board">
        <div className="maths-plot">
          <Sketch topic={topic} x={x} />
          <div className="maths-result" aria-live="polite" aria-atomic="true">
            {c.rule(x)}
          </div>
        </div>
        <div className="maths-readout">
          <strong>
            {c.label} <b>{reading}</b>
          </strong>
          <button type="button" className="text-link" onClick={() => move(c.start)}>
            <RotateCcw size={14} />
            Reset
          </button>
        </div>
        <div className="maths-steps">
          <button
            type="button"
            disabled={step === 0}
            className="circle"
            onClick={() => move(step - 1)}
            aria-label={'Decrease ' + c.label}
          >
            <Minus size={15} />
          </button>
          <input
            type="range"
            min={0}
            max={final}
            step={1}
            value={step}
            aria-label={c.label}
            aria-valuetext={reading}
            onChange={(e) => move(e.currentTarget.valueAsNumber)}
          />
          <button
            type="button"
            disabled={step === final}
            className="circle"
            onClick={() => move(step + 1)}
            aria-label={'Increase ' + c.label}
          >
            <Plus size={15} />
          </button>
        </div>
      </div>
      <div className="maths-notice">
        <details>
          <summary>What to notice</summary>
          <p>{c.notice}</p>
        </details>
        {inline && (
          <a className="text-link" href={'#/maths/' + topic}>
            Try three maths problems <ArrowRight size={16} />
          </a>
        )}
      </div>
    </div>
  )
}
