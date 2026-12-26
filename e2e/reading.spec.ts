import { expect, test } from '@playwright/test'
import { films } from '../src/content/films'

for (const film of films)
  test('video, transcript and audio for ' + film.id, async ({ page }) => {
    await page.goto('./#/film/' + film.id)
    const video = page.locator('video')
    await expect(video).toBeVisible()
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.textTracks[0]?.cues?.length))
      .toBe(film.cues.length)
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.duration)).toBeCloseTo(60, 0)
    await page.getByLabel('Speed').selectOption('1.5')
    await page.locator('.transcript button').nth(3).click()
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
      .toBeGreaterThan(film.cues[3][0] + 0.1)
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.playbackRate)).toBe(1.5)
    await page.getByRole('button', { name: 'Audio only' }).click()
    const audio = page.locator('audio')
    await expect.poll(() => audio.evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(19)
    await page.locator('.transcript button').nth(6).click()
    await expect.poll(() => audio.evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(39.3)
    await expect(page.getByRole('link', { name: 'Open lab' })).toHaveAttribute(
      'href',
      '#/lab/' + film.lab,
    )
  })
test('compare elements and follow trend data using only keys', async ({ page }) => {
  await page.goto('./#/table')
  await expect(page.locator('.element-tile')).toHaveCount(118)
  await expect(page.locator('#pt-H')).toHaveAccessibleName(/1 H 1\.008.*Hydrogen/)
  await page.getByLabel('Colour by').selectOption('ionisation')
  await expect(page.locator('#pt-Si')).toContainText('8.152')
  await expect(page.locator('#pt-Si')).toHaveAccessibleName(/14 Si 8\.152.*Silicon/)
  await page.locator('#pt-Si').focus()
  await page.keyboard.press('ArrowUp')
  await expect(page.locator('#pt-C')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('h1')).toHaveText('Carbon')
  await page.getByLabel('Compare with').selectOption('Na')
  await expect(page.locator('.comparison')).toContainText('22.990')
  await page.goto('./#/table')
  await page.getByRole('button', { name: 'Noble gas' }).click()
  await expect(page.locator('.element-tile')).toHaveCount(7)
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await page.getByLabel('Find an element').fill('aluminum')
  await page.keyboard.press('Enter')
  await expect(page.locator('h1')).toHaveText('Aluminium')
})

test('the periodic table scrolls inside its own frame on narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('./#/table')
  await expect(page.getByRole('button', { name: 'List', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.getByRole('button', { name: 'Table', exact: true }).click()
  await page.locator('#pt-H').focus()
  await page.keyboard.press('End')
  await expect(page.locator('#pt-Og')).toBeFocused()
  await expect.poll(() => page.locator('.grid-scroll').evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
  await page.getByRole('button', { name: 'List', exact: true }).click()
  await expect(page.locator('.element-list a')).toHaveCount(118)
})
