import { choose, curve, range, sample, type Model, type Point, type Series } from './model'
export function pair(r: number, sigma: number, epsilon: number) {
  const u = (sigma / r) ** 6
  return { energy: 4 * epsilon * (u * u - u), force: (24 * epsilon * (2 * u * u - u)) / r }
}
export function oscillator(dt: number, steps: number, verlet: boolean) {
  let x = 1,
    v = 0
  const path = [{ x, v, energy: (x * x + v * v) / 2 }]
  for (let i = 0; i < steps; i++) {
    if (verlet) {
      v -= (dt * x) / 2
      x += dt * v
      v -= (dt * x) / 2
    } else {
      const oldX = x
      x += dt * v
      v -= dt * oldX
    }
    path.push({ x, v, energy: (x * x + v * v) / 2 })
  }
  return path
}
export function grid(r: number, steps: number, n = 31) {
  let field = Array.from({ length: n }, (_, i) => Number(i === Math.floor(n / 2)))
  for (let t = 0; t < steps; t++) {
    const prev = field
    field = prev.map((v, i) => v + r * (prev[(i + 1) % n] - 2 * v + prev[(i + n - 1) % n]))
  }
  return field
}
const sum = (a: number[]) => a.reduce((s, v) => s + v, 0)
const mean = (p: Point[], axis: 0 | 1) => sum(p.map((v) => v[axis])) / p.length
export const standards: Point[] = [
  [0, 1.1],
  [1, 2.8],
  [2, 5.1],
  [3, 7.2],
  [4, 8.8],
  [5, 11.1],
]
export const heldOut: Point[] = [
  [0.5, 2.2],
  [2.5, 5.9],
  [4.5, 10.1],
]
export function fit(training: Point[], test: Point[]) {
  const x = mean(training, 0),
    y = mean(training, 1)
  const denominator = sum(training.map(([a]) => (a - x) ** 2))
  if (denominator === 0 || !training.length || !test.length)
    throw Error('Need distinct standards and a held-out set.')
  const slope = sum(training.map(([a, b]) => (a - x) * (b - y))) / denominator
  const intercept = y - slope * x
  const predict = (v: number) => slope * v + intercept
  const mae = (f: (a: number) => number) => sum(test.map(([a, b]) => Math.abs(b - f(a)))) / test.length
  return { slope, intercept, predict, average: y, mae: mae(predict), baseline: mae(() => y) }
}
export const simulation: Record<string, Model> = {
  potential: {
    controls: [
      range('ratio', 'Separation r / σ', '', 1.122, 0.85, 3, 0.001),
      range('sigma', 'Size σ', 'nm', 0.34, 0.2, 0.6, 0.01),
      range('epsilon', 'Well depth ε', 'kJ/mol', 1, 0.1, 5, 0.1),
    ],
    rule: 'U = 4ε [(σ/r)¹² − (σ/r)⁶]     ·     F = −dU / dr',
    compute: ({ ratio, sigma, epsilon }) => {
      const { energy, force } = pair(ratio * sigma, sigma, epsilon)
      const chart = curve(
        'Separation r / σ',
        'Energy (kJ/mol)',
        sample('Pair energy', 0.85, 3, (x) => pair(x * sigma, sigma, epsilon).energy, 320),
        [ratio, energy],
      )
      chart.bounds = [-1.15 * epsilon, 3 * epsilon]
      return {
        metrics: [
          ['Potential', energy, 'kJ/mol'],
          ['Radial force', force, 'kJ/(mol nm)'],
          ['Distance', ratio * sigma, 'nm'],
        ],
        explanation:
          (force > 0
            ? 'Positive radial force pushes the pair apart. '
            : 'Negative radial force draws the pair together. ') +
          'At r = σ the potential crosses zero. The minimum instead occurs at r / σ = 2^(1/6) ≈ 1.12246. The graph stops at 3ε. CSV data retain the full values.',
        chart,
      }
    },
  },
  verlet: {
    controls: [
      range('dt', 'Time step', 'reduced units', 0.2, 0.05, 0.5, 0.01),
      range('step', 'Inspect step', '', 20, 0, 20),
      choose('metric', 'Plot', 1, [
        [1, 'Total energy'],
        [0, 'Position'],
      ]),
    ],
    rule: 'E = (x² + v²) / 2     ·     a = −x',
    compute: ({ dt, step, metric }) => {
      const vv = oscillator(dt, 20, true),
        eu = oscillator(dt, 20, false)
      const data = (name: string, path: typeof vv): Series => ({
        name,
        points: path.map((p, i) => [i, metric ? p.energy : p.x]),
      })
      return {
        metrics: [
          ['Verlet energy drift', 100 * (2 * vv[step].energy - 1), '%'],
          ['Euler energy drift', 100 * (2 * eu[step].energy - 1), '%'],
          ['Elapsed time', step * dt, 'reduced'],
        ],
        explanation:
          'The exact energy is 0.5. Explicit Euler grows in energy even for small time steps. Velocity Verlet alternates two half velocity updates with one position update. Its energy error oscillates in this stable range.',
        chart: {
          x: 'Step index',
          y: metric ? 'Energy (reduced)' : 'Position (reduced)',
          zero: true,
          mark: [step, metric ? vv[step].energy : vv[step].x],
          series: [
            data('Velocity Verlet', vv),
            data('Explicit Euler', eu),
            sample('Exact', 0, 20, (i) => (metric ? 0.5 : Math.cos(i * dt))),
          ],
        },
      }
    },
  },
  stencil: {
    controls: [
      range('r', 'Diffusion number r', '', 0.25, 0, 0.7, 0.01),
      range('steps', 'Time steps', '', 8, 0, 20),
    ],
    rule: 'cᵢ′ = cᵢ + r (cᵢ₋₁ − 2cᵢ + cᵢ₊₁)     ·     r = D Δt / Δx²',
    compute: ({ r, steps }) => {
      const field = grid(r, steps)
      return {
        metrics: [
          ['Sum over grid', sum(field)],
          ['Lowest value', Math.min(...field)],
          ['Stability', r > 0.5 ? 'Unstable' : 'Within limit'],
        ],
        explanation:
          (r > 0.5
            ? 'The centre coefficient is negative. Oscillations can grow and manufacture negative concentrations. '
            : 'Each value is a weighted average with nonnegative coefficients. ') +
          'The total alone cannot diagnose instability because neighbour contributions still cancel around the periodic grid.',
        chart: {
          x: 'Grid site',
          y: 'Amount per site',
          zero: true,
          series: [
            { name: 'After ' + steps + ' steps', points: field.map((v, i) => [i, v]) },
            { name: 'Initial pulse', points: grid(r, 0).map((v, i) => [i, v]) },
          ],
        },
      }
    },
  },
  fit: {
    controls: [
      choose('outlier', 'Last standard', 0, [
        [0, 'Original reading · 11.1'],
        [1, 'Outlier · 25.0'],
      ]),
      range('probe', 'New sample', 'mM', 2.5, 0, 6, 0.1),
    ],
    rule: 'ŷ = b + mx     ·     MAE = mean |y − ŷ|',
    compute: ({ outlier, probe }) => {
      const train: Point[] = standards.map(([x, y]) => [x, outlier && x === 5 ? 25 : y])
      const f = fit(train, heldOut)
      return {
        metrics: [
          ['Predicted signal', f.predict(probe)],
          ['Held-out MAE', f.mae],
          ['Baseline MAE', f.baseline],
        ],
        explanation:
          'The least-squares line uses only the six standards. The baseline always predicts their mean. Both errors use the three held-out points.' +
          (probe > 5
            ? ' This probe is outside the training range. Treat its prediction as extrapolation.'
            : ''),
        chart: {
          x: 'Concentration (mM)',
          y: 'Signal (a.u.)',
          zero: true,
          mark: [probe, f.predict(probe)],
          series: [
            sample('Fit', 0, 6, f.predict),
            sample('Mean', 0, 6, () => f.average),
            { name: 'Standards', points: train, dots: true },
            { name: 'Held out', points: heldOut, dots: true },
          ],
        },
      }
    },
  },
}
