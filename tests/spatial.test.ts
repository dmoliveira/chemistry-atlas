import test from 'node:test'
import assert from 'node:assert/strict'
import { angle, cell, cells, distance, molecules, rotate, type V } from '../src/labs/spatial'
import { height, palette, pick, project, width } from '../src/labs/render'
test('coordinates reproduce central molecular angles, including tetrahedral and pyramidal cases', () => {
  const expected = [104.5, 180, 109.4712, 107, 120, 120, 90]
  for (const [i, target] of expected.entries()) {
    const [centre, a, b] = molecules[i].sites
    assert.ok(Math.abs(angle(a.at, centre.at, b.at) - target) < 0.001)
  }
  for (const m of molecules) {
    for (const [i, j] of m.edges) assert.ok(distance(m.sites[i].at, m.sites[j].at) > 0.9)
    for (const atom of m.sites) assert.ok(palette[atom.label])
  }
})
test('conventional cubic cells account for every fractional site and edge', () => {
  for (let i = 0; i < cells.length; i++) {
    const c = cell(i)
    assert.equal(c.atoms, [1, 2, 4, 8][i])
    assert.equal(c.edges.length, 12)
    assert.ok(c.sites.every((s) => s.at.every((x) => x >= 0 && x <= 1)))
    assert.equal(new Set(c.sites.map((s) => s.at.join())).size, c.sites.length)
  }
})
test('rotations preserve 3D distances and projections stay inside the frame at initial zoom', () => {
  const a: V = [1, -3, 4],
    b: V = [-2, 0, 1]
  for (const yaw of [0, 0.2, 1.8, 2.9, 4, 6])
    for (const pitch of [0, 0.91, 1.3, 2.2]) {
      assert.ok(Math.abs(distance(a, b) - distance(rotate(a, yaw, pitch), rotate(b, yaw, pitch))) < 1e-10)
      for (const structure of [...molecules, cell(0), cell(3)]) {
        const { points } = project(structure.sites, { yaw, pitch, zoom: 1, labels: true, solid: false })
        for (const p of points) {
          assert.ok(p.x - p.r > 0 && p.x + p.r < width && p.y - p.r > 0 && p.y + p.r < height)
        }
      }
    }
})
test('picking follows depth even when two sites project to the same location', () => {
  const { points } = project(
    [
      { label: 'C', at: [0, 0, 1] },
      { label: 'C', at: [0, 0, -1] },
    ],
    { yaw: 0, pitch: 0, zoom: 1, labels: true, solid: false },
  )
  assert.equal(pick(points, width / 2, height / 2), 0)
  assert.equal(pick(points, 0, 0), -1)
})
