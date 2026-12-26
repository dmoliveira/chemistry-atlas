import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, Video } from 'lucide-react'
import { labs, type Lab } from '../content/labs'
import { byId, serial } from '../content/catalogue'
import { films } from '../content/films'
import { Crumbs, Empty, LessonLink, Note, ReadingList, Save, Share } from '../components/Common'
import { useStudy } from '../study/Study'
import { add, today } from '../study/records'
import { Numerical } from './Numerical'
import { Mass, Balance } from './Solvers'
import { Atom, Phases, Cell, Walks } from './Animations'
import { Spatial } from './SpatialView'
import './labs.css'

function Library() {
  const { data } = useStudy()
  const [mode, select] = useState('All')
  const [query, find] = useState('')
  const matches = labs.filter(
    (l) =>
      (mode === 'All' || l.mode === mode) &&
      [l.title, l.activity, l.question, l.chapter.title, l.model, l.id]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  return (
    <div className="page inner">
      <Crumbs items={[['Interactive labs']]} />
      <div className="page-title">
        <span className="kicker">The virtual laboratory</span>
        <h1>Interactive labs</h1>
        <p>
          Predict what will happen, change one variable and record the result. Each lab shows the
          assumptions behind its model.
        </p>
      </div>
      <div className="lab-picker">
        <div className="tabs" role="group" aria-label="Lab type">
          {['All', '2D', '3D', 'Animation', 'Solver'].map((m) => (
            <button key={m} aria-pressed={m === mode} onClick={() => select(m)}>
              {m}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => find(e.target.value)}
          aria-label="Filter labs"
          placeholder="Find a lab or concept…"
        />
        <small role="status">
          {matches.length} of {labs.length} labs
        </small>
      </div>
      {matches.length ? (
        <div className="catalogue">
          {matches.map((l) => (
            <article key={l.id}>
              <a href={'#/lab/' + l.id}>
                <div className={'tile-art ' + l.chapter.color}>
                  <span className="label">{l.mode}</span>
                  <img src={'./previews/' + l.id + '.png'} loading="lazy" alt="" />
                </div>
                <div className="blurb">
                  <h2>{l.title}</h2>
                  <p>{l.question}</p>
                  <div className="title-row">
                    <small>
                      {data.visited.includes(l.id) && <CheckCircle2 size={16} aria-label="Explored" />}Ch.{' '}
                      {serial(l.chapter.index)} · {l.chapter.title}
                    </small>
                    <ArrowRight size={18} />
                  </div>
                </div>
              </a>
              <Save item={'lab/' + l.id} />
            </article>
          ))}
        </div>
      ) : (
        <Empty title="No labs match">
          <button
            className="text-link"
            onClick={() => {
              select('All')
              find('')
            }}
          >
            Clear filters
          </button>
        </Empty>
      )}
    </div>
  )
}
export function Experiment({ lab }: { lab: Lab }) {
  const [revision, restart] = useState(0)
  const { update } = useStudy()
  const reset = () => restart((n) => n + 1)
  useEffect(() => {
    update((d) => ({ ...d, visited: add(d.visited, lab.id), days: add(d.days, today()) }))
  }, [lab.id, update])
  const custom = {
    molecules: Spatial,
    lattice: Spatial,
    mass: Mass,
    balance: Balance,
    atom: Atom,
    phases: Phases,
    cell: Cell,
    diffusion: Walks,
  }
  const LabComponent = custom[lab.id as keyof typeof custom] ?? Numerical
  const [page, query] = location.hash.split('?')
  const preset = !revision && page === '#/lab/' + lab.id ? query : undefined
  return <LabComponent key={revision} lab={lab} reset={reset} preset={preset} />
}
function Page({ lab }: { lab: Lab }) {
  const film = films.find((f) => f.lab === lab.id)
  const key = 'lab/' + lab.id
  return (
    <div className="page inner">
      <Crumbs items={[['Interactive labs', 'labs'], [lab.title]]} />
      <header className="lab-title">
        <div>
          <span className="kicker">
            {lab.mode} lab · {lab.chapter.title}
          </span>
          <h1>{lab.title}</h1>
          <p>{lab.question}</p>
        </div>
        <div className="actions">
          <Save full item={key} />
          <Share print />
        </div>
      </header>
      <div className="lab-task">
        <span className="label">Try this</span>
        <p>{lab.activity}</p>
      </div>
      <Experiment lab={lab} />
      <div className="lab-read">
        <div className="stack">
          <Note item={key} label="Lab notes" />
          <p>
            What stayed constant? What changed? Describe one reason a physical measurement might differ
            from the model.
          </p>
        </div>
        <section>
          <h2>Follow the idea</h2>
          <LessonLink lesson={byId.get(lab.lesson)!} detail />
          <div className="references">
            {film && (
              <a href={'#/film/' + film.id}>
                <Video size={18} />
                {film.title}
                <ArrowRight size={16} />
              </a>
            )}
            <a href={'#/project/' + lab.chapter.id}>
              Apply this in a project <ArrowRight size={16} />
            </a>
            <a href="#/labs">
              All interactive labs <ArrowRight size={16} />
            </a>
          </div>
          <ReadingList chapter={lab.chapter} />
        </section>
      </div>
    </div>
  )
}
export default function Labs({ lab }: { lab?: Lab }) {
  return lab ? <Page lab={lab} /> : <Library />
}
