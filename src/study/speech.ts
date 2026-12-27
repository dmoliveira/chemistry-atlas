import type { Reading } from '../content/course'
import { inWords } from '../content/inWords'

// Match the notation used in the authored text before Unicode normalisation.
// For example, 10⁻⁶, Cu²⁺ and cm² have different uses for raised digits.
const terms: Record<string, string> = {
  'C₆H₁₂O₆': 'C six H twelve O six',
  'C₂H₄O₂': 'C two H four O two',
  'C₂H₆': 'C two H six',
  'A₂(B(CD₂)₃)₄': 'A two, open group B, open group C D two, close group three, close group four',
  '4CO₂': 'four times C O two',
  '2Al₂(SO₄)₃': 'two times, A L two, open group S O four, close group three',
  'Al₂(SO₄)₃': 'A L two, open group S O four, close group three',
  'SO₄': 'S O four',
  'HCO₃⁻': 'hydrogen carbonate ion',
  'H₂CO₃': 'carbonic acid',
  'CO₃²⁻': 'C O three, charge minus two',
  'O–C–O': 'oxygen single bonded to carbon single bonded to oxygen',
  'O=C=O': 'oxygen double bonded to carbon double bonded to oxygen',
  'C=O': 'carbon oxygen double bond',
  'C–O': 'carbon oxygen',
  'O–H': 'oxygen hydrogen',
  'CH₃CH₂OH': 'C H three, C H two, O H',
  'CH₃OCH₃': 'C H three, O, C H three',
  'C₂H₆O': 'C two H six O',
  'C₄H₁₀': 'C four H ten',
  'CH₃': 'C H three',
  'CH₄': 'C H four',
  'CH₂O': 'C H two O',
  'CH₂': 'C H two',
  'CO₂': 'C O two',
  'H₂O₂': 'H two O two',
  'Ca(OH)₂': 'calcium, open group O H, close group two',
  'Ca₃(PO₄)₂': 'C A three, open group P O four, close group two',
  'Al2(SO4)3': 'A L two, open group S O four, close group three',
  'Al₂O₃': 'A L two O three',
  'Al₂O₂': 'A L two O two',
  'C₃H₈': 'C three H eight',
  'C₃H₈O': 'C three H eight O',
  'C₆H₁₄': 'C six H fourteen',
  'H₂O': 'H two O',
  H2O: 'H two O',
  H2O2: 'H two O two',
  'Ca(OH)2': 'calcium, open group O H, close group two',
  nL: 'nanolitres',
  µL: 'microlitres',
  'g²': 'square grams',
  'm³': 'cubic metres',
  'm²': 'square metres',
  µg: 'micrograms',
  'µg/cm²': 'micrograms per square centimetre',
  'H₂⁺': 'H two plus',
  'O₂': 'O two',
  'N₂': 'N two',
  'H₂': 'H two',
  NaCl: 'sodium chloride',
  'MgCl₂': 'M G, C L two',
  'CaCl₂': 'C A, C L two',
  'Fe₂O₃': 'F E two O three',
  MgO: 'magnesium oxide',
  Mg: 'magnesium',
  Fe: 'iron',
  Al: 'aluminium',
  Co: 'capital C lowercase o',
  CO: 'capital C capital O',
  'a(Zn²⁺)': 'the zinc ion activity',
  'a(Cu²⁺)': 'the copper ion activity',
  'Zn²⁺/Zn': 'the zinc ion and zinc metal pair',
  'Cu²⁺/Cu': 'the copper ion and copper metal pair',
  'Zn²⁺': 'zinc ion with charge plus two',
  'Cu²⁺': 'copper ion with charge plus two',
  Zn: 'zinc',
  Cu: 'copper',
  'Na⁺': 'sodium plus',
  'Cl⁻': 'chloride minus',
  '2e⁻': 'two electrons',
  '2 A + 3 B → 4 C': 'two units of A plus three units of B yield four units of C',
  'NH₄⁺/NH₃': 'ammonium and ammonia',
  'H₂O/OH⁻': 'water and hydroxide',
  'NH₃': 'N H three',
  'NH₄⁺': 'ammonium ion',
  '[H₃O⁺]': 'hydronium concentration',
  '[A]': 'the concentration of A',
  '[B]': 'the concentration of B',
  'H₃O⁺': 'H three O plus',
  'H⁺': 'H plus',
  'OH⁻': 'hydroxide ion',
  OH: 'O H',
  'A⁻': 'A minus',
  HA: 'H A',
  'MX₂': 'M X two',
  's(2s)²': 's times the square of two s',
  '4s³': 'four times s cubed',
  'exp(−Eᶠ/kᴮT)':
    'the exponential of minus the formation energy divided by the product of the Boltzmann constant and absolute temperature',
  'exp(−kΔt)': 'the exponential of minus k times delta t',
  '2^(1/6)σ': 'the sixth root of two times sigma',
  '2^(−1.5)': 'two raised to the power minus 1.5',
  'N(N−1)/2': 'N times the quantity N minus one, divided by two',
  '√(8/3)': 'the square root of eight thirds',
  '√(6 / 6.5)': 'the square root of the ratio of six to six point five',
  'x²/(C−x)': 'x squared divided by the quantity C minus x',
  '10⁻⁰·⁵': 'ten to the power minus zero point five',
  pH: 'p H',
  pOH: 'p O H',
  pKₐ: 'p K a',
  Kₐ: 'K a',
  Kₛₚ: 'K s p',
  Kw: 'K w',
  Eₐ: 'E a',
  'log₁₀': 'log base ten of',
  ln: 'natural log of',
  'E₁': 'E one',
  'I₀': 'I zero',
  'ΔG°': 'standard delta G',
  ΔH: 'delta H',
  ΔS: 'delta S',
  Δt: 'delta t',
  Δx: 'delta x',
  'a′': 'a prime',
  VSEPR: 'vesper',
  RMS: 'R M S',
  RMSE: 'root mean square error',
  MAE: 'mean absolute error',
  FCC: 'face centred cubic',
  SI: 'S I',
  '1s': 'one s',
  '2s': 'two s',
  '2p': 'two p',
  '3s': 'three s',
  '3p': 'three p',
  '°C': 'degrees Celsius',
  'eV·nm': 'electron volt nanometres',
  eV: 'electron volts',
  'kg·m/s': 'kilogram metres per second',
  's⁻¹': 'per second',
  'g/(cm²·day)': 'grams per square centimetre per day',
  'g/cm³': 'grams per cubic centimetre',
  'cm²/(V·s)': 'square centimetres per volt second',
  'cm⁻³': 'per cubic centimetre',
  'S/cm': 'siemens per centimetre',
  'L/(mol·cm)': 'litres per mole per centimetre',
  'L/mmol': 'litres per millimole',
  'µm²/s': 'square micrometres per second',
  'µm/cm': 'micrometres per centimetre',
  'µm/day': 'micrometres per day',
  'mol/(m²·s)': 'moles per square metre per second',
  'mol/m⁴': 'moles per metre to the fourth power',
  'mol/m³': 'moles per cubic metre',
  'm²/s': 'square metres per second',
  's/m': 'seconds per metre',
  'cm/day': 'centimetres per day',
  'kg/mol': 'kilograms per mole',
  'g/mol': 'grams per mole',
  'mol/L': 'moles per litre',
  'mmol/L': 'millimoles per litre',
  'µmol/L': 'micromoles per litre',
  'cm⁻¹': 'inverse centimetres',
  'nm⁻²': 'per square nanometre',
  THz: 'terahertz',
  'M/s': 'molar per second',
  'C/mol': 'coulombs per mole',
  'J/(g·K)': 'joules per gram per kelvin',
  'J/K': 'joules per kelvin',
  'J/g': 'joules per gram',
  'kJ/(mol·K)': 'kilojoules per mole per kelvin',
  'kJ/(mol·nm)': 'kilojoules per mole per nanometre',
  'J/(mol·K)': 'joules per mole per kelvin',
  'kJ/mol': 'kilojoules per mole',
  'J/mol': 'joules per mole',
  'kPa·L': 'kilopascal litres',
  kPa: 'kilopascals',
  'mm²': 'square millimetres',
  'mm³': 'cubic millimetres',
  'cm²': 'square centimetres',
  'cm³': 'cubic centimetres',
  'µm²': 'square micrometres',
  mAh: 'milliampere hours',
  Ah: 'ampere hours',
  Wh: 'watt hours',
  mM: 'millimolar',
  mL: 'millilitres',
  mmol: 'millimoles',
  mol: 'moles',
  mg: 'milligrams',
  kJ: 'kilojoules',
  nm: 'nanometres',
  µm: 'micrometres',
  cm: 'centimetres',
  mm: 'millimetres',
}
const singleUnits: Record<string, string> = {
  g: 'grams',
  A: 'amperes',
  V: 'volts',
  W: 'watts',
  K: 'kelvin',
  M: 'molar',
  L: 'litres',
  C: 'coulombs',
  J: 'joules',
  m: 'metres',
  s: 'seconds',
  h: 'hours',
  u: 'atomic mass units',
}
const symbols: Record<string, string> = {
  '→': 'yields',
  '⇌': 'is in equilibrium with',
  '×': 'times',
  '−': 'minus',
  '≈': 'is approximately',
  '+': 'plus',
  '=': 'equals',
  '/': 'divided by',
  '√': 'the square root of',
  '½': 'one half',
  '¼': 'one quarter',
  '⅛': 'one eighth',
  π: 'pi',
  ε: 'epsilon',
  ρ: 'rho',
  θ: 'theta',
  λ: 'lambda',
  Ω: 'omega',
  ψ: 'psi',
  σ: 'sigma',
  μ: 'mu',
  ℓ: 'path length',
  '·': 'times',
  '&': 'and',
  '°': 'degrees',
}
const literal = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const pattern = new RegExp(
  '(?<![A-Za-z])(?:' +
    Object.keys(terms)
      .sort((a, b) => b.length - a.length)
      .map(literal)
      .join('|') +
    ')(?![A-Za-z])',
  'gu',
)

