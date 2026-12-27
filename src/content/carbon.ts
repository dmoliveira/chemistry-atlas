import { tutorials } from './tutorials/carbon.ts'
import { further } from './further/carbon.ts'
import { sessions } from './sessions/carbon.ts'
import { type Lesson, choice, number } from './schema.ts'
export const carbon: Lesson[] = [
  {
    id: 'skeleton',
    session: sessions.skeleton,
    tutorial: tutorials.skeleton,
    further: further.skeleton,
    title: 'Reading a carbon skeleton',
    ask: 'Why can chemists leave out almost every carbon and hydrogen label?',
    idea: 'In a line-angle drawing, an unlabelled end or corner represents carbon. Lines show bonds, with two or three lines for higher bond orders. For an ordinary neutral carbon, infer enough attached hydrogens to reach total bond order four. Atoms such as oxygen and nitrogen are written explicitly.\n\nAn acyclic hydrocarbon with only single bonds is an alkane. Its carbon skeleton is a connected tree. Every new carbon in a chain adds two net hydrogens because one existing C–H bond is replaced by a C–C bond.',
    rule: 'Acyclic alkane     CₙH₂ₙ₊₂',
    revisit: 'lewis',
    pause:
      'Can you verify the count by completing four bonds around each carbon? Compare the end and internal positions.',
    worked: [
      'A zigzag with three consecutive single-bond segments has two ends and two corners. Count four carbons.',
      'Each end contributes CH₃ and the two middle positions contribute CH₂ each.',
      'The result is C₄H₁₀. The four vertices and three edges also satisfy the connected tree count.',
    ],
    connection:
      'A structure editor infers implicit hydrogen counts from bond orders, element types and charges. Treat aromatic and charged sites separately to avoid applying the neutral carbon rule everywhere.',
    hints: [
      'Picture an unbranched chain. Both end carbons carry three hydrogens each and the internal carbons carry two each.',
      'Count a double bond as two towards carbon’s usual total of four. Use hydrogen to fill any remaining place.',
    ],
    checks: [
      number(
        'How many hydrogens occur in an acyclic alkane with seven carbons?',
        16,
        'atoms',
        'Insert the carbon count into the acyclic alkane rule. Two times seven plus two gives sixteen.',
      ),
      number(
        'A neutral carbon has one double and one single bond to non-hydrogen neighbours. How many hydrogens complete its valence?',
        1,
        'atom',
        'Four minus the existing total bond order of three leaves one.',
      ),
    ],
    recall: [
      'What does an unlabelled bend in a line-angle structure represent?',
      'A carbon atom with any implied hydrogens.',
    ],
    lab: 'molecules',
  },
  {
    id: 'groups',
    session: sessions.groups,
    tutorial: tutorials.groups,
    further: further.groups,
    title: 'Functional groups as patterns',
    ask: 'How can moving one oxygen change the interactions of a whole molecule?',
    idea: 'A functional group is a local arrangement of atoms associated with characteristic chemistry. An alcohol contains an O–H group attached to a saturated carbon. An ether places oxygen between carbon groups. A carbonyl contains C=O. A carboxylic acid combines a carbonyl and an OH on the same carbon.\n\nLook at neighbouring atoms and bond orders together. Counting oxygens misses these distinctions. A functional group suggests useful hypotheses, while the rest of the molecule changes accessibility, polarity and acidity.',
    rule: 'Alcohol R–OH     ·     ether R–O–R′     ·     carboxylic acid R–C(=O)–OH',
    revisit: 'skeleton',
    pause:
      'Both molecules contain oxygen. Which connection makes it possible to donate an O–H hydrogen bond?',
    worked: [
      'Read CH₃CH₂OH from left to right. The last oxygen has a hydrogen and one carbon neighbour. This is ethanol, an alcohol.',
      'Read CH₃OCH₃. The oxygen has two carbon neighbours. This is dimethyl ether.',
      'Both formulas reduce to the same atom list. Only the first molecule can donate an O–H hydrogen bond.',
    ],
    connection:
      'A substructure query can look for a particular pattern of neighbours. A bag of atom counts is faster to compute but gives both structures the same features.',
    hints: [
      'Expand the last COOH into a carbon bearing both a double-bonded oxygen and an OH group. Identify the combined group.',
      'Trace the neighbours on both sides of the oxygen atom. An ether has carbon groups on both sides.',
    ],
    checks: [
      choice(
        'What is the characteristic group in CH₃COOH?',
        'Carboxylic acid',
        'Ether',
        'Alkane',
        'The carbonyl carbon is also attached to OH.',
      ),
      choice(
        'Which structure contains an ether link?',
        'CH₃OCH₂CH₃',
        'CH₃CH₂OH',
        'CH₃CH₃',
        'An ether has a carbon group on either side of oxygen.',
      ),
    ],
    recall: [
      'Why do two oxygens alone fail to identify a carboxylic acid?',
      'Their bonding pattern must include a carbonyl and hydroxyl on the same carbon.',
    ],
    lab: 'molecules',
  },
  {
    id: 'isomers',
    session: sessions.isomers,
    tutorial: tutorials.isomers,
    further: further.isomers,
    title: 'Isomers & molecular graphs',
    ask: 'When are two drawings of a molecule really different molecules?',
    idea: 'Constitutional isomers have the same molecular formula and different connectivity. Rotating a drawing or changing atom numbering preserves connectivity. Stereoisomers share connectivity but differ in spatial arrangement. A tetrahedral carbon with four different substituents can give non-superimposable mirror images.\n\nA flexible molecule can also change conformation by rotation around single bonds. Two coordinate files may therefore describe different snapshots of the same substance. Decide whether the comparison should preserve connectivity, stereochemistry or a specific geometry.',
    rule: 'Same formula does not guarantee the same graph. The same graph can admit different stereochemistry.',
    revisit: 'groups',
    pause: 'Do the two carbon graphs still have the same formula once every carbon has four bonds?',
    worked: [
      'Connect four carbon vertices in a single path. The carbon degrees are 1, 2, 2 and 1.',
      'Connect a central carbon to the other three. The degrees become 3, 1, 1 and 1.',
      'Adding implied hydrogen gives C₄H₁₀ in both cases. The different degree lists prove these are distinct skeletons.',
    ],
    connection:
      'Sorted degree lists can quickly reject some graph matches. Equal lists alone cannot establish identity. Exact graph comparison and stereochemical labels resolve harder cases.',
    hints: [
      'Compare connectivity before thinking about rotation or reflection. Does the same list of atoms force the same edges?',
      'Start with four vertices. Reserve one for the branch point and connect the remaining carbons directly to it.',
    ],
    checks: [
      choice(
        'Two structures have the same formula and different neighbours for an oxygen. They are…',
        'Constitutional isomers',
        'Isotopes of oxygen',
        'Necessarily mirror images',
        'Which atoms are connected has changed.',
      ),
      number(
        'How many carbon neighbours does the central carbon in a branched four-carbon alkane have?',
        3,
        'neighbours',
        'It connects to the three remaining carbons and one H.',
      ),
    ],
    recall: [
      'What information does a molecular graph without stereochemical labels discard?',
      'The spatial configuration of stereocentres and other stereochemical features.',
    ],
    lab: 'molecules',
  },
  {
    id: 'chains',
    session: sessions.chains,
    tutorial: tutorials.chains,
    further: further.chains,
    title: 'Monomers & repeat units',
    ask: 'How can many identical small molecules form a solid with a broad distribution of masses?',
    idea: 'A polymer contains long chains built from repeating structural units. In addition polymerisation of ethene, the carbon double bond gives way to single bonds along a growing backbone. The repeat unit retains the monomer’s atom count. Some step-growth processes instead release a small molecule when a new link forms.\n\nDegree of polymerisation counts repeat units in a chain. Different chains can stop growing at different lengths. For long chains, end groups often make a small contribution to molar mass, but they matter in short oligomers.',
    rule: 'Chain molar mass ≈ degree of polymerisation × repeat-unit molar mass',
    revisit: 'skeleton',
    pause:
      'How many backbone atoms does one repeat contribute? Would counting repeats as carbon atoms work?',
    worked: [
      'The polyethylene repeat unit –CH₂–CH₂– contains two carbon atoms and four hydrogens. Its molar mass is about 28.05 g/mol.',
      'A chain of 1,000 units therefore has an estimated molar mass of 28,050 g/mol before end-group corrections.',
      'The same degree of polymerisation corresponds to 2,000 backbone carbons. Count repeat units and atoms separately.',
    ],
    connection:
      'A simulation can represent a group of atoms by one bead. If one bead stands for four repeat units, 250 beads model the same repeat count as the chain above. The mapping discards local detail.',
    hints: [
      'Each repeat adds the same molar mass. Think of concatenating identical blocks before considering the end groups.',
      'Divide the total repeat count into groups of five. Verify by expanding each bead back into repeats.',
    ],
    checks: [
      number(
        'A polymer has 400 units of 50 g/mol each. Estimate its molar mass ignoring ends.',
        20000,
        'g/mol',
        'Multiply the unit count by the repeat-unit molar mass.',
      ),
      number(
        'Each simulated bead represents five units. How many beads represent 800 units?',
        160,
        'beads',
        'The number of beads is the total repeat count divided by units per bead, 800 / 5.',
      ),
    ],
    recall: [
      'Which molar mass belongs in the long-chain estimate?',
      'The repeat-unit molar mass after accounting for any atoms lost during formation.',
    ],
  },
  {
    id: 'averages',
    session: sessions.averages,
    tutorial: tutorials.averages,
    further: further.averages,
    title: 'What an average chain weighs',
    ask: 'Why can two laboratories report different average molar masses for the same polymer?',
    idea: 'Number-average molar mass gives every chain equal weight. Mass-average molar mass gives more influence to chains that contribute more of the sample mass. Always state which average you use. In a uniform population the two agree. A broad distribution generally raises the mass average.\n\nDispersity is the ratio of mass average to number average. It describes the spread incompletely. Two different distributions can have the same pair of averages, so preserve the histogram when possible.',
    rule: 'Mₙ = ΣNᵢMᵢ / ΣNᵢ     ·     M𝑤 = ΣNᵢMᵢ² / ΣNᵢMᵢ',
    revisit: 'chains',
    pause:
      'Which average weights the long chain more strongly? Predict which value should be the numerator of dispersity.',
    worked: [
      'Imagine one chain at 10 kg/mol and one at 30 kg/mol. The number average is (10 + 30) / 2 = 20 kg/mol.',
      'Their contributions to mass are in the ratio 1 to 3. The mass average is (100 + 900) / 40 = 25 kg/mol.',
      'Dispersity is 25 / 20 = 1.25. Both laboratories could have measured correctly.',
    ],
    connection:
      'Averages over objects and averages over bytes differ for the same reason. When aggregating simulation output, choose whether to sample a random chain or a random unit of mass.',
    hints: [
      'Dispersity compares mass average with number average. Put the larger average on top and cancel units.',
      'If all chains have the same mass, does changing the weighting change the mean? Then take the ratio.',
    ],
    checks: [
      number(
        'The mass average is 60 kg/mol and the number average is 40 kg/mol. Find dispersity.',
        1.5,
        '',
        'Divide the mass average by the number average. The kg/mol units cancel to leave 1.5.',
      ),
      choice(
        'What is the dispersity of a population of equal-mass chains?',
        '1',
        '0',
        'Always 2',
        'The averages coincide, so their ratio is one.',
      ),
    ],
    recall: ['Which average gives extra influence to very long chains?', 'The mass-average molar mass.'],
  },
  {
    id: 'polymer-state',
    session: sessions['polymer-state'],
    tutorial: tutorials['polymer-state'],
    further: further['polymer-state'],
    title: 'Glass transition & chain mobility',
    ask: 'Why might the same polymer feel stiff in one device and flexible in another?',
    idea: 'Below its glass transition range, an amorphous polymer has limited segmental mobility on the observation timescale. Above it, portions of chains can rearrange more readily. The apparent transition depends on test rate, composition and thermal history. Crosslinks restrict long-range movement.\n\nCrystalline regions can melt at a separate temperature. A semicrystalline material can show both a glass transition of amorphous regions and melting of ordered regions. A single transition number cannot determine a part’s suitability.',
    rule: 'Compare service temperature and time scale with the measured transition range.',
    revisit: 'chains',
    pause:
      'What kind of movement should become easier in the warmer case? Could the observation time change the result?',
    worked: [
      'A hypothetical material has a glass transition near 65 °C at the stated test rate. A case operates at 25 °C and later reaches 80 °C.',
      'The temperature offsets relative to that transition are −40 K and +15 K.',
      'Expect greater segmental mobility in the second condition. Check mechanical data at the relevant time scale before predicting deformation.',
    ],
    connection:
      'In molecular dynamics a fast temperature sweep samples shorter times than most bench tests. Compare trends and report the simulated cooling rate rather than assuming a direct match.',
    hints: [
      'Look for a disordered region in which chain segments can become mobile over the measurement time.',
      'Segmental motion takes time. Which detail changes the amount of time available near each temperature?',
    ],
    checks: [
      choice(
        'Which region primarily exhibits a glass transition?',
        'Amorphous polymer',
        'A perfect single crystal alone',
        'An ideal gas',
        'Segmental rearrangement in disordered material is central to the glass transition.',
      ),
      choice(
        'Which detail helps compare reported transition temperatures?',
        'Heating or cooling rate',
        'Sample file name',
        'Colour of the plot',
        'Mobility is time-dependent, so the test protocol influences the result.',
      ),
    ],
    recall: [
      'How does glass transition differ from melting?',
      'Glass transition concerns mobility in disordered regions. Melting removes crystalline order.',
    ],
  },
]
