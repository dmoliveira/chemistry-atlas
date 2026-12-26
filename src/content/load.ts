import type { Lesson } from './schema'
import type { Reading } from './course'
import { byId } from './catalogue'

// Keep chapter boundaries in the production bundle so opening a lesson does
// not require the other fifteen sets of examples and answer explanations.
const loaders: Record<string, () => Promise<Lesson[]>> = {
  matter: () => import('./matter').then((m) => m.matter),
  atoms: () => import('./atoms').then((m) => m.atoms),
  bonds: () => import('./bonds').then((m) => m.bonds),
  reactions: () => import('./reactions').then((m) => m.reactions),
  mixtures: () => import('./mixtures').then((m) => m.mixtures),
  energy: () => import('./energy').then((m) => m.energy),
  rates: () => import('./rates').then((m) => m.rates),
  acids: () => import('./acids').then((m) => m.acids),
  cells: () => import('./cells').then((m) => m.cells),
  carbon: () => import('./carbon').then((m) => m.carbon),
  solids: () => import('./solids').then((m) => m.solids),
  sensors: () => import('./sensors').then((m) => m.sensors),
  quantum: () => import('./quantum').then((m) => m.quantum),
  simulation: () => import('./simulation').then((m) => m.simulation),
  transport: () => import('./transport').then((m) => m.transport),
  data: () => import('./data').then((m) => m.data),
}
const requests = new Map<string, Promise<Reading>>()

export function loadReading(id: string) {
  const existing = requests.get(id)
  if (existing) return existing
  const heading = byId.get(id)!
  const { lessons: _headings, ...chapter } = heading.chapter
  const request = loaders[chapter.id]().then((items) => {
    const lesson = items[heading.position - 1]
    if (lesson?.id !== id) throw Error('Course index is out of date.')
    return {
      ...lesson,
      chapter: { ...chapter, lessons: items },
      position: heading.position,
      lab: heading.lab,
    }
  })
  requests.set(id, request)
  return request
}
