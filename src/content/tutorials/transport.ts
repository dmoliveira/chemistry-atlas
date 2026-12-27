import type { Tutorial } from './types.ts'

export const tutorials = {
  walk: {
    concept: {
      heading: 'How do you distinguish spreading from drift?',
      paragraphs: [
        'Picture a drop of dye in still water. The cloud spreads in every direction. Now imagine the water moving slowly to the right. The cloud travels with the flow while still spreading around its moving centre. These two effects leave different signatures in a set of particle positions.',
        'For a collection of walkers, the average signed displacement estimates the motion of the centre. Subtract that mean from each displacement before squaring to estimate the spread about the centre. The mean of the original squares contains both contributions.',
        'If every particle travels exactly five micrometres to the right, the raw mean square is twenty-five square micrometres. The spread about the centre is zero. Interpreting the raw value as diffusion would assign random motion to a group that stayed together perfectly.',
        'A finite set of independent walkers can have a nonzero average displacement even without a flow. Repeat the observation with more walkers or inspect several times. A sustained shift proportional to time is stronger evidence for drift than a single displaced centre.',
      ],
    },
    method: {
      heading: 'Predict the spread of a biased walk',
      paragraphs: [
        'Consider a walker that steps right with probability 0.75 and left with probability 0.25. Each step is one micrometre and takes one second. The mean step is 0.75 × 1 + 0.25 × (−1) = 0.5 micrometres. The squared step is always one square micrometre.',
        'The variance of one step is its mean square minus the square of its mean. Here that gives 1 − 0.5² = 0.75 square micrometres. The distinction matters because the step has a preferred direction.',
        'For independent steps, the means add and the variances add. After twenty seconds the expected displacement is 10 micrometres and the variance is 15 square micrometres. The raw mean square is 15 + 10² = 115 square micrometres.',
        'The centred spread gives a diffusivity of 15 / 40 = 0.375 square micrometres per second. The mean displacement gives a drift speed of half a micrometre per second. Treating the entire mean square as spread would produce a much larger and time-dependent diffusivity.',
      ],
    },
    problem: {
      title: 'Remove a flow contribution from tracer data',
      setup:
        'Four tracers start at the origin. After eight seconds their displacements along one axis are 1, 3, 5 and 7 micrometres. Use the mean of the squared deviations as a descriptive estimate of spread for this group. Assume a constant drift and ordinary one-dimensional diffusion.',
      hint: 'Calculate the mean displacement first. Compare the mean square before and after subtracting that centre from every reading.',
      parts: [
        [
          'Estimate the drift speed and the raw mean-square displacement.',
          'The centre is (1 + 3 + 5 + 7) / 4 = 4 micrometres. Its speed estimate is 4 / 8 = 0.5 micrometres per second. The mean square is (1 + 9 + 25 + 49) / 4 = 21 square micrometres.',
        ],
        [
          'Find the centred spread and use it to estimate diffusivity.',
          'The centred displacements are −3, −1, 1 and 3. Their mean square is 5 square micrometres. The diffusivity estimate is 5 / (2 × 8) = 0.3125 square micrometres per second. The missing 16 in the raw mean square is the squared drift displacement.',
        ],
        [
          'What would the model predict at sixteen seconds? What evidence is still missing?',
          'The centre would move to 8 micrometres. The spread would double to 10 square micrometres and the raw mean square would become 74. With four tracers at one time, the estimated drift and spread are noisy. Compare several times and more independent trajectories to test the two scaling laws.',
        ],
      ],
    },
  },
  flux: {
    concept: {
      heading: 'When is a concentration difference enough to predict transport?',
      paragraphs: [
        'Imagine a long film divided into thin slices. A slice gains material from the left and loses material to the right. If the two rates match, the inventory of that slice stays fixed. If they differ, its concentration changes even though the total amount in the whole film might stay constant.',
        'At steady state with no sources or sinks, every slice must pass on what it receives. With constant area the flux is then the same across the film. If the diffusivity is also constant, the concentration gradient is constant and the profile is a straight line.',
        'Now consider a film in which diffusivity varies with position. A region that transports material slowly needs a larger concentration drop per unit length to carry the same flux. The profile can bend even in steady state. A single arithmetic mean of diffusivity can then be misleading.',
        'A flowing liquid adds another route for transport. Even with uniform concentration, a bulk velocity can carry solute across a plane. The diffusive contribution responds to a gradient. The total transfer can include both effects and can point in a different direction.',
      ],
    },
    method: {
      heading: 'Recover a flux from measured positions',
      paragraphs: [
        'A probe records concentrations of 8, 6 and 4 mol/m³ at positions 0, 1 and 2 mm. Each interval loses two units of concentration over one millimetre. Convert the interval to 0.001 m. The gradient in both intervals is −2,000 mol/m⁴.',
        'For diffusivity 1.5 × 10⁻⁹ m²/s, multiplying the gradient by minus the diffusivity gives a positive flux of 3.0 × 10⁻⁶ mol/(m²·s). The positive sign means net diffusion in the direction of increasing position.',
        'If the cross section is 0.020 m², the transfer rate is 6.0 × 10⁻⁸ mol/s. Over one hundred seconds a steady flux transfers 6.0 × 10⁻⁶ mol. The final unit is an amount because the area and time factors cancel.',
        'A fourth reading of 3.5 mol/m³ at 3 mm would give a much smaller local gradient in the last interval. With constant diffusivity, the two ends could no longer carry the same flux. Check for changing concentration, reaction or a mismatch in the measured positions.',
      ],
    },
    problem: {
      title: 'Find where material accumulates in a film',
      setup:
        'At one instant, a film has concentrations 9, 6 and 5 mol/m³ at positions 0, 1 and 2 mm. The diffusivity is 2 × 10⁻⁹ m²/s everywhere. Assume the two interval slopes represent the fluxes into and out of a central control volume of area 0.010 m² and thickness 1 mm.',
      hint: 'Calculate the two gradients separately. The rate of accumulation equals the incoming flux minus the outgoing flux, multiplied by area.',
      parts: [
        [
          'Find the two signed fluxes.',
          'The first gradient is −3,000 mol/m⁴ and the second is −1,000 mol/m⁴. The corresponding fluxes are +6 × 10⁻⁶ and +2 × 10⁻⁶ mol/(m²·s). Both point to the right. The central region receives more than it passes on.',
        ],
        [
          'Find the instantaneous accumulation rate and the corresponding concentration slope.',
          'The excess incoming flux is 4 × 10⁻⁶ mol/(m²·s). Multiplying by area gives 4 × 10⁻⁸ mol/s. The central volume is 0.010 × 0.001 = 0.000010 m³. The concentration slope is therefore +0.004 mol/m³ per second.',
        ],
        [
          'If the outer concentrations stay fixed, what central concentration would make the accumulation vanish?',
          'Equal spacing and diffusivity require equal drops. The midpoint of 9 and 5 is 7 mol/m³. At that value both intervals have a drop of two, and the fluxes agree. The current central reading of six is below this steady value, consistent with the positive slope.',
        ],
      ],
    },
  },
  'diffusion-grid': {
    concept: {
      heading: 'Why does a stable one-dimensional step fail on a sheet?',
      paragraphs: [
        'A one-dimensional update receives material from two neighbours. On a square sheet a cell has four immediate neighbours. With the same grid spacing and time step, the centre can now lose material in four directions. The old time-step limit needs to change.',
        'Treat the horizontal and vertical updates as two contributions calculated from the same old grid. Each contributes its two neighbours and subtracts twice the centre. For equal spacing, the centre coefficient is one minus four times the diffusion number.',
        'The four neighbour coefficients still sum with the centre coefficient to one. To keep every new value between the old minimum and maximum, require all five coefficients to be nonnegative. The diffusion number must then be at most one quarter for this explicit square-grid scheme.',
        'This restriction comes from the numerical method. A physical diffusivity can be perfectly reasonable while an oversized time step produces negative concentrations. A different integration method may allow larger steps. Its accuracy and boundary handling still need tests.',
      ],
    },
    method: {
      heading: 'Derive the update from shared faces',
      paragraphs: [
        'Start with two adjacent cells. An estimated flux across their common face is proportional to the concentration difference divided by the spacing. During a short time the flux transfers an amount equal to flux times face area times duration.',
        'The first cell loses exactly what the second gains. Divide each transfer by its cell volume to update concentration. For equal cells, volume equals face area times spacing. The area cancels, and a second factor of spacing appears in the denominator.',
        'This gives the diffusion number, diffusivity times duration divided by squared spacing. With a horizontal value of 0.10 and a vertical value of 0.20, the centre weight is 1 − 2 × 0.10 − 2 × 0.20 = 0.40. The two horizontal neighbours carry 0.10 each and the two vertical neighbours 0.20 each.',
        'For a pulse of one unit at the centre, the next grid contains exactly those five weights. Their sum is one. If the outer boundary admits a flux, include the boundary transfer in the balance. Conservation inside a closed grid and conservation with open boundaries have different expected totals.',
      ],
    },
    problem: {
      title: 'Port a diffusion solver from a line to a sheet',
      setup:
        'A solver uses diffusivity 0.20 cm²/s, spacing 0.10 cm and duration 0.020 s. It begins with a unit pulse at the centre of a large grid and zeros elsewhere. Compare a line with a square sheet using the same spacing on both axes. Use simultaneous explicit updates.',
      hint: 'Calculate the diffusion number first. The old centre has two neighbours on a line and four on a square sheet.',
      parts: [
        [
          'Find the first update on the line and check conservation.',
          'The diffusion number is 0.20 × 0.020 / 0.10² = 0.40. The new centre is 1 − 2 × 0.40 = 0.20. The two neighbours receive 0.40 each. The values are nonnegative and sum to one.',
        ],
        [
          'Repeat for the sheet. Which test fails?',
          'The centre becomes 1 − 4 × 0.40 = −0.60. The four neighbours receive 0.40 each. The sum is still one, but the negative concentration fails the physical bounds check. A test of the sum alone would miss this error.',
        ],
        [
          'Find the largest permitted duration for the sheet. What happens if the grid spacing halves again?',
          'The limit is 0.25 × 0.10² / 0.20 = 0.0125 s. Halving the spacing quarters this limit to 0.003125 s. A step at the limit gives zero central weight. For a fixed elapsed time the finer grid now requires four times as many updates.',
        ],
      ],
    },
  },
  surface: {
    concept: {
      heading: 'Which area matters to a surface reaction?',
      paragraphs: [
        'Imagine a solid grain with a smooth outside and a network of internal pores. A small molecule can enter some of the pores. A larger molecule may only reach the outer surface. Both probes examine the same grain while reporting different accessible areas.',
        'A geometric estimate starts with the dimensions of a smooth shape. A material measurement can include roughness, cracks and internal surfaces. To compare two values, identify the probe, its size and the assumptions that turn the observation into an area.',
        'Changing the particle size also changes the number of particles at a fixed total mass. Reducing every length by a factor of ten gives one thousand times as many particles of the same shape. Each has one hundredth of the former area. Together they expose ten times as much area if fully separated.',
        'More area can increase the number of sites accessible to a reaction. If transport to those sites is slow or the surface becomes coated, the rate may not increase in proportion. Area is one input to a rate model, and site availability is another.',
      ],
    },
    method: {
      heading: 'Calculate area per gram for spherical particles',
      paragraphs: [
        'For a sphere of radius r, the area is four times pi times r squared. Its volume is four thirds times pi times r cubed. Divide area by volume. The common factor cancels, leaving three divided by the radius.',
        'To obtain area per mass, divide again by the material density. For spheres of diameter 2 µm, the radius is 1 µm, or 0.0001 cm. With density 3 g/cm³ the predicted area per gram is 3 / (0.0001 × 3) = 10,000 cm²/g.',
        'A square metre contains ten thousand square centimetres. The result is therefore 1 m² per gram. Halving the diameter doubles the estimate. Using the diameter where the radius belongs would underestimate the area by a factor of two.',
        'In a mixture of particle sizes, calculate each group’s area per mass and weight by its share of the total mass. A small mass of fine particles can contribute most of the area. Averaging the diameters first loses that effect.',
      ],
    },
    problem: {
      title: 'Estimate the exposed area of a mixed powder',
      setup:
        'A teaching sample contains 8 g of large spheres with diameter 10 µm and 2 g of fine spheres with diameter 1 µm. All particles have density 3 g/cm³. Assume smooth, separate spheres at first. Use area per mass equal to six divided by density times diameter, with consistent units.',
      hint: 'Convert diameters to centimetres. Compute the area per gram and the total area of each group before adding them.',
      parts: [
        [
          'Find the area per gram of both groups.',
          'The diameters are 0.001 and 0.0001 cm. The areas per gram are 6 / (3 × 0.001) = 2,000 cm²/g and 6 / (3 × 0.0001) = 20,000 cm²/g. These are 0.20 and 2.0 m²/g respectively.',
        ],
        [
          'What fraction of the total area comes from the fine particles?',
          'The large particles contribute 8 × 0.20 = 1.6 m². The fine particles contribute 2 × 2.0 = 4.0 m². Of the total 5.6 m², the fine group supplies about 71.4% despite making up only 20% of the mass.',
        ],
        [
          'If half the fine-particle area becomes inaccessible, what would the probe measure per gram?',
          'The accessible fine area falls to 2.0 m². The total is then 1.6 + 2.0 = 3.6 m² for the original 10 g, or 0.36 m²/g. The mass and individual particle sizes could stay unchanged while the measured area falls.',
        ],
      ],
    },
  },
  adsorption: {
    concept: {
      heading: 'How can a surface be at equilibrium while molecules keep moving?',
      paragraphs: [
        'Picture a row of sites on a sensor. A particle approaching an empty site may attach. A particle already attached may leave. As more sites fill, fewer are available for arrivals and more are available for departures. The two rates can balance at an intermediate occupancy.',
        'Coverage is a fraction of sites. A sensor with twice as many equivalent sites can hold twice as many molecules at the same coverage. If the signal measures total bound amount, a change in the number of active sites can change the signal even at a fixed solution concentration.',
        'The simple Langmuir model assumes independent, equivalent sites. A surface with strong and weak sites may fill in stages. Adsorbed particles can also attract or repel their neighbours. A curve that flattens is evidence of a limited response, but several mechanisms can produce that shape.',
        'An equilibrium calibration describes a final state. A brief sample exposure can end before the surface reaches that state. For a fast sensor you need to know how quickly it approaches equilibrium as well as the final coverage.',
      ],
    },
    method: {
      heading: 'Derive coverage from the two competing rates',
      paragraphs: [
        'Let the fraction occupied be theta. The fraction empty is one minus theta. In the simplest model the arrival rate per site is the attachment coefficient times concentration times the empty fraction. The departure rate is the detachment coefficient times the occupied fraction.',
        'Set the two rates equal. Divide by the detachment coefficient. The result says that the occupied fraction equals the affinity times concentration times the empty fraction. The affinity is the attachment coefficient divided by the detachment coefficient.',
        'Substitute one minus theta for the empty fraction and collect the terms containing theta. The result is the usual fraction with affinity times concentration on top and one plus that product below. At half coverage the occupied and empty fractions are equal, so the product must be one.',
        'For a fixed concentration, the approach rate is the sum of the attachment coefficient times concentration and the detachment coefficient. Multiplying both coefficients by two leaves the affinity unchanged. The same equilibrium coverage is reached on half the original time scale.',
      ],
    },
    problem: {
      title: 'Distinguish a fast sensor from a strong binder',
      setup:
        'At concentration 2 mM, sensor A has attachment coefficient 0.20 per mM per second and detachment coefficient 0.10 per second. Sensor B has both coefficients doubled. Start with empty sites. In this model coverage reaches about 63.2% of its equilibrium value after one time constant.',
      hint: 'The equilibrium affinity is the ratio of coefficients. The time constant is the reciprocal of their rate sum at the specified concentration.',
      parts: [
        [
          'Find the equilibrium coverage for each sensor.',
          'Both affinities are 0.20 / 0.10 = 2 per mM. At 2 mM the product is four. The equilibrium coverage is 4 / 5 = 0.80 for both sensors. The faster coefficients cancel in the affinity ratio.',
        ],
        [
          'Calculate the time constants and the expected coverage after two seconds.',
          'For A the rate sum is 0.20 × 2 + 0.10 = 0.50 per second, giving a time constant of 2 s. For B it is 1.0 per second, giving 1 s. After 2 s, A reaches about 0.80 × 0.632 = 0.506. B reaches about 0.80 × 0.865 = 0.692 after two time constants.',
        ],
        [
          'Which sensor gives the greater short-time response? What does an equilibrium-only comparison miss?',
          'B responds more quickly despite having the same equilibrium coverage. An equilibrium calibration would predict the same final signal if both had the same number of active sites. Measuring the time trace distinguishes the rates and shows whether a short acquisition has reached the calibration conditions.',
        ],
      ],
    },
  },
  membranes: {
    concept: {
      heading: 'How do layers and leaks change a transport path?',
      paragraphs: [
        'A molecule crossing a stack of intact films must pass through every layer. At steady state each layer passes the same amount per second. A large resistance in one layer reduces the transfer through the whole stack. The concentration adjusts at the internal boundaries.',
        'A defect through the stack creates a second route. Material crossing the defect skips part of the original resistance. A small area of fast transport can carry a large share of the total, even when almost all the coating is intact.',
        'For parallel routes, each path sees the same overall boundary concentration difference. Compute the flux along each path and multiply by its area. Add the transfer rates. Averaging the resistances first would underestimate the effect of a small fast path.',
        'The interface also matters. A species can prefer one material over another. At equilibrium across their boundary the concentrations can differ. When that happens, use a partition factor or another shared driving variable before adding the layer resistances.',
      ],
    },
    method: {
      heading: 'Calculate the effect of a small bypass',
      paragraphs: [
        'Take a film of area 0.010 m². The intact resistance per area is 10,000 s/m. A defect covers one percent of the area and has resistance per area 100 s/m. Both paths experience a concentration difference of 2 mol/m³.',
        'The intact flux is 2 / 10,000 = 0.0002 mol/(m²·s). The defect flux is 2 / 100 = 0.020 mol/(m²·s). The defect carries one hundred times the local flux through the intact area.',
        'Multiply the two fluxes by their areas. The intact portion contributes 0.0002 × 0.0099 = 0.00000198 mol/s. The defect contributes 0.020 × 0.0001 = 0.00000200 mol/s. Just over half of the total transfer uses the defect.',
        'The total is 0.00000398 mol/s, nearly twice the value for a completely intact film. A measurement of the total rate can reveal that the simple uniform model is inadequate. Finding the location of the bypass requires a spatial observation.',
      ],
    },
    problem: {
      title: 'Decide whether to improve a layer or repair a bypass',
      setup:
        'A model coating has two layers in series with resistances per area of 2,000 and 8,000 s/m. Its total area is 0.020 m². Five percent of the area follows a separate path with resistance 500 s/m instead of the two-layer stack. The boundary concentration drop is 4 mol/m³.',
      hint: 'Add the resistance of the two layers first. The bypass and intact area then contribute separate rates at the same concentration difference.',
      parts: [
        [
          'Find the two rates and the share carried by the bypass.',
          'The intact area is 0.019 m² and its flux is 4 / 10,000 = 0.0004 mol/(m²·s). Its rate is 7.6 × 10⁻⁶ mol/s. The bypass area is 0.001 m² and its flux is 0.008 mol/(m²·s). Its rate is 8.0 × 10⁻⁶ mol/s, about 51.3% of the total.',
        ],
        [
          'What would doubling the resistance of the second layer achieve if the bypass stayed open?',
          'The intact resistance becomes 18,000 s/m. Its rate falls to 4 × 0.019 / 18,000 ≈ 4.22 × 10⁻⁶ mol/s. The bypass remains at 8.0 × 10⁻⁶ mol/s. The total falls from 15.6 to about 12.22 micromoles per second.',
        ],
        [
          'Compare that result with repairing the bypass and leaving both original layers unchanged.',
          'A fully intact film would carry 4 × 0.020 / 10,000 = 8.0 × 10⁻⁶ mol/s. Repair gives the larger reduction here. The advantage depends on the area and resistance of the bypass. Estimate those before applying the conclusion to a different film.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
