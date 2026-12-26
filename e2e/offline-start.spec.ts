import { test, expect } from '@playwright/test'

// Delay real chapter images on a separate HTTP/1 preview. A foreground lab and
// the films page must still have network capacity during a first-time install.
if (!process.env.ATLAS_URL)
  test('a slow offline install leaves room for a live lab and recovers on the films page', async ({
    page,
  }) => {
    test.setTimeout(120_000)
    const { preview } = await import('vite')
    let resume!: () => void
    const gate = new Promise<void>((resolve) => {
      resume = resolve
    })
    let held = 0
    let attempts = 0
    const server = await preview({
      configFile: false,
      preview: { host: '127.0.0.1', port: 0 },
      plugins: [
        {
          name: 'slow-chapter-plates',
          configurePreviewServer(server) {
            server.middlewares.use((request, response, next) => {
              if (request.url === '/art/2.webp' && ++attempts === 1) {
                response.writeHead(503, { 'Cache-Control': 'no-store' })
                response.end('Temporary failure')
                return
              }
              // Chapter 3 is visible in this lesson. Only hold the four unrelated plates.
              if (/^\/art\/1[0-2]?\.webp$/.test(request.url ?? '')) {
                held++
                void gate.then(() => next())
              } else next()
            })
          },
        },
      ],
    })
    try {
      const address = server.httpServer.address()
      if (!address || typeof address === 'string') throw Error('Local test preview unavailable')
      const site = 'http://127.0.0.1:' + address.port + '/'
      await page.clock.install()
      await page.goto(site + '#/lesson/geometry', { timeout: 20_000 })
      // Browsers can queue low-priority requests internally. Start the lab
      // once the server sees the first one and keep all four URLs blocked.
      await expect.poll(() => held, { timeout: 30_000 }).toBeGreaterThan(0)
      await page.getByRole('button', { name: /Try the lab/ }).press('Enter', { timeout: 15_000 })
      await expect(page.getByRole('dialog').locator('canvas')).toBeVisible({ timeout: 15_000 })
      await page.getByRole('button', { name: 'Back to lesson' }).click()
      await page.goto(site + '#/films')
      const status = page.locator('.media-pack [role=status]')
      await expect(status).toBeVisible({ timeout: 15_000 })
      await page.clock.fastForward(65_000)
      await expect(status).toContainText('individual')
      expect(held).toBeLessThanOrEqual(4)
      expect(attempts).toBe(0)
      resume()
      await expect(page.getByRole('button', { name: /Save for offline use/ })).toBeEnabled({
        timeout: 45_000,
      })
      expect(attempts).toBe(2)
    } finally {
      resume()
      await server.close()
    }
  })
