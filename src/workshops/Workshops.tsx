import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { levels } from '../content/chapters'
import { course, serial } from '../content/catalogue'
import { caseCount, caseLink, nextCase, topics, workshopInfo } from '../content/workshops'
import { useStudy } from '../study/Study'
import { Crumbs, Meter } from '../components/Common'
import { Diagram } from './Diagram'
import { models } from './models'
import './workshops.css'

const goals = [
  'Count atoms, follow charge and predict which reactant runs out.',
  'Compare concentrations, energy, rates and powers of ten.',
  'Test designs for batteries, polymers, chips and sensors.',
  'Interpret waves, forces, diffusion and prediction error.',
]
const previewInputs = [2, 9, 105, 6, 80, 30, 20, 4, 4, 40, 500, 0.7, 3, -2, 16, 4]

export default function Workshops() {
  const { data } = useStudy()
  const count = topics.map((topic) => data.cases.filter((c) => c.startsWith(topic + '/')).length)
  const total = topics.length * caseCount
  // Offer one pass through each chapter before recommending another case.
  const next = topics[count.indexOf(Math.min(...count))]
  return (
    <div className="inner page workshop-directory">
      <Crumbs items={[['Curriculum', 'curriculum'], ['Workshops']]} />
      <header className="page-title">
        <div>
          <h1>Guided workshops</h1>
          <p>
            Predict what will change. Adjust a visual model, then use the idea in a different situation.
            Each chapter has four cases to try at your own pace.
          </p>
        </div>
        <div className="directory-progress">
          <div className="title-row">
            <strong>
              {data.cases.length} of {total} cases
            </strong>{' '}
            <small>{data.independentCases.length} independent</small>
          </div>
          <Meter name="Workshop cases" n={data.cases.length} total={total} />
          {data.cases.length === total ? (
            <a className="text-link" href="#/projects">
              Take on a project <ArrowRight size={16} />
            </a>
          ) : (
            <a className="text-link" href={caseLink(next, nextCase(next, data.cases))}>
              {data.cases.length ? 'Continue with' : 'Start with'} “{workshopInfo[next][0]}”{' '}
              <ArrowRight size={16} />
            </a>
          )}
        </div>
      </header>
      {levels.map((level, i) => (
        <section key={level} className="workshop-shelf">
          <h2>
            <span>{serial(i + 1)}</span>
            {level}
          </h2>
          <p>{goals[i]}</p>
          <div className="cards">
            {topics.slice(4 * i, 4 * i + 4).map((topic, j) => {
              const k = 4 * i + j
              const c = course[k]
              return (
                <article key={topic} className={'workshop-card ' + c.color}>
                  <a href={caseLink(topic, nextCase(topic, data.cases))}>
                    <div className="graph-paper">
                      <Diagram topic={topic} x={previewInputs[k] ?? models[topic].values[1]} compact />
                    </div>
                    <div className="workshop-meta">
                      <small>
                        CH. {serial(c.index)} · {c.title}
                      </small>
                      <h3>{workshopInfo[topic][0]}</h3>
                      <div className="title-row">
                        <span>
                          {count[k] === caseCount && <CheckCircle2 size={15} />}{' '}
                          {count[k] ? count[k] + ' of 4 complete' : '4 cases'}
                        </span>
                        <ArrowRight size={17} />
                      </div>
                    </div>
                  </a>
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
