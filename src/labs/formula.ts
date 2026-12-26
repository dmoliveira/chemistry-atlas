import { bySymbol } from '../content/elements'
const subscripts = '₀₁₂₃₄₅₆₇₈₉'
export const typeset = (s: string) => s.replace(/[0-9]/g, (d) => subscripts[Number(d)])
export type Counts = Map<string, number>
function addTo(total: Counts, symbol: string, n: number) {
  const count = (total.get(symbol) ?? 0) + n
  if (!Number.isSafeInteger(count) || count > 1_000_000)
    throw Error('Keep counts at or below one million per element.')
  total.set(symbol, count)
}
/** Formula ::= ( Symbol [Count] | "(" Formula ")" [Count] )+ */
export function countFormula(input: string): Counts {
  const source = input.trim().replace(/[₀-₉]/g, (d) => String(subscripts.indexOf(d)))
  if (source.length > 120) throw Error('Use at most 120 characters.')
  let i = 0
  function count() {
    const raw = source.slice(i).match(/^\d+/)?.[0]
    if (!raw) return 1
    if (raw[0] === '0') throw Error('Counts must be positive integers without leading zeros.')
    i += raw.length
    return Number(raw)
  }
  function parse(depth: number): Counts {
    if (depth > 10) throw Error('Use at most ten nested groups.')
    const counts: Counts = new Map()
    while (i < source.length && source[i] !== ')') {
      if (source[i] === '(') {
        i++
        const child = parse(depth + 1)
        if (source[i] !== ')') throw Error('A closing parenthesis is missing.')
        i++
        const multiplier = count()
        for (const [symbol, n] of child) addTo(counts, symbol, n * multiplier)
      } else {
        const symbol = source.slice(i).match(/^[A-Z][a-z]?/)?.[0]
        if (!symbol)
          throw Error('Expected an element or opening parenthesis at character ' + (i + 1) + '.')
        if (!bySymbol.has(symbol)) throw Error('Unknown symbol ' + symbol + '. Check the capitalisation.')
        i += symbol.length
        addTo(counts, symbol, count())
      }
    }
    if (counts.size === 0) throw Error('Enter at least one element in each formula or group.')
    return counts
  }
  const counts = parse(0)
  if (i !== source.length) throw Error('There is an extra closing parenthesis.')
  return counts
}
export function analyse(input: string) {
  const entries = Array.from(countFormula(input), ([symbol, count]) => {
    const element = bySymbol.get(symbol)!
    if (!Number.isFinite(element.mass))
      throw Error(
        'No standard atomic weight is assigned to ' +
          symbol +
          '. An isotope-specific mass would be needed.',
      )
    return { element, count, mass: element.mass * count }
  })
  const total = entries.reduce((s, e) => s + e.mass, 0)
  const atoms = entries.reduce((s, e) => s + e.count, 0)
  return { entries, total, atoms }
}
export type Equation = { left: string[]; right: string[]; answer: number[]; hint: string }
export const equations: Equation[] = [
  {
    left: ['H2', 'O2'],
    right: ['H2O'],
    answer: [2, 1, 2],
    hint: 'Oxygen enters in pairs. Try making two water molecules first.',
  },
  {
    left: ['Fe', 'O2'],
    right: ['Fe2O3'],
    answer: [4, 3, 2],
    hint: 'The smallest common multiple of two and three is six. Match oxygen first.',
  },
  {
    left: ['NaHCO3'],
    right: ['Na2CO3', 'CO2', 'H2O'],
    answer: [2, 1, 1, 1],
    hint: 'Start with sodium. Then check the hydrogen and carbon totals.',
  },
  {
    left: ['C3H8', 'O2'],
    right: ['CO2', 'H2O'],
    answer: [1, 5, 3, 4],
    hint: 'Match carbon and hydrogen first. Count all oxygen atoms on the right last.',
  },
  {
    left: ['Al', 'O2'],
    right: ['Al2O3'],
    answer: [4, 3, 2],
    hint: 'Use an even number of product units so the total number of oxygen atoms can match.',
  },
  {
    left: ['Ca(OH)2', 'H3PO4'],
    right: ['Ca3(PO4)2', 'H2O'],
    answer: [3, 2, 1, 6],
    hint: 'Start with one calcium phosphate unit. Match Ca and P, then H.',
  },
  {
    left: ['K3PO4', 'CaCl2'],
    right: ['Ca3(PO4)2', 'KCl'],
    answer: [2, 3, 1, 6],
    hint: 'Balance the phosphate groups and calcium atoms first. Use KCl to match the remaining ions.',
  },
  {
    left: ['CO2', 'H2O'],
    right: ['C6H12O6', 'O2'],
    answer: [6, 6, 1, 6],
    hint: 'For a single sugar unit, first match the carbon atoms. Now match hydrogen and the remaining oxygen.',
  },
]
export function balance(eq: Equation, coeff: number[]) {
  const sides = [eq.left, eq.right].map((side, j) => {
    const total: Counts = new Map()
    side.forEach((formula, i) => {
      for (const [symbol, n] of countFormula(formula))
        addTo(total, symbol, n * coeff[i + (j ? eq.left.length : 0)])
    })
    return total
  })
  const symbols = new Set([...sides[0].keys(), ...sides[1].keys()])
  const totals = Array.from(symbols, (symbol) => ({
    symbol,
    left: sides[0].get(symbol) ?? 0,
    right: sides[1].get(symbol) ?? 0,
  }))
  const equal = totals.filter((t) => t.left === t.right).length
  const solved = equal === totals.length && coeff.every((v) => Number.isInteger(v) && v >= 1)
  return { totals, equal, solved, minimal: solved && eq.answer.every((v, i) => v === coeff[i]) }
}
