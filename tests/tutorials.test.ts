import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons } from '../src/content/course'
import { byId } from '../src/content/catalogue'

test('each lesson develops a concept, walks through a method and poses a new problem', () => {
  const headings = new Set<string>()
  const prompts = new Set<string>()
  for (const lesson of lessons) {
    const tutorial = lesson.tutorial
    if (!tutorial) continue
    const { concept, method, problem } = tutorial
    assert.equal(byId.get(lesson.id)?.problemTitle, problem.title)
    for (const passage of [concept, method]) {
      assert.ok(passage.heading && !headings.has(passage.heading), lesson.id)
      headings.add(passage.heading)
      assert.ok(passage.paragraphs.length && passage.paragraphs.every(Boolean), lesson.id)
    }
    assert.ok(problem.title && !headings.has(problem.title), lesson.id)
    headings.add(problem.title)
    assert.ok(problem.setup && problem.hint, lesson.id)
    assert.equal(problem.parts.length, 3)
    for (const [question, solution] of problem.parts) {
      assert.ok(question && solution && question !== solution, lesson.id)
      assert.ok(!prompts.has(question), lesson.id)
      prompts.add(question)
    }
  }
})
