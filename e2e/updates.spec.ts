import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'

// An edition may change a stable file at the same URL. Exercise real Cache
// Storage and HTTP responses, including a stale 200 during an update.
if (!process.env.ATLAS_URL)
  test('updates reuse unchanged files, refetch stale bytes and activate only a complete edition', async ({
    page,
  }) => {
    test.setTimeout(120000)
    const { preview } = await import('vite')
    let upgrading = false,
      unchanged = 0,
      changed = 0
    const server = await preview({
      configFile: false,
      preview: { host: '127.0.0.1', port: 0 },
      plugins: [
        {
          name: 'simulate-upgrade',
          configurePreviewServer(s) {
            s.middlewares.use((req, res, next) => {
              if (req.url === '/setup') {
                res.writeHead(200, { 'Content-Type': 'text/html' })
                res.end('<title>Previous course</title>')
              } else if (upgrading && req.url === '/art/1.webp') {
                unchanged++
                res.writeHead(503)
                res.end()
              } else if (upgrading && req.url === '/art/2.webp' && ++changed === 1) {
                res.writeHead(200, { 'Content-Type': 'image/webp', 'Cache-Control': 'no-store' })
                res.end('old artwork')
              } else next()
            })
          },
        },
      ],
    })
    try {
      const address = server.httpServer.address()
      if (!address || typeof address === 'string') throw Error('Local test preview unavailable')
      await page.goto('http://127.0.0.1:' + address.port + '/setup')
      const prefix = await page.evaluate(async () => {
        const name = 'chemistry-atlas:' + new URL('./', location.href).href + ':'
        const cache = await caches.open(name + 'prior')
        await cache.add('./art/1.webp')
        await cache.put('./art/2.webp', new Response('different old artwork'))
        return name
      })
      upgrading = true
      await page.evaluate(async () => {
        const registration = await navigator.serviceWorker.register('./sw.js')
        const worker = registration.installing
        if (worker)
          await new Promise<void>((accept, reject) => {
            worker.onstatechange = () => {
              if (worker.state === 'activated') accept()
              if (worker.state === 'redundant') reject(Error('Installation failed'))
            }
          })
        await navigator.serviceWorker.ready
      })
      expect(unchanged).toBe(0)
      expect(changed).toBe(2)
      const result = await page.evaluate(async (prefix) => {
        const keys = (await caches.keys()).filter((k) => k.startsWith(prefix))
        const cache = await caches.open(keys[0])
        const data = await cache.match('./art/2.webp')
        const sum = await crypto.subtle.digest('SHA-256', await data!.arrayBuffer())
        return {
          keys,
          hash: btoa(String.fromCharCode(...new Uint8Array(sum))),
          count: (await cache.keys()).length,
        }
      }, prefix)
      const worker = await readFile('dist/sw.js', 'utf8')
      const count = Object.keys(JSON.parse(worker.split('const fingerprints=')[1].split('\n')[0])).length
      expect(result.count).toBe(count)
      expect(result.keys).toHaveLength(1)
      expect(result.keys).not.toContain(prefix + 'prior')
      expect(result.hash).toBe(
        createHash('sha256')
          .update(await readFile('dist/art/2.webp'))
          .digest('base64'),
      )
    } finally {
      await server.close()
    }
  })

test('progress checks the current course, detects a missing file and repairs it without changing notes', async ({
  page,
}) => {
  test.setTimeout(process.env.ATLAS_URL ? 240000 : 90000)
  await page.goto('./#/maths/area')
  await page.getByLabel('Maths notes', { exact: true }).fill('A rectangle counts charge.')
  await page.getByRole('button', { name: /Save bookmark for Integrals/ }).click()
  await page.goto('./#/progress')
  const status = page.locator('.course-pack [role=status]')
  await expect(status).toContainText('Ready offline.', {
    timeout: process.env.ATLAS_URL ? 180000 : 60000,
  })
  const entry = await page.evaluate(async () => {
    const prefix = 'chemistry-atlas:' + new URL('./', location.href).href + ':'
    const key = (await caches.keys()).find((k) => k.startsWith(prefix))!
    const cache = await caches.open(key)
    const where = './art/16.webp'
    const removed = await cache.delete(where)
    return { key, where, removed }
  })
  expect(entry.removed).toBe(true)
  await page.getByRole('button', { name: 'Check again', exact: true }).click()
  await expect(status).toContainText('files present')
  await page.getByRole('button', { name: 'Restore missing files' }).click()
  await expect(status).toContainText('Ready offline.', { timeout: 30000 })
  const present = await page.evaluate(
    async ({ key, where }) => !!(await (await caches.open(key)).match(where)),
    entry,
  )
  expect(present).toBe(true)
  await page.reload()
  await page.goto('./#/maths/area')
  await expect(page.getByLabel('Maths notes', { exact: true })).toHaveValue('A rectangle counts charge.')
  await expect(page.getByRole('button', { name: /Remove bookmark for Integrals/ })).toBeVisible()
})
