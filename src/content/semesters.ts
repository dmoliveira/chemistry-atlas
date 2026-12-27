import type { Problem } from './tutorials/types'

// Each problem connects the two chapters in a semester, keyed by the first chapter.
export const synthesis: Record<string, Problem> = {
  matter: {
    title: 'Audit an isotope-labelled silicon film',
    setup:
      'A chip carries a uniform silicon film over 10.0 cm². The film adds 285 µg to the mass of the chip. A separate measurement gives a film density of 2.50 g/cm³. Of the silicon atoms, 75% are silicon-28 and 25% are silicon-30. For this exercise use isotope molar masses of 28.0 and 30.0 g/mol.',
    hint: 'Use density to find the volume. Use atom fractions to find the mass of one mole of the mixture. Both calculations start with the same film mass in grams.',
    parts: [
      [
        'Find the mean film thickness in nanometres. Which assumption lets you infer a thickness from the mass?',
        'The mass is 0.000285 g. Dividing by density gives 0.000114 cm³. Spread over 10.0 cm², this gives 0.0000114 cm. One centimetre contains ten million nanometres, so the thickness is 114 nm. The calculation gives an area average. Uniform coverage lets you use it as the thickness everywhere.',
      ],
      [
        'Find the average molar mass, the amount of silicon and the number of silicon-30 atoms.',
        'The mean molar mass is 0.75 × 28.0 + 0.25 × 30.0 = 28.5 g/mol. Dividing 0.000285 g by this value gives 0.0000100 mol. This represents about 6.02 × 10¹⁸ atoms. One quarter, about 1.51 × 10¹⁸ atoms, are silicon-30. Both isotopes have 14 protons.',
      ],
      [
        'A report assigns 25% of the film mass to silicon-30. Test that claim and explain the difference.',
        'The heavier isotope contributes 0.25 × 30.0 = 7.50 g per mole of mixture. Its mass fraction is 7.50 / 28.5 ≈ 0.263. It supplies 75 µg of the 285 µg film. Each of those atoms contributes more mass than a silicon-28 atom, so the mass fraction exceeds the atom fraction.',
      ],
    ],
  },
  bonds: {
    title: 'Check a reaction record from molecules to mass',
    setup:
      'A model lets ethene, C₂H₄, react with oxygen to make only CO₂ and H₂O. It starts with 0.300 mol of ethene and 0.800 mol of O₂. Assume the limiting reactant is consumed completely. Use atomic molar masses of 12, 1 and 16 g/mol for carbon, hydrogen and oxygen.',
    hint: 'Draw one copy of each product. Count the regions of electron density around the central atom, then balance carbon and hydrogen before oxygen.',
    parts: [
      [
        'Draw the two product structures and predict their shapes. Why do two bonds from the central atom give different angles?',
        'Carbon dioxide has the structure O=C=O. Each double bond counts as one region around carbon, giving two regions and a linear shape. Water has two O–H bonds and two lone pairs on oxygen. Its four regions have an approximately tetrahedral arrangement. The two hydrogen positions give a bent molecule.',
      ],
      [
        'Balance the reaction. Which reactant runs out, and how much of each substance remains?',
        'The balanced equation is C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O. The batch needs 0.900 mol of oxygen to use all the ethene. The available oxygen allows 0.800 / 3 mol of reaction. Each product therefore reaches about 0.533 mol. About 0.0333 mol of ethene remains and no oxygen remains.',
      ],
      [
        'A program reports only 33.1 g at the end. Reconstruct its likely omission with a mass balance.',
        'The input mass is 0.300 × 28 + 0.800 × 32 = 34.0 g. Using the unrounded amounts, the products weigh (1.600 / 3) × (44 + 18) ≈ 33.1 g together. The remaining ethene contributes about 0.93 g. A calculation that reports only products omits the unused feed.',
      ],
    ],
  },
  mixtures: {
    title: 'Reconstruct a piston experiment from two readings',
    setup:
      'A sealed cylinder holds 0.500 mol of an ideal gas at 300 K in 10.0 L. The gas absorbs 240 J of heat and expands against a constant external pressure of 100 kPa until the piston meets a stop at 12.0 L. Use a constant heat capacity at fixed volume of 10.0 J/K for the whole sample and R = 8.314 kPa·L/(mol·K).',
    hint: 'Draw the boundary around the gas. Work done by the gas carries energy out. Use the external pressure for that work and the gas pressure in the equation of state.',
    parts: [
      [
        'Calculate the work on the gas and its change in internal energy.',
        'The volume increases by 2.0 L. The gas does 100 × 2.0 = 200 J of work on its surroundings because one kPa·L equals one joule. Work on the gas is −200 J. With 240 J entering as heat, the internal energy increases by 40 J.',
      ],
      [
        'Predict the final temperature and pressure. Why can the gas pressure exceed the external pressure?',
        'For this ideal gas the internal energy change is the sample heat capacity times the temperature change. The rise is 40 / 10.0 = 4.0 K, giving 304 K. At 12.0 L the pressure is 0.500 × 8.314 × 304 / 12.0 ≈ 105.3 kPa. The stop can support the remaining force on the piston.',
      ],
      [
        'A second run supplies the same heat with the piston locked at 10.0 L. Predict the readings and explain the difference.',
        'The locked piston allows no expansion work. All 240 J increase the internal energy, giving a 24 K rise to 324 K. The pressure is 0.500 × 8.314 × 324 / 10.0 ≈ 134.7 kPa. Both the higher temperature and the smaller volume contribute to the higher pressure.',
      ],
    ],
  },
  rates: {
    title: 'Predict when a buffer will cross an alarm threshold',
    setup:
      'A precursor releases one acid equivalent per molecule as it decays. It starts at 8.00 mmol and has a first-order half-life of 20.0 s. A buffer initially contains 10.0 mmol each of HA and A⁻ with pKₐ 5.00. Assume rapid mixing, immediate neutralisation and ideal buffer behaviour. An alarm sounds at pH 4.50.',
    hint: 'At any time, subtract the remaining precursor from the starting amount to find the acid delivered. Each millimole delivered converts one millimole of A⁻ to HA.',
    parts: [
      [
        'Work out the acid delivered and the pH after one and two half-lives.',
        'At 20 s, 4 mmol remain, so 4 mmol have reacted. There are 6 mmol of A⁻ and 14 mmol of HA. The pH is 5 + log₁₀(6 / 14) ≈ 4.63. At 40 s, only 2 mmol of precursor remain. The ratio is now 4 / 16 and the pH is about 4.40.',
      ],
      [
        'Find the amount of acid that triggers the alarm. How long after the start does that happen?',
        'At pH 4.50 the base-to-acid ratio is 10⁻⁰·⁵ ≈ 0.3162. Set (10 − x) / (10 + x) to this ratio. The solution is about 5.19 mmol of acid, leaving about 2.81 mmol of precursor. The elapsed time is 20 × log₂(8 / 2.81) ≈ 30.2 s. This lies between the two earlier readings.',
      ],
      [
        'If the half-life doubles, what happens to the alarm time and the final pH?',
        'The precursor takes twice as long to deliver any given fraction, so the alarm moves to about 60.5 s. Complete conversion still delivers 8 mmol. This leaves 2 mmol of A⁻ and 18 mmol of HA, giving pH about 4.05. The rate changes the timing. The total available amount fixes the final ratio in this model.',
      ],
    ],
  },
  cells: {
    title: 'Qualify a field logger for one day of service',
    setup:
      'A logger transmits at 0.36 W for 5 s of every minute and sleeps at 0.06 W for the remaining 55 s. Its battery has a mean discharge voltage of 3.6 V and capacity of 0.80 Ah. Allow 80% of the nominal energy and 90% converter efficiency. A housing clip must retain at least 40 N of clamping force after 24 hours at 50 °C.',
    hint: 'Calculate the energy used in one cycle. Compare the available energy with the energy needed for a day. Check the clip under the same time and temperature conditions as the requirement.',
    parts: [
      [
        'Estimate runtime for a new battery. How much energy is left at the end of a day?',
        'Each minute uses 0.36 × 5 + 0.06 × 55 = 5.10 J, giving a mean load of 0.085 W. The available energy is 3.6 × 0.80 × 0.80 × 0.90 = 2.0736 Wh. Runtime is about 24.4 hours. A day needs 2.04 Wh, leaving only 0.0336 Wh under the stated assumptions.',
      ],
      [
        'Both clips start at 60 N. At 50 °C, clip A retains 54 N after one minute and 33 N after a day. Clip B retains 48 N after a minute and 45 N after a day. Which clip qualifies, and what does the short test conceal?',
        'Only B meets the 40 N requirement at 24 hours. A looks stronger at one minute, but it loses 21 N between the two readings. A polymer can relax under a fixed deformation as chains rearrange. A brief reading can give the wrong ranking for a sustained load.',
      ],
      [
        'After ageing, the battery supplies 90% of its original usable energy. What maximum transmission duration per minute would still allow a full day?',
        'The new energy is 0.90 × 2.0736 Wh. The mean load must stay at or below 0.07776 W. With t seconds of transmission, the mean is 0.06 + (0.36 − 0.06)t / 60. Solving gives t ≤ 3.552 s. A setting of 3.5 s passes the estimate. Check whether that time still permits a complete message.',
      ],
    ],
  },
  solids: {
    title: 'Recover a concentration from a detector with a dark offset',
    setup:
      'A photometer uses a detector with an energy gap of 1.12 eV. It can use a source at 1,000 or 1,200 nm. The solute absorbs at 1,000 nm with molar absorptivity 200 L/(mol·cm). With that source and a 1.00 cm cell, the instrument reports 20 counts with the source off, 1,020 for a solvent blank and 120 for a sample. Assume a linear detector and a constant offset.',
    hint: 'Approximate the photon energy in electronvolts by dividing 1,240 by the wavelength in nanometres. Remove the dark offset before taking the ratio of sample to blank.',
    parts: [
      [
        'Which source has enough energy to excite a carrier across the gap?',
        'At 1,000 nm the photon energy is about 1.24 eV, above the gap. At 1,200 nm it is about 1.03 eV, below the gap. Use the 1,000 nm source. The energy test alone leaves the collection efficiency unknown. Here the solvent blank supplies the measured reference.',
      ],
      [
        'Find the sample concentration and estimate the bias from ignoring the dark reading.',
        'The corrected transmission is (120 − 20) / (1,020 − 20) = 0.100. The absorbance is −log₁₀(0.100) = 1.00, so the concentration is 1.00 / (200 × 1.00) = 0.00500 mol/L. Using the raw ratio gives about 0.00465 mol/L, roughly 7% too low.',
      ],
      [
        'Predict the reading for a 2.00 cm cell with the same corrected blank. What makes this reading harder to interpret?',
        'Doubling the path doubles absorbance to 2.00. Transmission falls to 0.010, so the sample signal is 10 counts above the offset, or 30 counts in total. An error of one count now changes the corrected sample signal by 10%. Repeat the dark reading or test a shorter path before relying on the result.',
      ],
    ],
  },
  quantum: {
    title: 'Test a time integrator against a stationary quantum state',
    setup:
      'In a box of length one, the wave has the form ψ(x,t) = C(t) sin(πx). The integral of sin²(πx) from zero to one is 1/2. In reduced units the coefficient obeys dC/dt = −iC, where i² = −1. Compare a forward Euler step with the exact phase rotation over a time step h.',
    hint: 'The total probability is |C|² / 2. When multiplying complex numbers, their magnitudes multiply. For a real a and b, the squared magnitude of a + ib is a² + b².',
    parts: [
      [
        'Choose a positive real initial coefficient that normalises the wave. What probability lies in the left half of the box?',
        'The total probability is C(0)² / 2. Setting it to one gives C(0) = √2. The squared sine has mirror symmetry about the midpoint, so each half contains probability 1/2. This provides two checks for a numerical representation of the initial state.',
      ],
      [
        'Euler updates C by multiplying it by 1 − ih. Compute the total probability at time one with h = 0.20 and h = 0.10.',
        'Each step multiplies the total probability by 1 + h². The five-step result is 1.04⁵ ≈ 1.217. The ten-step result is 1.01¹⁰ ≈ 1.105. Halving the step roughly halves the excess probability. Both runs violate normalisation, even though the spatial shape stays fixed.',
      ],
      [
        'The exact step multiplies C by cos(h) − i sin(h). Prove that the probability stays fixed. What error could a normalisation check still miss?',
        'The squared magnitude of the exact multiplier is cos²(h) + sin²(h) = 1. Any number of exact steps preserves the initial probability. Rotating by the wrong angle also preserves it. Compare the final complex coefficient with √2 × (cos(1) − i sin(1)) to test the phase as well.',
      ],
    ],
  },
  transport: {
    title: 'Decide when to trust a membrane predictor',
    setup:
      'A model predicts diffusivity in units of 10⁻⁹ m²/s. The four training measurements are 2, 2, 3 and 5. For held-out family R, the measured values are 1 and 2 and the predictions are 1 and 1.5. For held-out family S, the measured values are 5 and 6 and the predictions are 3 and 4. The application requires a mean absolute error of at most one unit in each family.',
    hint: 'Compare the predictor with a constant equal to the training mean. Then turn one diffusivity error into a flux error using the concentration gradient.',
    parts: [
      [
        'Calculate the baseline and model errors across all four test films. Does the model improve the overall score?',
        'The training mean is 3. The baseline absolute errors are 2, 1, 2 and 3, with mean 2. The model errors are 0, 0.5, 2 and 2, with mean 1.125. The model improves the overall score by 0.875 units. This average gives equal weight to the four films.',
      ],
      [
        'For the first film in family S, concentration falls by 4 mol/m³ across 2 mm. Compare the predicted flux with the flux implied by the measurement.',
        'The gradient is −4 / 0.002 = −2,000 mol/m⁴. Fick’s law gives a positive flux of 6 × 10⁻⁶ mol/(m²·s) for the prediction and 10 × 10⁻⁶ mol/(m²·s) for the measured value. The model underestimates the flux by 40%. A design based on that prediction would underestimate material transfer.',
      ],
      [
        'Write a release decision for each family and specify the next test.',
        'Family R has mean absolute error 0.25 and meets the sample criterion. Family S has error 2 and fails. Withhold predictions for S. Treat the result for R as preliminary because it covers only two films. Evaluate fresh films from both families and keep any new training measurements separate from that test.',
      ],
    ],
  },
}
