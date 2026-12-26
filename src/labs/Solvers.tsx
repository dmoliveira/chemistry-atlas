import { useState } from 'react'
import { CheckCircle2, Minus, Plus } from 'lucide-react'
import { Bench, type Session } from './Bench'
import { analyse, typeset, balance, equations } from './formula'
import { fmt } from './model'
import './solvers.css'

export function Mass(props: Session) {
  const [source, edit] = useState('Ca(OH)2')
  let result: ReturnType<typeof analyse> | undefined,
    message = ''
  try {
    result = analyse(source)
  } catch (e) {
    message = (e as Error).message
  }
  const total = result?.total ?? 0
  const label = typeset(source)
  return (
    <Bench
      {...props}
      inputs={['Formula ' + label]}
      metrics={
        result
          ? [
              ['Molar mass', fmt(total, 6), 'g/mol'],
              ['Atoms per unit', result.atoms],
              ['Elements', result.entries.length],
            ]
          : []
      }
      rows={
        result
          ? [
              ['Element', 'Atom count', 'Atomic weight', 'Contribution (g/mol)', 'Mass fraction'],
              ...result.entries.map(({ element: e, count, mass }) => [
                e.symbol,
                count,
                e.mass,
                mass,
                mass / total,
              ]),
            ]
          : undefined
      }
      controls={
        <>
          <label className="field wide">
            Chemical formula
            <input
              className="formula-entry"
              type="text"
              value={source}
              maxLength={120}
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="off"
              onChange={(e) => edit(e.target.value)}
            />
          </label>
          <div className="quick-formulas wide">
            {['H2O', 'H2O2', 'CO2', 'Ca(OH)2', 'C6H12O6', 'Al2(SO4)3', 'SiO2', 'NaCl'].map((f) => (
              <button key={f} aria-pressed={f === source} onClick={() => edit(f)}>
                {typeset(f)}
              </button>
            ))}
          </div>
          <small className="wide">
            Use element symbols with exact capitalisation. Co and CO mean different things. Subscripts and
            plain digits both work. Omit coefficients, charges, hydrate dots and spaces.
          </small>
          <a className="text-link wide" href="#/table">
            Check an atomic weight →
          </a>
        </>
      }
      rule="M = Σ (atom count × molar mass of the element)"
      explanation="A subscript outside a group multiplies every count inside it. The mass fraction of an element is its contribution divided by the total. Atomic weights are relative values. Their numerical values give molar masses in g/mol to the precision used here."
    >
      {result ? (
        <div className="mass-result">
          <h2>{label}</h2>
          <div className="composition-bar" aria-hidden="true">
            {result.entries.map(({ mass, element }, i) => (
              <span
                key={element.symbol}
                className={'bar-' + (i % 5)}
                style={{ width: (mass / total) * 100 + '%' }}
              />
            ))}
          </div>
          <table>
            <thead>
              <tr>
                <th>Atom</th>
                <th>Count</th>
                <th>g/mol</th>
                <th>By mass</th>
              </tr>
            </thead>
            <tbody>
              {result.entries.map(({ element, count, mass }, i) => (
                <tr key={element.symbol}>
                  <th scope="row">
                    <a href={'#/element/' + element.symbol}>
                      <i className={'bar-' + (i % 5)} />
                      {element.symbol}
                    </a>
                  </th>
                  <td>{count}</td>
                  <td>{fmt(mass, 6)}</td>
                  <td>{fmt((mass / total) * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty invalid" role="status">
          <h3>Check the formula</h3>
          <p>{message}</p>
        </div>
      )}
    </Bench>
  )
}
export function Balance(props: Session) {
  const [index, select] = useState(0)
  const [coeff, set] = useState([1, 1, 1])
  const [hint, tell] = useState(false)
  const eq = equations[index]
  const { totals, solved, minimal, equal } = balance(eq, coeff)
  const update = (n: number) => {
    select(n)
    set(equations[n].answer.map(() => 1))
    tell(false)
  }
  const equation = (v: number[]) =>
    [eq.left, eq.right]
      .map((side, j) =>
        side
          .map((formula, i) => {
            const n = v[i + (j ? eq.left.length : 0)]
            return (n === 1 ? '' : n + ' ') + typeset(formula)
          })
          .join(' + '),
      )
      .join(' → ')
  const max = Math.max(...totals.flatMap((t) => [t.left, t.right]))
  return (
    <Bench
      {...props}
      inputs={[equation(coeff)]}
      rows={[
        ['Element', 'Left', 'Right', 'Difference'],
        ...totals.map((t) => [t.symbol, t.left, t.right, t.left - t.right]),
      ]}
      controls={
        <>
          <label className="field wide">
            Equation
            <select value={index} onChange={(e) => update(Number(e.target.value))}>
              {equations.map((q, i) => (
                <option value={i} key={i}>
                  {i + 1} · {q.left.map(typeset).join(' + ')}
                </option>
              ))}
            </select>
          </label>
          <div className="wide">
            {[...eq.left, ...eq.right].map((s, i) => {
              const updateN = (delta: number) => set(coeff.map((n, k) => (i === k ? n + delta : n)))
              return (
                <div className="coefficient" key={s}>
                  <span>
                    {typeset(s)}
                    <small>{i < eq.left.length ? 'Reactant' : 'Product'}</small>
                  </span>
                  <button
                    className="iconbutton"
                    aria-label={'Decrease ' + s}
                    onClick={() => updateN(-1)}
                    disabled={coeff[i] === 1}
                  >
                    <Minus size={17} />
                  </button>
                  <output aria-label={s + ' coefficient'}>{coeff[i]}</output>
                  <button
                    className="iconbutton"
                    aria-label={'Increase ' + s}
                    onClick={() => updateN(1)}
                    disabled={coeff[i] === 12}
                  >
                    <Plus size={17} />
                  </button>
                </div>
              )
            })}
          </div>
          <div className="wide">
            <button className="text-link" onClick={() => tell(!hint)} aria-expanded={hint}>
              {hint ? 'Hide hint' : 'Give me a hint'}
            </button>
            {hint && <p>{eq.hint}</p>}
          </div>
          <button
            onClick={() => update((index + 1) % equations.length)}
            className="btn secondary compact wide"
          >
            Next equation →
          </button>
        </>
      }
      metrics={[
        ['Elements matched', equal + ' / ' + totals.length],
        ['Balanced', solved ? 'Yes' : 'No'],
        ['Lowest terms', minimal ? 'Yes' : solved ? 'Reduce' : '—'],
      ]}
      rule="For every element, atoms on the left = atoms on the right"
      explanation="Coefficients multiply whole formulas. Subscripts belong to a substance and stay fixed. Matching all the counts gives a balanced equation. Reduce the coefficients by any common factor to find the smallest whole numbers."
    >
      <div className="reaction-result">
        <span className="label">
          Equation {index + 1} of {equations.length}
        </span>
        <h2>{equation(coeff)}</h2>
        <div className="atom-counts">
          <div>
            <small>Reactants</small>
            <strong>Atom</strong>
            <small>Products</small>
          </div>
          {totals.map(({ symbol, left, right }) => (
            <div key={symbol}>
              <span>
                {left}
                <i style={{ width: (left / max) * 78 + '%' }} />
              </span>
              <strong>{symbol}</strong>
              <span>
                <i style={{ width: (right / max) * 78 + '%' }} />
                {right}
              </span>
            </div>
          ))}
        </div>
        <div role="status" className={'match-status ' + (minimal ? 'correct' : '')}>
          {minimal ? (
            <>
              <CheckCircle2 size={19} /> Balanced in lowest terms
            </>
          ) : solved ? (
            'Equal counts. Try reducing all coefficients.'
          ) : (
            'Adjust the coefficients to match each row.'
          )}
        </div>
      </div>
    </Bench>
  )
}
