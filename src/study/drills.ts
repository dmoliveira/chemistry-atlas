import { shuffle } from './shuffle'
import { byId, course } from '../content/course'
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
