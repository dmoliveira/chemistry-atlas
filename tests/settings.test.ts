import test from 'node:test'
import assert from 'node:assert/strict'
import { models } from '../src/labs/models'
import { readSettings, settingsPath } from '../src/labs/settings'
import { valuesFor } from '../src/labs/model'

test('all twenty numerical labs round-trip their defaults, extrema, view and select options', () => {
  for (const [id, model] of Object.entries(models)) {
    const defaults = valuesFor(model)
    for (const control of model.controls) {
      const options =
        'options' in control
          ? control.options.map(([n]) => n)
          : [control.min, control.initial, control.max]
      for (const n of options) {
        const values = { ...defaults, [control.key]: n }
        for (const figure of [true, false]) {
          const path = settingsPath(id, model, { ...values, privateNote: 1234 }, figure)
          assert.ok(path.startsWith('#/lab/' + id + '?'))
          assert.ok(!path.includes('privateNote'))
          assert.deepEqual(
            readSettings(model, path.split('?')[1], !figure),
            { values, figure },
            id + ' ' + control.key + ' ' + n,
          )
        }
      }
    }
  }
})

test('settings reject invalid controls and reproduce the 54 mW sensor project exactly', () => {
  const model = models.capacity
  const invalid = readSettings(
    model,
    'load=0.0545&voltage=-4&capacity=1e999&efficiency=0x50&notes=private&_view=invalid',
    true,
  )
  assert.deepEqual(invalid, { values: valuesFor(model), figure: true })
  const config = readSettings(model, 'load=0.054&_view=graph', true)
  assert.equal(config.figure, false)
  assert.equal(config.values.load, 0.054)
  const runtime = model.compute(config.values).metrics[0][1]
  assert.ok(Math.abs(Number(runtime) - (3.7 * 2 * 0.8) / 0.054) < 1e-8)
})
