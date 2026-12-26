import { useState, type CSSProperties, type KeyboardEvent } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, LayoutGrid, List } from 'lucide-react'
import { elements, type ElementDatum, bySymbol, normalise, familyList } from '../content/elements'
import { sources } from '../content/chapters'
import { byId } from '../content/course'
import { Crumbs, LessonLink, Note, Save, Share } from './Common'
import './elements.css'

const colours = [
  '#ffdabf',
  '#ffe8ae',
  '#dae9f5',
  '#e5e2f2',
  '#cde9da',
  '#f6d9d4',
  '#d0ebe9',
  '#e9dcf0',
  '#dae7c4',
  '#f0dacb',
]
const familyColour = (family: string) => colours[familyList.indexOf(family)]
const layers = {
  family: 'Element families',
  attraction: 'Electronegativity · Pauling',
  ionisation: 'First ionisation energy · eV',
  mass: 'Atomic weight',
}
type Layer = keyof typeof layers
function tileColour(e: ElementDatum, layer: Layer) {
  if (layer === 'family') return familyColour(e.family)
  const n = e[layer]
  if (!n || !Number.isFinite(n)) return '#f1f0e9'
  const t = Math.min(1, n / { mass: 240, ionisation: 24.6, attraction: 4 }[layer])
  return 'hsl(' + (202 - 185 * t) + ' 64% ' + (94 - 21 * t) + '%)'
}
function formatValue(e: ElementDatum, layer: Layer) {
  return layer === 'family' ? e.name : layer === 'mass' ? e.weight.split(' ')[0] : String(e[layer] ?? '—')
}
const elementPath = (e: ElementDatum) => '#/element/' + e.symbol

