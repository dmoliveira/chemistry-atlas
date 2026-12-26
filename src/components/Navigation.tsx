import { glossary } from '../content/glossary'
import { plans } from '../content/plans'
import { projectTitles } from '../content/projectTitles'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import {
  ArrowRight,
  Bookmark,
  ChartNoAxesColumn,
  ChevronRight,
  Heart,
  Menu,
  Search,
  X,
} from 'lucide-react'
import { lessons, course } from '../content/course'
import { labs } from '../content/labs'
import { elements, normalise } from '../content/elements'
import { films } from '../content/films'
import { repo, stripe } from '../content/chapters'
import { useStudy } from '../study/Study'
import { titleFor } from './Common'
const nav = [
  ['', 'Home', ['home']],
  [
    'curriculum',
    'Curriculum',
    ['curriculum', 'lesson', 'chapter', 'projects', 'project', 'paths', 'reference', 'practice'],
  ],
  ['labs', 'Labs', ['labs', 'lab', 'film', 'films']],
  ['table', 'Periodic table', ['table', 'element']],
  ['community', 'Community', ['community']],
] as const
const index = [
  ...[
    'curriculum',
    'labs',
    'table',
    'community',
    'paths',
    'review',
    'practice',
    'projects',
    'films',
    'progress',
    'saved',
    'notes',
    'reference',
    'about',
  ].map((page) => [page, titleFor(page)!, 'Page', '']),
  ['reference/glossary', 'Glossary', 'Reference', 'Terms and definitions'],
  ['reference/formulas', 'Formulas & rules', 'Reference', 'Equations'],
  ['reference/constants', 'Constants & units', 'Reference', 'Conversions'],
  ['reference/sources', 'Further reading', 'Reference', 'Sources'],
  ...course.map((c) => ['chapter/' + c.id, c.title, 'Chapter ' + c.index, c.description]),
  ...course.map((c) => ['project/' + c.id, projectTitles[c.id], 'Project', c.title]),
  ...plans.map((p) => ['paths/' + p.id, p.title, 'Study plan', p.label + ' ' + p.description]),
  ...labs.map((l) => ['lab/' + l.id, l.title, l.mode + ' lab', l.question + ' ' + l.model]),
  ...lessons.map((l) => [
    'lesson/' + l.id,
    l.title,
    'Lesson ' + l.chapter.index + '.' + l.position,
    [l.ask, l.idea, l.rule, ...glossary[l.id]].join(' '),
  ]),
  ...films.map((f) => ['film/' + f.id, f.title, 'Film', f.description]),
  ...elements.map((e) => ['element/' + e.symbol, e.name + ' · ' + e.symbol, 'Element ' + e.z, e.family]),
].map(([url, title, type, info]) => ({
  url,
  title,
  type,
  index: normalise(title + ' ' + type + ' ' + info),
  name: normalise(title),
}))
function Finder({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [q, set] = useState('')
  const [cursor, setCursor] = useState(0)
  const query = normalise(q)
  const results = query
    ? index
        .filter((a) => query.split(/\s+/).every((w) => a.index.includes(w)))
        .sort((a, b) => {
          const rank = (s: string) =>
            s === query || s.endsWith('· ' + query)
              ? 0
              : s.startsWith(query)
                ? 1
                : s.includes(query)
                  ? 2
                  : 3
          return rank(a.name) - rank(b.name)
        })
        .slice(0, 50)
    : index.slice(0, 9)
  useEffect(() => {
    const node = dialog.current!
    node.showModal()
    node.querySelector('input')?.focus()
    return () => node.close()
  }, [])
  function move(e: KeyboardEvent) {
    if (!results.length) return
    if (e.key === 'Enter') {
      e.preventDefault()
      location.hash = '/' + results[cursor].url
      close()
    }
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault()
      const n = (cursor + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length
      setCursor(n)
      document.getElementById('option-' + n)?.scrollIntoView({ block: 'nearest' })
    }
  }
  return (
    <dialog
      className="finder"
      aria-label="Search Chemistry Atlas"
      ref={dialog}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="finder-panel">
        <header>
          <Search size={21} />
          <input
            aria-label="Search lessons, labs and elements"
            placeholder="Search lessons, labs, elements…"
            value={q}
            onKeyDown={move}
            onChange={(e) => {
              set(e.target.value)
              setCursor(0)
              dialog.current?.querySelector('.results')?.scrollTo(0, 0)
            }}
          />
          <button className="iconbutton" aria-label="Close search" onClick={close}>
            <X size={20} />
          </button>
        </header>
        <div className="results">
          <span className="label" role="status">
            {query ? results.length + (results.length === 50 ? '+' : '') + ' results' : 'Quick links'}
          </span>
          {results.map((r, i) => (
            <a
              key={r.url}
              id={'option-' + i}
              className={cursor === i ? 'current' : ''}
              href={'#/' + r.url}
              onClick={close}
            >
              <span>{r.title}</span>
              <small>{r.type}</small>
              <ChevronRight size={16} />
            </a>
          ))}
          {!results.length && <p>No results. Try “silicon”, “pH” or “density”.</p>}
        </div>
      </div>
    </dialog>
  )
}
function Brand() {
  return (
    <a className="brand" href="#/">
      <img width="42" height="42" src="./mark.svg" alt="" />
      Chemistry Atlas
    </a>
  )
}
export function Header({ path }: { path: string }) {
  const [menu, show] = useState(false)
  const [search, open] = useState(false)
  const { data } = useStudy()
  const route = path.split('/')[0]
  useEffect(() => {
    function keys(e: globalThis.KeyboardEvent) {
      if (e.key === 'Escape') show(false)
      if (document.querySelector('dialog[open]')) return
      if (
        (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) ||
        (e.key === '/' && !(e.target as HTMLElement).closest('input,textarea,select,[contenteditable]'))
      ) {
        e.preventDefault()
        open(true)
        show(false)
      }
    }
    document.addEventListener('keydown', keys)
    return () => document.removeEventListener('keydown', keys)
  }, [])
  useEffect(() => {
    show(false)
    open(false)
  }, [path])
  return (
    <header className="top">
      <a
        href="#main"
        className="skip"
        onClick={(e) => {
          e.preventDefault()
          document.querySelector('main')?.focus()
        }}
      >
        Skip to content
      </a>
      <div className="inner top-row">
        <Brand />
        <nav id="primary" aria-label="Main navigation" className={menu ? 'nav open' : 'nav'}>
          {nav.map(([target, text, routes]) => (
            <a
              key={target}
              href={'#/' + target}
              onClick={() => show(false)}
              aria-current={(routes as readonly string[]).includes(route) ? 'page' : undefined}
            >
              {text}
            </a>
          ))}
          <a className="mobile" href="#/progress" onClick={() => show(false)}>
            My progress
          </a>
          <a className="mobile" href="#/practice" onClick={() => show(false)}>
            Practice
          </a>
          <a className="mobile" href="#/films" onClick={() => show(false)}>
            Films & audio
          </a>
        </nav>
        <div className="tools">
          <button
            title="Search (⌘ K or /)"
            aria-label="Search"
            className="iconbutton"
            onClick={() => {
              open(true)
              show(false)
            }}
          >
            <Search />
          </button>
          <a
            href="#/saved"
            className="iconbutton book"
            aria-label={'Bookmarks, ' + data.saved.length + ' saved'}
            title="Bookmarks"
          >
            <Bookmark />
            {data.saved.length > 0 && <b />}
          </a>
          <a href="#/progress" className="track">
            <ChartNoAxesColumn size={19} strokeWidth={2.5} />
            My progress
          </a>
          <button
            className="mobile iconbutton"
            aria-label="Toggle navigation"
            aria-controls="primary"
            aria-expanded={menu}
            onClick={() => show(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        {search && <Finder close={() => open(false)} />}
      </div>
    </header>
  )
}
export function Footer() {
  return (
    <footer>
      <div className="inner">
        <div>
          <Brand />
          <p>Free chemistry for curious minds.</p>
          <a className="text-link" href={stripe} target="_blank" rel="noreferrer">
            <Heart size={16} /> Support the project
          </a>
        </div>
        <div>
          <strong>Learn</strong>
          <a href="#/curriculum">Curriculum</a>
          <a href="#/paths">Study plans</a>
          <a href="#/projects">Projects</a>
          <a href="#/practice">Practice room</a>
        </div>
        <div>
          <strong>Explore</strong>
          <a href="#/labs">Interactive labs</a>
          <a href="#/films">Films & audio</a>
          <a href="#/table">Periodic table</a>
          <a href="#/reference">Reference library</a>
        </div>
        <div>
          <strong>Connect</strong>
          <a href="#/community">Community</a>
          <a href="#/about">About & privacy</a>
          <a href={repo}>
            Source on GitHub <ArrowRight size={13} />
          </a>
          <a href={repo + '/issues/new/choose'}>Report an issue</a>
        </div>
      </div>
    </footer>
  )
}
