import { type Lesson, choice, number } from './schema'

export const matter: Lesson[] = [
  {
    id: 'particles',
    title: 'Matter, from drops to particles',
    ask: 'A droplet disappears from a warm processor lid. Where did the water go?',
    idea: 'Matter has mass and takes up space. To connect what you see to what you cannot see, picture a drop as a crowd of water molecules. Each molecule contains two hydrogen atoms bonded to one oxygen atom. In liquid water the neighbours keep changing, even when the surface looks still. Some molecules at the surface escape into the air. In the gas their average separation is much larger.\n\nThat escape is evaporation, a physical change. The particles move apart while their chemical identity stays the same. A chemical change rearranges atoms into different substances. Choose the boundary you are observing before deciding whether anything has gone missing.',
    rule: 'H₂O(l) → H₂O(g)     ·     same molecules, different phase',
    worked: [
      'A closed model box starts with 120 water molecules in a drop and 10 in the air. The total is 130.',
      'During one interval, 16 molecules escape and 6 return. The drop loses 10 overall and now contains 110.',
      'The gas contains 20. Count both phases and you still get 130. A sensor that only sees liquid reports a loss.',
    ],
    connection:
      'A cooling system can move heat by evaporating a fluid near a hot chip and condensing it elsewhere. A simulation must update both inventories. An assertion that their sum is constant catches many bookkeeping bugs.',
    checks: [
      choice(
        'Which observation requires a chemical change?',
        'Water becomes hydrogen and oxygen gases',
        'Water vapour condenses on glass',
        'A piece of ice melts',
        'Splitting water changes which atoms are bonded together. The other two changes only move water between phases.',
      ),
      number(
        'A sealed model starts with 80 liquid and 20 gas molecules. If 15 evaporate and 4 condense, how many are now in the gas?',
        31,
        'molecules',
        'Start with 20 in the gas. Add 15 arrivals and subtract 4 departures.',
      ),
    ],
    recall: [
      'How can a drop lose mass while the total mass stays constant?',
      'Molecules leave the drop but remain inside the larger closed system.',
    ],
    lab: 'phases',
  },
  {
    id: 'substances',
    title: 'Elements, compounds & mixtures',
    ask: 'Why can two clear liquids have different boiling behaviour?',
    idea: 'A pure substance has a defined chemical composition. An element contains atoms with a single atomic number. A compound contains different elements chemically combined. A mixture contains more than one substance, and its composition can vary from sample to sample. Oxygen gas is an element even though two oxygen atoms share each O₂ molecule.\n\nA uniform salt solution is a homogeneous mixture. Each small, representative portion has the same composition, yet a different batch may contain twice the salt. Oil droplets in water form a heterogeneous mixture with distinguishable regions. Appearance alone rarely establishes purity.',
    rule: 'Mass fraction = component mass / total sample mass',
    worked: [
      'A coolant contains 30 g of a solute and 170 g of water. Its total mass is 200 g.',
      'Divide the solute mass by the mixture mass. The fraction is 30 / 200 = 0.15, or 15% by mass.',
      'Add 100 g of water. The new fraction is 30 / 300 = 0.10. No change to the solute molecules is required.',
    ],
    connection:
      'A data record for a compound can store a formula. A coolant batch also needs a composition and a basis such as mass fraction. A bare value of 15% leaves the next engineer guessing whether you measured mass or volume.',
    checks: [
      choice(
        'Which sample is a pure compound?',
        'A sample containing only CO₂ molecules',
        'Oxygen gas',
        'Filtered seawater',
        'Carbon dioxide contains two elements in a fixed ratio. Oxygen is an element and seawater still contains dissolved substances.',
      ),
      number(
        'What is the mass percentage of salt in a solution containing 12 g of salt and 48 g of water?',
        20,
        '%',
        'The total is 60 g. Multiply 12 / 60 by 100.',
      ),
    ],
    recall: [
      'Why can a homogeneous sample still be a mixture?',
      'Uniformity describes the distribution within this sample. A mixture can have many possible compositions.',
    ],
    lab: 'dilute',
  },
  {
    id: 'units',
    title: 'Units as a debugging tool',
    ask: 'A thin-film model predicts a coating thicker than the entire chip. What do you inspect first?',
    idea: 'Every measured quantity carries a number and a unit. Convert by multiplying by a ratio of equal quantities, arranged so the unwanted units cancel. A prefix belongs to its unit. One micrometre is a millionth of a metre and one nanometre is a billionth.\n\nWhen a dimension is squared or cubed, the conversion factor changes too. There are 100 centimetres per metre along each edge of a cube. Its volume is therefore one million cubic centimetres. Checking dimensions catches errors that a calculator will happily preserve.',
    rule: '1 µm = 10⁻⁶ m = 1,000 nm     ·     1 mL = 1 cm³',
    worked: [
      'A square die is 2.0 mm on each side. Its area is 4.0 mm².',
      'A 50 nm coating is 50 × 10⁻⁶ mm thick. Use millimetres for every length before multiplying.',
      'The coating volume is 4.0 × 0.000050 = 0.00020 mm³. A factor of a million separates the two length units.',
    ],
    connection:
      'Keep one internal unit for each dimension. Put the conversion at the file boundary, label fields such as thickness_nm and test one familiar reference length on every import.',
    checks: [
      number(
        'How many nanometres are in 2.5 µm?',
        2500,
        'nm',
        'Each micrometre contains 1,000 nanometres.',
      ),
      number(
        'A square has area 3 cm². What is its area in mm²?',
        300,
        'mm²',
        'A factor of 10 applies in both directions, giving 3 × 10².',
      ),
    ],
    recall: [
      'Why is one cubic centimetre 1,000 cubic millimetres?',
      'Ten millimetres fit along each of three independent edges. Multiply 10 × 10 × 10.',
    ],
  },
  {
    id: 'uncertainty',
    title: 'Precision, accuracy & uncertainty',
    ask: 'Can a sensor be consistent and still be wrong?',
    idea: 'Precision describes how closely repeat measurements agree. Accuracy describes agreement with a trusted reference. A constant offset can preserve high precision while moving the whole set away from the reference. Repeating a biased measurement gives a better estimate of the biased mean.\n\nThe range gives a quick view of scatter. For independent readings, averaging can reduce random variation. Calibration against a reference addresses systematic error. Report the resolution and conditions with the number. Extra digits in a spreadsheet carry no information about the instrument.',
    rule: 'Bias estimate = mean reading − reference value',
    worked: [
      'A reference mass is 10.00 g. A balance displays 10.10, 10.12 and 10.11 g.',
      'The mean is 10.11 g. The range is 10.12 − 10.10 = 0.02 g.',
      'The estimated bias at this point is +0.11 g. Check other reference masses before assuming the offset is constant across the scale.',
    ],
    connection:
      'A machine-learning model trained on offset labels can learn the bias faithfully. Save calibration metadata alongside the readings and reserve a reference sample for an independent check.',
    checks: [
      choice(
        'Repeated results tightly clustered away from a reference indicate…',
        'High precision with bias',
        'Poor precision with no bias',
        'Perfect accuracy',
        'A narrow spread indicates precision. Displacement of the centre suggests systematic error.',
      ),
      number(
        'Readings of 7.1, 7.2 and 7.3 g come from a 7.5 g reference. What is the signed bias?',
        -0.3,
        'g',
        'The average is 7.2 g. Subtract 7.5 g from that mean.',
        0.001,
      ),
    ],
    recall: [
      'Which kind of error survives extensive averaging?',
      'A repeatable systematic error, such as a calibration offset.',
    ],
    lab: 'fit',
  },
  {
    id: 'density',
    title: 'Density & thin films',
    ask: 'How could you estimate a coating thickness from a balance reading?',
    idea: 'Density relates mass to occupied volume. Double a uniform sample and its mass and volume both double, leaving their ratio unchanged. That makes density an intensive property at fixed conditions. A material can expand on heating, so comparisons need a temperature.\n\nFor a uniform film the volume is coated area times mean thickness. Subtract the bare substrate mass to isolate the film. A porous layer can have a smaller effective density than a bulk crystal. Using a bulk value then underestimates thickness.',
    rule: 'ρ = m / V      ·      thickness = m / (ρ A)',
    worked: [
      'An aluminium layer adds 2.70 mg to a 10.0 cm² substrate. Assume ρ = 2.70 g/cm³.',
      'Convert the mass to 0.00270 g. Divide by density to obtain 0.00100 cm³.',
      'Divide by area to get 0.000100 cm. Multiply by 10,000 µm/cm. The estimated thickness is 1.00 µm.',
    ],
    connection:
      'A deposition monitor combines a mass signal with a material model. Record the density assumption in the output file so another engineer can recompute thickness after inspecting the film.',
    checks: [
      number(
        'A 54 g sample occupies 20 cm³. What is its density?',
        2.7,
        'g/cm³',
        'Density equals mass per volume. Divide 54 g by 20 cm³ to get 2.7 g/cm³.',
        0.01,
      ),
      choice(
        'The same mass is spread over twice the area at constant density. What happens to mean thickness?',
        'It halves',
        'It doubles',
        'It stays fixed',
        'The film volume stays fixed, so area and thickness must change inversely.',
      ),
    ],
    recall: [
      'Which measurement must you subtract to weigh a coating?',
      'Subtract the mass of the bare substrate from the coated mass.',
    ],
  },
  {
    id: 'moles',
    title: 'The mole & molar mass',
    ask: 'Why can equal masses of copper and aluminium contain different numbers of atoms?',
    idea: 'A mole is a counting unit. One mole contains exactly 6.02214076 × 10²³ specified entities. The entities might be atoms, molecules, ions or formula units. Molar mass M is the mass per mole. A heavier entity gives fewer entities in the same weighed mass.\n\nRead a formula before looking up masses. A subscript multiplies the contribution of that element. For ordinary materials, the numerical atomic weights on the table give the approximate molar masses of their atoms in grams per mole. Specifying an isotope changes the calculation.',
    rule: 'n = m / M      ·      N = n × Nₐ',
    worked: [
      'For water, use 1.008 g/mol per mole of hydrogen atoms and 15.999 g/mol for oxygen.',
      'One mole of water has mass 2 × 1.008 + 15.999 = 18.015 g. A 9.0075 g sample is 0.5000 mol.',
      'Multiply by the Avogadro constant for about 3.011 × 10²³ molecules. There are twice as many hydrogen atoms.',
    ],
    connection:
      'Molecular simulations operate on individual sites. Before comparing the output to a bulk experiment, check whether the program reports energy per particle, per simulated box or per mole.',
    checks: [
      number(
        'Use M(CO₂) = 44.01 g/mol. How many moles are in 88.02 g?',
        2,
        'mol',
        '88.02 g divided by 44.01 g/mol gives 2 mol.',
      ),
      number(
        'How many moles of oxygen atoms are present in 0.75 mol of CO₂?',
        1.5,
        'mol',
        'There are two oxygen atoms per molecule. Multiply 0.75 by 2.',
      ),
    ],
    recall: [
      'What must you name when giving a count in moles?',
      'The entities being counted. One mole of O₂ contains two moles of oxygen atoms.',
    ],
    lab: 'mass',
  },
]
