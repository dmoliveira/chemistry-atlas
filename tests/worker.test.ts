import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { setImmediate } from 'node:timers/promises'
import { runInNewContext } from 'node:vm'

const worker = readFileSync('scripts/worker.js', 'utf8')
const scope = 'https://example.org/atlas/'
const course = 'chemistry-atlas:' + scope + ':'
const media = 'chemistry-atlas-media:' + scope + ':'
const other = 'chemistry-atlas:https://example.org/other/:edition'
const previous = [course + 'old', media + 'unchanged', other]
const files = [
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
  const storage = {
    async add(request: Request) {
      const path = request.url.slice(scope.length)
      const count = (attempts.get(path) ?? 0) + 1
      attempts.set(path, count)
      peak = Math.max(peak, ++active)
      await setImmediate()
      active--
      if (path === 'art/1.webp' && (permanentFailure || count === 1)) throw Error('Image unavailable')
      saved.add(path)
    },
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
    preload: files,
    media: { revision: 'unchanged' },
    caches: {
      open: async (key: string) => {
        keys.add(key)
        return storage
      },
      delete: async (key: string) => keys.delete(key),
      keys: async () => [...keys],
    },
  })
  const dispatch = (name: string) =>
    new Promise<void>((resolve) => handlers.get(name)!({ waitUntil: resolve }))
  return { dispatch, attempts, saved, keys, peak: () => peak }
}

test('a failed course update removes its partial cache and keeps the working edition and media', async () => {
  const state = setup(true)
  await assert.rejects(state.dispatch('install'), /Image unavailable/)
  assert.equal(state.attempts.get('art/1.webp'), 2)
  assert.deepEqual(state.keys, new Set(previous))
})
test('the offline installer limits requests, retries once and retains unchanged recordings at activation', async () => {
  const state = setup(false)
  await state.dispatch('install')
  assert.equal(state.peak(), 4)
  assert.equal(state.attempts.get('art/1.webp'), 2)
  assert.deepEqual(state.saved, new Set(files))
  assert.deepEqual(state.keys, new Set([...previous, course + 'new']))
  await state.dispatch('activate')
  assert.deepEqual(state.keys, new Set([course + 'new', media + 'unchanged', other]))
})
