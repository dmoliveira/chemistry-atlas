import { test } from 'node:test'
import assert from 'node:assert/strict'
import { byId, course, lessons } from '../src/content/course'
import { byId as headings } from '../src/content/catalogue'
import { isCorrect, displayAnswer } from '../src/study/records'

// Calculate the expected answers from the stated inputs, independently of the content.
const numeric: Record<string, number> = {
  particles: (100 * 1.2) / 2.34,
  substances: 17 * (1 - 9 / (9 + 2 * 4)),
  units: 25 * 0.8,
  uncertainty: 0.24 / Math.sqrt(16),
  density: 26 - 0.8 * 10,
  moles: 1.0809 / (18.015 * 0.02),
  identity: 1e6 * (3e-15 / 100e-12),
  isotopes: 10_000 - 80 ** 2 - 20 ** 2,
  photons: 1240 / 310 - 2.5,
  orbitals: (3 ** 2 * Math.exp(-6)) / Math.exp(-2),
  configuration: 26 - 3 - 18,
  'bond-types': -4 / 2 + 2 / 2 ** 2 - (-4 + 2),
  lewis: 5 + 6 - 1,
  'formal-charge': 4 - 1 - 1 - 2,
  polarity: 2 * (0.4 * 4.803) * Math.cos(Math.PI / 3),
  balancing: (2 * 3) / 2,
  ratios: 5 + (9 * 2) / 3,
  limiting: (60 * 0.1 - 25 * 0.2) / (60 + 25),
  yield: (50 / 56) * 100,
  redox: (4 * 2) / 2,
  pressure: 517 * Math.sqrt(675 / 300),
  'ideal-gas': (1.12 * 8.314 * 300) / 100,
  partial: ((100 - 2.34) * 250) / (8.314 * (273.15 + 20)),
  molarity: (0.05 * 4 + 0.1) / 2,
  dilution: (20 * 1 + 40 * 0.05) / 10,
  solubility: (1.86 * (0.05 * 3)) / 1,
  heat: ((100 * 4.18 + 22) * (24 - 20)) / (50 * (90 - 24)),
  'first-law': (8.314 * 300 * Math.log(20 / 10)) / 1000,
  enthalpy: 680 - 400 - 320,
  entropy: 2 * 2 * 8.314 * Math.log(2),
  gibbs: -36 - (320 * -120) / 1000,
  'phase-energy': (2 * (2256 + 4.18 * (100 - 80))) / 1000,
  rates: (0.15 / 200 / 30) * 1e6,
  orders: Math.log(2) / (4 * 0.25),
  halflife: 10 / (10 + 40),
  activation: 45 - -15,
  shifts: 0.5 * Math.exp((20_000 / 8.314) * (1 / 300 - 1 / 360)),
  protons: 10 ** (4 - 6),
  ph: 13.6 / 2,
  strength: (100 * 0.000311) / 0.01,
  buffer: 0.1 / Math.log10(20.1 / 19.9),
  titration: 12 + (24 - 12) / 2,
  'solubility-product': (100 * (1e-10 / (1e-8 / 0.005))) / 0.01,
  galvanic: 5 * 0.7,
  voltage: (0.9 + 2 * 0.3) / 3,
  nernst: (5 - 7) * 59.16,
  faraday: ((600 * 0.9 * 63.55) / (2 * 96485 * 8.96 * 40)) * 1e4,
  capacity: 3 * 3.6 - (4 / 2) * 3 * 0.06,
  corrosion: (0.25 * 2e-9 * 0.002 * 4 * 96485 * 1000) / 0.001,
  skeleton: (2 * 5 + 2 + 1 - 8 - 1) / 2,
  chains: 1000 / (1000 - 0.992 * 1000),
  averages: 100 * (10 / 100) ** ((9.5 - 8) / (10 - 8)),
  'polymer-state': 0.3 / 1.2,
  'unit-cell': (100 * 4 * ((4 * Math.PI) / 3)) / (4 / Math.sqrt(2)) ** 3,
  'crystal-density': (4 / 4 + 1) / 0.5 ** 2,
  diffraction: (0.9 * 0.154) / (((0.4 * Math.PI) / 180) * Math.cos(Math.PI / 6)),
  defects: 12 * 2,
  doping: 1 / 4,
  spectra: 1e7 / (1e7 / 532 + 1000),
  transmission: (100 * (2400 / 6000)) / 0.8,
  beer: (10 * 0.2 + 0.8) / 11,
  calibration: (9 / ((21 - 9) / 4)) * (10 / 5),
  noise: (900 - 100) / Math.sqrt(900 + 100),
  waves: Math.cos(Math.PI / 3) ** 2,
  probability: Math.sqrt(2 * 0.25 * (-2) ** 2),
  eigen: 4.95 + (4.95 - 4.8) / 3,
  mo: (100 * 2 ** 2) / (1 + 2 ** 2),
  basis: 1 / Math.sqrt(2 + 2 * 0.5),
  potential: (72 * 1.5) / (2 * 0.3) ** 2,
  forces: -4 * (1 + 0.05 ** 2),
  neighbours: -0.84 + 0.5,
  trajectory: (6000 * (1 - 0.5)) / (1 + 0.5),
  walk: Math.sqrt((40 / (4 * 5)) * 6 * 5),
  flux: 30 ** 2 / 150 / (30 / 10),
  'diffusion-grid': 8 / (1 + 2 * 0.5) ** 2,
  surface: (100 * (5 ** 3 - 4 ** 3)) / 5 ** 3,
  adsorption: (2 / 0.25 - 1 - 2) / 4,
  schema: 10 ** -4 * 150 * 1e3,
  features: (Math.min(2, 2) + Math.min(1, 3)) / (Math.max(2, 2) + Math.max(1, 3)),
  baseline: 50 + (5 - 2) * (12 / (6 + 2)),
  metrics: (3 * (1 - 0.8) ** 2 + 0.8 ** 2) / 4,
  domain: 40 + [1, 2, 2, 3, 4, 5, 5, 6, 9][Math.ceil(10 * 0.9) - 1],
}

