import { sample } from '../../labs/model.ts'
import { choice, number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const indicator = (ph: number) => 0.2 + 0.6 / (1 + 10 ** (7 - ph))

export const further = {
  spectra: {
    title: 'Identify a molecular vibration by its Raman shift',
    paragraphs: [
      'Two instruments illuminate the same sample with different colours of light. The scattered light has different wavelengths in the two files. To compare the molecular vibrations, look at the energy exchanged with the sample.',
      'In ordinary elastic scattering a photon leaves with its original energy. In a Stokes Raman event the molecule gains vibrational energy and the scattered photon loses that amount. Its wavelength increases. An anti-Stokes event transfers vibrational energy from the molecule to the photon.',
      'Use a laser wavelength of 532 nm. The incident wavenumber is 10,000,000 / 532, about 18,797 cm⁻¹. A scattered line appears at 561.89 nm, about 17,797 cm⁻¹. Subtract the scattered wavenumber from the incident wavenumber to get a shift of about 1,000 cm⁻¹.',
      'Now use an incident wavelength of 633 nm. Its wavenumber is about 15,798 cm⁻¹. The same vibration produces a Stokes line near 14,798 cm⁻¹, corresponding to about 676 nm. The wavelength gap has changed, but the shift in wavenumber is still about 1,000 cm⁻¹.',
      'This conversion allows a library to store a vibration at one shift even when instruments use several excitation colours. Record the actual excitation wavelength. A small error in that value can shift every feature in the converted spectrum.',
    ],
    question: number(
      'With the 532 nm source, an anti-Stokes line has a shift of −1,000 cm⁻¹. What wavelength reaches the detector, in nanometres?',
      505.13,
      'nm',
      'The scattered wavenumber is 18,797 − (−1,000) = 19,797 cm⁻¹. Dividing ten million by that result gives about 505.13 nm. The photon gained energy, so the wavelength is shorter than 532 nm.',
      0.2,
    ),
    hint: 'The shift equals incident wavenumber minus scattered wavenumber. Solve for the scattered wavenumber before finding its wavelength.',
  },
  transmission: {
    title: 'Cancel source drift with a second detector',
    paragraphs: [
      'A light source dims slowly during a measurement. A reference detector watches a small fraction of the incident light while a second detector measures transmitted light. Their simultaneous readings can distinguish a dimmer source from a more absorbing sample.',
      'First measure a blank that contains the solvent and cuvette. After subtracting dark counts, the sample path gives 8,000 counts and the reference path gives 10,000 counts. Their ratio is 0.80. The two optical paths have different gains, so this ratio defines the blank baseline.',
      'With the sample present the paths give 3,200 and 8,000 counts. The ratio is now 0.40. Divide by the blank ratio to obtain a transmission of 0.50. The absorbance is the negative base-ten logarithm of 0.50, about 0.301.',
      'Using only the sample path gives 3,200 / 8,000 = 0.40. That would attribute the source dimming to the sample. The reference channel reveals that the illumination fell by 20% and allows the correction.',
      'This method assumes both channels respond linearly and their gain ratio stays fixed. A dirty window in just one path can mimic absorption. Repeating the blank tests that assumption before comparing samples measured hours apart.',
    ],
    question: number(
      'The blank ratio remains 0.80. The two corrected readings for another sample are 2,400 counts in the sample path and 6,000 counts in the reference path. What percentage of the blank light is transmitted?',
      50,
      '%',
      'The sample ratio is 2,400 / 6,000 = 0.40. Relative to the blank, the transmission is 0.40 / 0.80 = 0.50, or 50%. Both channel readings have dropped by the same fraction since the first sample.',
    ),
    hint: 'Divide the two simultaneous counts first. Then normalise this ratio to the blank and convert the fraction into a percentage.',
  },
  beer: {
    title: 'Find a wavelength that tracks total dye concentration',
    paragraphs: [
      'A coloured indicator changes form as the pH changes. At one wavelength its absorbance measures the balance between forms. At another wavelength the absorbance can stay constant as the colour changes. Both readings are useful.',
      'Consider a dye with acid and base forms and pKₐ 7.00. Keep the total concentration and path length fixed. At the first wavelength, a sample containing only the acid form would have absorbance 0.20. A sample containing only the base form would have absorbance 0.80.',
      'At pH 7 the two forms are equally abundant. Their contributions add to 0.10 + 0.40 = 0.50. At pH 8 there are ten base molecules for each acid molecule in the ideal model. The absorbance is then (0.20 + 10 × 0.80) / 11, about 0.745.',
      'At a second wavelength the two forms have equal molar absorptivity. Each pure form gives absorbance 0.40 at the same total concentration. Every mixture gives 0.40. This shared crossing in spectra recorded at different pH values is called an isosbestic point.',
      'Compare the curves as pH rises. The first wavelength tells you how the mixture changes. The second can help detect dilution. A third absorbing species or a shift in the spectra can complicate this interpretation. Check the full spectra before assuming there are only two forms.',
    ],
    chart: {
      x: 'pH',
      y: 'Absorbance',
      series: [
        sample('Form-sensitive wavelength', 4, 10, indicator, 120),
        sample('Isosbestic wavelength', 4, 10, () => 0.4, 120),
      ],
      mark: [7, indicator(7)],
      zero: true,
    },
    question: number(
      'At pH 6 there are ten acid molecules for every one base molecule. What absorbance should the first wavelength give at the original concentration?',
      0.255,
      '',
      'The acid contributes ten elevenths of 0.20 and the base contributes one eleventh of 0.80. The sum is 2.80 / 11, about 0.255. The second wavelength stays at 0.40 because the total dye concentration is unchanged.',
      0.005,
    ),
    hint: 'Weight each pure-form absorbance by its fraction of the eleven molecules. The acid form is now the more abundant one.',
  },
  calibration: {
    title: 'Calibrate inside the sample with standard additions',
    paragraphs: [
      'A sensor responds differently in a salty sample than in the pure water used to prepare its standards. The surrounding material is called the sample matrix. You can estimate sensitivity in that matrix by comparing equal portions of the sample with different known additions.',
      'Take three portions of 5.00 mL each. Bring each to a final volume of 10.00 mL. Add enough standard to give extra concentrations of zero, 2.00 and 4.00 mg/L in the final mixtures. The diluted unknown contributes the same concentration to all three.',
      'After blank correction the signals are 12, 20 and 28 units. Each extra 2.00 mg/L adds eight units. The slope is therefore four signal units per mg/L. The straight line supports a constant sensitivity across this small range.',
      'The zero-addition signal of 12 units corresponds to 12 / 4 = 3.00 mg/L in the diluted portion. The original sample was diluted by a factor of two, so the original concentration is 6.00 mg/L.',
      'The method relies on the addition and the original analyte giving the same response. An uncorrected background signal would be counted as analyte. A plot against added concentration can reveal curvature, and an independent blank can help separate background from the original signal.',
    ],
    question: number(
      'A second sample uses the same portions, final volumes and additions. Corrected signals are 9, 15 and 21 units. What was its original concentration in mg/L?',
      6,
      'mg/L',
      'The slope is (21 − 9) / 4 = 3 signal units per mg/L. The diluted concentration is 9 / 3 = 3 mg/L. Undo the twofold dilution to get 6 mg/L. The samples have the same concentration but different sensitivities.',
    ),
    hint: 'Estimate the slope from the change in signal per known addition. Divide the first signal by that slope and reverse the dilution.',
  },
  vibration: {
    title: 'Use an overtone to test the spring approximation',
    paragraphs: [
      'A strong infrared band lies at 1,700 cm⁻¹. A weaker feature appears near 3,350 cm⁻¹. One possibility is that both features belong to the same vibration. Compare the spacing of its energy levels to test the idea.',
      'An ideal harmonic oscillator has equally spaced levels. In the simplest absorption model, the molecule moves up one level at a time. A transition from the ground state to the first excited state gives the fundamental band.',
      'A real bond becomes easier to stretch as the atoms move further apart. The higher levels can be closer together than the lower ones. This departure from the harmonic model is called anharmonicity. A transition directly from the ground state to the second excited state can then appear as a weak first overtone.',
      'For the proposed assignment, the first energy spacing corresponds to 1,700 cm⁻¹. The gap between the first and second excited states corresponds to 3,350 − 1,700 = 1,650 cm⁻¹. The second spacing is smaller by 50 cm⁻¹.',
      'The weak band lies below twice the fundamental, as this model predicts. A different vibration or a combination of two vibrations could also fall nearby. Check whether substituting a heavier isotope shifts both bands consistently before accepting the assignment.',
    ],
    question: choice(
      'A second sample has a fundamental at 1,200 cm⁻¹. Which candidate first overtone is consistent with a second spacing 30 cm⁻¹ smaller than the first?',
      '2,370 cm⁻¹',
      '2,400 cm⁻¹',
      '2,430 cm⁻¹',
      'The second spacing is 1,200 − 30 = 1,170 cm⁻¹. Add both spacings to obtain 2,370 cm⁻¹. The value 2,400 cm⁻¹ would correspond to equal spacings.',
    ),
    hint: 'Add the ground-to-first spacing and the first-to-second spacing. Only the second spacing is reduced.',
  },
  noise: {
    title: 'Account for photon noise after background subtraction',
    paragraphs: [
      'A detector counts 1,000 photons with a sample present and 400 photons in a separate background exposure. Both exposures last the same time. The estimated signal is 600 counts. How uncertain is that difference?',
      'For independent photon arrivals at a constant rate, a Poisson model gives a count variance equal to the expected count. Use the observed counts as estimates of the two means. The standard deviation is then approximately the square root of each count.',
      'When independent measurements are subtracted, their variances add. A random upward fluctuation in the background pushes the estimated signal down. The size of that fluctuation still contributes to uncertainty.',
      'The estimated variance is 1,000 + 400 = 1,400 counts squared. Its square root is about 37.4 counts. The signal-to-noise ratio is 600 / 37.4, or about 16. Taking the square root of the net signal alone would underestimate the noise.',
      'If both exposure times double at the same rates, the net signal doubles and the standard deviation grows by a factor of √2. The ratio improves by √2. This prediction assumes steady illumination and negligible detector noise, drift and saturation.',
    ],
    question: number(
      'Two independent equal exposures give 900 counts with the sample and 100 background counts. What is the estimated signal-to-noise ratio after subtraction?',
      25.3,
      '',
      'The net signal is 900 − 100 = 800 counts. The variance estimate is 900 + 100 = 1,000 counts squared. Dividing 800 by √1,000 gives about 25.3.',
      0.1,
    ),
    hint: 'Subtract the expected background from the signal. Add the count variances before taking the square root for the denominator.',
  },
} satisfies Record<string, FurtherStudy>
