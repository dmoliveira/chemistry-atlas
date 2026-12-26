import { planProgress } from '../study/itinerary'
import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  GraduationCap,
  MessagesSquare,
  PencilLine,
  Play,
} from 'lucide-react'
import { lessons, serial } from '../content/catalogue'
import { labs } from '../content/labs'
import { films } from '../content/films'
import { useStudy } from '../study/Study'
import { resume } from '../study/records'
import { Shelf } from './Curriculum'

const figures = [
  [
    'atom',
    'Atomic structure',
    'atom',
    'An engraved atom with blue and orange particles. The orbit lines are symbolic.',
  ],
  ['3', 'Molecular geometry', 'molecules', 'A ball-and-stick model in green ink.'],
  ['9', 'Galvanic cell', 'cell', 'Two half-cells connected by a salt bridge and light bulb.'],
  ['11', 'Silicon & light', 'bands', 'A green microprocessor with rows of contacts.'],
]
function Hero() {
  const { data } = useStudy()
  const route = planProgress(data)
  const start = route ? (route.next?.page ?? 'paths/' + route.plan.id) : 'lesson/' + resume(data).id
  const [fig, change] = useState(0)
  const [img, name, lab, description] = figures[fig]
  return (
    <section className="hero inner">
      <div className="intro">
        <div className="kicker">An open chemistry course</div>
        <h1>
          Chemistry,
          <br />
          <em>atom by atom.</em>
        </h1>
        <p>
          Interactive chemistry for computer science and engineering students, from atomic structure to
          the materials inside a microchip.
        </p>
        <div className="actions">
          <a className="btn" href={'#/' + start}>
            {route
              ? route.next
                ? 'Continue plan'
                : 'View plan'
              : data.last
                ? 'Continue learning'
                : 'Start learning'}
            <ArrowRight size={19} />
          </a>
          <a className="btn secondary" href="#/labs">
            <FlaskConical size={19} />
            Explore labs
          </a>
        </div>
        <div className="stats">
          <a href="#/curriculum">
            <BookOpen /> {lessons.length} lessons
          </a>
          <i />
          <a href="#/labs">
            <FlaskConical /> {labs.length} labs
          </a>
          <i />
          <a href="#/practice">
            <PencilLine /> {lessons.length * 2} quick checks
          </a>
        </div>
      </div>
      <figure className="hero-art">
        <a
          key={img}
          className="drawing"
          href={'#/lab/' + lab}
          aria-label={'Explore ' + name + ' in the lab'}
        >
          <img
            width="1536"
            height="1024"
            src={'./art/' + img + '.webp'}
            fetchPriority="high"
            alt={description}
          />
        </a>
        <figcaption>
          <button
            className="circle"
            aria-label="Previous illustration"
            onClick={() => change((fig + figures.length - 1) % figures.length)}
          >
            <ChevronLeft size={17} />
          </button>
          <a href={'#/lab/' + lab} aria-live="polite">
            <span>Fig. {serial(fig + 1)}</span> <b /> {name}
            <ArrowUpRight size={14} />
          </a>
          <button
            className="circle"
            aria-label="Next illustration"
            onClick={() => change((fig + 1) % figures.length)}
          >
            <ChevronRight size={17} />
          </button>
        </figcaption>
      </figure>
    </section>
  )
}
export function Home() {
  const { data } = useStudy()
  return (
    <>
      <Hero />
      <div className="rule">
        <Shelf home />
      </div>
      <section className="inner lower">
        <div className="title-row">
          <h2>One-minute films</h2>
          <a href="#/films" className="text-link">
            Watch or listen <ArrowRight size={17} />
          </a>
        </div>
        <div className="cards">
          {films.map((f, i) => (
            <a key={f.id} className="film-card" href={'#/film/' + f.id}>
              <div className={'film-image ' + ['orange', 'green', 'blue', 'plum'][i]}>
                <img loading="lazy" src={'./films/' + f.id + '.jpg'} width="1280" height="720" alt="" />
                <span>
                  <Play size={16} fill="currentColor" />
                  1:00
                </span>
              </div>
              <h3>{f.title}</h3>
            </a>
          ))}
        </div>
      </section>
      <section className="inner lower">
        <div className="learning-links">
          <a href="#/paths">
            <GraduationCap />
            <h3>Study plans</h3>
            <p>Choose a route for one afternoon, a semester or four years.</p>
            <span>
              Choose a plan <ArrowRight size={16} />
            </span>
          </a>
          <a href={data.done.length ? '#/review' : '#/practice'}>
            <PencilLine />
            <h3>{data.done.length ? 'Spaced review' : 'Practice room'}</h3>
            <p>Recall ideas from memory and solve a fresh set of problems.</p>
            <span>
              Start practising <ArrowRight size={16} />
            </span>
          </a>
          <a href="#/community">
            <MessagesSquare />
            <h3>Community</h3>
            <p>Ask a question, share a simulation or propose a correction.</p>
            <span>
              Meet other learners <ArrowRight size={16} />
            </span>
          </a>
        </div>
      </section>
    </>
  )
}
