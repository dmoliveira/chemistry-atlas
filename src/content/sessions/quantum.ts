import { number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  waves: {
    goal: 'Estimate the wavelength of a moving particle, choose a grid and recognise the limits of a classical analogy.',
    heading: 'What does it mean for an electron to behave like a wave?',
    explanation: [
      'Imagine sending electrons towards two narrow openings, one at a time. The first few events look like scattered dots. After many events a pattern develops. Some regions receive more hits than others because the two paths contribute amplitudes that can reinforce or cancel. Each detection is local even though the probabilities depend on the wave pattern.',
      'A wavelength gives the spacing over which a wave repeats its phase. For a travelling matter wave the momentum magnitude sets that spacing. A large momentum means a rapidly varying phase. An instrument with poor spatial resolution may average over the resulting pattern.',
      'At ordinary electron speeds the momentum is mass times speed. Substitute this into the wavelength expression to see why a light particle can show wave effects on the scale of atoms. Very fast electrons require relativistic momentum. Atoms also exhibit matter-wave interference when prepared under suitable conditions.',
      'To simulate a wave, distinguish the physical wavelength from the spacing between samples. Two samples per wavelength are a limiting sampling scale for a sinusoid. A numerical derivative usually needs many more. Verify the computed observable on finer grids instead of assuming a plot with smooth lines is accurate.',
    ],
    comparison: {
      title: 'Two scales of motion',
      setup:
        'Use Planck’s constant of about 6.626 × 10⁻³⁴ J·s. Compare a low-momentum electron with a small object of mass one gram moving at one metre per second.',
      columns: ['Quantity', 'Electron', 'Small object'],
      rows: [
        ['Momentum', '3.313 × 10⁻²⁴ kg·m/s', '0.001 kg·m/s'],
        ['Wavelength in metres', '2.00 × 10⁻¹⁰', '6.626 × 10⁻³¹'],
        ['Relative to a 0.20 nm spacing', 'Comparable', 'Much smaller'],
      ],
      conclusion:
        'The momentum scale makes the wavelengths differ by more than twenty powers of ten. Maintaining a reproducible phase relationship between paths is also difficult for a large object interacting with its surroundings.',
    },
    experiment: {
      prompt:
        'In Particle in a box select the wavefunction plot. Fix the length at 1 nm. Compare state 2 with state 4. Count the half-waves and infer each wavelength from the number that fit between the walls.',
      expected:
        'State 2 fits two half-waves, giving a wavelength of 1 nm. State 4 fits four, giving 0.5 nm. The standing wave has two opposite travelling components, so this wavelength describes a momentum magnitude rather than a single travel direction.',
    },
    investigation: {
      title: 'Choose a computational grid',
      brief:
        'A model electron has momentum 6.626 × 10⁻²⁴ kg·m/s. Use the rounded Planck constant in the lesson. A numerical code requires at least twenty intervals per wavelength.',
      steps: [
        {
          q: number(
            'What is the electron’s wavelength in nanometres?',
            0.1,
            'nm',
            'The ratio is 10⁻¹⁰ m, which is 0.100 nm.',
            0.0001,
          ),
          hint: 'Divide the Planck constant by momentum in SI units and multiply the result in metres by one billion.',
        },
        {
          q: number(
            'What is the largest grid spacing that meets the stated resolution requirement?',
            0.005,
            'nm',
            'The spacing must be at most 0.100 / 20 = 0.005 nm, or five picometres.',
            0.000001,
          ),
          hint: 'Divide the wavelength into twenty equal intervals.',
        },
      ],
      reflection:
        'The momentum doubles during a simulation. How should the grid change, and which result would you compare on a finer grid?',
      answer:
        'The shortest wavelength becomes 0.050 nm. Halve the spacing to 0.0025 nm for the same resolution. Compare a predicted interference maximum or a computed energy after refining again. A target sample count is a design choice, so a convergence check is still necessary.',
    },
  },
  probability: {
    goal: 'Normalise sampled amplitudes and estimate the probability of a region with unequal cell widths.',
    heading: 'Why must you multiply by the cell width?',
    explanation: [
      'The wavefunction is an amplitude. Squaring its magnitude gives a nonnegative density. In one dimension that density is probability per unit length. A density can exceed one in a chosen unit, just as a parcel can contain more than one gram per cubic centimetre. An integrated probability must lie between zero and one.',
      'Imagine a grid of cells with one representative amplitude in each. Multiply the squared magnitude by the width to approximate the probability in that cell. If two cells have equal density and one is three times wider, it contributes three times as much area.',
      'For an unnormalised wave, add these areas over the entire domain. Call the result S. Multiplying each amplitude by a common factor multiplies the integrated density by the square of that factor. To obtain unit total probability, divide each amplitude by the square root of S. A zero total indicates that no normalisable state has been captured.',
      'A sign or phase can matter even when the density at a point is unchanged. Adding two amplitudes before squaring allows interference. Adding their separate densities discards the cross term. Keep the original amplitudes until the physical measurement you intend to model is defined.',
    ],
    comparison: {
      title: 'Equal heights do not imply equal probabilities',
      setup:
        'Two cells have the same amplitude magnitude of one in a trial wave. Their widths are 0.20 and 0.80 nm. Use the same length unit throughout.',
      columns: ['Quantity', 'Narrow cell', 'Wide cell'],
      rows: [
        ['Squared magnitude', '1', '1'],
        ['Area', '0.20', '0.80'],
        ['Fraction of total', '20%', '80%'],
      ],
      conclusion:
        'The total area is already one in these units. Counting each sample equally would predict fifty percent in each cell. That answer would silently assume a uniform grid.',
    },
    experiment: {
      prompt:
        'In Particle in a box set length to 1 nm and choose state 1. Put the probe halfway along the box. Compare the density with the probability of finding the electron somewhere inside the whole box.',
      expected:
        'The central density is 2 per nanometre. The probability for the whole box is one. Near the centre a 0.01 nm interval contributes roughly 0.02 probability. The displayed height is a density, so it can exceed one.',
    },
    investigation: {
      title: 'Normalise a nonuniform grid',
      brief:
        'A trial wave is constant in each of two regions. Its amplitudes in the chosen units are +2 over 0.25 nm and −1 over 0.75 nm. Use the exact areas of these two rectangles for the calculation.',
      steps: [
        {
          q: number(
            'What is the total unnormalised area under the squared magnitude?',
            1.75,
            '',
            'The first area is 4 × 0.25 = 1. The second is 1 × 0.75 = 0.75. The total is 1.75.',
            0.001,
          ),
          hint: 'Square both amplitudes before weighting by the corresponding widths.',
        },
        {
          q: number(
            'What percentage of the normalised probability belongs to the first region?',
            57.142857,
            '%',
            'The first region contributes one part out of 1.75, or four sevenths of the total. That is about 57.14%.',
            0.01,
          ),
          hint: 'Divide the first area by the total area. The same scale factor multiplies both regions.',
        },
      ],
      reflection:
        'The second amplitude changes from −1 to +1. Which results stay fixed, and what could change if you superimpose another wave?',
      answer:
        'Each region retains its squared magnitude, so the area, normalisation factor and regional probabilities stay fixed. The relative sign has changed. Superimposing a second amplitude could produce constructive interference where the original wave gave destructive interference.',
    },
  },
  box: {
    goal: 'Derive the allowed wavelengths and energy spacings of a confined particle, then test a proposed transition.',
    heading: 'Why can’t the particle have zero energy?',
    explanation: [
      'For a perfectly confining one-dimensional box, the amplitude vanishes at both ends. A sine wave can vanish at both positions when a whole number of half-waves fits between them. The number of half-waves is the state index. The zero-index sine would be zero everywhere, so it cannot describe a particle.',
      'The wavelength equals twice the box length divided by the index. Substitute this into the matter-wave relation to find the momentum magnitude. The nonrelativistic kinetic energy equals momentum squared divided by twice the mass. These substitutions yield the energy formula below.',
      'This derivation also explains the positive ground-state energy. Even the longest allowed wavelength is finite. Its momentum magnitude is nonzero. A stationary state can have zero average momentum because opposite directions balance, while its average squared momentum remains positive.',
      'A photon absorbed in a transition between two levels must supply the energy difference. The level energies themselves depend on the chosen reference, but their difference survives a constant shift. A gap is a necessary condition for absorption. The interaction must also couple the two states.',
    ],
    comparison: {
      title: 'Two states in one box',
      setup:
        'Use the ground-state energy as the unit. Each additional half-wave introduces one more interior node. Count only zeros strictly inside the walls.',
      columns: ['Property', 'State 2', 'State 3'],
      rows: [
        ['Half-waves', '2', '3'],
        ['Interior nodes', '1', '2'],
        ['Energy above the interior potential', '4 ground-state units', '9 ground-state units'],
      ],
      conclusion:
        'The gap between the states is five ground-state units. The gap between states one and two is three. The spacings increase with the state index, even though the allowed spatial frequencies are equally spaced.',
    },
    experiment: {
      prompt:
        'Select state 3 in Particle in a box. Set the length to 1 nm and inspect the energy and node count. Double the length and compare both values. Look for density zeros near one third and two thirds of the box.',
      expected:
        'The energy falls from about 3.38 to 0.846 eV. The two interior nodes remain at the same fractions of the length. The slider uses whole percentages, so use the graph to locate the exact zeros.',
    },
    investigation: {
      title: 'Resize a quantum well',
      brief:
        'An ideal box has a ground-state energy of 0.25 eV at length L. The proposed detector uses the transition from state 2 to state 3. The width is then doubled while the particle mass stays fixed.',
      steps: [
        {
          q: number(
            'What is the original transition energy?',
            1.25,
            'eV',
            'The difference is 9 − 4 = 5. Five times 0.25 eV gives 1.25 eV.',
            0.001,
          ),
          hint: 'Compute the difference between the squared state indices and multiply by the ground-state energy.',
        },
        {
          q: number(
            'What is the new transition energy after doubling the length?',
            0.3125,
            'eV',
            'The gap is divided by four, giving 0.3125 eV.',
            0.0001,
          ),
          hint: 'All energies scale as the inverse square of the width. Apply the same factor to the gap.',
        },
      ],
      reflection:
        'A colleague claims the required photon wavelength should double. Test the claim using the inverse relation between energy and wavelength.',
      answer:
        'The gap is one quarter of its original value, so the photon wavelength must be four times as long. With the rounded conversion of 1,240 eV·nm, the wavelengths are about 992 and 3,968 nm. A real device would also need a transition with sufficient coupling.',
    },
  },
  eigen: {
    goal: 'Apply a discrete Hamiltonian, check an eigenvector and separate numerical residual from grid error.',
    heading: 'How does a row of a matrix represent curvature?',
    explanation: [
      'Sample a wave at equally spaced points. A straight line has a centre value equal to the average of its two neighbours. Subtract twice that average from twice the centre and the result is zero. At a positive peak the centre exceeds the average, so the negative second derivative is positive.',
      'The stationary Schrödinger equation uses this negative second derivative for kinetic energy. Multiply the stencil by the physical kinetic prefactor and add the potential times the centre sample. For a fixed potential the result is linear in the samples. Each row of the matrix performs this operation at one interior point.',
      'At the first interior point, the left neighbour is the prescribed wall value of zero. At the last point the right neighbour is zero. The unknown vector contains only interior samples. A grid with three interior points has four intervals across the physical box, which matters when computing the spacing.',
      'An eigenpair must satisfy every row with the same scale factor. Check the residual by subtracting the proposed energy times the vector from the matrix product. A small residual checks the discrete system. Refining the grid checks a different question, whether the discrete system approximates the intended continuous one.',
    ],
    comparison: {
      title: 'Three interior points',
      setup:
        'Ignore the common factor and use the matrix with diagonal two and adjacent entries minus one. Apply it to two vectors, with zero walls at either end.',
      columns: ['Quantity', 'One sign throughout', 'One sign change'],
      rows: [
        ['Input', '1, square root of two, 1', '1, 0, −1'],
        ['First output', '2 minus square root of two', '2'],
        ['Middle output', 'Twice square root of two minus two', '0'],
        ['Last output', '2 minus square root of two', '−2'],
      ],
      conclusion:
        'The first output vector is the input scaled by two minus the square root of two. The second scale factor is two. The middle row in the second case checks that the zero stays zero. Dividing by its input value would be undefined.',
    },
    experiment: {
      prompt:
        'In Particle in a box choose the wavefunction plot. Sample state 2 at 25%, 50% and 75% of the length. Compare the pattern of signs with the second vector above.',
      expected:
        'The samples are positive, zero and negative, with equal magnitudes at the two outer points. The analytic mode has the same shape at these grid points. Agreement of shapes does not imply exact agreement of discrete and continuous energies.',
    },
    investigation: {
      title: 'Find the missing scale factor',
      brief:
        'A box of length 1 nm is sampled at three interior positions. Its trial vector is (1, 0, −1). The two wall values are zero. Ignore the physical kinetic prefactor and consider only the negative second derivative.',
      steps: [
        {
          q: number(
            'What is the spacing between adjacent samples, including the walls?',
            0.25,
            'nm',
            'Three interior points divide the box into four equal intervals. Each interval spans a quarter of a nanometre.',
            0.0001,
          ),
          hint: 'Count the intervals, not the interior points. The walls are sample positions too.',
        },
        {
          q: number(
            'What eigenvalue does the negative second-derivative matrix give for this vector, including the spacing factor?',
            32,
            'nm⁻²',
            'The scale factor is 2 / 0.25² = 32 per square nanometre. The middle row stays zero because the neighbours cancel.',
            0.01,
          ),
          hint: 'The unscaled output is twice the input. Divide by the square of the spacing.',
        },
      ],
      reflection:
        'The continuous value for this mode is about 39.48 per square nanometre. Why can the matrix residual be zero while the energy estimate is biased?',
      answer:
        'The vector solves the three-point matrix problem exactly. The central difference uses a finite spacing, so it approximates the continuous curvature. Repeat with more interior points at the same physical length and compare the eigenvalue with the analytic result.',
    },
  },
  mo: {
    goal: 'Combine orbital amplitudes, compute bond order and explain the effect of adding an antibonding electron.',
    heading: 'What changes between the nuclei?',
    explanation: [
      'Take two real orbital amplitudes of equal magnitude at the midpoint of a bond. Add them with the same sign and the result doubles. Subtract them and it becomes zero. The two densities differ even though the original atomic orbitals had the same individual densities.',
      'Squaring a sum gives the two separate squared amplitudes plus twice their product. Squaring a difference changes the sign of that cross term. Normalisation also matters, especially if the orbitals overlap. The simple addition shows why keeping the signs can change the predicted density between nuclei.',
      'Concentrating density between the nuclei can lower the energy of a bonding combination. An antibonding combination has a node in that region in the simple symmetric case. Filling both states equally cancels their contributions to the elementary bond-order estimate.',
      'Use the energy ordering and spin constraints when filling a diagram. For a pair of equal-energy orbitals, separate electrons can occupy distinct states with parallel spins. Bond order alone misses that information. Two molecules with similar bond orders can have different magnetic responses.',
    ],
    comparison: {
      title: 'A change in occupancy',
      setup:
        'Compare two idealised states built from one bonding and one antibonding orbital. Ignore other orbitals. The second state has one additional electron.',
      columns: ['Quantity', 'Two electrons', 'Three electrons'],
      rows: [
        ['Bonding occupation', '2', '2'],
        ['Antibonding occupation', '0', '1'],
        ['Bond order', '1', '0.5'],
      ],
      conclusion:
        'The extra electron occupies the higher antibonding state because the bonding state is full. The estimated bond order decreases. The second configuration also has an unpaired electron.',
    },
    experiment: {
      prompt:
        'Choose ethene and ethane in the molecule viewer. Measure their carbon–carbon distances and compare their Lewis bond lines. Which property of the orbital calculation is absent from the picture?',
      expected:
        'The double bond in ethene is shorter in the model than the single bond in ethane. The viewer supplies geometry and bond lines. It does not show orbital phases or predict the energy of an added electron.',
    },
    investigation: {
      title: 'Inspect an orbital occupation report',
      brief:
        'A model lists six bonding electrons, two antibonding electrons and four nonbonding electrons. A second calculation adds one antibonding electron without changing any other occupation. Use the simple bond-order rule.',
      steps: [
        {
          q: number(
            'What is the initial bond order?',
            2,
            '',
            'Six minus two gives four excess bonding electrons. Dividing by two gives bond order two.',
            0.001,
          ),
          hint: 'Subtract antibonding occupation from bonding occupation. Omit nonbonding electrons.',
        },
        {
          q: number(
            'What is the bond order after the extra electron is added?',
            1.5,
            '',
            'The new difference is six minus three, giving bond order 1.5.',
            0.001,
          ),
          hint: 'The antibonding count has risen to three. Recalculate the difference.',
        },
      ],
      reflection:
        'A program reports the original value as four. Which occupation might it have counted incorrectly, and why is the answer not a bond energy?',
      answer:
        'Including four nonbonding electrons as bonding gives ten minus two, divided by two, which reproduces the incorrect value. Bond order is a count-based model. Energy depends on the actual electronic states, geometry, interactions and environment.',
    },
  },
  basis: {
    goal: 'Design a convergence study that separates basis error from solver tolerance and compares the property of interest.',
    heading: 'Why does a larger trial space help?',
    explanation: [
      'Suppose a program represents a wave by one adjustable function. Add a second function and allow its coefficient to be zero. The old wave is still available. The best energy within the enlarged space can therefore be lower or equal for the same variational ground-state problem.',
      'This reasoning requires nested trial spaces and a fixed Hamiltonian. Changing the geometry, boundary conditions or physical approximation changes the problem. Replacing the old functions with a different set may also remove the previous best trial. A monotonicity test then has a different meaning.',
      'Distinguish the iterative solver from the space in which it works. A good solver can find the best combination of a poor set of functions. A small residual within that space says little about the representation error outside it. Compare results across several spaces with each solver sufficiently converged.',
      'A calculation often needs an energy difference between two structures. Large changes in both energies can cancel in the difference. Small changes can also reinforce one another. Check the actual observable and report the cost of each refinement.',
    ],
    comparison: {
      title: 'Follow an energy difference',
      setup:
        'A fixed calculation produces the following synthetic energies in electronvolts. Compare a small basis and a larger nested one for structures A and B.',
      columns: ['Property', 'Small basis', 'Larger basis'],
      rows: [
        ['Energy of A', '−12.00 eV', '−12.30 eV'],
        ['Energy of B', '−11.70 eV', '−12.02 eV'],
        ['B minus A', '+0.30 eV', '+0.28 eV'],
      ],
      conclusion:
        'The individual estimates change by about three tenths of an electronvolt. Their difference changes by two hundredths. This does not guarantee that the difference is converged. A third basis or a benchmark could reveal a further change.',
    },
    experiment: {
      prompt:
        'In Particle in a box keep the length at 1 nm and compare states 1 and 2. Does selecting the higher state represent an improvement in the basis for the lower state?',
      expected:
        'The energy increases by a factor of four because the selected physical state changes. Both are exact solutions of the ideal box model. A convergence test would hold the state fixed while refining its numerical representation.',
    },
    investigation: {
      title: 'Decide whether to refine again',
      brief:
        'A calculation uses nested trial spaces. The smaller basis gives energies of −9.80 eV for A and −9.65 eV for B. The larger gives −9.96 and −9.83 eV. A design decision needs the change in the energy difference to be below 0.01 eV.',
      steps: [
        {
          q: number(
            'What is the larger-basis energy difference, B minus A?',
            0.13,
            'eV',
            'Subtracting −9.96 from −9.83 gives +0.13 eV. A remains lower in energy.',
            0.001,
          ),
          hint: 'Subtract the energy of A from the energy of B, preserving the negative signs.',
        },
        {
          q: number(
            'By how much did the difference change in absolute value?',
            0.02,
            'eV',
            'The difference fell from 0.15 to 0.13 eV. The change is 0.02 eV, above the requested tolerance.',
            0.0001,
          ),
          hint: 'The smaller-basis difference is 0.15 eV. Compare it with the new value.',
        },
      ],
      reflection:
        'A third calculation raises the estimate for A by 0.04 eV. What would you investigate before accepting that result?',
      answer:
        'Check whether the geometry, Hamiltonian and boundary conditions stayed fixed and whether the third space actually contains the second. Verify the solver residual and the convergence of the minimum. A true increase would contradict the nested variational prediction under those assumptions.',
    },
  },
} satisfies Record<string, Session>
