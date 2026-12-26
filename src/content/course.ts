import { chapters } from './chapters'
import type { Lesson } from './schema'
import { matter } from './matter'
import { atoms } from './atoms'
import { bonds } from './bonds'
import { reactions } from './reactions'
import { mixtures } from './mixtures'
import { energy } from './energy'
import { rates } from './rates'
import { acids } from './acids'
import { cells } from './cells'
import { carbon } from './carbon'
import { solids } from './solids'
import { sensors } from './sensors'
import { quantum } from './quantum'
import { simulation } from './simulation'
import { transport } from './transport'
import { data } from './data'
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
