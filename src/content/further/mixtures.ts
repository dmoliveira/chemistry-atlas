import { sample } from '../../labs/model.ts'
import { number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const rmsSpeed = (temperature: number, mass: number) => Math.sqrt((3 * 8.314 * temperature) / mass)

export const further = {
  pressure: {
    title: 'Connect the pressure on a wall to the speed of molecules',
    paragraphs: [
      'A gas exerts pressure even when the centre of the gas is at rest. Molecules move in many directions. Their average velocity can be zero while their average squared speed is positive. A collision with a wall depends on the velocity component perpendicular to that wall.',
      'Imagine a molecule bouncing elastically between opposite faces of a box. Its perpendicular velocity reverses, so the wall receives twice the incoming perpendicular momentum. A faster molecule also hits the wall more often. Both effects contribute a factor of speed to the force.',
      'For an ideal gas with no preferred direction, the mean squared speed is shared equally among three perpendicular components. The pressure equals one third of the mass density times the mean squared speed. The square root of that mean is the root mean square speed.',
      'For nitrogen at 300 K, use molar mass 0.0280 kg/mol and the gas constant 8.314 J/(mol·K). The mean squared speed is 3 × 8.314 × 300 / 0.0280. Taking its square root gives about 517 metres per second.',
      'Compare the curves for nitrogen and helium at the same temperature. The smaller mass gives helium a higher speed. Both gases have the same mean translational kinetic energy per particle in this model. A larger speed compensates for a smaller mass.',
    ],
    chart: {
      x: 'Temperature (K)',
      y: 'Root mean square speed (m/s)',
      series: [
        sample('Nitrogen', 100, 700, (t) => rmsSpeed(t, 0.028), 60),
        sample('Helium', 100, 700, (t) => rmsSpeed(t, 0.004), 60),
      ],
      mark: [300, rmsSpeed(300, 0.028)],
      zero: true,
    },
    question: number(
      'Warm the nitrogen from 300 to 675 K. If the original root mean square speed was 517 m/s, estimate the new speed in metres per second.',
      775.5,
      'm/s',
      'The temperature ratio is 675 / 300 = 2.25. Speed scales with the square root of that ratio, which is 1.5. Multiplying 517 by 1.5 gives about 776 m/s. At fixed volume and amount the pressure would increase by a factor of 2.25.',
      1,
    ),
    hint: 'Take the square root of the temperature ratio before multiplying by the original speed.',
  },
  'ideal-gas': {
    title: 'Identify a gas from a mass and a volume',
    paragraphs: [
      'A sensor gives the pressure and temperature of a gas. A balance supplies the mass held in a container of known volume. Together these observations can estimate the mass of one mole and narrow the list of possible gases.',
      'Start from PV = nRT. Replace the amount n by the mass divided by molar mass. Divide through by the volume. The result relates pressure to density, temperature and molar mass. Solving for molar mass gives density times RT divided by pressure.',
      'Suppose 2.00 L of dry gas weigh 3.60 g at 300 K and absolute pressure 100 kPa. Its density is 1.80 g/L. Using R = 8.314 kPa·L/(mol·K), the molar mass is 1.80 × 8.314 × 300 / 100 ≈ 44.9 g/mol.',
      'The units make a useful audit. Grams per litre multiplied by kilopascal litres per mole gives grams times kilopascals per mole. Dividing by pressure leaves grams per mole. A missing volume conversion would show up here.',
      'A mass near 44 g/mol is consistent with carbon dioxide, but a mixture could have a similar mean molar mass. Check the composition with a second measurement. Also check the pressure range before applying the ideal model to a dense gas.',
    ],
    question: number(
      'A second gas has density 1.12 g/L at 300 K and absolute pressure 100 kPa. Use R = 8.314 kPa·L/(mol·K). Estimate its molar mass.',
      27.94,
      'g/mol',
      'The molar mass is 1.12 × 8.314 × 300 / 100 ≈ 27.94 g/mol. That is close to the molar mass of nitrogen. Carbon monoxide also has a similar molar mass, so the density result alone cannot distinguish the two.',
      0.05,
    ),
    hint: 'Calculate the volume of one mole at this pressure and temperature. Multiply it by the mass per litre.',
  },
  partial: {
    title: 'Correct a gas measurement for water vapour',
    paragraphs: [
      'A gas collected above liquid water contains water vapour as well as the gas of interest. A pressure sensor measures the sum. If the vapour is in equilibrium with the water, its partial pressure is the saturation pressure at the measured temperature.',
      'Imagine a 0.500 L sample at 25 °C and a total pressure of 101.3 kPa. The saturated water vapour contributes about 3.17 kPa. Assume the other gas is inert, with negligible dissolution in the water. The dry gas contributes 101.3 − 3.17 = 98.13 kPa.',
      'Use the full volume because both gases occupy the same container. The temperature is 298.15 K. The amount of dry gas is 98.13 × 0.500 / (8.314 × 298.15), or about 0.0198 mol. The water contribution is about 0.00064 mol.',
      'The dry gas fraction is 98.13 / 101.3 ≈ 0.969. Using the total pressure in the calculation would give about 0.0204 mol. The difference is just the amount of water vapour that was counted with the other gas.',
      'A correction using saturation pressure assumes the air has had time to reach equilibrium. If the mixture is only half saturated, the water correction is half as large. A humidity measurement can help test that assumption.',
    ],
    question: number(
      'A second sample occupies 250 mL at 20 °C and 100 kPa. Saturated water contributes 2.34 kPa. Using R = 8.314 kPa·L/(mol·K), how many millimoles of dry gas are present?',
      10.02,
      'mmol',
      'The dry pressure is 97.66 kPa. Use 0.250 L and 293.15 K. The amount is 97.66 × 0.250 / (8.314 × 293.15) ≈ 0.01002 mol. Multiply by a thousand to report 10.02 mmol.',
      0.02,
    ),
    hint: 'Subtract the vapour pressure first. Use litres and kelvin, then convert the result from moles to millimoles.',
  },
  molarity: {
    title: 'Why does a doubly charged ion count four times in ionic strength?',
    paragraphs: [
      'Two solutions can contain the same total concentration of ions while producing different electrical environments for a dissolved molecule. The charge on each ion matters. Ionic strength is one way to summarise the concentrations and charge magnitudes together.',
      'For each dissolved ion, multiply its molar concentration by the square of its charge number. Add the contributions and divide by two. A charge of +2 or −2 gives a factor of four. The sign matters when checking neutrality, but both signs add to ionic strength.',
      'Consider a solution with 0.030 M calcium chloride and 0.050 M sodium chloride. Assume complete dissociation and no other ions. The calcium and sodium concentrations are 0.030 and 0.050 M. The chloride concentration is 2 × 0.030 + 0.050 = 0.110 M.',
      'Check neutrality first. The positive charge concentration is 2 × 0.030 + 0.050 = 0.110 M in moles of elementary charges per litre. The chloride supplies the same magnitude of negative charge. For ionic strength, the calculation is half of 4 × 0.030 + 0.050 + 0.110, giving 0.140 M.',
      'The total concentration of ions is 0.190 M. That count would treat a doubly charged ion like any other. Ionic strength enters models of the way surrounding ions modify chemical activity. Estimating conductivity also requires information about how readily each ion moves.',
    ],
    question: number(
      'A solution contains 0.050 M calcium chloride only. Assume complete dissociation. Find its ionic strength on the molar concentration scale.',
      0.15,
      'mol/L',
      'The calcium ions contribute 4 × 0.050 = 0.200 M before the factor of one half. The chloride concentration is 0.100 M. Halving the sum of 0.300 gives 0.150 mol/L. A 0.150 M sodium chloride solution would have the same ionic strength in this model.',
      0.001,
    ),
    hint: 'Each formula unit supplies one ion of charge +2 and two ions of charge −1. Square the charge before multiplying by concentration.',
  },
  dilution: {
    title: 'Detect a trace of the previous sample in a liquid line',
    paragraphs: [
      'A liquid-handling model gives a higher concentration than the dilution calculation predicts. One possible cause is carryover. If some of the previous sample remains in a channel, that liquid contributes both volume and solute to the next measurement.',
      'Consider a final volume of 10.00 mL. A transfer supplies 1.00 mL of a 20.0 mM stock. The model also retains 0.050 mL from a previous 100 mM sample. The remaining volume is pure solvent. Assume that these volumes add and the solute is the same in both samples.',
      'A concentration of one millimole per litre is one micromole per millilitre. The intended transfer supplies 20.0 µmol. The retained liquid supplies 0.050 × 100 = 5.00 µmol. Divide the total of 25.0 µmol by 10.00 mL to obtain 2.50 mM.',
      'The ideal reading without carryover would be 2.00 mM. The difference is 0.50 mM, one quarter of the intended reading. A small volume can matter when it carries a much higher concentration than the new sample.',
      'A useful diagnostic is a blank after a high reading. The same retained amount in 10.00 mL of final liquid would give 0.50 mM even without a new stock transfer. Comparing blanks after different preceding concentrations helps distinguish carryover from a constant sensor offset.',
    ],
    question: number(
      'Repeat the model with the same new stock and final volume. The retained volume is 0.050 mL, but the preceding sample contained 40.0 mM. What concentration do you expect?',
      2.2,
      'mM',
      'The retained liquid adds 0.050 × 40.0 = 2.00 µmol to the 20.0 µmol from the stock. The final concentration is 22.0 / 10.00 = 2.20 mM. The smaller excess reflects the concentration of the previous sample.',
      0.01,
    ),
    hint: 'The new sample still contributes 20.0 micromoles. Recalculate just the retained amount and add it before dividing.',
  },
  solubility: {
    title: 'Count dissolved particles from a freezing point',
    paragraphs: [
      'A solution can freeze below the freezing point of the pure solvent. In a dilute model the size of the change depends on how many dissolved particles are present. One dissolved sugar molecule contributes one particle. A salt can supply several ions.',
      'Use molality, the amount of solute per kilogram of solvent. For water, the freezing point depression is approximately 1.86 K for each mole of dissolved particles per kilogram of water. A solution containing 0.100 mol of glucose per kilogram of water gives a depression of about 0.186 K.',
      'For the same molality of sodium chloride, complete dissociation would supply twice as many particles. The ideal depression is 0.372 K. This factor of two is the ideal van ’t Hoff factor for the salt. It compares the effective particle concentration with the concentration of formula units added.',
      'A measured depression of 0.335 K would give an apparent factor of 0.335 / 0.186 ≈ 1.80. This lower value can reflect interactions among ions. It does not establish that exactly one fifth of the formula units remained intact.',
      'The size of a temperature change is the same in kelvin and degrees Celsius. In this example the glucose solution would begin to freeze near −0.186 °C if the pure water reference were 0 °C. The equation applies to a dilute solution at the onset of freezing.',
    ],
    question: number(
      'In the ideal model, 0.0500 mol of calcium chloride dissolves in 1.000 kg of water. It supplies three ions per formula unit. Find the freezing point depression using 1.86 K for each mole of particles per kilogram of water.',
      0.279,
      'K',
      'The amount of dissolved particles is 3 × 0.0500 = 0.150 mol per kilogram of water. The depression is 1.86 × 0.150 = 0.279 K. This is a positive size of a decrease. The freezing temperature itself would be about −0.279 °C on the stated scale.',
      0.001,
    ),
    hint: 'Multiply the formula-unit molality by three. Then use the proportionality constant for water.',
  },
} satisfies Record<string, FurtherStudy>
