import type { Tutorial } from './types.ts'

export const tutorials = {
  protons: {
    concept: {
      heading: 'Why does the same species change roles?',
      paragraphs: [
        'Imagine a proton moving between two molecules. One molecule has a bond that can release it. The other has an electron pair available to make a new bond. In an aqueous solution the proton is associated with surrounding water molecules. Writing a bare proton is a convenient way to track what moves.',
        'A species that can either donate or accept a proton is called amphiprotic. Water is one example. Hydrogen carbonate is another. It can donate its hydrogen to a suitable base or accept a proton from a suitable acid. The partner and the conditions help decide which process dominates.',
        'Look at the two directions of a reaction. The product left behind by a donor can accept that proton in the reverse direction. The product made by the acceptor can donate it back. This is why the acid and base roles come in conjugate pairs across the arrow.',
        'Charge can help you check a proposed pair. Losing a proton lowers the signed charge by one. Gaining it raises the charge by one. A neutral species can produce either a positive or a negative ion. The initial charge alone does not identify the direction of transfer.',
      ],
    },
    method: {
      heading: 'Write a proton transfer without losing the charge',
      paragraphs: [
        'Take ammonium and hydroxide. Ammonium, NH₄⁺, has one more hydrogen than ammonia. Hydroxide, OH⁻, needs one hydrogen to become water. Move a proton from the nitrogen-containing species to the oxygen-containing one.',
        'The resulting equation is NH₄⁺ + OH⁻ → NH₃ + H₂O. The ammonium charge falls from +1 to zero. The hydroxide charge rises from −1 to zero. The two charges therefore still sum to zero.',
        'For an independent check, count nitrogen, oxygen and hydrogen on each side. The left side has one nitrogen, one oxygen and five hydrogens. The right side has the same counts. The total number of electrons also stays fixed because a proton transfers without an accompanying electron.',
        'A program can verify conservation yet miss which atom carries the proton. Match each product to the reactant with the same non-hydrogen atoms. Then look for the gain and loss of exactly one hydrogen and the corresponding charge change. This separates a proton transfer from an arbitrary rearrangement.',
      ],
    },
    problem: {
      title: 'Trace two transfers through a carbonate system',
      setup:
        'Use carbonic acid, H₂CO₃, hydrogen carbonate, HCO₃⁻, and carbonate, CO₃²⁻. A model allows only proton transfers between these three forms and water. Ignore gas exchange and other reactions. Each question asks for an inventory check, without predicting the equilibrium position.',
      hint: 'Keep the carbon and all three oxygen atoms together. Write the charge change beside each proton gained or lost.',
      parts: [
        [
          'If carbonic acid donates one proton to water, identify the products and the conjugate pairs.',
          'The acid becomes HCO₃⁻ and water becomes H₃O⁺. The pairs are carbonic acid with hydrogen carbonate and hydronium with water. The products carry charges −1 and +1, which add to zero just as on the reactant side.',
        ],
        [
          'If hydrogen carbonate donates another proton to another water molecule, what changes?',
          'The remaining carbon species becomes CO₃²⁻ and the second water becomes another hydronium ion. The second step starts at total charge −1 and ends at −2 + 1 = −1. Across both steps the two hydronium ions balance the doubly charged carbonate.',
        ],
        [
          'Could hydrogen carbonate accept a proton instead? Show a valid equation using hydronium.',
          'Hydrogen carbonate can accept a proton from hydronium to form carbonic acid and water. The left charges sum to zero and both products are neutral. This reverses the first step. The same intermediate acted as a donor in the second step and an acceptor here.',
        ],
      ],
    },
  },
  ph: {
    concept: {
      heading: 'What does a pH sensor actually measure?',
      paragraphs: [
        'Imagine two samples with the same concentration of hydronium. In one, other dissolved ions alter the interactions around each hydronium ion. The two samples can have different chemical effects. Activity accounts for this effective concentration relative to a reference state.',
        'For a dilute classroom model the activity is close to the numerical concentration in moles per litre. In a more concentrated solution you need an activity coefficient. Multiply the concentration relative to the standard concentration by that coefficient. The result is dimensionless, as required for a logarithm.',
        'A pH electrode produces an electrical signal. Calibration with reference buffers connects that signal to a pH scale. The response can depend on temperature and on the condition of the electrode. A reading with two decimal places still needs a calibration check.',
        'An error of 0.30 pH units can be large in chemical terms. Ten raised to 0.30 is about two. The reading can therefore imply nearly twice the activity of another reading just three tenths away. Translate a quoted error back into an activity ratio before judging its importance.',
      ],
    },
    method: {
      heading: 'Include water when the acid is very dilute',
      paragraphs: [
        'At 25 °C, take the water ion product as 10⁻¹⁴. A dilute strong monoprotic acid adds negative counterions at a concentration of 10⁻⁷ M. The total positive charge from hydronium must balance those counterions and the hydroxide from water.',
        'Call the numerical hydronium concentration h. The hydroxide concentration is then 10⁻¹⁴ divided by h. Charge balance says that h equals the acid concentration plus this hydroxide contribution. Multiply through by h to get h² − 10⁻⁷ × h − 10⁻¹⁴ = 0.',
        'The two roots have opposite signs. A concentration must be positive, so choose the root near 1.618 × 10⁻⁷ M. The corresponding pH is about 6.79. Treating the acid as the only source of hydronium would give exactly seven. The correction is substantial because the acid concentration is comparable with the ions already present in pure water.',
        'Try a still smaller amount of acid. The hydronium and hydroxide concentrations approach equality and the pH approaches seven from below. The ideal calculation shows why repeatedly diluting a strong acid with pure water cannot push it into the basic range.',
      ],
    },
    problem: {
      title: 'Interpret an alarm on a logarithmic scale',
      setup:
        'A sensor records pH 5.20 and then 4.70 at the same temperature. The alarm should trigger if hydrogen ion activity rises by a factor of at least three. Each pH measurement can be wrong by up to 0.05 in either direction. Treat these as worst-case bounds.',
      hint: 'Subtract the later pH from the earlier pH to find the logarithm of the activity ratio. Consider opposite errors at the two endpoints.',
      parts: [
        [
          'What increase does the central estimate imply?',
          'The pH drop is 0.50. The activity ratio is ten raised to 0.50, approximately 3.16. The later activity is about 2.00 × 10⁻⁵ and the earlier one about 6.31 × 10⁻⁶. The central estimate exceeds the threefold threshold.',
        ],
        [
          'Find the lowest and highest activity ratios consistent with the stated errors.',
          'The smallest pH drop is 5.15 − 4.75 = 0.40. The largest is 5.25 − 4.65 = 0.60. The corresponding ratios are about 2.51 and 3.98. The interval includes three, so the measurements alone cannot certify that the threshold was crossed.',
        ],
        [
          'What if the only error were a constant additive offset in both readings?',
          'The same offset would cancel in the subtraction. The ratio would still be about 3.16, even though both absolute activities could be wrong. This is why it matters whether errors are independent, shared or drifting over time.',
        ],
      ],
    },
  },
  strength: {
    concept: {
      heading: 'Why can dilution increase the fraction that dissociates?',
      paragraphs: [
        'A weak acid exists in solution as a mixture of protonated molecules and their conjugate base. Dilution initially lowers the concentrations of both forms and of hydronium. The equilibrium expression contains a product of two concentrations above a single concentration. The product falls more strongly than the denominator.',
        'The reaction quotient is then below its former equilibrium value. More acid can dissociate to restore the balance. The fraction dissociated increases. The concentration of hydronium can still decrease because the released protons now occupy a larger volume.',
        'Strength describes an equilibrium constant for a particular reaction and solvent. Dissociation fraction describes a particular sample. A weak acid can be substantially dissociated in a very dilute solution and only slightly dissociated in a more concentrated one.',
        'A conjugate base also has an equilibrium with water. The stronger the acid, the weaker its conjugate base in the same solvent. The two reactions combine to give the water ionisation reaction, so their equilibrium constants multiply to the water ion product.',
      ],
    },
    method: {
      heading: 'Solve the weak-acid equation before making an approximation',
      paragraphs: [
        'Suppose an ideal weak acid starts at 0.000600 M and has dissociation constant 0.000100. Ignore the contribution from water. If x dissociates, the concentrations of hydronium and conjugate base are both x. The undissociated acid concentration is 0.000600 − x.',
        'Multiply both sides of the equilibrium expression by the undissociated concentration. The result is x² + 0.000100x − 0.0000000600 = 0. The positive root is 0.000200. The other root would give negative concentrations and must be discarded.',
        'Substitute the root back into the ratio. The numerator is 0.000200 squared and the denominator is 0.000400. The quotient is 0.000100, as required. One third of the original acid dissociated. This is too large a change to ignore in the denominator.',
        'The square-root approximation would give about 0.000245 M, roughly 22% high. The exact model gives pH about 3.70. Because pH is logarithmic, the numerical pH error looks smaller than the relative error in concentration.',
      ],
    },
    problem: {
      title: 'Decide which approximation to trust',
      setup:
        'Two solutions of the same weak acid have initial concentrations 0.0100 M and 0.000200 M. Use an ideal dissociation constant of 0.000100 and ignore water autoionisation. A calculation is allowed to use the square-root estimate only when the predicted dissociation fraction is at most 5%.',
      hint: 'Try the approximate calculation first. For the exact calculation use the positive root of x² + Kₐx − KₐC = 0.',
      parts: [
        [
          'Which sample passes the stated approximation test?',
          'The square-root estimates are 0.00100 and about 0.000141 M. Dividing by the respective starting concentrations gives 10% and about 70.7%. Both exceed the chosen limit. The second estimate is especially doubtful because it removes most of the starting acid.',
        ],
        [
          'Find the exact hydronium concentration and fraction dissociated for each sample.',
          'For the concentrated sample the positive root is about 0.000951 M, or 9.51% dissociated. For the other sample, x = 0.000100 M gives x² / (0.000200 − x) = 0.000100. Exactly half of that sample dissociates in this model.',
        ],
        [
          'Which solution has lower pH? How can the other solution have the higher fraction dissociated?',
          'The first concentration gives pH about 3.02, while the second gives pH 4.00. The second sample starts with fifty times less acid per litre. Dissociating half of that smaller inventory supplies less hydronium than dissociating about a tenth of the larger inventory.',
        ],
      ],
    },
  },
  buffer: {
    concept: {
      heading: 'Where does an added proton go?',
      paragraphs: [
        'A buffer contains a weak acid and its conjugate base. Label the acid HA and the base A⁻. A proton added to the solution can join a base ion to form HA. This converts one member of the pair into the other. The combined number of acid and base units stays fixed.',
        'Adding a strong base has the opposite effect. It removes a proton from HA, leaving A⁻. In either case the added material changes both parts of the ratio. A calculation that subtracts from one inventory but forgets to add to the other misses half of the chemical bookkeeping.',
        'The two components have different jobs. A large base inventory helps absorb added acid. A large acid inventory helps absorb added base. A mixture with equal inventories is a useful starting point when you expect disturbances in either direction.',
        'A large volume of dilute buffer and a small volume of concentrated buffer can contain the same total amount of the pair. They may respond similarly to a fixed number of added millimoles in the simple ratio model. Their response to a dose specified per litre can differ.',
      ],
    },
    method: {
      heading: 'Derive the buffer equation from the equilibrium ratio',
      paragraphs: [
        'Use the dilute model for HA in water. Each bracket gives a concentration relative to one mole per litre. The equilibrium relation is Kₐ ≈ [H₃O⁺] × [A⁻] / [HA]. Multiply both sides by [HA] / [A⁻] to isolate hydronium. This gives [H₃O⁺] ≈ Kₐ × [HA] / [A⁻].',
        'Take the negative base-ten logarithm of both sides. The product becomes a sum. The first term is −log₁₀ Kₐ, which is pKₐ. The second term is −log₁₀([HA] / [A⁻]). Reversing the ratio reverses the sign of its logarithm. This leaves pH ≈ pKₐ + log₁₀([A⁻] / [HA]).',
        'Suppose pKₐ is 5.00 and the buffer contains 8 mmol of acid and 12 mmol of base. Both share the same volume. The volume factors cancel in the ratio, giving 12 / 8 = 1.5. The starting pH is 5.00 + log₁₀ 1.5 ≈ 5.18.',
        'Now add 4 mmol of strong acid in the model. The base falls to 8 mmol and the acid rises to 12 mmol. The ratio becomes 8 / 12. The logarithm changes sign because the new ratio is the reciprocal of the old one. The pH becomes about 4.82. The two values lie equally far from pKₐ.',
      ],
    },
    problem: {
      title: 'Design a buffer for a two-sided disturbance',
      setup:
        'A virtual instrument needs a buffer with pKₐ 5.00 to stay between pH 4.70 and 5.30. Compare two samples. The first has 6 mmol each of acid and conjugate base. The second has 12 mmol each. Consider separate additions of 3 mmol of strong acid or 3 mmol of strong base. Assume ideal behaviour.',
      hint: 'Both samples start at pH 5.00. For each addition, transfer three millimoles from one partner to the other before calculating the ratio.',
      parts: [
        [
          'Find the pH range reached by the smaller buffer.',
          'Added acid gives 9 mmol of acid and 3 mmol of base. The pH becomes 5.00 + log₁₀(3/9) ≈ 4.52. Added base gives the reciprocal ratio and pH about 5.48. Both readings fall outside the requested interval.',
        ],
        [
          'Check the larger buffer and explain why it responds differently.',
          'Added acid gives a base-to-acid ratio of 9 / 15 and pH about 4.78. Added base gives 15 / 9 and pH about 5.22. The same dose changes a smaller fraction of each inventory, so both readings stay inside the specified range.',
        ],
        [
          'How much of each partner would an initially balanced buffer need at minimum?',
          'Let each starting amount be x mmol. Call the largest permitted ratio r. It is ten raised to 0.30, about 1.995. For added base, set (x + 3) / (x − 3) = r. Multiply through by x − 3 and collect the terms in x. This gives x(r − 1) = 3(r + 1), so x ≈ 9.03 mmol. Added acid gives the reciprocal ratio and the same limit. In practice, choose a margin for uncertainty.',
        ],
      ],
    },
  },
  titration: {
    concept: {
      heading: 'Which point on the curve tells you what?',
      paragraphs: [
        'A titration curve records pH against the volume of added reagent. At equivalence the amount supplied is exactly what the chemical equation requires. An observed colour change or an instrument threshold provides an estimate of that volume. The two events can occur at slightly different volumes.',
        'A strong acid and a strong base leave an ideal neutral solution at equivalence near room temperature. A weak acid and a strong base leave the conjugate base of the weak acid. That base can take a proton from water and produce hydroxide. The equivalence pH is then above seven at 25 °C.',
        'The halfway point of a weak monoprotic acid titration is particularly informative. Half the acid has been converted to its conjugate base. The two amounts are approximately equal, so the buffer equation gives pH close to the acid’s pKₐ.',
        'The volume at equivalence gives the initial amount of acid. The pH at half equivalence estimates its strength. These two readings answer different questions about the sample. A complete trace can provide information that a single endpoint misses.',
      ],
    },
    method: {
      heading: 'Compute a curve near equivalence without taking a logarithm of zero',
      paragraphs: [
        'In the ideal strong-acid and strong-base model, divide the acid amount minus the base amount by the combined volume. Call this signed excess d. At 25 °C, the numerical hydronium concentration h and hydroxide concentration satisfy h − hydroxide = d and their product is 10⁻¹⁴.',
        'Replace hydroxide by 10⁻¹⁴ divided by h and multiply through by h. The result is h² − dh − 10⁻¹⁴ = 0. Use the positive root. At d equal to zero, the root is 10⁻⁷, giving pH seven without a special rule for a zero logarithm.',
        'For d equal to 10⁻⁶, the positive root is about 1.010 × 10⁻⁶ and the pH is about 5.996. For d equal to −10⁻⁶, the roles of hydronium and hydroxide reverse and the pH is about 8.004. The two values lie symmetrically around seven for equal excess magnitudes.',
        'In computer arithmetic, a large negative d can cause cancellation when the positive root subtracts two nearly equal numbers. Calculate the larger hydroxide concentration using the positive excess magnitude, then divide the water ion product by that value to recover hydronium.',
      ],
    },
    problem: {
      title: 'Read a weak acid from a titration trace',
      setup:
        'An idealised 25.0 mL sample contains a weak monoprotic acid. A 0.100 M strong base reaches equivalence after 30.0 mL. At 15.0 mL the recorded pH is 5.00. Assume additive volumes, a dilute buffer model before equivalence and a temperature of 25 °C.',
      hint: 'Use the equivalence volume for the initial inventory. Use the half-equivalence pH for the dissociation constant and the remaining acid-to-base ratio for intermediate points.',
      parts: [
        [
          'Find the original acid concentration and estimate its pKₐ.',
          'Equivalence requires 30.0 × 0.100 = 3.00 mmol of base, matching 3.00 mmol of acid. The original concentration is 3.00 / 25.0 = 0.120 M. At 15.0 mL the acid and conjugate base amounts are approximately equal, giving pKₐ about 5.00.',
        ],
        [
          'Estimate the pH after 20.0 mL of base.',
          'The base has converted 2.00 mmol of acid into conjugate base, leaving 1.00 mmol of acid. Both share the same volume. The ratio is two, so pH ≈ 5.00 + log₁₀ 2 ≈ 5.30.',
        ],
        [
          'Estimate the pH at equivalence and explain why the buffer expression fails there.',
          'The conjugate base concentration is 3.00 / 55.0 ≈ 0.0545 M. Its base constant is 10⁻¹⁴ divided by 10⁻⁵, or 10⁻⁹. The square-root estimate gives hydroxide about 7.39 × 10⁻⁶ M, so pH is about 8.87. The stoichiometric acid inventory is exhausted and the conjugate base now reacts with water.',
        ],
      ],
    },
  },
  'solubility-product': {
    concept: {
      heading: 'Why does a small concentration change matter so much?',
      paragraphs: [
        'The ion product multiplies activities. For a salt that releases two anions per metal ion, the anion activity enters twice. Doubling it at fixed metal activity multiplies the product by four. A small error in one ion measurement can therefore move a predicted mixture across the saturation boundary.',
        'There is a useful distinction between a source and a species. Two different compounds can both contribute the same dissolved ion. Add all contributions to the free ion inventory before calculating its activity. The solubility product depends on the ions available at equilibrium.',
        'Other reactions can tie up those ions. A metal bound in a soluble complex contributes to the total metal assay. Only the free metal activity enters the simple dissolution equation. A total concentration can therefore overstate the tendency to precipitate.',
        'A solid also has to be present for a saturated equilibrium with that solid. A solution with too little material to reach saturation can remain clear at an ion product below the solubility product. Always check the amount available before imposing equality.',
      ],
    },
    method: {
      heading: 'Estimate the effect of a common ion and check the shortcut',
      paragraphs: [
        'Consider a hypothetical one-to-one salt with solubility product 10⁻⁸. In pure water the two ion concentrations are equal in the dilute model. Their product gives the square of the molar solubility, so the solubility is 0.000100 M.',
        'Now start with 0.0100 M of the anion from another source. If s mol per litre of salt dissolves, the metal concentration is s and the anion concentration is 0.0100 + s. The product is s times that sum.',
        'If the contribution s is small, approximate the anion concentration by 0.0100 M. Dividing the solubility product by that concentration gives s about 0.00000100 M. This is a hundredfold reduction from the pure-water value.',
        'Check the assumption. The estimated extra anion is only 0.01% of the original amount. Substituting the estimate gives an ion product of 1.0001 × 10⁻⁸, very close to the target. The same shortcut would fail if the original anion concentration were comparable to the solubility in pure water.',
      ],
    },
    problem: {
      title: 'How much solid forms after mixing?',
      setup:
        'Mix equal volumes of two virtual solutions. One supplies 0.000600 M of a metal ion and the other supplies 0.000600 M of a matching anion. They form a one-to-one solid with solubility product 10⁻⁸. The combined volume is 0.500 L. Use ideal activities, additive volumes and no other reactions.',
      hint: 'First apply dilution. Since each unit of solid removes one ion of each kind, the two free concentrations remain equal throughout precipitation.',
      parts: [
        [
          'Calculate the initial ion product in the combined volume.',
          'Each concentration halves to 0.000300 M. Their product is 9 × 10⁻⁸, nine times the solubility product. The mixture is supersaturated in this model, so precipitation is favoured.',
        ],
        [
          'Find the final free concentrations and the amount of solid formed at equilibrium.',
          'Equal free concentrations must each be the square root of 10⁻⁸, or 0.000100 M. Each decreases by 0.000200 M. Multiplying by 0.500 L gives 0.000100 mol of solid. The leftover free ions each amount to 0.000050 mol.',
        ],
        [
          'Suppose the vessel is diluted to 5.00 L with all the solid still present. Does any solid remain at equilibrium?',
          'The total amount of each ion, including the solid, is 0.000150 mol. If all of it dissolves, each concentration becomes 0.000030 M. Their product is 9 × 10⁻¹⁰, below the limit. Complete dissolution is possible and the final solution is unsaturated.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
