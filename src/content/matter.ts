import { tutorials } from './tutorials/matter.ts'
import { further } from './further/matter.ts'
import { sessions } from './sessions/matter.ts'
import { type Lesson, choice, number } from './schema.ts'

export const matter: Lesson[] = [
  {
    id: 'particles',
    session: sessions.particles,
    tutorial: tutorials.particles,
    further: further.particles,
    title: 'Matter, from drops to particles',
    ask: 'A droplet disappears from a warm processor lid. Where did the water go?',
    idea: 'Matter has mass and takes up space. An atom is the smallest unit that retains the identity of an element. H stands for hydrogen and O for oxygen. Atoms can bond together in groups called molecules. A tiny drop contains a crowd of water molecules.\n\nRead H₂O from left to right. The small 2 after H counts two hydrogen atoms. The O has no small number, so count one oxygen atom. That makes three atoms in one molecule. The letters in parentheses tell you the phase. Here (l) means liquid and (g) means gas.\n\nIn liquid water the neighbours keep changing, even when the surface looks still. Some molecules at the surface escape into the air. The reverse process, condensation, returns molecules to the liquid. In the gas their average separation is much larger.\n\nThat escape is evaporation, a physical change. The particles move apart while their chemical identity stays the same. A chemical change rearranges atoms into different substances. Choose the boundary you are observing before deciding whether anything has gone missing.',
    rule: 'H₂O(l) → H₂O(g)     ·     same molecules, different phase',
    pause:
      'If the drop lost ten molecules, which count should increase by ten? How can you check your answer?',
    worked: [
      'A closed model box starts with 120 water molecules in a drop and 10 in the air. The total is 130.',
      'During one interval, 16 molecules escape and 6 return. The drop loses 10 overall and now contains 110.',
      'The gas contains 20. Count both phases and you still get 130. A sensor that only sees liquid reports a loss.',
    ],
    connection:
      'A cooling system can move heat by evaporating a fluid near a hot chip and condensing it elsewhere. A simulation must update both inventories. An assertion that their sum is constant catches many bookkeeping bugs.',
    hints: [
      'Imagine labelling one oxygen atom. Which change would separate it from its two hydrogen neighbours?',
      'Draw an arrow into the gas for evaporation and an arrow out for condensation. Start with the gas count only.',
    ],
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
    session: sessions.substances,
    tutorial: tutorials.substances,
    further: further.substances,
    title: 'Elements, compounds & mixtures',
    ask: 'Why can two clear liquids have different boiling behaviour?',
    idea: 'A pure substance has a defined chemical composition. An element contains just one kind of atom. Its atomic number tells us how many protons each atom has. A compound contains different elements chemically combined. A mixture contains more than one substance, and its composition can vary from sample to sample. Oxygen gas is an element even though two oxygen atoms share each O₂ molecule.\n\nA uniform salt solution is a homogeneous mixture. Each small, representative portion has the same composition, yet a different batch may contain twice the salt. Oil droplets in water form a heterogeneous mixture with distinguishable regions. Appearance alone rarely establishes purity.\n\nTo describe a mixture by mass, weigh the part you care about and compare it with the whole. A mass fraction of 0.25 means one quarter of the mass. Multiplying by 100 gives 25 percent. The substance dissolved in a liquid is called a solute.',
    rule: 'Mass fraction = component mass / total sample mass',
    revisit: 'particles',
    pause:
      'If you add water, which mass in the fraction changes? Predict whether the percentage rises or falls.',
    worked: [
      'A coolant contains 30 g of a solute and 170 g of water. Its total mass is 200 g.',
      'Divide the solute mass by the mixture mass. The fraction is 30 / 200 = 0.15, or 15% by mass.',
      'Add 100 g of water. The new fraction is 30 / 300 = 0.10. No change to the solute molecules is required.',
    ],
    connection:
      'A data record for a compound can store a formula. A coolant batch also needs a composition and a basis such as mass fraction. A bare value of 15% leaves the next engineer guessing whether you measured mass or volume.',
    hints: [
      'Look for just one kind of particle containing more than one element. Two identical atoms still represent one element.',
      'List everything on the balance. Include both the salt and the water in the denominator, then convert the fraction to a percentage.',
    ],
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
    session: sessions.units,
    tutorial: tutorials.units,
    further: further.units,
    title: 'Units as a debugging tool',
    ask: 'A thin-film model predicts a coating thicker than the entire chip. What do you inspect first?',
    idea: 'Every measured quantity carries a number and a unit. Convert by multiplying by a ratio of equal quantities, arranged so the unwanted units cancel. A prefix belongs to its unit. One micrometre is a millionth of a metre and one nanometre is a billionth.\n\nIn scientific notation, 10⁻⁶ means divide one by ten six times. So 2 × 10⁻⁶ m is 0.000002 m. A calculator may display the number as 2e-6. To go the other way, 3 × 10³ m is three thousand metres.\n\nWhen a dimension is squared or cubed, the conversion factor changes too. There are 100 centimetres per metre along each edge of a cube. Its volume is therefore one million cubic centimetres. Checking dimensions catches errors that a calculator will happily preserve.',
    rule: '1 µm = 10⁻⁶ m = 1,000 nm     ·     1 mL = 1 cm³',
    revisit: 'substances',
    pause:
      'Should the coating volume be less than one cubic millimetre? Check the units when you multiply area by thickness.',
    worked: [
      'A square die is 2.0 mm on each side. Its area is 4.0 mm².',
      'A 50 nm coating is 50 × 10⁻⁶ mm thick. Use millimetres for every length before multiplying.',
      'The coating volume is 4.0 × 0.000050 = 0.00020 mm³. A factor of a million separates the two length units.',
    ],
    connection:
      'Keep one internal unit for each dimension. Put the conversion at the file boundary, label fields such as thickness_nm and test one familiar reference length on every import.',
    hints: [
      'One micrometre contains a thousand nanometres. Should the same length have a larger or smaller number in the smaller unit?',
      'Draw a 1 cm square. Count the millimetres on each of its two edges before finding the number of small squares.',
    ],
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
    session: sessions.uncertainty,
    tutorial: tutorials.uncertainty,
    further: further.uncertainty,
    title: 'Precision, accuracy & uncertainty',
    ask: 'Can a sensor be consistent and still be wrong?',
    idea: 'Precision describes how closely repeat measurements agree. Accuracy describes agreement with a trusted reference. For the arithmetic mean, add all the readings and divide by how many you took. A constant offset can preserve high precision while moving the whole set away from the reference. Repeating a biased measurement gives a better estimate of the biased mean.\n\nThe range gives a quick view of scatter. For independent readings, averaging can reduce random variation. Calibration against a reference addresses systematic error. Report the resolution and conditions with the number. Extra digits in a spreadsheet carry no information about the instrument.',
    rule: 'Bias estimate = mean reading − reference value',
    revisit: 'units',
    pause: 'Would many more readings remove a consistent offset? What would you check at a second mass?',
    worked: [
      'A reference mass is 10.00 g. A balance displays 10.10, 10.12 and 10.11 g.',
      'The mean is 10.11 g. The range is 10.12 − 10.10 = 0.02 g.',
      'The estimated bias at this point is +0.11 g. Check other reference masses before assuming the offset is constant across the scale.',
    ],
    connection:
      'A machine-learning model trained on offset labels can learn the bias faithfully. Save calibration metadata alongside the readings and reserve a reference sample for an independent check.',
    hints: [
      'Judge the spread first, then judge the location of the cluster. A balance can repeat the same mistake very precisely.',
      'Find the centre of the three readings. Subtract the reference from that centre, keeping the sign.',
    ],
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
    session: sessions.density,
    tutorial: tutorials.density,
    further: further.density,
    title: 'Density & thin films',
    ask: 'How could you estimate a coating thickness from a balance reading?',
    idea: 'Mass tells you how much material is present. Volume tells you how much space it occupies. The Greek letter ρ, pronounced rho, stands for density, the mass per unit volume. Double a uniform sample and its mass and volume both double, leaving their ratio unchanged. That makes density an intensive property at fixed conditions. A material can expand on heating, so comparisons need a temperature.\n\nFor a uniform film the volume is coated area times mean thickness. Subtract the bare substrate mass to isolate the film. A porous layer can have a smaller effective density than a bulk crystal. Using a bulk value then underestimates thickness.',
    rule: 'ρ = m / V      ·      thickness = m / (ρ A)',
    revisit: 'units',
    pause:
      'If you divide the volume by the area, your result is in centimetres. Should a micrometre count be larger or smaller for the same thickness?',
    worked: [
      'An aluminium layer adds 2.70 mg to a 10.0 cm² substrate. Assume ρ = 2.70 g/cm³.',
      'Convert the mass to 0.00270 g. Divide by density to obtain 0.00100 cm³.',
      'Divide by area to get 0.000100 cm. Multiply by 10,000 µm/cm. The estimated thickness is 1.00 µm.',
    ],
    connection:
      'A deposition monitor combines a mass signal with a material model. Record the density assumption in the output file so another engineer can recompute thickness after inspecting the film.',
    hints: [
      'Read g/cm³ as grams per cubic centimetre. Which quantity must be divided by the number of cubic centimetres?',
      'Fixing mass and density fixes volume. Picture spreading that volume across two identical plates.',
    ],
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
    session: sessions.moles,
    tutorial: tutorials.moles,
    further: further.moles,
    title: 'The mole & molar mass',
    ask: 'Why can equal masses of copper and aluminium contain different numbers of atoms?',
    idea: 'A dozen always counts twelve things. A mole plays the same role on the scale of atoms. One mole contains exactly 6.02214076 × 10²³ specified entities. The entities might be atoms, molecules, ions or formula units. Keep the three symbols separate. Lowercase n counts moles, lowercase m gives the mass and uppercase M gives molar mass, the mass per mole. A heavier entity gives fewer entities in the same weighed mass.\n\nRead a formula before looking up masses. A subscript multiplies the contribution of that element. For ordinary materials, the numerical atomic weights on the table give the approximate molar masses of their atoms in grams per mole. Specifying an isotope changes the calculation.',
    rule: 'n = m / M      ·      N = n × Nₐ',
    revisit: 'substances',
    pause: 'When you count atoms in the water sample, which count needs a factor of two?',
    worked: [
      'For water, use 1.008 g/mol for hydrogen atoms and 15.999 g/mol for oxygen atoms.',
      'One mole of water has mass 2 × 1.008 + 15.999 = 18.015 g. A 9.0075 g sample is 0.5000 mol.',
      'Multiply by the Avogadro constant for about 3.011 × 10²³ molecules. There are twice as many hydrogen atoms.',
    ],
    connection:
      'Molecular simulations operate on individual sites. Before comparing the output to a bulk experiment, check whether the program reports energy per particle, per simulated box or per mole.',
    hints: [
      'Write the units as g divided by g/mol. Cancel grams and check what remains.',
      'The subscript applies to each molecule. Sketch one carbon dioxide molecule and count its oxygen sites.',
    ],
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
