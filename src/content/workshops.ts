// Small enough to use in the course map, study records and search without
// loading simulations. Each chapter has four different application cases.
export const caseCount = 4
export const workshopInfo = {
  matter: ['Count atoms in water', 'particles'],
  atoms: ['Balance the charge', 'identity'],
  bonds: ['When bond arrows cancel', 'polarity'],
  reactions: ['Find the limiting reactant', 'limiting'],
  mixtures: ['Dilute a solution', 'dilution'],
  energy: ['Share a pulse of heat', 'heat'],
  rates: ['Follow a half-life', 'halflife'],
  acids: ['Climb the pH scale', 'ph'],
  cells: ['Budget a battery', 'capacity'],
  carbon: ['Weigh a polymer chain', 'averages'],
  solids: ['Cross the band gap', 'bands'],
  sensors: ['Read an unknown sample', 'calibration'],
  quantum: ['Fit a wave in a box', 'box'],
  simulation: ['Turn energy into force', 'forces'],
  transport: ['Trace a spreading cloud', 'walk'],
  data: ['Audit a model’s predictions', 'domain'],
} as const
export type Topic = keyof typeof workshopInfo
export const topics = Object.keys(workshopInfo) as Topic[]
export function isTopic(id: string): id is Topic {
  return Object.hasOwn(workshopInfo, id)
}
export function caseKey(topic: Topic, variant: number) {
  return topic + '/' + variant
}
export function caseLink(topic: Topic, variant = 0) {
  return '#/workshop/' + topic + (variant ? '?case=' + (variant + 1) : '')
}
export function nextCase(topic: Topic, solved: string[]) {
  for (let i = 0; i < caseCount; i++) if (!solved.includes(caseKey(topic, i))) return i
  return 0
}
