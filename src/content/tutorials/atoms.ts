import type { Tutorial } from './types.ts'

export const tutorials = {
  identity: {
    concept: {
      heading: 'Which parts of an atom can an instrument distinguish?',
      paragraphs: [
        'Shrink a metal wire in your imagination until you can resolve individual atoms. Almost all the mass of each atom is concentrated in its nucleus. The region occupied by its electrons sets the scale of its size. A typical atom is roughly a hundred thousand times wider than its nucleus.',
        'Electric charge behaves differently from mass. A proton and an electron have charges of equal magnitude and opposite sign, even though a proton is much heavier. An atom can be electrically neutral while most of its mass sits in a positively charged region. Neutrality is a statement about the sum of the charges.',
        'A beam of atoms offers a way to tell charge from mass. In an electric field, positive particles accelerate in one direction and negative particles in the other. A neutral particle feels no net force in an ideal uniform field. For the same charge, a more massive particle accelerates less.',
        'Now imagine two ions moving through the apparatus. Their paths depend on both mass and charge. A trace alone may be compatible with more than one ion. Knowing which elements were present or observing a second charge state helps to interpret the signal.',
      ],
    },
    method: {
      heading: 'Decode a label one number at a time',
      paragraphs: [
        'Take the label magnesium-26 with charge two plus. The element name sends you to atomic number 12. Put twelve protons in the nucleus. The mass number is 26, so add 26 − 12 = 14 neutrons. This completes the nucleus before you need to consider a single electron.',
        'For the neutral atom you would add twelve electrons. A charge of two plus leaves ten. Write the result as 12 protons, 14 neutrons and 10 electrons. Check the sum of signed charges by adding twelve positive units to ten negative units. The net charge is +2.',
        'Now look at neon-20. A neutral neon atom has ten protons, ten neutrons and ten electrons. The magnesium ion and neon atom have equal electron counts. They are called isoelectronic. The larger nuclear charge in the magnesium ion changes how tightly those electrons are held.',
        'A useful representation in code stores an element identifier, a mass number and a signed charge. Derive neutron and electron counts when needed. An entry with mass number below the proton count implies a negative neutron count. Passing that arithmetic check alone cannot establish that a particular isotope exists.',
      ],
    },
    problem: {
      title: 'Identify two signals in an ion beam',
      setup:
        'Two particles have 10 electrons each. One has 11 protons and mass number 23. The other has 12 protons and mass number 24. Use atomic numbers 11 for sodium and 12 for magnesium. In a simple beam model, acceleration in a given electric field is proportional to charge divided by mass. Approximate mass by mass number.',
      hint: 'Find each charge from its proton and electron counts. Compare the two positive charge-to-mass ratios before comparing the paths.',
      parts: [
        [
          'Name each particle, give its charge and count its neutrons.',
          'The first is sodium-23 with 23 − 11 = 12 neutrons and charge 11 − 10 = +1. The second is magnesium-24 with 24 − 12 = 12 neutrons and charge 12 − 10 = +2. Equal neutron and electron counts leave the proton count as the difference in identity.',
        ],
        [
          'Which accelerates more strongly in the same field? Find the ratio.',
          'The two ratios are 1 / 23 and 2 / 24. Divide the magnesium value by the sodium value to get 46 / 24, about 1.92. Both particles accelerate in the same direction. The extra unit of charge more than compensates for the slightly larger mass.',
        ],
        [
          'Could a detector that measures only this ratio confuse magnesium-24 with a different particle?',
          'A singly charged particle of mass number 12 gives 1 / 12, the same ratio as 2 / 24 in this approximation. A carbon-12 ion with five electrons is one candidate. A more precise mass measurement or independent evidence about the elemental composition could separate the possibilities.',
        ],
      ],
    },
  },
  isotopes: {
    concept: {
      heading: 'Why is chlorine close to 35.45?',
      paragraphs: [
        'A sample of chlorine can contain atoms with eighteen neutrons and atoms with twenty. Both have seventeen protons and belong in the same square of the periodic table. The two principal stable isotopes are chlorine-35 and chlorine-37. Their masses are about 34.96885 u and 36.96590 u.',
        'The integer in an isotope name counts nuclear particles. The measured mass compares the atom with a standard. One unified atomic mass unit is one twelfth of the mass of a neutral carbon-12 atom in its ground state. Different nuclei bind their particles with different energies, so the masses need not be exact integers.',
        'Try a sample with 75.9% chlorine-35 and 24.1% chlorine-37 by atom count. The contributions are about 26.5414 u and 8.9088 u. Their sum is about 35.4501 u. No atom in this two-isotope model has the mean mass.',
        'A source with a slightly different isotope ratio will have a slightly different mean. A table value is convenient for estimating an ordinary sample’s molar mass. If you are working with an enriched sample, use its measured composition. Keep the provenance of the sample alongside the number.',
      ],
    },
    method: {
      heading: 'Recover an abundance from a mean',
      paragraphs: [
        'Suppose a measurement returns a mean of 35.4500 u and only those two chlorine isotopes are present. Start with a hypothetical collection containing only the light isotope. Switching a fraction of its atoms to the heavy isotope raises the average in proportion to the fraction switched.',
        'The available increase is 36.96590 − 34.96885 = 1.99705 u. The observed increase above the light isotope is 35.4500 − 34.96885 = 0.48115 u. Divide the observed increase by the full gap. The estimated heavy fraction is 0.2409, or about 24.09%.',
        'Use the complement for the light fraction. Substitution into the weighted sum should recover the measured mean to the precision of the inputs. If a calculation gives a negative fraction, check the masses and the assumption that the two listed isotopes account for every atom.',
        'The separation of the masses controls how sensitive the estimate is. An error of 0.010 u in the mean changes the inferred fraction by about 0.005 here. That is half a percentage point. With a smaller gap, the same measurement error would have a larger effect on the estimated composition.',
      ],
    },
    problem: {
      title: 'What can a single mean establish?',
      setup:
        'A model of silicon contains three isotopes with rounded masses of 28, 29 and 30 u. The mean mass is 28.4 u. Imagine a collection of exactly 100 atoms with this mean. A second instrument can count atoms of the middle isotope.',
      hint: 'Relative to an all-light collection, each middle atom adds one unit of mass and each heavy atom adds two. The collection needs forty extra units.',
      parts: [
        [
          'Give two distinct sets of counts that produce the observed mean.',
          'Forty middle atoms and sixty light atoms supply forty extra units. Twenty heavy atoms and eighty light atoms do the same. In each case the total mass is 2,840 u. The mean alone admits both collections.',
        ],
        [
          'The second instrument reports 12 middle atoms. Recover all three fractions.',
          'The middle atoms supply 12 of the 40 extra units. The remaining 28 require 14 heavy atoms. The remaining 74 atoms are light. The fractions are 0.74, 0.12 and 0.14. Their weighted sum is 20.72 + 3.48 + 4.20 = 28.40 u.',
        ],
        [
          'What would a report of 13 middle atoms imply about the assumptions?',
          'It would leave 27 extra units for the heaviest isotope. That requires 13.5 heavy atoms, impossible in this exact collection. Check whether the mean was rounded, the count was uncertain or the mass model used more precise isotope masses. A continuous fraction can be valid for a large population even when a particular small collection cannot realise it.',
        ],
      ],
    },
  },
  photons: {
    concept: {
      heading: 'Read a spectrum as a record of energy changes',
      paragraphs: [
        'A spectrometer separates light by wavelength. Imagine a continuous band of colours with a narrow dark feature in the red. An atom in the path can absorb a photon when its energy matches an allowed upward transition. Light emitted by excited atoms can show a bright feature at the same wavelength for the reverse transition.',
        'The positions of the features depend on energy differences. Their strengths also depend on how many atoms occupy the starting states and how readily those transitions occur. A weak line can be hard to detect even when the corresponding energy levels exist.',
        'A long exposure can brighten a faint trace. It leaves the wavelength of each photon unchanged. Likewise, a wider detector bin can collect more light while blending nearby lines. When you compare spectral files, check the exposure, resolution and axis units as well as the peak positions.',
        'Sometimes the most useful line lies outside the visible range. A spectrometer designed only for visible light misses an ultraviolet transition. Before treating a missing line as evidence that an atom is absent, check whether that wavelength falls inside the instrument’s range.',
      ],
    },
    method: {
      heading: 'Predict a visible line from hydrogen',
      paragraphs: [
        'Use a simple hydrogen model. Choose zero energy for a separated electron and proton. A bound state has negative energy. For level n the energy in electronvolts is minus 13.6 divided by the square of n. The integer n begins at one.',
        'At level two the energy is −3.40 eV. At level three it is about −1.511 eV. An electron dropping from three to two releases the starting energy minus the ending energy. Subtracting −3.40 from −1.511 gives approximately 1.889 eV.',
        'The emitted photon has a positive energy. Divide 1,240 eV·nm by 1.889 eV to find about 656 nm, in the red. The reverse transition requires the same amount of energy from an absorbed photon. Keep the unrounded energies until you have found the difference.',
        'Check the scale by taking the electron all the way from level two to zero. This would require 3.40 eV, greater than the energy of the red photon. A single photon at 656 nm can excite the model atom from two to three. It lacks enough energy to free the electron from level two.',
      ],
    },
    problem: {
      title: 'One jump or a cascade?',
      setup:
        'A hydrogen atom starts in level four. Use the model energies −13.60 eV for level one, −3.40 eV for level two and −0.85 eV for level four. Compare a direct drop to level one with a path through level two. Treat all three transitions as available.',
      hint: 'Compute each energy difference first. Add photon energies for the two-step path, then convert each photon separately to a wavelength.',
      parts: [
        [
          'Find the energy and wavelength of the photon from the direct drop.',
          'The atom releases −0.85 − (−13.60) = 12.75 eV. The photon wavelength is 1,240 / 12.75, about 97.3 nm. This is ultraviolet light. The starting and ending state determine the energy of the direct transition.',
        ],
        [
          'Find both wavelengths for the two-step path. Which photon could be detected in a visible band spanning 400 to 700 nm?',
          'The first drop releases 2.55 eV, giving about 486 nm. The second releases 10.20 eV, giving about 122 nm. Only the first lies in the stated band. The total energy is 2.55 + 10.20 = 12.75 eV, matching the direct drop.',
        ],
        [
          'A student adds the two wavelengths and expects 97.3 nm. Explain the error and give a valid quantity to add.',
          'Energy is proportional to the reciprocal of wavelength. The two wavelengths describe two photons. Adding their energies works because the intermediate level cancels when you add the differences. For this model the reciprocal wavelengths also add to the reciprocal of the direct wavelength.',
        ],
      ],
    },
  },
  orbitals: {
    concept: {
      heading: 'What does a coloured orbital picture leave out?',
      paragraphs: [
        'Draw a circle around a point and imagine measuring the distance of an electron from the nucleus in many identical atoms. A map of positions and a histogram of distances contain different information. The histogram groups all directions together. Many positions can lie at the same distance.',
        'The hydrogen ground state gives a striking example. Its probability density is highest at the nucleus. A tiny sphere centred there has very little volume. A thin spherical layer farther out contains more space, so it can contain more probability even when the density at each point is lower.',
        'Double the radius of a thin spherical layer while keeping its thickness fixed. Its area becomes four times as large. You need to account for that factor when comparing how often measurements fall within successive distance intervals. At large distances the decreasing density eventually wins.',
        'An orbital illustration usually encloses a chosen fraction of probability. Changing that fraction changes the size of the displayed cloud. A node has a different meaning. It is a place where the wavefunction is zero. The node remains even when you change the drawing convention.',
      ],
    },
    method: {
      heading: 'Build the list of states from three integers',
      paragraphs: [
        'Begin with the principal number n. For the third shell, n is 3. The angular momentum number l can take integer values from zero to n minus one, so the possible values are 0, 1 and 2. These correspond to the s, p and d subshells.',
        'For each l there is a magnetic quantum number that runs from minus l through zero to plus l. At l = 0 the only possibility is zero. At l = 1 there are three possibilities. At l = 2 there are five. The count is two times l plus one because zero belongs to the list once.',
        'So the third shell contains 1 + 3 + 5 = 9 spatial orbitals. Each spatial orbital permits two spin projections for one electron. The Pauli exclusion principle forbids two electrons in the same atom from sharing all four quantum numbers. This gives a capacity of eighteen electrons.',
        'For the first three shells the spatial counts are 1, 4 and 9. The pattern continues because each new subshell adds the next odd number of orbitals. Adding seven to nine gives sixteen for the fourth shell. This counting rule tells you which states exist. Their energies determine how they fill.',
      ],
    },
    problem: {
      title: 'Find the impossible state in a file',
      setup:
        'A simulation records n, l and the magnetic quantum number in that order. Four proposed orbital records are (3, 2, −2), (3, 1, 2), (2, 2, 0) and (4, 0, 0). The file has space for two different spin projections at each valid record.',
      hint: 'Test the range of l against n first. Then compare the magnitude of the magnetic number with l. A zero magnetic number is possible in every allowed subshell.',
      parts: [
        [
          'Which records are valid, and which subshells do they describe?',
          'The first describes a 3d orbital and the last a 4s orbital. The second fails because l = 1 allows magnetic numbers only from −1 to +1. The third fails because the second shell permits only l = 0 and l = 1. A valid magnetic number cannot rescue an invalid subshell.',
        ],
        [
          'How many distinct electron states have n = 3 and a magnetic number of zero?',
          'The 3s, 3p and 3d subshells each have one spatial orbital with that magnetic number. Their two spin projections give six electron states. This is a subset of the eighteen states available in the full third shell.',
        ],
        [
          'A program stores only n and the magnetic number as a key. Give a collision and a way to prevent it.',
          'The 3s orbital and one orbital in each of 3p and 3d would all be stored as (3, 0). Include l to distinguish them. If the key represents a single electron state, include the spin projection too. Validate the individual ranges before inserting an entry.',
        ],
      ],
    },
  },
  configuration: {
    concept: {
      heading: 'How does the periodic table encode a filling pattern?',
      paragraphs: [
        'Read the third row from left to right. Sodium and magnesium add one and two electrons to the outer s orbital. Aluminium begins the outer p subshell. The next five elements continue across those three p orbitals until argon closes the shell. The width of each block reflects the number of available electron states.',
        'Moving from one element to its neighbour changes the nucleus as well as the electron count. The orbitals adjust to the new attraction. A diagram of empty boxes shows occupancy, while the actual energy of each orbital depends on the atom and its other electrons.',
        'Compare nitrogen and oxygen. Nitrogen has three electrons in its outer p subshell. Oxygen has four. The fourth must pair with one of the three. This leaves oxygen with fewer unpaired electrons even though it has more electrons in the subshell.',
        'A material can respond to a magnetic field through unpaired electron spins. Counting the unpaired electrons in an isolated atom gives a useful first clue. Once atoms form a molecule or a crystal, the available states change. You need the electronic structure of the assembled material to predict its response.',
      ],
    },
    method: {
      heading: 'Find the configuration of an ion',
      paragraphs: [
        'Take sulfur, atomic number 16. The neutral atom has ten core electrons and six others. Put two into 3s and four into 3p. In a box drawing the three p occupancies are 2, 1 and 1. The two singly occupied orbitals carry the unpaired electrons.',
        'In the sulfide ion with charge two minus, add two electrons. One joins each singly occupied orbital. The p occupancies become 2, 2 and 2. The electron count is now eighteen, matching neutral argon. This is the meaning of a closed shell in the simple model.',
        'Now remove two electrons from a neutral calcium atom. Its ground-state configuration has an argon core and two electrons in 4s. Removing those two leaves eighteen again. The positive calcium ion and negative sulfide ion share an electron configuration but have different nuclei.',
        'Count from the charge before you fill. For a positive ion you have fewer electrons to allocate. For a negative ion you have more. This method works well for these main-group examples. In transition metals the order of removal can differ from the order in which the subshells first fill.',
      ],
    },
    problem: {
      title: 'Audit an orbital occupancy table',
      setup:
        'A program represents the outer shell of a neutral period-three atom with a neon core, two 3s electrons and four 3p electrons. It proposes three sets of p occupancies. Record A contains 2, 2, 0. Record B contains 2, 1, 1. Record C contains 3, 1, 0.',
      hint: 'Separate the total electron count, the capacity of one orbital and the preferred distribution among orbitals of equal energy.',
      parts: [
        [
          'Identify the atom. Which record violates a hard limit?',
          'The atom has 10 + 2 + 4 = 16 electrons, so it is sulfur. All three records pass the total count. Record C puts three electrons in one spatial orbital. Only two distinct spin projections are available there, so this record is impossible.',
        ],
        [
          'Which record describes the usual ground-state distribution? How many electrons are unpaired?',
          'Record B leaves two unpaired electrons in separate orbitals, with parallel spins in the ground-state model. Record A pairs all four while leaving one orbital empty. Its count is allowed, but it misses the lower-energy arrangement predicted by Hund’s rule for the equal-energy p orbitals.',
        ],
        [
          'How should the record change for an ion of charge −1? Give two checks for an importer.',
          'The extra electron gives five in the p subshell, which occupy the orbitals as 2, 2 and 1 in some order. One electron is unpaired. The importer should check that all shell populations add to 17 and that each spatial orbital has at most two electrons. A ground-state check also needs the distribution and spin information.',
        ],
      ],
    },
  },
  periodicity: {
    concept: {
      heading: 'What does an atomic radius actually measure?',
      paragraphs: [
        'An electron cloud fades gradually with distance. An isolated atom has no hard surface to measure with a ruler. One practical definition takes half the distance between the nuclei of two identical bonded atoms. Other definitions describe atoms in a metal or atoms just close enough to touch through weak interactions.',
        'Suppose a table gives two different radii for the same element. Before concluding that one entry is wrong, compare the measurement conventions. A bond length reflects the attractions that hold atoms together. A distance between nonbonded atoms probes a different kind of contact.',
        'For an isoelectronic series you can separate one effect from another. Fluoride, neutral neon and a sodium ion each have ten electrons. The nuclei contain nine, ten and eleven protons respectively. The greater positive charge tends to pull the same number of electrons into a smaller region.',
        'That comparison predicts a contraction from fluoride to sodium ion. For actual measured sizes, use like definitions and comparable environments. An ionic radius derived from a crystal and a radius inferred from a gas-phase atom can depend on quite different assumptions.',
      ],
    },
    method: {
      heading: 'Find a shell boundary from successive ionisations',
      paragraphs: [
        'Consider a gaseous sodium atom. Its eleven electrons include a filled neon core and one outer electron. The first removal costs about 5.14 eV. Removing the next electron from the positive ion costs about 47.29 eV. Read these as two separate operations on two different starting states.',
        'The large jump makes sense. The first operation removes the outer electron. The second reaches the compact core, where the remaining electrons experience a stronger attraction. The cost of making the doubly charged ion from the neutral atom is the sum, approximately 52.43 eV.',
        'For magnesium the first two costs are about 7.65 and 15.04 eV. Both removals draw on the outer s orbital. The second is more expensive because the ion already bears positive charge. The jump into the core occurs one removal later than it does for sodium.',
        'A data file must identify the initial charge for each energy. First ionisation energies describe neutral atoms. Comparing a second ionisation value in one row with a first ionisation value in another would create an apparent exception that comes entirely from the labels.',
      ],
    },
    problem: {
      title: 'Which atom has two outer electrons?',
      setup:
        'An archive lists successive electron removal energies for two gaseous species, rounded to whole electronvolts. Sample A costs 5, 47 and 72 eV for the first three removals. Sample B costs 8, 15 and 80 eV. Both start neutral and belong to the third period. Use these rounded values throughout.',
      hint: 'Find the point where the cost changes sharply. Then add the first two entries to compare the total energy needed to make each doubly charged ion.',
      parts: [
        [
          'Which sample is consistent with sodium and which with magnesium? Explain the jump.',
          'A jumps by 42 eV after the first removal. It fits sodium with one outer electron above a filled core. B jumps by 65 eV after the second removal. It fits magnesium with two outer electrons. In each case the large step marks the first removal from the inner shell.',
        ],
        [
          'Compare the cost of producing one singly and one doubly charged ion from each sample.',
          'For singly charged ions the costs are 5 eV for A and 8 eV for B. For doubly charged ions they are 5 + 47 = 52 eV for A and 8 + 15 = 23 eV for B. The ranking reverses because the second removal from A reaches its core.',
        ],
        [
          'Can you use these costs alone to predict which solid compound will form? Identify another contribution.',
          'These measurements describe isolated gaseous ions. In a solid, the attraction between ions can lower the energy substantially. You would also need information about the other species, the bonding arrangement and the energy of the starting materials. A low first ionisation cost is only one contribution.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
