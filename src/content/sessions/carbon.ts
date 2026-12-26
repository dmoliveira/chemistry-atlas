import { choice, number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  skeleton: {
    goal: 'Recover an atom inventory from a carbon skeleton and derive the hydrogen count from its bonds.',
    heading: 'Why does a branch leave the formula unchanged?',
    explanation: [
      'Start with a drawing containing only single bonds between carbon atoms. Each end and corner is one carbon. A junction where three segments meet is also one carbon. Count the distinct positions before counting the lines. A crossing in a flat drawing needs an explicit connection before you treat it as a junction.',
      'A neutral carbon in these structures has four bonds. The number of missing hydrogens is four minus the sum of bond orders to its other neighbours. A carbon joined to three other carbons by single bonds needs one hydrogen. A carbon joined by a double bond and one single bond also needs one.',
      'For a connected chain with no loops, the number of carbon–carbon connections is one fewer than the number of carbons. Every such single bond uses two of the available carbon bond positions. Starting with four per carbon and subtracting two per connection leaves twice the number of carbons plus two positions for hydrogen.',
      'An extra connection closes a ring and uses two more positions. Changing a single bond to a double bond also uses two more. Both changes lower the hydrogen count by two. This explains why a formula can suggest unsaturation without specifying its location.',
    ],
    comparison: {
      title: 'Six carbons in two arrangements',
      setup:
        'Compare a straight six-carbon chain with a six-membered ring. All carbon bonds are single and there are no other substituents.',
      columns: ['Inventory', 'Open chain', 'Ring'],
      rows: [
        ['Carbon connections', '5', '6'],
        ['Carbon positions used by those bonds', '10', '12'],
        ['Hydrogens remaining', '24 − 10 = 14', '24 − 12 = 12'],
      ],
      conclusion:
        'The two ends of the open chain each have three hydrogens. In the ring every carbon has two. A branched chain with six carbons and no rings still has five connections and fourteen hydrogens.',
    },
    experiment: {
      prompt:
        'In the molecule viewer compare ethane and ethene. Count hydrogen neighbours on each carbon, then count the bond lines between the carbons.',
      expected:
        'Ethane has one carbon–carbon line and three hydrogens on each carbon. Ethene has two lines and two hydrogens on each. Each carbon still has total bond order four.',
    },
    investigation: {
      title: 'Complete a hidden skeleton',
      brief:
        'A connected hydrocarbon graph has seven carbon vertices and seven carbon–carbon edges. Exactly one edge is a double bond and all others are single. Assume conventional valences and no charges.',
      steps: [
        {
          q: number(
            'What is the sum of carbon–carbon bond orders in the graph?',
            8,
            '',
            'There are six single bonds and one double bond, giving a total bond order of eight.',
            0,
          ),
          hint: 'Each of the seven edges contributes at least one. The double bond contributes one extra.',
        },
        {
          q: number(
            'How many hydrogens complete the structure?',
            12,
            'atoms',
            'Seven carbons supply 28 positions. The eight units of bond order occupy 16 positions, leaving 12 for hydrogen.',
            0,
          ),
          hint: 'Start from four positions per carbon. Each unit of carbon–carbon bond order uses two positions.',
        },
      ],
      reflection:
        'Could an open-chain molecule with the same formula have a different number of double bonds?',
      answer:
        'Yes. An open chain has six edges. It could have two double bonds and four single bonds, again giving a total bond order of eight. The formula supplies an inventory, while a structure record also needs the edges and bond orders.',
    },
  },
  groups: {
    goal: 'Use local connectivity to recognise functional groups and predict which molecules can donate or accept hydrogen bonds.',
    heading: 'What information is lost in a formula?',
    explanation: [
      'Start at an oxygen atom and list its immediate neighbours. A single bond to carbon and another to hydrogen can indicate an alcohol. Check the carbon itself. If it also has a double bond to another oxygen, the group is a carboxylic acid. The single oxygen neighbourhood alone is too small to settle the question.',
      'An ether oxygen connects two carbon groups through single bonds. It can accept a hydrogen bond at a lone pair but lacks an O–H donor. An alcohol can commonly do both. A carbonyl oxygen, joined by a double bond to carbon, can accept a hydrogen bond. Its presence alone does not supply a donor hydrogen.',
      'For software, a functional group is a pattern of atoms, edges and bond orders. If patterns overlap, decide whether the program should report all substructures or one chemical classification. A carboxylic acid contains a carbonyl and an O–H connection. A query for free alcohol groups should exclude the acid arrangement.',
      'A group often explains part of a molecule’s behaviour. The rest of the structure can influence how strongly it interacts with water or a surface. Compare molecules with similar size when trying to isolate a group’s effect.',
    ],
    comparison: {
      title: 'One oxygen, two neighbourhoods',
      setup:
        'Consider two neutral compounds with molecular formula C₃H₈O. One has a terminal hydroxyl group. The other has an oxygen bridge between a methyl and an ethyl group.',
      columns: ['Property', 'Propan-1-ol', 'Methoxyethane'],
      rows: [
        ['Oxygen neighbours', 'One carbon, one hydrogen', 'Two carbons'],
        ['O–H donor', 'Present', 'Absent'],
        ['Oxygen acceptor', 'Present', 'Present'],
      ],
      conclusion:
        'Both compounds can accept a hydrogen bond from water. Only the alcohol in this comparison can donate one through an O–H bond. Counting oxygen atoms would miss the difference.',
    },
    experiment: {
      prompt:
        'Select water, ammonia and carbon dioxide in the molecule viewer. Locate the hydrogen neighbours of oxygen or nitrogen. Which model lacks a hydrogen-bond donor?',
      expected:
        'Water and ammonia have hydrogens attached to oxygen or nitrogen. Carbon dioxide has oxygen atoms but no hydrogen atoms. Its oxygen can participate as an acceptor in suitable environments. The viewer shows connectivity, not the strength of these interactions.',
    },
    investigation: {
      title: 'A substructure query gives false matches',
      brief:
        'A structure database lists ethanol, dimethyl ether, ethanoic acid and propane. A filter selects every entry containing an oxygen bonded to hydrogen. The intended result is a list of alcohols.',
      steps: [
        {
          q: number(
            'How many of the four entries does the initial filter select?',
            2,
            'entries',
            'Ethanol and ethanoic acid both contain an O–H connection. The ether has no such connection and propane has no oxygen.',
            0,
          ),
          hint: 'Look for an O–H connection in both the alcohol and the carboxylic acid.',
        },
        {
          q: choice(
            'Which additional condition removes the acid from the alcohol list?',
            'Require the O–H oxygen to attach to a saturated carbon',
            'Require at least one carbon atom',
            'Require an oxygen lone pair',
            'In the acid, that carbon is double-bonded to a second oxygen. The corresponding carbon in ethanol has only single bonds.',
          ),
          hint: 'Follow the O–H oxygen to its carbon neighbour. Inspect that carbon’s other bonds.',
        },
      ],
      reflection:
        'Why might a filter that rejects any molecule containing a carbonyl miss valid alcohols?',
      answer:
        'A molecule can have a saturated carbon carrying an O–H group and a separate carbonyl elsewhere. Rejecting the whole molecule for any carbonyl would lose that match. Check the immediate neighbourhood of each candidate hydroxyl group instead.',
    },
  },
  isomers: {
    goal: 'Distinguish a new connection from a new orientation and test the limits of simple graph fingerprints.',
    heading: 'When do two drawings describe the same molecule?',
    explanation: [
      'Represent each atom by a vertex and each bond by a labelled edge. Changing atom numbers only relabels the graph. Two records can represent the same connectivity when a one-to-one mapping preserves the elements, bond orders and relevant charges. A drawing rotated on the screen usually changes none of those.',
      'Sorted neighbour counts are a useful first comparison. If one carbon has four carbon neighbours in one structure and none does in the other, the graphs cannot match. Equal degree lists leave many different ways to join the same vertices. The lengths of paths between branch points provide additional evidence.',
      'Spatial labels matter after connectivity agrees. A pair of mirror images of a molecule with one stereogenic centre can share their entire labelled connection graph. If the images cannot be superimposed by rotation and translation, the handedness distinguishes them.',
      'For flexible molecules, single-bond rotation can produce different conformations. A database of compounds may group them together. A simulation of binding can need separate geometries because particular conformations expose different parts of the molecule.',
    ],
    comparison: {
      title: 'Equal degrees, different branching',
      setup:
        'Compare two five-carbon chains with one extra methyl group. In the first, the extra group is on carbon two of the path. In the second it is on carbon three.',
      columns: ['Property', '2-methylpentane', '3-methylpentane'],
      rows: [
        ['Carbon neighbour counts', '3, 2, 2, 1, 1, 1', '3, 2, 2, 1, 1, 1'],
        ['Distances from branch to three ends', '1, 1, 3 bonds', '1, 2, 2 bonds'],
        ['Molecular formula', 'C₆H₁₄', 'C₆H₁₄'],
      ],
      conclusion:
        'The branch point is unique in each graph. A connectivity-preserving mapping must send one branch point to the other and preserve the three distances. The two sets of distances differ, proving the graphs are distinct.',
    },
    experiment: {
      prompt:
        'Rotate methane in the molecule viewer until a different hydrogen points towards you. Record the carbon’s neighbours. Then select ethane and compare how many carbon neighbours each carbon has.',
      expected:
        'Rotating methane leaves its four carbon–hydrogen bonds unchanged. In ethane each carbon has one carbon neighbour and three hydrogen neighbours. The change of molecule alters connectivity, while the camera change preserves it.',
    },
    investigation: {
      title: 'Test a duplicate detector',
      brief:
        'A database stores hydrocarbon skeletons using numbered carbon vertices and single bonds. Record A has edges 1–2, 2–3, 3–4 and 3–5. Record B has edges 5–2, 2–1, 1–3 and 1–4. Complete each carbon’s valence with hydrogen.',
      steps: [
        {
          q: number(
            'How many hydrogen atoms are in each record?',
            12,
            'atoms',
            'Both have 20 − 8 = 12 hydrogens. Their shared formula alone cannot establish whether the structures match.',
            0,
          ),
          hint: 'Each graph has five carbons and four single carbon–carbon bonds. Subtract two positions per bond from the twenty available.',
        },
        {
          q: number(
            'Which vertex in B must correspond to vertex 3 in A?',
            1,
            'vertex number',
            'Vertex 3 has three neighbours. Vertex 1 is the only vertex in B of degree three. In both graphs it connects to two ends and a two-bond arm.',
            0,
          ),
          hint: 'Count the carbon neighbours of vertex 3. Find the unique vertex with that many neighbours in B.',
        },
      ],
      reflection:
        'Give a complete mapping and explain how it proves the records have the same connectivity.',
      answer:
        'Map A vertices 1, 2, 3, 4 and 5 to B vertices 5, 2, 1, 3 and 4 respectively. Every edge in A maps to an edge in B, and each vertex appears exactly once. These records describe the same skeleton under the stated assumptions.',
    },
  },
  chains: {
    goal: 'Convert between monomer inventory, chain length and a coarse simulation representation.',
    heading: 'Where does a repeat unit begin and end?',
    explanation: [
      'In an ethene molecule the two carbon atoms share a double bond. In a polyethylene chain, each repeat contributes two carbon atoms linked by a single bond. Connections to neighbouring repeats use the other available bonding positions. Counting the entire chain requires a choice of how to represent its ends.',
      'The degree of polymerisation counts repeat units. A chain with a thousand units has two thousand backbone carbon atoms in this model. A program tracking only the backbone can store two sites per repeat. A more detailed program may store the hydrogen atoms and end groups as well.',
      'Addition polymerisation can retain every atom from each monomer in the repeat material. Other polymer-forming reactions release small molecules. In those cases, compute repeat mass from the incorporated atoms and account for the released material separately. Multiplying the number of monomers by their full mass can overestimate the chain mass.',
      'A real sample generally contains many chain lengths. A reported average chain length describes a population. To infer the number of chains from a total amount of repeats, you need the number-average length or the full distribution. A mass-weighted average gives a different result.',
    ],
    comparison: {
      title: 'What the end groups contribute',
      setup:
        'For a model polyethylene chain use 28.054 g/mol per repeat and a combined end correction of 2.016 g/mol for two terminal hydrogens. Compare short and long chains.',
      columns: ['Quantity', '10 repeats', '1,000 repeats'],
      rows: [
        ['Backbone carbons', '20', '2,000'],
        ['Repeat contribution', '280.54 g/mol', '28,054 g/mol'],
        ['With terminal hydrogens', '282.556 g/mol', '28,056.016 g/mol'],
      ],
      conclusion:
        'The absolute correction is the same. Its fraction of the chain mass falls from about 0.71% to 0.0072%. An approximation suitable for long chains can be poor for short fragments.',
    },
    experiment: {
      prompt:
        'Use Polymer populations. Set the short length to 100 units, the long length to 500 units and the long-chain fraction to zero. Then raise that fraction to 100%. Compare the two number means.',
      expected:
        'The two means are 2,805.4 and 14,027 g/mol. Each setting has just one chain length and the mass mean equals the number mean. The lab omits end groups.',
    },
    investigation: {
      title: 'Represent a chain in a simulation',
      brief:
        'A chain contains 750 ethene repeat units. Use 28.054 g/mol per repeat and ignore end groups. Each simulation bead represents five repeats. A programmer gives every bead the mass of one repeat.',
      steps: [
        {
          q: number(
            'How many beads should represent the chain?',
            150,
            'beads',
            'The chain requires 750 / 5 = 150 beads.',
            0,
          ),
          hint: 'Divide the repeat count by the number represented by each bead.',
        },
        {
          q: number(
            'What is the molar mass of the complete chain in this model?',
            21040.5,
            'g/mol',
            'The repeat contribution is 750 × 28.054 = 21,040.5 g/mol. Each of the 150 beads represents 140.27 g/mol.',
            0.1,
          ),
          hint: 'The representation changes the number of simulated objects. It must preserve the total mass of the original repeats.',
        },
      ],
      reflection:
        'How would the faulty mass assignment affect a dynamic model, and what test would catch it?',
      answer:
        'The simulated mass would be only one fifth of the intended value. For a given force, acceleration would be five times too large if nothing else changed. Sum the bead masses and compare the sum with the original chain mass. Repeat with a length that is not divisible by five to check the last partial bead.',
    },
  },
  averages: {
    goal: 'Calculate number and mass averages and use the difference to identify a hidden population of long chains.',
    heading: 'What does it mean to sample a random chain?',
    explanation: [
      'Imagine selecting a chain uniformly from a list. Each entry has equal probability, so the expected molar mass is the sum of all chain molar masses divided by the count. This is the number average. A second sampling rule selects a random unit of mass and asks which chain it belongs to.',
      'A chain ten times as massive has ten times as much chance of containing that random unit. Its contribution to the mass average includes one factor of its mass for the probability and another for the value being averaged. This is where the squared masses come from.',
      'The mass average can never fall below the number average for a population of positive masses. Subtract the number average from the mass average. The difference equals the variance of the chain masses under equal counting divided by the number average. A uniform population has zero variance and the two values coincide.',
      'Dispersity compares the two means. It equals one for a uniform population and increases as the spread grows relative to the mean. It cannot uniquely recover a distribution. Different mixtures can have the same averages and different extremes.',
    ],
    comparison: {
      title: 'One mean, two populations',
      setup:
        'Compare three equal chains with a sample containing two short chains and one long chain. Use molar masses in kilograms per mole.',
      columns: ['Measure', 'Three chains at 20', 'Two at 10, one at 40'],
      rows: [
        ['Number average', '20', '20'],
        ['Mass average', '20', '1,800 / 60 = 30'],
        ['Dispersity', '1', '1.5'],
      ],
      conclusion:
        'Both samples have the same number of chains and the same total mass in this comparison. In the second sample, one third of the chains carry two thirds of the mass. A mass-weighted measurement responds more strongly to that population.',
    },
    experiment: {
      prompt:
        'Set short chains to 100 units, long chains to 1,000 units and long-chain fraction to 10% by count. Compare the two means. Raise the fraction to 100% and watch dispersity.',
      expected:
        'The number mean corresponds to 190 repeats and the mass mean to about 574 repeats. The lab multiplies those values by 28.054 g/mol. At 100% only long chains remain and dispersity returns to one.',
    },
    investigation: {
      title: 'Two measurements of one batch',
      brief:
        'A batch has four chains of molar mass 10 kg/mol and one of 60 kg/mol. Assume the chain counts represent the whole population. A report gives only one average of 20 kg/mol.',
      steps: [
        {
          q: number(
            'What is the number-average molar mass?',
            20,
            'kg/mol',
            'The sum of the five entries is 100 kg/mol. Its number average is 20 kg/mol.',
            0.01,
          ),
          hint: 'Add the five masses with equal weight. Divide by five.',
        },
        {
          q: number(
            'What is the mass-average molar mass?',
            40,
            'kg/mol',
            'The weighted average is 0.40 × 10 + 0.60 × 60 = 40 kg/mol. The report’s single value describes the number average.',
            0.01,
          ),
          hint: 'The four short chains provide 40% of the mass and the long chain provides 60%. Use those fractions as weights.',
        },
      ],
      reflection:
        'Compare this batch with five equal chains of mass 20 kg/mol. Which additional statistic would separate the batches?',
      answer:
        'Dispersity is two for the original batch and one for the uniform batch. The mass average also distinguishes them. Both batches have number average twenty, so that statistic alone conceals the long chain.',
    },
  },
  'polymer-state': {
    goal: 'Compare service conditions with a measured transition range and relate the observation time to chain motion.',
    heading: 'Why can one material feel different at two test speeds?',
    explanation: [
      'Picture a small segment of an amorphous chain trapped by its neighbours. To rearrange, several nearby segments must move together. At low temperature or during a fast test, many rearrangements take longer than the observation. The material responds as though those configurations are frozen.',
      'At a higher temperature the segments can rearrange more quickly. A slower experiment can also give them time to move. The glass transition therefore appears over a temperature range that depends on the measurement procedure. A reported transition temperature should include the method and time scale.',
      'The glass transition concerns the amorphous fraction. Melting concerns ordered crystals. A material containing both can soften over one interval while its crystals remain intact until a higher temperature. Crosslinks can also prevent chains from flowing freely even when their local segments move.',
      'A device designer needs a mechanical property at the service temperature and loading rate. A transition estimate can flag where those properties may change. It cannot substitute for measured stiffness, creep or impact response.',
    ],
    comparison: {
      title: 'The same polymer in two tests',
      setup:
        'Suppose a polymer shows a transition from 50 to 60 °C under a slow test and 65 to 75 °C under a faster test. Compare its response at 62 °C.',
      columns: ['Observation', 'Slow test', 'Fast test'],
      rows: [
        ['Distance from the upper edge', '2 K above', '13 K below'],
        ['Position relative to range', 'Above', 'Below'],
        ['Expected segmental response', 'More rearrangement', 'Less rearrangement during test'],
      ],
      conclusion:
        'The temperature is identical, but the time available for motion differs. A component could respond differently to sustained loading and a brief impact. The ranges are hypothetical and cannot establish a safe operating condition.',
    },
    experiment: {
      prompt:
        'In Polymer populations choose lengths of 100 and 500 units. Change the fraction of long chains from zero to twenty percent. Which measured quantities change? Is there a temperature or loading-time control?',
      expected:
        'The mean masses and dispersity change. The model has no temperature or loading-time input. Two populations with different averages may behave differently, but this model supplies no glass-transition estimate.',
    },
    investigation: {
      title: 'Screen a housing for two environments',
      brief:
        'A material’s measured transition spans 55 to 65 °C at the relevant loading rate. A device runs at 45 °C in normal use and reaches 72 °C during a short test. Assume the reported range applies to both observations.',
      steps: [
        {
          q: number(
            'How many kelvins below the lower edge is the normal operating temperature?',
            10,
            'K',
            'The separation is 55 − 45 = 10 K.',
            0.01,
          ),
          hint: 'Subtract the normal temperature from the lower edge. A difference of one degree Celsius equals one kelvin.',
        },
        {
          q: number(
            'How many kelvins above the upper edge is the test temperature?',
            7,
            'K',
            'The test is 72 − 65 = 7 K above the upper edge. Greater segmental mobility is expected under the stated conditions.',
            0.01,
          ),
          hint: 'Compare the high temperature with 65 °C, the top of the interval.',
        },
      ],
      reflection:
        'A faster test gives a different transition interval of 68 to 78 °C. Does the earlier conclusion about 72 °C still hold?',
      answer:
        'At the faster rate, 72 °C lies inside the transition range. You can no longer classify it as above the range. Obtain mechanical data under the actual duration and load before deciding whether deformation is acceptable.',
    },
  },
} satisfies Record<string, Session>
