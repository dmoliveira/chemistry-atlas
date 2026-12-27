import { tutorials } from './tutorials/reactions.ts'
import { further } from './further/reactions.ts'
import { sessions } from './sessions/reactions.ts'
import { type Lesson, choice, number } from './schema.ts'

export const reactions: Lesson[] = [
  {
    id: 'formulas',
    session: sessions.formulas,
    tutorial: tutorials.formulas,
    further: further.formulas,
    title: 'Reading a chemical formula',
    ask: 'How many oxygen atoms does 2Al₂(SO₄)₃ represent?',
    idea: 'An uppercase letter starts an element symbol. A following lowercase letter belongs to it. Co means cobalt, while CO contains carbon and oxygen. A subscript counts the preceding atom or parenthesised group. An omitted subscript means one. A coefficient multiplies the whole formula.\n\nA molecular formula counts atoms in a molecule. An ionic formula gives the smallest neutral ratio of ions. An empirical formula gives only the simplest whole-number ratio of elements. That ratio alone cannot tell you how the atoms connect.',
    rule: 'coefficient × group multiplier × element subscript',
    revisit: 'moles',
    pause: 'Which counts should change when the coefficient in front of the formula doubles?',
    worked: [
      'Start with 2Al₂(SO₄)₃. Read the inner group SO₄ as one sulfur atom and four oxygen atoms.',
      'Three groups supply 3 S and 12 O. One formula unit of Al₂(SO₄)₃ also includes 2 Al.',
      'The leading 2 doubles everything. The full count is 4 Al, 6 S and 24 O.',
    ],
    connection:
      'A parser can push a fresh count map when it meets an opening parenthesis. At a closing parenthesis multiply that map by the next subscript and merge it into the parent map.',
    hints: [
      'Find H inside the parentheses. Apply the outer subscript to the whole group, then apply the leading coefficient.',
      'Reduce the three atom counts by their greatest common divisor. Check that all ratios stay the same.',
    ],
    checks: [
      number(
        'How many hydrogen atoms are represented by 3Ca(OH)₂?',
        6,
        'atoms',
        'Each formula unit contains two OH groups. The coefficient triples that count.',
      ),
      choice(
        'What is the empirical formula of C₆H₁₂O₆?',
        'CH₂O',
        'C₆H₁₂O₆',
        'CHO',
        'Divide all three atom counts by their greatest common divisor, six.',
      ),
    ],
    recall: [
      'What is the difference between 2H₂O and H₂O₂?',
      'The first counts two water molecules. The second describes one hydrogen peroxide molecule.',
    ],
    lab: 'mass',
  },
  {
    id: 'balancing',
    session: sessions.balancing,
    tutorial: tutorials.balancing,
    further: further.balancing,
    title: 'Balancing equations',
    ask: 'How do you tell a valid reaction equation from a plausible-looking one?',
    idea: 'A chemical equation describes reactants on the left and products on the right. Each element must have the same total atom count on both sides. Total charge must also agree. Choose coefficients that satisfy all these constraints at once and leave the formulas unchanged.\n\nStart with an element that occurs in few species. Carry a fraction if necessary, then scale the entire equation to small whole numbers. A balanced equation checks conservation. It gives no guarantee about the speed or feasibility of the reaction.',
    rule: 'For every element, atoms entering = atoms leaving.',
    revisit: 'formulas',
    pause: 'Now that oxygen balances, how many iron atoms are needed on the left?',
    worked: [
      'Begin with Fe + O₂ → Fe₂O₃. Oxygen comes in pairs on one side and threes on the other.',
      'The smallest shared total is six. Put 3 before O₂ and 2 before Fe₂O₃.',
      'The right side now contains four iron atoms. Complete the equation with 4Fe + 3O₂ → 2Fe₂O₃.',
    ],
    connection:
      'Build a matrix with an element per row and a species per column. Give product counts negative signs. A candidate coefficient vector is balanced when the matrix times that vector gives zero.',
    hints: [
      'Count the hydrogen atoms on the left, then ask how many sets of two you need on the right. Verify oxygen separately.',
      'Imagine ordering more copies of a molecule while keeping the identity of every copy unchanged.',
    ],
    checks: [
      number(
        'Complete 2H₂ + O₂ → __ H₂O.',
        2,
        '',
        'Four hydrogen atoms and two oxygen atoms require two water molecules.',
      ),
      choice(
        'What can you edit when balancing fixed species?',
        'Leading coefficients',
        'Element symbols',
        'Subscripts within formulas',
        'A subscript change defines another species. Coefficients only change relative amounts.',
      ),
    ],
    recall: [
      'Which extra constraint matters when ionic species appear?',
      'Conserve total electric charge in addition to the atoms of each element.',
    ],
  },
  {
    id: 'ratios',
    session: sessions.ratios,
    tutorial: tutorials.ratios,
    further: further.ratios,
    title: 'Stoichiometry in three steps',
    ask: 'What mass of a product corresponds to a measured mass of reactant?',
    idea: 'Stoichiometry turns coefficients into ratios of amounts in moles. A pair of coefficients applies to particles or moles of those particles. Using it directly as a ratio of grams would ignore molar masses. Convert the given quantity to moles, use the equation, then convert to the requested unit.\n\nMake the assumption about conversion explicit. For a theoretical maximum, assume the chosen reactant is consumed fully in the stated reaction and all other reactants are available in sufficient amounts.',
    rule: 'n(product) = n(reactant consumed) × coefficient ratio',
    revisit: 'balancing',
    pause:
      'Should the oxide weigh more or less than the magnesium you began with? Where does the difference come from?',
    worked: [
      'Consider 2Mg + O₂ → 2MgO. Starting with 4.86 g Mg and excess oxygen gives 4.86 / 24.3 = 0.200 mol Mg.',
      'The MgO to Mg ratio is 2 / 2. Expect 0.200 mol MgO.',
      'Use 40.3 g/mol for MgO. Its theoretical mass is 8.06 g. The added 3.20 g came from oxygen.',
    ],
    connection:
      'A process simulator can represent each reaction by a vector of signed coefficients. Multiplying that vector by the reaction extent gives changes in every species at once.',
    hints: [
      'Write the reaction ratio in mol O₂ per mol Mg so the magnesium unit cancels.',
      'One mole has the quoted mass. Think about how much of that mass belongs to a quarter of a mole.',
    ],
    checks: [
      number(
        'For 2Mg + O₂ → 2MgO, how many moles of oxygen gas react with 3 mol Mg?',
        1.5,
        'mol',
        'The ratio O₂ to Mg is one to two.',
      ),
      number(
        'How many grams are in 0.25 mol of a product with molar mass 80 g/mol?',
        20,
        'g',
        'Multiply the amount by the molar mass.',
      ),
    ],
    recall: [
      'Why convert grams to moles before using coefficients?',
      'Coefficients count entities. Different substances have different masses per entity.',
    ],
  },
  {
    id: 'limiting',
    session: sessions.limiting,
    tutorial: tutorials.limiting,
    further: further.limiting,
    title: 'The limiting reactant',
    ask: 'Can the reactant with more moles run out first?',
    idea: 'Each unit of reaction extent consumes reactants in a fixed proportion. Divide every available amount by the corresponding positive reactant coefficient. The smallest result sets the maximum extent. It may belong to the larger inventory if that substance is consumed more quickly.\n\nAfter finding the extent, multiply it by each coefficient to obtain the amount consumed or produced. Subtract consumption from the input and check that no inventory is negative. Two reactants can reach zero together.',
    rule: 'ξₘₐₓ = minimum of nᵢ / νᵢ over reactants, using positive coefficients',
    revisit: 'ratios',
    pause:
      'How many complete reaction batches fit? Predict which reactant remains and count the product per batch.',
    worked: [
      'A model uses N₂ + 3H₂ → 2NH₃ with 3 mol N₂ and 6 mol H₂.',
      'Nitrogen permits 3 / 1 = 3 mol of extent. Hydrogen permits 6 / 3 = 2 mol. Hydrogen limits the reaction.',
      'At complete conversion of the limiting reactant, 4 mol NH₃ form and 1 mol N₂ remains.',
    ],
    connection:
      'This is a resource allocation problem. In a continuous calculation, retain fractional moles. For a particle animation using complete molecules, round the number of complete reaction events down.',
    hints: [
      'Divide each supply by its coefficient. Use the smaller batch count and read the product coefficient.',
      'First work out how many batches the nitrogen permits. Subtract the hydrogen used in those batches from the initial hydrogen.',
    ],
    checks: [
      number(
        'For N₂ + 3H₂ → 2NH₃ with 2 mol N₂ and 9 mol H₂, what is the maximum amount of NH₃?',
        4,
        'mol',
        'The smaller of 2 and 9/3 is 2. Multiply by the product coefficient 2.',
      ),
      number(
        'For N₂ + 3H₂ → 2NH₃, start with 2 mol N₂ and 9 mol H₂. How much H₂ remains when the limiting reactant runs out?',
        3,
        'mol',
        'Two moles of nitrogen consume six moles of hydrogen. Subtract six from nine.',
      ),
    ],
    recall: [
      'How do you identify a limiting reactant without guessing?',
      'Compare available moles divided by the respective reactant coefficients. Choose the minimum.',
    ],
  },
  {
    id: 'yield',
    session: sessions.yield,
    tutorial: tutorials.yield,
    further: further.yield,
    title: 'Yield, purity & waste',
    ask: 'An analysis reports a yield of 106%. Did the reaction outperform mass conservation?',
    idea: 'Theoretical yield follows from the limiting reactant and the balanced equation. Actual yield measures recovered product. Losses during separation, competing reactions and incomplete conversion can all lower the recovered amount. An apparent yield above 100% is a reason to check units, moisture, contamination and assumptions.\n\nPurity asks what fraction of the collected material is the intended substance. Atom economy asks a different question. It measures how much reactant mass in the ideal equation ends up in the desired product, including the coefficients.',
    rule: 'Percent yield = 100 × recovered pure product / theoretical product',
    revisit: 'limiting',
    pause:
      'Would removing an impurity increase or decrease the apparent yield? Explain using the two masses.',
    worked: [
      'A process has a theoretical product mass of 10.0 g. The collected material weighs 10.6 g.',
      'An independent assay gives a product fraction of 0.90 by mass. The corrected mass is 10.6 × 0.90 = 9.54 g.',
      'The corrected yield is about 95%. The original calculation included other material.',
    ],
    connection:
      'Keep raw mass and purity as separate database columns. A dashboard that calculates yield from raw mass alone can reward the least selective process.',
    hints: [
      'Express the actual pure mass as a fraction of the maximum possible mass, then change the fraction to a percentage.',
      'Think about the balanced equation before any collection or weighing takes place. Where do the starting atoms end up?',
    ],
    checks: [
      number(
        'A pure product mass of 18 g is recovered against 24 g theoretical. What is the yield?',
        75,
        '%',
        'Divide recovered by theoretical mass, then convert the fraction into a percentage. 18 / 24 × 100 = 75.',
      ),
      choice(
        'Which factor lowers atom economy in the ideal equation?',
        'A larger fraction of reactant mass going to unwanted products',
        'A spilled sample after the reaction',
        'A balance reading rounded down',
        'Atom economy depends on the balanced reaction and the desired product. Recovery losses affect yield.',
      ),
    ],
    recall: [
      'How do you correct a weighed mass for impurities?',
      'Multiply the collected mass by the product mass fraction before calculating yield.',
    ],
  },
  {
    id: 'redox',
    session: sessions.redox,
    tutorial: tutorials.redox,
    further: further.redox,
    title: 'Tracking electron transfer',
    ask: 'What passes between two species when their oxidation states change?',
    idea: 'An oxidation state assigns bonding electrons to the more electronegative partner for bookkeeping. An uncombined element has oxidation state zero. A monatomic ion has its own charge as its oxidation state. In a compound, the sum across all atoms equals the overall charge.\n\nOxidation raises oxidation state and corresponds to electron loss. Reduction lowers it and corresponds to electron gain. Write half-reactions to check that electrons released by one process are accepted by the other. In a covalent compound the oxidation state can differ greatly from the actual charge distribution.',
    rule: 'Zn → Zn²⁺ + 2e⁻     ·     Cu²⁺ + 2e⁻ → Cu',
    revisit: 'formal-charge',
    pause:
      'Trace the two electrons from donor to acceptor. Which species causes the other to be reduced?',
    worked: [
      'Start with Zn + Cu²⁺ → Zn²⁺ + Cu. Zinc goes from 0 to +2, so it loses two electrons.',
      'Copper goes from +2 to 0 and gains the same two electrons.',
      'Zinc is the reducing agent because it supplies electrons. Cu²⁺ is the oxidising agent because it takes them.',
    ],
    connection:
      'A circuit can carry those electrons between separated half-reactions. The number transferred per reaction becomes the link between chemical conversion and electrical charge.',
    hints: [
      'Write an unknown for sulfur and add the four oxygen contributions. Their sum must equal the overall ion charge.',
      'Follow a single atom through each change. Losing electrons moves its oxidation number in the positive direction.',
    ],
    checks: [
      number(
        'What is the oxidation state of sulfur in SO₄²⁻ if each O is −2?',
        6,
        '',
        'Four oxygens give −8. Sulfur contributes +6 to reach −2.',
      ),
      choice(
        'Which change is oxidation?',
        'Fe²⁺ → Fe³⁺',
        'Cu²⁺ → Cu',
        'Cl₂ → 2Cl⁻',
        'Iron increases its oxidation state from +2 to +3. It loses an electron.',
      ),
    ],
    recall: [
      'Why must electrons cancel when two redox half-reactions are added?',
      'Every electron released by oxidation must be taken up in reduction.',
    ],
    lab: 'cell',
  },
]
