import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { plans } from '../src/content/plans'
import { byId } from '../src/content/catalogue'
import { validPage } from '../src/study/records'
import { readSet } from '../src/study/drills'
import { stripe } from '../src/content/chapters'

const doc = readFileSync('README.md', 'utf8')
const links = [...doc.matchAll(/(?:\]\(|(?:href|src)=")([^)"\s]+)/g)].map((m) => m[1])
test('README links resolve to local files and existing course destinations', () => {
  const prefix = 'https://dmoliveira.github.io/chemistry-atlas/'
  const menu = new Set([
    'curriculum',
    'labs',
    'projects',
    'table',
    'films',
    'reference',
    'saved',
    'notes',
    'progress',
    'review',
    'practice',
    'checkpoints',
    'maths',
    'workshops',
    'community',
    ...plans.map((plan) => 'paths/' + plan.id),
  ])
  for (const link of links) {
    if (!link.startsWith('https://')) {
      const [file, anchor] = link.split('#')
      assert.ok(existsSync(file), link)
      if (anchor) {
        const headings = readFileSync(file, 'utf8')
          .split('\n')
          .filter((line) => line.startsWith('#'))
          .map((line) =>
            line
              .replace(/^#+ /, '')
              .toLowerCase()
              .replace(/[^a-z0-9 -]/g, '')
              .replaceAll(' ', '-'),
          )
        assert.ok(headings.includes(anchor), link)
      }
    } else if (link.startsWith(prefix + '#/')) {
      const path = link.slice(prefix.length + 2).split('?')[0]
      assert.ok(menu.has(path) || validPage(path), link)
      if (path === 'practice' && link.includes('?')) assert.ok(readSet(link.split('?')[1]), link)
      if (path.startsWith('lesson/') && link.includes('?')) {
        const query = link.split('?')[1]
        const lesson = byId.get(path.split('/')[1])!
        const titles: Record<string, string> = {
          'case=1': lesson.caseTitle,
          'problem=1': lesson.problemTitle,
          'further=1': lesson.furtherTitle,
        }
        assert.ok(Object.hasOwn(titles, query) && doc.includes(titles[query]), link)
      }
    }
  }
  assert.ok(links.includes('./public/art/banner.png'))
  for (const plan of plans) assert.ok(links.includes(prefix + '#/paths/' + plan.id), plan.id)
})
test('funding links use the same optional payment destination throughout', () => {
  assert.ok(links.includes(stripe))
  for (const file of ['README.md', '.github/FUNDING.yml', 'docs/support-the-project.md']) {
    const matches = readFileSync(file, 'utf8').match(/https:\/\/buy\.stripe\.com\/[a-zA-Z0-9]+/g)
    assert.ok(matches && matches.every((link) => link === stripe), file)
  }
})
