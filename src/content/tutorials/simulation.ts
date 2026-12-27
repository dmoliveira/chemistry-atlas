import type { Tutorial } from './types.ts'

export const tutorials = {
  potential: {
    concept: {
      heading: 'What does a pair potential measure?',
      paragraphs: [
        'Imagine two particles initially far apart. Choose the energy of that separated pair as zero. Bringing them closer may lower the energy. The negative value describes a configuration below the chosen reference. It does not tell you which way the particles will move until you know the local slope.',
        'Near the bottom of the well, a small displacement in either direction raises the energy. At the bottom the net force vanishes. On the short-distance side the force pushes the particles apart. On the long-distance side it pulls them together.',
        'The Lennard–Jones model uses two inverse powers of separation. The sixth-power attraction captures a characteristic long-distance dependence of dispersion between simple neutral species. The twelfth-power repulsion provides a steep wall. The parameters represent a particular model and set of units.',
        'In a many-particle calculation the energy of a particle depends on its neighbours. Even if one pair is at the bottom of its well, the sum of the forces from all other particles can move it. A stable arrangement balances the complete force on every particle.',
      ],
    },
    method: {
      heading: 'Locate the minimum without differentiating',
      paragraphs: [
        'Call the sixth power of the size-to-distance ratio y. The twelfth-power term is then y squared. Divide the potential by four times the well depth. The remaining expression is y² − y. Add and subtract one quarter to write it as (y − 0.5)² − 0.25.',
        'A square cannot be negative. The expression is smallest when y equals one half. The potential at that point is minus the well depth. To recover the distance, invert the sixth power. The separation is the size parameter multiplied by the sixth root of two.',
        'The zero at finite separation occurs when y equals one. This gives a separation equal to the size parameter. At twice that separation y is 1 / 64. The potential divided by the depth is then 4 × (1 / 4,096 − 1 / 64), about −0.0615.',
        'This form gives a practical test for a simulator. At the same ratio of distance to size, changing the size parameter leaves the energy in units of the well depth unchanged. Multiplying the depth by two doubles every energy difference at fixed geometry.',
      ],
    },
    problem: {
      title: 'Audit a three-particle energy calculation',
      setup:
        'Three identical particles lie on a line at positions 0, 1 and 2 in units of the size parameter. Set the well depth to 1 kJ/mol and use the full Lennard–Jones potential for every distinct pair. A program reports a total energy of −0.12305 kJ/mol.',
      hint: 'List the three unordered pairs and their separations. At separation one the energy is zero. At separation two the scaled sixth-power term is 1 / 64.',
      parts: [
        [
          'Find the expected total and identify a likely error in the report.',
          'The two adjacent pairs each contribute zero. The end-to-end pair contributes 4 × (1 / 4,096 − 1 / 64) = −0.0615234 kJ/mol. The reported value is twice this. A loop over both orders of every pair would produce exactly that duplication.',
        ],
        [
          'Does zero energy for the adjacent pairs mean the middle particle feels no force from either of them?',
          'Each adjacent pair is on the repulsive side of its minimum, so each exerts a nonzero force. The two forces on the centre have equal magnitudes and opposite directions. Their sum vanishes by symmetry. Moving the middle particle slightly would break that cancellation.',
        ],
        [
          'What happens to the total energy if the whole line is translated by ten size units?',
          'The three separations are unchanged. The energy remains −0.0615234 kJ/mol. A translation test can reveal a potential that accidentally uses absolute coordinates. It would not expose the double counting, so keep the independent pair sum as well.',
        ],
      ],
    },
  },
  forces: {
    concept: {
      heading: 'Why does a force need both a magnitude and a direction?',
      paragraphs: [
        'A landscape of potential energy assigns one number to each position. The force points towards decreasing energy. On a flat region the slope is small. On a steep side the same displacement changes the energy more, so the force has a larger magnitude.',
        'In two dimensions, move a particle a tiny distance along the first axis while holding its second coordinate fixed. This gives one component of the gradient. Repeat along the second axis to find the other. Negating both components gives the force vector.',
        'For two interacting particles, the separation is a scalar. Differentiating the pair energy with respect to separation gives a radial force. To apply it to a particle, multiply by a unit vector along the chosen separation direction. The other particle receives the opposite force.',
        'A sign mistake can make the two particles accelerate together. A magnitude mistake can preserve equal and opposite forces but change the trajectory. Test the total force on an isolated pair and compare each component with a numerical derivative of the energy.',
      ],
    },
    method: {
      heading: 'Differentiate the pair model in reduced units',
      paragraphs: [
        'Set the size and well depth equal to one. The energy is four times the difference between the inverse twelfth and inverse sixth powers of distance. For an inverse power, differentiation brings down the negative exponent and increases the inverse power by one.',
        'Negate the derivative. The radial force becomes forty-eight times the inverse thirteenth power minus twenty-four times the inverse seventh power. A positive value increases separation under this sign convention. A negative value draws the pair together.',
        'At distance one the two contributions are 48 and −24, giving +24. At distance two the result is about −0.182. The zero lies between these points, at the sixth root of two. This is also the location found by minimising the energy.',
        'A quick implementation computes the inverse sixth power once. Twice its square minus the original value, multiplied by twenty-four and divided by distance, gives the same force. Returning to physical units multiplies the reduced force by well depth divided by the size parameter.',
      ],
    },
    problem: {
      title: 'Find a missing component of the gradient',
      setup:
        'In reduced units a model energy equals x² + 2xy + 2y². At position (1, 2) a program reports force (−2, −8). Assume both coordinates are independent Cartesian directions.',
      hint: 'For the first component hold y fixed and vary x. For the second component hold x fixed and vary y. The mixed term contributes to both.',
      parts: [
        [
          'Differentiate the energy and find the correct force.',
          'The derivative with respect to x is 2x + 2y. The derivative with respect to y is 2x + 4y. At (1, 2) they are 6 and 10, so the force is (−6, −10). The reported vector omits both contributions from the term 2xy.',
        ],
        [
          'Verify the first component with a centred displacement of 0.1.',
          'At (1.1, 2) the energy is 1.21 + 4.4 + 8 = 13.61. At (0.9, 2) it is 0.81 + 3.6 + 8 = 12.41. The difference divided by 0.2 is six. Negating gives −6, agreeing with the analytic result.',
        ],
        [
          'Why might tests on just one axis miss part of this defect?',
          'When y is zero, the missing term in the x component vanishes. A test that varies x on that axis and inspects only that component would pass. Test both components away from the axes, then compare with numerical gradients at several positive and negative coordinates.',
        ],
      ],
    },
  },
  verlet: {
    concept: {
      heading: 'Where does numerical energy drift come from?',
      paragraphs: [
        'Imagine a particle passing through the middle of a spring oscillation. Its speed is greatest there and its acceleration is momentarily zero. A moment later the restoring force opposes its motion. An update that held the old acceleration through a long interval would miss part of that change.',
        'A numerical integrator samples a continuous motion at discrete times. Each step introduces a small error in position and velocity. Whether the errors accumulate in a particular direction depends on the method. A smooth plot can hide a gradual gain or loss of energy.',
        'Velocity Verlet uses forces at both ends of the interval. For an isolated system with position-dependent forces, the sequence is symmetric in time. Starting from the final state and taking a step of the opposite duration recovers the starting state in exact arithmetic.',
        'Reversibility is a useful implementation test. Accuracy needs a separate comparison with a known solution or a smaller time step. A reversible method can still follow an inaccurate path when the step is too large to resolve the fastest motion.',
      ],
    },
    method: {
      heading: 'Derive the energy increase in explicit Euler',
      paragraphs: [
        'For the unit oscillator, write the new position as the old position plus step length times old velocity. The new velocity is the old velocity minus step length times old position. Both updates use only the old state.',
        'Square the two expressions and add them. The cross term from the position square is twice the step length times position times velocity. The velocity square contains the same term with the opposite sign. They cancel, leaving the old sum of squares multiplied by one plus the squared step length.',
        'The energy is half that sum. With step length 0.2, every step multiplies energy by 1.04. Ten steps starting at energy 0.5 give 0.5 × 1.04¹⁰, about 0.740. The growing energy is a property of the update and appears even in exact arithmetic.',
        'For a fair comparison, keep elapsed time fixed. Twenty steps of length 0.1 also reach time two. The factor per step is now 1.01 and the final energy is about 0.610. The smaller step reduces the drift. A different integrator can change the long-time behaviour more fundamentally.',
      ],
    },
    problem: {
      title: 'Run a Verlet step forward and backward',
      setup:
        'Use a unit oscillator with acceleration equal to minus position. Start at position 1 and velocity 0. Take one velocity Verlet step of duration 0.5. The exact energy is 0.5, and the exact position after the step is the cosine of 0.5 radians.',
      hint: 'For the reverse step use the final position and velocity as the starting state and change the sign of the step duration.',
      parts: [
        [
          'Calculate the intermediate velocity, final position and final velocity.',
          'The first half step gives −0.25. The position becomes 1 − 0.25 × 0.5 = 0.875. The new acceleration is −0.875. The second half step gives −0.25 − 0.875 × 0.25 = −0.46875.',
        ],
        [
          'Find the numerical energy and the error in position.',
          'The energy is half of 0.875² + 0.46875², about 0.49268. The exact position is about 0.87758, so the numerical value is low by about 0.00258. The energy error is about −1.46% of the initial energy.',
        ],
        [
          'Reverse the step. Does successful reversal imply exact motion?',
          'The negative half step adds 0.21875 to the velocity, recovering −0.25. The negative position step adds 0.125, recovering 1. The final half step restores zero velocity. Reversal succeeds despite the forward position and energy errors. It checks symmetry of the update.',
        ],
      ],
    },
  },
  'periodic-box': {
    concept: {
      heading: 'Why does a simulation need two versions of position?',
      paragraphs: [
        'A periodic box represents a repeating material. Imagine a row of identical tiles. A particle at the right edge of one tile has a copy at the left edge of the next. Drawing a single tile makes a crossing look like a jump. The continuous path crosses a shared boundary.',
        'For an interaction, you usually want the nearest separation. A particle close to the opposite edge can have a neighbouring copy just across the boundary. Using the long distance visible on the screen would omit a real short-range interaction in the periodic model.',
        'For transport, you need the cumulative displacement. A particle can travel through several tiles and return to its original displayed coordinate. The wrapped picture would show zero displacement. An unwrapped trajectory records how many whole tiles it crossed.',
        'These two requirements explain why a program often keeps a displayed position and a separate image counter. A single stored coordinate is sufficient for a snapshot of the local geometry. It can be insufficient for reconstructing the path that produced it.',
      ],
    },
    method: {
      heading: 'Reconstruct a path from consecutive frames',
      paragraphs: [
        'A line of length ten contains a walker seen at positions 8, 1, 4 and 7 in consecutive frames. Assume each true step has magnitude below five. The first displayed difference is −7. Adding a box length gives +3, the only displacement within the assumed limit.',
        'The next two differences are already +3. Start from 8 and accumulate the corrected steps. The unwrapped path is 8, 11, 14 and 17. Its displacement is +9, whereas the last displayed coordinate minus the first is −1.',
        'Taking the nearest image of the final displacement would still give −1. The correction belongs on each short interval before summing. The example shows how a particle can accumulate a displacement much larger than half a box.',
        'The assumption about step length is essential. A true step of −7 produces the same displayed endpoints as +3. If the frames are too far apart, no reconstruction from the wrapped positions alone can choose reliably between them. Save image counters or sample more often.',
      ],
    },
    problem: {
      title: 'Unwrap a two-dimensional trajectory',
      setup:
        'A rectangular periodic box has side lengths 12 nm and 8 nm. A particle is recorded at (10, 7), (1, 1), (4, 3) and (7, 5) in nanometres. Each true step is shorter than half the corresponding box length along each axis.',
      hint: 'Correct each coordinate difference independently. Add the corrected vectors before calculating the length of the net displacement.',
      parts: [
        [
          'Find the first displacement vector and the unwrapped second position.',
          'The displayed difference is (−9, −6). Add 12 along the first axis and 8 along the second to get (3, 2) nm. Starting at (10, 7) gives the unwrapped position (13, 9) nm.',
        ],
        [
          'Find the final displacement and its squared length.',
          'Each of the next two steps is also (3, 2) nm. The cumulative displacement is (9, 6) nm and the final unwrapped position is (19, 13) nm. The squared displacement is 9² + 6² = 117 nm².',
        ],
        [
          'Compare with the nearest displacement between the two endpoint snapshots.',
          'Subtracting the displayed endpoints gives (−3, −2) nm. These components are already within the nearest-image limits. Their squared length is 13 nm², a factor of nine smaller than the true squared displacement. This is the correct distance between nearest copies, but the wrong transport statistic.',
        ],
      ],
    },
  },
  neighbours: {
    concept: {
      heading: 'What does a neighbour list promise?',
      paragraphs: [
        'A short-range force model ignores pairs beyond a chosen distance. Checking every pair at every step would still require a distance calculation for many particles that cannot interact. A neighbour list stores candidates that might matter before the next rebuild.',
        'Build the list with a margin outside the force range. At each integration step, examine the stored candidates and apply the force only when their current separation satisfies the force cutoff. The extra margin changes the work done by the search. It does not extend the physical interaction.',
        'One way to construct the list divides space into boxes at least as wide as the search radius. For a particle in one box, only that box and its adjacent boxes can contain candidates. Periodic boundaries make the boxes at opposite edges neighbours too.',
        'The method depends on density and geometry. A very crowded box can still require many comparisons. With a tiny number of boxes, several directions may wrap to the same box. Avoid counting the same pair twice when traversing the periodic neighbours.',
      ],
    },
    method: {
      heading: 'Derive a safe rebuild criterion from particle motion',
      paragraphs: [
        'Suppose a pair was excluded at the last build because its separation exceeded the cutoff plus the margin. To enter the force range, its separation must shrink by more than the margin. The greatest possible shrinkage is bounded by the sum of the two particles’ displacements.',
        'If no particle has moved more than 0.08 nm, the two displacements can sum to at most 0.16 nm. With a margin of 0.20 nm, no omitted pair can yet be inside the cutoff. This bound holds even when the particles move directly towards one another.',
        'If the two largest displacements are 0.12 and 0.05 nm, their sum is 0.17 nm. A bound using twice the largest displacement would trigger a rebuild early. Using the two largest values can save a rebuild if both are tracked reliably.',
        'Measure displacement from the previous build, using a continuous representation across periodic boundaries. A moving or deforming box can also alter separations. The simple criterion here assumes fixed box dimensions and a fixed search radius.',
      ],
    },
    problem: {
      title: 'Check whether a stored pair list is still safe',
      setup:
        'A fixed periodic box uses force cutoff 1.0 nm and search radius 1.30 nm. At the last rebuild a pair was 1.32 nm apart, so it was omitted. The largest two particle displacements since the build are 0.18 and 0.10 nm.',
      hint: 'Compare the sum of the two largest displacements with the margin. Then test a worst-case approach for the omitted pair.',
      parts: [
        [
          'Would the rule using twice the largest displacement rebuild? Would the tighter bound require it?',
          'Twice 0.18 is 0.36 nm, above the margin of 0.30 nm, so the simple rule rebuilds. The two largest displacements sum to 0.28 nm. That is below the margin, so the tighter bound still guarantees that all interacting pairs are listed.',
        ],
        [
          'Find the smallest possible current separation of the omitted pair.',
          'The pair can approach by at most 0.28 nm. Its current separation must therefore be at least 1.32 − 0.28 = 1.04 nm. It cannot yet contribute to the force. The actual separation may be greater if their motions were not directly towards each other.',
        ],
        [
          'If the smaller displacement grows to 0.15 nm, can the pair now be missed?',
          'The new bound is 0.18 + 0.15 = 0.33 nm. An approach along the joining line could leave a separation of 0.99 nm, inside the force range. Rebuild before the next force evaluation. A direct all-pairs calculation on a small system provides a useful reference test.',
        ],
      ],
    },
  },
  trajectory: {
    concept: {
      heading: 'What makes one saved frame informative?',
      paragraphs: [
        'Imagine a molecule trapped in one of two configurations for a long time. A simulation can save thousands of nearly identical snapshots before a rare transition occurs. The count of files grows rapidly. The evidence about the relative populations of the two configurations grows much more slowly.',
        'A time average is useful when the trajectory explores the states that matter for the observable. Short fluctuations around one configuration can give a precise local average. They cannot tell you how often the other configuration should occur if the run never visits it.',
        'Inspect the mean over successive intervals. A slow systematic change can indicate continuing relaxation. Repeated fluctuations around a stable level can still be correlated. Compare runs started from different configurations and check whether they reach similar regions.',
        'An uncertainty estimate belongs to a particular observable. The temperature might decorrelate quickly while a structural angle changes slowly. A block size chosen for temperature may be much too short for the angle or for a quantity depending on rare transitions.',
      ],
    },
    method: {
      heading: 'Estimate how many independent measurements a trace represents',
      paragraphs: [
        'A trajectory contains 3,600 production frames. The sample standard deviation of the observable is 1.2 units. Treating all frames as independent would give a standard error of 1.2 / 60 = 0.020 units.',
        'Split the frames into 36 consecutive blocks of 100. Suppose the standard deviation of the block means is 0.36. If these means are nearly independent, the standard error is 0.36 / 6 = 0.060 units. The uncertainty estimate is three times larger.',
        'Ask how many independent observations with standard deviation 1.2 would give that error. Divide 1.2 by 0.060 and square the result. The answer is 400 effective observations. This is a way to interpret the uncertainty, not a count of special frames to keep.',
        'Repeat the calculation at several block sizes. An estimate that grows and then levels off suggests that larger blocks have captured the slow fluctuations. Very few blocks make the estimate itself noisy. Independent runs help you check whether an apparent plateau is repeatable.',
      ],
    },
    problem: {
      title: 'Compare a long trajectory with independent restarts',
      setup:
        'After equilibration, a program records 2,400 frames. Their standard deviation is 0.90 units. Groups of 100 frames give 24 block means with standard deviation 0.24. Groups of 200 give 12 means with standard deviation 0.18. Four independent runs of the same duration have means 1.90, 2.00, 2.10 and 2.20.',
      hint: 'Divide each standard deviation by the square root of the corresponding number of observations. For the four runs, compute their own sample standard deviation first.',
      parts: [
        [
          'Compare the frame-based and two block-based estimates for a single run.',
          'The frame estimate is 0.90 / √2,400 ≈ 0.0184. The shorter-block estimate is 0.24 / √24 ≈ 0.0490. The longer-block estimate is 0.18 / √12 ≈ 0.0520. The last two agree more closely with one another than with the frame estimate.',
        ],
        [
          'Find the grand mean and its estimated standard error across the independent runs.',
          'The mean is 2.05. The four squared deviations sum to 0.050. Divide by three and take the square root to obtain a sample standard deviation of about 0.129. The standard error of the four-run mean is about 0.0645.',
        ],
        [
          'Why might the independent runs give a larger uncertainty than expected from the blocks?',
          'If the longer-block estimate described the entire between-run variation, averaging four independent runs would suggest 0.0520 / 2 = 0.0260. The larger observed spread could reflect slow changes beyond one run, different initial states or sampling variation across only four runs. Inspect the individual traces and add independent runs before claiming a precise mean.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