export function spoken(text: string) {
  return text
    .replace(pattern, (token) => ' ' + terms[token] + ' ')
    .replace(/([0-9⁰¹²³⁴⁵⁶⁷⁸⁹])\s+([A-Za-z])\b/g, (whole, digit, unit) =>
      singleUnits[unit] ? digit + ' ' + singleUnits[unit] : whole,
    )
    .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹ᵐ]+/gu, (power) =>
      power === '²'
        ? ' squared '
        : power === '³'
          ? ' cubed '
          : ' to the power ' + power.normalize('NFKC') + ' ',
    )
    .replace(/[→⇌×−≈+=/√½¼⅛περθλΩψσμℓ·&°]/gu, (s) => ' ' + symbols[s] + ' ')
    .replace(
      /(?<![\d.])1\s+(mole|centimetre|millimetre|micrometre|nanometre|metre|second|volt|gram|litre|ampere|coulomb|hour|watt|joule)s\b/g,
      'one $1',
    )
    .replace(
      /\b(nanometre|centimetre|millimetre|gram|litre|millilitre|metre|atomic mass unit|watt|volt)s\s+(coating|cube|block|sample|isotopes|box|film|substrate|chamber|photon|chip|sensor|aluminium block)\b/g,
      '$1 $2',
    )
    .replace(/\s+([.,?!])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()
}

