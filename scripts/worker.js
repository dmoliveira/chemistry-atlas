/* global version, preload */
const scope = self.registration.scope
const prefix = 'chemistry-atlas:' + scope + ':'
const key = prefix + version
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(key)
      .then((cache) =>
        cache.addAll(preload.map((file) => new Request(new URL(file, scope), { cache: 'reload' }))),
      ),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith(prefix) && name !== key) await caches.delete(name)
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return
  const url = new URL(request.url)
  const relative = url.href.slice(scope.length).split('?')[0] || 'index.html'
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
