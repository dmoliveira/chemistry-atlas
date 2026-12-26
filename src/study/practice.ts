import { byId, lessons, type Entry } from '../content/catalogue'
import type { Question } from '../content/schema'
import { planProgress } from './itinerary'
import { retries, type StudyRecord } from './records'
import { shuffle } from './shuffle'

export type Problem =
  | { lesson: Entry; index: number; record: string; q?: never }
  | { lesson: Entry; index?: never; record?: never; q: Question }

function check(lesson: Entry, index: number) {
  return { lesson, index, record: lesson.id + '/' + index }
}

export function suggestedTopic(data: StudyRecord) {
  const next = planProgress(data)?.next
  if (next) return next.project ? next.id : byId.get(next.id)!.chapter.id
  return (byId.get(data.last) ?? lessons[0]).chapter.id
}

// Never insert a new chapter into a catch-up session. A missed item goes to
// the back when attempted again, so the next six don't starve older questions.
export function retrySet(data: StudyRecord, scope?: readonly string[]) {
  return retries(data)
    .filter((key) => !scope || scope.includes(key))
    .slice(0, 6)
    .map((key) => {
      const [id, index] = key.split('/')
      return check(byId.get(id)!, Number(index))
    })
}

export function questionSet(data: StudyRecord, topic: string, rng = Math.random) {
  const selected = lessons.filter((l) =>
    topic === 'studied' ? data.done.includes(l.id) : topic === 'all' || l.chapter.id === topic,
  )
  const pool = selected.flatMap((l) => [check(l, 0), check(l, 1)])
  const mix = topic === 'all' || topic === 'studied'
  function priority(key: string) {
    const last = data.attempts[key]
    return last && last.result !== 'independent' ? 0 : data.checks.includes(key) ? 2 : 1
  }
  // New material stays in teaching order. Shuffle ties when reviewing or
  // when a learner has deliberately asked to interleave chapters.
  return shuffle(pool, rng)
    .sort((a, b) => {
      const delta = priority(a.record) - priority(b.record)
      if (delta) return delta
      if (mix || priority(a.record) === 2) return 0
      return a.lesson.position - b.lesson.position || a.record.localeCompare(b.record)
    })
    .slice(0, 6)
}
