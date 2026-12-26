import { test } from 'node:test'
import assert from 'node:assert/strict'
import { byId, course } from '../src/content/course'
import { topics, type Topic, caseCount, workshopInfo } from '../src/content/workshops'
import { models, scenario, massAverage, withUnit } from '../src/workshops/models'
import { applications } from '../src/workshops/applications'
import { isCorrect } from '../src/study/records'

const expected: Record<Topic, number[]> = {
  matter: [3, 6, 9, 12, 15, 18],
  atoms: [2, 1, 0, -1, -2],
  bonds: [
    Math.sqrt(3),
    Math.SQRT2,
    Math.sqrt(2 + 2 * Math.cos((105 * Math.PI) / 180)),
    1,
    Math.sqrt(2 - Math.sqrt(3)),
    0,
  ],
  reactions: [2, 4, 6, 8, 8, 8],
  mixtures: [0.4, 0.25, 0.2, 0.16, 0.1, 0.08, 0.05, 0.04],
  energy: [40, 30, 24, 20, 15, 12, 10, 8, 6],
  rates: [64, 32, 16, 8, 4, 2, 1],
  acids: [10000, 1000, 100, 10, 1],
  cells: [12, 6, 4, 3, 2, 1.5, 1],
  carbon: [10, 15, 20, 25, 30, 35],
  solids: [4, 3.1, 2.48, 2, 1.6, 1.24, 1],
  sensors: [0, 1, 2, 3, 4, 5],
  quantum: [1, 4, 9, 16, 25, 36],
  simulation: [6, 4, 2, 0, -2, -4, -6],
  transport: [2, 4, 6, 8, 10, 12],
  data: [1, 2, 3, 4, 5],
}

test('every workshop slider position agrees with reference counts, signs, energies or statistics', () => {
  assert.deepEqual(
    topics,
    course.map((c) => c.id),
  )
  for (const topic of topics) {
    assert.equal(byId.get(workshopInfo[topic][1])?.chapter.id, topic)
    const m = models[topic]
    assert.equal(m.values.length, expected[topic].length)
    for (const [i, x] of m.values.entries()) {
      assert.ok(Math.abs(m.measure(x) - expected[topic][i]) < 1e-9, topic + ' at ' + x)
      assert.doesNotMatch(m.reasoning(x), /undefined|NaN|Infinity/)
      assert.ok(m.reasoning(x).length >= 50)
    }
    assert.ok(m.limits.length > 60 && m.discuss.endsWith('?'))
  }
  assert.equal(massAverage(30), 25)
})

test('all 64 predict and explore tasks offer unambiguous, distinct, attainable challenges', () => {
  for (const topic of topics) {
    const m = models[topic]
    const seen = new Set<string>()
    for (let i = 0; i < caseCount; i++) {
      const { start, test, goal, choices, correct, target } = scenario(topic, i)
      assert.ok([start, test, goal].every((x) => m.values.includes(x)))
      assert.equal(new Set([start, test, goal]).size, 3)
      assert.equal(new Set(choices).size, 3)
      assert.ok(choices.every(Boolean))
      assert.equal(choices.filter((v) => v === correct).length, 1)
      assert.equal(correct, withUnit(expected[topic][m.values.indexOf(test)], m.units))
      const question = scenario(topic, i).question
      assert.ok(question.endsWith('?') && !question.includes('undefined'), topic)
      const solutions = m.values.filter((x) => m.target(withUnit(m.measure(x), m.units), x) === target)
      assert.deepEqual(solutions, [goal])
      seen.add([start, test, goal].join('/'))
    }
    assert.equal(seen.size, caseCount)
  }
})

