import { test } from 'node:test'
import assert from 'node:assert/strict'
import { keywords } from '../src/content/keywords'
import { equations } from '../src/content/equations'
import { normalise } from '../src/content/normalise'
import { lessons } from '../src/content/course'
import { exercises } from '../src/formulas/exercises'
import { exerciseTitles } from '../src/formulas/titles'
import { topics } from '../src/content/workshops'
test('the compact indexes preserve every lesson word, rule and formula exercise title', () => {
  for (const lesson of lessons) {
    assert.equal(equations[lesson.id], lesson.rule)
    const terms = normalise(lesson.idea).split(/\s+/)
    const entries = keywords[lesson.id].split(' ')
    assert.equal(entries.length, new Set(terms).size, lesson.id)
    assert.deepEqual(new Set(entries), new Set(terms))
  }
  for (const id of topics) assert.equal(exerciseTitles[id], exercises[id].title)
})
