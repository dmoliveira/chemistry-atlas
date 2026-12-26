import { number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  spectra: {
    goal: 'Read a spectrum, convert its horizontal axis and decide whether two lines are distinguishable.',
    heading: 'What is one point on a spectrum?',
    explanation: [
      'A detector integrates light over a finite wavelength band. The centre of that band is usually the number stored in a wavelength column. A second column records the response, such as counts or transmitted fraction. Changing the bin width can change the counts even if the source itself stays constant.',
      'Spectral resolution describes the ability to distinguish nearby features. Sampling more densely gives more data points across a feature. A broad instrument response can still blur two lines together. An instrument fitted with fine sampling therefore needs a separate test of its ability to resolve two close sources.',
      'Wavelength and frequency order the same photons in opposite directions. A peak at a longer wavelength has a lower frequency. If you convert wavelength to frequency, sort the whole records together. Sorting just the frequency column would attach every response to the wrong source.',
      'For an intensity reported per unit wavelength, a change to units per frequency also needs a scale factor. The same narrow wavelength interval corresponds to a different frequency interval at different colours. An integrated power should remain the same when the horizontal scale changes.',
    ],
    comparison: {
      title: 'Two spectral features',
      setup:
        'Take the vacuum speed of light as 3.00 × 10⁸ m/s. Compare two narrow lines at 500 and 600 nm. A terahertz is one trillion cycles per second.',
      columns: ['Reading', 'Shorter wavelength', 'Longer wavelength'],
      rows: [
        ['Wavelength in metres', '5.00 × 10⁻⁷ m', '6.00 × 10⁻⁷ m'],
        ['Frequency', '600 THz', '500 THz'],
        ['Photon energy', 'About 2.48 eV', 'About 2.07 eV'],
      ],
      conclusion:
        'A record sorted by increasing wavelength puts the 500 nm feature first. Increasing frequency puts it last. The peak identity follows its row, not its original index.',
    },
    experiment: {
      prompt:
        'In Optical absorption use a 1 cm path and a concentration of 5 mM. Compare absorptivity settings of 50 and 150. Treat them as two possible strengths at different wavelengths. What can you infer about the shape of a complete spectrum?',
      expected:
        'The two absorbances are 0.25 and 0.75. The larger value gives less transmission. The model computes one point at a time. Two settings cannot determine a peak position or the width of a spectral feature.',
    },
    investigation: {
      title: 'Can the instrument resolve two lines?',
      brief:
        'A spectrometer samples from 500 to 510 nm inclusive in steps of 0.5 nm. Its instrument response has a width of about 3 nm. A test source contains two lines separated by 1 nm.',
      steps: [
        {
          q: number(
            'How many wavelength samples are recorded, including both endpoints?',
            21,
            'samples',
            'Ten nanometres divided by half a nanometre gives twenty intervals. Including both endpoints gives twenty-one samples.',
            0,
          ),
          hint: 'Count the intervals first, then include the first measured point.',
        },
        {
          q: number(
            'How many sampling intervals separate the two lines?',
            2,
            'intervals',
            'One nanometre spans two intervals. The separation is still smaller than the stated instrument width.',
            0,
          ),
          hint: 'Divide their separation by the sampling step.',
        },
      ],
      reflection:
        'A developer proposes halving the sampling interval to resolve the pair. What would you test instead?',
      answer:
        'Denser sampling would give four intervals between the line centres. The response width would remain about 3 nm, so the signals could still blend. Measure two known narrow lines at several separations and compare the observed profiles. An optical change may be needed to reduce the response width.',
    },
  },
  transmission: {
    goal: 'Correct raw intensity readings, compute absorbance and diagnose an error near the detector floor.',
    heading: 'Why take a logarithm of a ratio?',
    explanation: [
      'A detector sees light from the source, light passing through the sample and its own background. Record the reference with the same optical path and settings as the sample. Subtract a dark reading from each raw signal before dividing. The ratio then compares light reaching the detector with and without the absorbing material.',
      'Consider two identical layers, each transmitting one tenth of the light that reaches it. The second layer receives only one tenth of the initial beam. It passes one tenth of that, leaving one hundredth. Transmitted fractions multiply. Their negative logarithms add, so each layer contributes one absorbance unit.',
      'This makes absorbance a convenient quantity for estimating concentration. It also makes small transmitted readings delicate. An error of five counts is minor beside a thousand counts. It is large beside ten counts. Check whether the dark-corrected signal is well above the noise floor before trusting the logarithm.',
      'Zero corrected intensity has no finite logarithm. A negative corrected reading can occur when noise pushes a raw measurement below the estimated background. A program should flag these readings and preserve the raw values for inspection.',
    ],
    comparison: {
      title: 'One offset, two levels of attenuation',
      setup:
        'The reference contains 1,000 light counts and 100 dark counts. Compare two sample readings. In both cases the dark reading is 100 and the reference total is 1,100.',
      columns: ['Quantity', 'Bright sample', 'Faint sample'],
      rows: [
        ['Raw counts', '600', '110'],
        ['Corrected transmission', '500 / 1,000 = 0.50', '10 / 1,000 = 0.01'],
        ['Absorbance', 'About 0.301', '2.00'],
      ],
      conclusion:
        'Ignoring the dark counts gives the faint sample a raw ratio of 0.10 and an apparent absorbance of one. That is a full unit below the corrected value. Subtracting the offset only from the sample would also give the wrong ratio.',
    },
    experiment: {
      prompt:
        'Set molar absorptivity to 100 and concentration to 5 mM in Optical absorption. Compare path lengths of 1 and 2 cm. Predict the second transmission from the first.',
      expected:
        'Absorbance changes from 0.50 to 1.00. The transmitted fraction falls from about 0.316 to 0.100, the square of the first fraction. The lab reports percentages, so divide by one hundred before squaring.',
    },
    investigation: {
      title: 'Recover a faint optical signal',
      brief:
        'A detector reports a reference of 2,050 counts, a sample of 250 counts and a dark reading of 50 counts. The integration time and detector gain are the same for all three measurements.',
      steps: [
        {
          q: number(
            'What percentage of the corrected reference light reaches the detector?',
            10,
            '%',
            'The corrected sample has 200 counts and the reference has 2,000. Their ratio is one tenth, or ten percent.',
            0.01,
          ),
          hint: 'Remove the dark counts from both raw signals and divide the smaller result by the larger.',
        },
        {
          q: number(
            'What absorbance follows from the corrected reading?',
            1,
            '',
            'The negative base-ten logarithm of 0.10 is one. Taking the logarithm of the number ten would give the wrong sign.',
            0.001,
          ),
          hint: 'Use the fraction of one, not the percentage number, in the logarithm.',
        },
      ],
      reflection:
        'A second sample reads 49 counts with the same dark estimate. How should the analysis handle it?',
      answer:
        'The corrected count is minus one. The real logarithm is undefined and the reading is indistinguishable from the background on this scale. Mark the result as unresolved, preserve the original readings and examine dark noise and integration settings before reporting a concentration.',
    },
  },
  beer: {
    goal: 'Choose a path length for a concentration range and check where the linear absorption model can fail.',
    heading: 'Why do layers add on the absorbance scale?',
    explanation: [
      'Divide a uniform sample into thin slices. Each slice removes a fraction of the light entering it. Equal slices in an ideal dilute sample each transmit the same fraction. Multiplying those fractions across the path produces an exponential fall in transmitted intensity.',
      'Taking the negative base-ten logarithm changes that multiplication into addition. Doubling the thickness doubles the number of equal slices. Doubling the concentration increases the number of absorbing particles in each slice. Either operation doubles absorbance under the assumptions of the model.',
      'The molar absorption coefficient belongs to a particular absorbing species and wavelength. Keep the light source and chemical conditions fixed when comparing samples. If the solute changes chemical form with concentration, the effective coefficient may change too.',
      'A longer path makes absorbance more sensitive to a small change in concentration. A very long path also leaves less light for the detector. A practical design balances these effects. Use a blank to check the baseline and standards across the range to see whether the linear relationship holds.',
    ],
    comparison: {
      title: 'Two paths through one solution',
      setup:
        'A solute has molar absorptivity 200 L/(mol·cm). Compare two path lengths for a solution at 2 mM. Convert millimoles per litre to moles per litre first.',
      columns: ['Quantity', '1 cm path', '2 cm path'],
      rows: [
        ['Concentration', '0.002 mol/L', '0.002 mol/L'],
        ['Absorbance', '0.40', '0.80'],
        ['Transmission', 'About 39.8%', 'About 15.8%'],
      ],
      conclusion:
        'The longer path doubles absorbance but leaves less than half as much light at the detector. In a weak-signal measurement the increased sensitivity can come at the cost of a noisier intensity ratio.',
    },
    experiment: {
      prompt:
        'Enter molar absorptivity 200, path length 1 cm and concentration 2 mM in Optical absorption. Double the concentration while halving the path. Compare the output with the starting result.',
      expected:
        'Absorbance stays at 0.40 and transmission remains near 39.8%. The path–concentration product is unchanged. A single reading cannot identify both of those unknowns without additional information.',
    },
    investigation: {
      title: 'Choose the right optical path',
      brief:
        'An instrument uses an absorber of molar absorptivity 250 L/(mol·cm). Its valid absorbance interval is 0.10 to 1.00. Samples range from 1 to 4 mM. Compare an initial path of 2 cm with a shorter option.',
      steps: [
        {
          q: number(
            'What is the absorbance at the highest concentration using the original path?',
            2,
            '',
            'The result is 250 × 2 × 0.004 = 2.00. The highest concentration lies above the stated range.',
            0.001,
          ),
          hint: 'Convert four millimolar to 0.004 mol/L. Multiply by the path length and the coefficient.',
        },
        {
          q: number(
            'What is the longest path length that keeps the highest concentration at or below the upper limit?',
            1,
            'cm',
            'The highest concentration gives one absorbance unit per centimetre, so 1 cm is the upper limit on the path.',
            0.001,
          ),
          hint: 'Set the upper absorbance to one and solve for path length using the largest concentration.',
        },
      ],
      reflection: 'Check the low end of the range at that path length. Would 0.25 cm also work?',
      answer:
        'At 1 cm the lowest concentration gives absorbance 0.25, within the stated interval. At 0.25 cm it gives 0.0625, below the lower limit. A shorter path can solve saturation while making weak samples too difficult to distinguish from the blank.',
    },
  },
  calibration: {
    goal: 'Fit a sensor line, invert it for an unknown and decide when to reject an estimate.',
    heading: 'What do the slope and intercept tell you?',
    explanation: [
      'Record the signal for a known reference concentration. Repeat at several concentrations that cover the expected range. Plot signal vertically and concentration horizontally. A straight line describes a constant change in signal per unit of concentration. The intercept gives the predicted signal at zero concentration.',
      'A blank can reveal an offset from the housing, solvent or electronics. Forcing a line through zero without a reason can spread that offset across the fitted slope. An unknown near the low end of the range can then show a large relative error.',
      'For an unknown, first remove the estimated offset. Divide the remainder by the slope. The concentration uncertainty associated with a small signal error is roughly that error divided by the magnitude of the slope, if the calibration coefficients are treated as fixed.',
      'Test the fitted line with a separate standard. A good fit on the data used to construct a line is expected. A separate sample can reveal a changed baseline or a different response in the material being measured. Compare residuals across the range rather than trusting a single score.',
    ],
    comparison: {
      title: 'A correct and an uncorrected estimate',
      setup:
        'A sensor has a slope of 0.30 signal units per mM and a blank reading of 0.12. Compare two calculations for the same measured signal of 0.72.',
      columns: ['Step', 'Subtract the blank', 'Ignore the blank'],
      rows: [
        ['Signal assigned to solute', '0.60', '0.72'],
        ['Estimated concentration', '2.00 mM', '2.40 mM'],
        ['Error on a 2 mM standard', '0.00 mM', '+0.40 mM'],
      ],
      conclusion:
        'Ignoring the offset introduces an error of 0.12 divided by 0.30, which is 0.40 mM. The same absolute error matters more near zero. With a different fitted slope the effect could change.',
    },
    experiment: {
      prompt:
        'In Calibration and regression set the new sample to 2.5 mM. Compare the original final standard with the outlier option. Inspect the predicted signal and the error on the held-out samples.',
      expected:
        'The predicted signal changes from about 6.02 to 8.33. The held-out mean absolute error rises from about 0.13 to 3.50 signal units. A single unusual reading can strongly affect a small calibration set.',
    },
    investigation: {
      title: 'An unknown outside the range',
      brief:
        'Two standards at 0 and 4 mM give signals of 0.08 and 0.88. Assume a linear response between these points. An unknown sample gives 1.08.',
      steps: [
        {
          q: number(
            'What slope follows from the standards?',
            0.2,
            'signal units per mM',
            'The increase is 0.80 over four millimolar, so the slope is 0.20 signal units per mM.',
            0.0001,
          ),
          hint: 'Divide the signal difference by the concentration difference.',
        },
        {
          q: number(
            'What concentration does the line predict for the unknown?',
            5,
            'mM',
            'The corrected signal is 1.00. Dividing by 0.20 gives 5 mM, beyond the calibrated interval.',
            0.01,
          ),
          hint: 'Subtract the intercept before dividing by the slope.',
        },
      ],
      reflection:
        'How could a twofold dilution test this prediction without extrapolating the original line?',
      answer:
        'If the original estimate is right, the diluted sample will have concentration 2.5 mM and signal 0.58. Measure the diluted sample against the standards, then multiply the inferred concentration by two. Check that dilution preserves the chemical response and does not introduce a new background.',
    },
  },
  vibration: {
    goal: 'Estimate how isotope substitution changes a vibrational frequency and distinguish frequency from infrared intensity.',
    heading: 'Why do both masses affect a vibration?',
    explanation: [
      'Imagine two atoms connected by a spring. When the bond stretches, both atoms move relative to their shared centre of mass. The lighter atom moves farther. The reduced mass combines the two motions into one coordinate for the bond length. With equal masses it is half the mass of one atom.',
      'Near a stable separation the energy curve can be approximated by a parabola. Its curvature sets the spring stiffness. A steep curve produces a strong restoring force for a small displacement. Large motions explore regions where this approximation may fail.',
      'Frequency scales with the square root of stiffness and the inverse square root of reduced mass. For isotope substitution, the electronic potential often changes little in a first approximation. Compare frequency ratios by keeping the stiffness fixed. For comparisons between different bonds, stiffness may also change.',
      'An infrared absorption requires a changing dipole during the vibration. Stretching a symmetric homonuclear diatomic molecule preserves its zero dipole, so the simple stretch is infrared inactive. A mode can exist without producing a strong infrared band.',
    ],
    comparison: {
      title: 'Replace one atom or both',
      setup:
        'Use two carbon atoms of mass 12 u in a spring model. Replace one or both with carbon-13, using 13 u for its mass. Keep the bond stiffness fixed.',
      columns: ['Property', 'One replacement', 'Both replaced'],
      rows: [
        ['Reduced mass', '156 / 25 = 6.24 u', '6.50 u'],
        ['Frequency relative to original', 'About 0.981', 'About 0.961'],
        ['Frequency change', 'About −1.9%', 'About −3.9%'],
      ],
      conclusion:
        'The original reduced mass is 6 u. Replacing both atoms changes the reduced mass more than replacing one. The frequency ratios are square roots of six divided by the new reduced masses.',
    },
    experiment: {
      prompt:
        'In Pair potential keep the size at 0.34 nm and well depth at 1 kJ/mol. Compare separations of 1.10 and 1.14 times the size parameter. Increase the well depth to 2 at the same separations and compare the forces.',
      expected:
        'At 1.10 the force is positive and at 1.14 it is negative. Both point towards the minimum between them. Doubling the depth doubles the force at fixed separation. This illustrates a stronger restoring force. The model has no mass input or infrared selection rule.',
    },
    investigation: {
      title: 'Identify an isotope shift',
      brief:
        'A model of carbon monoxide uses carbon-12 and oxygen-16, with masses 12 u and 16 u. Its stretching band is at 2,140 cm⁻¹. Replace carbon-12 with carbon-13 and use a mass of 13 u. Assume the same force constant.',
      steps: [
        {
          q: number(
            'What is the reduced mass of the original pair?',
            6.857,
            'u',
            'The reduced mass is 192 divided by 28, about 6.857 u.',
            0.002,
          ),
          hint: 'Multiply the two masses and divide by their sum.',
        },
        {
          q: number(
            'Where should the new stretching band appear?',
            2092.44,
            'cm⁻¹',
            'The new reduced mass is 208 / 29 ≈ 7.172 u. Wavenumber is proportional to frequency. Multiply 2,140 by the square root of 6.857 / 7.172 to get about 2,092 inverse centimetres.',
            0.5,
          ),
          hint: 'Calculate the new reduced mass using 13 and 16. Divide the original reduced mass by the new one before taking the square root.',
        },
      ],
      reflection:
        'The heavier molecule shifts the band by about 48 cm⁻¹. A colleague predicts a larger shift using only the carbon masses. Which motion did they leave out?',
      answer:
        'Oxygen moves too. Holding it fixed would give a frequency ratio of about 0.961 and a shift of 84 inverse centimetres. The carbon mass rises by 8.3%. With both atoms moving, the reduced mass rises by only 4.6%, which explains the smaller shift.',
    },
  },
  noise: {
    goal: 'Estimate a screening threshold, test the independence assumption and recognise how smoothing affects detection.',
    heading: 'What can repeated readings improve?',
    explanation: [
      'Start with a series of blank readings made under the same conditions as the intended measurement. The mean estimates the baseline. The standard deviation estimates the scatter of individual readings. If the instrument stays stable and errors are independent, the scatter of repeated means decreases as more readings are averaged.',
      'The square-root rule has a cost. Halving the uncertainty of the mean needs four times as many independent observations. Taking repeated readings faster can produce correlated measurements. In that case each reading contributes less new information than the rule assumes.',
      'A screening threshold compares an observed signal with the distribution of blanks. A multiple of the standard deviation gives a convenient classroom criterion. It does not establish a formal detection limit. The choice depends on the false alarm rate, missed detections and the distribution of noise.',
      'A moving average also delays a sharp change. If the last five readings contain four old values and one new one, the display has moved only one fifth of the full jump. Choose a window that can respond quickly enough for the event you need to detect.',
    ],
    comparison: {
      title: 'Average more or change the instrument?',
      setup:
        'A stable blank has a standard deviation of 0.012 signal units for single readings. Compare two means with independent readings and equal measurement intervals.',
      columns: ['Quantity', 'Four readings', 'Thirty-six readings'],
      rows: [
        ['Square root of count', '2', '6'],
        ['Standard error', '0.006', '0.002'],
        ['Time at one second per reading', '4 s', '36 s'],
      ],
      conclusion:
        'The second choice costs nine times as much time for a threefold reduction in standard error. An instrument with smaller single-reading scatter could achieve the same improvement with fewer readings.',
    },
    experiment: {
      prompt:
        'In Calibration and regression keep the original standards. Change the probe from 1 to 4 mM and watch the held-out error. Then introduce the outlier. Which operation changes the fitted model?',
      expected:
        'Moving the probe changes the predicted signal but leaves the error on the fixed test samples unchanged. The outlier changes the fitted line and its error. This lab tests sensitivity to a bad reference point. It does not estimate the noise of a repeated blank.',
    },
    investigation: {
      title: 'Design a screening rule',
      brief:
        'A detector has a blank standard deviation of 0.012 signal units and a calibration slope of 0.30 signal units per mM. Average 16 independent readings. Assume the blank mean is known exactly. Use three standard errors as a screening increment above that mean.',
      steps: [
        {
          q: number(
            'What is the standard error of the averaged signal?',
            0.003,
            'signal units',
            'Sixteen readings reduce the standard error to 0.012 / 4 = 0.003.',
            0.00001,
          ),
          hint: 'Divide the single-reading standard deviation by the square root of the count.',
        },
        {
          q: number(
            'What concentration increment corresponds to the screening rule?',
            0.03,
            'mM',
            'Three standard errors give 0.009 signal units. Dividing by 0.30 gives 0.030 mM.',
            0.0001,
          ),
          hint: 'Multiply the standard error by three and divide by the calibration slope.',
        },
      ],
      reflection:
        'The blank drifts upward by 0.015 signal units during the run. What is the effect on this rule?',
      answer:
        'The drift exceeds the screening increment and could create a false alarm even if there is no analyte. Interleave blanks with samples and inspect the baseline against time. Averaging independent random fluctuations cannot correct a systematic drift.',
    },
  },
} satisfies Record<string, Session>
