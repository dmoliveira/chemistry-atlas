import { sample } from '../../labs/model.ts'
import { number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

// NIST Antoine coefficients for water from 273 to 303 K. Convert bar to kPa.
const saturation = (celsius: number) => 100 * 10 ** (5.40221 - 1838.675 / (celsius + 273.15 - 31.737))

export const further = {
  particles: {
    title: 'Predict when a window will fog',
    paragraphs: [
      'A window can fog on the inside even while the rest of the room looks clear. To predict where the first droplets will appear, compare the water vapour in the air with the amount that could coexist with liquid water at the temperature of the glass.',
      'Gas molecules strike a surface. The part of the pressure due to the water molecules alone is their partial pressure. At a given temperature there is a particular water vapour pressure at which evaporation and condensation balance. This is the saturation pressure. It rises with temperature because more molecules can escape from the liquid.',
      'Imagine air at 20 °C with a water vapour partial pressure of 1.40 kPa. The saturation pressure at that temperature is about 2.34 kPa. Relative humidity is the actual pressure divided by the saturation pressure, expressed as a percentage. Here that gives 100 × 1.40 / 2.34, or about 60%.',
      'Cool the air next to the glass at constant total pressure and with the same composition until condensation starts. Its water vapour pressure stays at 1.40 kPa. The saturation pressure falls to that value near 12 °C. This temperature is the dew point. A colder patch of glass favours condensation, so water collects there first.',
      'Move along the saturation curve and compare the reading with the horizontal line. The crossing predicts the onset of condensation. For temperatures below the crossing, use the saturation curve to estimate how much water vapour can remain in equilibrium with the liquid.',
    ],
    chart: {
      x: 'Temperature (°C)',
      y: 'Water vapour pressure (kPa)',
      series: [
        sample('Saturation pressure', 0, 29, saturation, 58),
        sample('Initial vapour pressure', 0, 29, () => 1.4, 58),
      ],
      mark: [12, saturation(12)],
      zero: true,
    },
    question: number(
      'A second room is also at 20 °C. Its water vapour pressure is 1.20 kPa. Use 2.34 kPa for the saturation pressure. What is the relative humidity as a percentage?',
      51.3,
      '%',
      'The fraction is 1.20 / 2.34 ≈ 0.513, giving 51.3%. At 10 °C the saturation pressure is about 1.23 kPa. A window at that temperature is just above the second room’s dew point, while the first room’s air would already favour condensation there.',
      0.1,
    ),
    hint: 'Compare the two pressures at the same temperature. Multiply the fraction by one hundred to express it as a percentage.',
  },
  substances: {
    title: 'Follow a dye across a boundary between liquids',
    paragraphs: [
      'A coloured molecule can dissolve in both water and a second liquid that forms a separate layer. In a model of a dye sensor, the two layers have different colours because they contain different concentrations of the same molecule. A useful question is how much of the dye sits in each layer.',
      'Suppose the dye keeps its chemical identity and the two liquids come to equilibrium at a fixed temperature. For this dilute model the concentration in the second layer is four times the concentration in water. This ratio of concentrations is called a partition coefficient. The ratio compares equal volumes of the two phases.',
      'Start with 13 µmol of dye, 9 mL of water and 1 mL of the second liquid. Call the water concentration c in micromoles per millilitre. The water then contains 9c micromoles. The second liquid contains 1 × 4c, or 4c micromoles. The inventory equation is 9c + 4c = 13.',
      'Solving gives c = 1. The water holds 9 µmol and the second layer holds 4 µmol. A small, strongly coloured layer can contain less of the dye than a large, faint layer. To infer amounts from an image, you need the volume of each region as well as a way to estimate its concentration.',
      'The same argument explains how a change in volume affects the reading. If the second liquid occupied 3 mL, its inventory would be 12c. The total would now be 21c. The concentration in each layer falls for the same total dye amount, even though the second layer takes a larger share.',
    ],
    question: number(
      'A test uses 9 mL of water, 2 mL of the second liquid and 17 µmol of dye. With the same partition coefficient, how many micromoles end up in the second liquid?',
      8,
      'µmol',
      'The two inventories are 9c and 2 × 4c = 8c. Together they make 17c, so c is one micromole per millilitre. The second liquid holds 8 µmol. The two amounts add to 17 µmol and the two concentrations still have a ratio of four.',
    ),
    hint: 'Multiply each concentration by the volume of its own layer. The second layer now occupies twice the volume in the first example.',
  },
  units: {
    title: 'Convert parts per million without losing the mass basis',
    paragraphs: [
      'A materials database reports 18 parts per million of a dissolved impurity. A sensor reports 18 milligrams per litre. Can you merge the two records? The first step is to ask what the million parts refer to.',
      'On a mass basis, one part per million means one unit of impurity mass per million units of sample mass. A kilogram contains one million milligrams, so one part per million by mass is one milligram per kilogram of the whole sample. The same fraction would be one microgram per gram.',
      'Take one litre of a liquid with density 1.20 kg/L. That litre has a mass of 1.20 kg. At 18 mg/kg it contains 18 × 1.20 = 21.6 mg of impurity. The sensor should therefore report 21.6 mg/L. The density converts the mass of sample in the denominator into a volume.',
      'Try reversing the calculation. If a sensor reads 18 mg/L for that liquid, each litre carries 18 mg in 1.20 kg. Dividing gives 15 mg/kg. The matching numbers on the original labels describe two different compositions.',
      'A useful test for a conversion routine uses two samples with different densities and the same mass fraction. A shortcut that copies the number happens to work at 1 kg/L. A second sample at 0.80 kg/L makes the missing multiplication visible.',
    ],
    question: number(
      'An oil contains 25 parts per million of an additive by mass. The oil sample has density 0.80 kg/L. What concentration should a volume-based sensor report in milligrams per litre?',
      20,
      'mg/L',
      'One litre weighs 0.80 kg. Multiplying 25 mg/kg by 0.80 kg/L gives 20 mg/L. A denser liquid would contain more additive per litre at the same mass fraction. Keep the density and its measurement temperature with the conversion.',
    ),
    hint: 'Write the mass fraction as 25 mg/kg. Multiply by kilograms of sample per litre so that kilograms cancel.',
  },
  uncertainty: {
    title: 'How much does repeating a measurement help?',
    paragraphs: [
      'A balance gives three readings for the same object. They are 9.80, 10.00 and 10.20 g. The mean is 10.00 g. A second group wants to know whether taking more readings could make its estimate of the mean more precise.',
      'First estimate the spread of individual readings. The deviations from the mean are −0.20, zero and +0.20 g. Squaring and adding gives 0.0800 g². For a sample of three readings, divide by two to estimate the variance. Only two deviations can vary freely because the three must sum to zero.',
      'The square root of 0.0400 g² gives a sample standard deviation of 0.20 g. If the errors are independent and have the same spread, the estimated standard error of the mean is the sample standard deviation divided by the square root of the number of readings. For this group it is about 0.115 g.',
      'Why the square root? Adding three independent readings adds their variances. Dividing the sum by three to form the mean divides that variance by nine. The variance of the mean is therefore one third of the variance of a single reading. Taking square roots gives the rule above.',
      'A scale that reads 0.50 g too high every time shifts the entire average by 0.50 g. Repeating the reading does little to expose a shared offset. A standard with known mass tests that possibility. The standard error describes the variability of an average under repeated sampling.',
    ],
    question: number(
      'A new set of 16 independent readings has a sample standard deviation of 0.24 g. Estimate the standard error of its mean.',
      0.06,
      'g',
      'The square root of sixteen is four. Divide 0.24 g by four to get 0.06 g. To halve this estimate again at the same spread, take four times as many independent readings. The estimated spread of individual readings would still be 0.24 g.',
      0.001,
    ),
    hint: 'The question concerns the average of the readings. Divide the individual spread by the square root of the sample size.',
  },
  density: {
    title: 'Weigh an irregular component under water',
    paragraphs: [
      'A small ceramic part has a curved surface and a hole through the middle. Multiplying its longest dimensions estimates the volume of a box around it. An immersion measurement gives a way to estimate how much space the part actually occupies.',
      'A submerged object experiences an upward force equal to the weight of the liquid it displaces. A suspended object therefore pulls down on the balance less strongly in a liquid than in air. Treat the air effect and the suspension as negligible in this example. Express both readings in grams of equivalent mass.',
      'The balance reads 26.00 g in air and 16.03 g with the whole part immersed. The difference is 9.97 g. This is the mass of liquid displaced. If the water has density 0.997 g/cm³, the displaced volume is 9.97 / 0.997 = 10.00 cm³.',
      'Divide the mass of the dry part by that volume to get 26.00 / 10.00 = 2.60 g/cm³. The liquid occupies the open hole, so the hole adds nothing to the displaced volume. Any sealed void inside the part would displace liquid and reduce this estimate of the overall density.',
      'An air bubble stuck to the outside adds displaced volume with very little mass. The apparent mass falls even further, making the calculated density too low. A second measurement after the bubble has gone should give a smaller volume and a larger density.',
    ],
    question: number(
      'The same 26.00 g part is fully immersed in a second liquid with density 0.80 g/cm³. Assume its volume is still 10.00 cm³. What apparent mass should the balance show?',
      18,
      'g',
      'The part displaces 10.00 × 0.80 = 8.00 g of liquid. Subtracting from 26.00 g leaves 18.00 g. The less dense liquid gives a smaller buoyant force, so the apparent mass is higher than the water reading.',
      0.01,
    ),
    hint: 'First find the mass of the displaced liquid. The apparent mass is the original reading reduced by that amount.',
  },
  moles: {
    title: 'Count water molecules in a crystal',
    paragraphs: [
      'Some crystals contain water as part of their structure. A hydrate is a crystalline compound with water in a definite proportion. The dot in a formula such as CuSO₄·5H₂O links one formula unit of copper sulfate to five water molecules. It is useful to know how much of a sample’s mass belongs to that water.',
      'Imagine a virtual sample with a mass of 2.49685 g. A model removes only the water, leaving 1.59610 g of anhydrous copper sulfate. Anhydrous means without the water of crystallisation. The difference, 0.90075 g, is the mass of water that left.',
      'Use 159.61 g/mol for the salt and 18.015 g/mol for water. The residue represents 1.59610 / 159.61 = 0.01000 mol of salt. The water represents 0.90075 / 18.015 = 0.05000 mol. Dividing the second amount by the first gives five water molecules per formula unit.',
      'Check the proposed formula by going in the opposite direction. One mole of the hydrate contains 159.61 g of salt and 5 × 18.015 = 90.075 g of water. Together these weigh 249.685 g. One hundredth of that mass reproduces the initial reading.',
      'A small mass error can change the inferred ratio. If some water remains in the residue, the calculation assigns too much mass to salt and too little to water. Both errors push the estimated number of water molecules down. A mixture of hydrates could also produce a non-integer average.',
    ],
    question: number(
      'A different model crystal contains 0.0200 mol of salt and loses 1.0809 g of water. Use 18.015 g/mol for water. How many water molecules correspond to one formula unit of salt?',
      3,
      'water molecules',
      'Dividing 1.0809 g by 18.015 g/mol gives 0.0600 mol of water. The ratio 0.0600 / 0.0200 equals three. Both quantities count groups of the same size, so the ratio in moles is also the ratio of individual entities.',
    ),
    hint: 'Convert the lost mass to moles of water, then divide that amount by the moles of salt.',
  },
} satisfies Record<string, FurtherStudy>
