import test from 'node:test'
import assert from 'node:assert/strict'
import { itineraries, planProgress } from '../src/study/itinerary'
import { initial, parseRecord, mergeRecords, complete, validPage } from '../src/study/records'

test('following each plan visits every lesson and project once, including partially finished projects', () => {
  assert.equal(itineraries.length, 5)
  for (const plan of itineraries) {
    let d = { ...initial(), plan: plan.id }
    const pages = new Set<string>()
    for (const step of plan.steps) {
      assert.ok(validPage(step.page))
      assert.equal(planProgress(d)?.next?.page, step.page)
      assert.equal(planProgress(d)?.complete, pages.size)
      pages.add(step.page)
      if (step.project) {
        for (let i = 0; i < 4; i++) {
          assert.equal(planProgress(d)?.next?.page, step.page)
          d.tasks.push(step.id + '/' + i)
        }
      } else d = complete(d, step.id)
    }
    assert.equal(planProgress(d)?.next, undefined)
    assert.equal(planProgress(d)?.complete, pages.size)
    assert.equal(planProgress(d)?.projectsLeft, 0)
    assert.equal(planProgress(complete(d, plan.steps[0].id))?.next?.page, plan.steps[0].page)
  }
})

test('plan selection is portable, local choice wins and older backups still work', () => {
  const d = complete(initial(), 'particles')
  const backup = { ...d, plan: 'afternoon' }
  assert.equal(planProgress(parseRecord(JSON.stringify(backup)))?.next?.page, 'lesson/identity')
  assert.equal(mergeRecords(initial(), backup).plan, 'afternoon')
  assert.equal(mergeRecords({ ...initial(), plan: 'engineering' }, backup).plan, 'engineering')
  for (const plan of [undefined, 'retired', '<invalid>', null]) {
    const record = parseRecord(JSON.stringify({ ...d, plan }))
    assert.deepEqual(record.done, ['particles'])
    assert.equal(planProgress(record), undefined)
  }
})
