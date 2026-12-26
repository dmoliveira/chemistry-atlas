import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons } from '../src/content/course'
import { byId } from '../src/content/catalogue'
import { isCorrect, displayAnswer } from '../src/study/records'
import { lessonScript } from '../src/study/speech'
import { fit, heldOut, standards } from '../src/labs/simulation'

// One independent calculation for each new numeric task, in the order in
// which the student encounters it. Use the quantities in the case, not the
// answer key or the model under study.
const reference: Record<string, number[]> = {
  particles: [80 - 18 + 7 + (20 + 18 - 7 - 4)],
  substances: [(200 * 15 + 300 * 5) / 500, ((200 * 0.15 + 300 * 0.05) / 500) * 40],
  units: [2.5 * 10 ** 2 * 400 * 1e-6],
  uncertainty: [(5.08 + 5.1 + 5.12) / 3 - 5, 20.4 - 20 - (5.1 - 5)],
  density: [(270e-6 / 2.16 / 10) * 1e7],
  moles: [5.844 / 58.44, (2 * 5.844) / 58.44],
  identity: [17 - -1],
  isotopes: [(100 * (28.6 - 28)) / (30 - 28), (500 * (286 - 280)) / (300 - 280)],
  photons: [1240 / 400, 4 - 1240 / 620 - (4 - 1240 / 400)],
  orbitals: [1 + 3 + 5 + 7, 2 * (1 + 3 + 5 + 7)],
  configuration: [10 + 2 + 3],
  periodicity: [(7.646 + 8.152) / 2, (7.646 + 8.152) / 2 - 5.986],
  'bond-types': [(8 * 3) / 2],
  lewis: [1 + 4 + 5],
  'formal-charge': [6 - 2 - (1 + 2)],
  geometry: [1 * 0 + 0 * 1 + 1 * 1, (180 / Math.PI) * Math.acos(1 / Math.hypot(1, 1) ** 2)],
  polarity: [Math.abs(4 * Math.cos((2 * Math.PI) / 3)), Math.abs(3 + 4 * Math.cos((2 * Math.PI) / 3))],
  attraction: [40 + ((50 - 30) * (60 - 40)) / (70 - 30)],
  formulas: [3 * 2 * 4, 3 * 2],
  balancing: [(2 * 3) / 2],
  ratios: [(5.4 / 27) * (2 / 4), 5.4 + (5.4 / 27) * (3 / 4) * 32],
  limiting: [Math.min(7 / 2, 9 / 3) * 4, 7 - 2 * Math.min(7 / 2, 9 / 3)],
  yield: [25.2 * 0.9, ((25.2 * 0.9) / 24) * 100],
  redox: [0.4 * (3 - 2), (0.4 * (3 - 2)) / (1 - 0)],
  pressure: [85 + 35, ((85 + 35) * 6) / 4 - 85],
  'ideal-gas': [(120 * 8.314) / (8.314 * 300), (114 * 8.314) / (8.314 * 285)],
  partial: [101 - 3, (101 - 3) / 5],
  molarity: [((1.8 / 180) * 1000) / 0.25, ((1.8 / 180) * 1000 * 15) / 250],
  dilution: [(300 * 4) / 60, 300 * (4 / 60) * (5 / 100)],
  solubility: [Math.min(24, (12 * 150) / 100), 2 * Math.min(24, (12 * 150) / 100)],
  heat: [25 + (6 * 30) / (40 * 0.9), 25 + (6 * 30 - 36) / (40 * 0.9)],
  'first-law': [-120 * 3 + 80 * 1, 500 - 120 * 3 + 80 * 1],
  enthalpy: [-(-30), -80 - -30],
  entropy: [(6 * 5 * 4) / 6, Math.log((6 * 5 * 4) / 6)],
  gibbs: [18e3 / 60, 18 - 350 * 0.06],
  'phase-energy': [30 * 120, (30 * 120) / 15],
  rates: [(90 - 54) / (3 * 12), (2 * (90 - 54)) / 3],
  orders: [Math.log(27 / 3) / Math.log(6 / 2), 6 * (6 / 2) ** 2],
  halflife: [Math.log2((90 - 10) / (30 - 10)), 24 / Math.log2((90 - 10) / (30 - 10))],
  activation: [(8.314 * 6000) / 1000, Math.exp(6000 * (1 / 300 - 1 / 330))],
  equilibrium: [6 / 12, ((12 + 6) * 2) / 3],
  shifts: [(6 * 3) / 3 ** 2, 6],
  protons: [-1 + 1],
  ph: [10 ** (5 - 3), -Math.log10((10 ** -3 + 10 ** -5) / 2)],
  strength: [Math.sqrt(0.0001 * 0.01), (100 * Math.sqrt(0.0001 * 0.01)) / 0.01],
  buffer: [6 - 2, 5 + Math.log10((4 + 2) / (6 - 2))],
  titration: [(20 * 0.1) / 0.05, -Math.log10((20 * 0.1 - 39 * 0.05) / (20 + 39))],
  'solubility-product': [0.0004 / 2, (0.0004 / 2) ** 3 / 4e-12],
  galvanic: [0.6 / 2, (63.5 * 0.6) / 2],
  voltage: [0.25 + 0.45, (-2 * 96485 * (0.25 + 0.45)) / 1000],
  nernst: [Math.log10(0.01), 0.8 - (0.05916 * Math.log10(0.01)) / 2],
  faraday: [0.5 * 120 + 0.2 * 300, (1000 * 64 * 0.8 * (0.5 * 120 + 0.2 * 300)) / (2 * 96485)],
  capacity: [(0.02 * 50 + 0.5 * 10) / 60, (3 * 1 * 0.8 * 60) / (0.02 * 50 + 0.5 * 10)],
  corrosion: [(1e4 * 0.16) / (8 * 80), (1e4 * 0.16) / (8 * 2)],
  skeleton: [6 + 2, 7 * 4 - (6 * 2 + 4)],
  groups: [1 + 1],
  isomers: [5 * 4 - 2 * 4, 1],
  chains: [750 / 5, 150 * (5 * 28.054)],
  averages: [(4 * 10 + 60) / 5, (4 * 10 ** 2 + 60 ** 2) / (4 * 10 + 60)],
  'polymer-state': [55 - 45, 72 - 65],
  'unit-cell': [8 / 8 + 12 / 4 + 1, 27 * (8 / 8 + 12 / 4 + 1)],
  'crystal-density': [
    (4 * 60) / (6e23 * 0.4e-7 ** 3),
    100 * (1 - 5.625 / ((4 * 60) / (6e23 * 0.4e-7 ** 3))),
  ],
  diffraction: [0.2 / (2 * Math.sin(Math.PI / 6)), (2 * 180 * Math.asin(0.1 / (2 * 0.2))) / Math.PI],
  defects: [100 / 800, 1 / 0.00025],
  bands: [1240 / 1550],
  doping: [1.6e-19 * 2e15 * 1000, 1.6e-19 * (2e15 * 1000 + 5e14 * 400)],
  spectra: [(510 - 500) / 0.5 + 1, 1 / 0.5],
  transmission: [(100 * (250 - 50)) / (2050 - 50), -Math.log10((250 - 50) / (2050 - 50))],
  beer: [250 * 2 * 0.004, 1 / (250 * 0.004)],
  calibration: [(0.88 - 0.08) / 4, ((1.08 - 0.08) * 4) / (0.88 - 0.08)],
  vibration: [(1 / 12 + 1 / 16) ** -1, 2140 * Math.sqrt((1 / 13 + 1 / 16) / (1 / 12 + 1 / 16))],
  noise: [0.012 / Math.sqrt(16), (3 * 0.012) / Math.sqrt(16) / 0.3],
  waves: [(6.626e-34 / 6.626e-24) * 1e9, ((6.626e-34 / 6.626e-24) * 1e9) / 20],
  probability: [
    2 ** 2 * 0.25 + (-1) ** 2 * 0.75,
    (100 * (2 ** 2 * 0.25)) / (2 ** 2 * 0.25 + (-1) ** 2 * 0.75),
  ],
  box: [0.25 * (3 ** 2 - 2 ** 2), (0.25 * (3 ** 2 - 2 ** 2)) / 2 ** 2],
  eigen: [1 / (3 + 1), (2 - 0 - 0) * (3 + 1) ** 2],
  mo: [(6 - 2) / 2, (6 - 2 - 1) / 2],
  basis: [-9.83 - -9.96, Math.abs(-9.83 + 9.96 - (-9.65 + 9.8))],
  potential: [Math.abs(-3), 4 * 3 * ((0.4 / 0.8) ** 12 - (0.4 / 0.8) ** 6)],
  forces: [-(1.1 ** 3 - 0.9 ** 3) / (1.1 - 0.9), Math.abs(3 - (1.1 ** 3 - 0.9 ** 3) / (1.1 - 0.9))],
  verlet: [1 - 0.2 ** 2 / 2, (-0.2 * (1 + (1 - 0.2 ** 2 / 2))) / 2],
  'periodic-box': [2 - 9 + 10, Math.hypot(2 - 9 + 10, 3.5 - 7)],
  neighbours: [(2000 * 1999) / 2, (1.3 - 1) / 2],
  trajectory: [1 / Math.sqrt(2500), 0.3 / Math.sqrt(25)],
  walk: [(16 + 4 + 4 + 16) / 4, (16 + 4 + 4 + 16) / (4 * 2 * 4)],
  flux: [(-2e-9 * (8 - 3)) / 0.005, ((2e-9 * (8 - 3)) / 0.005) * 0.02 * 100],
  'diffusion-grid': [(0.1 * 0.1) / (0.2 / 2) ** 2, (0.5 * (0.2 / 2) ** 2) / 0.1],
  surface: [4 ** 3, 4 ** 3 * 6 * (4 / 4) ** 2],
  adsorption: [1 - 0.8, 0.8 / (0.5 * (1 - 0.8))],
  membranes: [(8 - 2) / (3000 + 9000), 8 - ((8 - 2) * 3000) / (3000 + 9000)],
  schema: [250 * 1e-3, 20 + 273.15],
  features: [new Set([1, 2, 5, 7, 2, 4, 5]).size, 2 / new Set([1, 2, 5, 7, 2, 4, 5]).size],
  split: [2 * 5 * 3, (8 - 2 - 1) * 5 * 3],
  baseline: [
    (9 - 1) / (4 - 0),
    (Math.abs(5 - 4) + Math.abs(5 - 6) - Math.abs(3 - 4) - Math.abs(7 - 6)) / 2,
  ],
  metrics: [(-1 - 1 - 1 + 3) / 4, Math.hypot(1, 1, 1, 3) / Math.sqrt(4)],
  domain: [(100 * 160) / 200, (160 * 1.5 + 40 * 9) / 200],
}

