import type { Lesson } from './schema.ts'
import { calculations } from '../study/calculations.ts'
import { course } from './course.ts'

// Node tools and the Vite build both derive navigation from the same lesson
// bodies. Vite emits only these headings for the shell (see vite.config.ts).
const drills = new Set(
  Object.values(calculations)
    .flat()
    .map(([id]) => id),
)
type Heading = Pick<Lesson, 'id' | 'title' | 'ask' | 'lab' | 'revisit'> & {
  drill?: true
  goal: string
  caseTitle: string
  problemTitle: string
  furtherTitle?: string
}
export const outline: Heading[][] = course.map(({ lessons }) =>
  lessons.map(({ id, title, ask, lab, revisit, session, tutorial, further }) => ({
    goal: session.goal,
    caseTitle: session.investigation.title,
    problemTitle: tutorial.problem.title,
    furtherTitle: further?.title,
    id,
    title,
    ask,
    lab,
    revisit,
    drill: drills.has(id) ? true : undefined,
  })),
)
