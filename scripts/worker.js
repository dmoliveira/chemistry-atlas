/* global version, preload, media */
const scope = self.registration.scope
const scopePath = new URL(scope).pathname
const prefix = 'chemistry-atlas:' + scope + ':'
const key = prefix + version
// Code updates must not discard an unchanged set of films.
const mediaPrefix = 'chemistry-atlas-media:' + scope + ':'
const mediaKey = mediaPrefix + media.revision
// Keep browser connections free for the student's next lesson or experiment.
// A new worker can activate only after every member of its edition is present.
async function installCourse() {
  const cache = await caches.open(key)
  const remaining = preload.values()
  let failed = false
  async function download() {
    for (const file of remaining) {
      if (failed) return
      const url = new URL(file, scope)
      // Vite includes the content hash in these asset names. The reader may
      // already have downloaded them. Public files with stable names can change.
      const policy = file.startsWith('assets/') ? 'force-cache' : 'reload'
      const request = (mode) => new Request(url, { cache: mode, priority: 'low' })
      try {
        await cache.add(request(policy))
      } catch {
        // One transient failure should not disable an entire offline edition.
        await cache.add(request('reload'))
      }
    }
  }
  try {
    await Promise.all(Array.from({ length: 4 }, download))
  } catch (error) {
    failed = true
    await caches.delete(key)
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
      const cached = await (await caches.open(key)).match(new URL(relative, scope))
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
