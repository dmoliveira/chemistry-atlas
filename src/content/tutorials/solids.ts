import type { Tutorial } from './types.ts'

export const tutorials = {
  'unit-cell': {
    concept: {
      heading: 'Which part of the pattern repeats?',
      paragraphs: [
        'Imagine a tiled floor with one coloured mark in the middle of every tile. A smaller drawing that contains just one tile is enough to reconstruct the floor. You could also use a rectangle containing two tiles. Both choices repeat correctly, but they contain different numbers of marks.',
        'A lattice is a regular set of positions related by translations. A crystal structure adds a motif, also called a basis, to each position. The motif can consist of one atom, a pair of atoms or a more complex group. Counting lattice points alone can therefore give the wrong atom count.',
        'A primitive cell contains one lattice point after boundary sharing. A conventional cell can contain more. The larger choice often makes the symmetry easier to see. For the face-centred cubic lattice, the conventional cube has four lattice points and a primitive cell has one.',
        'A coordinate file sometimes includes both faces of a repeating cell. A point at the right edge and its translated copy at the left edge describe the same position in a periodic representation. Keeping both without weights doubles some of the sites.',
      ],
    },
    method: {
      heading: 'Count with fractional coordinates',
      paragraphs: [
        'Write each position as a fraction of the cell edge along each axis. A corner at the origin is (0, 0, 0). A face centre can be (0, 0.5, 0.5). The opposite face centre is (1, 0.5, 0.5), one complete cell away along the first axis.',
        'A periodic program can keep the lower boundary and exclude the upper one along every axis. In that convention the two face centres map to a single record. The eight corners all map to the origin. The six face centres reduce to three distinct records.',
        'For a face-centred cubic lattice the four positions can be listed as the origin and the three permutations of (0, 0.5, 0.5). One coordinate is zero and the other two are halves. With one atom at each point the atom count is four.',
        'Diamond cubic adds a second atom displaced by (0.25, 0.25, 0.25) from each of these points. All four additional coordinates lie inside the chosen cube. The total is eight. The first four positions and their shifted copies are two parts of one repeating structure.',
      ],
    },
    problem: {
      title: 'Count two species in a periodic cell',
      setup:
        'A cubic model places X at every corner and face centre. It places Y at every edge centre and at the body centre. All sites are occupied. An exporter saves the entire closed cube, including opposite boundaries.',
      hint: 'Count the two species independently. A corner is shared by eight cells, a face centre by two and an edge centre by four.',
      parts: [
        [
          'Find the effective counts and the simplest formula.',
          'X contributes 8 / 8 + 6 / 2 = 4. Y contributes 12 / 4 + 1 = 4. The smallest ratio is one to one, so the formula is XY. The conventional cell contains four formula units.',
        ],
        [
          'How many records would a naive importer count? Why is the ratio still misleading?',
          'It would count fourteen X sites and thirteen Y sites, giving twenty-seven records. The ratio 14 to 13 is an artefact of counting translated copies at the boundaries. The two types of sites have different sharing weights.',
        ],
        [
          'How many atoms belong to a periodic box of three cells along each axis?',
          'The box contains 3 × 3 × 3 = 27 conventional cells. It contains 108 atoms of each species, or 216 atoms in total. A coordinate representation that stores each periodic site once must give those same counts.',
        ],
      ],
    },
  },
  'crystal-density': {
    concept: {
      heading: 'When does the size of an atom enter a density calculation?',
      paragraphs: [
        'A drawing of a crystal may show spheres touching along a diagonal. That picture is useful for estimating a distance. If the lattice spacing has been measured, you can calculate the density directly from the cell composition and its volume. You do not need to assign each atom a separate volume.',
        'In a hard-sphere model of a simple cubic lattice, neighbours touch along an edge. The edge is two radii long. In a body-centred cube the line through a corner, the centre and the opposite corner has length four radii. It runs along the body diagonal.',
        'For a face-centred cube the corresponding line crosses a face. The face diagonal is the edge length times the square root of two. Setting it equal to four radii gives a different relation between radius and lattice spacing. Using the wrong diagonal changes the predicted density strongly because the edge is cubed.',
        'The volume filled by hard spheres is a geometrical fraction. A measured bulk density also depends on how many masses occupy the cell. A loosely packed solid of heavy atoms can have a greater density than a closely packed solid of lighter atoms.',
      ],
    },
    method: {
      heading: 'Use the density ratio to detect an expansion',
      paragraphs: [
        'Imagine a cubic crystal whose edge grows from 0.400 to 0.404 nm when warmed. Assume no atoms enter or leave and no phase change occurs. The mass of a cell is unchanged. The ratio of the new edge to the old edge is 1.01.',
        'The volume ratio is 1.01³ = 1.030301. The density ratio is the reciprocal, about 0.9706. If the original density is 5.00 g/cm³, the new density is about 4.85 g/cm³. A one-percent change in length produces nearly a three-percent change in density.',
        'The same sensitivity appears in measurement error. An edge measured slightly too large will produce an estimated density that is too small. For small fractional changes, the density error is approximately minus three times the edge error when the cell mass is fixed.',
        'A repeated measurement at a second temperature helps distinguish a changing lattice spacing from a counting mistake. A constant factor of two is more suggestive of a missing basis atom than a small thermal expansion. Check the assumed cell type before adjusting the material model.',
      ],
    },
    problem: {
      title: 'Infer the cell population from a bulk measurement',
      setup:
        'A model elemental crystal has cubic edge 0.500 nm and molar mass 75.0 g/mol. Its density is 4.00 g/cm³. Use 6.00 × 10²³ atoms per mole. Assume a fully dense crystal with no voids for the first two questions.',
      hint: 'Calculate the volume and mass of one cube. Divide that mass by the mass of one atom.',
      parts: [
        [
          'Find the mass of a cell and infer its atom count.',
          'The edge is 5.00 × 10⁻⁸ cm. Cubing gives 1.25 × 10⁻²² cm³. The cell mass is 5.00 × 10⁻²² g. One atom has mass 75.0 divided by the Avogadro constant, or 1.25 × 10⁻²² g. The cell therefore contains four atoms.',
        ],
        [
          'Which of the simple, body-centred and face-centred cubic models fits, if each lattice point carries one atom?',
          'The conventional counts are one, two and four respectively. The face-centred model fits. A different lattice with a multi-atom motif could also produce four atoms in the cell, so this inference depends on the stated choices.',
        ],
        [
          'A second sample has density 3.80 g/cm³ at the same measured edge length. Could empty space explain the difference?',
          'If the solid has the original density, its volume fraction is 3.80 / 4.00 = 0.95. Five percent empty space would explain the bulk measurement. That is one possible interpretation. A different composition or missing sites could also reduce the mass, so seek an independent measure of porosity.',
        ],
      ],
    },
  },
  diffraction: {
    concept: {
      heading: 'Why does a crystal produce a sequence of peaks?',
      paragraphs: [
        'Look at a cubic array of points from the side. You can draw equally spaced planes through rows of points. Now turn the array and choose a diagonal family of planes. Both families belong to the same crystal, but their perpendicular spacings differ.',
        'A set of three integers, the Miller indices, labels a family of planes. In a cubic lattice the indices give the components of a direction normal to those planes. A zero index means the planes run parallel to the corresponding axis. Increasing an index changes the orientation or the spacing.',
        'The detector records strong scattering when waves from successive layers arrive in phase. A peak tells you a possible spacing for the chosen wavelength and order. The motif inside each cell also affects the scattered waves. Some geometrically possible peaks have zero intensity because different parts of the motif cancel.',
        'A useful first comparison considers several peak positions together. Ratios of squared sines can reveal a pattern of cubic spacings even before you know the lattice constant. Intensities and missing reflections provide additional tests of the proposed structure.',
      ],
    },
    method: {
      heading: 'Derive two spacings from a square cross section',
      paragraphs: [
        'For planes perpendicular to the first axis, successive planes through the lattice points are one cell edge apart. These are the (100) planes. For the (110) family, take a square cross section through the first two axes. The planes appear as parallel lines running diagonally across the square.',
        'One line passes through the origin. The next crosses the two positive axes at one edge length from the origin. The shortest distance between them runs along the diagonal normal. It is half the face diagonal, or the edge length divided by the square root of two.',
        'In three dimensions the same geometry gives a spacing equal to the cubic edge divided by the square root of the sum of the three squared indices. For an edge of 0.400 nm, the (100) spacing is 0.400 nm and the (110) spacing is about 0.283 nm.',
        'At fixed wavelength and first order, the smaller spacing requires a larger sine of the Bragg angle. If the required sine exceeds one, there is no such peak for that wavelength. Check that condition before trying to compute an inverse sine in software.',
      ],
    },
    problem: {
      title: 'Index three peaks of a cubic pattern',
      setup:
        'A hypothetical simple cubic crystal gives first-order peaks at scattering angles 28.96°, 41.41° and 51.32°. The wavelength is 0.200 nm. Test the proposed assignments (100), (110) and (111) in that order. Use the angle between the incident and scattered beams as twice the Bragg angle.',
      hint: 'Halve each reported angle. Calculate the spacing from the sine, then multiply by the square root of the sum of the squared indices.',
      parts: [
        [
          'Find the spacing and lattice edge from the first peak.',
          'The Bragg angle is 14.48°. Its sine is about 0.250. Divide 0.200 nm by twice that value to obtain about 0.400 nm. For (100), the edge equals the spacing, giving a candidate edge of 0.400 nm.',
        ],
        [
          'Do the other two peaks support that edge?',
          'The angles are 20.705° and 25.66°. The estimated spacings are about 0.2828 and 0.2309 nm. Multiply by the square roots of two and three respectively. Both give approximately 0.400 nm. The three peak positions are consistent with the proposed indexing.',
        ],
        [
          'Predict the scattering angle for (200) and explain the limits of this check.',
          'The spacing is half the edge, or 0.200 nm. The required sine is 0.200 / 0.400 = 0.5. The Bragg angle is 30°, so look for a peak at 60°. Matching these positions supports a cubic spacing pattern. It leaves the atomic motif and possible intensity cancellations unresolved.',
        ],
      ],
    },
  },
  defects: {
    concept: {
      heading: 'Why might a perfect crystal be the wrong starting point?',
      paragraphs: [
        'An ideal lattice repeats forever. A finite sample has surfaces and often contains vacancies, substituted atoms and boundaries where neighbouring crystals meet. A property controlled by one of these features can differ sharply from a prediction based on a perfect lattice.',
        'A vacancy is an empty regular site. A neighbouring atom can move into it, leaving a new vacancy behind. Follow the empty position rather than the atom and you see a moving defect. This picture helps explain how matter can migrate through an apparently rigid solid.',
        'Defect concentration and mobility answer different questions. A crystal might contain many vacancies that move very slowly. Another might contain fewer vacancies but allow rapid jumps. The rate of transport depends on both the available sites and the probability of a jump.',
        'A periodic simulation that removes a single atom repeats the same vacancy in every copy of the cell. That regular spacing can create interactions absent from a dilute, disordered sample. Compare several cell sizes before attributing an effect to one isolated defect.',
      ],
    },
    method: {
      heading: 'Estimate the temperature sensitivity of a vacancy population',
      paragraphs: [
        'In an illustrative equilibrium model the vacancy fraction is proportional to an exponential of minus the formation energy divided by thermal energy. Use formation energy 0.80 eV and a Boltzmann constant of 0.00008617 eV/K. Let the prefactor stay fixed.',
        'At 800 K the thermal energy is about 0.0689 eV. The exponent is about −11.6. At 1,000 K it becomes about −9.28. Subtract the first exponent from the second. The difference is about 2.32, so the fraction increases by a factor of about 10.2.',
        'A ratio is useful because the common prefactor cancels. To predict an absolute fraction you would need that prefactor. If you assume it is one, the estimate at 1,000 K is about 0.000093. That is a model calculation under a stated assumption.',
        'A sample cooled quickly may retain a population established at a higher temperature. Comparing a measured concentration with the equilibrium prediction can then give an apparent formation energy that depends on the preparation history. Record the relevant temperatures and time scales.',
      ],
    },
    problem: {
      title: 'How often will a simulation contain a vacancy?',
      setup:
        'A model assigns each of 2,000 sites an independent probability of 0.0005 of being vacant. Different simulation runs sample the sites again. The model ignores interactions and charge constraints.',
      hint: 'The expected count is the number of sites times the vacancy probability. For the probability of no defects, multiply the probability that each site is occupied.',
      parts: [
        [
          'Find the average vacancy count and the chance of an empty defect list.',
          'The average is 2,000 × 0.0005 = 1. The chance that every site is occupied is 0.9995 raised to the power 2,000, about 0.368. More than a third of the runs can contain no vacancy despite the average being one.',
        ],
        [
          'How many runs out of 100 would you expect to contain at least one vacancy?',
          'The complementary probability is about 1 − 0.368 = 0.632. Expect about 63 of 100 runs to contain a vacancy. The actual count can fluctuate. The total number of vacancies across the runs has an expected value of one hundred.',
        ],
        [
          'Would forcing one vacancy in every box reproduce the same model?',
          'It would reproduce the mean fraction exactly, but every run would have one vacancy. The random model admits zero, one or several. A property that changes abruptly when the first vacancy appears would then have a different distribution. Choose the sampling scheme to match the physical question.',
        ],
      ],
    },
  },
  bands: {
    concept: {
      heading: 'How do separate atomic levels turn into a band?',
      paragraphs: [
        'Imagine two identical atoms far apart. An electron on either atom can occupy a state of the same energy. Bring the atoms close enough for the states to overlap and two combinations become possible. One can have lower energy and the other higher energy than the original state.',
        'Extend the reasoning to a large crystal. A family of atomic states becomes a very large number of closely spaced states. Their energies occupy a band. Between some bands there may be an interval with no allowed states in the ideal crystal. This is a band gap.',
        'Current requires a change in the distribution of occupied states. In a filled band, contributions from opposite directions cancel. Nearby states within the band are already occupied. With a partly filled band, a small disturbance can redistribute electrons among available states and produce a net drift.',
        'In a semiconductor, raising an electron across the gap leaves a vacancy in the valence band. Other electrons can move into that vacancy. Tracking the vacancy as a positively charged hole is a convenient way to account for the resulting current.',
      ],
    },
    method: {
      heading: 'Separate a photon threshold from detector efficiency',
      paragraphs: [
        'A band gap of 1.50 eV gives a threshold wavelength of about 827 nm using the rounded product 1,240 eV·nm. A 750 nm photon has energy about 1.65 eV. A 900 nm photon has energy about 1.38 eV. Only the first passes the simple energy test.',
        'Passing the test means the energy is sufficient for an ideal transition. In some materials the electronic states also differ in crystal momentum. A vibration of the lattice may have to participate. The probability of absorption can then be much smaller near the threshold.',
        'Suppose 10,000 photons reach the detector and 60% are absorbed. If only 80% of the resulting electron–hole pairs contribute to the measured signal, the expected count is 10,000 × 0.60 × 0.80 = 4,800. This calculation assumes one pair per absorbed photon.',
        'A device specification can therefore include both a wavelength range and an efficiency curve. The first screens possible materials. The second lets you predict a signal for an actual distribution of wavelengths. A single threshold cannot establish the full response.',
      ],
    },
    problem: {
      title: 'Compare two detectors for a mixed light source',
      setup:
        'A source delivers 6,000 photons at 800 nm and 4,000 at 1,000 nm. Detector A has a gap of 1.40 eV and collects 70% of photons above its energy threshold. Detector B has a gap of 1.10 eV and collects 50% above threshold. Assume one collected pair per detected photon and zero response below threshold.',
      hint: 'Convert each wavelength to energy. Compare each energy with each gap before applying the collection percentages.',
      parts: [
        [
          'Which wavelengths pass the energy test for each detector?',
          'The two energies are 1,240 / 800 = 1.55 eV and 1,240 / 1,000 = 1.24 eV. Both exceed the gap of B. Only the 800 nm photons exceed the gap of A. The smaller gap permits the longer wavelength.',
        ],
        [
          'Predict the collected counts and choose the larger signal.',
          'A gives 0.70 × 6,000 = 4,200 pairs. B gives 0.50 × 10,000 = 5,000 pairs. B gives the larger total for this source. If the goal were to isolate only the shorter wavelength, A could be useful because it rejects the other component.',
        ],
        [
          'At what fraction of 800 nm photons would the two detectors give the same count?',
          'Call the short-wavelength fraction f. A collects a fraction 0.70 times f of all incident photons. B collects 0.50. The equality is at f = 0.50 / 0.70 ≈ 0.714. Above that fraction A gives the larger total in this simplified model.',
        ],
      ],
    },
  },
  doping: {
    concept: {
      heading: 'What balances the charge of a mobile electron?',
      paragraphs: [
        'An extra electron supplied by a donor leaves a positively charged ion behind. An acceptor that captures an electron becomes negatively charged and leaves a hole in the valence band. The ionised impurities are tied to the lattice. Their charges help balance the mobile carriers.',
        'The neutrality condition counts holes and ionised donors on the positive side. It counts electrons and ionised acceptors on the negative side. A sample containing both kinds of impurity can therefore have a much smaller mobile carrier population than its total impurity count suggests.',
        'In a simple room-temperature model with complete ionisation and negligible minority carriers, the majority density is approximately the difference of the two impurity densities. This is called compensation. If the densities nearly match, even a small neglected population can matter.',
        'An applied field gives electrons and holes opposite drift directions. Their charges also have opposite signs. Both motions therefore contribute to conventional current in the same direction. You add their conductivity contributions even though their charge contributions enter the neutrality equation with opposite signs.',
      ],
    },
    method: {
      heading: 'Connect microscopic drift to a measured resistance',
      paragraphs: [
        'Take an electron density of 5 × 10¹⁵ per cubic centimetre and mobility 800 cm²/(V·s). Use a charge magnitude of 1.60 × 10⁻¹⁹ C and ignore holes. Multiplying density, mobility and charge gives conductivity 0.64 S/cm.',
        'At a field of 2 V per centimetre, the drift speed magnitude is 1,600 cm/s. Multiply conductivity by the field to obtain a current density of 1.28 amperes per square centimetre. Multiplying by a cross section of 0.010 cm² gives a current of 0.0128 A.',
        'For a uniform bar 0.50 cm long, the voltage across it is 1.0 V. Dividing voltage by current gives about 78.1 ohms. The same resistance follows from length divided by conductivity times area, with the length and area expressed in compatible units.',
        'A wider bar carries more current at the same field even though the material conductivity stays fixed. The sample shape belongs in a resistance calculation. The carrier populations and mobilities belong in the material model.',
      ],
    },
    problem: {
      title: 'Test a compensated semiconductor model',
      setup:
        'A teaching sample has 6 × 10¹⁵ donors and 2 × 10¹⁵ acceptors per cubic centimetre. Assume complete ionisation and negligible holes. The electron mobility is 750 cm²/(V·s) and the charge magnitude is 1.60 × 10⁻¹⁹ C. The sample is 1.0 cm long with cross section 0.020 cm².',
      hint: 'Use the difference of ionised donor and acceptor densities for the mobile electron density. Then calculate the conductivity and the resistance of the bar.',
      parts: [
        [
          'Find the majority carrier type, its density and the conductivity.',
          'The donor excess is 4 × 10¹⁵ per cubic centimetre. Electrons dominate, so the model is n-type. The conductivity is 1.60 × 10⁻¹⁹ × 4 × 10¹⁵ × 750 = 0.48 S/cm. Using the total number of impurities would double that estimate.',
        ],
        [
          'Predict the resistance and the current at a voltage of 0.50 V.',
          'The resistance is 1.0 / (0.48 × 0.020) ≈ 104 ohms. The current is 0.50 / 104.17 ≈ 0.0048 A. This assumes uniform material, negligible contact resistance and a field low enough for constant mobility.',
        ],
        [
          'If the two impurity populations matched exactly, would this model establish zero conductivity?',
          'The difference would vanish and the majority-only approximation would fail. Thermal excitation can still produce electron–hole pairs. The two populations can be equal and nonzero while preserving charge neutrality. Their mobilities and densities are needed before assigning a conductivity.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
