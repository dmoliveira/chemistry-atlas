import { tutorials } from './tutorials/simulation.ts'
import { further } from './further/simulation.ts'
import { sessions } from './sessions/simulation.ts'
import { type Lesson, choice, number } from './schema.ts'
export const simulation: Lesson[] = [
  {
    id: 'potential',
    session: sessions.potential,
    tutorial: tutorials.potential,
    further: further.potential,
    title: 'A pair potential',
    ask: 'Can one curve describe both attraction at a distance and resistance to overlap?',
    idea: 'A potential energy function assigns a scalar to a configuration. In a pair model the total nonbonded energy is a sum over distinct pairs. A Lennard–Jones term uses a steep repulsive contribution at small separation and a weaker, longer-ranged attractive contribution. It is an empirical approximation for particular interactions.\n\nThe parameter ε is the depth of the energy well. The length σ is where the potential crosses zero. The minimum lies farther out at 2^(1/6)σ. A zero energy at a chosen reference does not imply zero force.',
    rule: 'U(r) = 4ε [(σ/r)¹² − (σ/r)⁶]',
    revisit: 'attraction',
    pause:
      'Is the energy at the minimum above or below the widely separated pair? Identify the sign of the well depth contribution.',
    worked: [
      'Set ε = 2 kJ/mol and σ = 0.30 nm. At r = σ, both terms equal one and U = 0.',
      'At r ≈ 1.12246σ = 0.337 nm the sixth-power term is ½ and its square is ¼.',
      'The energy is 4 × 2 × (¼ − ½) = −2 kJ/mol. Moving much farther apart returns U towards zero.',
    ],
    connection:
      'For each pair compute s² = σ² / r², then s⁶ = s² × s² × s². Reusing s⁶ avoids repeated general powers. Reject coincident sites before dividing.',
    hints: [
      'Set the distance ratio σ/r equal to one. Compare its sixth and twelfth powers before multiplying by the scale factor.',
      'The parameter ε measures depth down from a zero at very large separation. Put the minimum on that vertical energy scale.',
    ],
    checks: [
      number(
        'For a Lennard–Jones pair at r = σ with ε = 5, what is the potential energy?',
        0,
        'energy units',
        'Both powers are one and cancel.',
      ),
      number(
        'For a Lennard–Jones pair with ε = 3.2 kJ/mol, what is the minimum potential energy?',
        -3.2,
        'kJ/mol',
        'The minimum equals −ε.',
        0.001,
      ),
    ],
    recall: [
      'What is the difference between σ and the minimum separation?',
      'σ is the zero crossing. The minimum is at approximately 1.12246σ.',
    ],
  },
  {
    id: 'forces',
    session: sessions.forces,
    tutorial: tutorials.forces,
    further: further.forces,
    title: 'Forces from a gradient',
    ask: 'How can you test whether a coded force points in the right direction?',
    idea: 'The force on a coordinate is the negative derivative of potential energy with respect to that coordinate. A derivative is the local slope. Picture a small displacement and divide the change in energy by the distance moved along the axis. A positive slope gives a negative force. At a smooth local minimum the slope vanishes. Displacing slightly from a stable minimum typically produces a restoring force.\n\nCheck an analytic force using a symmetric finite difference. If the displacement is too large, curvature introduces error. If it is too small, nearly equal floating-point numbers cancel. Look for agreement over several step sizes.',
    rule: 'F(x) ≈ −[U(x+h) − U(x−h)] / (2h)',
    revisit: 'potential',
    pause: 'Which direction is downhill on this curve? Use it to check the sign of your force.',
    worked: [
      'At h = 0.01 nm a model gives U(x+h) = 1.21 and U(x−h) = 0.81 kJ/mol.',
      'The slope estimate is (1.21 − 0.81) / 0.02 = 20 kJ/(mol·nm).',
      'Negate the slope. The force component is −20 kJ/(mol·nm), directed towards smaller x.',
    ],
    connection:
      'Apply equal and opposite pair forces to the two participants. The sum of all internal forces in an isolated pairwise system should be close to zero.',
    hints: [
      'The two sample points are separated by twice h. Divide the energy difference by that distance, then reverse the slope’s sign.',
      'Imagine drawing a tangent at the bottom of a smooth well. Relate the slope of that line to the force.',
    ],
    checks: [
      number(
        'U(x+h) = 5, U(x−h) = 3 and h = 0.5 in reduced units. Estimate the force.',
        -2,
        '',
        'The central slope is 2 / 1 and force reverses its sign.',
      ),
      choice(
        'What is the force at a smooth local minimum?',
        'Zero',
        'Always attractive',
        'Equal to the well depth',
        'The first derivative vanishes at an interior smooth minimum.',
      ),
    ],
    recall: [
      'Why check several finite-difference step sizes?',
      'Large steps cause truncation error. Very small steps amplify roundoff.',
    ],
  },
  {
    id: 'verlet',
    session: sessions.verlet,
    tutorial: tutorials.verlet,
    further: further.verlet,
    title: 'One velocity Verlet step',
    ask: 'When do you recompute forces during a molecular dynamics step?',
    idea: 'Classical molecular dynamics evolves positions and velocities under a specified force model. Velocity Verlet applies a half-step velocity update using the current acceleration, advances the position with that intermediate velocity, then evaluates new forces. A second half-step uses the new acceleration.\n\nUse an integration interval small enough to resolve the fastest relevant motion. Even a stable-looking animation can have a biased trajectory. Check the behaviour of conserved quantities in a simple isolated system before adding temperature control.',
    rule: 'v½ = v + aΔt/2     ·     x′ = x + v½Δt     ·     v′ = v½ + a′Δt/2',
    revisit: 'forces',
    pause:
      'You have moved the particle. Which acceleration should drive the second half of the velocity update?',
    worked: [
      'For a unit-mass spring with a = −x, start at x = 1 and v = 0, with Δt = 0.2.',
      'The half velocity is −0.1. The new position is 1 − 0.1 × 0.2 = 0.98.',
      'Recompute a′ = −0.98. The final velocity is −0.1 − 0.098 = −0.198 in reduced units.',
    ],
    connection:
      'Cache the new forces for the next step. After initialisation the method needs one force evaluation per step for position-dependent forces.',
    hints: [
      'Start from the given velocity. Add the acceleration multiplied by half the time interval.',
      'The force depends on the particle’s location. Which value must you update before the new force is available?',
    ],
    checks: [
      number(
        'In velocity Verlet, with v = 2, a = 4 and Δt = 0.5 in reduced units, what is the half-step velocity?',
        3,
        '',
        'Apply the acceleration for half the time step, then add the old velocity. 2 + 4 × 0.25 = 3.',
      ),
      choice(
        'When is the new acceleration evaluated?',
        'After advancing position',
        'Before computing the initial force',
        'Only after the full trajectory',
        'It depends on the newly reached configuration.',
      ),
    ],
    recall: [
      'What is a useful diagnostic for an isolated conservative simulation?',
      'Track total energy over time and compare runs at smaller time steps.',
    ],
    lab: 'verlet',
  },
  {
    id: 'periodic-box',
    session: sessions['periodic-box'],
    tutorial: tutorials['periodic-box'],
    further: further['periodic-box'],
    title: 'Periodic boundaries',
    ask: 'Why can two particles drawn on opposite sides of a box be nearest neighbours?',
    idea: 'Periodic boundaries repeat the simulation cell. When a coordinate crosses one face it reappears at the opposite face. For short-range forces in an orthorhombic cell, use the closest periodic copy along each axis. This minimum-image convention avoids a false jump in separation at the boundary.\n\nFor a unique short-range image, keep the interaction cutoff below half the shortest box length. Long-range electrostatics need a different treatment. When measuring diffusion, track unwrapped positions so boundary crossings count as ordinary steps.',
    rule: 'Δxnearest = Δx − L round(Δx / L)',
    revisit: 'potential',
    pause:
      'Why can a negative displacement represent a positive distance? Which way did the shorter route go?',
    worked: [
      'A line of length 10 nm has particles at 0.4 and 9.7 nm. The direct displacement is 9.3 nm.',
      'Subtract 10 × round(0.93) to obtain −0.7 nm. The nearest distance is 0.7 nm.',
      'The negative sign records the shorter direction across the edge. Repeat the calculation independently for orthogonal coordinates.',
    ],
    connection:
      'Store image counters or unwrapped trajectories in the output. Computing a mean-square displacement from wrapped coordinates alone introduces jumps and false saturation.',
    hints: [
      'Compare the direct path with the path to one edge and back from the opposite edge. Use the shorter length.',
      'For this simple rule the cutoff must be strictly below half the shortest box length. Compare each option with that limit.',
    ],
    checks: [
      number(
        'In an 8 nm periodic line, what is the nearest distance between x = 1 and x = 7?',
        2,
        'nm',
        'Subtract 8 from the displacement 6 and take the magnitude.',
      ),
      choice(
        'Which cutoff satisfies the simple minimum-image rule for a 6 nm cube?',
        '2.5 nm',
        '3.5 nm',
        '6 nm',
        'Use a value below 3 nm, half the side length.',
      ),
    ],
    recall: [
      'Which coordinates belong in a long-time displacement calculation?',
      'Continuous unwrapped coordinates that retain box crossings.',
    ],
    lab: 'diffusion',
  },
  {
    id: 'neighbours',
    session: sessions.neighbours,
    tutorial: tutorials.neighbours,
    further: further.neighbours,
    title: 'Pair lists & computational cost',
    ask: 'How many distances does a direct simulation calculate at every step?',
    idea: 'With N particles, a direct calculation visits N(N−1)/2 distinct unordered pairs. For short-range interactions at fixed density, each particle has a roughly bounded number of nearby neighbours. Splitting space into cells makes it possible to find candidate pairs locally.\n\nA buffered neighbour list keeps pairs out to the force cutoff plus a margin called the skin. Rebuild it before motion could bring an omitted pair inside the force range. Truncating a potential changes the model and can introduce energy discontinuities. Compare the chosen cutoff with a reference.',
    rule: 'Simple rebuild criterion     2 × maximum displacement ≥ skin',
    revisit: 'periodic-box',
    pause: 'Can two approaching particles use up the buffer together? What displacement would each need?',
    worked: [
      'A direct loop over 1,000 particles checks 1,000 × 999 / 2 = 499,500 pairs.',
      'An average of 40 neighbours per particle corresponds to about 20,000 distinct nearby pairs.',
      'With a 0.20 nm skin, trigger a rebuild at a maximum displacement of 0.10 nm. Two particles could each approach by that much.',
    ],
    connection:
      'Benchmark list construction and evaluation together. A larger margin reduces rebuild frequency but increases the number of candidate pairs checked on every step.',
    hints: [
      'Each particle can pair with every particle except itself. Counting this way visits both A–B and B–A.',
      'Two particles can move towards each other simultaneously. Share the buffer distance equally between them.',
    ],
    checks: [
      number(
        'How many unordered pairs exist for 50 particles?',
        1225,
        'pairs',
        'Each of 50 particles has 49 possible partners. Divide by two to count each pair only once.',
      ),
      number(
        'For a 0.30 nm skin, what maximum displacement triggers the half-skin rule?',
        0.15,
        'nm',
        'Two partners could each move 0.15 nm towards the other and together use the entire 0.30 nm margin.',
        0.001,
      ),
    ],
    recall: [
      'When can local pair evaluation approach linear scaling?',
      'For fixed density, short-range interactions and efficient spatial search with bounded local occupancy.',
    ],
  },
  {
    id: 'trajectory',
    session: sessions.trajectory,
    tutorial: tutorials.trajectory,
    further: further.trajectory,
    title: 'Validating a trajectory',
    ask: 'Are ten thousand saved frames ten thousand independent measurements?',
    idea: 'Adjacent simulation frames usually resemble one another. A quantity with a long correlation time supplies fewer independent observations than the frame count suggests. First separate the initial relaxation from the region used for averages. Then inspect multiple observables for remaining drift.\n\nBlock averaging groups neighbouring frames into segments. Increase the block length and monitor the uncertainty estimated from block means. Very long blocks leave too few samples, so also compare independently initialised runs. Agreement is evidence about sampling under the model, not proof of physical accuracy.',
    rule: 'For nearly independent block means     SE ≈ standard deviation of block means / √blocks',
    revisit: 'noise',
    pause:
      'How would the estimate change if successive blocks still shared the same slow fluctuation? Suggest a second calculation.',
    worked: [
      'A trajectory of 10,000 frames is grouped into 25 blocks of 400. Their mean energies have sample standard deviation 0.50 kJ/mol.',
      'If the block means are nearly independent, the estimated standard error is 0.50 / √25 = 0.10 kJ/mol.',
      'Repeat with longer blocks and new runs. If the uncertainty rises, the original blocks may have shared slow fluctuations.',
    ],
    connection:
      'Keep the model version, starting structure, random seed, time step, ensemble and measurement interval with the output. These determine whether a second run is a meaningful replication.',
    hints: [
      'Divide the spread of the block means by the square root of the number of independent blocks.',
      'Compare the total duration with the time needed for transitions between states. Does denser recording extend that duration?',
    ],
    checks: [
      number(
        'Sixteen independent block means have standard deviation 0.8. Estimate the standard error.',
        0.2,
        '',
        'The square root of the number of independent blocks is four. Divide 0.8 by four.',
        0.001,
      ),
      choice(
        'What can saving more frames from the same short run fail to improve?',
        'Sampling of slow processes',
        'File size',
        'Number of timestamps',
        'More frequent output cannot create transitions the trajectory never visited.',
      ),
    ],
    recall: [
      'What is the risk of treating adjacent frames as independent?',
      'Strong positive temporal correlation can make the reported uncertainty much too small.',
    ],
    lab: 'verlet',
  },
]