// Keep utterances short. A pause between sentences also gives a listener
// a natural place to stop. Never split inside a decimal or chemical formula.
export const sections = [
  'Explanation',
  'Rule in words',
  'Method',
  'Worked example',
  'Compare cases',
  'Experiment',
  'Case study',
  'Problem',
  'Engineering and computing',
]
export function lessonScript(l: Reading) {
  const s = l.session
  const comparison = s.comparison
  const tutorial = l.tutorial
  const paragraphs = [
    [
      l.title + '. ' + s.goal,
      l.ask,
      ...l.idea.split('\n\n'),
      s.heading,
      ...s.explanation,
      ...(tutorial ? [tutorial.concept.heading, ...tutorial.concept.paragraphs] : []),
    ],
    ['The rule in words. ' + inWords[l.id]],
    tutorial ? [tutorial.method.heading, ...tutorial.method.paragraphs] : [],
    ['Worked example.', ...l.worked],
    [
      comparison.title + '.',
      comparison.setup,
      ...comparison.rows.map(
        ([row, a, b]) =>
          row + '. ' + comparison.columns[1] + ', ' + a + '. ' + comparison.columns[2] + ', ' + b + '.',
      ),
      comparison.conclusion,
    ],
    ['In the lab. ' + s.experiment.prompt],
    [
      s.investigation.title + '.',
      s.investigation.brief,
      ...s.investigation.steps.map(({ q }) => q.prompt),
      s.investigation.reflection,
    ],
    tutorial
      ? [
          tutorial.problem.title + '.',
          tutorial.problem.setup,
          ...tutorial.problem.parts.map(([question]) => question),
        ]
      : [],
    ['In engineering and computing. ' + l.connection],
  ]
  return paragraphs.flatMap((parts, section) =>
    parts.flatMap((source) =>
      spoken(source)
        .split(/(?<=[.?!])\s+/)
        .map((text) => ({ section, text })),
    ),
  )
}
