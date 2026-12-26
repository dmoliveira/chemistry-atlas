// Run with node --import tsx scripts/films.mjs [silicon|kinetics|battery|diffusion].
// The four MP3 masters are inputs. Chromium draws each frame with self-hosted fonts.
import { readFileSync, writeFileSync } from 'node:fs'
import { once } from 'node:events'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'
import { films } from '../src/content/films.ts'

const browser = await chromium.launch()
const page = await browser.newPage()
const fps = 20
const font = (name, file) =>
  '@font-face{font-family:' +
  name +
  ';font-weight:200 800;src:url(data:font/woff2;base64,' +
  readFileSync('node_modules/@fontsource-variable/' + file).toString('base64') +
  ')}'
await page.setContent(
  '<style>' +
    font('SerifBook', 'newsreader/files/newsreader-latin-standard-normal.woff2') +
    font('SansBook', 'dm-sans/files/dm-sans-latin-standard-normal.woff2') +
    '</style><canvas width="1280" height="720"></canvas>',
)
await page.evaluate(async () => {
  await Promise.all(['SerifBook', 'SansBook'].map((f) => document.fonts.load('500 42px ' + f)))
  const canvas = document.querySelector('canvas')
  const c = canvas.getContext('2d', { alpha: false })
  const ink = '#152739',
    paper = '#fcf9ef',
    blue = '#2e6c9b',
    orange = '#c74520',
    grey = '#b5b9ae',
    green = '#22715f'
  const tau = Math.PI * 2
  function label(s, x, y, size = 25, color = ink, align = 'left', serif = false) {
    c.fillStyle = color
    c.font =
      '' + (serif ? 550 : 600) + ' ' + size + 'px ' + (serif ? 'SerifBook' : 'SansBook') + ',sans-serif'
    c.textAlign = align
    c.fillText(s, x, y)
  }
  function line(x, y, X, Y, color = ink, w = 2) {
    c.strokeStyle = color
    c.lineWidth = w
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(X, Y)
    c.stroke()
  }
  function box(x, y, w, h, fill, stroke, r = 8) {
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    c.fillStyle = fill
    c.fill()
    if (stroke) {
      c.strokeStyle = stroke
      c.lineWidth = 2
      c.stroke()
    }
  }
  function dot(x, y, r, fill, edge) {
    c.beginPath()
    c.arc(x, y, r, 0, tau)
    c.fillStyle = fill
    c.fill()
    if (edge) {
      c.strokeStyle = edge
      c.lineWidth = 2
      c.stroke()
    }
  }
  function disk(x, y, r, color) {
    dot(x, y, r, color, ink)
    dot(x - r * 0.3, y - r * 0.32, r * 0.28, '#ffffff88')
  }
  function silicon(t, s) {
    const n = t >= 21 ? 15 : 14
    const electrons = t >= 37 ? 13 : 14
    const charge = 14 - electrons
    box(99, 194, 256, 260, '#f7ead6', ink)
    label('14', 124, 246, 33, orange)
    label('Si', 227, 359, 125, ink, 'center', true)
    label('Silicon', 227, 419, 32, ink, 'center')
    label(s < 2 ? 'Atomic number' : 'Mass number   ' + (n + 14), 228, 510, 27, ink, 'center')
    const stats = [
      ['Protons', 14, orange],
      ['Neutrons', n, blue],
      ['Electrons', electrons, green],
    ]
    stats.forEach(([name, v, col], j) => {
      const y = 230 + j * 79
      dot(939, y - 9, 13, col)
      label(name, 965, y, 24)
      label(v, 1150, y, 35, col, 'right')
      line(925, y + 20, 1155, y + 20, grey)
    })
    label('Net charge   ' + (charge ? '+1' : '0'), 1040, 490, 30, ink, 'center')
    for (let i = 0; i < 14 + n; i++) {
      const r = 16.6 * Math.sqrt(i)
      disk(645 + Math.cos(2.4 * i) * r, 330 + Math.sin(2.4 * i) * r, 14, i % 2 === 1 ? orange : blue)
    }
    let left = electrons
    for (const [j, count] of [2, 8, 4].entries()) {
      const r = 124 + j * 41
      c.setLineDash([5, 6])
      dot(645, 330, r, 'transparent', grey)
      c.setLineDash([])
      for (let k = 0; k < Math.min(left, count); k++) {
        const angle = (k * tau) / count + 0.36 * j
        disk(645 + r * Math.cos(angle), 330 + r * Math.sin(angle), 10, green)
      }
      left -= count
    }
    if (t > 37 && t < 39) {
      const a = (3 * tau) / 4 + 0.72
      const r = 206 + (t - 37) * 32
      disk(645 + r * Math.cos(a), 330 + r * Math.sin(a), 10, green)
    }
    label('Shell diagram  /  counts only', 645, 585, 21, ink, 'center')
  }
  function kinetics(t, s) {
    const time =
      t < 19.5
        ? 0
        : t < 23
          ? ((t - 19.5) * 10) / 3.5
          : t < 26
            ? 10 + ((t - 23) * 10) / 3
            : Math.min(30, 20 + ((t - 26) * 10) / 5)
    const k = Math.log(2) / 10
    const expected = 80 * Math.exp(-k * time)
    label('Expected count', 326, 189, 26, ink, 'center')
    for (let i = 0; i < 80; i++) {
      const alive = (i * 37) % 80 < Math.round(expected)
      dot(
        122 + (i % 10) * 45,
        242 + Math.floor(i / 10) * 39,
        13,
        alive ? blue : '#e5e4db',
        alive ? ink : null,
      )
    }
    label(expected.toFixed(1) + '   at   ' + time.toFixed(1) + ' s', 326, 582, 30, blue, 'center')
    line(675, 182, 675, 526)
    line(675, 526, 1185, 526)
    for (let v = 0; v <= 80; v += 20) {
      const y = 526 - 4 * v
      label(v, 655, y + 7, 20, ink, 'right')
      line(675, y, 1185, y, grey, 1)
    }
    for (let v = 0; v <= 30; v += 10) label(v + ' s', 675 + v * 16, 566, 21, ink, 'center')
    for (let i = 0; i < 150; i++) {
      const x = i / 5
      line(
        675 + x * 16,
        526 - 320 * Math.exp(-k * x),
        675 + (x + 0.2) * 16,
        526 - 320 * Math.exp(-k * (x + 0.2)),
        x < time ? orange : grey,
        5,
      )
    }
    for (let i = 0; i <= time; i += 10) dot(675 + i * 16, 526 - 320 * Math.exp(-k * i), 8, orange)
    disk(675 + 16 * time, 526 - 4 * expected, 11, orange)
    label(s < 3 ? 'Half-life = 10 s' : 'N(t) = 80 × (½)^(t / 10 s)', 984, 197, 34, ink, 'center')
  }
  function battery(t, s) {
    const closed = t < 46 || t >= 54
    const active = closed && t > 5
    const bridgeY = closed ? 325 : 225
    for (const [i, x] of [200, 800].entries()) {
      box(x, 310, 280, 196, '#fffefa', ink, 16)
      box(x + 6, 340, 268, 160, i ? '#bedee8' : '#e1ebe8', null, 9)
      box(x + 101, 232, 72, 222, i ? '#da7755' : '#87989e', ink, 5)
      label(i ? 'Cu' : 'Zn', x + 137, 289, 32, paper, 'center')
      const count = i ? 9 - Math.floor(Math.min(4, t / 9)) : 5 + Math.floor(Math.min(4, t / 9))
      for (let j = 0; j < count; j++) {
        const X = x + 30 + (j % 2) * 214,
          Y = 364 + Math.floor(j / 2) * 30 + (active ? 5 * Math.sin(t * 2 + j) : 0)
        dot(X, Y, 12, i ? blue : green)
        label('2+', X, Y + 5, 13, paper, 'center')
      }
    }
    for (const x of [337, 937]) {
      line(x, 232, x, 167, ink, 5)
      line(x, 167, 637, 167, ink, 5)
    }
    if (active)
      for (let j = 0; j < 6; j++) {
        const x = 337 + ((t * 75 + j * 100) % 600)
        dot(x, 167, 10, blue)
        label('−', x, 173, 15, 'white', 'center')
      }
    dot(637, 167, 42, active ? '#ffc24d' : '#e2e2da', ink)
    label('e⁻  →', 637, 179, 28, ink, 'center')
    const y = bridgeY
    for (const [color, w] of [
      [ink, 28],
      ['#dae6c5', 23],
    ]) {
      c.beginPath()
      c.moveTo(421, y + 70)
      c.lineTo(421, y - 52)
      c.lineTo(859, y - 52)
      c.lineTo(859, y + 70)
      c.lineJoin = 'round'
      c.strokeStyle = color
      c.lineWidth = w
      c.stroke()
    }
    if (s >= 5 && closed)
      for (let j = 0; j < 6; j++) {
        const x = 440 + j * 66 + (j % 2 === 0 ? 1 : -1) * ((t * 24) % 55)
        dot(x, y - 52, 10, j % 2 === 0 ? green : orange)
        label(j % 2 === 0 ? '+' : '−', x, y - 46, 16, paper, 'center')
      }
    label(closed ? 'Salt bridge' : 'Open circuit', 637, 365, 23, ink, 'center')
    label(s < 1 ? 'Zinc' : 'Zn → Zn²⁺ + 2e⁻', 340, 565, 32, ink, 'center')
    label(s < 3 ? 'Copper' : 'Cu²⁺ + 2e⁻ → Cu', 940, 565, 32, ink, 'center')
  }
  let seed = 571
  function random() {
    seed = (1664525 * seed + 1013904223) >>> 0
    return seed / 4294967296
  }
  const paths = Array.from({ length: 1000 }, () => {
    let x = 0
    return [0, ...Array.from({ length: 180 }, () => (x += random() > 0.5 ? 1 : -1))]
  })
  function diffusion(t, s) {
    const step = Math.min(160, Math.max(0, (t - 10) * 4))
    const pos = (path, n) => path[Math.floor(n)] + (path[Math.ceil(n)] - path[Math.floor(n)]) * (n % 1)
    const y = 379
    line(102, y, 1178, y)
    line(640, 175, 640, 544, grey)
    for (let x = -40; x <= 40; x += 10) {
      line(640 + x * 12, y - 8, 640 + x * 12, y + 8)
      label(x, 640 + x * 12, y + 35, 20, ink, 'center')
    }
    if (t < 10) {
      const x = 640 + 12 * pos(paths[1], t * 6)
      disk(x, y - 55, 24, orange)
      for (let i = 0; i < 18; i++)
        dot(
          x + Math.cos(i * 1.22) * (42 + 25 * Math.sin(t * 4 + i)),
          y - 55 + Math.sin(i * 1.22) * (42 + 25 * Math.cos(t * 4 + i)),
          5,
          blue,
        )
      label('One particle', 640, 521, 32, ink, 'center')
      return
    }
    paths.forEach((path, j) => {
      const x = 640 + pos(path, step) * 12
      if (x > 60 && x < 1220) dot(x, 195 + (j % 26) * 6.3, 4, j === 1 ? orange : '#1e639753')
    })
    const d = Math.sqrt(step) * 12
    line(640 - d, 458, 640 + d, 458, orange, 4)
    for (const x of [640 - d, 640 + d]) line(x, 444, x, 472, orange, 4)
    label(
      s < 4 ? '1,000 walkers' : s < 6 ? 'Mean square displacement = 2Dt' : 'RMS distance = √(2Dt)',
      640,
      531,
      34,
      ink,
      'center',
    )
    label('Distance in step lengths', 640, 579, 23, ink, 'center')
  }
  window.frame = (film, t) => {
    const index = film.cues.findLastIndex(([start]) => start <= t)
    c.fillStyle = paper
    c.fillRect(0, 0, 1280, 720)
    label('CHEMISTRY ATLAS     /     ONE MINUTE', 65, 49, 18, orange)
    label(film.title, 64, 111, 48, ink, 'left', true)
    label('0:00   —   1:00', 1210, 51, 19, ink, 'right')
    const render = { silicon, kinetics, battery, diffusion }[film.id]
    render(t, Math.max(0, index))
    line(65, 683, 1215, 683, grey, 3)
    line(65, 683, 65 + (1150 * t) / 60, 683, orange, 4)
    return canvas.toDataURL('image/jpeg', 0.92).split(',')[1]
  }
})
function time(s) {
  return new Date(s * 1000).toISOString().slice(11, 23)
}
try {
  for (const film of films) {
    if (process.argv[2] && process.argv[2] !== film.id) continue
    const base = 'public/films/' + film.id
    writeFileSync(
      base + '.vtt',
      'WEBVTT\n\n' +
        film.cues
          .map(
            ([start, text], i) =>
              time(start) + ' --> ' + time(film.cues[i + 1]?.[0] ?? 60) + '\n' + text + '\n',
          )
          .join('\n'),
    )
    const child = spawn(
      'ffmpeg',
      [
        '-y',
        '-v',
        'error',
        '-f',
        'image2pipe',
        '-framerate',
        String(fps),
        '-vcodec',
        'mjpeg',
        '-i',
        '-',
        '-i',
        base + '.mp3',
        '-c:v',
        'libx264',
        '-threads',
        '3',
        '-vf',
        'format=yuv420p',
        '-crf',
        '20',
        '-preset',
        'fast',
        '-c:a',
        'aac',
        '-b:a',
        '96k',
        '-movflags',
        '+faststart',
        '-t',
        '60',
        base + '.mp4',
      ],
      { stdio: ['pipe', 'ignore', 'inherit'] },
    )
    const done = once(child, 'close')
    for (let i = 0; i < fps * 60; i++) {
      const data = await page.evaluate(([f, t]) => window.frame(f, t), [film, i / fps])
      const frame = Buffer.from(data, 'base64')
      if (i === fps * 24) writeFileSync(base + '.jpg', frame)
      if (!child.stdin.write(frame)) await once(child.stdin, 'drain')
    }
    child.stdin.end()
    if ((await done)[0]) throw new Error(film.id + ' failed')
    console.log('Rendered', film.id)
  }
} finally {
  await browser.close()
}
