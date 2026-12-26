import assert from 'node:assert/strict'
import test from 'node:test'
import { analyse, balance, countFormula, equations, typeset } from '../src/labs/formula'
test('formula reader accepts subscript digits, nested groups and split occurrences', () => {
  assert.deepEqual(Object.fromEntries(countFormula('Ca(OH)₂')), { Ca: 1, O: 2, H: 2 })
  assert.deepEqual(Object.fromEntries(countFormula('K4(ON(SO3)2)2')), { K: 4, O: 14, N: 2, S: 4 })
  assert.deepEqual(Object.fromEntries(countFormula('CH3COOH')), { C: 2, H: 4, O: 2 })
  assert.equal(typed('Al2(SO4)3'), 17)
  function typed(s: string) {
    return analyse(typeset(s)).atoms
  }
  assert.ok(Math.abs(analyse('H2O').total - 18.015) < 1e-7)
  assert.notEqual(analyse('Co').total, analyse('CO').total)
})
test('unsupported formulas, unavailable weights and excessive counts produce errors', () => {
  for (const s of [
    '',
    '()',
    ')',
    'H0',
    'Mg(OH',
    '2H2O',
    'Xx',
    'Bad',
    'Al 2',
    'SO4²⁻',
    '^14C',
    'He1.5',
    'C01',
    'Tc',
    'Og',
    'Na()',
    '(H50000)9000',
    'H'.repeat(121),
    '('.repeat(12) + 'He' + ')'.repeat(12),
  ])
    assert.throws(() => analyse(s), s)
})
test('each balancing problem conserves atoms in its smallest integer solution', () => {
  for (const eq of equations) {
    assert.ok(balance(eq, eq.answer).minimal)
    const multiple = balance(
      eq,
      eq.answer.map((x) => 2 * x),
    )
    assert.ok(multiple.solved && !multiple.minimal)
    assert.ok(
      !balance(
        eq,
        eq.answer.map(() => 1),
      ).solved,
    )
    assert.ok(eq.answer.every((n) => n <= 12 && n >= 1))
  }
})
