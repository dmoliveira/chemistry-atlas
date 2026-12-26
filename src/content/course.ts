import { chapters } from './chapters.ts'
import type { Lesson } from './schema.ts'
import { matter } from './matter.ts'
import { atoms } from './atoms.ts'
import { bonds } from './bonds.ts'
import { reactions } from './reactions.ts'
import { mixtures } from './mixtures.ts'
import { energy } from './energy.ts'
import { rates } from './rates.ts'
import { acids } from './acids.ts'
import { cells } from './cells.ts'
import { carbon } from './carbon.ts'
import { solids } from './solids.ts'
import { sensors } from './sensors.ts'
import { quantum } from './quantum.ts'
import { simulation } from './simulation.ts'
import { transport } from './transport.ts'
import { data } from './data.ts'
const groups: Record<string, Lesson[]> = {
  matter,
  atoms,
  bonds,
  reactions,
  mixtures,
  energy,
  rates,
  acids,
  cells,
  carbon,
  solids,
  sensors,
  quantum,
  simulation,
  transport,
  data,
}
export const course = chapters.map((c) => ({ ...c, lessons: groups[c.id] }))
export const lessons = course.flatMap((chapter) =>
  chapter.lessons.map((item, i) => ({ ...item, chapter, position: i + 1, lab: item.lab ?? chapter.lab })),
)
export type Reading = (typeof lessons)[number]
export type Module = (typeof course)[number]
export const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]))
export const serial = (n: number) => String(n).padStart(2, '0')
