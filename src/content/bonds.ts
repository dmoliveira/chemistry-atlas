import { tutorials } from './tutorials/bonds.ts'
import { further } from './further/bonds.ts'
import { sessions } from './sessions/bonds.ts'
import { type Lesson, choice, number } from './schema.ts'
export const bonds: Lesson[] = [
  {
    id: 'bond-types',
    session: sessions['bond-types'],
    tutorial: tutorials['bond-types'],
    further: further['bond-types'],
    title: 'Ionic, covalent & metallic bonding',
    ask: 'Why does copper conduct as a solid while crystalline table salt needs mobile ions?',
    idea: 'A bond forms when attractions lower the energy enough to offset repulsions. An ionic solid is held together by attractions between oppositely charged ions throughout a lattice. A covalent bond concentrates shared electron density between nuclei. In a metal, electrons can occupy states extending through the solid. Real materials often combine these descriptions.\n\nFor steady conduction, charges must be able to move. In solid salt the ions occupy lattice sites. Dissolving the salt frees them to move through water. In copper, mobile electronic carriers can move even while the metal atoms stay near their sites.',
    rule: 'A neutral formula unit has total ionic charge zero.',
    revisit: 'identity',
    pause:
      'How would you write this ratio in a formula? Why would counting individual molecules of this crystal be misleading?',
    worked: [
      'Magnesium ions carry +2 and chloride ions carry −1. Start with one magnesium ion.',
      'Two chloride ions balance that positive charge. The smallest neutral ratio is one to two.',
      'Write MgCl₂. This is a ratio in an extended lattice, so treating the crystal as a pile of isolated three-atom molecules would mislead.',
    ],
    connection:
      'When selecting a substrate for an electrical contact, distinguish mobile electrons from mobile ions. Either can carry current, but they respond differently to an electrode interface.',
    hints: [
      'Add the positive charges first. Each oxide ion cancels two positive units.',
      'For a current you need charged particles free to move. Picture what happens to a salt lattice in water.',
    ],
    checks: [
      number(
        'How many O²⁻ ions balance two Al³⁺ ions?',
        3,
        'ions',
        'Two positive threes total +6. Three negatives of size two cancel them.',
      ),
      choice(
        'What carries current through a sodium chloride solution?',
        'Mobile dissolved ions',
        'Only free electrons moving through the liquid',
        'Stationary salt crystals',
        'Cations and anions moving in opposite directions both contribute to conventional current.',
      ),
    ],
    recall: [
      'Why can a solid containing charged particles be an insulator?',
      'The particles may be locked in place with no accessible mobile carriers.',
    ],
    lab: 'lattice',
  },
  {
    id: 'lewis',
    session: sessions.lewis,
    tutorial: tutorials.lewis,
    further: further.lewis,
    title: 'Drawing Lewis structures',
    ask: 'How can you check a molecular drawing before worrying about its shape?',
    idea: 'A Lewis structure accounts for valence electrons. Sum the contributions from the atoms, add an electron for each negative charge and subtract one for each positive charge. Spend two electrons per single bond. Place lone pairs to complete outer shells and revisit the central atom.\n\nHydrogen needs only two electrons. Carbon, nitrogen and oxygen often follow the octet rule in stable molecules. If a central carbon still lacks an octet, a neighbouring lone pair can become a shared pair. Odd-electron species and electron-deficient compounds require other patterns.',
    rule: 'One bond line represents two shared electrons.',
    revisit: 'configuration',
    pause:
      'Carbon is short of an octet. Can a pair already in your drawing serve two atoms without adding electrons?',
    worked: [
      'For CO₂, carbon supplies four outer electrons and each oxygen supplies six. Count 4 + 2 × 6 = 16 valence electrons. Start with O–C–O.',
      'Two bonds cost four electrons. Give each oxygen three lone pairs. All 16 are assigned but carbon sees only four.',
      'Convert one lone pair on each oxygen to a bonding pair. O=C=O gives each atom eight electrons around it.',
    ],
    connection:
      'A molecular graph stores bond order on each edge. An editor can flag a five-bond neutral carbon by summing incident bond orders before exporting a structure.',
    hints: [
      'Each hydrogen contributes one valence electron. Look up oxygen’s group and add its contribution once.',
      'After drawing both single bonds, subtract the electrons in them from the total. Group the remainder into pairs.',
    ],
    checks: [
      number(
        'How many valence electrons are in neutral H₂O?',
        8,
        'electrons',
        'The two hydrogens supply two electrons together and oxygen supplies six.',
      ),
      number(
        'How many lone pairs remain on oxygen in H₂O?',
        2,
        'pairs',
        'Two O–H bonds account for four of eight electrons. The remaining four make two pairs.',
      ),
    ],
    recall: [
      'How does a negative ion change the Lewis electron budget?',
      'Add one electron per unit of negative charge.',
    ],
  },
  {
    id: 'formal-charge',
    session: sessions['formal-charge'],
    tutorial: tutorials['formal-charge'],
    further: further['formal-charge'],
    title: 'Formal charge & resonance',
    ask: 'When two valid drawings disagree about a double bond, which should a program store?',
    idea: 'Formal charge allocates half of every bonding pair to each participating atom. Subtract that allocation and all nonbonding electrons from the free atom’s valence count. Formal charges must sum to the total charge. They are bookkeeping quantities and need not match measured partial charges.\n\nEquivalent Lewis drawings that move only electrons can describe a delocalised structure. Such resonance contributors are ways to represent a single electronic state. The atoms do not jump back and forth between separate structures.',
    rule: 'Formal charge = valence electrons − nonbonding electrons − sum of bond orders',
    revisit: 'lewis',
    pause:
      'If the three oxygen labels trade places, what stays unchanged in both the drawing and the real ion?',
    worked: [
      'In one carbonate drawing, CO₃²⁻ has a central carbon with one double and two single C–O bonds. Carbon has formal charge 4 − 0 − 4 = 0.',
      'The double-bonded oxygen has 6 − 4 − 2 = 0. Each singly bonded oxygen has 6 − 6 − 1 = −1.',
      'The sum is −2. Any of the three oxygen positions can carry the double bond in a drawing. The isolated ion has three equivalent C–O bonds.',
    ],
    connection:
      'Two strings can encode equivalent resonance drawings. Normalise the representation before counting unique structures or splitting a data set.',
    hints: [
      'Begin with the five valence electrons of a free nitrogen atom. Assign one electron from each single bond to nitrogen.',
      'Imagine pinning all nuclei to the page. Which marks can you move while keeping the ion and its total charge the same?',
    ],
    checks: [
      number(
        'Nitrogen in NH₄⁺ has four single bonds and no lone pairs. What is its formal charge?',
        1,
        'e',
        'Nitrogen contributes five valence electrons and is assigned four.',
      ),
      choice(
        'What can change between resonance contributors?',
        'Electron placement',
        'Atom connectivity',
        'Total charge',
        'The nuclear framework, electron count and total charge are fixed.',
      ),
    ],
    recall: [
      'Why check the sum of formal charges?',
      'It must equal the charge on the whole molecule or ion.',
    ],
  },
  {
    id: 'geometry',
    session: sessions.geometry,
    tutorial: tutorials.geometry,
    further: further.geometry,
    title: 'From a flat drawing to 3D',
    ask: 'Why is water bent while carbon dioxide is straight?',
    idea: 'The valence shell electron pair repulsion model, VSEPR, places regions of electron density around a central atom as far apart as possible. Count each bonded direction once, even if it contains a double or triple bond. Count each lone pair as another region.\n\nTwo regions prefer a line. Three favour a flat triangle and four favour a tetrahedron. Molecular shape names describe atom positions. A lone pair still occupies space and can compress the angle between bonds. The model predicts approximate geometry, especially for small main-group molecules.',
    rule: '2 regions → 180°     ·     3 → 120°     ·     4 → about 109.5°',
    revisit: 'lewis',
    pause:
      'Hide the lone pairs in the water drawing. Do the directions to the two visible atoms form a straight line?',
    worked: [
      'For CO₂, carbon has two double bonds and no lone pairs. Its two regions give a linear molecule.',
      'For H₂O, oxygen has two bonds and two lone pairs. The four regions have approximately tetrahedral directions.',
      'Only two directions end in hydrogen atoms. The molecular shape is bent, with a measured angle near 104.5°. Rotate both in the lab.',
    ],
    connection:
      'To measure a bond angle from coordinates, form two vectors starting at the central atom. Divide their dot product by the product of their lengths and take the inverse cosine.',
    hints: [
      'Count directions of bonding electron density and add a region for each lone pair on the central atom.',
      'Count outer atoms first. Four electron regions can include a lone pair, which does not appear as an outer atom.',
    ],
    checks: [
      number(
        'How many regions surround nitrogen in NH₃, with three bonds and one lone pair?',
        4,
        'regions',
        'Each bond counts once and so does the lone pair.',
      ),
      choice(
        'Which molecule has a tetrahedral arrangement of its four outer atoms?',
        'CH₄',
        'NH₃',
        'CO₂',
        'Methane has four single bonds and no lone pairs on carbon.',
      ),
    ],
    recall: [
      'Why does a double bond count once for VSEPR geometry?',
      'Both shared pairs point towards the same neighbour and occupy one bonded direction.',
    ],
  },
  {
    id: 'polarity',
    session: sessions.polarity,
    tutorial: tutorials.polarity,
    further: further.polarity,
    title: 'Bond dipoles as vectors',
    ask: 'Can a molecule contain polar bonds but have no net dipole?',
    idea: 'When atoms attract shared electrons unequally, a bond has partial charges. A chemistry dipole arrow points towards the more electronegative end and has a crossed tail at the positive end. To predict a molecular dipole qualitatively, combine the directed contributions in three dimensions.\n\nSymmetry may force exact cancellation. A molecular dipole is a property of the whole charge distribution, so tabulated bond values only approximate it. Bond angles, lone pairs and the surrounding medium matter.',
    rule: 'Equal and opposite vectors sum to zero.',
    revisit: 'geometry',
    pause:
      'Picture the two O–H arrows head-to-tail. Which components cancel and which point the same way?',
    worked: [
      'Draw the C=O arrows from carbon towards each oxygen in linear CO₂. They have equal lengths and opposite directions.',
      'Now draw both O–H arrows towards oxygen in bent water. Components across the molecule cancel.',
      'Components along the angle bisector reinforce. Water has a permanent dipole and CO₂ has none in its equilibrium geometry.',
    ],
    connection:
      'In a graphics engine, rotating a neutral molecule rotates its dipole vector but preserves its magnitude. That gives a useful test for a coordinate transformation.',
    hints: [
      'Draw each molecule’s shape. Look for bond arrows that cannot cancel by symmetry.',
      'Walk three steps in one direction and the same distance back. Measure the displacement from your starting point.',
    ],
    checks: [
      choice(
        'Which molecule has a permanent dipole?',
        'H₂O',
        'CO₂',
        'CH₄',
        'In water the bent structure prevents the bond contributions from cancelling.',
      ),
      number(
        'Two equal model dipoles each have magnitude 3 and point exactly opposite ways. What is the magnitude of their sum?',
        0,
        'units',
        'Their components cancel pairwise.',
      ),
    ],
    recall: [
      'Which two pieces of information help predict molecular polarity?',
      'Bond polarities and three-dimensional geometry.',
    ],
  },
  {
    id: 'attraction',
    session: sessions.attraction,
    tutorial: tutorials.attraction,
    further: further.attraction,
    title: 'Forces between molecules',
    ask: 'Why does liquid water resist evaporation more than its small size might suggest?',
    idea: 'Every atom and molecule exhibits London dispersion attractions from fluctuating electron distributions. More easily distorted electron clouds often produce stronger dispersion. Permanent dipoles can also attract in favourable orientations. Hydrogen bonding is especially important when a hydrogen attached to oxygen, nitrogen or fluorine approaches a suitable electron-rich site.\n\nBoiling separates molecules from their neighbours. It generally leaves the internal covalent skeleton intact. At a fixed pressure, stronger cohesive attractions often raise boiling temperature when comparing otherwise similar substances.',
    rule: 'Boiling occurs when the equilibrium vapour pressure reaches the external pressure.',
    revisit: 'polarity',
    pause:
      'Only one of these molecules has a hydrogen bonded directly to oxygen. How might that affect boiling?',
    worked: [
      'Ethanol and dimethyl ether have formula C₂H₆O and the same molar mass.',
      'Ethanol has an O–H group, which can donate a hydrogen bond. Ether oxygen can accept one, but a pure dimethyl ether sample lacks O–H donors.',
      'Predict greater cohesion in liquid ethanol. Compare the normal boiling temperatures, roughly 78 °C and −25 °C respectively.',
    ],
    connection:
      'An interaction model that only uses molar mass gives both isomers the same prediction. A hydrogen-bond donor feature supplies missing structural information.',
    hints: [
      'Even a neutral atom with a spherical average electron cloud has momentary fluctuations. Consider the effect on its neighbour.',
      'Which change separates neighbouring molecules while leaving the atoms within each molecule connected?',
    ],
    checks: [
      choice(
        'Which attraction is present even between two argon atoms?',
        'London dispersion',
        'Hydrogen bonding',
        'Permanent dipole attraction',
        'Instantaneous electron fluctuations can induce a dipole in a neighbour.',
      ),
      choice(
        'Which process usually leaves the O–H bonds of water intact?',
        'Boiling',
        'Splitting water into its elements',
        'Breaking water into radicals',
        'Boiling primarily separates neighbouring molecules.',
      ),
    ],
    recall: [
      'How does a hydrogen-bond donor differ from an acceptor?',
      'The donor supplies the attached H. An acceptor offers a suitable electron-rich site.',
    ],
    lab: 'potential',
  },
]
