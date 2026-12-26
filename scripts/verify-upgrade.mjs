import { preview } from 'vite'
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
// Run through measure-edition.mjs with a previous build. Seed a fresh
// loopback origin with its course files, then switch to the current worker.
// No external site or existing browser profile is modified.
export async function verifyUpgrade(previous, build, matching) {
  const paths = [...previous.assets.keys()]
  const current = [...build.assets.keys()]
  const reusable = [...matching]
  let phase = 'before'
  const requested = []
  const server = await preview({
    configFile: false,
    preview: { host: '127.0.0.1', port: 0 },
    plugins: [
      {
        name: 'swap-course',
        configurePreviewServer(s) {
          s.middlewares.use((req, res, next) => {
            const file = req.url.slice(1)
            if (file === 'old') {
              res.writeHead(200, { 'content-type': 'text/html' })
              res.end('<title>course upgrade</title>')
              return
            }
            if (phase === 'before' && paths.includes(file)) {
              const ext = file.split('.').pop()
              const mime = {
                webp: 'image/webp',
                jpg: 'image/jpeg',
                png: 'image/png',
                svg: 'image/svg+xml',
                js: 'text/javascript',
                css: 'text/css',
                html: 'text/html',
                woff2: 'font/woff2',
                vtt: 'text/vtt',
              }
              res.writeHead(200, {
                'cache-control': 'no-store',
                'content-type': mime[ext] || 'application/octet-stream',
              })
              res.end(previous.assets.get(file))
            } else if (phase === 'blocked') {
              res.writeHead(503)
              res.end('no connection')
            } else {
              if (phase === 'upgrade' && current.includes(file)) requested.push(file)
              next()
            }
          })
        },
      },
    ],
  })
  let browser
  try {
    browser = await chromium.launch()

    const address = server.httpServer.address()
    if (!address || typeof address === 'string') throw Error('Local preview unavailable')
    const url = 'http://127.0.0.1:' + address.port + '/'
    const page = await browser.newPage()
    await page.goto(url + 'old')
    await page.evaluate(
      async ({ paths, url, edition }) => {
        const cache = await caches.open('chemistry-atlas:' + url + ':' + edition)
        for (let i = 0; i < paths.length; i += 6) await cache.addAll(paths.slice(i, i + 6))
        localStorage.setItem(
          'chemistry-atlas:study:v1',
          JSON.stringify({
            schema: 'chemistry-atlas/1',
            done: ['particles'],
            checks: ['particles/0'],
            visited: [],
            saved: ['lesson/particles'],
            notes: { 'lesson/particles': 'Keep the boundary fixed.' },
            reviews: {},
            last: 'particles',
            days: [],
            tasks: [],
            plan: '',
          }),
        )
      },
      { paths, url, edition: previous.summary.edition },
    )
    phase = 'upgrade'
    await page.evaluate(async () => {
      await navigator.serviceWorker.register('./sw.js')
    })
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null)
    const expected = current.filter((f) => !reusable.includes(f))
    assert.deepEqual(requested.sort(), expected.sort())
    console.log(
      'old',
      paths.length,
      'new',
      current.length,
      'reused',
      reusable.length,
      'requests',
      requested.length,
      'requested body bytes',
      expected.reduce((sum, f) => sum + build.assets.get(f).byteLength, 0),
    )
    phase = 'blocked'
    await page.goto(url + '#/lesson/particles', { waitUntil: 'domcontentloaded' })
    await page.getByLabel('My notes', { exact: true }).waitFor({ timeout: 8000 })
    assert.equal(
      await page.getByLabel('My notes', { exact: true }).inputValue(),
      'Keep the boundary fixed.',
    )
    for (const [path, element] of [
      ['maths/derivatives', '.maths-result'],
      ['checkpoint/essentials', '.evidence'],
      ['workshop/transport', '.apparatus'],
      ['lesson/eigen', '.worked'],
      ['lab/molecules', 'canvas'],
    ]) {
      await page.goto(url + '#/' + path)
      await page.locator(element).first().waitFor({ timeout: 6000 })
      console.log('server blocked', path, 'OK')
    }
  } finally {
    await browser?.close()
    await server.close()
  }
}
