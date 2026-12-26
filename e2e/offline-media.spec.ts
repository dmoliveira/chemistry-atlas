import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { films } from '../src/content/films'

test('optional media works offline, including byte-range seeking and playback from captions', async ({
  page,
  context,
}) => {
  test.setTimeout(150_000)
  await page.goto('./#/films')
  const save = page.getByRole('button', { name: /Save for offline use/ })
  const remove = page.getByRole('button', { name: 'Remove offline media' })
  await expect(save).toBeEnabled({ timeout: 60_000 })
  const cacheCount = () =>
    page.evaluate(async () => {
      const prefix = 'chemistry-atlas-media:' + new URL('./', location.href).href + ':'
      const key = (await caches.keys()).find((k) => k.startsWith(prefix))
      return key ? (await (await caches.open(key)).keys()).length : 0
    })
  expect(await cacheCount()).toBe(0)
  await save.click()
  await expect(remove).toBeVisible({ timeout: 60_000 })
  expect(await cacheCount()).toBe(films.length * 2)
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
    expect(await cacheCount()).toBe(0)
    await page.goto('./#/lesson/particles')
    await expect(page.locator('.quiz')).toHaveCount(2)
    await page.goto('./#/films')
    await save.click()
    await expect(page.locator('.media-pack [role=status]')).toContainText('Could not save')
    expect(await cacheCount()).toBe(0)
  } finally {
    await context.setOffline(false)
  }
})
