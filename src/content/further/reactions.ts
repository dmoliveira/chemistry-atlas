import { sample } from '../../labs/model.ts'
import { choice, number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const silver = 5
const chloride = (volume: number) => 0.1 * volume

export const further = {
  formulas: {
    title: 'Recover a formula from the products of combustion',
    paragraphs: [
      'An analyser reports the mass of carbon dioxide and water formed when a sample burns completely. The unknown contains only carbon, hydrogen and oxygen. How could the two product readings reveal the simplest atom ratio in the original substance?',
      'Consider a 3.00 g sample giving 4.40 g of CO₂ and 1.80 g of H₂O. Use rounded molar masses of 44 and 18 g/mol for the products. All the carbon in the carbon dioxide and all the hydrogen in the water came from the sample.',
      'The carbon dioxide represents 4.40 / 44 = 0.100 mol of molecules. Each one contains a single carbon atom, so the sample supplied 0.100 mol of carbon atoms. The water represents 1.80 / 18 = 0.100 mol of molecules and twice as many moles of hydrogen atoms.',
      'The carbon accounts for 1.20 g and the hydrogen for 0.20 g, using atomic molar masses of 12 and 1 g/mol. The sample therefore contained 3.00 − 1.20 − 0.20 = 1.60 g of oxygen. At 16 g/mol that gives 0.100 mol of oxygen atoms.',
      'The amounts are in the ratio 0.100 to 0.200 to 0.100. Divide by the smallest to get CH₂O. A separate molar mass measurement would distinguish one unit from several. Counting all the oxygen in the products would include oxygen supplied by the surroundings.',
    ],
    question: choice(
      'A second 4.60 g sample gives 8.80 g of CO₂ and 5.40 g of H₂O under the same assumptions. Which empirical formula fits?',
      'C₂H₆O',
      'CH₃O',
      'C₂H₃O',
      'The carbon dioxide gives 0.200 mol of carbon. The water gives 0.600 mol of hydrogen atoms. Their masses total 3.00 g, leaving 1.60 g or 0.100 mol of oxygen. Dividing by 0.100 gives two carbon atoms, six hydrogen atoms and one oxygen atom.',
    ),
    hint: 'Count two hydrogen atoms per water molecule. Recover the oxygen mass by subtraction from the original sample.',
  },
  balancing: {
    title: 'Balance an equation by tracking a group that stays together',
    paragraphs: [
      'A formula with parentheses can simplify a balance. Consider the model equation Ca(OH)₂ + H₃PO₄ → Ca₃(PO₄)₂ + H₂O. The products are specified for this exercise. The actual phosphate species in a solution depend on conditions such as pH.',
      'Start with one unit of calcium phosphate. It contains three calcium atoms and two phosphate groups. Use three units of calcium hydroxide to supply the calcium and two units of phosphoric acid to supply the phosphate groups.',
      'The left side now contains six hydrogen atoms from the hydroxide groups and six from the acid. All twelve must enter water, so the water coefficient is six. Both sides also contain fourteen oxygen atoms. Six occur outside the phosphate groups and eight occur within them.',
      'The balanced coefficients in order are 3, 2, 1 and 6. A second way to audit the result is to make a column for each species and a row for each element. Multiply the column by its coefficient, then subtract the product total from the reactant total in each row.',
      'Tracking a group saves work when its atom count stays together on both sides. The final check should still count individual elements. If a different product contains phosphorus outside the phosphate group, the shortcut may no longer apply.',
    ],
    question: number(
      'In the model MgO + H₃PO₄ → Mg₃(PO₄)₂ + H₂O, set the magnesium phosphate coefficient to one. What coefficient must go in front of water?',
      3,
      '',
      'Three MgO units supply the magnesium and two H₃PO₄ units supply the phosphate groups. The six hydrogen atoms form three water molecules. Oxygen checks out as 3 + 8 = 8 + 3. Changing the first reactant changed how many hydrogens entered.',
    ),
    hint: 'Use two acid molecules to supply the two phosphate groups. The metal oxide supplies no hydrogen.',
  },
  ratios: {
    title: 'Use gas volumes to predict the size of a product stream',
    paragraphs: [
      'A process diagram labels each gas stream in litres. A reaction equation gives ratios in moles. When can you use the volume labels directly? In the ideal gas law, one mole occupies the same volume for every species at a common temperature and pressure.',
      'Consider a model of N₂ + 3H₂ → 2NH₃. Compare all volumes at the same temperature and pressure, with every substance in the gas phase. Assume the reaction uses all the reactants in their exact ratio and ignore equilibrium limitations.',
      'Two litres of nitrogen pair with six litres of hydrogen. The combined amount is eight litres on the chosen basis. For every one volume of nitrogen consumed, two volumes of ammonia form. The product therefore occupies four litres at the reporting conditions.',
      'The volume change reflects a change in the number of molecules. One nitrogen molecule and three hydrogen molecules become two ammonia molecules. Count the atoms to check the balance. Two nitrogen atoms and six hydrogen atoms are present on each side.',
      'An inert gas can travel through the model unchanged. Adding three litres of argon raises the inlet volume to eleven litres and the outlet to seven. The reduction is still four litres. A sensor that measures only total volume cannot identify the product without further information.',
    ],
    question: number(
      'On the same volume basis, a model receives 3 L of nitrogen, 9 L of hydrogen and 5 L of inert gas. Complete the reaction. What total gas volume leaves?',
      11,
      'L',
      'The nitrogen and hydrogen are in the required one-to-three ratio. Three litres of nitrogen give six litres of ammonia. The five litres of inert gas still contribute to the outlet. The total is 6 + 5 = 11 L.',
    ),
    hint: 'Use the nitrogen volume to calculate the ammonia volume. Carry the inert gas through separately.',
  },
  limiting: {
    title: 'Find the changeover point in a precipitation model',
    paragraphs: [
      'A virtual tank contains 25 mL of a 0.200 M silver ion solution. A second stream supplies chloride at 0.100 M. The two ions combine in equal amounts to form solid AgCl. For this calculation treat the reaction as complete and ignore the small solubility of the solid.',
      'A molarity in moles per litre has the same numerical value in millimoles per millilitre. The silver inventory is therefore 25 × 0.200 = 5.00 mmol. A 40 mL chloride input supplies 4.00 mmol. The chloride runs out first and 4.00 mmol of solid forms.',
      'The remaining silver inventory is 1.00 mmol. Assuming additive volumes, it is spread through 65 mL. This gives about 0.0154 M. The original 0.200 M reading would be misleading because both the amount of silver and the liquid volume changed.',
      'Now vary the chloride volume. At 50 mL both inventories reach 5.00 mmol. Above that point, adding extra chloride cannot create more solid without additional silver. The chloride instead becomes the species left in excess.',
      'Probe the graph on both sides of 50 mL. The amount of solid rises and then levels off. The dissolved silver falls to zero in the complete-reaction approximation. A sensitive measurement near the changeover would require an equilibrium model.',
    ],
    chart: {
      x: 'Chloride input (mL)',
      y: 'Amount (mmol)',
      series: [
        sample('Solid silver chloride', 0, 80, (v) => Math.min(silver, chloride(v)), 80),
        sample('Silver ions remaining', 0, 80, (v) => Math.max(0, silver - chloride(v)), 80),
      ],
      mark: [40, 4],
      zero: true,
    },
    question: number(
      'Keep the starting silver solution and add 60 mL of the same chloride solution. What is the concentration of excess chloride in the final 85 mL? Use the complete-reaction model.',
      0.01176,
      'mol/L',
      'The added stream contains 6.00 mmol of chloride. The silver can consume only 5.00 mmol. The remaining 1.00 mmol in 85 mL gives 1 / 85 ≈ 0.01176 mol/L. The excess changes sides when you cross the changeover point.',
      0.00005,
    ),
    hint: 'Find the excess in millimoles first. Divide by the entire final volume in millilitres to get moles per litre.',
  },
  yield: {
    title: 'Distinguish a good recovery from efficient use of atoms',
    paragraphs: [
      'A process produces calcium oxide from calcium carbonate. The ideal equation is CaCO₃ → CaO + CO₂. Suppose calcium oxide is the desired product and the carbon dioxide is a separate stream. How much of the starting mass could reach the desired product?',
      'Use rounded molar masses of 100 g/mol for calcium carbonate, 56 g/mol for calcium oxide and 44 g/mol for carbon dioxide. The masses balance. Even complete conversion and perfect collection would give just 56 g of the desired material per 100 g of input.',
      'The atom economy for this target is therefore 56%. This number follows from the equation. It describes the fraction of the ideal reactant mass assigned to the intended product. It would change if another product were chosen as the target.',
      'Suppose the process actually recovers 42 g of pure calcium oxide from 100 g of carbonate. Its yield is 42 / 56 × 100 = 75%. The product accounts for 42% of the starting mass. Multiplying the atom economy fraction by the yield fraction gives the same result.',
      'The difference between 56 g and 42 g calls for a process investigation. How much starting material remained? How much product escaped collection? The ideal 44 g in the other stream follows from the stoichiometry. Recovering lost product cannot remove that contribution from the equation.',
    ],
    question: number(
      'A second run recovers 50 g of pure calcium oxide from the same 100 g input. Using the rounded molar masses, what percentage of the theoretical yield was recovered?',
      89.3,
      '%',
      'The theoretical amount is still 56 g. Divide 50 by 56 and multiply by 100 to obtain about 89.3%. The product is half of the starting mass, while the maximum fraction assigned to it by the equation remains 56%.',
      0.1,
    ),
    hint: 'Compare the recovered mass with the maximum desired product mass from the balanced equation.',
  },
  redox: {
    title: 'Recognise oxidation and reduction in the same reactant',
    paragraphs: [
      'Can a single compound supply both sides of an electron balance? Consider the model equation 2H₂O₂ → 2H₂O + O₂. All the oxygen atoms begin in hydrogen peroxide. Some end in water and others form oxygen molecules.',
      'In hydrogen peroxide each hydrogen has oxidation state +1. Since the whole molecule is neutral, the two oxygen atoms must contribute −2 together. They each have oxidation state −1. This is an exception to the usual oxygen value of −2 in many compounds.',
      'In the two water molecules, two oxygen atoms have oxidation state −2. Each formally gains one electron. In O₂ the two oxygen atoms have oxidation state zero. Each formally loses one electron. The gains and losses balance at two electrons for the equation as written.',
      'This pattern is called disproportionation. The same starting oxidation state leads to both a higher and a lower oxidation state. The bookkeeping explains why a single reactant can supply both changes without an external electron source.',
      'The balance tracks formal electron equivalents. The sequence of molecular events requires more evidence. A mechanism might identify intermediate species through their signatures in a spectrum. A balanced equation alone leaves several possible microscopic paths open.',
    ],
    question: number(
      'For four molecules of hydrogen peroxide following this equation, how many electrons are formally gained by oxygen atoms that end up in water?',
      4,
      'electrons',
      'Doubling the equation gives four water molecules and two oxygen molecules. Four oxygen atoms each go from −1 to −2 and formally gain one electron. Four others go from −1 to zero and formally lose one each.',
    ),
    hint: 'Double all the coefficients. Count only the oxygen atoms that end up in water and follow their change from −1 to −2.',
  },
} satisfies Record<string, FurtherStudy>
