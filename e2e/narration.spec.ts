import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { inWords } from '../src/content/inWords'

type SpeechLog = { texts: string[]; rates: number[]; events: string[]; next: () => void }
declare global {
  interface Window {
    atlasVoiceTest: SpeechLog
  }
}

test('read the rule in words, jump and replay, change speech speed, pause and release the voice', async ({
  page,
}) => {
  test.setTimeout(90_000)
  await page.setViewportSize({ width: 320, height: 820 })
  // Inspect what is passed to the browser without depending on an installed OS voice.
  await page.addInitScript(() => {
    let current: SpeechSynthesisUtterance | null = null
    const log: SpeechLog = {
      texts: [],
      rates: [],
      events: [],
      next: () => current?.onend?.call(current, {} as SpeechSynthesisEvent),
    }
    window.atlasVoiceTest = log
    Object.defineProperty(window, 'SpeechSynthesisUtterance', {
      value: class {
        text: string
        constructor(text: string) {
          this.text = text
        }
      },
    })
    Object.defineProperty(window, 'speechSynthesis', {
      value: {
        speak(cue: SpeechSynthesisUtterance) {
          current = cue
          log.texts.push(cue.text)
          log.rates.push(cue.rate)
        },
        pause() {
          log.events.push('pause')
        },
        resume() {
          log.events.push('resume')
        },
        cancel() {
          log.events.push('cancel')
          current = null
        },
      },
    })
  })
  await page.goto('./#/lesson/density')
  await page.getByText('Read this rule in words').click()
  await expect(page.locator('.rule-words p')).toBeVisible()
  await expect(page.locator('.rule-words p')).toHaveText(inWords.density)
  await page.getByLabel('My notes', { exact: true }).fill('Private observation')
  await page.getByRole('button', { name: 'Listen', exact: true }).click()
  const group = page.getByRole('group', { name: 'Lesson narration' })
  const section = group.getByLabel('Section')
  await expect(group).toBeVisible()
  await page.getByRole('button', { name: 'Pause', exact: true }).click()
  await page.getByRole('button', { name: 'Resume', exact: true }).click()
  await section.selectOption({ label: 'Rule in words' })
  await expect(group.locator('p')).toHaveText('The rule in words.')
  await page.evaluate(() => window.atlasVoiceTest.next())
  await expect(group.locator('p')).toContainText('Divide mass by volume')
  await section.selectOption({ label: 'Worked example' })
  await page.evaluate(() => window.atlasVoiceTest.next())
  await expect(group.locator('p')).toContainText('2.70 milligrams')
  const text = await group.locator('p').innerText()
  await group.getByLabel('Speed').selectOption('0.8')
  await group.getByRole('button', { name: 'Replay sentence' }).click()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  const results = await new AxeBuilder({ page })
    .include('.article-tools')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(results.violations.map((v) => v.id)).toEqual([])
  await page.getByRole('button', { name: 'Stop narration' }).click()
  await expect(group).toBeHidden()
  const log = await page.evaluate(() => {
    const { rates, texts, events } = window.atlasVoiceTest
    return { rates, texts, events }
  })
  expect(log.rates.slice(-2)).toEqual([0.8, 0.8])
  expect(log.texts.slice(-3)).toEqual([text, text, text])
  expect(log.texts.join(' ')).not.toContain('Private observation')
  expect(log.events.slice(0, 2)).toEqual(['pause', 'resume'])
  expect(log.events.at(-1)).toEqual('cancel')
  await page.getByRole('button', { name: 'Listen', exact: true }).click()
  await page.goto('./#/lesson/particles')
  await expect(page.locator('main')).toHaveAttribute('data-page', 'lesson/particles')
  await expect
    .poll(() => page.evaluate(() => window.atlasVoiceTest.events.length))
    .toBeGreaterThan(log.events.length)
})

test('a device without a speech voice offers the film library and keeps the rule readable', async ({
  page,
}) => {
  await page.addInitScript(() => Object.defineProperty(window, 'speechSynthesis', { value: undefined }))
  await page.goto('./#/lesson/density')
  await page.getByRole('button', { name: 'Listen', exact: true }).click()
  await expect(page.getByRole('link', { name: 'Open recorded audio' })).toHaveAttribute('href', '#/films')
  await page.getByText('Read this rule in words').click()
  await expect(page.locator('.rule-words p')).toHaveText(inWords.density)
})
