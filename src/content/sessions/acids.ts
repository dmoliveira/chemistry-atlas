import { choice, number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  protons: {
    goal: 'Identify both conjugate pairs in a transfer and check that atoms and charge are conserved.',
    heading: 'How do you follow the proton?',
    explanation: [
      'Find the atom that loses one hydrogen and the atom that gains one. In a proton transfer the hydrogen leaves without its bonding electron pair. The donor’s charge decreases by one unit. The recipient’s charge increases by one. The entire reaction remains electrically balanced.',
      'In the equation below, HA loses a proton and becomes A⁻. Water gains that proton and becomes hydronium. Pair each species with the one that differs from it by exactly one proton. The two pairs are HA with A⁻ and water with hydronium. This works in either direction.',
      'Water can also donate a proton. When ammonia accepts one, water becomes hydroxide. A compound able to act in either role is amphiprotic. Its role in a particular reaction depends on the other species and the direction you are considering.',
      'For a formula program, count every element other than hydrogen first. Those counts must agree within a conjugate pair. Then check for one additional hydrogen and one additional positive unit of charge in the acid. This is a necessary test. Formula matching alone cannot identify which site accepts the proton.',
    ],
    comparison: {
      title: 'Water plays both roles',
      setup:
        'Compare the forward directions of two aqueous reactions. In the first, water reacts with an acid. In the second, it reacts with a base.',
      columns: ['Feature', 'Water with HA', 'Water with ammonia'],
      rows: [
        ['Role of water', 'Proton acceptor', 'Proton donor'],
        ['Product from water', 'H₃O⁺', 'OH⁻'],
        ['Other product', 'A⁻', 'NH₄⁺'],
      ],
      conclusion:
        'Both reactions have neutral starting materials and produce one positive and one negative ion. The direction of transfer changes the product from water. The product pair can also react in reverse.',
    },
    experiment: {
      prompt:
        'Use the titration lab with both concentrations at 0.10 M. Compare 20, 25 and 30 mL of added base. Use the signed excess of proton equivalents to decide which reagent remains in each run.',
      expected:
        'The excess is +0.5, zero and −0.5 mmol respectively. Hydronium and hydroxide react one-to-one to form water. A negative excess signals remaining base. It does not imply a negative concentration.',
    },
    investigation: {
      title: 'Classify a proton transfer',
      brief:
        'In a proposed reaction, hydrogen carbonate, HCO₃⁻, accepts a proton from water. The products are carbonic acid and hydroxide. A program lists the carbonic acid product with the same charge as hydrogen carbonate.',
      steps: [
        {
          q: number(
            'What charge should the carbonic acid product carry in units of e?',
            0,
            '',
            'The charge goes from −1 to zero. The formula becomes H₂CO₃. Hydroxide carries the remaining negative charge.',
            0,
          ),
          hint: 'Adding one positive proton to an ion of charge minus one raises its charge by one.',
        },
        {
          q: choice(
            'Which two pairs consist of conjugate partners?',
            'Hydrogen carbonate with carbonic acid, and water with hydroxide',
            'Water with carbonic acid, and hydrogen carbonate with hydroxide',
            'Water with hydrogen carbonate, and carbonic acid with hydroxide',
            'Each correct pair differs by a single proton. The carbon-containing species belong together. Water and hydroxide form the second pair.',
          ),
          hint: 'Match species with the same non-hydrogen atoms. Then compare hydrogen counts.',
        },
      ],
      reflection:
        'Write a possible reaction in which hydrogen carbonate plays the opposite role. Check the total charge.',
      answer:
        'Hydrogen carbonate can donate a proton to water, leaving carbonate of charge minus two and forming hydronium of charge plus one. Their charges sum to minus one, matching hydrogen carbonate and neutral water on the left. The same species can act as a base in one reaction and an acid in another.',
    },
  },
  ph: {
    goal: 'Convert between pH and activity and explain why averaging pH readings can conceal a large change.',
    heading: 'How much does one pH unit represent?',
    explanation: [
      'A pH reading compresses a very wide range of activities. A value of three represents one thousandth on the activity scale. A value of six represents one millionth. The first sample has a thousand times the hydrogen ion activity of the second. The three-unit separation measures a ratio.',
      'To reverse the calculation, raise ten to the negative of the displayed pH. For a difference between readings, subtract the pH values before raising ten to that difference. If the second reading is higher, its activity is lower. This is a useful check on the sign.',
      'In dilute ideal water at 25 °C the hydronium and hydroxide concentrations have a product close to ten to the power minus fourteen when expressed numerically in moles per litre. The corresponding pH and pOH values add to about fourteen. Neutrality means equal activities in this model. The neutral pH depends on temperature.',
      'Averaging pH values gives the logarithm of a geometric mean of activities. To estimate mean activity, convert each reading first and average those numbers. Actually mixing solutions can also trigger reactions, so a statistical mean does not predict the pH of a mixture by itself.',
    ],
    comparison: {
      title: 'Two ways of averaging a sensor record',
      setup:
        'A logger takes equally spaced readings of pH 4 and pH 6. Compare two summaries of that record. No liquids are mixed.',
      columns: ['Operation', 'Mean of pH', 'Mean of activities'],
      rows: [
        ['Inputs', '4 and 6', '0.0001 and 0.000001'],
        ['Average', '5', '0.0000505'],
        ['Equivalent pH', '5', 'About 4.297'],
      ],
      conclusion:
        'The higher activity dominates the arithmetic mean of activities. The two summaries answer different questions. State whether a dashboard is tracking the typical logarithmic reading or the mean quantity on the underlying scale.',
    },
    experiment: {
      prompt:
        'Use a 0.10 M acid and a 0.10 M base in the titration lab. Inspect the pH at 24.99, 25.00 and 25.01 mL. Predict how the activity changes across the centre.',
      expected:
        'The readings are approximately 4.70, 7.00 and 9.30. A very small volume change near equivalence changes the excess acid or base substantially relative to what remains. The logarithmic scale represents that large ratio.',
    },
    investigation: {
      title: 'A pH alarm on an instrument',
      brief:
        'Two samples of equal importance in a time series have pH 5.00 and pH 3.00. The alarm uses mean hydrogen ion activity. Treat both readings as exact for this exercise.',
      steps: [
        {
          q: number(
            'How many times greater is the activity at pH 3 than at pH 5?',
            100,
            'times',
            'The activities are 0.001 and 0.00001. Their ratio is one hundred.',
            0.01,
          ),
          hint: 'Two pH steps correspond to two factors of ten. The lower reading has the higher activity.',
        },
        {
          q: number(
            'What pH corresponds to their arithmetic mean activity?',
            3.2967,
            '',
            'The mean activity is 0.000505. Its negative base-ten logarithm is about 3.297.',
            0.002,
          ),
          hint: 'Average the two activities. Take the negative base-ten logarithm of the result.',
        },
      ],
      reflection:
        'What error does a dashboard make if it uses the arithmetic mean pH of four as its estimate of mean activity?',
      answer:
        'A pH of four corresponds to an activity of 0.0001. The actual mean is 5.05 times that estimate. The dashboard can display mean pH if it labels it correctly, but an activity threshold needs a calculation in activity space.',
    },
  },
  strength: {
    goal: 'Compare acid strength with concentration and decide when a weak-acid approximation is accurate enough.',
    heading: 'What is left after the acid reacts?',
    explanation: [
      'Start with a weak monoprotic acid in water and no added conjugate base. Imagine one mole of acid units divided between two inventories, intact acid and its deprotonated form. Their sum remains one mole even though the individual amounts change.',
      'In a dilute model, let x be the amount concentration that has dissociated. Each dissociation supplies one hydronium and one conjugate base. If the contribution from water is negligible, each has concentration x and the acid left has concentration C minus x. The equilibrium expression therefore has x squared in the numerator.',
      'When x is much smaller than C, replacing C minus x by C simplifies the calculation. Test that assumption after solving. An estimated dissociation of one percent makes the neglected amount small. A larger fraction calls for the full expression. The commonly used five-percent check is a guide, not a universal accuracy guarantee.',
      'Rearrange the full expression to get a quadratic. Use the positive root, then verify that it is no larger than the starting concentration. At extremely small concentrations the water contribution can matter even when this root falls inside the physical range.',
    ],
    comparison: {
      title: 'Test the small-change assumption',
      setup:
        'Use a model acid with dissociation constant 0.00001. Ignore water autoionisation. Compare the square-root estimate with the positive quadratic root for two starting concentrations.',
      columns: ['Quantity', '0.100 M acid', '0.001 M acid'],
      rows: [
        ['Square-root estimate', '0.00100 M', '0.000100 M'],
        ['Estimated fraction dissociated', '1%', '10%'],
        ['Quadratic result', 'About 0.000995 M', 'About 0.0000951 M'],
      ],
      conclusion:
        'The fraction dissociated grows on dilution even as the hydronium concentration falls. In the second case the simple estimate is about five percent above the exact result for this model. The required accuracy determines whether that error matters.',
    },
    experiment: {
      prompt:
        'Use Buffer response with 5 mmol each of acid and conjugate base and zero dose. Set the acid’s pKₐ to 4, then to 6. Compare the initial pH at the same inventories.',
      expected:
        'The pH changes from four to six. The higher pKₐ corresponds to a smaller dissociation constant. This comparison holds the buffer ratio fixed. It does not simulate a pure weak acid with no added conjugate base.',
    },
    investigation: {
      title: 'Decide whether to use the approximation',
      brief:
        'A weak acid starts at 0.0100 M and has a dissociation constant of 0.000100 in the dilute approximation. Assume water contributes negligibly. A program uses the square-root approximation only when its estimated dissociation fraction is at most 5%.',
      steps: [
        {
          q: number(
            'What hydronium concentration does the approximation give?',
            0.001,
            'mol/L',
            'The product is one millionth. Its square root is 0.00100 M.',
            0.000001,
          ),
          hint: 'Multiply the dissociation constant by the starting concentration and take the square root.',
        },
        {
          q: number(
            'What percentage of the initial acid would be dissociated according to this estimate?',
            10,
            '%',
            'The fraction is 0.00100 divided by 0.0100, or 0.10. Ten percent exceeds the stated limit, so the program should use the full equation.',
            0.01,
          ),
          hint: 'Divide the estimated concentration of dissociated acid by the starting concentration.',
        },
      ],
      reflection:
        'The full equation gives about 0.000951 M. Show how to check this result without solving the quadratic again.',
      answer:
        'Subtract the result from 0.0100 M to get 0.009049 M of intact acid. Square 0.000951 and divide by 0.009049. The result is close to 0.000100, as required. The small mismatch comes from rounding the reported root.',
    },
  },
  buffer: {
    goal: 'Update both buffer inventories after a disturbance and decide whether an estimate is still meaningful.',
    heading: 'Why does the ratio matter more than either amount alone?',
    explanation: [
      'Start with the acid equilibrium. The dissociation constant relates hydronium activity to the ratio of conjugate base to acid. Rearranging gives the hydronium activity as the constant times the acid-to-base ratio. Taking the negative base-ten logarithm turns this product into the familiar sum involving pKₐ.',
      'The logarithm changes slowly near a ratio of one. A tenfold excess of conjugate base gives a pH one unit above pKₐ. A tenfold excess of acid gives a pH one unit below it. These ratios describe the usual useful range of a simple buffer.',
      'The total inventory determines how much disturbance the buffer can absorb. Two samples with equal ratios can start at the same pH. A small acid dose consumes the same amount of base in each, so it makes a larger fractional change in the smaller sample.',
      'Use the one-to-one reaction with the added strong acid or base first. Then apply the ratio to the remaining amounts. If the dose consumes a partner completely, a logarithm of zero or a division by zero warns that the buffer equation has reached its limit.',
    ],
    comparison: {
      title: 'Equal initial pH, unequal response',
      setup:
        'Use pKₐ 4.76. Both samples begin with equal amounts of acid and conjugate base. Add 1 mmol of strong acid in the model and compare the updated inventories.',
      columns: ['Measure', '5 mmol of each partner', '10 mmol of each partner'],
      rows: [
        ['Remaining base', '4 mmol', '9 mmol'],
        ['New acid inventory', '6 mmol', '11 mmol'],
        ['Estimated pH', '4.584', '4.673'],
      ],
      conclusion:
        'The initial pH of each was 4.76. The larger sample changes by about 0.087 units. The smaller changes by about 0.176. A pH reading alone cannot tell you how much material is available to resist a disturbance.',
    },
    experiment: {
      prompt:
        'Set both inventories to 5 mmol and pKₐ to 4.76 in Buffer response. Compare doses of 0, 1 and 5 mmol. At what point does the model stop reporting a final pH?',
      expected:
        'The first two estimates are 4.76 and about 4.584. At 5 mmol the conjugate base is exhausted. The tool reports depletion and a different equilibrium model is needed.',
    },
    investigation: {
      title: 'A base pulse in a buffer',
      brief:
        'A model buffer contains 6 mmol of weak acid and 4 mmol of conjugate base. Its pKₐ is 5.00. A pulse adds 2 mmol of strong base, converting weak acid to conjugate base one-to-one. Assume both products share the same final volume.',
      steps: [
        {
          q: number(
            'How many millimoles of weak acid remain?',
            4,
            'mmol',
            'The acid inventory falls from six to four millimoles. The conjugate base rises from four to six.',
            0.01,
          ),
          hint: 'A strong base consumes weak acid. Subtract the dose from its inventory.',
        },
        {
          q: number(
            'What final pH does the buffer equation predict?',
            5.1761,
            '',
            'The ratio is 6 / 4 = 1.5. Its logarithm is about 0.176, giving pH 5.176.',
            0.002,
          ),
          hint: 'Use the new ratio of base to acid. Add its base-ten logarithm to the pKₐ.',
        },
      ],
      reflection:
        'A sensor specification allows a maximum change of 0.25 pH units. Does this pulse meet the specification?',
      answer:
        'The starting ratio was four sixths, so the initial pH was about 4.824. The final value is about 5.176. The change is 0.352 units, exceeding the limit. Comparing only the final pH to the pKₐ would underestimate the change.',
    },
  },
  titration: {
    goal: 'Locate equivalence and calculate the pH on either side from the excess reagent and the mixed volume.',
    heading: 'Why is the curve steep near equivalence?',
    explanation: [
      'Begin with a known acid volume. At each point, multiply each concentration by its own volume to find the entering amounts. With molarity and millilitres this gives millimoles. For the one-to-one reaction, subtract the smaller amount from the larger. The sign tells you whether acid or base is left.',
      'Far from equivalence the remaining amount dominates the pH. Near the crossing, a small addition can remove nearly all of that excess. The measured pH changes sharply even though the added liquid represents only a small fraction of the total volume.',
      'At exact equivalence the simple excess calculation gives zero. Taking its logarithm would fail. Water still supplies hydronium and hydroxide. In this strong-acid and strong-base model, their concentrations are equal at equivalence, giving pH seven at 25 °C.',
      'A robust calculation near the crossing uses both charge balance and the water equilibrium. The difference between hydronium and hydroxide concentrations equals the signed excess per volume. Their product stays fixed. Solving those two conditions avoids a discontinuous jump in the estimated pH.',
    ],
    comparison: {
      title: 'Follow the excess through zero',
      setup:
        'Start with 25 mL of 0.10 M strong monoprotic acid and add 0.10 M strong base. Compare volumes one millilitre either side of equivalence at 25 °C.',
      columns: ['Quantity', '24 mL added', '26 mL added'],
      rows: [
        ['Excess', '0.10 mmol acid', '0.10 mmol base'],
        ['Mixed volume', '49 mL', '51 mL'],
        ['Approximate pH', '2.69', '11.29'],
      ],
      conclusion:
        'The same excess amount gives slightly different concentrations because the two total volumes differ. At 25 mL the amounts match exactly and the model gives pH seven.',
    },
    experiment: {
      prompt:
        'In Titration curve set acid concentration to 0.10 M and base concentration to 0.050 M. Predict the crossing volume. Inspect that point and the readings 0.01 mL to either side.',
      expected:
        'The base is half as concentrated, so the crossing occurs at 50 mL. The model gives pH seven there. The two neighbouring readings are about 5.18 and 8.82. A volume error can be important even when the delivered amount is nearly correct.',
    },
    investigation: {
      title: 'Calibrate an automatic endpoint',
      brief:
        'A virtual instrument starts with 20.0 mL of 0.100 M strong monoprotic acid. Its base has concentration 0.0500 M. Assume a one-to-one reaction, additive volumes and ideal behaviour at 25 °C.',
      steps: [
        {
          q: number(
            'What base volume gives equivalence?',
            40,
            'mL',
            'The acid amount is 2.00 mmol. At 0.0500 mmol per millilitre, forty millilitres supply the same amount.',
            0.01,
          ),
          hint: 'Find the acid amount in millimoles. Divide it by the base concentration expressed in millimoles per millilitre.',
        },
        {
          q: number(
            'At 39.0 mL of added base, what is the pH to two decimal places?',
            3.07,
            '',
            'The excess is 0.050 mmol in 59.0 mL, giving about 0.000847 M. The negative base-ten logarithm is about 3.072.',
            0.01,
          ),
          hint: 'Find the acid excess and divide by both volumes together. Use its numerical concentration in moles per litre for the logarithm.',
        },
      ],
      reflection:
        'If the instrument stops at 39.0 mL and assumes equivalence, what acid concentration will it report? Explain the error.',
      answer:
        'The measured base amount is 1.95 mmol. Dividing by 20.0 mL gives 0.0975 M, which is 2.5% below the actual concentration. The instrument stopped early. A check using a known acid concentration could reveal the systematic volume bias.',
    },
  },
  'solubility-product': {
    goal: 'Calculate an ion product after mixing and distinguish a precipitation prediction from a final concentration.',
    heading: 'Which concentrations enter the test?',
    explanation: [
      'Write the dissolution equation first. For each dissolved species the coefficient becomes an exponent in the ion product. A solid with one metal ion and two anions per unit contributes the anion activity twice as a factor. The pure solid has unit activity in this equilibrium model.',
      'Use the activities after mixing and before any solid forms. The concentrations printed on two stock containers apply to their separate volumes. Each dissolved amount is spread across the final volume. Skipping that dilution can produce an entirely different prediction.',
      'If the ion product is high enough to favour precipitation, removing solid lowers the dissolved inventories in the stoichiometric ratio. The amount that precipitates is an unknown. Find it by requiring the final ion product to equal the solubility product if solid and solution coexist at equilibrium.',
      'A threshold test tells you the favoured direction. The actual onset of precipitation depends on the formation of stable clusters and other kinetic factors. A supersaturated solution may remain clear for some time. In cooling equipment a clear sample is therefore weak evidence against future scale formation.',
    ],
    comparison: {
      title: 'A common ion changes the result',
      setup:
        'Use a hypothetical salt MX₂ with solubility product 4 × 10⁻¹². Treat activities as the numerical concentrations in mol/L. Hold the metal concentration at 0.0001 M and compare two anion concentrations.',
      columns: ['Quantity', '0.0001 M anion', '0.0003 M anion'],
      rows: [
        ['Ion product', '1 × 10⁻¹²', '9 × 10⁻¹²'],
        ['Ratio to the solubility product', '0.25', '2.25'],
        ['Prediction', 'Undersaturated', 'Supersaturated'],
      ],
      conclusion:
        'Tripling the anion concentration raises the ion product ninefold. If both ion concentrations were halved by dilution, the product would fall by a factor of eight. The exponent makes the result particularly sensitive to errors in the anion reading.',
    },
    experiment: {
      prompt:
        'Use Reaction quotient with K equal to 2. Compare A and B amounts of 10 and 10 mmol with 5 and 20 mmol. Check whether each quotient is above or below its reference value.',
      expected:
        'The first quotient is one and the second is four. The direction reverses when the quotient crosses two. The lab models a one-to-one conversion. Apply that comparison logic to a dissolution equilibrium using its own ion product.',
    },
    investigation: {
      title: 'Will a mixed solution form a deposit?',
      brief:
        'Two equal volumes are mixed. One contains 0.0004 M metal ions and the other 0.0004 M anions. Assume additive volumes, ideal activities, no other sources of these ions and a solubility product of 4 × 10⁻¹² for MX₂.',
      steps: [
        {
          q: number(
            'What is the metal ion concentration immediately after mixing?',
            0.0002,
            'mol/L',
            'The metal and anion concentrations are both 0.0002 M before any reaction.',
            0.000001,
          ),
          hint: 'Only one of the equal volumes contributes metal ions. Each stock is diluted twofold.',
        },
        {
          q: number(
            'What is the ratio of the ion product to the solubility product?',
            2,
            '',
            'The ion product is 8 × 10⁻¹², twice the solubility product. Precipitation is favoured under the assumptions.',
            0.001,
          ),
          hint: 'Multiply the metal concentration by the square of the anion concentration and divide by the supplied constant.',
        },
      ],
      reflection:
        'Would halving each of the post-mixing concentrations have the same effect as halving the ion product? Predict the new ratio after diluting both concentrations by the same factor.',
      answer:
        'Two concentration halves enter through the squared anion term and a third through the metal term. The ion product falls to one eighth of the old value, giving a ratio of one quarter. If this dilution occurs before any precipitation, the mixture becomes undersaturated in this model.',
    },
  },
} satisfies Record<string, Session>
