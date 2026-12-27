import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { byId, course } from '../src/content/course'
import { projects } from '../src/content/projects'
import { validPage } from '../src/study/records'
import { readSet } from '../src/study/drills'
import { readSettings } from '../src/labs/settings'
import { models } from '../src/labs/models'

const guide = readFileSync('docs/teaching.md', 'utf8')
const links = [...guide.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1])
const destinations = links
  .filter((l) => l.includes('github.io/chemistry-atlas/#/'))
  .map((l) => new URL(l))
test('the teaching guide reaches all projects and its example links reproduce the answers', () => {
  for (const link of links.filter((l) => l.startsWith('../') || l.startsWith('images/')))
    assert.ok(existsSync('docs/' + link))
  for (const c of course) assert.ok(destinations.some((u) => u.hash === '#/project/' + c.id))
  const results: number[] = []
  for (const url of destinations) {
    const [path, query] = url.hash.slice(2).split('?')
    assert.ok(
      ['practice', 'paths', 'paths/four-years', 'checkpoints', 'maths'].includes(path) || validPage(path),
      path,
    )
    if (!query) continue
    if (path === 'practice') {
      assert.deepEqual(
        readSet(query)?.map((d) => d.q.correct),
        [4, 0.7, -4, 1, 9, 2],
      )
      continue
    }
    if (path.startsWith('lesson/')) {
      const lesson = byId.get(path.split('/')[1])!
      const titles: Record<string, string> = {
        'case=1': lesson.session.investigation.title,
        'problem=1': lesson.tutorial.problem.title,
        'further=1': lesson.further.title,
      }
      assert.ok(Object.hasOwn(titles, query) && guide.includes(titles[query]), path)
      continue
    }
    const model = models[path.split('/')[1]]
    const { values } = readSettings(model, query, false)
    const result = model.compute(values).metrics[0][1]
    results.push(Number(Number(result).toFixed(1)))
  }
  assert.deepEqual(results, [100, 95, 105, 109.6, 120.6])
})

test('coating uncertainty and sensor duty-cycle conclusions follow from the actual datasets', () => {
  const data = (id: string) => projects.find((p) => p.chapter.id === id)!.rows
  const review = data('matter').filter(([, mass, area, rho]) => {
    const bounds = [-2, 2].map((delta) => (10 * (mass + delta)) / (area * rho))
    return (bounds[0] < 95 && bounds[1] >= 95) || (bounds[0] <= 105 && bounds[1] > 105)
  })
  assert.deepEqual(
    review.map(([coupon]) => coupon),
    [2, 5],
  )
  const cycle = data('cells')
  const joules = cycle.reduce((sum, [, s, p]) => sum + s * p, 0)
  const available = 3.7 * 2 * 0.8
  assert.equal(((available * 60) / joules).toFixed(1), '109.6')
  assert.equal(((available * 60) / (joules - cycle[2][2] + cycle[0][2])).toFixed(1), '158.2')
})

test('the classroom graphs reproduce the fog predictions and separate the two rate laws', () => {
  const [water] = byId.get('particles')!.further.chart!.series
  const pressure = (t: number) => water.points.find(([x]) => x === t)![1]
  assert.ok(pressure(9.5) < 1.2 && pressure(10) > 1.2)
  assert.ok(pressure(10) < 1.4 && pressure(9) < 1.2)
  assert.equal(pressure(25).toFixed(2), '3.17')
  assert.equal(Math.round((100 * 1.4) / pressure(25)), 44)

  const [second, first] = byId.get('halflife')!.further.chart!.series
  const differences = [20, 30, 40].map((t) => {
    const a = 80 * first.points[t][1]
    const b = 80 * second.points[t][1]
    assert.ok(guide.includes('| ' + t + ' s | ' + a + ' mmol | ' + Number(b.toFixed(2)) + ' mmol |'))
    return b - a
  })
  assert.deepEqual(
    differences.map((d) => Number(d.toFixed(2))),
    [6.67, 10, 11],
  )
})

test('the buffer design exercise distinguishes the full readings from the rounded display', () => {
  const response = (x: number, dose: number) => 5 + Math.log10((x + dose) / (x - dose))
  for (const start of [6, 12, 9.02, 9.03]) {
    const low = response(start, -3)
    const high = response(start, 3)
    assert.ok(guide.includes(`| ${start.toFixed(2)} mmol | ${low.toFixed(4)} | ${high.toFixed(4)} |`))
    assert.equal(low >= 4.7 && high <= 5.3, start === 12 || start === 9.03)
    if (start === 9.02 || start === 9.03)
      assert.deepEqual([low.toFixed(2), high.toFixed(2)], ['4.70', '5.30'])
  }
  const ratio = 10 ** 0.3
  const amount = (3 * (ratio + 1)) / (ratio - 1)
  assert.ok(guide.includes(amount.toFixed(4)))
  assert.ok(byId.get('buffer')!.tutorial.problem.parts[2][1].includes(amount.toFixed(2)))
})

test('the numerical methods activity reproduces both estimates and exposes the wrong divisor', () => {
  const U = (x: number) => x ** 3
  const corrected = (h: number) => -(U(1 + h) - U(1 - h)) / (2 * h)
  for (const [h, force] of [
    [0.4, -3.16],
    [0.2, -3.04],
  ]) {
    assert.ok(Math.abs(corrected(h) - force) < 1e-12)
    assert.ok(guide.includes((force * 2).toFixed(2).replace('-', '−')))
    assert.ok(guide.includes(force.toFixed(2).replace('-', '−')))
  }
  assert.ok(Math.abs((corrected(0.4) + 3) / (corrected(0.2) + 3) - 4) < 1e-12)
})
