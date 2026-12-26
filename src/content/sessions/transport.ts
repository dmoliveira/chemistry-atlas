import { number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  walk: {
    goal: 'Estimate diffusion from displacement statistics and explain why a zero mean can coexist with spreading.',
    heading: 'What survives when opposite steps cancel?',
    explanation: [
      'Track one walker that takes steps of length a to the left or right with equal probability. The expected displacement of one step is zero. Its squared displacement is always the square of the step length. After many independent steps the mean displacement remains zero, while the spread grows.',
      'Square the sum of the signed steps. Each step contributes its squared length. The remaining terms multiply different steps together. Because the directions are independent and unbiased, the positive and negative cross terms cancel on average. After N steps the expected squared displacement is N times the squared length.',
      'The root mean square displacement is the square root of that expectation. Four times as many steps give twice the typical displacement. This is a different scaling from directed motion at constant speed, where distance grows in proportion to time.',
      'For a one-dimensional walk with a fixed step time, compare the expected squared displacement with twice the diffusivity times elapsed time. The step length enters twice. Reducing the time step by a factor of four requires halving the step length to keep the same diffusivity.',
    ],
    comparison: {
      title: 'Two kinds of motion',
      setup:
        'Imagine a step length of one micrometre and one step each second. Compare an unbiased walker with a particle that always steps right.',
      columns: ['Elapsed time', 'Unbiased root mean square', 'Directed displacement'],
      rows: [
        ['1 s', '1 µm', '1 µm'],
        ['25 s', '5 µm', '25 µm'],
        ['100 s', '10 µm', '100 µm'],
      ],
      conclusion:
        'The unbiased cloud spreads with the square root of time. A plot of mean squared displacement against time should give a line through the origin for the simple diffusive model. A plot of directed squared displacement curves upward.',
    },
    experiment: {
      prompt:
        'Set Random walks to 25 steps, then 100. Record both the simulated and predicted spread. Repeat at the same step count with another seed. Which number is fixed by the model?',
      expected:
        'The predicted root mean square changes from five to ten steps. The simulated values vary with the random seed because the lab follows a finite number of walkers. The mean signed displacement need not be exactly zero in one run.',
    },
    investigation: {
      title: 'Recover diffusivity from four tracers',
      brief:
        'Four tracers start at the origin on a line. At 4 s their displacements in micrometres are −4, −2, 2 and 4. Assume a one-dimensional unbiased model and use the observed mean square as an estimate.',
      steps: [
        {
          q: number(
            'What is the mean squared displacement?',
            10,
            'µm²',
            'The squares are 16, 4, 4 and 16. Their sum is 40, giving a mean of 10 square micrometres.',
            0.01,
          ),
          hint: 'Square each signed displacement before averaging. Negative and positive steps contribute equally.',
        },
        {
          q: number(
            'What diffusivity does this observation suggest?',
            1.25,
            'µm²/s',
            'The estimate is 10 / 8 = 1.25 square micrometres per second.',
            0.001,
          ),
          hint: 'Divide the mean square by twice the time.',
        },
      ],
      reflection:
        'Suppose an instrument adds a displacement of +3 µm to every reading. How would you distinguish that shift from the spread?',
      answer:
        'The shifted positions have mean +3 µm. Their raw mean square is 19 square micrometres. Subtracting the mean from each recovers the original spread of ten. A common shift can indicate drift or an offset, so retain signed positions and inspect the time dependence of the mean.',
    },
  },
  flux: {
    goal: 'Compute signed flux through a film and distinguish a local flux from the total transfer rate.',
    heading: 'Why does a gradient drive a net flow?',
    explanation: [
      'Think of a plane inside a liquid. Particles cross it from both sides. If the concentration is higher to the left, more particles are available there to cross to the right. The net transfer follows the concentration difference over distance, even though individual particles can move in either direction.',
      'Choose the positive direction before assigning signs. For a coordinate increasing to the right, a concentration that falls from left to right has a negative gradient. The minus sign in Fick’s law makes the flux positive. Reverse the coordinate and both the gradient and the signed flux reverse.',
      'Diffusivity has units of area per time. Multiplying it by concentration per length leaves amount per area per time. This is flux. Multiplying by the area perpendicular to the motion gives the amount transferred per time. A larger window can transfer more material without changing local flux.',
      'A linear profile is a useful steady-state model for a uniform layer with fixed boundary concentrations and no reaction. An evolving profile can have different gradients at different positions. A single overall difference then cannot determine the flux at every point.',
    ],
    comparison: {
      title: 'A wider window and a thicker film',
      setup:
        'A film has diffusivity 2 × 10⁻⁹ m²/s and a concentration drop of 4 mol/m³ over 0.002 m. Start with area 0.01 m². Compare two independent design changes.',
      columns: ['Quantity', 'Double the area', 'Double the thickness instead'],
      rows: [
        ['Gradient magnitude', '2,000 mol/m⁴', '1,000 mol/m⁴'],
        ['Flux magnitude', '4 × 10⁻⁶ mol/(m²·s)', '2 × 10⁻⁶ mol/(m²·s)'],
        ['Transfer per second', '8 × 10⁻⁸ mol', '2 × 10⁻⁸ mol'],
      ],
      conclusion:
        'Doubling area increases the total transfer without increasing flux. Doubling thickness at the same concentration difference reduces the gradient and the local flux. Specifying just the amount per second hides which change was made.',
    },
    experiment: {
      prompt:
        'In Random walks compare signed mean displacement with root mean square displacement at 100 steps. Switch the seed. Does a wide spread establish a sustained flow in one direction?',
      expected:
        'The spread is substantial while the mean fluctuates about zero across samples. The walk shows motion even in an unbiased system. To demonstrate a net flux across a plane, count signed crossings or measure a concentration gradient and use an appropriate model.',
    },
    investigation: {
      title: 'Read the direction of transport',
      brief:
        'A film is 0.005 m thick. Its left face has concentration 3 mol/m³ and its right face 8 mol/m³. Take the positive direction from left to right. Diffusivity is 2 × 10⁻⁹ m²/s and the exposed area is 0.020 m².',
      steps: [
        {
          q: number(
            'What signed flux follows from a linear concentration profile?',
            -0.000002,
            'mol/(m²·s)',
            'The gradient is +1,000 mol/m⁴. The flux is −2 × 10⁻⁶ mol/(m²·s), pointing left.',
            0.00000001,
          ),
          hint: 'Subtract left concentration from right concentration and divide by the thickness. Multiply by minus the diffusivity.',
        },
        {
          q: number(
            'What positive amount of material crosses the whole film in 100 seconds?',
            0.000004,
            'mol',
            'The transfer rate has magnitude 4 × 10⁻⁸ mol/s. Over 100 s the amount is 4 × 10⁻⁶ mol.',
            0.00000001,
          ),
          hint: 'Use the magnitude of the flux. Multiply by area and duration.',
        },
      ],
      reflection:
        'A colleague changes the coordinate origin to the right face and reverses the positive axis. What changes in the output?',
      answer:
        'The reported flux changes sign because the coordinate direction changes. Its magnitude and the transferred amount stay fixed. The physical motion remains from the concentrated right side towards the left side.',
    },
  },
  'diffusion-grid': {
    goal: 'Step a diffusion profile forward, test conservation and detect an unstable calculation.',
    heading: 'How does a local update move material?',
    explanation: [
      'Consider one cell with a higher concentration than both neighbours. The two outward gradients drive material away from its centre. Over a short time the centre loses material and each neighbour gains it. A discrete rule must account for the same transfers on both sides of each shared boundary.',
      'With a uniform spacing, approximate each gradient by a neighbour difference divided by the spacing. Subtract the outgoing flux from the incoming flux and divide by spacing again. The result gives the rate of change of concentration in the cell. That second division explains the square of the spacing in the diffusion number.',
      'Read the update as a weighted average. The central coefficient is one minus twice the diffusion number. The two neighbour weights each equal the diffusion number. Their sum always equals one. When all three are nonnegative, a new value lies between the smallest and largest of the old values.',
      'If the central coefficient is negative, a positive pulse can immediately produce a negative concentration. The sum can still be correct. For periodic boundaries, every outgoing term appears as an incoming term somewhere else. A conservation test needs a separate check for negative values and growing oscillations.',
    ],
    comparison: {
      title: 'One pulse, two time steps',
      setup:
        'Begin with one unit at the centre and zeros everywhere else. Apply a single explicit update on a periodic grid with at least five sites.',
      columns: ['New value', 'Diffusion number 0.25', 'Diffusion number 0.60'],
      rows: [
        ['Central site', '0.50', '−0.20'],
        ['Each adjacent site', '0.25', '0.60'],
        ['Total', '1.00', '1.00'],
      ],
      conclusion:
        'The larger step creates a negative central value even though the sum is one. The diffusion number controls the update. Halving the grid spacing at fixed diffusivity and step duration multiplies that number by four.',
    },
    experiment: {
      prompt:
        'In Diffusion grid set one time step and compare diffusion numbers 0.25, 0.50 and 0.60. Increase the step count to eight with the last setting. Watch both the sum and the minimum.',
      expected:
        'The first two settings preserve nonnegative values. The third gives a negative centre on the first step. By eight steps large oscillations appear, while the sum remains close to one.',
    },
    investigation: {
      title: 'Choose a time step for a finer mesh',
      brief:
        'A one-dimensional solver uses diffusivity 0.10 cm²/s, grid spacing 0.20 cm and time step 0.10 s. You halve the grid spacing without changing the time step. Use the explicit update in this lesson.',
      steps: [
        {
          q: number(
            'What is the diffusion number on the finer grid?',
            1,
            '',
            'The numerator is 0.010 cm². The denominator is also 0.010 cm². Their ratio is one, above the limit of one half.',
            0.001,
          ),
          hint: 'The new spacing is 0.10 cm. Divide diffusivity times duration by the new spacing squared.',
        },
        {
          q: number(
            'What is the largest time step allowed by the nonnegative-weight condition?',
            0.05,
            's',
            'Half the squared spacing divided by diffusivity gives 0.05 s. A smaller time step makes the central weight positive.',
            0.0001,
          ),
          hint: 'Set the diffusion number to one half and solve for the time step.',
        },
      ],
      reflection:
        'A student updates cells in place, reading a neighbour that has already changed. Which simple test could reveal this?',
      answer:
        'Start with a single centred pulse and compare the values to its left and right after one update. They should agree by symmetry. Reading updated values can bias the result toward the direction of traversal. Keep a separate old array until every new value has been calculated.',
    },
  },
  surface: {
    goal: 'Estimate exposed area after subdivision and test whether particles really make all that area available.',
    heading: 'Why does dividing a solid expose more area?',
    explanation: [
      'Take a cube and cut it in half. The cut creates two new faces, one on each piece. When the pieces separate, both faces are accessible. If they remain pressed together, a probe cannot reach those faces. Counting geometric area and counting accessible area are different operations.',
      'For a cube of edge length a, the six faces contribute six times a squared and the volume is a cubed. Dividing cancels two factors of the length. The remaining reciprocal length explains why area per volume grows as the pieces get smaller.',
      'If each side is divided into k equal parts, the number of cubes grows as k cubed. The area of each small cube falls as the inverse square of k. Multiplying those factors gives a total area k times larger, with no change in volume or mass.',
      'For a smooth compact particle, that geometric calculation is a useful first estimate. Pores, cracks and roughness can add area. Aggregation can hide it. A gas molecule and a much larger probe may reach different portions of the same surface.',
    ],
    comparison: {
      title: 'One volume, two arrangements',
      setup:
        'Divide a cube of edge 3 cm into twenty-seven cubes of edge 1 cm. Compare complete separation with reassembling the pieces into a compact cube.',
      columns: ['Quantity', 'Separated pieces', 'Reassembled block'],
      rows: [
        ['Total volume', '27 cm³', '27 cm³'],
        ['Exposed area', '162 cm²', '54 cm²'],
        ['Area per volume', '6 per cm', '2 per cm'],
      ],
      conclusion:
        'The difference is 108 square centimetres. Those are faces that contact neighbours in the compact arrangement. Counting an exposed face requires knowing whether its opposite side touches empty space.',
    },
    experiment: {
      prompt:
        'In Surface coverage set affinity to 0.2 per mM and concentration to 5 mM. Imagine tripling the number of accessible sites without changing the liquid concentration. What would happen to the occupied fraction and the number occupied?',
      expected:
        'The lab gives half coverage. Tripling the number of equivalent sites triples the number occupied at that fraction if the concentration stays fixed. The lab shows a fraction, so it cannot tell you the total area or site count.',
    },
    investigation: {
      title: 'A voxel surface estimate',
      brief:
        'A cube of edge 4 cm is divided along each axis into four equal pieces. The pieces are separated and each has all six faces exposed. A program counts only the outside of the initial cube.',
      steps: [
        {
          q: number(
            'How many smaller cubes are produced?',
            64,
            'cubes',
            'The number is 4 × 4 × 4 = 64.',
            0,
          ),
          hint: 'Use four divisions along each of the three axes.',
        },
        {
          q: number(
            'What total area should the separated pieces expose?',
            384,
            'cm²',
            'Each cube exposes six square centimetres. Multiplying by 64 gives 384 cm².',
            0.01,
          ),
          hint: 'Each piece has edge one centimetre. Find the area of six faces and multiply by the number of pieces.',
        },
      ],
      reflection:
        'A pair of the small cubes is now joined along exactly one face. What area is lost? How would you generalise this correction to a voxel model?',
      answer:
        'Two faces of one square centimetre each become inaccessible, so the total decreases by two square centimetres. For every pair of occupied cells sharing a face, subtract twice that face area from the sum of isolated areas. Count each shared interface just once.',
    },
  },
  adsorption: {
    goal: 'Derive the Langmuir coverage relation and estimate how measurement noise affects an inferred concentration.',
    heading: 'Why does a surface sensor saturate?',
    explanation: [
      'Imagine a surface with a fixed number of identical sites. A molecule can attach only to an empty site. More molecules in solution increase the arrival rate, while filling more sites decreases the number of places available for attachment. At the same time, occupied sites provide opportunities for departure.',
      'In the simple model the attachment rate is proportional to concentration times the empty fraction. The departure rate is proportional to the occupied fraction. At equilibrium these rates are equal. Dividing the rate constants gives the affinity parameter. The ratio of occupied to empty sites then equals affinity times concentration.',
      'The occupied fraction and empty fraction sum to one. Solving for the occupied fraction gives the Langmuir expression. At low concentration the coverage is nearly proportional to concentration. At high concentration almost every site is filled, so much larger changes are needed for a small increase in coverage.',
      'For a sensor calibrated to coverage, invert the relation by dividing the occupied fraction by affinity times the empty fraction. Near complete occupancy the denominator becomes very small. A small error in coverage can then produce a large error in concentration.',
    ],
    comparison: {
      title: 'Two useful concentration regions',
      setup:
        'Use affinity 0.5 per mM. Compare a doubling of concentration near the middle of the curve with a doubling near saturation.',
      columns: ['Quantity', 'Near the middle', 'Near saturation'],
      rows: [
        ['Concentration range', '2 to 4 mM', '20 to 40 mM'],
        ['Initial coverage', '50.0%', '90.9%'],
        ['Final coverage', '66.7%', '95.2%'],
      ],
      conclusion:
        'The first doubling adds about seventeen percentage points of coverage. The second adds about four. A sensor with limited precision has more difficulty distinguishing the high readings.',
    },
    experiment: {
      prompt:
        'In Surface coverage set affinity to 0.5 per mM. Compare concentrations of 2, 4, 20 and 40 mM. Then increase affinity to 1 per mM and find the new half-coverage concentration.',
      expected:
        'The four predicted coverages match the table. At the higher affinity, half coverage occurs at 1 mM instead of 2 mM. The model assumes independent sites and a single adsorbed layer.',
    },
    investigation: {
      title: 'Invert a saturating response',
      brief:
        'A surface sensor is described by the Langmuir model with affinity 0.50 per mM. A reading indicates 80% site occupancy. The calibration treats the response as proportional to coverage.',
      steps: [
        {
          q: number(
            'What fraction of sites is empty?',
            0.2,
            '',
            'The occupied fraction is 0.80, leaving an empty fraction of 0.20.',
            0.001,
          ),
          hint: 'Express eighty percent as a fraction and subtract it from one.',
        },
        {
          q: number(
            'What concentration corresponds to this reading?',
            8,
            'mM',
            'The ratio is 0.80 / 0.20 = 4. Dividing by 0.50 per mM gives 8 mM.',
            0.01,
          ),
          hint: 'The occupied-to-empty ratio equals affinity times concentration. Solve for concentration.',
        },
      ],
      reflection:
        'At 90% coverage, the reading could be one percentage point low or high. Compare the estimates for 89% and 91%.',
      answer:
        'The inversion gives about 16.18 mM at 89% and 20.22 mM at 91%. The nominal value is 18 mM. The interval is asymmetric because the inverse curve becomes steeper as full coverage approaches.',
    },
  },
  membranes: {
    goal: 'Calculate the flux and interface concentration through two layers and choose the most effective design change.',
    heading: 'Why can a thin film control the entire process?',
    explanation: [
      'For a steady flux through a uniform layer, the concentration drop equals the flux times thickness divided by diffusivity. A thick layer needs a larger drop for the same transport. A slow medium also needs a larger drop. The ratio of thickness to diffusivity acts as a resistance per unit area.',
      'In two layers connected in series the same amount crosses each layer every second. With equal area, the flux is the same in both. If more entered an interface than left, material would accumulate there and the system would not be steady.',
      'The total concentration difference is the sum of the layer drops. Factor out the common flux to get the series formula. Each layer takes a share of the drop equal to its share of the total resistance. Recover the interface concentration by subtracting the first drop from the left boundary value.',
      'If the layer areas differ, the amount transferred per second can stay constant while local flux changes. A partitioning species can also have different concentrations on either side of an interface. Those cases need more than the simple series rule.',
    ],
    comparison: {
      title: 'The same total thickness, different resistances',
      setup:
        'Two layers each have thickness 0.001 m. The first has diffusivity 10⁻⁶ m²/s and the second has diffusivity 10⁻⁷ m²/s. Compare the drops for an overall difference of 11 mol/m³.',
      columns: ['Quantity', 'First layer', 'Second layer'],
      rows: [
        ['Resistance per area', '1,000 s/m', '10,000 s/m'],
        ['Fraction of total drop', 'One eleventh', 'Ten elevenths'],
        ['Concentration drop', '1 mol/m³', '10 mol/m³'],
      ],
      conclusion:
        'The common flux is 0.001 mol/(m²·s). Doubling diffusivity in the second layer reduces total resistance from eleven thousand to six thousand seconds per metre. The same change in the first layer would only reduce it to ten thousand five hundred.',
    },
    experiment: {
      prompt:
        'Use Random walks to compare 25 and 100 steps. Think of two layers with different diffusivity. Does the walk display enough information to calculate a steady flux through either layer?',
      expected:
        'The expected spread doubles over four times the duration. That illustrates mobility, but the model has no imposed boundary concentrations or two layers. A steady flux estimate also needs the concentration difference and the geometry.',
    },
    investigation: {
      title: 'Find the interface concentration',
      brief:
        'A film has two resistances per area of 3,000 and 9,000 s/m, in that order from left to right. The left concentration is 8 mol/m³ and the right is 2 mol/m³. Assume no partitioning or reaction and uniform area.',
      steps: [
        {
          q: number(
            'What is the steady flux from left to right?',
            0.0005,
            'mol/(m²·s)',
            'The difference is six and the combined resistance is 12,000 s/m. The flux is 0.0005 mol/(m²·s).',
            0.000001,
          ),
          hint: 'Add the resistances and divide the total concentration difference by the sum.',
        },
        {
          q: number(
            'What concentration is predicted at the interface?',
            6.5,
            'mol/m³',
            'The first drop is 0.0005 × 3,000 = 1.5 mol/m³. The interface concentration is 8 − 1.5 = 6.5 mol/m³.',
            0.001,
          ),
          hint: 'Subtract the first layer’s drop from the left boundary concentration.',
        },
      ],
      reflection: 'If the two layers swap order, what changes in this ideal model?',
      answer:
        'The sum of the resistances is unchanged, so the flux stays at 0.0005. The first drop is now 4.5 mol/m³ and the interface concentration becomes 3.5 mol/m³. The internal profile can differ even when the total transfer is identical.',
    },
  },
} satisfies Record<string, Session>
