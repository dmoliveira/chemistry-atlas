import { choose, curve, range, sample, type Model } from './model'

// h [J s], c [m/s], elementary charge [C], electron mass [kg]. NIST CODATA 2022.
const h = 6.62607015e-34,
  c = 299792458,
  e = 1.602176634e-19,
  me = 9.1093837139e-31
export const hc = (h * c * 1e9) / e
export const boxEnergy = (n: number, length: number) =>
  (h * h * n * n) / (8 * me * (length * 1e-9) ** 2 * e)
export function polymer(n1: number, n2: number, fraction: number) {
  const a = 28.054 * n1,
    b = 28.054 * n2
  const mn = (1 - fraction) * a + fraction * b
  const mw = ((1 - fraction) * a * a + fraction * b * b) / mn
  return { mn, mw, dispersity: mw / mn }
}
export const engineering: Record<string, Model> = {
  capacity: {
    controls: [
      range('voltage', 'Mean voltage', 'V', 3.7, 1, 24, 0.1),
      range('capacity', 'Capacity', 'Ah', 2, 0.1, 10, 0.1),
      range('efficiency', 'Efficiency', '%', 80, 50, 100),
      range('load', 'Load power', 'W', 0.4, 0.001, 10, 0.001),
    ],
    rule: 'E = V × Ah     ·     t = η E / P',
    compute: ({ voltage, capacity, efficiency, load }) => {
      const nominal = voltage * capacity
      const useful = (nominal * efficiency) / 100
      const life = useful / load
      return {
        metrics: [
          ['Runtime', life, 'h'],
          ['Nominal energy', nominal, 'Wh'],
          ['Useful energy', useful, 'Wh'],
        ],
        explanation:
          'The electrical load consumes useful energy at a constant rate. Lower power stretches the same reserve. More ampere-hours at the same voltage increase the reserve.',
        chart: curve(
          'Time (h)',
          'Useful energy (Wh)',
          sample('Energy left', 0, life * 1.2, (t) => Math.max(0, useful - t * load)),
          [life, 0],
        ),
      }
    },
  },
  polymer: {
    controls: [
      range('short', 'Short chain', 'units', 100, 20, 200, 10),
      range('long', 'Long chain', 'units', 1000, 200, 3000, 50),
      range('fraction', 'Long chains by count', '%', 5, 0, 100),
    ],
    rule: 'Mₙ = Σ xᵢMᵢ     ·     Mw = Σ xᵢMᵢ² / Mₙ     ·     Đ = Mw / Mₙ',
    compute: ({ short, long, fraction }) => {
      const average = (f: number) => polymer(short, long, f / 100)
      const { mn, mw, dispersity } = average(fraction)
      return {
        metrics: [
          ['Number mean Mₙ', mn, 'g/mol'],
          ['Mass mean Mw', mw, 'g/mol'],
          ['Dispersity Đ', dispersity],
        ],
        explanation:
          'A longer chain carries more mass, so it has more influence on the mass mean. Both means coincide when every chain has the same length. The C₂H₄ repeat unit contributes 28.054 g/mol.',
        chart: {
          x: 'Long chains by count (%)',
          y: 'Molar mass (g/mol)',
          series: [
            sample('Mass mean', 0, 100, (f) => average(f).mw),
            sample('Number mean', 0, 100, (f) => average(f).mn),
          ],
          mark: [fraction, mw],
          zero: true,
        },
      }
    },
  },
  bands: {
    controls: [
      choose('gap', 'Material · approximate gap', 1.12, [
        [0.66, 'Germanium · 0.66 eV'],
        [1.12, 'Silicon · 1.12 eV'],
        [1.42, 'Gallium arsenide · 1.42 eV'],
        [3.4, 'Gallium nitride · 3.40 eV'],
      ]),
      range('wavelength', 'Wavelength', 'nm', 650, 250, 2200, 5),
    ],
    rule: 'E = hc / λ     ·     λₘₐₓ = hc / Eɡ',
    compute: ({ gap, wavelength }) => {
      const photon = (w: number) => hc / w
      const above = photon(wavelength) >= gap
      return {
        metrics: [
          ['Photon energy', photon(wavelength), 'eV'],
          ['Threshold', hc / gap, 'nm'],
          ['Gap test', above ? 'Enough energy' : 'Below gap'],
        ],
        explanation:
          (above
            ? 'This photon has at least the gap energy. '
            : 'This photon has less energy than the gap. ') +
          'Shorter wavelengths mean higher photon energy. The approximate gap values refer to room temperature. Meeting the energy test alone does not guarantee absorption.',
        chart: {
          x: 'Wavelength (nm)',
          y: 'Energy (eV)',
          zero: true,
          series: [sample('Photon', 250, 2200, photon), sample('Band gap', 250, 2200, () => gap)],
          mark: [wavelength, photon(wavelength)],
        },
      }
    },
  },
  optics: {
    controls: [
      range('epsilon', 'Molar absorptivity', 'L/(mol cm)', 100, 10, 300, 5),
      range('length', 'Path length', 'cm', 1, 0.1, 3, 0.1),
      range('concentration', 'Concentration', 'mM', 5, 0, 10, 0.1),
    ],
    rule: 'A = εℓc     ·     T = I / I₀ = 10^(−A)',
    compute: ({ epsilon, length, concentration }) => {
      const absorbance = (v: number) => (epsilon * length * v) / 1000
      const transmission = (v: number) => 100 * 10 ** -absorbance(v)
      return {
        metrics: [
          ['Absorbance', absorbance(concentration)],
          ['Transmitted', transmission(concentration), '%'],
          ['Path length', length, 'cm'],
        ],
        explanation:
          'Concentration enters the equation in mol/L. Doubling the path doubles absorbance and squares the transmitted fraction. Very weak signals can fall below a real instrument’s noise floor.',
        chart: curve(
          'Concentration (mM)',
          'Transmitted light (%)',
          sample('Transmission', 0, 10, transmission),
          [concentration, transmission(concentration)],
        ),
      }
    },
  },
  wave: {
    controls: [
      range('state', 'State n', '', 2, 1, 6),
      range('length', 'Box length', 'nm', 1, 0.5, 3, 0.05),
      range('fraction', 'Probe position', '% of L', 25, 0, 100),
      choose('mode', 'Plot', 1, [
        [1, 'Probability density |ψ|²'],
        [0, 'Wavefunction ψ'],
      ]),
    ],
    rule: 'ψ = √(2/L) sin(nπx/L)     ·     Eₙ = n²h² / (8mL²)',
    compute: ({ state, length, fraction, mode }) => {
      const wave = (x: number) => {
        const s = Math.sin((state * Math.PI * x) / length)
        return Math.abs(s) < 1e-12 ? 0 : Math.sqrt(2 / length) * s
      }
      const x = (length * fraction) / 100
      const plot = (x: number) => (mode ? wave(x) ** 2 : wave(x))
      return {
        metrics: [
          ['Energy', boxEnergy(state, length), 'eV'],
          ['Interior nodes', state - 1],
          ['Density at probe', wave(x) ** 2, 'nm⁻¹'],
        ],
        explanation:
          'A node is a zero of the wavefunction. Squaring removes the sign. The area under the density over a finite interval is a probability. Doubling the length divides the energy by four.',
        chart: curve(
          'Position (nm)',
          mode ? 'Density (nm⁻¹)' : 'ψ (nm⁻½)',
          sample(mode ? 'Probability density' : 'Wavefunction', 0, length, plot, 240),
          [x, plot(x)],
        ),
      }
    },
  },
  adsorb: {
    controls: [
      choose('k', 'Affinity K', 0.2, [
        [0.1, '0.1 mM⁻¹'],
        [0.2, '0.2 mM⁻¹'],
        [0.5, '0.5 mM⁻¹'],
        [1, '1 mM⁻¹'],
        [2, '2 mM⁻¹'],
      ]),
      range('concentration', 'Concentration', 'mM', 5, 0, 100, 0.1),
    ],
    rule: 'θ = KC / (1 + KC)',
    compute: ({ k, concentration }) => {
      const coverage = (x: number) => (100 * k * x) / (1 + k * x)
      return {
        metrics: [
          ['Coverage', coverage(concentration), '%'],
          ['Vacant sites', 100 / (1 + k * concentration), '%'],
          ['Half coverage at', 1 / k, 'mM'],
        ],
        explanation:
          'At KC = 1 the occupied and empty fractions are equal. At high concentration very few free sites remain, so increasing concentration produces diminishing changes.',
        chart: {
          ...curve(
            'Concentration (mM)',
            'Coverage (%)',
            sample('Occupied sites', 0, 100, coverage, 400),
            [concentration, coverage(concentration)],
          ),
          bounds: [0, 100],
        },
      }
    },
  },
}
