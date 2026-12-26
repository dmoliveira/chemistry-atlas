// The titles also label saved items. Keep the diagrams and question bank lazy.
export const mathsTitles = {
  fractions: 'Fractions and percentages',
  signs: 'Signed changes',
  powers: 'Powers of ten and units',
  ratios: 'Direct and inverse proportions',
  means: 'Weighted means',
  roots: 'Squares, cubes and roots',
  lines: 'Slope and intercept',
  logs: 'Logarithms',
  decay: 'Exponential change',
  angles: 'Sines, cosines and angles',
  vectors: 'Adding vectors',
  area: 'Integrals as accumulated area',
  derivatives: 'Derivatives from nearby values',
  matrices: 'Matrices and eigenvectors',
  sets: 'Overlapping sets',
  errors: 'Absolute and squared errors',
} as const
export type MathsId = keyof typeof mathsTitles
export const mathsIds = Object.keys(mathsTitles) as MathsId[]
export const isMaths = (name: string): name is MathsId => Object.hasOwn(mathsTitles, name)
export const examplesPerTopic = 3
export const exerciseId = (key: MathsId, i: number) => key + '/' + i
export function validExercise(key: string) {
  const [id, n, rest] = key.split('/')
  return isMaths(id) && rest === undefined && /^\d$/.test(n) && Number(n) < examplesPerTopic
}
