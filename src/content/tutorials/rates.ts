import type { Tutorial } from './types.ts'

export const tutorials = {
  rates: {
    concept: {
      heading: 'Did the reaction speed up or did the volume change?',
      paragraphs: [
        'A sensor reports a falling concentration. One explanation is that a reaction consumes the measured species. Another is that solvent enters the vessel. If the volume doubles while the number of molecules stays fixed, the concentration halves with no chemical change.',
        'Write the amount as concentration times volume. Over a short interval, a change in concentration contributes to the amount change, and so does a change in volume. In a fixed-volume vessel only the concentration term remains. That is the assumption behind the usual concentration-slope rule.',
        'A flowing system adds another complication. Material can enter or leave through a pipe. The amount inside may stay constant even while the reaction consumes a steady supply. To measure the chemistry from a flow record, account for the streams as well as the inventory.',
        'Before interpreting a slope, ask what the sensor actually measures. An optical signal can be proportional to concentration over one range and flatten outside it. A flat trace in that region can hide a substantial change. Check the calibration before attributing the shape to a rate law.',
      ],
    },
    method: {
      heading: 'Estimate a local rate from noisy samples',
      paragraphs: [
        'A fixed-volume reaction follows 2A → B. The readings for A at 8, 10 and 12 seconds are 64, 58 and 54 mM. The first two seconds show a disappearance rate of 3 mM/s. The next two show 2 mM/s. The decline appears to be slowing.',
        'To estimate the rate at ten seconds, compare the readings on either side. The signed slope is (54 − 64) / 4 = −2.5 mM/s. Divide its negative by two for the reaction rate. The estimate is 1.25 mM/s. This centred estimate uses a four-second interval with the target time in the middle.',
        'Suppose each endpoint can be off by 1 mM. One could be a millimole per litre too high and the other just as far too low. The difference could then be off by 2 mM. Dividing by four seconds gives a possible slope error of 0.5 mM/s.',
        'A wider interval reduces this contribution from endpoint errors. It also averages over more of the changing reaction. Try a second interval and look for a stable estimate. A line fitted to several points can make better use of noisy data when the trace is nearly linear.',
      ],
    },
    problem: {
      title: 'Separate reaction from dilution in a sensor log',
      setup:
        'A virtual vessel follows A → 2B. It starts with 1.0 L containing 80 mM of A and no B. Over ten seconds, pure solvent enters and the volume rises to 1.5 L. The final A concentration is 40 mM. Nothing leaves and there are no other reactions.',
      hint: 'Calculate the amount of A at each time. Convert the change in amount to an average reaction extent per second before using the product coefficient.',
      parts: [
        [
          'How much A reacted? Compare this with the apparent change from the concentration alone.',
          'Initially there are 80 mmol of A. At the end there are 40 × 1.5 = 60 mmol. The reaction therefore consumes 20 mmol. Interpreting the concentration drop at a fixed volume of one litre would suggest 40 mmol, twice the actual amount.',
        ],
        [
          'Find the mean rate in millimoles of reaction per second and the final B concentration.',
          'One mole of extent consumes one mole of A. The mean extent rate is 20 / 10 = 2 mmol/s. The reaction forms 40 mmol of B, which occupies 1.5 L at the end. The final concentration is about 26.7 mM.',
        ],
        [
          'A product probe reads 20 mM. Which inventory check reveals the discrepancy?',
          'The reading corresponds to only 30 mmol of B. The model requires 40 mmol. Equivalently, twice the A inventory plus the B inventory should stay at 160 mmol. The reported final value is 2 × 60 + 30 = 150 mmol. Check the probe, volume record and assumed reaction list.',
        ],
      ],
    },
  },
  orders: {
    concept: {
      heading: 'What does an exponent say about a reaction mechanism?',
      paragraphs: [
        'The balanced equation describes the overall change in a sample. The reaction can proceed through several intermediate steps. If an intermediate forms and disappears again, it cancels from the overall equation. Its concentration can still influence how fast the process runs.',
        'Imagine a catalyst with a small number of sites. At low reactant concentration, adding more reactant increases the chance that a site is occupied. At high concentration, nearly all the sites are already occupied. Adding more can have little effect on the rate.',
        'The same reaction can therefore show different apparent orders in different concentration ranges. An exponent fitted at low concentration describes the local dependence under those conditions. It may fail when the population of available sites changes.',
        'A negative order can also have a useful interpretation. Suppose one species blocks sites needed by another. Increasing the blocking species can reduce the rate. An experimental fit can suggest that effect. Establishing a mechanism requires additional evidence about the intermediate states.',
      ],
    },
    method: {
      heading: 'Find the order when the change is neither a doubling nor a tripling',
      paragraphs: [
        'At fixed temperature and fixed concentration of B, the initial rate rises from 4 to 6 mM/s when A rises from 4 to 9 mM. The concentration ratio is 9 / 4 = 2.25. The rate ratio is 6 / 4 = 1.5. The order is the power that turns 2.25 into 1.5.',
        'Take natural logarithms of both ratios. The exponent becomes a multiplier. Divide ln 1.5 by ln 2.25 to obtain 0.5. A square-root dependence fits these two observations. Predict a rate at a third concentration before deciding how well the model works.',
        'At 16 mM of A the concentration is four times the original value. The square root of four is two. The predicted rate is therefore 8 mM/s. An observed value of 8.1 would be close. A value of 12 would call the proposed law or the controlled conditions into question.',
        'Check the units of the fitted coefficient. If the rate is in mM/s and only the square root of concentration enters, the coefficient must have units of the square root of millimolar divided by seconds. A numerical coefficient fitted in one concentration unit can change when you switch to another.',
      ],
    },
    problem: {
      title: 'Diagnose a misleading two-variable experiment',
      setup:
        'A reaction has an initial rate of 8 mM/s when A and B are both 2 mM. Increasing A to 4 mM alone gives 16 mM/s. Increasing B to 4 mM alone gives 4 mM/s. Use a power law with a constant coefficient and assume all other conditions are the same.',
      hint: 'Find the factors produced by doubling each input separately. Then multiply those factors for a simultaneous change.',
      parts: [
        [
          'Infer both orders and write the relation between the rate and the concentration ratio.',
          'Doubling A doubles the rate, giving order one. Doubling B halves the rate, giving order minus one. The rate is proportional to the ratio of A to B. When both are 2 mM the ratio is one, so the coefficient is 8 mM/s.',
        ],
        [
          'Predict the rate with both concentrations doubled and with A at 6 mM and B at 3 mM.',
          'When both double the ratio is still one, giving 8 mM/s. For 6 mM and 3 mM the ratio is two, giving 16 mM/s. The two effects cancel in the first run. A study that varied both together could miss the dependence entirely.',
        ],
        [
          'Would this model be trustworthy for B close to zero? Design a check.',
          'The law predicts an arbitrarily large rate as B approaches zero. That is a reason to limit the fit to the supported concentration range. Measure several smaller positive values of B with A held fixed, and compare their rates with the predicted inverse relation. Look for a plateau or a change in mechanism.',
        ],
      ],
    },
  },
  halflife: {
    concept: {
      heading: 'Why does an exponential decay keep the same half-life?',
      paragraphs: [
        'Imagine each surviving molecule has a fixed probability of reacting in a short time interval. The expected number lost depends on how many remain. With a large population the relative change looks smooth. With a handful of molecules the observed count can stay fixed for a while and then fall in discrete jumps.',
        'For a first-order process, the instantaneous slope equals minus a constant times the current amount. Dividing by the amount gives the fractional rate of change. That ratio remains constant even while the absolute rate falls.',
        'Taking a natural logarithm turns this fractional rate into an ordinary slope. If the rate constant is 0.05 per second, the logarithm of the remaining fraction falls by 0.05 each second. After twenty seconds it has fallen by one. The fraction left is the exponential of minus one, about 0.368.',
        'A single exponential can describe an ensemble even though it cannot tell you when one selected molecule will react. A reaction with several populations, each decaying at a different rate, can show a fast initial drop and a much slower tail.',
      ],
    },
    method: {
      heading: 'Estimate a time for any remaining fraction',
      paragraphs: [
        'Start with the ratio of remaining amount to initial amount. For exponential decay it equals the exponential of minus the rate constant times time. To solve for time, take the natural logarithm of the ratio, reverse its sign and divide by the rate constant.',
        'For a half-life of ten seconds the rate constant is about 0.0693 per second. To reach one tenth of the starting amount, take the negative logarithm of 0.10. The result is about 2.303. Divide by 0.0693 to get about 33.2 seconds.',
        'Check the scale using whole half-lives. After thirty seconds one eighth remains. After forty seconds one sixteenth remains. One tenth lies between them, so the answer belongs between thirty and forty seconds.',
        'The same reasoning gives a useful rule for code. For any elapsed time, divide that time by the half-life. Raise one half to the resulting power. A time of five seconds in this example leaves about 70.7% of the original amount. Half a half-life does not remove half of the first interval’s loss.',
      ],
    },
    problem: {
      title: 'Spot two populations in a decay record',
      setup:
        'A detector follows two independent populations. The fast population starts at 80 units and has half-life 5 s. The slow population starts at 20 units and has half-life 20 s. The detector adds their signals and has no background.',
      hint: 'Apply each half-life to its own starting amount. Add only after calculating the two remaining quantities.',
      parts: [
        [
          'Find the combined signal after 10 s and 20 s.',
          'At 10 s the fast population has passed two half-lives and contributes 20 units. The slow one contributes 20 times the square root of one half, about 14.14. The sum is 34.14. At 20 s the two contributions are 5 and 10, giving 15 units.',
        ],
        [
          'Does a single exponential fitted to the first ten seconds predict the next ten?',
          'The first interval leaves a fraction of about 0.3414. A single exponential would apply that same fraction again, predicting about 11.66 units at 20 s. The actual total is 15. The slow component becomes a larger share of the remaining population.',
        ],
        [
          'Which population controls the late-time slope? Explain how to test that claim.',
          'At 40 s the fast contribution is 80 / 256 = 0.3125 while the slow one is 5. The slow population dominates. Compare successive twenty-second intervals late in the record. The remaining fraction should approach one half as the fast term becomes negligible.',
        ],
      ],
    },
  },
  activation: {
    concept: {
      heading: 'Why can a modest temperature change have a large effect?',
      paragraphs: [
        'Two molecules can collide without reacting. They may approach in the wrong orientation or lack enough energy to reach the rearrangement that forms products. In a simple picture the activation barrier is the energy cost of reaching the high-energy region along a reaction path.',
        'A gas at one temperature contains molecules with many different speeds. Raising the temperature changes the distribution of collision energies. The fraction of collisions that can reach a high barrier may change appreciably even when the average energy changes by only a small fraction.',
        'The Arrhenius expression combines a prefactor with an exponential penalty for the barrier. The prefactor absorbs effects such as encounter frequency and orientation. Over a limited range it may vary little enough for the simple model to give a useful straight line.',
        'A catalyst changes the available path. A lower barrier can make a reaction faster at the same temperature without changing the energies of its starting and final states. If a straight-line plot bends, investigate a changing mechanism, a changing prefactor or a temperature measurement error.',
      ],
    },
    method: {
      heading: 'Turn two rate measurements into a barrier estimate',
      paragraphs: [
        'Suppose the measured rate constant rises by a factor of about 2.718 as temperature changes from 300 to 320 K. With a common prefactor, dividing the two Arrhenius expressions cancels it. The logarithm of the ratio is the activation energy divided by R times the difference of reciprocal temperatures.',
        'Subtract in the order 1 / 300 minus 1 / 320. The result is 1 / 4,800 in inverse kelvin. The natural logarithm of the measured ratio is approximately one. The barrier divided by R is therefore about 4,800 K.',
        'Multiply by 8.314 J/(mol·K) to obtain 39,907 J/mol, about 39.9 kJ/mol. A higher temperature produced a larger rate constant, so the positive barrier is consistent with the observations. Using Celsius in the reciprocal temperatures would distort both the scale and the prediction.',
        'Now predict the effect of a further rise to 330 K. Relative to 300 K the logarithm of the ratio is 4,800 × (1 / 300 − 1 / 330), about 1.455. Exponentiating gives a factor of 4.28. This third point is an independent opportunity to challenge the fitted barrier.',
      ],
    },
    problem: {
      title: 'Test an extrapolation from a narrow temperature range',
      setup:
        'An ideal first-order model has rate constant 0.020 per second at 300 K. The slope of a plot of the natural logarithm of the rate constant against reciprocal temperature is −3,600 K. Assume the slope stays fixed unless the observations suggest otherwise.',
      hint: 'For a new temperature, multiply the slope by the new reciprocal temperature minus the old one. Exponentiate the result to obtain the factor multiplying the original rate.',
      parts: [
        [
          'Estimate the activation energy using R = 8.314 J/(mol·K).',
          'The slope equals minus the barrier divided by R. The activation energy is therefore 3,600 × 8.314 = 29,930.4 J/mol, about 29.9 kJ/mol. The unit of kelvin cancels in this multiplication.',
        ],
        [
          'Predict the rate constant at 360 K and the corresponding half-life.',
          'The log ratio is 3,600 × (1 / 300 − 1 / 360) = 2. The rate constant increases by a factor of about 7.389 to 0.1478 per second. The half-life is ln 2 divided by that rate constant, about 4.69 seconds.',
        ],
        [
          'A measured half-life at 360 K is ten seconds. How would you investigate?',
          'A ten-second half-life implies a rate constant of about 0.0693 per second, less than half the prediction. Check the actual sample temperature and repeat the fit using the measured time trace. Collect intermediate temperatures to distinguish a gradual departure from a sudden change in the process.',
        ],
      ],
    },
  },
  equilibrium: {
    concept: {
      heading: 'How can two opposite rates agree at unequal concentrations?',
      paragraphs: [
        'In a simple reversible process, each A particle can turn into B and each B particle can turn into A. Suppose conversion from A is three times as likely per second as conversion from B. A smaller population of A can still produce the same number of events as a larger population of B.',
        'Take 5 mmol of A and 15 mmol of B. If the forward rate constant is 0.03 per second and the reverse constant is 0.01 per second, each direction transfers 0.15 mmol per second on average. The net change is zero. Both inventories remain active.',
        'If you double both rate constants, the equilibrium ratio stays at three. The individual rates double. The perturbed system can return to its former composition more quickly. Equilibrium composition alone cannot tell you the rate of exchange.',
        'For this simple one-to-one model the ratio of the two rate constants gives the equilibrium ratio. For a more complicated mechanism, first identify the appropriate rate laws. The thermodynamic reaction quotient always uses the stoichiometry of the overall change.',
      ],
    },
    method: {
      heading: 'Solve a two-product balance without guessing concentrations',
      paragraphs: [
        'Use the model A ⇌ 2B at fixed volume, with initial concentration 1.00 M of A and no B. Use numerical concentrations relative to 1 M for activities. Let x be the amount of A consumed per litre. The remaining A concentration is 1 − x and the B concentration is 2x in these units.',
        'For equilibrium constant 2, substitute the two expressions into the quotient. You need the squared B concentration divided by the A concentration to equal two. This gives 4x² = 2(1 − x). The possible range for x runs from zero to one.',
        'Try x = 0.5. The left side is one and the right side is also one. Factoring the quadratic gives another root at −1. That root would give a negative B concentration, so discard it. The physical answer is 0.50 M of A and 1.00 M of B.',
        'Check the conserved inventory. Each A unit can become two B units, so twice the A concentration plus the B concentration stays at two in this closed model. The final total number of molecules can differ from the starting number. The weighted sum is the appropriate check.',
      ],
    },
    problem: {
      title: 'Find the equilibrium after a product injection',
      setup:
        'A closed constant-volume model follows A ⇌ 2B with equilibrium constant 2. It starts at equilibrium with 0.50 M of A and 1.00 M of B. An injection raises B to 2.00 M without changing A or the volume. Use numerical concentrations relative to 1 M as activities.',
      hint: 'The injection changes the inventory. For the reverse reaction, every unit of A formed consumes two units of B. Use a positive variable for the amount of A formed per litre.',
      parts: [
        [
          'What is the quotient immediately after injection? Which direction is favoured?',
          'The new quotient is 2.00² / 0.50 = 8. It exceeds the equilibrium constant of two. Net conversion of B to A reduces the numerator and increases the denominator, bringing the quotient back down.',
        ],
        [
          'Find the new equilibrium concentrations.',
          'Let x be the increase in A. Then A is 0.50 + x and B is 2.00 − 2x. Solving (2 − 2x)² = 2(0.5 + x) gives 4x² − 10x + 3 = 0. The smaller root is about 0.349. The larger would make B negative. The final concentrations are about 0.849 M and 1.303 M.',
        ],
        [
          'Check the balance and explain why the original concentrations do not return.',
          'The weighted sum twice A plus B was two before injection and three immediately afterwards. At the new equilibrium it remains about 2 × 0.849 + 1.303 = 3.001, with rounding. The added material changed the inventory. Equilibrium restores the quotient of two for that new inventory.',
        ],
      ],
    },
  },
  shifts: {
    concept: {
      heading: 'Why can a higher total pressure leave equilibrium unchanged?',
      paragraphs: [
        'A gas mixture is at equilibrium in a rigid vessel. Add a gas that takes no part in the reaction and hold the temperature fixed. The total pressure rises. Each reacting species still has the same amount in the same volume, so its partial pressure stays fixed in the ideal model.',
        'Now repeat the addition under a freely moving piston with a fixed load. The vessel expands to keep total pressure constant. The reacting partial pressures fall together. The quotient can change even though the total pressure remains steady.',
        'Both experiments add the same kind of gas. The difference is the constraint on the container. To predict the response, write down the quantities that enter the quotient and ask which of them changed at the instant of the disturbance.',
        'A temperature change requires another step. The equilibrium constant itself can change. A reaction can be driven in one direction by the initial pressure change and in another by the new temperature. A quantitative prediction needs both the new quotient and the new constant.',
      ],
    },
    method: {
      heading: 'Use the change in gas count as a shortcut',
      paragraphs: [
        'For a gas reaction, add the coefficients of gaseous products and subtract the sum for gaseous reactants. This gives the change in the number of gas molecules per reaction event. Under a uniform scaling of partial pressures, that difference becomes the exponent on the scaling factor.',
        'For A + B ⇌ C, the difference is one minus two, or −1. Doubling all partial pressures doubles the numerator of the quotient but multiplies the denominator by four. The quotient therefore falls to half its previous value.',
        'For A + B ⇌ C + D, the difference is zero. The numerator and denominator both gain a factor of four. Uniform compression leaves the quotient unchanged. Adding only A has a different effect because the partial pressures no longer scale together.',
        'The shortcut applies at the instant before composition adjusts. Once the reaction proceeds, individual pressures change according to the stoichiometry. To find the final state, solve for the new amounts using the equilibrium relation and the conserved inventories.',
      ],
    },
    problem: {
      title: 'Distinguish three ways of changing pressure',
      setup:
        'An ideal gas mixture follows A + B ⇌ C. Its equilibrium constant is 4. The initial dimensionless activities, each a partial pressure divided by a reference pressure, are 0.5 for A, 0.5 for B and 1.0 for C. Temperature stays fixed. Apply each change separately to the original mixture.',
      hint: 'The quotient is the activity of C divided by the product of the activities of A and B. Evaluate it immediately after each change.',
      parts: [
        [
          'What happens when the container volume is halved?',
          'All activities double. The new quotient is 2 / (1 × 1) = 2. Since it is below four, the forward direction is favoured. The reaction forms fewer gas molecules per event in that direction.',
        ],
        [
          'What happens when enough inert gas is added to double the total pressure in a rigid vessel?',
          'The reacting activities remain 0.5, 0.5 and 1.0. Their quotient is still 4. In the ideal model the mixture remains at equilibrium. The inert component raises total pressure without entering the reaction quotient.',
        ],
        [
          'What happens if inert gas instead doubles the volume at constant total pressure?',
          'The reacting activities halve to 0.25, 0.25 and 0.50. The quotient becomes 0.50 / 0.0625 = 8. The reverse direction is favoured. The expanding piston dilutes all reacting gases, which changes the balance for this equation.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
