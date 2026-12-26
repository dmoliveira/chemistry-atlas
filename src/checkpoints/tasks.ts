import { choice, number, type Question } from '../content/schema'
import type { Stage } from '../content/checkpoints'

// Two contexts per skill. Each card has the evidence a reader needs, an
// independently gradable question and a strategy to use on the next attempt.
export type Card = { evidence: string; code?: boolean; q: Question; hint: string }
type Skill = {
  title: string
  lesson: string
  variants: [Card, Card]
}
export const tasks: Record<Stage['id'], [Skill, Skill, Skill, Skill]> = {
  essentials: [
    {
      title: 'Read a chemical formula',
      lesson: 'particles',
      variants: [
        {
          evidence: 'CO₂\nC = carbon\nO = oxygen',
          q: number(
            'How many oxygen atoms are in three molecules of carbon dioxide?',
            6,
            'atoms',
            'Each molecule contains two oxygen atoms. Three copies give 3 × 2 = 6 oxygen atoms.',
          ),
          hint: 'Small numbers count one kind of atom within a molecule. A large number of molecules multiplies the whole group. For example, two copies of H₂O contain four hydrogens.',
        },
        {
          evidence: 'NH₃\nN = nitrogen\nH = hydrogen',
          q: number(
            'How many atoms of all kinds are in two ammonia molecules?',
            8,
            'atoms',
            'One N and three H give four atoms per molecule. The two molecules contain eight atoms altogether.',
          ),
          hint: 'An element with no small number appears once. Add up the atoms in one group before counting two copies.',
        },
      ],
    },
    {
      title: 'Compare a part with the whole',
      lesson: 'substances',
      variants: [
        {
          evidence: 'Solute mass    6 g\nWater mass    24 g',
          q: number(
            'The solute dissolves completely. What percentage of the total mass comes from the solute?',
            20,
            '%',
            'The mixture weighs 30 g. The solute fraction is 6 ÷ 30 = 0.20, or 20%.',
          ),
          hint: 'Percent means parts per hundred. Add both masses first. Express the part divided by that whole as a fraction, then multiply by 100.',
        },
        {
          evidence: 'Total mass     80 g\nSalt by mass   15%',
          q: number(
            'How many grams of the mixture are salt?',
            12,
            'g',
            'Fifteen percent is 0.15. Multiply by 80 g to get 12 g.',
          ),
          hint: 'Change a percentage into a fraction by dividing by 100. Ten percent of 80 g, for instance, would be 8 g.',
        },
      ],
    },
    {
      title: 'Change the unit',
      lesson: 'units',
      variants: [
        {
          evidence: '1 m = 1,000 mm\nSensor reading = 0.006 m',
          q: number(
            'What is this reading in millimetres?',
            6,
            'mm',
            'Multiply 0.006 m by 1,000 mm/m. The metres cancel, leaving six millimetres.',
          ),
          hint: 'The same length needs more units when each one is smaller. Multiplying a decimal by 1,000 moves its decimal point three places to the right.',
        },
        {
          evidence: '1 µm = 1,000 nm\nFilm thickness = 250 nm',
          q: number(
            'What is the thickness in micrometres?',
            0.25,
            'µm',
            'Divide 250 by 1,000 to obtain one quarter of a micrometre.',
          ),
          hint: 'Find what fraction of a thousand nanometres is present. The answer should be less than one micrometre.',
        },
      ],
    },
    {
      title: 'Read the slope of a trend',
      lesson: 'rates',
      variants: [
        {
          evidence: 'Time      Temperature\n  2 s          20 °C\n  6 s          32 °C',
          q: number(
            'Find the average temperature change per second over this interval.',
            3,
            '°C/s',
            'The change is 32 − 20 = 12 degrees over 6 − 2 = 4 seconds. The average slope is 3 °C/s.',
          ),
          hint: 'A slope compares two changes. Subtract the initial reading from the final one. Divide by the elapsed time between the readings.',
        },
        {
          evidence: 'Time     Water in a tank\n 1 min             18 L\n 4 min              6 L',
          q: number(
            'What is the signed change in volume per minute, averaged over the interval?',
            -4,
            'L/min',
            'Volume changes by 6 − 18 = −12 L. Three minutes elapse, so the signed slope is −4 L/min.',
          ),
          hint: 'A falling quantity has a negative slope. Divide the signed difference in volume by the difference in times.',
        },
      ],
    },
  ],
  foundations: [
    {
      title: 'Check a density calculation',
      lesson: 'density',
      variants: [
        {
          evidence: 'mass_g = 27\nvolume_cm3 = 10\ndensity = volume_cm3 / mass_g',
          code: true,
          q: choice(
            'The data export expects g/cm³. Which change fixes the last line?',
            'Divide mass_g by volume_cm3',
            'Multiply the two values',
            'Leave the line unchanged',
            'The exported value must describe how many grams fit in a cubic centimetre. The current expression calculates volume per mass instead.',
          ),
          hint: 'Read the output unit aloud as grams per cubic centimetre. Match the order of the quantities to that unit.',
        },
        {
          evidence: 'Substrate alone   40.0 g\nWith coating      40.6 g\nCoating volume    0.2 cm³',
          q: number(
            'What is the coating density?',
            3,
            'g/cm³',
            'The coating contributes 0.6 g. Divide only this added mass by its volume of 0.2 cm³.',
          ),
          hint: 'The volume belongs to the coating alone. Use the mass of the same part of the system.',
        },
      ],
    },
    {
      title: 'Keep element identity stable',
      lesson: 'identity',
      variants: [
        {
          evidence: 'Protons    14 → 14\nNeutrons   14 → 15\nElectrons  14 → 14',
          q: choice(
            'How should these two simulated silicon records be classified?',
            'Different isotopes of one element',
            'Two ions with different charges',
            'Different elements',
            'The two nuclei have the same proton count but different masses. Electrons balance protons in both records.',
          ),
          hint: 'Element identity uses the proton count. Charge compares protons with electrons. Mass number counts protons and neutrons.',
        },
        {
          evidence: 'Z = 13\ncharge = +3\nelectrons = Z + charge',
          code: true,
          q: number(
            'Correct the calculation. How many electrons should the ion record contain?',
            10,
            'electrons',
            'Charge equals Z minus the electron count. Rearranging gives 13 − 3 = 10 electrons.',
          ),
          hint: 'A positive ion has fewer electrons than protons. Put the two terms on opposite sides of the charge equation.',
        },
      ],
    },
    {
      title: 'Separate geometry from bond count',
      lesson: 'geometry',
      variants: [
        {
          evidence: 'Central atom       N\nBonded neighbours  3\nLone pairs         1',
          q: choice(
            'Which shape describes the positions of the three hydrogen neighbours in NH₃?',
            'Trigonal pyramidal',
            'Trigonal planar',
            'Linear',
            'Four electron regions occupy roughly tetrahedral directions. One belongs to the lone pair. The three visible neighbours form a trigonal pyramid with N at the apex.',
          ),
          hint: 'Distinguish all electron regions from the directions that end in atoms. A lone pair affects the geometry even though it is absent from a list of neighbours.',
        },
        {
          evidence: 'CO₂\nO = C = O\nBond orders at C   [2, 2]',
          q: number(
            'How many electron regions should a geometry routine count at the carbon?',
            2,
            'regions',
            'Each double bond occupies one direction from carbon. The two oxygen neighbours define two regions.',
          ),
          hint: 'Count directions of bonding electron density, including each multiple bond as a single region.',
        },
      ],
    },
    {
      title: 'Check reaction inventory',
      lesson: 'limiting',
      variants: [
        {
          evidence: '2A + B → 2C\nA = 8 mol\nB = 6 mol',
          q: number(
            'What amount of B is left after the limiting reactant is used up?',
            2,
            'mol',
            'The eight moles of A can complete four batches. These consume four of the six moles of B.',
          ),
          hint: 'Divide each reactant amount by its coefficient. Use the smaller batch count to calculate the amount of B consumed.',
        },
        {
          evidence: 'A + 2B → C\na = 5\nb = 8\nproduct = min(a, b)',
          code: true,
          q: number(
            'The inputs are in moles. What maximum product amount should a corrected routine return?',
            4,
            'mol',
            'The correct bound is min(a, b/2). The available B permits four moles of C, leaving one mole of A.',
          ),
          hint: 'Before taking the minimum, convert each input to the number of moles of product that it can supply.',
        },
      ],
    },
  ],
  core: [
    {
      title: 'Track a dilution',
      lesson: 'dilution',
      variants: [
        {
          evidence: 'Initial volume  40 mL\nInitial c     0.30 M\nFinal volume   120 mL',
          q: number(
            'Only solvent is added. Find the new amount concentration.',
            0.1,
            'mol/L',
            'The same solute occupies three times the volume, so the concentration is 0.30 ÷ 3 = 0.10 mol/L.',
          ),
          hint: 'Write an equality between the initial and final products of concentration and volume.',
        },
        {
          evidence: 'initial_mL = 50\nadded_mL = 150\nfactor = added_mL / initial_mL',
          code: true,
          q: number(
            'Assume additive volumes. What dilution factor should replace the computed value?',
            4,
            '×',
            'The factor compares the final 200 mL with the initial 50 mL. The code used only the added volume.',
          ),
          hint: 'The original liquid is still present. Account for it before taking a ratio.',
        },
      ],
    },
    {
      title: 'Account for heat and work',
      lesson: 'first-law',
      variants: [
        {
          evidence: 'Heat entering system    60 J\nWork done by system     85 J',
          q: number(
            'No other transfers occur. Find the signed internal energy change.',
            -25,
            'J',
            'Sixty joules enter as heat and 85 J leave as work. The net change is −25 J.',
          ),
          hint: 'Assign a sign to energy crossing each way. Work done by the system transfers energy out.',
        },
        {
          evidence: 'heat_out = 35\nwork_on = 90\ndelta_U = heat_out + work_on',
          code: true,
          q: number(
            'Both inputs are positive magnitudes in joules. What change in internal energy should the code return?',
            55,
            'J',
            'Work on the system adds energy and outward heat removes energy. The correct value is 90 − 35 = 55 J.',
          ),
          hint: 'Sketch arrows through the system boundary. Count inward energy positively and outward energy negatively.',
        },
      ],
    },
    {
      title: 'Tell kinetics from equilibrium',
      lesson: 'equilibrium',
      variants: [
        {
          evidence:
            'Closed system · A ⇌ B\nForward rate   4 mmol/s\nReverse rate   4 mmol/s\nAmounts        A ≠ B',
          q: choice(
            'Both rates stay constant under fixed conditions. What does this mean for this reaction?',
            'Dynamic equilibrium with unequal amounts',
            'All reaction events have stopped',
            'The equal rates force equal amounts',
            'Equal forward and reverse rates produce no net change. The amounts at equilibrium depend on the equilibrium constant and inventory.',
          ),
          hint: 'Subtract the two rates to find net production. Then distinguish a zero difference from each rate being zero.',
        },
        {
          evidence: 'Same reaction and temperature\nBefore catalyst    K = 12\nAfter catalyst     K = 24',
          q: choice(
            'A simulation changes only the catalyst. Which correction is appropriate?',
            'Keep K at 12 and allow both rates to change',
            'Double K again',
            'Hold the reverse rate at zero',
            'A catalyst provides another pathway. At the same temperature and for the same reaction, the thermodynamic equilibrium constant is unchanged.',
          ),
          hint: 'Separate the time needed to approach equilibrium from the final equilibrium condition.',
        },
      ],
    },
    {
      title: 'Interpret buffer response',
      lesson: 'buffer',
      variants: [
        {
          evidence: 'Conjugate base   10 mmol\nWeak acid        10 mmol\npKₐ = 4.8',
          q: number(
            'Using the simple buffer approximation, estimate the initial pH.',
            4.8,
            '',
            'The base-to-acid ratio is one. Its logarithm vanishes and pH equals pKₐ.',
          ),
          hint: 'Add the base-ten logarithm of the base-to-acid ratio to pKₐ. Which exponent makes ten equal one?',
        },
        {
          evidence:
            'Buffer X   5 mmol of each form\nBuffer Y  50 mmol of each form\nSame acid pair and volume',
          q: choice(
            'Both receive the same small amount of strong acid. Which has the smaller pH change in the ideal model?',
            'Buffer Y',
            'Buffer X',
            'Their pH changes must match',
            'The added acid converts the same amount of base in both. It is a smaller fraction of the larger inventory in Y.',
          ),
          hint: 'Compare the fractional change of the two base inventories before thinking about the logarithm.',
        },
      ],
    },
  ],
  applied: [
    {
      title: 'Estimate usable battery energy',
      lesson: 'capacity',
      variants: [
        {
          evidence: 'Mean voltage    4 V\nCapacity     1500 mAh\nEfficiency     80%',
          q: number(
            'Estimate how many watt-hours are available to the load.',
            4.8,
            'Wh',
            'Convert 1,500 mAh to 1.5 Ah. The nominal energy is 6 Wh. Multiplying that by 0.80 leaves 4.8 Wh.',
          ),
          hint: 'Convert milliampere-hours to ampere-hours before multiplying by voltage. Apply the efficiency to that nominal energy.',
        },
        {
          evidence: 'energy_Wh = 9\npower_mW = 300\nhours = energy_Wh / power_mW',
          code: true,
          q: number(
            'How many hours should the source last at this steady demand?',
            30,
            'h',
            'The power in watts is 0.300. The corrected quotient is 9 Wh divided by 0.300 W, or 30 h.',
          ),
          hint: 'A watt-hour divided by a watt gives an hour. Check the prefix on power before dividing.',
        },
      ],
    },
    {
      title: 'Read a polymer specification',
      lesson: 'polymer-state',
      variants: [
        {
          evidence: 'Amorphous casing\nGlass transition near 65 °C\nUse temperature       80 °C',
          q: choice(
            'Which design conclusion is justified?',
            'Increased chain mobility warrants a stiffness test at the use temperature',
            'The casing is guaranteed to be fully melted',
            'Mechanical behaviour cannot change with temperature',
            'Above the stated glass transition the segments are generally more mobile. The supplied value does not specify the actual modulus or performance under load.',
          ),
          hint: 'The glass transition concerns segmental motion. The operating time scale and mechanical loading also matter.',
        },
        {
          evidence:
            'Reported glass transition\nBatch A    70 °C at  2 K/min\nBatch B    74 °C at 20 K/min',
          q: choice(
            'Before attributing the difference to composition, which comparison is most helpful?',
            'Recheck both at the same rate with matched thermal histories',
            'Compare only different colours of the plot',
            'Choose the larger value as universally correct',
            'The glass transition depends on the observation time scale. A matched comparison better isolates composition.',
          ),
          hint: 'Identify the variable that changed at the same time as the batch label.',
        },
      ],
    },
    {
      title: 'Check a detector threshold',
      lesson: 'bands',
      variants: [
        {
          evidence: 'Gap energy   2.48 eV\nhc ≈ 1,240 eV·nm',
          q: number(
            'Estimate the longest vacuum wavelength that meets this single-photon energy threshold.',
            500,
            'nm',
            'At the threshold, photon energy equals the gap. Divide 1,240 eV·nm by 2.48 eV.',
          ),
          hint: 'Wavelength times photon energy is the constant hc. The longest allowed wavelength corresponds to the smallest sufficient energy.',
        },
        {
          evidence: 'gap_eV = 2.0\nphoton_eV = 1240 / wavelength_nm\nclears_gap = photon_eV < gap_eV',
          code: true,
          q: choice(
            'The test should accept energies at or above the gap. Which correction implements that rule?',
            'photon_eV >= gap_eV',
            'photon_eV <= gap_eV',
            'photon_eV == gap_eV only',
            'A photon exactly at the threshold and one above it both pass the energy comparison. The model still cannot guarantee absorption.',
          ),
          hint: 'Check the comparison for three energies, one below, one exactly at and one above the threshold.',
        },
      ],
    },
    {
      title: 'Calibrate the readout',
      lesson: 'calibration',
      variants: [
        {
          evidence:
            'Concentration    Signal\n   0 mM          0.15\n   6 mM          0.75\nUnknown          0.55',
          q: number(
            'Assume a linear response. Estimate the unknown concentration.',
            4,
            'mM',
            'The slope is (0.75 − 0.15) ÷ 6 = 0.10 per mM. The unknown is 0.40 above the blank, giving 4 mM.',
          ),
          hint: 'Compute the slope from the change in the two standards. Remove the zero-concentration signal before using that slope.',
        },
        {
          evidence: 'Sensor response S = 0.40c + 0.12\nc in mM\nEstimate = S / 0.40',
          code: true,
          q: number(
            'How large is the constant positive bias in the estimated concentration?',
            0.3,
            'mM',
            'The code omits the blank correction, so every estimate is high by 0.12 ÷ 0.40 = 0.30 mM.',
          ),
          hint: 'What would this routine return for a sample whose true concentration is zero?',
        },
      ],
    },
  ],
  advanced: [
    {
      title: 'Normalise a sampled wave',
      lesson: 'probability',
      variants: [
        {
          evidence: 'Cell widths       [0.5, 0.5] nm\nUnscaled amplitudes     [1, −3]',
          q: number(
            'Both cells span the whole model. What normalised probability belongs to the second cell?',
            0.9,
            '',
            'Weight each cell by squared magnitude times width. The weights are 0.5 and 4.5. The second cell receives 4.5 ÷ 5 = 0.9.',
          ),
          hint: 'Square the amplitude first. After multiplying by cell width, divide each weight by the sum of both.',
        },
        {
          evidence: 'Density      [1, 2] per nm\nCell width   [0.2, 0.4] nm\narea = sum(density)',
          code: true,
          q: number(
            'The density is constant within each cell. What total probability should the corrected code find?',
            1,
            '',
            'The probabilities are 1 × 0.2 = 0.2 and 2 × 0.4 = 0.8. Their sum is one.',
          ),
          hint: 'Density is already the squared magnitude. The integral needs a width factor for each cell.',
        },
      ],
    },
    {
      title: 'Test the force routine',
      lesson: 'forces',
      variants: [
        {
          evidence: 'h = 0.1\nU(x + h) = 5.61\nU(x − h) = 4.41\nF = (U(x + h) − U(x − h)) / h',
          code: true,
          q: number(
            'Use a central difference to correct both mistakes. Find the signed force in reduced units.',
            -6,
            'units',
            'The sampled energies differ by 1.20 over a separation of 0.2. The slope is 6. The force is its negative.',
          ),
          hint: 'Draw the two sample positions on an axis to find their separation. Then identify which direction points downhill.',
        },
        {
          evidence: 'Model U(x) = 2x²\nAt x = −0.5, the local slope is −2\nA test returns F = −2',
          q: choice(
            'Which interpretation is consistent with the potential?',
            'The sign is wrong. The force should point towards larger x',
            'The sign is right because x is negative',
            'Force must vanish because energy is positive',
            'The force equals the negative derivative. At this point it is +2 and points towards the minimum at zero.',
          ),
          hint: 'At a negative position, which direction goes towards the minimum? Compare that direction with the force sign.',
        },
      ],
    },
    {
      title: 'Refine a diffusion grid',
      lesson: 'diffusion-grid',
      variants: [
        {
          evidence: 'Explicit 1D update\nr = D Δt / Δx² = 0.30\nNew Δx = old Δx / 2',
          q: number(
            'With diffusivity and time step fixed, calculate the new r.',
            1.2,
            '',
            'The spacing squared falls by a factor of four. The ratio rises to 1.20, exceeding the 0.5 limit of this explicit scheme.',
          ),
          hint: 'Focus on the denominator. Square the change factor on the spacing before deciding whether r grows or shrinks.',
        },
        {
          evidence:
            'Explicit 1D update at fixed D\nInitial time step   36 ms\nNew spacing = old spacing / 3',
          q: number(
            'Choose a new time step that preserves the original value of D Δt / Δx².',
            4,
            'ms',
            'Spacing falls by a factor of three. Time step must decrease by a factor of nine, giving 4 ms.',
          ),
          hint: 'To preserve a ratio, multiply the numerator by the same factor as the denominator.',
        },
      ],
    },
    {
      title: 'Keep the test set independent',
      lesson: 'split',
      variants: [
        {
          evidence: '12 molecules × 5 repeats\nshuffle(all_rows)\ntrain = rows[:48]\ntest = rows[48:]',
          code: true,
          q: choice(
            'The deployment goal is prediction for new molecules. Which change best tests that goal?',
            'Keep every repeat of one molecule in the same partition',
            'Keep the code and increase the number of repeats',
            'Fit the scaler using the test and training rows together',
            'A row shuffle can expose the same molecular identity on both sides. Group by molecule, and fit preprocessing only within training data.',
          ),
          hint: 'Choose the independent unit that will be new at deployment. Can two rows come from the same unit?',
        },
        {
          evidence:
            'Thresholds tried on test data   20\nReported result   lowest test MAE\nRejected molecules    unreported',
          q: choice(
            'What would make the next estimate more credible?',
            'Select on validation data, freeze the rule, then report error and coverage on a fresh test set',
            'Try more thresholds on the same test set',
            'Report accepted errors without the acceptance rate',
            'Choosing the threshold used information from the test set. A new independent test and an explicit coverage measure address both selection and selective reporting.',
          ),
          hint: 'Separate decisions made during development from the final evaluation. Ask what fraction of future inputs the score represents.',
        },
      ],
    },
  ],
}
