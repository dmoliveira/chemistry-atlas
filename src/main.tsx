import { isMaths } from './content/maths'
import { stages } from './content/checkpoints'
import { isTopic } from './content/workshops'
import { lazy, Suspense, StrictMode, useLayoutEffect, useSyncExternalStore } from 'react'
import { createRoot } from 'react-dom/client'
import { StudyProvider } from './study/Study'
import { byId, course } from './content/catalogue'
import { Home } from './components/Home'
import { Header, Footer } from './components/Navigation'
import { Curriculum, Chapter } from './components/Curriculum'
import { titleFor } from './components/Common'
import { Notebook, Review } from './components/Notebook'
import './styles.css'
import './study.css'
import './print.css'

import { bySymbol } from './content/elements'
import { films } from './content/films'
import { labById } from './content/labs'
import { plans } from './content/plans'
const Maths = lazy(() => import('./maths/Maths'))
const Checkpoints = lazy(() => import('./checkpoints/Checkpoints'))
const Workshop = lazy(() => import('./workshops/Workshop'))
const Workshops = lazy(() => import('./workshops/Workshops'))
const Reader = lazy(() => import('./components/Reader'))
const Practice = lazy(() => import('./components/Practice'))
const Info = lazy(() => import('./components/Info'))
const Reference = lazy(() => import('./components/Reference'))
const Paths = lazy(() => import('./components/Paths'))
const Projects = lazy(() => import('./components/Projects'))
const Labs = lazy(() => import('./labs/Labs'))
const Films = lazy(() => import('./components/Films'))
const Elements = lazy(() => import('./components/Elements'))

function route() {
  return location.hash.slice(1).replace(/^\//, '') || 'home'
}
function Pages({ path }: { path: string }) {
  const [type, id] = path.split('/')
  const chapter = course.find((c) => c.id === id)
  if (type === 'lesson' && byId.has(id)) return <Reader id={id} />
  if (path === 'progress' || path === 'notes' || path === 'saved') return <Notebook page={path} />
  if (path === 'review') return <Review />
  if (path === 'maths') return <Maths />
  if (type === 'maths' && isMaths(id)) return <Maths topic={id} />
  if (path === 'checkpoints') return <Checkpoints />
  if (type === 'checkpoint') {
    const stage = stages.find((s) => s.id === id)
    if (stage) return <Checkpoints stage={stage} />
  }
  if (path === 'workshops') return <Workshops />
  if (type === 'workshop' && isTopic(id)) return <Workshop topic={id} />
  if (path === 'practice') return <Practice />
  const film = films.find((f) => f.id === id)
  if (path === 'films') return <Films />
  if (type === 'film' && film) return <Films film={film} />
  if (path === 'paths' || (type === 'paths' && plans.some((p) => p.id === id))) return <Paths id={id} />
  if (
    path === 'reference' ||
    (type === 'reference' && ['glossary', 'formulas', 'constants', 'sources'].includes(id))
  )
    return <Reference id={id} />
  if (path === 'projects') return <Projects />
  if (type === 'project' && chapter) return <Projects id={id} />
  if (path === 'labs') return <Labs />
  if (type === 'lab' && labById.has(id)) return <Labs lab={labById.get(id)!} />
  if (path === 'table') return <Elements />
  if (type === 'element' && bySymbol.has(id)) return <Elements symbol={id} />
  if (path === 'community' || path === 'about') return <Info page={path} />
  if (path === 'home') return <Home />
  if (path === 'curriculum') return <Curriculum />
  if (type === 'chapter' && chapter) return <Chapter chapter={chapter} />
  return (
    <div className="page inner">
      <h1>Page not found</h1>
      <p>This address does not match a page in the atlas.</p>
      <a className="btn" href="#/curriculum">
        Browse the curriculum
      </a>
    </div>
  )
}
function subscribeToRoute(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}
function App() {
  // Recheck the browser address when subscribing. A fragment change during
  // startup can otherwise leave a reloaded page showing an earlier route.
  const address = useSyncExternalStore(subscribeToRoute, route)
  const path = address.split('?')[0] || 'home'
  // Set focus before paint, so delayed route effects cannot steal the first keystroke.
  useLayoutEffect(() => {
    document.title =
      (path === 'home' ? '' : (titleFor(path) ?? 'Page not found') + ' · ') + 'Chemistry Atlas'
    window.scrollTo(0, 0)
    document.querySelector('main')?.focus({ preventScroll: true })
  }, [address, path])
  return (
    <StudyProvider>
      <Header path={path} />
      <main id="main" data-page={path} tabIndex={-1}>
        <Suspense
          fallback={
            <div className="inner page" role="status">
              Opening the atlas…
            </div>
          }
        >
          <Pages path={path} key={address} />
        </Suspense>
      </main>
      <Footer />
    </StudyProvider>
  )
}
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      console.warn('Offline reading is unavailable. This site still works online.')
    })
  })
}
