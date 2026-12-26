import { lessons } from './course.ts'

// Reference pages need every equation, without every worked example.
export const equations: Record<string, string> = Object.fromEntries(
  lessons.map(({ id, rule }) => [id, rule]),
)
