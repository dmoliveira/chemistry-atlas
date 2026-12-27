import { useId, useRef, useState, useLayoutEffect } from 'react'
import { clamp, fmt, type Chart, type Point } from './model'
import './plot.css'
const colours = ['#b43e17', '#225b87', '#136b52', '#784589']
const dashes = ['', '10 5', '3 5', '10 5 3 5']
const seq = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n)
const nearest = ([x]: Point, n: number) => Math.abs(x - n)
export function Plot({ chart }: { chart: Chart }) {
  const ref = useRef<SVGSVGElement>(null)
  const id = useId()
  const [w, width] = useState(620)
  const [probe, select] = useState<number | null>(null)
  useLayoutEffect(() => {
    const svg = ref.current!
    const observer = new ResizeObserver(([entry]) =>
      width(clamp(Math.floor(entry.contentRect.width), 335, 750)),
    )
    observer.observe(svg)
    return () => observer.disconnect()
  }, [])
  const height = w < 470 ? 283 : 318,
    left = 62,
    right = w - 24,
    top = 34,
    bottom = height - 54
  const all = chart.series.flatMap((l) => l.points)
  const xs = all.map(([x]) => x),
    ys = all.map(([, y]) => y)
  if (chart.zero) ys.push(0)
  const xmin = Math.min(...xs),
    xmax = Math.max(...xs)
  let [min, max] = chart.bounds ?? [Math.min(...ys), Math.max(...ys)]
  if (max === min) {
    max += 1
    min -= 1
  }
  const X = (x: number) => left + ((x - xmin) / (xmax - xmin)) * (right - left)
  const Y = (y: number) => bottom - ((y - min) / (max - min)) * (bottom - top)
  const pts = chart.series[0].points
  const index = probe === null ? null : clamp(probe, 0, pts.length - 1)
  const marker = index !== null ? pts[index] : chart.mark
  function move(target: number) {
    select(pts.reduce((best, p, i) => (nearest(p, target) < nearest(pts[best], target) ? i : best), 0))
  }
  // Compare only values measured at the probe's x. A separate set of dots
  // can represent observations with different sampling positions.
  const readings = marker
    ? chart.series.flatMap(({ name, points, dots }, i) => {
        if (dots) return []
        const point = i === 0 ? marker : points.find(([x]) => x === marker[0])
        return point ? [{ name, value: point[1], colour: colours[i] }] : []
      })
    : []
  const guide = marker
    ? chart.x +
      ' = ' +
      fmt(marker[0]) +
      '  ·  ' +
      (readings.length > 1
        ? readings.map(({ name, value }) => name + ' = ' + fmt(value)).join('  ·  ')
        : chart.y + ' = ' + fmt(marker[1]))
    : 'Move over the graph to read a value.'
  return (
    <figure className="plot">
      <div className="plot-key">
        {chart.series.map(({ name, dots }, i) => (
          <span key={name}>
            <svg width="22" height="12" aria-hidden="true">
              {dots ? (
                <circle cx="11" cy="6" r="4" fill={colours[i]} />
              ) : (
                <line
                  x1="0"
                  y1="6"
                  x2="22"
                  y2="6"
                  strokeWidth="3"
                  strokeDasharray={dashes[i]}
                  stroke={colours[i]}
                />
              )}
            </svg>
            {name}
          </span>
        ))}
      </div>
      <svg
        className="plot-area"
        ref={ref}
        viewBox={'0 0 ' + w + ' ' + height}
        tabIndex={0}
        role="slider"
        aria-label={chart.y + ' by ' + chart.x + '. Arrow keys move along the first curve.'}
        aria-valuemin={xmin}
        aria-valuemax={xmax}
        aria-valuenow={marker?.[0] ?? xmin}
        aria-valuetext={guide}
        onPointerMove={(ev) => {
          const rect = ev.currentTarget.getBoundingClientRect()
          const ratio = (((ev.clientX - rect.left) * w) / rect.width - left) / (right - left)
          move(xmin + clamp(ratio, 0, 1) * (xmax - xmin))
        }}
        onPointerDown={(ev) => {
          const rect = ev.currentTarget.getBoundingClientRect()
          move(
            xmin +
              clamp((((ev.clientX - rect.left) * w) / rect.width - left) / (right - left), 0, 1) *
                (xmax - xmin),
          )
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') select(null)
        }}
        onBlur={() => select(null)}
        onKeyDown={(ev) => {
          const n =
            index ??
            (marker
              ? pts.reduce(
                  (best, p, i) => (nearest(p, marker[0]) < nearest(pts[best], marker[0]) ? i : best),
                  0,
                )
              : 0)
          const keys: Record<string, number> = {
            ArrowLeft: n - 1,
            ArrowRight: n + 1,
            ArrowUp: n + 1,
            ArrowDown: n - 1,
            Home: 0,
            End: pts.length - 1,
          }
          if (ev.key === 'Escape') select(null)
          if (Object.hasOwn(keys, ev.key)) {
            ev.preventDefault()
            select(clamp(keys[ev.key], 0, pts.length - 1))
          }
        }}
      >
        <defs>
          <clipPath id={id}>
            <rect x={left - 3} y={top - 2} width={right - left + 6} height={bottom - top + 6} />
          </clipPath>
        </defs>
        <text x={left} y={18} className="axis-label">
          {chart.y}
        </text>
        <text x={(left + right) / 2} y={height - 7} textAnchor="middle" className="axis-label">
          {chart.x}
        </text>
        {seq(4).map((f) => {
          const v = min + f * (max - min)
          return (
            <g key={f}>
              <line x1={left} x2={right} y1={Y(v)} y2={Y(v)} stroke="#cdd4d3" />
              <text x={left - 10} y={Y(v) + 4} textAnchor="end">
                {fmt(v, 3)}
              </text>
            </g>
          )
        })}
        {seq(w < 470 ? 3 : 5).map((f) => {
          const v = xmin + f * (xmax - xmin)
          return (
            <g key={f}>
              <line x1={X(v)} x2={X(v)} y1={top} y2={bottom} stroke="#dce2e0" />
              <text x={X(v)} y={bottom + 19} textAnchor="middle">
                {fmt(v, 3)}
              </text>
            </g>
          )
        })}
        {min <= 0 && max >= 0 && <line x1={left} x2={right} y1={Y(0)} y2={Y(0)} stroke="#6b7779" />}
        <g clipPath={'url(#' + id + ')'}>
          {chart.series.map(({ name, points, dots }, i) =>
            dots ? (
              <g key={name}>
                {points.map(([x, y], j) =>
                  i === 2 ? (
                    <circle key={j} cx={X(x)} cy={Y(y)} r={5.5} fill={colours[i]} stroke="white" />
                  ) : (
                    <rect
                      key={j}
                      x={X(x) - 5}
                      y={Y(y) - 5}
                      width={10}
                      height={10}
                      fill={colours[i]}
                      stroke="white"
                    />
                  ),
                )}
              </g>
            ) : (
              <polyline
                key={name}
                points={points.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')}
                strokeDasharray={dashes[i]}
                stroke={colours[i]}
                fill="none"
                strokeLinejoin="round"
                strokeWidth="2.8"
              />
            ),
          )}
        </g>
        {marker && (
          <g>
            <line
              x1={X(marker[0])}
              x2={X(marker[0])}
              y1={top}
              y2={bottom}
              stroke="#182a3a"
              strokeDasharray="4 4"
            />
            {readings.map(({ name, value, colour }) =>
              value <= max && value >= min ? (
                <circle
                  key={name}
                  cx={X(marker[0])}
                  cy={Y(value)}
                  r={6}
                  strokeWidth="2"
                  fill={readings.length > 1 ? colour : 'var(--ink)'}
                  stroke="white"
                />
              ) : null,
            )}
          </g>
        )}
      </svg>
      <figcaption>{guide}</figcaption>
    </figure>
  )
}
