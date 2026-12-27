import type { Tutorial } from './types.ts'

export const tutorials = {
  formulas: {
    concept: {
      heading: 'When do two formulas describe the same information?',
      paragraphs: [
        'Imagine a file of atom counts with six carbon atoms, twelve hydrogen atoms and six oxygen atoms. Its molecular formula is C₆H₁₂O₆. Each count is divisible by six. The empirical formula, CH₂O, preserves the ratio while losing the size of the molecule.',
        'A different molecule could have formula C₂H₄O₂. It has the same empirical formula, so an analysis of the elements by mass would give the same percentages for both pure samples. A measurement of molar mass would distinguish them. A structural measurement would tell you more about the arrangement of atoms.',
        'An ionic crystal presents another counting problem. A sodium chloride formula unit tells you how many sodium and chloride ions occur in the simplest ratio. A sample can contain enormous numbers of ions without having a corresponding collection of independent pairs.',
        'Before reducing a formula, decide what information you need. Reducing a ratio can help compare compositions. For a molecular identity, keep the original counts. Even an unreduced formula can be shared by different structures, so a search by formula may return several candidates.',
      ],
    },
    method: {
      heading: 'Count nested groups from the inside out',
      paragraphs: [
        'Take one formula unit of calcium phosphate, Ca₃(PO₄)₂. Read the group in parentheses first. It contains one phosphorus and four oxygen atoms. The two outside the closing parenthesis makes two copies, yielding two phosphorus and eight oxygen atoms. The three calcium atoms remain outside that multiplication.',
        'A parser can keep a running count for the current group. At an opening parenthesis, start a fresh count. When the group closes, multiply every entry by its subscript before adding the results to the enclosing count. A missing subscript means one. Apply a leading coefficient only after the formula is complete.',
        'Try the synthetic input A₂(B(CD₂)₃)₄, where the letters stand for tokens in a programming exercise. The innermost group contributes three C tokens and six D tokens after scaling. The next group contains one B, three C and six D. Four copies give four B, twelve C and twenty-four D. There are still two A tokens.',
        'An element parser would also have to validate each symbol against the periodic table. A formula can have correctly matched parentheses and an invalid symbol. Test syntax, element identity and any required chemical constraints separately.',
      ],
    },
    problem: {
      title: 'Reconstruct a formula from composition data',
      setup:
        'An analysis of an organic compound gives 40.0% carbon, 6.67% hydrogen and 53.33% oxygen by mass. A separate measurement gives molar mass near 180 g/mol. Use 12, 1 and 16 g/mol for the three elements and treat the percentages as rounded.',
      hint: 'Take a hypothetical 100 g sample. Convert the three masses into moles of atoms, then divide each amount by the smallest one.',
      parts: [
        [
          'Find the mole ratio and the empirical formula.',
          'The sample contains 40 / 12 ≈ 3.33 mol of carbon atoms, 6.67 mol of hydrogen atoms and 53.33 / 16 ≈ 3.33 mol of oxygen atoms. Dividing by the smallest amount gives approximately 1, 2 and 1. The simplest ratio is CH₂O.',
        ],
        [
          'Find the molecular formula using the measured molar mass.',
          'One empirical unit contributes 12 + 2 + 16 = 30 g per mole of units. The measured mass is six times this, so the molecular formula is C₆H₁₂O₆. Substitution gives 72 / 180 = 40% carbon, consistent with the original analysis.',
        ],
        [
          'Could a database use this result to identify one unique molecule? What additional information would help?',
          'The formula fixes counts but leaves the connection pattern open. Glucose and fructose share this molecular formula. A spectrum sensitive to the arrangement of chemical groups or a structural measurement could distinguish candidates. Keep the formula as a search condition and retain multiple matches until you have further evidence.',
        ],
      ],
    },
  },
  balancing: {
    concept: {
      heading: 'Why can a balanced equation have several answers?',
      paragraphs: [
        'A chemical equation specifies a change in inventories. Imagine arranging four iron atoms and three oxygen molecules into two formula units of iron oxide. Doubling every starting count produces twice as much of the same product. The larger inventory obeys exactly the same ratios.',
        'Now allow two products to contain the same element. A carbon atom can end up in carbon monoxide or carbon dioxide. With both products listed, conservation alone may leave a choice about the split. Two different product mixtures can satisfy every atom balance.',
        'This matters when you ask a program to balance an equation. Reducing a common factor is enough when every solution is a multiple of one basic ratio. If the products can vary independently, you need more information, such as a measured composition or a second reaction constraint.',
        'A balance test is also useful in reverse. Suppose a detector reports a product inventory that cannot be matched to the inputs. One of the measurements could be wrong. A product could be missing from the list. A nonzero residual tells you where to investigate, without identifying the cause by itself.',
      ],
    },
    method: {
      heading: 'Solve for the coefficients by following one element at a time',
      paragraphs: [
        'Use the model equation C₂H₆ + O₂ → CO₂ + H₂O. Let one molecule of ethane enter. Its two carbon atoms require two carbon dioxide molecules. Its six hydrogen atoms require three water molecules. These choices fix the carbon and hydrogen inventories.',
        'Count oxygen on the product side. The two carbon dioxide molecules need four oxygen atoms. The three waters need three more. That makes seven. Each oxygen molecule supplies two, so the required coefficient is seven halves.',
        'The fractional coefficient makes sense for a mole ratio. To show whole molecules, double every coefficient. The equation becomes 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O. The oxygen check is fourteen on both sides. Carbon gives four and hydrogen gives twelve.',
        'This procedure also works as elimination in a system of equations. Assign one free coefficient, translate each element into a constraint and substitute the relationships. If the result contains fractions, clear their denominators together. Scaling just one coefficient would break the balances you already established.',
      ],
    },
    problem: {
      title: 'Balance an equation with two carbon products',
      setup:
        'A virtual reaction model starts with four carbon atoms and oxygen molecules. Its only products are carbon monoxide and carbon dioxide. Each carbon monoxide molecule contains one oxygen atom and each carbon dioxide molecule contains two. Assume all the supplied atoms are accounted for.',
      hint: 'Every product molecule contains exactly one carbon atom. Start with four product molecules and count the oxygen atoms needed for each possible split.',
      parts: [
        [
          'Find two different balances that use four carbon atoms and form both products or just one of them.',
          'Four carbon monoxide molecules require four oxygen atoms, or two O₂ molecules. Four carbon dioxide molecules require eight oxygen atoms, or four O₂ molecules. A third possibility is two molecules of each product, requiring six oxygen atoms, or three O₂ molecules.',
        ],
        [
          'If three O₂ molecules are consumed, what product counts follow?',
          'Give each carbon atom one oxygen atom first. That uses four of the six available oxygen atoms. The remaining two supply a second oxygen to two of the products. The inventory is two carbon monoxide and two carbon dioxide molecules. All four carbon atoms and all six oxygen atoms are used.',
        ],
        [
          'A balancing program returns a single answer even when the oxygen input is unknown. What should the program report?',
          'It should report the freedom to vary the product ratio. For a fixed four-carbon inventory, the oxygen requirement depends on the number of carbon dioxide molecules. Measuring the oxygen consumption or one product amount fixes the remaining counts under the stated assumptions.',
        ],
      ],
    },
  },
  ratios: {
    concept: {
      heading: 'Why does a mole ratio become a different mass ratio?',
      paragraphs: [
        'Imagine a reaction that joins two types of particles, one light and one heavy. One particle of each can be consumed while the heavy species supplies nearly all the mass. The coefficients count particles. The molar masses tell you how much each count weighs.',
        'The reaction of carbon with oxygen to form carbon dioxide has one carbon atom for each oxygen molecule. A mole of carbon weighs about 12 g. A mole of oxygen molecules weighs about 32 g. The mass ratio of the consumed materials is therefore 12 to 32, even though the mole ratio is one to one.',
        'This example also explains why a solid may gain mass when it reacts with a gas. The mass of the starting solid was only part of the input. A measurement that excludes the gas can make a perfectly ordinary reaction look like a violation of conservation.',
        'To predict a product, start by marking the species that the measurement describes. If a scale reports the mass of a mixture, isolate the fraction of the reacting material first. If a flow meter reports an amount per minute, multiply by the elapsed time before converting the inventory.',
      ],
    },
    method: {
      heading: 'Carry the species label through each conversion',
      paragraphs: [
        'A model uses 4Al + 3O₂ → 2Al₂O₃. Start with 13.5 g of aluminium and enough oxygen. Use rounded molar masses of 27 g/mol for aluminium and 16 g/mol for oxygen atoms. The product contains two aluminium atoms and three oxygen atoms per unit.',
        'Divide 13.5 g by 27 g/mol to get 0.500 mol of aluminium. The product coefficient divided by the aluminium coefficient is 2 / 4. Multiply by that ratio to find 0.250 mol of aluminium oxide. This step changes the species being counted.',
        'One mole of the oxide has mass 2 × 27 + 3 × 16 = 102 g. The model predicts 0.250 × 102 = 25.5 g of product. The oxygen requirement is 0.500 × 3 / 4 = 0.375 mol of oxygen molecules. At 32 g/mol those molecules contribute 12.0 g.',
        'Check the mass sum. The 13.5 g of metal and the 12.0 g of oxygen account for all 25.5 g. Treating oxygen molecules as if they each contained one oxygen atom would lose half of the gas mass. The two conversion paths make this mistake visible.',
      ],
    },
    problem: {
      title: 'Reconstruct the mass gain of a metal film',
      setup:
        'A virtual sample of magnesium forms magnesium oxide according to 2Mg + O₂ → 2MgO. Use 24.3 g/mol for magnesium and 16.0 g/mol for oxygen atoms. The substrate initially carries 7.29 mg of magnesium. After exposure its mass has risen by 3.20 mg. Assume the only change is oxygen uptake.',
      hint: 'The measured gain is the oxygen mass. Each oxide unit requires one oxygen atom. Convert the gain to moles of atoms before finding the consumed metal.',
      parts: [
        [
          'What would the mass gain be if all the magnesium reacted?',
          'The initial amount is 7.29 / 24.3 = 0.300 mmol of magnesium. Complete conversion requires 0.300 mmol of oxygen atoms. At 16.0 mg per millimole this gives a gain of 4.80 mg. The fully converted layer would weigh 12.09 mg.',
        ],
        [
          'Find the fraction of magnesium consumed and the mass of oxide actually present.',
          'The measured gain represents 3.20 / 16.0 = 0.200 mmol of oxygen atoms. The same amount of magnesium reacted, two thirds of the original amount. It contributed 4.86 mg of metal to the oxide. Adding 3.20 mg gives 8.06 mg of oxide.',
        ],
        [
          'What mass of unreacted metal remains? Check the final measurement.',
          'The metal remaining is 7.29 − 4.86 = 2.43 mg. With 8.06 mg of oxide, the layer now weighs 10.49 mg, a gain of 3.20 mg. The two-component interpretation depends on the assumption that no other substance entered or left.',
        ],
      ],
    },
  },
  limiting: {
    concept: {
      heading: 'Which stock controls the next unit of product?',
      paragraphs: [
        'A factory builds devices from one processor and four memory chips. Twelve processors and thirty chips can supply only seven complete devices if the parts are indivisible. The processor stock is smaller, yet memory runs out first. Divide each supply by its requirement before comparing the results.',
        'For a chemical equation, the coefficients give the requirements in moles. At the scale of a bulk sample, a fractional mole of reaction extent is ordinary. A particle simulation with integer counts must instead decide how many complete events can occur and preserve any leftover particles.',
        'The limiting reactant belongs to a particular starting mixture and a particular reaction. Adding a small amount of the limiting stock can increase the maximum product. Adding more of a stock already in excess leaves the maximum unchanged. Once the limiting identity changes, that prediction reverses.',
        'This is a statement about the upper bound. A slow or reversible process can stop before the limiting inventory is exhausted. Use the bound to check a result, then consider whether the assumed conversion is physically reasonable.',
      ],
    },
    method: {
      heading: 'Plot the maximum yield against one input',
      paragraphs: [
        'Use the model equation 2A + B → 3C. Fix the A stock at 8 mol and vary B. The available A permits four moles of extent. Each mole of B permits one mole of extent, up to that same limit of four.',
        'With 1 mol of B, one mole of extent gives 3 mol of C. With 2 mol of B, the product doubles to 6 mol. With 4 mol of B, both inventories are exhausted together and the product reaches 12 mol.',
        'Now add another mole of B. The maximum remains 12 mol because all eight moles of A are already used. One mole of B stays behind. A graph of maximum product against B rises with slope three until the crossing, then becomes horizontal.',
        'Check a solver on both sides of that crossing and at the exact tie. A solver that divides only by the first coefficient will often pass on one side. The change of slope reveals whether it can correctly switch between the two constraints.',
      ],
    },
    problem: {
      title: 'Resize an inventory without wasting the surplus',
      setup:
        'A model follows 3A + 2B → 4C. The starting inventories are 12 mol of A, 6 mol of B and no C. The target is at least 16 mol of C. Assume complete conversion up to the limiting amount and no other reactions.',
      hint: 'Write a separate upper bound for the extent from each input. To work backwards from the target, divide the desired product by its coefficient.',
      parts: [
        [
          'Calculate the maximum product and both leftovers for the original stocks.',
          'A permits 12 / 3 = 4 mol of extent. B permits 6 / 2 = 3 mol. The smaller bound gives 3 mol of extent and 12 mol of C. The process uses 9 mol of A and all 6 mol of B, leaving 3 mol of A.',
        ],
        [
          'Which extra stock would meet the target? Find the smallest addition.',
          'Sixteen moles of C require 16 / 4 = 4 mol of extent. That consumes 12 mol of A and 8 mol of B. Add 2 mol of B. Both stocks then reach zero together. Adding more A alone would leave the B constraint in place.',
        ],
        [
          'If the original stocks were individual particles and the program added only one B particle, would the product count rise?',
          'The seven B particles would permit three complete events with one B left over. Each event uses two B particles. A fourth event still needs two. A bulk model with 7 mol of B could reach 3.5 mol of extent, giving 14 mol of C. State whether the model counts molecules or moles.',
        ],
      ],
    },
  },
  yield: {
    concept: {
      heading: 'At what stage did the product disappear?',
      paragraphs: [
        'Consider a production line with one target product. Some starting material leaves unchanged. Some becomes a different product. Some of the desired product forms successfully and is then lost during separation. A final weighing by itself cannot distinguish these losses.',
        'Conversion measures the fraction of a chosen reactant that was consumed. Selectivity describes how much of that consumption followed the desired route. When the routes use different amounts per product, compare them on a common basis, such as moles of the starting material consumed.',
        'Recovery describes the fraction of the desired product that reaches the collection vessel. Purity describes the fraction of the collected material that is actually the product. A perfectly pure sample can come from a process with very poor recovery.',
        'For a process audit, collect observations at the transitions between stages. An assay of the mixture before separation helps estimate how much desired product formed. A second assay of the recovered material helps separate loss during collection from loss during reaction.',
      ],
    },
    method: {
      heading: 'Account for losses in sequence',
      paragraphs: [
        'Suppose a model can make 100 g of desired product under ideal conditions. It consumes 80% of the limiting input. If every consumed unit followed the intended route, that would correspond to 80 g of product. Only 75% of the consumed input follows that route, so 60 g actually forms.',
        'The separator recovers 90% of the product that formed. This gives 54 g of pure product. The overall yield is 54%. You can get the same result by multiplying the three fractions, 0.80 × 0.75 × 0.90 = 0.54.',
        'Each fraction acts on a different starting amount. The separator loses 10% of 60 g, which is 6 g. Subtracting ten percentage points from the overall yield would incorrectly treat the separator as if it had received the entire theoretical amount.',
        'The collected mass might be 60 g if it also contains 6 g of other material. The assay would then give 90% purity. Multiplying the collected mass by this fraction recovers the 54 g needed in the yield calculation. The numerical equality of purity and recovery here is accidental.',
      ],
    },
    problem: {
      title: 'Locate the largest loss in a process',
      setup:
        'A hypothetical process has a theoretical yield of 80 g. The measured conversion is 90%. Of the consumed starting material, 75% follows the desired route on a product-equivalent basis. The collected sample weighs 60 g and has purity 81% by mass.',
      hint: 'Follow the theoretical product amount through conversion and selectivity. Use the final assay to calculate pure mass, then compare it with the amount formed.',
      parts: [
        [
          'How much target product formed? How much was collected in pure form?',
          'Conversion leaves 80 × 0.90 = 72 g of potential product. The desired route gives 72 × 0.75 = 54 g. The collection contains 60 × 0.81 = 48.6 g of target product. The remaining 11.4 g consists of other material.',
        ],
        [
          'Find the recovery and overall yield. Which stage has the largest loss in product-equivalent grams?',
          'Recovery is 48.6 / 54 = 90%. Overall yield is 48.6 / 80 = 60.75%. Incomplete conversion costs 8 g of potential product, the competing route costs 18 g and separation costs 5.4 g. The largest loss occurs in the competing route.',
        ],
        [
          'Compare raising recovery to 100% with raising selectivity to 90%, holding the other fractions fixed.',
          'Perfect recovery would deliver the full 54 g that currently forms. With 90% selectivity and the original recovery, the output would be 80 × 0.90 × 0.90 × 0.90 = 58.32 g. The latter change gives a larger improvement in this model. A design decision would also require costs and evidence that the fractions can vary independently.',
        ],
      ],
    },
  },
  redox: {
    concept: {
      heading: 'How can a neutral molecule be oxidised?',
      paragraphs: [
        'Consider carbon monoxide and carbon dioxide. Both molecules have zero total charge. Oxygen usually has oxidation state −2 in these compounds. Carbon must therefore have state +2 in the first molecule and +4 in the second. The carbon has been oxidised even though both molecules are neutral.',
        'Oxidation states use a bookkeeping convention for bonds. Assign the electrons in a bond between different elements to the more electronegative atom. In a bond between identical atoms, divide them equally. Compare the resulting count with the neutral atom’s valence electrons.',
        'For the oxygen in a molecule of oxygen gas, the two atoms share equally and each has state zero. In a typical oxide, the bookkeeping assigns more electrons to oxygen. The decrease in oxidation state records reduction. An atom that supplies the corresponding electrons undergoes oxidation.',
        'A formal electron count is especially useful when the actual charge distribution is continuous. It tells you how many electrons must be accounted for in a reaction. Whether those electrons can be routed through an external circuit depends on the physical arrangement of the system.',
      ],
    },
    method: {
      heading: 'Balance electrons and charge together',
      paragraphs: [
        'Imagine a metal that forms ions with charge +3 and a dissolved ion of charge +2 that becomes a neutral metal. Each atom of the first metal loses three electrons. Each ion of the second metal gains two. One of each would leave a spare electron.',
        'Look for a common electron count. Two atoms of the first metal supply six electrons. Three ions of the second consume six. Combine the two half-reactions and cancel the electron terms. This gives a smallest ratio of two neutral donor atoms to three acceptor ions.',
        'Now check the charges on the combined equation. The three initial ions supply +6. The two final ions also supply +6. The neutral metals contribute zero on their respective sides. Each element also has the same count before and after.',
        'The species that loses electrons is the reducing agent because it enables the other species to gain them. The species that gains electrons is the oxidising agent. Track the change first, then name the agent from its effect on the other partner.',
      ],
    },
    problem: {
      title: 'Reconcile a transfer of electrons',
      setup:
        'In a virtual reaction, each iron ion changes from charge +2 to +3. Each silver ion changes from +1 to neutral silver. A simulator starts with 0.30 mol of the iron ions and 0.20 mol of the silver ions. Assume only these two transformations occur.',
      hint: 'Write the change in charge for one ion of each kind. The number of electrons released must equal the number accepted.',
      parts: [
        [
          'Identify the oxidised and reduced species and the required ratio.',
          'Each iron ion loses one electron, so iron is oxidised. Each silver ion gains one, so silver is reduced. One iron ion supplies exactly one silver ion. The starting iron ion is the reducing agent and the silver ion is the oxidising agent.',
        ],
        [
          'Find the maximum silver amount and the remaining iron inventory.',
          'The silver stock limits the transfer to 0.20 mol of electrons. At that point 0.20 mol of neutral silver and 0.20 mol of iron ions of charge +3 have formed. The remaining iron inventory is 0.10 mol of ions of charge +2.',
        ],
        [
          'A log claims that all the iron changed charge but only 0.20 mol of silver formed. How would you diagnose the inconsistency?',
          'The log releases 0.30 mol of electrons and accounts for only 0.20 mol of them. The ion charges would start at 2 × 0.30 + 0.20 = 0.80 mol of positive charge units and finish at 3 × 0.30 = 0.90 mol. The mismatch of 0.10 mol indicates a missing process or an incorrect inventory.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
