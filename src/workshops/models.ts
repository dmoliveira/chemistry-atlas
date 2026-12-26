import type { Topic } from '../content/workshops'

type Model = {
  intro: string
  input: string
  unit: string
  values: number[]
  output: string
  units: string
  measure: (x: number) => number
  reasoning: (x: number) => string
  hint: string
  limits: string
  discuss: string
  // Optional specific control values instead of the general progression.
  moves?: [number, number, number][]
  ask: (x: number) => string
  target: (result: string, x: number) => string
}
export function fmt(n: number, decimals = 2) {
  return String(Number(n.toFixed(decimals))).replace('-', '−')
}
export const countWater = (h: number) => Math.min(h, 8)
export const dipole = (angle: number) => 2 * Math.cos((angle * Math.PI) / 360)
export const massAverage = (m: number) => (100 + m * m) / (10 + m)
export const calibration = (concentration: number) => 0.1 + 0.2 * concentration
export const errors = [1, 1, 4, 6, 8, 10]
export const meanError = (n: number) => errors.slice(0, n).reduce((a, b) => a + b, 0) / n
export const models: Record<Topic, Model> = {
  matter: {
    ask: (x) => `How many atoms are there in ${x} water molecule${x === 1 ? '' : 's'}?`,
    target: (r) => `Build a group of water molecules containing ${r} in total.`,
    intro:
      'An atom is one unit of an element. A molecule is a group of bonded atoms. Read H₂O as two hydrogen atoms (H) and one oxygen atom (O). The small 2 belongs to H.',
    input: 'Water molecules',
    unit: '',
    values: [1, 2, 3, 4, 5, 6],
    output: 'Total atoms',
    units: 'atoms',
    measure: (n) => 3 * n,
    reasoning: (n) =>
      `${n} × (2 H + 1 O) gives ${2 * n} hydrogen and ${n} oxygen atom${n === 1 ? '' : 's'}. Count all three sites in each molecule.`,
    hint: 'The large number in front multiplies the whole formula. Divide the target atom count into groups of three.',
    limits:
      'The circles count atoms in separate water molecules. Their sizes and distances are schematic.',
    discuss: 'If a drop evaporates inside a closed box, which of these counts must stay the same?',
  },
  atoms: {
    ask: (x) => `If the oxygen atom has ${x} electrons, what is its net charge?`,
    target: (r) => `Change the electron count to give the oxygen a charge of ${r}.`,
    intro:
      'Every oxygen nucleus has eight protons. Give each one +1 and each electron −1. Pair opposite charges and count the unmatched ones. The unit e is the magnitude of one electron’s charge.',
    input: 'Electrons',
    unit: '',
    values: [6, 7, 8, 9, 10],
    output: 'Net charge',
    units: 'e',
    measure: (n) => 8 - n,
    reasoning: (n) =>
      `Eight protons and ${n} electrons give 8 − ${n} = ${fmt(8 - n)}. ${n === 8 ? 'All charges pair off.' : n > 8 ? 'Extra electrons make the charge negative.' : 'Fewer electrons leave a positive charge.'}`,
    moves: [
      [8, 10, 7],
      [7, 8, 6],
      [9, 6, 10],
      [10, 9, 8],
    ],
    hint: 'Moving the electron count up by one lowers the signed charge by one. The proton count stays fixed.',
    limits:
      'This is a charge ledger. It makes no claim about ion stability, orbital shapes or the positions of the particles.',
    discuss: 'What would a program get wrong if it used electron count to look up an element?',
  },
  bonds: {
    ask: (x) => `What is the combined length of the two arrows when the angle is ${x}°?`,
    target: (r) => `Adjust the angle until the combined arrow length reads ${r}.`,
    intro:
      'Use two identical unit arrows to represent polar bonds. Their sideways parts cancel. The parts along the middle line add. A wider angle leaves less of each arrow pointing along that line.',
    input: 'Angle between bonds',
    unit: '°',
    values: [60, 90, 105, 120, 150, 180],
    output: 'Combined arrow length',
    units: 'units',
    measure: dipole,
    reasoning: (x) =>
      `At ${x}° each arrow contributes cos(${fmt(x / 2)}°) along the middle. Twice this gives ${withUnit(dipole(x), 'units')}. ${x === 180 ? 'Opposite arrows cancel completely.' : 'The molecule retains a net direction in this model.'}`,
    moves: [
      [180, 120, 90],
      [120, 180, 60],
      [90, 150, 105],
      [60, 90, 180],
    ],
    hint: 'Open the angle to reduce the length of the middle arrow. At a straight angle the two contributions cancel.',
    limits:
      'Arrowheads point towards the more electronegative ends. This symmetry model assumes two equal, fixed bond contributions. It is not a measured molecular dipole.',
    discuss: 'What changes if one bond arrow is longer than the other in a linear molecule?',
  },
  reactions: {
    ask: (x) => `With ${x} H₂ molecules and four O₂ molecules, how many H₂O molecules could form?`,
    target: (r, x) => `Make ${r} with ${x - countWater(x)} H₂ left over.`,
    intro:
      'Read 2H₂ + O₂ → 2H₂O as a counting rule. Each complete group needs two hydrogen molecules and one oxygen molecule. Start with four O₂ molecules and vary the supply of H₂.',
    input: 'Hydrogen molecules',
    unit: '',
    values: [2, 4, 6, 8, 10, 12],
    output: 'Maximum water yield',
    units: 'H₂O',
    measure: countWater,
    reasoning: (h) =>
      `There are ${h / 2} pairs of H₂ and four O₂. The smaller count permits ${countWater(h) / 2} complete groups. This leaves ${h - countWater(h)} H₂ and ${4 - countWater(h) / 2} O₂.`,
    moves: [
      [4, 10, 6],
      [10, 2, 8],
      [8, 6, 4],
      [2, 12, 10],
    ],
    hint: 'One O₂ can pair with two H₂. Once all four O₂ are used, adding H₂ only increases the leftover amount.',
    limits:
      'The equation gives a theoretical count at full conversion. It says nothing about mechanism, speed or how to perform a reaction.',
    discuss: 'Which two counts would you assert are conserved in a reaction simulation?',
  },
  mixtures: {
    ask: (x) => `What concentration would you measure in a final volume of ${x} mL?`,
    target: (r) => `Choose a volume that gives a concentration of ${r}.`,
    intro:
      'The model holds 4 millimoles of dissolved material. A millimole is one thousandth of a mole. Add or remove only solvent. The same particles can occupy a larger or smaller volume.',
    input: 'Final volume',
    unit: 'mL',
    values: [10, 16, 20, 25, 40, 50, 80, 100],
    output: 'Concentration',
    units: 'mol/L',
    measure: (v) => 4 / v,
    reasoning: (v) =>
      `4 mmol ÷ ${v} mL = ${fmt(4 / v)} mol/L. The two “milli” factors cancel. Doubling the volume halves the concentration.`,
    hint: 'Divide the amount, 4 mmol, by the concentration you want in mmol/mL. This gives the final volume.',
    limits:
      'All solute stays dissolved, none reacts and volumes are final solution volumes. The dots stand for equal shares of the solute.',
    discuss:
      'Which fields in a dataset let you distinguish a concentrated small sample from a dilute large one?',
  },
  energy: {
    ask: (x) => `How far would the temperature rise if the block weighed ${x} g?`,
    target: (r) => `Change the mass so the temperature rises by ${r}.`,
    intro:
      'Each model block receives 1,200 joules. Its specific heat capacity is 2 J/(g·K), so each gram needs two joules for a one-kelvin rise. The same energy is shared across every gram.',
    input: 'Block mass',
    unit: 'g',
    values: [15, 20, 25, 30, 40, 50, 60, 75, 100],
    output: 'Temperature rise',
    units: 'K',
    measure: (m) => 600 / m,
    reasoning: (m) =>
      `The whole block needs ${2 * m} J per kelvin. Divide 1,200 J by ${2 * m} J/K for a rise of ${600 / m} K. A temperature difference has the same numerical size in kelvin and degrees Celsius.`,
    hint: 'A heavier block has more heat capacity. Divide 600 by your target temperature rise to find the required mass in grams.',
    limits:
      'Heat loss, phase changes and temperature dependence of the specific heat are excluded. The gauge shows a change in temperature.',
    discuss:
      'Why might a heavier heat sink help during a short power surge yet still need airflow during continuous use?',
  },
  rates: {
    ask: (x) => `How much of the original sample remains after ${x} seconds?`,
    target: (r) => `Find the time at which ${r} remains.`,
    intro:
      'Start with 64 mmol of a substance that follows first-order decay. Its half-life is ten seconds. Each interval removes half of what is still present, so the amount lost gets smaller.',
    input: 'Elapsed time',
    unit: 's',
    values: [0, 10, 20, 30, 40, 50, 60],
    output: 'Amount remaining',
    units: 'mmol',
    measure: (t) => 64 * 2 ** (-t / 10),
    reasoning: (t) =>
      `Elapsed half-lives = ${t / 10}. Divide 64 by 2 raised to the power ${t / 10}. That leaves ${fmt(64 * 2 ** (-t / 10))} mmol.`,
    hint: 'Begin at 64 and halve until you reach the target amount. Count ten seconds for every halving.',
    limits:
      'This smooth curve describes a large population with a constant first-order rate coefficient. Individual reaction times are random.',
    discuss:
      'If a detector reads zero once the amount drops below 3 mmol, when does it stop seeing the sample?',
  },
  acids: {
    ask: (x) => `How large is the activity at pH ${x} compared with the pH 6 reference?`,
    target: (r) => `Find the pH that gives an activity ratio of ${r} relative to pH 6.`,
    intro:
      'pH measures hydrogen ion activity on a logarithmic scale. Activity describes the effective chemical concentration relative to a standard state. Use pH 6 as the reference. Each one-unit decrease multiplies the activity by ten.',
    input: 'Sample pH',
    unit: '',
    values: [2, 3, 4, 5, 6],
    output: 'Activity relative to pH 6',
    units: '×',
    measure: (x) => 10 ** (6 - x),
    reasoning: (x) =>
      `The difference is 6 − ${x} = ${6 - x}. Raise ten to that power. The activity ratio is ${10 ** (6 - x)} to 1.`,
    hint: 'Begin at pH 6 and count how often you must multiply the reference activity by ten. Move down one pH unit per multiplication.',
    limits:
      'Each rung represents a factor of ten. The model compares activities directly. Concentration ratios approximate them only under suitable dilute conditions.',
    discuss:
      'Why could averaging two pH readings give a misleading estimate of the mean hydrogen ion activity?',
  },
  cells: {
    ask: (x) => `How long will this battery last if the sensor draws ${x} W?`,
    target: (r) => `Choose a power demand that gives a runtime of ${r}.`,
    intro:
      'A sensor has 12 watt-hours of usable battery energy. A steady power demand of one watt spends one watt-hour each hour. Change the demand and compare the time until the energy runs out.',
    input: 'Load power',
    unit: 'W',
    values: [1, 2, 3, 4, 6, 8, 12],
    output: 'Runtime',
    units: 'h',
    measure: (w) => 12 / w,
    reasoning: (w) =>
      `12 Wh ÷ ${w} W = ${fmt(12 / w)} h. The area under the power-versus-time line stays at 12 Wh even as the height changes.`,
    hint: 'Divide the fixed energy by the desired time to find the power. Halving power doubles runtime.',
    limits:
      'Usable energy already includes any losses. The model assumes constant power and ignores changes in usable energy with load and temperature.',
    discuss:
      'Which current, voltage and timing measurements would you want for a sensor that sleeps between readings?',
  },
  carbon: {
    ask: (x) => `If the second chain has molar mass ${x} kg/mol, what is the number average?`,
    target: (r) => `Change the second chain to give a number average of ${r}.`,
    intro:
      'Picture two polymer chains. One has molar mass 10 kg/mol. Choose the mass of the second. A number average gives each chain one vote. A mass average gives a heavier chain a larger vote.',
    input: 'Second chain',
    unit: 'kg/mol',
    values: [10, 20, 30, 40, 50, 60],
    output: 'Number average',
    units: 'kg/mol',
    measure: (m) => (10 + m) / 2,
    reasoning: (m) =>
      `The number average is (10 + ${m}) ÷ 2 = ${(10 + m) / 2} kg/mol. Weighting by mass gives (10² + ${m}²) ÷ (10 + ${m}) ≈ ${fmt(massAverage(m))} kg/mol.`,
    hint: 'Twice the target number average is the sum of the two molar masses. One chain contributes 10 kg/mol.',
    limits:
      'The sample contains exactly one of each chain. Each drawn bead represents 5 kg/mol. The path on the page is a counting aid.',
    discuss:
      'If a sample contains a few very long chains, which reported average is more sensitive to them?',
  },
  solids: {
    ask: (x) => `What energy does one photon at ${x} nm carry?`,
    target: (r) => `Find the wavelength of a photon with energy ${r}.`,
    intro:
      'A model semiconductor has a 2.00 eV energy gap. A shorter vacuum wavelength means a more energetic photon. Use 1,240 eV·nm divided by wavelength to estimate photon energy.',
    input: 'Wavelength',
    unit: 'nm',
    values: [310, 400, 500, 620, 775, 1000, 1240],
    output: 'Photon energy',
    units: 'eV',
    measure: (w) => 1240 / w,
    reasoning: (w) =>
      `1,240 ÷ ${w} gives ${fmt(1240 / w)} eV. ${w === 620 ? 'This is the model gap threshold.' : w < 620 ? 'The photon has enough energy to span the gap.' : 'This photon has less energy than the gap.'}`,
    moves: [
      [620, 400, 1000],
      [500, 775, 620],
      [1240, 500, 310],
      [400, 620, 775],
    ],
    hint: 'Wavelength times photon energy stays at about 1,240 eV·nm. Divide that product by the required energy.',
    limits:
      'This compares energies only. Defects, indirect transitions and absorption probability affect real devices. The illustration uses schematic colours.',
    discuss: 'Why could a photon above the gap still pass through a very thin sample?',
  },
  sensors: {
    ask: (x) => `The measured signal is ${x.toFixed(2)}. What concentration does the line predict?`,
    target: (r) => `Find the signal expected from a ${r} standard.`,
    intro:
      'A sensor reads 0.10 for a blank and gains 0.20 per millimole per litre (mM). Its standards span 0 to 5 mM. Use the calibration line to read a concentration from a measured signal.',
    input: 'Measured signal',
    unit: '',
    values: [0.1, 0.3, 0.5, 0.7, 0.9, 1.1],
    output: 'Concentration',
    units: 'mM',
    measure: (s) => Math.round((s - 0.1) / 0.2),
    reasoning: (s) =>
      `Subtract the blank, then divide by the slope. (${s.toFixed(2)} − 0.10) ÷ 0.20 = ${Math.round((s - 0.1) / 0.2)} mM. The units of the slope convert signal to concentration.`,
    hint: 'Work forwards from the goal. Multiply the target concentration by 0.20 and restore the blank signal of 0.10.',
    limits:
      'The straight line represents an ideal calibration over the standards shown. Check an unused standard and estimate measurement uncertainty before relying on an unknown.',
    discuss:
      'If the blank drifts upward while the slope stays fixed, which way will the old calibration bias the reported concentration?',
  },
  quantum: {
    ask: (x) => `How much energy does the state with n = ${x} have?`,
    target: (r) => `Choose the state whose energy is ${r}.`,
    intro:
      'Confine one particle to an ideal one-dimensional box of fixed width. Its wavefunction vanishes at both walls. The state number n counts half-waves. Energy in units of the ground energy E₁ equals n squared.',
    input: 'State number n',
    unit: '',
    values: [1, 2, 3, 4, 5, 6],
    output: 'Energy',
    units: 'E₁',
    measure: (n) => n * n,
    reasoning: (n) =>
      `The box fits ${n} half-wave${n === 1 ? '' : 's'} and has ${n - 1} interior node${n === 2 ? '' : 's'}. The energy ratio Eₙ/E₁ = ${n}² = ${n * n}. Closely spaced nodes mean more rapid variation in space.`,
    hint: 'The state number is the positive square root of the energy ratio. Ignore the two wall nodes when checking your count.',
    limits:
      'An infinite well has perfectly rigid walls. The curve is a signed amplitude. Probability density is its squared magnitude. The horizontal axis is position, not time.',
    discuss:
      'Why do the positive and negative lobes both contribute to the probability of finding the particle?',
  },
  simulation: {
    ask: (x) => `What signed force acts on the particle at x = ${fmt(x)}?`,
    target: (r) => `Move the particle to a position where the force reads ${r}.`,
    intro:
      'In reduced units a spring has potential energy U = x². The slope of this curve is 2x. The force is the negative slope. It pushes a displaced particle downhill towards x = 0.',
    input: 'Position x',
    unit: '',
    values: [-3, -2, -1, 0, 1, 2, 3],
    output: 'Signed force',
    units: 'units',
    measure: (x) => -2 * x,
    reasoning: (x) =>
      `At x = ${fmt(x)}, the slope is ${fmt(2 * x)}. Reversing its sign gives a force of ${fmt(-2 * x)}. ${x === 0 ? 'The tangent is horizontal here.' : 'The force points towards the minimum.'}`,
    moves: [
      [1, -2, 3],
      [-1, 0, -3],
      [0, 3, -1],
      [-3, 2, 1],
    ],
    hint: 'Divide the desired force by −2. A positive force occurs to the left of the minimum.',
    limits:
      'This harmonic model uses one coordinate and reduced units. The graph is potential energy versus position. The force arrow lies along the position axis.',
    discuss: 'How would you test the sign of a force routine with a symmetric pair of displacements?',
  },
  transport: {
    ask: (x) => `How far has the cloud spread in RMS distance after ${x} second${x === 1 ? '' : 's'}?`,
    target: (r) => `Find the time at which the RMS distance reaches ${r}.`,
    intro:
      'Particles start at the origin and diffuse freely along a line with D = 2 µm²/s. Their average displacement is zero. Their root-mean-square distance (RMS) grows as the square root of 2Dt.',
    input: 'Elapsed time',
    unit: 's',
    values: [1, 4, 9, 16, 25, 36],
    output: 'RMS distance',
    units: 'µm',
    measure: (t) => Math.sqrt(4 * t),
    reasoning: (t) =>
      `The mean-square displacement is 2 × 2 × ${t} = ${4 * t} µm². Its square root is ${Math.sqrt(4 * t)} µm. Doubling that distance takes four times as long.`,
    hint: 'Square the goal distance, then divide by twice the diffusion coefficient. Use the time in seconds.',
    limits:
      'The curve is the ideal one-dimensional probability density for an unbounded medium without drift. Some probability can lie outside the plotted window.',
    discuss: 'What would happen to the centre of this distribution if the fluid started moving steadily?',
  },
  data: {
    ask: (x) => `What MAE will you report if you accept the first ${x} predictions?`,
    target: (r) => `Adjust the number of accepted predictions to obtain an MAE of ${r}.`,
    intro:
      'Rank six validation molecules by a confidence score, highest first. Their absolute prediction errors are 1, 1, 4, 6, 8 and 10 K. Change how many predictions you accept. Mean absolute error (MAE) averages the errors of the accepted cases.',
    input: 'Accepted predictions',
    unit: '',
    values: [2, 3, 4, 5, 6],
    output: 'Accepted MAE',
    units: 'K',
    measure: meanError,
    reasoning: (n) =>
      `(${errors.slice(0, n).join(' + ')}) ÷ ${n} = ${fmt(meanError(n))} K. Coverage is ${n} out of 6, or ${fmt((n * 100) / 6, 1)}%. A lower error can come from handling fewer cases.`,
    hint: 'Include cases from the left. Sum the errors of the included bars and divide by their number. Count only the accepted predictions.',
    limits:
      'This tiny synthetic validation set illustrates selective prediction. Set the threshold on validation data, then evaluate the frozen rule on independent test molecules.',
    discuss:
      'What costs belong in a comparison if a rejected molecule needs an expensive measurement instead?',
  },
}

export function withUnit(n: number, unit: string) {
  if (unit === 'units' && Number(n.toFixed(2)) === 1) unit = 'unit'
  return fmt(n) + (unit ? (unit === '°' || unit === '×' ? '' : ' ') + unit : '')
}

export function scenario(topic: Topic, variant: number) {
  const m = models[topic]
  const v = m.values
  const [start, test, goal] =
    m.moves?.[variant] ??
    [
      [v[0], v[2], v[v.length - 2]],
      [v[v.length - 1], v[1], v[2]],
      [v[1], v[v.length - 1], v[0]],
      [v[2], v[0], v[3]],
    ][variant]
  const result = (x: number) => withUnit(m.measure(x), m.units)
  const correct = result(test)
  // Distractors are plausible readings from other settings. Keep duplicates
  // out even on a plateau where two input states can have the same result.
  const alternatives = [...new Set([result(start), ...v.map(result)])].filter((x) => x !== correct)
  const choices = [alternatives[0], alternatives.at(-1)!]
  choices.splice((variant + topic.length) % 3, 0, correct)
  return {
    start,
    test,
    goal,
    correct,
    choices,
    question: m.ask(test),
    target: m.target(result(goal), goal),
  }
}
