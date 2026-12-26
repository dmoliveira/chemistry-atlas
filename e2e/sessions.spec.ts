import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { byId, lessons } from '../src/content/course'
import { storageKey } from '../src/study/records'

test('use a lesson experiment, resume the second task and print a blank case sheet', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 805 })
  await page.goto('./#/lesson/particles')
  const session = byId.get('particles')!.session
  const section = page.locator('.lesson-case')
  const guide = page.getByRole('navigation', { name: 'Jump within the lesson' })
  await expect(page.locator('.lesson-guide p')).toHaveText(session.goal)
  await guide.getByRole('button', { name: 'Compare' }).press('Enter')
  await expect(page.getByRole('table', { name: session.comparison.title })).toBeInViewport()
  await guide.getByRole('button', { name: 'Experiment' }).click()
  await page.getByRole('button', { name: /Try the lab/ }).click()
  const lab = page.getByRole('dialog', { name: 'States of matter' })
  await expect(lab).toContainText(session.experiment.prompt)
  await lab.getByRole('button', { name: 'Gas', exact: true }).click()
  await expect(lab.locator('.readings')).toContainText('48')
  await lab.getByText('Check your prediction').click()
  await expect(lab.getByText(session.experiment.expected)).toBeVisible()
  await lab.getByRole('button', { name: 'Back to lesson' }).click()
  await guide.getByRole('button', { name: 'Case study' }).click()
  await expect(section).toBeInViewport()
  await section.getByRole('button', { name: 'Start case' }).click()
  const input = section.getByRole('textbox', { name: 'Task 1 answer' })
  await input.fill('27')
  await input.press('Enter')
  await expect(section.locator('.feedback')).toContainText(session.investigation.steps[0].hint)
  await input.fill('96')
  await input.press('Enter')
  await expect(section.locator('.feedback')).toContainText('Correct')
  await page.reload()
  await page.goto('./#/progress')
  await page.getByRole('link', { name: /Lesson cases/ }).click()
  await expect(page).toHaveURL(/#\/lesson\/particles\?case=1$/)
  await expect(section).toBeInViewport()
  await section.getByRole('button', { name: 'Continue case' }).click()
  await section.getByText('Review the first result').click()
  await expect(section.locator('.task-summary')).toContainText('96 molecules')
  await section
    .locator('.quiz .option')
    .filter({ hasText: String(session.investigation.steps[1].q.correct) })
    .click()
  await section.getByRole('button', { name: 'Check answer' }).click()
  await section.getByRole('button', { name: 'Explain your result' }).click()
  await section.getByText('Compare with a worked response').click()
  await expect(section.getByText(session.investigation.answer)).toBeVisible()
  await section.getByRole('button', { name: 'Write in my notes' }).click()
  const notes = page.getByLabel('My notes', { exact: true })
  await expect(notes).toBeFocused()
  await notes.fill('A matching total can hide a transfer to the wrong compartment.')
  const data = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), storageKey)
  expect(data.investigations).toEqual({ particles: 2 })
  expect(data.checks).toEqual([])
  expect(data.done).toEqual([])
  expect(data.notes['lesson/particles']).toContain('matching total')
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(result.violations.map((v) => [v.id, v.nodes[0].target])).toEqual([])
  await page.emulateMedia({ media: 'print' })
  await expect(section.locator('.case-work')).toBeHidden()
  await expect(section.locator('.paper-case')).toBeVisible()
  await expect(section.locator('.paper-case')).toContainText(session.investigation.reflection)
  await expect(section.getByText(session.investigation.answer)).toBeHidden()
  await expect(page.locator('.lesson-experiment')).toContainText(session.experiment.prompt)
  await page.emulateMedia({ media: 'screen' })
  await page.goto('./#/progress')
  await expect(page.getByText('1 / 96 solved')).toBeVisible()
})

test('every case can be solved on a narrow screen and its reflection opened', async ({ context }) => {
  test.setTimeout(240_000)
  for (let start = 0; start < lessons.length; start += 24) {
    const page = await context.newPage()
    await page.setViewportSize({ width: 320, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    for (const { id, session } of lessons.slice(start, start + 24)) {
      await page.goto('./#/lesson/' + id + '?case=1')
      const section = page.locator('.lesson-case')
      const study = session.investigation
      await expect(section.locator('h2')).toHaveText(study.title)
      await section.getByRole('button', { name: 'Start case' }).click()
      for (const [i, { q }] of study.steps.entries()) {
        const quiz = section.locator('.quiz')
        await expect(quiz.locator('legend')).toHaveText(q.prompt)
        if (q.kind === 'numeric') {
          const answer = quiz.getByRole('textbox')
          await answer.fill(String(q.correct))
          await answer.press('Enter')
        } else {
          await quiz.locator('.option').filter({ hasText: q.correct }).click()
          await quiz.getByRole('button', { name: 'Check answer' }).click()
        }
        await expect(quiz.locator('.feedback')).toContainText(q.why)
        expect(await page.evaluate(() => document.documentElement.scrollWidth), id).toBe(320)
        await section.getByRole('button', { name: i === 0 ? 'Next task' : 'Explain your result' }).click()
      }
      await expect(section.locator('.case-reflection > p')).toHaveText(study.reflection)
      await section.getByText('Compare with a worked response').click()
      await expect(section.getByText(study.answer)).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth), id).toBe(320)
    }
    const data = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), storageKey)
    expect(Object.values(data.investigations)).toEqual(
      Array(Math.min(start + 24, lessons.length)).fill(2),
    )
    expect(data.checks).toEqual([])
    await page.close()
  }
})
