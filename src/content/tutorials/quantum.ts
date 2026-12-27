import type { Tutorial } from './types.ts'

export const tutorials = {
  waves: {
    concept: {
      heading: 'How do individual electrons build up an interference pattern?',
      paragraphs: [
        'Imagine a detector that records one small spot whenever an electron arrives. Send the electrons through an apparatus one at a time. The first few spots look scattered. After many arrivals, some regions fill in while others stay almost empty.',
        'A wave model assigns an amplitude to each route that can lead to a particular spot. Where two amplitudes arrive in phase, they add. Where equal amplitudes arrive with opposite signs, they cancel. The predicted count is proportional to the squared magnitude of their sum.',
        'For example, two equal real amplitudes of magnitude one produce a squared sum of four when they agree and zero when they oppose. If you simply added the two separate intensities you would get two in both places. The interference term carries information about their relative phase.',
        'For a crystal, different rows of atoms can scatter the electron wave. Changing the electron momentum changes its wavelength and therefore the phase difference between contributions. Sharp diffraction features give evidence of both the periodic structure and the wave behaviour.',
      ],
    },
    method: {
      heading: 'Choose an electron energy for a target wavelength',
      paragraphs: [
        'Start from a target wavelength of 0.100 nm. Convert it to 1.00 × 10⁻¹⁰ m. The momentum is Planck’s constant divided by this wavelength, or 6.626 × 10⁻²⁴ kg·m/s. A smaller feature would call for a shorter wavelength and greater momentum.',
        'For an electron of mass 9.11 × 10⁻³¹ kg, divide momentum by mass to get a speed near 7.27 million metres per second. This is about 2.4% of the speed of light. The nonrelativistic approximation is reasonable for this teaching estimate.',
        'The kinetic energy is momentum squared divided by twice the mass. Substituting gives about 2.41 × 10⁻¹⁷ J. Divide by 1.602 × 10⁻¹⁹ J per electronvolt to obtain about 150 eV. In this regime, doubling the momentum requires four times the energy.',
        'A useful check is to calculate the wavelength again at 600 eV. The momentum doubles and the wavelength halves to about 0.050 nm. At much higher energies, the relationship between energy and momentum needs a relativistic correction. The wavelength relation itself still uses momentum.',
      ],
    },
    problem: {
      title: 'Choose a beam and a grid for a diffraction model',
      setup:
        'An electron beam has wavelength 0.20 nm at kinetic energy 37.5 eV in a nonrelativistic model. A second beam has kinetic energy 150 eV. The numerical grid must have at least 12 intervals per wavelength across a region 3.0 nm long.',
      hint: 'Momentum scales with the square root of energy. Wavelength scales with the inverse of momentum. Count intervals across the region before counting sample points.',
      parts: [
        [
          'Find the second wavelength and the ratio of the two momenta.',
          'The energy ratio is 150 / 37.5 = 4. The momentum ratio is the square root of four, or two. The second wavelength is half the first, 0.10 nm. A fourfold energy increase only halves the wavelength.',
        ],
        [
          'Find the minimum number of intervals and endpoint-inclusive samples for each beam.',
          'The first beam fits 3.0 / 0.20 = 15 wavelengths, requiring 180 intervals and 181 samples. The second fits thirty wavelengths, requiring 360 intervals and 361 samples. Each complete grid has one more sample than intervals because both ends are included.',
        ],
        [
          'A two-dimensional square grid uses the same spacing on both axes. What happens to storage when you switch beams?',
          'The sample count rises from 181² = 32,761 to 361² = 130,321. Storage for a fixed number of bytes per sample grows by a factor of about four. Check wave accuracy by refining again, since twelve intervals per wavelength is a design criterion rather than a guarantee.',
        ],
      ],
    },
  },
  probability: {
    concept: {
      heading: 'What does a detector measure over a finite region?',
      paragraphs: [
        'Imagine a detector with two adjacent strips of different widths. One strip covers twice as much space as the other. If the density is uniform, the wider strip should register twice as many events over many trials. The height of the density plot is identical across both strips.',
        'When the density varies, divide a wide strip into many narrow pieces. Multiply each piece’s width by a representative density and add the contributions. As the pieces become finer this sum approaches the area under the curve. That area is a probability.',
        'A wavefunction contains information beyond the density. Multiplying the entire wave by minus one leaves all position probabilities unchanged. Changing the sign of one component before adding it to another can alter the interference pattern. The relative sign survives in the combined density.',
        'A stable normalisation routine should handle both positive and negative amplitudes. It should reject the all-zero input, because no finite scaling can turn its integral into one. For complex amplitudes, add the squares of the real and imaginary parts at each position.',
      ],
    },
    method: {
      heading: 'Normalise a rising wave on a finite interval',
      paragraphs: [
        'Use a dimensionless position x running from zero to one. Let the raw wave amplitude equal x. The raw density is x². To find the area from zero to a position b, integrate the square. Its antiderivative is x cubed divided by three, giving b cubed divided by three.',
        'Over the complete interval the area is one third. Multiply the amplitude by the square root of three. Squaring now gives density 3x², with total area one. Multiplying the original amplitude by three would instead give total area three.',
        'The probability of finding the particle in the left half is 0.5 cubed, or 0.125. The right half has probability 0.875. The two intervals have equal widths, but the wave favours the right side. A histogram from many measurements should reflect those unequal areas.',
        'The cumulative probability up to b is b cubed. You can invert it to sample positions in a simulation. Choose a uniformly distributed number between zero and one and take its cube root. For example, a random value of 0.125 maps to position 0.5.',
      ],
    },
    problem: {
      title: 'Choose quadrature weights for a sampled wave',
      setup:
        'A real wave is sampled at positions 0, 0.5 and 1 on a dimensionless axis. The raw amplitudes are 0, 1 and 2. Approximate the integral of the squared amplitude by the trapezoid rule on each interval. For comparison, the exact wave between samples is twice the position.',
      hint: 'Square the amplitudes first. The area of each trapezoid is its width multiplied by the average of its endpoint heights.',
      parts: [
        [
          'Estimate the total raw area and the amplitude scaling factor.',
          'The density samples are 0, 1 and 4. The first trapezoid has area 0.5 × 0.5 = 0.25. The second has area 0.5 × 2.5 = 1.25. The total is 1.50. Divide each amplitude by the square root of 1.50 to normalise under this quadrature.',
        ],
        [
          'What probability does the approximation assign to the left half?',
          'The proportion is 0.25 / 1.50 = 1 / 6, about 0.167. The remainder is 5 / 6. The endpoint weights are half the interior weight because each endpoint belongs to only one trapezoid.',
        ],
        [
          'Compare with the exact result and explain the difference.',
          'The exact density is proportional to x². The left half has probability 0.5 cubed, or 0.125. Straight lines between density samples sit above the curved profile. The approximation overestimates both areas by unequal proportions. A finer grid should bring the result closer to the analytic value.',
        ],
      ],
    },
  },
  box: {
    concept: {
      heading: 'What makes an energy level discrete?',
      paragraphs: [
        'Try to fit a wave between two walls. At the left wall its amplitude must vanish. A sine wave satisfies that condition if it starts at zero. At the right wall it must return to zero. Only particular wavelengths satisfy both conditions for a fixed separation.',
        'One half-wave fits in the lowest state. Two half-waves fit in the next. A wavelength that would place a crest at the right wall fails the boundary condition. Changing the width changes which wavelengths fit. The discrete energies follow from the permitted shapes.',
        'The standing wave can be written as a combination of waves travelling in opposite directions. Those components carry opposite momenta of the same magnitude. The average momentum is zero while the average squared momentum is positive. The kinetic energy therefore remains positive.',
        'If you lower the walls from infinite height, a wave can extend into the surrounding barrier. The simple sine-wave formula then changes. The infinite-wall model isolates the effect of confinement and provides a reference for testing a more realistic calculation.',
      ],
    },
    method: {
      heading: 'Build the energy formula from the boundary conditions',
      paragraphs: [
        'If n half-wavelengths fit into a length L, each half-wavelength has length L divided by n. The wavelength is twice L divided by n. The de Broglie relation then gives a momentum magnitude of n times Planck’s constant divided by twice L.',
        'Square that momentum and divide by twice the particle mass. The result has n squared in the numerator and eight times the mass times L squared in the denominator. This is the energy of the ideal box state. The factor eight includes the square of the two in the wavelength.',
        'To find the normalisation, average the squared sine over a whole number of half-waves. The average is one half. Across the entire interval, the unscaled area is L divided by two. Multiplying the amplitude by the square root of two divided by L makes the area one.',
        'The density of the first state is largest at the centre. The second state has a node there and two identical lobes on either side. Both have probability one half on each half of the box. A measurement that only distinguishes left from right would miss their different shapes.',
      ],
    },
    problem: {
      title: 'Design a box around a target transition',
      setup:
        'An ideal electron box of length 1.00 nm has ground-state energy 0.376 eV. A model needs the gap from state one to state two to be 0.752 eV. Assume the particle mass stays fixed. Use 1,240 eV·nm for the photon energy–wavelength product.',
      hint: 'The gap is three times the ground-state energy. Set the new gap equal to the old gap divided by the square of the length ratio.',
      parts: [
        [
          'Find the original gap and the required new length.',
          'At 1.00 nm the gap is (4 − 1) × 0.376 = 1.128 eV. The new gap is two thirds of that. The length must grow by the square root of 1.128 / 0.752, or about 1.225. The required length is about 1.225 nm.',
        ],
        [
          'Find the new ground-state energy and the photon wavelength for the desired gap.',
          'The ground-state energy is 0.752 / 3 ≈ 0.251 eV. The photon wavelength is 1,240 / 0.752 ≈ 1,649 nm. This is a wavelength associated with the energy difference. Whether a transition occurs also depends on the coupling to the light.',
        ],
        [
          'If the length is five percent larger than specified, how far does the gap move?',
          'Divide 0.752 by 1.05² to obtain about 0.682 eV. The gap falls by about 9.3%. A small dimensional error has nearly twice that fractional effect on energy. The wavelength increases by the factor 1.05².',
        ],
      ],
    },
  },
  eigen: {
    concept: {
      heading: 'What does a row of the Hamiltonian actually compute?',
      paragraphs: [
        'Suppose the wave is stored at three interior points between two hard walls. Each unknown is one sample of the same wave. Neighbouring samples determine the local curvature. The potential at each point contributes an additional term that depends only on the local sample.',
        'For a positive peak with two smaller neighbours, twice the central value minus the two neighbours is positive. At a trough it is negative. At a point on a straight segment it is zero. This is the numerator of a discrete negative second derivative.',
        'The Hamiltonian combines that curvature with the local potential. If the potential is higher at the middle point, the middle diagonal entry increases. The neighbour entries stay the same when spacing and mass remain fixed. A change in one input therefore has a predictable effect on the matrix.',
        'To recognise an eigenvector, compare the matrix result with the original vector. They must have the same shape up to a single multiplier. An entry that was zero must remain zero. Checking just one nonzero entry can miss a failure in another row.',
      ],
    },
    method: {
      heading: 'Assemble the three rows and recover the missing scale',
      paragraphs: [
        'Take a box of length one with three interior samples. The walls make four intervals, so the spacing is one quarter. Ignore the kinetic prefactor and set the potential to zero. Each row needs a diagonal entry of two and an entry of minus one for each interior neighbour.',
        'The first row is (2, −1, 0). The missing left neighbour is the zero wall. The middle row is (−1, 2, −1). The last row is (0, −1, 2). Multiplying by the vector (1, 0, −1) gives (2, 0, −2). The multiplier before scaling is two.',
        'The spacing squared is one sixteenth. Divide the multiplier by that value to get 32 in inverse squared length units. The exact continuous value for the second state is four times pi squared, about 39.48. A correct matrix eigenpair can still give a sizable error in the continuous energy.',
        'For the lowest state, the vector (1, square root of two, 1) gives a multiplier of two minus the square root of two. Scaling by sixteen gives about 9.373. The continuous value is pi squared, about 9.870. The lowest state is better resolved on this coarse grid.',
      ],
    },
    problem: {
      title: 'Test a grid by refining it once',
      setup:
        'Use a length-one box with zero wall values. For N interior points use spacing 1 / (N + 1). Set the angle to π / (N + 1) radians. The lowest discrete eigenvalue is (2 − 2 cos angle) divided by the squared spacing. The exact continuous value is about 9.8696.',
      hint: 'For three and seven interior points, the cosine arguments are pi divided by four and pi divided by eight. Multiply the corresponding numerators by sixteen and sixty-four.',
      parts: [
        [
          'Calculate the eigenvalue for three interior points and its absolute error.',
          'The cosine of pi divided by four is about 0.707107. The discrete value is 16 × (2 − 2 × 0.707107) ≈ 9.3726. The absolute error is about 0.4970.',
        ],
        [
          'Repeat with seven interior points. How much did the error fall?',
          'The cosine of pi divided by eight is about 0.923880. The new value is 64 × (2 − 2 × 0.923880) ≈ 9.7434. The absolute error is about 0.1262. Halving the spacing reduced the error by a factor of about 3.94.',
        ],
        [
          'Estimate the next error if this trend continues. What should you check before relying on that estimate?',
          'A further halving of the spacing suggests an error near 0.1262 / 4 ≈ 0.032. Test that estimate with fifteen interior points. The value is 256 × (2 − 2 cos(π / 16)) ≈ 9.8379, giving an error of about 0.0317. The estimate fits the lowest state. Higher states have shorter wavelengths and can require substantially finer grids.',
        ],
      ],
    },
  },
  mo: {
    concept: {
      heading: 'Why can a molecule have unpaired electrons even with an even total?',
      paragraphs: [
        'Combine orbitals from two atoms. The resulting molecular orbitals belong to the entire molecule. Some concentrate electron density between the nuclei. Others have a node between them. The energy ordering and the number of available states determine which combinations are occupied.',
        'When two molecular orbitals have equal energy, the usual ground-state filling places one electron in each with parallel spins before pairing. An even number of electrons can therefore leave two unpaired spins. The total electron count alone cannot predict magnetic behaviour.',
        'Oxygen is a useful example. A Lewis drawing with a double bond accounts for its valence electrons. A molecular orbital picture also explains why ordinary molecular oxygen is attracted to a magnetic field. Two electrons occupy separate antibonding orbitals of equal energy.',
        'A simple bond-order calculation captures the effect of those antibonding electrons on the net bond. It leaves their distribution among the individual orbitals unspecified. To predict the magnetic response, inspect the occupations and spins as well.',
      ],
    },
    method: {
      heading: 'Compare oxygen with two of its ions',
      paragraphs: [
        'Count only the valence orbitals in a simplified diagram of molecular oxygen. The bonding levels contain eight electrons. The antibonding levels contain four. Two of the latter are in a lower filled orbital and two occupy separate higher orbitals. The simple bond order is (8 − 4) / 2 = 2.',
        'Remove one of the higher antibonding electrons. The positive ion has eight bonding and three antibonding electrons. Its estimated bond order is 2.5. One unpaired electron remains. Removing an electron can strengthen a bond when the removed electron opposed bonding.',
        'Adding an electron to the neutral molecule gives the negative ion with five antibonding electrons. Its bond order falls to 1.5. Three electrons now occupy the two higher orbitals, leaving one unpaired electron.',
        'The two ions have the same number of unpaired electrons in this picture but different bond orders. The model suggests a trend in bond length and strength. For a quantitative prediction you would need an energy curve or experimental data.',
      ],
    },
    problem: {
      title: 'Interpret an orbital diagram with a degenerate pair',
      setup:
        'A model molecule has six bonding electrons and two electrons in a filled lower antibonding orbital. It also has a pair of higher antibonding orbitals at the same energy. Place two additional electrons in this pair using the usual ground-state filling rule. Ignore other levels.',
      hint: 'Use the total antibonding count for bond order. Use the occupation of each individual orbital for the number of unpaired electrons.',
      parts: [
        [
          'Find the bond order and number of unpaired electrons.',
          'There are four antibonding electrons altogether. The bond order is (6 − 4) / 2 = 1. The two upper electrons occupy separate orbitals, so two electrons are unpaired. A single filled upper orbital would give the same order but a different spin distribution.',
        ],
        [
          'What happens if one of the upper electrons is removed?',
          'Three antibonding electrons remain. The bond order becomes (6 − 3) / 2 = 1.5. The upper pair now contains only one electron, which is unpaired. The simplified diagram predicts a higher bond order for the ion.',
        ],
        [
          'What happens if the neutral molecule gains two electrons instead?',
          'Both higher orbitals become filled. Antibonding occupancy rises to six, matching the bonding count. The simple bond order falls to zero and all shown electrons are paired. Zero bond order in this limited model does not settle whether weaker interactions could still hold the atoms together.',
        ],
      ],
    },
  },
  basis: {
    concept: {
      heading: 'What does a calculation gain by adding a basis function?',
      paragraphs: [
        'Imagine fitting a curve with a straight line. Adding a quadratic term gives you another shape to try. The original line remains available by setting the new coefficient to zero. A larger orbital basis works similarly when it includes the entire earlier space.',
        'For a fixed Hamiltonian, the ground-state energy is the lowest energy obtainable from a normalised trial wave. The smallest energy within a restricted space can lie above that exact minimum. Enlarging the space gives more opportunities to lower the estimate.',
        'A finite calculation can appear to converge because each added function produces only a tiny improvement. This may mean the important missing shapes are still absent. Adding a function localised in a different region can matter more than adding many copies of a similar shape.',
        'A change in the interaction model is a different experiment. If you alter the Hamiltonian, the energy you are minimising has changed. The comparison between nested spaces then loses its guarantee. Keep the model, geometry and solver tolerance fixed while testing the basis.',
      ],
    },
    method: {
      heading: 'Evaluate a trial state in a two-function basis',
      paragraphs: [
        'Use two orthonormal functions. In their basis the Hamiltonian rows are (3, 1) and (1, 5) in energy units. A calculation restricted to the first function gives energy three. Now try a combination with coefficients 1 and −0.5.',
        'The matrix product gives (2.5, −1.5). Take the dot product with the original coefficients to get 2.5 + 0.75 = 3.25. The squared norm of the coefficients is 1 + 0.25 = 1.25. Divide the first result by the second to obtain trial energy 2.60.',
        'The smaller value shows how the second function helps. The two off-diagonal terms contribute a negative cross term when the coefficients have opposite signs. With the same positive magnitudes, the cross term would instead raise the energy.',
        'The exact lower eigenvalue of this two-dimensional matrix is four minus the square root of two, about 2.586. The trial is close but still above it. Its residual is also nonzero. The best energy in this two-function space can itself remain above the ground energy of a larger physical problem.',
      ],
    },
    problem: {
      title: 'Tell a basis error from a solver error',
      setup:
        'For the two-function matrix with rows (3, 1) and (1, 5), a solver returns coefficients (1, −0.5) and energy 2.60. A second run reports energy 2.586 and a much smaller residual using the same functions. A third run adds a new function and gives energy 2.50.',
      hint: 'Multiply the first vector by the matrix and subtract the claimed energy times the vector. Compare what changed between successive runs.',
      parts: [
        [
          'Find the residual vector of the first run.',
          'The matrix product is (2.5, −1.5). Multiplying the coefficients by 2.60 gives (2.60, −1.30). Subtraction gives (−0.10, −0.20). The vector has a valid trial energy but is not an exact eigenvector of this matrix.',
        ],
        [
          'Which change addresses the solver and which addresses the basis?',
          'The second run approaches the minimum in the original two-function space. The third explores a larger space and can lower the attainable minimum. The decrease from 2.586 to 2.50 is evidence of basis sensitivity if the Hamiltonian and solver accuracy were kept comparable.',
        ],
        [
          'A fourth run with an even larger nested basis gives 2.55. What should you investigate?',
          'A higher exact minimum would conflict with nesting at a fixed Hamiltonian. Check that the earlier basis is still present, the geometry and interaction model stayed fixed and the solver found the lowest state. Re-evaluate the third run’s vector in the fourth space with a zero coefficient for the new function.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
