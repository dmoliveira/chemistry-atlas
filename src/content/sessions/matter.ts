import { choice, number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  particles: {
    goal: 'Trace water through a system and explain why a drop can disappear without breaking a single water molecule.',
    heading: 'What can a balance tell you?',
    explanation: [
      'Imagine a sealed transparent box with a drop of water on the floor. Draw one outline around the drop and another around the box. Which outline would you use if you wanted to know whether any water had escaped into the room? A molecule in the air above the drop is outside the first outline and inside the second.',
      'Now weigh the entire box before and after the drop disappears. If nothing enters or leaves, the balance reads the same mass within its uncertainty. Separating the molecules takes energy because neighbouring water molecules attract one another. The warm lid supplies some of that energy. The chemical bonds inside each water molecule survive the move.',
      'An even trickier observation is a drop whose size stays constant. Imagine filming just its surface. Over one second, twelve molecules leave and twelve return. A still photograph would miss both transfers. Equal rates in the two directions give a constant amount of liquid even though individual molecules keep changing places.',
      'A useful drawing shows the same little groups of three atoms in both phases. Place the groups close together in the liquid and spread them apart in the gas. If you find yourself drawing separate hydrogen and oxygen atoms in the gas, you have changed the chemical identity of the water.',
    ],
    comparison: {
      title: 'Two ways to lose a drop',
      setup:
        'Start each run with 50 liquid molecules and 10 vapour molecules. In both runs, 20 evaporate and 5 condense. In the second run, 8 vapour molecules also leave through a vent. Track just the water.',
      columns: ['Inventory', 'Sealed box', 'Vented box'],
      rows: [
        ['Liquid at the end', '50 − 20 + 5 = 35', '50 − 20 + 5 = 35'],
        ['Vapour at the end', '10 + 20 − 5 = 25', '10 + 20 − 5 − 8 = 17'],
        ['Water inside', '35 + 25 = 60', '35 + 17 = 52'],
      ],
      conclusion:
        'Both drops look the same. Only the vapour count reveals a difference inside the box. Add the eight escaped molecules to the second total and you recover all sixty. This is why a conservation calculation needs a boundary and a list of crossings.',
    },
    experiment: {
      prompt:
        'Switch from Solid to Liquid to Gas. Before you run the animation, predict which of the three particle counts will be highest. Then trace the highlighted particle and compare its neighbours in the three views.',
      expected:
        'All three views contain 48 particles. The solid particle moves around one site, the liquid particle can exchange neighbours and the gas particle can cross the container. The model changes the available space, so a lower concentration in the gas can coexist with the same total count.',
    },
    investigation: {
      title: 'A leaking cooling loop',
      brief:
        'A simulator tracks 80 water molecules in the liquid and 20 in the vapour inside a cooling loop. In a single time step, 18 evaporate and 7 condense. A faulty valve then lets 4 vapour molecules escape. The simulator reports 69 liquid molecules and 27 gas molecules.',
      steps: [
        {
          q: number(
            'How many water molecules should remain inside the loop?',
            96,
            'molecules',
            'The loop begins with 100 molecules and loses 4. The two reported counts sum to 96, so the total passes the conservation check.',
            0,
          ),
          hint: 'Write the initial total. The two phase changes move water between compartments. Only the valve crosses the outer boundary.',
        },
        {
          q: choice(
            'A second program reports 73 liquid molecules and 23 vapour molecules. Which test would catch its error?',
            'Check the liquid count against 80 − 18 + 7',
            'Add the two final counts again',
            'Check whether the gas contains oxygen atoms',
            'The liquid should contain 69 molecules. The second program also gets 96 in total, but has put four molecules in the wrong compartment.',
          ),
          hint: 'A total can be right even when its parts are wrong. The valve removes vapour after both phase transfers.',
        },
      ],
      reflection:
        'Write two checks you would add to a simulation that allows transfers between compartments. Include a case that would pass the first check and fail the second.',
      answer:
        'Check that the final total equals the initial total minus any outflow. Then check that each compartment received the correct transfers. The second program conserves the total while assigning four extra molecules to the liquid. A third useful check rejects any negative count, even if the total is correct.',
    },
  },
  substances: {
    goal: 'Classify a sample from what it contains and calculate how its composition changes when a component is added or removed.',
    heading: 'Can you identify a material by looking at it?',
    explanation: [
      'Take two clear samples. One contains water alone and the other contains water and dissolved salt. A fine filter removes suspended grains but lets dissolved ions pass. A clear filtrate can still be a mixture. A second observation, such as a residue after evaporation in a virtual separation, tells you more about what the sample contains.',
      'Composition and phase answer different questions. An ice cube floating in pure water gives two visible regions of one compound. A completely uniform salt solution gives one visible region containing more than one substance. Counting the visible regions tells you little about the number of substances.',
      'What counts as one component depends on the question. In a mass balance on a salt solution you can follow the total salt that went in. At the particle level the dissolved salt separates into ions. Both descriptions can be useful if you specify what is being counted.',
      'The denominator in a mass fraction includes every component. If a label says 10% by mass, a representative 100 g sample contains 10 g of the stated component. In a 40 g portion of that same mixture the component contributes 4 g. The percentage survives the change in sample size.',
    ],
    comparison: {
      title: 'Removing solvent or removing solution',
      setup:
        'A virtual tank holds 20 g of salt and 80 g of water. Compare taking out 20 g of well-mixed solution with evaporating 20 g of water. Assume the salt stays dissolved and does not evaporate.',
      columns: ['Operation', 'Salt remaining', 'Mass percentage'],
      rows: [
        ['Start', '20 g in 100 g', '20%'],
        ['Remove 20 g of solution', '16 g in 80 g', '20%'],
        ['Remove 20 g of water', '20 g in 80 g', '25%'],
      ],
      conclusion:
        'The first withdrawal takes one fifth of every component. The second takes only water. The final mass is identical in the two runs, so a balance alone cannot tell you which operation took place. A concentration measurement could distinguish them.',
    },
    experiment: {
      prompt:
        'In the dilution bench, keep the stock at 100 mM and the transfer at 10 mL. Compare final volumes of 50 and 100 mL. Predict which quantity stays fixed. This model uses amount per volume, so read the units before comparing it with a mass fraction.',
      expected:
        'Both settings contain 1 mmol of solute. The concentrations are 20 and 10 mM. The volume doubles while the solute inventory stays fixed. You would also need masses or density information to turn these readings into a mass percentage.',
    },
    investigation: {
      title: 'Two coolant batches',
      brief:
        'A data file lists 200 g of coolant at 15% additive by mass and 300 g at 5%. The additives are identical and neither batch loses material during mixing. A colleague proposes averaging the percentages.',
      steps: [
        {
          q: number(
            'What percentage of the combined mass is additive?',
            9,
            '%',
            'The contributions are 30 and 15 g. The mixture contains 45 g of additive in 500 g, so its mass percentage is 9%.',
            0,
          ),
          hint: 'Work out how many grams of additive each batch contributes. Use the combined mass for the denominator.',
        },
        {
          q: number(
            'The mixed liquid is sampled after stirring. What is the expected additive mass in a representative 40 g portion?',
            3.6,
            'g',
            'Nine hundredths of 40 g is 3.6 g. Removing a representative sample leaves the original mass fraction unchanged.',
            0.001,
          ),
          hint: 'Express the percentage as a fraction of one before multiplying by the sample mass.',
        },
      ],
      reflection:
        'Explain when the ordinary mean of the two percentages would work. What would you store in a database to allow a later calculation?',
      answer:
        'Equal batch masses give the two percentages equal weight. The simple mean is also valid when both percentages already agree. Store each batch mass, the identity of the additive and the composition basis. An amount in grams together with total mass makes the calculation reproducible.',
    },
  },
  units: {
    goal: 'Carry a unit through a calculation, convert areas and volumes, and recognise a misplaced power of ten.',
    heading: 'Why do conversion factors cancel?',
    explanation: [
      'Write one centimetre as ten millimetres. The ratio of ten millimetres to one centimetre equals one because both lengths are identical. Multiplying by this ratio changes the written number without moving either end of the object. Turn the ratio upside down if you need the centimetres to appear in the numerator.',
      'For a rectangular surface, each side needs its own conversion. A patch two centimetres by three centimetres covers six square centimetres. The same patch measures twenty millimetres by thirty millimetres. Its area is six hundred square millimetres. The two factors of ten come from two independent lengths.',
      'A unit can also tell you which operation to use. If a model reports mass per area and you need mass, multiply by area. The area units cancel. If you instead divide, the result has units of mass per area squared. The calculation may run in software even though the output has the wrong physical meaning.',
      'Dimensional checks are powerful but incomplete. Metres and nanometres both measure length. An algorithm can use the right dimension and still be off by a billion. A good test supplies the same physical input in two different units and compares the converted outputs.',
    ],
    comparison: {
      title: 'One patch, three measurements',
      setup:
        'A square sample measures 1 cm on each side. Imagine a cube with the same edge. Count how many millimetre intervals, squares and cubes fit inside each object.',
      columns: ['Quantity', 'In centimetres', 'In millimetres'],
      rows: [
        ['Edge', '1 cm', '10 mm'],
        ['Face', '1 cm × 1 cm', '100 mm²'],
        ['Cube', '1 cm × 1 cm × 1 cm', '1,000 mm³'],
      ],
      conclusion:
        'Read each exponent as the number of length factors to convert. A volume can also be written in millilitres. One millilitre is one cubic centimetre, so the cube contains one thousand cubic millimetres per millilitre.',
    },
    experiment: {
      prompt:
        'Keep aluminium selected. Set deposited mass to 270 µg and coated area to 10 cm². Predict the thickness in nanometres, then write the displayed volume in cubic centimetres. Increase the area to 20 cm².',
      expected:
        'The volume is 100 nL, which is 0.0001 cm³. Dividing by ten square centimetres gives 0.00001 cm, or 100 nm. Increasing only the area halves the thickness to 50 nm while the volume stays at 100 nL.',
    },
    investigation: {
      title: 'The micrometre in the import file',
      brief:
        'A coating report specifies an area of 2.5 cm² and a mean thickness of 400 nm. A geometry program expects every length in millimetres and reports volume in cubic millimetres. Assume a uniform layer on one side.',
      steps: [
        {
          q: number(
            'What volume should the program report?',
            0.1,
            'mm³',
            'The area becomes 250 mm². The thickness becomes 0.0004 mm. Multiplying gives 0.100 mm³.',
            0.0001,
          ),
          hint: 'Convert the area with two factors of ten. A million nanometres make a millimetre.',
        },
        {
          q: choice(
            'The imported volume is 0.001 mm³. Which mistake could give this exact result?',
            'Using 2.5 as the area in square millimetres',
            'Converting the thickness to 0.4 millimetres',
            'Coating two identical faces',
            'The file reader kept the number 2.5 and silently changed the unit. This missed both factors of ten needed for the area, so it produced one hundredth of the expected volume.',
          ),
          hint: 'Compare the incorrect result with the correct volume. How many factors of ten have disappeared?',
        },
      ],
      reflection:
        'Propose a test that would catch this error even if you forgot the expected volume. What two records describe the same coating?',
      answer:
        'Run the program with one input written as 2.5 cm² and 400 nm, and a second written as 250 mm² and 0.4 µm. Convert both outputs to the same unit. Any difference exposes a conversion error. Include the original unit in the record so a reader can distinguish the two inputs.',
    },
  },
  uncertainty: {
    goal: 'Distinguish scatter from bias and use a second reference to test a calibration correction.',
    heading: 'What would more measurements fix?',
    explanation: [
      'Imagine a ruler whose zero mark has rubbed away. Three people agree to start at the same scratch. Their measurements cluster tightly. If the scratch lies two millimetres from the original zero, every reading has a similar offset. Agreement tells you about repeatability. A known length gives you a way to check the offset.',
      'A useful first plot puts the reading on the vertical axis and the reference on the horizontal axis. The ideal points lie on the line where reading equals reference. An offset shifts that whole line. A scale error changes its slope, so the discrepancy can grow as the sample gets larger.',
      'A mean represents the centre of repeated readings. A range reports the distance from the smallest to the largest. The range depends on how many readings you took and can grow when you add another measurement. It does not set a guaranteed bound on the true value.',
      'Uncertainty describes what you can reasonably say about a result. Consider the instrument resolution, repeatability, the quality of the reference and changes in conditions. An extra decimal place is useful only if you have evidence to support it.',
    ],
    comparison: {
      title: 'A zero check and a span check',
      setup:
        'Two balances give the same reading on a 10 g standard. Test them on a second standard and compare the signed errors. Treat the references as exact for this exercise.',
      columns: ['Reference', 'Balance A', 'Balance B'],
      rows: [
        ['0.00 g', '0.10 g', '0.00 g'],
        ['10.00 g', '10.10 g', '10.10 g'],
        ['20.00 g', '20.10 g', '20.20 g'],
      ],
      conclusion:
        'Subtracting 0.10 g corrects all three readings for balance A. For balance B the error grows with mass. Dividing its readings by 1.01 corrects these idealised data. A single reference could not distinguish the two faults.',
    },
    experiment: {
      prompt:
        'With the original calibration standards, record the predicted signal at 2.5 mM. Switch the last standard to Outlier, leaving the probe fixed. Compare the held-out mean absolute error, the average size of a prediction error on separate samples.',
      expected:
        'The outlier pulls the fitted line upward and increases the held-out error. Repeating a calculation with the same contaminated standard preserves the problem. An independent check on a trusted sample can reveal it.',
    },
    investigation: {
      title: 'Can a single offset fix the sensor?',
      brief:
        'A balance reads 5.08, 5.10 and 5.12 g on a 5.00 g reference. Its mean reading on a 20.00 g reference is 20.40 g. For this exercise, assume the reference values are exact and the means represent the instrument response.',
      steps: [
        {
          q: number(
            'What is the estimated bias at 5.00 g?',
            0.1,
            'g',
            'The mean is 5.10 g. The balance reads 0.10 g high at this mass.',
            0.001,
          ),
          hint: 'Compute the mean of the three readings and subtract the reference.',
        },
        {
          q: number(
            'Subtract the first bias from the mean at 20.00 g. What signed error remains?',
            0.3,
            'g',
            'The correction gives 20.30 g. It still reads high by 0.30 g, so a constant offset cannot fit both points.',
            0.001,
          ),
          hint: 'The corrected reading is 20.40 g minus the offset you estimated. Compare it with 20.00 g.',
        },
      ],
      reflection:
        'Suggest a better correction and an independent test. Which extra measurement would help you distinguish a scale error from a curved response?',
      answer:
        'Both means are 1.02 times the reference, suggesting a gain error. Try dividing the raw reading by 1.02. Test the correction on a third standard, for example 12 g, where the proposed model predicts a raw reading of 12.24 g. Repeat at several masses and record temperature before trusting the correction.',
    },
  },
  density: {
    goal: 'Infer a film’s mean thickness and identify what a mass measurement leaves unresolved.',
    heading: 'Where does the thickness formula come from?',
    explanation: [
      'Start with a rectangular sheet of area A. Cut it into many equal patches. If each patch has the same thickness, its volume equals its area times that thickness. Adding all the patch volumes gives the whole area times the common thickness. The volume of a film is simply the space occupied by the deposited material under this model.',
      'Density connects that space to a balance reading. If one cubic centimetre weighs 2.70 g, a tenth of a cubic centimetre weighs 0.270 g. Dividing mass by density reverses that calculation. Dividing the resulting volume by the area gives a length.',
      'There are two assumptions hidden in this last step. The density must describe the film itself, and the area must include every coated patch. A layer with trapped voids contains less material in the same overall volume. A sample coated on both faces has more area than its top view suggests.',
      'When the density is uniform but the thickness varies, mass can still give an area-weighted average thickness. You cannot use that average to rule out a bare patch. A local measurement or a map of thickness is needed for that.',
    ],
    comparison: {
      title: 'The same mass on two substrates',
      setup:
        'A balance detects 540 µg of aluminium on each of two samples. Use density 2.70 g/cm³ and assume a uniform film. The deposited material occupies 0.0002 cm³ in both runs.',
      columns: ['Geometry', 'Total coated area', 'Mean thickness'],
      rows: [
        ['One face of a small chip', '5 cm²', '400 nm'],
        ['One face of a larger chip', '10 cm²', '200 nm'],
        ['Both faces of the larger chip', '20 cm²', '100 nm'],
      ],
      conclusion:
        'For the third row, divide 0.0002 cm³ by 20 cm² to obtain 0.00001 cm. The edges are excluded. The first and third runs have the same total mass, but their thicknesses differ by a factor of four.',
    },
    experiment: {
      prompt:
        'Use 540 µg and 10 cm². Compare aluminium with copper at the same mass. Which result changes more, the mass per area or the thickness? Then double the copper area.',
      expected:
        'The mass per area stays at 54 µg/cm² when you switch materials. Thickness falls from 200 nm to about 60.3 nm because copper is denser. Doubling the copper area halves both the mass per area and thickness.',
    },
    investigation: {
      title: 'A porous layer',
      brief:
        'A one-sided film adds 270 µg to a 10 cm² substrate. A colleague uses 2.70 g/cm³ for the density and reports 100 nm. A separate measurement gives an effective film density of 2.16 g/cm³, including pores. The specification is 110 to 130 nm.',
      steps: [
        {
          q: number(
            'What mean thickness follows from the effective density?',
            125,
            'nm',
            'The new estimate is 100 nm divided by 0.8. The same mass occupies more volume, giving 125 nm across the measured area.',
            0.05,
          ),
          hint: 'Keep the measured mass fixed. Reducing density to 80% of its previous value increases the volume by a factor of one divided by 0.8.',
        },
        {
          q: choice(
            'Which conclusion is justified by the new estimate alone?',
            'The mean is within the specified interval',
            'Every point on the film meets the specification',
            'The film must have uniform porosity',
            'The effective density and total mass determine mean thickness for this model. Individual patches could be thinner or thicker than the mean.',
          ),
          hint: 'Ask which information survives when a balance combines all the patches into one number.',
        },
      ],
      reflection:
        'Two equal areas have thicknesses of 90 nm and 160 nm. Could the balance distinguish this layer from a uniform one? Suggest a measurement that would help.',
      answer:
        'The two patches have a mean thickness of 125 nm. Under the same uniform density assumption their combined mass matches a uniform 125 nm layer. A spatial scan, or a set of local thickness readings at known positions, would show the difference.',
    },
  },
  moles: {
    goal: 'Convert a weighed sample into a count of specified particles and distinguish moles of molecules from moles of atoms.',
    heading: 'Why count by weighing?',
    explanation: [
      'A tray of identical screws can be counted by dividing the total mass by the mass of one screw. Atoms are too light for an ordinary balance to weigh individually. A mole provides a convenient group size. If you know the mass of that group, the balance can tell you how many such groups the sample contains.',
      'For a molecule, add the contributions from all its atoms. Each water molecule has two hydrogen atoms and one oxygen atom. A mole of water molecules therefore contains two moles of hydrogen atoms and one mole of oxygen atoms. The same factor of two applies at either scale.',
      'For an ionic solid, count formula units. A sodium chloride crystal is an extended arrangement of ions. The formula NaCl gives a one-to-one ratio of sodium to chloride. One mole of formula units describes one mole of each ion in the crystal. The formula unit is a counting convention for this structure.',
      'Check units before trusting a conversion. Grams divided by grams per mole leave moles. Multiplying moles by entities per mole leaves a count. If your input is in milligrams, convert it first or use a compatible molar mass.',
    ],
    comparison: {
      title: 'Equal masses, different inventories',
      setup:
        'Take 10.0 g each of aluminium, copper and water. Use the rounded molar masses in the table. Compare amounts before multiplying by the same Avogadro constant.',
      columns: ['Sample', 'Molar mass', 'Amount in 10.0 g'],
      rows: [
        ['Aluminium atoms', '26.98 g/mol', '0.371 mol'],
        ['Copper atoms', '63.55 g/mol', '0.157 mol'],
        ['Water molecules', '18.015 g/mol', '0.555 mol'],
      ],
      conclusion:
        'There are about 2.36 aluminium atoms for every copper atom across these equal-mass samples. Water has the largest count of the listed entities. To count all the atoms in the water sample, multiply its amount of molecules by three.',
    },
    experiment: {
      prompt:
        'In the formula tool compare H2O, H2O2 and Ca(OH)2. Predict which has the largest molar mass. For the last formula count the atoms in one formula unit before looking at the reported total.',
      expected:
        'The masses are about 18.015, 34.014 and 74.092 g/mol respectively. Calcium hydroxide has one calcium, two oxygen and two hydrogen atoms per formula unit. The final 2 multiplies both symbols inside the parentheses.',
    },
    investigation: {
      title: 'How many ions can a sample supply?',
      brief:
        'A virtual stockroom has 5.844 g of sodium chloride with molar mass 58.44 g/mol. Assume complete dissolution into sodium and chloride ions, with no other source of either ion. The inventory program counts all dissolved ions together.',
      steps: [
        {
          q: number(
            'How many moles of sodium chloride formula units were weighed?',
            0.1,
            'mol',
            'The sample contains 5.844 divided by 58.44, giving 0.100 mol of formula units.',
            0.0001,
          ),
          hint: 'Divide the measured mass by the mass of one mole of formula units.',
        },
        {
          q: number(
            'How many moles of dissolved ions does this sample supply in total?',
            0.2,
            'mol',
            'The sample supplies 0.100 mol of each type of ion. Adding the two inventories gives 0.200 mol of ions.',
            0.0001,
          ),
          hint: 'Count one positive ion and one negative ion for every formula unit.',
        },
      ],
      reflection:
        'A colleague suggests using the same multiplier for calcium chloride, CaCl₂. Would that work? Explain what a program needs to know about a formula before counting ions.',
      answer:
        'Each formula unit of calcium chloride supplies one calcium ion and two chloride ions in the ideal model. A tenth of a mole of formula units therefore supplies three tenths of a mole of ions. The program needs the identities and counts of the ions. Counting elemental symbols alone can give misleading results for compounds containing a group of atoms that stays together as one ion.',
    },
  },
} satisfies Record<string, Session>
