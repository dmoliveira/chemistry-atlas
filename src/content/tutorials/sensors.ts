import type { Tutorial } from './types.ts'

export const tutorials = {
  spectra: {
    concept: {
      heading: 'Why can the same line have several coordinates?',
      paragraphs: [
        'Imagine a beam divided into narrow wavelength intervals. A detector counts the light reaching each interval. The file may list the centre of every interval and the number of counts collected there. Another instrument may report energy, frequency or inverse wavelength instead.',
        'Wavenumber counts how many wavelengths fit into a unit length. Infrared spectra often use inverse centimetres. Shorter wavelengths give larger wavenumbers. A plot that runs from low to high wavenumber therefore traverses the spectrum in the opposite direction from a plot of increasing wavelength.',
        'A peak position can be converted with a reciprocal. A peak area needs more care. A number of counts in a bin should be preserved if you simply relabel the bin. A signal reported per nanometre must be rescaled when the width of the bin changes in the new coordinate.',
        'A useful data record distinguishes the coordinate, the units of the response and the interval over which the response was measured. Two plots can have matching peak positions but different vertical scales because one reports counts and the other reports counts per unit of wavelength.',
      ],
    },
    method: {
      heading: 'Convert a wavelength interval into a wavenumber interval',
      paragraphs: [
        'One centimetre contains ten million nanometres. To convert a vacuum wavelength in nanometres into inverse centimetres, divide ten million by the wavelength. At 500 nm the wavenumber is 20,000 cm⁻¹. At 510 nm it is about 19,608 cm⁻¹.',
        'Those two positions differ by about 392 inverse centimetres. Now take the same ten-nanometre interval from 2,000 to 2,010 nm. Its endpoints are 5,000 and about 4,975 cm⁻¹. The interval is only about 25 inverse centimetres wide.',
        'A uniform grid in wavelength is therefore uneven in wavenumber. If you reverse the new axis, reverse the associated readings too. A program that sorts the coordinate column without moving the signal values can give a plausible graph with every peak in the wrong place.',
        'For a data transfer test, convert the first and last bin boundaries and check that the transformed interval still contains its original centre. Sum the counts before and after. A change in the total suggests that the conversion changed the physical quantity being represented.',
      ],
    },
    problem: {
      title: 'Preserve the counts when changing a spectral axis',
      setup:
        'A detector collects 400 counts over a wavelength bin from 500 to 510 nm. A second bin from 1,000 to 1,010 nm also contains 400 counts. Treat every bin as an interval with a reported mean density. Use ten million divided by wavelength in nanometres for wavenumber in inverse centimetres.',
      hint: 'Transform both endpoints of each bin. Divide its original count by the absolute width in the new coordinate.',
      parts: [
        [
          'Find the original mean count density in each bin.',
          'Each bin has width 10 nm. Dividing 400 by 10 gives 40 counts per nanometre in both. Equal density here follows from equal widths and equal counts.',
        ],
        [
          'Find both transformed widths and the new mean densities.',
          'The first bin spans about 392.16 inverse centimetres. The second runs from 10,000 to about 9,900.99 inverse centimetres, a width of 99.01. Their new mean densities are about 1.02 and 4.04 counts per inverse centimetre respectively.',
        ],
        [
          'What check catches a program that copies the original density unchanged?',
          'Integrate each density over its new width. The correct densities return roughly 400 counts per bin and 800 overall. Copying 40 into both bins would suggest about 19,647 counts in total. The raw count is the invariant for this conversion.',
        ],
      ],
    },
  },
  transmission: {
    concept: {
      heading: 'Which light reaches a detector even when the sample is dark?',
      paragraphs: [
        'Imagine closing a shutter in front of a detector. Its electronics can still register a signal. This dark reading belongs to the instrument. Open the shutter with only the solvent and container in the beam and you obtain a blank. The blank includes the light lost to those parts of the optical path.',
        'A sample reading contains the effect of the absorber as well. To isolate that effect, subtract the dark signal from both sample and blank and take their ratio. Use a blank that matches the sample in container, solvent and optical alignment.',
        'Some light can reach the detector along a path that bypasses the sample. This stray light appears when the source is on and can survive dark correction. When the intended beam becomes very weak, the stray contribution can dominate the reading.',
        'An absorbance that stops rising may therefore reflect an instrument limit. A shorter path or a diluted sample can bring the transmitted signal back into a measurable range. Check that the change agrees with the physical model before extrapolating a weak reading.',
      ],
    },
    method: {
      heading: 'Normalise exposures before taking a ratio',
      paragraphs: [
        'A blank is recorded for two seconds and gives 2,040 counts. A sample is recorded for five seconds and gives 1,100 counts. The dark rate is 20 counts per second. Assume the detector is linear and the source stays stable.',
        'Divide each reading by its own exposure time. The raw rates are 1,020 and 220 counts per second. Subtract the dark rate to obtain 1,000 and 200. The sample transmits 200 / 1,000 = 0.20 of the blank intensity.',
        'Taking the negative base-ten logarithm gives absorbance about 0.699. Dividing the raw counts directly would give a ratio near 0.54 because the sample was allowed to accumulate light for longer. Equal units in the two columns can hide different acquisition times.',
        'If the gain changes as well, convert both corrected signals to a common gain or use a calibration that includes the change. A useful test measures the same sample with two exposure times. The corrected transmission should agree within the uncertainty of the readings.',
      ],
    },
    problem: {
      title: 'Estimate how stray light limits absorbance',
      setup:
        'A blank produces 1,000 intended light counts and 10 stray counts after dark correction. A strongly absorbing sample transmits only 1 of the intended counts. The same 10 stray counts reach the detector with the sample in place. Assume the stray signal is known exactly for this model.',
      hint: 'Compare the intended transmission with the ratio of the two recorded signals. Then consider the limit when no intended light gets through.',
      parts: [
        [
          'What is the true transmission and absorbance of the intended beam?',
          'The intended transmission is 1 / 1,000 = 0.001, or 0.1%. The absorbance is three because ten raised to minus three gives that fraction.',
        ],
        [
          'What would the meter report if it used both recorded signals directly?',
          'The recorded ratio is 11 / 1,010 ≈ 0.01089. Its negative base-ten logarithm is about 1.96. The stray contribution is ten times the intended sample signal, so the instrument substantially underestimates the absorbance.',
        ],
        [
          'Find the largest apparent absorbance possible with this stray signal.',
          'Even a completely opaque sample would register ten counts. The smallest apparent transmission is 10 / 1,010. Its absorbance is about 2.004. Any larger true absorption becomes difficult to distinguish in this model. A separate stray-light measurement or a shorter path could help.',
        ],
      ],
    },
  },
  beer: {
    concept: {
      heading: 'How do two absorbers share one beam?',
      paragraphs: [
        'A beam can pass through a mixture containing two absorbing species. Under a simple independent absorption model, each removes a fraction of the light that reaches it. The two transmission factors multiply. Taking a negative logarithm converts the product into a sum of absorbances.',
        'At one wavelength a single absorbance gives one equation. Two unknown concentrations leave many possible answers. Measuring at a second wavelength can help if the species absorb differently there. The two measurements need to constrain different combinations of the concentrations.',
        'Imagine the two absorbers have identical spectral shapes and one is twice as strong at every wavelength. The second reading would give a scaled copy of the first equation. Even a very accurate instrument would have trouble separating the concentrations without another kind of information.',
        'Choose wavelengths where the two response patterns differ. Check that the calibration remains linear for the mixture and that the species keep their chemical identities. A reaction between them could invalidate the assumption that their separate absorbances add.',
      ],
    },
    method: {
      heading: 'Solve for two concentrations from two wavelengths',
      paragraphs: [
        'Use a one-centimetre cell and concentrations in millimoles per litre. At the first wavelength, each millimole per litre of X contributes 0.20 absorbance units and Y contributes 0.10. At the second wavelength the contributions are 0.05 and 0.25 respectively.',
        'The measured absorbances are 0.50 and 0.35. Multiply the second equation by four. Its X coefficient is now 0.20, matching the first. Subtract the first equation from the scaled second. The X term disappears and the result is 0.90 times the Y concentration equal to 0.90.',
        'The Y concentration is 1.0 mM. Insert that value into the first equation. Subtract its contribution of 0.10 from 0.50 and divide by 0.20. The X concentration is 2.0 mM. Reconstruct the second reading as 0.05 × 2 + 0.25 × 1 = 0.35.',
        'A solver should also report cases where the two equations are nearly proportional. Small errors in either reading can then cause large changes in the calculated concentrations. An independent wavelength or a different measurement can improve the estimate.',
      ],
    },
    problem: {
      title: 'Separate two dyes in a mixture',
      setup:
        'In a fixed optical cell, each millimole per litre of dye A contributes 0.30 at the first wavelength and 0.10 at the second. Dye B contributes 0.10 and 0.30 respectively. The observed absorbances are 0.70 and 0.50. Assume linear, additive responses.',
      hint: 'Add the two equations to learn the sum of the concentrations. Subtract them to learn the difference.',
      parts: [
        [
          'Find the two dye concentrations.',
          'Adding the equations gives 0.40 times the sum equal to 1.20, so the sum is 3 mM. Subtracting gives 0.20 times the difference equal to 0.20, so A exceeds B by 1 mM. The two concentrations are 2 mM and 1 mM.',
        ],
        [
          'Predict both transmissions after a twofold dilution at fixed path length.',
          'The absorbances halve to 0.35 and 0.25. The corresponding transmitted fractions are ten raised to −0.35 and −0.25, about 0.447 and 0.562. The transmissions rise by different factors because the original absorbances differed.',
        ],
        [
          'Could an instrument with a second wavelength that doubles both first-wavelength coefficients distinguish the dyes?',
          'Its second reading would be twice the first for every composition in the model. The two equations would contain only one independent constraint. A wavelength with a different ratio of the two coefficients is necessary to resolve both concentrations.',
        ],
      ],
    },
  },
  calibration: {
    concept: {
      heading: 'Why do calibration standards need a design?',
      paragraphs: [
        'A line through two standards can match both exactly. That leaves no intermediate point to show whether the true response bends. A third point in the middle can reveal curvature. Repeated measurements at a single concentration can reveal scatter.',
        'Think of a sensor with a small offset and a gain that changes as it warms. A low standard helps locate the offset. A high standard helps separate the gain from the offset. Measuring every low standard first and every high standard last can mix the effects of time and concentration.',
        'One way to investigate is to alternate the order and include a separate check sample. Plot observed signal minus predicted signal against concentration and against time. A residual pattern that follows the order of measurement suggests a different explanation from one that repeats at the same concentration.',
        'A calibration can look precise within the measured range and fail outside it. When an unknown lies above the largest standard, you can often obtain a better-supported reading by dilution in the model. Preserve the dilution factor and carry it back to the original sample.',
      ],
    },
    method: {
      heading: 'Fit a line and inspect the residuals',
      paragraphs: [
        'Consider three equally spaced standards at 0, 1 and 2 mM with signals 0.10, 0.36 and 0.50. Their mean concentration is one and their mean signal is 0.32. For these symmetric positions, the least-squares slope is the difference between the outer signals divided by their separation.',
        'The slope is (0.50 − 0.10) / 2 = 0.20 per mM. A least-squares line with an intercept passes through the two means. At a concentration of one it predicts 0.32, so the intercept is 0.12. The three predicted signals are 0.12, 0.32 and 0.52.',
        'Subtract predicted from observed. The residuals are −0.02, +0.04 and −0.02. Their sum is zero, yet the middle point lies systematically above the line connecting the outer two. With only three points you cannot tell whether that pattern reflects curvature or one unusual reading.',
        'Repeat the middle measurement and obtain a standard at a new concentration. A residual check asks whether the assumed response is plausible across the range. Inverting the fitted line for an unknown makes sense only when that calibration is adequate for the intended use.',
      ],
    },
    problem: {
      title: 'Audit a calibration before reporting an unknown',
      setup:
        'Standards at 0, 2 and 4 mM yield signals 0.05, 0.45 and 0.85. A separate 3 mM check gives 0.69. The permitted absolute error on a check is 0.03 signal units. An unknown gives 0.65 after a fourfold dilution.',
      hint: 'Fit the line with the standards alone. Compare the predicted signal for the check with its observation before inverting the line.',
      parts: [
        [
          'Find the calibration equation and the check residual.',
          'The slope is (0.85 − 0.05) / 4 = 0.20 per mM. The intercept is 0.05. At 3 mM the predicted signal is 0.65. The residual is 0.69 − 0.65 = +0.04, which exceeds the permitted error.',
        ],
        [
          'What concentration would the equation imply for the diluted and original samples?',
          'Subtract the offset from 0.65 and divide by 0.20. This gives 3.00 mM for the diluted sample and 12.0 mM for the original. The diluted reading is inside the calibration range. The failed check makes this an estimate to investigate before reporting.',
        ],
        [
          'Design a follow-up that can distinguish a drifting signal from a bad check standard.',
          'Measure a fresh independent check and remeasure the blank and high standard around it. A consistent shift in several readings would suggest drift. If the new check agrees with the calibration and the original one still fails, inspect the original standard’s preparation and label. Keep the unknown out of the calibration fit.',
        ],
      ],
    },
  },
  vibration: {
    concept: {
      heading: 'How can one molecule produce several infrared bands?',
      paragraphs: [
        'A molecule can move as a whole, rotate and change its internal shape. A normal mode describes a coordinated pattern of internal displacement. In a small-amplitude model each mode can have its own characteristic frequency. A bond can take part in more than one mode.',
        'Consider a linear molecule with identical outer atoms. During a symmetric stretch, both outer atoms move away from the centre together and then back together. The two bond dipoles change equally in opposite directions. For carbon dioxide this mode has no changing net dipole in the ideal symmetric model.',
        'In an asymmetric stretch one bond lengthens while the other shortens. The two contributions no longer cancel throughout the motion. The changing dipole permits infrared absorption. Bending can also create a changing net dipole.',
        'A spectral peak is therefore evidence about a moving pattern and its interaction with light. Its intensity depends on how much the dipole changes during that motion. A missing infrared band can reflect symmetry even when the underlying vibration is present.',
      ],
    },
    method: {
      heading: 'Derive the reduced mass by following the separation',
      paragraphs: [
        'Take two masses joined by a spring. When the spring is stretched by a distance x, the restoring force on each has magnitude equal to stiffness times x. The forces point in opposite directions. The lighter mass has the larger acceleration because acceleration is force divided by mass.',
        'To follow the separation, add the magnitudes of the two inward accelerations. The result is stiffness times x multiplied by the sum of the reciprocal masses. A single effective mass would have to give that same acceleration under the same force.',
        'Its reciprocal must therefore equal the sum of the reciprocal masses. Inverting gives the product of the masses divided by their sum. This is the reduced mass. With equal masses it is half of either mass. When one mass is much greater than the other, it approaches the smaller mass.',
        'A vibrational frequency is proportional to the square root of stiffness divided by reduced mass. For an isotope shift, compare the two reduced masses at fixed stiffness. For two unrelated bonds, a difference in stiffness can be as important as the change in mass.',
      ],
    },
    problem: {
      title: 'Use a measured shift to test a spring model',
      setup:
        'A hypothetical diatomic oscillator has masses 2 u and 16 u and a stretching band at 2,400 cm⁻¹. Replace the lighter mass by 4 u in the model. The new band is observed at 1,850 cm⁻¹. Use the harmonic approximation and compare the two force constants.',
      hint: 'Compute both reduced masses. At fixed stiffness, the new wavenumber equals the original times the square root of original reduced mass divided by new reduced mass.',
      parts: [
        [
          'Find the two reduced masses and the predicted second wavenumber at fixed stiffness.',
          'The first reduced mass is 32 / 18 ≈ 1.778 u. The second is 64 / 20 = 3.200 u. The frequency factor is the square root of 1.778 / 3.200, about 0.7454. The predicted wavenumber is about 1,789 cm⁻¹.',
        ],
        [
          'What stiffness ratio would account for the observation?',
          'The observed wavenumber is about 1,850 / 1,789 times the fixed-stiffness prediction. Since frequency scales with the square root of stiffness, square that ratio. The inferred stiffness is about 1.07 times the original. The exact calculation uses the unrounded masses.',
        ],
        [
          'Does the difference prove that the force constant changed?',
          'A different force constant is one explanation within this model. A mistaken peak assignment, coupled motion or departure from harmonic behaviour could also affect the shift. Check a second band or a second mass substitution before assigning the whole difference to stiffness.',
        ],
      ],
    },
  },
  noise: {
    concept: {
      heading: 'Why do consecutive readings sometimes carry the same error?',
      paragraphs: [
        'An optical sensor may drift slowly as its source warms. Two readings taken one second apart can share almost the same offset. Their difference looks small even though they are both displaced from the correct value. Repeated values alone can give a misleading impression of precision.',
        'Independent fluctuations average down because a high reading can be followed by an unrelated low one. A common shift moves all readings together. Averaging the group retains that shift. A measurement plan needs to distinguish variations within a short run from those between runs.',
        'Look at a trace of repeated blanks. If neighbouring readings tend to stay above or below the mean together, the noise may be correlated. Compare averages over longer intervals or repeat the experiment on separate days. This helps reveal which sources of variation survive averaging.',
        'A screening limit also depends on what the instrument is meant to detect. A rare false alarm may matter less than missing a short-lived signal. Testing an averaging rule against both blanks and known small signals reveals how it affects the two kinds of error.',
      ],
    },
    method: {
      heading: 'Combine a random contribution with a shared offset',
      paragraphs: [
        'Suppose the independent variation of one reading has standard deviation 0.012 signal units. Each run also has a random offset with standard deviation 0.004. The offset is shared by every reading within that run and is independent of the individual errors.',
        'A mean of sixteen readings reduces the independent standard deviation to 0.003. The shared contribution remains 0.004. For independent sources add their variances, then take the square root. The result is the square root of 0.003² + 0.004², exactly 0.005.',
        'If the calibration slope is 0.20 signal units per mM, a three-standard-deviation screening increment is 0.015 signal units. This corresponds to 0.075 mM. Ignoring the shared offset would give 0.045 mM and overstate the improvement from averaging.',
        'As the count grows, the independent contribution approaches zero. The shared offset still gives a screening scale of 0.060 mM under this rule. Improving the reference measurement can now matter more than taking more samples from a single run.',
      ],
    },
    problem: {
      title: 'Choose a sampling window for a brief signal',
      setup:
        'A detector records one reading per second. Independent blank noise has standard deviation 0.020 signal units. A signal of height 0.080 lasts for exactly two readings. Compare a two-reading mean and an eight-reading mean covering that whole event. Use three standard errors above a known zero baseline as the screening rule.',
      hint: 'Compute the noise of each mean. For the eight-reading window, only two of the eight terms carry the signal.',
      parts: [
        [
          'Find the screening increment for both window lengths.',
          'The standard errors are 0.020 divided by the square roots of two and eight, about 0.0141 and 0.00707. The three-error increments are about 0.0424 and 0.0212 signal units. The longer mean gives a quieter baseline.',
        ],
        [
          'Compare the expected response of each window with its screening increment.',
          'The two-reading mean contains both signal readings, so its expected height is 0.080, above 0.0424. The eight-reading mean contains two signal readings and six baseline readings. Its expected height is 0.020, just below 0.0212. Averaging diluted the event.',
        ],
        [
          'Would the longer window help for a sustained signal of the same height?',
          'If all eight readings contain the signal, their mean remains 0.080 while the expected noise falls. The longer window then gives greater separation from the blank. Test the actual timing of events and the frequency of false alarms before choosing a rule for a real detector.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
