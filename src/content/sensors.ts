import { tutorials } from './tutorials/sensors.ts'
import { further } from './further/sensors.ts'
import { sessions } from './sessions/sensors.ts'
import { type Lesson, choice, number } from './schema.ts'
export const sensors: Lesson[] = [
  {
    id: 'spectra',
    session: sessions.spectra,
    tutorial: tutorials.spectra,
    further: further.spectra,
    title: 'From light to a spectrum',
    ask: 'What does one point in a spectrometer file actually represent?',
    idea: 'A spectrum records a measured response across a coordinate such as wavelength, frequency or wavenumber. In emission, a detector sees light released by excited species. In absorption, it compares light passing through a sample with a reference. The same feature can point upward in absorbance and downward in transmission.\n\nA detector bin collects a finite interval. The step between recorded points is the sampling interval. The ability to separate nearby features is the optical resolution. Interpolating a trace onto a denser grid adds points while preserving the original measurement limit.',
    rule: 'Frequency in Hz = speed of light in m/s ÷ vacuum wavelength in m',
    revisit: 'photons',
    pause:
      'Do more stored samples guarantee that two close spectral lines will be resolved? Consider the width of one line.',
    worked: [
      'A recorded trace runs from 400 to 700 nm in 2 nm steps, including both endpoints.',
      'There are 300 / 2 = 150 intervals and therefore 151 samples.',
      'If the instrument broadens a narrow line to 6 nm, several stored points describe that one feature. Sub-nanometre interpolation cannot recover lost structure.',
    ],
    connection:
      'Store the horizontal coordinate explicitly. A vendor export may run in descending wavelength or nonuniform steps. Plot against measured wavelengths before comparing two files.',
    hints: [
      'Count the gaps between the endpoints. The first sample is already present before the first gap.',
      'Look for the method that measures how much of an incident beam is missing after it passes through a sample.',
    ],
    checks: [
      number(
        'A trace covers 500 through 520 nm at 1 nm steps, endpoints included. How many samples?',
        21,
        'samples',
        'Twenty intervals have twenty-one endpoints.',
      ),
      choice(
        'Which measurement compares transmitted light with a reference?',
        'Absorption spectroscopy',
        'A mass reading',
        'An uncalibrated emission count alone',
        'The reference provides the incident intensity scale at each wavelength.',
      ),
    ],
    recall: [
      'Why can a dense file have poor spectral resolution?',
      'Sampling spacing and the optical response width describe different limits.',
    ],
  },
  {
    id: 'transmission',
    session: sessions.transmission,
    tutorial: tutorials.transmission,
    further: further.transmission,
    title: 'Transmittance & absorbance',
    ask: 'When only one photon in a hundred gets through, what absorbance should the meter show?',
    idea: 'Divide transmitted intensity I by reference intensity I₀ to obtain fractional transmittance T. Absorbance is its negative base-ten logarithm. A transparent reference gives T = 1 and A = 0. Each additional absorbance unit represents another factor of ten loss in transmitted intensity.\n\nSubtract the detector’s dark reading from both raw counts first. Use a matched blank to account for solvent and container. If the corrected signal is at or below zero, the logarithm is undefined. Flag the reading and inspect the measurement.',
    rule: 'T = I / I₀     ·     A = −log₁₀ T     ·     T = 10⁻ᴬ',
    revisit: 'ph',
    pause:
      'Should the absorbance be positive or negative when the sample passes less light than the reference?',
    worked: [
      'A reference gives 1,010 counts, a sample gives 110 and the dark reading is 10.',
      'After dark correction, T = 100 / 1,000 = 0.10. That is 10% transmission.',
      'A = −log₁₀(0.10) = 1.00. Using the percentage number 10 inside the logarithm would reverse the sign.',
    ],
    connection:
      'In a sensor driver, reject an invalid blank explicitly. Replacing a nonpositive value with an arbitrary tiny number can create a convincing artificial absorption peak.',
    hints: [
      'Convert the percentage to a fraction of one before taking the negative base-ten logarithm.',
      'Raise ten to the negative absorbance to recover the fraction transmitted. The question asks for that fraction as a percentage.',
    ],
    checks: [
      number(
        'What absorbance corresponds to 1% transmission?',
        2,
        '',
        'Use the fraction 0.01 and take the negative logarithm.',
      ),
      number(
        'An absorbance of 3 gives what percentage transmission?',
        0.1,
        '%',
        '10⁻³ = 0.001 as a fraction. Multiply by 100.',
        0.001,
      ),
    ],
    recall: [
      'What should be done before dividing raw detector readings?',
      'Subtract the dark response and verify that the corrected reference is positive.',
    ],
  },
  {
    id: 'beer',
    session: sessions.beer,
    tutorial: tutorials.beer,
    further: further.beer,
    title: 'The Beer–Lambert relationship',
    ask: 'Can a longer optical path make a dilute solution easier to measure?',
    idea: 'For a homogeneous dilute solution at a fixed wavelength, absorbance often grows linearly with concentration c and optical path length ℓ. The molar absorption coefficient ε describes the strength of absorption for the species at that wavelength. Each additional layer transmits a fraction of the light reaching it, so absorbances add.\n\nThe model assumes suitable wavelength selection, negligible scattering and stable chemical form. At high absorbance little light reaches the detector. Stray light and detector limits then cause pronounced departures from the ideal line.',
    rule: 'A = εℓc     ·     ε in L/(mol·cm), ℓ in cm, c in mol/L',
    revisit: 'transmission',
    pause:
      'Think of the longer path as two identical filters. What fraction of the original light survives the second filter?',
    worked: [
      'Use ε = 500 L/(mol·cm), path 1.0 cm and concentration 0.0010 M.',
      'Absorbance is 500 × 1.0 × 0.0010 = 0.50. Transmittance is 10⁻⁰·⁵ ≈ 0.316.',
      'Double the path. Absorbance becomes 1.00 and transmittance becomes 0.10. The new transmittance is the square of the old value.',
    ],
    connection:
      'For a low-cost optical sensor, tune path length to place the expected sample range above the noise floor and below saturation. Check line shape with several standards.',
    hints: [
      'Combine absorptivity, path and concentration so that all three units cancel. Check that the result is dimensionless.',
      'Treat the longer path as two consecutive identical slabs. The second transmits the same fraction of the remaining light.',
    ],
    checks: [
      number(
        'For ε = 200 L/(mol·cm), ℓ = 2 cm and c = 0.002 mol/L, find absorbance A.',
        0.8,
        '',
        '200 × 2 × 0.002 = 0.8.',
        0.001,
      ),
      choice(
        'At fixed concentration a path is doubled. Under the ideal model, transmittance is…',
        'Squared',
        'Doubled',
        'Unchanged',
        'Absorbance doubles. Raising ten to twice the old exponent squares T.',
      ),
    ],
    recall: [
      'What must stay fixed when comparing molar absorption coefficients?',
      'The absorbing species, wavelength and relevant measurement conditions.',
    ],
  },
  {
    id: 'calibration',
    session: sessions.calibration,
    tutorial: tutorials.calibration,
    further: further.calibration,
    title: 'Calibrating an unknown',
    ask: 'A sensor reads 0.52. What concentration does that mean?',
    idea: 'Measure standards with known concentrations under the same conditions as the unknown. Fit a response model and inspect deviations. In a linear model, slope measures sensitivity and intercept captures a constant offset. Inferring concentration from response requires inverting the fitted line.\n\nUse standards that bracket the unknown. Extrapolation beyond the measured range assumes the same response continues. An independent check standard tests that assumption more honestly than reusing a point already on the fitted line.',
    rule: 'Signal = m c + b     ·     c = (signal − b) / m',
    revisit: 'beer',
    pause:
      'Will the unknown concentration be an interpolation or an extrapolation? Locate its signal between the standards.',
    worked: [
      'A 1.0 mM standard gives 0.22 and a 3.0 mM standard gives 0.62. The slope is (0.62 − 0.22) / 2.0 = 0.20 per mM.',
      'The intercept is 0.22 − 0.20 × 1.0 = 0.02.',
      'For signal 0.52, the estimate is (0.52 − 0.02) / 0.20 = 2.50 mM. It lies inside the measured range.',
    ],
    connection:
      'A calibration file should include slope, intercept, units, valid input range and a date. An out-of-range result deserves a flag even if the equation yields a number.',
    hints: [
      'Remove the constant sensor offset from the signal before dividing by the slope.',
      'Which measurement has a known answer and played no role in deciding the slope or intercept?',
    ],
    checks: [
      number(
        'If S = 0.3c + 0.1 and S = 1.0, find c in mM.',
        3,
        'mM',
        'Subtract 0.1 and divide by 0.3.',
        0.001,
      ),
      choice(
        'Which test gives the strongest independent check of a fitted calibration curve?',
        'An unused reference with known concentration',
        'The two points that defined the line',
        'A smoother chart',
        'An unused reference tests prediction on information excluded from fitting.',
      ),
    ],
    recall: [
      'Why can forcing the line through zero cause bias?',
      'A real offset would then be absorbed into the slope.',
    ],
    lab: 'fit',
  },
  {
    id: 'vibration',
    session: sessions.vibration,
    tutorial: tutorials.vibration,
    further: further.vibration,
    title: 'Vibrations & infrared light',
    ask: 'Why does replacing an atom with a heavier isotope shift a vibration?',
    idea: 'Near a stable bond length, a stretching bond can be approximated by two masses linked by a spring. The effective stiffness k depends on the curvature of potential energy. The reduced mass μ describes how both partners move. Greater stiffness raises the vibration frequency. Greater reduced mass lowers it.\n\nAn infrared-active normal mode changes the molecular dipole during motion. A static permanent dipole is unnecessary. Real molecules have coupled motions, so a peak position alone seldom identifies a unique structure.',
    rule: 'ν = √(k / μ) / (2π)     ·     μ = m₁m₂ / (m₁ + m₂)',
    revisit: 'isotopes',
    pause:
      'The heavier pair has greater reduced mass. Should it vibrate faster or slower if the spring stays the same?',
    worked: [
      'Two equal masses of 12 u give reduced mass 12 × 12 / 24 = 6 u.',
      'Replace both by 13 u isotopes. The reduced mass becomes 6.5 u.',
      'With unchanged stiffness, the frequency ratio is √(6 / 6.5) ≈ 0.961. The heavier pair vibrates about 4% more slowly.',
    ],
    connection:
      'A normal-mode solver diagonalises a mass-weighted matrix of energy curvatures. Changing only the masses can alter the predicted spectrum without changing the underlying electronic potential.',
    hints: [
      'Multiply the masses and divide by their sum. For equal masses, cancel one common factor first.',
      'Frequency scales with the square root of the stiffness. Find the factor whose square equals the stiffness change.',
    ],
    checks: [
      number(
        'Find the reduced mass of two equal 16 u atoms.',
        8,
        'u',
        'The reduced mass of equal partners is half either mass.',
      ),
      choice(
        'At fixed mass, quadrupling harmonic stiffness makes frequency…',
        'Twice as high',
        'Four times as high',
        'Half as high',
        'The frequency depends on the square root of stiffness.',
      ),
    ],
    recall: [
      'What makes a normal mode infrared active?',
      'The molecular dipole changes along the vibrational coordinate.',
    ],
    lab: 'potential',
  },
  {
    id: 'noise',
    session: sessions.noise,
    tutorial: tutorials.noise,
    further: further.noise,
    title: 'Noise, drift & detection',
    ask: 'How small a signal could your sensor distinguish from its blank?',
    idea: 'Repeated blank readings estimate the baseline and its variation. A rough screening threshold often uses a multiple of the blank standard deviation. Dividing a signal increment by a positive calibration slope converts it to a concentration increment. Formal detection limits require a validated procedure with specified error rates.\n\nIndependent random noise in a mean falls as the square root of sample count. Drift, systematic offsets and correlated noise can defeat this improvement. Record blanks across the run and plot residuals against time.',
    rule: 'Standard error of an independent mean ≈ s / √n',
    revisit: 'uncertainty',
    pause:
      'Sixteen readings cost sixteen times as much measurement time. What improvement can averaging buy if the noise is independent?',
    worked: [
      'Suppose blank standard deviation is 0.003 signal units and the slope is 0.15 per mM.',
      'A three-standard-deviation increment is 0.009 signal units. Divide by 0.15 to estimate 0.060 mM as a screening scale.',
      'If 16 readings are independent, the standard error of their mean is one quarter of the single-reading standard deviation.',
    ],
    connection:
      'A moving average suppresses noise but spreads a sudden event over time. Evaluate detection delay as well as variance when choosing a filter window.',
    hints: [
      'The uncertainty of a mean scales as the inverse square root of the count. Compare that root with the single-reading case.',
      'Plot the blank signal against time. A persistent direction suggests a changing instrument zero or background.',
    ],
    checks: [
      number(
        'By what factor does the standard error shrink when averaging 25 independent readings instead of one?',
        5,
        '×',
        'The square root of 25 is 5.',
      ),
      choice(
        'A blank slowly increases throughout a run. What should you investigate?',
        'Baseline drift',
        'Only rounding errors in the last digit',
        'A proof of perfect stability',
        'A systematic time trend violates the constant-baseline assumption.',
      ),
    ],
    recall: [
      'Why might averaging fail to remove a signal error?',
      'Persistent bias or time-correlated errors can survive the averaging process.',
    ],
    lab: 'fit',
  },
]
