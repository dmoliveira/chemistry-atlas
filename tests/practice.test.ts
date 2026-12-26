import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initial, recordAttempt } from '../src/study/records'
import { questionSet, retrySet, suggestedTopic } from '../src/study/practice'
import { drawSet, focusedSet, readSet, setPath } from '../src/study/drills'
import { course } from '../src/content/course'

test('new students meet ideas in order and deliberate review uses only completed lessons', () => {
  const d = initial()
  assert.equal(suggestedTopic(d), 'matter')
  assert.deepEqual(
    questionSet(d, 'matter').map((q) => q.record),
    ['particles/0', 'particles/1', 'substances/0', 'substances/1', 'units/0', 'units/1'],
  )
  d.done = ['bands', 'units', 'ph']
  d.last = 'ph'
  assert.equal(suggestedTopic(d), 'acids')
  const mix = questionSet(d, 'studied')
  assert.equal(mix.length, 6)
  assert.deepEqual(new Set(mix.map((q) => q.lesson.id)), new Set(d.done))
  d.plan = 'computing'
  assert.equal(suggestedTopic(d), 'matter')
})

test('retries prioritise the oldest missed checks, preserve the right hint and rotate persistent trouble', () => {
  let d = initial()
  const deck = questionSet(d, 'energy')
  for (const [i, q] of deck.entries()) d = recordAttempt(d, q.record, 'missed', 200 + i)
  d = recordAttempt(d, 'metrics/1', 'assisted', 210)
  assert.deepEqual(retrySet(d), deck)
  d = recordAttempt(d, deck[0].record, 'assisted', 211)
  assert.equal(retrySet(d)[5].record, 'metrics/1')
  d = recordAttempt(d, deck[1].record, 'independent', 212)
  const next = retrySet(d)
  assert.equal(next[5].record, deck[0].record)
  for (const q of next) assert.equal(q.index, Number(q.record.at(-1)))
  assert.ok(
    questionSet(d, 'energy').every(
      (q) => q.lesson.chapter.id === 'energy' && q.record !== deck[1].record,
    ),
  )
})

test('worksheet corrections exercise only missed skills and retain a valid six-question link', () => {
  for (const c of course) {
    const original = drawSet(c.id)
    for (const count of [1, 2, 3, 6]) {
      const result = focusedSet(
        original,
        original.map((_, i) => (i < count ? 0 : 2)),
      )
      assert.equal(result.length, 6)
      assert.equal(new Set(result.map((d) => d.q.prompt)).size, 6)
      assert.deepEqual(
        new Set(result.map((d) => d.lesson.id)),
        new Set(original.slice(0, count).map((d) => d.lesson.id)),
      )
      assert.ok(result.every((d) => !original.some((p) => p.q.prompt === d.q.prompt)))
      assert.deepEqual(readSet(setPath(result).split('?')[1]), result)
    }
  }
})

test('a retry tied to this lesson or set cannot pull in unrelated older mistakes', () => {
  let d = initial()
  for (const [index, key] of [
    'identity/0',
    'density/1',
    'density/0',
    'limiting/1',
    'waves/0',
    'bands/1',
    'particles/0',
  ].entries())
    d = recordAttempt(d, key, 'missed', index + 1)
  assert.deepEqual(
    retrySet(d, ['particles/0', 'particles/1']).map((q) => q.record),
    ['particles/0'],
  )
  const deck = ['particles/0', 'density/0', 'density/1']
  assert.deepEqual(
    retrySet(d, deck).map((q) => q.record),
    ['density/1', 'density/0', 'particles/0'],
  )
  d = recordAttempt(d, 'density/0', 'independent', 10)
  assert.deepEqual(
    retrySet(d, deck).map((q) => q.record),
    ['density/1', 'particles/0'],
  )
  assert.deepEqual(retrySet(d, []), [])
})
