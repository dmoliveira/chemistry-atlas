// Compose the public covers and app icons with local assets. Requires Playwright Chromium.
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright'
const data = (mime, path) => 'data:' + mime + ';base64,' + readFileSync(path).toString('base64')
const root = 'node_modules/@fontsource-variable/'
const serif = data('font/woff2', root + 'newsreader/files/newsreader-latin-standard-normal.woff2')
const italic = data('font/woff2', root + 'newsreader/files/newsreader-latin-standard-italic.woff2')
const sans = data('font/woff2', root + 'dm-sans/files/dm-sans-latin-wght-normal.woff2')
const mono = data(
  'font/woff2',
  'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2',
)
const mark = data('image/svg+xml', 'public/mark.svg')
const atom = data('image/webp', 'public/art/atom.webp')
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  for (const social of [false, true]) {
    await page.setViewportSize(social ? { width: 1200, height: 630 } : { width: 1600, height: 535 })
    const fonts = [
      ['Book', serif],
      ['It', italic],
      ['DM', sans],
      ['Plex', mono],
    ]
      .map(
        ([family, src]) =>
          '@font-face{font-family:' + family + ';src:url(' + src + ');font-weight:200 800}',
      )
      .join('\n')
    const html = `<!doctype html><html><meta charset="utf-8"><style>
   ${fonts}
   *{box-sizing:border-box}body{margin:0;color:#162a3c;background:#fbf9f3;display:grid;align-items:center;width:100vw;height:100vh;font-family:DM}
   article{position:relative;z-index:1;margin-left:5vw;width:54vw}
   .art{position:absolute;right:2vw;top:50%;transform:translateY(-50%);width:44vw;mix-blend-mode:multiply;filter:brightness(1.088)}
   header,footer{display:flex;align-items:center}
   header{gap:21px;color:#a93a1e;font:500 1.31vw Plex;letter-spacing:.103em}
   header img{width:3.5vw}
   h1{font:525 6.85vw/.97 Book;letter-spacing:-.058em;margin:2.4vw 0 0 -.25vw}
   h1 span{padding-left:.09em;color:#c34321;font:470 1.05em/.97 It;letter-spacing:-.056em}
   p{font-size:2.32vw;line-height:1.32;letter-spacing:-.025em;color:#354b5c;margin:.12vw 0 0}
   footer{font:500 1.25vw Plex;letter-spacing:.042em;gap:1.25vw;margin-top:2.28vw;padding-top:1.5vw;border-top:1px solid #b2bab9;width:41vw}
   footer i{width:.35vw;height:.35vw;background:#bd4b25;border-radius:50%}
   .social article{width:52vw}
   .social h1{font-size:9.7vw;margin-top:3.6vw;line-height:.92}
   .social h1 span{display:block}
   .social p{font-size:2.38vw}
   .social .art{width:48vw;right:1.5vw}
   .social footer{font-size:1.46vw;width:43vw}
   .social header{font-size:1.42vw}
  </style><body class="${social ? 'social' : ''}"><img class="art" src="${atom}" alt="">
   <article>
    <header><img src="${mark}" alt="">AN OPEN COURSE IN CHEMISTRY</header>
    <h1>Chemistry <span>Atlas</span></h1>
    <p>For computer science and engineering</p>
    <footer>96 LESSONS<i></i>28 LABS<i></i>16 PROJECTS</footer>
   </article></body></html>`
    await page.setContent(html)
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: 'public/art/' + (social ? 'social' : 'banner') + '.png' })
  }
  for (const size of [180, 192, 512]) {
    await page.setViewportSize({ width: size, height: size })
    await page.setContent(
      '<body style="display:grid;place-items:center;margin:0;background:#fbf9f3"><img src="' +
        mark +
        '" width="74%"></body>',
    )
    await page.screenshot({ path: 'public/art/mark-' + size + '.png' })
  }
} finally {
  await browser.close()
}
