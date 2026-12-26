import { mathsIds } from '../src/content/maths'
import { stages } from '../src/content/checkpoints'
import { test, expect } from '@playwright/test'
import { lessons, course } from '../src/content/course'
import { films } from '../src/content/films'
import { labs } from '../src/content/labs'
import { elements } from '../src/content/elements'
import { plans } from '../src/content/plans'

const routes = [
  '',
  'curriculum',
  'labs',
  'films',
  'table',
  'progress',
  'saved',
  'notes',
  'review',
  'practice',
  'checkpoints',
  'maths',
  ...mathsIds.map((id) => 'maths/' + id),
  ...stages.map((s) => 'checkpoint/' + s.id),
  'workshops',
  'projects',
  'paths',
  'reference',
  'community',
  'about',
  ...['glossary', 'formulas', 'constants', 'sources'].map((id) => 'reference/' + id),
  ...plans.map(({ id }) => 'paths/' + id),
  ...course.flatMap(({ id }) => ['chapter/' + id, 'project/' + id, 'workshop/' + id]),
  ...lessons.map(({ id }) => 'lesson/' + id),
  ...labs.map(({ id }) => 'lab/' + id),
  ...films.map(({ id }) => 'film/' + id),
  ...elements.map(({ symbol }) => 'element/' + symbol),
]

test('every course destination renders on a phone and its internal links resolve', async ({
  context,
}) => {
  test.setTimeout(240_000)
  const errors: string[] = []
  // Exercise fast hash changes in separate tabs. WebKit can throttle hundreds of
  // consecutive scripted navigations in a single tab, independent of the page.
  for (let start = 0; start < routes.length; start += 80) {
    const page = await context.newPage()
    await page.setViewportSize({ width: 390, height: 844 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto('./')
    await expect(page.locator('main h1')).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    const issues = await page.evaluate(
      async ({ paths, all }) => {
        const known = new Set(all)
        const problems = new Set<string>()
        const frame = () => new Promise<void>((r) => requestAnimationFrame(() => r()))
        for (const path of paths) {
          const destination = path || 'home'
          location.hash = '/' + path
          const started = performance.now()
          let title: Element | null = null
          do {
            await frame()
            title = document.querySelector('main[data-page="' + destination + '"] h1')
            if (performance.now() - started > 12000) throw Error('Missing heading on ' + destination)
          } while (!title || !title.getClientRects().length)
          if (!title.textContent?.trim() || title.textContent === 'Page not found')
            problems.add('Missing ' + destination)
          if (document.querySelectorAll('main h1').length !== 1)
            problems.add('Multiple headings on ' + destination)
          if (document.documentElement.scrollWidth > document.documentElement.clientWidth)
            problems.add('Page wider than screen on ' + destination)
          for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="#/"]')) {
            const target = link.hash.slice(2).split('?')[0]
            if (!known.has(target)) problems.add(destination + ' links to unknown ' + target)
          }
        }
        return [...problems]
      },
      { paths: routes.slice(start, start + 80), all: routes },
    )
    errors.push(...issues)
    await page.close()
  }
  expect(errors).toEqual([])
})

test('a destination selected before the first navigation listener is ready is still rendered', async ({
  page,
}) => {
  // Deliver an early fragment change immediately before the first subscription.
  // The live address can be newer than the route read during the first render.
  await page.addInitScript(() => {
    const target: EventTarget = window
    const subscribe = target.addEventListener.bind(target)
    target.addEventListener = (type, listener, options) => {
      if (type === 'hashchange' && location.hash === '#/progress') {
        target.addEventListener = subscribe
        const oldURL = location.href
        history.replaceState(null, '', '#/maths/area')
        window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL, newURL: location.href }))
      }
      subscribe(type, listener, options)
    }
  })
  await page.goto('./#/progress')
  await expect(page).toHaveURL(/#\/maths\/area$/)
  await expect(page.locator('h1')).toHaveText('Integrals as accumulated area')
  await expect(page.getByLabel('Maths notes', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'My progress', exact: true }).click()
  await expect(page.locator('h1')).toHaveText('My progress')
})
