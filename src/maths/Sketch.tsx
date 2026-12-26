import type { ReactNode } from 'react'
import type { MathsId } from '../content/maths'
import { angle, concepts, pretty } from './concepts'

const ink = '#193349',
  blue = '#27638c',
  red = '#b84121',
  green = '#1c654e',
  pale = '#c5dce4',
  sand = '#f3c5ac'
const each = (n: number) => Array.from({ length: n }, (_, i) => i)
function line(x1: number, y1: number, x2: number, y2: number, color = ink, dash = false, width = 1.7) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dash ? '5 5' : undefined}
      strokeLinecap="round"
    />
  )
}
function dot(x: number, y: number, color = red, r = 6) {
  return <circle cx={x} cy={y} r={r} fill={color} stroke="#fff" strokeWidth={1.6} />
}
function text(
  x: number,
  y: number,
  label: ReactNode,
  color = ink,
  size = 17,
  align: 'start' | 'middle' | 'end' = 'middle',
) {
  return (
    <text x={x} y={y} fill={color} fontFamily="var(--mono)" textAnchor={align} fontSize={size}>
      {label}
    </text>
  )
}
function rect(x: number, y: number, w: number, h: number, fill = pale, stroke = blue) {
  return <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth={1.25} rx={2} />
}
function arrow(x: number, y: number, dx: number, dy: number, color = blue, dash = false) {
  const d = Math.hypot(dx, dy)
  if (!d) return dot(x, y, color, 5)
  const size = Math.min(10, d * 0.5)
  return (
    <g transform={'translate(' + x + ' ' + y + ') rotate(' + (Math.atan2(dy, dx) * 180) / Math.PI + ')'}>
      {line(0, 0, d - size / 2, 0, color, dash, 3.6)}
      <path fill={color} d={'M ' + d + ' 0 l ' + -size + ' ' + size * 0.6 + ' v ' + -size * 1.2 + ' Z'} />
    </g>
  )
}
function curve(f: (x: number) => number[], start: number, end: number, color = blue) {
  const points = each(81)
    .map((i) => f(start + ((end - start) * i) / 80).join(','))
    .join(' ')
  return <polyline points={points} stroke={color} strokeWidth="3.2" fill="none" />
}

