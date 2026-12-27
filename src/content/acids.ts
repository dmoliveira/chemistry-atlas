import { tutorials } from './tutorials/acids.ts'
import { further } from './further/acids.ts'
import { sessions } from './sessions/acids.ts'
import { type Lesson, choice, number } from './schema.ts'
export const acids: Lesson[] = [
  {
    id: 'protons',
    session: sessions.protons,
    tutorial: tutorials.protons,
    further: further.protons,
    title: 'Acids, bases & conjugate pairs',
    ask: 'How can the same water molecule play either role in a proton transfer?',
    idea: 'In the Brønsted–Lowry model an acid donates a proton and a base accepts one. What remains after an acid donates is its conjugate base. Adding a proton to a base produces its conjugate acid. Conjugate partners differ by one H⁺, so both atom count and charge change.\n\nWater can accept a proton to become hydronium, H₃O⁺, or donate one to become hydroxide, OH⁻. The other participant helps determine which role dominates. In aqueous equations H⁺ often abbreviates the hydrated proton.',
    rule: 'HA + H₂O ⇌ H₃O⁺ + A⁻',
    revisit: 'bond-types',
    pause: 'If the water donates a proton, how must its charge change for total charge to balance?',
    worked: [
      'In NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, ammonia gains H⁺ and acts as a base.',
      'Water donates H⁺ and acts as an acid. The pairs are NH₄⁺/NH₃ and H₂O/OH⁻.',
      'Check the net charge. The neutral left side matches +1 − 1 on the right.',
    ],
    connection:
      'A program that enumerates protonation states must update the charge alongside the hydrogen count. Keeping the old charge silently breaks both electrostatic energy and mass spectra.',
    hints: [
      'Remove one H⁺. Track both the hydrogen count and the change in charge of the remaining species.',
      'Add one proton to water. Count the new hydrogens and update the charge before matching the formula.',
    ],
    checks: [
      choice(
        'What is the conjugate base of HCO₃⁻?',
        'CO₃²⁻',
        'H₂CO₃',
        'HCO₃²⁻',
        'Remove one H⁺. The charge decreases from −1 to −2.',
      ),
      choice(
        'Which species is the conjugate acid of H₂O?',
        'H₃O⁺',
        'OH⁻',
        'O₂',
        'Accepting one proton adds one hydrogen and one positive charge.',
      ),
    ],
    recall: ['What identifies a conjugate pair?', 'The two species differ by exactly one proton.'],
  },
  {
    id: 'ph',
    session: sessions.ph,
    tutorial: tutorials.ph,
    further: further.ph,
    title: 'Reading the pH scale',
    ask: 'What does a two-unit drop in pH actually measure?',
    idea: 'The pH is the negative base-ten logarithm of hydrogen ion activity. Activity is dimensionless. For a dilute ideal solution, use the numerical hydronium concentration in mol/L as an approximation. A lower pH corresponds to greater hydrogen ion activity.\n\nA base-ten logarithm answers a question. What power of ten gives this value? For 0.001 the exponent is minus three. The leading minus sign in the pH definition changes that to positive three. Moving down one pH unit multiplies activity by ten. Moving down two units multiplies it by a hundred.\n\nAt 25 °C the water ion product Kw is about 10⁻¹⁴. This gives pH + pOH ≈ 14. Neutrality means equal activities of hydronium and hydroxide in the usual model. Its pH changes with temperature. Concentrated solutions need activity corrections.',
    rule: 'pH = −log₁₀ a(H⁺)     ·     a(H⁺) = 10⁻ᵖᴴ',
    revisit: 'molarity',
    pause: 'Would tenfold dilution change this pH by ten units or one? Predict the direction as well.',
    worked: [
      'A dilute solution has [H₃O⁺] = 2.0 × 10⁻⁴ M. Split the logarithm into log₁₀ 2 and −4.',
      'The pH is 4 − 0.301 = 3.699, about 3.70.',
      'Tenfold dilution of an ideal strong acid here gives about pH 4.70. Near neutrality the contribution from water matters.',
    ],
    connection:
      'A pH sensor signal is logarithmic in activity. An average of pH readings represents a geometric mean of activities. Mixing solutions can also cause reactions, so a simple average rarely predicts the result.',
    hints: [
      'The base-ten logarithm of a power of ten is its exponent. Remember the sign in front of the logarithm.',
      'Each one-unit drop in pH multiplies the activity by ten. Count the steps and combine their factors.',
    ],
    checks: [
      number(
        'Estimate pH for [H₃O⁺] = 10⁻⁵ mol/L under dilute ideal conditions.',
        5,
        '',
        'The logarithm is −5 and the leading minus changes the sign.',
      ),
      number(
        'By what factor is hydrogen ion activity higher at pH 3 than at pH 5?',
        100,
        '×',
        'Two pH units correspond to a factor of 10².',
      ),
    ],
    recall: [
      'What happens to hydrogen ion activity when pH rises by one?',
      'It decreases by a factor of ten.',
    ],
  },
  {
    id: 'strength',
    session: sessions.strength,
    tutorial: tutorials.strength,
    further: further.strength,
    title: 'Strength versus concentration',
    ask: 'Can a weak acid produce a lower pH than a much more dilute strong acid?',
    idea: 'Acid strength describes the position of a proton-transfer equilibrium in a particular solvent. A strong acid transfers its proton nearly completely in dilute water. A weak acid reaches equilibrium with an appreciable amount of unreacted acid. Concentration describes how much was introduced per volume. These are independent ideas.\n\nFor weak HA at initial concentration C, set x equal to the concentration dissociated. Ignoring background ions and approximating activities with concentrations gives Kₐ ≈ x²/(C−x) using molar numerical values. Check that x is small relative to C before dropping it from the denominator.',
    rule: 'When x ≪ C and water contributes negligibly, x ≈ √(Kₐ C).',
    revisit: 'ph',
    pause:
      'A second sample is a strong acid at only 0.00010 M. Does the stronger acid necessarily give the lower pH?',
    worked: [
      'Let Kₐ = 1.0 × 10⁻⁵ and C = 0.10 M. The square-root estimate is 0.0010 M.',
      'This is only 1% of the original amount, so neglecting x in C−x is reasonable. The estimated pH is 3.00.',
      'An ideal 0.00010 M strong monoprotic acid gives pH near 4.00. Here the more concentrated weak acid gives the lower pH.',
    ],
    connection:
      'Use a cheap approximation as a first guess. Compare its predicted dissociation fraction with the allowed error, then solve the full equation if needed.',
    hints: [
      'Look for an equilibrium property of the acid in its solvent that persists when you change sample size.',
      'Multiply the numerical values of Kₐ and C in the stated convention. Take a square root, then compare with C.',
    ],
    checks: [
      choice(
        'Which parameter describes acid strength at fixed conditions?',
        'Kₐ',
        'Sample volume',
        'Total moles weighed',
        'Kₐ measures the proton-transfer equilibrium.',
      ),
      number(
        'Estimate x for Kₐ = 10⁻⁶ and C = 0.010 M in the small-x model.',
        0.0001,
        'M',
        'The square root of 10⁻⁸ is 10⁻⁴.',
        0.000001,
      ),
    ],
    recall: [
      'Which ratio checks the small-dissociation approximation?',
      'Compare the predicted x with the initial concentration C.',
    ],
    lab: 'buffer',
  },
  {
    id: 'buffer',
    session: sessions.buffer,
    tutorial: tutorials.buffer,
    further: further.buffer,
    title: 'Buffers & logarithmic ratios',
    ask: 'Why can two solutions have the same pH but respond differently to added acid?',
    idea: 'A buffer contains appreciable amounts of a weak acid and its conjugate base. Added strong acid consumes some conjugate base. Added strong base consumes some weak acid. The ratio of the two components changes gradually while both inventories remain large compared with the addition.\n\nThe Henderson–Hasselbalch relationship follows from the acid equilibrium. In dilute buffer calculations use concentration ratios, or mole ratios in a common final volume. Apply neutralisation first. When a component runs out the simple buffer estimate fails.',
    rule: 'pH ≈ pKₐ + log₁₀([A⁻] / [HA])',
    revisit: 'strength',
    pause:
      'After the added acid is consumed, is the base-to-acid ratio above or below one? Which side of pKₐ follows?',
    worked: [
      'A buffer starts with 10 mmol A⁻ and 10 mmol HA, pKₐ = 4.76. The ratio is one and pH ≈ 4.76.',
      'In the model, 2 mmol of added strong acid convert 2 mmol A⁻ into HA. The new ratio is 8 / 12.',
      'The new pH is 4.76 + log₁₀(8/12) ≈ 4.58. A buffer with smaller total amounts would change more.',
    ],
    connection:
      'A control algorithm needs both the measured pH and an estimate of buffer capacity. The same correction applied to two different inventories can produce very different responses.',
    hints: [
      'Find the base-ten logarithm of the base-to-acid ratio. Apply that signed offset to pKₐ.',
      'Imagine converting the same number of base particles into acid in each sample. Which ratio moves less?',
    ],
    checks: [
      number(
        'A buffer has pKₐ = 6.2 and a base-to-acid ratio of 10. Estimate pH.',
        7.2,
        '',
        'The log of ten is one. Add it to 6.2.',
        0.01,
      ),
      choice(
        'Which buffer resists a fixed small acid addition better at equal volume and equal starting ratio?',
        'The one with more of both components',
        'The more dilute one',
        'Both always change identically',
        'A larger inventory experiences a smaller fractional change in its ratio.',
      ),
    ],
    recall: [
      'What does an equal base and acid ratio imply in the ideal buffer model?',
      'The logarithm is zero, so pH equals pKₐ.',
    ],
    lab: 'buffer',
  },
  {
    id: 'titration',
    session: sessions.titration,
    tutorial: tutorials.titration,
    further: further.titration,
    title: 'A titration in three regions',
    ask: 'Why can one small step in added volume create a large jump in pH?',
    idea: 'In a strong monoprotic acid and strong base model, each hydroxide consumes one hydronium. Before equivalence the excess acid determines pH. At equivalence, ideal spectator ions leave water to set the pH. Beyond equivalence use the excess base to calculate pOH. Include the total mixed volume in both outer regions.\n\nAn indicator endpoint is an observed colour change. An equivalence point is a stoichiometric condition. They can differ. Weak acid titrations have additional equilibria and can reach equivalence above pH seven at 25 °C.',
    rule: 'For 1:1 neutralisation at equivalence     cₐVₐ = cᵦVᵦ',
    revisit: 'limiting',
    pause:
      'At 30.0 mL, which ion remains in excess? Predict whether the pH should be above or below seven.',
    worked: [
      'A virtual sample contains 25.0 mL of 0.10 M strong acid. Its amount is 2.50 mmol.',
      'With 20.0 mL of 0.10 M strong base added, excess acid is 0.50 mmol in 45.0 mL. The pH is about 1.95.',
      'At 25.0 mL added there is no excess. In this ideal strong pair at 25 °C, pH ≈ 7.00.',
      'At 30.0 mL the excess is 0.50 mmol of hydroxide in 55.0 mL. The concentration is about 0.00909 M. This gives pOH ≈ 2.04 and pH ≈ 11.96.',
    ],
    connection:
      'Adaptive sampling can use smaller virtual volume increments near a steep slope. Estimate the derivative with adjacent data and check how the inferred endpoint changes when the grid is refined.',
    hints: [
      'Convert the initial acid volume to mmol using the given molarity. How many mL of base supply the same mmol?',
      'Draw a balance of the two reacting ions. After they cancel in pairs, which one remains unpaired?',
    ],
    checks: [
      number(
        'How many mL of 0.20 M base reach equivalence with 30 mL of 0.10 M monoprotic acid in a 1:1 reaction?',
        15,
        'mL',
        '3.0 mmol divided by 0.20 mmol/mL gives 15 mL.',
      ),
      choice(
        'After equivalence in a strong acid sample titrated with strong base, what mainly sets the pH?',
        'Excess hydroxide',
        'The initial acid amount alone',
        'The salt colour',
        'After the initial acid is consumed, extra strong base gives excess hydroxide.',
      ),
    ],
    recall: [
      'What is the difference between endpoint and equivalence?',
      'An endpoint is detected experimentally. Equivalence follows the reaction stoichiometry.',
    ],
  },
  {
    id: 'solubility-product',
    session: sessions['solubility-product'],
    tutorial: tutorials['solubility-product'],
    further: further['solubility-product'],
    title: 'Predicting precipitation',
    ask: 'Will a clear solution stay clear when a second dissolved salt is present?',
    idea: 'A sparingly soluble solid in contact with a saturated solution establishes a dissolution equilibrium. Its solubility product Kₛₚ contains the dissolved ion activities raised to stoichiometric powers. Use the current ion product Q to test for supersaturation.\n\nIf Q exceeds Kₛₚ, precipitation is thermodynamically favoured. Forming the first stable solid cluster can still take time. If Q is smaller, more of an available solid can dissolve. A common ion can lower the equilibrium amount that dissolves.',
    rule: 'For MX₂(s) ⇌ M²⁺ + 2X⁻     Kₛₚ = a(M²⁺) a(X⁻)²',
    revisit: 'solubility',
    pause:
      'How many powers of s appear in the expression? Choose the inverse operation that will recover s.',
    worked: [
      'A hypothetical MX₂ solid dissolves in pure water with molar solubility s. The ion concentrations are s and 2s.',
      'Under a dilute approximation, Kₛₚ ≈ s(2s)² = 4s³ with s expressed numerically in mol/L.',
      'If Kₛₚ = 4 × 10⁻¹², then s³ = 10⁻¹². The molar solubility is 10⁻⁴ M.',
    ],
    connection:
      'Scale in cooling channels changes heat transfer. Track an ion product alongside temperature and concentration. Supersaturation flags a possibility, while deposits depend on kinetic and surface effects.',
    hints: [
      'Each formula unit releases one of each ion. Express both concentrations as s, then multiply them in the dilute approximation.',
      'If the ion product is too large, which process could reduce the dissolved ion activities?',
    ],
    checks: [
      number(
        'For a 1:1 salt MX with Kₛₚ = 10⁻⁸, estimate its molar solubility in pure water.',
        0.0001,
        'mol/L',
        'With equal ion concentrations, s² = 10⁻⁸.',
        0.000001,
      ),
      choice(
        'What does Q > Kₛₚ indicate?',
        'Precipitation is favoured',
        'The solution must be unsaturated',
        'All ions instantly disappear',
        'The reverse of dissolution lowers Q. Nucleation can delay a visible solid.',
      ),
    ],
    recall: [
      'Why does a common ion often reduce solubility?',
      'Its presence raises the ion product so less solid must dissolve to reach Kₛₚ.',
    ],
    lab: 'equilibrium',
  },
]
