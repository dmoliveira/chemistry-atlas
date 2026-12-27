import { exerciseTitles } from '../formulas/titles'
import { keywords } from '../content/keywords'
import { equations } from '../content/equations'
import { mathsTitles, mathsIds } from '../content/maths'
import { applications } from '../maths/links'
import { stages } from '../content/checkpoints'
import { topics, workshopInfo } from '../content/workshops'
import { glossary } from '../content/glossary'
import { plans } from '../content/plans'
import { projectTitles } from '../content/projectTitles'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronRight, Search, X } from 'lucide-react'
import { lessons, course } from '../content/catalogue'
import { labs } from '../content/labs'
import { elements, normalise } from '../content/elements'
import { films } from '../content/films'
import { titleFor } from './Common'
const index = [
  ...[
    'curriculum',
    'workshops',
    'checkpoints',
    'maths',
    'labs',
    'table',
    'community',
    'paths',
    'review',
    'practice',
    'projects',
    'films',
    'progress',
    'saved',
    'notes',
    'reference',
    'about',
  ].map((page) => [page, titleFor(page)!, 'Page', '']),
  ['reference/glossary', 'Glossary', 'Reference', 'Terms and definitions'],
  ['reference/formulas', 'Formulas & rules', 'Reference', 'Equations'],
  ['reference/constants', 'Constants & units', 'Reference', 'Conversions'],
  ['reference/sources', 'Further reading', 'Reference', 'Sources'],
  ...mathsIds.map((key) => ['maths/' + key, mathsTitles[key], 'Maths help', applications[key].join(' ')]),
  ...stages.map((s) => ['checkpoint/' + s.id, s.title, 'Checkpoint', s.scope]),
  ...topics.map((topic) => [
    'workshop/' + topic,
    workshopInfo[topic][0],
    'Workshop',
    course.find((c) => c.id === topic)!.title + ' predict explore apply',
  ]),
  ...course.map((c) => ['chapter/' + c.id, c.title, 'Chapter ' + c.index, c.description]),
  ...course.map((c) => ['project/' + c.id, projectTitles[c.id], 'Project', c.title]),
  ...topics.map((topic) => [
    'project/' + topic + '?debug=1',
    exerciseTitles[topic],
    'Debug a formula',
    projectTitles[topic] + ' calculation model test',
  ]),
  ...plans.map((p) => ['paths/' + p.id, p.title, 'Study plan', p.label + ' ' + p.description]),
  ...labs.map((l) => ['lab/' + l.id, l.title, l.mode + ' lab', l.question + ' ' + l.model]),
  ...lessons.map((l) => [
    'lesson/' + l.id,
    l.title,
    'Lesson ' + l.chapter.index + '.' + l.position,
    [l.ask, l.goal, keywords[l.id], equations[l.id], ...glossary[l.id]].join(' '),
  ]),
  ...lessons.map((l) => [
    'lesson/' + l.id + '?case=1',
    l.caseTitle,
    'Case study',
    l.title + ' ' + l.chapter.title,
  ]),
  ...lessons.map((l) => [
    'lesson/' + l.id + '?problem=1',
    l.problemTitle,
    'Problem',
    l.title + ' ' + l.chapter.title,
  ]),
  ...lessons.flatMap((l) =>
    l.furtherTitle
      ? [
          [
            'lesson/' + l.id + '?further=1',
            l.furtherTitle,
            'Further study',
            l.title + ' ' + l.chapter.title,
          ],
        ]
      : [],
  ),
  ...films.map((f) => ['film/' + f.id, f.title, 'Film', f.description]),
  ...elements.map((e) => ['element/' + e.symbol, e.name + ' · ' + e.symbol, 'Element ' + e.z, e.family]),
].map(([url, title, type, info]) => ({
  url,
  title,
  type,
  index: normalise(title + ' ' + type + ' ' + info),
  name: normalise(title),
}))
export default function Finder({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [q, set] = useState('')
  const [cursor, setCursor] = useState(0)
  const query = normalise(q)
  const pieces = query.split(/\s+/)
  const results = query
    ? index
        .filter((a) => pieces.every((w) => a.index.includes(w)))
        .sort((a, b) => {
          const rank = (s: string) =>
            s === query || s.endsWith('· ' + query)
              ? 0
              : s.startsWith(query)
                ? 1
                : s.includes(query)
                  ? 2
                  : 3
          return rank(a.name) - rank(b.name)
        })
        .slice(0, 50)
    : index.slice(0, 9)
  useEffect(() => {
    const node = dialog.current!
    node.showModal()
    node.querySelector('input')?.focus()
    return () => node.close()
  }, [])
  function move(e: KeyboardEvent) {
    if (!results.length) return
    if (e.key === 'Enter') {
      e.preventDefault()
      location.hash = '/' + results[cursor].url
      close()
    }
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault()
      const n = (cursor + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length
      setCursor(n)
      document.getElementById('option-' + n)?.scrollIntoView({ block: 'nearest' })
    }
  }
  return (
    <dialog
      className="finder"
      aria-label="Search Chemistry Atlas"
      ref={dialog}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="finder-panel">
        <header>
          <Search size={21} />
          <input
            aria-label="Search lessons, labs and elements"
            placeholder="Search lessons, labs, elements…"
            value={q}
            onKeyDown={move}
            onChange={(e) => {
              set(e.target.value)
              setCursor(0)
              dialog.current?.querySelector('.results')?.scrollTo(0, 0)
            }}
          />
          <button className="iconbutton" aria-label="Close search" onClick={close}>
            <X size={20} />
          </button>
        </header>
        <div className="results">
          <span className="label" role="status">
            {query ? results.length + (results.length === 50 ? '+' : '') + ' results' : 'Quick links'}
          </span>
          {results.map((r, i) => (
            <a
              key={r.url}
              id={'option-' + i}
              className={cursor === i ? 'current' : ''}
              href={'#/' + r.url}
              onClick={close}
            >
              <span>{r.title}</span>
              <small>{r.type}</small>
              <ChevronRight size={16} />
            </a>
          ))}
          {!results.length && <p>No results. Try “silicon”, “pH” or “density”.</p>}
        </div>
      </div>
    </dialog>
  )
}
