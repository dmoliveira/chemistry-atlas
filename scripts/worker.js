/* global version, fingerprints, media */
const preload = Object.keys(fingerprints)
const scope = self.registration.scope
const scopePath = new URL(scope).pathname
const prefix = 'chemistry-atlas:' + scope + ':'
const key = prefix + version
// Code updates must not discard an unchanged set of films.
const mediaPrefix = 'chemistry-atlas-media:' + scope + ':'
const mediaKey = mediaPrefix + media.revision
// Compare decoded bytes. A stable path (artwork, notebook, index) can change
// between editions. Never patch the active cache in place.
async function matchesBuild(response, file) {
  if (!response?.ok || response.status === 206) return false
  const bytes = await response.clone().arrayBuffer()
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return btoa(String.fromCharCode(...new Uint8Array(digest))) === fingerprints[file]
}
async function getFile(file, url, previous) {
  if (previous) {
    try {
      const cached = await previous.match(url)
      if (await matchesBuild(cached, file)) return cached
    } catch {
      // A cache entry may already have been evicted or become unreadable.
    }
  }
  // Only Vite's content-addressed files can rely on the ordinary HTTP cache.
  const policy = file.startsWith('assets/') ? 'force-cache' : 'reload'
  for (const mode of [policy, 'reload']) {
    try {
      const response = await fetch(new Request(url, { cache: mode, priority: 'low' }))
      if (await matchesBuild(response, file)) return response
    } catch {
      // Retry a transient failure once before keeping the previous edition.
    }
  }
  throw Error('Could not verify course file ' + file)
}

// Four low-priority downloads leave room for reading during installation.
async function installCourse() {
  const older = (await caches.keys()).filter((name) => name.startsWith(prefix) && name !== key).at(-1)
  const previous = older ? await caches.open(older) : null
  const cache = await caches.open(key)
  try {
    await fill(cache, preload, previous)
  } catch (error) {
    await caches.delete(key)
    throw error
  }
}

async function fill(cache, files, previous) {
  const remaining = files.values()
  let failed = false
  async function download() {
    for (const file of remaining) {
      if (failed) return
      const url = new URL(file, scope)
      const response = await getFile(file, url, previous)
      if (!failed) await cache.put(url, response)
    }
  }
  try {
    await Promise.all(Array.from({ length: 4 }, download))
  } catch (error) {
    failed = true
    throw error
  }
}
self.addEventListener('install', (event) => event.waitUntil(installCourse()))
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith(prefix) && name !== key) await caches.delete(name)
        if (name.startsWith(mediaPrefix) && name !== mediaKey) await caches.delete(name)
      }
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return
  const url = new URL(request.url)
  // A direct reload can include the lesson fragment. Every hash route uses the same index.
  const relative = url.pathname.slice(scopePath.length) || 'index.html'
  if (media.files.includes(relative)) {
    event.respondWith(serveMedia(request, relative))
    return
  }
  if (!preload.includes(relative)) return
  event.respondWith(
    (async () => {
      // Check the entry page online to discover a new edition on a subsequent navigation.
      let cached
      try {
        cached = await (await caches.open(key)).match(new URL(relative, scope))
      } catch {
        // If the browser blocks storage after installation, keep the online site usable.
        return fetch(request)
      }
      if (relative === 'index.html') {
        try {
          const response = await fetch(request)
          if (response.ok) return response
        } catch {
          /* offline */
        }
      }
      return cached || fetch(request)
    })(),
  )
})

// Only fill missing files from this edition. Keep existing entries, study
// records and optional media intact on failure. Do not delete the active cache.
async function courseStatus(entry, repair) {
  const cache = await caches.open(key)
  const current = preload.some((file) => new URL(file, scope).href === entry)
  async function missing() {
    const stored = new Set((await cache.keys()).map((request) => request.url))
    return preload.filter((file) => !stored.has(new URL(file, scope).href))
  }
  let absent = await missing()
  if (current && repair && absent.length) {
    await fill(cache, absent, null)
    absent = await missing()
  }
  return { current, missing: absent.length, total: preload.length }
}
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'atlas-course' || !event.source?.url?.startsWith(scope)) return
  const port = event.ports[0]
  if (!port) return
  event.waitUntil(
    courseStatus(event.data.entry, event.data.action === 'repair').then(
      (info) => port.postMessage(info),
      () => port.postMessage({ error: true }),
    ),
  )
})

self.addEventListener('message', (event) => {
  if (event.data?.type !== 'atlas-media' || !event.source?.url?.startsWith(scope)) return
  const port = event.ports[0]
  if (!port) return
  event.waitUntil(
    (async () => {
      try {
        if (event.data.action === 'save') {
          // addAll commits only when all eight complete responses have arrived.
          const cache = await caches.open(mediaKey)
          await cache.addAll(
            media.files.map((file) => new Request(new URL(file, scope), { cache: 'reload' })),
          )
        } else if (event.data.action === 'remove') {
          await caches.delete(mediaKey)
        }
        const entries = (await caches.has(mediaKey)) ? await (await caches.open(mediaKey)).keys() : []
        const urls = new Set(entries.map((request) => request.url))
        const saved = media.files.every((file) => urls.has(new URL(file, scope).href))
        port.postMessage({ saved, bytes: media.bytes })
      } catch {
        port.postMessage({ error: true })
      }
    })(),
  )
})

// Media elements use byte ranges for seeking, even if the entire file is on the device.
async function serveMedia(request, relative) {
  let cached
  try {
    cached = await caches.match(new URL(relative, scope), { cacheName: mediaKey })
  } catch {
    // A blocked Cache API must not prevent normal streaming.
  }
  if (!cached) return fetch(request)
  const range = request.headers.get('Range')
  const match = range?.trim().match(/^bytes=(\d*)-(\d*)$/i)
  if (!match || (!match[1] && !match[2])) return cached
  const file = await cached.blob()
  const start = match[1] ? Number(match[1]) : Math.max(0, file.size - Number(match[2]))
  const end = match[1] && match[2] ? Math.min(Number(match[2]), file.size - 1) : file.size - 1
  if (start > end || start >= file.size) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + file.size } })
  }
  return new Response(file.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type':
        cached.headers.get('Content-Type') || (relative.endsWith('.mp4') ? 'video/mp4' : 'audio/mpeg'),
      'Content-Length': String(end - start + 1),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + file.size,
      'Accept-Ranges': 'bytes',
    },
  })
}
