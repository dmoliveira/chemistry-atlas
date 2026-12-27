import { tutorials } from './tutorials/mixtures.ts'
import { further } from './further/mixtures.ts'
import { sessions } from './sessions/mixtures.ts'
import { type Lesson, choice, number } from './schema.ts'
export const mixtures: Lesson[] = [
  {
    id: 'pressure',
    session: sessions.pressure,
    tutorial: tutorials.pressure,
    further: further.pressure,
    title: 'Pressure from moving particles',
    ask: 'Why does trapping the same gas in a smaller space raise its pressure?',
    idea: 'Gas molecules continually exchange momentum with the walls of a container. Pressure measures the force perpendicular to a surface per unit area. One pascal is one newton per square metre. A kilopascal is a thousand pascals. In an ideal gas at constant temperature, the average translational kinetic energy stays fixed. Reducing the volume gives more frequent collisions per unit wall area.\n\nPressure in the gas law is absolute. A gauge may display the difference between a gas and the room. Add the local atmospheric pressure before taking pressure ratios. A negative gauge reading can correspond to a positive absolute pressure.',
    rule: 'P = F / A     ·     1 Pa = 1 N/m²     ·     P₁V₁ = P₂V₂ at fixed n and T',
    revisit: 'particles',
    pause:
      'Would an absolute pressure sensor and a gauge referenced to the room display the same number?',
    worked: [
      'An ideal gas occupies 6 L at an absolute pressure of 100 kPa. Its temperature and amount stay fixed.',
      'Reduce the model volume to 4 L. The pressure–volume product remains 600 kPa·L.',
      'Divide by the new volume. The pressure becomes 150 kPa absolute, or 50 kPa above a 100 kPa room.',
    ],
    connection:
      'A data logger needs to distinguish absolute and gauge pressure. A simulation can pass every unit check and still make the wrong prediction if the reference is missing.',
    hints: [
      'Keep the product of pressure and volume fixed. Expansion should reduce the collision rate per unit wall area.',
      'A negative gauge reading places the gas below the room pressure. Use the room as the zero of the gauge scale.',
    ],
    checks: [
      number(
        'A 2 L ideal gas at 120 kPa expands to 3 L at fixed amount and temperature. What is its final pressure?',
        80,
        'kPa',
        'The volume grows by 3/2. Multiply the initial pressure by the inverse ratio, 120 × 2 / 3 = 80 kPa.',
      ),
      number(
        'A gauge reads −20 kPa relative to a 101 kPa room. What is the absolute pressure?',
        81,
        'kPa',
        'Add the signed gauge value to the room pressure.',
      ),
    ],
    recall: [
      'What does the pressure gauge zero usually represent?',
      'A gauge pressure of zero means the same pressure as its reference, usually the surroundings.',
    ],
  },
  {
    id: 'ideal-gas',
    session: sessions['ideal-gas'],
    tutorial: tutorials['ideal-gas'],
    further: further['ideal-gas'],
    title: 'The ideal gas law',
    ask: 'Can a temperature reading alone tell you how much gas is in a chamber?',
    idea: 'Pressure, volume, amount and absolute temperature are linked by an equation of state. Treating particles as point-like and neglecting intermolecular attractions gives the ideal gas law. The approximation works best at relatively low densities and away from condensation.\n\nUse kelvin for temperature ratios. The zero of the Celsius scale is arbitrary for molecular motion. The value of the gas constant R depends on the units, so check that both sides of the equation represent energy.',
    rule: 'PV = nRT     ·     R ≈ 8.314 kPa·L/(mol·K)     ·     T(K) = t(°C) + 273.15',
    revisit: 'pressure',
    pause:
      'What fractional change in pressure would you expect if only the absolute temperature rose by a tenth?',
    worked: [
      'Consider 0.500 mol in a 12.0 L chamber at 300 K. Rearrange to P = nRT / V.',
      'Compute 0.500 × 8.314 × 300 / 12.0 = 103.925 kPa. Report about 104 kPa.',
      'At the same volume and amount, 330 K raises the pressure by 10%. Compare 330 / 300 with the pressure ratio.',
    ],
    connection:
      'A pressure sensor and a temperature probe can estimate remaining gas if the chamber volume is known. A large residual may indicate a leak, a biased sensor or failure of the ideal model.',
    hints: [
      'Use the gas constant in L·kPa per mole per kelvin. Cancel the amount and temperature units and divide by the volume.',
      'Express both endpoints in kelvin before taking any ratio. Where is zero on that scale?',
    ],
    checks: [
      number(
        'Use R = 8.314 L·kPa/(mol·K). What is the pressure of 1 mol in 24.942 L at 300 K?',
        100,
        'kPa',
        'nRT is 2,494.2 kPa·L. Divide by 24.942 L.',
        0.1,
      ),
      choice(
        'At fixed n and V, which change doubles ideal pressure?',
        '150 K to 300 K',
        '10 °C to 20 °C',
        '300 K to 150 K',
        'Only the first doubles the absolute temperature.',
      ),
    ],
    recall: [
      'Why use kelvin in the ideal gas law?',
      'Ideal pressure at fixed volume and amount is proportional to absolute temperature.',
    ],
  },
  {
    id: 'partial',
    session: sessions.partial,
    tutorial: tutorials.partial,
    further: further.partial,
    title: 'Partial pressures',
    ask: 'How much of the pressure in a mixed gas comes from one component?',
    idea: 'In the ideal model, different gas species contribute independently to the momentum delivered to the walls. Each partial pressure equals the pressure the component would exert alone in the same volume at the same temperature. Their sum is the total pressure.\n\nA mole fraction is a component amount divided by total amount. The fractions add to one. Mass fractions give different numbers if the molar masses differ. Water vapour is another gas in a humid mixture, so a dry-basis composition needs a correction.',
    rule: 'xᵢ = nᵢ / nₜₒₜ     ·     Pᵢ = xᵢ Pₜₒₜ',
    revisit: 'ideal-gas',
    pause:
      'Can the two contributions exceed the measured total in this ideal mixture? Check by addition.',
    worked: [
      'An ideal mixture contains 1 mol oxygen and 4 mol nitrogen at a total pressure of 95 kPa.',
      'The oxygen mole fraction is 1 / 5 = 0.20. The oxygen partial pressure is 19 kPa.',
      'Nitrogen contributes 76 kPa. The two pressures sum to the original 95 kPa.',
    ],
    connection:
      'A gas sensor may respond to partial pressure while software reports a mole percentage. Use the measured total pressure when converting between the two.',
    hints: [
      'Take the quoted mole percentage as a fraction of the total particle count. Give argon the same fraction of the pressure.',
      'The total is the sum of the dry gas and water terms. Isolate the term you want.',
    ],
    checks: [
      number(
        'A gas is 15 mol% argon at 200 kPa. What is the argon partial pressure?',
        30,
        'kPa',
        'Multiply the fraction 0.15 by 200.',
      ),
      number(
        'A wet gas pressure is 105 kPa, including 4 kPa water vapour. What is the combined dry gas pressure?',
        101,
        'kPa',
        'Subtract the water contribution from the total.',
      ),
    ],
    recall: [
      'What fraction multiplies total pressure in an ideal mixture?',
      'The mole fraction of the chosen component.',
    ],
  },
  {
    id: 'molarity',
    session: sessions.molarity,
    tutorial: tutorials.molarity,
    further: further.molarity,
    title: 'Concentration & molarity',
    ask: 'Two vials contain the same amount of dye. Why is one darker?',
    idea: 'A solution consists of one or more solutes distributed uniformly in a solvent. Amount concentration, often called molarity, divides the amount of a specified solute by the final volume of the solution. The unit M means mole per litre. A small sample and a large sample can have the same concentration.\n\nVolume is temperature-dependent and mixing volumes need not add exactly. Use the final measured solution volume. For a solute that dissociates, distinguish the analytical amount added from the concentrations of individual species present.',
    rule: 'c = n / V     ·     1 mol/L = 1 mmol/mL',
    revisit: 'moles',
    pause:
      'Count the two kinds of ions from one NaCl formula unit. How do their individual concentrations compare?',
    worked: [
      'A data sheet gives 0.585 g NaCl and a final solution volume of 200 mL. Use 58.5 g/mol.',
      'The solute amount is 0.0100 mol. Convert the volume to 0.200 L.',
      'The amount concentration is 0.0500 mol/L. Complete dissociation gives approximately 0.0500 mol/L each of Na⁺ and Cl⁻.',
    ],
    connection:
      'An optical measurement has a concentration range over which its signal is linear. Save whether concentrations came from mass per volume, moles per volume or a calibration curve.',
    hints: [
      'Express the final solution volume in litres. Ask how many copies of that sample would fill one litre.',
      'One mol per litre is also one mmol per mL. Choose the form that cancels your given volume.',
    ],
    checks: [
      number(
        'What is the molarity of 0.20 mol in 500 mL of solution?',
        0.4,
        'mol/L',
        '500 mL is 0.500 L. Divide 0.20 by 0.500.',
      ),
      number(
        'How many mmol of solute are in 25 mL of a 0.10 M solution?',
        2.5,
        'mmol',
        'One mol/L equals one mmol/mL. Multiply 25 by 0.10.',
      ),
    ],
    recall: [
      'Which volume belongs in the denominator for molarity?',
      'The final volume of the entire solution.',
    ],
    lab: 'dilute',
  },
  {
    id: 'dilution',
    session: sessions.dilution,
    tutorial: tutorials.dilution,
    further: further.dilution,
    title: 'Dilution & conservation',
    ask: 'What stays the same when you dilute a solution?',
    idea: 'If the solvent contains no additional solute and nothing reacts or escapes, dilution conserves the solute amount. Express that amount before and after as concentration times volume. The units of volume may cancel in a ratio if both volumes use the same scale.\n\nIn a series of dilutions, multiply the dilution factors. Small calibration errors at an early stage then affect every later stage. A single independent control can reveal a mistake hidden by a smooth series.',
    rule: 'c₁V₁ = c₂V₂     ·     dilution factor = V₂ / V₁',
    revisit: 'molarity',
    pause:
      'If a second dilution repeats the first factor, do the factors add or multiply? Sketch the two changes.',
    worked: [
      'A model starts with 20 mL of 0.50 M solution and ends with 100 mL of solution.',
      'The amount is 20 × 0.50 = 10 mmol. The final concentration is 10 / 100 = 0.10 M.',
      'Dilute a portion again by a factor of five. The resulting concentration is 0.020 M, a 25-fold total dilution.',
    ],
    connection:
      'Store each dilution as a directed edge between sample identifiers. A path through this graph gives the total factor and makes an upstream error easy to trace.',
    hints: [
      'Find the factor by which the final volume grew. The same number of solute particles now occupies that larger volume.',
      'Both sides of the equation count the same solute. Which event could actually change its amount?',
    ],
    checks: [
      number(
        'A 2.0 M solution goes from 10 mL to a final 80 mL. What is the final molarity?',
        0.25,
        'mol/L',
        'The final volume is eight times greater for the same solute amount. Divide 2.0 M by eight.',
      ),
      choice(
        'Which condition can break c₁V₁ = c₂V₂ for a particular solute?',
        'The solute reacts',
        'The container changes shape',
        'The volume doubles by dilution',
        'The equation assumes the total amount of that particular solute is conserved.',
      ),
    ],
    recall: [
      'How do two successive tenfold dilutions combine?',
      'They multiply, giving a hundredfold dilution.',
    ],
    lab: 'dilute',
  },
  {
    id: 'solubility',
    session: sessions.solubility,
    tutorial: tutorials.solubility,
    further: further.solubility,
    title: 'Solubility & charge carriers',
    ask: 'Does every substance that dissolves in water conduct electricity well?',
    idea: 'Solubility describes the equilibrium amount that can dissolve under specified conditions. At saturation, particles may leave and return to the solid at equal rates. Added solid can remain undissolved while solution composition stays essentially constant.\n\nElectrical conduction needs mobile charge. A molecular solute such as sugar can dissolve while remaining neutral. Many soluble salts separate into ions. Conductivity depends on the concentrations, charges and mobilities of the ions, so equal molarity does not guarantee equal conductivity.',
    rule: 'Ideal dissociation     CaCl₂(aq) → Ca²⁺(aq) + 2Cl⁻(aq)',
    revisit: 'molarity',
    pause: 'Use the ion charges to test whether the model solution could stay electrically neutral.',
    worked: [
      'Model complete dissociation of 0.010 M CaCl₂. Each formula unit supplies one calcium ion and two chloride ions.',
      'The ion concentrations are 0.010 M and 0.020 M. The total ion concentration is 0.030 M.',
      'Check charge balance. The positive charge concentration is 2 × 0.010 and the negative magnitude is 1 × 0.020.',
    ],
    connection:
      'A conductivity probe can flag a change in water composition, yet it cannot identify a particular salt from a single reading. That is an example of multiple inputs giving the same observation.',
    hints: [
      'Read the subscript after Cl. Count the chloride ions supplied per dissolved formula unit.',
      'Imagine tagging one ion at the crystal surface. Can individual ions still trade places while the total dissolved count stays level?',
    ],
    checks: [
      number(
        'Assuming full dissociation, what is the chloride concentration in 0.25 M CaCl₂?',
        0.5,
        'mol/L',
        'Each formula unit gives two chloride ions.',
      ),
      choice(
        'At saturation with excess solid and fixed conditions, what happens on average?',
        'Dissolution and crystallisation rates match',
        'All molecular motion stops',
        'More solid always increases dissolved concentration',
        'A saturated solution in contact with its solid is a dynamic equilibrium.',
      ),
    ],
    recall: [
      'Why is dissolved sugar a poor electrical conductor?',
      'Its dissolved molecules remain mostly neutral and contribute few mobile ions.',
    ],
    lab: 'dilute',
  },
]
