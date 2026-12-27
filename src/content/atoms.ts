import { tutorials } from './tutorials/atoms.ts'
import { further } from './further/atoms.ts'
import { sessions } from './sessions/atoms.ts'
import { type Lesson, choice, number } from './schema.ts'

export const atoms: Lesson[] = [
  {
    id: 'identity',
    session: sessions.identity,
    tutorial: tutorials.identity,
    further: further.identity,
    title: 'Protons, neutrons & electrons',
    ask: 'What could change inside a silicon atom while it stays silicon?',
    idea: 'An atom has a very small nucleus of positively charged protons and neutral neutrons, surrounded by electrons with negative charge. The proton count Z is the atomic number. Change Z and you change the element. The mass number A counts both kinds of particle in the nucleus.\n\nFor a neutral atom the electron count equals Z. An atom that loses electrons becomes a positive ion, or cation. Gaining electrons makes a negative ion, or anion. The number of protons stays fixed during ordinary chemical reactions. A shell drawing keeps track of electrons, while an orbital model describes where their density is concentrated.',
    rule: 'A = protons + neutrons     ·     charge in units of e = Z − electrons',
    revisit: 'particles',
    pause: 'After removing one electron, which of the three particle counts still define silicon-29?',
    worked: [
      'Silicon has Z = 14. For silicon-29, subtract 14 from 29 to find 15 neutrons.',
      'The neutral atom has 14 electrons. Remove one electron in the model to leave 13.',
      'The resulting ion carries charge +1. The nucleus still has 14 protons and 15 neutrons.',
    ],
    connection:
      'In a data structure for an ion, store the atomic number separately from the charge. Otherwise one lost electron could cause a program to relabel the element.',
    hints: [
      'Give each proton one positive unit and each electron one negative unit. Pair opposite charges before counting what is left.',
      'Find the number that tells you where to look in the periodic table. Can two isotopes differ in that number?',
    ],
    checks: [
      number(
        'A sodium ion has 11 protons and 10 electrons. What is its signed charge in elementary units?',
        1,
        'e',
        '11 − 10 = +1. The missing electron leaves one positive charge uncompensated.',
      ),
      choice(
        'Which change makes a different element?',
        'Changing the proton count',
        'Adding a neutron',
        'Removing an electron',
        'The proton count defines the element. Other changes can alter mass number or charge.',
      ),
    ],
    recall: [
      'How do you recover the neutron count from Z and A?',
      'Subtract the atomic number from the mass number, A − Z.',
    ],
  },
  {
    id: 'isotopes',
    session: sessions.isotopes,
    tutorial: tutorials.isotopes,
    further: further.isotopes,
    title: 'Isotopes & weighted means',
    ask: 'Why does the periodic table list 35.45 for chlorine when a nucleus contains whole particles?',
    idea: 'Isotopes of an element have the same Z but different neutron counts. A sample can contain several isotopes. Its mean atomic mass depends on the fraction of atoms of each kind. A standard atomic weight summarises typical terrestrial material and can include an interval for natural variation.\n\nA mass number counts particles. An isotope’s measured mass in unified atomic mass units, u, is generally close to that integer. Use the measured masses when precision matters. To form a weighted mean, use fractions by number of atoms and check that they sum to one. The capital Greek letter sigma in the rule tells you to add one contribution for each isotope.',
    rule: 'Mean mass = Σ (fraction of isotope i × mass of isotope i)',
    revisit: 'identity',
    pause: 'Should the mean lie nearer the lighter mass, the midpoint or the heavier mass? Why?',
    worked: [
      'Take a teaching sample of two isotopes with approximate masses 35 u and 37 u and atom fractions 0.75 and 0.25.',
      'Compute 0.75 × 35 + 0.25 × 37 = 35.5 u.',
      'The result is closer to 35 u because the lighter isotope is more common. The real chlorine value uses measured masses and natural abundances.',
    ],
    connection:
      'This is an expected value. In a simulation, sampling isotope identities with these probabilities gives noisy means in small boxes. A weighted sum gives the exact mean of the chosen model.',
    hints: [
      'Model ten atoms. Eight contribute the lighter mass and two the heavier mass. Divide their total mass by ten.',
      'Separate the nucleons into protons and neutrons. The number after the hyphen counts both together.',
    ],
    checks: [
      number(
        'A model has 80% of atoms at 10 u and 20% at 11 u. What is its mean atomic mass?',
        10.2,
        'u',
        '0.80 × 10 + 0.20 × 11 = 10.2.',
        0.001,
      ),
      number(
        'How many neutrons are in chlorine-37, Z = 17?',
        20,
        'neutrons',
        'The mass number includes protons, so subtract 17 from 37.',
      ),
    ],
    recall: [
      'What makes two atoms isotopes of the same element?',
      'Equal proton counts with different neutron counts.',
    ],
  },
  {
    id: 'photons',
    session: sessions.photons,
    tutorial: tutorials.photons,
    further: further.photons,
    title: 'Light & atomic spectra',
    ask: 'Why does a gas emit a set of sharp colours instead of every possible wavelength?',
    idea: 'A photon is one quantum, or packet, of light. Its energy is proportional to frequency. Wavelength measures the distance between successive crests. An electronvolt, abbreviated eV, is a convenient unit of energy at this scale. Frequency measures the number of wave cycles passing per second. In vacuum the product of frequency and wavelength equals the speed of light. Shorter wavelengths therefore carry more energy per photon.\n\nAn isolated atom has discrete electronic energies. When it drops to a lower allowed level, the emitted photon carries the difference. Many atoms taking the same transition produce a spectral line. Moving atoms, collisions and the instrument can broaden a line.',
    rule: 'E = hν = hc / λ     ·     E in eV ≈ 1,240 / λ in nm',
    revisit: 'units',
    pause:
      'Compare halving the wavelength with doubling the number of incoming photons. Which changes the energy of one photon?',
    worked: [
      'A detector sees a line at 620 nm. Use hc ≈ 1,240 eV·nm.',
      'Each photon carries about 1,240 / 620 = 2.00 eV.',
      'A 310 nm photon carries 4.00 eV. Doubling the intensity at 620 nm increases photon flux while preserving energy per photon.',
    ],
    connection:
      'Compare photon energy with a detector’s energy gap before designing the readout. A sensor may respond to one colour and be almost blind to a longer wavelength.',
    hints: [
      'Arrange the calculation so nm cancels and eV remains. The supplied constant has units of eV times nm.',
      'The product of a photon’s energy and its vacuum wavelength is constant. Imagine keeping the area of a rectangle fixed.',
    ],
    checks: [
      number(
        'Using 1,240 eV·nm, what is the energy of a 400 nm photon?',
        3.1,
        'eV',
        'Divide 1,240 eV·nm by 400 nm. The nanometres cancel and 3.1 eV remains.',
        0.01,
      ),
      choice(
        'A transition has twice the energy gap. What happens to its emitted vacuum wavelength?',
        'It halves',
        'It doubles',
        'It stays the same',
        'Wavelength varies inversely with the gap when E = hc / λ.',
      ),
    ],
    recall: [
      'What sets the energy of an emission line?',
      'The difference between the initial and final atomic energy levels.',
    ],
    lab: 'optics',
  },
  {
    id: 'orbitals',
    session: sessions.orbitals,
    tutorial: tutorials.orbitals,
    further: further.orbitals,
    title: 'Shells, subshells & orbitals',
    ask: 'If electrons have no fixed tracks around a nucleus, what does an orbital picture show?',
    idea: 'A shell groups electron states by a principal number. To describe a single state in space, use an orbital, a one-electron wavefunction. Imagine repeating a position measurement on many identically prepared atoms. The cloud of results would be denser in some places than others. The squared magnitude of the orbital gives a probability density. Artists often draw a boundary enclosing a chosen fraction of that probability. An s orbital has spherical symmetry. A real p orbital has two lobes with opposite signs of the wavefunction, separated by a nodal plane.\n\nA shell is identified by its principal quantum number n. Each shell contains subshells. The s, p, d and f subshells contain 1, 3, 5 and 7 orbitals respectively. At most two electrons can share an orbital, with opposite spin projections.',
    rule: 'Maximum electrons per subshell     s 2   ·   p 6   ·   d 10   ·   f 14',
    revisit: 'identity',
    pause:
      'How many seats are available when every orbital in this shell holds a pair? Count orbitals before lobes.',
    worked: [
      'For n = 2 the allowed subshells are 2s and 2p.',
      'There is one 2s orbital and three 2p orbitals. That makes four orbitals.',
      'At two electrons per orbital the shell holds at most eight electrons. The two lobes of a p orbital belong to the same orbital.',
    ],
    connection:
      'A volume renderer can sample points in proportion to probability density. The choice of contour threshold changes the apparent size. A node remains empty at every threshold above zero.',
    hints: [
      'A d subshell contains five distinct orbitals. Apply the same occupancy limit to each one.',
      'Imagine squaring each lobe’s amplitude to get a probability density. Which distinction disappears on squaring?',
    ],
    checks: [
      number(
        'How many electrons can occupy a filled d subshell?',
        10,
        'electrons',
        'There are five d orbitals with capacity two each.',
      ),
      choice(
        'What do opposite colours on two lobes of a real p orbital usually denote?',
        'Opposite signs of the wavefunction',
        'Opposite electric charges',
        'Different isotopes',
        'Phase can change sign. Probability density is the squared magnitude and stays nonnegative.',
      ),
    ],
    recall: [
      'What is a node?',
      'A region where the wavefunction, and hence its probability density, is zero.',
    ],
    lab: 'wave',
  },
  {
    id: 'configuration',
    session: sessions.configuration,
    tutorial: tutorials.configuration,
    further: further.configuration,
    title: 'Electron configurations',
    ask: 'How can a short string of symbols predict the behaviour of an atom?',
    idea: 'An electron configuration lists occupied subshells. In the usual ground-state model for the first 18 elements, fill 1s, 2s, 2p, 3s and then 3p. Each superscript counts electrons. Within equal-energy orbitals, one electron enters each with parallel spins before pairing, in accordance with Hund’s rule.\n\nThe outer electrons of main-group elements dominate many reactions. Square brackets abbreviate a closed-shell core. The filling order is a useful guide. Heavier atoms and transition-metal ions require attention to close energies and exceptions.',
    rule: 'Si     1s² 2s² 2p⁶ 3s² 3p² = [Ne] 3s² 3p²',
    revisit: 'orbitals',
    pause:
      'Count the electrons outside the neon core. How might that count relate to the number of neighbours around silicon?',
    worked: [
      'Count 14 electrons for neutral silicon. The first ten fill the neon core.',
      'Place two in 3s, then the remaining two in separate 3p orbitals.',
      'Count four electrons in the outermost shell. That count helps explain the four neighbours in crystalline silicon.',
    ],
    connection:
      'A simple orbital filling algorithm needs capacities and a rule for ties. Test it on carbon and oxygen. A program that pairs too early can predict the wrong number of unpaired electrons.',
    hints: [
      'Locate the largest principal shell number. Add the superscripts of the occupied subshells with that number.',
      'Draw three equal-energy boxes. Apply Hund’s rule to the three electrons before considering any pairing.',
    ],
    checks: [
      number(
        'How many valence electrons are in [Ne] 3s² 3p⁵?',
        7,
        'electrons',
        'Add the occupations of the two n = 3 subshells.',
      ),
      number(
        'How many singly occupied p orbitals are in a ground-state p³ arrangement?',
        3,
        'orbitals',
        'Three equal-energy orbitals each receive one electron before any pairing.',
      ),
    ],
    recall: ['What does [Ne] stand for?', 'The ten-electron configuration 1s² 2s² 2p⁶.'],
  },
  {
    id: 'periodicity',
    session: sessions.periodicity,
    tutorial: tutorials.periodicity,
    further: further.periodicity,
    title: 'Reading periodic trends',
    ask: 'Why is sodium easier to ionise than chlorine even though both have three occupied shells?',
    idea: 'Across a period, nuclear charge increases. Electrons in the same outer shell shield one another imperfectly, so the effective attraction generally grows. Main-group atoms usually shrink across a period and require more energy to remove their first electron. Subshell energies and pairing introduce exceptions.\n\nDown a group, an additional occupied shell increases distance and shielding. Atomic radius usually grows and first ionisation energy usually falls. Electronegativity describes attraction for shared electron density in a bond. It is distinct from the energy required to remove an electron from a gaseous atom.',
    rule: 'First ionisation     X(g) → X⁺(g) + e⁻',
    revisit: 'configuration',
    pause:
      'Which atom attracts its outer electrons more strongly? Predict the effect on size and the work of removing an electron.',
    worked: [
      'Locate Na and Cl in period 3. Both have valence electrons in the third shell.',
      'Cl has six additional protons. The added outer electrons only partly screen the increase.',
      'Predict a smaller radius and a higher first ionisation energy for Cl. Treat the trend as a prediction to check against data.',
    ],
    connection:
      'Group numbers are useful features for a material screen. A trend can rank candidates for a first calculation, but keep measured properties and assumptions separate in the data set.',
    hints: [
      'These elements lie in the same column. Follow them down the table and count occupied shells.',
      'Compare the numbers of electrons in the outer s and p subshells of these two group 17 elements.',
    ],
    checks: [
      choice(
        'Which neutral atom is generally larger?',
        'Potassium',
        'Sodium',
        'Lithium',
        'Potassium has an additional occupied shell relative to sodium and two more than lithium.',
      ),
      choice(
        'What do fluorine and chlorine share in their neutral ground states?',
        'Seven valence electrons',
        'The same number of occupied shells',
        'The same nuclear charge',
        'They are group 17 elements with the outer pattern ns² np⁵.',
      ),
    ],
    recall: [
      'Why can radius decrease across a period?',
      'Growing nuclear charge usually outweighs added shielding within the same shell.',
    ],
  },
]