test('each further study has a distinct reading, a hint and a question with a checked answer', () => {
  const titles = new Set<string>()
  const questions = new Set<string>()
  for (const lesson of lessons) {
    const study = lesson.further
    const { title, paragraphs, question, hint } = study
    assert.equal(headings.get(lesson.id)?.furtherTitle, title)
    assert.ok(title && !titles.has(title), lesson.id)
    titles.add(title)
    assert.ok(paragraphs.length && paragraphs.every(Boolean), lesson.id)
    assert.ok(hint && question.why && question.prompt && !questions.has(question.prompt), lesson.id)
    questions.add(question.prompt)
    assert.ok(isCorrect(question, String(question.correct)), lesson.id)
    if (question.kind === 'numeric') {
      assert.ok(isCorrect(question, String(numeric[lesson.id])), lesson.id)
      assert.ok(isCorrect(question, displayAnswer(question).split(' ')[0]), lesson.id)
      assert.ok(!isCorrect(question, String(question.correct + question.tolerance + 1)), lesson.id)
    } else {
      assert.equal(new Set(question.options).size, 3, lesson.id)
      assert.equal(question.options.filter((a) => isCorrect(question, a)).length, 1, lesson.id)
    }
  }
  assert.equal(titles.size, lessons.length)
  assert.equal(
    Object.keys(numeric).length,
    lessons.filter((l) => l.further.question.kind === 'numeric').length,
  )
})

test('each chapter has a graph with ordered, finite samples and a valid starting point', () => {
  for (const chapter of course) {
    const graphs = chapter.lessons.flatMap((lesson) => lesson.further.chart ?? [])
    assert.ok(graphs.length > 0, chapter.id)
    for (const { x, y, series, mark } of graphs) {
      assert.ok(x && y && series.length, chapter.id)
      for (const line of series) {
        assert.ok(line.name && line.points.length > 1, chapter.id)
        assert.deepEqual(
          line.points.map(([t]) => t),
          series[0].points.map(([t]) => t),
          chapter.id,
        )
        for (const [i, point] of line.points.entries()) {
          assert.ok(point.every(Number.isFinite), chapter.id)
          if (i) assert.ok(point[0] > line.points[i - 1][0], chapter.id)
        }
      }
      if (mark) {
        const sample = series[0].points.find(([value]) => value === mark[0])
        assert.deepEqual(sample, mark, chapter.id)
      }
    }
  }
})

test('the water vapour curve spans the two pressures and predicts a dew point near twelve degrees', () => {
  const graph = byId.get('particles')!.further.chart!
  const [water, air] = graph.series
  const pressure = (t: number) => water.points.find(([x]) => x === t)![1]
  assert.equal(pressure(20).toFixed(2), '2.34')
  assert.equal(pressure(10).toFixed(2), '1.23')
  assert.ok(pressure(11.5) < 1.4 && pressure(12) > 1.4)
  assert.ok(air.points.every(([, y]) => y === 1.4))
})

test('the three-region example includes the hydroxide excess after equivalence', () => {
  const excess = ((30 - 25) * 0.1) / (25 + 30)
  const after = 14 + Math.log10(excess)
  const worked = byId.get('titration')!.worked
  assert.ok(worked.at(-1)!.includes(after.toFixed(2)))
})
