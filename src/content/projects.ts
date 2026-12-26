import { number, type Numeric } from './schema'
import { projectTitles } from './projectTitles'
import { course } from './catalogue'
type Brief = {
  lab: string
  context: string
  headings: string[]
  rows: number[][]
  tasks: [string, string, string, string]
  check: Numeric
  extension: string
  python: string
}
const code = (...lines: string[]) => lines.join('\n')
const briefs: Record<string, Brief> = {
  matter: {
    lab: 'density',
    context:
      'A fabrication team wants a 100 nm aluminium layer on one side of each test coupon. The mass column records only the added layer. Write a small acceptance report for a ±5 nm tolerance, including the endpoints.',
    headings: ['coupon', 'mass_ug', 'area_cm2', 'rho_g_cm3'],
    rows: [
      [1, 270, 10, 2.7],
      [2, 256.5, 10, 2.7],
      [3, 430, 15, 2.7],
      [4, 510, 20, 2.7],
      [5, 567, 20, 2.7],
    ],
    tasks: [
      'Derive the factor that converts µg, g/cm³ and cm² into nm. Include the units in your report.',
      'Calculate thickness for each coupon. Reject rows with zero or negative area or density.',
      'Write an inclusive tolerance check and test values just below and above both edges.',
      'Plot thickness by coupon. Recommend which samples need a second measurement if the balance reads within ±2 µg.',
    ],
    check: number(
      'How many coupons pass the nominal thickness test?',
      3,
      'coupons',
      'The thicknesses are 100, 95, 106.17, 94.44 and 105 nm. Coupons 1, 2 and 5 pass.',
    ),
    extension:
      'Propagate both balance and area uncertainty using extreme bounds. Separate guaranteed passes from ambiguous cases.',
    python: code(
      'def thickness(row):',
      '    _, m, a, rho = row',
      '    if a <= 0 or rho <= 0 or m < 0:',
      '        raise ValueError("Invalid physical input")',
      '    return 10 * m / (a * rho)',
      'values = [thickness(row) for row in rows]',
      'answer = sum(95 - 1e-9 <= v <= 105 + 1e-9 for v in values)',
      'print(values)',
    ),
  },
  atoms: {
    lab: 'atom',
    context:
      'A teaching archive contains proposed silicon ions. The archive claims every row is internally consistent. Validate identifiers using particle counts alone, without inferring nuclear stability.',
    headings: ['id', 'protons', 'neutrons', 'electrons', 'claimed_A', 'claimed_charge'],
    rows: [
      [1, 14, 14, 14, 28, 0],
      [2, 14, 15, 13, 29, 1],
      [3, 14, 16, 15, 31, -1],
      [4, 13, 14, 13, 27, 0],
      [5, 14, 16, 16, 30, 2],
      [6, 14, 16, 16, 30, -2],
    ],
    tasks: [
      'Write the rules for silicon identity, mass number and signed charge.',
      'Return the failing fields for each record. Keep an otherwise consistent aluminium atom distinct from a mislabelled mass.',
      'Group valid rows by mass number and verify one charged example in the atom builder.',
      'Add a test that changes just the electron count and checks that the isotope label stays fixed.',
    ],
    check: number(
      'How many records are consistent silicon entries?',
      3,
      'rows',
      'Rows 1, 2 and 6 satisfy Z = 14, A = Z + N and q = Z − electrons. Row 4 is internally consistent but describes aluminium.',
    ),
    extension:
      'Design a reversible record format that can represent a missing neutron count without silently treating it as zero.',
    python: code(
      'def valid(r):',
      '    _, z, n, electrons, a, q = r',
      '    return z == 14 and a == z + n and q == z - electrons',
      'valid_ids = [r[0] for r in rows if valid(r)]',
      'answer = len(valid_ids)',
      'print(valid_ids)',
    ),
  },
  bonds: {
    lab: 'molecules',
    context:
      'A molecule viewer has a camera that can distort apparent angles. Recover the water angle from idealised 3D coordinates in ångströms. The first site is oxygen and the other two are hydrogens.',
    headings: ['site', 'x_A', 'y_A', 'z_A'],
    rows: [
      [1, 1, 1, 1],
      [2, 1.7574, 1.586, 1],
      [3, 0.2426, 1.586, 1],
    ],
    tasks: [
      'Subtract the oxygen position from each hydrogen position to obtain two bond vectors.',
      'Calculate the angle using a normalised dot product. Check the vector lengths before division.',
      'Add the same translation to all three sites and rotate all coordinates about one axis. Confirm the result is unchanged.',
      'Compare with the water viewer and explain why a bent object with equal O–H bonds can have a net dipole.',
    ],
    check: number(
      'What is the H–O–H angle to the nearest tenth of a degree?',
      104.5,
      '°',
      'Both vectors have length about 0.958 Å. Their normalised dot product is close to −0.251, giving about 104.5°.',
      0.1,
    ),
    extension:
      'Use the molecule lab’s CSV to list every unique H–C–H angle in methane. Report the mean and maximum deviation.',
    python: code(
      'import math',
      'o, h1, h2 = [r[1:] for r in rows]',
      'u, v = [[a - b for a, b in zip(h, o)] for h in (h1, h2)]',
      'dot = sum(a*b for a, b in zip(u, v))',
      'cosine = dot / (math.hypot(*u) * math.hypot(*v))',
      'answer = math.degrees(math.acos(max(-1, min(1, cosine))))',
    ),
  },
  reactions: {
    lab: 'balance',
    context:
      'Test whether a symbolic equation conserves every element. Each row gives coefficients for a C₃H₈ + b O₂ → c CO₂ + d H₂O. Use signed residuals to explain failures.',
    headings: ['case', 'a', 'b', 'c', 'd'],
    rows: [
      [1, 1, 5, 3, 4],
      [2, 2, 10, 6, 8],
      [3, 1, 4, 3, 4],
      [4, 1, 5, 4, 4],
      [5, 3, 15, 9, 12],
    ],
    tasks: [
      'Construct a three-row atom-count matrix with reactant columns positive and product columns negative.',
      'Multiply by each coefficient vector and label the carbon, hydrogen and oxygen residuals.',
      'Use the greatest common divisor to reduce balanced cases to their smallest whole-number form.',
      'Compare with a second equation from the lab. Explain why the zero vector should be rejected.',
    ],
    check: number(
      'How many coefficient sets conserve all atoms before reduction?',
      3,
      'sets',
      'The residuals are 3a − c, 8a − 2d and 2b − 2c − d. Cases 1, 2 and 5 give three zeros.',
    ),
    extension:
      'Write a small bounded search that finds the first positive integer solution in increasing order of coefficient sum.',
    python: code(
      'def residual(row):',
      '    _, a, b, c, d = row',
      '    return (3*a-c, 8*a-2*d, 2*b-2*c-d)',
      'answer = sum(min(r[1:]) > 0 and not any(residual(r)) for r in rows)',
      'print([residual(r) for r in rows])',
    ),
  },
  mixtures: {
    lab: 'dilute',
    context:
      'A virtual calibration bench needs five concentrations at equal final volume. Each row is independent. The transfer device in the simulation moves whole millilitres only.',
    headings: ['stock_mM', 'target_mM', 'final_mL'],
    rows: [
      [100, 5, 100],
      [100, 12.5, 100],
      [100, 20, 100],
      [200, 25, 100],
      [200, 30, 100],
    ],
    tasks: [
      'Use solute conservation to compute the stock volume needed for each target.',
      'Flag any row that cannot be matched exactly by a whole-millilitre transfer.',
      'Compare rounding down and up for one flagged case. Report both resulting concentrations and errors.',
      'Find an alternative final volume that allows exact transfers. Verify two rows in the virtual bench.',
    ],
    check: number(
      'How many targets can be reached exactly with the given volumes?',
      3,
      'targets',
      'The ideal transfers are 5, 12.5, 20, 12.5 and 15 mL. Three are whole numbers.',
    ),
    extension:
      'Search final volumes from 20 to 200 mL and minimise total stock use subject to whole transfers and exact concentrations.',
    python: code(
      'from fractions import Fraction',
      'volumes = [Fraction(str(c))*v/Fraction(str(stock)) for stock, c, v in rows]',
      'answer = sum(x.denominator == 1 for x in volumes)',
      'print(volumes)',
    ),
  },
  energy: {
    lab: 'heat',
    context:
      'A model sensor board heats a 50 g aluminium spreader starting at 20 °C. The heat capacity is 0.90 J/(g·K). Treat the listed intervals as consecutive, with all input power converted to heat and no losses.',
    headings: ['interval', 'duration_s', 'power_W'],
    rows: [
      [1, 30, 4],
      [2, 15, 8],
      [3, 45, 2],
      [4, 30, 4],
    ],
    tasks: [
      'Draw the system boundary and state the sign of energy entering it.',
      'Calculate interval energy and cumulative temperature at each change in power.',
      'Replace the schedule with its time-weighted mean power. Compare the predicted final temperature.',
      'Repeat for copper with c = 0.385 J/(g·K). Describe one measurement needed to model heat loss.',
    ],
    check: number(
      'What is the estimated final temperature for aluminium?',
      30,
      '°C',
      'The four intervals supply 120 + 120 + 90 + 120 = 450 J. The temperature rise is 450 / 45 = 10 K.',
      0.01,
    ),
    extension:
      'Introduce a loss term proportional to temperature above the environment and test convergence as the integration step decreases.',
    python: code(
      'temperature = 20',
      'for interval, seconds, watts in rows:',
      '    temperature += seconds * watts / (50 * 0.90)',
      '    print(interval, temperature)',
      'answer = temperature',
    ),
  },
  rates: {
    lab: 'rates',
    context:
      'A virtual detector measures a signal proportional to a decaying reactant. A small background signal remains even with no reactant present. Test whether the corrected measurements fit first-order decay.',
    headings: ['time_s', 'signal', 'background'],
    rows: [
      [0, 82, 2],
      [10, 42.3, 2],
      [20, 21.9, 2],
      [30, 12, 2],
      [40, 7, 2],
    ],
    tasks: [
      'Subtract background and explain why taking a logarithm first would bias the result.',
      'Compute a half-life estimate from consecutive observations. Flag any nonpositive corrected values.',
      'Fit ln(signal − background) against time using all rows. Compare the slope with an endpoint estimate.',
      'Use the model to forecast the observed signal at 50 s, including the background. Discuss the effect of detector noise.',
    ],
    check: number(
      'Using just the endpoints after background correction, what is the half-life?',
      10,
      's',
      'The corrected signal drops from 80 to 5 in 40 seconds. A factor of 16 means four halvings.',
      0.01,
    ),
    extension:
      'Add a known noise floor. Compare a fit on the raw scale with a log fit and explain the weighting of late readings.',
    python: code(
      'from math import log',
      't0, s0, b0 = rows[0]',
      't1, s1, b1 = rows[-1]',
      'answer = (t1 - t0) * log(2) / log((s0-b0)/(s1-b1))',
    ),
  },
  acids: {
    lab: 'buffer',
    context:
      'Four virtual buffer samples start at the same pH. The challenge is to identify which can absorb a model acid dose without shifting by more than 0.25 pH units. Assume pKₐ = 4.76.',
    headings: ['sample', 'HA_mmol', 'A_minus_mmol', 'added_H_mmol'],
    rows: [
      [1, 2, 2, 1],
      [2, 5, 5, 1],
      [3, 10, 10, 1],
      [4, 1, 1, 1],
    ],
    tasks: [
      'Calculate the initial acid-to-base ratios and pH values.',
      'Update each inventory using one-to-one neutralisation. Flag exhausted samples before evaluating a logarithm.',
      'Estimate each valid pH change. Count only valid samples within the allowed shift.',
      'Plot shift against starting inventory and explain why matching pH alone does not imply matching capacity.',
    ],
    check: number(
      'How many samples stay within the 0.25-unit limit?',
      2,
      'samples',
      'Changes for the first three are about −0.477, −0.176 and −0.087. Samples 2 and 3 pass. Sample 4 exhausts the conjugate base.',
    ),
    extension:
      'Derive an inequality for the smallest equal starting inventory that passes at a given acid dose. Check it with the sliders.',
    python: code(
      'from math import log10',
      'changes = []',
      'for _, acid, base, dose in rows:',
      '    if base > dose:',
      '        changes.append(log10((base-dose)/(acid+dose)) - log10(base/acid))',
      'answer = sum(abs(d) <= .25 for d in changes)',
      'print(changes)',
    ),
  },
  cells: {
    lab: 'capacity',
    context:
      'A remote sensor repeats a one-minute cycle. The three modes draw power at the regulated output. Estimate idealised runtime for a 3.7 V, 2.0 Ah source feeding an 80% efficient converter.',
    headings: ['mode', 'duration_s', 'power_W'],
    rows: [
      [1, 48, 0.005],
      [2, 10, 0.1],
      [3, 2, 1],
    ],
    tasks: [
      'Check that the sleep, measure and transmit durations add up to one minute. Calculate joules consumed in each mode.',
      'Divide total energy per cycle by cycle duration. Explain why an unweighted average of the powers fails.',
      'Calculate useful watt-hours and runtime. Enter your mean load in watts in the battery lab. Cross-check the runtime and save a link to the model settings.',
      'Halve transmit duration and put the saved second into sleep mode. Compare this change with a 10% capacity increase.',
    ],
    check: number(
      'What is the time-weighted mean load in milliwatts?',
      54,
      'mW',
      'The modes draw 0.24, 1.00 and 2.00 J. Divide 3.24 J by 60 s to get 0.054 W, or 54 mW.',
      0.01,
    ),
    extension:
      'Plot runtime against duty cycle at three efficiencies. State why actual cutoff, ageing and temperature make this a model estimate.',
    python: code(
      'seconds = sum(r[1] for r in rows)',
      'energy_j = sum(t * p for _, t, p in rows)',
      'mean_w = energy_j / seconds',
      'answer = mean_w * 1000',
      'print("Ideal runtime (h)", 3.7 * 2 * 0.8 / mean_w)',
    ),
  },
  carbon: {
    lab: 'polymer',
    context:
      'Two idealised polyethylene batches have the same number-average chain length. Test whether that single number captures the difference in their mass distributions. Ignore end groups and use 28.054 g/mol per repeat unit.',
    headings: ['batch', 'chains', 'units_per_chain'],
    rows: [
      [1, 90, 100],
      [1, 10, 1000],
      [2, 100, 190],
    ],
    tasks: [
      'Compute the number of chains and repeat units in each batch. Verify the number-average degrees of polymerisation.',
      'Compute the mass-weighted average and dispersity for each batch.',
      'Make a pair of bar charts for the first batch. Show both the fraction of chains and the fraction of mass in each population.',
      'Use the polymer lab to test a still smaller fraction of long chains. Explain which average changes faster and why.',
    ],
    check: number(
      'What percentage of the first batch’s repeat units belong to the ten long chains?',
      (10000 / 19000) * 100,
      '%',
      'The ten long chains contain 10,000 of 19,000 units, despite being just 10% of the chains.',
      0.05,
    ),
    extension:
      'Find a third distribution with the same number average but larger dispersity. Avoid predicting bulk strength from dispersity alone.',
    python: code(
      'batch = [(count, size) for b, count, size in rows if b == 1]',
      'units = sum(n*s for n, s in batch)',
      'mean_n = units / sum(n for n, _ in batch)',
      'mean_w = sum(n*s*s for n, s in batch) / units',
      'answer = 100 * sum(n*s for n, s in batch if s == 1000) / units',
      'print(mean_n, mean_w, mean_w/mean_n)',
    ),
  },
  solids: {
    lab: 'bands',
    context:
      'A detector team has six candidate illumination wavelengths. Screen them against approximate room-temperature band gaps for germanium, silicon and gallium arsenide. Treat the energy comparison as a first filter.',
    headings: ['source', 'wavelength_nm'],
    rows: [
      [1, 450],
      [2, 650],
      [3, 940],
      [4, 1080],
      [5, 1200],
      [6, 1550],
    ],
    tasks: [
      'Convert each wavelength to photon energy using hc ≈ 1,239.84 eV nm.',
      'Compare energies with 0.66, 1.12 and 1.42 eV respectively. Create a pass matrix for the three materials.',
      'Compute each cutoff wavelength and verify your boundary cases in the detector lab.',
      'Recommend candidates for 940 nm and 1,550 nm. List two missing device properties you would need before choosing a real detector.',
    ],
    check: number(
      'How many sources meet the silicon gap test?',
      4,
      'sources',
      'Silicon’s idealised threshold is about 1,107 nm. The first four wavelengths are shorter.',
    ),
    extension:
      'Vary each assumed gap by ±0.05 eV. Identify which classifications depend on the approximation and which stay fixed.',
    python: code(
      'energies = [1239.84 / wavelength for _, wavelength in rows]',
      'for gap in (0.66, 1.12, 1.42):',
      '    print(gap, [v >= gap for v in energies])',
      'answer = sum(v >= 1.12 for v in energies)',
    ),
  },
  sensors: {
    lab: 'optics',
    context:
      'A synthetic optical sensor reports a raw count including a constant dark offset of 100. Standard 0 is the reference beam. ID 4 is an unknown, with −1 in the concentration column as a missing-value code.',
    headings: ['id', 'standard_mM', 'raw_count'],
    rows: [
      [0, 0, 10100],
      [1, 1, 6409.57],
      [2, 2, 4081.07],
      [3, 3, 2611.89],
      [4, -1, 3262.28],
    ],
    tasks: [
      'Separate the unknown before fitting. Subtract the dark signal from each measurement, including the reference.',
      'Compute T = corrected count divided by corrected reference. Reject nonpositive ratios before taking −log₁₀ T.',
      'Estimate a zero-intercept calibration slope from the standards. Convert the unknown absorbance back into concentration.',
      'Recompute without dark correction. Explain how the bias changes as a measurement approaches the floor.',
    ],
    check: number(
      'What is the corrected concentration estimate for the unknown?',
      2.5,
      'mM',
      'Its corrected transmission is 0.31623, giving absorbance 0.500. The standard slope is about 0.200 per mM.',
      0.005,
    ),
    extension:
      'Perturb each count by ±10. Compare the resulting concentration uncertainty for a transparent and a strongly absorbing sample.',
    python: code(
      'from math import log10',
      'dark = 100',
      'ref = rows[0][2] - dark',
      'obs = [(c, -log10((v-dark)/ref)) for _, c, v in rows]',
      'train = [(c, a) for c, a in obs if c >= 0]',
      'slope = sum(c*a for c,a in train) / sum(c*c for c,_ in train)',
      'answer = next(a for c,a in obs if c < 0) / slope',
    ),
  },
  quantum: {
    lab: 'wave',
    context:
      'A program exports a second-state standing wave in a 1 nm box. The values have the correct shape but arbitrary scale. Convert them into a normalised one-dimensional wavefunction.',
    headings: ['x_nm', 'amplitude'],
    rows: [
      [0, 0],
      [0.125, 0.70710678],
      [0.25, 1],
      [0.375, 0.70710678],
      [0.5, 0],
      [0.625, -0.70710678],
      [0.75, -1],
      [0.875, -0.70710678],
      [1, 0],
    ],
    tasks: [
      'Plot the signed amplitude and its square on separate axes. Mark the central node.',
      'Integrate the squared samples with the trapezoid rule using the actual grid spacing.',
      'Scale the wavefunction so the squared integral is one. Calculate the probability in the left half of the box.',
      'Compare with the wave lab. Repeat the computation using a grid twice as fine and a deliberately under-resolved grid.',
    ],
    check: number(
      'By what positive factor should you multiply the supplied amplitudes?',
      Math.SQRT2,
      '',
      'The squared samples integrate to about 0.5. The amplitude needs a factor 1/√0.5. The resulting wavefunction has units nm⁻½.',
      0.001,
    ),
    extension:
      'For a higher state, choose a grid whose nodes accidentally coincide with wavefunction zeros. Devise a resolution test to catch this failure.',
    python: code(
      'from math import sqrt',
      'area = sum((x1-x0)*(a0*a0+a1*a1)/2',
      '           for (x0,a0),(x1,a1) in zip(rows, rows[1:]))',
      'answer = 1 / sqrt(area)',
      'print("Normalised area", area * answer**2)',
    ),
  },
  simulation: {
    lab: 'verlet',
    context:
      'A numerical oscillator has unit mass and unit spring constant. It starts at position 1 with zero velocity. Benchmark explicit Euler and velocity Verlet over the same elapsed time of two reduced units.',
    headings: ['dt', 'steps'],
    rows: [
      [0.2, 10],
      [0.1, 20],
      [0.05, 40],
      [0.025, 80],
    ],
    tasks: [
      'Implement both integrators using a = −x. In explicit Euler, use the previous position and velocity in both updates.',
      'Record total energy at every step. Check each run ends at t = 2.',
      'Tabulate the final drift and maximum absolute error relative to E₀ = 0.5. Compare against the twenty-step lab.',
      'Plot error against time step on logarithmic axes. Separate computational cost per step from accuracy at fixed total time.',
    ],
    check: number(
      'For dt = 0.1, what is the final relative energy increase in explicit Euler?',
      100 * (1.01 ** 20 - 1),
      '%',
      'Euler multiplies x² + v² by 1 + dt² each step. After twenty steps the increase is about 22.02%.',
      0.05,
    ),
    extension:
      'Record the error in the oscillation phase at a much later time. Explain why small energy drift alone cannot guarantee a correct trajectory.',
    python: code(
      'def euler_drift(dt, steps):',
      '    x, v = 1.0, 0.0',
      '    for _ in range(steps):',
      '        x, v = x + v*dt, v - x*dt',
      '    return 100 * (x*x + v*v - 1)',
      'answer = euler_drift(*rows[1])',
      'print([euler_drift(*row) for row in rows])',
    ),
  },
  transport: {
    lab: 'diffusion',
    context:
      'Four synthetic tracers start at the origin on a line. A colleague reports that the group has not moved because the mean position is zero. Build a different summary of its motion.',
    headings: ['time_s', 'x1_um', 'x2_um', 'x3_um', 'x4_um'],
    rows: [
      [0, 0, 0, 0, 0],
      [1, -3, -1, 1, 3],
      [4, -6, -2, 2, 6],
      [9, -9, -3, 3, 9],
    ],
    tasks: [
      'Calculate mean position, mean-square displacement and RMS distance at every time.',
      'Fit a line through the origin to MSD vs time. Translate its slope into a one-dimensional diffusion coefficient.',
      'Use the random walk lab to compare several fixed seeds. Distinguish sampling error from model error.',
      'Plot RMS versus time and √time. Explain which plot is linear and why zero mean is compatible with spreading.',
    ],
    check: number(
      'What is the inferred diffusion coefficient for these pedagogical data?',
      2.5,
      'µm²/s',
      'MSD rises by 5 µm² per second. In one dimension its slope is 2D, giving D = 2.5 µm²/s.',
      0.01,
    ),
    extension:
      'Add a uniform drift velocity to every trajectory. Compute the spread after subtracting the ensemble mean and compare it with the raw MSD.',
    python: code(
      'msd = [(t, sum(x*x for x in xs)/len(xs)) for t, *xs in rows]',
      'slope = sum(t*m for t,m in msd) / sum(t*t for t,_ in msd)',
      'answer = slope / 2',
      'print(msd)',
    ),
  },
  data: {
    lab: 'fit',
    context:
      'A toy benchmark uses a single descriptor to predict a chemical response in arbitrary units. Families 1 and 2 form the training set. Family 3 is held out to test a shift to a different chemical family.',
    headings: ['family', 'feature', 'response'],
    rows: [
      [1, 1, 3],
      [1, 2, 5],
      [2, 3, 7],
      [2, 4, 9],
      [3, 3, 8],
      [3, 4, 11],
      [3, 5, 14],
    ],
    tasks: [
      'Freeze the family split. Verify that no family identifier appears in both sets.',
      'Fit the training mean and an ordinary least-squares line on identical training rows. Never use the family identifier as the feature.',
      'Compute MAE for both models on the same three held-out rows. Report each signed residual as prediction minus observation.',
      'Write a short model card with the training range, sample count, an extrapolation warning and a proposed next measurement.',
    ],
    check: number(
      'How much lower is the line’s held-out MAE than the training-mean baseline’s MAE?',
      3,
      'signal units',
      'The training mean is 6, for a held-out MAE of 5. The line 1 + 2x predicts 7, 9 and 11, for MAE 2. The improvement is 3.',
      0.001,
    ),
    extension:
      'Rotate the held-out family and publish every fold alongside the pooled error. Discuss why a result from seven rows gives weak evidence about future chemistry.',
    python: code(
      'from statistics import mean',
      'train = [(x,y) for f,x,y in rows if f != 3]',
      'test = [(x,y) for f,x,y in rows if f == 3]',
      'mx = mean(x for x,y in train)',
      'my = mean(y for x,y in train)',
      'm = sum((x-mx)*(y-my) for x,y in train) / sum((x-mx)**2 for x,y in train)',
      'mae = lambda predict: mean(abs(predict(x) - y) for x,y in test)',
      'answer = mae(lambda _: my) - mae(lambda x: my + m*(x-mx))',
    ),
  },
}
export const projects = course.map((chapter) => ({
  chapter,
  title: projectTitles[chapter.id],
  ...briefs[chapter.id],
}))
export type Project = (typeof projects)[number]
