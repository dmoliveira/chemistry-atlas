import { useEffect, useMemo, useState, useRef } from 'react'
import { Pause, Play, RefreshCw } from 'lucide-react'
import { elements } from '../content/elements'
import { Bench, Range, type Session } from './Bench'
import {
  advance,
  cellVoltage,
  particles,
  paths,
  radius,
  region,
  shells,
  spread,
  type Phase,
} from './motion'
import { range } from './model'
import './motion.css'
const ink = '#172e42',
  blue = '#29638e',
  green = '#23694f',
  red = '#cc4a23',
  white = '#fffefa'
const seq = (n: number) => Array.from({ length: n }, (_, i) => i)
const allowMotion = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
function PlayPause({ playing, toggle }: { playing: boolean; toggle: () => void }) {
  return (
    <button className="btn compact secondary" onClick={toggle}>
      {playing ? (
        <>
          <Pause size={16} />
          Pause motion
        </>
      ) : (
        <>
          <Play size={16} />
          Play motion
        </>
      )}
    </button>
  )
}
function useClock(enabled: boolean, frame: (seconds: number) => void) {
  const fn = useRef(frame)
  useEffect(() => {
    fn.current = frame
  }, [frame])
  useEffect(() => {
    if (!enabled) return
    let raf = 0,
      prev = performance.now()
    const tick = (now: number) => {
      if (now - prev > 30) {
        fn.current(Math.min(0.06, (now - prev) / 1000))
        prev = now
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [enabled])
}
const initialN = [0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22]
export function Atom(props: Session) {
  const requested = Number(new URLSearchParams(location.hash.split('?')[1]).get('z'))
  const start = Number.isInteger(requested) && requested >= 1 && requested <= 18 ? requested : 14
  const [protons, p] = useState(start),
    [neutrons, n] = useState(initialN[start - 1]),
    [electrons, e] = useState(start)
  const [playing, play] = useState(allowMotion)
  const a = protons + neutrons
  const element = elements[protons - 1]
  const charge = protons - electrons
  const counts = shells(electrons)
  const sign = charge === 0 ? '0' : (charge > 0 ? '+' : '−') + Math.abs(charge)
  const nuclide = element.name + '-' + a
  const label = [protons + ' protons', neutrons + ' neutrons', electrons + ' electrons']
  function setElement(z: number) {
    p(z)
    n(initialN[z - 1])
    e(z)
  }
  return (
    <Bench
      {...props}
      inputs={label}
      metrics={[
        ['Nuclide', element.symbol + '-' + a],
        ['Net charge', sign, 'e'],
        ['Shell counts', counts.join(' · ')],
      ]}
      rows={[
        [
          'Symbol',
          'Protons',
          'Neutrons',
          'Electrons',
          'Mass number',
          'Charge (e)',
          'Shell 1',
          'Shell 2',
          'Shell 3',
        ],
        [element.symbol, protons, neutrons, electrons, a, charge, ...counts],
      ]}
      controls={
        <>
          <label className="field wide">
            Neutral starting atom
            <select value={protons} onChange={(event) => setElement(Number(event.target.value))}>
              {elements.slice(0, 18).map((el) => (
                <option key={el.z} value={el.z}>
                  {el.z} · {el.name}
                </option>
              ))}
            </select>
          </label>
          <Range control={range('z', 'Protons', '', 14, 1, 18)} value={protons} set={p} />
          <Range control={range('n', 'Neutrons', '', 14, 0, 28)} value={neutrons} set={n} />
          <Range control={range('e', 'Electrons', '', 14, 0, 18)} value={electrons} set={e} />
          <button className="text-link wide" onClick={() => e(protons)}>
            Match electrons to protons
          </button>
        </>
      }
      toolbar={<PlayPause playing={playing} toggle={() => play(!playing)} />}
      rule="A = Z + N     ·     charge in units of e = Z − electrons"
      explanation={
        <>
          {nuclide} has {protons} protons and {neutrons} neutrons. Only the proton count changes the
          element. Rings show electron counts in a simplified filling order. The moving dots are a
          counting aid. Real electrons occupy quantum states.{' '}
          <a href={'#/element/' + element.symbol}>
            Compare {element.name.toLowerCase()} in the periodic table.
          </a>
        </>
      }
    >
      <svg
        viewBox="0 0 600 360"
        role="img"
        aria-label={nuclide + ', ' + label.join(', ')}
        className={'lab-drawing orbit-view ' + (!playing ? 'freeze' : '')}
      >
        <g transform="translate(225 180)">
          {seq(a).map((i) => {
            const theta = i * 2.39996,
              r = 8.4 * Math.sqrt(i)
            const positive = Math.floor(((i + 1) * protons) / a) > Math.floor((i * protons) / a)
            return (
              <g key={i} transform={'translate(' + r * Math.cos(theta) + ' ' + r * Math.sin(theta) + ')'}>
                <circle r="9.5" fill={positive ? red : blue} stroke={white} strokeWidth="1" />
                {positive && <path d="M-4 0h8M0 -4v8" stroke={white} strokeWidth="1.5" />}
              </g>
            )
          })}
          {counts.map((number, s) => {
            const r = 83 + 36 * s
            return (
              <g
                key={s}
                className="shell"
                style={{
                  animationDuration: 13 + s * 8 + 's',
                  animationDirection: s === 1 ? 'reverse' : 'normal',
                }}
              >
                <circle r={r} fill="none" stroke="#889ca5" strokeWidth="1.5" strokeDasharray="4 4" />
                {seq(number).map((i) => {
                  const theta = (i / number) * 2 * Math.PI + s * 0.55
                  return (
                    <g
                      key={i}
                      transform={'translate(' + r * Math.cos(theta) + ' ' + r * Math.sin(theta) + ')'}
                    >
                      <circle r="8" fill={green} />
                      <path d="M-4 0h8" stroke={white} strokeWidth="2" />
                    </g>
                  )
                })}
              </g>
            )
          })}
        </g>
        <g transform="translate(428 70)" fill={ink}>
          <text x={70} y={35} fontSize="50" fontWeight="630" textAnchor="middle">
            {element.symbol}
          </text>
          <text x={70} y={69} fontSize="20" textAnchor="middle">
            {nuclide}
          </text>
          {label.map((text, i) => (
            <g key={i} transform={'translate(0 ' + (112 + i * 42) + ')'}>
              <circle r="8" fill={[red, blue, green][i]} />
              <text x={18} y={7} fontSize="19">
                {text}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </Bench>
  )
}
export function Phases(props: Session) {
  const [phase, change] = useState<Phase>('Solid')
  const [playing, play] = useState(allowMotion)
  const [speed, adjust] = useState(1)
  const [trail, showTrail] = useState(true)
  const [elapsed, update] = useState(0)
  const scene = useMemo(
    () => ({ dots: particles(phase), origin: particles(phase), trail: [] as string[] }),
    [phase],
  )
  const { dots, origin } = scene
  const { left, right, top, bottom } = region(phase)
  const target = 20
  useClock(playing, (dt) => {
    const next = elapsed + dt * speed
    if (phase === 'Solid') {
      dots.forEach((v, i) => {
        v.x = origin[i].x + 2.4 * Math.sin(next * 9 + i * 3)
        v.y = origin[i].y + 2.4 * Math.cos(next * 11 + i * 7)
      })
    } else {
      const count = Math.ceil(dt * speed * 100)
      for (let i = 0; i < count; i++) advance(dots, phase, (dt * speed) / count)
    }
    scene.trail.push(dots[target].x + ',' + dots[target].y)
    if (scene.trail.length > 120) scene.trail.shift()
    update(next)
  })
  const motion = { Solid: 'Vibration', Liquid: 'Rearrangement', Gas: 'Free flight' }[phase]
  const explanation = {
    Solid: 'Each particle vibrates around a fixed site. Its neighbours stay almost the same.',
    Liquid:
      'In a smaller region, particles collide frequently and can exchange neighbours. The boundary stands in for cohesion.',
    Gas: 'Particles cross the wider container and scatter in elastic collisions. They explore much more space.',
  }[phase]
  return (
    <Bench
      {...props}
      inputs={['Speed ' + speed + '×']}
      metrics={[
        ['Phase', phase],
        ['Particles', dots.length],
        ['Motion', motion],
      ]}
      rule="Same particle count · different constraints on motion"
      explanation={
        explanation +
        ' Solid sites follow small oscillations. The other views use hard disks in reflecting boxes. Speed changes the playback rate.'
      }
      rows={[
        ['Particle', 'Phase', 'x (display units)', 'y (display units)'],
        ...dots.map((p, i) => [i + 1, phase, p.x, p.y]),
      ]}
      controls={
        <>
          <div className="quick-formulas wide" role="group" aria-label="Phase">
            {(['Solid', 'Liquid', 'Gas'] as const).map((s) => (
              <button
                key={s}
                aria-pressed={phase === s}
                onClick={() => {
                  change(s)
                  update(0)
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <Range
            control={range('speed', 'Playback speed', '×', 1, 0.25, 2, 0.25)}
            value={speed}
            set={adjust}
          />
          <label className="tick">
            <input type="checkbox" checked={trail} onChange={(e) => showTrail(e.target.checked)} />
            Trace one particle
          </label>
          <small className="wide">
            The orange particle keeps the same identity. Compare how much space its path explores.
          </small>
        </>
      }
      toolbar={<PlayPause playing={playing} toggle={() => play(!playing)} />}
    >
      <svg
        viewBox="0 0 600 340"
        role="img"
        aria-label={phase + ' with ' + dots.length + ' particles. ' + explanation}
        className="lab-drawing"
      >
        <rect
          x={left}
          y={top}
          width={right - left}
          height={bottom - top}
          fill="#fefdf7"
          stroke={ink}
          strokeWidth={2}
          rx={6}
        />
        {phase !== 'Gas' && (
          <text x="300" y="80" fontSize={28} textAnchor="middle" fill={ink}>
            {phase}
          </text>
        )}
        {dots.map((p, i) => (
          <g key={i} transform={'translate(' + p.x + ' ' + p.y + ')'}>
            <circle r={radius} fill={i === target ? red : blue} stroke={white} strokeWidth=".7" />
            <circle cx="-3.5" cy="-3.5" r="3.1" fill="#ffffff70" />
          </g>
        ))}
        {trail && (
          <polyline
            points={scene.trail.join(' ')}
            fill="none"
            stroke={red}
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}
        <circle
          cx={dots[target].x}
          cy={dots[target].y}
          r={radius + 2}
          stroke={red}
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    </Bench>
  )
}
export function Walks(props: Session) {
  const [seed, choose] = useState(1361)
  const [step, set] = useState(25)
  const [playing, play] = useState(false)
  const walks = useMemo(() => paths(seed), [seed])
  const xs = walks.map((w) => w[step])
  const { mean, rms } = spread(xs)
  const max = Math.max(40, ...xs.map(Math.abs))
  const x = (n: number) => 300 + (n * 247) / max
  const timer = useRef(0)
  useClock(playing, (dt) => {
    timer.current += dt
    if (timer.current < 0.075) return
    timer.current = 0
    if (step >= 200) play(false)
    else set(step + 1)
  })
  return (
    <Bench
      {...props}
      metrics={[
        ['Simulated RMS', rms, 'steps'],
        ['Predicted RMS', Math.sqrt(step), 'steps'],
        ['Mean displacement', mean, 'steps'],
      ]}
      inputs={['n = ' + step, 'seed = ' + seed, '256 walkers']}
      rows={[
        ['Walker', 'Seed', 'Time step', 'Displacement'],
        ...xs.map((n, i) => [i + 1, seed, step, n]),
      ]}
      controls={
        <>
          <Range
            control={range('step', 'Number of steps', '', 25, 0, 200)}
            value={step}
            set={(n) => {
              play(false)
              set(n)
            }}
          />
          <div className="quick-formulas">
            {[0, 25, 100, 200].map((n) => (
              <button
                key={n}
                aria-pressed={step === n}
                onClick={() => {
                  play(false)
                  set(n)
                }}
              >
                {n}
              </button>
            ))}
          </div>
          <label className="field">
            Random seed
            <select value={seed} onChange={(e) => choose(Number(e.target.value))}>
              {[1361, 173, 8137, 34163].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <small>
            Each dot is one of 256 walkers. Switch seeds to repeat the experiment with a different set of
            steps.
          </small>
        </>
      }
      toolbar={
        <>
          <PlayPause
            playing={playing}
            toggle={() => {
              if (step === 200) set(0)
              play(!playing)
            }}
          />
          <button
            className="text-link"
            onClick={() => {
              set(0)
              play(false)
            }}
          >
            <RefreshCw size={15} />
            Rewind
          </button>
        </>
      }
      rule="RMS = √mean(x²)     ·     predicted RMS = √n"
      explanation="Only horizontal displacement counts. Opposing steps can cancel in the mean, but their squared displacements add. Four times as many steps give twice the predicted root-mean-square distance. A finite sample fluctuates around that prediction."
    >
      <svg
        role="img"
        aria-label={'Distribution of ' + xs.length + ' walkers after ' + step + ' steps'}
        className="lab-drawing"
        viewBox="0 0 600 340"
      >
        <text x="300" y="37" fontSize={21} fill={ink} textAnchor="middle">
          {step} steps · 256 walkers
        </text>
        <rect
          x={x(-Math.sqrt(step))}
          y={55}
          width={x(Math.sqrt(step)) - x(-Math.sqrt(step))}
          height={204}
          fill="#bbd8e6"
          opacity=".55"
        />
        <line x1="300" x2="300" y1="55" y2="259" stroke={ink} strokeDasharray="5 4" />
        {xs.map((v, i) => (
          <circle
            key={i}
            cx={x(v)}
            cy={60 + (193 * ((i * 73) % 256)) / 255}
            r={i === 0 ? 5 : 3.2}
            fill={i === 0 ? red : blue}
            opacity=".84"
          />
        ))}
        <path d="M53 263 H547" stroke={ink} />
        {[-1, -0.5, 0, 0.5, 1].map((f) => (
          <text key={f} x={x(f * max)} y="286" fontSize="16" fill={ink} textAnchor="middle">
            {f * max}
          </text>
        ))}
        <text x="300" y="319" fontSize={17} fill={ink} textAnchor="middle">
          Position · shaded band spans ±√n
        </text>
      </svg>
    </Bench>
  )
}

export function Cell(props: Session) {
  const [zinc, zn] = useState(1),
    [copper, cu] = useState(1)
  const [bridge, connect] = useState(true),
    [playing, play] = useState(allowMotion)
  const voltage = cellVoltage(zinc, copper)
  const options = [0.001, 0.01, 0.1, 1]
  const wire = 'M125 160V60H475V160'
  return (
    <Bench
      {...props}
      metrics={[
        ['Reversible EMF', voltage, 'V'],
        ['Quotient Q', zinc / copper],
        ['Steady current', bridge ? 'Possible' : 'Blocked'],
      ]}
      inputs={[
        'a(Zn²⁺) = ' + zinc,
        'a(Cu²⁺) = ' + copper,
        'Bridge ' + (bridge ? 'connected' : 'removed'),
      ]}
      rows={[
        ['Zinc ion activity', 'Copper ion activity', 'Bridge', 'Reversible EMF (V)'],
        [zinc, copper, bridge ? 'Connected' : 'Open', voltage],
      ]}
      rule="E ≈ 1.10 V − (0.05916 V / 2) log₁₀[a(Zn²⁺) / a(Cu²⁺)]"
      explanation={
        bridge
          ? 'Zinc oxidises at the negative anode. Electrons travel through the external load to the positive copper cathode. Anions move towards the zinc side and cations towards the copper side.'
          : 'With the ionic path broken, charge accumulates in the two solutions and sustained current stops. The displayed reversible potential is the value calculated from the activities, independent of the open circuit.'
      }
      controls={
        <>
          <label className="field">
            Zn²⁺ activity
            <select value={zinc} onChange={(e) => zn(Number(e.target.value))}>
              {options.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Cu²⁺ activity
            <select value={copper} onChange={(e) => cu(Number(e.target.value))}>
              {options.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label className="tick">
            <input type="checkbox" checked={bridge} onChange={(e) => connect(e.target.checked)} />
            Connect salt bridge
          </label>
          <small>
            Activities are dimensionless. Moving dots along the wire represent electrons. A factor of ten
            in Q changes the reversible voltage by about 30 mV.
          </small>
        </>
      }
      toolbar={
        bridge ? (
          <PlayPause playing={playing} toggle={() => play(!playing)} />
        ) : (
          <small>Bridge removed · motion stopped</small>
        )
      }
    >
      <svg
        className={'lab-drawing ' + (!playing ? 'freeze' : '')}
        role="img"
        aria-label={
          'Zinc anode on the left, copper cathode on the right. ' +
          (bridge ? 'Electron flow is left to right.' : 'No steady current.')
        }
        viewBox="0 0 600 365"
      >
        <path d={wire} fill="none" stroke={ink} strokeWidth="4" />
        {bridge && <path d={wire} fill="none" stroke={green} strokeWidth="10" className="current-path" />}
        <circle
          cx="300"
          cy="60"
          r="26"
          stroke={ink}
          strokeWidth={3}
          fill={bridge ? '#f7ce71' : '#e8eae8'}
        />
        <path d="M284 44l32 32m0-32-32 32" stroke={ink} strokeWidth={2} />
        <g fill={ink} textAnchor="middle" fontSize={19} fontWeight="600">
          <text x={182} y={39}>
            {bridge ? 'e⁻ →' : 'Open ionic path'}
          </text>
          <text x={399} y={39}>
            {bridge ? 'e⁻ →' : ''}
          </text>
          <text x={155} y={339}>
            Zn · Anode (−)
          </text>
          <text x={445} y={339}>
            Cu · Cathode (+)
          </text>
        </g>
        {[0, 1].map((i) => (
          <g key={i} transform={'translate(' + (i ? 351 : 59) + ' 0)'}>
            <rect x={0} y={196} width={190} height={105} fill={i ? '#b3d8ed' : '#dce7e3'} />
            <path d="M0 160V300H190V160" stroke={ink} strokeWidth={3} fill="none" />
            <rect
              x={i ? 100 : 42}
              y={113}
              width={48}
              height={157}
              fill={i ? '#b95323' : '#56778a'}
              stroke={ink}
              strokeWidth={2}
              rx="3"
            />
            <text
              x={i ? 124 : 66}
              y={149}
              textAnchor="middle"
              fontSize="19"
              fontWeight="640"
              fill={white}
            >
              {i ? 'Cu' : 'Zn'}
            </text>
            <text x={i ? 46 : 142} y={280} fontSize="18" textAnchor="middle" fill={ink}>
              {i ? 'Cu²⁺' : 'Zn²⁺'}
            </text>
          </g>
        ))}
        {bridge && (
          <g>
            <path
              d="M199 234 V170 Q199 140 229 140H371Q401 140 401 170V234"
              stroke={ink}
              strokeWidth="31"
              fill="none"
            />
            <path
              d="M199 234 V170 Q199 140 229 140H371Q401 140 401 170V234"
              stroke="#dfeac8"
              strokeWidth="27"
              fill="none"
            />
            <text x={300} y={114} fill={ink} textAnchor="middle" fontSize="18">
              Salt bridge
            </text>
            <text x={300} y={147} fill={ink} textAnchor="middle" fontSize="23" fontWeight="600">
              ← −　　 + →
            </text>
            <path
              d="M199 195v20l-6-7m6 7 6-7M401 195v20l-6-7m6 7 6-7"
              stroke={ink}
              strokeWidth={2}
              fill="none"
            />
          </g>
        )}
        {!bridge && (
          <text x={300} y={144} fill={red} textAnchor="middle" fontSize={18}>
            Bridge removed
          </text>
        )}
      </svg>
    </Bench>
  )
}
