import { sample } from '../../labs/model.ts'
import { choice, number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const firstPort = (degrees: number) => (1 + Math.cos((degrees * Math.PI) / 180)) / 2

export const further = {
  waves: {
    title: 'Predict which detector clicks when two paths meet',
    paragraphs: [
      'A beam splitter sends an electron wave along two paths. A second splitter brings the paths together and directs the result towards two detectors. Changing the length of one path can change the fraction of clicks at each detector.',
      'Use a balanced interferometer with no losses and a stable phase difference. At the first output each path contributes an amplitude of magnitude one half. At the second output the two contributions have the same magnitudes, but the second contribution has an extra half-turn of phase.',
      'When the paths arrive in phase at the first output, the amplitudes add to one. At the second output they cancel. Squaring the magnitudes gives probabilities one and zero. A half-turn of relative phase exchanges the two results.',
      'At an intermediate phase difference, the first probability is half of one plus the cosine of the phase difference. The second is half of one minus that cosine. At 60° the cosine is 0.5, so the probabilities are 0.75 and 0.25.',
      'Move the probe through a complete cycle. The two probabilities add to one at every phase. If the phase varies randomly across many trials, the average cosine tends to zero and each detector records about half of the events.',
    ],
    chart: {
      x: 'Relative phase (degrees)',
      y: 'Probability',
      series: [
        sample('First detector', 0, 360, firstPort, 72),
        sample('Second detector', 0, 360, (phase) => 1 - firstPort(phase), 72),
      ],
      mark: [60, firstPort(60)],
      zero: true,
    },
    question: number(
      'The relative phase is now 120°. What fraction of electrons should reach the first detector in the balanced model?',
      0.25,
      '',
      'The cosine of 120° is −0.5. The first probability is (1 − 0.5) / 2 = 0.25. The other probability is 0.75. Together the two outputs account for every electron.',
    ),
    hint: 'Inspect the first curve at 120°. The cosine changes sign between 60° and 120°.',
  },
  probability: {
    title: 'Distinguish an average position from a likely position',
    paragraphs: [
      'A detector measures position in three narrow regions centred at −2, 0 and +2 nm. A model gives their probabilities as 0.45, 0.10 and 0.45. The distribution is symmetric, so its mean position is zero. The centre is also the least likely of the three outcomes.',
      'The expectation of position is the sum of each position multiplied by its probability. Here the two outer contributions cancel. This average describes a long series of preparations and measurements. A single measurement still gives one of the three regions.',
      'To describe the spread, square each distance from the mean before taking the weighted average. The outer regions each contribute 0.45 × 4 = 1.8 nm². The centre contributes zero. The variance is 3.6 nm² and its square root is about 1.90 nm.',
      'A second state has probabilities 0.05, 0.90 and 0.05. Its mean is still zero. Its variance is only 0.40 nm², with standard deviation about 0.63 nm. The second distribution is concentrated near the centre.',
      'A simulation can reproduce the expected position and still place the probability in the wrong regions. Check the variance or the entire histogram against the model. The finer the detector resolution, the more carefully you need to account for variation within each region.',
    ],
    question: number(
      'A third state gives probabilities 0.25, 0.50 and 0.25 at −2, 0 and +2 nm. What is the standard deviation of position in nanometres?',
      1.414,
      'nm',
      'The mean is zero. The variance is 0.25 × 4 + 0.50 × 0 + 0.25 × 4 = 2 nm². The standard deviation is √2, about 1.414 nm. Taking the square root restores the original length unit.',
      0.01,
    ),
    hint: 'The two nonzero positions are equally likely. Find the weighted average of their squared distances from zero, then take its square root.',
  },
  box: {
    title: 'Test whether a photon can drive a transition',
    paragraphs: [
      'A photon has exactly the energy gap between states one and three of a particle in a box. Will the ideal box absorb it? For a charged particle in a uniform oscillating electric field, the symmetry of the two states supplies a second test.',
      'Measure position from the centre of the box. Reflecting a wave about that centre leaves the first state unchanged. The second state changes sign. The third state is unchanged again. The pattern alternates between even and odd symmetry.',
      'The electric dipole transition amplitude involves adding the product of three factors across the box. These are the initial wave, the position measured from the centre and the final wave. The position factor changes sign under reflection.',
      'For states one and three, both waves are even. Multiplying by position makes the product odd. Every contribution on the left cancels the corresponding contribution on the right. The dipole amplitude vanishes even when the photon energy matches the gap.',
      'For states one and two, one wave is odd. The product is even, so reflection no longer forces cancellation. In this box the integral is nonzero. The rule applies to the electric dipole approximation. An asymmetric potential or another interaction can change which transitions appear.',
    ],
    question: choice(
      'Which upward transition from state two passes the electric dipole symmetry test in the ideal box?',
      'State two to state five',
      'State two to state four',
      'State two to state six',
      'State two is odd about the centre. States four and six are also odd, so the position factor makes the product odd and the integral vanishes. State five is even, giving the required change of symmetry.',
    ),
    hint: 'The wave symmetry alternates as the state number increases. Choose a final wave with the opposite symmetry to state two.',
  },
  eigen: {
    title: 'Cancel the leading error of a grid calculation',
    paragraphs: [
      'A solver finds the smallest eigenvalue of a finite-difference matrix. Its residual is tiny, but the answer changes as the mesh is refined. Can two grids give a better estimate of the continuous problem without building a third matrix?',
      'For a smooth solution and a centred second difference, the leading grid error is often proportional to the square of the spacing. Halving that spacing reduces this term by a factor of four. Denote the desired value by E and the coarse error by a.',
      'The coarse estimate is E + a and the fine estimate is approximately E + a / 4. Multiply the fine value by four and subtract the coarse one. The two error terms cancel and the remaining expression is 3E. Divide by three to recover an extrapolated value.',
      'Use the unit box with the operator equal to minus the second derivative. The lowest eigenvalue is π², about 9.8696. With 16 intervals a calculation gives 9.8379. With 32 it gives 9.8617. Extrapolation gives (4 × 9.8617 − 9.8379) / 3, about 9.8696.',
      'The agreement with the analytic value checks the idea here. For an unknown problem, compare three grids. If the difference between successive estimates fails to shrink by about four, the assumed error law may be a poor model.',
    ],
    question: number(
      'A different smooth problem gives 4.80 on a coarse grid and 4.95 after halving the spacing. Under the same second-order error model, what is the extrapolated value?',
      5,
      '',
      'Multiply the fine result by four to get 19.80. Subtract 4.80 and divide by three to get 5.00. The errors relative to this estimate are −0.20 and −0.05, in the expected ratio of four.',
    ),
    hint: 'The finer grid has one quarter of the leading error. Four copies of that result minus one coarse result cancel this error.',
  },
  mo: {
    title: 'Locate an electron in a bond between different atoms',
    paragraphs: [
      'Two atomic orbitals can form a bonding combination even when their energies differ. In a simple two-orbital model, one atom can contribute more to the occupied orbital. This gives a way to connect energy levels to uneven sharing of charge.',
      'Use two orthonormal functions A and B centred on different atoms. Assign orbital energies of zero and three model units. Let the interaction between them be −2 units. The Hamiltonian has first row (0, −2) and second row (−2, 3).',
      'Try a combination with coefficients (2, 1). The first row gives −2 and the second row gives −4 + 3 = −1. Both results equal the original coefficients multiplied by −1. This is an eigenstate with energy −1, below both original orbital energies.',
      'Normalise by dividing both coefficients by √5. The squared coefficients are 4 / 5 and 1 / 5. In this orthonormal model the lower-energy atomic orbital A contributes 80% of the weight. The interaction has lowered the energy and mixed in some of B.',
      'The other eigenstate has energy four. Its coefficients must be perpendicular to those of the bonding state. In a real molecule orbital overlap and other electrons affect how a calculated charge is assigned to an atom. This weight is a property of the chosen two-orbital model.',
    ],
    question: number(
      'The upper eigenstate has coefficients (−1, 2) before normalisation. What percentage of its weight belongs to orbital B?',
      80,
      '%',
      'The squared coefficients sum to 1 + 4 = 5. Orbital B contributes 4 / 5 = 0.80, or 80%. The two states exchange their dominant orbital, and the dot product of their coefficient vectors is zero.',
    ),
    hint: 'Square both coefficients. Divide the square for B by the sum of the squares and multiply by 100.',
  },
  basis: {
    title: 'Normalise a sum of overlapping orbitals',
    paragraphs: [
      'Two atomic orbitals are each normalised. A trial wave uses their sum. Dividing by √2 works when the two functions are orthogonal. Orbitals on neighbouring atoms can overlap, so the sum needs another term.',
      'For real orbitals A and B, define the overlap S as the integral of their product. Squaring the sum gives the square of A, the square of B and twice their product. Integrating these three terms gives 1 + 1 + 2S.',
      'If S = 0.25, the squared norm of the sum is 2.50. The normalised sum is (A + B) / √2.50. Dividing by √2 would leave a probability integral of 1.25. That error would feed into every calculated expectation value.',
      'For the difference A − B the cross term changes sign. Its squared norm is 2 − 2S, or 1.50 in the example. The sum and difference are orthogonal for equal individual norms and real overlap. Expanding their product leaves the difference of the two squared norms, which is zero.',
      'A matrix implementation stores all pairwise overlaps in a matrix S. The squared norm of a real coefficient vector c is the product of c transposed, S and c. If two basis functions become almost identical, the difference has a tiny norm and the calculation becomes sensitive to rounding.',
    ],
    question: number(
      'Two individually normalised real functions have overlap 0.50. By what factor should you multiply their sum to normalise it?',
      0.57735,
      '',
      'The squared norm is 2 + 2 × 0.50 = 3. The multiplier is 1 / √3, about 0.57735. Its square is one third, so the final probability integral is one.',
      0.001,
    ),
    hint: 'Include the cross term twice. The normalising factor is the reciprocal of the square root of the resulting integral.',
  },
} satisfies Record<string, FurtherStudy>
