import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mathsIds, exerciseId, examplesPerTopic, type MathsId } from '../src/content/maths'
import { concepts } from '../src/maths/concepts'
import { applications, forLesson } from '../src/maths/links'
import { byId } from '../src/content/course'
import {
  initial,
  mergeRecords,
  parseRecord,
  validPage,
  isCorrect,
  displayAnswer,
} from '../src/study/records'

test('every maths slider agrees with a second calculation at every setting', () => {
  const expected: Record<MathsId, (n: number) => number> = {
    fractions: (n) => (100 * n) / 20,
    signs: (n) => n + -4,
    powers: (n) => 1 / 10 ** -n,
    ratios: (n) => 12 * (1 / n),
    means: (n) => (20 * (10 - n) + 22 * n) / 10,
    roots: (n) => n ** 2,
    lines: (n) => 2 + 3 * n,
    logs: (n) => Math.exp(-n * Math.log(10)),
    decay: (n) => 80 / 2 ** n,
    angles: (n) => Math.cos(((90 - n) * Math.PI) / 180),
    vectors: (n) => Math.hypot(3 + n, 1 - 1),
    area: (n) => [1, 3, 2, 4].slice(0, n).reduce((a, b) => a + b, 0),
    derivatives: (h) => ((1 + h) ** 3 - (1 - h) ** 3) / (2 * h),
    matrices: (n) => [1, 2].reduce((prev, v, i) => prev + v * [1, n][i], 0),
    sets: (n) => n / (4 - n + n + (5 - n)),
    errors: (n) => Math.hypot(-1, 1, n) / Math.sqrt(3),
  }
  let assignments = 0
  for (const key of mathsIds) {
    const { ticks, start, result, rule } = concepts[key]
    assert.ok(ticks.length >= 5 && ticks[start] !== undefined)
    for (const [i, x] of ticks.entries()) {
      if (i) assert.ok(x > ticks[i - 1])
      const wanted = expected[key](x)
      assert.ok(Math.abs(result(x) - wanted) < Number.EPSILON + 1e-10 * Math.abs(wanted), key + ' ' + x)
      assert.doesNotMatch(rule(x), /NaN|undefined|Infinity/)
    }
    for (const lesson of applications[key]) {
      assert.ok(byId.has(lesson), lesson)
      assert.equal(forLesson.get(lesson), key)
      assignments++
    }
  }
  assert.equal(assignments, forLesson.size)
  assert.ok(assignments >= 60)
})

test('48 short maths problems have unique prompts, actionable hints and reproducible reference answers', () => {
  const answers: Record<MathsId, number[]> = {
    fractions: [(100 * 8) / 50, 9 / (9 + 27), 6 / 0.12],
    signs: [18 - 21, 2 - -6, 5 - 0.7],
    powers: [6 / 1000, 0.35 * 1000, 7 * (1 / 1000) ** 2],
    ratios: [3 * 5, 18 / 6, 15 / 2.5],
    means: [(20 + 13) / 3, 0.75 * 8 + 0.25 * 12, (100 * (26 - 20)) / (50 - 20)],
    roots: [Math.sqrt(81), Math.cbrt(125), (12 / 3) ** 2],
    lines: [2 * 3 + 5, (19 - 7) / (5 - 2), (15 - 1) / 4],
    logs: [Math.log10(1000), -Math.log10(0.0001), 10 ** -2],
    decay: [64 / 2 ** 3, 100 * 0.8 ** 2, 20 / Math.log2(48 / 3)],
    angles: [6 / 10, 8 * 0.5, (90 * Math.PI) / 180],
    vectors: [5 - 3, -(-7), Math.hypot(-3, 4)],
    area: [3 * 4, 3 * 2 + 2 * 5, 0.1 * 3 + 0.2 * 2],
    derivatives: [5.2 - 4.8, (2.6 - 1.4) / (2.1 - 1.9), -(14 - 10) / 2],
    matrices: [2 * 4 + 3, 8 / 2, 3 - 1],
    sets: [['C', 'N', 'O'].filter((s) => ['H', 'C', 'O'].includes(s)).length, 8 + 7 - 3, 4 / (6 + 6 - 4)],
    errors: [2.4 - 2.7, (2 + 0 + 7) / 3, Math.hypot(-1, 2, 2) / Math.sqrt(3)],
  }
  const seen = new Set()
  for (const key of mathsIds) {
    const problems = concepts[key].exercises
    assert.equal(problems.length, examplesPerTopic)
    for (const [i, [q, hint]] of problems.entries()) {
      assert.ok(hint.length > 26 && q.why.length > 34, q.prompt)
      assert.ok(Math.abs(q.correct - answers[key][i]) < 1e-11, q.prompt)
      assert.ok(isCorrect(q, displayAnswer(q).split(' ')[0]), q.prompt)
      seen.add(q.prompt)
    }
  }
  assert.equal(seen.size, 48)
})

test('maths saves and solved checks survive imports including older editions', () => {
  const old = JSON.parse(JSON.stringify(initial()))
  delete old.maths
  assert.deepEqual(parseRecord(JSON.stringify(old)), initial())
  const record = initial()
  for (const id of mathsIds) {
    assert.ok(validPage('maths/' + id))
    record.saved.push('maths/' + id)
    record.maths.push(exerciseId(id, 2))
  }
  assert.deepEqual(mergeRecords(initial(), record), record)
  assert.deepEqual(mergeRecords(record, initial()), record)
  for (const maths of [null, {}, ['bad/0'], ['signs/4'], ['logs/01'], ['angles/1/2'], ['constructor/0']])
    assert.throws(() => parseRecord(JSON.stringify({ ...record, maths })))
})
