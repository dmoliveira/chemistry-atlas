import assert from 'node:assert/strict'
import test from 'node:test'
import { calculations } from '../src/study/calculations'
import { drawSet, readSet, setPath, skillsFor } from '../src/study/drills'
import { displayAnswer, isCorrect } from '../src/study/records'
import { course } from '../src/content/course'

test('all 48 calculations have an independent reference answer at a=6, b=4 and c=3', () => {
  const references: Record<string, number[]> = {
    matter: [6, 0.6, 0],
    atoms: [6, 40.6, 2.06666666667],
    bonds: [38, 12, 0.2],
    reactions: [12, 72, 30],
    mixtures: [1.5, 30, 48],
    energy: [72, 20, -6],
    rates: [12, 36, 6],
    acids: [180, 6, 4.07918124605],
    cells: [8, 1, 14.4],
    carbon: [24000, 14, 2200],
    solids: [0.06, 24, 413.33333333333],
    sensors: [3, 0.072, 4],
    quantum: [36, 6, 0.24],
    simulation: [1953, -60, 6],
    transport: [48, -24, 0.70588235294],
    data: [5, 0.46153846154, 60],
  }
  assert.equal(course.length, 16)
  assert.deepEqual(
    Object.keys(calculations),
    course.map((c) => c.id),
  )
  const lessons = new Set()
  for (const { id } of course) {
    assert.equal(skillsFor(id).length, 3)
    for (const lesson of skillsFor(id)) {
      assert.equal(lesson.chapter.id, id)
      lessons.add(lesson.id)
    }
    calculations[id].forEach(([skill, make], i) => {
      const q = make(6, 4, 3)
      assert.ok(Math.abs(q.correct - references[id][i]) < 1e-8, skill)
    })
  }
  assert.equal(lessons.size, 48)
})

test('every allowed set of inputs yields a finite, gradable answer and an unambiguous question', () => {
  for (const [skill, make] of Object.values(calculations).flat()) {
    const seen = new Map<string, { a: number; answer: number }>()
    for (let a = 2; a <= 10; a++)
      for (let b = 2; b <= 7; b++)
        for (let c = 1; c <= 5; c++) {
          const q = make(a, b, c)
          assert.ok(Number.isFinite(q.correct), skill)
          assert.ok(q.why.length > 20, skill)
          assert.doesNotMatch(q.prompt + q.why, /NaN|Infinity|undefined|\$\{/)
          assert.ok(isCorrect(q, String(q.correct)))
          assert.ok(isCorrect(q, displayAnswer(q).split(' ')[0]), skill)
          assert.ok(!isCorrect(q, ''))
          assert.ok(!isCorrect(q, String(q.correct + 10)), skill)
          const previous = seen.get(q.prompt)
          if (previous) assert.deepEqual(previous, { a, answer: q.correct }, skill)
          else seen.set(q.prompt, { a, answer: q.correct })
        }
    assert.ok(seen.size >= 9, skill)
  }
})

test('fresh sets round trip with two problems per skill, or six on a chosen skill', () => {
  for (const rng of [() => 0, () => 0.4, () => 0.9999999]) {
    const mixed = drawSet('all', 'all', rng)
    assert.equal(new Set(mixed.map((d) => d.lesson.chapter.id)).size, 6)
    for (const { id } of course) {
      const skills = skillsFor(id).map((l) => l.id)
      for (const skill of ['all', ...skills]) {
        const set = drawSet(id, skill, rng)
        assert.equal(new Set(set.map((d) => d.q.prompt)).size, 6)
        for (const s of skills) {
          assert.equal(
            set.filter((d) => d.lesson.id === s).length,
            skill === 'all' ? 2 : skill === s ? 6 : 0,
          )
        }
        const path = setPath(set)
        assert.deepEqual(readSet(path.split('?')[1]), set)
      }
    }
  }
})

test('a shared set is limited to six known calculations and supported inputs', () => {
  const code = 'v=1&set=density.421,moles.731,uncertainty.272,moles.1044,density.944,uncertainty.851'
  const set = readSet(code)!
  assert.equal(set.length, 6)
  assert.equal(set[0].q.correct, 4)
  assert.equal(set[3].q.correct, 1)
  assert.equal(setPath(readSet(code + '&private=anything')!), '#/practice?' + code)
  for (const bad of [
    '',
    'v=1',
    code.replace('v=1', 'v=2'),
    code.replace('moles.731', 'density.421'),
    code + ',density.423',
    ...[
      '__proto__.221',
      'unknown.221',
      'density.111',
      'density.126',
      'density.428',
      'density.481',
      'density.1121',
      'density.04',
      '<script>',
    ].map((x) => code.replace('density.421', x)),
  ]) {
    assert.equal(readSet(bad), null, bad)
  }
})
