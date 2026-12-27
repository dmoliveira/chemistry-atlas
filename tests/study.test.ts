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

test('typed and typeset scientific notation both work without evaluating expressions or rounding to zero', async () => {
  const { numericValue } = await import('../src/study/records')
  for (const text of ['1.2e-5', '1.2E−5', '1.2 × 10⁻⁵', '1.2x10^-5', '1.2 * 10^−5'])
    assert.equal(numericValue(text), 0.000012, text)
  assert.equal(numericValue('10²'), 100)
  assert.equal(numericValue('10⁻³'), 0.001)
  assert.equal(numericValue('10'), 10)
  for (const text of [
    '1e-400',
    '1' + ' '.repeat(5000) + '×10²',
    'NaN',
    '2+2',
    '0/1',
    '1,000',
    '1.2 mol/L',
    '1 2',
    '1×10^2×10^2',
    'e3',
    '1e309',
  ])
    assert.equal(numericValue(text), null, text)
})

test('independent retries clear only the right check, keep solved credit and survive backup merges', async () => {
  const { recordAttempt, retries } = await import('../src/study/records')
  const old = JSON.parse(JSON.stringify(initial()))
  delete old.attempts
  old.checks = ['units/0']
  const d = parseRecord(JSON.stringify(old))
  assert.deepEqual(retries(d), [])
  const missed = recordAttempt(recordAttempt(d, 'units/0', 'missed', 5), 'identity/0', 'missed', 6)
  assert.deepEqual(missed.checks, ['units/0'])
  const helped = recordAttempt(missed, 'units/0', 'assisted', 7)
  assert.deepEqual(retries(helped), ['identity/0', 'units/0'])
  const solved = recordAttempt(helped, 'units/0', 'independent', 8)
  assert.deepEqual(retries(solved), ['identity/0'])
  for (const merged of [mergeRecords(helped, solved), mergeRecords(solved, helped)])
    assert.deepEqual(merged, solved)
  for (const attempts of [
    null,
    [],
    { 'bad/0': { at: 4, result: 'missed' } },
    { 'units/1': { at: 0, result: 'independent' } },
    { 'units/0': { at: -1, result: 'missed' } },
    { 'units/0': { at: 1, result: 'oops' } },
  ])
    assert.throws(() => parseRecord(JSON.stringify({ ...initial(), attempts })))
})

test('formula checks merge without changing project tasks and old backups start with no passed formulas', () => {
  const earlier = JSON.parse(JSON.stringify(initial()))
  delete earlier.debugged
  earlier.tasks = ['matter/1']
  assert.deepEqual(parseRecord(JSON.stringify(earlier)).debugged, [])
  const local = { ...initial(), debugged: ['matter', 'simulation'] }
  const other = parseRecord(JSON.stringify({ ...earlier, debugged: ['matter', 'atoms'] }))
  const merged = mergeRecords(local, other)
  assert.deepEqual(merged.debugged, ['matter', 'simulation', 'atoms'])
  assert.deepEqual(merged.tasks, earlier.tasks)
  assert.deepEqual(parseRecord(JSON.stringify(merged)), merged)
  for (const debugged of [['__proto__'], ['unknown'], ['p - e'], '[1]', null])
    assert.throws(() => parseRecord(JSON.stringify({ ...initial(), debugged })))
})

test('case steps preserve the furthest progress and leave older backups and lesson questions intact', async () => {
  const { solveStep } = await import('../src/study/records')
  const backup = JSON.parse(JSON.stringify(initial()))
  delete backup.investigations
  const old = parseRecord(JSON.stringify(backup))
  const first = solveStep(old, 'particles', 1)
  const second = solveStep(first, 'particles', 2)
  const extra = solveStep(first, 'moles', 1)
  assert.deepEqual(mergeRecords(second, extra).investigations, { particles: 2, moles: 1 })
  assert.deepEqual(mergeRecords(extra, second).investigations, { particles: 2, moles: 1 })
  assert.deepEqual(parseRecord(JSON.stringify(second)), second)
  assert.equal(solveStep(second, 'particles', 1), second)
  assert.deepEqual(second.checks, [])
  assert.deepEqual(second.done, [])
  for (const investigations of [
    null,
    [],
    { unknown: 2 },
    { particles: 3 },
    { particles: '2' },
    { particles: { answer: 96 } },
  ])
    assert.throws(() => parseRecord(JSON.stringify({ ...old, investigations })))
})

test('further studies survive a merge, and older backups start with an empty study list', () => {
  const old = JSON.parse(JSON.stringify(initial()))
  delete old.further
  assert.deepEqual(parseRecord(JSON.stringify(old)).further, [])
  const first = parseRecord(JSON.stringify({ ...old, further: ['particles', 'density'] }))
  const other = { ...initial(), further: ['density', 'moles'] }
  const merged = mergeRecords(first, other)
  assert.deepEqual(merged.further, ['particles', 'density', 'moles'])
  assert.deepEqual(merged.checks, [])
  assert.deepEqual(merged.done, [])
  for (const further of [['__proto__'], ['example'], ['lesson/particles'], [1], null]) {
    assert.throws(() => parseRecord(JSON.stringify({ ...old, further })))
  }
})
