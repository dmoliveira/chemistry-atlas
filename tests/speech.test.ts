import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons } from '../src/content/course'
import { inWords } from '../src/content/inWords'
import { lessonScript, sections, spoken } from '../src/study/speech'

test('spoken notation distinguishes powers, charges, stoichiometry, orbitals and units', () => {
  assert.equal(spoken('2s and 2 s'), 'two s and 2 seconds')
  assert.equal(spoken('3.11 × 10⁻⁶ mol/L'), '3.11 times 10 to the power minus 6 moles per litre')
  assert.equal(spoken('cm², cm³ and s⁻¹'), 'square centimetres, cubic centimetres and per second')
  assert.equal(spoken('4Fe + 3O₂ → 2Fe₂O₃'), '4 iron plus 3 O two yields 2 F E two O three')
  assert.equal(spoken('Cu²⁺'), 'copper ion with charge plus two')
  assert.equal(
    spoken('[H₃O⁺] ≈ Kₐ × [HA] / [A⁻]'),
    'hydronium concentration is approximately K a times weak acid concentration divided by conjugate base concentration',
  )
  assert.equal(spoken('a(Zn²⁺) = 1.0'), 'the zinc ion activity equals 1.0')
  assert.equal(spoken('Cu²⁺/Cu'), 'the copper ion and copper metal pair')
  assert.equal(spoken('2.30 g/cm³'), '2.30 grams per cubic centimetre')
  assert.equal(spoken('10⁻⁰·⁵'), 'ten to the power minus zero point five')
  assert.equal(spoken('10.0 cm² substrate'), '10.0 square centimetre substrate')
  assert.equal(spoken('1 s'), 'one second')
  assert.equal(spoken('2 A + 3 B → 4 C'), 'two units of A plus three units of B yield four units of C')
  assert.equal(spoken('1 A for 1 s gives 1 C'), 'one ampere for one second gives one coulomb')
  assert.equal(
    spoken('600 THz, 5 µmol/L and 2,140 cm⁻¹'),
    '600 terahertz, 5 micromoles per litre and 2,140 inverse centimetres',
  )
  assert.equal(spoken('0.1 s'), '0.1 seconds')
})
test('all 96 spoken lessons contain ordered sections and the complete plain-language rule', () => {
  for (const l of lessons) {
    const script = lessonScript(l)
    assert.deepEqual(
      [...new Set(script.map((s) => s.section))],
      sections.map((_, i) => i).filter((i) => l.further || sections[i] !== 'Further study'),
    )
    const text = script.map((s) => s.text).join(' ')
    assert.ok(text.includes(spoken(l.tutorial.concept.paragraphs.at(-1)!)), l.id)
    assert.ok(text.includes(spoken(l.tutorial.method.paragraphs.at(-1)!)), l.id)
    for (const [question, solution] of l.tutorial.problem.parts) {
      assert.ok(text.includes(spoken(question)), l.id)
      assert.ok(!text.includes(spoken(solution)), l.id)
    }
    if (l.further) {
      assert.ok(text.includes(spoken(l.further.paragraphs.at(-1)!)), l.id)
      assert.ok(text.includes(spoken(l.further.question.prompt)), l.id)
      assert.ok(!text.includes(spoken(l.further.question.why)), l.id)
    }
    assert.ok(text.includes(spoken(l.session.goal)), l.id)
    assert.ok(text.includes(spoken(l.session.experiment.prompt)), l.id)
    assert.ok(text.includes(spoken(inWords[l.id])), l.id)
    assert.ok(text.includes(spoken(l.worked.at(-1)!)), l.id)
    assert.ok(text.endsWith(spoken(l.connection)), l.id)
    assert.doesNotMatch(text, /[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ₐₛₚᵐᶠᴮ½¼⅛√⇌→Δ×−≈=]|plus plus|per mole per mole/, l.id)
    for (const { text } of script) assert.ok(text.length > 1 && text.length < 240, l.id)
  }
})
