import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { projects } from '../src/content/projects'
import { labById } from '../src/content/labs'
import { isCorrect } from '../src/study/records'
import { csv } from '../src/study/export'

test('16 project briefs each include a dataset, four tasks, a matching notebook and a numerical check', () => {
  assert.equal(projects.length, 16)
  for (const p of projects) {
    assert.ok(p.title && p.context && p.extension && p.check.why)
    assert.equal(p.tasks.length, 4)
    assert.equal(labById.get(p.lab)?.chapter.id, p.chapter.id)
    assert.ok(
      p.rows.length >= 3 &&
        p.rows.every((row) => row.length === p.headings.length && row.every(Number.isFinite)),
    )
    const nb = readFileSync('public/notebooks/' + p.chapter.id + '.ipynb', 'utf8')
    const contents = JSON.parse(nb)
    assert.equal(contents.nbformat, 4)
    const cells = contents.cells.map((c: { source: string }) => c.source).join('\n')
    assert.ok(cells.includes(p.context) && cells.includes(p.python) && cells.includes(p.extension))
    assert.ok(cells.replaceAll(/\s+/g, '').includes(JSON.stringify(p.rows)))
    assert.ok(isCorrect(p.check, String(p.check.correct)))
  }
})
test('notebook reference cells execute without dependencies and match the on-page check', (t) => {
  const available = spawnSync('python3', ['--version'])
  if (available.status !== 0) {
    if (process.env.CI) assert.fail('Python 3 required in CI')
    t.skip('Install Python 3 for this check')
    return
  }
  for (const p of projects) {
    const nb = JSON.parse(readFileSync('public/notebooks/' + p.chapter.id + '.ipynb', 'utf8'))
    const script =
      nb.cells
        .filter((c: { cell_type: string }) => c.cell_type === 'code')
        .map((c: { source: string }) => c.source)
        .join('\n') + '\nprint(answer)'
    const r = spawnSync('python3', ['-I', '-c', script], { encoding: 'utf8', timeout: 8000 })
    assert.equal(r.status, 0, p.title + ' ' + r.stderr)
    const answer = Number(r.stdout.trim().split('\n').at(-1))
    assert.ok(
      Math.abs(answer - p.check.correct) <= Math.max(1e-9, p.check.tolerance),
      p.title + ' ' + answer,
    )
  }
})
test('CSV quotes text cells, neutralises formulas, and keeps negative measurements numeric', () => {
  assert.equal(
    csv([
      ['Header', 'a"b'],
      ['=X', -1],
    ]),
    '"Header","a""b"\r\n"\'=X",-1\r\n',
  )
})
test('the eight-semester plan spans every lesson and project once, with valid shorter routes', async () => {
  const { plans } = await import('../src/content/plans')
  const { synthesis } = await import('../src/content/semesters')
  const { byId, course } = await import('../src/content/course')
  for (const plan of plans) {
    const ids = plan.blocks.flatMap((b) => b.ids)
    assert.ok(ids.every((id) => byId.has(id)))
    assert.equal(new Set(ids).size, ids.length)
    const briefs = plan.blocks.flatMap((b) => b.projects)
    assert.ok(briefs.every((id) => course.some((c) => c.id === id)))
    if (plan.id === 'four-years') {
      assert.equal(plan.blocks.length, 8)
      assert.deepEqual(
        Object.keys(synthesis),
        plan.blocks.map((b) => b.projects[0]),
      )
      for (const block of plan.blocks) {
        const problem = synthesis[block.projects[0]]
        assert.ok(problem.title && problem.setup && problem.hint, block.title)
        assert.equal(problem.parts.length, 3)
        assert.ok(
          problem.parts.every(([q, answer]) => q && answer),
          problem.title,
        )
        assert.deepEqual([...new Set(block.ids.map((id) => byId.get(id)!.chapter.id))], block.projects)
      }
      assert.deepEqual(ids, [...byId.keys()])
      assert.deepEqual(
        briefs,
        course.map((c) => c.id),
      )
    }
  }
})
