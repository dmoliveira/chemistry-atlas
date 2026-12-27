import { tutorials } from './tutorials/quantum.ts'
import { further } from './further/quantum.ts'
import { sessions } from './sessions/quantum.ts'
import { type Lesson, choice, number } from './schema.ts'
export const quantum: Lesson[] = [
  {
    id: 'waves',
    session: sessions.waves,
    tutorial: tutorials.waves,
    further: further.waves,
    title: 'Matter waves & length scales',
    ask: 'Why do electrons reveal crystal structure while a rolling ball usually looks classical?',
    idea: 'A particle with momentum magnitude p has a de Broglie wavelength h/p. Interference becomes conspicuous when that wavelength is comparable with the relevant spacing. Large everyday objects have very short wavelengths at ordinary speeds and interact strongly with their surroundings.\n\nFor a nonrelativistic particle, p = mv. Use SI units with Planck’s constant in joule seconds. The wave description predicts a distribution of detection events. A single detected electron still arrives at a particular place.',
    rule: 'λ = h / p     ·     h ≈ 6.626 × 10⁻³⁴ J·s',
    revisit: 'photons',
    pause:
      'How does your answer compare with atomic length scales? Predict what happens if momentum increases.',
    worked: [
      'A model electron has momentum 3.313 × 10⁻²⁴ kg·m/s.',
      'Divide h by the momentum. The units reduce to metres, giving λ = 2.00 × 10⁻¹⁰ m.',
      'That is 0.200 nm, comparable with interatomic spacings in many crystals. Doubling momentum halves the wavelength.',
    ],
    connection:
      'Before discretising a wave, estimate the shortest wavelength you expect. A grid spacing comparable with that wavelength cannot resolve the oscillation accurately.',
    hints: [
      'Momentum times wavelength is constant. If one factor increases, adjust the other to keep their product unchanged.',
      'Planck’s constant has units of kilogram metres squared per second. Which quantity would leave exactly a length after division?',
    ],
    checks: [
      number(
        'A wave has λ = 0.6 nm. What is λ after tripling the momentum?',
        0.2,
        'nm',
        'Wavelength is inversely proportional to momentum.',
        0.001,
      ),
      choice(
        'Which quantity belongs under Planck’s constant in the de Broglie equation?',
        'Momentum magnitude',
        'Temperature',
        'Electric charge',
        'The product of momentum and wavelength has units of action.',
      ),
    ],
    recall: [
      'When is wave interference easiest to observe?',
      'When the wavelength is comparable with the scale of the structure it encounters.',
    ],
  },
  {
    id: 'probability',
    session: sessions.probability,
    tutorial: tutorials.probability,
    further: further.probability,
    title: 'Normalising a wavefunction',
    ask: 'Can a negative wavefunction value imply a negative probability?',
    idea: 'A wavefunction ψ is an amplitude and can have a sign or a complex phase. The probability density is its squared magnitude. For a particle in one dimension, the integral of this density over an interval is the probability of finding the particle there. For a narrow grid cell, the probability is approximately the density at its centre times its width. Adding these areas gives a numerical approximation to the integral. Density has inverse length units, so its numerical value can exceed one.\n\nNormalisation requires the total probability over the full domain to be one. On a uniform grid, include the cell width when approximating the integral. A smaller grid spacing changes the number of samples per unit length.',
    rule: '∫ |ψ(x)|² dx = 1     ·     P(region) ≈ Σ |ψᵢ|² Δx',
    revisit: 'orbitals',
    pause:
      'Which cell should be more probable? Check that a sign change cannot create a negative probability.',
    worked: [
      'A toy grid has two cells of width 0.5 nm with raw amplitudes 1 and −2 in matching units.',
      'The weighted sum of squares is (1 + 4) × 0.5 = 2.5. Divide each amplitude by √2.5.',
      'The cell probabilities become 0.2 and 0.8. Both are positive and they sum to one.',
    ],
    connection:
      'For complex arrays use the conjugate product. Squaring a complex value directly can give a negative real part. Test the integrated density after every normalisation step.',
    hints: [
      'All disjoint possibilities must add to one. Group the two specified cells before finding the remainder.',
      'Write the modulus squared of both functions. Compare what happens to the sign when you multiply by the complex conjugate.',
    ],
    checks: [
      number(
        'A normalised state puts probabilities 0.2 and 0.3 in two disjoint cells. What is the probability outside both?',
        0.5,
        '',
        'Subtract 0.2 + 0.3 from one.',
        0.001,
      ),
      choice(
        'What happens to the density if ψ is replaced by −ψ throughout?',
        'It stays identical',
        'It becomes negative',
        'It doubles',
        'The absolute square is invariant under an overall change of sign.',
      ),
    ],
    recall: [
      'Why multiply by grid spacing in a probability sum?',
      'Density is per unit length. Integrating it over a cell yields probability.',
    ],
  },
  {
    id: 'box',
    session: sessions.box,
    tutorial: tutorials.box,
    further: further.box,
    title: 'A particle in a box',
    ask: 'Why does squeezing an electron into a shorter region increase its lowest allowed energy?',
    idea: 'For a particle confined between infinitely high walls at x = 0 and x = L, the wavefunction must vanish at each wall. Inside the box the allowed states are standing sine waves. An integer number n of half-wavelengths fits into L. The zero function cannot be normalised, so n starts at one.\n\nMomentum scale increases as the wavelength shortens. The kinetic energy therefore grows with n² and falls with L². This idealised model captures confinement trends while ignoring finite barriers and interactions with other particles.',
    rule: 'ψₙ = √(2/L) sin(nπx/L)     ·     Eₙ = n²h² / (8mL²)',
    revisit: 'waves',
    pause:
      'If you double the width, how do both energy levels and the gap change? Trace the exponent on L.',
    worked: [
      'Use E₁ as the energy unit. The second and third states have energies 4E₁ and 9E₁.',
      'The energy gap from the first to the second state is 3E₁. From the second to the third it is 5E₁.',
      'Doubling L divides all these energies and gaps by four for the same particle.',
    ],
    connection:
      'The boundaries quantise the allowed spatial frequencies, much like a sine basis in signal processing. Plot the amplitude and its square for n = 1, 2 and 3 to see what sign information is lost.',
    hints: [
      'Draw four successive half-waves between the walls. Count the zero crossings strictly between the ends.',
      'Cancel the factors shared by the two energies, including the width. Keep the power on the state index.',
    ],
    checks: [
      number(
        'How many interior nodes are in the n = 4 state of a 1D infinite square well?',
        3,
        'nodes',
        'The sine crosses zero at three interior positions. Wall nodes are excluded.',
      ),
      number(
        'For a particle in a 1D infinite square well of fixed width, what is E₃ / E₁?',
        9,
        '',
        'The mass and length factors cancel. Only the squared quantum numbers remain, 3² / 1².',
      ),
    ],
    recall: [
      'How does a fixed state’s energy scale with box length?',
      'It is proportional to the inverse square of the length.',
    ],
  },
  {
    id: 'eigen',
    session: sessions.eigen,
    tutorial: tutorials.eigen,
    further: further.eigen,
    title: 'From derivatives to a matrix',
    ask: 'How can a computer find a standing wave without being given the sine formula?',
    idea: 'A matrix acts on a column of numbers by taking a sum of products for each row. If the result is a scaled copy of the same nonzero column, the column is an eigenvector and the scale factor is its eigenvalue.\n\nThe stationary Schrödinger equation is an eigenvalue problem. Acting on an allowed state with the Hamiltonian returns the same state scaled by its energy. On a one-dimensional grid, replace the second derivative with the central difference of neighbouring samples.\n\nFor a constant zero potential inside hard walls, the negative second derivative becomes a tridiagonal matrix. The diagonal entries are two and the adjacent entries are minus one, with a common factor carrying the physical units. Boundary samples are fixed at zero. Finer grids should bring the lowest numerical energies closer to the analytic values.',
    rule: '−ψ″ᵢ ≈ (2ψᵢ − ψᵢ₋₁ − ψᵢ₊₁) / Δx²',
    revisit: 'box',
    pause:
      'Try a vector whose entries have opposite signs. Would a larger change between neighbours raise or lower the discrete kinetic energy?',
    worked: [
      'With two interior grid points, ignore the common energy factor. The matrix rows are (2, −1) and (−1, 2).',
      'Act on the vector (1, 1). The output is (1, 1), giving eigenvalue 1.',
      'Act on (1, −1). The output is (3, −3), giving eigenvalue 3. The state with a sign change has higher discrete energy.',
    ],
    connection:
      'A tridiagonal matrix has only about 3N nonzero entries. Store its diagonals or compute matrix–vector products using neighbours directly to avoid an N² array.',
    hints: [
      'For the negative second derivative use twice the centre minus both neighbours, divided by the spacing squared.',
      'To isolate a grid effect, change the spacing while keeping the same physical system. Look for convergence.',
    ],
    checks: [
      number(
        'With neighbours both zero, ψᵢ = 3 and Δx = 1, estimate −ψ″ᵢ.',
        6,
        '',
        'Compute 2 × 3 − 0 − 0.',
      ),
      choice(
        'Which check tests discretisation error?',
        'Refine the grid and compare a low energy',
        'Round more decimals in the output',
        'Change the chart colours',
        'Grid convergence separates numerical resolution from display precision.',
      ),
    ],
    recall: [
      'What does an eigenvalue of the Hamiltonian represent?',
      'An allowed energy of the corresponding stationary state.',
    ],
  },
  {
    id: 'mo',
    session: sessions.mo,
    tutorial: tutorials.mo,
    further: further.mo,
    title: 'Combining atomic orbitals',
    ask: 'Why can adding an electron sometimes weaken a bond?',
    idea: 'When two atomic orbitals of compatible symmetry interact, combinations can increase or reduce electron density between the nuclei. A bonding combination is usually lower in energy, while an antibonding one has a node between the centres and is higher in energy. Two input orbitals give two independent combinations.\n\nIn a simple molecular orbital diagram, fill lower states first subject to spin restrictions. A useful bond-order estimate counts bonding and antibonding occupations. Nonbonding electrons do not enter the difference. Use this model to interpret electronic structure. Measuring bond strength requires separate evidence.',
    rule: 'Bond order = (bonding electrons − antibonding electrons) / 2',
    revisit: 'orbitals',
    pause:
      'Would a filled antibonding orbital cancel all or part of the contribution of a filled bonding orbital?',
    worked: [
      'In H₂, two electrons fill the bonding combination of the two 1s functions. Bond order is (2 − 0) / 2 = 1.',
      'In H₂⁺, one electron remains in the bonding level. Bond order falls to ½.',
      'A hypothetical filling with two bonding and two antibonding electrons gives zero net bond order in this model.',
    ],
    connection:
      'Preserve phases when combining orbital arrays. Adding probability densities directly would discard the interference term that distinguishes bonding and antibonding combinations.',
    hints: [
      'First find the excess of bonding over antibonding electrons. Each pair of excess electrons contributes one bond unit.',
      'Track just the added electron in the subtraction. Its contribution has a negative sign and the entire difference is halved.',
    ],
    checks: [
      number(
        'Six bonding and two antibonding electrons give which bond order?',
        2,
        '',
        'Subtract two from six then divide by two.',
      ),
      choice(
        'One electron enters an antibonding orbital. How does the estimated bond order change?',
        'It falls by ½',
        'It rises by ½',
        'It always becomes zero',
        'The antibonding count enters with a factor of −½.',
      ),
    ],
    recall: [
      'Why do orbital amplitudes need to be combined before squaring?',
      'The cross term records constructive or destructive interference.',
    ],
    lab: 'molecules',
  },
  {
    id: 'basis',
    session: sessions.basis,
    tutorial: tutorials.basis,
    further: further.basis,
    title: 'Basis sets & convergence',
    ask: 'When do more digits in a computed energy actually mean a better result?',
    idea: 'A finite basis represents an orbital as a weighted sum of known functions. Coefficients are adjusted by solving an electronic structure problem. For the ground-state variational problem with the same Hamiltonian and nested trial spaces, expanding the space cannot raise the exact minimum because every earlier trial remains available.\n\nAn iterative solver may stop before reaching that minimum. A small numerical residual addresses solver error. Basis truncation and the approximation to electron interaction are separate sources of error. Test a quantity that matches the intended use, such as an energy difference.',
    rule: 'For a fixed variational problem     Ebest, larger space ≤ Ebest, smaller space',
    revisit: 'eigen',
    pause:
      'Does a small difference between consecutive trial spaces give a bound on the error still left? What else could you compare?',
    worked: [
      'Two nested trial spaces give ground-state estimates of −9.80 and −9.95 in the same energy units. The improvement is 0.15.',
      'A third gives −9.96. The change is now 0.01. This suggests reduced basis sensitivity for this observable.',
      'It does not bound all remaining error. Repeat the comparison for the property and structures of interest.',
    ],
    connection:
      'A convergence plot should include runtime and memory alongside the property. A tighter solver tolerance cannot compensate for a missing physical interaction.',
    hints: [
      'The larger space can still represent every old trial function. Consider using the old minimiser unchanged.',
      'Measure the distance between the two estimates on a number line. Distance has no sign.',
    ],
    checks: [
      choice(
        'For exactly minimised nested spaces and an unchanged Hamiltonian, what is possible?',
        'The minimum stays fixed or falls',
        'The minimum must rise',
        'Every computed property becomes exact',
        'The original optimum is still available in the larger space.',
      ),
      number(
        'A result changes from −12.47 to −12.50. Find the absolute change.',
        0.03,
        'energy units',
        'Take the magnitude of the difference.',
        0.0001,
      ),
    ],
    recall: [
      'Name two independent convergence checks.',
      'Vary the solver tolerance and the size or resolution of the representation separately.',
    ],
  },
]
