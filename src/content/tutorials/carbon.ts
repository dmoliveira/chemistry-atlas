import type { Tutorial } from './types.ts'

export const tutorials = {
  skeleton: {
    concept: {
      heading: 'Why does a line drawing contain invisible atoms?',
      paragraphs: [
        'Take a drawing with two straight segments joined at an angle. Read the two endpoints and the corner as three carbon atoms. The angle makes the middle position visible. A single longer straight line would represent just two carbons unless another atom were explicitly marked.',
        'A carbon atom in a typical neutral hydrocarbon forms four bonds when you count bond order. At an end with one single bond to carbon, three hydrogens are implicit. At a corner with two single bonds, two are implicit. The three-carbon sketch therefore represents propane.',
        'Now attach one more carbon to the middle position. That centre has three carbon neighbours and one hydrogen. Each of the three ends has three hydrogens. Moving the extra carbon to an end would give a different structure with the same total atom count.',
        'For a computer, the important data are which atoms connect and the order of each bond. The angle drawn on the page helps a reader identify corners, but it need not be the physical angle in a three-dimensional molecule. Store coordinates separately from the connectivity.',
      ],
    },
    method: {
      heading: 'Calculate how many hydrogens a ring or double bond removes',
      paragraphs: [
        'Begin with n carbon atoms. They have four times n available bond positions. A connected chain without rings has n minus one carbon–carbon links. Each link uses one position on each of two atoms. Subtract twice the number of links to leave two times n plus two positions for hydrogen.',
        'Joining the two ends to close a ring uses two more positions. A double bond along an existing link also uses two more. A triple bond uses four more than a single bond. Each ring or additional bond order therefore lowers the hydrogen count by two in this model.',
        'For a hydrocarbon with six carbons and ten hydrogens, the saturated chain would have fourteen hydrogens. The deficit is four, equivalent to two such changes. Two double bonds, one ring and one double bond, or one triple bond can all fit the count.',
        'This count is called the degree of unsaturation. It constrains the graph without identifying it. The rule here assumes a connected neutral hydrocarbon with ordinary valences. Other elements require adjustments before you can interpret the hydrogen deficit.',
      ],
    },
    problem: {
      title: 'Find a missing bond in a molecular graph',
      setup:
        'A file describes a neutral hydrocarbon with five carbon atoms and eight hydrogens. The carbon skeleton is connected. Four single links form a chain. An extra link between the two ends closes the ring, but the file marks every bond as single. Use a total bond order of four for each carbon.',
      hint: 'Count how many hydrogens the stored graph permits. Compare with the molecular formula and ask how many additional units of bond order are needed.',
      parts: [
        [
          'What formula follows from the recorded single bonds?',
          'The five carbon–carbon links use ten of the twenty carbon bond positions. Ten remain for hydrogen. This gives C₅H₁₀. Each carbon has two carbon neighbours and therefore needs two hydrogens.',
        ],
        [
          'Give a repair that keeps the five-membered ring and matches the recorded formula.',
          'Change one of the ring bonds to a double bond. Its two carbons now carry one hydrogen each. The other three carry two each. The total is 2 + 6 = 8 hydrogens, as required. The ring and the double bond together account for both degrees of unsaturation.',
        ],
        [
          'Could an open chain have the same formula? Describe one valid graph.',
          'An open five-carbon chain with a triple bond at one end uses four links and two additional units of bond order. It has eight hydrogens. The molecular formula and the valence check cannot establish the ring on their own. The measured or recorded connectivity matters.',
        ],
      ],
    },
  },
  groups: {
    concept: {
      heading: 'Why do neighbouring atoms change the meaning of a group?',
      paragraphs: [
        'Look at the two oxygens in a carboxylic acid. One is double bonded to carbon. The other is bonded to the same carbon and to hydrogen. A search for an oxygen attached to hydrogen would find this molecule. The extra oxygen changes the chemistry of the entire group.',
        'When the acid loses a proton, the remaining negative charge can be distributed over both oxygens in a carboxylate ion. An alcohol lacks that second oxygen at the same carbon. This difference helps explain why an ordinary carboxylic acid can donate a proton more readily than a simple alcohol.',
        'An ester has an oxygen bridge next to a carbonyl. Looking at the bridge alone can make it resemble an ether. Following one more bond reveals the adjacent carbonyl carbon. The same two atoms can belong to a larger pattern with quite different properties.',
        'For a structure database, decide whether you want every occurrence of a short pattern or the more specific functional groups that contain it. A molecule can carry several groups. Classification by a single label can hide useful information about a second site.',
      ],
    },
    method: {
      heading: 'Recognise carbonyl compounds by inspecting one carbon',
      paragraphs: [
        'Start at a carbon double bonded to oxygen. Look at its remaining two bond positions. If they connect to a hydrogen and a carbon group, the local pattern is an aldehyde. If both connect to carbon groups, it is a ketone. Formaldehyde is the smallest aldehyde and has two hydrogens at this carbon.',
        'For a carboxylic acid, one remaining position connects to a hydroxyl oxygen. For an ester, that oxygen connects onwards to a carbon group. Checking just the oxygen count cannot tell you which pattern is present. You need to inspect the next neighbour.',
        'Try ethanoic acid and methyl methanoate. The first has a methyl group and hydroxyl attached to its carbonyl carbon. The second has hydrogen and an oxygen linked to a methyl group at that carbon. Both contain two carbons, four hydrogens and two oxygens.',
        'A simple search can first find every carbonyl. For each match, collect the neighbours, bond orders and attached hydrogens. Then classify the full pattern. Test the search on several oxygen-containing molecules that lack a carbonyl to detect accidental matches.',
      ],
    },
    problem: {
      title: 'Classify three equal-mass molecules',
      setup:
        'Three structure records share the formula C₂H₄O₂. Record A is CH₃C(=O)OH. Record B is HC(=O)OCH₃. Record C is HOCH₂CHO. In the last record the terminal CHO denotes an aldehyde group. Compare the neutral forms.',
      hint: 'Find each carbonyl and inspect its neighbours. For a hydrogen-bond donor, look for a hydrogen attached to oxygen.',
      parts: [
        [
          'Which functional groups appear in each record?',
          'A contains a carboxylic acid group. B contains an ester, with a bridge oxygen attached to the carbonyl carbon and a methyl group. C contains an aldehyde and an alcohol. Its hydroxyl oxygen attaches to the separate saturated carbon.',
        ],
        [
          'Which molecules can donate a hydrogen bond through an O–H group? Which could a carbonyl search find?',
          'A and C each contain an oxygen-bound hydrogen. B has no such hydrogen. All three contain a carbonyl, so a carbonyl search alone would keep every entry. Even a combined search for a carbonyl and an O–H group would still return A and C.',
        ],
        [
          'Write the distinguishing condition for a carboxylic acid search.',
          'Require an oxygen double bonded to carbon and a hydroxyl oxygen singly bonded to that very same carbon. This retains A, rejects B because its bridge oxygen has no hydrogen, and rejects C because the hydroxyl is on a different carbon.',
        ],
      ],
    },
  },
  isomers: {
    concept: {
      heading: 'Which changes preserve a molecule’s identity?',
      paragraphs: [
        'Turn a sheet of paper upside down. An atom near the top of the page moves to the bottom, but its neighbours stay the same. A coordinate file changes under rotation or translation in a similar way. A matching algorithm needs to recognise these harmless changes.',
        'Rotation around a single bond can also change the arrangement of distant atoms. In a flexible chain the resulting conformations may interconvert. Around a carbon–carbon double bond, rotation would disrupt the sideways overlap that helps form the bond. Different arrangements can persist as distinct stereoisomers.',
        'In but-2-ene each carbon of the double bond has a hydrogen and a methyl group. Put the methyl groups on the same side to obtain the cis arrangement. Put them on opposite sides for the trans arrangement. Both drawings have the same neighbours and bond orders.',
        'A two-dimensional molecular graph can identify the connected atoms. To distinguish these two arrangements it needs an extra stereochemical label or suitable spatial information. A graph that ignores that label can merge distinct substances into one database record.',
      ],
    },
    method: {
      heading: 'Use a signed volume to test handedness',
      paragraphs: [
        'At a tetrahedral centre with four distinct neighbours, fix an ordering of the neighbours by their chemical identity. Take the fourth neighbour as a reference point. Subtract its coordinates from each of the first three to obtain three vectors.',
        'The determinant of the three vectors gives a signed volume factor. Its magnitude describes how far the points are from a flat arrangement. Its sign distinguishes the two orientations for the chosen order. For the three coordinate unit vectors in their usual order, the determinant is +1.',
        'Reflect the first coordinate through zero. The first unit vector now points in the opposite direction, giving −1. A proper rotation leaves the sign unchanged. Exchanging two labels also reverses the sign, so the same chemical ordering must be used in every file.',
        'This calculation is a comparison test. It does not by itself assign a chemical stereochemical name. For that you need the appropriate priority rules. A nearly flat geometry can also make the sign sensitive to coordinate noise, so check the magnitude before trusting it.',
      ],
    },
    problem: {
      title: 'Decide when two structure records can be merged',
      setup:
        'Two files describe a tetrahedral centre with four distinct neighbours. Relative to the fourth neighbour, the first file gives vectors (1, 0, 0), (0, 2, 0) and (0, 0, 3) in chemical label order. The second file negates the first coordinate of every vector. Assume the centre is configurationally stable.',
      hint: 'The determinant of a diagonal matrix equals the product of its diagonal entries. Compare the signs only after checking the order of the neighbour labels.',
      parts: [
        [
          'Calculate the signed volume factors of both files.',
          'The first factor is 1 × 2 × 3 = +6. The second is −1 × 2 × 3 = −6. The coordinates describe equal volume magnitudes with opposite orientation. A rigid rotation would preserve the sign.',
        ],
        [
          'Could the two files represent the same configuration if the labels are identical?',
          'With the same four distinct neighbours in the same order, the mirror reflection reverses the handedness. The two configurations are distinct in this model. A graph-only duplicate check could merge them because all the connections agree.',
        ],
        [
          'A third file swaps the first two vectors and also swaps their corresponding labels. How should the importer handle it?',
          'The raw determinant would change sign because two rows were exchanged. Restore the agreed chemical order before comparing. That returns the original orientation. The importer should record whether the order changed and avoid assigning a new configuration from a row permutation alone.',
        ],
      ],
    },
  },
  chains: {
    concept: {
      heading: 'What counts as a repeat unit?',
      paragraphs: [
        'A polymer chain can contain thousands of atoms, but a much smaller pattern may repeat along its backbone. A repeat unit describes the smallest chemical pattern used to build that regular structure. The way you count repeats must agree with the way you calculate mass.',
        'In polyethylene, each ethene molecule contributes two carbon atoms to the chain. A structural drawing can repeat a single methylene group, while a record based on ethene units counts pairs of those groups. The two conventions give different repeat counts for the same chain.',
        'Other polymers require a pattern containing contributions from two starting molecules. A bond-forming step can release a small molecule. Adding the masses of the starting molecules would then overestimate the mass retained by the chain. Count atoms in the final repeating structure.',
        'The ends also matter. A segment drawn with an open bond at each end represents a fragment. A finite molecule needs terminal groups to finish the valences. In a short chain, choosing different ends can noticeably change the predicted mass.',
      ],
    },
    method: {
      heading: 'Compute mass from links as well as repeat units',
      paragraphs: [
        'Imagine a hypothetical chain formed from identical units of molar mass 100 g/mol. Each new link eliminates a small molecule of molar mass 18 g/mol. A linear chain of five units has four links. The chain molar mass is 5 × 100 − 4 × 18 = 428 g/mol.',
        'For a chain with n units, subtract the mass of n minus one small molecules. Rearranging gives 82 times n plus 18 in grams per mole. The increment per added unit is 82 g/mol. The extra 18 is a correction for the two ends together.',
        'Check the first unit. Setting n to one gives 100 g/mol, with no links and no lost molecule. With two units the result is 182 g/mol. This is one link’s worth of loss from a starting total of 200 g/mol.',
        'If the chain closes into a ring by the same mechanism, one extra link forms. A five-unit ring would give 410 g/mol in this model. A difference in topology can therefore change the mass even when the original unit count is unchanged.',
      ],
    },
    problem: {
      title: 'Restore missing end groups in a chain model',
      setup:
        'An idealised linear polyethylene chain has hydrogen at each end. Use 28.054 g/mol per ethene unit and 2.016 g/mol for the two terminal hydrogens together. A program represents the chain with twenty beads, each containing six ethene units. The program omits the ends.',
      hint: 'Count ethene units before converting to carbon atoms. The two terminal hydrogens belong to the complete chain.',
      parts: [
        [
          'Find the number of ethene units, carbon atoms and hydrogen atoms in the complete chain.',
          'Twenty beads represent 120 ethene units. Each supplies two carbons and four hydrogens, giving 240 carbon atoms and 480 hydrogen atoms. Adding the terminal hydrogens gives 482 hydrogens. The chain satisfies the saturated open-chain count.',
        ],
        [
          'Calculate the complete molar mass and the error in the program.',
          'The repeats contribute 120 × 28.054 = 3,366.480 g/mol. The ends raise this to 3,368.496 g/mol. The model is low by 2.016 g/mol, about 0.060% of the complete mass. The small relative error comes from the large repeat count.',
        ],
        [
          'What error would result from applying the end correction to every bead?',
          'The correction would appear twenty times. The excess over the correct value would be nineteen extra corrections, or 38.304 g/mol. Keep the end contribution at the chain level or distribute it once between the two terminal beads.',
        ],
      ],
    },
  },
  averages: {
    concept: {
      heading: 'Which chain would you be most likely to sample?',
      paragraphs: [
        'Take a bag containing ninety short chains and ten long chains. Choose one chain uniformly from the bag. The probability of choosing a long chain is one in ten. Now imagine choosing one repeat unit uniformly from the sample and inspecting the chain it belongs to.',
        'If a long chain has nine times as many identical repeats as a short one, the ten long chains contribute as many repeats as all ninety short chains combined. Half of the units belong to long chains. Sampling a unit therefore favours the larger chains.',
        'The two sampling rules lead to different averages. Counting chains gives the number mean. Weighting each chain by its mass gives the mass mean. A detector responding to the mass in each size range can report a very different distribution from a count of individual chains.',
        'Keep the sampling rule with the histogram. A bin labelled ten percent could describe ten percent of the chains or ten percent of the polymer mass. Converting between those meanings requires the representative molar mass of every bin.',
      ],
    },
    method: {
      heading: 'Convert a mass histogram into a count histogram',
      paragraphs: [
        'A measurement assigns half the mass to chains of 10 kg/mol and half to chains of 40 kg/mol. To recover the relative number of chains, divide each mass fraction by its representative molar mass. The two results are 0.05 and 0.0125 in reciprocal molar-mass units.',
        'Their ratio is four to one. The number fractions are therefore 0.80 and 0.20. The number mean is 0.80 × 10 + 0.20 × 40 = 16 kg/mol. The mass mean uses the original equal weights, giving 25 kg/mol.',
        'Dispersity is 25 / 16 = 1.5625. The gap between the averages has a useful interpretation. If you compute variance using the number fractions, the mass mean equals the number mean plus that variance divided by the number mean.',
        'Here the deviations from 16 are −6 and +24. Their weighted squares give 0.80 × 36 + 0.20 × 576 = 144. Adding 144 / 16 to sixteen gives twenty-five. This identity also shows why the mass mean cannot fall below the number mean for positive masses.',
      ],
    },
    problem: {
      title: 'Reconstruct a polymer batch from its mass fractions',
      setup:
        'A batch has three narrow groups at 10, 20 and 40 kg/mol. They account for 25%, 25% and 50% of the measured mass. Treat each group as having its stated molar mass exactly.',
      hint: 'Divide each mass fraction by its molar mass to recover relative chain counts. Normalise those counts before using them as weights.',
      parts: [
        [
          'Find the fraction of chains in each group.',
          'The relative counts are 0.25 / 10, 0.25 / 20 and 0.50 / 40. These are 0.025, 0.0125 and 0.0125. The sum is 0.050, giving number fractions of 0.50, 0.25 and 0.25. The longest group contains half the mass but only one quarter of the chains.',
        ],
        [
          'Calculate both averages and the dispersity.',
          'The number mean is 0.50 × 10 + 0.25 × 20 + 0.25 × 40 = 20 kg/mol. The mass mean is 0.25 × 10 + 0.25 × 20 + 0.50 × 40 = 27.5 kg/mol. The dispersity is 27.5 / 20 = 1.375.',
        ],
        [
          'A file treats the mass percentages as counts. What number mean would it report, and what check would expose the error?',
          'It would report 27.5 kg/mol as the number mean. Convert its proposed count fractions back to mass fractions. The last group would give 0.50 × 40 / 27.5 ≈ 72.7% of the mass, conflicting with the observed 50%.',
        ],
      ],
    },
  },
  'polymer-state': {
    concept: {
      heading: 'Why does the time scale of loading matter?',
      paragraphs: [
        'Imagine holding a polymer strip at a fixed extension. The force needed to hold it can fall over time because parts of the chains rearrange. This is stress relaxation. If you instead hold the force fixed, the strip can stretch progressively. That response is called creep.',
        'At a low enough temperature, local rearrangements may be slow compared with the time of the measurement. The strip then appears stiff. At a higher temperature, more rearrangements occur within the same observation window. A quick tap and a sustained load can reveal different behaviour.',
        'A glass transition marks a range where this mobility changes on the chosen time scale. It is distinct from melting a crystalline region. An amorphous part of a material can become more mobile while ordered regions continue to support the shape.',
        'A design brief should name the load duration as well as the operating temperature. A housing may pass a brief stiffness check and slowly deform during a long service interval. The response of a specific material also depends on its thermal history, absorbed substances and structure.',
      ],
    },
    method: {
      heading: 'Use a relaxation time to compare two tests',
      paragraphs: [
        'Take a simple model with a single relaxation time of 20 seconds. A step in extension creates an initial stress of 100 units. The excess stress then decays exponentially. After one relaxation time, the remaining fraction is the exponential of minus one, about 0.368.',
        'For a two-second observation the elapsed time is one tenth of the relaxation time. The remaining stress is about 90.5 units. At twenty seconds it is about 36.8 units. At sixty seconds it is about 5.0 units. The longer test gives the chain segments more time to respond.',
        'Now imagine a colder sample with a relaxation time of 200 seconds. After twenty seconds it would retain about 90.5 units. The ratio of observation time to relaxation time controls this simple result. Two very different experiments can have the same ratio.',
        'A real polymer can have many relaxation modes and a nonzero long-time stress. Fit the model to a measured curve and check a later point before extrapolating. A single time constant that matches the first decay may miss a long-lived contribution.',
      ],
    },
    problem: {
      title: 'Choose a material for a sustained load',
      setup:
        'Two virtual polymers are tested at the same temperature and fixed extension. Both start at stress 100 units. Material A relaxes exponentially with a time of 10 s. Material B has a permanent contribution of 40 units and a relaxing contribution of 60 units with the same time. The design needs at least 35 units after 60 s.',
      hint: 'Only the relaxing part is multiplied by the exponential factor. At sixty seconds the factor is the exponential of minus six.',
      parts: [
        [
          'Estimate the stress of each material after ten seconds.',
          'At ten seconds the decay factor is about 0.368. A retains about 36.8 units. B retains 40 + 60 × 0.368 ≈ 62.1 units. Both pass a ten-second test with a threshold of 35 units.',
        ],
        [
          'Which passes the actual sixty-second requirement?',
          'The factor at sixty seconds is about 0.00248. A retains only 0.248 units. B retains about 40.15 units. Only B passes. The permanent term explains why a single exponential fitted to the initial value would misrepresent its long-time response.',
        ],
        [
          'Can the fixed-extension results determine the change in length under a constant load?',
          'The experiment measures stress relaxation at a prescribed extension. To predict creep you need a material model relating the two responses or a separate constant-load measurement. Run the latter at the intended temperature and duration, then compare its deformation with the design limit.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
