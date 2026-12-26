import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { tasks } from '../src/checkpoints/tasks'
import { stages } from '../src/content/checkpoints'
import { storageKey } from '../src/study/records'

async function answerNumber(page: Page, value: string) {
  const field = page.getByLabel('Your numerical answer')
  await field.fill(value)
  await field.press('Enter')
}
const record = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), storageKey)

test('the warm-up leads to targeted reading, an alternative problem and the next level', async ({
  page,
}) => {
  await page.goto('./')
  await page.getByRole('link', { name: 'Find your starting point', exact: true }).click()
  await expect(page.locator('.checkpoint-tile')).toHaveCount(5)
  await page.locator('.checkpoint-tile').first().click()
  await expect(page.locator('.evidence')).toContainText('CO₂')
  await page.getByRole('button', { name: 'Study this later' }).click()
  for (const value of ['20', '6', '3']) {
    await expect(page.locator('.round')).toBeFocused()
    await answerNumber(page, value)
    await expect(page.locator('.move-on small')).toHaveText('Independent')
    await page
      .getByRole('button', { name: value === '3' ? 'See my results' : 'Next skill' })
      .press('Enter')
  }
  await expect(page.locator('.finish-checkpoint h2')).toHaveText('3 of 4 solved independently')
  await expect(page.locator('.skill-results a').first()).toHaveAttribute('href', '#/lesson/particles')
  await expect(page.locator('.skill-results a').last()).toHaveAttribute('href', '#/workshop/matter')
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(result.violations.map((v) => v.id)).toEqual([])
  await page.getByRole('button', { name: 'Practise 1 skill' }).click()
  await expect(page.locator('.evidence')).toContainText('NH₃')
  await answerNumber(page, '8')
  await page.getByRole('button', { name: 'See my results' }).click()
  await expect(page.locator('.finish-checkpoint h2')).toHaveText('1 of 1 solved independently')
  await page.getByRole('link', { name: 'Try Foundations' }).click()
  await expect(page.locator('h1')).toHaveText('Foundations')
  await page.goto('./#/checkpoints')
  await page.reload()
  await expect(page.locator('.checkpoint-tile').first()).toContainText('4 of 4 independent')
  await expect(page.locator('.checkpoint-tile').nth(1)).toContainText('Suggested next')
  const d = await record(page)
  expect(d.done.length + d.checks.length + d.cases.length).toEqual(0)
  expect(Object.keys(d.skills)).toHaveLength(4)
})

test('unassisted skills stay out of focused practice after a break, a hint or a mistake', async ({
  page,
}) => {
  await page.goto('./#/checkpoint/essentials')
  await page.getByRole('button', { name: /Save bookmark for Before you begin/ }).click()
  await page.getByLabel('Checkpoint notes', { exact: true }).fill('Think about the whole mixture.')
  await answerNumber(page, '6')
  await page.getByRole('button', { name: 'Next skill' }).click()
  await page.getByRole('button', { name: 'Hint', exact: true }).click()
  await answerNumber(page, '20')
  await expect(page.locator('.move-on small')).toContainText('Solved with help')
  await page.getByRole('button', { name: 'Next skill' }).click()
  await answerNumber(page, '199902')
  await expect(page.getByRole('button', { name: 'Show solution' })).toBeVisible()
  await page.goto('./#/progress')
  await page.reload()
  await page.locator('main a[href="#/checkpoints"]').click()
  const first = page.locator('.checkpoint-tile').first()
  await expect(first).toContainText('Continue · 3 left')
  await expect(page.locator('.weak-topics a')).toHaveCount(2)
  await first.click()
  await expect(page.locator('.quiz legend')).toHaveText(tasks.essentials[1].variants[1].q.prompt)
  await expect(page.getByLabel('Checkpoint notes', { exact: true })).toHaveValue(
    'Think about the whole mixture.',
  )
  await answerNumber(page, '12')
  await page.getByRole('button', { name: 'Next skill' }).click()
  await expect(page.locator('.quiz legend')).toHaveText(tasks.essentials[2].variants[1].q.prompt)
  const state = await record(page)
  expect(state.saved).toContain('checkpoint/essentials')
  expect(state.skills['essentials/2'].result).toBe('missed')
  expect(JSON.stringify(state)).not.toContain('199902')
})

test('both versions of every checkpoint fit on a narrow phone and can be solved in sequence', async ({
  page,
}) => {
  test.setTimeout(160000)
  await page.setViewportSize({ width: 320, height: 730 })
  for (const stage of stages) {
    await page.goto('./#/checkpoint/' + stage.id)
    for (const form of [0, 1]) {
      for (const [i, skill] of tasks[stage.id].entries()) {
        const { q, evidence, code } = skill.variants[form]
        await expect(page.locator('.quiz legend')).toHaveText(q.prompt)
        await expect(page.locator('.evidence code')).toHaveText(evidence)
        if (code) await expect(page.locator('.evidence pre')).toHaveClass('snippet')
        if (q.kind === 'numeric') await answerNumber(page, String(q.correct))
        else {
          await page.locator('.quiz .option').filter({ hasText: q.correct }).click()
          await page.getByRole('button', { name: 'Check answer' }).press('Enter')
        }
        await expect(page.locator('.move-on small')).toHaveText('Independent')
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
        await page.getByRole('button', { name: i === 3 ? 'See my results' : 'Next skill' }).click()
      }
      await expect(page.locator('.finish-checkpoint h2')).toHaveText('4 of 4 solved independently')
      if (!form) await page.getByRole('button', { name: 'New round' }).click()
    }
  }
  await expect(page.getByRole('link', { name: 'Choose a project' })).toHaveAttribute('href', '#/projects')
  expect(Object.keys((await record(page)).skills)).toHaveLength(20)
})
