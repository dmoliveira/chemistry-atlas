import type { Numeric, Question } from '../schema.ts'

type Row = [string, string, string]

/** An investigation builds on the two original lesson checks. Its first
 * result can be used in the second question and the final written response. */
export type Session = {
  goal: string
  heading: string
  explanation: string[]
  comparison: {
    title: string
    setup: string
    columns: Row
    rows: Row[]
    conclusion: string
  }
  experiment: { prompt: string; expected: string }
  investigation: {
    title: string
    brief: string
    steps: [{ q: Numeric; hint: string }, { q: Question; hint: string }]
    reflection: string
    answer: string
  }
}
