import { stages } from '../content/checkpoints'
import { WorkshopLink } from './WorkshopLink'
import { projectTitles } from '../content/projectTitles'
import { useState } from 'react'
import {
  ArrowRight,
  Calculator,
  ScanLine,
  Compass,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FlaskConical,
  LayoutGrid,
  Rows3,
  Route,
} from 'lucide-react'
import { course, byId, serial, type Module } from '../content/catalogue'
import { levels } from '../content/chapters'
import { labById } from '../content/labs'
import { useStudy } from '../study/Study'
import { Crumbs, Save, LessonLink, ReadingList, Meter, Share } from './Common'
export function ChapterCard({ chapter: c }: { chapter: Module }) {
  const { data } = useStudy()
  const count = c.lessons.filter((l) => data.done.includes(l.id)).length
  return (
    <article className="chapter-card">
      <a href={'#/chapter/' + c.id}>
        <div className={'plate ' + c.color}>
          <span className="fig">CH. {serial(c.index)}</span>
          <img loading="lazy" src={c.art} width="768" height="512" alt="" />
        </div>
        <div className="cap">
          <h3>{c.title}</h3>
          <div className="meta">
            {count ? (
              <>
                <CheckCircle2 size={15} />
                {count} of {c.lessons.length} complete
              </>
            ) : (
              <>
                <BookOpen size={15} />
                {c.lessons.length} lessons <i />
                {c.lessons.length} cases
              </>
            )}
            <ArrowRight size={18} />
          </div>
          {count > 0 && <Meter n={count} total={c.lessons.length} />}
        </div>
      </a>
      <Save item={'chapter/' + c.id} />
    </article>
  )
}
export function Shelf({ home = false }: { home?: boolean }) {
  const { data } = useStudy()
  const [level, choose] = useState<string>(
    home ? (byId.get(data.last)?.chapter.level ?? levels[0]) : 'All',
  )
  const [list, setList] = useState(false)
  const rows = course.filter((c) => level === 'All' || c.level === level)
  const selected = stages.find((s) => s.title === level)
  return (
    <section className={home ? 'shelf inner' : 'shelf'}>
      <div className="shelf-bar">
        {home && <h2>Course chapters</h2>}
        <div className="tabs" role="group" aria-label="Filter by level">
          {(home ? levels : ['All', ...levels]).map((s) => (
            <button key={s} aria-pressed={level === s} onClick={() => choose(s)}>
              {s}
            </button>
          ))}
        </div>
        {home ? (
          <a className="text-link" href="#/curriculum">
            View all <ArrowRight size={17} />
          </a>
        ) : (
          <button className="text-link" aria-pressed={list} onClick={() => setList(!list)}>
            {list ? <LayoutGrid size={18} /> : <Rows3 size={18} />}
            {list ? 'Grid view' : 'List view'}
          </button>
        )}
      </div>
      {!home && selected && (
        <div className="level-intro">
          <p>{selected.scope}</p>
          <a className="text-link" href={'#/checkpoint/' + selected.id}>
            Check this level <ArrowRight size={16} />
          </a>
        </div>
      )}
      {list ? (
        <div className="stack">
          {rows.map((c) => (
            <section className="panel" key={c.id}>
              <h3>
                <a href={'#/chapter/' + c.id}>
                  {serial(c.index)} · {c.title}
                </a>
              </h3>
              {c.lessons.map((l) => (
                <LessonLink key={l.id} lesson={byId.get(l.id)!} />
              ))}
            </section>
          ))}
        </div>
      ) : level === 'All' ? (
        levels.map((name, i) => (
          <section key={name} className="course-group">
            <div className="level-intro">
              <div>
                <h2>{name}</h2>
                <p>{stages[i + 1].scope}</p>
              </div>
              <a className="text-link" href={'#/checkpoint/' + stages[i + 1].id}>
                Check this level <ArrowRight size={16} />
              </a>
            </div>
            <div className="cards">
              {rows
                .filter((c) => c.level === name)
                .map((c) => (
                  <ChapterCard key={c.id} chapter={c} />
                ))}
            </div>
          </section>
        ))
      ) : (
        <div className="cards">
          {rows.map((c) => (
            <ChapterCard key={c.id} chapter={c} />
          ))}
        </div>
      )}
      {home && (
        <div className="starting-points">
          <div>
            <Compass size={23} />
            <a href="#/checkpoints">
              Find your starting point <ArrowRight size={16} />
            </a>
          </div>
          <span>or</span>
          <div>
            <ScanLine size={22} />
            <a href={selected ? '#/checkpoint/' + selected.id : '#/checkpoints'}>
              Try the {level} checkpoint <ArrowRight size={16} />
            </a>
          </div>
        </div>
      )}
    </section>
  )
}
export function Curriculum() {
  return (
    <div className="inner page">
      <Crumbs items={[['Curriculum']]} />
      <header className="page-title">
        <h1>Curriculum</h1>
        <p>
          Follow the chapters in order or choose a level. Each lesson develops a method, compares two
          examples and tests a prediction in the lab. Apply the idea in a case study and a three-part
          problem, then explore a new application in Further study.
        </p>
        <div className="actions">
          <a href="#/checkpoints" className="text-link">
            <Compass size={18} /> Find your starting point <ArrowRight size={16} />
          </a>
          <a href="#/workshops" className="text-link">
            <ScanLine size={18} /> Guided workshops <ArrowRight size={16} />
          </a>
          <a href="#/paths" className="text-link">
            <Route size={19} /> Study plans <ArrowRight size={16} />
          </a>
          <a href="#/reference" className="text-link">
            <BookOpen size={18} /> Reference library <ArrowRight size={16} />
          </a>
        </div>
      </header>
      <Shelf />
    </div>
  )
}
export function Chapter({ chapter: c }: { chapter: Module }) {
  const { data } = useStudy()
  const count = c.lessons.filter((l) => data.done.includes(l.id)).length
  const studies = c.lessons.filter((l) => l.furtherTitle)
  const next = c.lessons.find((l) => !data.done.includes(l.id))
  const refresh = [...new Set(c.lessons.map((l) => l.revisit))]
    .flatMap((id) => (id && byId.get(id)?.chapter.id !== c.id ? [byId.get(id)!] : []))
    .slice(0, 3)
  return (
    <div className="inner page">
      <Crumbs items={[['Curriculum', 'curriculum'], [c.title]]} />
      <div className="feature">
        <div>
          <div className="label">
            {c.level} &nbsp; / &nbsp; Chapter {serial(c.index)}
          </div>
          <h1>{c.title}</h1>
          <p>{c.description}</p>
          <div className="actions">
            <a className="btn" href={'#/lesson/' + (next ?? c.lessons[0]).id}>
              {count === 0 ? 'Start chapter' : next ? 'Continue chapter' : 'Revisit chapter'}{' '}
              <ArrowRight size={18} />
            </a>
            <Save full item={'chapter/' + c.id} />
            <Share />
          </div>
        </div>
        <img className="plate-art" width="380" height="253" src={c.art} alt="" />
      </div>
      <div className="split">
        <section>
          <div className="title-row">
            <h2>Lessons</h2>
            <span className="meta">
              {count} of {c.lessons.length} complete
            </span>
          </div>
          <Meter n={count} total={c.lessons.length} />
          {c.lessons.map((l) => (
            <LessonLink key={l.id} lesson={byId.get(l.id)!} />
          ))}
          {studies.length > 0 && (
            <details className="chapter-studies">
              <summary>
                Further study
                <span>
                  {studies.filter((l) => data.further.includes(l.id)).length} / {studies.length} solved
                </span>
              </summary>
              <div className="references">
                {studies.map((l) => (
                  <a href={'#/lesson/' + l.id + '?further=1'} key={l.id}>
                    {l.furtherTitle}
                    {data.further.includes(l.id) ? (
                      <CheckCircle2 size={17} aria-label="Solved" />
                    ) : (
                      <ArrowRight size={17} />
                    )}
                  </a>
                ))}
              </div>
            </details>
          )}
          <a className="next" href={'#/project/' + c.id}>
            <span>
              <small>Apply this chapter</small>
              {projectTitles[c.id]}
            </span>
            <ArrowRight size={20} />
          </a>
        </section>
        <aside className="stack">
          <WorkshopLink chapter={c.id} />
          <div className="panel">
            <span className="label">
              <FlaskConical size={17} /> Lab bench
            </span>
            <h3>{labById.get(c.lab)?.title}</h3>
            <p>{labById.get(c.lab)?.question}</p>
            <a href={'#/lab/' + c.lab} className="text-link">
              Open lab <ArrowRight size={16} />
            </a>
          </div>
          <div className="panel">
            <span className="label">
              <Calculator size={17} /> Practice room
            </span>
            <h3>Try six calculations</h3>
            <p>Mix three skills from this chapter, or choose one to practise with new numbers.</p>
            <a className="text-link" href={'#/practice?chapter=' + c.id}>
              Practise this chapter <ArrowRight size={16} />
            </a>
          </div>
          <ReadingList chapter={c} />
          {refresh.length > 0 && (
            <section className="panel">
              <h3>Useful refreshers</h3>
              <div className="references">
                {refresh.map((l) => (
                  <a key={l.id} href={'#/lesson/' + l.id}>
                    {l.title} <ChevronRight size={16} />
                  </a>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  )
}
