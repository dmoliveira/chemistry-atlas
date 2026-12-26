import { shuffle } from './shuffle'
import { byId, course } from '../content/catalogue'
import { calculations } from './calculations'

// The versioned link names the calculations and inputs, not a random seed.
// Previously shared questions keep working when new topics or skills are added.
const recipes = new Map(Object.values(calculations).flat())
const topics = course.map((c) => c.id)
export function skillsFor(topic: string) {
  return topics.includes(topic) ? calculations[topic].map(([id]) => byId.get(id)!) : []
}
function make(id: string, a: number, b: number, c: number) {
  return {
    lesson: byId.get(id)!,
    q: recipes.get(id)!(a, b, c),
    code: `${id}.${a}${b}${c}`,
  }
}
export type Drill = ReturnType<typeof make>

export function drawSet(topic: string, skill = 'all', rng = Math.random) {
  const pick = (n: number) => Math.floor(n * rng())
  const skills = skillsFor(topic).map((l) => l.id)
  let ids: string[]
  if (topic === 'all') {
    ids = shuffle(topics, rng)
      .slice(0, 6)
      .map((name) => {
        const list = calculations[name]
        return list[pick(list.length)][0]
      })
  } else if (skills.includes(skill)) {
    ids = Array<string>(6).fill(skill)
  } else if (skills.length === 3) {
    // One of each skill in each half of a chapter workout.
    ids = [...shuffle(skills, rng), ...shuffle(skills, rng)]
  } else {
    throw new Error('Unknown practice chapter')
  }
  const inputs = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10], rng)
  return ids.map((id, i) => make(id, inputs[i], 2 + pick(6), 1 + pick(5)))
}
export function setPath(deck: Drill[]) {
  return '#/practice?v=1&set=' + deck.map((d) => d.code).join(',')
}
export function readSet(search: string): Drill[] | null {
  if (search.length > 400) return null
  const params = new URLSearchParams(search)
  if (params.get('v') !== '1') return null
  const entries = params.get('set')?.split(',')
  if (!entries || entries.length !== 6) return null
  const result: Drill[] = []
  for (const code of entries) {
    const match = /^([a-z-]+)\.(10|[2-9])([2-7])([1-5])$/.exec(code)
    if (!match || !recipes.has(match[1])) return null
    const [, id, a, b, c] = match
    const item = make(id, Number(a), Number(b), Number(c))
    if (result.some((d) => d.q.prompt === item.q.prompt)) return null
    result.push(item)
  }
  return result
}

// Revisit skills missed on a worksheet without copying a student's answers
// into a link. Prefer previously unseen prompts, then fill from the same skills
// when a small recipe has fewer than six unused variants.
export function focusedSet(previous: Drill[], score: number[], rng = Math.random) {
  const skills = [...new Set(previous.filter((_, i) => score[i] !== 2).map((d) => d.lesson.id))]
  if (!skills.length) return []
  const used = new Set(previous.map((d) => d.q.prompt))
  const pools = skills.map((id) => {
    const candidates = new Map<string, Drill>()
    for (let a = 2; a <= 10; a++)
      for (let b = 2; b <= 7; b++)
        for (let c = 1; c <= 5; c++) {
          const item = make(id, a, b, c)
          candidates.set(item.q.prompt, item)
        }
    return shuffle([...candidates.values()], rng)
  })
  const output: Drill[] = []
  for (const allowRepeats of [false, true]) {
    while (output.length < 6) {
      const before = output.length
      for (const pool of pools) {
        const index = pool.findIndex((d) => allowRepeats || !used.has(d.q.prompt))
        if (index !== -1) output.push(...pool.splice(index, 1))
        if (output.length === 6) return output
      }
      if (before === output.length) break
    }
  }
  return output
}
