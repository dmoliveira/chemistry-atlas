import { choice, number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  'unit-cell': {
    goal: 'Count shared sites in a repeating crystal and distinguish atoms per cell from neighbours per atom.',
    heading: 'Which part of a drawn atom belongs to this cell?',
    explanation: [
      'Imagine filling space with identical cubes. A sphere centred on a corner extends into eight cubes. Each cube claims one eighth of that site. A sphere centred on a face is shared between two cubes. These are accounting weights for the repeating structure, independent of how large the artist draws each sphere.',
      'To see why the weights work, extend the drawing in both directions along each axis. A corner lies at a boundary in all three directions, so there are two choices of adjacent cell for each axis. An edge is a boundary in two directions, giving four cells. A face has one boundary direction and two cells.',
      'A different question asks how many nearest neighbours surround a site. Follow the distances to surrounding atoms, including copies of the unit cell outside the drawing. The nearest-neighbour count depends on geometry. It does not measure the number of sites assigned to a single repeating cell.',
      'A primitive cell contains one lattice point. A conventional cell can contain more and may show the symmetry more clearly. For a crystal with a multi-atom motif, count atoms separately from lattice points. The choice of cell changes the count and volume together.',
    ],
    comparison: {
      title: 'Count two cubic structures',
      setup:
        'Both structures have eight corner sites. One has an additional site in the centre. The other has six additional sites centred on the faces.',
      columns: ['Quantity', 'Body-centred cubic', 'Face-centred cubic'],
      rows: [
        ['Corner contribution', '8 / 8 = 1', '8 / 8 = 1'],
        ['Additional contribution', '1 interior site', '6 / 2 = 3'],
        ['Atoms per conventional cell', '2', '4'],
      ],
      conclusion:
        'The body-centred cell contains two atoms by sharing. An interior atom nevertheless has eight nearest neighbours. A face-centred site has twelve. A full neighbour list must extend beyond a single cell.',
    },
    experiment: {
      prompt:
        'In Crystal lattice compare simple cubic and diamond cubic. Rotate both and count the weighted sites. Read the nearest-neighbour number for each and explain why the larger site count can have fewer neighbours.',
      expected:
        'Simple cubic has one atom per cell and six nearest neighbours. Diamond cubic has eight atoms per conventional cell and four nearest neighbours. The latter has four interior sites in addition to the corner and face contributions.',
    },
    investigation: {
      title: 'An exported cell contains duplicate sites',
      brief:
        'A cubic cell drawing shows eight corner positions, twelve edge centres and one interior position. Every shown site is occupied by the same element. The export script records each position as a whole atom.',
      steps: [
        {
          q: number(
            'How many atoms belong to one cell after applying the sharing weights?',
            5,
            'atoms',
            'The corners contribute one atom, the edges three and the interior one. Their total is five.',
            0,
          ),
          hint: 'Group the sites by location. Divide the edge contribution by four and the corner contribution by eight.',
        },
        {
          q: number(
            'How many atoms should a periodic model with 27 of these cells represent?',
            135,
            'atoms',
            'Twenty-seven cells contain 27 × 5 = 135 atoms. Counting every displayed sphere as a whole atom would produce 567.',
            0,
          ),
          hint: 'Multiply the effective cell count by the number of cells. The model repeats periodically without free surfaces.',
        },
      ],
      reflection:
        'How can a program avoid counting periodic copies of a corner twice without using fractional atom weights?',
      answer:
        'For each coordinate keep the lower boundary and exclude the opposite upper boundary. Use a half-open cube for each copy, assigning every site to one cube only. The same convention must be applied on all three axes, including sites at edges and corners.',
    },
  },
  'crystal-density': {
    goal: 'Predict ideal crystal density from cell geometry and test whether a discrepancy could come from units or porosity.',
    heading: 'How much mass belongs to a microscopic cube?',
    explanation: [
      'The molar mass gives the mass of one mole of atoms. Divide by the Avogadro constant to find the mean mass per atom. Multiply by the number of atoms assigned to one cell. This gives a very small mass in grams, which is appropriate because a crystal contains a large number of cells.',
      'The volume is equally small. One nanometre is one ten-millionth of a centimetre. Cubing a length in nanometres therefore introduces a factor of ten to the power minus twenty-one when you convert to cubic centimetres. A missing exponent can overwhelm every other part of the calculation.',
      'For a fixed composition and cell type, increasing the edge length decreases the density as the inverse cube. A one percent increase in edge length gives roughly a three percent fall in density. The exact factor is one divided by 1.01 cubed.',
      'An ideal density concerns the occupied crystal. A sample with pores can have a smaller mass per external volume. If the pores are empty and the material has the predicted density, the ratio of measured to ideal density estimates the fraction of the external volume occupied by solid.',
    ],
    comparison: {
      title: 'Changing the cell description',
      setup:
        'Consider a conventional cube with edge 0.40 nm. Build a larger cube by placing two such cells along each axis. The crystal itself stays unchanged.',
      columns: ['Quantity', 'Original cell', 'Larger repeating cube'],
      rows: [
        ['Edge', '0.40 nm', '0.80 nm'],
        ['Atoms', '4', '32'],
        ['Volume', '0.064 nm³', '0.512 nm³'],
      ],
      conclusion:
        'Mass and volume both increase eightfold. Density is unchanged. If your software reports a different density for these two descriptions of one material, check whether the atom count and volume use the same cell.',
    },
    experiment: {
      prompt:
        'Compare body-centred and face-centred cubic in the lattice viewer. Suppose the two cells have the same edge length and use identical atoms. Which would have the larger model density?',
      expected:
        'The viewer gives two and four atoms per cell respectively. Under those assumptions the face-centred case has twice the mass in the same volume. Actual structures of a material may have different edge lengths.',
    },
    investigation: {
      title: 'A crystal with empty space',
      brief:
        'A synthetic crystal has four atoms per cell, molar mass 60.0 g/mol and cubic edge 0.400 nm. Use 6.00 × 10²³ atoms per mole for this exercise. A bulk measurement gives 5.625 g/cm³.',
      steps: [
        {
          q: number(
            'What ideal density follows from the cell geometry?',
            6.25,
            'g/cm³',
            'The cell mass is 4.00 × 10⁻²² g. Its volume is 6.40 × 10⁻²³ cm³. Their ratio gives 6.25 g/cm³.',
            0.005,
          ),
          hint: 'Convert the edge to centimetres before cubing. Divide four times the molar mass by the Avogadro constant to get the mass per cell.',
        },
        {
          q: number(
            'If the only difference is empty pore volume, what percentage of the measured bulk volume is empty?',
            10,
            '%',
            'The density ratio is 5.625 / 6.25 = 0.90. The remaining ten percent of the volume is empty in this model.',
            0.01,
          ),
          hint: 'The fraction occupied by solid is the measured density divided by the ideal density. Subtract that fraction from one.',
        },
      ],
      reflection:
        'What additional measurement would help distinguish pores from a larger crystal edge length?',
      answer:
        'Measure the lattice spacing independently using diffraction and compare the inferred edge with 0.400 nm. A larger edge changes the ideal density itself. Imaging or an independent porosity measurement can test whether voids explain the remaining discrepancy.',
    },
  },
  diffraction: {
    goal: 'Recover a plane spacing from a measured peak and diagnose an error in the angle convention.',
    heading: 'Where does the extra path length come from?',
    explanation: [
      'Picture two waves reflecting from adjacent parallel planes. The lower wave travels farther on the way in and again on the way out. Each extra piece has length equal to the plane spacing times the sine of the angle to the plane. Adding both pieces gives the factor of two in Bragg’s law.',
      'The waves reinforce when the extra path is a whole number of wavelengths. The order counts those wavelengths. At fixed wavelength and order, increasing the spacing requires a smaller sine and therefore a smaller angle in the usual range from zero to ninety degrees.',
      'A diffractometer often reports the angle between the outgoing and incoming beams. Divide this angle by two before taking the sine. Also check that the calculator uses degrees for a reading in degrees. A program expecting radians needs the conversion factor of pi divided by 180.',
      'A spacing is the distance between a particular family of planes. It need not equal the cubic edge. A peak position alone also cannot identify a crystal, because several structures can share a spacing. Compare multiple peaks, their intensities and the measurement conditions.',
    ],
    comparison: {
      title: 'The same peak under two angle conventions',
      setup:
        'Take a first-order peak at a reported scattering angle of 60 degrees and a wavelength of 0.154 nm. Compare the intended calculation with an import error.',
      columns: ['Calculation', 'Correct angle', 'Reported angle used directly'],
      rows: [
        ['Angle in the sine', '30°', '60°'],
        ['Sine', '0.500', 'About 0.866'],
        ['Inferred spacing', '0.154 nm', 'About 0.0889 nm'],
      ],
      conclusion:
        'The erroneous spacing is much smaller. Reconstruct the scattering angle from a known spacing to test round-trip consistency. A challenge with a single angle can miss a degree-to-radian error at special values.',
    },
    experiment: {
      prompt:
        'In Crystal lattice choose simple cubic. Measure the distance between adjacent corners along an edge, then between opposite corners of a face. Compare both values in edge-length units.',
      expected:
        'An edge has length one and the face diagonal has length about 1.414 in those units. These are point-to-point distances. For parallel planes normal to an edge the spacing is one edge length. The viewer does not generate diffraction peaks.',
    },
    investigation: {
      title: 'Check a peak assignment',
      brief:
        'A diffraction record gives scattering angle 2θ equal to 60 degrees. The wavelength is 0.200 nm and the peak is first order. Assume the reflection is allowed for this family of planes.',
      steps: [
        {
          q: number(
            'What is the plane spacing?',
            0.2,
            'nm',
            'The angle to the planes is 30 degrees. Twice its sine is one, so the spacing is 0.200 nm.',
            0.0001,
          ),
          hint: 'Use half the reported angle. For first order, divide wavelength by twice the sine of that angle.',
        },
        {
          q: number(
            'A second instrument uses wavelength 0.100 nm on the same planes. What scattering angle should it report for first order?',
            28.955,
            '°',
            'The sine is 0.25. The angle to the planes is about 14.48 degrees, so the reported scattering angle is about 28.96 degrees.',
            0.02,
          ),
          hint: 'Find the sine from wavelength divided by twice the spacing. Take the inverse sine, then double the angle.',
        },
      ],
      reflection:
        'Could a third instrument with wavelength 0.500 nm observe first-order reinforcement from this family?',
      answer:
        'The sine would need to be 0.500 divided by 0.400, which exceeds one. No real angle can satisfy that condition. A peak at that wavelength would require a different spacing or a different interpretation.',
    },
  },
  defects: {
    goal: 'Translate a defect fraction into a finite simulation and quantify the concentration error.',
    heading: 'What counts as a defect?',
    explanation: [
      'Start with a set of possible lattice positions. A vacancy removes an occupant but keeps the position available. A substitution changes the identity of an occupant. An interstitial adds an occupant in a different kind of position. These operations change the atom count in different ways.',
      'A defect fraction needs a denominator. For vacancies, divide the number missing by the number of possible sites, including empty ones. For substitutions, specify which sublattice you are counting. A material with several kinds of sites may have different fractions on each.',
      'There is an energy cost to creating a vacancy in many crystals. The number of ways to place a vacancy increases with the number of sites. At equilibrium those two effects compete. The simple exponential model predicts more vacancies at higher temperature for a positive formation energy.',
      'A simulation cell can only hold whole defects. A calculated expected count below one is a population average across cells. Inserting a vacancy into every small cell can produce a much larger concentration than intended. Repeating that cell also repeats the same defect pattern.',
    ],
    comparison: {
      title: 'A fixed concentration at two scales',
      setup:
        'Take a target vacancy fraction of one in ten thousand sites. Compare two periodic simulations.',
      columns: ['Quantity', 'Small cell', 'Large cell'],
      rows: [
        ['Available sites', '1,000', '100,000'],
        ['Expected vacancies', '0.1', '10'],
        ['Fraction with exactly one vacancy', '0.001', '0.00001'],
      ],
      conclusion:
        'The small cell cannot represent the target with exactly one vacancy. Its smallest nonzero fraction is ten times too high. The larger cell can represent the fraction with ten vacancies, but their spatial distribution still needs attention.',
    },
    experiment: {
      prompt:
        'Use the lattice viewer to compare face-centred cubic with diamond cubic. For each structure imagine repeating the displayed cell 125 times. How many regular sites are available before any are removed?',
      expected:
        'The two cells contribute four and eight sites respectively. The repeated structures have 500 and 1,000 sites. The viewer shows ideal sites, so vacancy insertion is an exercise in counting outside the model.',
    },
    investigation: {
      title: 'Choose an appropriate cell size',
      brief:
        'A materials model targets a vacancy fraction of 0.00025. A proposed periodic box has 800 sites. The programmer removes exactly one atom.',
      steps: [
        {
          q: number(
            'What vacancy percentage does the proposed box actually represent?',
            0.125,
            '%',
            'The fraction is 1 / 800 = 0.00125. This is 0.125%, five times the target.',
            0.0001,
          ),
          hint: 'Divide one by the original number of sites. Then multiply by one hundred.',
        },
        {
          q: number(
            'How many sites are needed to represent the target with one vacancy?',
            4000,
            'sites',
            'One divided by 0.00025 gives 4,000 sites. Removing exactly one gives the requested fraction.',
            0,
          ),
          hint: 'Find the reciprocal of the target fraction.',
        },
      ],
      reflection: 'Would enlarging the box to 4,000 sites settle every concern about the calculation?',
      answer:
        'It fixes the average fraction. A periodic array of identical vacancies can still interact with its own copies. Repeat the calculation with a larger box and several spatial arrangements. Compare the property of interest before claiming that the finite size is adequate.',
    },
  },
  bands: {
    goal: 'Screen a light source against a band gap and explain the limitations of an energy-only detector test.',
    heading: 'What can an electron do with a photon?',
    explanation: [
      'In a single atom, electrons occupy discrete states. In a crystal, interactions between many atoms produce closely spaced levels spread over bands. At low temperatures a semiconductor can have a filled valence band and an empty conduction band. A gap separates the two sets of states.',
      'Absorbing a suitable photon can promote an electron to an available conduction state. A missing electron in the valence band behaves as a hole. Both can contribute to an electrical signal if the device separates and collects the carriers before they recombine.',
      'The energy condition is a lower bound on photon energy and an upper bound on wavelength. A longer wavelength gives less energy. Light just outside the ideal cutoff can be bright and yet lack the energy per photon for this particular single-photon transition.',
      'Some materials have an indirect gap. A transition near that gap can require a lattice vibration to help conserve momentum. Other factors such as reflection, absorption depth and carrier collection also matter. The threshold gives a useful first screen for choosing materials.',
    ],
    comparison: {
      title: 'One wavelength, two possible materials',
      setup:
        'A source emits at 940 nm. Use rounded gap energies for silicon and gallium arsenide. The photon energy is approximately 1.32 eV.',
      columns: ['Quantity', 'Silicon', 'Gallium arsenide'],
      rows: [
        ['Gap', '1.12 eV', '1.42 eV'],
        ['Ideal cutoff', 'About 1,107 nm', 'About 873 nm'],
        ['Energy test at 940 nm', 'Pass', 'Below gap'],
      ],
      conclusion:
        'Silicon clears the energy test. Gallium arsenide fails for this wavelength in the simple model. A shorter wavelength can change the comparison without changing either material.',
    },
    experiment: {
      prompt:
        'Select silicon in Band-gap detector and compare 1,100 and 1,115 nm. Switch to germanium at 1,115 nm. Which quantity changes when only the material changes?',
      expected:
        'The two silicon settings straddle its threshold near 1,107 nm. Germanium has a smaller gap and passes at 1,115 nm. Photon energy stays fixed when the wavelength stays fixed. The material changes the threshold.',
    },
    investigation: {
      title: 'Pick a detector for a fibre signal',
      brief:
        'A fibre sensor produces light at 1,550 nm. The candidates are silicon with gap 1.12 eV and germanium with gap 0.66 eV. Use the rounded energy–wavelength product of 1,240 eV·nm.',
      steps: [
        {
          q: number(
            'What energy does each photon carry?',
            0.8,
            'eV',
            'The energy is 1,240 divided by 1,550, or 0.800 eV.',
            0.001,
          ),
          hint: 'Divide the supplied energy–wavelength product by the source wavelength.',
        },
        {
          q: choice(
            'Which material passes the single-photon energy screen?',
            'Germanium only',
            'Silicon only',
            'Both materials',
            'The photon carries more than 0.66 eV and less than 1.12 eV. The ideal screen therefore selects germanium.',
          ),
          hint: 'Compare the energy of each individual photon with the two gaps.',
        },
      ],
      reflection:
        'A second source has twice the optical power at the same wavelength. Does that change the screening decision?',
      answer:
        'Doubling optical power at fixed wavelength doubles the photon arrival rate. It leaves the energy per photon at 0.800 eV. The single-photon screen is unchanged. To estimate actual detector output you need the response at that wavelength and the collection efficiency.',
    },
  },
  doping: {
    goal: 'Calculate conductivity from carrier populations and mobility, then test a proposed change in dopant concentration.',
    heading: 'Which charges are free to move?',
    explanation: [
      'An isolated silicon atom has four outer electrons. In the crystal these support four bonds. Replacing one silicon site with phosphorus introduces an extra valence electron. When that electron moves into the conduction band the donor left behind is positively charged and stays near its site.',
      'A boron substitution has one fewer valence electron. It can accept an electron from the valence band. The resulting hole can move as neighbouring electrons fill the vacancy. A hole is a description of missing electronic occupation. It is distinct from a missing atom in the lattice.',
      'Mobility describes how much drift velocity a carrier acquires per unit electric field in the low-field model. Electrons and holes drift in opposite directions, but the charges have opposite signs. Their contributions to conventional current therefore add.',
      'Increasing carrier density can also increase scattering. A model that doubles the number of carriers while holding mobility fixed might overstate the conductivity gain. At higher temperatures, thermally generated carriers can change the balance between the two populations.',
    ],
    comparison: {
      title: 'A trade-off between density and mobility',
      setup:
        'Compare two n-type model samples. Neglect holes and use a charge magnitude of 1.60 × 10⁻¹⁹ C. Both are measured at the same temperature in the low-field regime.',
      columns: ['Property', 'Sample one', 'Sample two'],
      rows: [
        ['Electron density', '10¹⁶ cm⁻³', '2 × 10¹⁶ cm⁻³'],
        ['Mobility', '1,000 cm²/(V·s)', '600 cm²/(V·s)'],
        ['Conductivity', '1.60 S/cm', '1.92 S/cm'],
      ],
      conclusion:
        'The second material has twice as many carriers but only sixty percent of the mobility. The product increases by twenty percent. Compare measured carrier densities and mobilities before attributing the change to a particular dopant count.',
    },
    experiment: {
      prompt:
        'In Band-gap detector choose silicon and a wavelength of 950 nm. Compare the gap test with its result at 1,300 nm. Can these two readings tell you the conductivity of a doped sample?',
      expected:
        'The shorter wavelength passes the ideal gap test and the longer one fails. That comparison concerns photonic excitation across a gap. Conductivity also needs carrier populations and mobilities. The lab has no doping control.',
    },
    investigation: {
      title: 'Include the minority carriers',
      brief:
        'A hypothetical sample has electron density 2 × 10¹⁵ cm⁻³ and mobility 1,000 cm²/(V·s). Its hole density is 5 × 10¹⁴ cm⁻³ and hole mobility is 400 cm²/(V·s). Use charge magnitude 1.60 × 10⁻¹⁹ C.',
      steps: [
        {
          q: number(
            'What conductivity comes from the electrons alone?',
            0.32,
            'S/cm',
            'The electron contribution is 1.60 × 10⁻¹⁹ times 2 × 10¹⁵ times 1,000, or 0.320 S/cm.',
            0.0001,
          ),
          hint: 'Multiply the electron density by its mobility and the elementary charge magnitude. Use the centimetre-based units as supplied.',
        },
        {
          q: number(
            'What is the total conductivity including holes?',
            0.352,
            'S/cm',
            'The holes contribute 0.032 S/cm. The total is 0.352 S/cm.',
            0.0001,
          ),
          hint: 'Calculate the second contribution with the hole density and hole mobility, then add the contributions.',
        },
      ],
      reflection:
        'How large is the relative error if the model omits holes? What would you check before making that simplification?',
      answer:
        'The omitted fraction is 0.032 divided by 0.352, about 9.1%. Compare the density–mobility products for both carriers at the relevant temperature and field. The minority population can matter when its mobility is large or the required accuracy is tight.',
    },
  },
} satisfies Record<string, Session>
