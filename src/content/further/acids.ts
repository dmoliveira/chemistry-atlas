import { sample } from '../../labs/model.ts'
import { number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const bufferPH = (dose: number, amount: number) => 5 + Math.log10((amount - dose) / (amount + dose))

export const further = {
  protons: {
    title: 'Predict which partner keeps a proton',
    paragraphs: [
      'Two molecules can exchange a proton in either direction. To predict which side will be favoured at equilibrium, compare the acid on the left with the acid on the right. The base on one side becomes the acid on the other.',
      'Consider HA + B ⇌ A⁻ + BH⁺. The acid dissociation constant of HA equals the hydronium activity times the activity of A⁻, divided by that of HA. The corresponding expression for BH⁺ contains the same hydronium activity and the ratio of B to BH⁺.',
      'Divide the first dissociation constant by the second. The hydronium activities cancel. The remaining ratio has the activities of A⁻ and BH⁺ in the numerator and HA and B in the denominator. That is the equilibrium constant of the proton transfer.',
      'Remember that pKₐ is the negative logarithm of the dissociation constant. The logarithm of the transfer constant is therefore the pKₐ of BH⁺ minus the pKₐ of HA. For acid values of 4.00 on the left and 7.00 on the right, the difference is three and the transfer constant is 1,000.',
      'The proton transfer favours formation of the weaker acid, the one with higher pKₐ. Comparing acid values is enough to predict the equilibrium tendency. To estimate how much of each species will be present, also specify the starting amounts.',
    ],
    question: number(
      'In a second transfer, HA has pKₐ 6.0 and BH⁺ has pKₐ 4.0. Estimate the equilibrium constant for the forward transfer from HA to B.',
      0.01,
      '',
      'The product acid has the lower pKₐ. Subtract the reactant acid value from the product acid value to get 4.0 − 6.0 = −2. Ten raised to −2 gives 0.01. Reversing the transfer would give an equilibrium constant of 100.',
      0.0001,
    ),
    hint: 'Use the product acid’s pKₐ first, then subtract the reactant acid’s pKₐ. Raise ten to the resulting power.',
  },
  ph: {
    title: 'Find the neutral pH at a different temperature',
    paragraphs: [
      'A sensor reports pH 6.63 in pure water at 50 °C. Is the sample acidic? Neutrality means equal activities of hydronium and hydroxide in the dilute model. The temperature determines which value of pH gives that equality.',
      'At 25 °C, the water ion product is about 10⁻¹⁴. Equal activities multiply to that value, so each is about 10⁻⁷. Taking the negative logarithm gives the familiar neutral pH of seven.',
      'At 50 °C, the ion product rises to about 5.476 × 10⁻¹⁴. Its square root is about 2.34 × 10⁻⁷. The corresponding pH is about 6.63. The hydroxide activity grew by the same factor as the hydronium activity.',
      'If a sample at 50 °C instead has pH 7.00, its hydronium activity is about 10⁻⁷. The hydroxide activity is about 5.48 × 10⁻⁷. There is more hydroxide than hydronium in this model, so this sample is basic at that temperature.',
      'A device that flags every value below seven as acidic could misclassify warm samples. Record the sample temperature with the reading. The temperature dependence of the electrode response is a separate issue from the temperature dependence of the water equilibrium.',
    ],
    question: number(
      'At another temperature the negative base-ten logarithm of the water ion product is 13.60. What is the neutral pH in the dilute model?',
      6.8,
      '',
      'The sum of pH and pOH is 13.60. At neutrality they are equal, so each is 13.60 / 2 = 6.80. A pH of 7.00 would be above this neutral value.',
      0.01,
    ),
    hint: 'At neutrality the two logarithmic readings are equal. Add them to recover the negative logarithm of the ion product.',
  },
  strength: {
    title: 'Separate the fraction dissociated from the pH',
    paragraphs: [
      'Diluting a weak acid can increase the fraction of acid molecules that have donated a proton. At the same time the hydronium concentration falls. The two statements describe different measurements.',
      'Consider a monoprotic acid with dissociation constant 0.000010. Let its total concentration be C and the dissociated fraction be f. In a dilute ideal model that ignores water autoionisation, the concentrations of hydronium and conjugate base are each Cf. The remaining acid concentration is C times (1 − f).',
      'Substitution into the equilibrium expression gives the constant as C × f² / (1 − f). At fixed constant, reducing C requires the fraction term to increase. It grows as f grows from zero towards one.',
      'At 0.100 M the dissociated fraction is about 0.00995, just under 1%. At 0.00100 M it is about 0.0951, almost 10%. The hydronium concentration nevertheless falls from about 0.000995 M to about 0.0000951 M. The pH rises from about 3.00 to 4.02.',
      'A large relative change in a fraction can accompany a smaller absolute amount. At still greater dilution the water contribution matters. The simple fraction equation then needs to be replaced by a balance that includes hydroxide.',
    ],
    question: number(
      'For the same acid at 0.0100 M, the positive equilibrium root gives 0.000311 M of hydronium. What percentage of the original acid has dissociated?',
      3.11,
      '%',
      'The fraction is 0.000311 / 0.0100 = 0.0311. Multiply by one hundred to get 3.11%. This lies between the two percentages in the example. The acid itself still has the same dissociation constant.',
      0.02,
    ),
    hint: 'In this model one hydronium corresponds to one dissociated acid molecule. Divide the hydronium concentration by the total acid concentration.',
  },
  buffer: {
    title: 'Measure buffer capacity by the slope near the starting pH',
    paragraphs: [
      'An instrument delivers acid in small pulses. The pH after one pulse matters, but so does how the response changes with each later pulse. The slope near the starting point gives an estimate of the buffer’s resistance to a small disturbance.',
      'Consider one litre of an ideal buffer with pKₐ 5.00 and 10 mmol each of acid and conjugate base. Let d be the acid dose in millimoles. The pH is 5.00 plus the base-ten logarithm of (10 − d) / (10 + d). Negative d represents a base dose.',
      'An acid pulse of 0.10 mmol gives a ratio of 9.90 / 10.10. The pH falls by about 0.00869. Dividing 0.10 mmol by that change gives about 11.5 mmol per pH unit in this litre. This is a local estimate of the buffer capacity.',
      'Doubling both starting inventories gives about twice that capacity. The larger sample’s curve is flatter near the starting value. For larger doses the curves bend, because the remaining amount of the component that consumes the dose becomes smaller.',
      'Follow the graph outwards from zero. A dose of 5 mmol of acid changes the smaller sample by about 0.477 pH units. Multiplying the initial slope by five would predict a change of only about 0.434. A local estimate becomes less reliable with distance from its starting point.',
    ],
    chart: {
      x: 'Acid dose (mmol)',
      y: 'Predicted pH',
      series: [
        sample('10 mmol of each', -8, 8, (d) => bufferPH(d, 10), 80),
        sample('20 mmol of each', -8, 8, (d) => bufferPH(d, 20), 80),
      ],
      mark: [0, 5],
    },
    question: number(
      'The larger buffer starts with 20 mmol of each partner in one litre. An acid dose of 0.10 mmol lowers its pH by about 0.00434. Estimate its local capacity in millimoles per litre per pH unit.',
      23.0,
      'mmol/(L·pH)',
      'Divide 0.10 mmol per litre by the pH change of 0.00434. The estimate is about 23.0 millimoles per litre per pH unit, twice the smaller buffer’s estimate. Both samples began at pH 5.00.',
      0.1,
    ),
    hint: 'The capacity here is the amount added per litre divided by the size of the pH change. Use the small dose rather than the total inventory.',
  },
  titration: {
    title: 'Locate two equivalence points for an acid with two protons',
    paragraphs: [
      'A diprotic acid can donate two protons in successive steps. In a titration model, hydroxide first converts H₂A to HA⁻ and then converts HA⁻ to A²⁻. If the two dissociation constants are far enough apart, the two stages can be distinguished.',
      'Suppose a 20.0 mL sample contains 0.0500 M of this acid. It holds 1.00 mmol of H₂A. Each millilitre of the 0.100 M base supplies 0.100 mmol of hydroxide. The first equivalence occurs after 10.0 mL and the second after 20.0 mL in total.',
      'Use pKₐ values of 3.00 and 8.00. Halfway to the first equivalence, the amounts of H₂A and HA⁻ are approximately equal. At 5.00 mL the estimated pH is 3.00. Halfway between the two equivalences, the amounts of HA⁻ and A²⁻ are approximately equal. At 15.0 mL the pH is about 8.00.',
      'The ion HA⁻ can both donate and accept a proton. Near the first equivalence, a useful approximation for its pH is the mean of the two pKₐ values. The estimate here is 5.50. It assumes the contributions of free hydronium and hydroxide to the charge balance are small.',
      'If the two dissociation constants are similar, the stages overlap and the first break may be hard to see. An algorithm that insists on two sharp jumps for every diprotic acid can find a spurious endpoint in noise.',
    ],
    question: number(
      'A different diprotic sample gives clear equivalences at 12.0 and 24.0 mL. What total volume of base corresponds to the second half-equivalence point?',
      18,
      'mL',
      'The second stage begins at 12.0 mL and ends at 24.0 mL. The midpoint is (12.0 + 24.0) / 2 = 18.0 mL. That point can estimate the second pKₐ if the two stages are well separated.',
    ),
    hint: 'Find the midpoint of the second interval. The two equivalence volumes are both measured from the start.',
  },
  'solubility-product': {
    title: 'Predict which of two solids appears first',
    paragraphs: [
      'Two dissolved anions, X⁻ and Y⁻, can each combine with the same metal ion M⁺ to give a one-to-one solid. If the free metal concentration rises gradually, which solid will appear first? The starting concentrations of the anions matter as well as the two solubility products.',
      'Use a model with 0.0100 M of each anion. The solubility products of MX and MY are 10⁻¹⁰ and 10⁻⁸ respectively. Ignore volume changes, other reactions and delays in forming a solid. Use the numerical concentrations as ideal activities.',
      'For MX the threshold is reached when the metal concentration times 0.0100 equals 10⁻¹⁰. This needs 10⁻⁸ M of free metal. For MY, the corresponding threshold is 10⁻⁶ M. The first solid is MX.',
      'Once MX is present, its equilibrium fixes the product of free metal and free X⁻. When the metal reaches 10⁻⁶ M, the residual X⁻ concentration is 10⁻¹⁰ / 10⁻⁶ = 0.000100 M. That is one percent of the initial X⁻. Most of it has left the solution before MY starts to form.',
      'The comparison depends on the two initial concentrations. With less Y⁻ available, the second solid requires a higher free metal concentration. The calculation predicts an equilibrium threshold. Real systems can remain supersaturated while a new solid is slow to form.',
    ],
    question: number(
      'Keep X⁻ at the original starting concentration but reduce the starting Y⁻ concentration to 0.00500 M. When MY first becomes saturated, what percentage of the original X⁻ remains dissolved?',
      0.5,
      '%',
      'The second threshold is 10⁻⁸ / 0.00500 = 2.00 × 10⁻⁶ M of free metal. The residual X⁻ is 10⁻¹⁰ divided by that value, or 0.0000500 M. Dividing by 0.0100 and multiplying by 100 gives 0.50%.',
      0.01,
    ),
    hint: 'Find the free metal concentration at the second threshold. Then use the first solid’s equilibrium to find the remaining X⁻.',
  },
} satisfies Record<string, FurtherStudy>
