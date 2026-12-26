import { PlanMarker, PlanNav } from './PlanNav'
import { isTopic } from '../content/workshops'
import { lazy, Suspense, useState } from 'react'
import { ArrowRight, BookOpen, Download, FlaskConical, NotebookText, MessagesSquare } from 'lucide-react'
import { levels } from '../content/chapters'
import { serial } from '../content/catalogue'
import { projects, type Project } from '../content/projects'
import { labById } from '../content/labs'
import { useStudy } from '../study/Study'
import { add, today, toggle } from '../study/records'
import { download, csv } from '../study/export'
import { Crumbs, Meter, Note, Save, Share, ReadingList } from './Common'
import { Quiz } from './Questions'
import './projects.css'
const Debugger = lazy(() => import('../formulas/Debugger'))
function count(project: Project, tasks: string[]) {
  return project.tasks.filter((_, i) => tasks.includes(project.chapter.id + '/' + i)).length
}
function Gallery() {
  const { data } = useStudy()
  const [level, filter] = useState('All')
  return (
    <div className="page inner">
      <Crumbs items={[['Projects']]} />
      <div className="page-title">
        <h1>Engineering projects</h1>
        <p>
          Debug a formula in the browser, then run a small investigation. Work in a spreadsheet, write
          your own program or download a self-contained Python notebook.
        </p>
      </div>
      <div className="shelf">
        <div className="shelf-bar">
          <div className="tabs" role="group" aria-label="Filter projects">
            {['All', ...levels].map((l) => (
              <button key={l} aria-pressed={level === l} onClick={() => filter(l)}>
                {l}
              </button>
            ))}
          </div>
          <small>
            {data.tasks.length} of {projects.length * 4} tasks complete · {data.debugged.length} of{' '}
            {projects.length} formulas passed
          </small>
        </div>
      </div>
      <div className="project-list">
        {projects
          .filter((p) => level === 'All' || p.chapter.level === level)
          .map((p) => {
            const c = p.chapter,
              n = count(p, data.tasks)
            return (
              <article key={c.id}>
                <a href={'#/project/' + c.id}>
                  <div className={'tile-art ' + c.color}>
                    <img src={c.art} alt="" width="192" height="128" loading="lazy" />
                  </div>
                  <div className="grow">
                    <span className="label">
                      Project {serial(c.index)} · {c.level}
                    </span>
                    <h2>{p.title}</h2>
                    <p>
                      {c.title}
                      {data.debugged.includes(c.id) && (
                        <span className="formula-passed"> · Formula passed</span>
                      )}
                    </p>
                    <div className="project-meter">
                      <Meter n={n} total={4} name={p.title + ' tasks'} />
                      <small>{n} / 4</small>
                    </div>
                  </div>
                </a>
                <Save item={'project/' + c.id} />
              </article>
            )
          })}
      </div>
    </div>
  )
}

function Brief({ project: p }: { project: Project }) {
  const { data, update } = useStudy()
  const c = p.chapter,
    lab = labById.get(p.lab)!,
    key = 'project/' + c.id
  const n = count(p, data.tasks)
  const next = projects[c.index]
  return (
    <div className="page inner">
      <Crumbs items={[['Projects', 'projects'], [p.title]]} />
      <header className="feature">
        <div>
          <PlanMarker page={key} />
          <span className="label">
            Project {serial(c.index)} · {c.level}
          </span>
          <h1>{p.title}</h1>
          <p>{p.context}</p>
          <div className="actions">
            <Save item={key} full />
            <Share print />
            <a className="text-link" href={'#/chapter/' + c.id}>
              <BookOpen size={16} />
              {c.title}
            </a>
          </div>
        </div>
        <img className="plate-art" src={c.art} width={380} height={253} alt="" />
      </header>
      <div className="split">
        <article className="project-brief">
          {isTopic(c.id) && (
            <Suspense fallback={<p role="status">Preparing the formula…</p>}>
              <Debugger id={c.id} />
            </Suspense>
          )}
          <h2>Working data</h2>
          <p>
            These small, synthetic datasets are designed for calculation and discussion. Each column name
            includes its units where applicable.
          </p>
          <div
            className="data-scroll"
            role="region"
            tabIndex={0}
            aria-label="Project data, scroll for more columns"
          >
            <table className="dataset">
              <thead>
                <tr>
                  {p.headings.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((x, j) => (
                      <td key={j}>{x}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="actions">
            <button
              className="btn compact"
              onClick={() =>
                download(csv([p.headings, ...p.rows]), c.id + '-data.csv', 'text/csv;charset=utf-8')
              }
            >
              <Download size={16} />
              Download CSV
            </button>
            <a className="btn compact secondary" href={'./notebooks/' + c.id + '.ipynb'} download>
              <NotebookText size={16} />
              Python notebook
            </a>
          </div>
          <small>
            The notebook includes the data, workspace cells and a reference check. Open it in Jupyter with
            Python 3. No extra Python packages are needed for the calculations.
          </small>
          <div className="title-row">
            <h2>Your investigation</h2>
            <small>{n} of 4 tasks done</small>
          </div>
          <Meter n={n} total={4} name="Project tasks completed" />
          <div className="task-list">
            {p.tasks.map((task, i) => {
              const taskId = c.id + '/' + i
              const done = data.tasks.includes(taskId)
              return (
                <label className={done ? 'done' : ''} key={task}>
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() =>
                      update((d) => ({
                        ...d,
                        tasks: toggle(d.tasks, taskId),
                        days: add(d.days, today()),
                      }))
                    }
                  />
                  <span>
                    <strong>{serial(i + 1)}</strong>
                    {task}
                  </span>
                </label>
              )
            })}
          </div>
          <h2>Check one result</h2>
          <Quiz q={p.check} index={1} />
          <details className="sample-code">
            <summary>See the reference calculation in Python</summary>
            <p>
              This checks one number in the project. You can build the full investigation in any language.
            </p>
            <pre tabIndex={0}>
              <code>
                {'rows = ' +
                  JSON.stringify(p.rows).replaceAll('],[', '],\n        [') +
                  '\n\n' +
                  p.python +
                  '\nprint(answer)'}
              </code>
            </pre>
          </details>
          <h2>Go further</h2>
          <p>{p.extension}</p>
          <PlanNav page={key}>
            {next && (
              <a href={'#/project/' + next.chapter.id} className="next">
                <span>
                  <small>Next project</small>
                  {next.title}
                </span>
                <ArrowRight size={22} />
              </a>
            )}
          </PlanNav>
        </article>
        <aside className="stack">
          <div className="panel">
            <span className="label">
              <FlaskConical size={17} /> Companion lab
            </span>
            <h3>{lab.title}</h3>
            <p>{lab.question}</p>
            <a className="text-link" href={'#/lab/' + lab.id}>
              Open the model <ArrowRight size={16} />
            </a>
          </div>
          <Note item={key} label="Project notes" />
          <div className="panel">
            <h3>Ready to share?</h3>
            <p>
              Include labelled quantities, assumptions, an independent check and one limitation. Remove
              personal information from files first.
            </p>
            <a href="#/community" className="text-link">
              <MessagesSquare size={17} />
              Community
            </a>
          </div>
          <ReadingList chapter={c} />
        </aside>
      </div>
    </div>
  )
}
export default function Projects({ id }: { id?: string }) {
  const p = projects.find((item) => item.chapter.id === id)
  return p ? <Brief project={p} /> : <Gallery />
}
