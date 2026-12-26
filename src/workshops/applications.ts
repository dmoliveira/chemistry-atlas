import { choice, number, type Question } from '../content/schema'
import type { Topic } from '../content/workshops'

// Each set moves from a direct calculation towards interpretation and model
// limits. The learner leaves the slider behind and reasons about new data.
type Application = [question: Question, hint: string]
export const applications: Record<Topic, [Application, Application, Application, Application]> = {
  matter: [
    [
      number(
        'A sensor model contains four CO₂ molecules. How many atoms are there in total?',
        12,
        'atoms',
        'One carbon plus two oxygen atoms gives three per molecule. Four groups of three contain twelve atoms.',
      ),
      'A missing subscript means one. Count the sites in CO₂ before multiplying by four.',
    ],
    [
      number(
        'Five NH₃ molecules contain how many hydrogen atoms?',
        15,
        'H atoms',
        'Each NH₃ has three H sites. Five copies carry 5 × 3 = 15 hydrogen atoms.',
      ),
      'This question counts just the H sites. The small number after H gives the count in each copy.',
    ],
    [
      number(
        'A model contains only O₂ molecules and reports 18 oxygen atoms. How many molecules does it contain?',
        9,
        'molecules',
        'Each molecule accounts for two atoms, so 18 ÷ 2 = 9 molecules.',
      ),
      'Group the 18 atoms into pairs. Each pair is a single molecule.',
    ],
    [
      choice(
        'A closed box contains two liquid H₂O molecules and three in the gas. One liquid molecule evaporates. What is now true?',
        'There are five molecules and fifteen atoms',
        'There are six molecules and eighteen atoms',
        'There are five molecules and ten atoms',
        'The molecule switched phases. No atoms entered or left, and the H₂O groups stayed intact.',
      ),
      'Move one group between two columns. Add the column totals before counting atoms.',
    ],
  ],
  atoms: [
    [
      number(
        'A chloride ion has 17 protons and 18 electrons. What is its signed charge in units of e?',
        -1,
        'e',
        'Seventeen pairs cancel. The extra electron contributes −1.',
      ),
      'Each electron contributes a negative unit. Subtract its count from the proton count.',
    ],
    [
      number(
        'A magnesium ion has 12 protons and charge +2e. How many electrons does it have?',
        10,
        'electrons',
        'There must be two fewer negative charges than positive ones. 12 − 2 = 10.',
      ),
      'Work backwards from the two unmatched positive charges.',
    ],
    [
      number(
        'A model ion has 10 electrons and net charge −3e. Find its atomic number.',
        7,
        '',
        'The proton count Z satisfies Z − 10 = −3. Add ten to both sides to get seven.',
      ),
      'Atomic number counts protons. Three electrons have no positive partner.',
    ],
    [
      choice(
        'Two particles both have 10 electrons. Their nuclei contain 10 and 11 protons respectively. What can you conclude?',
        'They are different elements with charges 0 and +1e',
        'They are isotopes of one neutral element',
        'Both must have charge −1e',
        'The proton count sets the element. Subtracting 10 electrons gives charges 0 and +1e.',
      ),
      'Compute the two charges independently. Compare the two proton counts when deciding element identity.',
    ],
  ],
  bonds: [
    [
      number(
        'Two bond arrows in a straight line oppose one another. Their lengths are 5 and 2 units. Find the length of their sum.',
        3,
        'units',
        'Point the longer arrow right. Adding the other gives 5 − 2 = 3 units to the right.',
      ),
      'Draw the shorter arrow pointing back from the tip of the longer one.',
    ],
    [
      choice(
        'Two equal arrows change from an angle of 120° to 180°. What happens to the resultant length?',
        'It falls to zero',
        'It rises to twice one arrow',
        'It stays at one arrow length',
        'At 180° each arrow has an equal and opposite partner. Their vector sum is zero.',
      ),
      'At the final angle, place the two arrows head to tail and compare the end with the start.',
    ],
    [
      number(
        'Two equal bond arrows of length 4 meet at 120°. Use cos(60°) = 0.5. Find the resultant length.',
        4,
        'units',
        'Each arrow contributes 4 × 0.5 along the bisector. The sideways components cancel and the two contributions add to four.',
      ),
      'Each contribution along the middle is the arrow length times the cosine of half the angle.',
    ],
    [
      choice(
        'Which observation explains why CO₂ has no equilibrium molecular dipole despite polar bonds?',
        'Equal C=O arrows oppose each other in a linear geometry',
        'Every oxygen bond has zero polarity',
        'All molecules with three atoms have zero dipole',
        'Both symmetry and the equality of the arrows matter. Bent water also contains three atoms and has a dipole.',
      ),
      'Compare the geometry and the equality of the bond contributions. Atom count alone cannot decide the vector sum.',
    ],
  ],
  reactions: [
    [
      number(
        'For 2H₂ + O₂ → 2H₂O, a new model has 8 H₂ and 3 O₂. Find the maximum number of H₂O molecules.',
        6,
        'molecules',
        'Hydrogen permits four groups, oxygen three. Three groups produce six water molecules.',
      ),
      'Count how many groups each starting inventory supports and take the smaller value.',
    ],
    [
      number(
        'For 2H₂ + O₂ → 2H₂O, start with 4 H₂ and 7 O₂. How many O₂ remain at maximum conversion?',
        5,
        'molecules',
        'Four hydrogen molecules support two groups. They consume two of the seven oxygen molecules.',
      ),
      'Count the pairs of H₂ available. Each pair removes one O₂.',
    ],
    [
      number(
        'A model of 2Mg + O₂ → 2MgO starts with 10 mol Mg and 8 mol O₂. How much O₂ remains after all Mg reacts?',
        3,
        'mol',
        'Ten moles of Mg require five moles of O₂. Subtract five from eight.',
      ),
      'The same 2 to 1 pattern works for mole counts. Track the amount of oxygen consumed before subtracting.',
    ],
    [
      choice(
        'In the model 2A + B → 2C the output has stopped rising as A is added. All B has reacted. Which change could increase the maximum output if extra A remains?',
        'Increase the available B',
        'Change the subscript of C',
        'Increase A alone',
        'B is exhausted. Changing a chemical formula changes the problem, and extra A by itself cannot complete another group.',
      ),
      'Look at the inventory after the last complete group. Which required input has run out?',
    ],
  ],
  mixtures: [
    [
      number(
        'A virtual sample has 6 mmol of dissolved material in 30 mL of solution. Find its concentration.',
        0.2,
        'mol/L',
        'Six divided by thirty gives 0.20 mmol/mL, equal to 0.20 mol/L.',
      ),
      'The two milli prefixes cancel. Divide amount by final volume.',
    ],
    [
      number(
        'Keep 9 mmol dissolved. What final volume gives 0.15 mol/L?',
        60,
        'mL',
        '0.15 mol/L is 0.15 mmol/mL. The required volume is 9 ÷ 0.15 = 60 mL.',
      ),
      'Each mL must contain 0.15 mmol. How many such portions fit into the total?',
    ],
    [
      number(
        'A model starts at 0.80 mol/L and 25 mL. It receives 75 mL of pure solvent. Assuming additive volumes, what is the new concentration?',
        0.2,
        'mol/L',
        'The new volume is 100 mL. The amount is unchanged, so the concentration is one quarter of the starting value.',
      ),
      'Separate the added volume from the total final volume. The starting solute amount is 20 mmol.',
    ],
    [
      choice(
        'A uniform solution is divided evenly between two empty vessels. Which quantity is unchanged in each half?',
        'Amount concentration',
        'Amount of solute',
        'Solution volume',
        'Both amount and volume halve. The ratio of the two stays constant.',
      ),
      'Write the fraction for one vessel and simplify the common factor.',
    ],
  ],
  energy: [
    [
      number(
        'A 40 g part with specific heat 3 J/(g·K) absorbs 600 J. Find the temperature rise without losses.',
        5,
        'K',
        'The heat capacity is 40 × 3 = 120 J/K. The rise is 600 ÷ 120 = 5 K.',
      ),
      'Find the energy for one kelvin first. Divide the supplied energy by that amount.',
    ],
    [
      number(
        'A 30 g plate has specific heat 2 J/(g·K). How much heat would raise its temperature by 8 K?',
        480,
        'J',
        'The plate requires 60 J per kelvin. Eight kelvin requires 480 J.',
      ),
      'Multiply the mass, specific heat and signed temperature change. Watch how grams and kelvin cancel.',
    ],
    [
      number(
        'A block with heat capacity 75 J/K loses 300 J as heat. Find the signed temperature change.',
        -4,
        'K',
        'Heat leaving is negative. Divide −300 J by 75 J/K to obtain −4 K.',
      ),
      'Heat capacity already includes mass. First decide which sign describes cooling.',
    ],
    [
      choice(
        'A chip produces steady power. Why can extra thermal mass alone fail to keep its temperature constant indefinitely?',
        'Continuous input needs an equal energy outflow at steady temperature',
        'Larger mass destroys the incoming energy',
        'Specific heat increases without bound',
        'Extra heat capacity slows the initial rise. A steady state requires a path for energy to leave at the same average rate.',
      ),
      'Draw an energy balance over a very long interval. What prevents the stored energy from continually increasing?',
    ],
  ],
  rates: [
    [
      number(
        'A sample starts at 120 mmol. Its half-life is 5 s. How much remains after 15 s?',
        15,
        'mmol',
        'Three halvings give 60, 30 and finally 15 mmol.',
      ),
      'Divide elapsed time by the half-life before applying successive halves.',
    ],
    [
      number(
        'A first-order sample decreases from 96 to 12 mmol in 24 s. Find its half-life.',
        8,
        's',
        'The sequence is 96, 48, 24, 12. Three equal intervals occupy 24 s, so each takes 8 s.',
      ),
      'Count the arrows between successive amounts, including the first change.',
    ],
    [
      number(
        'A sensor stops reporting a sample when the amount falls strictly below 5 mmol. Starting at 40 mmol with a 2 s half-life, at which whole half-life time is it first below the limit?',
        8,
        's',
        'At six seconds the amount equals 5 mmol. At eight seconds it is 2.5 mmol, the first whole interval below the threshold.',
      ),
      'Include the case exactly on the limit in the detectable group. Then move one more interval.',
    ],
    [
      choice(
        'A trace reads 80, 60, 40 and 20 mmol at equal intervals. Which conclusion fits these exact points?',
        'The loss is constant in amount over these intervals',
        'The remaining fraction is constant',
        'The data demonstrate a ten-second half-life',
        'The differences are all 20 mmol. The successive ratios are different, so the pattern does not fit constant first-order decay.',
      ),
      'Compare both the successive differences and the successive ratios.',
    ],
  ],
  acids: [
    [
      number(
        'How many times higher is the hydrogen ion activity at pH 4 than at pH 6?',
        100,
        '×',
        'Dropping two units multiplies activity by 10 × 10.',
      ),
      'Count the one-unit steps and multiply the factors for each step.',
    ],
    [
      number(
        'A solution starts at pH 5. Its hydrogen ion activity rises by a factor of 1,000. What is its new pH?',
        2,
        '',
        'A thousand is ten cubed. The activity rose, so the pH decreases by three.',
      ),
      'Higher activity corresponds to lower pH. Write the factor as a power of ten.',
    ],
    [
      number(
        'Two samples differ by 0.5 pH units. By what factor is the larger hydrogen ion activity greater? Give two decimal places.',
        Math.sqrt(10),
        '×',
        'A half-unit difference gives 10 raised to 0.5, the square root of ten, about 3.16.',
        0.005,
      ),
      'Which factor applied twice makes ten? A half-step is multiplicative too.',
    ],
    [
      choice(
        'Two readings are pH 3 and pH 5. What does their arithmetic mean, pH 4, correspond to?',
        'The geometric mean of the two activities',
        'The arithmetic mean of the two activities',
        'A sample with no hydrogen ion activity',
        'Ten to the minus four is the square root of ten to the minus three times ten to the minus five. Averaging logarithms gives a geometric mean.',
      ),
      'Translate both pH readings to powers of ten before comparing the kinds of average.',
    ],
  ],
  cells: [
    [
      number(
        'An ideal logger has 18 Wh available and uses 3 W continuously. How long can it run?',
        6,
        'h',
        'Runtime equals 18 Wh divided by 3 W, giving six hours.',
      ),
      'Count how many hours of demand the energy store can supply.',
    ],
    [
      number(
        'A source rated at 20 Wh delivers 80% of that energy to a 2 W load. Estimate runtime.',
        8,
        'h',
        'Only 0.80 × 20 = 16 Wh reaches the load. Divide by 2 W for eight hours.',
      ),
      'Apply the efficiency once to the stored energy before calculating the time.',
    ],
    [
      number(
        'Every minute a sensor spends 15 seconds at 5 W and 45 seconds at 1 W. Estimate runtime from 10 Wh of usable energy.',
        5,
        'h',
        'One quarter of the time at 5 W plus three quarters at 1 W gives 2 W on average. Divide 10 Wh by 2 W.',
      ),
      'Weight each power by the fraction of time spent in that mode. Compare the total energy with the average power.',
    ],
    [
      choice(
        'Two cells each list 3 Ah. One has average output 3 V and the other 4 V. Assume equal conversion efficiency. Which stores more nominal energy?',
        'The 4 V cell',
        'The 3 V cell',
        'They must store equal energy',
        'Their nominal energies are 12 Wh and 9 Wh respectively. Equal charge can be delivered at different voltages.',
      ),
      'Multiply the average voltage of each cell by the same charge capacity.',
    ],
  ],
  carbon: [
    [
      number(
        'One chain has molar mass 12 kg/mol and another 36 kg/mol. Find the number average.',
        24,
        'kg/mol',
        'The two chains count equally. (12 + 36) ÷ 2 = 24 kg/mol.',
      ),
      'Add one contribution per chain and divide by the number of chains.',
    ],
    [
      number(
        'Two chains have molar mass 10 kg/mol each and a third has 40 kg/mol. Find the number average.',
        20,
        'kg/mol',
        'Count both short chains. (10 + 10 + 40) ÷ 3 = 20 kg/mol.',
      ),
      'Write a list with one entry per chain, including the repeated value.',
    ],
    [
      number(
        'A pair of chains has molar masses 20 and 60 kg/mol. Find the mass average, weighting each by its mass fraction.',
        50,
        'kg/mol',
        'The fractions are one quarter and three quarters. The weighted mean is 0.25 × 20 + 0.75 × 60 = 50 kg/mol.',
      ),
      'Share the votes in the ratio 20 to 60. Multiply each molar mass by its share of the total.',
    ],
    [
      choice(
        'A report gives a mass average of 18 kg/mol and a number average of 24 kg/mol for the same positive chain masses. What should you do?',
        'Check the values or labels because this ordering is inconsistent',
        'Accept them as evidence of a very broad distribution',
        'Subtract one chain end from every measurement',
        'For positive masses, mass weighting gives at least as large a mean as number weighting. The difference equals the population variance divided by the number average.',
      ),
      'Which weighting favours the larger masses? Compare the two means when the chains are identical and when they differ.',
    ],
  ],
  solids: [
    [
      number(
        'A photon has a vacuum wavelength of 500 nm. Use 1,240 eV·nm to estimate its energy.',
        2.48,
        'eV',
        'Dividing 1,240 eV·nm by 500 nm gives 2.48 eV. This exceeds the 2.00 eV gap in the model.',
      ),
      'Use the energy-length product and cancel the nanometres.',
    ],
    [
      number(
        'A model has a 1.60 eV gap. Use 1,240 eV·nm to estimate the longest wavelength that meets the energy threshold.',
        775,
        'nm',
        'At the threshold 1.60 eV equals the photon energy. The wavelength is 1,240 ÷ 1.60 = 775 nm.',
      ),
      'Solve the same equation for wavelength by dividing the constant by the gap.',
    ],
    [
      choice(
        'Which photon clears the energy threshold for a 2.2 eV gap? Use 1,240 eV·nm.',
        '500 nm only',
        '620 nm only',
        'Both 500 nm and 620 nm',
        'At 500 nm a photon has 2.48 eV. At 620 nm it has 2.00 eV. Only one exceeds 2.2 eV.',
      ),
      'Find both photon energies. A shorter vacuum wavelength means a larger energy.',
    ],
    [
      choice(
        'A real photodetector responds weakly to light above the band gap. Is the simple energy comparison disproved?',
        'No. Absorption and charge collection also matter',
        'Yes. Every above-gap photon must yield a collected electron',
        'Yes. All detector materials have one common gap',
        'Meeting a threshold alone does not ensure absorption or successful collection of the carriers.',
      ),
      'Follow one incident photon through absorption, carrier generation and collection. How many stages does the energy test describe?',
    ],
  ],
  sensors: [
    [
      number(
        'A second sensor follows S = 0.50c + 0.20, with c in mM. Its reading is 1.70. Find c.',
        3,
        'mM',
        'Subtract 0.20 from 1.70, then divide 1.50 by 0.50 per mM.',
      ),
      'Remove the background first. The remainder is entirely due to the sample.',
    ],
    [
      number(
        'Two standards at 1 and 4 mM give signals 0.4 and 1.0. Find the slope in signal units per mM.',
        0.2,
        'per mM',
        'The signal changes by 0.6 over 3 mM, giving 0.2 per mM.',
      ),
      'Use differences in both signal and concentration. A constant blank cancels in the subtraction.',
    ],
    [
      number(
        'The blank rises from 0.10 to 0.16. The slope remains 0.20 per mM. By how much does the original calibration overestimate concentration?',
        0.3,
        'mM',
        'The uncorrected signal is too high by 0.06. Dividing by 0.20 per mM gives a bias of +0.30 mM.',
      ),
      'Convert only the change in blank signal through the slope.',
    ],
    [
      choice(
        'A linear fit used only 0 to 5 mM standards. It returns 8 mM for an unknown. Which conclusion is defensible?',
        'The estimate is extrapolated and needs validation beyond 5 mM',
        'The fit proves the response stays linear up to 8 mM',
        'Round the result to 5 mM and call it measured',
        'The line can return a value outside the data, but the standards provide no direct check of linearity there.',
      ),
      'Locate the prediction relative to the lowest and highest measured standards.',
    ],
  ],
  quantum: [
    [
      number(
        'A second box has ground energy 0.25 eV. Find the energy of state n = 4.',
        4,
        'eV',
        'The state energy is sixteen times 0.25 eV, which is 4 eV.',
      ),
      'Multiply the ground energy by the square of the state number.',
    ],
    [
      number(
        'A standing wave in a 1D infinite well has four interior nodes. Find its energy divided by the ground energy.',
        25,
        '',
        'Four interior nodes mean five half-waves. The energy ratio is the square of five.',
      ),
      'Count the number of intervals between the nodes, including the two walls.',
    ],
    [
      number(
        'In a box with E₁ = 0.20 eV, how much energy separates n = 2 and n = 3?',
        1,
        'eV',
        'The difference is (9 − 4) × 0.20 eV = 1.00 eV.',
      ),
      'Square each index first. Take the difference of those squares, then multiply by the ground energy.',
    ],
    [
      choice(
        'A state’s amplitude is negative throughout one lobe. What can you say about the probability density there?',
        'It is positive away from the nodes',
        'It must be negative throughout',
        'That lobe is forbidden to the particle',
        'Density is the squared magnitude of the amplitude. Either sign can contribute positive probability.',
      ),
      'Compare the squared magnitudes of +0.5 and −0.5 at two locations.',
    ],
  ],
  simulation: [
    [
      number(
        'For U = x², find the signed force at x = −4 in reduced units.',
        8,
        'units',
        'The local slope is twice the position, or −8. Its negative gives +8.',
      ),
      'The force should point back towards zero. Use the negative of the local slope.',
    ],
    [
      number(
        'A different spring has U = 3x² and slope 6x. Find the signed force at x = 2.',
        -12,
        'units',
        'At x = 2 the slope is +12. Force is its negative.',
      ),
      'Use the new slope. A positive energy slope points uphill.',
    ],
    [
      number(
        'A code returns U = 4.41 at x = 2.1 and U = 3.61 at x = 1.9. Estimate the signed force at x = 2 by a central difference.',
        -4,
        'units',
        'The slope is (4.41 − 3.61) ÷ (2.1 − 1.9) = 4. Negating it gives −4.',
      ),
      'Use the full separation between samples for the slope, then convert the slope into force.',
    ],
    [
      choice(
        'A routine for U = x² returns positive force on both sides of zero. Which test would expose this error?',
        'Check that forces at +x and −x are negatives of one another',
        'Check only the energy at zero',
        'Check only the magnitudes of the forces',
        'A symmetric quadratic potential has an antisymmetric derivative. Testing both signs detects an erroneous absolute value.',
      ),
      'Reflect the graph horizontally. A force that points towards the centre must reverse direction.',
    ],
  ],
  transport: [
    [
      number(
        'A particle diffuses in one dimension with D = 3 µm²/s for 6 s. Find the RMS distance.',
        6,
        'µm',
        'The mean-square displacement is 2 × 3 × 6 = 36 µm². Take the square root to obtain 6 µm.',
      ),
      'First find the mean-square displacement, then take the root to get a distance.',
    ],
    [
      number(
        'At D = 0.5 µm²/s in one dimension, how long does it take to reach an RMS distance of 5 µm?',
        25,
        's',
        'Rearrange the relation as time equals distance squared divided by twice D. This gives 25 s.',
      ),
      'Square the distance before dividing by 2D.',
    ],
    [
      number(
        'A cloud in one dimension has RMS distance 12 µm after 9 s. Estimate D in µm²/s with no drift.',
        8,
        'µm²/s',
        'The mean-square displacement is 144 µm². Divide by 18 seconds for 8 µm²/s.',
      ),
      'Rearrange the squared-distance relation. The denominator is twice the elapsed time.',
    ],
    [
      choice(
        'Two unbiased clouds have the same mean position. One has four times the mean-square displacement. What is its RMS distance relative to the other?',
        'Twice as large',
        'Four times as large',
        'Identical because their mean positions agree',
        'Taking the root of a fourfold variance gives a twofold RMS distance for zero mean displacement.',
      ),
      'The centre and the width describe different features. Compare the square roots of the two second moments.',
    ],
  ],
  data: [
    [
      number(
        'A validation set has absolute errors 1, 2 and 6 K. Find its MAE.',
        3,
        'K',
        'The total absolute error is 9 K across three cases. The mean is 3 K.',
      ),
      'Use every listed error exactly once and divide their sum by the count.',
    ],
    [
      number(
        'A model rejects 15 of 60 eligible molecules. What percentage does it cover?',
        75,
        '%',
        'It accepts 45 of 60. Multiply 45 ÷ 60 by 100 to get 75%.',
      ),
      'Remove rejected molecules from the numerator but keep the entire eligible population in the denominator.',
    ],
    [
      number(
        'A model accepts 80 cases with MAE 2 K. It would have MAE 12 K on the other 20 if required to answer. Find the overall MAE if all 100 receive predictions.',
        4,
        'K',
        'The total absolute error would be 80 × 2 + 20 × 12 = 400 K. Divide by 100 cases.',
      ),
      'Recover the total absolute error in each group. The groups have different sizes.',
    ],
    [
      choice(
        'You have replicate readings per molecule. Your goal is performance on unseen molecules. Which evaluation best tests it?',
        'Split by molecule, tune on validation groups, then report test error and coverage',
        'Randomly split rows and tune the threshold on test error',
        'Fit preprocessing on all samples and hide rejected cases',
        'Keeping replicates together tests transfer to new molecules. Validation handles tuning. A final untouched split measures both error and coverage.',
      ),
      'Define one independent unit first. Reserve a final group that has influenced neither training nor threshold choice.',
    ],
  ],
}
