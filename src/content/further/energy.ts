import { sample } from '../../labs/model.ts'
import { number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const freeEnergy = (temperature: number) => -36 + 0.12 * temperature

export const further = {
  heat: {
    title: 'Include the heat absorbed by the measuring vessel',
    paragraphs: [
      'A calorimeter measures heat transfer through a temperature change. The container and the temperature probe can absorb energy along with the liquid. Ignoring them can bias an estimate of the specific heat of a sample.',
      'Consider an insulated model containing 100 g of water at 20 °C. The vessel and probe are initially at the same temperature. Together they have a heat capacity of 22 J/K. The water has a specific heat of 4.18 J/(g·K), so its heat capacity is 418 J/K.',
      'An initially hot 100 g solid starts at 80 °C. The final equilibrium temperature is 25 °C. The water and vessel together gain (418 + 22) × 5 = 2,200 J. With no energy crossing the outer boundary, the solid must lose that same amount.',
      'The solid cools by 55 K. Its specific heat is therefore 2,200 / (100 × 55) = 0.400 J/(g·K). Check the signs in the balance. The solid has a negative temperature change, while the water and vessel have positive changes.',
      'If you counted the water alone, you would infer 2,090 J and a specific heat of 0.380 J/(g·K). Both calculations use the same thermometer reading. The difference arises from which parts of the apparatus you included in the energy inventory.',
    ],
    question: number(
      'With the same water and vessel, a 50.0 g sample starts at 90 °C and the final temperature is 24 °C. The water and vessel again start at 20 °C. Estimate the sample’s specific heat.',
      0.533,
      'J/(g·K)',
      'The water and vessel gain 440 × 4 = 1,760 J. The sample cools by 66 K. Divide 1,760 by 50.0 × 66 to obtain about 0.533 J/(g·K). The smaller sample must be considered when interpreting the temperature changes.',
      0.002,
    ),
    hint: 'First find the energy gained by the combined water and vessel. Use the sample’s own temperature change in the second calculation.',
  },
  'first-law': {
    title: 'Compare two paths between the same gas states',
    paragraphs: [
      'An ideal gas can expand to twice its original volume while returning to its original temperature. Consider one mole at 300 K. The final internal energy equals the initial one because the internal energy of an ideal gas depends only on temperature at fixed composition.',
      'For one path, imagine an insulated container with a partition. The gas starts on one side and the other side is empty. Removing the partition lets the gas expand into a vacuum. There is no external pressure to push against and no heat crosses the boundary. Both transfers are zero.',
      'For another path, move a piston very slowly while keeping the gas at 300 K. The external pressure closely follows the gas pressure. At volume V, that pressure is nRT / V. Each small outward displacement transfers energy to the surroundings.',
      'Add the contributions over the volume change. Integrating one over volume gives the natural logarithm of the final volume divided by the initial volume. The work on the gas is −nRT ln 2, about −1.73 kJ. The surroundings receive that much work.',
      'The gas must absorb 1.73 kJ as heat to keep its internal energy fixed on the second path. Both paths join the same states. The first requires no transfer, while the second converts energy received as heat into work during the expansion.',
    ],
    question: number(
      'Reverse the slow path. Compress one mole at 300 K from 20 L to 10 L. Using R = 8.314 J/(mol·K), how much work is done on the gas in kilojoules?',
      1.73,
      'kJ',
      'The volume ratio is 10 / 20 = 0.5. The work on the gas is −8.314 × 300 × ln 0.5 ≈ +1,729 J, or +1.73 kJ. The gas must release the same amount as heat to stay at 300 K.',
      0.01,
    ),
    hint: 'For slow isothermal compression, use the natural logarithm of the initial volume divided by the final volume. Convert joules to kilojoules at the end.',
  },
  enthalpy: {
    title: 'Follow the energy of an ion from a crystal into water',
    paragraphs: [
      'Dissolving an ionic crystal requires energy to separate ions that attract one another. Water molecules can then surround the ions and lower their energy. The temperature change depends on the balance between these contributions.',
      'Use a hypothetical salt containing one positive ion and one negative ion per formula unit. Imagine separating one mole of crystal into isolated gaseous ions. This reference step costs 680 kJ. The positive sign means that the system receives energy.',
      'Now place the ions in water. In this model the hydration enthalpy of the positive ion is −400 kJ/mol and that of the negative ion is −250 kJ/mol. Each value describes the change from isolated gaseous ions to dissolved ions at the chosen reference conditions.',
      'Adding the three steps gives 680 − 400 − 250 = +30 kJ/mol. At constant pressure, dissolving 0.10 mol would absorb about 3 kJ if the enthalpy per mole stayed constant. The surroundings would cool in a thermally isolated container.',
      'The gaseous ions are a convenient intermediate in the calculation. The actual solution process need not pass through that state. Hess’s law allows this path because the initial and final states determine the enthalpy change. Solubility also depends on entropy and composition.',
    ],
    question: number(
      'A second model salt has the same lattice separation cost and positive-ion contribution. Its negative-ion hydration enthalpy is −320 kJ/mol. Find the signed enthalpy of solution.',
      -40,
      'kJ/mol',
      'Add 680 − 400 − 320 to obtain −40 kJ/mol. The hydration steps now release more energy than the lattice separation requires. In this model the solution process releases heat at constant pressure.',
    ),
    hint: 'Start from the energy cost of separating the lattice. Add each hydration contribution with its sign.',
  },
  entropy: {
    title: 'Count the extra space available when two gases mix',
    paragraphs: [
      'Two equal compartments contain different ideal gases at the same temperature and pressure. Each contains one mole. Remove the partition. Each gas can now explore the entire volume. No temperature difference is needed for mixing.',
      'Imagine recording the compartment occupied by every molecule. Before mixing, each molecule has one allowed side. After mixing, each has two. For N molecules the number of possible assignments grows by a factor of two raised to the power N.',
      'The entropy increase for one gas is the Boltzmann constant times the natural logarithm of that factor. The logarithm gives N times ln 2. For one mole, the number of molecules times the Boltzmann constant equals the gas constant R. Each gas therefore contributes R ln 2.',
      'The two contributions add to 2 × 8.314 × ln 2 ≈ 11.53 J/K. The calculation assumes that each gas can be distinguished by species. The initial sides carry information about which species was where. Mixing removes that constraint.',
      'If both compartments contain the same pure gas at the same temperature and pressure, there is no macroscopic mixing entropy change. Counting an invisible label for the side of origin would introduce a distinction that the gas composition does not contain.',
    ],
    question: number(
      'Start with two moles of each of two distinct ideal gases in equal compartments at the same pressure and temperature. What is the entropy increase on mixing? Use R = 8.314 J/(mol·K).',
      23.05,
      'J/K',
      'Each gas now contributes 2R ln 2 because twice as many molecules gain access to twice the volume. The sum is 4 × 8.314 × ln 2 ≈ 23.05 J/K. Doubling both amounts doubles the entropy change.',
      0.02,
    ),
    hint: 'Each mole contributes the gas constant multiplied by the natural logarithm of two. Count all the moles of both gases.',
  },
  gibbs: {
    title: 'Find a temperature where the preferred direction changes',
    paragraphs: [
      'Suppose two solid forms of a material differ in how their particles are arranged. The change from form A to form B releases heat and produces a more ordered structure. Which form is favoured as the temperature rises?',
      'At a fixed pressure let the change in molar enthalpy be −36.0 kJ/mol and the entropy change be −120 J/(mol·K). Treat both as constant over the displayed temperature range. Convert the entropy to −0.120 kJ/(mol·K) before multiplying by temperature.',
      'At 250 K the change in Gibbs energy is −36.0 + 0.120 × 250 = −6.0 kJ/mol. Form B has the lower Gibbs energy. At 350 K the same expression gives +6.0 kJ/mol, so form A has the lower value.',
      'The crossover occurs when the two terms balance. Dividing 36.0 by 0.120 gives 300 K. The two forms have equal molar Gibbs energies there. The graph slopes upward because the change in entropy for the forward conversion is negative.',
      'Read the sign on each side of the crossing. It predicts a preference at the stated pressure. A real sample could still remain in the higher-energy form for a long time if the conversion requires a substantial rearrangement.',
    ],
    chart: {
      x: 'Temperature (K)',
      y: 'Gibbs energy change (kJ/mol)',
      series: [sample('Form A to form B', 240, 360, freeEnergy, 60)],
      mark: [300, 0],
      zero: true,
    },
    question: number(
      'At 320 K, what is the signed molar Gibbs energy change for converting A to B in this model?',
      2.4,
      'kJ/mol',
      'Substituting gives −36.0 + 0.120 × 320 = +2.4 kJ/mol. The positive value means form A is preferred at this temperature. The reverse conversion would have a negative change of the same magnitude.',
      0.01,
    ),
    hint: 'Use the entropy change in kilojoules per mole per kelvin. Subtracting a negative temperature term adds to the enthalpy change.',
  },
  'phase-energy': {
    title: 'How much heat can a gram of steam release?',
    paragraphs: [
      'A heat exchanger receives water vapour at its normal boiling point and delivers liquid water at 20 °C. Where does the energy go? Split the calculation at the phase boundary. The first transfer changes the phase and the second changes the temperature.',
      'Use 2,256 J/g for the latent heat of vaporisation at 100 °C and 4.18 J/(g·K) for liquid water over the interval. In the model the vapour condenses completely at 100 °C under constant pressure. Each gram releases 2,256 J during condensation.',
      'The liquid then cools by 80 K. Each gram releases another 4.18 × 80 = 334.4 J. The two stages together deliver about 2,590 J per gram. The larger contribution comes from the change of phase.',
      'A stream of 5.00 g would therefore release about 12.95 kJ. A model that used only the temperature change of the liquid would predict 1.67 kJ. Both calculations start and finish at the same temperatures. Only one includes the initial state of the water.',
      'Use the signs consistently. The water loses energy and the exchanger receives it. The numbers above give the amount received if all of the released heat reaches the exchanger. Real losses would reduce the delivered amount.',
    ],
    question: number(
      'In the same model, 2.00 g of vapour condenses at 100 °C and the liquid cools only to 80 °C. How many kilojoules reach an ideal exchanger?',
      4.68,
      'kJ',
      'The heat delivered is 2.00 × (2,256 + 4.18 × 20) = 4,679.2 J, about 4.68 kJ. Only the cooling term changes with the final liquid temperature. Complete condensation still contributes 4,512 J.',
      0.01,
    ),
    hint: 'Add the latent heat and the cooling contribution for one gram. Multiply by two and divide by one thousand.',
  },
} satisfies Record<string, FurtherStudy>
