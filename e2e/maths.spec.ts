import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { mathsIds, mathsTitles } from '../src/content/maths'
import { concepts } from '../src/maths/concepts'
import { applications } from '../src/maths/links'
import { storageKey } from '../src/study/records'

test('use maths help in place without losing an answer, then save and resume the topic', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('./#/lesson/density')
  await page.getByLabel('Your numerical answer').fill('2.7')
  const help = page.locator('.maths-help')
  await expect(help.locator('svg')).toHaveCount(0)
  await help.locator('summary').click()
  await expect(help.locator('.maths-result')).toContainText('12 cm³ ÷ 3 cm² = 4 cm')
  await help.getByRole('slider').press('ArrowRight')
  await expect(help.locator('.maths-result')).toContainText('12 cm³ ÷ 4 cm² = 3 cm')
  await help.getByText('What to notice').click()
  await expect(help.getByText(/Every rectangle/)).toBeVisible()
  await help.locator('summary').first().click()
  await expect(page.getByLabel('Your numerical answer')).toHaveValue('2.7')
  await help.locator('summary').first().click()
  await expect(help.locator('.maths-result')).toContainText('12 cm³ ÷ 4 cm² = 3 cm')
  await help.getByRole('link', { name: 'Try three maths problems' }).click()
  await page.getByRole('button', { name: /Save bookmark for Direct and inverse/ }).click()
  await page.getByLabel('Maths notes', { exact: true }).fill('Record what stays constant.')
  await page.getByRole('button', { name: 'Hint', exact: true }).click()
  await page.locator('.maths-practice input').fill('15')
  await page.locator('.maths-practice input').press('Enter')
  await expect(page.locator('.maths-practice')).toContainText('Solved with help')
  await page.goto('./#/saved')
  await page.locator('main a[href="#/maths/ratios"]').first().click()
  await page.reload()
  await expect(page.locator('.maths-practice .quiz legend')).toHaveText(
    concepts.ratios.exercises[1][0].prompt,
  )
  await expect(page.getByLabel('Maths notes', { exact: true })).toHaveValue('Record what stays constant.')
  const state = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), storageKey)
  expect(state.maths).toEqual(['ratios/0'])
  expect(state.checks).toHaveLength(0)
  expect(state.done).toHaveLength(0)
})

test('all sixteen interactive diagrams support keyboard exploration and all 48 maths problems can be solved', async ({
  page,
}) => {
  test.setTimeout(160000)
  await page.setViewportSize({ width: 320, height: 790 })
  await page.goto('./#/reference')
  await page.locator('.study-tabs').getByRole('link', { name: 'Maths help' }).click()
  await expect(page.locator('.maths-card')).toHaveCount(16)
  expect(
    await page
      .locator('.maths-card .title-row svg')
      .evaluateAll((nodes) => Math.max(...nodes.map((n) => n.getBoundingClientRect().width))),
  ).toBeLessThan(25)
  for (const key of mathsIds) {
    const c = concepts[key]
    await page.goto('./#/maths/' + key)
    await expect(page.locator('h1')).toHaveText(mathsTitles[key])
    const knob = page.getByRole('slider', { name: c.label })
    await expect(page.locator('.maths-board svg[role=img]')).toHaveCount(1)
    for (const [keyToPress, i] of [
      ['Home', 0],
      ['End', c.ticks.length - 1],
    ] as const) {
      await knob.press(keyToPress)
      await expect(page.locator('.maths-result')).toHaveText(c.rule(c.ticks[i]))
      const metrics = await page.evaluate(() => {
        const svg = document.querySelector<SVGSVGElement>('.maths-plot svg')!
        const bbox = svg.getBBox(),
          box = svg.viewBox.baseVal
        return {
          fits:
            bbox.x >= box.x - 1 &&
            bbox.y >= box.y - 1 &&
            bbox.x + bbox.width <= box.width + 1 &&
            bbox.y + bbox.height <= box.height + 1,
          width: document.documentElement.scrollWidth,
        }
      })
      expect(metrics, key).toEqual({ fits: true, width: 320 })
    }
    await page.locator('.maths-tool').getByRole('button', { name: 'Reset', exact: true }).click()
    await expect(knob).toHaveValue(String(c.start))
    for (const [i, [question]] of c.exercises.entries()) {
      await expect(page.locator('.maths-practice legend')).toHaveText(question.prompt)
      await page.getByLabel('Your numerical answer').fill(String(question.correct))
      await page.getByLabel('Your numerical answer').press('Enter')
      await expect(page.locator('.maths-practice .feedback')).toContainText('Correct')
      await page.getByRole('button', { name: i === 2 ? 'Finish topic' : 'Next problem' }).press('Enter')
    }
    await expect(page.locator('.maths-complete')).toContainText('All three solved')
    await expect(page.locator('.maths-complete a').first()).toHaveAttribute(
      'href',
      '#/lesson/' + applications[key][0],
    )
  }
  await page.getByRole('button', { name: 'Repeat problems' }).click()
  await expect(page.locator('.maths-practice legend')).toHaveText(concepts.errors.exercises[0][0].prompt)
  await page.goto('./#/maths')
  await expect(page.locator('.maths-count')).toHaveText(/48 of 48 problems solved/)
})

test('screen readers have named controls on an expanded in-lesson maths diagram', async ({ page }) => {
  await page.goto('./#/lesson/eigen')
  await page.locator('.maths-help summary').first().click()
  await page.locator('.maths-help').getByRole('button', { name: 'Increase Second component y' }).click()
  await page.locator('.maths-help').getByText('What to notice').click()
  const scan = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(scan.violations.map((v) => [v.id, v.nodes[0]?.target])).toEqual([])
})
