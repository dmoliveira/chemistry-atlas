import { choice, number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  formulas: {
    goal: 'Translate a formula into an inventory of atoms and recognise where a parser can lose a multiplier.',
    heading: 'How far does each number reach?',
    explanation: [
      'Read a formula from the inside out. In Ca(OH)₂ the small two belongs to the entire group between the parentheses. It counts two oxygen atoms and two hydrogen atoms. Calcium sits outside the group and appears only once. A number in front would multiply all three counts, including calcium.',
      'Now imagine writing a parser. When you encounter an opening parenthesis, start a fresh set of counts. Accumulate symbols until you reach the closing parenthesis. Multiply those counts by the following subscript before adding them to the outer set. This keeps the group intact until you know its multiplier.',
      'Repeated symbols matter. In a condensed formula such as CH₃CH₂OH, carbon appears in two places and hydrogen in three. Add the counts rather than replacing an earlier entry. The resulting inventory gives two carbon atoms, six hydrogen atoms and one oxygen atom. It no longer tells you which atoms were adjacent.',
      'An empirical formula can simplify those counts further. Hydrogen peroxide has two hydrogen and two oxygen atoms per molecule, giving the simplest ratio of one to one. The formula HO records that ratio, while H₂O₂ records the actual molecular inventory.',
    ],
    comparison: {
      title: 'A leading number and a subscript',
      setup:
        'Compare two water molecules with one peroxide molecule. Each description has two oxygen atoms in total. Use the hydrogen count to decide whether the descriptions are interchangeable.',
      columns: ['Count', '2 H₂O', 'H₂O₂'],
      rows: [
        ['Molecules', '2', '1'],
        ['Hydrogen atoms', '4', '2'],
        ['Oxygen atoms', '2', '2'],
      ],
      conclusion:
        'The two entries have different hydrogen inventories. A coefficient repeats a complete molecule. Changing the oxygen subscript changes what each molecule contains, so it can describe a different chemical substance.',
    },
    experiment: {
      prompt:
        'Enter Al2(SO4)3 in the formula tool. Write down the counts before looking at the table. Compare your inventory with the total. Then try entering a leading 2 and read the warning.',
      expected:
        'One formula unit has two aluminium, three sulfur and twelve oxygen atoms, giving seventeen in all. The tool accepts a single formula. To represent two units, double the calculated counts outside the tool.',
    },
    investigation: {
      title: 'A formula parser loses a group',
      brief:
        'A reagent register contains three units of calcium phosphate, written 3 Ca₃(PO₄)₂. A parser reads every subscript but accidentally applies the outer group multiplier only to oxygen.',
      steps: [
        {
          q: number(
            'How many oxygen atoms should the record contain?',
            24,
            'atoms',
            'The oxygen count is 3 × 2 × 4 = 24. The defective parser can get this field right.',
            0,
          ),
          hint: 'Each phosphate contains four oxygen atoms. Count two groups per unit and three units.',
        },
        {
          q: number(
            'How many phosphorus atoms should the record contain?',
            6,
            'atoms',
            'There are 3 × 2 = 6 phosphorus atoms. The faulty parser would report only three. The calcium count should be nine.',
            0,
          ),
          hint: 'Each phosphate group has one phosphorus atom. The group multiplier applies to it as well.',
        },
      ],
      reflection:
        'Write an equivalent formula for a parser test that avoids parentheses. What feature of the original statement would be lost if this replacement were used everywhere?',
      answer:
        'Compare Ca₃(PO₄)₂ with Ca₃P₂O₈ for one unit. Both should return identical elemental counts. Keep the original representation when the phosphate group matters, because the flattened formula removes the grouping information.',
    },
  },
  balancing: {
    goal: 'Balance all elements together and distinguish a conservation check from a test of chemical plausibility.',
    heading: 'Why does changing a coefficient affect several constraints?',
    explanation: [
      'Give each species a column of atom counts. If a species appears on the left, count its atoms as positive. If it appears on the right, count them as negative. For a trial set of coefficients, multiply each column by its coefficient and add across each element. A nonzero result tells you which inventory fails.',
      'For water formation, two hydrogen molecules supply four hydrogen atoms. One oxygen molecule supplies two oxygen atoms. Two water molecules use exactly those inventories. Hydrogen and oxygen each have a residual of zero. A program can check this without guessing which coefficients a person intended.',
      'When a species contains more than one element, changing its coefficient changes several totals together. If you balance oxygen by changing the water coefficient, revisit hydrogen immediately. A useful strategy is to leave a species containing only one element until the end.',
      'A zero residual for every element gives a necessary condition. It also admits the meaningless all-zero solution. Require positive coefficients for all listed species, and check charge separately for ionic equations. If a reaction can be multiplied by a common factor, reducing it makes the ratios easier to read.',
    ],
    comparison: {
      title: 'A balance that breaks when you fix one atom',
      setup:
        'Use the symbolic equation C₃H₈ + O₂ → CO₂ + H₂O. Compare coefficients in the order shown. In both trials carbon and hydrogen match.',
      columns: ['Inventory', 'Trial 1, 5, 3, 4', 'Trial 1, 4, 3, 4'],
      rows: [
        ['Carbon', '3 on each side', '3 on each side'],
        ['Hydrogen', '8 on each side', '8 on each side'],
        ['Oxygen', '10 on each side', '8 left, 10 right'],
      ],
      conclusion:
        'The second trial lacks two oxygen atoms on the left. Increasing the coefficient of O₂ by one supplies exactly two without changing any other element. This is the advantage of finishing with a single-element species.',
    },
    experiment: {
      prompt:
        'Select the iron and oxygen equation in the balancer. Enter coefficients 4, 3 and 2, then double each. Watch the atom totals and the lowest-terms indicator.',
      expected:
        'Both sets give equal totals for each element. The doubled set has a common factor of two. The model distinguishes a balanced equation from one written in its smallest whole numbers.',
    },
    investigation: {
      title: 'Fix the oxide equation',
      brief:
        'An equation editor represents aluminium oxide formation as a Al + b O₂ → c Al₂O₃. A user has set the product coefficient to 2 and the aluminium coefficient to 4. The oxygen coefficient is still 1.',
      steps: [
        {
          q: number(
            'What oxygen coefficient makes the equation balance?',
            3,
            'molecules of oxygen',
            'The oxygen count must satisfy twice the coefficient equals six. Three oxygen molecules supply the required six atoms.',
            0,
          ),
          hint: 'Two product units contain six oxygen atoms. Count how many entering pairs supply those atoms.',
        },
        {
          q: choice(
            'A colleague proposes changing the product to Al₂O₂ and keeping the original coefficients. What is the problem?',
            'The change alters the compound and still fails the oxygen count',
            'The new subscript fixes the original equation',
            'The aluminium count would become eight',
            'The subscript is part of the product identity. Even the altered formula would require two oxygen molecules for two product units. The original product is balanced by coefficients 4, 3 and 2.',
          ),
          hint: 'Two units of the altered formula would contain four oxygen atoms. Ask what one molecule of oxygen supplies.',
        },
      ],
      reflection: 'How would you test a checker that accepts every solution with zero residuals?',
      answer:
        'Try an all-zero vector, a valid solution and the same solution multiplied by two. Reject the zero vector, accept conservation for the other two and flag the latter for reduction. The checker should also reject fractional molecule counts in a discrete counting task.',
    },
  },
  ratios: {
    goal: 'Move from mass to amount, apply a reaction ratio and use the other reactant to check the mass balance.',
    heading: 'What survives a change of units?',
    explanation: [
      'A reaction equation can describe one microscopic event or a large collection of events. If two atoms of one kind react with one molecule of another, multiplying both counts by the same large number preserves the ratio. This is why the coefficients are also valid for amounts in moles.',
      'Each conversion has a different purpose. Dividing by molar mass translates the measured mass into a count of groups. Multiplying by a coefficient ratio translates the count of reactant groups into product groups. Multiplying by the product molar mass turns the result back into something a balance can measure.',
      'Write the ratio with the desired species on top. If the equation uses four aluminium atoms for every two product units, the ratio is two product units per four aluminium atoms. Using the reciprocal predicts twice as many product units as aluminium atoms, even though each unit contains two aluminium atoms.',
      'For a single reaction with no missing products, sum the masses consumed and compare with the masses formed. Products can outweigh one starting material because they contain atoms supplied by another. The conservation check includes all of the reactants actually used.',
    ],
    comparison: {
      title: 'One equation at two scales',
      setup:
        'Consider 2 H₂ + O₂ → 2 H₂O. Use rounded molar masses of 2, 32 and 18 g/mol. Assume that the reactants are present in exactly the required proportions.',
      columns: ['Species', 'Amount', 'Mass'],
      rows: [
        ['Hydrogen consumed', '2 mol', '4 g'],
        ['Oxygen consumed', '1 mol', '32 g'],
        ['Water formed', '2 mol', '36 g'],
      ],
      conclusion:
        'Hydrogen and water have the same coefficient and the same amount in moles. Their masses differ by a factor of nine. Adding four grams of hydrogen and thirty-two grams of oxygen recovers the full product mass.',
    },
    experiment: {
      prompt:
        'Balance the water equation in the equation lab. Double all three coefficients, then compare the ratio of oxygen to water with the original ratio.',
      expected:
        'The smallest solution is 2, 1, 2. Doubling gives 4, 2, 4. Both express one mole of oxygen consumed for every two moles of water produced. The lab counts atoms and does not infer a reaction yield.',
    },
    investigation: {
      title: 'Estimate the oxide mass',
      brief:
        'A model predicts the complete conversion of 5.40 g of aluminium to aluminium oxide using 4 Al + 3 O₂ → 2 Al₂O₃. Use molar masses of 27.0 g/mol for aluminium, 32.0 for oxygen and 102.0 for the oxide. Oxygen is in excess.',
      steps: [
        {
          q: number(
            'How many moles of aluminium oxide can form?',
            0.1,
            'mol',
            'The aluminium amount is 0.200 mol. The product ratio is two to four, giving 0.100 mol of oxide.',
            0.0001,
          ),
          hint: 'Convert the aluminium mass into moles, then multiply by the product coefficient divided by the aluminium coefficient.',
        },
        {
          q: number(
            'What is the theoretical oxide mass?',
            10.2,
            'g',
            'A tenth of a mole of oxide at 102.0 g/mol has mass 10.2 g.',
            0.01,
          ),
          hint: 'Use the molar mass of the oxide, including its oxygen.',
        },
      ],
      reflection:
        'Recover the same answer using only the starting aluminium mass and the amount of oxygen consumed. Why does the mass of the entire oxygen supply not enter?',
      answer:
        'Three quarters of 0.200 mol gives 0.150 mol of oxygen consumed, or 4.80 g. Adding that to 5.40 g gives 10.20 g. Any excess oxygen remains outside the product and belongs in a separate inventory.',
    },
  },
  limiting: {
    goal: 'Use competing inventories to find the maximum reaction extent and predict what remains after conversion.',
    heading: 'Why can a large stock run out first?',
    explanation: [
      'Consider a process that needs one unit of a material and three units of another. You can make at most as many batches as the first stock allows. The second stock allows its amount divided by three. Both conditions must hold, so use the smaller of the two limits.',
      'In chemistry the reaction extent plays the role of the batch count. One mole of extent represents one mole of the reaction as written. For a reactant with coefficient three, an extent of half a mole consumes one and a half moles of that reactant. For a product with coefficient two it makes one mole.',
      'When using moles, fractional values are meaningful. A discrete simulation that tracks individual molecules needs whole events. If seven particles of the second kind are available, the discrete model can support two full events and leave one particle. A macroscopic calculation with seven moles allows an extent of seven thirds of a mole.',
      'An input can be exhausted before the other inputs, but that result is a theoretical limit. A reaction can stop earlier because of kinetics, equilibrium or side reactions. State which assumption turns a maximum into the predicted final state.',
    ],
    comparison: {
      title: 'Swap the limiting reactant',
      setup:
        'Use N₂ + 3 H₂ → 2 NH₃. Both runs begin with two moles of nitrogen. Compare six moles of hydrogen with four and a half.',
      columns: ['Quantity', '6 mol of hydrogen', '4.5 mol of hydrogen'],
      rows: [
        ['Extent allowed by nitrogen', '2 mol', '2 mol'],
        ['Extent allowed by hydrogen', '2 mol', '1.5 mol'],
        ['Maximum ammonia', '4 mol', '3 mol'],
      ],
      conclusion:
        'At the exact ratio both reactants reach zero together. In the second run, half a mole of nitrogen remains. Adding more nitrogen would leave the product limit unchanged because the hydrogen inventory is already exhausted.',
    },
    experiment: {
      prompt:
        'Balance the water equation. Treat the coefficients as the particle counts for one complete event. With nine hydrogen molecules and three oxygen molecules, predict how many complete events fit and which particles remain.',
      expected:
        'The coefficients are 2, 1 and 2. Three events consume six hydrogen molecules and three oxygen molecules. Three hydrogen molecules remain and six water molecules form. The balancer supplies the ratio. You supply the stock counts.',
    },
    investigation: {
      title: 'A model with two inputs',
      brief:
        'An idealised process follows 2 A + 3 B → 4 C. Start with 7 mol of A and 9 mol of B, with no product initially. Assume it proceeds as far as the inventories allow.',
      steps: [
        {
          q: number(
            'How many moles of C can form?',
            12,
            'mol',
            'The maximum extent is 3 mol because B runs out first. Four moles of C form per mole of extent, giving 12 mol.',
            0.001,
          ),
          hint: 'Compare seven divided by two with nine divided by three. Multiply the smaller result by four.',
        },
        {
          q: number(
            'How much A remains when B is exhausted?',
            1,
            'mol',
            'Three moles of extent consume six moles of A. One mole remains.',
            0.001,
          ),
          hint: 'Use the extent to find the amount of A consumed, then subtract from the initial supply.',
        },
      ],
      reflection:
        'If you could add one mole of either A or B before the process starts, which change would increase output? Quantify the improvement.',
      answer:
        'Adding A cannot raise the limit set by B. Adding one mole of B permits ten thirds of a mole of extent, still below the limit of seven halves set by A. Output increases to forty thirds of a mole, a gain of four thirds. The extra B does not guarantee another whole event in a discrete model.',
    },
  },
  yield: {
    goal: 'Separate purity, recovery and atom economy when judging the performance of a process.',
    heading: 'What belongs in the numerator?',
    explanation: [
      'A collection vessel can contain the intended product, leftover solvent and unwanted solids. The balance reports their combined mass. If a separate analysis gives a purity of 80% by mass, multiply the total mass by 0.80 to estimate the recovered pure product. Use that amount for the yield.',
      'The theoretical amount comes from the limiting input. If the starting material also contains an impurity, adjust that input before calculating the maximum. An underestimated input purity and an overestimated product purity can push an apparent yield above one hundred percent.',
      'Conversion measures how much of a reactant disappears. A high conversion can coexist with a low yield when some reactant becomes a different substance. Recovery losses can lower yield further. Measuring the remaining reactant, alternative products and material lost in separation helps identify which step needs attention.',
      'Atom economy uses the balanced equation and the intended product. It asks how much of the ideal input mass could end up in that product. It omits the effects of a particular run. A process can have high atom economy and poor recovery, or excellent recovery of a product that receives only part of the input mass.',
    ],
    comparison: {
      title: 'Two batches with identical recovered mass',
      setup:
        'A reaction could produce 50 g of the desired substance. Each batch yields 45 g of collected material. A separate assay gives the mass fraction of the desired substance.',
      columns: ['Measurement', 'Batch A', 'Batch B'],
      rows: [
        ['Purity', '100%', '80%'],
        ['Pure product', '45 g', '36 g'],
        ['Corrected yield', '90%', '72%'],
      ],
      conclusion:
        'The two balances agree, yet the second batch contains nine grams of other material. The purity measurement changes the yield estimate. The theoretical maximum remains fifty grams in both cases.',
    },
    experiment: {
      prompt:
        'Use the balancer’s sodium bicarbonate equation. Set the smallest whole coefficients. If sodium carbonate is the only desired product, use rounded molar masses of 84 for sodium bicarbonate and 106 for sodium carbonate to estimate atom economy.',
      expected:
        'The coefficients are 2, 1, 1 and 1. Two moles of input weigh 168 g and produce 106 g of the desired material, giving about 63.1% atom economy. The other atoms appear in carbon dioxide and water. A perfect recovery could still give a yield of 100%.',
    },
    investigation: {
      title: 'Investigate an apparent excess',
      brief:
        'A model predicts 24.0 g of pure product. The collected material weighs 25.2 g and an independent assay gives 90.0% purity by mass. Assume the sample is representative.',
      steps: [
        {
          q: number(
            'How much pure product was recovered?',
            22.68,
            'g',
            'The recovered amount is 25.2 × 0.900 = 22.68 g. The remaining 2.52 g comes from other material.',
            0.005,
          ),
          hint: 'Convert purity into a fraction and multiply it by the total collected mass.',
        },
        {
          q: number(
            'What is the corrected percentage yield?',
            94.5,
            '%',
            'The corrected yield is 100 × 22.68 / 24.0 = 94.5%. The uncorrected apparent value was 105%.',
            0.01,
          ),
          hint: 'Use the recovered pure mass and the theoretical pure mass in the same units.',
        },
      ],
      reflection:
        'Can these numbers establish whether the reaction went to completion? Describe one additional observation.',
      answer:
        'A complete reaction followed by product loss can give the same recovery as an incomplete reaction with no loss. Measure the remaining limiting reactant to estimate conversion. A separate assay of waste streams could then reveal whether some product was lost during separation.',
    },
  },
  redox: {
    goal: 'Balance electron transfers and distinguish oxidation states from formal charges and measured charge.',
    heading: 'Where do the electrons go?',
    explanation: [
      'For a single atom, losing an electron makes its charge one unit more positive. In a reaction, oxidation and reduction are paired. The electrons that one partner gives up must appear in another process. If the partners are separated, an external wire can carry electrons between them.',
      'Oxidation states extend this accounting to bonds where electrons are shared. Assign each pair to the more electronegative partner. Equal partners split the pair. This procedure differs from formal charge, where every bonding pair is split equally. The two conventions can assign different numbers to the same atom.',
      'Take water. The two O–H bonds give oxygen the shared electrons under the oxidation-state convention. Oxygen has oxidation state minus two and each hydrogen plus one. In the standard Lewis structure all three formal charges are zero. Neither convention describes a direct measurement of the partial charges.',
      'An oxidising agent accepts electrons and is reduced. A reducing agent supplies electrons and is oxidised. Use the change in oxidation state and the number of affected atoms to determine how many electrons pass through the bookkeeping for the complete reaction.',
    ],
    comparison: {
      title: 'An electron balance with unequal charges',
      setup:
        'In a model reaction, aluminium atoms become ions of charge +3 and copper ions of charge +2 become copper atoms. Match the two half-reactions with the smallest possible positive counts.',
      columns: ['Account', 'Aluminium side', 'Copper side'],
      rows: [
        ['Change per atom', 'Lose three electrons', 'Gain two electrons'],
        ['Atoms involved', 'Two', 'Three'],
        ['Total transfer', 'Six electrons released', 'Six electrons accepted'],
      ],
      conclusion:
        'The combined equation has two aluminium atoms and three copper ions on the left. The right side contains two aluminium ions and three copper atoms. Both sides have six positive charge units in total. The six electrons cancel when the half-reactions are added.',
    },
    experiment: {
      prompt:
        'In the galvanic cell, follow the wire from zinc to copper. Identify the side that loses electrons. Disconnect the salt bridge and check what happens to the steady-current indicator.',
      expected:
        'Zinc loses electrons and copper ions gain them. The open ionic path blocks sustained current in the model. A working circuit needs charge transport in the liquid as well as the movement of electrons through the wire.',
    },
    investigation: {
      title: 'A redox record with missing coefficients',
      brief:
        'An ionic reaction transfers electrons from iron ions of charge +2 to silver ions of charge +1. Iron ends as a charge +3 ion and silver becomes neutral metal. Consider 0.40 mol of iron ions and enough silver ions.',
      steps: [
        {
          q: number(
            'How many moles of electrons are transferred if all the iron ions change state?',
            0.4,
            'mol',
            'Each iron ion loses one electron, so 0.40 mol of iron ions releases 0.40 mol of electrons.',
            0.0001,
          ),
          hint: 'Subtract the initial iron oxidation state from the final one. Each increase by one corresponds to one electron lost per ion.',
        },
        {
          q: number(
            'How many moles of silver ions must accept that transfer?',
            0.4,
            'mol',
            'One electron is needed per silver ion. The transfer therefore consumes 0.40 mol of silver ions.',
            0.0001,
          ),
          hint: 'A silver ion changes from plus one to zero. Count the electrons it accepts per ion.',
        },
      ],
      reflection:
        'An editor labels silver as the reducing agent because it is reduced. Correct the description and verify the net charge on each side for one pair of ions.',
      answer:
        'Silver ions are the oxidising agent because they accept electrons from iron. The iron ions supply electrons and act as the reducing agent. The reactants carry a combined charge of plus three. The product iron ion carries plus three and the silver atom is neutral.',
    },
  },
} satisfies Record<string, Session>
