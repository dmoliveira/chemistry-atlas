/** Pure numerical models. Inputs are in the units printed next to their controls. */
export type Values = Record<string, number>
export type Point = [number, number]
export type Metric = [label: string, value: number | string, unit?: string]
export type Series = { name: string; points: Point[]; dots?: boolean }
export type Chart = {
  x: string
  y: string
  series: Series[]
  mark?: Point
  bounds?: [number, number]
  zero?: boolean
}
export type Slider = {
  key: string
  label: string
  unit: string
  initial: number
  min: number
  max: number
  step: number
}
export type Select = { key: string; label: string; initial: number; options: [number, string][] }
export type Control = Slider | Select
export type Result = {
  metrics: Metric[]
  explanation: string
  chart: Chart
}
export type Model = {
  controls: Control[]
  rule: string
  compute: (v: Values) => Result
}
export function range(
  key: string,
  label: string,
  unit: string,
  initial: number,
  min: number,
  max: number,
  step = 1,
): Slider {
  return { key, label, unit, initial, min, max, step }
}
export function choose(key: string, label: string, initial: number, options: [number, string][]): Select {
  return { key, label, initial, options }
}
export function valuesFor(m: Model) {
  return Object.fromEntries(m.controls.map((c) => [c.key, c.initial])) as Values
}
export function sample(
  name: string,
  from: number,
  to: number,
  fn: (x: number) => number,
  steps = 120,
): Series {
  return {
    name,
    points: Array.from({ length: steps + 1 }, (_, i) => {
      const x = from + ((to - from) * i) / steps
      return [x, fn(x)]
    }),
  }
}
export function curve(x: string, y: string, line: Series, mark: Point, zero = true): Chart {
  return { x, y, series: [line], mark, zero }
}
export const fmt = (n: number, digits = 4) => {
  if (n === 0) return '0'
  if (Math.abs(n) < 1e-3 || Math.abs(n) >= 1e5) return n.toExponential(digits - 1).replace(/\.0+e/, 'e')
  return String(Number(n.toPrecision(digits)))
}
export const R = 8.31446261815324 // J mol⁻¹ K⁻¹ or kPa L mol⁻¹ K⁻¹
export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x))
