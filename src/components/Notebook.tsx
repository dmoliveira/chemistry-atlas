import { CoursePack } from './CoursePack'
import { mathsIds, examplesPerTopic } from '../content/maths'
import { checkpointSize, stages } from '../content/checkpoints'
import { topics, caseCount } from '../content/workshops'
import { planProgress } from '../study/itinerary'
import { loadReading } from '../content/load'
import { use, useEffect, useRef, useState, type ChangeEvent } from 'react'
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Download,
  FlaskConical,
  NotebookPen,
  RotateCcw,
  Upload,
} from 'lucide-react'
import { byId, course, lessons, serial } from '../content/catalogue'
import { labs } from '../content/labs'
import { mergeRecords, parseRecord, resume, retries, today, nextReview, add } from '../study/records'
import { useStudy } from '../study/Study'
import { Crumbs, Empty, Meter, Save, titleFor } from './Common'

import { download } from '../study/export'
export function StudyTabs({ active }: { active: string }) {
  return (
    <nav className="study-tabs" aria-label="My study tools">
      {['progress', 'saved', 'notes', 'review', 'practice'].map((p) => (
        <a key={p} aria-current={active === p ? 'page' : undefined} href={'#/' + p}>
          {titleFor(p)}
        </a>
      ))}
    </nav>
  )
}
function Backup() {
  const { data, update, notify } = useStudy()
  const [message, tell] = useState('')
  const file = useRef<HTMLInputElement>(null)
  async function restore(e: ChangeEvent<HTMLInputElement>) {
    const input = e.target.files?.[0]
    e.target.value = ''
    if (!input) return
    try {
      if (input.size > 12000000) throw Error()
      const backup = parseRecord(await input.text())
      if (
        !window.confirm(
          'Merge ' +
            backup.done.length +
            ' completed lessons, ' +
            backup.saved.length +
            ' bookmarks, ' +
            backup.cases.length +
            ' workshop cases, ' +
            Object.keys(backup.investigations).length +
            ' lesson cases, ' +
            backup.further.length +
            ' further studies, ' +
            Object.keys(backup.skills).length +
            ' checkpoint skills, ' +
            backup.maths.length +
            ' maths problems, ' +
            backup.debugged.length +
            ' formula exercises and ' +
            Object.keys(backup.notes).length +
            ' notes with this browser? Existing progress and notes will be kept.',
        )
      )
        return
      update((d) => mergeRecords(d, backup))
      tell('Backup merged. Your study record has been updated.')
      notify('Backup merged')
    } catch {
      tell('Could not merge this file. Check the format and note lengths. Your record is unchanged.')
    }
  }
  return (
    <div className="panel">
      <h3>Take your progress with you</h3>
      <p>
        Your record lives in this browser. Clearing site data or changing browsers can remove access.
        Export a backup to keep your work or move to another device.
      </p>
      <div className="actions">
        <button
          className="btn compact"
          onClick={() =>
            download(
              JSON.stringify(data, null, 2),
              'chemistry-atlas-' + today() + '.json',
              'application/json',
            )
          }
        >
          <Download size={17} />
          Export backup
        </button>
        <button className="btn secondary compact" onClick={() => file.current?.click()}>
          <Upload size={17} />
          Import backup
        </button>
        <input
          type="file"
          ref={file}
          aria-label="Choose a Chemistry Atlas backup"
          hidden
          accept=".json,application/json"
          onChange={restore}
        />
      </div>
      <p role="status">{message}</p>
      <small>
        Keep your JSON file private. It includes your notes and study history. Imports merge records on
        this device.
      </small>
    </div>
  )
}
// Update at the next review deadline, including after returning from sleep.
// Avoid polling and the signed 32-bit timer limit for very distant cards.
function useReviewTime(reviews: ReturnType<typeof parseRecord>['reviews']) {
  const [now, time] = useState(Date.now)
  const next = Object.values(reviews)
    .map((r) => r.due)
    .filter((due) => due > now)
    .sort((a, b) => a - b)[0]
  useEffect(() => {
    const refresh = () => time(Date.now())
    const timer =
      next === undefined
        ? undefined
        : setTimeout(refresh, Math.max(1, Math.min(next - Date.now() + 1, 2147483646)))
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [next, now])
  return now
}

function Progress() {
  const { data } = useStudy()
  const next = resume(data)
  const studies = lessons.filter((l) => l.furtherTitle)
  const nextStudy =
    studies.find((l) => data.done.includes(l.id) && !data.further.includes(l.id)) ??
    studies.find((l) => !data.further.includes(l.id))
  const nextCase =
    lessons.find((l) => data.investigations[l.id] === 1) ??
    lessons.find((l) => data.done.includes(l.id) && !data.investigations[l.id]) ??
    lessons.find((l) => !data.investigations[l.id])
  const route = planProgress(data)
  const planStep = route?.next
  const chapter = planStep
    ? planStep.project
      ? course.find((c) => c.id === planStep.id)!
      : byId.get(planStep.id)!.chapter
    : next.chapter
  const now = useReviewTime(data.reviews)
  const due = Object.values(data.reviews).filter((r) => r.due <= now).length
  const retry = retries(data).length
  const all = data.done.length === lessons.length
  return (
    <>
      <div className="study-banner">
        {route ? (
          <div>
            <span className="label">
              {route.plan.label} · {route.complete} of {route.plan.steps.length} steps complete
            </span>
            <h2>{planStep ? titleFor(planStep.page) : route.plan.title}</h2>
            <p>
              {planStep
                ? (planStep.project ? 'Project · ' : 'Lesson · ') + planStep.block.title
                : 'All lessons and projects in this plan are complete.'}
            </p>
            <div className="actions">
              {planStep && (
                <a className="btn" href={'#/' + planStep.page}>
                  Continue plan <ArrowRight size={17} />
                </a>
              )}
              <a className="text-link" href={'#/paths/' + route.plan.id}>
                View study plan <ArrowRight size={16} />
              </a>
            </div>
          </div>
        ) : (
          <div>
            <span className="label">
              {all
                ? 'All lessons complete'
                : data.last
                  ? 'Pick up where you left off'
                  : 'Your first lesson'}
            </span>
            <h2>{next.title}</h2>
            <p>
              {next.chapter.title} · Lesson {next.position}
            </p>
            <a className="btn" href={'#/lesson/' + next.id}>
              {all ? 'Revisit lesson' : data.last ? 'Continue learning' : 'Start learning'}{' '}
              <ArrowRight size={17} />
            </a>
          </div>
        )}
        <img width="290" height="193" src={chapter.art} alt="" />
      </div>
      <div className="summary-grid">
        {[
          [data.done.length, lessons.length, 'Lessons completed', BookOpen],
          [data.checks.length, lessons.length * 2, 'Quick checks solved', CheckCircle2],
          [data.visited.length, labs.length, 'Labs explored', FlaskConical],
          [data.tasks.length, course.length * 4, 'Project tasks', NotebookPen],
        ].map((row) => {
          const [n, total, label, Icon] = row as [number, number, string, typeof BookOpen]
          return (
            <div className="panel" key={label}>
              <Icon size={21} />
              <strong>
                {n} <small>/ {total}</small>
              </strong>
              {label}
              <Meter n={n} total={total} name={label} />
            </div>
          )
        })}
      </div>
      {retry > 0 && (
        <a className="retry-link" href="#/practice?retry=1">
          <RotateCcw size={20} />
          <span className="grow">
            <strong>
              Retry {retry} {retry === 1 ? 'question' : 'questions'}
            </strong>
            <small>Check what you can now solve without help, up to six questions at a time.</small>
          </span>
          <ArrowRight size={19} />
        </a>
      )}
      <div className="split">
        <section>
          <h2>By chapter</h2>
          {course.map((c) => (
            <a key={c.id} href={'#/chapter/' + c.id} className="chapter-progress">
              <span>{serial(c.index)}</span>
              <strong>{c.title}</strong>
              <small>
                {c.lessons.filter((l) => data.done.includes(l.id)).length} / {c.lessons.length}
              </small>
              <ArrowRight size={17} />
            </a>
          ))}
        </section>
        <aside className="stack">
          <div className="panel">
            <div className="label">
              <RotateCcw size={16} /> Spaced review
            </div>
            <h3>{due ? due + ' due now' : 'Keep ideas fresh'}</h3>
            <p>Recall a concept, check your explanation and plan the next review.</p>
            <a className="text-link" href="#/review">
              Review cards <ArrowRight size={15} />
            </a>
          </div>
          <div className="panel">
            <div className="label">Guided workshops</div>
            <h3>
              {data.cases.length} of {topics.length * caseCount} cases
            </h3>
            <p>{data.independentCases.length} applications solved independently.</p>
            <a href="#/workshops" className="text-link">
              Explore workshops <ArrowRight size={16} />
            </a>
          </div>
          <div className="panel">
            <h3>My library</h3>
            <div className="references">
              <a href="#/saved">
                <Bookmark size={17} />
                Bookmarks <span>{data.saved.length}</span>
              </a>
              <a href="#/notes">
                <NotebookPen size={17} />
                Notes <span>{Object.keys(data.notes).length}</span>
              </a>
              <a href="#/checkpoints">
                Checkpoints
                <span>
                  {Object.values(data.skills).filter((s) => s.result === 'independent').length} /{' '}
                  {stages.length * checkpointSize} skills
                </span>
              </a>
              <a href={nextCase ? '#/lesson/' + nextCase.id + '?case=1' : '#/curriculum'}>
                Lesson cases
                <span>
                  {Object.values(data.investigations).filter((step) => step === 2).length} /{' '}
                  {lessons.length} solved
                </span>
              </a>
              <a href={nextStudy ? '#/lesson/' + nextStudy.id + '?further=1' : '#/curriculum'}>
                Further study
                <span>
                  {data.further.length} / {studies.length} solved
                </span>
              </a>
              <a href="#/maths">
                Maths help{' '}
                <span>
                  {data.maths.length} / {mathsIds.length * examplesPerTopic} solved
                </span>
              </a>
              <a href="#/projects">
                Projects
                <span>
                  {data.debugged.length} / {course.length} formulas passed
                </span>
              </a>
            </div>
            <small>
              {data.days.length} study {data.days.length === 1 ? 'day' : 'days'} recorded. Open a lesson,
              visit a lab or solve a question to log a day.
            </small>
          </div>
          <Backup />
          <CoursePack />
        </aside>
      </div>
    </>
  )
}
export function Notebook({ page }: { page: 'progress' | 'notes' | 'saved' }) {
  const { data, update } = useStudy()
  const [query, find] = useState('')
  const notes = page === 'notes'
  const keys = notes ? Object.keys(data.notes) : data.saved
  const results = keys.filter((k) =>
    [titleFor(k), notes ? data.notes[k] : '', k].join(' ').toLowerCase().includes(query.toLowerCase()),
  )
  const md = keys
    .map(
      (k) =>
        '## ' + titleFor(k) + '\n\n' + new URL('#/' + k, location.href).href + '\n\n' + data.notes[k],
    )
    .join('\n\n')
  return (
    <div className="inner page study-page">
      <Crumbs items={[[titleFor(page)!]]} />
      <h1>{titleFor(page)}</h1>
      <StudyTabs active={page} />
      {page === 'progress' ? (
        <Progress />
      ) : !keys.length ? (
        <Empty title={notes ? 'A place for your observations' : 'Save something for later'}>
          <p>
            {notes
              ? 'Write a note in a lesson, workshop, checkpoint, maths topic, project, film or lab. It will appear here automatically.'
              : 'Choose the bookmark icon on a lesson, lab, workshop or other study page to find it here.'}
          </p>
          <a href="#/curriculum" className="text-link">
            Browse the curriculum <ArrowRight size={16} />
          </a>
        </Empty>
      ) : (
        <>
          <div className="title-row">
            <input
              type="search"
              aria-label={'Filter ' + titleFor(page)}
              placeholder={notes ? 'Find a note…' : 'Find a bookmark…'}
              value={query}
              onChange={(e) => find(e.target.value)}
            />
            {notes && (
              <button
                className="btn secondary compact"
                onClick={() =>
                  download(
                    '# My chemistry notes\n\n' + md,
                    'chemistry-notes-' + today() + '.md',
                    'text/markdown',
                  )
                }
              >
                <Download size={17} /> Export notes
              </button>
            )}
          </div>
          {!results.length && <p>No matches. Try a different search.</p>}
          {results
            .slice()
            .reverse()
            .map((k) => (
              <article className="library-row" key={k}>
                <div className="grow">
                  <span className="label">{k.split('/')[0]}</span>
                  <h3>
                    <a href={'#/' + k}>
                      {titleFor(k)} <ArrowRight size={18} />
                    </a>
                  </h3>
                  {notes && (
                    <>
                      <p>{data.notes[k]}</p>
                      <div className="actions">
                        <a href={'#/' + k} className="text-link">
                          Open & edit
                        </a>
                        <button
                          className="text-link"
                          onClick={() => {
                            if (window.confirm('Delete this note? This cannot be undone.'))
                              update((d) => {
                                const next = { ...d.notes }
                                delete next[k]
                                return { ...d, notes: next }
                              })
                          }}
                        >
                          Delete note
                        </button>
                      </div>
                    </>
                  )}
                </div>
                <Save item={k} />
              </article>
            ))}
        </>
      )}
    </div>
  )
}
function RecallText({ id, side }: { id: string; side: 0 | 1 }) {
  return use(loadReading(id)).recall[side]
}

export function Review() {
  const { data, update } = useStudy()
  const [revealed, set] = useState('')
  const now = useReviewTime(data.reviews)
  const pending = Object.entries(data.reviews).sort((a, b) => a[1].due - b[1].due)
  const due = pending.filter(([, r]) => r.due <= now)
  const [id, previous] = due[0] ?? []
  const current = byId.get(id)
  function grade(remembered: boolean) {
    update((d) => ({
      ...d,
      days: add(d.days, today()),
      reviews: { ...d.reviews, [id]: nextReview(previous, remembered) },
    }))
    set('')
  }
  return (
    <div className="inner page study-page">
      <Crumbs items={[['My progress', 'progress'], ['Review']]} />
      <h1>Spaced review</h1>
      <StudyTabs active="review" />
      {current ? (
        <section className="panel review-card">
          <div className="title-row">
            <span className="label">{current.chapter.title}</span>
            <small>{due.length} due now</small>
          </div>
          <h2>
            <RecallText id={id} side={0} />
          </h2>
          {revealed === id ? (
            <>
              <p aria-live="polite">
                <RecallText id={id} side={1} />
              </p>
              <div className="actions">
                <button className="btn secondary" onClick={() => grade(false)}>
                  Again · 10 min
                </button>
                <button className="btn" onClick={() => grade(true)}>
                  Got it · {Math.round((nextReview(previous, true, now).due - now) / 86400000)}d
                </button>
              </div>
            </>
          ) : (
            <button className="btn" onClick={() => set(id)}>
              Show answer
            </button>
          )}
          <a className="text-link" href={'#/lesson/' + id}>
            Revisit this lesson <ArrowRight size={16} />
          </a>
        </section>
      ) : (
        <Empty title={pending.length ? 'You’re caught up' : 'Complete a lesson to start reviewing'}>
          <p>
            {pending.length
              ? 'Next card due ' + new Date(pending[0][1].due).toLocaleString() + '.'
              : 'Each lesson you mark complete adds a question. Recall the answer before turning the card over.'}
          </p>
          <div className="actions">
            <a href="#/practice" className="text-link">
              Open practice room <ArrowRight size={16} />
            </a>
          </div>
        </Empty>
      )}
      <p className="fine">
        Review intervals grow from one day to one year with each successful recall. Choose “Again” to
        restart a card and bring it back in ten minutes. Due dates use this device’s clock.
      </p>
    </div>
  )
}
