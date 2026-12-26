import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('test a model, save a reading and return to an unfinished question in place', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./#/lesson/particles')
  const answer = page.getByLabel('Your numerical answer')
  await answer.fill('31')
  await expect(answer).toHaveValue('31')
  await page.getByLabel('My notes', { exact: true }).fill('Prediction before the experiment.')
  await expect(answer).toHaveValue('31')
  const open = page.getByRole('button', { name: /Try the lab/ })
  await open.click()
  const dialog = page.getByRole('dialog', { name: 'States of matter' })
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('.readings strong')).toHaveCount(3)
  await expect(answer).toHaveValue('31')
  expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  await page.keyboard.press('/')
  await expect(page.getByRole('dialog')).toHaveCount(1)
  await dialog.getByRole('button', { name: 'Record result' }).click()
  const observation = await dialog.getByLabel('Lab notes').inputValue()
  expect(observation.length).toBeGreaterThan(20)
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(open).toBeFocused()
  await expect(answer).toHaveValue('31')
  await expect(page.getByLabel('My notes', { exact: true })).toHaveValue(
    'Prediction before the experiment.',
  )
  await page.locator('.quiz').last().getByText('Check answer').click()
  await expect(page.locator('.quiz .feedback')).toContainText('Correct')
  await page.goto('./#/lab/phases')
  await expect(page.getByLabel('Lab notes')).toHaveValue(observation)
})
test('3D bench in the lesson supports keyboard return and an accessible full-page link', async ({
  page,
}) => {
  await page.goto('./#/lesson/geometry')
  const button = page.getByRole('button', { name: /Try the lab/ })
  await button.focus()
  await button.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Molecule viewer' })
  await expect(dialog.locator('canvas')).toBeVisible()
  await expect(dialog.getByRole('link', { name: 'Open lab in a new tab' })).toHaveAttribute(
    'href',
    '#/lab/molecules',
  )
  const result = await new AxeBuilder({ page })
    .include('dialog')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(result.violations.map((v) => [v.id, v.nodes[0].target])).toEqual([])
  await dialog.getByRole('button', { name: 'Back to lesson' }).click()
  await expect(button).toBeFocused()
  await expect(page.locator('main')).toHaveAttribute('data-page', 'lesson/geometry')
})
