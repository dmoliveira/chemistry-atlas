import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons } from '../src/content/course'
import { displayAnswer, isCorrect } from '../src/study/records'

// Recompute each numeric check from the quantities in its question. Keep the
// arithmetic separate from the stored keys and from the interactive lab code.
// Within each lesson these follow the order of its numerical questions.
const reference: Record<string, number[]> = {
  particles: [20 + 15 - 4],
  substances: [(100 * 12) / (12 + 48)],
  units: [2.5 * 1e3, 3 * 10 ** 2],
  uncertainty: [(7.1 + 7.2 + 7.3) / 3 - 7.5],
  density: [54 / 20],
  moles: [88.02 / 44.01, 0.75 * 2],
  identity: [11 - 10],
  isotopes: [0.8 * 10 + 0.2 * 11, 37 - 17],
  photons: [1240 / 400],
  orbitals: [2 * (2 * 2 + 1)],
  configuration: [2 + 5, 3],
  'bond-types': [(2 * 3) / 2],
  lewis: [2 + 6, (2 + 6 - 2 * 2) / 2],
  'formal-charge': [5 - 0 - 4],
  geometry: [3 + 1],
  polarity: [Math.abs(3 - 3)],
  formulas: [3 * 1 * 2],
  balancing: [(2 * 2) / 2],
  ratios: [(3 * 1) / 2, 0.25 * 80],
  limiting: [2 * Math.min(2, 9 / 3), 9 - 3 * Math.min(2, 9 / 3)],
  yield: [(100 * 18) / 24],
  redox: [-2 - 4 * -2],
  pressure: [(2 * 120) / 3, 101 - 20],
  'ideal-gas': [(8.314 * 300) / 24.942],
  partial: [200 * 0.15, 105 - 4],
  molarity: [0.2 / (500 / 1000), 25 * 0.1],
  dilution: [(2 * 10) / 80],
  solubility: [0.25 * 2],
  heat: [100 * 2 * 3, -60 / 20],
  'first-law': [80 - 30, -100 * -0.5],
  enthalpy: [-12 * 3],
  entropy: [2 ** 6],
  gibbs: [-10 - 300 * (-20 / 1000)],
  'phase-energy': [30 * 80, 2400 / 20],
  rates: [(1 - 0.7) / 10],
  orders: [Math.log(3) / Math.log(3), 2 + 1],
  halflife: [96 / 2 ** 4, Math.log(2) / 0.231],
  activation: [(-(-4000) * 8.314) / 1000],
  equilibrium: [0.75 / 0.25],
  ph: [-Math.log10(1e-5), 10 ** (5 - 3)],
  strength: [Math.sqrt(1e-6 * 0.01)],
  buffer: [6.2 + Math.log10(10)],
  titration: [(30 * 0.1) / 0.2],
  'solubility-product': [Math.sqrt(1e-8)],
  galvanic: [0.3 * 2],
  voltage: [0.8 - 0.34],
  nernst: [0.82 - 0.05916 * Math.log10(1)],
  faraday: [0.25 * 120, 9648.5 / 96485],
  capacity: [5 * 3, 12 / 4],
  corrosion: [160 / (80 * 4)],
  skeleton: [2 * 7 + 2, 4 - (2 + 1)],
  isomers: [4 - 1],
  chains: [400 * 50, 800 / 5],
  averages: [60 / 40],
  'unit-cell': [6 / 2, 8 / 8 + 6 / 2 + 4],
  'crystal-density': [6e-22 / 2e-22],
  diffraction: [80 / 2, 0.2 / (2 * Math.sin(Math.PI / 6))],
  defects: [(100 * 2) / 4000],
  bands: [1240 / 3.1],
  doping: [10000000 / 1000000],
  spectra: [(520 - 500) / 1 + 1],
  transmission: [-Math.log10(1 / 100), 100 * 10 ** -3],
  beer: [200 * 2 * 0.002],
  calibration: [(1 - 0.1) / 0.3],
  vibration: [(16 * 16) / (16 + 16)],
  noise: [Math.sqrt(25)],
  waves: [0.6 / 3],
  probability: [1 - 0.2 - 0.3],
  box: [4 - 1, (3 / 1) ** 2],
  eigen: [(2 * 3 - 0 - 0) / 1 ** 2],
  mo: [(6 - 2) / 2],
  basis: [Math.abs(-12.5 - -12.47)],
  potential: [4 * 5 * (1 ** 12 - 1 ** 6), 4 * 3.2 * (1 / 4 - 1 / 2)],
  forces: [-(5 - 3) / (2 * 0.5)],
  verlet: [2 + (4 * 0.5) / 2],
  'periodic-box': [Math.min(7 - 1, 8 - (7 - 1))],
  neighbours: [(50 * 49) / 2, 0.3 / 2],
  trajectory: [0.8 / Math.sqrt(16)],
  walk: [2 * 3 * 6, 3 ** 2],
  flux: [3 * 5],
  'diffusion-grid': [0.1 / 0.5 ** 2, (1 - 2 * 0.5) * 1 + 0.5 * (3 + 7)],
  surface: [(6 * 3 ** 2) / 3 ** 3],
  adsorption: [9 / (1 + 9), 1 / 2],
  membranes: [10 / (40 + 60)],
  schema: [25 + 273.15],
  features: [3 / 6],
  split: [6 * 3],
  baseline: [1.5 * 4 + 2],
  metrics: [(Math.abs(4 - 1) + Math.abs(10 - 9)) / 2, Math.sqrt((0 ** 2 + 4 ** 2) / 2)],
  domain: [(100 * (120 - 24)) / 120],
}

test('120 quantitative lesson answers agree with independent calculations and their stated tolerances', () => {
  let count = 0
  for (const lesson of lessons) {
    const expected = reference[lesson.id] ?? []
    const questions = lesson.checks.filter((q) => q.kind === 'numeric')
    assert.equal(expected.length, questions.length, lesson.id)
    questions.forEach((q, i) => {
      const x = expected[i]
      assert.ok(isCorrect(q, String(x)), q.prompt + ' Expected ' + x)
      assert.ok(isCorrect(q, displayAnswer(q).split(' ')[0]), q.prompt)
      assert.ok(q.tolerance <= Math.abs(x) * 0.02, 'Check the allowance for ' + q.prompt)
      if (x !== 0) {
        for (const wrong of [-x, x * 10, x / 10]) assert.ok(!isCorrect(q, String(wrong)), q.prompt)
      }
      count++
    })
  }
  assert.equal(count, 120)
})
