import { sample } from '../../labs/model.ts'
import { number, choice } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const firstOrder = (seconds: number) => 0.5 ** (seconds / 10)
const secondOrder = (seconds: number) => 1 / (1 + seconds / 10)

export const further = {
  rates: {
    title: 'Turn a falling light signal into a reaction rate',
    paragraphs: [
      'A detector follows a coloured reactant A as it turns into a colourless product B. The model reaction is A → B. The detector reports absorbance, a measure of how much the sample attenuates a beam. How quickly is the reactant disappearing?',
      'Assume a fixed path length and a linear calibration. The absorbance equals 0.10 plus 200 times the concentration of A in moles per litre. The constant 0.10 is the background signal from the rest of the sample.',
      'At the start the reading is 0.80. After 20 s it is 0.60. Subtract the background and divide by 200. The two concentrations are 0.00350 and 0.00250 mol/L. The amount of A per litre falls by 0.00100 mol/L.',
      'Divide by 20 s to get a mean disappearance rate of 0.000050 mol/L per second. The corresponding appearance rate of B is the same in this one-to-one model. A background that stays constant cancels when you subtract the two readings.',
      'This shortcut relies on the calibration slope staying fixed. If B also absorbed at the chosen wavelength, its growing signal could partly mask the disappearance of A. A reference spectrum for each species would help identify a better measurement wavelength.',
    ],
    question: number(
      'With the same calibration, a later interval of 30 s shows a drop in absorbance of 0.15. What is the mean disappearance rate in micromoles per litre per second?',
      25,
      'µmol/(L·s)',
      'A drop of 0.15 corresponds to 0.15 / 200 = 0.00075 mol/L, or 750 micromoles per litre. Dividing by 30 s gives 25 micromoles per litre per second. A smaller drop over a longer interval produces a smaller rate.',
    ),
    hint: 'Divide the signal change by the calibration slope. Multiply the concentration change in moles per litre by one million before dividing by time.',
  },
  orders: {
    title: 'Make a two-reactant rate look first order',
    paragraphs: [
      'A reaction consuming A and B has the rate law k × [A] × [B]. A student measures only A and finds a nearly straight line when plotting its logarithm against time. How can a second-order law produce this first-order pattern?',
      'Suppose each event consumes one molecule of each reactant. A starts at 0.010 M and B at 0.500 M. Even if all of A disappears, B falls only to 0.490 M. Throughout the run its concentration changes by at most 2% of its initial value.',
      'Treat B as approximately constant. If k is 4.00 L/(mol·s), multiplying it by 0.500 mol/L gives 2.00 per second. The remaining rate law is approximately 2.00 times the concentration of A. This is called a pseudo-first-order approximation.',
      'With that approximation the half-life of A is ln 2 divided by 2.00, about 0.347 s. The observed exponential decay describes the chosen conditions. Changing the initial B concentration changes the effective rate constant.',
      'To test the explanation, repeat the measurement with a different large excess of B. A linear relation between the observed constant and the B concentration supports the original law. A program that fits only one run cannot recover both factors independently.',
    ],
    question: number(
      'Repeat with 0.250 M of B, keeping k at 4.00 L/(mol·s). Under the same approximation, estimate the half-life of A.',
      0.693,
      's',
      'The effective rate constant is 4.00 × 0.250 = 1.00 per second. The approximate half-life is ln 2 divided by 1.00, about 0.693 s. Halving the excess concentration doubles the estimated half-life.',
      0.002,
    ),
    hint: 'Find the effective constant by multiplying k by the initial concentration of B. Then use the first-order half-life formula.',
  },
  halflife: {
    title: 'Use the second half-life to tell two rate laws apart',
    paragraphs: [
      'Two samples each lose half their reactant in the first ten seconds. A single observation at the halfway point fits several rate laws. The next ten seconds reveal more about the mechanism.',
      'For a first-order process the remaining fraction is one half raised to the power of elapsed time divided by ten seconds. The second ten seconds halve the amount again. At 20 s the remaining fraction is one quarter.',
      'For a process that consumes A at a rate proportional to the square of its concentration, the reciprocal concentration increases linearly. In this example the reciprocal doubles in the first ten seconds. The remaining fraction after t seconds is 1 / (1 + t / 10).',
      'At 20 s the second-order model retains one third of the starting amount. To reach one quarter, its denominator must become four. This occurs at 30 s, twenty seconds after the first half-life. The next halving takes forty more seconds.',
      'Compare the two curves at 10, 20 and 30 s. They meet at the first halfway point and separate afterwards. A later reading is particularly informative when early observations agree with both models.',
    ],
    chart: {
      x: 'Time (s)',
      y: 'Remaining fraction',
      series: [
        sample('Second order', 0, 60, secondOrder, 60),
        sample('First order', 0, 60, firstOrder, 60),
      ],
      mark: [20, secondOrder(20)],
      zero: true,
    },
    question: number(
      'For the second-order model, what fraction of the initial amount remains after 40 seconds? Enter a fraction between zero and one.',
      0.2,
      '',
      'The denominator is 1 + 40 / 10 = 5. The remaining fraction is 1 / 5 = 0.20. The first-order model would retain only 1 / 16 at the same time.',
      0.001,
    ),
    hint: 'Substitute 40 for the elapsed time in the reciprocal expression. The number of elapsed ten-second intervals is four.',
  },
  activation: {
    title: 'Read forward and reverse barriers from an energy profile',
    paragraphs: [
      'Imagine a reaction path with one high point between reactants and products. The high point represents a transition state. The energy cost of reaching it depends on which side you start from.',
      'Choose the reactant energy as zero. Let the product energy be +20 kJ/mol and the high point +80 kJ/mol. The forward climb is 80 kJ/mol. The reverse climb starts at 20 and ends at 80, giving 60 kJ/mol.',
      'The difference between the two climbs is 20 kJ/mol, the energy difference between the endpoints. This supplies a useful check when you interpret a reaction diagram. The reverse arrow changes which endpoint sets the starting energy.',
      'Suppose a second path has its highest point at +50 kJ/mol and the same endpoints. Both climbs decrease by 30 kJ/mol. It becomes easier to travel in either direction. The overall energy change stays at +20 kJ/mol.',
      'These differences are barriers in a simplified energy profile. A measured Arrhenius activation energy comes from the temperature dependence of the rate constant. For a multistep reaction, the relationship between the observed value and a single barrier can be more complicated.',
    ],
    question: number(
      'In a new profile, the products are 15 kJ/mol below the reactants. The forward barrier is 45 kJ/mol. What is the reverse barrier if both directions pass through the same high point?',
      60,
      'kJ/mol',
      'With reactants at zero, the products are at −15 and the high point is at +45. The reverse climb is 45 − (−15) = 60 kJ/mol. The greater climb starts on the lower side.',
    ),
    hint: 'Draw the three energy levels relative to the reactants. Subtract the product level from the high point.',
  },
  equilibrium: {
    title: 'Predict the final fraction and the time to approach it',
    paragraphs: [
      'Consider a molecule that switches between two forms, A and B. Each direction follows a first-order rate law. The forward constant is 0.40 per second and the reverse constant is 0.10 per second. The total number of molecules stays fixed.',
      'At equilibrium the forward and reverse rates are equal. Multiplying the concentration of A by 0.40 must give the same result as multiplying the concentration of B by 0.10. The equilibrium ratio of B to A is four.',
      'Four shares of B and one of A give an equilibrium fraction of B equal to four fifths, or 0.80. The sum of the rate constants controls how quickly this fraction is approached. To see why, write the fraction of B as f and the remaining fraction as 1 − f.',
      'The net rate of change of f is 0.40 × (1 − f) − 0.10 × f. Rearranging gives 0.50 × (0.80 − f). Each second, the instantaneous rate is proportional to the distance from equilibrium. That distance decays exponentially with a time constant of 1 / 0.50 = 2 s.',
      'Starting with only A, after one time constant the fraction of B is about 0.80 × 0.632 = 0.506. Doubling both rate constants leaves the final fraction unchanged and halves the time constant. A single equilibrium measurement cannot reveal how quickly the system got there.',
    ],
    question: choice(
      'The forward constant is now 0.30 per second and the reverse constant is 0.10 per second. Which equilibrium fraction of B and time constant follow?',
      '0.75 and 2.5 s',
      '0.30 and 3.33 s',
      '0.80 and 2.0 s',
      'The ratio of B to A is three, so three of every four molecules are B at equilibrium. The time constant is one divided by the sum of the constants, or 1 / 0.40 = 2.5 s.',
    ),
    hint: 'Use the ratio of the rate constants for the composition and their sum for the time constant.',
  },
  shifts: {
    title: 'Estimate a new equilibrium constant after heating',
    paragraphs: [
      'A reaction has equilibrium constant 8.00 at 300 K. What value should a simulation use at 330 K? The answer depends on the standard reaction enthalpy. A temperature change can alter the balance even if the overall inventory stays fixed.',
      'Assume the standard reaction enthalpy and entropy vary negligibly over this interval. The standard Gibbs energy equals enthalpy minus temperature times entropy. It also equals −RT ln K. Equating the two expressions gives ln K as the entropy divided by R minus the enthalpy divided by RT.',
      'Subtract the expressions at two temperatures. The entropy term cancels. The natural logarithm of the ratio of the new and old constants is minus the enthalpy divided by R, multiplied by the change in reciprocal temperature. This is the integrated van ’t Hoff equation.',
      'For an enthalpy of −40.0 kJ/mol, use −40,000 J/mol with R = 8.314 J/(mol·K). The logarithm of the ratio is 40,000 × (1 / 330 − 1 / 300) / 8.314 ≈ −1.46. The new constant is about 8.00 × 0.233 = 1.86.',
      'The reaction releases heat, so heating lowers the equilibrium constant. This is consistent with the sign of the calculated change. The new constant sets the target for the reaction quotient. The initial amounts are still needed to determine the final composition.',
    ],
    question: number(
      'An endothermic reaction has standard enthalpy +20.0 kJ/mol and equilibrium constant 0.500 at 300 K. Estimate the constant at 360 K using the same assumptions and R = 8.314 J/(mol·K).',
      1.9,
      '',
      'The change in ln K is −20,000 × (1 / 360 − 1 / 300) / 8.314 ≈ 1.336. Multiply 0.500 by the exponential of 1.336 to get about 1.90. Heating increases the equilibrium constant in this endothermic example.',
      0.02,
    ),
    hint: 'Convert the enthalpy to joules per mole. Use the new reciprocal temperature minus the old one. Exponentiate the logarithmic change before multiplying by the old constant.',
  },
} satisfies Record<string, FurtherStudy>
