import { choice, number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

function oscillator(name: string, step: number) {
  const positions = [1, 1 - step ** 2 / 2]
  for (let i = 2; i <= 6; i++) {
    positions.push((2 - step ** 2) * positions[i - 1] - positions[i - 2])
  }
  return { name, points: positions.map((x, i): [number, number] => [i, x]) }
}

export const further = {
  potential: {
    title: 'Approximate the bottom of a potential well by a spring',
    paragraphs: [
      'A pair of particles sits at the minimum of a Lennard–Jones potential. A small displacement starts an oscillation. The depth of the well gives the energy needed to separate the pair. Its curvature near the minimum sets the stiffness of the oscillation.',
      'Call the equilibrium separation a and the well depth ε. Measure distance in units of a, so x = r / a. The potential becomes ε times (x⁻¹² − 2x⁻⁶). At x = 1 this is −ε and the first derivative vanishes.',
      'The first derivative with respect to x is 12ε times (x⁻⁷ − x⁻¹³). Differentiate again and set x = 1. The result is 12ε × (13 − 7) = 72ε. Converting back to distance divides by a², so the effective spring constant is 72ε / a².',
      'For a well of depth 1.50 kJ/mol and equilibrium separation 0.300 nm, the spring constant is 1,200 kJ/(mol·nm²). A displacement of 0.010 nm raises the energy by about half the stiffness times the squared displacement, or 0.060 kJ/mol.',
      'This quadratic approximation works near the minimum. It predicts the same energy rise for equal compression and extension. The original potential rises much more steeply under strong compression and approaches zero at large separation. Compare both models before using a spring over a wide range.',
    ],
    question: number(
      'A second pair has the same well depth and twice the equilibrium separation. What stiffness does the spring approximation predict in kJ/(mol·nm²)?',
      300,
      'kJ/(mol·nm²)',
      'Doubling a multiplies its square by four. The stiffness is 1,200 / 4 = 300 kJ/(mol·nm²). The wells have equal depths but the second well is wider.',
    ),
    hint: 'Keep the energy term fixed. Only the square of the equilibrium distance changes in the expression for stiffness.',
  },
  forces: {
    title: 'Find a useful step for a numerical force check',
    paragraphs: [
      'A program estimates a force by subtracting two potential energies. The exact force is unchanged if a constant is added to both energies. In finite precision, a large constant can make the subtraction lose the small difference you need.',
      'Use the test potential U(x) = x⁴ at x = 1. Its exact force is −4. Expanding the two fourth powers at 1 + h and 1 − h shows that their difference is 8h + 8h³. Divide by −2h to get the centred estimate −4 − 4h².',
      'At h = 0.10 the force estimate is −4.04. At h = 0.01 it is −4.0004. Reducing h by a factor of ten reduces the truncation error by a factor of one hundred in exact arithmetic.',
      'Imagine an energy log rounded to three decimal places. At h = 0.0001 the two energies are about 1.0004 and 0.9996. Both appear as 1.000. Subtracting the rounded values gives zero, even though the exact force is −4.',
      'For a code check, evaluate the potential at several step sizes with full precision. Look for a range where the estimate settles and agrees with the analytic force. Testing a shifted potential can expose sensitivity to roundoff that an unshifted test misses.',
    ],
    question: number(
      'With exact energy arithmetic and h = 0.05, what force does the centred estimate give at x = 1 for this fourth-power potential?',
      -4.01,
      'model units',
      'The correction is −4 × 0.05² = −0.01. Adding it to −4 gives −4.01. Halving the step from 0.10 has reduced the absolute error from 0.04 to 0.01.',
    ),
    hint: 'Use the expanded expression for the centred estimate. It includes a negative correction proportional to h².',
  },
  verlet: {
    title: 'See when a stable oscillation becomes unstable',
    paragraphs: [
      'A harmonic oscillator released from rest at displacement one should stay between −1 and +1. A simulation that produces larger and larger excursions has failed a simple physical test. The time step can cause this failure even with the correct force.',
      'Let u be the product of the angular frequency and the time step. For a harmonic force, the Verlet position recurrence multiplies the current position by 2 − u² and subtracts the previous position. Starting at one with zero velocity gives the next position 1 − u² / 2.',
      'With u = 1, the positions start at 1, 0.5, −0.5 and −1. The recurrence then brings them back towards one. With u = 2.05 they start at 1, −1.101 and 1.426. The magnitude grows at each step.',
      'A bounded oscillatory solution has a phase increment whose cosine is 1 − u² / 2. That cosine must lie between −1 and 1. The practical stability range is 0 < u < 2. At the endpoint even a small perturbation can grow.',
      'Compare both traces over six steps. A step that keeps the motion bounded can still give the wrong period. Check accuracy by reducing the step again. In a molecular model the fastest vibration sets the strictest stability constraint.',
    ],
    chart: {
      x: 'Step',
      y: 'Displacement',
      series: [oscillator('u = 1.00', 1), oscillator('u = 2.05', 2.05)],
      mark: [3, -1],
    },
    question: choice(
      'A model has a fastest angular frequency of 20 radians per picosecond. Which proposed step lies inside the Verlet stability range for that mode?',
      '0.050 ps',
      '0.100 ps',
      '0.120 ps',
      'The products of angular frequency and time step are 1.0, 2.0 and 2.4 respectively. Only the first lies strictly between zero and two. A smaller step may be needed for an accurate period.',
    ),
    hint: 'Multiply each proposed time step by the angular frequency. Compare each product with the strict upper bound of two.',
  },
  'periodic-box': {
    title: 'Choose a cutoff that admits only one periodic image',
    paragraphs: [
      'A simulation repeats a rectangular cell in all directions. Each particle has many periodic images. A short-range interaction typically uses just the nearest image of each partner. How large can its range be before another image also fits?',
      'Consider a line of length 6 nm with a particle at the origin and a partner at 2.9 nm. The nearest partner image is 2.9 nm to the right. The next one is 3.1 nm to the left. A 3.2 nm interaction range would include both images.',
      'The two images are separated by 6 nm. If each were closer than 3 nm to the origin, their separation would have to be less than 6 nm. This contradiction gives the half-box rule. A strict inequality also avoids a tie at exactly half the length.',
      'In an orthogonal box measuring 6 by 8 by 10 nm, the shortest translation connecting two images is 6 nm. A spherical cutoff of 2.8 nm therefore admits at most one image of any partner. Lengthening only the longest side leaves this limit unchanged.',
      'This argument concerns short-range forces. Long-range electrostatics can require a method that accounts for many periodic images. In a changing box, check the limit against the smallest cell reached during the run.',
    ],
    question: choice(
      'An orthogonal simulation box measures 4.8 by 7.0 by 9.0 nm. Which cutoff satisfies the strict single-image rule?',
      '2.3 nm',
      '2.4 nm',
      '3.4 nm',
      'The shortest side is 4.8 nm. Half of it is 2.4 nm. The cutoff must be strictly below that value, so 2.3 nm is the safe choice among the three proposals.',
    ),
    hint: 'Find the shortest translation between copies of a particle. The diameter of the interaction sphere must be smaller than that distance.',
  },
  neighbours: {
    title: 'Remove a sudden force change at the cutoff',
    paragraphs: [
      'A pair leaves the interaction range as a simulation advances. With a hard cutoff, its potential energy and force both drop to zero in a single step. A jump near the boundary can make an otherwise careful integration look noisy.',
      'Take a pair potential with value −0.20 kJ/mol at the cutoff and slope +0.50 kJ/(mol·nm) there. Subtracting its value at the cutoff makes the energy continuous, but the slope on the inside stays the same. The force still jumps from −0.50 to zero.',
      'To match both value and slope, subtract the entire tangent line at the cutoff from the potential inside the range. Outside, use zero. The corrected energy is zero at the cutoff and its derivative is also zero. The force inside becomes the original force plus the cutoff slope.',
      'With a cutoff of 2.0 nm, the tangent at 1.8 nm has value −0.20 + 0.50 × (1.8 − 2.0) = −0.30 kJ/mol. If the original potential there is −0.34 kJ/mol, the corrected energy is −0.04 kJ/mol.',
      'This shifted-force model changes the interaction throughout the range. A smooth switching function confined to a narrow outer interval is another option. Record the chosen model and test how sensitive the measured properties are to the cutoff.',
    ],
    question: number(
      'At 1.8 nm the original potential has slope +0.84 kJ/(mol·nm). Using the same tangent correction, what is the corrected signed radial force?',
      -0.34,
      'kJ/(mol·nm)',
      'The corrected slope is 0.84 − 0.50 = 0.34 kJ/(mol·nm). Negating this slope gives −0.34 kJ/(mol·nm). The force is attractive and approaches zero at the cutoff.',
    ),
    hint: 'Subtract the slope of the tangent line from the original slope. The force is the negative of the corrected derivative.',
  },
  trajectory: {
    title: 'Estimate the cost of correlated simulation frames',
    paragraphs: [
      'A trajectory stores one measurement every picosecond. Consecutive measurements tend to be similar because the system needs time to rearrange. You can estimate the cost of this persistence by comparing observations several frames apart.',
      'Autocorrelation compares a series with a shifted copy of itself. A lag of one compares neighbours. A lag of two skips one frame. For a stationary series, a correlation near zero at large lags suggests that distant frames share little linear information.',
      'Suppose the lag-one correlation is r = 0.8 and the correlation at lag k is r raised to k. The correlations at lags one, two and three are 0.8, 0.64 and 0.512. Their sum over all positive lags is r / (1 − r) = 4.',
      'For a long series the variance of the mean is inflated by one plus twice that sum. Each lag appears in both orders in the covariance calculation. The factor is therefore nine. A run of 9,000 frames has about the precision of 1,000 independent measurements of the same variable.',
      'Use this estimate for the observable you measured. Energy can decorrelate faster than a structural rearrangement. If the correlation curve has a slow tail, an estimate based on just the first lag may give a falsely narrow uncertainty interval.',
    ],
    question: number(
      'Another stationary trace has 6,000 frames and correlations that decay as 0.5 raised to the lag. Estimate its effective number of independent measurements using the long-series formula.',
      2000,
      'measurements',
      'The sum over positive lags is 0.5 / (1 − 0.5) = 1. The variance inflation factor is 1 + 2 × 1 = 3. Dividing 6,000 by three gives about 2,000 independent measurements.',
    ),
    hint: 'First sum the positive-lag correlations. Double the sum and add one to obtain the factor by which to divide the frame count.',
  },
} satisfies Record<string, FurtherStudy>
