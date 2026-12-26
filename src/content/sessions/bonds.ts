import { choice, number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  'bond-types': {
    goal: 'Predict which part of a material can carry charge and use charge balance to check its formula.',
    heading: 'What holds a solid together?',
    explanation: [
      'Picture two atoms far apart. Bringing them closer can lower the energy when their electrons are attracted to both nuclei. At very short distances, repulsion and the cost of confining electrons become important. A stable separation corresponds to a minimum in energy along that coordinate. A bond can resist pulling apart and pushing together.',
      'In a salt crystal each ion interacts with many neighbours. Counting the ions gives a ratio, while listing the neighbours describes the geometry. The two numbers need not match. A sodium ion in the ordinary table-salt structure has six chloride neighbours even though the bulk formula gives one chloride for each sodium.',
      'In a metal, electrons can respond to an electric field while the atoms stay near fixed lattice sites. In a solution, positive ions drift along the field and negative ions drift against it. Both movements contribute to current in the same conventional direction because charge and velocity change sign together.',
      'Covalent bonding also occurs in very different materials. A molecular solid may separate into intact molecules on melting. In a network solid, many atoms are tied together by covalent bonds. The connectivity matters when deciding what moves, what breaks and what conducts.',
    ],
    comparison: {
      title: 'The same element in two architectures',
      setup:
        'Compare two forms of pure carbon. Both have covalent bonds. The main difference is how many neighbours share bonds with each atom and which electrons can move.',
      columns: ['Property', 'Diamond', 'Graphite'],
      rows: [
        ['Nearest bonded neighbours', 'Four in a 3D network', 'Three within a sheet'],
        ['Electronic structure', 'Large energy gap', 'Mobile carriers within sheets'],
        ['Expected conduction', 'Very low for pure material', 'Much better along the layers'],
      ],
      conclusion:
        'A chemical formula alone cannot tell you whether a carbon sample will work as an electrode. The arrangement of bonds changes the available electronic states. The direction of measurement also matters for layered graphite.',
    },
    experiment: {
      prompt:
        'Compare face-centred cubic and diamond cubic cells in the lattice viewer. Count the atoms assigned to a cell and read the nearest-neighbour count. Which structure has more sites but fewer neighbours per atom?',
      expected:
        'Face-centred cubic has four atoms per cell and twelve nearest neighbours per atom. Diamond cubic has eight atoms per cell and four neighbours. The viewer illustrates geometry. It does not calculate conductivity or identify the bonds from the coordinates alone.',
    },
    investigation: {
      title: 'Check a ceramic specification',
      brief:
        'A simulation needs a neutral model oxide containing only aluminium ions of charge +3 and oxygen ions of charge −2. It assigns eight aluminium ions to a cell and proposes eight oxide ions.',
      steps: [
        {
          q: number(
            'How many oxide ions are required for charge neutrality with eight aluminium ions?',
            12,
            'ions',
            'Eight aluminium ions contribute 24 positive units. Twelve oxide ions contribute 24 negative units. The ratio reduces to two aluminium atoms per three oxygen atoms.',
            0,
          ),
          hint: 'Find the total positive charge and divide by the magnitude of the charge on one oxide ion.',
        },
        {
          q: choice(
            'What would happen if the program kept the original eight oxide ions?',
            'The cell would have a net charge of +8',
            'The cell would be neutral because the counts match',
            'The cell would have a net charge of −8',
            'The positive charge is 24 and the negative contribution is 16. The net result is eight positive units.',
          ),
          hint: 'Sum signed charges, including the charge magnitude on each kind of ion.',
        },
      ],
      reflection:
        'Would correcting the ratio let you predict the current through the ceramic? Name a second property you would need.',
      answer:
        'The corrected ratio ensures neutrality under the assumed charges. Current depends on the number and mobility of charge carriers. Look for mobile defects or electronic carriers and their response to an applied field at the operating temperature. A neutral material can conduct if positive and negative carriers move differently.',
    },
  },
  lewis: {
    goal: 'Construct a Lewis structure from an electron budget and check which atoms have complete outer shells.',
    heading: 'How do you spend an electron budget?',
    explanation: [
      'Start with a sketch of the connections. Hydrogen normally sits at the end of a bond. For the small molecules in this lesson, carbon often sits between other atoms. A formula tells you the counts, so use known connectivity when available. Different ways of joining the same atoms can describe different compounds.',
      'Draw one line for each connection and subtract two electrons per line from the budget. Fill the outer atoms with lone pairs. A lone pair belongs to one atom and uses two electrons. Each shared pair counts toward the outer shell of both bonded atoms, but you spend those two electrons just once.',
      'Check the remaining electrons and the central atom together. If a central carbon has six electrons around it, converting one neighbouring lone pair into a second bond can supply the missing two. The total stays fixed because you have moved an existing pair. Recount both atoms after the change.',
      'A quick audit adds twice the number of bond lines to twice the number of lone pairs. Compare that sum with the original budget, then inspect each atom separately. An electron count alone cannot distinguish every valid connection or prove that the molecule is stable.',
    ],
    comparison: {
      title: 'Two ways to give nitrogen a full shell',
      setup:
        'Compare neutral ammonia with ammonium. They share a nitrogen centre. The extra hydrogen in ammonium is accompanied by a positive charge.',
      columns: ['Count', 'Ammonia', 'Ammonium'],
      rows: [
        ['Valence electrons', '5 + 3 = 8', '5 + 4 − 1 = 8'],
        ['Shared pairs', 'Three', 'Four'],
        ['Lone pairs on nitrogen', 'One', 'Zero'],
      ],
      conclusion:
        'Both centres see eight electrons. In the ammonium ion the pair that was available on ammonia now connects nitrogen to a fourth hydrogen. Adding a proton supplies a nucleus with no extra electron, so the valence budget stays at eight.',
    },
    experiment: {
      prompt:
        'Open the molecule viewer. For water, ammonia and methane, count the lines from the centre. Draw the missing lone pairs on paper. What number of pairs surrounds each central atom?',
      expected:
        'The viewer shows two, three and four single bonds respectively. Add two lone pairs on oxygen, one on nitrogen and none on carbon. Each centre has four pairs around it. The model displays atom positions and bonds, so you infer the lone pairs from the electron budget.',
    },
    investigation: {
      title: 'Repair a drawing of hydrogen cyanide',
      brief:
        'A structure file lists H, C and N in that order. It shows one H–C bond and one C–N bond. Use one valence electron for hydrogen, four for carbon and five for nitrogen. Assume a neutral molecule with full shells and a terminal hydrogen.',
      steps: [
        {
          q: number(
            'How many valence electrons must the drawing account for?',
            10,
            'electrons',
            'The total is 1 + 4 + 5 = 10. Two single bonds spend four, leaving six electrons to place.',
            0,
          ),
          hint: 'Add the three contributions before placing any pairs.',
        },
        {
          q: choice(
            'Which final arrangement gives all three atoms full shells?',
            'One H–C bond, three C–N bonds and one lone pair on N',
            'One H–C bond, one C–N bond and three lone pairs on N',
            'One H–C bond, two C–N bonds and two lone pairs on N',
            'The triple bond plus the single bond give carbon eight electrons. Nitrogen sees six shared electrons and one lone pair. All ten electrons are accounted for.',
          ),
          hint: 'Count the electrons around carbon. There is room for only one pair around hydrogen.',
        },
      ],
      reflection:
        'A program accepts the second arrangement because the total is correct. Explain the defect and propose a test that would reject it.',
      answer:
        'The two single bonds and three lone pairs use all the electrons. Carbon sees only four. For this particular molecule, require two electrons around hydrogen and eight around each of carbon and nitrogen. Keep that check specific to molecules expected to follow the octet pattern.',
    },
  },
  'formal-charge': {
    goal: 'Assign formal charges, verify the total and distinguish equivalent resonance drawings from changes in connectivity.',
    heading: 'What does a formal charge count?',
    explanation: [
      'Imagine cutting every bond line down the middle and giving one electron to each end. An atom also keeps every electron in its lone pairs. Compare its allocation with the number of valence electrons in a neutral free atom. A positive formal charge means the drawing assigns it fewer electrons than that reference.',
      'The allocation differs from the count used for an octet. In a double bond each atom sees all four bonding electrons when checking its outer shell. For formal charge each atom receives two. Confusing those operations can give a drawing where all the shells look right but the charges fail to sum to the overall charge.',
      'Formal charges help compare candidate Lewis structures. For common small molecules, full shells and modest charge separation often support a useful drawing. When charge is required, the more electronegative site can be a sensible place for a negative formal charge. These guides have limits and cannot replace measured structures.',
      'Equivalent drawings of a delocalised ion keep the nuclei in place. They differ in the placement of shared and lone pairs. If you move a hydrogen nucleus to a new atom, the connectivity changes. That transformation requires a different description from resonance.',
    ],
    comparison: {
      title: 'The two oxygen sites in one drawing',
      setup:
        'Take a nitrate ion with a central nitrogen, one double bond to oxygen and two single bonds to other oxygen atoms. Compare the two types of oxygen in this drawing.',
      columns: ['Account', 'Double-bonded oxygen', 'Single-bonded oxygen'],
      rows: [
        ['Lone electrons', 'Four', 'Six'],
        ['Assigned bonding electrons', 'Two', 'One'],
        ['Formal charge', '6 − 4 − 2 = 0', '6 − 6 − 1 = −1'],
      ],
      conclusion:
        'Nitrogen has no lone pair and four bond lines, giving a formal charge of plus one. The two single-bonded oxygens contribute minus two together, so the ion totals minus one. Three equivalent drawings place the double bond on different oxygens.',
    },
    experiment: {
      prompt:
        'In the molecule viewer choose benzene. Find a carbon pair drawn with a single line and a pair drawn with two lines. Measure each distance using the two sites, clearing the selection between measurements.',
      expected:
        'The model gives equal carbon–carbon distances around the ring. Alternating lines are one way to account for the electrons. The shared electronic structure gives equivalent bonds, which the coordinate data capture.',
    },
    investigation: {
      title: 'Audit an ozone drawing',
      brief:
        'An ozone molecule has three oxygen atoms in a chain. In one Lewis drawing the central oxygen has a single bond, a double bond and one lone pair. The singly bonded terminal atom has three lone pairs and the other terminal atom has two.',
      steps: [
        {
          q: number(
            'What is the formal charge on the central oxygen in units of e?',
            1,
            '',
            'The centre has two nonbonding electrons and three assigned bonding electrons. Its formal charge is 6 − 2 − 3 = +1.',
            0,
          ),
          hint: 'Start from six valence electrons. Deduct both electrons of the lone pair and one assigned electron for every bond line.',
        },
        {
          q: choice(
            'Which change produces an equivalent resonance drawing?',
            'Move the double bond to the other end and adjust the terminal lone pairs',
            'Move the central oxygen to make a triangle',
            'Remove one of the central oxygen’s electrons',
            'Moving the double bond and adjusting the lone pairs swaps the two terminal formal charges. The overall molecule stays neutral.',
          ),
          hint: 'Keep the three positions, the overall electron count and the total charge fixed.',
        },
      ],
      reflection:
        'What would you tell a developer whose viewer shows a permanently shorter bond to the doubly bonded end?',
      answer:
        'A single drawing assigns zero charge to one terminal oxygen and minus one to the other. The equivalent drawing swaps those assignments. The two bonds in ozone have equal lengths. A viewer should preserve that geometry and label the line pattern as one representation of the electrons.',
    },
  },
  geometry: {
    goal: 'Predict a molecule’s shape from electron regions and recover a true angle from three spatial coordinates.',
    heading: 'Why does the number of bonds sometimes mislead?',
    explanation: [
      'Count directions from the centre. A double bond uses two pairs of electrons along one direction. A lone pair occupies a region even though there is no second nucleus at the end of it. The total of these directions gives an arrangement of electron density. The positions of the nuclei give the molecular shape.',
      'Imagine four directions pointing to the corners of a tetrahedron. If each ends at an atom, the molecular shape is tetrahedral. Replacing one atom with a lone pair leaves three visible directions forming a pyramid. Replacing two leaves a bent shape. The missing atoms change the name while the four-region starting model remains useful.',
      'A lone pair is concentrated near the central atom, where it can repel neighbouring bond regions more strongly than a bonded pair. This helps explain why the angle between hydrogen atoms in water is smaller than the ideal tetrahedral angle. The rule predicts a trend. Precise angles require measurement or a more detailed model.',
      'For a coordinate calculation, subtract the centre from each outer position to get two vectors. Divide their dot product by both lengths to obtain the cosine of the angle. The subtraction removes the choice of origin. A rotation preserves the dot product and lengths, so the true angle survives changes in camera position.',
    ],
    comparison: {
      title: 'Three visible bonds, two different shapes',
      setup:
        'Compare isolated boron trifluoride and ammonia. Each has three outer atoms. The central atom has a different electron budget in the two cases.',
      columns: ['Property', 'Boron trifluoride', 'Ammonia'],
      rows: [
        ['Bond regions', 'Three', 'Three'],
        ['Central lone pairs', 'Zero', 'One'],
        ['Shape and angle', 'Flat triangle, 120°', 'Pyramid, about 107°'],
      ],
      conclusion:
        'Boron has only six electrons around it in this simple Lewis drawing. Nitrogen has a lone pair in addition to its three bonds. A program that counts neighbours but ignores lone pairs would predict the same shape for both.',
    },
    experiment: {
      prompt:
        'Choose methane in the molecule viewer. Select a hydrogen, then carbon, then another hydrogen. Rotate the model until the projected angle looks very different. Compare the measured angle before and after rotation.',
      expected:
        'The measured angle remains about 109.5°. The drawing changes as you rotate, but the calculation uses the original spatial coordinates. The centre must be the second selected site.',
    },
    investigation: {
      title: 'A camera sees a right angle',
      brief:
        'A molecule has a central atom at the origin and two outer atoms at coordinates (1, 0, 1) and (0, 1, 1) in the same length unit. The camera discards the final coordinate. The software reports a right angle from that projection.',
      steps: [
        {
          q: number(
            'What is the dot product of the original vectors in squared length units?',
            1,
            '',
            'The first two products vanish. The final product is one, so the spatial dot product is one.',
            0,
          ),
          hint: 'Multiply the corresponding coordinate pairs and add all three products.',
        },
        {
          q: number(
            'What is the true angle in degrees?',
            60,
            '°',
            'The cosine is one half, which gives 60 degrees. Dropping the last coordinate falsely makes the vectors perpendicular.',
            0.01,
          ),
          hint: 'Both vectors have length equal to the square root of two. Divide the dot product by the product of those lengths.',
        },
      ],
      reflection:
        'Design a software test for a program that claims to measure angles from a picture of an atom cluster.',
      answer:
        'Feed it the original coordinates and a second copy rotated around a horizontal axis. The angle should be identical for both. A program using only projected coordinates can return different values. Run a third test with a translated copy to check that it correctly subtracts the central position.',
    },
  },
  polarity: {
    goal: 'Combine bond dipoles as vectors and explain why symmetry can cancel polar bonds.',
    heading: 'How can a molecule contain polar bonds and have no dipole?',
    explanation: [
      'Start with one bond. If shared electrons spend more time near one end, the two ends have different partial charges. The chemistry arrow used here points toward the electron-rich end. Its direction matters just as much as its length. Two equal arrows pointing in opposite directions have a zero sum.',
      'For two identical bonds in a bent molecule, draw the line halfway between the bond directions. Each arrow has a component along that line and one perpendicular to it. The perpendicular components cancel. The components along the line point the same way and add. This construction gives a net direction even before you calculate a magnitude.',
      'If the angle between two arrows is known, each projection onto the bisector equals the arrow magnitude times the cosine of half the angle. For two equal arrows, double that projection. The result goes to zero as the angle approaches 180 degrees. At 120 degrees the sum is as long as either original arrow.',
      'Real molecules also have electron density outside the bonds. Symmetry can establish a zero dipole without assigning numerical values to each bond. For a nonzero result, treating each bond as a separate arrow gives a useful approximation rather than a precision measurement.',
    ],
    comparison: {
      title: 'The effect of changing only the angle',
      setup:
        'Use two equal model arrows of magnitude 2. Each points outward from a common centre. Compare the perpendicular and parallel contributions.',
      columns: ['Quantity', 'Straight arrangement', 'Bent arrangement at 120°'],
      rows: [
        ['Half angle', '90°', '60°'],
        ['Projection of one arrow', '2 × 0 = 0', '2 × 0.5 = 1'],
        ['Total along the bisector', '0', '2'],
      ],
      conclusion:
        'Opening the bend reduces the net magnitude. The individual arrows remain the same length in this model. The change comes entirely from their directions.',
    },
    experiment: {
      prompt:
        'Compare water and carbon dioxide in the molecule viewer. Rotate each to inspect its shape. Then choose boron trifluoride and look at the three equivalent directions around boron.',
      expected:
        'Carbon dioxide has opposite directions and water has a bend. In boron trifluoride three equal arrows separated by 120 degrees cancel. Two can be added to form an arrow equal and opposite to the third.',
    },
    investigation: {
      title: 'An asymmetric detector molecule',
      brief:
        'A screening program assigns three outward planar bond arrows. The first points right and the other two make angles of 120 and 240 degrees with it. The second and third each have magnitude 2. Their vertical components cancel.',
      steps: [
        {
          q: number(
            'What is the magnitude of the combined arrow for the second and third bonds?',
            2,
            'model units',
            'Together they give a horizontal arrow of length two pointing left. This is the vector that the first bond must cancel for the total to vanish.',
            0.001,
          ),
          hint: 'Each arrow contributes a horizontal component of minus one. Their vertical components sum to zero.',
        },
        {
          q: number(
            'If the first arrow has magnitude 3, what is the net magnitude?',
            1,
            'model unit',
            'The signed horizontal sum is 3 − 2 = 1. There is no vertical component, so the total has magnitude one and points right.',
            0.001,
          ),
          hint: 'Combine three units to the right with two to the left.',
        },
      ],
      reflection:
        'An algorithm declares every trigonal planar molecule nonpolar. How would you change its test?',
      answer:
        'Check whether all three directions have equivalent charge distributions. The example has symmetric directions but unequal arrow magnitudes. For a simple vector model, compute the sum of the components and compare its magnitude with a stated tolerance. For an actual molecule, use the symmetry of its complete charge distribution.',
    },
  },
  attraction: {
    goal: 'Relate molecular attractions to evaporation, vapour pressure and the boiling point at a specified pressure.',
    heading: 'How can a liquid lose molecules below its boiling point?',
    explanation: [
      'Molecules in a liquid continually exchange energy during collisions. A molecule near the surface may have enough energy to separate from its neighbours. This can happen at temperatures where bubbles would collapse inside the liquid. Evaporation occurs at the surface. Boiling allows vapour bubbles to grow throughout the liquid.',
      'In a closed container with liquid present, returning vapour molecules eventually balance escaping molecules. The vapour then exerts an equilibrium pressure at that temperature. Heating typically raises this pressure because more molecules can escape. Stronger attraction between comparable molecules tends to lower the pressure at the same temperature.',
      'A hydrogen bond forms between a suitable donor and acceptor. In water one molecule can offer a hydrogen attached to oxygen and a neighbour can accept the interaction at its oxygen. An ether oxygen can accept a hydrogen bond from water, even though pure ether molecules lack the usual oxygen-bound donor hydrogen.',
      'Dispersion acts even between nonpolar molecules. Larger, more easily distorted electron clouds can increase attraction, and the shape of a molecule affects contact with neighbours. To compare boiling points, consider the whole set of interactions and specify the external pressure.',
    ],
    comparison: {
      title: 'Why pressure matters',
      setup:
        'Take a hypothetical liquid whose vapour pressure is 50 kPa at one temperature and 100 kPa at a higher temperature. Ignore surface tension and the pressure from liquid depth.',
      columns: ['Condition', 'Lower temperature', 'Higher temperature'],
      rows: [
        ['Vapour pressure', '50 kPa', '100 kPa'],
        ['External pressure of 100 kPa', 'Below boiling threshold', 'At boiling threshold'],
        ['External pressure of 50 kPa', 'At boiling threshold', 'Above threshold'],
      ],
      conclusion:
        'Lowering the external pressure lets bubbles persist at a lower temperature. The last entry describes a tendency to boil if sufficient heat is available. Continued evaporation can cool the sample if the energy supply is limited.',
    },
    experiment: {
      prompt:
        'In the pair potential lab set separation to 1.5 times the size parameter. Compare well depths of 1 and 2 kJ/mol. Does the attraction grow? Check the sign of the radial force.',
      expected:
        'At this separation the force is negative, indicating attraction. Doubling the well depth doubles its magnitude and makes the potential energy twice as negative. This pair model illustrates cohesion but does not predict a liquid’s boiling point from a single interaction.',
    },
    investigation: {
      title: 'A coolant at reduced pressure',
      brief:
        'A synthetic coolant has measured vapour pressures of 30 kPa at 40 °C and 70 kPa at 60 °C. For a first estimate, interpolate linearly between these points. A chamber maintains an external pressure of 50 kPa.',
      steps: [
        {
          q: number(
            'At what temperature does the interpolated pressure reach the chamber pressure?',
            50,
            '°C',
            'The pressure rises by 40 kPa over 20 degrees. Reaching 50 kPa takes a rise of 20 kPa, or ten degrees above 40 °C.',
            0.01,
          ),
          hint: 'The target pressure lies halfway between the two measurements. Find the corresponding temperature halfway along the interval.',
        },
        {
          q: choice(
            'At an external pressure of 90 kPa, what can you conclude from these data?',
            'The threshold lies above 60 °C if the pressure keeps rising and reaches 90 kPa',
            'The threshold is still 50 °C',
            'The coolant will boil at 40 °C',
            'At 60 °C the vapour pressure is still 20 kPa short. The data support a lower bound on the boiling temperature under the stated assumptions. They do not establish an exact value at 90 kPa.',
          ),
          hint: 'Compare the largest measured vapour pressure with the new pressure. The linear estimate was specified only inside the measured range.',
        },
      ],
      reflection: 'Which added measurement would most improve your estimate at 90 kPa?',
      answer:
        'Measure or look up a vapour pressure at a higher temperature that exceeds 90 kPa, then narrow the bracket with another point near the crossing. A curved pressure relation can make extrapolation from the original two measurements unreliable.',
    },
  },
} satisfies Record<string, Session>
