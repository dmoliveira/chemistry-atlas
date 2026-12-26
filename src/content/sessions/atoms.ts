import { choice, number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  identity: {
    goal: 'Read an isotope label, recover the particle counts and distinguish a change in charge from a change in element.',
    heading: 'Three numbers describe three different things',
    explanation: [
      'Look up silicon on the periodic table. The number 14 identifies the element. The decimal number near 28.085 describes the average mass of a sample with a typical mix of isotopes. You cannot subtract 14 from that decimal to find the neutron count of a single atom. For that you need a whole-number mass label.',
      'Read silicon-30 as a nucleus with thirty particles, fourteen of them protons. The remaining sixteen are neutrons. Both particles contribute to the mass number. Only the protons contribute to nuclear charge. The electrons outside the nucleus balance that charge when exactly fourteen are present.',
      'Think of the sign of an ion as an excess count. A charge of two minus means two extra electrons. A charge of two plus means two fewer. To reconstruct the count from a signed charge, subtract the signed number from the proton count. Subtracting a negative number increases the result.',
      'A chemical reaction can move electrons between atoms while preserving the nuclei. Changing the proton count requires a nuclear process. A data model that allows the proton count to change whenever the charge changes would turn an ordinary transfer of electrons into an impossible chemical event.',
    ],
    comparison: {
      title: 'Two ions with the same electron count',
      setup:
        'Compare a sodium ion with a fluoride ion. Use sodium-23 and fluorine-19, both with ten electrons. Count the nucleus first, then check the sign of the imbalance.',
      columns: ['Quantity', 'Sodium ion', 'Fluoride ion'],
      rows: [
        ['Nucleus', '11 protons, 12 neutrons', '9 protons, 10 neutrons'],
        ['Electrons', '10', '10'],
        ['Charge in units of e', '11 − 10 = +1', '9 − 10 = −1'],
      ],
      conclusion:
        'These ions have the same electron count. Chemists call them isoelectronic. The nuclei still produce different attractions for those electrons. The shared electron count cannot serve as the element identifier.',
    },
    experiment: {
      prompt:
        'Select sodium in the atom builder and lower the electron count to 10. Then select fluorine and raise its electron count to 10. Predict how the shell counts and the charge will compare.',
      expected:
        'Both show two electrons in the first shell and eight in the second. Sodium has one more proton than electron and fluorine has one fewer. The model shows charges of plus one and minus one.',
    },
    investigation: {
      title: 'An inconsistent isotope archive',
      brief:
        'An archived entry is labelled chlorine-37 with charge −1. The periodic table gives chlorine atomic number 17. The record lists 17 protons, 20 neutrons and 16 electrons. The label comes from a trusted source.',
      steps: [
        {
          q: number(
            'What electron count would make the stated charge correct?',
            18,
            'electrons',
            'Seventeen protons and eighteen electrons give a net charge of minus one. Sixteen electrons would instead give plus one.',
            0,
          ),
          hint: 'A negative ion has an electron surplus. Use the charge in units of the positive elementary charge.',
        },
        {
          q: choice(
            'Which field should a repair tool change if the label and nuclear counts are correct?',
            'Electrons only',
            'Neutrons only',
            'Both protons and neutrons',
            'The two nuclear counts already give 37 and identify chlorine. Correcting the electron count repairs the charge without changing the isotope.',
          ),
          hint: 'Check the mass number and atomic number independently of the ion charge.',
        },
      ],
      reflection:
        'How could a software validator distinguish a physically consistent record from a record that describes the intended atom?',
      answer:
        'First check the internal relationships between proton count, mass number, electron count and signed charge. Then compare the derived values with the intended element and isotope label. A neutral chlorine-35 atom can satisfy every internal relationship while still being the wrong entry for chlorine-37.',
    },
  },
  isotopes: {
    goal: 'Use an isotope distribution to predict a mean mass and recover an unknown abundance from a measured mean.',
    heading: 'Why does an average sit closer to one isotope?',
    explanation: [
      'Start with a small collection of ten atoms. If nine have mass 20 u and one has mass 22 u, the mass of the collection is 202 u. Each atom contributes once, so dividing by ten gives 20.2 u. Writing the same calculation with fractions gives nine tenths of 20 plus one tenth of 22.',
      'The two masses differ by 2 u. Replacing one of ten light atoms with a heavy atom moves the mean upward by 0.2 u. This gives a useful way to read the answer backwards. A mean halfway between the masses requires equal counts. A mean one quarter of the way across requires one quarter heavy atoms.',
      'Fractions by mass answer a different question. A heavy isotope contributes more mass per atom, so its share of total mass exceeds its share of the count. If the input gives the mass of each isotope, divide each mass by the corresponding molar mass before calculating the fraction by number.',
      'When more than two isotopes are present, one mean rarely identifies all their abundances. You need another observation, such as separate isotope counts. In software, check the number of unknown proportions against the number of independent measurements.',
    ],
    comparison: {
      title: 'A mean can hide a distribution',
      setup:
        'Use approximate integer masses for a synthetic neon sample. Compare a box containing only neon-21 with a box containing equal numbers of neon-20 and neon-22.',
      columns: ['Property', 'One isotope', 'Two isotopes'],
      rows: [
        ['Counts', '100 atoms of neon-21', '50 of each kind'],
        ['Total mass', '100 × 21 = 2,100 u', '50 × 20 + 50 × 22 = 2,100 u'],
        ['Mean mass', '21 u', '21 u'],
      ],
      conclusion:
        'An average of 21 u is compatible with a sample containing no atoms of mass 21 u at all. The two samples have different spreads around that mean. A test of a sampler should compare the observed isotope frequencies as well as the average mass.',
    },
    experiment: {
      prompt:
        'In the atom builder choose neon. Keep 10 electrons and compare neutron settings of 10, 11 and 12. Which number changes in the nuclide label? Does any setting change the net charge?',
      expected:
        'The labels are neon-20, neon-21 and neon-22. All three have ten protons and ten electrons, so each is neutral. The atom builder shows individual nuclei. The weighted average describes a collection.',
    },
    investigation: {
      title: 'Estimate the blend',
      brief:
        'A virtual detector separates a sample into two isotope peaks. Use rounded masses of 28 and 30 u. No other isotope is present. The independently measured mean is 28.6 u. Both peaks have equal response per atom.',
      steps: [
        {
          q: number(
            'What percentage of the atoms belong to the heavier isotope?',
            30,
            '%',
            'The mean is 0.6 u above the lower mass. The full gap is 2 u. The heavy fraction is 0.6 divided by 2, or 30%.',
            0.01,
          ),
          hint: 'Divide the shift above 28 u by the full difference between the two masses. Convert the fraction to a percentage.',
        },
        {
          q: number(
            'A second run counts 500 atoms. If it has exactly the inferred proportions, how many heavy atoms does it contain?',
            150,
            'atoms',
            'Three tenths of 500 is 150. The remaining 350 light atoms contribute 9,800 u, giving a total of 14,300 u and a mean of 28.6 u.',
            0,
          ),
          hint: 'Multiply the heavy fraction by the number of atoms in the run.',
        },
      ],
      reflection:
        'A detector gives equal peak heights for this sample. Describe a possible instrument effect and a way to test it.',
      answer:
        'Peak height can depend on peak width or detector response. Compare integrated peak areas with a known mixture and check the response per atom of each isotope. Equal heights alone are insufficient evidence for equal counts. The original calculation assumed equal sensitivity and used the measured mean.',
    },
  },
  photons: {
    goal: 'Translate a measured wavelength into energy and test whether two spectral lines could share a starting level.',
    heading: 'What sets the colour of a line?',
    explanation: [
      'A wave of light can carry more energy if it contains more photons. It can also carry more energy if each photon is more energetic. These are different changes. Increasing the brightness of light at a fixed wavelength raises the number of photons arriving per second while leaving each photon’s energy fixed.',
      'Imagine an atom with two allowed states separated by 2 eV. When it makes a direct downward transition, one photon carries that difference. With the rounded conversion in this lesson, its wavelength is 620 nm. The atom may also take two smaller steps if a suitable intermediate state and allowed transitions exist.',
      'The same energy gap appears in absorption. Light passing through a sample can lose photons at particular wavelengths when the atoms start in the lower state. An emission spectrum can show bright lines at those wavelengths. The population of each state affects how strongly a line appears.',
      'A wavelength in nanometres gives a convenient inverse scale. Doubling the wavelength halves photon energy. This matters when interpreting a plot. Equal spaces on a wavelength axis correspond to unequal energy intervals, so fit an energy model to energies after converting the measurements.',
    ],
    comparison: {
      title: 'One transition or two?',
      setup:
        'A model atom has levels at 0, 1 and 3 eV. Compare a direct return from the highest level with a route through the middle level. Assume all the transitions shown are allowed.',
      columns: ['Quantity', 'Direct return', 'Two-step return'],
      rows: [
        ['Energy drops', '3 eV', '2 eV, then 1 eV'],
        ['Wavelengths', 'About 413 nm', '620 nm and 1,240 nm'],
        ['Total emitted energy', '3 eV', '2 + 1 = 3 eV'],
      ],
      conclusion:
        'Both routes release the same total energy. The two-step route gives one visible red photon and one infrared photon. A detector sensitive only to visible light would miss part of the energy in the second route.',
    },
    experiment: {
      prompt:
        'Use the optical absorption lab to separate photon energy from the number of transmitted photons. Keep the path at 1 cm and concentration at 5 mM. Compare molar absorptivities of 100 and 200 in the displayed units.',
      expected:
        'The transmitted fraction drops from about 31.6% to 10%. The model describes a beam at one wavelength and changes how strongly the sample absorbs it. It gives no independent measurement of the energy of a single photon.',
    },
    investigation: {
      title: 'Reconstruct the energy ladder',
      brief:
        'A synthetic spectrum shows lines at 400 nm and 620 nm. Both transitions start from a level 4.00 eV above the ground state. Use 1,240 eV·nm for the product of the Planck constant and the speed of light.',
      steps: [
        {
          q: number(
            'How much energy does the 400 nm photon carry?',
            3.1,
            'eV',
            'The 400 nm line carries 1,240 divided by 400, or 3.10 eV. Its final state is 0.90 eV above the ground state.',
            0.001,
          ),
          hint: 'Divide the supplied energy–length product by the wavelength in nanometres.',
        },
        {
          q: number(
            'How far apart are the two final levels in energy?',
            1.1,
            'eV',
            'The 620 nm photon carries 2.00 eV and leaves the atom at 2.00 eV. Subtract the other final level at 0.90 eV to get 1.10 eV.',
            0.001,
          ),
          hint: 'Convert the second wavelength to energy. Both transitions start at the same energy, so the difference in photon energies is the level separation.',
        },
      ],
      reflection:
        'Predict the wavelength of a direct transition between the two final levels. Why might a spectrometer fail to show that line?',
      answer:
        'A 1.10 eV transition would produce a wavelength near 1,127 nm, in the infrared. A visible-light detector would miss it. The higher of those two levels must also be populated and the transition must be allowed. An energy difference alone does not establish a line’s intensity.',
    },
  },
  orbitals: {
    goal: 'Distinguish a shell, subshell and orbital, then use the number of available states to count electrons.',
    heading: 'What does an orbital drawing represent?',
    explanation: [
      'Imagine preparing the same atom many times and measuring an electron’s position once in each trial. A high-density region is one where many of those measurements land. The orbital describes a pattern in those results. A dot moving around a ring is a convenient counting picture, but it gives a misleading impression of a definite route.',
      'An orbital can include a node, a place where the wavefunction vanishes. On opposite sides of a nodal plane the wavefunction of a real p orbital changes sign. The two lobes have positive probabilities because the magnitude is squared. Colouring the lobes differently can show the signs without assigning them opposite electrical charges.',
      'There are two counts to keep apart. The principal number selects a shell, such as the second shell. Its s subshell has one spatial orbital and its p subshell has three. The p orbitals can be drawn pointing along different axes. The three axes give three orbitals, even though the drawing contains six lobes.',
      'An electron also has a spin projection. Two electrons can share a spatial orbital when their spin projections differ. This restriction is the reason the orbital capacities double when you count available electron states.',
    ],
    comparison: {
      title: 'Counting the second and third shells',
      setup:
        'The second shell contains s and p states. The third also admits d states. Add the spatial orbitals before multiplying by two for spin.',
      columns: ['Quantity', 'Second shell', 'Third shell'],
      rows: [
        ['Subshells', 's and p', 's, p and d'],
        ['Spatial orbitals', '1 + 3 = 4', '1 + 3 + 5 = 9'],
        ['Maximum electrons', '8', '18'],
      ],
      conclusion:
        'A capacity is an upper limit. In a neutral argon atom the third shell contains eight electrons and its d subshell remains empty in the ground state. The order of filling depends on energy, which can overlap between shells.',
    },
    experiment: {
      prompt:
        'In Particle in a box, choose state 2 and the wavefunction plot. Compare the sign at 25% and 75% of the length. Switch to probability density and inspect the midpoint.',
      expected:
        'The wavefunction has opposite signs at the two probe positions. The densities are equal and the centre has zero density. This one-dimensional model illustrates a node. It does not reproduce an atomic orbital’s three-dimensional shape.',
    },
    investigation: {
      title: 'A database of quantum states',
      brief:
        'A program stores one entry per spatial orbital. It assigns the fourth shell one s, three p, five d and seven f orbitals. A developer plans to reserve one electron slot for each entry.',
      steps: [
        {
          q: number(
            'How many spatial orbitals does the fourth shell contain?',
            16,
            'orbitals',
            'The sum is 1 + 3 + 5 + 7, giving 16 distinct spatial orbitals.',
            0,
          ),
          hint: 'Add the numbers of orbitals in all four subshells. Ignore spin for this count.',
        },
        {
          q: number(
            'How many electron slots should the complete shell allow?',
            32,
            'electrons',
            'Sixteen spatial orbitals support thirty-two electrons. The proposed table would run out of slots halfway through a full shell.',
            0,
          ),
          hint: 'Each orbital has two choices of spin projection. Count the two states separately.',
        },
      ],
      reflection:
        'Why would storing one slot per lobe give the right answer for the p subshell and fail as a general rule?',
      answer:
        'The three p orbitals have two lobes each, so the lobe count happens to match six spin states. A single s orbital can have a spherical distribution and still holds two electrons. A reliable record uses an orbital identifier and a spin label. Drawn lobes describe the spatial pattern.',
    },
  },
  configuration: {
    goal: 'Build a ground-state configuration, check the electron total and explain why equally filled subshells can differ in pairing.',
    heading: 'How do electrons share the available orbitals?',
    explanation: [
      'Start with the number of electrons. For a neutral atom read its atomic number. For an ion account for the signed charge first. The configuration must account for that many electrons exactly. A superscript belongs to the subshell beside it and counts the electrons occupying all its orbitals together.',
      'The inner ten electrons of a third-period atom can be written as the neon core. The abbreviation saves space. It still counts as ten electrons. For aluminium, three remain. Two fill the lower-energy three s orbital and one goes into the three p subshell.',
      'Now draw three separate boxes for the p orbitals. If the orbitals are equal in energy, distribute electrons singly with parallel spins before pairing. This pattern reduces the cost of crowding electrons in one orbital and reflects the quantum interaction of electrons with parallel spin.',
      'When you reach four p electrons, the fourth must share an orbital with one of the first three. Its spin projection must be opposite to the electron already in that orbital. This leaves two unpaired electrons. The total count alone would not tell you that without the distribution rule.',
    ],
    comparison: {
      title: 'Moving along the third period',
      setup:
        'Use the neon core for all three atoms. Each has two electrons in the three s orbital. The difference lies in how many electrons remain for the three p orbitals.',
      columns: ['Atom', 'Occupancies of the three p orbitals', 'Unpaired electrons'],
      rows: [
        ['Silicon', '1, 1, 0', '2'],
        ['Phosphorus', '1, 1, 1', '3'],
        ['Sulfur', '2, 1, 1', '2'],
      ],
      conclusion:
        'The position of the pair among the three boxes is arbitrary in this simple picture. Notice that adding an electron can decrease the number of unpaired electrons. Once all three orbitals have one, the next electron produces a pair.',
    },
    experiment: {
      prompt:
        'Select chlorine in the atom builder. Compare 17 and 18 electrons while keeping the proton count fixed. Which shell changes? Write out the subshell counts on paper.',
      expected:
        'The shell totals change from 2, 8, 7 to 2, 8, 8. The last shell goes from two electrons in three s and five in three p to two in three s and six in three p. The second state is a chloride ion.',
    },
    investigation: {
      title: 'Check a configuration file',
      brief:
        'An entry for neutral phosphorus stores the neon core, two electrons in the three s orbital and three in the three p subshell. The program also stores individual p orbital occupancies.',
      steps: [
        {
          q: number(
            'How many electrons must this entry represent?',
            15,
            'electrons',
            'The total is 10 + 2 + 3 = 15, which agrees with the atomic number of phosphorus.',
            0,
          ),
          hint: 'Count the ten core electrons as well as the two outer subshells.',
        },
        {
          q: choice(
            'Which set of p orbital occupancies describes the ground state in this model?',
            'One, one, one',
            'Two, one, zero',
            'Three, zero, zero',
            'Singly occupying all three with parallel spins gives the ground-state pattern. Two, one, zero pairs too early. Three in a spatial orbital exceeds its capacity.',
          ),
          hint: 'Use both the two-electron capacity and the rule for equal-energy orbitals.',
        },
      ],
      reflection:
        'Suppose the program only checks the sum of the occupancies. Give a counterexample it would accept and design a better test.',
      answer:
        'The array containing three, zero and zero passes the total check but exceeds the capacity of one orbital. First require integer counts from zero to two. For the ground state also check that no pair is formed while an equal-energy orbital remains empty. A spin-resolved file can check the spin restrictions as well.',
    },
  },
  periodicity: {
    goal: 'Use electron configurations and measured energies to explain a periodic trend and a local exception.',
    heading: 'Why does the trend sometimes reverse?',
    explanation: [
      'Follow the second row of the periodic table from lithium to neon. Each step adds a proton and an electron. The inner shell remains full. The added outer electron partly screens the extra nuclear charge, but the outer electrons generally feel a stronger effective pull. This helps explain why the first ionisation energy rises overall.',
      'The important word is first. The energy refers to removing the most easily removed electron from a neutral gaseous atom. Once that electron is gone, a second removal begins with a positive ion. Its energy can be much larger, especially if the next electron belongs to a filled inner shell.',
      'A local reversal can reveal which orbital is occupied. Beryllium has a filled two s subshell. Boron adds an electron in a two p orbital. In boron that new electron penetrates the core region less effectively and is easier to remove. The measured energy falls despite the additional proton.',
      'Another reversal occurs between nitrogen and oxygen. The extra electron in oxygen shares an orbital with another electron. Repulsion within the pair helps make one of them easier to remove. Both exceptions are useful clues about the distribution of electrons.',
    ],
    comparison: {
      title: 'Test the trend with measured values',
      setup:
        'Read first ionisation energies from the periodic table in electronvolts. Compare each adjacent pair and identify where a simple increasing rule fails.',
      columns: ['Pair', 'First atom', 'Next atom'],
      rows: [
        ['Lithium and beryllium', '5.392 eV', '9.323 eV'],
        ['Beryllium and boron', '9.323 eV', '8.298 eV'],
        ['Nitrogen and oxygen', '14.534 eV', '13.618 eV'],
      ],
      conclusion:
        'The second pair falls by 1.025 eV and the third by 0.916 eV. A piece of software that forces the sequence to increase would erase both pieces of evidence. A better rule flags a reversal for inspection.',
    },
    experiment: {
      prompt:
        'Build neutral lithium and neutral sodium in the atom builder. Count occupied shells and outer electrons. Follow the element links to compare their first ionisation energies.',
      expected:
        'Lithium has two occupied shells and sodium has three. Each has one outer electron. Sodium’s first ionisation energy is 5.139 eV, below lithium’s 5.392 eV. The extra shell increases distance and screening.',
    },
    investigation: {
      title: 'Audit a periodic trend predictor',
      brief:
        'A program predicts the first ionisation energy of aluminium by taking the midpoint of the values for magnesium and silicon. The measured energies are 7.646, 5.986 and 8.152 eV for magnesium, aluminium and silicon respectively.',
      steps: [
        {
          q: number(
            'What energy does the midpoint model predict for aluminium?',
            7.899,
            'eV',
            'Adding 7.646 and 8.152 gives 15.798. Half of this is 7.899 eV.',
            0.001,
          ),
          hint: 'Average the two neighbours. Leave the measured aluminium value aside for the test.',
        },
        {
          q: number(
            'What is the signed prediction error, defined as predicted minus measured?',
            1.913,
            'eV',
            'The model overestimates the energy by 7.899 − 5.986 = 1.913 eV.',
            0.001,
          ),
          hint: 'Subtract the measured value from the predicted value. Keep the sign.',
        },
      ],
      reflection:
        'What feature of the electronic structure would you add before testing a second row of the table?',
      answer:
        'Magnesium has a full three s subshell. Aluminium starts the three p subshell, which makes its first electron easier to remove. Add the outer subshell and occupancy to the model. Then test it on another row using values withheld during model development.',
    },
  },
} satisfies Record<string, Session>
