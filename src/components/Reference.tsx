import { useState } from 'react'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { lessons, course, serial } from '../content/course'
import { glossary } from '../content/glossary'
import { sources } from '../content/chapters'
import { normalise } from '../content/elements'
import { Crumbs, Empty, Save, Share } from './Common'
import './reference.css'

const constants = [
  [
    'Avogadro constant',
    'N_A = 6.022 140 76 × 10²³ mol⁻¹',
    'Convert an amount of substance to an entity count.',
  ],
  [
    'Elementary charge',
    'e = 1.602 176 634 × 10⁻¹⁹ C',
    'The electron has charge −e. One electronvolt is e times one volt.',
  ],
  ['Planck constant', 'h = 6.626 070 15 × 10⁻³⁴ J s', 'Connect photon frequency and energy.'],
  ['Speed of light in vacuum', 'c = 299 792 458 m/s', 'Convert vacuum wavelength to frequency.'],
  ['Boltzmann constant', 'kB = 1.380 649 × 10⁻²³ J/K', 'Set the thermal energy scale for one particle.'],
  [
    'Molar gas constant',
    'R ≈ 8.314 46 J/(mol K)',
    'Also 8.314 46 kPa L/(mol K). Check pressure and volume units together.',
  ],
  ['Faraday constant', 'F ≈ 96 485.3 C/mol', 'Connect charge with the amount of electrons transferred.'],
  [
    'Electron mass',
    'mₑ ≈ 9.109 38 × 10⁻³¹ kg',
    'Use SI length and mass in the particle-in-a-box equation.',
  ],
  [
    'Absolute temperature',
    'T / K = t / °C + 273.15',
    'A temperature interval of one kelvin has the same size as one Celsius degree.',
  ],
  [
    'Energy and charge',
    '1 Wh = 3,600 J     ·     1 Ah = 3,600 C',
    'A watt-hour measures energy. An ampere-hour measures charge.',
  ],
  [
    'Volume',
    '1 L = 10⁻³ m³     ·     1 mL = 1 cm³',
    'A cubic centimetre is one millionth of a cubic metre.',
  ],
  [
    'Pressure',
    '1 atm = 101,325 Pa     ·     1 bar = 100,000 Pa',
    'Use absolute pressure in gas equations.',
  ],
]
const views = [
  ['glossary', 'Glossary'],
  ['formulas', 'Formulas & rules'],
  ['constants', 'Constants & units'],
  ['sources', 'Further reading'],
]
const definitions = lessons
  .slice()
  .sort((a, b) => glossary[a.id][0].localeCompare(glossary[b.id][0], 'en'))
export default function Reference({ id = 'glossary' }: { id?: string }) {
  const [query, find] = useState('')
  const [chapter, filter] = useState('')
  const rules = id === 'formulas',
    catalogue = id === 'glossary' || rules
  const terms = normalise(query).split(/\s+/)
  const match = (s: string) => terms.every((t) => normalise(s).includes(t))
  const filtered = (rules ? lessons : definitions).filter(
    (l) =>
      (!chapter || chapter === l.chapter.id) &&
      match([l.title, l.chapter.title, ...glossary[l.id], l.rule].join(' ')),
  )
  const entries = constants.filter((row) => match(row.join(' ')))
  const refs = Object.entries(sources)
    .map(([key, link]) => ({ link, chapters: course.filter((c) => c.refs.some((r) => r === key)) }))
    .filter((s) => match([s.link[0], ...s.chapters.map((c) => c.title)].join(' ')))
  const count = catalogue ? filtered.length : id === 'constants' ? entries.length : refs.length
  return (
    <div className="inner page reference-page">
      <Crumbs items={[['Reference library']]} />
      <div className="page-title">
        <h1>Reference library</h1>
        <p>
          Look up a term or equation, then use the linked lesson to check its assumptions and try a worked
          example.
        </p>
      </div>
      <nav className="study-tabs" aria-label="Reference sections">
        {views.map(([key, label]) => (
          <a key={key} href={'#/reference/' + key} aria-current={key === id ? 'page' : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <div className="reference-filter">
        <label className="field grow">
          Search this section
          <input
            type="search"
            value={query}
            onChange={(e) => find(e.target.value)}
            placeholder="Search terms, symbols or topics…"
          />
        </label>
        {catalogue && (
          <label className="field">
            Chapter
            <select value={chapter} onChange={(e) => filter(e.target.value)}>
              <option value="">All chapters</option>
              {course.map((c) => (
                <option value={c.id} key={c.id}>
                  {serial(c.index)} · {c.title}
                </option>
              ))}
            </select>
          </label>
        )}
        <small role="status">
          {count} {count === 1 ? 'entry' : 'entries'}
        </small>
        <Share print />
      </div>
      {id === 'constants' && (
        <p>
          Values marked ≈ are rounded. Consult the{' '}
          <a href={sources.constants[1]}>NIST constants tables</a> for current values and uncertainties.
        </p>
      )}
      {!count && (
        <Empty title="No results in this section">
          <button
            className="text-link"
            onClick={() => {
              find('')
              filter('')
            }}
          >
            Clear filters
          </button>
        </Empty>
      )}
      {catalogue && (
        <div className="reference-grid">
          {filtered.map((l) => {
            const [term, desc] = glossary[l.id]
            return (
              <article key={l.id}>
                <div className="title-row">
                  <span className="label">
                    {serial(l.chapter.index)}.{serial(l.position)} · {l.chapter.title}
                  </span>
                  <Save item={'lesson/' + l.id} />
                </div>
                <h2>{rules ? l.title : term}</h2>
                {rules ? <div className="equation">{l.rule}</div> : <p>{desc}</p>}
                <a className="text-link" href={'#/lesson/' + l.id}>
                  {rules ? 'See the worked example' : l.title}
                  <ArrowRight size={15} />
                </a>
              </article>
            )
          })}
        </div>
      )}
      {id === 'constants' && (
        <div className="reference-grid">
          {entries.map(([name, val, desc]) => (
            <article key={name}>
              <h2>{name}</h2>
              <div className="equation">{val}</div>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      )}
      {id === 'sources' && (
        <div className="reference-grid">
          {refs.map(({ link, chapters }) => (
            <article key={link[1]}>
              <h2>
                <a target="_blank" rel="noreferrer" href={link[1]}>
                  {link[0]} <ExternalLink size={17} />
                </a>
              </h2>
              <div className="reading-tags">
                {chapters.map((c) => (
                  <a key={c.id} href={'#/chapter/' + c.id}>
                    {c.title}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