test('the two-step cases have independent keys, targeted help and a worked response', () => {
  const prompts = new Set(lessons.flatMap((l) => l.checks.map((q) => q.prompt)))
  const goals = new Set()
  const runs = new Set()
  for (const lesson of lessons) {
    const s = lesson.session
    assert.equal(byId.get(lesson.id)?.goal, s.goal)
    assert.equal(byId.get(lesson.id)?.caseTitle, s.investigation.title)
    assert.ok(s.heading && s.explanation.length >= 2 && s.explanation.every(Boolean))
    assert.ok(s.comparison.setup && s.comparison.conclusion && s.comparison.rows.length >= 2)
    assert.equal(new Set(s.comparison.columns).size, 3)
    assert.ok(s.comparison.rows.every((row) => row.length === 3 && row.every(Boolean)))
    assert.ok(s.experiment.prompt && s.experiment.expected && !runs.has(s.experiment.prompt))
    runs.add(s.experiment.prompt)
    assert.ok(!goals.has(s.goal))
    goals.add(s.goal)
    const { steps, reflection, answer } = s.investigation
    assert.ok(reflection && answer && reflection !== answer)
    const narration = lessonScript(lesson)
      .map((x) => x.text)
      .join(' ')
    assert.ok(!narration.includes(answer), lesson.id)
    assert.equal(steps.length, 2)
    assert.equal(steps[0].q.kind, 'numeric')
    const values = reference[lesson.id]
    let numeric = 0
    for (const { q, hint } of steps) {
      assert.ok(!prompts.has(q.prompt), q.prompt)
      prompts.add(q.prompt)
      assert.ok(hint && q.why && q.why !== hint)
      if (q.kind === 'numeric') {
        const expected = values[numeric++]
        assert.ok(isCorrect(q, String(expected)), q.prompt + ' expected ' + expected)
        assert.ok(isCorrect(q, displayAnswer(q).split(' ')[0]), q.prompt)
        assert.ok(q.tolerance <= Math.abs(expected) * 0.02, q.prompt)
        assert.ok(
          !isCorrect(
            q,
            String(expected + Math.max(q.tolerance * 5, Math.abs(expected) * 0.1, 0.00000001)),
          ),
          q.prompt,
        )
      } else {
        assert.equal(new Set(q.options).size, 3)
        assert.equal(q.options.filter((v) => isCorrect(q, v)).length, 1)
      }
    }
    assert.equal(numeric, values.length, lesson.id)
  }
  assert.equal(goals.size, Object.keys(reference).length)
})

test('an outlier at the end of the calibration series changes both the prediction and the held-out error', () => {
  const original = fit(standards, heldOut)
  const modified = fit([...standards.slice(0, -1), [5, 25]], heldOut)
  assert.ok(modified.predict(2.5) > original.predict(2.5))
  assert.ok(modified.mae > original.mae)
})
