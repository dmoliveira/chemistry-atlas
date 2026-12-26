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
for (const path of paths) hash.update(path).update(readFileSync('dist/' + path))
const revision = hash.digest('hex').slice(0, 16)
const preload = paths.filter(
  (s) => !s.endsWith('.mp3') && !s.endsWith('.mp4') && s !== 'art/banner.png' && s !== 'art/social.png',
)
if (!preload.includes('index.html') || !preload.some((k) => k.startsWith('assets/')))
  throw Error('Missing Vite files')
writeFileSync(
  'dist/sw.js',
  'const version=' +
    JSON.stringify(revision) +
    '\nconst preload=' +
    JSON.stringify(preload) +
    '\n' +
    worker,
)
console.log('Offline edition', revision, '·', preload.length, 'assets')
