import { useState, useRef, useLayoutEffect } from 'react'
import { ArrowRight, ArrowLeft, Check, BookOpen, RotateCcw } from 'lucide-react'
import { mathsTitles, mathsIds, examplesPerTopic, exerciseId, type MathsId } from '../content/maths'
import { useStudy } from '../study/Study'
import { add, today } from '../study/records'
import { applications, bands } from './links'
import { byId, serial } from '../content/catalogue'
import { Crumbs, Save, Share, Note, Meter } from '../components/Common'
import { Quiz } from '../components/Questions'
import { ReferenceNav } from '../components/ReferenceNav'
import Tool from './Tool'
import { Sketch } from './Sketch'
import { concepts } from './concepts'
import './maths.css'

function Directory() {
  const { data } = useStudy()
  const total = examplesPerTopic * mathsIds.length
  return (
    <div className="inner page maths-index">
      <Crumbs items={[['Reference library', 'reference'], ['Maths for chemistry']]} />
      <header className="page-title">
        <h1>Maths for chemistry</h1>
        <p>
          Start with a fraction or jump to a model. Each topic has an adjustable diagram, three short
          problems and a place to use the idea in chemistry.
        </p>
      </header>
      <ReferenceNav current="maths" />
      <div className="maths-count">
        <strong>
          {data.maths.length} of {total} problems solved
        </strong>
        <Meter n={data.maths.length} total={total} name="Maths problems solved" />
      </div>
      {bands.map((title, i) => (
        <section className="maths-group" key={title}>
          <h2>{title}</h2>
          <div className="maths-grid">
            {mathsIds.slice(i * 4, i * 4 + 4).map((key, j) => {
              const c = concepts[key]
              const solved = data.maths.filter((row) => row.startsWith(key + '/')).length
              return (
                <a key={key} href={'#/maths/' + key} className="maths-card">
                  <div aria-hidden="true">
                    <Sketch topic={key} x={c.ticks[c.start]} />
                  </div>
                  <h3>{mathsTitles[key]}</h3>
                  <div className="title-row">
                    <small>
                      {solved
                        ? solved + ' of ' + examplesPerTopic + ' solved'
                        : 'Topic ' + serial(i * 4 + j + 1)}
                    </small>
                    {solved === examplesPerTopic ? <Check size={17} /> : <ArrowRight size={17} />}
                  </div>
                </a>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}

function Practice({ topic }: { topic: MathsId }) {
  const { data, update } = useStudy()
  const c = concepts[topic]
  const solved = (i: number) => data.maths.includes(exerciseId(topic, i))
  const [n, choose] = useState(() => {
    const first = c.exercises.findIndex((_, i) => !solved(i))
    return first < 0 ? c.exercises.length : first
  })
  const [result, grade] = useState<string>()
  const frame = useRef<HTMLElement>(null)
  const moved = useRef(false)
  useLayoutEffect(() => {
    if (moved.current) {
      frame.current?.focus({ preventScroll: true })
      frame.current?.scrollIntoView({ block: 'start' })
    }
  }, [n])
  const remaining = c.exercises.findIndex((_, i) => !solved(i))
  const count = c.exercises.filter((_, i) => solved(i)).length
  const next = mathsIds[mathsIds.indexOf(topic) + 1]
  function go(index: number) {
    moved.current = true
    grade(undefined)
    choose(index)
  }
  const problem = c.exercises[n]
  return (
    <section ref={frame} tabIndex={-1} className="maths-practice">
      <div className="title-row">
        <h2>Try it yourself</h2>
        <small>
          {count} of {examplesPerTopic} solved
        </small>
      </div>
      <Meter n={count} total={examplesPerTopic} name="Problems solved on this topic" />
      {problem ? (
        <>
          <Quiz
            key={n}
            index={n + 1}
            q={problem[0]}
            hint={problem[1]}
            onGrade={(independent) => {
              grade(independent ? 'Solved independently' : 'Solved with help')
              update((d) => ({
                ...d,
                maths: add(d.maths, exerciseId(topic, n)),
                days: add(d.days, today()),
              }))
            }}
          />
          {result ? (
            <div className="actions">
              <button className="btn compact" onClick={() => go(n + 1)}>
                {n === examplesPerTopic - 1 ? 'Finish topic' : 'Next problem'} <ArrowRight size={15} />
              </button>
              <small role="status">{result}</small>
            </div>
          ) : (
            <p className="fine">
              A hint is available on every question. A correct solution with or without help counts
              towards this topic.
            </p>
          )}
        </>
      ) : (
        <div className="panel maths-complete">
          <span className="label">
            <Check size={16} /> {remaining < 0 ? 'All three solved' : 'Keep practising'}
          </span>
          <h3>Use this in chemistry</h3>
          <a className="text-link" href={'#/lesson/' + applications[topic][0]}>
            {byId.get(applications[topic][0])!.title}
            <ArrowRight size={15} />
          </a>
          <div className="actions">
            <button className="text-link" onClick={() => go(Math.max(0, remaining))}>
              <RotateCcw size={15} /> {remaining === -1 ? 'Repeat problems' : 'Resume problems'}
            </button>
            {next && (
              <a className="text-link" href={'#/maths/' + next}>
                Next topic <ArrowRight size={15} />
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

function Detail({ topic }: { topic: MathsId }) {
  const path = 'maths/' + topic
  const n = mathsIds.indexOf(topic)
  return (
    <div className="inner page maths-detail">
      <Crumbs items={[['Maths for chemistry', 'maths'], [mathsTitles[topic]]]} />
      <header className="title-row">
        <div>
          <span className="label">
            {bands[Math.floor(n / 4)]} · {serial(n + 1)}
          </span>
          <h1>{mathsTitles[topic]}</h1>
        </div>
        <div className="actions">
          <Save full item={path} />
          <Share />
        </div>
      </header>
      <Tool topic={topic} />
      <div className="split">
        <Practice topic={topic} />
        <aside className="stack">
          <div className="panel">
            <span className="label">
              <BookOpen size={16} />
              Related lessons
            </span>
            <div className="references">
              {applications[topic].map((id) => (
                <a key={id} href={'#/lesson/' + id}>
                  {byId.get(id)!.title}
                  <ArrowRight size={15} />
                </a>
              ))}
            </div>
          </div>
          <Note item={path} label="Maths notes" />
        </aside>
      </div>
      <a className="text-link" href="#/maths">
        <ArrowLeft size={16} /> All maths topics
      </a>
    </div>
  )
}
export default function Maths({ topic }: { topic?: MathsId }) {
  return topic ? <Detail topic={topic} /> : <Directory />
}
