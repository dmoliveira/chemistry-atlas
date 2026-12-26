import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  complete,
  initial,
  parseRecord,
  mergeRecords,
  nextReview,
  isCorrect,
  resume,
  toggle,
} from '../src/study/records'
import { number } from '../src/content/schema'

test('numerical marking rejects blank, syntax, manipulative strings and non-finite values', () => {
  const q = number('test', 0, 'V', 'reason', 0.1)
  for (const invalid of ['', ' ', '0x0', 'NaN', 'Infinity', '-Infinity', '0 marks', '1e10', '0.101'])
    assert.equal(isCorrect(q, invalid), false)
  for (const good of ['0', '-0.1', '−0.1', '+.1', '-1E-4']) assert.ok(isCorrect(q, good))
})
test('reading, completing, resuming, scheduling, reopening and bookmarking are independent', () => {
  const d = initial()
  d.last = 'units'
  d.saved = toggle(d.saved, 'lesson/units')
  assert.equal(resume(d).id, 'units')
  const c = complete(d, 'units', 1000)
  assert.equal(resume(c).id, 'uncertainty')
  assert.equal(c.reviews.units.due, 1000)
  assert.equal(nextReview(c.reviews.units, true, 1000).due, 86401000)
  assert.equal(nextReview(c.reviews.units, false, 1000).due, 601000)
  const opened = complete(c, 'units')
  assert.equal(opened.reviews.units, undefined)
  assert.deepEqual(opened.saved, ['lesson/units'])
  assert.deepEqual(opened.done, [])
})
test('export, import and merge preserve conflicting notes, including literal markup', () => {
  const d = complete(initial(), 'particles')
  d.notes['lesson/particles'] = '<b>student</b>'
  d.saved = [
    'lesson/particles',
    'lab/atom',
    'chapter/atoms',
    'project/data',
    'film/silicon',
    'element/Si',
  ]
  d.checks = ['particles/0']
  assert.deepEqual(parseRecord(JSON.stringify(d)), d)
  const other = initial()
  other.notes['lesson/particles'] = 'second thought'
  const merged = mergeRecords(d, other)
  assert.match(merged.notes['lesson/particles'], /<b>student<\/b>.*second thought/s)
  assert.deepEqual(mergeRecords(merged, other), merged)
  assert.equal(d.notes['lesson/particles'], '<b>student</b>')
})
test('bad backup cannot replace local data or inject navigation targets', () => {
  for (const invalid of [
    { schema: 'unknown' },
    { saved: ['javascript:void(0)'] },
    { done: ['no-such-lesson'] },
    { notes: { bad: 42 } },
    { reviews: { units: { step: 3, due: -1 } } },
    { tasks: ['matter/4'] },
    { visited: ['foo'] },
    { checks: ['units/3'] },
  ])
    assert.throws(() => parseRecord(JSON.stringify({ ...initial(), ...invalid })))
})

test('rounding respects microscopic scales and inclusive tolerance boundaries', () => {
  const q = number('charge', 1.602e-19, 'C', 'reason', 1e-22)
  assert.ok(isCorrect(q, '1.601e-19'))
  assert.ok(isCorrect(q, '1.603e-19'))
  for (const wrong of ['0', '-1.602e-19', '1.6e-19', '1.602e-20']) assert.ok(!isCorrect(q, wrong))
})

test('a distinct short note survives a merge even if it is part of a longer sentence', () => {
  const local = initial()
  const remote = initial()
  local.notes['lesson/density'] = 'Convert cm to m before calculating the volume.'
  remote.notes['lesson/density'] = 'cm to m'
  const once = mergeRecords(local, remote)
  assert.ok(once.notes['lesson/density'].endsWith('\ncm to m'))
  assert.deepEqual(mergeRecords(once, remote), once)
  assert.deepEqual(mergeRecords(once, local), once)
})
