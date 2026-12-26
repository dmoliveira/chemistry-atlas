import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { storageKey } from '../src/study/records'
import { course, lessons } from '../src/content/course'
import { projectTitles } from '../src/content/projectTitles'
import { stripe, repo } from '../src/content/chapters'

test('read a lesson, retry both types of question, save a card and recall it', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('link', { name: 'Start learning' }).click()
  await expect(page.locator('h1')).toHaveText(lessons[0].title)
  await page.getByRole('button', { name: 'Larger text' }).click()
  await expect(page.locator('.large-type')).toHaveCount(1)
  await page.getByRole('button', { name: 'Save bookmark for ' + lessons[0].title, exact: true }).click()
  await page.getByLabel('My notes', { exact: true }).fill('The vapour stays inside the system.')
  const first = page.locator('.quiz').nth(0)
  await first.getByText('A piece of ice melts').click()
  await first.getByText('Check answer').click()
  await expect(first.locator('.feedback')).toContainText('Try again')
  await first.getByText('Water becomes hydrogen and oxygen gases').click()
  await first.getByText('Check answer').click()
  await expect(first.locator('.feedback')).toContainText('Correct')
  const second = page.locator('.quiz').nth(1)
  await second.getByLabel('Your numerical answer').fill('4')
  await second.getByText('Check answer').click()
  await second.getByText('Show solution').click()
  await expect(second.locator('.feedback')).toContainText('31')
  await second.getByRole('button', { name: 'Try again' }).click()
  await second.getByLabel('Your numerical answer').fill('3.1e1')
  await second.getByText('Check answer').click()
  await expect(second.locator('.feedback')).toContainText('Correct')
  await page.getByRole('button', { name: 'Mark as complete' }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: 'Completed', exact: true })).toBeVisible()
  await expect(page.getByLabel('My notes', { exact: true })).toHaveValue(
    'The vapour stays inside the system.',
  )
  await expect(page.locator('.quiz .solved')).toHaveCount(2)
  await page.getByRole('link', { name: 'Bookmarks, 1 saved' }).click()
  await expect(page.locator('.library-row h3')).toContainText(lessons[0].title)
  await page.getByRole('link', { name: 'Review', exact: true }).click()
  await page.getByRole('button', { name: 'Show answer' }).click()
  await expect(page.locator('.review-card')).toContainText(lessons[0].recall[1])
  await page.getByRole('button', { name: /Got it/ }).click()
  await expect(page.getByText('You’re caught up')).toBeVisible()
  await page.goto('./#/progress')
  await expect(page.locator('.study-banner h2')).toHaveText(lessons[1].title)
})
test('progress export and safe import in another browser profile', async ({ page, browser, baseURL }) => {
  await page.goto('./#/project/matter')
  await page.getByRole('checkbox').first().check()
  await page.getByLabel('Project notes', { exact: true }).fill('Imported specimen <b>is plain text</b>')
  await page.getByRole('button', { name: /Save bookmark for Audit/ }).click()
  await page.goto('./#/progress')
  await expect(page.locator('.summary-grid .panel').last().locator('strong')).toContainText('1 / 64')
  const saving = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export backup' }).click()
  const exported = await saving
  const saved = JSON.parse(await readFile(await exported.path(), 'utf8'))
  expect(saved.tasks).toEqual(['matter/0'])
  const other = await browser.newPage({ baseURL })
  try {
    await other.goto('./#/project/matter')
    await other.getByLabel('Project notes', { exact: true }).fill('A different observation.')
    await other.goto('./#/progress')
    const file = other.locator('input[type=file]')
    await file.setInputFiles({
      name: 'bad.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{}'),
    })
    await expect(other.getByText('Could not merge this file.', { exact: false })).toBeVisible()
    other.once('dialog', (dialog) => dialog.accept())
    await file.setInputFiles(await exported.path())
    await expect(other.getByText(/Backup merged. Your/)).toBeVisible()
    await other.goto('./#/notes')
    await expect(other.locator('.library-row p')).toContainText('A different observation.')
    await expect(other.locator('.library-row p')).toContainText('<b>is plain text</b>')
    await expect(other.locator('.library-row b')).toHaveCount(0)
  } finally {
    await other.close()
  }
})
test('practice generates six unique calculation prompts and a useful summary', async ({ page }) => {
  await page.goto('./#/practice')
  await page.getByRole('combobox', { name: 'Chapter' }).selectOption('matter')
  await page.getByRole('combobox', { name: 'Question type' }).selectOption('drill')
  await page.getByRole('combobox', { name: 'Calculation skill' }).selectOption('density')
  await page.getByRole('button', { name: 'Begin practice' }).click()
  const seen = new Set()
  for (let i = 0; i < 6; i++) {
    const question = await page.locator('legend').innerText()
    seen.add(question)
    const [, m, v] = question.match(/mass of (\d+) g and volume (\d+)/)!
    await page.getByLabel('Your numerical answer').fill(String(Number(m) / Number(v)))
    await page.getByRole('button', { name: 'Check answer' }).click()
    await page.getByRole('button', { name: i === 5 ? 'View results' : 'Next question' }).click()
  }
  expect(seen.size).toBe(6)
  await expect(page.getByRole('heading', { name: '6 of 6 right on the first try' })).toBeVisible()
})
test('keyboard search, mobile navigation and study plan links', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('./')
  await expect(page.locator('h1')).toBeVisible()
  await page.keyboard.press('/')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await dialog.locator('input').fill('Gas piston')
  await page.keyboard.press('Enter')
  await expect(page.locator('h1')).toHaveText('Gas piston')
  await page.getByRole('button', { name: 'Toggle navigation' }).click()
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Curriculum', exact: true })
    .click()
  await page.locator('main').getByRole('link', { name: 'Study plans' }).click()
  await page.getByRole('link', { name: 'Computer science', exact: true }).click()
  await expect(page.locator('.plan-cover')).toContainText('Computing with chemical models')
  await page.getByRole('link', { name: 'Begin this plan' }).click()
  await expect(page.locator('h1')).toHaveText(lessons[2].title)
  await page.goto('./#/nonsense')
  await expect(page.locator('h1')).toHaveText('Page not found')
})
test('saved project notebooks and CSV downloads are real course files', async ({ page }) => {
  await page.goto('./#/project/quantum')
  for (const label of ['Python notebook', 'Download CSV']) {
    const saving = page.waitForEvent('download')
    await page.getByText(label, { exact: true }).click()
    const item = await saving
    const text = await readFile(await item.path(), 'utf8')
    if (label === 'Python notebook') expect(JSON.parse(text).nbformat).toBe(4)
    else expect(text).toContain('"x_nm","amplitude"')
  }
})
test('a blocked storage API never prevents a student from studying or backing up', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('blocked by test')
      },
    }),
  )
  await page.goto('./#/lesson/particles')
  await expect(page.getByRole('alert')).toContainText('storage unavailable')
  await page.getByLabel('My notes', { exact: true }).fill('Session-only note')
  await page.goto('./#/notes')
  await expect(page.locator('.library-row')).toContainText('Session-only note')
})
test('the offline edition includes lazy pages, illustrations and scripts', async ({ page, context }) => {
  test.setTimeout(120_000)
  await page.goto('./')
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true))
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null)
  await context.setOffline(true)
  try {
    await page.reload({ waitUntil: 'domcontentloaded' })
    await expect(page.locator('h1')).toContainText('Chemistry,')
    await expect
      .poll(() => page.locator('.drawing img').evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(500)
    await page.goto('./#/lab/molecules')
    await expect(page.locator('canvas')).toBeVisible()
    await page.reload({ waitUntil: 'domcontentloaded' })
    await expect(page.locator('canvas')).toBeVisible()
    await page.goto('./#/maths/decay')
    await expect(page.locator('.maths-plot svg')).toBeVisible()
    await page.goto('./#/checkpoint/advanced')
    await expect(page.locator('.evidence h2')).toContainText('Normalise')
    await page.goto('./#/workshop/matter')
    await expect(page.locator('.prediction legend')).toBeVisible()
    await page.goto('./#/lesson/particles')
    await expect(page.locator('.exercises legend')).toHaveCount(2)
    await page.goto('./#/project/matter')
    await expect(page.locator('h1')).toHaveText(projectTitles.matter)
    await page.getByRole('button', { name: /Debug a formula/ }).click()
    await page.locator('#expression').fill('mass * 10 / (rho * area)')
    await page.locator('#expression').press('Enter')
    await expect(page.locator('#debug-message')).toContainText('5 of 5 passed')
    await page.goto('./#/reference')
    await expect(page.locator('.reference-grid article')).toHaveCount(lessons.length)
  } finally {
    await context.setOffline(false)
  }
})
test('public course links, support URL and community boundaries', async ({ page }) => {
  await page.goto('./#/community')
  await expect(page.locator('.room-cards a')).toHaveCount(3)
  await expect(page.getByRole('link', { name: /Visit the discussions/ })).toHaveAttribute(
    'href',
    repo + '/discussions',
  )
  await expect(page.getByRole('link', { name: 'Support the project' })).toHaveAttribute('href', stripe)
  await page.getByRole('combobox', { name: 'Category' }).selectOption('show-and-tell')
  await expect(page.locator('.share-draft pre')).toContainText('#/project/matter')
  await page.goto('./#/curriculum')
  await expect(page.locator('.chapter-card')).toHaveCount(course.length)
  expect(await page.evaluate((k) => localStorage.getItem(k), storageKey)).toBeNull()
})
