import { useEffect, useLayoutEffect, useRef, useState, useMemo } from 'react'
import { ArrowLeft, ArrowUp, ArrowRight, ArrowDown, Pause, Play, RotateCcw } from 'lucide-react'
import { Bench, Range, type Session } from './Bench'
import { angle, cell, cells, distance, molecules } from './spatial'
import { createRenderer, height, palette, pick, width, type Camera, type Projected } from './render'
import { clamp, fmt, range, type Metric } from './model'
import './spatial.css'

const initial = (crystal: boolean): Camera => ({
  yaw: crystal ? -0.56 : 0.34,
  pitch: crystal ? -0.36 : -0.25,
  zoom: 1,
  solid: false,
  labels: !crystal,
})
export function Spatial(props: Session) {
  const crystal = props.lab.id === 'lattice'
  const [index, select] = useState(0)
  const [cam, setCamera] = useState(() => initial(crystal))
  const [turning, turn] = useState(false)
  const [selected, mark] = useState<number[]>([])
  const structure = molecules[index]
  const unit = useMemo(() => cell(crystal ? index : 0), [index, crystal])
  const { sites, edges } = crystal ? unit : structure
  const canvas = useRef<HTMLCanvasElement>(null)
  const renderer = useRef<ReturnType<typeof createRenderer> | null>(null)
  const projected = useRef<Projected[]>([])
  const drag = useRef<{ x: number; y: number; travel: number } | null>(null)
  const name = crystal ? unit.name : structure.name
  function rotate(x: number, y: number) {
    setCamera((previous) => ({ ...previous, yaw: previous.yaw + x, pitch: previous.pitch + y }))
  }
  function choose(i: number) {
    if (i < 0) return
    mark((old) => (old.includes(i) ? old.filter((v) => v !== i) : old.length === 3 ? [i] : [...old, i]))
    turn(false)
  }
  useLayoutEffect(() => {
    renderer.current ??= createRenderer(canvas.current!)
    projected.current = renderer.current(sites, edges, cam, selected)
  }, [cam, edges, sites, selected])
  useEffect(() => {
    if (!turning) return
    let id = 0,
      prev = performance.now()
    const loop = (now: number) => {
      if (now - prev >= 34) {
        rotate(0.00054 * Math.min(now - prev, 80), 0)
        prev = now
      }
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [turning])
  function home() {
    turn(false)
    setCamera(initial(crystal))
    mark([])
  }
  const coords = selected.map((i) => sites[i].at)
  const length = coords.length >= 2 ? fmt(distance(coords[0], coords[1])) + (crystal ? ' a' : ' Å') : null
  const measured = coords.length === 3 ? fmt(angle(coords[0], coords[1], coords[2])) + '°' : null
  const measurement = selected.length
    ? [
        selected.map((i) => sites[i].label + ' ' + (i + 1)).join(' → '),
        length && '1–2 = ' + length,
        measured && '1–2–3 = ' + measured,
      ]
        .filter(Boolean)
        .join(' · ')
    : ''
  const metrics: Metric[] = crystal
    ? [
        ['Cell', unit.code],
        ['Atoms per cell', unit.atoms],
        ['Nearest neighbours', unit.neighbours],
      ]
    : [
        ['Shape', structure.shape],
        ['Bond angle', structure.angle],
        ['Net dipole', structure.polar],
      ]
  return (
    <Bench
      {...props}
      metrics={metrics}
      inputs={measurement ? [name, measurement] : [name]}
      rows={[
        [
          'Site',
          'Type',
          ...['x', 'y', 'z'].map((c) => c + (crystal ? ' / a' : ' (Å)')),
          ...(crystal ? ['Cell share'] : []),
        ],
        ...sites.map((s, i) => [i + 1, s.label, ...s.at, ...(crystal ? [s.share!] : [])]),
      ]}
      rule={
        crystal
          ? unit.accounting + ' = ' + unit.atoms + ' atoms per cell'
          : structure.formula + ' · ' + structure.shape
      }
      explanation={
        <>
          {crystal ? unit.explanation : structure.explanation}{' '}
          {crystal
            ? 'Measurements are in units of the cubic edge a. The coordination number counts neighbours in an extended crystal.'
            : 'Select two sites for distance and a third to measure the angle at the second site. Measurements use the 3D coordinates, even when sites overlap in the view.'}
        </>
      }
      controls={
        <>
          <label className="field wide">
            {crystal ? 'Crystal structure' : 'Molecule'}
            <select
              value={index}
              onChange={(e) => {
                select(Number(e.target.value))
                home()
              }}
            >
              {crystal
                ? cells.map((c, i) => (
                    <option value={i} key={c.name}>
                      {c.name}
                    </option>
                  ))
                : molecules.map((m, i) => (
                    <option value={i} key={m.name}>
                      {m.name} · {m.formula}
                    </option>
                  ))}
            </select>
          </label>
          {!crystal && (
            <label className="field">
              Representation
              <select
                value={cam.solid ? 'solid' : 'stick'}
                onChange={(e) => setCamera({ ...cam, solid: e.target.value === 'solid' })}
              >
                <option value="stick">Ball and stick</option>
                <option value="solid">Space filling</option>
              </select>
            </label>
          )}
          <Range
            control={range('zoom', 'Zoom', '%', 100, 60, 160, 5)}
            value={Math.round(cam.zoom * 100)}
            set={(v) => setCamera((c) => ({ ...c, zoom: v / 100 }))}
          />
          <label className="tick">
            <input
              type="checkbox"
              checked={cam.labels}
              onChange={(e) => setCamera({ ...cam, labels: e.target.checked })}
            />
            Show {crystal ? 'site numbers' : 'atom labels'}
          </label>
          <div className="atom-key">
            {[...new Set(sites.map((s) => s.label))].map((label) => (
              <span key={label}>
                <i style={{ background: 'rgb(' + palette[label].rgb.join(',') + ')' }} />
                {label}
              </span>
            ))}
          </div>
          <details className="wide measure-sites">
            <summary>Measure by site</summary>
            <p>Pick two sites for a distance and a third for an angle. The second site is the vertex.</p>
            <div className="quick-formulas">
              {sites.map((s, i) => (
                <button key={i} aria-pressed={selected.includes(i)} onClick={() => choose(i)}>
                  {s.label} {i + 1}
                </button>
              ))}
            </div>
          </details>
          <small className="wide">
            Drag or use the arrow keys to rotate. Click a site to measure. Use the CSV to calculate
            distances in your own code.
          </small>
        </>
      }
      toolbar={
        <>
          <div className="orbit-buttons" role="group" aria-label="Rotate model">
            {(
              [
                ['left', -0.25, 0, ArrowLeft],
                ['right', 0.25, 0, ArrowRight],
                ['up', 0, -0.25, ArrowUp],
                ['down', 0, 0.25, ArrowDown],
              ] as const
            ).map(([label, x, y, Icon]) => (
              <button
                key={label}
                className="iconbutton"
                aria-label={'Rotate ' + label}
                onClick={() => {
                  turn(false)
                  rotate(x, y)
                }}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
          <button className="text-link" onClick={() => turn(!turning)}>
            {turning ? (
              <>
                <Pause size={16} />
                Pause
              </>
            ) : (
              <>
                <Play size={16} />
                Auto-rotate
              </>
            )}
          </button>
          <button className="text-link" onClick={home}>
            <RotateCcw size={15} />
            Recenter
          </button>
        </>
      }
    >
      <canvas
        width={width}
        height={height}
        tabIndex={0}
        className="spatial"
        ref={canvas}
        role="group"
        aria-roledescription="3D view"
        aria-label={
          name +
          '. Use the arrow keys to rotate. Press Home to reset. Use Measure by site to select atoms.'
        }
        onPointerDown={(e) => {
          if (!e.isPrimary) return
          e.currentTarget.setPointerCapture(e.pointerId)
          turn(false)
          drag.current = { x: e.clientX, y: e.clientY, travel: 0 }
        }}
        onPointerMove={(e) => {
          const p = drag.current
          if (!p || !e.isPrimary) return
          const dx = e.clientX - p.x,
            dy = e.clientY - p.y
          p.travel += Math.hypot(dx, dy)
          p.x = e.clientX
          p.y = e.clientY
          rotate(dx * 0.011, dy * 0.011)
        }}
        onPointerUp={(e) => {
          if (!e.isPrimary) return
          if (drag.current && drag.current.travel < 5) {
            const rect = e.currentTarget.getBoundingClientRect()
            choose(
              pick(
                projected.current,
                ((e.clientX - rect.left) * width) / rect.width,
                ((e.clientY - rect.top) * height) / rect.height,
              ),
            )
          }
          drag.current = null
        }}
        onPointerCancel={() => {
          drag.current = null
        }}
        onLostPointerCapture={() => {
          drag.current = null
        }}
        onKeyDown={(e) => {
          const axes: Record<string, [number, number]> = {
            ArrowUp: [0, -0.14],
            ArrowDown: [0, 0.14],
            ArrowRight: [0.14, 0],
            ArrowLeft: [-0.14, 0],
          }
          if (Object.hasOwn(axes, e.key)) {
            e.preventDefault()
            turn(false)
            rotate(...axes[e.key])
          }
          if (e.key === 'Home') {
            e.preventDefault()
            home()
          }
          if (e.key === '+' || e.key === '-') {
            e.preventDefault()
            setCamera({ ...cam, zoom: clamp(cam.zoom + (e.key === '+' ? 0.05 : -0.05), 0.6, 1.6) })
          }
        }}
      >
        Interactive 3D model of {name}. Use the view controls or inspect its site coordinates in the CSV.
      </canvas>
      <div className="measure-label" role="status">
        {measurement ? (
          <>
            {measurement}
            <button onClick={() => mark([])} className="text-link">
              Clear
            </button>
          </>
        ) : (
          <span>Drag to rotate · Choose two or three sites to measure</span>
        )}
      </div>
    </Bench>
  )
}
