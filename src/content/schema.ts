import type { Tutorial } from './tutorials/types.ts'
import type { FurtherStudy } from './further/types.ts'
import type { Session } from './sessions/types.ts'

/** Text is plain Unicode. Never interpret notebook or course text as HTML. */
type Common = { prompt: string; why: string }

export type Choice = Common & { kind: 'choice'; correct: string; options: string[] }
export type Numeric = Common & { kind: 'numeric'; correct: number; unit: string; tolerance: number }
export type Question = Choice | Numeric

export type Lesson = {
  id: string
  title: string
  session: Session
  tutorial: Tutorial
  further?: FurtherStudy
  ask: string
  idea: string
  rule: string
  /** Earlier lesson for a targeted refresher. Only the first lesson has no predecessor. */
  revisit?: string
  /** Ask just before revealing the final step of the example. */
  pause: string
  worked: string[]
  hints: [string, string]
  connection: string
  checks: [Question, Question]
  recall: [string, string]
  lab?: string
}

export function choice(prompt: string, correct: string, b: string, c: string, why: string): Choice {
  return { kind: 'choice', prompt, correct, options: [correct, b, c], why }
}

export function number(
  prompt: string,
  correct: number,
  unit: string,
  why: string,
  tolerance = 0,
): Numeric {
  return { kind: 'numeric', prompt, correct, unit, why, tolerance }
}
