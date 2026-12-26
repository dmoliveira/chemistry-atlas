import { chapters } from './chapters'
import { outline } from './outline'

export const course = chapters.map((c, i) => ({ ...c, lessons: outline[i] }))
export const lessons = course.flatMap((chapter) =>
  chapter.lessons.map((item, i) => ({ ...item, chapter, position: i + 1, lab: item.lab ?? chapter.lab })),
)
export type Entry = (typeof lessons)[number]
export type Module = (typeof course)[number]
export const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]))
export const serial = (n: number) => String(n).padStart(2, '0')
