import assert from 'node:assert/strict'
import test from 'node:test'
import { stages, checkpointSize, validSkill } from '../src/content/checkpoints'
import { tasks } from '../src/checkpoints/tasks'
import { byId } from '../src/content/course'
import { initial, mergeRecords, parseRecord, isCorrect, validPage } from '../src/study/records'
import { assess, stageStatus, suggestedStage } from '../src/study/checkpoints'

test('twenty skills each have two distinct assessment cases with an independent reference answer', () => {
  const keys: (number | RegExp)[] = [
    3 * 2,
    2 * (1 + 3),
    (100 * 6) / (6 + 24),
    80 * 0.15,
    0.006 * 1e3,
    250 / 1e3,
    (32 - 20) / (6 - 2),
    (6 - 18) / (4 - 1),
    /mass_g by volume_cm3/,
    (40.6 - 40) / 0.2,
    /isotopes/,
    13 - 3,
    /pyramidal/,
    2,
    6 - 8 / 2,
    Math.min(5, 8 / 2),
    (40 * 0.3) / 120,
    200 / 50,
    60 - 85,
    90 - 35,
    /Dynamic equilibrium/,
    /Keep K at 12/,
    4.8 + Math.log10(1),
    /Buffer Y/,
    4 * 1.5 * 0.8,
    9 / 0.3,
    /mobility/,
    /same rate/,
    1240 / 2.48,
    />=/,
    (0.55 - 0.15) / 0.1,
    0.12 / 0.4,
    9 / 10,
    1 * 0.2 + 2 * 0.4,
    -(5.61 - 4.41) / 0.2,
    /towards larger x/,
    0.3 * 4,
    36 / 9,
    /same partition/,
    /fresh test set/,
  ]
  const prompts = new Set<string>()
  for (const [i, stage] of stages.entries()) {
    assert.ok(validPage('checkpoint/' + stage.id))
    assert.equal(tasks[stage.id].length, checkpointSize)
    for (const [j, skill] of tasks[stage.id].entries()) {
      const l = byId.get(skill.lesson)!
      assert.ok(l)
      if (i > 0) assert.equal(l.chapter.index, (i - 1) * 4 + j + 1)
      assert.equal(skill.variants.length, 2)
      for (const { q, hint, evidence } of skill.variants) {
        const ref = keys.shift()!
        assert.ok(hint.length > 48 && evidence.includes('\n') && q.why.length > 45, skill.title)
        if (typeof ref === 'number') {
          assert.equal(q.kind, 'numeric')
          assert.ok(Math.abs(ref - q.correct) < 1e-9, q.prompt)
          assert.ok(isCorrect(q, String(+ref.toFixed(4))))
        } else {
          assert.equal(q.kind, 'choice')
          assert.match(q.correct, ref)
          assert.equal(new Set(q.options).size, 3)
        }
        prompts.add(q.prompt)
      }
    }
  }
  assert.equal(keys.length, 0)
  assert.equal(prompts.size, 40)
})

test('checkpoints alternate the evidence, remember misses across backups and leave lesson credit alone', () => {
  const d = initial()
  const [first, next] = stages
  const { cards } = stageStatus(d, first)
  assert.ok(cards.every((c) => c.form === 0 && validSkill(c.key)))
  let saved = d
  for (const [i, t] of cards.entries())
    saved = assess(saved, t, i === 1 ? 'assisted' : i === 3 ? 'missed' : 'independent', 10 + i)
  assert.equal(suggestedStage(saved), first)
  const { pending } = stageStatus(saved, first)
  assert.deepEqual(
    pending.map((t) => t.index),
    [1, 3],
  )
  assert.ok(pending.every((t) => t.form === 1))
  const solved = pending.reduce((state, card) => assess(state, card, 'independent', 22), saved)
  assert.equal(suggestedStage(solved), next)
  assert.deepEqual(mergeRecords(solved, saved), solved)
  assert.deepEqual(mergeRecords(saved, solved), solved)
  assert.equal(solved.checks.length + solved.done.length + solved.cases.length, 0)
  assert.equal(stageStatus(solved, first).cards[1].form, 0)
  const legacy = JSON.parse(JSON.stringify(d))
  delete legacy.skills
  assert.deepEqual(parseRecord(JSON.stringify(legacy)), d)
  for (const skills of [
    [],
    null,
    { 'essentials/0': { at: 1, result: 'missed', form: 4 } },
    { 'advanced/4': { at: 1, result: 'missed', form: 1 } },
    { 'bad/0': {} },
    { 'core/1': { form: 0, at: -1, result: 'assisted' } },
  ]) {
    assert.throws(() => parseRecord(JSON.stringify({ ...d, skills })))
  }
})
