import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { caseCount, caseLink, topics, workshopInfo } from '../src/content/workshops'
import { models, scenario, withUnit } from '../src/workshops/models'
import { applications } from '../src/workshops/applications'
import { storageKey } from '../src/study/records'

async function fits(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true)
}

test('predict, change the model by keyboard and independently solve a different case in every chapter', async ({
  page,
}) => {
  test.setTimeout(210000)
  await page.setViewportSize({ width: 320, height: 825 })
  for (const [n, topic] of topics.entries()) {
    const variant = n % caseCount
    const m = models[topic]
    const sc = scenario(topic, variant)
    const [q] = applications[topic][variant]
    await page.goto('./' + caseLink(topic, variant))
    await expect(page.locator('h1')).toHaveText(workshopInfo[topic][0])
    await expect(page.locator('.prediction legend')).toHaveText(sc.question)
    await expect(page.locator('.apparatus svg[role="img"]')).toHaveAccessibleName(
      new RegExp(m.output.replace(/[()]/g, '.')),
    )
    await fits(page)
    const submit = page.getByRole('button', { name: 'Test my prediction' })
    await expect(submit).toBeDisabled()
    await page.getByRole('radio', { name: sc.correct, exact: true }).check()
    await submit.click()
    await expect(page.locator('.explore-goal .feedback')).toContainText('Prediction confirmed')
    const slider = page.getByRole('slider')
    await expect(slider).toHaveAttribute('aria-valuetext', withUnit(sc.test, m.unit))
    const apply = page.getByRole('button', { name: 'Apply the idea' })
    await expect(apply).toBeDisabled()
    await slider.press('Home')
    for (let i = 0; i < m.values.indexOf(sc.goal); i++) await slider.press('ArrowRight')
    await expect(page.locator('.target-status')).toHaveText('Target reached')
    await fits(page)
    await apply.click()
    await expect(page.locator('.quiz legend')).toHaveText(q.prompt)
    if (q.kind === 'numeric') await page.getByLabel('Your numerical answer').fill(String(q.correct))
    else await page.locator('.quiz .option').filter({ hasText: q.correct }).click()
    await page.getByRole('button', { name: 'Check answer' }).click()
    await expect(page.locator('.case-result')).toContainText('Solved independently')
    await fits(page)
  }
  const state = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), storageKey)
  expect(state.independentCases).toEqual(state.cases)
  expect(state.cases).toHaveLength(16)
  expect(state.checks).toHaveLength(0)
  await page.goto('./#/workshops')
  await expect(page.locator('.directory-progress')).toContainText('16 of 64 cases')
})

test('a wrong prediction invites investigation, cases can be replayed and the record stays private', async ({
  page,
}) => {
  await page.goto('./#/workshop/matter?case=2')
  await page.getByRole('button', { name: /Save bookmark for Count atoms in water · Case 2/ }).click()
  await page.getByLabel('Workshop notes', { exact: true }).fill('Check the subscript.')
  const sc = scenario('matter', 1)
  await page.getByRole('radio', { name: sc.choices.find((c) => c !== sc.correct), exact: true }).check()
  await page.getByRole('button', { name: 'Test my prediction' }).click()
  await expect(page.getByText('Compare your prediction')).toBeVisible()
  await page.getByRole('button', { name: 'Get a hint' }).click()
  await page.getByRole('button', { name: 'Show the setting' }).click()
  for (const phase of ['explore', 'apply']) {
    if (phase === 'apply') await page.getByRole('button', { name: 'Apply the idea' }).click()
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(result.violations.map((v) => v.id)).toEqual([])
  }
  await page.getByRole('button', { name: 'Hint', exact: true }).click()
  await page.getByLabel('Your numerical answer').fill('15')
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.locator('.case-result')).toContainText('Solved with help')
  await page.getByRole('link', { name: 'Try case 3' }).click()
  await expect(page.locator('.case-tabs [aria-current]')).toHaveText('3')
  await page.goto('./#/saved')
  await page.locator('.library-row h3 a').click()
  await expect(page).toHaveURL(/#\/workshop\/matter\?case=2$/)
  await expect(page.getByLabel('Workshop notes', { exact: true })).toHaveValue('Check the subscript.')
  await expect(page.locator('.case-tabs [aria-current]')).toHaveAccessibleName('Case 2, solved with help')
  await page.goto('./#/progress')
  await expect(page.getByText('1 of 64 cases')).toBeVisible()
})

test('wide and intermediate screens keep each main navigation item on one line', async ({ page }) => {
  await page.goto('./#/workshops')
  await expect(page.locator('.workshop-card')).toHaveCount(16)
  await page.evaluate(() => document.fonts.ready)
  for (const width of [931, 1024, 1051, 1080, 1191, 1245, 1280, 1351, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    const overflow = await page.locator('.top-row').evaluate((el) => el.scrollWidth - el.clientWidth)
    expect(overflow, String(width)).toBeLessThanOrEqual(1)
    expect(
      await page
        .locator('.nav a:visible')
        .evaluateAll((links) => links.some((a) => a.scrollWidth > a.clientWidth + 1)),
    ).toBe(false)
  }
})
