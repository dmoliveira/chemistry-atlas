import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseExpression, maximumLength } from '../src/formulas/expression'
import { checkFormula } from '../src/formulas/check'
import { exercises } from '../src/formulas/exercises'
import { course } from '../src/content/catalogue'
import { topics, type Topic } from '../src/content/workshops'
const run = (expression: string) => parseExpression(expression, ['x', 'y'])([2, 3])
function close(a: number, b: number) {
  assert.ok(Number.isFinite(a) && Math.abs(a - b) < 1e-8 * Math.max(1, Math.abs(b)), a + ' vs ' + b)
}
test('the formula input follows ordinary mathematical precedence, powers, functions and signs', () => {
  for (const [expression, expected] of Object.entries({
    '2^3^2': 512,
    '2^-2': 0.25,
    '-2^2': -4,
    '(-2)^2': 4,
    '3 * -x^y': -24,
    '-.5 + 2. - 3e-1': 1.2,
    '4*1E+2 / x / 10': 20,
    '2**(-3)': 0.125,
    'ln(1) + abs(x - y) + log10(100)': 3,
    'sqrt(25) × (y − x) ÷ 2': 2.5,
    'acos(-1)/pi': 1,
    '1 - 2 - 4': -5,
  })) {
    close(run(expression), expected)
  }
})
test('only finite real arithmetic, listed variables and named functions are accepted', () => {
  for (const input of [
    '',
    '√',
    '(',
    '1)',
    'x y',
    '2x',
    '2(3)',
    '1.5.0',
    '1,5',
    'sqrt x',
    'sqrt()',
    'sqrt(-1)',
    '1 / (y - 3)',
    'acos(3)',
    'ln(0)',
    'log10(-1)',
    '10^500',
    '1e-520',
    '1e900',
    '1e309 / 1e309',
    'x=4',
    'Math.abs(-1)',
    'constructor',
    'x.toString()',
    'valueOf',
    'window',
    'true',
    '[1]',
    '1;2',
    '2%1',
    'x?.y',
    '1'.repeat(maximumLength + 1),
  ])
    assert.throws(() => run(input), Error, input)
  assert.equal(run('-'.repeat(maximumLength - 1) + '1'), -1)
})

// Check numerical fixtures using separate identities and units. For the
// oscillator, step the state explicitly without the closed-form multiplier.
const verify: Record<Topic, (target: number, ...args: number[]) => void> = {
  matter: (depth, mass, rho, area) => close(depth * 1e-7 * area * rho, mass * 1e-6),
  atoms: (q, p, _n, e) => close(q + e, p),
  bonds: (angle, dot, u, v) => {
    assert.ok(angle >= 0 && angle <= 180)
    close(Math.cos((angle * Math.PI) / 180) * u * v, dot)
  },
  reactions: (residual, b, c, d) => close(residual + 2 * c + d, 2 * b),
  mixtures: (vol, stock, target, final) => close(vol * stock, final * target),
  energy: (rise, power, time, mass, c) => close(mass * c * rise, power * time),
  rates: (half, first, last, bg, dt) => close((first - bg) * 2 ** (-dt / half) + bg, last),
  acids: (change, n, dose) => close((n + dose) * 10 ** change, n - dose),
  cells: (mean, low, high, idle, active) => close((mean - low) * idle, (high - mean) * active),
  carbon: (percent, a, x, b, y) => close((100 - percent) * b * y, percent * a * x),
  solids: (lambda, gap) => close(gap * lambda, 1239.84),
  sensors: (absorbance, raw, ref, dark) => close(10 ** -absorbance * (ref - dark) + dark, raw),
  quantum: (scale, area) => {
    assert.ok(scale > 0)
    close(area * scale * scale, 1)
  },
  simulation: (drift, dt, n) => {
    let x = 1,
      v = 0
    for (let step = 0; step < n; step++) [x, v] = [x + dt * v, v - dt * x]
    close((Math.hypot(x, v) ** 2 - 1) * 100, drift)
  },
  transport: (D, x, y, t) => close(2 * D * t, Math.hypot(x, y) ** 2 / 2),
  data: (mae, a, b, c) =>
    close(
      mae * 3,
      [a, b, c].reduce((s, x) => s + (x < 0 ? -x : x), 0),
    ),
}
test('all 16 broken formulas fail visibly and all 80 targets satisfy independent physical or numerical checks', () => {
  assert.deepEqual(
    Object.keys(exercises),
    course.map((c) => c.id),
  )
  for (const id of topics) {
    const x = exercises[id]
    assert.ok(x.title && x.goal && x.hint && x.why && x.extend)
    assert.equal(new Set(x.trials.map((t) => JSON.stringify(t.values))).size, 5)
    for (const t of x.trials) {
      assert.equal(t.values.length, Object.keys(x.inputs).length)
      assert.ok(t.clue && t.values.every(Number.isFinite))
      verify[id](t.target, ...t.values)
    }
    const broken = checkFormula(x, x.starter)
    assert.equal(broken.rows.length, 3, id)
    assert.ok(broken.passed < 3 && !broken.solved, id)
    const reference = checkFormula(x, x.solution)
    assert.ok(reference.solved && reference.passed === 5, id)
    for (const row of reference.rows) close(row.value!, row.target)
  }
})
test('extra cases expose constant assumptions and equivalent formulas pass even with different notation', () => {
  const x = exercises.matter
  const guessed = checkFormula(x, '10 * mass / (2.7 * area)')
  assert.equal(guessed.rows.length, 5)
  assert.equal(guessed.solved, false)
  assert.equal(guessed.rows[3].pass, false)
  assert.equal(checkFormula(x, 'mass / rho / area * 1e1').solved, true)
  assert.equal(checkFormula(x, '10*mass/rho/area + 0.0001').solved, false)
  assert.equal(checkFormula(x, x.starter, true).rows.length, 5)
  const problem = checkFormula(x, 'area / mass')
  assert.match(problem.rows[0].error!, /Division by zero/)
  assert.equal(problem.rows[1].error, undefined)
})
