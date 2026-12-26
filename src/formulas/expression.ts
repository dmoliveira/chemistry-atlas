// A deliberately small arithmetic grammar. Inputs never become JavaScript,
// access properties, or name anything outside the current exercise.
export const maximumLength = 160
type Term = (values: number[]) => number
const functions = new Map<string, (x: number) => number>([
  [
    'sqrt',
    (x) => {
      if (x < 0) throw Error('A real square root needs a non-negative input.')
      return Math.sqrt(x)
    },
  ],
  ['abs', Math.abs],
  [
    'ln',
    (x) => {
      if (x <= 0) throw Error('The natural logarithm needs a positive input.')
      return Math.log(x)
    },
  ],
  [
    'log10',
    (x) => {
      if (x <= 0) throw Error('A base-ten logarithm needs a positive input.')
      return Math.log10(x)
    },
  ],
  [
    'acos',
    (x) => {
      if (Math.abs(x) > 1) throw Error('The cosine must be between −1 and 1.')
      return Math.acos(x)
    },
  ],
])
function finite(n: number) {
  if (!Number.isFinite(n)) throw Error('This step has no finite real result. Check the powers and signs.')
  return n
}

export function parseExpression(input: string, variables: string[]): Term {
  if (input.length > maximumLength) throw Error('Use at most ' + maximumLength + ' characters.')
  const text = input.replaceAll('×', '*').replaceAll('·', '*').replaceAll('÷', '/').replaceAll('−', '-')
  const pieces =
    text.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|[a-zA-Z][a-zA-Z0-9_]*|\*\*|[^\s]/gu) ?? []
  if (!pieces.length) throw Error('Enter a calculation using the input names.')
  const tokens = pieces.map((part) => (part === '**' ? '^' : part))
  let pos = 0
  function accept(symbol: string) {
    if (tokens[pos] !== symbol) return false
    pos++
    return true
  }
  function group(): Term {
    const inside = sum()
    if (!accept(')')) throw Error('Close the group with a right parenthesis.')
    return inside
  }
  function atom(): Term {
    if (accept('(')) return group()
    const token = tokens[pos++]
    if (!token || token === ')') throw Error('A number or an input name is missing.')
    if (token === 'pi') return () => Math.PI
    if (/^\d|^\.\d/.test(token)) {
      const n = Number(token)
      if (!Number.isFinite(n) || (n === 0 && /[1-9]/.test(token.split(/e/i)[0])))
        throw Error('That number is outside the available range.')
      return () => n
    }
    const index = variables.indexOf(token)
    if (index >= 0) return (values) => values[index]
    const fn = functions.get(token)
    if (fn) {
      if (!accept('(')) throw Error('Put the input to ' + token + ' in parentheses.')
      const argument = group()
      return (values) => fn(argument(values))
    }
    if (/^[A-Za-z]/.test(token))
      throw Error('Unknown name “' + token + '”. Check the input names and capitalisation.')
    throw Error('Unexpected “' + token + '”. Use the calculation alone, without a name or equals sign.')
  }
  // Power binds more tightly than a leading sign. Its right operand can
  // itself have a sign or another power, so 2^-2 and 2^3^2 both work.
  function signed(): Term {
    if (accept('+')) return signed()
    if (accept('-')) {
      const argument = signed()
      return (values) => -argument(values)
    }
    const left = atom()
    if (!accept('^')) return left
    const right = signed()
    return (values) => finite(left(values) ** right(values))
  }
  function product(): Term {
    let term = signed()
    while (tokens[pos] === '*' || tokens[pos] === '/') {
      const op = tokens[pos++]
      const left = term
      const right = signed()
      term = (values) => {
        const a = left(values),
          b = right(values)
        if (op === '/' && b === 0) throw Error('Division by zero. Inspect the denominator for this case.')
        return finite(op === '*' ? a * b : a / b)
      }
    }
    return term
  }
  function sum(): Term {
    let term = product()
    while (tokens[pos] === '+' || tokens[pos] === '-') {
      const op = tokens[pos++]
      const left = term
      const right = product()
      term = (values) => finite(op === '+' ? left(values) + right(values) : left(values) - right(values))
    }
    return term
  }
  const expression = sum()
  if (tokens[pos] === ')') throw Error('There is an extra right parenthesis.')
  if (tokens[pos] === ',')
    throw Error('Use a decimal point for fractions. Each function takes one input.')
  if (tokens[pos] === '=') throw Error('Enter only the calculation, without an equals sign.')
  if (pos !== tokens.length)
    throw Error('An operator is missing before “' + tokens[pos] + '”. Use * to multiply.')
  return (values) => finite(expression(values))
}
