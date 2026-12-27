import { tutorials } from './tutorials/cells.ts'
import { further } from './further/cells.ts'
import { sessions } from './sessions/cells.ts'
import { type Lesson, choice, number } from './schema.ts'
export const cells: Lesson[] = [
  {
    id: 'galvanic',
    session: sessions.galvanic,
    tutorial: tutorials.galvanic,
    further: further.galvanic,
    title: 'Following a galvanic cell',
    ask: 'If electrons travel along a wire, what completes the path through the liquid?',
    idea: 'A galvanic cell separates a favourable redox reaction into two connected half-cells. Oxidation releases electrons at the anode. Reduction consumes them at the cathode. In a discharging galvanic cell the anode is the negative terminal. Electrons move through the external circuit towards the cathode. Conventional current points the other way in that wire.\n\nIons move through the electrolyte and a permeable separator or salt bridge. Their motion limits charge buildup in the half-cells. If the ionic path is broken, the cell cannot sustain a steady external current.',
    rule: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)',
    revisit: 'redox',
    pause:
      'Which side is accumulating positive ions? Predict which bridge ions must move there to maintain neutrality.',
    worked: [
      'At a zinc anode, Zn → Zn²⁺ + 2e⁻. The metal loses mass and the solution gains positive ions.',
      'At a copper cathode, Cu²⁺ + 2e⁻ → Cu. Copper plates onto the surface.',
      'In the simple salt bridge model, anions migrate towards the zinc side while cations migrate towards the copper side.',
    ],
    connection:
      'A cell model needs a path for electrons and a path for ions. Opening either path can stop a load current even if a voltmeter still detects a potential difference.',
    hints: [
      'Find the half-reaction with electrons on the product side. Oxidation releases electrons to the wire.',
      'Balance the charge when a single copper ion becomes a neutral atom. Apply that electron count to the given amount.',
    ],
    checks: [
      choice(
        'Where are electrons released in the zinc–copper galvanic cell?',
        'Zinc anode',
        'Copper cathode',
        'Salt bridge',
        'Oxidation at the anode supplies electrons to the wire.',
      ),
      number(
        'How many moles of electrons accompany deposition of 0.30 mol Cu from Cu²⁺?',
        0.6,
        'mol',
        'Each copper ion accepts two electrons.',
      ),
    ],
    recall: [
      'Which process always occurs at an anode?',
      'Oxidation. Its electrical sign depends on the type of cell.',
    ],
  },
  {
    id: 'voltage',
    session: sessions.voltage,
    tutorial: tutorials.voltage,
    further: further.voltage,
    title: 'Standard cell potentials',
    ask: 'How can two half-cell tables predict a voltage?',
    idea: 'Standard electrode potentials compare reduction tendencies against a common reference. Use the tabulated reduction potential of the cathode and subtract that of the anode. This accounts for reversing the anode reaction. The resulting cell potential refers to the reaction as written at standard activities.\n\nVoltage is energy per charge. Scaling the reaction multiplies both the energy change and the charge transferred, leaving the potential unchanged. A positive cell potential corresponds to a negative reaction Gibbs energy under the same conditions.',
    rule: 'E°cell = E°red,cathode − E°red,anode     ·     ΔG° = −nFE°cell',
    revisit: 'galvanic',
    pause:
      'A positive standard voltage favours this reaction under standard conditions. What sign should its standard Gibbs energy have?',
    worked: [
      'Use approximate standard reduction potentials +0.34 V for Cu²⁺/Cu and −0.76 V for Zn²⁺/Zn.',
      'With copper as the cathode, E°cell = 0.34 − (−0.76) = 1.10 V.',
      'Two moles of electrons per mole of reaction give ΔG° ≈ −2 × 96,485 × 1.10 J/mol, about −212 kJ/mol.',
    ],
    connection:
      'Store electrode data with the direction and reference. Subtracting values from different reference scales can give plausible but meaningless voltages.',
    hints: [
      'Both numbers use the reduction convention. Subtract the anode entry from the cathode entry once.',
      'Voltage is energy per charge. Scaling the whole reaction changes both total energy and total charge by the same factor.',
    ],
    checks: [
      number(
        'Reduction potentials are +0.80 V at the cathode and +0.34 V at the anode. Find E°cell.',
        0.46,
        'V',
        'Subtract 0.34 from 0.80.',
        0.001,
      ),
      choice(
        'If a balanced cell reaction is multiplied by two, what happens to E°cell?',
        'It stays fixed',
        'It doubles',
        'It changes sign',
        'Both ΔG° and n double, leaving their ratio unchanged.',
      ),
    ],
    recall: [
      'Why subtract the anode reduction potential?',
      'The actual anode reaction proceeds as oxidation, reversing the listed reduction.',
    ],
  },
  {
    id: 'nernst',
    session: sessions.nernst,
    tutorial: tutorials.nernst,
    further: further.nernst,
    title: 'Voltage away from standard conditions',
    ask: 'Why can a cell voltage change before the reactants are used up?',
    idea: 'The Nernst equation links the reversible potential to the current reaction quotient. Use activities for dissolved species and gas fugacities relative to standard conditions. In dilute classroom examples, use numerical molar concentrations for dissolved ions and unit activity for pure solids.\n\nThe logarithm makes the potential sensitive to ratios over many orders of magnitude. At Q = K the net driving force and cell potential vanish for the overall reaction. Under load, resistance and kinetic losses can lower the delivered voltage further.',
    rule: 'At 298.15 K     E ≈ E° − (0.05916 V / n) log₁₀ Q',
    revisit: 'voltage',
    pause:
      'With more product relative to reactant, should the voltage lie above or below its standard value?',
    worked: [
      'For Zn + Cu²⁺ → Zn²⁺ + Cu, take a(Zn²⁺) = 1.0 and a(Cu²⁺) = 0.010.',
      'Q = 1.0 / 0.010 = 100 and log₁₀ Q = 2. Two electrons are transferred.',
      'With E° = 1.10 V, E = 1.10 − 0.05916 ≈ 1.041 V. A higher product-to-reactant ratio lowers the voltage.',
    ],
    connection:
      'An ion-selective sensor turns a logarithm of activity into voltage. Calibration needs the correct temperature, charge number and sign convention.',
    hints: [
      'What exponent gives ten raised to that power a value of one? Put that value in the logarithmic correction.',
      'Follow the sign in front of log Q. As the logarithm increases, consider what happens to the quantity it is subtracted from.',
    ],
    checks: [
      number('At Q = 1 and E° = 0.82 V, find E.', 0.82, 'V', 'The logarithm of one is zero.', 0.001),
      choice(
        'At constant temperature, increasing Q for the same written reaction makes E…',
        'Decrease',
        'Increase',
        'Stay fixed always',
        'The Nernst equation subtracts a positive coefficient times ln Q.',
      ),
    ],
    recall: [
      'What is omitted from the zinc–copper cell quotient?',
      'The pure metal solids, whose activities are one.',
    ],
  },
  {
    id: 'faraday',
    session: sessions.faraday,
    tutorial: tutorials.faraday,
    further: further.faraday,
    title: 'Converting current to material',
    ask: 'What mass change corresponds to a recorded current trace?',
    idea: 'Current is charge per time. Integrate a current trace to find total charge. One mole of electrons carries a charge magnitude F ≈ 96,485 C/mol. Divide charge by F to count electrons in moles, then apply the electron stoichiometry.\n\nIf only part of the current drives the reaction of interest, multiply by its current efficiency. In a real experiment the efficiency is a measured parameter. It cannot be inferred from current alone.',
    rule: 'Q = ∫ I dt     ·     m = ηQM / (zF)',
    revisit: 'galvanic',
    pause:
      'Once you have moles of copper, which conversion gives a mass? How would incomplete efficiency affect it?',
    worked: [
      'An idealised trace is 2.00 A for 965 s, giving 1,930 C. Use unit efficiency.',
      'This corresponds to about 0.0200 mol electrons. A divalent ion needs two per atom, so about 0.0100 mol metal forms.',
      'For copper at 63.55 g/mol, the predicted mass is about 0.636 g. At 80% efficiency this would fall to 0.508 g.',
    ],
    connection:
      'For irregular sample intervals, sum each mean current times its own time span. Using a fixed interval after packet loss biases the estimate.',
    hints: [
      'An ampere means one coulomb per second. Find the area under the constant-current line.',
      'Treat the Faraday constant as a conversion between coulombs and moles of electrons. Arrange it to cancel coulombs.',
    ],
    checks: [
      number(
        'A constant 0.25 A flows for 120 s. Find the charge.',
        30,
        'C',
        'Multiply amperes by seconds.',
      ),
      number(
        'How many moles of electrons correspond to 9,648.5 C at F = 96,485 C/mol?',
        0.1,
        'mol',
        'One mole of electrons carries 96,485 C in magnitude. Dividing the measured charge by that value gives 0.1 mol.',
        0.0001,
      ),
    ],
    recall: [
      'Why divide by z when predicting deposited metal?',
      'Each ion needs z electrons, so the number of metal atoms is smaller by that factor.',
    ],
    lab: 'capacity',
  },
  {
    id: 'capacity',
    session: sessions.capacity,
    tutorial: tutorials.capacity,
    further: further.capacity,
    title: 'Charge, energy & runtime',
    ask: 'Can you compare two battery packs from their milliamp-hour labels alone?',
    idea: 'Ampere-hours measure charge. Multiplying charge by a representative voltage gives an energy estimate. A watt-hour is 3,600 joules. When voltage changes appreciably, integrate voltage times current over time. A nominal rating does not guarantee a particular runtime.\n\nA load consumes power. Divide usable energy by average load power to estimate time. State assumptions about conversion losses, capacity under load and cutoff. Real capacity changes with temperature, discharge rate and age.',
    rule: 'Energy (Wh) ≈ mean voltage (V) × capacity (Ah)',
    revisit: 'heat',
    pause:
      'How can you tell from the units whether dividing usable energy by power gives hours or seconds?',
    worked: [
      'A simulated cell supplies 2,000 mAh, or 2.0 Ah, at a mean 3.7 V. That gives 7.4 Wh.',
      'At 90% conversion efficiency about 6.66 Wh reaches the load.',
      'A steady 1.5 W sensor runs for an estimated 4.44 h. Doubling load power halves this estimate if other assumptions stay fixed.',
    ],
    connection:
      'Firmware sleep modes reduce average power. Estimate it from the fraction of time spent in each state and compare with a recorded current trace.',
    hints: [
      'An ampere-hour counts charge. Multiply by the voltage and use V times A equals W.',
      'Imagine each hour removing the same number of watt-hours as the load’s watt rating. Count the hours the store supports.',
    ],
    checks: [
      number(
        'What is the nominal energy of a 5 V, 3 Ah ideal source?',
        15,
        'Wh',
        'Multiply voltage by charge capacity. Volts times ampere-hours give watt-hours.',
      ),
      number(
        'A system delivers 12 Wh of usable energy to a 4 W load. Estimate its runtime.',
        3,
        'h',
        'Divide energy by power.',
      ),
    ],
    recall: [
      'What is missing from a capacity-only comparison?',
      'Voltage, which determines energy per unit charge.',
    ],
    lab: 'capacity',
  },
  {
    id: 'corrosion',
    session: sessions.corrosion,
    tutorial: tutorials.corrosion,
    further: further.corrosion,
    title: 'Corrosion as a local circuit',
    ask: 'How can a sheet of metal support a cell without an external wire?',
    idea: 'Different regions of an electronically conducting surface can act as local anodes and cathodes. A thin conducting film of water can link them ionically. At anodic sites metal atoms become ions. Dissolved oxygen can be reduced at other sites. Deposits and oxygen gradients can make damage highly localised.\n\nThermodynamics identifies possible reactions. Actual rates depend on transport, surface films, geometry and kinetics. A thin adherent oxide can limit further reaction, while a porous layer may offer little protection.',
    rule: 'Local oxidation     Fe → Fe²⁺ + 2e⁻',
    revisit: 'density',
    pause: 'Does the average thickness loss rule out much deeper damage at a few sites? Explain why.',
    worked: [
      'A model coupon loses 0.90 g over 30 days across 100 cm². The average mass loss is 0.00030 g/(cm²·day).',
      'Assume uniform loss and density 7.9 g/cm³. Divide to get about 0.000038 cm/day.',
      'Convert to roughly 0.38 µm/day. A deep pit could exceed this average by a large factor.',
    ],
    connection:
      'An enclosure inspection system needs spatial data. A single average thickness can conceal a local defect, so retain minimum values and their coordinates alongside the mean.',
    hints: [
      'Which observation would actually hinder the transport of reacting species to the surface?',
      'First find the loss for one day over the whole coupon. Spread that amount over the exposed area.',
    ],
    checks: [
      choice(
        'Which observation can limit continued corrosion?',
        'A continuous adherent barrier film',
        'A larger exposed area alone',
        'A lower numerical camera resolution',
        'An effective barrier can slow the transport of charge or reactants.',
      ),
      number(
        'An 80 cm² coupon loses 160 mg in 4 days. Find the mean loss per area per day.',
        0.5,
        'mg/(cm²·day)',
        'Divide 160 by 80 and by 4.',
      ),
    ],
    recall: [
      'What carries charge between anodic and cathodic areas on wet metal?',
      'Electrons move through the metal and ions through the surface electrolyte.',
    ],
  },
]
