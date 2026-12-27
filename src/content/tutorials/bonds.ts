import type { Tutorial } from './types.ts'

export const tutorials = {
  'bond-types': {
    concept: {
      heading: 'Why does a solid need a particular kind of charge carrier?',
      paragraphs: [
        'Put a voltage across a piece of copper. The electric field changes the motion of mobile electrons. Collisions with the lattice and defects impede that motion, so maintaining a current costs energy. A metal can carry current while keeping nearly the same arrangement of atomic nuclei.',
        'In an ideal crystal of sodium chloride the positive and negative ions already carry charge. To carry a sustained current they would have to move through the sample. A small shift of each ion from its equilibrium position can polarise the crystal. Once those displacements settle, the current from that shift ends.',
        'In a solution, water molecules surround dissolved ions. Their interactions help separate and stabilise the ions. A field can then drive positive and negative ions in opposite directions. In a real measurement the electrodes and the solution both matter, because ions in the liquid and electrons in the wire carry charge differently.',
        'The mobile carriers depend on structure and conditions. A defect can let an ion move through a solid. Some covalently bonded crystals can conduct through electrons or holes. Treat the bond description as a starting point, then ask which charged objects can travel and how far.',
      ],
    },
    method: {
      heading: 'Build a neutral crystal from a charge budget',
      paragraphs: [
        'A model ionic solid contains aluminium ions with charge +3 and oxide ions with charge −2. One of each gives net charge +1. Adding an oxide ion gives −1. To find the smallest neutral ratio, look for a total positive charge divisible by both three and two.',
        'Six is the first such total. Two aluminium ions contribute +6 and three oxide ions contribute −6. Write Al₂O₃. The subscripts express the ratio of occupants in the extended crystal. They do not require a separate cluster of five ions around each aluminium site.',
        'Neighbour counts have their own consistency check. Suppose every positive site in a model has six negative neighbours and every negative site has four positive neighbours. Counting pairs from the positive side gives two times six. Counting from the negative side gives three times four. Both descriptions give twelve links per formula unit.',
        'A proposed structure could satisfy the first charge check while failing the second. For example, a file might list six neighbours for both kinds of site at the same two-to-three ratio. That would count twelve links from one side and eighteen from the other. A link between two sites must be recorded at both ends.',
      ],
    },
    problem: {
      title: 'Check a lattice before running a simulation',
      setup:
        'A periodic crystal model has 96 negative sites, each with charge −1, and positive sites with charge +2. All sites are occupied. A geometry routine reports eight negative neighbours around each positive site and four positive neighbours around every negative site.',
      hint: 'Count charge units first. Then count the same set of unlike-neighbour pairs from each end of the links.',
      parts: [
        [
          'Find the number of positive sites and the smallest neutral formula using symbols X and Y.',
          'The negative sites contribute −96. Each positive site supplies two units, so 48 positive sites are needed. The ratio is 48 to 96, which reduces to one to two. The formula is XY₂ when X denotes the positive ion.',
        ],
        [
          'Does the geometry routine give compatible neighbour counts? How many distinct links does it report?',
          'The positive end gives 48 × 8 = 384 links. The negative end gives 96 × 4 = 384. These are two ways of counting the same 384 links. Adding the results without dividing by two would double-count every link.',
        ],
        [
          'Remove one positive ion in a thought experiment. What must change if vacancy formation alone is to keep the crystal neutral?',
          'Removing a positive ion leaves the model with net charge −2. Removing two negative ions restores neutrality, leaving 47 positive and 94 negative ions. This calculation says nothing about which sites become vacant or whether that arrangement has low energy. The original neighbour counts may no longer apply.',
        ],
      ],
    },
  },
  lewis: {
    concept: {
      heading: 'How do you decide which electrons to draw?',
      paragraphs: [
        'For a first Lewis drawing, picture the core electrons as part of the atom’s name. The electrons in the outer shell are the ones available for the electron budget. A neutral carbon atom contributes four, nitrogen contributes five and oxygen contributes six. Hydrogen contributes its only electron.',
        'Put each shared pair in one place on the page. You may draw it as two dots or one line. The two atoms at its ends both count the pair when checking their shells. This is why adding up the shell counts can give a larger number than the total number of electrons you started with.',
        'A pair of dots beside just one atom is a lone pair. Such a pair still occupies space. It can help explain a bend in a molecule or participate in a new bond. Leaving lone pairs out of a simplified drawing can hide both the electron count and the likely geometry.',
        'A Lewis drawing needs a proposed connection pattern. If someone gives you only a molecular formula, there may be several ways to join the atoms. Choose the connectivity first, then check whether the electron budget supports it. A second drawing with different neighbours can describe a different compound.',
      ],
    },
    method: {
      heading: 'Use the octet count to predict a multiple bond',
      paragraphs: [
        'Take formaldehyde, CH₂O, with both hydrogens attached to carbon. The available valence electrons total 4 + 2 + 6 = 12. Two hydrogen duets and two octets require 2 + 2 + 8 + 8 = 20 electrons when counted around individual atoms.',
        'The difference of eight comes from counting shared electrons twice. Each bond line adds two to this difference, so four bond lines are required. The skeleton has two carbon–hydrogen connections and one carbon–oxygen connection. That gives three lines, leaving one more to place.',
        'Hydrogen already has its duet. Add the fourth line between carbon and oxygen. The carbon now sees eight electrons in its four bonds. Oxygen sees four in the double bond and needs two lone pairs. Those pairs use the four electrons left after the four bonds.',
        'Check both budgets. The drawing spends eight electrons on bonds and four on lone pairs. Each hydrogen sees two and each other atom sees eight. This shortcut assumes ordinary two-electron bonds and full shells. Molecules with an odd electron count or an incomplete octet need a different check.',
      ],
    },
    problem: {
      title: 'Repair a drawing of an ammonium ion',
      setup:
        'A drawing of ammonium shows nitrogen at the centre with four single bonds to hydrogen and a lone pair on nitrogen. The ion has charge +1. Take five valence electrons from neutral nitrogen and one from each neutral hydrogen.',
      hint: 'Count how many electrons are available to the ion. Then count how many the drawing spends on lines and dots.',
      parts: [
        [
          'Find the valence budget for the ion and identify the error in the drawing.',
          'The neutral atoms supply 5 + 4 = 9 electrons. A positive charge of one reduces the budget to eight. The four lines use eight and the lone pair uses two more. The drawing overspends by two electrons and places ten around nitrogen.',
        ],
        [
          'Correct the drawing and check all five atoms.',
          'Remove the lone pair, leaving four shared pairs. Nitrogen sees eight electrons and each hydrogen sees two. The drawing uses exactly eight in total. Show the overall positive charge outside brackets around the ion so the electron count is unambiguous.',
        ],
        [
          'How could neutral ammonia and a proton form the corrected drawing without adding an electron?',
          'Ammonia has three nitrogen–hydrogen bonds and one lone pair, still eight valence electrons. A proton supplies a hydrogen nucleus with no electron. The nitrogen lone pair becomes the fourth shared pair. The resulting ion has four equivalent nitrogen–hydrogen bonds in this model.',
        ],
      ],
    },
  },
  'formal-charge': {
    concept: {
      heading: 'Three ways to assign the same electrons',
      paragraphs: [
        'Consider a single bond between hydrogen and chlorine. The octet check counts both bonding electrons around chlorine. The formal-charge calculation gives one to each atom. An oxidation-state calculation assigns both to the more electronegative atom. Each convention has a separate purpose.',
        'Chlorine has three lone pairs and one bond. It sees eight electrons for its shell. It owns seven by formal-charge bookkeeping, the same as its neutral valence count. Its formal charge is zero. Hydrogen also has formal charge zero.',
        'The electrons spend more time near chlorine in the real bond. Hydrogen has a partial positive charge and chlorine a partial negative charge. A pair of zeros in a formal-charge column therefore says little about how evenly the electrons are distributed in space.',
        'A useful structure file stores formal charges as integers and distinguishes them from partial charges estimated by a model. It also identifies which atoms are connected. A representation that loses one of these details can make two different interpretations appear identical.',
      ],
    },
    method: {
      heading: 'Compare two proposed arrangements for carbon dioxide',
      paragraphs: [
        'Start with the three atoms in the order oxygen, carbon, oxygen. One drawing uses a double bond on each side. Carbon owns one electron from each of the four shared pairs, so its formal charge is zero. Each oxygen owns four lone-pair electrons and two bonding electrons, also giving zero.',
        'Try a single bond on the left and a triple bond on the right. Carbon still has four bond lines and no lone pairs. The left oxygen has six nonbonding electrons and one bond line. Its formal charge is 6 − 6 − 1 = −1.',
        'The right oxygen has two nonbonding electrons and three bond lines. Its formal charge is 6 − 2 − 3 = +1. The drawing has a total charge of zero and all the octets are filled. The signs reveal extra charge separation that the first drawing avoids.',
        'For this molecule the two-double-bond drawing is the useful starting point. The formal-charge comparison helps explain that choice. It does not give the exact weights of possible electron arrangements. Equivalent drawings related by symmetry have a stronger reason to contribute equally.',
      ],
    },
    problem: {
      title: 'Represent the nitrate ion in a structure database',
      setup:
        'A nitrate ion contains one nitrogen and three oxygen atoms with overall charge −1. Nitrogen is central. A proposed drawing gives it one double bond and two single bonds to oxygen. Each oxygen has a full octet. Use valence counts of five for nitrogen and six for oxygen.',
      hint: 'Check the total electron budget separately from the formal charges. Count each line as one electron for each atom when assigning ownership.',
      parts: [
        [
          'Find the number of valence electrons and verify the drawing uses that number.',
          'The budget is 5 + 3 × 6 + 1 = 24. Four lines use eight electrons. The double-bonded oxygen carries two lone pairs and each singly bonded oxygen three, giving sixteen more electrons. Nitrogen has no lone pair. The total is twenty-four.',
        ],
        [
          'Calculate the formal charge at each atom.',
          'Nitrogen has four lines and no lone electrons, giving 5 − 4 = +1. The double-bonded oxygen has 6 − 4 − 2 = 0. Each singly bonded oxygen has 6 − 6 − 1 = −1. Adding the four charges gives −1, as required.',
        ],
        [
          'How should the database handle the three equivalent places for the double bond?',
          'The three drawings have the same atom connections and differ only in electron placement. Link them to one ion. In the symmetric isolated ion the three bonds are equivalent. Averaging the line counts across the three drawings gives 4 / 3 per bond, a useful representation of delocalisation rather than an exact measured bond order.',
        ],
      ],
    },
  },
  geometry: {
    concept: {
      heading: 'Where does the missing corner of ammonia go?',
      paragraphs: [
        'Build a tetrahedron by placing four neighbours around a centre so each neighbour is equally far from the other three. The four directions point towards its corners. A flat drawing can show only part of that arrangement. A wedge pointing out of the page and a dashed bond going back help you keep track of depth.',
        'In methane all four directions contain bonds. In ammonia three contain bonds and the fourth contains a lone pair. The arrangement of electron regions is still approximately tetrahedral. The shape traced by the nuclei is a triangular pyramid with nitrogen at its tip.',
        'A lone pair occupies space close to the central atom. Its repulsion can squeeze the bonded directions closer together. The hydrogen–nitrogen–hydrogen angle in ammonia is about 107°. Water has two lone pairs and a bond angle of about 104.5°. These are observations that the electron-region picture helps explain.',
        'Different bonds can occupy different amounts of space and the outer atoms can affect the angles. Use the model to predict the overall shape and likely changes. A measured geometry or a more detailed calculation is needed for a precise angle.',
      ],
    },
    method: {
      heading: 'Derive the tetrahedral angle from a cube',
      paragraphs: [
        'Imagine a cube centred at the origin with each coordinate equal to either +1 or −1 at a corner. Choose four alternating corners. Start with the directions (1, 1, 1) and (1, −1, −1). Each has length equal to the square root of three.',
        'The dot product multiplies matching coordinates and adds the products. Here the result is 1 − 1 − 1 = −1. Divide by the two vector lengths multiplied together to obtain the cosine of the angle. The denominator is three, so the cosine is −1 / 3.',
        'Use the inverse cosine in degree mode. The angle is approximately 109.47°. Try the directions (−1, 1, −1) and (−1, −1, 1) as the remaining corners. Each pair gives the same dot product. The four directions therefore make the same angle with one another.',
        'A geometry program can repeat this calculation with measured coordinates. First subtract the centre coordinates from each neighbour to form the two direction vectors. Divide by their lengths before applying inverse cosine. Translating the whole molecule then leaves the angle unchanged.',
      ],
    },
    problem: {
      title: 'Recover an angle from three positions',
      setup:
        'A model places a central atom at (2, 1, 0) and two neighbours at (3, 2, 1) and (3, 0, −1). Each coordinate is in the same length unit. A viewer projects the molecule onto the first two axes.',
      hint: 'Subtract the central position before taking a dot product. For the projected angle, repeat the calculation with the last component of each direction removed.',
      parts: [
        [
          'Find the two bond directions and the distance from the centre to each neighbour.',
          'Subtracting the centre gives (1, 1, 1) and (1, −1, −1). Both squared lengths are 1 + 1 + 1 = 3. Each distance is the square root of three in the chosen length unit. Equal distances let you compare the two directions directly.',
        ],
        [
          'Calculate the three-dimensional angle and the angle visible in the projection.',
          'The spatial dot product is −1 and the product of the lengths is 3. The angle is therefore about 109.47°. The projected vectors (1, 1) and (1, −1) have dot product zero and nonzero lengths. They look perpendicular, giving 90° on the screen.',
        ],
        [
          'A renderer reports a new bond angle every time you rotate the view. Suggest a reproducible check.',
          'Store the original coordinates and calculate the angle before projection. Apply a rigid rotation to every point and repeat the spatial calculation. A rotation preserves lengths and dot products, so both results should agree. Check that an axis pointing straight at the camera can have zero projected length. Its projected angle is then undefined.',
        ],
      ],
    },
  },
  polarity: {
    concept: {
      heading: 'What makes a molecule cancel its own bond dipoles?',
      paragraphs: [
        'A bond dipole describes a direction of charge separation. In a molecule with two identical bonds, equality of their strengths is only part of the story. Draw two arrows of equal length pointing away from the same centre. When they point in opposite directions they cancel. At any smaller angle their sum points along the bisector.',
        'Symmetry gives you a way to reason without measuring each arrow. Rotate a molecule with three identical bonds in a plane by 120°. If the molecule looks exactly the same, a permanent in-plane dipole would have to point in the same direction after that rotation. Only the zero vector satisfies that condition.',
        'A threefold axis can still allow a dipole along the axis itself. Ammonia illustrates this. Its three bonds form a pyramid. Their components parallel to the base cancel while their components along the axis reinforce. A flat drawing can hide the remaining component.',
        'Changing one outer atom can remove the symmetry. A tetrahedral molecule with four identical neighbours can have zero net dipole. Replacing one neighbour can leave a measurable dipole even if the overall shape changes very little. The identity of each site matters alongside its coordinates.',
      ],
    },
    method: {
      heading: 'Calculate the effect of bending two bonds',
      paragraphs: [
        'For two equal arrows, choose the horizontal axis along their bisector. If the angle between the bonds is 120°, each arrow makes 60° with this axis. An arrow of magnitude two then contributes 2 × cos 60° = 1 in the horizontal direction.',
        'The vertical contributions are equal and opposite. Adding both arrows gives a horizontal result of magnitude two. This uses the same projection rule as adding forces. The direction of each individual arrow matters before you add the magnitudes.',
        'For an arbitrary bond angle, take half the angle and multiply its cosine by twice the bond magnitude. As the bonds straighten to 180°, the half-angle approaches 90° and the cosine approaches zero. At a right angle the result for two arrows of magnitude two is about 2.83.',
        'You can also work backwards. If the individual contributions are known and equal, the ratio of the net magnitude to twice the individual magnitude gives the cosine of the half-angle. Real molecular dipoles include the full electron distribution, so use this inversion only for the stated arrow model.',
      ],
    },
    problem: {
      title: 'Change one substituent in a tetrahedron',
      setup:
        'A model assigns four outward bond arrows to a tetrahedral centre. Each initially has magnitude 1.5 in the same units. The angle between every pair is the tetrahedral angle. Its cosine is −1 / 3. A replacement raises one arrow’s magnitude to 2.4 while preserving every direction.',
      hint: 'Choose the changed bond as the axis. Project the other three arrows onto it. Their perpendicular contributions cancel by symmetry.',
      parts: [
        [
          'Check that the original four arrows cancel along the chosen axis.',
          'Each of the three other arrows contributes 1.5 × (−1 / 3) = −0.5 along the axis. Together they contribute −1.5. The fourth contributes +1.5, so the total is zero. The three perpendicular projections form an evenly spaced set and cancel too.',
        ],
        [
          'Find the new magnitude and direction after replacement.',
          'The unchanged three arrows still contribute −1.5 along the axis. The new one contributes +2.4, leaving +0.9. The model dipole has magnitude 0.9 and points along the changed bond. You can obtain the same result by adding only the change to the original zero vector.',
        ],
        [
          'If two arrows both increase by 0.9, is the net magnitude 1.8? Calculate it.',
          'The two changes make an angle of about 109.47°. Their sum lies on the bisector and has squared magnitude 0.9² + 0.9² + 2 × 0.9² × (−1 / 3) = 1.08. The magnitude is about 1.04. Adding scalar lengths would assume parallel directions.',
        ],
      ],
    },
  },
  attraction: {
    concept: {
      heading: 'How can a nonpolar molecule have a boiling point?',
      paragraphs: [
        'Picture two neutral atoms with their electron clouds balanced on average. At any instant, the electrons may be concentrated more on one side. This creates a temporary electric field that distorts the electron cloud of the neighbouring atom. The two fluctuations become correlated and produce an attraction.',
        'This London dispersion interaction exists even between atoms with no permanent dipole. Electrons held farther from the nucleus are often easier to redistribute. An atom’s susceptibility to distortion by a field is called its polarisability. Larger polarisability can make dispersion stronger.',
        'Shape affects how much of one molecule can approach another. An extended chain can make close contact along much of its length. A compact molecule with the same formula exposes a different surface. The boiling points of structural isomers can differ even though their molecular masses match exactly.',
        'A liquid contains a distribution of molecular orientations and speeds. A favourable pair arrangement helps explain cohesion, but the molecules are constantly moving. Boiling depends on the collective balance between liquid and vapour at a specified pressure. A single fixed pair distance cannot determine it.',
      ],
    },
    method: {
      heading: 'Read a vapour-pressure curve in both directions',
      paragraphs: [
        'Imagine a graph with temperature along the bottom and equilibrium vapour pressure up the side. At one temperature, find the height of the curve. That pressure describes the vapour above the liquid when evaporation and condensation balance. Enough liquid must remain to establish that equilibrium.',
        'To estimate a boiling temperature, work backwards. Draw a horizontal line at the surrounding pressure and find where it meets the curve. For a lower surrounding pressure the crossing moves left, towards a lower temperature. The liquid can then support a vapour bubble at that lower temperature.',
        'Suppose a teaching fluid has vapour pressures of 20 kPa at 30 °C and 50 kPa at 50 °C. A pressure of 35 kPa is halfway between the two. Using a straight line between the measured points gives 40 °C. This is interpolation, an estimate between observations.',
        'The pressure curve usually bends. The straight-line estimate can be useful over a short range, but its error grows when the curve changes rapidly. If you need a crossing outside the measured temperatures, collect more evidence or use a physical model fitted to a wider range.',
      ],
    },
    problem: {
      title: 'Choose a coolant for two operating pressures',
      setup:
        'A design uses two hypothetical pure liquids. At 40, 50 and 60 °C, liquid A has equilibrium vapour pressures of 18, 30 and 48 kPa. Liquid B has pressures of 32, 50 and 76 kPa. Use straight lines between adjacent measurements. A cooling surface operates at 55 °C.',
      hint: 'At 55 °C average the two neighbouring pressures for each liquid. For a boiling point, find the interval containing the surrounding pressure and interpolate in the opposite direction.',
      parts: [
        [
          'Estimate both vapour pressures at 55 °C. Which liquid has the stronger tendency to enter the gas?',
          'For A the midpoint is (30 + 48) / 2 = 39 kPa. For B it is (50 + 76) / 2 = 63 kPa. Liquid B has the higher equilibrium vapour pressure, so it is more volatile at this temperature. An actual evaporation rate would also depend on the surroundings.',
        ],
        [
          'At 45 kPa, estimate both boiling temperatures. Which liquid could boil at the operating temperature?',
          'For A the crossing is 15 / 18 of the way from 50 to 60 °C, about 58.3 °C. For B it is 13 / 18 of the way from 40 to 50 °C, about 47.2 °C. At 55 °C only B exceeds the imposed pressure in this model.',
        ],
        [
          'What changes when the operating pressure rises to 70 kPa? State the limit of the data.',
          'Both vapour pressures at 55 °C are below 70 kPa. B reaches 70 kPa at about 57.7 °C, since 20 / 26 of the last ten-degree interval is needed. A remains below 70 kPa at 60 °C. The data place its crossing above 60 °C if the curve continues rising to that pressure.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
