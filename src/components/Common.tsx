import { mathsTitles, isMaths } from '../content/maths'
import { stages } from '../content/checkpoints'
import { isTopic, workshopInfo } from '../content/workshops'
import { projectTitles } from '../content/projectTitles'
import { useState, type ReactNode } from 'react'
import {
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  NotebookPen,
  Printer,
} from 'lucide-react'
import { useStudy } from '../study/Study'
import { toggle } from '../study/records'
import { byId, course, lessons, type Entry } from '../content/catalogue'
import { bySymbol } from '../content/elements'
import { labById } from '../content/labs'
import { films } from '../content/films'
import { sources, type Chapter } from '../content/chapters'

export function titleFor(key: string) {
  const [k, id] = key.split('/')
  if (k === 'workshop' && id) {
    const [topic, query] = id.split('?')
    if (isTopic(topic)) return workshopInfo[topic][0] + (query ? ' · Case ' + query.slice(5) : '')
  }
  const chapter = course.find((c) => c.id === id)
  const e = bySymbol.get(id)
  if (k === 'maths' && id) return isMaths(id) ? mathsTitles[id] : undefined
  if (k === 'checkpoint') {
    const stage = stages.find((s) => s.id === id?.split('?')[0])
    return stage && stage.title + ' · Checkpoint'
  }
  if (k === 'lesson') return byId.get(id)?.title
  if (k === 'chapter') return chapter?.title
  if (k === 'project' && chapter) return projectTitles[chapter.id]
  if (k === 'lab') return labById.get(id)?.title
  if (k === 'element' && e) return e.name + ' (' + e.symbol + ')'
  if (k === 'film') return films.find((f) => f.id === id)?.title
  if (k in Object.prototype) return undefined
  return (
    {
      home: 'Overview',
      curriculum: 'Curriculum',
      labs: 'Interactive labs',
      table: 'Periodic table',
      progress: 'My progress',
      saved: 'Bookmarks',
      notes: 'Notes',
      community: 'Community',
      review: 'Review',
      about: 'About',
      films: 'One-minute films',
      projects: 'Projects',
      practice: 'Practice',
      workshops: 'Guided workshops',
      maths: 'Maths for chemistry',
      checkpoints: 'Find your starting point',
      paths: 'Study plans',
      reference: 'Reference library',
    } as Record<string, string>
  )[k]
}
export function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <a href="#/">Home</a>
      {items.map(([text, target], i) => (
        <span key={i}>
          <ChevronRight size={15} />
          {target ? <a href={'#/' + target}>{text}</a> : text}
        </span>
      ))}
    </nav>
  )
}
export function Save({ item, full = false }: { item: string; full?: boolean }) {
  const { data, update, notify } = useStudy()
  const yes = data.saved.includes(item)
  const label =
    (full
      ? yes
        ? 'Saved · Remove bookmark for '
        : 'Save bookmark for '
      : yes
        ? 'Remove bookmark for '
        : 'Bookmark ') + (titleFor(item) ?? item)
  return (
    <button
      title={label}
      className={'iconbutton save ' + (yes ? 'is-saved' : '') + (full ? ' full' : '')}
      aria-label={label}
      aria-pressed={yes}
      onClick={() => {
        update((d) => ({ ...d, saved: toggle(d.saved, item) }))
        notify(yes ? 'Bookmark removed' : 'Saved to bookmarks')
      }}
    >
      <Bookmark fill={yes ? 'currentColor' : 'none'} size={19} />
      {full && <span>{yes ? 'Saved' : 'Save'}</span>}
    </button>
  )
}
export function Share({ print = false }: { print?: boolean }) {
  const { notify } = useStudy()
  return (
    <>
      {print && (
        <button
          className="iconbutton"
          aria-label="Print page"
          title="Print page"
          onClick={() => window.print()}
        >
          <Printer size={19} />
        </button>
      )}
      <button
        className="iconbutton"
        aria-label="Copy page link"
        title="Copy page link"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(location.href)
            notify('Page link copied')
          } catch {
            window.prompt('Copy this link', location.href)
          }
        }}
      >
        <Copy size={18} />
      </button>
    </>
  )
}
export function Note({ item, label = 'My notes' }: { item: string; label?: string }) {
  const { data, update, stored } = useStudy()
  const value = data.notes[item] ?? ''
  return (
    <div className="note">
      <label htmlFor={'note-' + item}>
        <NotebookPen size={19} />
        {label}
      </label>
      <textarea
        id={'note-' + item}
        rows={4}
        maxLength={8000}
        placeholder="Write a prediction, observation or question…"
        value={value}
        onChange={(e) => {
          const text = e.target.value
          update((d) => {
            const notes = { ...d.notes }
            if (text) notes[item] = text
            else delete notes[item]
            return { ...d, notes }
          })
        }}
      />
      <small>
        {stored ? 'Saved automatically in this browser.' : 'Kept for this session.'}{' '}
        <a href="#/notes">View notebook</a>
      </small>
    </div>
  )
}
export function Meter({
  n,
  total,
  name = 'Lessons completed',
}: {
  n: number
  total: number
  name?: string
}) {
  return (
    <progress aria-label={name} value={n} max={total}>
      {n} / {total}
    </progress>
  )
}
export function LessonLink({
  lesson,
  number,
  detail = false,
}: {
  lesson: Entry
  number?: number
  detail?: boolean
}) {
  const { data } = useStudy()
  const done = data.done.includes(lesson.id)
  const caseStep = data.investigations[lesson.id]
  return (
    <div className="item-row">
      <a href={'#/lesson/' + lesson.id}>
        <span className={'medallion ' + (done ? 'complete' : '')}>
          {done ? (
            <Check size={17} aria-label="Completed" />
          ) : (
            String(number ?? lesson.position).padStart(2, '0')
          )}
        </span>
        <span className="grow">
          {detail && <small>{lesson.chapter.title}</small>}
          <strong>{lesson.title}</strong>
          {detail && lesson.goal && <small>{lesson.goal}</small>}
          {!detail && <small>{lesson.ask}</small>}
          {caseStep && (
            <small className="case-status">
              {caseStep === 2 ? 'Case solved' : 'Case · 1 of 2 tasks solved'}
            </small>
          )}
        </span>
      </a>
      <Save item={'lesson/' + lesson.id} />
    </div>
  )
}
export function ReadingList({ chapter }: { chapter: Chapter }) {
  return (
    <div className="references">
      <h3>Further reading</h3>
      <p>{chapter.reading}</p>
      {chapter.refs.map((r) => (
        <a key={r} href={sources[r][1]} target="_blank" rel="noreferrer">
          {sources[r][0]} <ExternalLink size={14} />
        </a>
      ))}
    </div>
  )
}
export function Empty({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      {children}
    </div>
  )
}
export function Next({ lesson }: { lesson: Entry }) {
  const next = lessons[lessons.findIndex((l) => l.id === lesson.id) + 1]
  return (
    <a className="next" href={next ? '#/lesson/' + next.id : '#/projects'}>
      <span>
        <small>{next ? 'Next lesson' : 'Continue with a project'}</small>
        {next?.title ?? 'Engineering projects'}
      </span>
      <ArrowRight size={24} />
    </a>
  )
}
export function Hint({ children }: { children: ReactNode }) {
  const [open, toggle] = useState(false)
  return (
    <div>
      <button className="text-link" aria-expanded={open} onClick={() => toggle(!open)}>
        {open ? 'Hide' : 'Show'} explanation
      </button>
      {open && <p>{children}</p>}
    </div>
  )
}
