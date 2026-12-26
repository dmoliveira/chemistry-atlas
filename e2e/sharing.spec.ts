import { test, expect } from '@playwright/test'

test('a shared experiment rebuilds the same reading and graph without including study data', async ({
  page,
  browser,
  baseURL,
}) => {
  test.setTimeout(110000)
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('./?unrelated=private#/lab/capacity')
  await page.getByLabel('Lab notes').fill('A private observation')
  const load = page.getByRole('spinbutton', { name: 'Load power value' })
  await load.fill('0.054')
  await load.press('Enter')
  await page.getByRole('button', { name: 'Graph', exact: true }).click()
  const reading = page.locator('.readings strong').first()
  await expect(reading).toHaveText('109.6 h')
  await page.getByRole('button', { name: 'Share settings' }).click()
  const url = await page.getByLabel('Experiment link').inputValue()
  expect(url).toBe(
    new URL('#/lab/capacity?voltage=3.7&capacity=2&efficiency=80&load=0.054&_view=graph', baseURL).href,
  )
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
  const recipient = await browser.newPage()
  try {
    await recipient.goto(url)
    await expect(recipient.locator('.readings strong').first()).toHaveText('109.6 h')
    await expect(recipient.locator('.plot-area')).toBeVisible()
    await expect(recipient.getByLabel('Lab notes')).toHaveValue('')
    await recipient.goto(url.replace('load=0.054', 'load=0.4'))
    await expect(recipient.locator('.readings strong').first()).toHaveText('14.8 h')
    await recipient.goto(url)
    await expect(recipient.locator('.readings strong').first()).toHaveText('109.6 h')
    await recipient.getByRole('button', { name: 'Reset', exact: true }).click()
    await expect(recipient.locator('.readings strong').first()).toHaveText('14.8 h')
  } finally {
    await recipient.close()
  }
  await expect(page.getByLabel('Lab notes')).toHaveValue('A private observation')
})
