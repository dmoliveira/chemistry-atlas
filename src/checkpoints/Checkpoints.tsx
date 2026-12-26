import { useRef, useState, useLayoutEffect } from 'react'
import {
  ArrowRight,
  ArrowLeft,
  Braces,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  RotateCcw,
  ScanLine,
} from 'lucide-react'
import { byId, serial } from '../content/catalogue'
import { checkpointSize, stages, type Stage } from '../content/checkpoints'
import { caseLink, isTopic, nextCase } from '../content/workshops'
import { Crumbs, Meter, Note, Save, Share } from '../components/Common'
import { Quiz } from '../components/Questions'
import { assess, stageStatus, suggestedStage, type Ticket } from '../study/checkpoints'
import { useStudy } from '../study/Study'
import type { Result } from '../study/records'
import { tasks } from './tasks'
import './checkpoints.css'

function Directory() {
  const { data } = useStudy()
  const suggested = suggestedStage(data)
  return (
    <div className="inner page checkpoints">
      <Crumbs items={[['Curriculum', 'curriculum'], ['Checkpoints']]} />
      <header className="page-title">
        <h1>Find your starting point</h1>
        <p>
          Choose a level and try four short questions. You’ll get lesson suggestions and a different
          problem for each skill you revisit. Every level is open.
        </p>
        <a className="text-link" href="#/lesson/particles">
          <BookOpen size={16} /> New to chemistry? Start with lesson one <ArrowRight size={16} />
        </a>
      </header>
      <div className="checkpoint-list">
        {stages.map((stage, i) => {
          const { independent, unseen, retry, pending } = stageStatus(data, stage)
          const path = '#/checkpoint/' + stage.id
          const started = unseen.length < checkpointSize
          const focus = started && pending.length > 0
          const label = focus
            ? 'Continue · ' + pending.length + ' left'
            : started
              ? 'New round'
              : 'Try four questions'
          return (
            <article key={stage.id}>
              <a href={path + (focus ? '?focus=1' : '')} className="checkpoint-tile">
                <div className={'tile-art ' + ['blue', 'orange', 'green', 'plum', 'blue'][i]}>
                  <img src={'./art/' + stage.art + '.webp'} alt="" width={240} height={160} />
                </div>
                <div className="ck-title">
                  <span className="label">
                    {i === 0 ? 'Warm-up' : 'Level ' + serial(i)}
                    {suggested === stage ? ' · Suggested next' : ''}
                  </span>
                  <h2>{stage.title}</h2>
                  <p>{stage.scope}</p>
                </div>
                <div className="ck-score">
                  <small>
                    {started ? independent.length + ' of 4 independent' : '4 skills · 2 versions'}
                  </small>
                  {started && (
                    <Meter
                      name={stage.title + ' independent skills'}
                      n={independent.length}
                      total={checkpointSize}
                    />
                  )}
                  <span className="text-link">
                    {label} <ArrowRight size={16} />
                  </span>
                </div>
              </a>
              {retry.length > 0 && (
                <div className="weak-topics">
                  Review
                  {retry.map((c) => {
                    const skill = tasks[stage.id][c.index]
                    return (
                      <a key={c.key} href={'#/lesson/' + skill.lesson}>
                        {byId.get(skill.lesson)!.title}
                      </a>
                    )
                  })}
                </div>
              )}
            </article>
          )
        })}
      </div>
      <p className="fine">
        The latest result for each skill stays on this device. Correct answers given without a hint or a
        second attempt count as independent. These self-checks do not award course credit or change lesson
        scores.
      </p>
    </div>
  )
}

