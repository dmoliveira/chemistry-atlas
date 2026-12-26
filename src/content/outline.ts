import type { Lesson } from './schema.ts'
import { course } from './course.ts'

// Node tools and the Vite build both derive navigation from the same lesson
// bodies. Vite emits only these headings for the shell (see vite.config.ts).
export const outline: Pick<Lesson, 'id' | 'title' | 'ask' | 'lab' | 'revisit'>[][] = course.map(
  ({ lessons }) => lessons.map(({ id, title, ask, lab, revisit }) => ({ id, title, ask, lab, revisit })),
)
