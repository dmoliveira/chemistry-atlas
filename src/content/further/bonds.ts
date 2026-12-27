import { sample } from '../../labs/model.ts'
import { choice, number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const energy = (distance: number) => 2 / distance ** 2 - 4 / distance

export const further = {
  'bond-types': {
    title: 'Why do two oppositely charged ions stop moving closer?',
    paragraphs: [
      'An attraction between opposite charges grows as the distance between them decreases. Why does a crystal have a measurable spacing between ions? At very short distances their electron clouds overlap. The energy cost of bringing them closer rises steeply.',
      'Use a teaching model with distance r in units of a reference length. Set the energy of widely separated ions to zero. Give the pair an attractive contribution of −4 / r and a repulsive contribution of 2 / r². Their total energy is the sum of the two terms.',
      'At r = 2 the contributions are −2 and +0.5, giving −1.5. At r = 1 they are −4 and +2, giving −2. At r = 0.5 the two contributions cancel. The energy first falls and then rises as the distance decreases.',
      'You can find the minimum without differentiating. Write the energy as 2 × (1 / r − 1)² − 2. The squared term is always zero or positive. It vanishes at r = 1, so that is the lowest point. A small displacement either way increases the energy.',
      'Use the graph to compare the steep rise on the short-distance side with the gentler approach to zero on the long-distance side. The model captures competition between attraction and repulsion. A real crystal also has neighbours in several directions and a different short-range energy law.',
    ],
    chart: {
      x: 'Relative distance',
      y: 'Energy (model units)',
      series: [sample('Pair energy', 0.4, 3, energy, 130)],
      mark: [1, energy(1)],
      zero: true,
    },
    question: number(
      'The pair starts at the minimum. How much energy must be supplied to move it slowly to r = 2 if the only change is in potential energy?',
      0.5,
      'energy units',
      'The energy rises from −2 to −1.5. The difference is −1.5 − (−2) = 0.5. Complete separation would require two units from the minimum because the reference energy at large distance is zero.',
    ),
    hint: 'Use the final energy minus the initial energy. Keep both signs until after the subtraction.',
  },
  lewis: {
    title: 'Draw a molecule with an odd electron count',
    paragraphs: [
      'A program that stores every valence electron in a pair will fail on nitric oxide, NO. Nitrogen supplies five valence electrons and oxygen supplies six. There are eleven in total. Any collection of complete pairs has an even number of electrons.',
      'Begin with a double bond between nitrogen and oxygen. Its two bonding pairs use four electrons. Place two lone pairs on oxygen. That uses four more and completes oxygen’s octet. The three electrons left can sit on nitrogen as a lone pair and an unpaired electron.',
      'The drawing uses all eleven electrons. Oxygen has eight around it and nitrogen has seven. A species with an unpaired electron is called a radical. A Lewis drawing represents this unpaired electron with a dot. The dot must survive any conversion into a molecular graph.',
      'Now consider an ion formed by removing that unpaired electron. Ten valence electrons remain. Draw a triple bond and one lone pair on each atom. Both atoms now have eight electrons around them. Checking the total charge distinguishes this drawing from the neutral molecule.',
      'The number of electrons in a drawing is a useful first test. An octet check alone could incorrectly reject the neutral radical. A graph format that records only the atoms and bond order would also lose the distinction between a lone pair and two separate unpaired electrons.',
    ],
    question: number(
      'For the positive ion NO⁺, a drawing has a triple bond and one lone pair on each atom. How many valence electrons does the whole drawing represent?',
      10,
      'electrons',
      'The triple bond holds six electrons. The two lone pairs add four, giving ten. Starting from neutral NO and subtracting one electron for the positive charge gives the same count.',
    ),
    hint: 'Each bond line and each lone pair accounts for two electrons. Count the shared electrons only once.',
  },
  'formal-charge': {
    title: 'Why does an amide resist rotation?',
    paragraphs: [
      'A model of formamide has a carbon bonded to hydrogen, oxygen and nitrogen. The nitrogen also carries two hydrogens. Draw a carbon–oxygen double bond and a carbon–nitrogen single bond. The nitrogen has one lone pair.',
      'In this drawing nitrogen has five valence electrons, two nonbonding electrons and three bond lines. Its formal charge is 5 − 2 − 3 = 0. Oxygen has two lone pairs and a double bond, giving 6 − 4 − 2 = 0.',
      'Move the nitrogen lone pair into a second carbon–nitrogen bond. To keep an octet on carbon, move one bonding pair from the carbon–oxygen double bond onto oxygen. Nitrogen now has four bond lines and no lone pair, giving formal charge +1. Oxygen has three lone pairs and one single bond, giving formal charge −1.',
      'The two drawings keep the same atom positions and total charge. They represent contributions to one delocalised electron distribution. The carbon–nitrogen bond has some double-bond character. Rotation that misaligns the orbitals weakens that sharing and costs energy.',
      'This matters in a structure editor. Treating every drawn single bond as freely rotatable would let an amide adopt shapes that are energetically unfavourable. Check whether a lone pair can interact with a neighbouring multiple bond before using a simple rotation rule.',
    ],
    question: number(
      'In the charge-separated drawing, what is the formal charge on the carbon bonded once to H, once to O and twice to N? Enter the signed charge in units of the elementary charge.',
      0,
      '',
      'The carbon has four valence electrons, no nonbonding electrons and four bond lines. Its formal charge is 4 − 0 − 4 = 0. The charges on nitrogen and oxygen sum to zero, consistent with the neutral molecule.',
    ),
    hint: 'Count each single bond as one line and the double bond as two. Subtract the number of lines from the carbon valence count.',
  },
  geometry: {
    title: 'Place a lone pair in a five-region molecule',
    paragraphs: [
      'Five regions of electron density around a central atom can form a trigonal bipyramid. Imagine a triangle around the centre and two positions above and below its plane. The three positions in the plane are equatorial. The two perpendicular positions are axial.',
      'The angles between equatorial directions are 120°. An axial direction makes a 90° angle with each equatorial direction. The two axial directions point opposite ways. These angles let you count close neighbours before identifying the molecular shape.',
      'In the model for sulfur tetrafluoride the central atom has four bonds and one lone pair. A lone pair takes up more angular space than a typical bonding pair. Placing it in an axial position produces three interactions at 90°. An equatorial position produces just two.',
      'The equatorial placement is favoured in this model. Keep both axial bonds and two equatorial bonds. The four attached atoms give a seesaw shape. The electron regions still occupy five directions, with distortions from the ideal angles.',
      'A molecular viewer can draw only the atoms yet still reveal the effect of an invisible lone pair. When you see four bonds, first ask how many regions surround the centre. Four bonds with no lone pair can give a tetrahedron. One extra region changes the arrangement.',
    ],
    question: choice(
      'A central atom has five regions, three bonds and two lone pairs. If both lone pairs occupy equatorial positions, which arrangement of the bonded atoms remains?',
      'A T shape with two axial bonds and one equatorial bond',
      'A triangle with all three bonds in the equatorial plane',
      'A tetrahedron with four bonds',
      'Two of the three equatorial positions are occupied by lone pairs. The remaining equatorial bond lies at right angles to the two opposing axial bonds. Together they form the T shape.',
    ),
    hint: 'Draw three positions around the centre and one above and one below. Cross out two positions in the plane.',
  },
  polarity: {
    title: 'Estimate a molecular dipole from a charge model',
    paragraphs: [
      'A dipole measures the separation of positive and negative charge. If two opposite point charges have equal magnitude, their dipole magnitude is the charge times the separation. The direction is a vector, so several contributions can reinforce or cancel one another.',
      'In a simple bent molecule model, each hydrogen carries a positive charge of 0.30 elementary charges. Oxygen carries the opposite total charge. Both oxygen–hydrogen distances are 0.100 nm. This is an illustrative assignment of partial charges for a neutral molecule.',
      'A full elementary charge separated from its opposite by 0.100 nm gives approximately 4.803 debye. A debye is a unit of electric dipole moment. Each bond contribution in this model is 0.30 × 4.803 ≈ 1.44 debye.',
      'Take the angle between the two bonds to be 104.5°. Each vector makes an angle of 52.25° with the bisector. The sideways components cancel. The components along the bisector add to 2 × 0.30 × 4.803 × cos 52.25°, about 1.76 debye.',
      'This is a test of a charge model. Many different choices of partial charges and distances can give the same total dipole. Measuring a single magnitude does not determine every charge in a general molecule.',
    ],
    question: number(
      'Keep the two separations at 0.100 nm. Change each positive charge to 0.40 elementary charges and the angle to 120°. What is the dipole magnitude in debye?',
      1.92,
      'debye',
      'The angle between either contribution and the bisector is 60°. Its cosine is one half. The two projected contributions therefore sum to one full bond magnitude, 0.40 × 4.803 ≈ 1.92 debye.',
      0.01,
    ),
    hint: 'Project both equal contributions onto the angle bisector. Use half of the angle between bonds.',
  },
  attraction: {
    title: 'Compare the boiling points of three carbon skeletons',
    paragraphs: [
      'Three compounds can all have the formula C₅H₁₂ and still boil at different temperatures. In straight-chain pentane the carbon atoms form a continuous chain. In 2-methylbutane the chain branches once. In neopentane a central carbon has four carbon neighbours.',
      'These are structural isomers. They contain the same numbers of each kind of atom and have the same molar mass. They lack the strongly polar groups that dominate many other boiling-point comparisons. London dispersion forces make an important contribution to their attractions.',
      'The normal boiling points are about 309.2 K for straight-chain pentane, 301.1 K for 2-methylbutane and 282.6 K for neopentane. A more elongated molecule can make close contact with a neighbour along more of its length. This helps explain the stronger attractions in the less compact liquid.',
      'The difference between the first and third boiling points is 26.6 K. A model that uses only molar mass would assign the same value to all three. A molecular representation that preserves connectivity can distinguish them.',
      'This comparison holds the formula and pressure fixed. Other changes, such as adding a group that forms hydrogen bonds, can alter the trend. Even for these three compounds you need separate data to predict melting points because the packing of a solid also matters.',
    ],
    question: choice(
      'At 298 K and one atmosphere, which of the three pure substances is above its normal boiling point?',
      'Neopentane alone',
      'Straight-chain pentane alone',
      'All three because they have the same molar mass',
      'Only the boiling point of neopentane is below 298 K. The other two boiling points are 301.1 and 309.2 K. At one atmosphere the same ambient temperature can put equal-mass molecules in different phases.',
    ),
    hint: 'Compare 298 K with each measured boiling point separately.',
  },
} satisfies Record<string, FurtherStudy>
