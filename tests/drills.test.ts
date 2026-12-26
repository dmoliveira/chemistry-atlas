import assert from 'node:assert/strict'
import test from 'node:test'
import { drill, drillChapters } from '../src/study/drills'
import { isCorrect } from '../src/study/records'
test('every topic supplies at least six distinct drills with a graded numerical result', () => {
  assert.equal(drillChapters.length, 16)
  for (const chapter of drillChapters) {
    const variants = new Set<string>()
    for (let i = 0; i < 9; i++) {
      const { q, lesson } = drill(chapter, () => (i + 0.5) / 9)
      assert.equal(lesson.chapter.id, chapter)
      assert.equal(q.kind, 'numeric')
      assert.ok(Number.isFinite(q.correct))
      assert.ok(isCorrect(q, String(q.correct)))
      assert.ok(!isCorrect(q, ''))
      variants.add(q.prompt)
    }
    assert.ok(variants.size >= 6, chapter)
  }
})
