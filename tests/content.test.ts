import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { course, byId, lessons } from '../src/content/course'
import { inWords } from '../src/content/inWords'
import { labs, labById } from '../src/content/labs'
import { films } from '../src/content/films'
import { elements, bySymbol } from '../src/content/elements'
import { isCorrect, validPage } from '../src/study/records'

test('all chapters have six original, addressable lessons with examples and retrieval questions', () => {
  assert.equal(course.length, 16)
  assert.equal(lessons.length, 96)
  assert.equal(byId.size, lessons.length)
  for (const c of course) {
    assert.equal(c.lessons.length, 6)
    assert.ok(statSync(c.art.replace('./', 'public/')).size > 1000)
    assert.ok(validPage('chapter/' + c.id))
    assert.ok(labById.has(c.lab))
  }
  const prompts = new Set()
  for (const l of lessons) {
    assert.match(l.id, /^[a-z-]+$/)
    assert.ok(validPage('lesson/' + l.id))
    assert.ok(l.idea.length > 300, l.id)
    assert.ok(l.rule && l.connection && l.worked.length >= 3 && l.recall.every(Boolean))
    assert.ok(labById.has(l.lab))
    assert.equal(l.checks.length, 2)
    for (const q of l.checks) {
      assert.ok(!prompts.has(q.prompt), q.prompt)
      prompts.add(q.prompt)
      assert.ok(q.why.length > 10)
      assert.equal(isCorrect(q, String(q.correct)), true)
      assert.equal(isCorrect(q, ''), false)
      if (q.kind === 'choice') {
        assert.equal(new Set(q.options).size, 3)
        assert.equal(q.options.filter((a) => isCorrect(q, a)).length, 1)
      } else {
        assert.ok(Number.isFinite(q.correct) && q.tolerance >= 0)
        assert.equal(isCorrect(q, String(q.correct + q.tolerance + 1)), false)
      }
    }
  }
  assert.equal(prompts.size, 192)
})
test('all lab and film destinations point to course content', () => {
  assert.equal(labs.length, 28)
  assert.equal(labById.size, labs.length)
  for (const l of labs) {
    assert.ok(byId.has(l.lesson))
    assert.ok(validPage('lab/' + l.id))
  }
  for (const f of films) {
    assert.equal(byId.get(f.lesson)?.lab, f.lab)
    assert.ok(validPage('film/' + f.id))
    for (const ext of ['vtt', 'jpg', 'mp4', 'mp3'])
      assert.ok(statSync('public/films/' + f.id + '.' + ext).size > 500)
    const text = readFileSync('public/films/' + f.id + '.vtt', 'utf8')
    assert.ok(text.startsWith('WEBVTT'))
    assert.ok(text.includes('00:01:00.000'))
    f.cues.forEach(([t, s], i) => {
      assert.ok(t < 60 && t > (f.cues[i - 1]?.[0] ?? -1))
      assert.ok(text.includes(s))
    })
  }
})
test('element positions and atomic weights', () => {
  assert.equal(bySymbol.size, 118)
  assert.equal(new Set(elements.map((e) => e.row + '-' + e.column)).size, 118)
  assert.deepEqual(
    [1, 2, 3, 4, 5, 6, 7].map((p) => elements.filter((e) => e.period === p).length),
    [2, 8, 8, 18, 18, 32, 32],
  )
  assert.equal(bySymbol.get('Si')?.z, 14)
  assert.equal(bySymbol.get('Si')?.mass, 28.085)
  assert.equal(bySymbol.get('Au')?.group, 11)
  assert.ok(Number.isNaN(bySymbol.get('Tc')?.mass))
  for (const e of elements) assert.ok(e.family && validPage('element/' + e.symbol))
})

test('neutral electron configurations sum to Z and table properties join on symbol', async () => {
  const { properties } = await import('../src/content/trends')
  const cores = new Map(
    elements.filter((e) => e.family === 'Noble gas').map((e) => [String(e.symbol), e.z]),
  )
  for (const e of elements) {
    assert.equal(properties[e.z - 1][0], e.symbol)
    const core = e.configuration.match(/\[([A-Z][a-z])\]/)?.[1]
    const n = [...e.configuration.matchAll(/\d[spdf](\d+)/g)].reduce(
      (n, m) => n + Number(m[1]),
      core ? cores.get(core)! : 0,
    )
    assert.equal(n, e.z, e.symbol)
    assert.ok(e.ionisation === null || e.ionisation > 0)
    assert.ok(e.attraction === null || e.attraction > 0)
  }
  assert.equal(bySymbol.get('Si')?.ionisation, 8.152)
  assert.match(bySymbol.get('Lr')!.configuration, /7p1/)
})
test('glossary provides a distinct definition for every lesson', async () => {
  const { glossary } = await import('../src/content/glossary')
  assert.deepEqual(Object.keys(glossary).sort(), [...byId.keys()].sort())
  assert.equal(new Set(Object.values(glossary).map(([term]) => term)).size, lessons.length)
  for (const [term, definition] of Object.values(glossary)) assert.ok(definition.length > 50, term)
})

test('each compact rule has a distinct plain-language explanation', () => {
  assert.deepEqual(Object.keys(inWords).sort(), [...byId.keys()].sort())
  assert.equal(new Set(Object.values(inWords)).size, lessons.length)
  for (const lesson of lessons) {
    const text = inWords[lesson.id]
    assert.ok(text.length > 65, lesson.id)
    assert.doesNotMatch(text, /[=≈⇌⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀-₉]/, lesson.id)
  }
})

test('every example invites reasoning, every check has a specific hint and refreshers only point back', () => {
  const seen = new Set<string>()
  const guidance = new Set<string>()
  for (const l of lessons) {
    if (seen.size) assert.ok(l.revisit && seen.has(l.revisit), l.id)
    else assert.equal(l.revisit, undefined)
    assert.equal(l.hints.length, l.checks.length)
    for (const text of [l.pause, ...l.hints]) {
      assert.ok(text.length > 40 && !guidance.has(text), l.id)
      assert.ok(!l.checks.some((q) => text === q.why), l.id)
      guidance.add(text)
    }
    seen.add(l.id)
  }
  assert.equal(guidance.size, 288)
})

test('lazy chapter readers and the slim catalogue agree with the full text for every lesson', async () => {
  const { loadReading } = await import('../src/content/load')
  const catalogue = await import('../src/content/catalogue')
  for (const l of lessons) {
    const item = catalogue.byId.get(l.id)!
    for (const key of ['id', 'lab', 'title', 'ask', 'position', 'revisit'] as const)
      assert.equal(item[key], l[key])
    const promise = loadReading(item.id)
    assert.equal(loadReading(item.id), promise)
    assert.deepEqual(await promise, l)
    assert.ok(!('worked' in item))
  }
})
