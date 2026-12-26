// Run in a built checkout. Pass an older dist/ as the optional argument to
// compare the entry point and find exact matches in its offline course.
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { gzipSync } from 'node:zlib'

function measure(dir) {
  const load = (name) => readFileSync(join(dir, name))
  const files = readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => relative(dir, join(f.parentPath, f.name)).replaceAll('\\', '/'))
  const known = new Set(files)
  const html = load('index.html').toString()
  // Count the scripts loaded by index.html, including preload links.
  const scripts = [
    ...new Set([...html.matchAll(/(?:href|src)="\.\/(assets\/[^"]+\.js)"/g)].map((m) => m[1])),
  ]
  if (!scripts.length) throw Error('No entry bundle in ' + dir)
  const worker = load('sw.js').toString()
  // Read JSON literals, without evaluating a JavaScript file from another build.
  const literal = (name) => JSON.parse(worker.split('const ' + name + '=')[1].split('\n')[0])
  const core = worker.includes('const fingerprints=')
    ? Object.keys(literal('fingerprints'))
    : literal('preload')
  if (![...core, ...scripts].every((path) => known.has(path)))
    throw Error('A listed file is missing from ' + dir)
  const assets = new Map(core.map((f) => [f, load(f)]))
  const size = (list, fn) => list.reduce((sum, name) => sum + fn(load(name)), 0)
  const summary = {
    edition: literal('version'),
    entryFiles: scripts.length,
    entryBytes: size(scripts, (data) => data.byteLength),
    entryGzipBytes: size(scripts, (data) => gzipSync(data).byteLength),
    offlineFiles: assets.size,
    offlineBytes: size(core, (data) => data.byteLength),
    optionalMediaBytes: literal('media').bytes,
    publicFiles: files.length,
    publicBytes: size(files, (data) => data.byteLength),
  }
  return { assets, summary }
}
const current = measure('dist')
console.log('Current build', current.summary)
if (process.argv[2]) {
  const previous = measure(process.argv[2])
  console.log('Earlier build', previous.summary)
  const matches = [...current.assets].filter(([name, bytes]) => previous.assets.get(name)?.equals(bytes))
  const reusable = matches.reduce((sum, [, data]) => sum + data.byteLength, 0)
  console.log('Comparison', {
    entryGzipReductionPercent: +(
      100 *
      (1 - current.summary.entryGzipBytes / previous.summary.entryGzipBytes)
    ).toFixed(1),
    identicalOfflineFiles: matches.length,
    identicalOfflineBytes: reusable,
    newOrChangedOfflineBytes: current.summary.offlineBytes - reusable,
  })
  if (process.argv[3] === '--verify-upgrade') {
    const { verifyUpgrade } = await import('./verify-upgrade.mjs')
    await verifyUpgrade(previous, current, new Set(matches.map(([name]) => name)))
  }
}
