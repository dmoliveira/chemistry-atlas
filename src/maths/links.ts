import { mathsIds, type MathsId } from '../content/maths'

export const bands = [
  'Numbers and units',
  'Reading a relationship',
  'Shapes and change',
  'Computational models',
]
// Each list starts with a suggested application. Lessons with no substantial
// mathematical prerequisite keep the ordinary reader.
const uses: Record<MathsId, string> = {
  fractions: 'substances yield partial defects unit-cell adsorption',
  signs:
    'uncertainty identity formal-charge bond-types redox first-law enthalpy voltage corrosion galvanic',
  powers: 'units moles pressure spectra waves',
  ratios:
    'density photons formulas ratios limiting ideal-gas molarity dilution heat titration chains bands capacity surface membranes',
  means: 'isotopes averages baseline',
  roots:
    'crystal-density orders equilibrium strength solubility-product noise vibration potential trajectory walk diffusion-grid',
  lines: 'calibration rates gibbs beer',
  logs: 'ph buffer nernst entropy transmission',
  decay: 'halflife activation',
  angles: 'diffraction geometry box',
  vectors: 'polarity periodic-box',
  area: 'faraday phase-energy probability',
  derivatives: 'forces flux verlet',
  matrices: 'eigen basis',
  sets: 'features split',
  errors: 'metrics domain',
}
export const applications = Object.fromEntries(
  mathsIds.map((key) => [key, uses[key].split(' ')]),
) as Record<MathsId, string[]>
export const forLesson = new Map(
  mathsIds.flatMap((key) => applications[key].map((id) => [id, key] as const)),
)
