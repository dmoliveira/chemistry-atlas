import { lazy, Suspense, useEffect, useState } from 'react'
import { ArrowRight, Bookmark, ChartNoAxesColumn, Heart, Menu, Search, X } from 'lucide-react'
import { repo, stripe } from '../content/chapters'
import { useStudy } from '../study/Study'
const Finder = lazy(() => import('./Finder'))
const nav = [
  ['', 'Home', ['home']],
  [
    'curriculum',
    'Curriculum',
    [
      'curriculum',
      'lesson',
      'chapter',
      'projects',
      'project',
      'paths',
      'reference',
      'maths',
      'practice',
      'checkpoints',
      'checkpoint',
    ],
  ],
  ['workshops', 'Workshops', ['workshop', 'workshops']],
  ['labs', 'Labs', ['labs', 'lab', 'film', 'films']],
  ['table', 'Periodic table', ['table', 'element']],
  ['community', 'Community', ['community']],
] as const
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
          <a className="mobile" href="#/checkpoints" onClick={() => show(false)}>
            Checkpoints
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
        {search && (
          <Suspense
            fallback={
              <span role="status" className="sr-only">
                Opening search…
              </span>
            }
          >
            <Finder close={() => open(false)} />
          </Suspense>
        )}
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
          <a href="#/workshops">Guided workshops</a>
          <a href="#/projects">Projects</a>
          <a href="#/checkpoints">Checkpoints</a>
          <a href="#/maths">Maths help</a>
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
