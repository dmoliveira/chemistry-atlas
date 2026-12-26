import { number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  potential: {
    goal: 'Read an interaction curve, locate the stable separation and determine how the model parameters change its shape.',
    heading: 'How can zero energy coexist with a strong force?',
    explanation: [
      'Choose the energy of a widely separated pair as the reference. At short distances, overlapping electron clouds make close approach energetically costly. At larger distances, an attractive interaction lowers the energy. The Lennard–Jones model represents these tendencies with two terms of different powers.',
      'Use the dimensionless distance ratio to simplify the arithmetic. Let u equal the sixth power of the size parameter divided by the separation, with the ratio formed before taking the power. Subtract u from its square and multiply the entire difference by four times the well depth. This is a quadratic in u.',
      'Complete the square. Subtract one half from u, square the result and subtract one quarter. This gives the same quadratic in a form that makes its minimum easy to find. Its minimum is reached when u equals one half. That gives the well depth and the equilibrium separation in one calculation. At u equal to one, the energy crosses zero and the curve is still steep.',
      'The energy reference can be shifted by adding a constant. The force depends on the slope, so it is unaffected by that shift. A simulation that decides whether a pair attracts by looking only at the sign of energy will fail between the zero crossing and the minimum.',
    ],
    comparison: {
      title: 'Three separations, one interaction',
      setup:
        'Use a size parameter of 0.30 nm and a well depth of 2 kJ/mol. Compare the zero crossing with the minimum and with a separation twice the size parameter.',
      columns: ['Point', 'Energy', 'Force direction'],
      rows: [
        ['0.30 nm', '0 kJ/mol', 'Repulsive'],
        ['About 0.337 nm', '−2 kJ/mol', 'Zero'],
        ['0.60 nm', 'About −0.123 kJ/mol', 'Attractive'],
      ],
      conclusion:
        'At 0.60 nm the sixth-power ratio is one sixty-fourth. Its square is much smaller, so the attractive term dominates. The negative energy approaches zero as the distance grows.',
    },
    experiment: {
      prompt:
        'In Pair potential set the size to 0.30 nm and depth to 2 kJ/mol. Compare separation ratios 1.000, 1.122 and 1.123. Locate the change in force sign and compare it with the zero in energy.',
      expected:
        'The energy crosses zero at ratio one. The force is positive at 1.122 and negative at 1.123, bracketing the minimum near 1.12246. The small nonzero forces on either side reflect the finite resolution of the control.',
    },
    investigation: {
      title: 'Calibrate a pair model',
      brief:
        'A synthetic pair curve has minimum energy −3.0 kJ/mol at separation 0.449 nm. The zero crossing is at 0.400 nm and the energy at very large separation is zero. Use the Lennard–Jones model.',
      steps: [
        {
          q: number(
            'What is the positive well depth?',
            3,
            'kJ/mol',
            'The reference is zero and the minimum is minus three, giving a depth of 3 kJ/mol.',
            0.001,
          ),
          hint: 'Measure the energy difference between the separated pair and the minimum.',
        },
        {
          q: number(
            'What is the energy at twice the zero-crossing separation?',
            -0.18457,
            'kJ/mol',
            'The energy is 12 times the difference between one over 4,096 and one over 64. This gives about −0.18457 kJ/mol.',
            0.0002,
          ),
          hint: 'At twice the size parameter, the sixth-power ratio is one sixty-fourth. Square it for the repulsive term.',
        },
      ],
      reflection:
        'A code uses the minimum separation as the size parameter. Predict an observable symptom of that error.',
      answer:
        'The predicted zero crossing moves to 0.449 nm. The minimum then moves to about 0.504 nm. Test both landmarks separately. A correct well depth cannot compensate for an incorrectly scaled distance axis.',
    },
  },
  forces: {
    goal: 'Check a force against energy samples, quantify finite-difference error and choose a defensible step.',
    heading: 'What does a derivative test actually measure?',
    explanation: [
      'For a single coordinate, the force points in the direction of decreasing potential energy. For many coordinates, the gradient contains a derivative with respect to each. Check one component by displacing only its coordinate and leaving all the others fixed.',
      'A central difference uses two energy values on opposite sides of the same point. Their separation is twice the chosen displacement. A common programming error uses one displacement in the denominator and doubles the estimated force. Another error omits the negative sign and sends the particle uphill.',
      'To see the truncation error, take a potential equal to the cube of position. Expand the two sampled cubes. The terms even in the displacement cancel. After dividing by twice the displacement, the estimated slope is three times the position squared plus the displacement squared. The exact slope lacks that final term.',
      'Halving the displacement therefore quarters the error for this example in exact arithmetic. With finite precision, the two energy samples eventually become so similar that subtraction loses useful digits. Test several scales and compare with a known analytic derivative before choosing a step.',
    ],
    comparison: {
      title: 'The cost of a coarse step',
      setup:
        'Use the cubic potential at position one in reduced units. Its exact force there is −3. Compare two symmetric differences.',
      columns: ['Quantity', 'Displacement 0.20', 'Displacement 0.10'],
      rows: [
        ['Energy on the right', '1.728', '1.331'],
        ['Energy on the left', '0.512', '0.729'],
        ['Estimated force', '−3.04', '−3.01'],
      ],
      conclusion:
        'The absolute errors are 0.04 and 0.01. Halving the step has reduced the error by a factor of four. The test would also catch a sign reversal because both samples show energy rising to the right.',
    },
    experiment: {
      prompt:
        'In Pair potential set the size to 0.40 nm and depth to 1 kJ/mol. Read the energy at separation ratios 1.19 and 1.21. Estimate the force at 1.20 using their actual distance difference in nanometres.',
      expected:
        'The two samples are 0.008 nm apart. The energy increases with separation here, so the force is attractive. The finite-difference result should be close to −5.52 kJ/(mol·nm). The ratio difference alone has no length units.',
    },
    investigation: {
      title: 'Debug a force calculation',
      brief:
        'A test potential is the cube of position in reduced units. The code evaluates it at 0.9 and 1.1 around position one. The energies are 0.729 and 1.331. A developer reports a force of +6.02.',
      steps: [
        {
          q: number(
            'What signed force follows from the symmetric difference?',
            -3.01,
            'reduced units',
            'Subtracting the energies gives 0.602. Dividing by 0.2 and changing the sign gives −3.01.',
            0.001,
          ),
          hint: 'Use the full interval from 0.9 to 1.1 and negate the slope.',
        },
        {
          q: number(
            'What absolute error remains relative to the exact force of −3?',
            0.01,
            'reduced units',
            'The estimate differs by 0.01. It points in the correct direction but slightly overestimates the magnitude.',
            0.0001,
          ),
          hint: 'Take the magnitude of the difference between the two signed forces.',
        },
      ],
      reflection: 'Which two errors could produce the reported +6.02? Propose a test to separate them.',
      answer:
        'Omitting the minus sign and dividing by 0.1 instead of 0.2 produces +6.02. Test a linear potential of known positive slope. A positive result exposes the sign error, and a magnitude twice the slope exposes the denominator error without any curvature effects.',
    },
  },
  verlet: {
    goal: 'Carry out a velocity Verlet step and compare integrators over the same elapsed time.',
    heading: 'Why does the method use two half steps?',
    explanation: [
      'Start with positions and velocities at the same instant. Evaluate the force at the current position and divide by the mass to obtain acceleration. During a short interval the acceleration may change as the particle moves. Using only its initial value throughout the step can introduce a systematic error.',
      'The first half step updates velocity using the old acceleration. This intermediate velocity moves the particle for the full interval. After the position changes, evaluate the force again. The second half step uses the new acceleration. The two halves together amount to using the average of the endpoint accelerations in the full velocity update.',
      'For the unit oscillator, acceleration equals minus position. The exact total energy is half the sum of the squared position and squared velocity. Explicit Euler uses old values in both updates. Each step increases that sum by a factor of one plus the squared step length.',
      'Velocity Verlet has a different energy behaviour in the stable regime. The numerical energy error can oscillate rather than grow continuously. This makes long trajectories more useful, but even a small energy error can coexist with a growing phase error.',
    ],
    comparison: {
      title: 'Compare equal elapsed times',
      setup:
        'Start at position one with zero velocity. Use step length 0.2 for ten steps or 0.1 for twenty steps. Both reach time two in the unit oscillator.',
      columns: ['Measure', 'Ten coarse steps', 'Twenty finer steps'],
      rows: [
        ['Euler final energy', 'About 0.7401', 'About 0.6101'],
        ['Verlet final energy', 'About 0.4959', 'About 0.4990'],
        ['Verlet final position', 'About −0.4192', 'About −0.4169'],
      ],
      conclusion:
        'The exact energy is 0.5 and the exact position is about −0.4161. The finer Verlet run improves both estimates here. Comparing the same number of steps at two step lengths would compare different physical times.',
    },
    experiment: {
      prompt:
        'In Spring integrator set step length 0.2 and inspect step 10. Then use step length 0.1 and inspect step 20. Switch between the position and total-energy plots.',
      expected:
        'Both runs reach elapsed time two. Euler energy drift falls from about 48.0% to 22.0%. The Verlet drift changes from about −0.82% to −0.21%. The smaller step costs twice as many updates for the same time.',
    },
    investigation: {
      title: 'Find a stale acceleration',
      brief:
        'A unit oscillator starts at position 1 and velocity 0. Its acceleration is minus its position. Apply velocity Verlet for a single interval of 0.20 reduced time units.',
      steps: [
        {
          q: number(
            'What is the new position?',
            0.98,
            'reduced units',
            'The half-step velocity is −0.10. It moves the particle by −0.02, giving the new position 0.98.',
            0.0001,
          ),
          hint: 'The initial acceleration is minus one. Find the half-step velocity, then move with that velocity for the full interval.',
        },
        {
          q: number(
            'What is the final velocity?',
            -0.198,
            'reduced units',
            'The new acceleration is −0.98. The final velocity is −0.10 plus −0.98 times 0.10, giving −0.198.',
            0.0001,
          ),
          hint: 'Recompute the acceleration at the new position. Use it for only the second half step.',
        },
      ],
      reflection:
        'A program returns −0.200 for the velocity. Explain which update it probably skipped and how you would verify the fix.',
      answer:
        'It probably used the initial acceleration for both half steps. Log the old and new forces. A test with constant acceleration would miss this error, so use a position-dependent force and compare each intermediate value against a hand calculation.',
    },
  },
  'periodic-box': {
    goal: 'Compute a minimum-image separation and reconstruct a continuous path from wrapped positions.',
    heading: 'Which copy of the particle is closest?',
    explanation: [
      'Imagine a one-dimensional box of length ten repeated along a line. A particle at position nine has copies at minus one, nineteen and other multiples of the box length. A particle at position one is closest to the copy at minus one. The short separation is two rather than eight.',
      'For a signed displacement from the first particle to the second, subtract their coordinates in that order. Divide the raw difference by the box length and round to the nearest integer. Subtract that many box lengths from the raw difference. The resulting displacement points from the first particle to the nearest image of the second.',
      'In a rectangular box apply the operation along each axis before finding the distance. A tilted cell can require a different nearest-image search. At exactly half a box length there are two equally close images, which is why a short-range cutoff should lie strictly below the half-length.',
      'Wrapped coordinates are useful for display. To measure how far a particle travelled, accumulate its crossings or use unwrapped positions. Applying the minimum image to just the first and last positions can erase several complete trips through the box.',
    ],
    comparison: {
      title: 'A crossing and a short move',
      setup:
        'Use a box of length ten. Compare a movement from 9 to 1 across the boundary with a movement from 1 to 3 inside the box.',
      columns: ['Quantity', 'Crossing', 'Interior move'],
      rows: [
        ['Raw displacement', '−8', '+2'],
        ['Box lengths removed', '−1', '0'],
        ['Nearest displacement', '+2', '+2'],
      ],
      conclusion:
        'Both steps move two units to the right if the closest image describes the true step. That inference requires sufficiently frequent sampling. A particle could also travel eight units to the left between the two observed positions.',
    },
    experiment: {
      prompt:
        'In Random walks select seed 1361. At 25 steps, inspect the first walker’s signed displacement in the downloaded data. Imagine displaying that position in a periodic box of length ten. Find the equivalent coordinate between zero and ten.',
      expected:
        'The walk lab reports unbounded displacements. The first walker has displacement three steps, so its wrapped position is three. Add or subtract multiples of ten until any coordinate lies in the half-open interval from zero to ten. Positions separated by a whole box length then coincide in the wrapped display.',
    },
    investigation: {
      title: 'A particle crosses a corner',
      brief:
        'In a rectangular periodic cell the x length is 10 nm and the y length is 8 nm. The first particle is at (9, 7) nm and the second at (2, 3.5) nm. Find the nearest displacement from the first to the second.',
      steps: [
        {
          q: number(
            'What is its signed x component?',
            3,
            'nm',
            'Adding one box length gives −7 + 10 = +3 nm.',
            0.001,
          ),
          hint: 'The raw x difference is minus seven. Find the closest image of the second particle along that axis.',
        },
        {
          q: number(
            'What is the full nearest distance?',
            4.6098,
            'nm',
            'The squared distance is 3² + 3.5² = 21.25 square nanometres. Its square root is about 4.6098 nm.',
            0.001,
          ),
          hint: 'The y component is −3.5 nm and already lies within half its box length. Combine the components using the Pythagorean theorem.',
        },
      ],
      reflection:
        'A proposed cutoff is 4.5 nm. Why is this a poor choice even when the current pair is outside it?',
      answer:
        'The short side is 8 nm, so a unique short-range image requires a cutoff below 4 nm. Other configurations can place more than one image within 4.5 nm. The current separation says nothing about that geometric restriction across the trajectory.',
    },
  },
  neighbours: {
    goal: 'Estimate pairwise work, choose a neighbour-list margin and test when a list must be rebuilt.',
    heading: 'Why can a distant pair suddenly matter?',
    explanation: [
      'A direct pair loop visits each unordered pair once. For each particle, there are all the others as possible partners. That count includes each pair twice. Dividing by two gives a quadratic cost as the population grows.',
      'With a short-range interaction, only nearby pairs contribute to the force at a given step. A spatial grid lets you search neighbouring cells for candidates. With bounded density and fixed interaction range, each site has a roughly bounded number of candidates. Dense clusters can weaken that performance assumption.',
      'A neighbour list keeps candidates beyond the cutoff by a margin called the skin. Reusing the list avoids finding new partners every step. The longer the margin, the more candidate distances must be checked. A smaller margin saves work per step but forces more frequent rebuilding.',
      'Suppose two particles just outside the stored range both move toward one another. Their separation can shrink by the sum of their individual displacements. Twice the largest displacement since the list was built is an upper bound on that shrinkage. Rebuilding at half the skin protects against a missed entrant in a fixed cell.',
    ],
    comparison: {
      title: 'One pair approaches the cutoff',
      setup:
        'Use a force cutoff of 1.0 nm and a skin of 0.2 nm. At the last build a pair lay 1.21 nm apart, just outside the listed range. Compare two motions straight towards each other.',
      columns: ['Quantity', 'Small displacements', 'Larger displacements'],
      rows: [
        ['Motion per particle', '0.08 nm', '0.12 nm'],
        ['New separation', '1.05 nm', '0.97 nm'],
        ['List action', 'Still safe for this pair', 'Rebuild needed'],
      ],
      conclusion:
        'The second motion brings an unlisted pair inside the force cutoff. A guard that checks only whether one particle moved the full skin would miss it. The change in separation can be twice the motion of one particle.',
    },
    experiment: {
      prompt:
        'In Pair potential set the size to 0.40 nm. Compare separations of 2.0 and 2.5 times that size. Does the force vanish exactly at the proposed cutoff of 1.0 nm?',
      expected:
        'At ratio 2.5 the distance is 1.0 nm and the attraction is small but nonzero. The displayed model has no abrupt cutoff. A truncated simulation must specify how it treats the potential and force near that boundary.',
    },
    investigation: {
      title: 'Size the candidate search',
      brief:
        'A periodic system contains 2,000 particles. A neighbour list stores pairs within 1.30 nm and forces act inside 1.00 nm. The largest displacement from the build positions is 0.16 nm.',
      steps: [
        {
          q: number(
            'How many distinct pairs would a direct all-pairs calculation visit?',
            1999000,
            'pairs',
            'There are 2,000 × 1,999 / 2 = 1,999,000 distinct pairs.',
            0,
          ),
          hint: 'Multiply the number of particles by the number of other particles. Divide by two to remove double counting.',
        },
        {
          q: number(
            'At what maximum displacement does the conservative rebuild rule trigger?',
            0.15,
            'nm',
            'The skin is 0.30 nm. The threshold is 0.15 nm, which the current 0.16 nm exceeds.',
            0.0001,
          ),
          hint: 'Subtract the cutoff from the list radius and halve the difference.',
        },
      ],
      reflection:
        'A particle moves 0.08 nm on each of two successive steps in the same direction. Explain why checking only its last step can miss a rebuild.',
      answer:
        'The relevant displacement is measured from the build position. After both steps the particle has moved 0.16 nm. A per-step check would see only 0.08 nm and miss the threshold crossing. Use unwrapped positions and account for any change of the box geometry.',
    },
  },
  trajectory: {
    goal: 'Use block means to estimate uncertainty and distinguish physical drift from correlated fluctuations.',
    heading: 'How many independent observations are in a trajectory?',
    explanation: [
      'Molecular simulations often save consecutive frames much closer in time than a slow property can relax. An energy or distance that is high in one frame may remain high in the next. A thousand similar frames may provide far fewer than a thousand independent observations.',
      'Inspect the start of the record. If the system is relaxing from an artificial initial arrangement, its early readings may have a different mean from later ones. Decide which region represents the intended state before reporting an average. Check several properties, because an apparently stable energy can hide a drifting structure.',
      'Divide the retained series into contiguous blocks of equal duration. Average within each block. If blocks are long compared with the correlation time, their means may be close to independent. Use the sample standard deviation of those means divided by the square root of the number of blocks.',
      'Increase the block length and inspect how the estimated standard error changes. A plateau can suggest that correlations are adequately accounted for. Very few remaining blocks give an unstable estimate. Compare independent trajectories where possible, especially for slow processes.',
    ],
    comparison: {
      title: 'The same record, two estimates',
      setup:
        'A stable synthetic trajectory contains 1,600 frames. Its frame standard deviation is 0.8. Grouping it into sixteen equal blocks gives a standard deviation of block means of 0.24.',
      columns: ['Quantity', 'Assume independent frames', 'Use block means'],
      rows: [
        ['Count', '1,600', '16'],
        ['Standard deviation', '0.8', '0.24'],
        ['Standard error', '0.020', '0.060'],
      ],
      conclusion:
        'The block calculation gives three times the uncertainty of the independent-frame estimate. Correlation can explain the difference. This comparison alone cannot establish that a hundred-frame block is long enough.',
    },
    experiment: {
      prompt:
        'In Spring integrator plot position using time step 0.10. Compare steps 1, 2 and 3 and then step 20. Switch to total energy. Which observation would be misleading as an independence test?',
      expected:
        'Adjacent positions change gradually. A stable energy is useful for testing the integrator but does not establish independent samples of position. This deterministic oscillator illustrates correlated motion and is not a statistical equilibrium sample.',
    },
    investigation: {
      title: 'Audit a simulation report',
      brief:
        'After discarding initial relaxation, a program stores 2,500 frames. Their sample standard deviation is 1.00 in reduced units. Twenty-five equal blocks have a standard deviation of means of 0.30. Assume those block means are nearly independent.',
      steps: [
        {
          q: number(
            'What error estimate would the independent-frame formula give?',
            0.02,
            'reduced units',
            'One divided by fifty gives 0.020. The formula assumes independence of all frames.',
            0.0001,
          ),
          hint: 'Use the square root of the frame count in the denominator.',
        },
        {
          q: number(
            'What standard error follows from the block data?',
            0.06,
            'reduced units',
            'The calculation is 0.30 divided by five, giving 0.060, three times larger.',
            0.0001,
          ),
          hint: 'Use the standard deviation of block means and the number of blocks.',
        },
      ],
      reflection:
        'A colleague proposes saving ten times as many frames over the same physical duration. Would that guarantee a smaller uncertainty?',
      answer:
        'Closer samples can contain nearly identical information. A longer trajectory or independent replicas can contribute new observations. Compare block estimates at the same physical block duration and check for drift before treating additional saved frames as a gain in precision.',
    },
  },
} satisfies Record<string, Session>
