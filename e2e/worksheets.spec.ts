import { test, expect } from '@playwright/test'
import { storageKey } from '../src/study/records'

test('a mixed chapter worksheet can be shared with another student and printed with a separate key', async ({
  page,
  browser,
}) => {
  test.setTimeout(90_000)
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('./#/chapter/matter')
  await page.getByRole('link', { name: 'Practise this chapter' }).click()
  await expect(page.getByRole('combobox', { name: 'Chapter', exact: true })).toHaveValue('matter')
  await expect(page.getByRole('combobox', { name: 'Calculation skill' })).toHaveValue('all')
  await page.getByRole('button', { name: 'Begin practice' }).click()
  const prompts = page.locator('.worksheet > ol > li')
  await expect(prompts).toHaveCount(6)
  const text = await prompts.allTextContents()
  for (const description of ['density', 'moles', 'signed bias']) {
    expect(text.filter((q) => q.includes(description))).toHaveLength(2)
  }
  await page.getByLabel('Your numerical answer').fill('1234567')
  await page.getByRole('button', { name: 'Check answer' }).click()
  await page.getByRole('button', { name: 'Show solution' }).click()
  await page.getByRole('button', { name: 'Share this set' }).click()
  const link = await page.getByLabel('Practice link').inputValue()
  expect(link).not.toContain('1234567')
  expect(new URL(link).hash).toMatch(/^#\/practice\?v=1&set=[a-z0-9.,-]+$/)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  const other = await browser.newPage()
  try {
    await other.goto(link)
    await expect(other.locator('.worksheet > ol > li')).toHaveCount(6)
    expect(await other.locator('.worksheet > ol > li').allTextContents()).toEqual(text)
    await expect(other.getByLabel('Your numerical answer')).toHaveValue('')
    await expect(other.locator('.feedback')).toHaveCount(0)
    expect(await other.evaluate((k) => localStorage.getItem(k), storageKey)).toBeNull()
    await other.getByRole('button', { name: 'End practice' }).click()
    await expect(other.getByRole('combobox', { name: 'Chapter', exact: true })).toHaveValue('matter')
  } finally {
    await other.close()
  }
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.worksheet')).toBeVisible()
  await expect(page.locator('.quiz')).toBeHidden()
  await expect(page.locator('.worksheet-tools')).toBeHidden()
  await expect(page.locator('.answer-key')).toHaveCount(0)
  await page.emulateMedia({ media: 'screen' })
  await page.getByLabel('Include answer key').check()
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.answer-key')).toBeVisible()
  await expect(page.locator('.answer-key li')).toHaveCount(6)
  expect(await page.locator('.answer-key').evaluate((el) => getComputedStyle(el).breakBefore)).toMatch(
    /page|always/,
  )
})

test('invalid sets explain how to start again and a valid set keeps scores private', async ({ page }) => {
  await page.goto('./#/practice?v=1&set=unknown.123')
  await expect(page.getByRole('alert')).toContainText('incomplete or unsupported')
  await page.goto(
    './#/practice?v=1&set=density.421,moles.731,uncertainty.272,moles.1044,density.944,uncertainty.851',
  )
  for (const [i, answer] of ['4', '0.7', '-4', '1', '9', '2'].entries()) {
    await page.getByLabel('Your numerical answer').fill(answer)
    await page.getByRole('button', { name: 'Check answer' }).click()
    await expect(page.locator('.quiz .feedback')).toContainText('Correct')
    await page.getByRole('button', { name: i === 5 ? 'View results' : 'Next question' }).click()
  }
  await expect(page.getByRole('heading', { name: '6 of 6 right on the first try' })).toBeVisible()
  expect(await page.evaluate((k) => localStorage.getItem(k), storageKey)).toBeNull()
  await page.getByRole('button', { name: 'New set' }).click()
  await expect(page.locator('.quiz')).toHaveCount(1)
  await expect(page.getByLabel('Your numerical answer')).toHaveValue('')
})