function ReviewSkills({ stage, items }: { stage: Stage; items: Ticket[] }) {
  const { data } = useStudy()
  return (
    <ul className="skill-results">
      {items.map((item) => {
        const skill = tasks[stage.id][item.index]
        const lesson = byId.get(skill.lesson)!
        const topic = lesson.chapter.id
        const status = data.skills[item.key]?.result
        return (
          <li key={item.key}>
            <div>
              <span className="label">
                {status === 'assisted'
                  ? 'Solved with help'
                  : status === 'independent'
                    ? 'Independent'
                    : status === 'missed'
                      ? 'Revisit'
                      : 'Still to try'}
              </span>
              <h3>{skill.title}</h3>
            </div>
            <div className="actions">
              <a className="text-link" href={'#/lesson/' + lesson.id}>
                <BookOpen size={15} /> {lesson.title}
              </a>
              {isTopic(topic) && (
                <a className="text-link" href={caseLink(topic, nextCase(topic, data.cases))}>
                  <ScanLine size={16} /> Workshop
                </a>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Checkpoint({ stage }: { stage: Stage }) {
  const { data, update } = useStudy()
  const path = 'checkpoint/' + stage.id
  const status = stageStatus(data, stage)
  const [round, setRound] = useState(() => {
    const focus = new URLSearchParams(location.hash.split('?')[1]).get('focus') === '1'
    return focus && status.pending.length > 0 ? status.pending : status.cards
  })
  const [cursor, at] = useState(0)
  const [grade, mark] = useState<Result | null>(null)
  const region = useRef<HTMLDivElement>(null)
  const initial = useRef(round)
  useLayoutEffect(() => {
    if (!cursor && round === initial.current) return
    region.current?.focus({ preventScroll: true })
    region.current?.scrollIntoView({ block: 'start' })
  }, [cursor, round])
  const number = stages.indexOf(stage)
  const following = stages[number + 1]
  const item = round[cursor]
  const skill = item && tasks[stage.id][item.index]
  const card = skill?.variants[item.form]
  const solved = grade === 'independent' || grade === 'assisted'
  function record(result: Result) {
    if (solved) return
    mark(result)
    update((d) => assess(d, item, result))
  }
  function restart(deck: Ticket[]) {
    setRound(deck)
    at(0)
    mark(null)
  }
  const count = round.filter((t) => data.skills[t.key]?.result === 'independent').length
  return (
    <div className="inner page checkpoint">
      <Crumbs items={[['Checkpoints', 'checkpoints'], [stage.title]]} />
      <header className="title-row">
        <div>
          <span className="label">
            {number ? 'Level ' + serial(number) + ' · Checkpoint' : 'Skills warm-up'}
          </span>
          <h1>{stage.title}</h1>
        </div>
        <div className="actions">
          <Save item={path} full />
          <Share />
        </div>
      </header>
      <div ref={region} className="round" tabIndex={-1}>
        {card ? (
          <section key={item.key + item.form} className="assessment">
            <div className="evidence">
              <div className="title-row">
                <span className="label">
                  {card.code ? (
                    <>
                      <Braces size={17} /> Code review
                    </>
                  ) : (
                    <>
                      <ClipboardList size={16} /> Field notes
                    </>
                  )}
                </span>
                <span>
                  {cursor + 1} / {round.length}
                </span>
              </div>
              <Meter name="Checkpoint questions" n={cursor + (solved ? 1 : 0)} total={round.length} />
              <h2>{skill.title}</h2>
              <pre className={card.code ? 'snippet' : ''}>
                <code>{card.evidence}</code>
              </pre>
              <p>
                {card.code
                  ? 'Read the pseudocode as a proposal. Check each assumption before trusting the result.'
                  : 'Identify what you need to find. If the quantities have units, keep them in your calculation.'}
              </p>
            </div>
            <div className="respond">
              <Quiz
                index={cursor + 1}
                q={card.q}
                hint={card.hint}
                onGrade={(first) => record(first ? 'independent' : 'assisted')}
                onMiss={() => record('missed')}
              />
              <div className="move-on">
                <button
                  className={solved ? 'btn compact' : 'text-link'}
                  onClick={() => {
                    if (!grade) record('missed')
                    at(cursor + 1)
                    mark(null)
                  }}
                >
                  {!solved
                    ? 'Study this later'
                    : cursor === round.length - 1
                      ? 'See my results'
                      : 'Next skill'}{' '}
                  <ArrowRight size={16} />
                </button>
                {solved && <small>{grade === 'independent' ? 'Independent' : 'Solved with help'}</small>}
              </div>
            </div>
          </section>
        ) : (
          <section className="panel finish-checkpoint" aria-live="polite">
            <span className="label">
              <CheckCircle2 size={18} /> Round complete
            </span>
            <h2>
              {count} of {round.length} solved independently
            </h2>
            {status.pending.length ? (
              <>
                <p>
                  Revisit the linked lessons or try a model. Your next round uses the other version of
                  each question you attempted.
                </p>
                <ReviewSkills stage={stage} items={status.pending} />
                <button className="btn" onClick={() => restart(status.pending)}>
                  Practise {status.pending.length} {status.pending.length === 1 ? 'skill' : 'skills'}{' '}
                  <ArrowRight size={17} />
                </button>
              </>
            ) : (
              <>
                <p>
                  You solved each skill at this level without help on its most recent attempt. Try the
                  next challenge or return later for another round.
                </p>
                <div className="actions">
                  <a className="btn" href={following ? '#/checkpoint/' + following.id : '#/projects'}>
                    {following ? 'Try ' + following.title : 'Choose a project'} <ArrowRight size={17} />
                  </a>
                  <button className="text-link" onClick={() => restart(status.cards)}>
                    <RotateCcw size={16} /> New round
                  </button>
                </div>
              </>
            )}
          </section>
        )}
      </div>
      <div className="checkpoint-notes">
        <div>
          <h2>How to use this check</h2>
          <p>
            Give each question a first try from memory. Use a hint whenever you need it. Choose “Study
            this later” to get a refresher in your results.
          </p>
          <p>
            You can leave between questions. Your latest results are in{' '}
            <a href="#/checkpoints">Checkpoints</a>. You can revisit any skill without changing your study
            plan.
          </p>
        </div>
        <Note item={path} label="Checkpoint notes" />
      </div>
      <a className="text-link" href="#/checkpoints">
        <ArrowLeft size={16} /> All checkpoints
      </a>
    </div>
  )
}

export default function Checkpoints({ stage }: { stage?: Stage }) {
  return stage ? <Checkpoint stage={stage} /> : <Directory />
}
