import { number, type Numeric } from '../content/schema.ts'

type Recipe = [lesson: string, make: (a: number, b: number, c: number) => Numeric]
// a = 2…10, b = 2…7, c = 1…5. Within each recipe the prompt identifies a
// uniquely so drawing distinct a values guarantees distinct questions.
const majorMass = [0, 1, 4, 7, 9, 11, 12, 14, 16, 19, 20]
export const calculations: Record<string, Recipe[]> = {
  matter: [
    [
      'density',
      (a, b) =>
        number(
          `A film has a mass of ${a * b} g and volume ${b} cm³. Calculate its density.`,
          a,
          'g/cm³',
          `Divide the mass ${a * b} g by ${b} cm³.`,
        ),
    ],
    [
      'moles',
      (a, b) =>
        number(
          `A sample has mass ${a * b} g and molar mass ${b * 10} g/mol. How many moles does it contain?`,
          a / 10,
          'mol',
          `Divide ${a * b} g by ${b * 10} g/mol. The grams cancel and leave moles.`,
        ),
    ],
    [
      'uncertainty',
      (a, b, c) => {
        const reference = 10 * b,
          mean = reference + a - 6
        return number(
          `A ${reference} mg reference gives readings of ${mean - c}, ${mean} and ${mean + c} mg. Find the signed bias of the mean.`,
          a - 6,
          'mg',
          `The readings are centred on ${mean} mg. Subtract the reference of ${reference} mg from that mean.`,
        )
      },
    ],
  ],
  atoms: [
    [
      'identity',
      (a) =>
        number(
          `An isotope has ${a} protons and mass number ${majorMass[a]}. How many neutrons?`,
          majorMass[a] - a,
          'neutrons',
          `Subtract ${a} protons from ${majorMass[a]} nucleons.`,
        ),
    ],
    [
      'isotopes',
      (a, b) =>
        number(
          `A model sample has ${5 * a}% of an isotope of mass ${10 * b + 2} u. The rest has mass ${10 * b} u. Find the mean mass.`,
          10 * b + a / 10,
          'u',
          `Start at ${10 * b} u and add the 2 u difference weighted by the fraction ${5 * a}/100.`,
          0.005,
        ),
    ],
    [
      'photons',
      (a) =>
        number(
          `Estimate the energy of a photon of vacuum wavelength ${100 * a} nm. Use hc ≈ 1240 eV·nm.`,
          1240 / (100 * a),
          'eV',
          `Divide 1240 eV·nm by ${100 * a} nm. A longer wavelength means less energy.`,
          0.005,
        ),
    ],
  ],
  bonds: [
    [
      'lewis',
      (a) =>
        number(
          `An alkane has ${a} carbon atoms and ${2 * a + 2} hydrogen atoms. How many valence electrons are available for its Lewis structure?`,
          6 * a + 2,
          'electrons',
          `Each carbon supplies four electrons and each hydrogen supplies one. Add 4 × ${a} and ${2 * a + 2}.`,
        ),
    ],
    [
      'bond-types',
      (a) =>
        number(
          `A neutral collection contains ${a} calcium ions, Ca²⁺, and only chloride ions, Cl⁻, as counterions. How many chloride ions are present?`,
          2 * a,
          'ions',
          `Each calcium ion contributes two positive charges. Each chloride balances one of them. Multiply ${a} by 2.`,
        ),
    ],
    [
      'polarity',
      (a, b) =>
        number(
          `Two collinear bond dipoles point in opposite directions. Their magnitudes are ${a / 10} D and ${b / 10} D. Find the magnitude of their sum.`,
          Math.abs(a - b) / 10,
          'D',
          `Choose one direction as positive and take the absolute value of ${a / 10} − ${b / 10}. Equal magnitudes cancel.`,
          0.005,
        ),
    ],
  ],
  reactions: [
    [
      'limiting',
      (a, b) =>
        number(
          `For 2A + B → 3C, a model starts with ${2 * a} mol A and ${b} mol B. Find the maximum amount of C.`,
          3 * Math.min(a, b),
          'mol',
          `The extent is the lesser of ${a} and ${b} mol. Multiply by three.`,
        ),
    ],
    [
      'formulas',
      (a) =>
        number(
          `Count the oxygen atoms in ${a} formula units of Al₂(SO₄)₃.`,
          12 * a,
          'atoms',
          `Each formula unit has three sulfate groups with four oxygen atoms each. Multiply 3 × 4 × ${a}.`,
        ),
    ],
    [
      'yield',
      (a, b) =>
        number(
          `The theoretical product mass is ${20 * b} g and the recovered pure product weighs ${a * b} g. Find the percentage yield.`,
          5 * a,
          '%',
          `Divide the recovered mass ${a * b} g by the theoretical mass ${20 * b} g, then multiply by 100.`,
        ),
    ],
  ],
  mixtures: [
    [
      'dilution',
      (a, b, c) =>
        number(
          `A ${a} mM stock of volume ${c * 10} mL is diluted to ${b * c * 10} mL. Estimate the new concentration.`,
          a / b,
          'mM',
          `The dilution factor is ${b}. Divide ${a} mM by this factor.`,
          0.005,
        ),
    ],
    [
      'pressure',
      (a, b, c) =>
        number(
          `A fixed amount of ideal gas at ${a * 10} kPa occupies ${b * c} L. At the same temperature it expands to ${2 * b * c} L. Find the final pressure.`,
          5 * a,
          'kPa',
          `The volume doubles at constant temperature and amount. Divide ${10 * a} kPa by 2 to conserve PV.`,
        ),
    ],
    [
      'partial',
      (a, b) =>
        number(
          `An ideal gas mixture at ${20 * a} kPa contains ${b * 10} mol% argon. Find its partial pressure.`,
          2 * a * b,
          'kPa',
          `Multiply the mole fraction ${b / 10} by the total pressure of ${20 * a} kPa.`,
        ),
    ],
  ],
  energy: [
    [
      'heat',
      (a, b, c) =>
        number(
          `A ${a} g sample has c = ${b} J/(g·K). How much energy raises its temperature by ${c} K?`,
          a * b * c,
          'J',
          `Use q = mcΔT and multiply ${a} × ${b} × ${c}.`,
        ),
    ],
    [
      'first-law',
      (a, b) =>
        number(
          `A closed system absorbs ${10 * a} J of heat and does ${10 * b} J of work on its surroundings. Find the change in internal energy.`,
          10 * (a - b),
          'J',
          `Heat enters the system but work leaves it. Add q = +${10 * a} J and w = −${10 * b} J.`,
        ),
    ],
    [
      'gibbs',
      (a, b, c) =>
        number(
          `At ${c * 100} K, ΔH = ${a} kJ/mol and ΔS = ${10 * b} J/(mol·K). Calculate ΔG.`,
          a - b * c,
          'kJ/mol',
          `Convert ΔS to ${b / 100} kJ/(mol·K). Subtract TΔS = ${c * b} kJ/mol from ${a} kJ/mol.`,
        ),
    ],
  ],
  rates: [
    [
      'halflife',
      (a, b, c) =>
        number(
          `A first-order sample starts at ${16 * a} mmol with a ${b} s half-life. Find the amount after ${b * c} s.`,
          (16 * a) / 2 ** c,
          'mmol',
          `There are ${c} half-lives. Divide the initial amount by ${2 ** c}.`,
        ),
    ],
    [
      'orders',
      (a) =>
        number(
          `For rate = k[A]², concentration increases by a factor of ${a} at fixed temperature. Find the ratio of final rate to initial rate.`,
          a ** 2,
          '',
          `Divide the two rate laws. The constants cancel, leaving the factor ${a} squared.`,
        ),
    ],
    [
      'rates',
      (a, b, c) =>
        number(
          `For 2A → B at constant volume, [A] falls from ${2 * a * b + c} to ${c} mM in ${b} s. Find the average rate of formation of B.`,
          a,
          'mM/s',
          `The loss of ${2 * a * b} mM A gives half as much B. Divide ${a * b} mM by ${b} s.`,
        ),
    ],
  ],
  acids: [
    [
      'titration',
      (a, b, c) =>
        number(
          `A strong monoprotic acid sample has volume ${b * c * 10} mL and concentration ${a} mM. What volume of ${b} mM strong monobasic titrant gives equivalence?`,
          10 * a * c,
          'mL',
          `The volume ratio is acid concentration divided by base concentration. Multiply the acid volume by ${a}/${b}.`,
        ),
    ],
    [
      'ph',
      (a) =>
        number(
          `A solution has dimensionless hydrogen ion activity 10^(−${a}). What is its pH?`,
          a,
          '',
          `Take the negative base-ten logarithm of the activity. The logarithm is −${a}.`,
        ),
    ],
    [
      'buffer',
      (a, b) =>
        number(
          `A buffer has pKₐ = ${b} and [A⁻]/[HA] = ${a / 5}. Use the Henderson–Hasselbalch approximation to estimate pH.`,
          b + Math.log10(a / 5),
          '',
          `Take log₁₀ of the ratio ${a / 5} and add it to ${b}. A ratio below 1 gives a pH below the pKₐ.`,
          0.005,
        ),
    ],
  ],
  cells: [
    [
      'capacity',
      (a, b, c) =>
        number(
          `A model pack rated at ${a} V and ${b} Ah powers a ${c} W load. Estimate ideal runtime.`,
          (a * b) / c,
          'h',
          `Multiply voltage by capacity to get ${a * b} Wh. Divide by the constant load of ${c} W to get hours.`,
          0.005,
        ),
    ],
    [
      'voltage',
      (a, b) =>
        number(
          `A model cell has standard reduction potentials of +${a / 10} V at the cathode and −${b / 10} V at the anode. Find E°cell.`,
          (a + b) / 10,
          'V',
          `Subtract the anode reduction potential from the cathode value. Subtracting −${b / 10} V adds ${b / 10} V to ${a / 10} V.`,
          0.005,
        ),
    ],
    [
      'faraday',
      (a, b) =>
        number(
          `A constant current of ${a * 10} mA flows for ${b} minutes. How much charge passes?`,
          a * b * 0.6,
          'C',
          `Multiply the current in amperes, ${a / 100}, by the time in seconds, ${60 * b}. An ampere is a coulomb per second.`,
          0.005,
        ),
    ],
  ],
  carbon: [
    [
      'chains',
      (a, b) =>
        number(
          `A chain of ${a * 100} repeat units has a repeat molar mass of ${b * 10} g/mol. Ignore end groups. Estimate chain molar mass.`,
          a * b * 1000,
          'g/mol',
          `Each of the ${a * 100} repeat units contributes ${b * 10} g/mol. Multiply these values and ignore the ends.`,
        ),
    ],
    [
      'skeleton',
      (a) =>
        number(
          `An acyclic saturated hydrocarbon has ${a} carbon atoms. How many hydrogen atoms does one molecule contain?`,
          2 * a + 2,
          'atoms',
          `Use the alkane formula CₙH₂ₙ₊₂. Double ${a} and add 2.`,
        ),
    ],
    [
      'averages',
      (a, b, c) =>
        number(
          `A sample has ${a} chains at 1000 g/mol and ${b} chains at ${1000 * (c + 1)} g/mol. Find its number-average molar mass.`,
          (1000 * (a + b * (c + 1))) / (a + b),
          'g/mol',
          `Weight each molar mass by the chain count, add the products and divide by ${a + b} chains.`,
          0.5,
        ),
    ],
  ],
  solids: [
    [
      'defects',
      (a, b) =>
        number(
          `There are ${a * b} vacancies among ${b * 10000} crystal sites. What is the percentage of vacant sites?`,
          a / 100,
          '%',
          'Divide the number of vacancies by the original number of sites and multiply by 100.',
          0.0001,
        ),
    ],
    [
      'unit-cell',
      (a) =>
        number(
          `A region comprises ${a} conventional face-centred cubic cells of a monatomic crystal. Counting shared atoms fractionally, how many atoms does it contain?`,
          4 * a,
          'atoms',
          `Each cell contributes 8/8 + 6/2 = 4 atoms. Multiply this count by ${a} cells.`,
        ),
    ],
    [
      'bands',
      (a) =>
        number(
          `A semiconductor has band gap ${a / 2} eV. Use hc ≈ 1240 eV·nm to estimate the longest vacuum wavelength with enough photon energy to bridge the gap.`,
          2480 / a,
          'nm',
          `Set the photon energy equal to the gap. Divide 1240 eV·nm by ${a / 2} eV.`,
          0.5,
        ),
    ],
  ],
  sensors: [
    [
      'calibration',
      (a, b, c) =>
        number(
          `A sensor has response S = ${a}c + ${b} with c in mM. The signal is ${a * c + b}. Find c.`,
          c,
          'mM',
          `Subtract the offset ${b} and divide by the slope ${a}.`,
        ),
    ],
    [
      'beer',
      (a, b, c) =>
        number(
          `A sample has molar absorptivity ${100 * a} L/(mol·cm), path length ${b / 10} cm and concentration ${c / 10} mM. Find the absorbance.`,
          (a * b * c) / 1000,
          '',
          `Convert the concentration to ${c / 10000} mol/L. Multiply by ${100 * a} L/(mol·cm) and ${b / 10} cm. All units cancel.`,
          0.0001,
        ),
    ],
    [
      'noise',
      (a, b) =>
        number(
          `The sample standard deviation of ${a * a} independent readings is ${a * b} mV. Estimate the standard error of the mean.`,
          b,
          'mV',
          `Divide ${a * b} mV by √${a * a} = ${a}. Use the square root of the count, assuming independent readings.`,
        ),
    ],
  ],
  quantum: [
    [
      'box',
      (a) =>
        number(
          `An electron occupies state n = ${a} of a one-dimensional infinite box. Find its energy divided by the ground-state energy in the same box.`,
          a * a,
          '',
          `Each energy scales with the square of its state number, so square ${a}.`,
        ),
    ],
    [
      'waves',
      (a) =>
        number(
          `A particle’s momentum magnitude decreases to 1/${a} of its original value. What is the new de Broglie wavelength divided by the original one?`,
          a,
          '',
          `In λ = h/p, momentum is in the denominator. Divide 1 by the momentum ratio 1/${a}.`,
        ),
    ],
    [
      'probability',
      (a, b) =>
        number(
          `A normalised state has uniform probability density ${a / 10} nm⁻¹ over a small interval of length ${b / 10} nm. Find the probability of that interval.`,
          (a * b) / 100,
          '',
          `Integrate the constant density by multiplying ${a / 10} nm⁻¹ by ${b / 10} nm. The probability must lie between zero and one.`,
          0.0001,
        ),
    ],
  ],
  simulation: [
    [
      'neighbours',
      (a, _b, c) => {
        const n = 10 * a + c
        return number(
          `A direct loop visits every unordered pair among ${n} atoms. How many pairs?`,
          (n * (n - 1)) / 2,
          'pairs',
          `Multiply ${n} by ${n - 1} and divide by two, since swapping the two atoms repeats the same pair.`,
        )
      },
    ],
    [
      'forces',
      (a, b, c) =>
        number(
          `Using h = ${c / 10} nm, a pair potential has U(x−h) = ${b} eV and U(x+h) = ${b + 2 * a * c} eV. Estimate the signed force by a central difference.`,
          -10 * a,
          'eV/nm',
          `The energy rises by ${2 * a * c} eV over 2h = ${c / 5} nm. Negate the slope to get the force.`,
        ),
    ],
    [
      'periodic-box',
      (a, b) =>
        number(
          `Two particles lie at x = 0 and x = ${2 * a + b} nm in a one-dimensional periodic box of length ${3 * a + b} nm. Find their shortest separation.`,
          a,
          'nm',
          `Crossing the boundary gives the shorter path. Subtract ${2 * a + b} nm from the box length of ${3 * a + b} nm.`,
        ),
    ],
  ],
  transport: [
    [
      'walk',
      (a, b) =>
        number(
          `In one dimension, D = ${a} µm²/s. Find the mean-square displacement after ${b} s of free diffusion.`,
          2 * a * b,
          'µm²',
          `Use 2Dt, so multiply 2 × ${a} × ${b}.`,
        ),
    ],
    [
      'flux',
      (a, b) =>
        number(
          `A concentration gradient is +${a} mol/m⁴. For D = ${b} × 10⁻⁹ m²/s, calculate the signed diffusive flux in nmol/(m²·s).`,
          -a * b,
          'nmol/(m²·s)',
          `Use J = −D dc/dx. The negative sign points down the gradient. Multiplying ${b} × 10⁻⁹ by ${a} gives mol/(m²·s) before conversion to nanomoles.`,
        ),
    ],
    [
      'adsorption',
      (a, b) =>
        number(
          `For a Langmuir isotherm, K = ${a} L/mmol and the concentration is ${b / 10} mmol/L. Find the fraction of occupied sites.`,
          (a * b) / (10 + a * b),
          '',
          `First calculate Kc = ${(a * b) / 10}. Divide that product by 1 + Kc. The fraction must be below one.`,
          0.005,
        ),
    ],
  ],
  data: [
    [
      'metrics',
      (a, b) =>
        number(
          `Two predictions have residuals of −${a} K and +${b} K. Find the mean absolute error.`,
          (a + b) / 2,
          'K',
          `Average the magnitudes ${a} and ${b}.`,
        ),
    ],
    [
      'features',
      (a, b, c) =>
        number(
          `Two binary fingerprints share ${a} active bits. The first has ${b} additional active bits and the second has ${c} different additional bits. Find the Tanimoto similarity.`,
          a / (a + b + c),
          '',
          `The intersection has ${a} bits. Count each shared bit once in the union of ${a + b + c} bits. Divide the intersection size by the union size.`,
          0.005,
        ),
    ],
    [
      'domain',
      (a, b) =>
        number(
          `A model accepts ${a * b} predictions among ${10 * b} eligible compounds and abstains on the rest. What percentage of the compounds does it cover?`,
          10 * a,
          '%',
          `Divide the accepted count ${a * b} by the eligible count ${10 * b}. Multiply by 100 for percentage coverage.`,
        ),
    ],
  ],
}
