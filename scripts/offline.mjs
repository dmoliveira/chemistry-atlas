// Generate a revisioned, scope-local offline reader after Vite has hashed its bundles.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
const paths = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => f.parentPath.slice(4).replace(/^\//, '') + '/' + f.name)
  .map((f) => f.replace(/^\//, ''))
  .filter((s) => s !== 'sw.js')
  .sort()
const worker = readFileSync('scripts/worker.js', 'utf8')
const hash = createHash('sha256').update(worker)
const mediaHash = createHash('sha256')
const files = []
const fingerprints = {}
let bytes = 0
for (const path of paths) {
  const data = readFileSync('dist/' + path)
  hash.update(path).update(data)
  if (/\.(mp3|mp4)$/.test(path)) {
    mediaHash.update(path).update(data)
    files.push(path)
    bytes += data.length
  } else if (path !== 'art/banner.png' && path !== 'art/social.png') {
    fingerprints[path] = createHash('sha256').update(data).digest('base64')
  }
}
const media = { files, bytes, revision: mediaHash.digest('hex').slice(0, 16) }
const revision = hash.digest('hex').slice(0, 16)
const preload = Object.keys(fingerprints)
if (!preload.includes('index.html') || !preload.some((k) => k.startsWith('assets/')))
  throw Error('Missing Vite files')
writeFileSync(
  'dist/sw.js',
  'const version=' +
    JSON.stringify(revision) +
    '\nconst fingerprints=' +
    JSON.stringify(fingerprints) +
    '\nconst media=' +
    JSON.stringify(media) +
    '\n' +
    worker,
)
console.log('Offline edition', revision, '·', preload.length, 'assets')
console.log(
  'Optional offline media',
  media.revision,
  '·',
  media.files.length,
  'files ·',
  media.bytes,
  'bytes',
)
