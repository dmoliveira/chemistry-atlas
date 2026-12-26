import { number, type Numeric } from '../content/schema'
import type { MathsId } from '../content/maths'

type Exercise = [question: Numeric, strategy: string]
export type Concept = {
  idea: string
  prompt: string
  label: string
  unit: string
  ticks: number[]
  start: number
  output: string
  result: (x: number) => number
  rule: (x: number) => string
  notice: string
  exercises: [Exercise, Exercise, Exercise]
}
export const pretty = (n: number) => String(+n.toPrecision(7)).replace('-', '−')
export const angle = (degree: number) => (degree * Math.PI) / 180
export const signed = (n: number) => (n > 0 ? '+' + pretty(n) : pretty(n))
const product = (x: number) => 10 ** x

export const concepts: Record<MathsId, Concept> = {
  fractions: {
    idea: 'A fraction compares a part with a whole. First decide what belongs in the whole. A solution includes both the dissolved material and the solvent. Percent means how many parts there would be in 100.',
    prompt:
      'A 20 g sample contains salt and sand. Each tile represents one gram. How much salt would fill a quarter of the grid?',
    label: 'Salt in 20 g',
    unit: 'g',
    ticks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    start: 4,
    output: 'Mass percent',
    result: (x) => 5 * x,
    rule: (x) => x + ' g ÷ 20 g × 100 = ' + 5 * x + '%',
    notice:
      'One gram is one twentieth of the sample. The endpoints represent salt alone or sand alone. Each step adds five percentage points. The masses must use the same unit.',
    exercises: [
      [
        number(
          'A 50 g solution contains 8 g of salt. What is the salt percentage by mass?',
          16,
          '%',
          '8 ÷ 50 gives 0.16. Multiply by 100 to express it as a percentage.',
        ),
        'The 50 g already includes the salt. Use that as the denominator.',
      ],
      [
        number(
          'A dry mix combines 9 g of pigment and 27 g of binder. What fraction of the total is pigment? Enter a decimal.',
          0.25,
          '',
          'The total is 36 g. The fraction is 9 ÷ 36 = 0.25.',
        ),
        'Add the two masses. Stop before converting to a percentage.',
      ],
      [
        number(
          'An alloy is 12% copper by mass. A sample contains 6 g of copper. What is the total mass?',
          50,
          'g',
          '6 g is 0.12 times the unknown total. Divide 6 by 0.12 to get 50 g.',
        ),
        'Write the percentage as a decimal. Which mass does that decimal multiply?',
      ],
    ],
  },
  signs: {
    idea: 'A signed change is the final value minus the starting value. Read rightward as positive and leftward as negative. The sign tells you the direction. The magnitude tells you the distance.',
    prompt:
      'The reference reading is 4 mV. Drag the signal through zero and follow the arrow from the reference.',
    label: 'Final reading',
    unit: 'mV',
    ticks: [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8],
    start: 6,
    output: 'Change in mV',
    result: (x) => x - 4,
    rule: (x) => pretty(x) + ' − 4 = ' + signed(x - 4) + ' mV',
    notice:
      'The signal can still be positive while the change is negative. At exactly 4 mV the change is zero.',
    exercises: [
      [
        number(
          'A temperature falls from 21 °C to 18 °C. Find the signed change.',
          -3,
          '°C',
          'The final temperature minus the first is 18 − 21 = −3 degrees.',
        ),
        'Which reading came last? A fall should produce a negative change.',
      ],
      [
        number(
          'A probe moves from −6 mV to +2 mV. What is the signed change?',
          8,
          'mV',
          'Subtract the initial value in parentheses. The change is 2 − (−6) = +8 mV.',
        ),
        'Count the distance from the initial reading to zero and then to the final reading.',
      ],
      [
        number(
          'The measured value minus the reference is −0.7 mg. The reference is 5.0 mg. What was measured?',
          4.3,
          'mg',
          'The measurement is the reference plus the signed difference, 5.0 − 0.7 = 4.3 mg.',
        ),
        'Write measurement − reference = bias and isolate the measurement.',
      ],
    ],
  },
  powers: {
    idea: 'A positive power of ten moves the decimal point to the right. A negative power moves it left. A prefix such as micro (µ) is a multiplier on the unit. One micrometre is 10⁻⁶ metre.',
    prompt:
      'Start with one metre. How many decimal places separate a millimetre, a micrometre and a nanometre?',
    label: 'Exponent n',
    unit: '',
    ticks: [-9, -8, -7, -6, -5, -4, -3, -2, -1, 0],
    start: 3,
    output: 'Length in metres',
    result: product,
    rule: (x) => '10^(' + pretty(x) + ') m = ' + product(x).toFixed(Math.abs(x)) + ' m',
    notice:
      'Moving one tick to the right multiplies the length by ten. The scale shows equal ratios. One micrometre spans 1,000 nanometres.',
    exercises: [
      [
        number(
          'Write 6 × 10⁻³ m as a decimal in metres.',
          0.006,
          'm',
          'Move the point in 6.0 three places left to get 0.006 m.',
        ),
        'A negative exponent divides by a power of ten.',
      ],
      [
        number(
          'A sensor film is 0.35 µm thick. How thick is it in nanometres?',
          350,
          'nm',
          'The same thickness is 0.35 × 1,000 = 350 nm.',
        ),
        'The new unit is smaller. You need more of those units to cover the same length.',
      ],
      [
        number(
          'A rectangular film covers 7 mm². Find its area in m². You can enter a value such as 1e-3.',
          7e-6,
          'm²',
          'Each side contributes a factor of 10⁻³. The area factor is (10⁻³)² = 10⁻⁶.',
        ),
        'Write a square millimetre as a millimetre times a millimetre before converting.',
      ],
    ],
  },
  ratios: {
    idea: 'In a direct proportion, doubling the input doubles the output. At fixed density, twice the volume gives twice the mass. In an inverse proportion, doubling the input halves the output. Their product stays fixed.',
    prompt: 'Spread 12 cm³ over different areas. Predict the thickness when the area doubles.',
    label: 'Coated area',
    unit: 'cm²',
    ticks: [1, 2, 3, 4, 6, 8, 10, 12],
    start: 2,
    output: 'Thickness in cm',
    result: (x) => 12 / x,
    rule: (x) => '12 cm³ ÷ ' + x + ' cm² = ' + pretty(12 / x) + ' cm',
    notice:
      'Every rectangle has the same area on this drawing. Its width represents coated area and its height represents thickness. Multiplying the two readings returns the fixed volume.',
    exercises: [
      [
        number(
          'Each cm³ of a material weighs 3 g. What mass occupies 5 cm³?',
          15,
          'g',
          'The rate is 3 grams per cubic centimetre. Five equal portions weigh 5 × 3 = 15 g.',
        ),
        'The quantity per unit volume stays fixed. Count the number of equal portions.',
      ],
      [
        number(
          'A volume of 18 cm³ spreads over 6 cm². Find the uniform thickness.',
          3,
          'cm',
          'Volume = area × thickness. The thickness is 18 cm³ ÷ 6 cm² = 3 cm.',
        ),
        'Arrange the units so that the area cancels from the volume.',
      ],
      [
        number(
          'A constant load drains a battery in 15 h. The power is multiplied by 2.5 with the same usable energy. Find the new runtime.',
          6,
          'h',
          'Power × time is fixed. The runtime becomes 15 ÷ 2.5 = 6 h.',
        ),
        'Identify the constant product and ask which quantity should get smaller.',
      ],
    ],
  },
  means: {
    idea: 'A weighted mean gives each value a share of the total influence. Multiply each value by its count, add the products, then divide by the total count. When the weights are fractions that sum to one, the final division is already included.',
    prompt:
      'Ten model particles have masses of 20 u or 22 u. Predict which way the average moves when a light particle is replaced by a heavy one.',
    label: 'Heavy particles',
    unit: '',
    ticks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    start: 3,
    output: 'Mean mass in u',
    result: (x) => 20 + x / 5,
    rule: (x) => '(' + (10 - x) + ' × 20 + ' + x + ' × 22) ÷ 10 = ' + pretty(20 + x / 5) + ' u',
    notice:
      'The letter u is the atomic mass unit. The mean stays between the two masses and can be a value that no individual particle has.',
    exercises: [
      [
        number(
          'Two particles have mass 10 u and one has mass 13 u. What is the mean mass?',
          11,
          'u',
          'Add once per particle. (10 + 10 + 13) ÷ 3 = 11 u.',
        ),
        'Write down all three masses before dividing.',
      ],
      [
        number(
          'A model population is 75% light particles of mass 8 u and 25% heavy particles of mass 12 u. Find the mean.',
          9,
          'u',
          '0.75 × 8 + 0.25 × 12 = 9 u. The more abundant mass has the larger influence.',
        ),
        'Convert both percentages to fractions. Check that the fractions sum to one.',
      ],
      [
        number(
          'A batch contains chains of length 20 and 50 units. The mean length by count is 26. What percentage of chains are long?',
          20,
          '%',
          'The mean sits 6 units along a 30-unit span, so the long-chain fraction is 6 ÷ 30 = 0.2.',
        ),
        'Locate the mean between the endpoints. What fraction of the interval does it cover?',
      ],
    ],
  },
  roots: {
    idea: 'A square uses two copies of a factor and a cube uses three. A root reverses that operation. For lengths, take the nonnegative root. The square root of an area has units of length.',
    prompt: 'Which side length makes a square of area 16 cm²? Estimate before changing the grid.',
    label: 'Side length',
    unit: 'cm',
    ticks: [1, 2, 3, 4, 5, 6, 7, 8],
    start: 2,
    output: 'Area in cm²',
    result: (x) => x * x,
    rule: (x) => x + '² = ' + x * x + '     √' + x * x + ' = ' + x,
    notice:
      'Doubling the side multiplies the area by four. The volume of a cube with the same side grows by a factor of eight.',
    exercises: [
      [
        number(
          'Find the side length of a square film with area 81 mm².',
          9,
          'mm',
          '9 mm × 9 mm = 81 mm². The physical side length is positive.',
        ),
        'Look for one number that multiplies by itself to give the area.',
      ],
      [
        number(
          'A cubic grain has volume 125 µm³. How long is its edge?',
          5,
          'µm',
          'Each edge contributes the same factor. 5 × 5 × 5 = 125.',
        ),
        'This time there are three equal length factors.',
      ],
      [
        number(
          'An uncertainty estimate is 12 ÷ √n mV. How many readings n reduce it to 3 mV?',
          16,
          'readings',
          '12 ÷ √n = 3 gives √n = 4. Squaring both sides gives n = 16.',
        ),
        'First isolate the square root, then undo it by squaring.',
      ],
    ],
  },
  lines: {
    idea: 'A straight line has the form y = mx + b. The slope m tells you the change in y per unit change in x. The intercept b is the reading at x = 0. Use two distinct x values to measure the slope.',
    prompt:
      'A sensor gives 2 mV with no solute. It gains 3 mV for every additional mmol/L. Predict the reading at 4 mmol/L.',
    label: 'Concentration',
    unit: 'mmol/L',
    ticks: [0, 1, 2, 3, 4, 5, 6],
    start: 2,
    output: 'Signal in mV',
    result: (x) => 3 * x + 2,
    rule: (x) => '3 × ' + x + ' + 2 = ' + (3 * x + 2) + ' mV',
    notice:
      'Subtract the 2 mV offset before dividing by the slope to infer concentration. Check that the value lies in the calibrated range.',
    exercises: [
      [
        number(
          'A line follows y = 2x + 5. What is the output at x = 3?',
          11,
          '',
          'Multiply before adding. The calculation is 2 × 3 + 5 = 11.',
        ),
        'Substitute the input for x and keep the intercept.',
      ],
      [
        number(
          'The signal rises from 7 mV to 19 mV as time goes from 2 s to 5 s. What is its average slope?',
          4,
          'mV/s',
          'The rise is 12 mV over 3 s. Divide 12 by 3 to get 4 mV/s.',
        ),
        'Compute both differences in the same time direction.',
      ],
      [
        number(
          'A calibrated sensor reads 1 mV at zero and gains 4 mV per mmol/L. What concentration gives 15 mV?',
          3.5,
          'mmol/L',
          'The concentration-dependent signal is 15 − 1 = 14 mV. Divide by 4 mV per mmol/L.',
        ),
        'Remove the reading at zero before converting signal into concentration.',
      ],
    ],
  },
  logs: {
    idea: 'A logarithm asks what exponent produces a number. For example, 10² = 100 means log₁₀(100) = 2. A negative exponent makes a fraction. The natural logarithm ln uses the base e, about 2.718. The input to a logarithm must be positive and dimensionless here.',
    prompt:
      'Compare two signals by the fraction T that gets through a filter. What happens to −log₁₀ T when the filter passes ten times less light?',
    label: 'Powers of ten lost',
    unit: '',
    ticks: [0, 1, 2, 3, 4, 5, 6],
    start: 2,
    output: 'Transmitted fraction T',
    result: (x) => product(-x),
    rule: (x) => '−log₁₀(' + product(-x).toFixed(x) + ') = ' + x,
    notice:
      'Each tenfold decrease in the fraction adds one to the negative logarithm. pH uses the same operation on hydrogen ion activity.',
    exercises: [
      [
        number('What is log₁₀(1,000)?', 3, '', 'Ten multiplied by itself three times gives 1,000.'),
        'Write 1,000 as a power of ten. The exponent is the answer.',
      ],
      [
        number(
          'A filter transmits a fraction 0.0001. Find −log₁₀ of that fraction.',
          4,
          '',
          'The fraction is 10⁻⁴. The logarithm gives −4 and the leading minus sign reverses it.',
        ),
        'Count the decimal shifts and watch the sign outside the logarithm.',
      ],
      [
        number(
          'The ratio B/A has a base-ten logarithm of −2. What is the ratio B/A?',
          0.01,
          '',
          'Raise ten to the stated exponent. 10⁻² = 1 ÷ 100 = 0.01.',
        ),
        'The inverse of taking log₁₀ is raising ten to that power.',
      ],
    ],
  },
  decay: {
    idea: 'Equal intervals of exponential decay remove the same fraction of what remains. After each half-life, multiply by ½. With n half-lives the multiplier is (½)ⁿ. Equivalently exp(−kt) means e raised to the power −kt, with k times t dimensionless.',
    prompt:
      'Start with 80 units. Will four half-lives remove all of them? Follow the remaining quantity.',
    label: 'Elapsed half-lives',
    unit: '',
    ticks: [0, 1, 2, 3, 4, 5, 6],
    start: 1,
    output: 'Remaining units',
    result: (x) => 80 * 0.5 ** x,
    rule: (x) => '80 × (½)^' + x + ' = ' + pretty(80 * 0.5 ** x),
    notice:
      'At zero elapsed time the multiplier is one. In this continuous model the amount approaches zero but never reaches it in a finite time.',
    exercises: [
      [
        number(
          'A model starts with 64 units. How many remain after three half-lives?',
          8,
          'units',
          'Halve three times. The sequence is 64, 32, 16, 8.',
        ),
        'Each new step starts from the previous result.',
      ],
      [
        number(
          'Each hour a signal retains 80% of its previous strength. It starts at 100 mV. What remains after two hours?',
          64,
          'mV',
          'Multiply by 0.8 twice. The readings go from 100 to 80 to 64 mV.',
        ),
        'Use the fraction retained as the multiplier.',
      ],
      [
        number(
          'A concentration drops from 48 to 3 mmol/L in 20 min. Assuming exponential decay, what is the half-life?',
          5,
          'min',
          '48 → 24 → 12 → 6 → 3 takes four halvings. Each takes 20 ÷ 4 = 5 min.',
        ),
        'Count the number of halving intervals and divide the elapsed time by that count.',
      ],
    ],
  },
  angles: {
    idea: 'In a right triangle, divide the side opposite an angle by the hypotenuse to get its sine. The adjacent side divided by the hypotenuse gives the cosine. On a unit circle these ratios give the height and horizontal coordinate of a point.',
    prompt:
      'A unit arm turns upwards. Estimate when its height will reach one half. The slider uses degrees.',
    label: 'Angle θ',
    unit: '°',
    ticks: [0, 15, 30, 45, 60, 75, 90],
    start: 3,
    output: 'Height',
    result: (x) => Math.sin(angle(x)),
    rule: (x) =>
      'sin(' +
      x +
      '°) ≈ ' +
      pretty(Math.sin(angle(x))) +
      '     cos(' +
      x +
      '°) ≈ ' +
      pretty(x === 90 ? 0 : Math.cos(angle(x))),
    notice:
      'Most programming libraries expect radians. Multiply degrees by π/180 before passing them to Math.sin. The squared height plus the squared horizontal coordinate is one.',
    exercises: [
      [
        number(
          'A right triangle has a hypotenuse of 10 cm and a side opposite θ of 6 cm. What is sin θ?',
          0.6,
          '',
          'Sine is opposite divided by hypotenuse, so 6 ÷ 10 = 0.6.',
        ),
        'The longest side goes in the denominator.',
      ],
      [
        number(
          'For a 30° angle, sin θ = 0.5. An arm 8 cm long starts horizontal and rises to 30°. How high is its end above its starting height?',
          4,
          'cm',
          'The vertical component is length × sine, giving 8 cm × 0.5 = 4 cm.',
        ),
        'Scale the height on a unit circle by the length of the arm.',
      ],
      [
        number(
          'Convert 90 degrees to radians. Give at least three decimal places.',
          Math.PI / 2,
          'rad',
          'A half-turn is π radians. A quarter-turn is π/2, approximately 1.5708 radians.',
          0.0006,
        ),
        'Use the ratio of the angle to 180° and multiply by π.',
      ],
    ],
  },
  vectors: {
    idea: 'A vector records both size and direction. On a flat grid, write its horizontal component first and its vertical component second. To add two vectors, add their horizontal components and then their vertical components. Draw the second arrow from the tip of the first.',
    prompt: 'The first displacement is (3, 1). The second is (x, −1). Which x returns you to the origin?',
    label: 'Horizontal component x',
    unit: '',
    ticks: [-5, -4, -3, -2, -1, 0, 1],
    start: 3,
    output: 'Resulting length',
    result: (x) => Math.abs(3 + x),
    rule: (x) => '(3, 1) + (' + pretty(x) + ', −1) = (' + pretty(x + 3) + ', 0)',
    notice:
      'The vertical parts always cancel here. The final length cannot be negative, even when the net arrow points left.',
    exercises: [
      [
        number(
          'Two displacements are (5, 2) and (−3, 4). What is the horizontal component of their sum?',
          2,
          '',
          'Add the first entries, 5 + (−3) = 2. The vertical entries do not contribute.',
        ),
        'Read only the first coordinate in each pair.',
      ],
      [
        number(
          'Two arrows add to zero. The first is (3, −7). What vertical component must the second have?',
          7,
          '',
          'The second arrow is (−3, 7). Its positive vertical component cancels the negative one.',
        ),
        'The two vertical components must sum to zero.',
      ],
      [
        number(
          'Two perpendicular steps give a net displacement (−3, 4) nm. What is its length?',
          5,
          'nm',
          'The squared length is (−3)² + 4² = 25 nm². Its square root is 5 nm.',
        ),
        'The two components form the legs of a right triangle. Use the Pythagorean theorem.',
      ],
    ],
  },
  area: {
    idea: 'An integral adds small contributions. On a rate-versus-time graph, each strip contributes rate times duration. Add the areas to recover a total. Rectangles give the exact total for constant rates within each strip. For smooth changes they usually approximate it.',
    prompt:
      'A current is 1, 3, 2 and 4 amperes in four successive one-second intervals. Predict the total charge after the first three intervals.',
    label: 'Elapsed time',
    unit: 's',
    ticks: [0, 1, 2, 3, 4],
    start: 2,
    output: 'Charge in C',
    result: (x) => [0, 1, 4, 6, 10][x],
    rule: (x) =>
      x
        ? [1, 3, 2, 4].slice(0, x).join(' + ') + ' = ' + [0, 1, 4, 6, 10][x] + ' C'
        : 'No elapsed time · 0 C',
    notice:
      'One ampere is one coulomb per second. Every coloured rectangle is a charge contribution. The same width-times-height rule adds probability density over distance.',
    exercises: [
      [
        number(
          'A constant current of 3 A flows for 4 s. What charge passes?',
          12,
          'C',
          'The rectangle has height 3 C/s and width 4 s. Its area is 12 C.',
        ),
        'Multiply rate by duration so that seconds cancel.',
      ],
      [
        number(
          'A flow is 2 mL/s for 3 s, then 5 mL/s for 2 s. Find the total volume delivered.',
          16,
          'mL',
          'The two contributions are 2 × 3 = 6 mL and 5 × 2 = 10 mL. Their sum is 16 mL.',
        ),
        'Compute each rectangle separately because the widths differ.',
      ],
      [
        number(
          'Two cells have widths 0.1 and 0.2 nm. Their probability densities are constant at 3 and 2 per nm respectively. What probability lies in their union if the cells do not overlap?',
          0.7,
          '',
          'The two areas are 3 × 0.1 = 0.3 and 2 × 0.2 = 0.4. Together they give 0.7.',
        ),
        'Pair each density with its own cell width and check that the combined probability is at most one.',
      ],
    ],
  },
  derivatives: {
    idea: 'A derivative is a local slope. Measure the change in a function between two nearby points and divide by their separation. As both points approach the point of interest, the slope approaches the derivative when it exists.',
    prompt:
      'Estimate the derivative of f(x) = x³ at x = 1. Compare the values at 1 − h and 1 + h as the offset h shrinks.',
    label: 'Offset h',
    unit: '',
    ticks: [0.05, 0.1, 0.2, 0.4, 0.6, 0.8, 1],
    start: 4,
    output: 'Estimated slope',
    result: (x) => 3 + x * x,
    rule: (x) =>
      '(' +
      pretty((1 + x) ** 3) +
      ' − ' +
      pretty((1 - x) ** 3) +
      ') ÷ ' +
      pretty(2 * x) +
      ' ≈ ' +
      pretty(3 + x * x),
    notice:
      'The full gap is 2h. The estimate is 3 + h², approaching the exact slope 3. In a program, an extremely small h can lose precision when similar values are subtracted.',
    exercises: [
      [
        number(
          'Two samples are at x = 5 − 0.2 and x = 5 + 0.2. What is their separation?',
          0.4,
          '',
          'The points lie 0.2 on each side of the centre, giving a total gap of 0.4.',
        ),
        'Subtract the left coordinate from the right one.',
      ],
      [
        number(
          'A function reads 1.4 at x = 1.9 and 2.6 at x = 2.1. Estimate its slope at x = 2.',
          6,
          '',
          'The central difference is (2.6 − 1.4) ÷ (2.1 − 1.9) = 1.2 ÷ 0.2 = 6.',
        ),
        'Divide the change in the function by the full gap between the sample coordinates.',
      ],
      [
        number(
          'Energy rises from 10 J to 14 J between positions 2 m apart. Estimate the force at the midpoint using F = −dU/dx.',
          -2,
          'N',
          'The estimated slope is +2 J/m. Force points down the energy slope, giving −2 N.',
        ),
        'First calculate the slope in joules per metre, then use the sign in the force law.',
      ],
    ],
  },
  matrices: {
    idea: 'A matrix transforms a list of numbers. Multiply each entry in a row by its matching input and add those products for one output. An eigenvector is a nonzero input that the matrix simply multiplies by a single number, its eigenvalue.',
    prompt:
      'For a matrix with rows (2, 1) and (1, 2), try inputs (1, y). Find two settings where the output is a multiple of the input.',
    label: 'Second component y',
    unit: '',
    ticks: [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2],
    start: 4,
    output: 'Output, second component',
    result: (x) => 1 + 2 * x,
    rule: (x) => 'A × (1, ' + pretty(x) + ') = (' + pretty(2 + x) + ', ' + pretty(1 + 2 * x) + ')',
    notice:
      'At y = 1 the output is (3, 3), three times the input. At y = −1 the output is (1, −1), unchanged. These two directions have eigenvalues 3 and 1.',
    exercises: [
      [
        number(
          'A matrix row is (2, 3) and the input is (4, 1). What is the output from this row?',
          11,
          '',
          'Multiply matching entries, then sum. The result is 2 × 4 + 3 × 1 = 11.',
        ),
        'Each entry in the row has exactly one partner in the input.',
      ],
      [
        number(
          'A matrix maps (2, −1) to (8, −4). What is the eigenvalue for this vector?',
          4,
          '',
          'Both output components are four times the inputs. The common multiplier is 4.',
        ),
        'Divide each nonzero output component by its matching input and compare.',
      ],
      [
        number(
          'A matrix has rows (3, −1) and (−1, 3). What eigenvalue belongs to the vector (1, 1)?',
          2,
          '',
          'Both rows sum to 2 for this input. The output is (2, 2), or twice the input.',
        ),
        'Multiply the matrix by the input before looking for a common factor.',
      ],
    ],
  },
  sets: {
    idea: 'A set keeps distinct items. The intersection contains items present in both sets. The union counts each item present in either set once. For a nonempty union, their size ratio is the Jaccard similarity.',
    prompt:
      'Set A contains four features, set B contains five. Change how many they share. Can these sets ever have similarity one?',
    label: 'Shared features',
    unit: '',
    ticks: [0, 1, 2, 3, 4],
    start: 2,
    output: 'Similarity',
    result: (x) => x / (9 - x),
    rule: (x) => x + ' ÷ (4 + 5 − ' + x + ') ≈ ' + pretty(x / (9 - x)),
    notice:
      'Adding the sizes counts shared items twice. Subtract the overlap once. Even at the maximum overlap one item belongs to B alone, so the largest ratio here is 4/5.',
    exercises: [
      [
        number(
          'A contains {C, N, O} and B contains {H, C, O}. How many items do both sets contain in common?',
          2,
          'items',
          'C and O appear in both lists. The intersection has size 2.',
        ),
        'Take one item from A at a time and look for it in B.',
      ],
      [
        number(
          'A has 8 items, B has 7, and they share 3. How many items lie in their union?',
          12,
          'items',
          '8 + 7 counts the three shared items twice. Subtract 3 to get 12.',
        ),
        'Count shared items only once.',
      ],
      [
        number(
          'Two feature sets contain six features each and share four. Find their Jaccard similarity.',
          0.5,
          '',
          'There are 6 + 6 − 4 = 8 distinct features. The shared fraction is 4 ÷ 8 = 0.5.',
        ),
        'The denominator is the size of the union. The numerator is the number shared.',
      ],
    ],
  },
  errors: {
    idea: 'A residual is a signed difference. Use prediction minus observation here. Mean absolute error (MAE) averages the magnitudes. Root mean square error (RMSE) squares each residual, averages the squares and takes a square root, giving larger misses more influence.',
    prompt: 'Compare residuals −1, +1 and one adjustable error. When will MAE and RMSE coincide?',
    label: 'Third residual',
    unit: '',
    ticks: [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7],
    start: 12,
    output: 'RMSE',
    result: (x) => Math.sqrt((2 + x * x) / 3),
    rule: (x) =>
      'MAE ≈ ' + pretty((2 + Math.abs(x)) / 3) + '     RMSE ≈ ' + pretty(Math.sqrt((2 + x * x) / 3)),
    notice:
      'Both errors have the units of the original quantity. The two scores agree when every residual has the same magnitude. A single large error pulls RMSE further up.',
    exercises: [
      [
        number(
          'Predicted voltage is 2.4 V and the observation is 2.7 V. Find prediction minus observation.',
          -0.3,
          'V',
          'The prediction is lower by 0.3 V, so the signed residual is −0.3 V.',
        ),
        'Keep the subtraction order in the question.',
      ],
      [
        number(
          'The signed errors are −2, 0 and +7 mV. What is their mean absolute error?',
          3,
          'mV',
          'Take magnitudes before averaging. (2 + 0 + 7) ÷ 3 = 3 mV.',
        ),
        'Change each signed difference to a distance from zero first.',
      ],
      [
        number(
          'Residuals are −1, 2 and 2 K. Calculate the RMSE to three decimal places.',
          Math.sqrt(3),
          'K',
          'The squares sum to 1 + 4 + 4 = 9. Divide by three, then take the square root to obtain about 1.732 K.',
          0.0006,
        ),
        'Apply the square root after averaging the squared residuals.',
      ],
    ],
  },
}
