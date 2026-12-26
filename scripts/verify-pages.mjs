// Optional post-deployment check. Run from a checkout with a fresh production build.
import { readdirSync, readFileSync } from 'node:fs'
import { relative, sep } from 'node:path'

const site = new URL(process.env.ATLAS_URL || 'https://dmoliveira.github.io/chemistry-atlas/')
if (
  !['http:', 'https:'].includes(site.protocol) ||
  !site.pathname.endsWith('/') ||
  site.search ||
  site.hash
)
  throw Error('Use the root site URL with a trailing slash and no query or fragment.')

const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((file) => file.isFile())
  .map((file) => relative('dist', file.parentPath + sep + file.name))
  .sort()
if (!files.includes('index.html') || !files.includes('sw.js'))
  throw Error('Run npm run build before checking a deployment.')

async function compare(file, route = file.split(sep).map(encodeURIComponent).join('/')) {
  const expected = readFileSync('dist/' + file)
  const url = new URL(route, site)
  const timeout = /\.mp[34]$/.test(route) ? 240_000 : 45_000
  let actual
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(timeout) })
      if (!response.ok) throw Error('HTTP ' + response.status)
      actual = Buffer.from(await response.arrayBuffer())
      break
    } catch (error) {
      if (attempt === 3 || error.message.startsWith('HTTP 4'))
        throw Error((route || '/') + ' failed. ' + error.message, { cause: error })
      console.warn('Retrying %s after %s', route || '/', error.message)
    }
  }
  if (!expected.equals(actual)) throw Error('Different bytes for ' + (route || '/'))
  return expected.length
}

// Check the landing page and edition first so a stale deployment fails quickly.
await compare('index.html', '')
const editionBytes = await compare('sw.js')
let completed = 1
const queue = files.filter((file) => file !== 'sw.js').values()
async function verifyFiles() {
  let bytes = 0
  for (const file of queue) {
    bytes += await compare(file)
    if (++completed % 25 === 0) console.log('%d of %d files checked.', completed, files.length)
  }
  return bytes
}
const [left, right] = await Promise.all([verifyFiles(), verifyFiles()])
console.log(
  'Course home and all %d files match the build (%d bytes).',
  files.length,
  editionBytes + left + right,
)
