import { planById } from './itinerary'
import { byId, course, lessons } from '../content/course'
import { labById } from '../content/labs'
import { bySymbol } from '../content/elements'
import { films } from '../content/films'
import type { Question } from '../content/schema'

export const storageKey = 'chemistry-atlas:study:v1'
export type Recall = { due: number; step: number }
export type StudyRecord = {
  schema: 'chemistry-atlas/1'
  done: string[]
  saved: string[]
  checks: string[]
  tasks: string[]
  visited: string[]
  notes: Record<string, string>
  reviews: Record<string, Recall>
  last: string
  plan: string
  days: string[]
}
export const initial = (): StudyRecord => ({
  schema: 'chemistry-atlas/1',
  done: [],
  saved: [],
  checks: [],
  tasks: [],
  visited: [],
  notes: {},
  reviews: {},
  last: '',
  plan: '',
  days: [],
})
export function today(now = new Date()) {
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-')
}
export function toggle(items: string[], id: string) {
  return items.includes(id) ? items.filter((x) => x !== id) : [...items, id]
}
export const add = (items: string[], id: string) => (items.includes(id) ? items : [...items, id])
export function nextReview(previous: Recall | undefined, remembered: boolean, now = Date.now()): Recall {
  const steps = [1, 3, 7, 14, 30, 60, 120, 240, 365]
  const step = remembered ? Math.min((previous?.step ?? -1) + 1, steps.length - 1) : -1
  return { step, due: now + (step < 0 ? 10 * 60 * 1000 : steps[step] * 86400000) }
}
export function complete(d: StudyRecord, id: string, now = Date.now()): StudyRecord {
  const reviews = { ...d.reviews }
  const done = toggle(d.done, id)
  if (done.includes(id)) reviews[id] ??= { step: -1, due: now }
  else delete reviews[id]
  return { ...d, done, reviews, days: add(d.days, today(new Date(now))) }
}
export function resume(d: StudyRecord) {
  const pos = lessons.findIndex((l) => l.id === d.last)
  const start = pos < 0 ? 0 : pos
  return (
    [...lessons.slice(start), ...lessons.slice(0, start)].find((l) => !d.done.includes(l.id)) ??
    lessons[start]
  )
}
export function isCorrect(q: Question, input: string) {
  if (q.kind === 'choice') return input === q.correct
  const s = input.trim().replace(/^−/, '-')
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s)) return false
  const value = Number(s)
  const error = Math.abs(value - q.correct)
  // The allowance for floating-point subtraction must shrink with microscopic quantities.
  const rounding = 2 * Number.EPSILON * Math.max(Math.abs(value), Math.abs(q.correct))
  return Number.isFinite(value) && error <= q.tolerance + rounding
}
// Avoid exposing binary rounding noise. Only shorten an answer if the
// displayed value still passes the same grading rule used by the quiz.
export function displayAnswer(q: Question) {
  if (q.kind === 'choice') return q.correct
  const concise = String(Number(q.correct.toPrecision(6)))
  const value = isCorrect(q, concise) ? concise : String(q.correct)
  return value + (q.unit ? ' ' + q.unit : '')
}
export function validPage(key: string) {
  const [kind, id, extra] = key.split('/')
  if (extra !== undefined || !id) return false
  if (kind === 'lesson') return byId.has(id)
  if (kind === 'lab') return labById.has(id)
  if (kind === 'chapter' || kind === 'project') return course.some((c) => c.id === id)
  if (kind === 'element') return bySymbol.has(id)
  if (kind === 'film') return films.some((f) => f.id === id)
  return false
}

const object = (x: unknown): x is Record<string, unknown> =>
  !!x && typeof x === 'object' && !Array.isArray(x)
const parseError = 'This file is not a valid Chemistry Atlas backup. Your work is unchanged.'
export function parseRecord(raw: string): StudyRecord {
  if (raw.length > 6_000_000) throw Error(parseError)
  const d: unknown = JSON.parse(raw)
  if (
    !object(d) ||
    d.schema !== 'chemistry-atlas/1' ||
    !object(d.notes) ||
    !object(d.reviews) ||
    typeof d.last !== 'string' ||
    (d.last && !byId.has(d.last))
  )
    throw Error(parseError)
  function list(value: unknown, test: (s: string) => boolean) {
    if (
      !Array.isArray(value) ||
      value.length > 10000 ||
      !value.every((i) => typeof i === 'string' && test(i))
    )
      throw Error(parseError)
    return [...new Set<string>(value)]
  }
  const clean = initial()
  clean.done = list(d.done, (x) => byId.has(x))
  clean.saved = list(d.saved, validPage)
  clean.visited = list(d.visited, (x) => labById.has(x))
  clean.days = list(d.days, (x) => /^\d{4}-\d{2}-\d{2}$/.test(x))
  clean.checks = list(d.checks, (x) => /\/[01]$/.test(x) && byId.has(x.slice(0, -2)))
  clean.tasks = list(d.tasks, (x) => /\/[0-3]$/.test(x) && course.some((c) => c.id === x.slice(0, -2)))
  clean.last = d.last
  // Backups predating study plans still load. Unknown or retired plans fall back to the course.
  if (typeof d.plan === 'string' && planById.has(d.plan)) clean.plan = d.plan
  for (const [key, value] of Object.entries(d.notes)) {
    if (!validPage(key) || typeof value !== 'string' || value.length > 8000) throw Error(parseError)
    if (value.trim()) clean.notes[key] = value
  }
  for (const [id, r] of Object.entries(d.reviews)) {
    if (
      !byId.has(id) ||
      !object(r) ||
      typeof r.due !== 'number' ||
      !Number.isFinite(r.due) ||
      r.due < 0 ||
      r.due > 8e15 ||
      typeof r.step !== 'number' ||
      !Number.isInteger(r.step) ||
      r.step < -1 ||
      r.step > 8
    )
      throw Error(parseError)
    clean.reviews[id] = { step: r.step, due: r.due }
  }
  return clean
}
export function mergeRecords(local: StudyRecord, other: StudyRecord) {
  const data = {
    ...local,
    notes: { ...local.notes },
    reviews: { ...local.reviews },
    last: local.last || other.last,
    plan: local.plan || other.plan,
  }
  for (const k of ['done', 'saved', 'days', 'checks', 'tasks', 'visited'] as const)
    data[k] = Array.from(new Set([...local[k], ...other[k]]))
  for (const [k, note] of Object.entries(other.notes)) {
    const old = local.notes[k]
    const separator = '\n\n— Imported note —\n'
    const entries = new Set([...(old ? old.split(separator) : []), ...note.split(separator)])
    const merged = [...entries].join(separator)
    if (merged.length > 8000)
      throw Error('Combined note is too long. Export and shorten your note before merging.')
    data.notes[k] = merged
  }
  for (const [k, r] of Object.entries(other.reviews))
    if (!data.reviews[k] || r.due > data.reviews[k].due) data.reviews[k] = r
  return parseRecord(JSON.stringify(data))
}
