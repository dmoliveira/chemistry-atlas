import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const routes = [
  '',
  'curriculum',
  'chapter/matter',
  'lesson/particles',
  'paths',
  'practice',
  'checkpoints',
  'maths',
  'maths/powers',
  'maths/matrices',
  'checkpoint/essentials',
  'checkpoint/advanced',
  'workshops',
  'workshop/matter',
  'workshop/data',
  'progress',
  'review',
  'saved',
  'notes',
  'labs',
  'lab/molecules',
  'lab/atom',
  'lab/rates',
  'lab/mass',
  'lab/cell',
  'lab/balance',
  'projects',
  'project/matter',
  'films',
  'film/silicon',
  'table',
  'element/Si',
  'reference',
  'community',
  'about',
]
test('primary course pages have no automatically detectable WCAG A or AA violations', async ({
  page,
}) => {
  test.setTimeout(240_000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const problems: string[] = []
  for (const route of routes) {
    await page.goto('./#/' + route)
    await expect(page.locator('main')).toHaveAttribute('data-page', route || 'home')
    await expect(page.locator('main h1')).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    for (const issue of result.violations)
      problems.push(
        [
          route || 'home',
          issue.id,
          issue.nodes.length,
          issue.nodes[0].target,
          issue.nodes[0].failureSummary,
        ].join(' · '),
      )
  }
  expect(problems).toEqual([])
})
for (const width of [320, 390, 768, 1024, 1440])
  test('navigation fits the viewport at ' + width, async ({ page }) => {
    test.setTimeout(100_000)
    await page.setViewportSize({ width, height: 855 })
    const issues: string[] = []
    for (const route of routes) {
      await page.goto('./#/' + route)
      await expect(page.locator('main')).toHaveAttribute('data-page', route || 'home')
      await expect(page.locator('main h1')).toBeVisible()
      await page.evaluate(() => document.fonts.ready)
      await page.evaluate(
        () =>
          new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))),
      )
      const measurement = await page.evaluate(() => {
        const doc = document.documentElement
        if (doc.scrollWidth <= doc.clientWidth) return ''
        const element = [...document.querySelectorAll('body *')].find(
          (e) => e.getBoundingClientRect().right > doc.clientWidth + 1,
        )
        return [doc.scrollWidth, element?.tagName, element?.className].join(' ')
      })
      if (measurement) issues.push(route + ': ' + measurement)
      await expect(page.locator('main h1')).toHaveCount(1)
      await expect(page.locator('main h1')).not.toHaveText('Page not found')
    }
    expect(issues).toEqual([])
  })

test('a printed lesson includes exercises and excludes private study notes', async ({ page }) => {
  await page.goto('./#/lesson/particles')
  await page.locator('.note textarea').fill('Private note for this browser')
  await expect(page.getByRole('button', { name: 'Print page' })).toBeVisible()
  await page.getByLabel('Your numerical answer').fill('31')
  await page.getByLabel('Your numerical answer').press('Enter')
  await expect(page.locator('.quiz .feedback')).toBeVisible()
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.quiz .feedback')).toBeHidden()
  await expect(page.locator('.check-summary')).toBeHidden()
  await expect(page.locator('.number-answer input')).toBeHidden()
  await expect(page.locator('.note')).toBeHidden()
  await expect(page.locator('.article-tools')).toBeHidden()
  await expect(page.locator('header.top')).toBeHidden()
  await expect(page.locator('.steps li').first()).toBeVisible()
  await expect(page.locator('.quiz legend')).toHaveCount(2)
  await expect(page.locator('.quiz legend').last()).toBeVisible()
  await expect(page.locator('.quiz .option').first()).toBeVisible()
  await expect(page.locator('.references a').first()).toBeVisible()
})