test('64 application cases have independent keys and strategy hints', () => {
  const keys: Record<Topic, (number | RegExp)[]> = {
    matter: [4 * (1 + 2), 5 * 3, 18 / 2, /five molecules and fifteen/],
    atoms: [17 - 18, 12 - 2, 10 - 3, /different elements/],
    bonds: [5 - 2, /falls to zero/, 2 * 4 * 0.5, /oppose each other/],
    reactions: [Math.min(8, 3 * 2), 7 - 4 / 2, 8 - 10 / 2, /Increase the available B/],
    mixtures: [6 / 30, 9 / 0.15, (0.8 * 25) / (25 + 75), /^Amount concentration/],
    energy: [600 / 40 / 3, 30 * 2 * 8, -300 / 75, /equal energy outflow/],
    rates: [120 / 2 ** 3, 24 / Math.log2(96 / 12), 2 * (Math.log2(40 / 5) + 1), /constant in amount/],
    acids: [10 ** 2, 5 - Math.log10(1000), 10 ** 0.5, /geometric mean/],
    cells: [18 / 3, (20 * 0.8) / 2, (10 * 60) / (15 * 5 + 45), /4 V cell/],
    carbon: [(12 + 36) / 2, (10 * 2 + 40) / 3, (20 ** 2 + 60 ** 2) / 80, /inconsistent/],
    solids: [1240 / 500, 1240 / 1.6, /500 nm only/, /collection/],
    sensors: [(1.7 - 0.2) / 0.5, (1 - 0.4) / (4 - 1), (0.16 - 0.1) / 0.2, /extrapolated/],
    quantum: [4 * 4 * 0.25, 5 ** 2, (9 - 4) * 0.2, /positive away/],
    simulation: [-2 * -4, -6 * 2, -(4.41 - 3.61) / 0.2, /negatives of one another/],
    transport: [Math.sqrt(2 * 3 * 6), 5 ** 2 / (2 * 0.5), 12 ** 2 / 18, /Twice/],
    data: [(1 + 2 + 6) / 3, (100 * (60 - 15)) / 60, (80 * 2 + 20 * 12) / 100, /tune on validation/],
  }
  const prompts = new Set<string>()
  for (const topic of topics)
    for (const [i, [q, hint]] of applications[topic].entries()) {
      const expected = keys[topic][i]
      if (typeof expected === 'number') {
        assert.equal(q.kind, 'numeric')
        assert.ok(Math.abs(q.correct - expected) < 1e-9, q.prompt)
        assert.ok(isCorrect(q, String(Number(expected.toFixed(2)))))
      } else {
        assert.equal(q.kind, 'choice')
        assert.match(q.correct, expected)
        assert.equal(new Set(q.options).size, 3)
      }
      assert.ok(hint.length > 36 && q.why.length > 45, q.prompt)
      prompts.add(q.prompt)
    }
  assert.equal(prompts.size, 64)
})

test('progress and bookmarks keep cases separate, including imports from before workshops', async () => {
  const { caseLink, nextCase } = await import('../src/content/workshops')
  const { initial, finishCase, validPage, parseRecord, mergeRecords } =
    await import('../src/study/records')
  const legacy = JSON.parse(JSON.stringify(initial()))
  delete legacy.cases
  delete legacy.independentCases
  const base = parseRecord(JSON.stringify(legacy))
  const helped = finishCase(base, 'matter', 0, false)
  const solo = finishCase(helped, 'matter', 0, true)
  const local = finishCase(helped, 'data', 3, true)
  local.saved = [caseLink('data', 3).slice(2)]
  local.notes['workshop/data'] = 'Check coverage.'
  const merged = mergeRecords(local, solo)
  assert.equal(nextCase('matter', merged.cases), 1)
  assert.deepEqual(merged.cases, ['matter/0', 'data/3'])
  assert.deepEqual(merged.independentCases, ['data/3', 'matter/0'])
  assert.deepEqual(mergeRecords(merged, local), merged)
  assert.equal(merged.saved[0], 'workshop/data?case=4')
  for (const topic of topics)
    for (let i = 0; i < caseCount; i++) assert.ok(validPage(caseLink(topic, i).slice(2)))
  for (const bad of [
    'workshop/none',
    'workshop/matter?case=9',
    'workshop/toString',
    'workshop/matter?case=2?',
    'workshop/matter?case=2&tip=1',
  ])
    assert.ok(!validPage(bad))
  for (const patch of [
    { cases: ['matter/00'] },
    { cases: ['x/1'] },
    { cases: ['matter/4'] },
    { independentCases: ['matter/0'] },
  ])
    assert.throws(() => parseRecord(JSON.stringify({ ...initial(), ...patch })))
})
