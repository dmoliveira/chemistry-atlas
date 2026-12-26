import { valuesFor, type Model, type Values } from './model'

/** Publish only named numerical inputs and the chosen view. Never serialize study records or the current URL. */
export function settingsPath(id: string, model: Model, values: Values, diagram: boolean) {
  const query = new URLSearchParams()
  for (const control of model.controls) query.set(control.key, String(values[control.key]))
  query.set('_view', diagram ? 'diagram' : 'graph')
  return '#/lab/' + id + '?' + query
}

/** Reject unrecognised values instead of passing them into a simulation. */
export function readSettings(model: Model, search: string, initialView: boolean) {
  const query = new URLSearchParams(search)
  const values = valuesFor(model)
  for (const c of model.controls) {
    const raw = query.get(c.key)
    if (!raw || !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)) continue
    const value = Number(raw)
    if (!Number.isFinite(value)) continue
    if ('options' in c) {
      if (c.options.some(([n]) => n === value)) values[c.key] = value
    } else if (value >= c.min && value <= c.max) {
      const ticks = (value - c.min) / c.step
      if (Math.abs(ticks - Math.round(ticks)) < 1e-7) values[c.key] = value
    }
  }
  const view = query.get('_view')
  return { values, figure: view === 'diagram' || (view !== 'graph' && initialView) }
}