function drawing(key: MathsId, x: number) {
  const value = concepts[key].result(x)
  switch (key) {
    case 'fractions':
      return (
        <>
          {text(220, 43, x + ' g salt  +  ' + (20 - x) + ' g sand')}
          {each(20).map((i) => (
            <g key={i}>
              {rect(
                42 + 36 * (i % 10),
                69 + 43 * Math.floor(i / 10),
                31,
                38,
                i < x ? sand : pale,
                i < x ? red : blue,
              )}
            </g>
          ))}
          {text(220, 194, x + ' / 20   ·   ' + value + '%', red, 21)}
        </>
      )
    case 'signs': {
      const at = (v: number) => 52 + (v + 4) * 28
      return (
        <>
          {text(220, 44, 'Start at 4 mV')}
          {line(at(4), 101, at(4), 146, blue, true)}
          {line(at(x), 101, at(x), 146, red, true)}
          {arrow(at(4), 92, at(x) - at(4), 0, red)}
          {line(at(-4), 146, at(8), 146)}
          {each(13).map((i) => (
            <g key={i}>
              {line(at(i - 4), 140, at(i - 4), 154)}
              {i % 2 === 0 && text(at(i - 4), 180, pretty(i - 4))}
            </g>
          ))}
          {dot(at(4), 146, blue)}
          {dot(at(x), 146)}
        </>
      )
    }
    case 'powers':
      return (
        <>
          {text(220, 40, 'Length in metres')}
          {line(49, 118, 391, 118)}
          {each(10).map((i) => (
            <g key={i}>
              {line(49 + 38 * i, 109, 49 + 38 * i, 127)}
              {text(49 + 38 * i, 151, pretty(i - 9), i - 9 === x ? red : ink)}
              {i % 3 === 0 && text(49 + i * 38, 88, ['nm', 'µm', 'mm', 'm'][i / 3], blue, 19)}
            </g>
          ))}
          {dot(49 + 38 * (x + 9), 118, red, 8)}
          {text(220, 201, 'Exponent n')}
        </>
      )
    case 'ratios':
      return (
        <>
          {rect(70, 176 - value * 11, x * 25, value * 11, pale, blue)}
          {line(70, 32, 70, 176)}
          {line(70, 176, 390, 176)}
          {text(225, 212, 'Coated area (cm²)')}
          {text(58, 182 - value * 11, pretty(value), red, 16, 'end')}
          {text(70 + x * 25, 194, x, red, 16)}
          {dot(70 + x * 25, 176 - value * 11)}
          {text(385, 40, 'Volume = 12 cm³', ink, 16, 'end')}
          {text(385, 65, 'Height in cm', ink, 16, 'end')}
        </>
      )
    case 'means':
      return (
        <>
          {each(10).map((i) => (
            <circle
              key={i}
              cx={58 + 36 * i}
              cy={78}
              r={14}
              stroke={i >= 10 - x ? red : blue}
              fill={i >= 10 - x ? sand : pale}
              strokeWidth={2}
            />
          ))}
          {dot(39, 32, blue)}
          {text(75, 37, '20 u', blue, 18)}
          {dot(329, 32, red)}
          {text(368, 37, '22 u', red, 18)}
          {line(58, 142, 382, 142)}
          {each(11).map((i) => (
            <g key={i}>{line(58 + i * 32.4, 136, 58 + i * 32.4, 148)}</g>
          ))}
          {dot(58 + 32.4 * x, 142, green, 8)}
          {text(58, 176, '20')}
          {text(382, 176, '22')}
          {text(220, 202, 'Mean ' + pretty(value) + ' u', green, 20)}
        </>
      )
    case 'roots':
      return (
        <>
          {each(value).map((i) => (
            <g key={i}>
              {rect(42 + 20 * (i % x), 192 - 20 * (1 + Math.floor(i / x)), 20, 20, pale, blue)}
            </g>
          ))}
          {text(42 + x * 10, 216, x + ' cm')}
          {text(317, 97, 'Side × side')}
          {text(317, 137, value + ' cm²', red, 24)}
        </>
      )
    case 'lines':
    case 'decay':
    case 'logs': {
      const logarithm = key === 'logs'
      const scale = key === 'lines' ? 20 : key === 'decay' ? 80 : 1
      const at = (z: number) => 65 + 54 * z
      const y = (z: number) => 171 - (137 * concepts[key].result(z)) / scale
      const name =
        key === 'lines' ? 'Concentration (mmol/L)' : key === 'decay' ? 'Half-lives' : 'Powers of ten lost'
      return (
        <>
          {line(65, 30, 65, 171)}
          {line(65, 171, 389, 171)}
          {text(53, 41, scale, ink, 16, 'end')}
          {text(53, 177, 0, ink, 16, 'end')}
          {text(390, 24, logarithm ? 'Fraction T' : key === 'lines' ? 'mV' : 'Remaining', ink, 16, 'end')}
          {curve((z) => [at(z), y(z)], 0, 6)}
          {each(7).map((i) => (
            <g key={i}>
              {text(at(i), 194, i)}
              {dot(at(i), y(i), blue, 4)}
            </g>
          ))}
          {line(65, y(x), at(x), y(x), red, true)}
          {line(at(x), 171, at(x), y(x), red, true)}
          {dot(at(x), y(x), red, 7)}
          {text(223, 220, name, ink, 16)}
        </>
      )
    }
    case 'angles': {
      const px = 62 + 157 * Math.cos(angle(x)),
        py = 190 - 157 * value
      return (
        <>
          {line(62, 24, 62, 190)}
          {line(62, 190, 238, 190)}
          {curve(
            (a) => [62 + 157 * Math.cos(angle(a)), 190 - 157 * Math.sin(angle(a))],
            0,
            90,
            '#9fbac8',
          )}
          {line(62, 190, px, py, blue, false, 3.5)}
          {line(px, py, px, 190, red, true, 3.5)}
          {line(62, 190, px, 190, green, false, 3.5)}
          {dot(px, py, blue)}
          {text(315, 72, x + '°', blue, 25)}
          {text(315, 108, 'sin θ ≈ ' + value.toFixed(3), red, 17)}
          {text(315, 141, 'cos θ ≈ ' + Math.cos(angle(x)).toFixed(3), green, 17)}
          {text(142, 217, 'Horizontal', green, 15)}
        </>
      )
    }
    case 'vectors': {
      return (
        <>
          {line(47, 132, 392, 132, ink, true)}
          {line(170, 42, 170, 167, ink, true)}
          {arrow(170, 132, 150, -50, blue)}
          {arrow(320, 82, x * 50, 50, green)}
          {arrow(170, 132, 50 * (3 + x), 0, red)}
          {text(250, 52, '(3, 1)', blue)}
          {text(170, 160, '0', ink, 15)}
          {text(220, 206, 'Net displacement (' + pretty(3 + x) + ', 0)', red)}
        </>
      )
    }
    case 'area':
      return (
        <>
          {[1, 3, 2, 4].map((v, i) => (
            <g key={i}>
              {rect(78 + i * 72, 176 - 35 * v, 72, 35 * v, i < x ? sand : 'none', i < x ? red : blue)}
              {text(114 + i * 72, 166 - 35 * v, v + ' A', i < x ? red : blue, 16)}
            </g>
          ))}
          {line(78, 28, 78, 176)}
          {line(78, 176, 366, 176)}
          {each(5).map((i) => (
            <g key={i}>{text(78 + i * 72, 201, i + ' s', ink, 15)}</g>
          ))}
          {dot(78 + x * 72, 176)}
        </>
      )
    case 'derivatives': {
      const px = (q: number) => 56 + 162 * q,
        py = (q: number) => 180 - 19 * q ** 3
      const lo = 1 - x,
        hi = 1 + x
      const chord = (q: number) => lo ** 3 + (q - lo) * value
      const a = Math.max(0, lo - lo ** 3 / value)
      const b = Math.min(2, lo + (8 - lo ** 3) / value)
      return (
        <>
          {line(56, 22, 56, 180)}
          {line(56, 180, 390, 180)}
          {text(42, 37, 8)}
          {text(42, 187, 0)}
          {text(66, 31, 'f(x) = x³', blue, 17, 'start')}
          {curve((q) => [px(q), py(q)], 0, 2)}
          {line(px(a), 180 - 19 * chord(a), px(b), 180 - 19 * chord(b), red, false, 2)}
          {[lo, hi].map((q) => (
            <g key={q}>
              {line(px(q), py(q), px(q), 180, red, true)}
              {dot(px(q), py(q), red, 5)}
            </g>
          ))}
          {text(px(0), 205, '0')}
          {text(px(1), 205, '1')}
          {text(px(2), 205, '2')}
          {text(410, 205, 'x', ink)}
        </>
      )
    }
    case 'matrices': {
      const ox = 106,
        oy = 139,
        step = 20
      const aligned = Math.abs(x) === 1
      return (
        <>
          {line(45, oy, 201, oy, ink, true)}
          {line(ox, 24, ox, 210, ink, true)}
          {arrow(ox, oy, (2 + x) * step, -(1 + 2 * x) * step, red)}
          {arrow(ox, oy, step, -x * step, blue, true)}
          {dot(ox, oy, ink, 3)}
          {text(216, 54, 'Input (1, ' + pretty(x) + ')', blue, 16, 'start')}
          {text(216, 88, 'Output (' + pretty(2 + x) + ', ' + pretty(value) + ')', red, 16, 'start')}
          {text(
            216,
            134,
            aligned ? 'Eigenvector' : 'Direction changes',
            aligned ? green : ink,
            17,
            'start',
          )}
          {aligned && text(216, 165, 'λ = ' + (x === 1 ? 3 : 1), green, 20, 'start')}
        </>
      )
    }
    case 'sets':
      return (
        <>
          <circle cx="164" cy="112" r="85" fill={pale} fillOpacity=".66" stroke={blue} strokeWidth="2" />
          <circle cx="276" cy="112" r="85" fill={sand} fillOpacity=".6" stroke={red} strokeWidth="2" />
          {text(129, 94, 'A only', blue, 16)}
          {text(311, 94, 'B only', red, 16)}
          {text(129, 134, 4 - x, blue, 24)}
          {text(311, 134, 5 - x, red, 24)}
          {text(220, 122, x, ink, 26)}
          {text(220, 220, 'Counts in each region', ink, 16)}
        </>
      )
    case 'errors':
      return (
        <>
          {line(42, 151, 398, 151)}
          {[-1, 1, x].map((v, i) => (
            <g key={i}>
              {rect(
                83 + 108 * i,
                151 - 16 * Math.abs(v),
                58,
                16 * Math.abs(v),
                i === 2 ? sand : pale,
                i === 2 ? red : blue,
              )}
              {text(112 + 108 * i, 140 - 16 * Math.abs(v), Math.abs(v), ink, 17)}
              {text(112 + 108 * i, 180, pretty(v), i === 2 ? red : blue, 18)}
            </g>
          ))}
          {text(220, 212, 'Residuals · bars show magnitudes', ink, 16)}
        </>
      )
  }
}
export function Sketch({ topic, x }: { topic: MathsId; x: number }) {
  const spec = concepts[topic]
  return (
    <svg
      viewBox="0 0 440 238"
      role="img"
      aria-label={
        spec.label + ' ' + pretty(x) + ' ' + spec.unit + '. ' + spec.output + ' ' + pretty(spec.result(x))
      }
    >
      {drawing(topic, x)}
    </svg>
  )
}
