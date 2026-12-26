import { test, expect } from '@playwright/test'
import { labs } from '../src/content/labs'
import { models } from '../src/labs/models'
import { molecules, cells } from '../src/labs/spatial'
import { equations } from '../src/labs/formula'
for (const width of [375, 1280])
  test('all models can be changed, reset and recorded at ' + width + 'px', async ({ page }) => {
    test.setTimeout(140_000)
    await page.setViewportSize({ width, height: 880 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    const problems: string[] = []
    page.on('pageerror', (e) => problems.push(e.message))
    page.on('console', (e) => {
      if (e.type() === 'error') problems.push(e.text())
    })
    for (const lab of labs) {
      await test.step(lab.title, async () => {
        await page.goto('./#/lab/' + lab.id)
        await expect(page.locator('h1')).toHaveText(lab.title)
        const readings = page.locator('.readings')
        await expect(readings.locator('strong')).toHaveCount(3)
        const first = await readings.innerText()
        expect(first).not.toMatch(/NaN|Infinity|undefined/)
        expect(await page.evaluate(() => document.documentElement.scrollWidth), lab.id).toBe(width)
        if (lab.mode === '2D') {
          const control = models[lab.id].controls[0]
          if ('options' in control) {
            await page
              .locator('.controls select')
              .first()
              .selectOption(String(control.options.find(([n]) => n !== control.initial)![0]))
          } else {
            const slider = page.locator('.controls input[type=range]').first()
            await slider.press('End')
            if (control.max === control.initial) await slider.press('Home')
          }
          if (await page.getByRole('button', { name: 'Graph', exact: true }).count())
            await page.getByRole('button', { name: 'Graph', exact: true }).click()
          const graph = page.locator('.plot-area')
          await graph.press('Home')
          await graph.press('ArrowRight')
          await expect(page.locator('.plot figcaption')).not.toContainText('NaN')
        }
        await page.getByRole('button', { name: 'Reset', exact: true }).click()
        await expect.poll(() => readings.innerText()).toEqual(first)
        await page.getByRole('button', { name: 'Record result' }).click()
        await expect(page.getByLabel('Lab notes')).not.toHaveValue('')
      })
    }
    expect(problems).toEqual([])
    await page.goto('./#/progress')
    await expect(page.getByText('Labs explored').first()).toBeVisible()
    await expect(page.locator('.summary-grid .panel').nth(2).locator('strong')).toContainText('28 / 28')
  })
test('balance all challenges using known solutions and inspect invalid formula handling', async ({
  page,
}) => {
  test.setTimeout(90_000)
  await page.goto('./#/lab/balance')
  for (const { left, right, answer } of equations) {
    const names = [...left, ...right]
    for (let i = 0; i < answer.length; i++)
      for (let k = 1; k < answer[i]; k++)
        await page.getByRole('button', { name: 'Increase ' + names[i], exact: true }).click()
    await expect(page.getByText('Balanced in lowest terms')).toBeVisible()
    await page.getByRole('button', { name: /Next equation/ }).click()
  }
  await page.goto('./#/lab/mass')
  await page.getByRole('textbox', { name: 'Chemical formula', exact: true }).fill('K4(ON(SO3)2)2')
  await expect(page.locator('.readings')).toContainText('24')
  await page.getByRole('textbox', { name: 'Chemical formula', exact: true }).fill('Ca(OH')
  await expect(page.getByText('A closing parenthesis is missing.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Record result' })).toBeDisabled()
})
test('3D site measurements, rotation and crystal accounting', async ({ page }) => {
  test.setTimeout(90_000)
  await page.goto('./#/lab/molecules')
  const canvas = page.locator('canvas')
  await expect(canvas).toBeVisible()
  const original = await canvas.screenshot()
  await canvas.press('ArrowRight')
  expect(await canvas.screenshot()).not.toEqual(original)
  await page.getByText('Measure by site').click()
  for (const site of ['H 2', 'O 1', 'H 3'])
    await page.getByRole('button', { name: site, exact: true }).click()
  await expect(page.locator('.measure-label')).toContainText('104.5°')
  await page.getByRole('button', { name: 'Rotate left' }).click()
  await expect(page.locator('.measure-label')).toContainText('0.958 Å')
  for (let i = 0; i < molecules.length; i++) {
    await page.getByRole('combobox', { name: 'Molecule', exact: true }).selectOption(String(i))
    await expect(page.locator('.readings')).toContainText(molecules[i].shape)
  }
  const area = (await canvas.boundingBox())!
  await page.mouse.move(area.x + 130, area.y + 160)
  await page.mouse.down()
  await page.mouse.move(area.x + 220, area.y + 130, { steps: 4 })
  await page.mouse.up()
  await page.goto('./#/lab/lattice')
  for (let i = 0; i < cells.length; i++) {
    await page.getByRole('combobox', { name: 'Crystal structure', exact: true }).selectOption(String(i))
    await expect(page.locator('.readings strong').nth(1)).toHaveText(String([1, 2, 4, 8][i]))
  }
})
