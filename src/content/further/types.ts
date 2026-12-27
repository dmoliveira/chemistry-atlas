import type { Chart } from '../../labs/model.ts'
import type { Question } from '../schema.ts'

export type FurtherStudy = {
  title: string
  paragraphs: string[]
  chart?: Chart
  question: Question
  hint: string
}
