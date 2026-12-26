import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setImmediate } from 'node:timers/promises'
import { createHash } from 'node:crypto'
import { runInNewContext } from 'node:vm'

const worker = readFileSync('scripts/worker.js', 'utf8')
const scope = 'https://example.org/atlas/'
const course = 'chemistry-atlas:' + scope + ':'
const media = 'chemistry-atlas-media:' + scope + ':'
const other = 'chemistry-atlas:https://example.org/other/:edition'
const previous = [course + 'old', media + 'unchanged', other]
const files = [
  // Exercise the connection cap before any asynchronously hashed cache hits.
  ...Array.from({ length: 6 }, (_, i) => 'new/section-' + i + '.js'),
  'index.html',
  'assets/reader-abcd.js',
  ...Array.from({ length: 12 }, (_, i) => 'art/' + i + '.webp'),
]
type Handler = (event: { waitUntil: (promise: Promise<void>) => void }) => void

// Exercise the actual install and activation handlers with an isolated CacheStorage.
function setup(permanentFailure: boolean) {
  const keys = new Set(previous)
  const handlers = new Map<string, Handler>()
  const attempts = new Map<string, number>()
  const saved = new Set<string>()
  let active = 0
  let peak = 0
  const body = (file: string) => 'new contents of ' + file
  const fingerprints = Object.fromEntries(
    files.map((f) => [f, createHash('sha256').update(body(f)).digest('base64')]),
  )
  const savedBytes = new Map<string, string>()
  const oldCache = {
    async match(url: URL) {
      const path = url.href.slice(scope.length)
      if (path === 'index.html') return new Response('older edition')
      if (path === 'art/3.webp') throw Error('Evicted')
      if (path === 'art/2.webp' || path.startsWith('assets/')) return new Response(body(path))
    },
  }
  const storage = {
    async put(url: URL, response: Response) {
      const path = url.href.slice(scope.length)
      savedBytes.set(path, await response.text())
      saved.add(path)
    },
  }
  async function fetch(request: Request) {
    const path = request.url.slice(scope.length)
    const count = (attempts.get(path) ?? 0) + 1
    attempts.set(path, count)
    peak = Math.max(peak, ++active)
    await setImmediate()
    active--
    if (path === 'art/1.webp' && (permanentFailure || count === 1)) throw Error('Image unavailable')
    if (path === 'art/4.webp' && count === 1) return new Response('stale bytes', { status: 200 })
    if (path === 'art/5.webp' && count === 1) return new Response(body(path), { status: 503 })
    return new Response(body(path))
  }
  runInNewContext(worker, {
    self: {
      registration: { scope },
      addEventListener: (name: string, handler: Handler) => handlers.set(name, handler),
      clients: { claim: () => {} },
    },
    URL,
    Request,
    version: 'new',
    fingerprints,
    fetch,
    crypto,
    btoa,
    media: { revision: 'unchanged' },
    caches: {
      open: async (key: string) => {
        keys.add(key)
        return key === course + 'old' ? oldCache : storage
      },
      delete: async (key: string) => keys.delete(key),
      keys: async () => [...keys],
    },
  })
  const dispatch = (name: string) =>
    new Promise<void>((resolve) => handlers.get(name)!({ waitUntil: resolve }))
  return { dispatch, attempts, saved, savedBytes, keys, peak: () => peak }
}

test('a failed course update removes its partial cache and keeps the working edition and media', async () => {
  const state = setup(true)
  await assert.rejects(state.dispatch('install'), /Could not verify course file art\/1.webp/)
  assert.equal(state.attempts.get('art/1.webp'), 2)
  assert.deepEqual(state.keys, new Set(previous))
})
test('the offline installer limits requests, retries once and retains unchanged recordings at activation', async () => {
  const state = setup(false)
  await state.dispatch('install')
  assert.equal(state.peak(), 4)
  assert.equal(state.attempts.get('art/1.webp'), 2)
  assert.deepEqual(state.saved, new Set(files))
  for (const path of files) assert.equal(state.savedBytes.get(path), 'new contents of ' + path)
  for (const path of ['art/2.webp', 'assets/reader-abcd.js'])
    assert.equal(state.attempts.has(path), false)
  for (const path of ['art/3.webp', 'index.html']) assert.equal(state.attempts.get(path), 1)
  for (const path of ['art/4.webp', 'art/5.webp']) assert.equal(state.attempts.get(path), 2)
  assert.deepEqual(state.keys, new Set([...previous, course + 'new']))
  await state.dispatch('activate')
  assert.deepEqual(state.keys, new Set([course + 'new', media + 'unchanged', other]))
})
