import { test, expect } from '@playwright/test'
import { storageKey } from '../src/study/records'
import { byId } from '../src/content/course'

test('walk an example, predict before the last step, revisit its prerequisite and print the complete sequence', async ({
  page,
}) => {
  await page.goto('./#/lesson/density')
  const l = byId.get('density')!
  await expect(page.locator('.brush-up a')).toHaveAttribute('href', '#/lesson/units')
  const steps = page.locator('.step-text')
  await expect(steps.nth(0)).toBeVisible()
  await expect(steps.nth(1)).toBeHidden()
  await page.getByRole('button', { name: 'Next step', exact: true }).click()
  await expect(steps.nth(1)).toBeVisible()
  await expect(page.getByText(l.pause, { exact: false })).toBeVisible()
  await expect(steps.last()).toBeHidden()
  await page.getByRole('button', { name: 'Reveal final step' }).click()
  await expect(steps.last()).toBeVisible()
  await page.getByRole('button', { name: 'Step by step', exact: true }).click()
  await expect(steps.last()).toBeHidden()
  await page.emulateMedia({ media: 'print' })
  await expect(steps.last()).toBeVisible()
  await expect(page.locator('.example-controls')).toBeHidden()
})

test('hinted, missed and independently solved questions are revisited across refreshes', async ({
  page,
}) => {
  await page.goto('./#/practice')
  await expect(page.getByRole('combobox', { name: 'Chapter', exact: true })).toHaveValue('matter')
  await page.getByRole('button', { name: 'Begin practice' }).click()
  const l = byId.get('particles')!
  await expect(page.locator('.quiz legend')).toContainText(l.checks[0].prompt)
  await page.getByRole('button', { name: 'Hint', exact: true }).click()
  await expect(page.locator('.feedback')).toContainText(l.hints[0])
  await page.getByText(String(l.checks[0].correct), { exact: false }).click()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await page.getByRole('button', { name: 'Next question' }).click()
  await page.getByLabel('Your numerical answer').fill('60 mol')
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.locator('.feedback')).toContainText('won’t count')
  await page.getByLabel('Your numerical answer').fill('3.1')
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.locator('.feedback')).toContainText('power of ten')
  await expect(page.locator('.feedback')).toContainText(l.hints[1])
  await page.goto('./#/progress')
  await page.reload()
  await page.getByRole('link', { name: /Retry 2 questions/ }).click()
  await expect(page.locator('.quiz legend')).toContainText(l.checks[0].prompt)
  await page.getByText(String(l.checks[0].correct), { exact: false }).click()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await page.getByRole('button', { name: 'Next question' }).click()
  await page.getByLabel('Your numerical answer').fill('3.1 × 10¹')
  await page.getByRole('button', { name: 'Check answer' }).click()
  await page.getByRole('button', { name: 'View results' }).click()
  await expect(page.getByRole('heading', { name: '2 of 2 right on the first try' })).toBeVisible()
  await page.goto('./#/progress')
  await expect(page.locator('.retry-link')).toHaveCount(0)
  const state = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), storageKey)
  expect(Object.values(state.attempts).map((entry: any) => entry.result)).toEqual([
    'independent',
    'independent',
  ])
  expect(state.checks).toHaveLength(2)
  expect(JSON.stringify(state)).not.toContain('60 mol')
})

test('the next due card appears without a reload', async ({ page }) => {
  await page.clock.install()
  await page.goto('./#/lesson/particles')
  await page.getByRole('button', { name: 'Mark as complete' }).click()
  await page.goto('./#/review')
  await page.getByRole('button', { name: 'Show answer' }).click()
  await page.getByRole('button', { name: /Again/ }).click()
  await expect(page.getByText('You’re caught up')).toBeVisible()
  await page.clock.fastForward(601000)
  await expect(page.getByRole('button', { name: 'Show answer' })).toBeVisible()
})
