import { planProgress } from '../study/itinerary'
import { ArrowRight, ChevronDown, ClipboardCheck, Video } from 'lucide-react'
import { plans } from '../content/plans'
import { synthesis } from '../content/semesters'
import { byId, serial } from '../content/catalogue'
import { projectTitles } from '../content/projectTitles'
import { useStudy } from '../study/Study'
import { Crumbs, LessonLink, Meter, Share } from './Common'
import { Problem } from './Problem'
import './paths.css'
export default function Paths({ id }: { id?: string }) {
  const { data, update, notify } = useStudy()
  const plan = plans.find((p) => p.id === (id ?? data.plan)) ?? plans[0]
  const active = data.plan === plan.id
  const { next, projectsLeft } = planProgress(data, plan.id)!
  function follow() {
    if (next && !active) {
      update((d) => ({ ...d, plan: plan.id }))
      notify('Following the ' + plan.label.toLowerCase() + ' plan')
    }
  }
  const ids = plan.blocks.flatMap((b) => b.ids)
  const briefs = plan.blocks.flatMap((b) => b.projects)
  const n = ids.filter((l) => data.done.includes(l)).length
  const target = next?.page ?? 'review'
  const four = plan.id === 'four-years'
  return (
    <div className="inner page road">
      <Crumbs items={[['Study plans']]} />
      <h1>Study plans</h1>
      <nav className="study-tabs" aria-label="Choose a plan">
        {plans.map((p) => (
          <a key={p.id} href={'#/paths/' + p.id} aria-current={p === plan ? 'page' : undefined}>
            {p.label}
          </a>
        ))}
      </nav>
      <div className="plan-cover">
        <div>
          <h2>{plan.title}</h2>
          <p>{plan.description}</p>
          <div className="actions">
            <a className="btn" href={'#/' + target} onClick={follow}>
              {next ? (n ? 'Continue this plan' : 'Begin this plan') : 'Review cards'}
              <ArrowRight size={17} />
            </a>
            {plan.id === 'afternoon' && (
              <a className="text-link" href="#/film/silicon">
                <Video size={17} />
                Watch first
              </a>
            )}
            <Share print />
          </div>
          <div className="follow-plan">
            {active ? (
              <>
                <span>Following this plan</span>
                <button
                  className="text-link"
                  onClick={() => {
                    update((d) => ({ ...d, plan: '' }))
                    notify('Course order restored. Progress kept.')
                  }}
                >
                  Return to course order
                </button>
              </>
            ) : next ? (
              <span>Begin or continue to use this order on the home page and in lessons.</span>
            ) : (
              <span>All lessons and projects in this plan are complete.</span>
            )}
          </div>
        </div>
        <div>
          <span className="label">Your progress</span>
          <strong>
            {n} / {ids.length}
          </strong>
          <Meter n={n} total={ids.length} />
          <small>
            Lessons completed
            {briefs.length
              ? ' · ' + (briefs.length - projectsLeft) + ' of ' + briefs.length + ' projects done'
              : ''}
          </small>
        </div>
      </div>
      <div className="split">
        <div className="plan-blocks">
          {plan.blocks.map((b, i) => {
            const complete = b.ids.filter((l) => data.done.includes(l)).length
            const chapter = byId.get(b.ids[0])!.chapter
            const problem = four && synthesis[b.projects[0]]
            return (
              <section key={b.title}>
                <span className="label">
                  {four
                    ? 'Year ' + (Math.floor(i / 2) + 1) + ' · Semester ' + (i + 1)
                    : 'Part ' + serial(i + 1)}
                </span>
                <h2>{b.title}</h2>
                <p>{b.goal}</p>
                {four && (
                  <div className="plan-chapters">
                    <a href={'#/chapter/' + chapter.id}>{chapter.title}</a>
                    <span>+</span>
                    <a href={'#/chapter/' + byId.get(b.ids[6])!.chapter.id}>
                      {byId.get(b.ids[6])!.chapter.title}
                    </a>
                  </div>
                )}
                <details open={!four || next?.block === b}>
                  <summary>
                    <ChevronDown size={17} />
                    {complete} of {b.ids.length} lessons complete
                  </summary>
                  {b.ids.map((lesson, j) => (
                    <LessonLink key={lesson} lesson={byId.get(lesson)!} number={j + 1} detail />
                  ))}
                </details>
                {b.projects.map((k) => (
                  <a className="brief-link" key={k} href={'#/project/' + k}>
                    <ClipboardCheck size={18} />
                    <strong className="grow">{projectTitles[k]}</strong>
                    <small>{data.tasks.filter((t) => t.startsWith(k + '/')).length} / 4</small>
                    <ArrowRight size={17} />
                  </a>
                ))}
                {problem && (
                  <details className="semester-problem">
                    <summary>
                      <ChevronDown size={17} />
                      <span>Semester problem · {problem.title}</span>
                    </summary>
                    <div className="study-problem">
                      <Problem exercise={problem} />
                    </div>
                  </details>
                )}
              </section>
            )
          })}
        </div>
        <aside className="stack">
          <div className="panel">
            <h3>A weekly routine</h3>
            <ol>
              <li>Start with the question and write down your prediction.</li>
              <li>Compare both examples. Reconstruct one calculation from memory.</li>
              <li>Test your prediction in the lab and record a result.</li>
              <li>Try the two checks. Use your results to work through the case.</li>
              <li>Try the longer problem. Check your reasoning one part at a time.</li>
              <li>Explain the outcome, mark the lesson complete and return for recall.</li>
            </ol>
            <a href="#/review" className="text-link">
              Spaced review <ArrowRight size={16} />
            </a>
          </div>
          <div className="panel">
            <h3>One shared record</h3>
            <p>
              Switch plans whenever you like. A lesson you finish counts in every plan that includes it.
              Keep a copy of your progress when moving to another browser.
            </p>
            <a href="#/progress" className="text-link">
              My progress <ArrowRight size={16} />
            </a>
          </div>
          <div className="panel">
            <h3>Build a portfolio</h3>
            <p>
              For each project, keep the input data, a labelled figure, a reproducible calculation and a
              short reflection on what changed after testing.
            </p>
            <a className="text-link" href="#/projects">
              All projects <ArrowRight size={16} />
            </a>
          </div>
        </aside>
      </div>
    </div>
  )
}
