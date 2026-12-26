import { expect, test } from '@playwright/test'

test('the course shell defers search and the opening lesson fetches only its own chapter', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, serviceWorkers: 'block' })
  const files = new Set<string>()
  page.on('response', (response) => {
    const name = new URL(response.url()).pathname.split('/').at(-1)!
    if (name.endsWith('.js')) files.add(name.split('-')[0])
  })
  try {
    await page.goto('./')
    await expect(page.locator('.hero')).toBeVisible()
    expect([...files]).not.toContain('matter')
    expect([...files]).not.toContain('Finder')
    await page.getByRole('link', { name: 'Start learning' }).click()
    await expect(page.locator('.worked')).toBeVisible()
    expect([...files]).toContain('matter')
    expect([...files]).not.toContain('atoms')
    expect([...files]).not.toContain('Tool')
    expect([...files]).not.toContain('Maths')
    expect([...files]).not.toContain('quantum')
    await page.goto('./#/practice')
    await page.getByRole('button', { name: 'Begin practice' }).click()
    await expect(page.locator('.quiz legend')).toBeVisible()
    expect([...files]).not.toContain('quantum')
    await page.getByRole('button', { name: 'Search', exact: true }).click()
    await page.getByLabel('Search lessons, labs and elements').fill('nested trial spaces')
    await expect(page.locator('dialog a[href="#/lesson/basis"]')).toBeVisible()
  } finally {
    await page.close()
  }
})
