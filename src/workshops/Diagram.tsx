import { useId, type ReactNode } from 'react'
import type { Topic } from '../content/workshops'
import { calibration, countWater, dipole, errors, fmt, massAverage, models, withUnit } from './models'

const ink = '#193349',
  blue = '#236390',
  red = '#b63c1e',
  green = '#196249'
const each = (n: number) => Array.from({ length: n }, (_, i) => i)
const samples = (steps: number, xy: (ratio: number) => number[]) =>
  each(steps + 1)
    .map((i) => xy(i / steps).join(','))
    .join(' ')

function Line({
  x1,
  y1,
  x2,
  y2,
  color = ink,
  dash = false,
  width = 1.6,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  color?: string
  dash?: boolean
  width?: number
}) {
  return (
    <line
      x1={x1}
      x2={x2}
      y1={y1}
      y2={y2}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dash ? '5 5' : undefined}
      strokeLinecap="round"
    />
  )
}
function Label({
  x,
  y,
  children,
  color = ink,
  align = 'middle',
  small = false,
}: {
  x: number
  y: number
  children: ReactNode
  color?: string
  align?: 'start' | 'middle' | 'end'
  small?: boolean
}) {
  return (
    <text x={x} y={y} textAnchor={align} fill={color} fontFamily="var(--mono)" fontSize={small ? 14 : 17}>
      {children}
    </text>
  )
}
function Arrow({
  x,
  y,
  dx,
  dy,
  color = red,
}: {
  x: number
  y: number
  dx: number
  dy: number
  color?: string
}) {
  const length = Math.hypot(dx, dy)
  if (length < 0.01) return null
  return (
    <g transform={`translate(${x},${y}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI})`}>
      <Line x1={0} y1={0} x2={length - 7} y2={0} width={3.5} color={color} />
      <path d={`M${length} 0 l-13 -6 v12Z`} fill={color} />
    </g>
  )
}

type AxesProps = {
  x: string
  y: string
  xt: [number, number][]
  yt: [number, number][]
  children: ReactNode
}
function Axes({ x, y, xt, yt, children }: AxesProps) {
  return (
    <>
      <Label x={54} y={22} align="start" small>
        {y}
      </Label>
      {yt.map(([pos, value]) => (
        <g key={pos}>
          <Line x1={54} x2={447} y1={pos} y2={pos} dash color="#9aaeb3" width={1} />
          <Label x={44} y={pos + 5} align="end" small>
            {fmt(value)}
          </Label>
        </g>
      ))}
      <path d="M54 36V221H451" fill="none" stroke={ink} strokeWidth="1.6" />
      {xt.map(([pos, value]) => (
        <g key={pos}>
          <Line x1={pos} y1={221} x2={pos} y2={226} />
          <Label x={pos} y={243} small>
            {fmt(value)}
          </Label>
        </g>
      ))}
      <Label x={250} y={265} small>
        {x}
      </Label>
      {children}
    </>
  )
}

function Marker({ x, y }: { x: number; y: number }) {
  return (
    <>
      <Line x1={x} y1={y} x2={x} y2={221} dash color={red} />
      <Line x1={54} y1={y} x2={x} y2={y} dash color={red} />
      <circle cx={x} cy={y} r={7.5} fill={red} stroke="#fff" strokeWidth={2.5} />
    </>
  )
}