function elementMatches(e: ElementDatum, text: string) {
  const q = normalise(text)
  return !q || String(e.z) === q || normalise(e.symbol) === q || normalise(e.name).includes(q)
}
function stepFocus(event: KeyboardEvent<HTMLAnchorElement>, e: ElementDatum, results: ElementDatum[]) {
  const row = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0
  const col = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
  if (!row && !col && event.key !== 'Home' && event.key !== 'End') return
  event.preventDefault()
  const nearby = results.filter((x) =>
    row
      ? x.column === e.column && row * (x.row - e.row) > 0
      : x.row === e.row && col * (x.column - e.column) > 0,
  )
  const closest = nearby.sort((a, b) => (row ? row * (a.row - b.row) : col * (a.column - b.column)))[0]
  const target = event.key === 'Home' ? results[0] : event.key === 'End' ? results.at(-1) : closest
  if (target) document.getElementById('pt-' + target.symbol)?.focus()
}
function Attribution() {
  return (
    <div className="element-key">
      <p>
        Standard atomic weights come from <a href={sources.weights[1]}>CIAAW’s 2024 abridged table</a>.
        Electron configurations, electronegativities and first ionisation energies use the{' '}
        <a href="https://pubchem.ncbi.nlm.nih.gov/periodic-table/">PubChem periodic table</a> with{' '}
        <a href="https://physics.nist.gov/cgi-bin/Elements/elInfo.pl?context=noframes&element=103">
          NIST values for lawrencium
        </a>
        . A dash marks an unlisted value. Configurations beyond lawrencium are shown as estimates.
      </p>
      <p>
        Families are one teaching convention. Classifications near boundaries can vary. The detached rows
        continue periods 6 and 7. We leave group placement open for those two series.
      </p>
    </div>
  )
}
function Table() {
  const [query, find] = useState('')
  const [family, filter] = useState('')
  const [layer, paint] = useState<Layer>('family')
  const [list, view] = useState(() => window.matchMedia('(max-width: 730px)').matches)
  const [peek, highlight] = useState<ElementDatum>(elements[13])
  const results = elements.filter((e) => (!family || family === e.family) && elementMatches(e, query))
  const current = results.includes(peek) ? peek : results[0]
  const exact = results.find((e) => e.symbol.toLowerCase() === normalise(query) || e.z === Number(query))
  const focus = exact ?? current
  return (
    <div className="page inner">
      <Crumbs items={[['Periodic table']]} />
      <div className="page-title">
        <h1>Periodic table</h1>
        <p>
          Explore 118 elements. Choose a property to see how it changes across a row, or open an element
          to compare two atoms.
        </p>
      </div>
      <div className="table-controls">
        <label className="field">
          Find an element
          <input
            type="search"
            value={query}
            onChange={(e) => find(e.target.value)}
            placeholder="Name, symbol or atomic number"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (exact || results.length === 1))
                location.hash = elementPath(exact ?? results[0])
            }}
          />
        </label>
        <label className="field">
          Colour by
          <select value={layer} onChange={(e) => paint(e.target.value as Layer)}>
            {Object.entries(layers).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <div className="switcher" role="group" aria-label="View">
          <button aria-pressed={!list} onClick={() => view(false)}>
            <LayoutGrid size={16} />
            Table
          </button>
          <button aria-pressed={list} onClick={() => view(true)}>
            <List size={17} />
            List
          </button>
        </div>
      </div>
      <div className="family-filter" role="group" aria-label="Filter by family">
        {familyList.map((f) => (
          <button key={f} aria-pressed={family === f} onClick={() => filter(family === f ? '' : f)}>
            <i style={{ background: familyColour(f) }} />
            {f}
          </button>
        ))}
      </div>
      <div className="table-meta">
        <span role="status">
          {results.length} of 118 {family ? '· ' + family : ''}
        </span>
        {(query || family) && (
          <button
            className="text-link"
            onClick={() => {
              filter('')
              find('')
            }}
          >
            Clear filters
          </button>
        )}
        {layer !== 'family' && (
          <span className="heat-key">
            Low <i /> High · Grey indicates no value
          </span>
        )}
      </div>
      {!current ? (
        <div className="empty">
          No elements match. Clear the family filter or try a different spelling.
        </div>
      ) : list ? (
        <div className="element-list">
          {results.map((e) => (
            <a key={e.symbol} href={elementPath(e)}>
              <span style={{ background: tileColour(e, layer) }}>
                <small>{e.z}</small>
                {e.symbol}
              </span>
              <div className="grow">
                <strong>{e.name}</strong>
                <small>
                  {layer === 'family'
                    ? e.family
                    : formatValue(e, layer) + (layer === 'ionisation' ? ' eV' : '')}
                </small>
              </div>
              <ArrowRight size={16} />
            </a>
          ))}
        </div>
      ) : (
        <>
          <p className="narrow-guide">Scroll across the table to reach all 18 groups.</p>
          <div className="grid-scroll" role="region" aria-label="Periodic table, groups 1 to 18">
            <div className="element-grid">
              {Array.from({ length: 18 }, (_, i) => (
                <small className="group-no" key={i}>
                  {i + 1}
                </small>
              ))}
              <div className="element-peek" aria-hidden="true">
                <span style={{ background: familyColour(current.family) }}>{current.symbol}</span>
                <div>
                  <strong>{current.name}</strong>
                  <small>
                    № {current.z} · {current.family} · Period {current.period}
                  </small>
                  <small>
                    {layer === 'family'
                      ? 'Atomic weight · ' + current.weight
                      : layers[layer] + ' · ' + formatValue(current, layer)}
                  </small>
                </div>
              </div>
              {[6, 7].map((n, i) => (
                <span className="gap-no" key={n} style={{ gridColumn: 3, gridRow: n + 1 }}>
                  {i ? '89–103' : '57–71'}
                </span>
              ))}
              {elements.map((e) => {
                const style: CSSProperties = {
                  gridColumn: e.column,
                  gridRow: e.row + 1 + (e.row > 7 ? 1 : 0),
                }
                return results.includes(e) ? (
                  <a
                    key={e.symbol}
                    id={'pt-' + e.symbol}
                    href={elementPath(e)}
                    style={{ ...style, background: tileColour(e, layer) }}
                    className="element-tile"
                    aria-label={[
                      e.z,
                      e.symbol,
                      e.name,
                      e.family,
                      layer === 'family' ? '' : layers[layer] + ' ' + formatValue(e, layer),
                    ].join(' ')}
                    title={e.name + ' · ' + e.family}
                    tabIndex={e === focus ? 0 : -1}
                    onMouseEnter={() => highlight(e)}
                    onFocus={() => highlight(e)}
                    onKeyDown={(event) => stepFocus(event, e, results)}
                  >
                    <small>{e.z}</small>
                    <b>{e.symbol}</b>
                    <span>{layer === 'family' ? e.weight.split(' ')[0] : formatValue(e, layer)}</span>
                  </a>
                ) : (
                  <i className="element-blank" style={style} key={e.symbol} />
                )
              })}
            </div>
          </div>
          <small>
            Use arrow keys to move along rows and columns. Home and End jump to the first and last match.
            Select List for a linear reading order.
          </small>
        </>
      )}
      <Attribution />
      <div className="actions">
        <a className="btn" href="#/lesson/periodicity">
          Explore periodic trends <ArrowRight size={17} />
        </a>
        <a className="text-link" href="#/lab/mass">
          Calculate molar mass <ArrowRight size={16} />
        </a>
      </div>
    </div>
  )
}
function Configuration({ e }: { e: ElementDatum }) {
  return (
    <>
      {e.configuration.split(' ').map((part) => (
        <span key={part}>
          {part.slice(0, 2)}
          {part.startsWith('[') ? part.slice(2) : <sup>{part.slice(2)}</sup>}{' '}
        </span>
      ))}
      {e.z > 103 && ' (estimate)'}
    </>
  )
}
function Detail({ element: e }: { element: ElementDatum }) {
  const left = elements[e.z - 2],
    right = elements[e.z]
  const [symbol, select] = useState(e.z === 14 ? 'C' : 'Si')
  const other = bySymbol.get(symbol)!
  const values = [
    ['Atomic number', (a: ElementDatum) => a.z],
    ['Family', (a: ElementDatum) => a.family],
    ['Group', (a: ElementDatum) => a.group ?? 'Detached series'],
    ['Period', (a: ElementDatum) => a.period],
    ['Standard atomic weight', (a: ElementDatum) => a.weight],
    ['Neutral configuration', (a: ElementDatum) => <Configuration e={a} />],
    ['Electronegativity (Pauling)', (a: ElementDatum) => a.attraction ?? '—'],
    ['First ionisation energy (eV)', (a: ElementDatum) => a.ionisation ?? '—'],
  ] as const
  return (
    <div className="page inner">
      <Crumbs items={[['Periodic table', 'table'], [e.name]]} />
      <div className="element-intro">
        <div className="specimen" style={{ background: familyColour(e.family) }}>
          <small>{e.z}</small>
          <b>{e.symbol}</b>
          <span>{e.weight.split(' ')[0]}</span>
        </div>
        <div className="page-title">
          <span className="label">
            {e.family} · Period {e.period}
          </span>
          <h1>{e.name}</h1>
          <p>
            Every {e.name.toLowerCase()} nucleus has {e.z} {e.z === 1 ? 'proton' : 'protons'}. A neutral
            atom has {e.z} {e.z === 1 ? 'electron' : 'electrons'}.
          </p>
          <div className="actions">
            <Save full item={'element/' + e.symbol} />
            <Share print />
            {e.z <= 18 && (
              <a className="text-link" href={'#/lab/atom?z=' + e.z}>
                Build this atom <ArrowRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="split">
        <section>
          <div className="title-row">
            <h2>Compare atoms</h2>
            <label className="field">
              Compare with
              <select value={symbol} onChange={(event) => select(event.target.value)}>
                {elements
                  .filter((a) => e !== a)
                  .map((a) => (
                    <option value={a.symbol} key={a.z}>
                      {a.z} · {a.name}
                    </option>
                  ))}
              </select>
            </label>
          </div>
          <table className="comparison">
            <thead>
              <tr>
                <th>Property</th>
                <th>{e.symbol}</th>
                <th>
                  <a href={elementPath(other)}>
                    {other.symbol} <ArrowRight size={14} />
                  </a>
                </th>
              </tr>
            </thead>
            <tbody>
              {values.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{value(e)}</td>
                  <td>{value(other)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Attribution />
          <div className="title-row">
            {left ? (
              <a href={elementPath(left)} className="text-link">
                <ArrowLeft size={16} />
                {left.name}
              </a>
            ) : (
              <span />
            )}
            {right && (
              <a href={elementPath(right)} className="text-link">
                {right.name}
                <ArrowRight size={16} />
              </a>
            )}
          </div>
        </section>
        <aside className="stack">
          <Note item={'element/' + e.symbol} />
          <div className="references">
            <h3>Read further</h3>
            <a href={'https://pubchem.ncbi.nlm.nih.gov/element/' + e.z} target="_blank" rel="noreferrer">
              {e.name} on PubChem <ExternalLink size={14} />
            </a>
            <a href="#/lab/mass">
              Molar mass calculator <ArrowRight size={14} />
            </a>
          </div>
          <div>
            <h3>Related lessons</h3>
            {['identity', 'configuration', 'periodicity'].map((id) => (
              <LessonLink key={id} lesson={byId.get(id)!} />
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
export default function Elements({ symbol }: { symbol?: string }) {
  return symbol ? <Detail element={bySymbol.get(symbol)!} /> : <Table />
}
