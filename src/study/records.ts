import { isMaths, validExercise } from '../content/maths'
import { stages, validSkill } from '../content/checkpoints'
import { caseCount, caseKey, isTopic, type Topic } from '../content/workshops'
import { planById } from './itinerary'
import { byId, course, lessons } from '../content/catalogue'
import { labById } from '../content/labs'
import { bySymbol } from '../content/elements'
import { films } from '../content/films'
import type { Question } from '../content/schema'

export const storageKey = 'chemistry-atlas:study:v1'
export type Recall = { due: number; step: number }
export type Result = 'missed' | 'assisted' | 'independent'
export type Attempt = { result: Result; at: number }
export type StudyRecord = {
  schema: 'chemistry-atlas/1'
  done: string[]
  saved: string[]
  checks: string[]
  attempts: Record<string, Attempt>
  skills: Record<string, Attempt & { form: 0 | 1 }>
  cases: string[]
  independentCases: string[]
  investigations: Partial<Record<string, 1 | 2>>
  further: string[]
  maths: string[]
  debugged: string[]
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
  attempts: {},
  skills: {},
  cases: [],
  independentCases: [],
  investigations: {},
  further: [],
  maths: [],
  debugged: [],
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
// Keep only the latest outcome per check. Never save a learner’s actual answer.
// A later independent answer clears a retry without erasing past solved credit.
export function recordAttempt(
  d: StudyRecord,
  key: string,
  result: Result,
  now = Date.now(),
): StudyRecord {
  const at = Math.max(now, (d.attempts[key]?.at ?? -1) + 1)
  return {
    ...d,
    checks: result === 'missed' ? d.checks : add(d.checks, key),
    attempts: { ...d.attempts, [key]: { result, at } },
    days: add(d.days, today(new Date(now))),
  }
}

// A case can be replayed without losing the furthest completed step.
export function solveStep(d: StudyRecord, id: string, step: 1 | 2): StudyRecord {
  if ((d.investigations[id] ?? 0) >= step) return d
  return {
    ...d,
    investigations: { ...d.investigations, [id]: step },
    days: add(d.days, today()),
  }
}

export function finishCase(
  d: StudyRecord,
  topic: Topic,
  variant: number,
  independent: boolean,
): StudyRecord {
  const key = caseKey(topic, variant)
  return {
    ...d,
    cases: add(d.cases, key),
    independentCases: independent ? add(d.independentCases, key) : d.independentCases,
    days: add(d.days, today()),
  }
}

export function retries(d: StudyRecord) {
  return Object.keys(d.attempts)
    .filter((key) => d.attempts[key].result !== 'independent')
    .sort((a, b) => d.attempts[a].at - d.attempts[b].at || a.localeCompare(b))
}

export function numericValue(input: string) {
  if (input.length > 128) return null
  const raw = input.trim().replaceAll('−', '-')
  // Accept plain numbers, calculator notation and the powers of ten used in the text.
  const s = raw.replace(
    /^(?:(.+?)\s*[×x*]\s*)?10(?:\^([+\-]?\d+)|([⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))$/u,
    (_, mantissa, power, raised) =>
      (mantissa ?? '1') + 'e' + (power ?? raised.normalize('NFKC').replace('−', '-')),
  )
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(s)) return null
  const number = Number(s)
  if (!Number.isFinite(number) || (number === 0 && /[1-9]/.test(s.split(/e/i)[0]))) return null
  return number
}

export function isCorrect(q: Question, input: string) {
  if (q.kind === 'choice') return input === q.correct
  const value = numericValue(input)
  if (value === null) return false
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
  if (kind === 'workshop') {
    const [topic, query, tail] = id.split('?')
    return (
      isTopic(topic) &&
      tail === undefined &&
      (query === undefined || (/^case=[2-9]$/.test(query) && Number(query.slice(5)) <= caseCount))
    )
  }
  if (kind === 'maths') return isMaths(id)
  if (kind === 'checkpoint') return stages.some((s) => s.id === id)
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
const validCheck = (key: string) => /\/[01]$/.test(key) && byId.has(key.slice(0, -2))
function isAttempt(entry: unknown): entry is Attempt {
  return (
    object(entry) &&
    (entry.result === 'missed' || entry.result === 'assisted' || entry.result === 'independent') &&
    typeof entry.at === 'number' &&
    Number.isSafeInteger(entry.at) &&
    entry.at >= 0 &&
    entry.at <= 8e15
  )
}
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
  const validCase = (key: string) => {
    const [topic, index, extra] = key.split('/')
    return isTopic(topic) && extra === undefined && /^\d$/.test(index) && Number(index) < caseCount
  }
  if (d.maths !== undefined) clean.maths = list(d.maths, validExercise)
  if (d.cases !== undefined) clean.cases = list(d.cases, validCase)
  if (d.independentCases !== undefined)
    clean.independentCases = list(d.independentCases, (key) => clean.cases.includes(key))
  clean.done = list(d.done, (x) => byId.has(x))
  clean.saved = list(d.saved, validPage)
  clean.visited = list(d.visited, (x) => labById.has(x))
  clean.days = list(d.days, (x) => /^\d{4}-\d{2}-\d{2}$/.test(x))
  clean.checks = list(d.checks, validCheck)
  if (d.attempts !== undefined) {
    if (!object(d.attempts)) throw Error(parseError)
    for (const [key, entry] of Object.entries(d.attempts)) {
      if (
        !validCheck(key) ||
        !isAttempt(entry) ||
        (entry.result !== 'missed' && !clean.checks.includes(key))
      )
        throw Error(parseError)
      clean.attempts[key] = { result: entry.result, at: entry.at }
    }
  }
  if (d.skills !== undefined) {
    if (!object(d.skills)) throw Error(parseError)
    for (const [key, entry] of Object.entries(d.skills)) {
      if (
        !validSkill(key) ||
        !isAttempt(entry) ||
        !('form' in entry) ||
        (entry.form !== 0 && entry.form !== 1)
      )
        throw Error(parseError)
      clean.skills[key] = { result: entry.result, at: entry.at, form: entry.form }
    }
  }
  if (d.further !== undefined) clean.further = list(d.further, (id) => byId.has(id))
  if (d.investigations !== undefined) {
    if (!object(d.investigations)) throw Error(parseError)
    for (const [id, step] of Object.entries(d.investigations)) {
      if (!byId.has(id) || (step !== 1 && step !== 2)) throw Error(parseError)
      clean.investigations[id] = step
    }
  }
  if (d.debugged !== undefined) clean.debugged = list(d.debugged, (id) => course.some((c) => c.id === id))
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
function latest<T extends Attempt>(local: Record<string, T>, other: Record<string, T>) {
  const merged = { ...local }
  for (const [key, entry] of Object.entries(other)) {
    const here = merged[key]
    if (!here || entry.at > here.at) merged[key] = entry
  }
  return merged
}
export function mergeRecords(local: StudyRecord, other: StudyRecord) {
  const data = {
    ...local,
    notes: { ...local.notes },
    investigations: { ...local.investigations },
    attempts: latest(local.attempts, other.attempts),
    skills: latest(local.skills, other.skills),
    reviews: { ...local.reviews },
    last: local.last || other.last,
    plan: local.plan || other.plan,
  }
  for (const k of [
    'done',
    'saved',
    'days',
    'checks',
    'further',
    'tasks',
    'debugged',
    'visited',
    'cases',
    'independentCases',
    'maths',
  ] as const)
    data[k] = Array.from(new Set([...local[k], ...other[k]]))
  for (const [id, step] of Object.entries(other.investigations))
    if (step && step > (data.investigations[id] ?? 0)) data.investigations[id] = step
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
