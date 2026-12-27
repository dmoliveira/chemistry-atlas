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
    expect([...files]).not.toContain('quantum')
    expect([...files]).not.toContain('exercises')
    await page.getByLabel('Search lessons, labs and elements').fill('audit a prediction service')
    await expect(page.locator('dialog a[href="#/lesson/domain?case=1"]')).toBeVisible()
    expect([...files]).not.toContain('data')
    await page.getByLabel('Search lessons, labs and elements').fill('test a grid by refining it once')
    await expect(page.locator('dialog a[href="#/lesson/eigen?problem=1"]')).toBeVisible()
    expect([...files]).not.toContain('quantum')
    await page.getByLabel('Search lessons, labs and elements').fill('count water molecules in a crystal')
    await expect(page.locator('dialog a[href="#/lesson/moles?further=1"]')).toBeVisible()
    await page.keyboard.press('Escape')
    await page.goto('./#/reference/formulas')
    await expect(page.locator('.equation')).toHaveCount(96)
    expect([...files]).not.toContain('quantum')
    expect([...files]).not.toContain('atoms')
    await page.getByLabel('Search this section').fill('Lennard')
    await expect(page.locator('article a[href="#/lesson/potential"]')).toBeVisible()
    await page.locator('article a[href="#/lesson/potential"]').click()
    await expect(page.locator('.worked')).toBeVisible()
    expect([...files]).toContain('simulation')
  } finally {
    await page.close()
  }
})
