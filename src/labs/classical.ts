import { choose, curve, fmt, range, R, sample, type Model, type Point } from './model'

/** Stable positive root of h² − excess·h − Kw = 0 at 25 °C. */
export function strongPH(acid: number, base: number, volume: number) {
  const excess = (25 * acid - volume * base) / (25 + volume)
  const root = Math.hypot(excess, 2e-7)
  const h = excess >= 0 ? (excess + root) / 2 : 2e-14 / (root - excess)
  return -Math.log10(h)
}
export function finalBufferPH(pka: number, base: number, acid: number, dose: number) {
  return dose >= base ? null : pka + Math.log10((base - dose) / (acid + dose))
}
export const classical: Record<string, Model> = {
  density: {
    controls: [
      choose('rho', 'Coating', 2.7, [
        [2.7, 'Aluminium · 2.70 g/cm³'],
        [8.96, 'Copper · 8.96 g/cm³'],
        [2.33, 'Silicon · 2.33 g/cm³'],
      ]),
      range('mass', 'Deposited mass', 'µg', 270, 10, 3000, 0.1),
      range('area', 'Coated area', 'cm²', 10, 1, 50),
    ],
    rule: 'd = m / (ρ A)',
    compute: ({ rho, mass, area }) => {
      // µg → g contributes 10⁻⁶, then cm → nm contributes 10⁷.
      const d = (a: number) => (10 * mass) / (rho * a)
      return {
        metrics: [
          ['Thickness', d(area), 'nm'],
          ['Volume', mass / rho, 'nL'],
          ['Areal mass', mass / area, 'µg/cm²'],
        ],
        explanation:
          'Spread the same volume over twice the area and each patch gets half the material. A denser coating also occupies less volume at fixed mass.',
        chart: curve('Coated area (cm²)', 'Thickness (nm)', sample('Film thickness', 1, 50, d), [
          area,
          d(area),
        ]),
      }
    },
  },
  gas: {
    controls: [
      range('volume', 'Volume', 'L', 20, 2, 50, 0.5),
      range('temp', 'Temperature', 'K', 300, 200, 600, 5),
      range('n', 'Amount', 'mol', 1, 0.1, 3, 0.1),
    ],
    rule: 'P = nRT / V',
    compute: ({ volume, temp, n }) => {
      const pressure = (v: number) => (n * R * temp) / v
      return {
        metrics: [
          ['Pressure', pressure(volume), 'kPa'],
          ['Pressure', pressure(volume) / 101.325, 'atm'],
          ['PV', n * R * temp, 'J'],
        ],
        explanation:
          'At fixed amount and temperature, smaller volumes lead to more frequent wall collisions per unit area. The product PV stays constant.',
        chart: curve('Volume (L)', 'Pressure (kPa)', sample('Pressure', 2, 50, pressure), [
          volume,
          pressure(volume),
        ]),
      }
    },
  },
  dilute: {
    controls: [
      range('stock', 'Stock concentration', 'mM', 100, 10, 500, 10),
      range('aliquot', 'Stock volume', 'mL', 10, 1, 20),
      range('final', 'Final volume', 'mL', 50, 20, 200),
    ],
    rule: 'C₂ = C₁ V₁ / V₂',
    compute: ({ stock, aliquot, final }) => {
      const concentration = (v: number) => (stock * aliquot) / v
      return {
        metrics: [
          ['Final concentration', concentration(final), 'mM'],
          ['Solute inventory', (stock * aliquot) / 1000, 'mmol'],
          ['Dilution factor', final / aliquot, '×'],
        ],
        explanation:
          'The number of solute particles stays fixed. A fivefold increase in volume gives one fifth the original concentration. In this model, each mM is one mmol per litre.',
        chart: curve(
          'Final volume (mL)',
          'Concentration (mM)',
          sample('Concentration', 20, 200, concentration),
          [final, concentration(final)],
        ),
      }
    },
  },
  heat: {
    controls: [
      choose('c', 'Heat capacity · J/(g K)', 0.9, [
        [0.9, 'Aluminium · 0.90'],
        [4.184, 'Water · 4.184'],
        [0.385, 'Copper · 0.385'],
      ]),
      range('mass', 'Mass', 'g', 50, 10, 200, 5),
      range('power', 'Heating power', 'W', 5, 1, 10),
      range('time', 'Elapsed time', 's', 90, 0, 120),
    ],
    rule: 'ΔT = Pt / (mc)',
    compute: ({ c, mass, power, time }) => {
      const change = (t: number) => (power * t) / (mass * c)
      return {
        metrics: [
          ['Temperature rise', change(time), 'K'],
          ['From 20 °C', 20 + change(time), '°C'],
          ['Energy input', power * time, 'J'],
        ],
        explanation:
          'Power is energy per second. Doubling mass or specific heat halves the temperature rise for the same energy. A real processor also loses heat to its surroundings.',
        chart: curve(
          'Heating time (s)',
          'Temperature rise (K)',
          sample('Temperature rise', 0, 120, change),
          [time, change(time)],
        ),
      }
    },
  },
  gibbs: {
    controls: [
      range('h', 'Enthalpy change', 'kJ/mol', 24, -60, 60),
      range('s', 'Entropy change', 'J/(mol K)', 80, -180, 180, 5),
      range('temp', 'Temperature', 'K', 250, 100, 900, 5),
    ],
    rule: 'ΔG = ΔH − TΔS',
    compute: ({ h, s, temp }) => {
      const delta = (t: number) => h - (t * s) / 1000
      const transition = s !== 0 ? (1000 * h) / s : 0
      const g = delta(temp)
      return {
        metrics: [
          ['Gibbs change', g, 'kJ/mol'],
          ['Favoured direction', Math.abs(g) < 1e-10 ? 'Neither' : g < 0 ? 'Forward' : 'Reverse'],
          [
            'Positive crossing',
            transition > 0 ? transition : h === 0 && s === 0 ? 'All T' : 'None',
            transition > 0 ? 'K' : '',
          ],
        ],
        explanation:
          'Divide entropy by 1,000 to put both terms in kJ/mol. A negative reaction Gibbs energy favours forward progress at the current composition. The rate depends on barriers.',
        chart: curve('Temperature (K)', 'ΔG (kJ/mol)', sample('Gibbs energy', 100, 900, delta), [
          temp,
          g,
        ]),
      }
    },
  },
  rates: {
    controls: [
      range('n', 'Initial amount', 'mmol', 80, 10, 200, 5),
      range('half', 'Half-life', 's', 10, 2, 40),
      range('time', 'Elapsed time', 's', 30, 0, 120),
    ],
    rule: 'N(t) = N₀ × 2^(−t / t½)',
    compute: ({ n, half, time }) => {
      const amount = (t: number) => n * 2 ** (-t / half)
      return {
        metrics: [
          ['Remaining', amount(time), 'mmol'],
          ['Fraction left', (100 * amount(time)) / n, '%'],
          ['Rate constant', Math.LN2 / half, 's⁻¹'],
        ],
        explanation:
          'The sample has passed through ' +
          fmt(time / half) +
          ' half-lives. The same fraction disappears in each equal time interval, so absolute losses shrink.',
        chart: curve('Time (s)', 'Reactant (mmol)', sample('Reactant', 0, 120, amount), [
          time,
          amount(time),
        ]),
      }
    },
  },
  arrhenius: {
    controls: [
      range('ea', 'Activation energy', 'kJ/mol', 50, 20, 120),
      range('temp', 'Temperature', 'K', 340, 250, 650),
    ],
    rule: 'ln[k(T) / k(300)] = (Eₐ / R) × (1/300 − 1/T)',
    compute: ({ ea, temp }) => {
      const lg = (t: number) => (((1000 * ea) / R) * (1 / 300 - 1 / t)) / Math.LN10
      return {
        metrics: [
          ['Rate constant ratio', 10 ** lg(temp), '×'],
          ['Log₁₀ ratio', lg(temp)],
          ['Tenfold at', 1 / (1 / 300 - (Math.LN10 * R) / (1000 * ea)), 'K'],
        ],
        explanation:
          'The graph uses a base-ten log ratio. A height of 1 means ten times the reference rate constant. A height of −1 means one tenth.',
        chart: curve('Temperature (K)', 'log₁₀[k / k(300)]', sample('Log ratio', 250, 650, lg), [
          temp,
          lg(temp),
        ]),
      }
    },
  },
  equilibrium: {
    controls: [
      range('a', 'Initial A', 'mmol', 10, 1, 30),
      range('b', 'Initial B', 'mmol', 10, 1, 30),
      range('k', 'Equilibrium constant K', '', 2, 0.5, 8, 0.5),
    ],
    rule: 'A ⇌ B     ·     Q = nB / nA     ·     nB,eq = K(nA + nB) / (1 + K)',
    compute: ({ a, b, k }) => {
      const total = a + b
      const end = (v: number) => (total * v) / (1 + v)
      const q = b / a
      const direction = q === k ? 'At equilibrium' : q < k ? 'Towards B' : 'Towards A'
      return {
        metrics: [
          ['Initial Q', q],
          ['Equilibrium A', total - end(k), 'mmol'],
          ['Equilibrium B', end(k), 'mmol'],
        ],
        explanation:
          direction +
          '. ' +
          (q === k
            ? 'Q already equals K.'
            : q < k
              ? 'Q is smaller than K, so net conversion of A to B raises Q.'
              : 'Q exceeds K, so net conversion of B to A lowers Q.') +
          ' The total stays at ' +
          total +
          ' mmol.',
        chart: {
          x: 'Equilibrium constant K',
          y: 'Amount (mmol)',
          zero: true,
          mark: [k, end(k)],
          series: [
            sample('B at equilibrium', 0.5, 8, end),
            sample('A at equilibrium', 0.5, 8, (v) => total - end(v)),
          ],
        },
      }
    },
  },
  titration: {
    controls: [
      range('acid', 'Acid concentration', 'M', 0.1, 0.025, 0.1, 0.025),
      range('base', 'Base concentration', 'M', 0.1, 0.025, 0.1, 0.025),
      range('volume', 'Base volume added', 'mL', 25, 0, 100, 0.01),
    ],
    rule: 'h − Kw / h = (CₐVₐ − CᵦVᵦ) / (Vₐ + Vᵦ)     ·     pH = −log₁₀ h',
    compute: ({ acid, base, volume }) => {
      const eq = (25 * acid) / base
      const ph = (v: number) => strongPH(acid, base, v)
      const pts = sample('pH', 0, 100, ph, 400)
      for (const delta of [-1, -0.1, -0.01, -0.001, -0.0001, 0, 0.0001, 0.001, 0.01, 0.1, 1]) {
        const v = eq + delta
        if (v >= 0 && v <= 100) pts.points.push([v, ph(v)])
      }
      pts.points.sort((a, b) => a[0] - b[0])
      return {
        metrics: [
          ['pH', ph(volume)],
          ['Equivalence', eq, 'mL'],
          ['Excess H⁺ equivalents', 25 * acid - volume * base, 'mmol'],
        ],
        explanation:
          'The fixed acid volume is 25.0 mL. Positive excess means acid remains, negative means base remains. At equivalence, water gives equal H⁺ and OH⁻ concentrations. Try shifting 0.01 mL either way.',
        chart: { ...curve('Added base (mL)', 'pH', pts, [volume, ph(volume)]), bounds: [0, 14] },
      }
    },
  },
  buffer: {
    controls: [
      range('acid', 'Weak acid HA', 'mmol', 5, 1, 20),
      range('base', 'Conjugate base A⁻', 'mmol', 5, 1, 20),
      range('dose', 'Strong acid added', 'mmol', 1, 0, 20, 0.1),
      range('pka', 'pKₐ', '', 4.76, 3, 9, 0.01),
    ],
    rule: 'pH ≈ pKₐ + log₁₀[(nA⁻ − x) / (nHA + x)]',
    compute: ({ acid, base, dose, pka }) => {
      const calc = (x: number) => finalBufferPH(pka, base, acid, x)
      const ph = calc(dose)
      const start = calc(0)!
      const ratio = (base - dose) / (acid + dose)
      const mark: Point | undefined = ph === null ? undefined : [dose, ph]
      return {
        metrics: [
          ['Initial pH', start],
          ['Final pH', ph ?? 'Depleted'],
          ['Change in pH', ph === null ? '—' : ph - start],
        ],
        explanation:
          ph === null
            ? 'The added acid has consumed the conjugate base. Stop using the buffer equation. Remaining strong acid and weak acid dissociation require a different model.'
            : (ratio < 0.1 || ratio > 10
                ? 'Outside the usual buffering range. Treat this estimate cautiously. '
                : '') +
              'Equal ratios give the same initial pH. Larger starting inventories make the same dose a smaller fractional change.',
        chart: {
          x: 'Acid added (mmol)',
          y: 'Estimated pH',
          series: [sample('Buffer pH', 0, base - 0.1, (x) => calc(x)!)],
          mark,
        },
      }
    },
  },
}
