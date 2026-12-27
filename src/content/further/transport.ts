import { sample } from '../../labs/model.ts'
import { choice, number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const targetCoverage = (concentration: number) => 2 / (1 + 2 + 4 * concentration)

export const further = {
  walk: {
    title: 'Recover a diffusion coefficient from a camera projection',
    paragraphs: [
      'A microscope tracks particles moving freely in three dimensions. Each camera frame records only the horizontal and vertical coordinates. How much of the motion can you infer from that projection?',
      'Assume diffusion is equally fast along each axis, with no flow or confinement. For a time interval t the mean squared change in each coordinate is 2Dt. The squared distance in space is the sum of the three squared coordinate changes.',
      'Averaging those sums gives 6Dt in three dimensions and 4Dt in a planar projection. The missing depth coordinate contributes one third of the expected squared distance. Each individual track can differ substantially from that average.',
      'Suppose the mean squared displacement in the image is 24 µm² after 3 s. Divide by 4 × 3 s to obtain D = 2 µm²/s. The predicted three-dimensional mean squared displacement is 6 × 2 × 3 = 36 µm², giving a root-mean-square distance of 6 µm.',
      'The conversion uses the number of recorded coordinates. A particle confined to a surface has two physical dimensions and no missing depth motion. If a tracer diffuses more slowly along one axis, estimate separate coefficients instead of assuming all three are equal.',
    ],
    question: number(
      'A second isotropic sample has a mean squared displacement of 40 µm² in the camera plane after 5 s. What is the predicted three-dimensional root-mean-square distance after 5 s?',
      7.746,
      'µm',
      'Multiply the planar mean squared displacement by 3 / 2 to obtain 60 µm². Taking the square root gives about 7.75 µm. The factor 3 / 2 applies to squared distance, so apply it before taking the square root.',
      0.02,
    ),
    hint: 'Recover the missing contribution from one more coordinate with the same mean square. Convert the resulting square to a distance at the end.',
  },
  flux: {
    title: 'Compare diffusion with transport by a flowing liquid',
    paragraphs: [
      'A solute moves along a narrow channel. Molecules spread by diffusion and the liquid carries them downstream. To decide which effect matters over a particular length, compare the times associated with that length.',
      'For a channel segment of length L and mean speed u, the travel time by flow is L / u. A diffusion time scale is L² / D, where D is the diffusion coefficient. This scale omits numerical factors that depend on the geometry and the chosen definition of arrival.',
      'The ratio of the diffusive time scale to the flow time is uL / D. This dimensionless quantity is the Péclet number. It is also the ratio of characteristic advective flux to diffusive flux when the concentration changes by an amount of order itself across L.',
      'Take L = 100 µm, u = 20 µm/s and D = 200 µm²/s. The flow time is 5 s and the diffusion time scale is 50 s. The Péclet number is ten. Flow can carry solute along the channel well before diffusion spreads it over that distance.',
      'Across a channel only 10 µm wide, the diffusion time scale is 0.5 s. The same liquid can mix by diffusion across the width during downstream travel. The relevant length and direction depend on the question you want the model to answer.',
    ],
    question: number(
      'A shorter segment is 30 µm long, with mean speed 10 µm/s and diffusivity 150 µm²/s. What is the Péclet number based on its length?',
      2,
      '',
      'The flow time is 30 / 10 = 3 s and the diffusion time scale is 30² / 150 = 6 s. Their ratio is 6 / 3 = 2. The direct calculation, 10 × 30 / 150, gives the same dimensionless value.',
    ),
    hint: 'Multiply the speed by the length and divide by the diffusion coefficient. Keep both lengths in micrometres.',
  },
  'diffusion-grid': {
    title: 'Take a diffusion step using the new concentrations',
    paragraphs: [
      'An explicit diffusion solver can give a negative concentration if the time step is too large. An implicit step evaluates the fluxes at the end of the interval. That change leads to an equation for the unknown new concentration.',
      'Put a single interior cell between two reservoirs held at zero concentration. Let its initial concentration be 8 mmol/L and let the diffusion number r equal one. The explicit rule subtracts twice the old concentration times r, giving 8 − 16 = −8 mmol/L.',
      'For a backward Euler step, let the new concentration be c. The two outgoing contributions are now each r times c. The balance reads c = 8 − 2rc. Move the terms containing c to one side to obtain c = 8 / (1 + 2r).',
      'At r = 1 this gives 8 / 3, about 2.67 mmol/L. The result is positive, and the concentration loss equals the material carried into the reservoirs in the discrete balance. For several interior cells you must solve coupled equations because the new neighbour values are also unknown.',
      'The implicit step can remain stable for a long interval while missing the shape of a rapid transient. Compare a single step with two half steps over the same time. The difference gives a practical check on how much detail the long step loses.',
    ],
    question: number(
      'Repeat the single-cell calculation using two half steps, each with r = 0.5. What concentration remains after both steps?',
      2,
      'mmol/L',
      'Each half step divides the current concentration by 1 + 2 × 0.5 = 2. The values are 8, then 4, then 2 mmol/L. The total elapsed time is the same as in the one-step example, yet the predicted final concentration differs.',
    ),
    hint: 'Apply the new-value equation twice. The second step starts from the result of the first step.',
  },
  surface: {
    title: 'Count the material close enough to a surface to react',
    paragraphs: [
      'A catalyst model treats the outer 1 nm of each spherical particle as accessible during a short measurement. The deeper core stays unchanged. How much of the material lies in that thin region?',
      'A sphere of radius R has volume proportional to R³. The inaccessible core has radius R minus the accessible depth. With uniform density, the mass fraction in the outer region is one minus the cube of the core radius divided by the cube of the original radius.',
      'For a 10 nm radius, the core radius is 9 nm. The core occupies (9 / 10)³ = 0.729 of the original volume. The outer region therefore holds 27.1% of the material.',
      'For a thin shell you can estimate its volume as surface area times depth. Dividing by total volume gives three times the depth divided by the radius. Here that approximation gives 30%. It overestimates the shell because the area of each inner layer is smaller.',
      'The approximation improves as the depth becomes small compared with R. If the depth reaches R, the entire particle is accessible. At molecular scales even the exact sphere calculation is a geometric estimate. Site arrangement and the ability of reactants to reach the surface also matter.',
    ],
    question: number(
      'A particle has radius 5 nm and the same accessible depth of 1 nm. What percentage of its material is in the outer region? Use the exact sphere volumes.',
      48.8,
      '%',
      'The core radius is 4 nm, so its fraction is (4 / 5)³ = 0.512. The accessible fraction is 1 − 0.512 = 0.488, or 48.8%. The thin-shell estimate of 60% is less accurate for this smaller particle.',
    ),
    hint: 'The core and whole particle are spheres. Take the ratio of their radii before cubing it, then find the complement.',
  },
  adsorption: {
    title: 'Predict how a competing species changes sensor coverage',
    paragraphs: [
      'A sensor reports the fraction of surface sites occupied by a target molecule. A second molecule can bind to the same sites. Even at constant target concentration, adding the competitor can reduce the signal.',
      'In the competitive Langmuir model each site is empty, occupied by A or occupied by B. The weight of an empty site is one. Each occupied state has weight equal to its binding constant times the concentration of that species. Divide each weight by the sum of all three to get its fraction.',
      'Keep the target A at 1.00 mmol/L with binding constant 2.00 L/mmol. Its weight is two. Without B, the target fraction is 2 / (1 + 2) = 0.667. The remaining third of the sites are empty.',
      'Give B a binding constant of 4.00 L/mmol and concentration 0.50 mmol/L. It now has weight two as well. The fractions for A, B and empty sites are 0.40, 0.40 and 0.20. All three together account for the entire surface.',
      'Follow the target curve as the concentration of B increases. The target weight stays fixed while the denominator grows. A sensor calibrated in a solution containing only A could then report too little target. This model assumes independent sites, equal site sizes and equilibrium.',
    ],
    chart: {
      x: 'Competitor B (mmol/L)',
      y: 'Fraction of sites',
      series: [
        sample('Target A', 0, 2, targetCoverage, 80),
        sample('Competitor B', 0, 2, (c) => (4 * c) / (3 + 4 * c), 80),
        sample('Empty', 0, 2, (c) => 1 / (3 + 4 * c), 80),
      ],
      mark: [0.5, targetCoverage(0.5)],
      zero: true,
    },
    question: number(
      'How many mmol/L of B are needed to lower the target fraction to 0.25 at the same target concentration?',
      1.25,
      'mmol/L',
      'For weight two to represent a quarter of the sites, the total weight must be eight. Subtract the empty weight of one and the target weight of two to get five for B. Its concentration is 5 / 4 = 1.25 mmol/L.',
    ),
    hint: 'Keep the numerator at two. Find the total weight needed for that numerator to represent one quarter, then solve for the weight of B.',
  },
  membranes: {
    title: 'Account for partitioning at a membrane boundary',
    paragraphs: [
      'Two membranes have equal thickness and equal diffusivity inside the material. A solute dissolves much more readily in one of them. The concentration difference inside each membrane can therefore differ even with identical solutions on either side.',
      'Assume a steady state with well-mixed solutions and local equilibrium at both boundaries. Define the partition coefficient K as the concentration just inside the membrane divided by the adjacent solution concentration. Take K to be the same at both faces.',
      'The solutions contain 6 and 2 mol/m³. If K = 0.25, the corresponding concentrations inside the membrane are 1.5 and 0.5 mol/m³. The internal drop is only 1 mol/m³, one quarter of the external difference.',
      'Use diffusivity 2 × 10⁻¹⁰ m²/s and thickness 0.10 mm, or 0.00010 m. Dividing diffusivity by thickness and multiplying by the internal drop gives 2 × 10⁻⁶ mol/(m²·s). Expressed using the external drop, the permeability is K times diffusivity divided by thickness.',
      'A larger K can compensate for slower diffusion in a second material. A measurement of steady flux alone identifies the product of partitioning and diffusivity. A separate equilibrium measurement of how much solute enters the film can help distinguish them.',
    ],
    question: choice(
      'A second membrane has twice the partition coefficient and half the diffusivity. Its thickness and external concentrations match the first membrane. What happens to the steady flux?',
      'It stays the same',
      'It doubles',
      'It falls by half',
      'Doubling K doubles the internal concentration drop. Halving diffusivity halves the response to that drop. Their product and the thickness are unchanged, so the flux is still 2 × 10⁻⁶ mol/(m²·s).',
    ),
    hint: 'The permeability contains the product of the partition coefficient and the diffusivity. Compare that product for the two films.',
  },
} satisfies Record<string, FurtherStudy>
