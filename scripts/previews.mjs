// Set ATLAS_URL to the URL of a local preview, then run node --import tsx scripts/previews.mjs.
import { mkdirSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright'
import { labs } from '../src/content/labs.ts'
const base = process.env.ATLAS_URL ?? 'http://127.0.0.1:4187/'
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1320, height: 1060 }, reducedMotion: 'reduce' })
  const frames = []
  await page.goto(base + '#/lab/' + labs[0].id)
  await page.locator('.stage').waitFor()
  await page.addStyleTag({
    content: `
 .stage{background:white!important;width:624px!important;height:348px!important;min-height:0!important;flex:none!important;overflow:hidden}
 .scene-tools,.measure-label,.plot-key,.plot figcaption,.reaction-result .match-status,.mass-result .composition-bar{display:none!important}
 .stage canvas{width:535px!important}
 .stage .plot{width:564px!important;max-width:100%!important;padding:0!important}
 .stage .plot-area{font-size:16px!important}
 .stage .lab-drawing{width:562px!important;max-height:345px!important}
 .stage .mass-result,.stage .reaction-result{padding-block:0!important}
 .stage :is(.mass-result,.reaction-result) h2{margin-top:0!important}
 .stage .atom-counts>div{margin-block:8px!important}
 `,
  })
  await page.evaluate(() => document.fonts.ready)
  for (const lab of labs) {
    await page.goto(base + '#/lab/' + lab.id)
    await page.getByRole('heading', { level: 1, name: lab.title, exact: true }).waitFor()
    if (lab.id === 'lattice') await page.locator('.controls select').selectOption('2')
    if (lab.id === 'phases') await page.getByRole('button', { name: 'Gas', exact: true }).click()
    await page.evaluate(
      () =>
        new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve(null)))),
    )
    const image = await page.locator('.stage').screenshot({ animations: 'disabled' })
    frames.push([lab.id, image])
    console.log(lab.id, image.length)
  }
  mkdirSync('public/previews', { recursive: true })
  for (const [name, bytes] of frames) writeFileSync('public/previews/' + name + '.png', bytes)
} finally {
  await browser.close()
}
