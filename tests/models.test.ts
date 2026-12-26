import test from 'node:test'
import assert from 'node:assert/strict'
import { labs } from '../src/content/labs'
import { models } from '../src/labs/models'
import { valuesFor, type Values } from '../src/labs/model'
import { strongPH, finalBufferPH } from '../src/labs/classical'
import { boxEnergy, hc, polymer } from '../src/labs/engineering'
import { fit, grid, heldOut, oscillator, pair, standards } from '../src/labs/simulation'
const close = (n: number, v: number, tol = 1e-9) =>
  assert.ok(Math.abs(n - v) < tol, n + ' differs from ' + v)
function metric(id: string, key: number, params: Values = {}) {
  const model = models[id]
  const result = model.compute({ ...valuesFor(model), ...params })
  return Number(result.metrics[key][1])
}
test('all 2D plots have finite results at every corner of the supported input domain', () => {
  assert.deepEqual(
    Object.keys(models).sort(),
    labs
      .filter((l) => l.mode === '2D')
      .map((l) => l.id)
      .sort(),
  )
  for (const [id, m] of Object.entries(models)) {
    let cases: Values[] = [{}]
    for (const c of m.controls) {
      const opts = 'options' in c ? c.options.map(([n]) => n) : [c.min, c.initial, c.max]
      assert.ok(opts.includes(c.initial))
      cases = cases.flatMap((v) => opts.map((n) => ({ ...v, [c.key]: n })))
    }
    for (const v of cases) {
      const { metrics, chart } = m.compute(v)
      assert.ok(
        metrics.every(([, val]) => typeof val === 'string' || Number.isFinite(val)),
        id,
      )
      assert.ok(
        chart.series.length &&
          chart.series.every(
            (s) => s.points.length >= 2 && s.points.every((pt) => pt.every(Number.isFinite)),
          ),
        id,
      )
      if (chart.mark) assert.ok(chart.mark.every(Number.isFinite), id)
    }
  }
})
test('thin films, ideal gases, dilution and heat respect units and scaling', () => {
  close(metric('density', 0), 100)
  close(metric('density', 0, { area: 20 }), 50)
  close(metric('density', 1), 100)
  close(metric('gas', 0), 124.71694, 0.001)
  close(metric('gas', 0, { volume: 10 }), 2 * metric('gas', 0))
  close(metric('dilute', 0), 20)
  close(metric('dilute', 1), 1)
  close(metric('heat', 0), 10)
  close(metric('gibbs', 0, { temp: 300 }), 0)
  close(metric('gibbs', 0, { temp: 350 }), -4)
})
test('rates, reaction quotients, equivalence and buffer depletion', () => {
  close(metric('rates', 0), 10)
  close(metric('rates', 2, { n: 160 }), Math.LN2 / 10)
  close(metric('arrhenius', 0, { temp: 300 }), 1)
  close(metric('arrhenius', 0, { temp: metric('arrhenius', 2) }), 10)
  close(metric('equilibrium', 1) + metric('equilibrium', 2), 20)
  close(metric('equilibrium', 2) / metric('equilibrium', 1), 2)
  close(strongPH(0.1, 0.1, 25), 7)
  close(strongPH(0.1, 0.1, 0), 1)
  close(strongPH(0.1, 0.1, 50), 14 + Math.log10(2.5 / 75))
  assert.ok(strongPH(0.1, 0.1, 24.99) < 5 && strongPH(0.1, 0.1, 25.01) > 9)
  close(finalBufferPH(4.76, 10, 10, 0)!, 4.76)
  assert.equal(finalBufferPH(4.76, 10, 10, 10), null)
})
test('engineering checks cover runtime, chain means, photon cutoffs, absorption and surface coverage', () => {
  close(metric('capacity', 0), 14.8)
  close(polymer(100, 1000, 0).dispersity, 1)
  close(polymer(100, 1000, 1).dispersity, 1)
  assert.ok(polymer(100, 1000, 0.1).dispersity > 1)
  close(hc, 1239.842, 0.001)
  close(metric('bands', 1), 1107, 0.1)
  close(metric('optics', 1, { length: 2 }), 10)
  close(metric('adsorb', 0), 50)
})
test('the electron-in-a-box density integrates to unity, includes nodes and follows the energy law', () => {
  close(boxEnergy(1, 1), 0.37603, 0.0001)
  close(boxEnergy(2, 2), boxEnergy(1, 1))
  close(metric('wave', 2, { state: 2, fraction: 50 }), 0)
  for (let state = 1; state <= 6; state++) {
    const m = models.wave
    const { points } = m.compute({ ...valuesFor(m), state, length: 1.5 }).chart.series[0]
    close(
      points.reduce((s, [, y]) => s + (y * 1.5) / (points.length - 1), 0),
      1,
    )
  }
})
test('finite differences confirm pair force and minimum', () => {
  close(pair(1, 1, 2).energy, 0)
  close(pair(2 ** (1 / 6), 1, 2).force, 0)
  close(pair(2 ** (1 / 6), 1, 2).energy, -2)
  const dr = 1e-6
  for (const r of [0.96, 1.12, 1.5, 2.8]) {
    close(pair(r, 1, 1).force, -(pair(r + dr, 1, 1).energy - pair(r - dr, 1, 1).energy) / (2 * dr), 1e-6)
  }
})
test('numerical conservation is distinct from stability and accuracy', () => {
  const euler = oscillator(0.2, 20, false),
    vv = oscillator(0.2, 20, true)
  close(euler[20].energy, 0.5 * 1.04 ** 20)
  assert.ok(vv.every((p) => Math.abs(p.energy - 0.5) < 0.006))
  for (const r of [0.25, 0.5, 0.6]) {
    const a = grid(r, 15)
    close(
      a.reduce((s, x) => s + x, 0),
      1,
    )
    assert.equal(
      a.some((x) => x < 0),
      r > 0.5,
    )
  }
})
test('changing held-out signals never changes fitted parameters', () => {
  const a = fit(standards, heldOut),
    b = fit(standards, [[2, 1000]])
  close(a.slope, b.slope)
  close(a.intercept, b.intercept)
  assert.ok(b.mae > a.mae && a.mae < a.baseline)
  assert.ok(metric('fit', 1, { outlier: 1 }) > a.mae)
})
