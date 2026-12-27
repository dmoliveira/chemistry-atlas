import { test, expect } from '@playwright/test'
import { synthesis } from '../src/content/semesters'

test('plan order survives a reload, crosses chapter boundaries and can be left without losing work', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('./#/paths/afternoon')
  await page.getByRole('link', { name: 'Begin this plan' }).click()
  await expect(page.locator('.plan-marker')).toHaveText('One afternoon · Step 1 of 6')
  await page.getByRole('button', { name: 'Mark as complete' }).click()
  await expect(page.locator('.next')).toHaveAttribute('href', '#/lesson/identity')
  await page.goto('./')
  await page.reload()
  await expect(page.getByRole('link', { name: 'Continue plan' })).toHaveAttribute(
    'href',
    '#/lesson/identity',
  )
  await page.goto('./#/progress')
  await expect(page.locator('.study-banner')).toContainText('1 of 6 steps complete')
  await page.getByRole('link', { name: 'Continue plan' }).click()
  await expect(page.locator('.plan-marker')).toHaveText('One afternoon · Step 2 of 6')
  await expect(page.locator('.previous')).toHaveAttribute('href', '#/lesson/particles')
  await page.locator('.plan-marker').click()
  await page.getByRole('button', { name: 'Return to course order' }).click()
  await page.goto('./#/lesson/particles')
  await expect(page.locator('.plan-marker')).toHaveCount(0)
  await expect(page.locator('.next')).toHaveAttribute('href', '#/lesson/substances')
  await expect(page.getByRole('button', { name: 'Completed', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

test('plan projects follow the correct lesson and return to the next block', async ({ page }) => {
  await page.goto('./#/paths/semester')
  await page.getByRole('link', { name: 'Begin this plan' }).click()
  for (const lesson of ['units', 'density', 'moles']) {
    await expect(page.locator('main')).toHaveAttribute('data-page', 'lesson/' + lesson)
    await page.getByRole('button', { name: 'Mark as complete' }).click()
    await page.locator('.next').click()
  }
  await expect(page.locator('.plan-marker')).toContainText('Step 4 of 14')
  await expect(page.locator('main')).toHaveAttribute('data-page', 'project/matter')
  await expect(page.locator('.next')).toHaveAttribute('href', '#/lesson/identity')
  await page.locator('.task-list input').first().check()
  await page.goto('./#/progress')
  await expect(page.getByRole('link', { name: 'Continue plan' })).toHaveAttribute(
    'href',
    '#/project/matter',
  )
  await page.getByRole('link', { name: 'Continue plan' }).click()
  for (let i = 1; i < 4; i++) await page.locator('.task-list input').nth(i).check()
  await page.goto('./#/progress')
  await expect(page.getByRole('link', { name: 'Continue plan' })).toHaveAttribute(
    'href',
    '#/lesson/identity',
  )
  await page.goto('./#/paths')
  await expect(page.locator('.plan-cover')).toContainText('1 of 2 projects done')
})

test('work through the problems that connect each pair of chapters', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('./#/paths/four-years')
  const problems = page.locator('.semester-problem')
  await expect(problems).toHaveCount(8)
  for (const [i, problem] of Object.values(synthesis).entries()) {
    const term = problems.nth(i)
    const toggle = term.locator(':scope > summary')
    await expect(toggle).toContainText(problem.title)
    await toggle.press('Enter')
    await expect(term.getByText(problem.setup)).toBeVisible()
    await term.getByText('Get a hint').click()
    await expect(term.getByText(problem.hint)).toBeVisible()
    for (const [j, [question, solution]] of problem.parts.entries()) {
      await expect(term.getByText(question)).toBeVisible()
      await expect(term.getByText(solution)).toBeHidden()
      await term.getByText('Solution for part ' + (j + 1)).click()
      await expect(term.getByText(solution)).toBeVisible()
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth), problem.title).toBe(320)
    await toggle.click()
  }
  await page.goto('./#/paths/semester')
  await expect(page.locator('.plan-cover h2')).toHaveText('Chemistry for a first design course')
  await expect(problems).toHaveCount(0)
})
