import { number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  rates: {
    goal: 'Calculate a rate from time-stamped measurements and check whether two sensors describe the same reaction.',
    heading: 'Which slope belongs to the reaction?',
    explanation: [
      'A concentration record tells you how much is present at each time. A rate tells you how fast that reading changes. On a graph, draw a line between two observations. Its slope divides the vertical difference by the horizontal difference. If time is in seconds and concentration in millimoles per litre, the rate has both units.',
      'In the reaction 2A → B, each event removes two A units and produces one B. A sensor following A registers twice the magnitude of the slope of a sensor following B. To compare the two, reverse the sign for A and divide by two. The resulting common rate counts the change per unit of reaction as written.',
      'That comparison assumes a fixed volume. If the liquid expands, concentrations can fall even with no reaction. Follow amounts instead when volume varies. A sensor that tracks concentration also needs a volume record if you want to infer consumption.',
      'An average belongs to its measurement window. A falling curve can have a steep slope at the start and a shallow slope later. A single average hides that difference. Before shortening the window, check how much the instrument readings fluctuate.',
    ],
    comparison: {
      title: 'The rate over two equal windows',
      setup:
        'A fixed-volume sample follows 2A → B. The concentration of A falls from 100 to 60 mM over ten seconds, then from 60 to 40 mM over the next ten seconds.',
      columns: ['Quantity', 'First ten seconds', 'Second ten seconds'],
      rows: [
        ['A lost', '40 mM', '20 mM'],
        ['B formed', '20 mM', '10 mM'],
        ['Average reaction rate', '2 mM/s', '1 mM/s'],
      ],
      conclusion:
        'The average across both windows is 30 mM divided by 20 s, or 1.5 mM/s. A longer measurement would hide the decline. With unequal windows, weight the two rates by the time each covers.',
    },
    experiment: {
      prompt:
        'In Half-life explorer set 80 mmol, a ten-second half-life and elapsed times of 0, 10 and 20 seconds. Compare the losses per second in the first and second windows.',
      expected:
        'The amounts are 80, 40 and 20 mmol. The mean disappearance rates are 4 and 2 mmol/s. Here the lab reports an inventory, so converting to concentration rates would require the volume.',
    },
    investigation: {
      title: 'Two probes disagree',
      brief:
        'A reaction follows 3A → 2B in a constant-volume vessel. During a 12 s interval the A reading falls from 90 to 54 mM. A product probe reports that B has risen by 18 mM.',
      steps: [
        {
          q: number(
            'What is the average reaction rate inferred from A?',
            1,
            'mM/s',
            'The disappearance rate is 36 / 12 = 3 mM/s. Dividing by three gives a reaction rate of 1 mM/s.',
            0.001,
          ),
          hint: 'Find the positive disappearance rate of A and divide by its coefficient.',
        },
        {
          q: number(
            'How much should the B concentration rise in that interval?',
            24,
            'mM',
            'Two units of B form per reaction unit. The expected increase is 2 × 1 × 12 = 24 mM. The product probe is six millimolar below that expectation.',
            0.01,
          ),
          hint: 'Multiply the common rate by the product coefficient and the elapsed time.',
        },
      ],
      reflection:
        'Give two independent reasons why the two rates could disagree. How would you distinguish them?',
      answer:
        'A product probe might read low, or some A might be consumed in a second reaction. Check the probe against a known standard, then examine the mixture for other products. Verify that both readings cover the same interval before interpreting the difference as chemistry.',
    },
  },
  orders: {
    goal: 'Infer a rate law from initial rates and use a fourth observation to test the model.',
    heading: 'Why change one concentration at a time?',
    explanation: [
      'Initial rates describe the slope near the start of a run, before reactant inventories change appreciably. Compare otherwise identical runs at the same temperature. If you change both concentrations at once, a new rate combines the effects of both changes and usually cannot identify either order by itself.',
      'Hold B fixed and double A. A rate that doubles suggests first order in A. A fourfold increase suggests second order. An unchanged rate is consistent with zero order over the range tested. These are statements about a fitted law. They do not reveal the molecular mechanism by themselves.',
      'For a non-integer change, divide the logarithm of the rate ratio by the logarithm of the concentration ratio. This follows because raising a ratio to a power multiplies its logarithm by that power. A concentration ratio of one gives no information about the order because its logarithm is zero.',
      'Once the exponents are known, rearrange the law to calculate the rate constant. Its units depend on the total order. For a rate in molar per second and an overall order of three, the rate constant has units of inverse molarity squared per second.',
    ],
    comparison: {
      title: 'A small initial-rate dataset',
      setup:
        'Start with 1 mM each of A and B and an initial rate of 2 mM/s. Consider two independent changes to that starting state.',
      columns: ['Measure', 'Double A only', 'Triple B only'],
      rows: [
        ['Concentrations', '2 mM A, 1 mM B', '1 mM A, 3 mM B'],
        ['Initial rate', '8 mM/s', '6 mM/s'],
        ['Rate factor', '4', '3'],
      ],
      conclusion:
        'The data suggest second order in A and first order in B. Changing both together should multiply the starting rate by twelve, giving 24 mM/s. A fourth run tests that combined prediction.',
    },
    experiment: {
      prompt:
        'Use Half-life explorer with half-life 10 s. Compare 40 and 80 mmol at the start and after 10 s. How does the amount lost per second change?',
      expected:
        'The first amount falls by 20 mmol and the second by 40 mmol. Doubling the initial amount doubles the loss over the identical window, as expected for first-order decay. This experiment does not establish the orders of a two-reactant reaction.',
    },
    investigation: {
      title: 'Find the missing exponent',
      brief:
        'A reaction has initial rate 3 mM/s when A and B are both 2 mM. Doubling A alone gives 6 mM/s. Tripling B alone gives 27 mM/s. Assume a power law and identical temperature across runs.',
      steps: [
        {
          q: number(
            'What order in B fits the data?',
            2,
            '',
            'The rate ratio is 27 / 3 = 9. Three squared equals nine, so the exponent is two.',
            0,
          ),
          hint: 'The concentration ratio is three. Which power of three gives the observed rate ratio?',
        },
        {
          q: number(
            'What rate does the fitted law predict when A is 4 mM and B is 6 mM?',
            54,
            'mM/s',
            'The combined factor is 2 × 9 = 18. Multiplying by 3 gives 54 mM/s.',
            0.01,
          ),
          hint: 'A contributes a factor of two and B contributes the square of three. Multiply both factors by the original rate.',
        },
      ],
      reflection: 'The fourth run measures 30 mM/s. What would you check before fitting a different law?',
      answer:
        'Replicate the run at controlled temperature and inspect the earliest measurements for detector saturation or mixing delay. Compare the calculated rate constants from the original three runs. If the discrepancy survives those checks, test additional intermediate concentrations to locate where the proposed power law fails.',
    },
  },
  halflife: {
    goal: 'Extract a decay constant from a changing inventory and recognise the effect of a background signal.',
    heading: 'Why does the same fraction disappear each time?',
    explanation: [
      'Suppose each surviving molecule has the same probability of reacting during a short interval. A container with twice as many molecules then loses twice as many on average. After some have reacted the next interval begins with fewer survivors, so the absolute loss becomes smaller.',
      'Multiplying by the same survival fraction at each step gives an exponential sequence. Over one half-life the fraction is one half. After two half-lives it is one quarter. A threefold increase in starting amount multiplies every predicted reading by three without changing the time needed to halve it.',
      'The continuous model gives a straight line when you take the natural logarithm of the remaining fraction and plot it against time. The slope is minus the rate constant. The intercept is zero because the starting fraction is one. A curved plot suggests that the assumed law or the observation model needs attention.',
      'An instrument can have a constant background signal even when the reactant is absent. Subtract the background before taking ratios or logarithms. Near that background the corrected readings become sensitive to noise, so inspect the raw measurements as well.',
    ],
    comparison: {
      title: 'Equal starting amounts, different decay laws',
      setup:
        'Two models begin with 80 mmol and lose 40 mmol over the first ten seconds. The first loses half of what remains in each interval. The second loses 40 mmol per interval until exhausted.',
      columns: ['Time', 'First-order decay', 'Constant loss'],
      rows: [
        ['0 s', '80 mmol', '80 mmol'],
        ['10 s', '40 mmol', '40 mmol'],
        ['20 s', '20 mmol', '0 mmol'],
      ],
      conclusion:
        'One interval gives identical evidence for both models. A second observation separates them. The first model continues to approach zero, while the second reaches zero at twenty seconds and must stop consuming material.',
    },
    experiment: {
      prompt:
        'Set the half-life to 8 s and the starting amount to 160 mmol. Predict the amount at 24 s. Change the starting amount to 80 mmol, keeping the same half-life and time.',
      expected:
        'Three half-lives leave one eighth of the initial amount. The results are 20 and 10 mmol. The displayed fraction remains 12.5% and the rate constant stays near 0.0866 per second.',
    },
    investigation: {
      title: 'A detector with a background',
      brief:
        'A detector reports 90 counts at time zero and 30 counts at 24 seconds. The baseline is 10 counts. After subtracting it, the signal is proportional to the remaining reactant. Assume first-order decay.',
      steps: [
        {
          q: number(
            'How many half-lives elapsed between the two measurements?',
            2,
            'half-lives',
            'The corrected signal goes from 80 to 20, a factor of four. Two halvings give that change.',
            0,
          ),
          hint: 'Subtract ten from both readings. Count how many halvings take the corrected first value to the corrected second value.',
        },
        {
          q: number(
            'What is the half-life?',
            12,
            's',
            'Twenty-four seconds divided by two gives twelve seconds per half-life.',
            0.01,
          ),
          hint: 'Divide the total duration by the number of equal half-life intervals.',
        },
      ],
      reflection:
        'Predict the raw detector reading at 36 seconds. What would happen to the inferred half-life if you ignored the background?',
      answer:
        'A third half-life leaves ten counts above background. Adding the baseline predicts twenty raw counts. Ignoring the baseline gives a raw decay factor of three over the first 24 seconds instead of four. That smaller apparent decay would lead to a longer estimated half-life.',
    },
  },
  activation: {
    goal: 'Extract an activation energy from a graph and compare the effect of heating with the effect of a catalyst.',
    heading: 'Why is temperature such a sensitive control?',
    explanation: [
      'Molecules can collide with enough energy for a reaction and still approach in the wrong orientation. The Arrhenius prefactor represents features of the encounters and the reaction pathway. The exponential factor describes the strong temperature dependence associated with crossing an energy barrier.',
      'The energy in the exponential must be expressed per mole if the denominator uses the molar gas constant. A barrier of 50 kJ/mol becomes 50,000 J/mol. Leaving it as fifty while using joules in the denominator makes the apparent barrier a thousand times too small.',
      'Take natural logarithms of the rate constant. Under the constant-prefactor approximation, plotting that logarithm against reciprocal absolute temperature gives a straight line. Its slope is negative for a positive barrier. The larger the barrier, the steeper the line.',
      'A catalyst opens an alternative route. Its effect can involve both a different barrier and a different prefactor. Comparing only barriers gives a relative rate estimate when the prefactors agree. A catalyst can shorten the approach to equilibrium without changing the equilibrium constant at that temperature.',
    ],
    comparison: {
      title: 'Two reactions at the same temperatures',
      setup:
        'Compare two models with constant prefactors. Heat each from 300 to 330 K. Use the rate at 300 K as the reference for each model separately.',
      columns: ['Barrier', '30 kJ/mol', '60 kJ/mol'],
      rows: [
        ['Slope of natural log against reciprocal temperature', 'About −3,608 K', 'About −7,217 K'],
        ['Change in natural log of rate constant', 'About 1.09', 'About 2.19'],
        ['Rate factor', 'About 2.98', 'About 8.91'],
      ],
      conclusion:
        'Doubling the barrier doubles the change in the logarithm. It squares the rate factor. The large factor tells you how temperature-sensitive the process is. To compare absolute speeds you also need the prefactors.',
    },
    experiment: {
      prompt:
        'Set activation energy to 30 kJ/mol and temperature to 330 K in the activation lab. Raise the barrier to 60 kJ/mol. Compare the rate factors and the temperatures needed for a tenfold increase.',
      expected:
        'The rate factors grow from about three to nine. The higher barrier needs a smaller temperature increase to multiply the original rate by ten. Each curve uses its own rate at 300 K as a reference.',
    },
    investigation: {
      title: 'Interpret a fitted slope',
      brief:
        'A plot of the natural logarithm of the rate constant against reciprocal temperature has slope −6,000 K. The same mechanism applies from 300 to 330 K. Use a gas constant of 8.314 J/(mol·K).',
      steps: [
        {
          q: number(
            'What activation energy does the slope imply?',
            49.884,
            'kJ/mol',
            'The product is 49,884 J/mol, or 49.884 kJ/mol.',
            0.01,
          ),
          hint: 'Multiply the magnitude of the slope by the gas constant. Convert joules to kilojoules.',
        },
        {
          q: number(
            'By what factor does the rate constant increase from 300 to 330 K?',
            6.161,
            'times',
            'The logarithmic change is 6,000 times the difference between one over 300 and one over 330, about 1.818. Its exponential is about 6.16.',
            0.01,
          ),
          hint: 'Multiply the slope by the change in reciprocal temperature. Exponentiate the resulting change in natural logarithm.',
        },
      ],
      reflection:
        'The same data are replotted using base-ten logarithms. Would the slope still be −6,000 K?',
      answer:
        'Converting natural logarithms to base ten divides every vertical difference by the natural logarithm of ten. The slope becomes about −2,606 K. Multiply this new slope’s magnitude by the gas constant and the natural logarithm of ten to recover the same activation energy.',
    },
  },
  equilibrium: {
    goal: 'Compute a reaction quotient, predict a direction and use a material balance to find an equilibrium composition.',
    heading: 'How can a reaction continue with no net change?',
    explanation: [
      'Imagine a reversible conversion between A and B. At one moment eight A particles become B while two B particles become A. The net result is six new B particles. If each direction later converts five particles in the same interval, both inventories stay steady despite ten individual events.',
      'Equal rates can occur with unequal inventories. For a simple reversible first-order conversion, the forward rate is proportional to the amount of A and the reverse rate to B. If the forward rate constant is three times the reverse one, equal rates require three times as much B as A.',
      'A reaction quotient uses the current composition. The equilibrium constant is its value at equilibrium for the specified reaction and temperature. Comparing the two indicates which direction lowers the system’s Gibbs energy under the stated conditions. It does not tell you how long the change will take.',
      'A quotient alone cannot specify all the final amounts. Add a conservation rule. For a one-to-one conversion in a closed vessel, the sum of A and B stays fixed. For one A becoming two B, the quantity twice A plus B stays fixed instead.',
    ],
    comparison: {
      title: 'Two starting mixtures, one final partition',
      setup:
        'Consider the one-to-one conversion A ⇌ B with equilibrium constant 3. Every run contains 20 mmol in total. For this model the quotient is the amount of B divided by the amount of A.',
      columns: ['Quantity', 'Run one', 'Run two'],
      rows: [
        ['Initial amounts of A and B', '10 and 10 mmol', '2 and 18 mmol'],
        ['Initial quotient', '1', '9'],
        ['Final A and B', '5 and 15 mmol', '5 and 15 mmol'],
      ],
      conclusion:
        'Run one favours the forward direction and run two favours the reverse. Both satisfy the same total and the same final ratio. Dividing twenty into four equal parts gives one part A and three parts B.',
    },
    experiment: {
      prompt:
        'Enter 10 mmol each of A and B and choose K equal to 3 in Reaction quotient. Repeat with 2 and 18 mmol. Check the predicted direction and both final inventories.',
      expected:
        'The two mixtures approach 5 mmol of A and 15 mmol of B from opposite sides. The lab uses one-to-one isomerisation. For a reaction producing two B units per A, the quotient and conservation rule would both change.',
    },
    investigation: {
      title: 'A new starting mixture',
      brief:
        'In the same one-to-one model, a closed vessel contains 12 mmol of A and 6 mmol of B at a temperature where the equilibrium constant is 2.',
      steps: [
        {
          q: number(
            'What is the initial reaction quotient?',
            0.5,
            '',
            'The quotient is 6 / 12 = 0.5. It is below two, so the model predicts net conversion towards B.',
            0.001,
          ),
          hint: 'Divide the amount of B by the amount of A in the common volume.',
        },
        {
          q: number(
            'How many millimoles of B are present at equilibrium?',
            12,
            'mmol',
            'Each part is 6 mmol, so B occupies two parts and reaches 12 mmol. A falls to 6 mmol.',
            0.01,
          ),
          hint: 'The total stays at eighteen. The final ratio is two parts B to one part A.',
        },
      ],
      reflection:
        'A model predicts 4 mmol of A and 8 mmol of B. Which test does that pass and which does it fail?',
      answer:
        'The ratio is two, so it passes the equilibrium quotient check. The amounts sum to twelve millimoles. Six millimoles have vanished from a closed one-to-one model. Check the reaction balance and the equilibrium condition separately.',
    },
  },
  shifts: {
    goal: 'Compare compression, inert gas addition and temperature changes using the reaction quotient.',
    heading: 'What changes at the instant of a disturbance?',
    explanation: [
      'Separate the immediate change from the later chemical response. Compress an ideal mixture rapidly in a model at fixed temperature. Before any reaction occurs, the amount of each species is unchanged. Halving the volume doubles every reacting partial pressure.',
      'For each gas in the reaction quotient, the pressure multiplier appears once for each unit of its coefficient. Two product molecules give two factors in the numerator. One reactant molecule gives one in the denominator. Cancelling the common factors tells you how the quotient changes.',
      'For a one-to-one isomerisation, the multiplier cancels completely. For two reactant gas molecules forming one product gas molecule, doubling each partial pressure divides the quotient by two. A mixture initially at equilibrium now favours the forward direction.',
      'Adding an inert gas at constant volume changes total pressure but leaves each reacting partial pressure unchanged. Adding it at fixed total pressure can expand the vessel, decreasing those partial pressures. The constraint matters. Heating can also change the equilibrium constant itself, so a calculation at a new temperature needs a new value.',
    ],
    comparison: {
      title: 'Three reactions under the same compression',
      setup:
        'For each ideal gas reaction, start at equilibrium and halve the volume at fixed temperature. Compare the immediate quotient with its original value.',
      columns: ['Reaction', 'New quotient', 'Favoured change'],
      rows: [
        ['A ⇌ B', 'K', 'None'],
        ['2A ⇌ B', 'K / 2', 'Towards B'],
        ['A ⇌ 2B', '2K', 'Towards A'],
      ],
      conclusion:
        'The side with fewer gas molecules is favoured when the counts differ. This follows from the powers of the reacting partial pressures in the quotient. A change in total pressure alone is not enough to predict the response.',
    },
    experiment: {
      prompt:
        'In Reaction quotient set A to 5 mmol, B to 10 mmol and K to 2. Double both amounts and then restore them. Finally, change K alone to 4. Which change moves the mixture away from equilibrium?',
      expected:
        'Doubling both amounts preserves the ratio and the one-to-one system remains at equilibrium. Raising K to four favours B. The first operation illustrates ratio cancellation. It changes the inventory, so it is an analogy for compression, not a physical compression of the same sample.',
    },
    investigation: {
      title: 'A pressure change with a trap',
      brief:
        'An ideal gas mixture follows 2A ⇌ B. The dimensionless equilibrium constant is 6. Begin at equilibrium. Hold temperature fixed and reduce volume to one third of its initial value before the composition changes.',
      steps: [
        {
          q: number(
            'What is the immediate reaction quotient?',
            2,
            '',
            'The quotient is multiplied by three divided by nine, so it drops from six to two.',
            0.001,
          ),
          hint: 'The product pressure gains one factor of three. The squared reactant pressure gains two.',
        },
        {
          q: number(
            'What is the quotient after the system reaches equilibrium again?',
            6,
            '',
            'The reaction shifts towards B until the quotient returns to six. The composition can differ from the starting composition.',
            0.001,
          ),
          hint: 'The equilibrium constant is unchanged when the temperature is fixed.',
        },
      ],
      reflection:
        'Instead of compressing, add inert gas at the original fixed volume until total pressure triples. What happens to the quotient?',
      answer:
        'The reacting species retain their initial amounts, volume and temperature. Their partial pressures stay the same. The quotient remains six and the ideal model predicts no change in composition. A pressure logger that records only total pressure would miss the distinction.',
    },
  },
} satisfies Record<string, Session>
