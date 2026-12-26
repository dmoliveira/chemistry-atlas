import { useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  FlaskConical,
  Lightbulb,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react'
import { byId, serial } from '../content/catalogue'
import { caseCount, caseKey, caseLink, topics, workshopInfo, type Topic } from '../content/workshops'
import { labById } from '../content/labs'
import { useStudy } from '../study/Study'
import { finishCase } from '../study/records'
import { Crumbs, Note, Save, Share } from '../components/Common'
import { Quiz } from '../components/Questions'
import { applications } from './applications'
import { models, scenario, withUnit } from './models'
import { Diagram } from './Diagram'
import './workshops.css'

function CaseTabs({ topic, variant }: { topic: Topic; variant: number }) {
  const { data } = useStudy()
  return (
    <nav className="case-tabs" aria-label="Workshop cases">
      <span>Case</span>
      {Array.from({ length: caseCount }, (_, i) => {
        const key = caseKey(topic, i)
        const done = data.cases.includes(key)
        return (
          <a
            key={i}
            href={caseLink(topic, i)}
            aria-current={i === variant ? 'page' : undefined}
            aria-label={
              'Case ' +
              (i + 1) +
              (data.independentCases.includes(key)
                ? ', solved independently'
                : done
                  ? ', solved with help'
                  : '')
            }
          >
            {done && <Check size={14} />} {i + 1}
          </a>
        )
      })}
    </nav>
  )
}

function Experiment({ topic, x, change }: { topic: Topic; x: number; change?: (n: number) => void }) {
  const m = models[topic]
  const index = m.values.indexOf(x)
  const input = withUnit(x, m.unit)
  return (
    <div className="apparatus">
      <figure>
        <div className="graph-paper">
          <Diagram topic={topic} x={x} />
        </div>
        <figcaption aria-live="polite" aria-atomic="true">
          <div>
            <small>{m.input}</small>
            <strong>{input}</strong>
          </div>
          <ChevronRight size={20} aria-hidden="true" />
          <div>
            <small>{m.output}</small>
            <strong>{withUnit(m.measure(x), m.units)}</strong>
          </div>
        </figcaption>
      </figure>
      {change && (
        <div className="instrument">
          <button
            type="button"
            className="circle"
            aria-label={'Decrease ' + m.input.toLowerCase()}
            disabled={index === 0}
            onClick={() => change(m.values[index - 1])}
          >
            <Minus size={16} />
          </button>
          <input
            type="range"
            min={0}
            max={m.values.length - 1}
            value={index}
            onChange={(e) => change(m.values[Number(e.target.value)])}
            aria-label={m.input}
            aria-valuetext={input}
          />
          <button
            type="button"
            className="circle"
            aria-label={'Increase ' + m.input.toLowerCase()}
            disabled={index === m.values.length - 1}
            onClick={() => change(m.values[index + 1])}
          >
            <Plus size={16} />
          </button>
        </div>
      )}
      <p className="reading-result">{m.reasoning(x)}</p>
    </div>
  )
}

const stages = ['Predict', 'Explore', 'Apply']
function Activity({ topic, variant }: { topic: Topic; variant: number }) {
  const { data, update } = useStudy()
  const m = models[topic]
  const { start, test, goal, correct, choices, question, target } = scenario(topic, variant)
  const [task, hint] = applications[topic][variant]
  const [choice, pick] = useState('')
  const [stage, go] = useState(0)
  const [x, change] = useState(start)
  const [help, show] = useState(false)
  const [solved, finish] = useState<'independent' | 'assisted' | null>(null)
  const region = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (stage > 0) {
      region.current?.focus({ preventScroll: true })
      region.current?.scrollIntoView({ block: 'start' })
    }
  }, [stage])
  const reached = x === goal
  const previous = data.cases.includes(caseKey(topic, variant))
  const next = topics[topics.indexOf(topic) + 1]
  const nextCase = (variant + 1) % caseCount
  return (
    <section
      className="workstation"
      aria-label={stages[stage] + ' · step ' + (stage + 1)}
      tabIndex={-1}
      ref={region}
    >
      <ol className="stage-line">
        {stages.map((name, i) => (
          <li
            key={name}
            aria-current={stage === i ? 'step' : undefined}
            className={stage > i || (i === stage && solved) ? 'achieved' : ''}
          >
            <span>{stage > i || (stage === i && solved) ? <Check size={16} /> : i + 1}</span>
            {name}
          </li>
        ))}
      </ol>
      <div className={'experiment phase-' + stage}>
        <Experiment topic={topic} x={x} change={stage === 1 ? change : undefined} />
        {stage === 0 ? (
          <form
            className="prediction"
            onSubmit={(e) => {
              e.preventDefault()
              if (choice) {
                change(test)
                go(1)
              }
            }}
          >
            <span className="label">Make a prediction</span>
            <h2>What changes?</h2>
            <p>{m.intro}</p>
            <fieldset>
              <legend>{question}</legend>
              <div className="predict-options">
                {choices.map((value) => (
                  <label key={value} className={choice === value ? 'picked' : ''}>
                    <input
                      name="prediction"
                      type="radio"
                      value={value}
                      checked={choice === value}
                      onChange={() => pick(value)}
                    />
                    {value}
                  </label>
                ))}
              </div>
            </fieldset>
            <button className="btn" disabled={!choice}>
              Test my prediction <ArrowRight size={17} />
            </button>
          </form>
        ) : stage === 1 ? (
          <div className="explore-goal">
            <div className={'feedback ' + (choice === correct ? 'good' : 'neutral')}>
              <strong>
                {choice === correct ? (
                  <>
                    <CheckCircle2 size={17} /> Prediction confirmed
                  </>
                ) : (
                  <>
                    <CircleHelp size={17} /> Compare your prediction
                  </>
                )}
              </strong>
              <p>
                You predicted <strong>{choice}</strong>. With the new setting ({withUnit(test, m.unit)}),
                the model gives <strong>{correct}</strong>.
              </p>
              {x !== test && (
                <button className="text-link" onClick={() => change(test)}>
                  <RotateCcw size={14} /> Return to test value
                </button>
              )}
            </div>
            <span className="label">Your turn</span>
            <h2>Adjust the model</h2>
            <p className="target">{target}</p>
            <p className="instruction">
              Use the slider or the plus and minus buttons. Watch how the reading changes.
            </p>
            {help && (
              <div className="feedback neutral">
                <p>{m.hint}</p>
                {!reached && (
                  <button className="text-link" onClick={() => change(goal)}>
                    Show the setting <ArrowRight size={14} />
                  </button>
                )}
              </div>
            )}
            <div role="status" className="target-status">
              {reached && (
                <>
                  <CheckCircle2 size={17} /> Target reached
                </>
              )}
            </div>
            <div className="actions">
              <button className="btn" disabled={!reached} onClick={() => go(2)}>
                Apply the idea <ArrowRight size={17} />
              </button>
              {!help && !reached && (
                <button className="text-link" onClick={() => show(true)}>
                  <Lightbulb size={17} /> Get a hint
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="apply-case">
            <span className="label">A different situation</span>
            <h2>Try it yourself</h2>
            <Quiz
              q={task}
              hint={hint}
              index={variant + 1}
              onGrade={(first) => {
                if (solved) return
                update((d) => finishCase(d, topic, variant, first))
                finish(first ? 'independent' : 'assisted')
              }}
            />
            {solved && (
              <div className="case-result" role="status">
                <strong>
                  <CheckCircle2 size={18} />{' '}
                  {solved === 'independent' ? 'Solved independently' : 'Solved with help'}
                </strong>
                <p>
                  {solved === 'independent'
                    ? 'Explain your reasoning in a sentence. What stayed the same when the inputs changed?'
                    : 'Try another case, then return to this one without using a hint.'}
                </p>
                <div className="actions">
                  <a className="btn compact" href={caseLink(topic, nextCase)}>
                    {nextCase ? 'Try case ' + (nextCase + 1) : 'Revisit case 1'} <ArrowRight size={16} />
                  </a>
                  <a className="text-link" href={next ? caseLink(next) : '#/projects'}>
                    {next ? 'Next workshop' : 'Explore projects'} <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="experiment-footer">
        <span>
          {previous ? 'Case recorded in My progress' : 'Finish the application to record this case.'}
        </span>
        {stage > 0 && (
          <button
            className="text-link"
            onClick={() => {
              change(start)
              pick('')
              go(0)
              show(false)
              finish(null)
              region.current?.focus({ preventScroll: true })
              region.current?.scrollIntoView({ block: 'start' })
            }}
          >
            <RotateCcw size={15} /> Start over
          </button>
        )}
      </div>
    </section>
  )
}

export default function Workshop({ topic }: { topic: Topic }) {
  const [title, id] = workshopInfo[topic]
  const lesson = byId.get(id)!
  const chapter = lesson.chapter
  const lab = labById.get(lesson.lab)!
  const m = models[topic]
  const raw = new URLSearchParams(location.hash.split('?')[1]).get('case')
  const variant = raw && /^[1-4]$/.test(raw) ? Number(raw) - 1 : 0
  const path = 'workshop/' + topic
  return (
    <div className="inner page workshop-page">
      <Crumbs
        items={[
          ['Curriculum', 'curriculum'],
          ['Workshops', 'workshops'],
          ['Workshop ' + serial(chapter.index)],
        ]}
      />
      <header>
        <div className="label">
          {chapter.level} · {chapter.title}
        </div>
        <h1>{title}</h1>
        <div className="title-row">
          <CaseTabs topic={topic} variant={variant} />
          <div className="actions">
            <Save item={caseLink(topic, variant).slice(2)} full />
            <Share />
          </div>
        </div>
      </header>
      <Activity topic={topic} variant={variant} />
      <div className="workshop-notes">
        <div>
          <h2>What the model leaves out</h2>
          <p>{m.limits}</p>
          <h2>Explain it to a classmate</h2>
          <p>{m.discuss}</p>
          <div className="actions">
            <a className="text-link" href={'#/lesson/' + id}>
              {lesson.title} <ArrowRight size={16} />
            </a>
            <a className="text-link" href={'#/lab/' + lab.id}>
              <FlaskConical size={17} /> Open lab <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <Note item={path} label="Workshop notes" />
      </div>
      <a className="text-link" href="#/workshops">
        <ArrowLeft size={16} /> All workshops
      </a>
    </div>
  )
}