function Drawing({ topic, x, prefix }: { topic: Topic; x: number; prefix: string }) {
  const fill = (key: string) => `url(#${prefix}-${key})`
  const value = models[topic].measure(x)
  const ball = (
    cx: number,
    cy: number,
    r: number,
    tint: 'blue' | 'red' | 'green' | 'light',
    label?: string,
  ) => (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        stroke={tint === 'light' ? blue : ink}
        strokeWidth={1.3}
        fill={fill(tint)}
      />
      <circle cx={cx} cy={cy} r={r - 0.5} fill={fill('hatch')} opacity=".16" />
      {label && (
        <text
          x={cx}
          y={cy + 5.3}
          textAnchor="middle"
          fontSize={17}
          fontWeight={700}
          fill={tint === 'light' ? ink : '#fff'}
        >
          {label}
        </text>
      )}
    </g>
  )
  switch (topic) {
    case 'matter': {
      const scale = x === 1 ? 1.62 : x === 2 ? 1.28 : x === 3 ? 1.06 : 0.86
      return (
        <>
          {each(x).map((i) => {
            const row = i < 3 ? 0 : 1,
              total = row === 1 ? x - 3 : Math.min(x, 3)
            const left = 240 + ((i % 3) - (total - 1) / 2) * (x === 2 ? 198 : 140)
            const top = x <= 3 ? 100 : row ? 161 : 60
            return (
              <g key={i} transform={`translate(${left},${top}) scale(${scale})`}>
                <path d="M-40 31 L0 0 L40 31" fill="none" stroke={ink} strokeWidth={7} />
                <path
                  d="M-40 29 L0 -2 L40 29"
                  fill="none"
                  stroke="#f2e4d9"
                  opacity=".7"
                  strokeWidth={2}
                />
                {ball(-40, 31, 17, 'light', 'H')}
                {ball(40, 31, 17, 'light', 'H')}
                {ball(0, 0, 25, 'red', 'O')}
              </g>
            )
          })}
          <Label x={240} y={251}>
            {x} H₂O · {2 * x} H atoms, {x} O {x === 1 ? 'atom' : 'atoms'}
          </Label>
        </>
      )
    }
    case 'atoms': {
      return (
        <>
          <Label x={52} y={45} align="start">
            8 protons
          </Label>
          <Label x={52} y={164} align="start">
            {x} electrons
          </Label>
          {each(Math.min(8, x)).map((i) => (
            <Line key={i} x1={60 + i * 40} x2={60 + i * 40} y1={103} y2={132} dash color={green} />
          ))}
          {each(8).map((i) => (
            <g key={i}>{ball(60 + i * 40, 83, 16, 'red', '+')}</g>
          ))}
          {each(x).map((i) => (
            <g key={i}>{ball(60 + i * 40, 201, 16, 'blue', '−')}</g>
          ))}
          <Label x={240} y={253} small>
            {Math.min(8, x)} pairs cancel · {Math.abs(8 - x)} unmatched
          </Label>
        </>
      )
    }
    case 'bonds': {
      const run = 109 * Math.sin((x * Math.PI) / 360),
        rise = 109 * Math.cos((x * Math.PI) / 360)
      const base = 215
      return (
        <>
          {[1, -1].map((s) => (
            <g key={s}>
              <Line x1={240 + s * run} y1={base - rise} x2={240} y2={base - 2 * rise} color={blue} dash />
              <Arrow x={240} y={base} dx={s * run} dy={-rise} color={blue} />
              <Label x={240 + s * (run + 18)} y={base - rise + 4} small color={blue}>
                1
              </Label>
            </g>
          ))}
          <Arrow x={240} y={base} dx={0} dy={-109 * dipole(x)} />
          <circle cx={240} cy={base} r="5" fill={ink} />
          <path
            d={`M${240 - run * 0.26} ${base - rise * 0.26} a28.34 28.34 0 0 1 ${run * 0.52} 0`}
            fill="none"
            stroke={green}
            strokeWidth="2"
          />
          <Label x={240} y={252}>
            {x}°
          </Label>
          <Label x={28} y={30} align="start" color={blue} small>
            Bond arrows
          </Label>
          <Label x={450} y={30} align="end" color={red} small>
            Sum {fmt(value)}
          </Label>
        </>
      )
    }
    case 'reactions': {
      const water = countWater(x)
      return (
        <>
          <Label x={113} y={33}>
            Before
          </Label>
          <Label x={366} y={33}>
            After
          </Label>
          <Line x1={240} y1={22} x2={240} y2={247} dash color="#96a8af" />
          {each(x).map((i) => (
            <g key={i} transform={`translate(${43 + (i % 4) * 47},${64 + Math.floor(i / 4) * 30})`}>
              {ball(0, 0, 9, 'light')}
              {ball(15, 0, 9, 'light')}
            </g>
          ))}
          {each(4).map((i) => (
            <g key={i} transform={`translate(${40 + i * 49},181)`}>
              {ball(0, 0, 11, 'red')}
              {ball(18, 0, 11, 'red')}
            </g>
          ))}
          {each(water).map((i) => (
            <g key={i} transform={`translate(${289 + (i % 4) * 50},${73 + Math.floor(i / 4) * 51})`}>
              {ball(-12, 9, 8, 'light')}
              {ball(12, 9, 8, 'light')}
              {ball(0, 0, 11, 'red')}
            </g>
          ))}
          {each(Math.abs(8 - x) / (x > 8 ? 1 : 2)).map((i) => (
            <g key={i} transform={`translate(${280 + i * 48},181)`}>
              {x > 8 ? (
                <>
                  {ball(0, 0, 9, 'light')}
                  {ball(15, 0, 9, 'light')}
                </>
              ) : (
                <>
                  {ball(0, 0, 11, 'red')}
                  {ball(18, 0, 11, 'red')}
                </>
              )}
            </g>
          ))}
          <Label x={115} y={236} small>
            {x} H₂ + 4 O₂
          </Label>
          <Label x={360} y={236} small>
            {water} H₂O + {x > 8 ? x - water + ' H₂' : x < 8 ? 4 - water / 2 + ' O₂' : 'no excess'}
          </Label>
        </>
      )
    }
    case 'mixtures': {
      const depth = x * 1.82,
        level = 223 - depth
      return (
        <>
          <path d="M130 20 V223 a110 16 0 0 0 220 0 V20" fill="#fcfdfd" opacity=".68" />
          <path d={`M130 ${level} V223 a110 16 0 0 0 220 0 V${level}Z`} fill="#86c3df" opacity=".75" />
          <ellipse cx={240} cy={level} rx={110} ry={15} fill="#afd9ed" stroke={blue} strokeWidth={1.2} />
          <path d="M130 20 V223 a110 16 0 0 0 220 0 V20" stroke={ink} strokeWidth="2" fill="none" />
          <ellipse cx={240} cy={20} rx={110} ry={13} fill="none" stroke={ink} strokeWidth="2" />
          {each(5).map((i) => (
            <g key={i}>
              <Line x1={331} x2={350} y1={223 - 36.4 * (i + 1)} y2={223 - 36.4 * (i + 1)} />
              <Label x={363} y={228 - 36.4 * (i + 1)} small align="start">
                {(i + 1) * 20}
              </Label>
            </g>
          ))}
          {each(8).map((i) => (
            <g key={i}>{ball(155 + i * 23, 228 - depth * (0.12 + 0.1 * ((i * 3) % 8)), 7, 'blue')}</g>
          ))}
          <Label x={240} y={262} small>
            Fixed solute · 4 mmol
          </Label>
          <Label x={375} y={22} small>
            mL
          </Label>
        </>
      )
    }
    case 'energy': {
      const w = 30 + x * 1.95
      return (
        <>
          <Label x={162} y={37} color={red}>
            1,200 J
          </Label>
          {[-1, 0, 1].map((i) => (
            <Arrow key={i} x={162 + 23 * i} y={55} dx={0} dy={44} />
          ))}
          <g transform={`translate(${150 - w / 2},144)`}>
            <rect width={w} height={66} fill="#b4cede" stroke={ink} strokeWidth={1.7} />
            <rect width={w} height={66} fill={fill('hatch')} opacity=".48" />
            <path d={`M0 0 l27 -26 h${w} l-27 26Z`} stroke={ink} strokeWidth={1.7} fill="#e2edf1" />
            <path d={`M${w} 0 l27 -26 v66 l-27 26Z`} stroke={ink} strokeWidth={1.7} fill="#719db7" />
          </g>
          <Label x={162} y={244}>
            {x} g
          </Label>
          <rect
            x="350"
            y="38"
            width="27"
            height="181"
            rx="13"
            fill="#fff"
            stroke={ink}
            strokeWidth="1.6"
          />
          <rect x="357" y={210 - value * 4} width="13" height={value * 4 + 4} fill={red} rx="6" />
          <circle cx="363.5" cy="216" r="13" fill={red} />
          {each(5).map((i) => (
            <g key={i}>
              <Line x1={382} x2={393} y1={210 - 40 * i} y2={210 - 40 * i} />
              <Label x={400} y={215 - 40 * i} small align="start">
                {10 * i}
              </Label>
            </g>
          ))}
          <Label x={375} y={255} small>
            Rise (K)
          </Label>
        </>
      )
    }
    case 'rates': {
      const X = (t: number) => 54 + t * 6.5,
        Y = (a: number) => 221 - 2.8 * a
      return (
        <Axes
          x="Time (s)"
          y="Amount (mmol)"
          xt={each(7).map((i) => [X(i * 10), i * 10])}
          yt={[0, 16, 32, 48, 64].map((v) => [Y(v), v])}
        >
          <polyline
            fill="none"
            stroke={blue}
            strokeWidth={3.5}
            points={samples(140, (r) => [X(r * 60), Y(models.rates.measure(r * 60))])}
          />
          {models.rates.values.map((t) => (
            <circle
              key={t}
              cx={X(t)}
              cy={Y(models.rates.measure(t))}
              r={4.5}
              stroke={blue}
              strokeWidth="2"
              fill="white"
            />
          ))}
          <Marker x={X(x)} y={Y(value)} />
        </Axes>
      )
    }
    case 'acids': {
      return (
        <>
          <Label x={48} y={31} small align="start">
            pH
          </Label>
          <Label x={436} y={31} small align="end">
            Activity vs pH 6
          </Label>
          {each(5).map((i) => (
            <g key={i} transform={`translate(0,${60 + i * 43})`}>
              {x === i + 2 && (
                <rect x="26" width="427" height="38" y="-20" rx="8" fill="#fff" stroke={ink} />
              )}
              <Label x={57} y={5}>
                {i + 2}
              </Label>
              <rect
                x="92"
                y="-10"
                width={240 - 46 * i}
                height={18}
                fill={i + 2 === x ? red : blue}
                rx={3}
              />
              <rect x="92" y="-10" width={240 - 46 * i} height={18} fill={fill('hatch')} opacity=".4" />
              <Label x={431} y={5} align="end">
                {10 ** (4 - i)}×
              </Label>
            </g>
          ))}
          <Label x={240} y={266} small>
            Log scale · one step = factor of 10
          </Label>
        </>
      )
    }
    case 'cells': {
      const X = (v: number) => 54 + 32 * v,
        Y = (v: number) => 221 - v * 15
      const ticks = [0, 3, 6, 9, 12]
      return (
        <Axes
          x="Time (h)"
          y="Power (W)"
          xt={ticks.map((t) => [X(t), t])}
          yt={ticks.map((t) => [Y(t), t])}
        >
          <rect
            x="54"
            width={X(value) - 54}
            y={Y(x)}
            height={221 - Y(x)}
            fill="#86b8c4"
            stroke={blue}
            strokeWidth="2"
          />
          <rect
            x="54"
            width={X(value) - 54}
            y={Y(x)}
            height={221 - Y(x)}
            fill={fill('hatch')}
            opacity=".4"
          />
          <Marker x={X(value)} y={Y(x)} />
          <Label x={414} y={69} align="end" color={green}>
            Area = 12 Wh
          </Label>
          <Label x={414} y={93} align="end" small>
            {x} W × {fmt(value)} h
          </Label>
        </Axes>
      )
    }
    case 'carbon': {
      const beads = (n: number, y: number) => {
        const points = each(n).map((i) => [56 + i * 32, y + (i % 2 ? 12 : -12)])
        return (
          <>
            <polyline
              points={points.map((p) => p.join(',')).join(' ')}
              fill="none"
              stroke={ink}
              strokeWidth={6}
            />
            {points.map(([u, v], i) => (
              <g key={i}>{ball(u, v, 14, y < 100 ? 'blue' : 'red')}</g>
            ))}
          </>
        )
      }
      return (
        <>
          <Label x={38} y={31} align="start" small>
            Chain A · 10 kg/mol
          </Label>
          {beads(2, 73)}
          <Line x1={38} x2={444} y1={112} y2={112} dash color="#96a8af" />
          <Label x={38} y={139} align="start" small>
            Chain B · {x} kg/mol
          </Label>
          {beads(x / 5, 181)}
          <Label x={240} y={249} small>
            Mass average ≈ {fmt(massAverage(x))} kg/mol
          </Label>
        </>
      )
    }
    case 'solids': {
      const Y = (e: number) => 208 - 45 * e
      return (
        <>
          <rect x="197" y="24" width="257" height={Y(2) - 24} fill="#bad7e5" stroke={blue} />
          <rect x="197" y="208" width="257" height="42" fill="#b2d8c3" stroke={green} />
          <Label x={446} y={107} align="end" small>
            Conduction band
          </Label>
          <Label x={443} y={235} align="end" small>
            Valence band
          </Label>
          <Line x1={386} x2={386} y1={118} y2={208} color={green} dash />
          <Label x={403} y={167} align="middle" color={green} small>
            2 eV
          </Label>
          <polyline
            fill="none"
            stroke={red}
            strokeWidth="2.5"
            points={samples(220, (t) => [
              22 + t * 141,
              162 + 17 * Math.sin((t * 2 * Math.PI * 1860) / x),
            ])}
          />
          <Arrow x={163} y={162} dx={26} dy={0} />
          <Label x={97} y={106} small>
            Photon
          </Label>
          <Label x={97} y={218} small>
            {x} nm
          </Label>
          <Arrow x={237} y={208} dx={0} dy={-45 * value} />
          <circle cx={237} cy={208} r="6" fill={red} />
          <Line x1={197} x2={295} y1={Y(value)} y2={Y(value)} dash color={red} />
        </>
      )
    }
    case 'sensors': {
      const X = (c: number) => 54 + 77 * c,
        Y = (s: number) => 221 - s * 159
      return (
        <Axes
          x="Concentration (mM)"
          y="Signal"
          xt={each(6).map((i) => [X(i), i])}
          yt={[0, 0.3, 0.6, 0.9].map((s) => [Y(s), s])}
        >
          <Line x1={X(0)} x2={X(5)} y1={Y(0.1)} y2={Y(1.1)} color={blue} width={3} />
          {each(6).map((i) => (
            <circle
              key={i}
              cx={X(i)}
              cy={Y(calibration(i))}
              r={5}
              stroke={blue}
              strokeWidth={2}
              fill="white"
            />
          ))}
          <Marker x={X(value)} y={Y(x)} />
          <Label x={442} y={203} align="end" small color={blue}>
            S = 0.20c + 0.10
          </Label>
        </Axes>
      )
    }
    case 'quantum': {
      const len = 368 / x
      return (
        <>
          <Label x={55} y={27} align="start" small>
            Amplitude ψ
          </Label>
          <Label x={424} y={27} align="end" small>
            n = {x}
          </Label>
          <Line x1={55} x2={424} y1={134} y2={134} dash />
          {[44, 424].map((u) => (
            <g key={u}>
              <rect x={u} y={43} width={12} height={182} fill="#a4bac1" stroke={ink} />
              <rect x={u} y={43} width={12} height={182} fill={fill('hatch')} />
            </g>
          ))}
          {each(x).map((i) => {
            const sign = i % 2 ? -1 : 1
            const path = samples(48, (t) => [56 + len * (i + t), 134 - sign * 76 * Math.sin(t * Math.PI)])
            return (
              <g key={i}>
                <polygon points={path} fill={sign > 0 ? '#92c3df' : '#f0ac8a'} fillOpacity=".63" />
                <polyline points={path} fill="none" stroke={sign > 0 ? blue : red} strokeWidth={3} />
                <Label x={56 + len * (i + 0.5)} y={140 - sign * 39} color={sign > 0 ? blue : red}>
                  {sign > 0 ? '+' : '−'}
                </Label>
              </g>
            )
          })}
          {each(x - 1).map((i) => (
            <circle key={i} cx={56 + (i + 1) * len} cy={134} r="4.5" fill={ink} />
          ))}
          <Label x={56} y={251} small>
            0
          </Label>
          <Label x={424} y={251} small>
            L
          </Label>
          <Label x={240} y={251} small>
            Position
          </Label>
        </>
      )
    }
    case 'simulation': {
      const X = (v: number) => 250 + 54 * v,
        Y = (u: number) => 213 - 16 * u
      return (
        <Axes
          x="Position x"
          y="Potential energy U"
          xt={each(7).map((i) => [X(i - 3), i - 3])}
          yt={[0, 4, 9].map((u) => [Y(u), u])}
        >
          <polyline
            points={samples(140, (t) => [X(6.4 * t - 3.2), Y((6.4 * t - 3.2) ** 2)])}
            stroke={blue}
            strokeWidth={3}
            fill="none"
          />
          <Line
            x1={X(x - 0.48)}
            y1={Y(x * x - 0.96 * x)}
            x2={X(x + 0.48)}
            y2={Y(x * x + 0.96 * x)}
            color={green}
            width={2}
          />
          <Line x1={X(x)} y1={Y(x * x)} x2={X(x)} y2={221} dash color={red} />
          <Arrow x={X(x)} y={Y(x * x)} dx={value * 22} dy={0} />
          {ball(X(x), Y(x * x), 9, 'red')}
          <Label x={443} y={22} align="end" color={red} small>
            Force = {fmt(value)}
          </Label>
        </Axes>
      )
    }
    case 'transport': {
      const X = (v: number) => 250 + 8 * v,
        Y = (d: number) => 221 - 890 * d
      const pdf = (v: number, s: number) => Math.exp(-0.5 * (v / s) ** 2) / (s * Math.sqrt(2 * Math.PI))
      const path = (s: number) => samples(192, (t) => [X(48 * t - 24), Y(pdf(48 * t - 24, s))])
      return (
        <Axes
          x="Displacement (µm)"
          y="Density (µm⁻¹)"
          xt={[-24, -12, 0, 12, 24].map((t) => [X(t), t])}
          yt={[0, 0.1, 0.2].map((d) => [Y(d), d])}
        >
          <polygon
            points={X(-24) + ',221 ' + path(value) + ' ' + X(24) + ',221'}
            fill="#8ebecf"
            fillOpacity=".52"
          />
          {x !== 1 && (
            <polyline points={path(2)} stroke={ink} fill="none" strokeDasharray="4 6" strokeWidth="1.6" />
          )}
          <polyline points={path(value)} stroke={blue} fill="none" strokeWidth="3" />
          {[-1, 1].map((s) => (
            <Line
              key={s}
              x1={X(s * value)}
              x2={X(s * value)}
              y1={Y(pdf(value, value))}
              y2={221}
              dash
              color={red}
              width={2.5}
            />
          ))}
          <Label x={446} y={22} align="end" color={red} small>
            ±{value} µm
          </Label>
          {x !== 1 && (
            <Label x={440} y={65} align="end" small>
              Dashed · 1 s
            </Label>
          )}
        </Axes>
      )
    }
    case 'data': {
      const X = (i: number) => 87 + 65 * i,
        Y = (e: number) => 221 - 16 * e
      return (
        <Axes
          x="Molecules · highest confidence first"
          y="Absolute error (K)"
          xt={each(6).map((i) => [X(i), i + 1])}
          yt={[0, 5, 10].map((v) => [Y(v), v])}
        >
          {errors.map((e, i) => (
            <g key={i}>
              <rect
                x={X(i) - 20}
                y={Y(e)}
                width={40}
                height={221 - Y(e)}
                fill={i < x ? blue : fill('hatch')}
                stroke={ink}
                rx="2"
              />
              <Label x={X(i)} y={Y(e) - 9} small>
                {e}
              </Label>
            </g>
          ))}
          <Line x1={56} x2={X(x - 1) + 25} y1={Y(value)} y2={Y(value)} width={3} color={red} dash />
          <Label x={447} y={22} align="end" color={red} small>
            MAE {value} K
          </Label>
        </Axes>
      )
    }
  }
}
export function Diagram({ topic, x, compact = false }: { topic: Topic; x: number; compact?: boolean }) {
  const model = models[topic]
  const id = useId()
  return (
    <svg
      className="workshop-diagram"
      viewBox="0 0 480 276"
      role={compact ? undefined : 'img'}
      aria-hidden={compact || undefined}
      aria-label={
        compact
          ? undefined
          : `${model.input} ${withUnit(x, model.unit)}. ${model.output} ${withUnit(model.measure(x), model.units)}. ${model.reasoning(x)}`
      }
    >
      <defs>
        {[
          ['blue', '#6caace', '#245b80', '#113552'],
          ['light', '#ffffff', '#d3e9f8', '#91b9d0'],
          ['red', '#eb8855', '#ba4324', '#812311'],
          ['green', '#87bfa0', '#2e745b', '#144c41'],
        ].map(([key, a, b, c]) => (
          <radialGradient key={key} id={id + '-' + key} cx=".3" cy=".24" r=".83">
            <stop offset="0" stopColor={a} />
            <stop offset=".63" stopColor={b} />
            <stop offset="1" stopColor={c} />
          </radialGradient>
        ))}
        <pattern
          id={id + '-hatch'}
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(37)"
        >
          <path d="M0 0V5" stroke={ink} strokeWidth="1.3" />
        </pattern>
      </defs>
      <Drawing topic={topic} x={x} prefix={id} />
    </svg>
  )
}
