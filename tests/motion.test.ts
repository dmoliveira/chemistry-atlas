import test from 'node:test'
import assert from 'node:assert/strict'
import {
  advance,
  cellVoltage,
  particles,
  paths,
  radius,
  region,
  shells,
  spread,
} from '../src/labs/motion'
test('shells conserve electron count and the zinc cell follows the two-electron Nernst law', () => {
  for (let n = 0; n <= 18; n++) {
    const distribution = shells(n)
    assert.equal(
      distribution.reduce((s, x) => s + x, 0),
      n,
    )
    assert.ok(distribution[0] <= 2 && distribution[1] <= 8 && distribution[2] <= 8)
  }
  assert.deepEqual(shells(14), [2, 8, 4])
  assert.equal(cellVoltage(1, 1), 1.1)
  assert.ok(Math.abs(cellVoltage(0.1, 1) - 1.12958) < 1e-8)
})
test('elastic disks stay within the box, retain count and conserve kinetic energy', () => {
  for (const phase of ['Liquid', 'Gas'] as const) {
    const p = particles(phase)
    const energy = () => p.reduce((s, a) => s + a.vx ** 2 + a.vy ** 2, 0)
    const before = energy()
    for (let step = 0; step < 1000; step++) advance(p, phase, 0.01)
    const { left, right, top, bottom } = region(phase)
    assert.equal(p.length, 48)
    assert.ok(
      p.every(
        ({ x, y }) =>
          x >= left + radius && x <= right - radius && y >= top + radius && y <= bottom - radius,
      ),
    )
    assert.ok(Math.abs(energy() / before - 1) < 1e-10)
  }
})
test('reproducible one-dimensional walks have unit steps and illustrate square-root spreading', () => {
  const w = paths(1361)
  assert.deepEqual(w[0], paths(1361, 1)[0])
  assert.notDeepEqual(w[0], paths(173, 1)[0])
  for (const row of w) {
    assert.equal(row[0], 0)
    assert.ok(row.slice(1).every((x, i) => Math.abs(x - row[i]) === 1))
  }
  for (const t of [25, 100]) assert.ok(Math.abs(spread(w.map((row) => row[t])).rms - Math.sqrt(t)) < 0.5)
})
