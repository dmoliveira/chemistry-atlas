import { sample } from '../../labs/model.ts'
import { choice, number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const chainLength = (percent: number) => 100 / (100 - percent)

export const further = {
  skeleton: {
    title: 'Count rings and multiple bonds from a formula',
    paragraphs: [
      'A structure file gives the molecular formula C₆H₇N but the bonds are missing. The formula alone cannot identify the molecule. It can tell you how many rings and multiple bonds a proposed reconstruction must account for.',
      'Start with a connected, neutral molecule with ordinary valences. A saturated open chain with six carbons has space for 14 hydrogens. Adding one nitrogen with three bonds to the skeleton increases this count by one. Adding a two-bond oxygen leaves it unchanged. Each one-bond halogen takes the place of one hydrogen.',
      'For C₆H₇N the saturated count is therefore 15. The actual count is seven, a deficit of eight. Every ring or double bond removes two hydrogens from the saturated count. A triple bond removes four. The degree of unsaturation is 8 / 2 = 4.',
      'A benzene ring bearing an amino group has one ring and three double bonds, which fits. A different graph with two triple bonds could also account for four units. A spectrum or another observation would help decide between structures.',
      'For carbon count C, nitrogen count N, hydrogen count H and halogen count X, the calculation is (2C + 2 + N − H − X) / 2. A negative or fractional result calls for checking the formula, charge and assumptions before searching for a structure.',
    ],
    question: number(
      'A neutral molecule with usual valences has formula C₅H₈ClN. How many degrees of unsaturation must its structure contain?',
      2,
      '',
      'The saturated count is 2 × 5 + 2 + 1 − 1 = 12. Eight hydrogens leave a deficit of four, so the degree of unsaturation is two. Two double bonds, one triple bond or a ring with one double bond would each fit that count.',
    ),
    hint: 'Count chlorine as one hydrogen position. Nitrogen adds one position. Divide the remaining hydrogen deficit by two.',
  },
  groups: {
    title: 'Predict what an ester splits into',
    paragraphs: [
      'A polymer film loses strength after prolonged exposure to water. Its backbone contains ester groups. To understand how breaking one group can shorten a chain, first trace the bonds in a small ester.',
      'In ethyl ethanoate, CH₃C(=O)OCH₂CH₃, the carbonyl carbon has a double bond to oxygen and a single bond to a second oxygen. That second oxygen connects to another carbon. This pattern distinguishes the ester from an acid, where the second oxygen carries a hydrogen.',
      'Hydrolysis uses water to split the ester. For the net change, cut the single bond between the carbonyl carbon and the bridging oxygen. Give the carbonyl side an OH group and the other side a hydrogen. The products are ethanoic acid, CH₃C(=O)OH, and ethanol, CH₃CH₂OH.',
      'Check the inventory. The ester and water together provide four carbons, ten hydrogens and three oxygens. The acid and alcohol together have the same counts. A molecule of water has contributed exactly the atoms needed to cap the two fragments.',
      'Apply the same rule to a polyester. When the ester sits on the backbone, a single split turns one chain into two. If it sits on a side group, the backbone can remain intact. The graph predicts what can break. Water access, temperature and chemical conditions influence the rate.',
    ],
    question: choice(
      'A structure model contains methyl propanoate, CH₃CH₂C(=O)OCH₃. Which neutral products fit the same hydrolysis rule?',
      'Propanoic acid and methanol',
      'Ethanoic acid and ethanol',
      'Methanoic acid and propanol',
      'The carbonyl side contains three carbons and becomes propanoic acid. The group attached through the bridging oxygen contains one carbon and becomes methanol. All three options conserve the total atom count, so the connectivity matters.',
    ),
    hint: 'Follow the carbonyl carbon to its carbon neighbours. Count the carbons on that side and then count the carbons beyond the bridging oxygen.',
  },
  isomers: {
    title: 'Distinguish the two sides of a double bond',
    paragraphs: [
      'Two records describe a carbon–carbon double bond with the same atoms attached to each end. In one drawing the chlorine and bromine are on the same side. In the other they are on opposite sides. Can turning the whole drawing make the two molecules coincide?',
      'A double bond includes a second bonding interaction that depends on the alignment of orbitals. Twisting one end relative to the other disrupts that interaction. The two arrangements can therefore persist as distinct stereoisomers.',
      'For a double bond with two different substituents on each carbon, compare the substituents at each end separately. In the simplest case, the atom of higher atomic number directly attached to the carbon has higher priority. When the first atoms match, the priority rules compare atoms further along the branches.',
      'Take CHCl=CHBr. On the left chlorine outranks hydrogen. On the right bromine outranks hydrogen. When the two higher-priority atoms are on the same side, the bond has the Z designation. On opposite sides it has the E designation.',
      'Turning the whole drawing exchanges up and down at both ends, so the relative arrangement stays the same. A structure search that stores only the connections loses this distinction. A record without a specified arrangement can represent an unknown configuration or a mixture.',
    ],
    question: choice(
      'Replace chlorine in CHCl=CHBr with a second hydrogen. What happens to the E and Z designations of the resulting double bond?',
      'Neither designation applies',
      'Only the E designation applies',
      'Only the Z designation applies',
      'One end now has two identical hydrogen atoms. There is no higher-priority substituent at that end, and exchanging the two hydrogens gives the same molecule. The two arrangements no longer describe distinct isomers.',
    ),
    hint: 'Try to identify a unique higher-priority group at each end. Look at the two atoms attached to the left carbon.',
  },
  chains: {
    title: 'Why the last few bonds matter in step-growth polymerisation',
    paragraphs: [
      'A polymer model reports that 90% of the reactive groups have joined. A large fraction of the groups have reacted, yet the typical chain can still be short. Count the separate molecules to see why.',
      'Start with 1,000 molecules, each carrying two reactive groups, with equal numbers of complementary groups. Assume every new link joins two different molecules. There are no rings or side reactions. The initial inventory of 2,000 groups can supply up to 1,000 links in the counting model.',
      'At 90% conversion, 1,800 groups have reacted, forming 900 links. Each link reduces the number of separate molecules by one. There are 100 molecules left, so the number-average chain contains 1,000 / 100 = 10 original units.',
      'At 98% conversion there are 980 links and only 20 molecules. The mean is now 50 units. The same count works for any starting size. Divide one by the unreacted fraction to obtain the ideal number-average degree of polymerisation.',
      'Use the graph to compare 50%, 90%, 98% and 99%. The curve steepens sharply as the unreacted fraction shrinks. A small imbalance in the numbers of complementary groups can leave some chain ends unable to find a partner, limiting the length reached.',
    ],
    chart: {
      x: 'Groups reacted (%)',
      y: 'Mean units per chain',
      series: [sample('Balanced groups', 0, 99, chainLength, 198)],
      mark: [98, chainLength(98)],
      zero: true,
    },
    question: number(
      'The same ideal group balance reaches 99.2% conversion. How many original units does the number-average chain contain?',
      125,
      'units',
      'The unreacted fraction is 0.008. Its reciprocal is 125. With 1,000 starting molecules there are 992 links, leaving eight chains. Dividing 1,000 units among eight chains gives the same average.',
    ),
    hint: 'Convert the percentage still unreacted into a fraction. The graph stops at 99%, so use the counting rule for this case.',
  },
  averages: {
    title: 'Read a polymer size distribution from a separation trace',
    paragraphs: [
      'A chromatogram shows a broad peak as a dissolved polymer passes through a column. An early signal corresponds to larger chains in size-exclusion chromatography. The pores inside the column packing explain this ordering.',
      'A small molecule can explore more of the pore volume. It spends longer in the column than a large molecule excluded from those pores. Elution time therefore provides a measure of how much space the dissolved chain occupies.',
      'Calibrate a column with two narrow standards. A polymer with molar mass 100 kg/mol emerges at eight minutes and a 10 kg/mol standard at ten minutes. In this interval assume the base-ten logarithm of molar mass in kg/mol varies linearly with time.',
      'At nine minutes the logarithm lies halfway between two and one, giving 1.5. Raising ten to that power gives 31.6 kg/mol. The arithmetic midpoint of 55 kg/mol would be wrong because equal time intervals correspond to equal ratios of mass.',
      'To estimate an average from a whole trace, convert each time interval to a mass range and account for the response of the detector. A branched chain can occupy less space than a linear chain of equal mass. Standards of the same polymer architecture give a more meaningful calibration.',
    ],
    question: number(
      'A narrow fraction arrives at 9.5 minutes under the same calibration. Estimate its molar mass in kg/mol.',
      17.78,
      'kg/mol',
      'The fraction is three quarters of the way from eight to ten minutes. Its logarithm is 2 − 0.75 = 1.25. The corresponding mass is 10 raised to 1.25, about 17.78 kg/mol. It lies between the values at nine and ten minutes.',
      0.1,
    ),
    hint: 'Interpolate between 2 and 1 on the logarithmic scale. Convert back to molar mass only after interpolation.',
  },
  'polymer-state': {
    title: 'Measure how much of a vibration a polymer absorbs',
    paragraphs: [
      'A polymer mount flexes with every rotation of a motor. Part of the mechanical energy returns when the mount springs back. Another part becomes heat. A small oscillating strain lets you measure both responses in a single test.',
      'Strain is the change in length divided by the original length. Apply a sinusoidal strain of fixed amplitude. In a linear viscoelastic sample, the stress also oscillates, but its peak comes earlier than the strain peak. The phase difference measures the delay in the material response.',
      'Resolve the stress into a component in phase with strain and a component a quarter cycle ahead. Divide their amplitudes by the strain amplitude to obtain the storage modulus and loss modulus respectively. Both have the units of stress.',
      'Suppose the storage modulus is 0.80 GPa and the loss modulus is 0.60 GPa. The total modulus amplitude is the square root of the sum of their squares, or 1.00 GPa. A strain amplitude of 0.005 gives a stress amplitude of 5.00 MPa.',
      'The loss tangent is the loss modulus divided by the storage modulus, here 0.75. This ratio measures the size of the dissipative response relative to the elastic response. Compare mounts at the operating temperature and frequency because both moduli can change with the test conditions.',
    ],
    question: number(
      'At a different frequency, the storage modulus is 1.20 GPa and the loss modulus is 0.30 GPa. What is the loss tangent?',
      0.25,
      '',
      'The loss tangent is 0.30 / 1.20 = 0.25. The units cancel. The dissipative component is now one quarter of the in-phase component, compared with three quarters in the original test.',
    ),
    hint: 'Use the component a quarter cycle ahead as the numerator. Use the in-phase component as the denominator.',
  },
} satisfies Record<string, FurtherStudy>
