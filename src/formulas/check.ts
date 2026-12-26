import { parseExpression } from './expression'
import type { Exercise, Trial } from './exercises'

export const firstTrials = 3
export type Finding = Trial & { value?: number; error?: string; pass: boolean }
export function checkFormula(exercise: Exercise, input: string, showExtra = false) {
  const calculate = parseExpression(input, Object.keys(exercise.inputs))
  function run(row: Trial): Finding {
    try {
      const value = calculate(row.values)
      const tolerance = Math.max(1e-7, Math.abs(row.target) * 0.0001)
      return { ...row, value, pass: Math.abs(value - row.target) <= tolerance }
    } catch (error) {
      return { ...row, pass: false, error: (error as Error).message }
    }
  }
  const rows = exercise.trials.slice(0, firstTrials).map(run)
  if (showExtra || rows.every((r) => r.pass)) rows.push(...exercise.trials.slice(firstTrials).map(run))
  const passed = rows.filter((r) => r.pass).length
  return { rows, passed, solved: passed === exercise.trials.length }
}
