// Capture real learning tools for the README and teaching guide. Build first.
// Use a clean, local-only profile and never include notes or study history.
import { preview } from 'vite'
import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const server = await preview({ configFile: false, preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  const address = server.httpServer.address()
  if (!address || typeof address === 'string') throw Error('Preview unavailable')
  const root = 'http://127.0.0.1:' + address.port + '/#/'
  browser = await chromium.launch()
  const page = await browser.newPage({
    viewport: { width: 1300, height: 920 },
    reducedMotion: 'reduce',
    serviceWorkers: 'block',
  })
  await mkdir('docs/images', { recursive: true })
  async function capture(name, selector) {
    const part = page.locator(selector)
    await part.waitFor({ state: 'visible' })
    await page.evaluate(() => document.fonts.ready)
    const bytes = await part.screenshot({
      type: 'jpeg',
      quality: 92,
      path: 'docs/images/' + name + '.jpg',
      animations: 'disabled',
    })
    console.log(name, bytes.length, 'bytes')
  }
  await page.goto(root + 'workshop/matter')
  await page.getByRole('radio', { name: '9 atoms', exact: true }).check()
  await page.getByRole('button', { name: 'Test my prediction' }).click()
  await page.locator('.explore-goal .good').waitFor()
  await capture('water-workshop', '.workstation')
  await page.goto(root + 'maths/derivatives')
  await page.getByText('What to notice', { exact: true }).click()
  await capture('derivative', '.maths-detail > .maths-tool')
} finally {
  await browser?.close()
  await server.close()
}
