import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { films } from '../src/content/films'

function cacheCount(page: Page) {
  return page.evaluate(async () => {
    const prefix = 'chemistry-atlas-media:' + new URL('./', location.href).href + ':'
    const key = (await caches.keys()).find((k) => k.startsWith(prefix))
    return key ? (await (await caches.open(key)).keys()).length : 0
  })
}

test('optional media works offline, including byte-range seeking and playback from captions', async ({
  page,
  context,
}) => {
  // The public check fetches the entire course and the optional 13.8 MB pack
  // over the network. Give it the same save window as the media player.
  const remote = Boolean(process.env.ATLAS_URL)
  test.setTimeout(remote ? 480_000 : 150_000)
  await page.goto('./#/films')
  const save = page.getByRole('button', { name: /Save for offline use/ })
  const remove = page.getByRole('button', { name: 'Remove offline media' })
  await expect(save).toBeEnabled({ timeout: remote ? 180_000 : 60_000 })
  expect(await cacheCount(page)).toBe(0)
  await save.click()
  await expect(remove).toBeVisible({ timeout: remote ? 240_000 : 60_000 })
  expect(await cacheCount(page)).toBe(films.length * 2)
  await context.setOffline(true)
  try {
    await page.reload({ waitUntil: 'domcontentloaded' })
    await expect(remove).toBeVisible()
    for (const film of films) {
      for (const ext of ['mp3', 'mp4']) {
        const path = 'films/' + film.id + '.' + ext
        const original = await readFile('public/' + path)
        const observations = await page.evaluate(async (path) => {
          const samples = []
          for (const range of ['bytes=0-1', 'bytes=10003-10033', 'bytes=-10', 'bytes=999999999-']) {
            const res = await fetch('./' + path, { headers: { Range: range } })
            samples.push([
              res.status,
              res.headers.get('Content-Range'),
              Array.from(new Uint8Array(await res.arrayBuffer())),
            ])
          }
          return samples
        }, path)
        expect(observations, path).toEqual([
          [206, 'bytes 0-1/' + original.length, Array.from(original.subarray(0, 2))],
          [206, 'bytes 10003-10033/' + original.length, Array.from(original.subarray(10003, 10034))],
          [
            206,
            'bytes ' + (original.length - 10) + '-' + (original.length - 1) + '/' + original.length,
            Array.from(original.subarray(-10)),
          ],
          [416, 'bytes */' + original.length, []],
        ])
      }
    }
    await page.goto('./#/film/diffusion')
    await page.locator('.transcript button').nth(6).click()
    const time = () => page.locator('video,audio').evaluate((el: HTMLMediaElement) => el.currentTime)
    await expect.poll(time).toBeGreaterThan(39.3)
    await page.getByRole('button', { name: 'Audio only' }).click()
    await expect.poll(time).toBeGreaterThan(39)
    await page.locator('.transcript button').nth(2).click()
    await expect.poll(time).toBeLessThan(30)
    await expect.poll(time).toBeGreaterThan(8)
    await page.goto('./#/films')
    await remove.click()
    await expect(save).toBeEnabled()
    expect(await cacheCount(page)).toBe(0)
    await page.goto('./#/lesson/particles')
    await expect(page.locator('.quiz')).toHaveCount(2)
  } finally {
    await context.setOffline(false)
  }
})

// A browser's simulated offline mode may leave worker fetches online. Exercise a
// real HTTP failure on a separate local origin, without changing any deployed files.
if (!process.env.ATLAS_URL)
  test('an interrupted download leaves no partial media and can be retried', async ({ page }) => {
    test.setTimeout(120_000)
    const { preview } = await import('vite')
    let fail = true,
      blocked = 0
    const server = await preview({
      configFile: false,
      preview: { host: '127.0.0.1', port: 0 },
      plugins: [
        {
          name: 'missing-recording',
          configurePreviewServer(s) {
            s.middlewares.use((req, res, next) => {
              if (fail && req.url === '/films/diffusion.mp3') {
                blocked++
                res.writeHead(503, { 'Cache-Control': 'no-store' })
                res.end('Temporarily unavailable')
              } else next()
            })
          },
        },
      ],
    })
    try {
      const address = server.httpServer.address()
      if (!address || typeof address === 'string') throw Error('Local test preview unavailable')
      await page.goto('http://127.0.0.1:' + address.port + '/#/films')
      const save = page.getByRole('button', { name: /Save for offline use/ })
      await expect(save).toBeEnabled({ timeout: 60_000 })
      await save.click()
      await expect(page.locator('.media-pack [role=status]')).toContainText('Could not save', {
        timeout: 30_000,
      })
      expect(blocked).toBeGreaterThan(0)
      expect(await cacheCount(page)).toBe(0)
      fail = false
      await save.click()
      await expect(page.getByRole('button', { name: 'Remove offline media' })).toBeVisible({
        timeout: 30_000,
      })
      expect(await cacheCount(page)).toBe(films.length * 2)
    } finally {
      await server.close()
    }
  })
