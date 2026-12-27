import { tutorials } from './tutorials/transport.ts'
import { further } from './further/transport.ts'
import { sessions } from './sessions/transport.ts'
import { type Lesson, choice, number } from './schema.ts'
export const transport: Lesson[] = [
  {
    id: 'walk',
    session: sessions.walk,
    tutorial: tutorials.walk,
    further: further.walk,
    title: 'From a random walk to diffusion',
    ask: 'How can a cloud of particles spread while its centre stays still?',
    idea: 'Imagine a one-dimensional walker taking independent steps of equal length, equally likely in either direction. Positive and negative displacements cancel on average. Their squares cannot cancel. After N steps, the expected squared displacement is N times the squared step length because cross terms average to zero.\n\nFor ordinary diffusion without drift, mean-square displacement in one dimension is proportional to time. Its square root is a typical distance. In a finite experiment, the observed mean fluctuates around the prediction. Boundaries and directed flow change the model.',
    rule: '⟨Δx²⟩ = 2Dt     ·     D = step length² / (2 × step time)',
    revisit: 'probability',
    pause: 'If you want twice the typical displacement, how must the mean-square displacement change?',
    worked: [
      'Let each step be 2 µm and take 1 s. Then D = 2 µm²/s.',
      'After 100 s the expected squared displacement is 2 × 2 × 100 = 400 µm². The root-mean-square distance is 20 µm.',
      'To reach 40 µm RMS takes 400 s. Doubling distance requires four times as long.',
    ],
    connection:
      'Simulate many walkers with a reproducible random seed. Compare the sample mean of squared displacements with the theory. Squaring the mean displacement instead measures something very different.',
    hints: [
      'For one-dimensional diffusion multiply diffusivity and time by twice the dimension count. The requested quantity is already squared.',
      'The typical distance scales with the square root of time. Which time factor has a square root of three?',
    ],
    checks: [
      number(
        'In one dimension with D = 3 µm²/s, what is the mean-square displacement after 6 s?',
        36,
        'µm²',
        'For a single coordinate use 2Dt. Multiplying 2 × 3 × 6 gives 36 square micrometres.',
      ),
      number(
        'By what factor must time increase to triple the RMS distance?',
        9,
        '×',
        'Distance grows with the square root of time. Square the factor three.',
      ),
    ],
    recall: [
      'Why can the mean displacement vanish during diffusion?',
      'With symmetric motion the signed displacements cancel while their squared values grow.',
    ],
  },
  {
    id: 'flux',
    session: sessions.flux,
    tutorial: tutorials.flux,
    further: further.flux,
    title: 'Flux down a gradient',
    ask: 'What sets the net movement of a dissolved species across a thin layer?',
    idea: 'Even in a uniform solution particles move in both directions. With a concentration gradient, more particles generally cross from the crowded side. Flux counts the amount crossing per area per time with a chosen positive direction. Fick’s first law relates diffusive flux to the negative concentration gradient in a simple medium.\n\nAssume constant diffusivity, one spatial dimension and a linear steady profile with no reaction or flow. Concentration difference divided by thickness gives the gradient. Use concentration in mol/m³ if length is in metres and diffusivity in m²/s.',
    rule: 'J = −D dc/dx     ·     total rate = J × area',
    revisit: 'walk',
    pause:
      'Which way should particles move on average if concentration falls as x increases? Check against your signed result.',
    worked: [
      'Concentration drops from 8 to 2 mol/m³ across 0.003 m in the positive x direction.',
      'The gradient is (2 − 8) / 0.003 = −2,000 mol/m⁴. Take D = 10⁻⁹ m²/s.',
      'The flux is +2 × 10⁻⁶ mol/(m²·s). Its sign agrees with motion towards lower concentration.',
    ],
    connection:
      'Represent the transfer between two adjacent grid cells by one shared face flux. Subtract it from one cell and add it to the other to conserve material.',
    hints: [
      'Picture more particles at larger x. Diffusion tends to move material downhill in concentration.',
      'The reported value is per square metre per second. Use the area to cancel the square metres.',
    ],
    checks: [
      choice(
        'A positive concentration gradient and positive D give which diffusive flux?',
        'Negative',
        'Positive',
        'Always zero',
        'The leading minus sign directs flux towards lower concentration.',
      ),
      number(
        'A uniform flux of 3 mmol/(m²·s) crosses 5 m². Find the amount rate.',
        15,
        'mmol/s',
        'Multiply flux by area.',
      ),
    ],
    recall: [
      'Why does diffusive flux have a negative sign?',
      'It points down the concentration gradient in this simple diffusion model.',
    ],
  },
  {
    id: 'diffusion-grid',
    session: sessions['diffusion-grid'],
    tutorial: tutorials['diffusion-grid'],
    further: further['diffusion-grid'],
    title: 'A diffusion solver on a grid',
    ask: 'Why can making the spatial grid finer destabilise an otherwise sensible simulation?',
    idea: 'Conservation combined with Fick’s law gives the diffusion equation for constant D. A basic explicit scheme advances each cell using the difference between its two neighbours and twice its own value. All three input values must come from the old time level.\n\nFor this one-dimensional forward Euler scheme with central differences on a uniform grid, the dimensionless number r must not exceed one half for the standard stability limit. Halving the grid spacing at the same time step multiplies r by four. Other schemes have different stability properties.',
    rule: 'r = DΔt / Δx²     ·     c′ᵢ = (1−2r)cᵢ + r(cᵢ₋₁ + cᵢ₊₁)',
    revisit: 'flux',
    pause:
      'A finer grid seems more accurate. Why might it spoil this calculation unless you change the time step too?',
    worked: [
      'Take three neighbouring values 2, 8 and 4. With r = 0.25, the centre gets weight 0.5.',
      'The updated centre is 0.5 × 8 + 0.25 × (2 + 4) = 5.5.',
      'Halve Δx at fixed D and Δt. Now r = 1 and the same explicit scheme is outside its stability limit. Quarter Δt to recover the old ratio.',
    ],
    connection:
      'Use two arrays and swap references after each step. Test a uniform profile, which should remain constant, and a closed system, which should conserve total material.',
    hints: [
      'The spacing is squared in the denominator. Compare the square of half the spacing with the original square.',
      'The centre weight is one minus twice r. Find this weight before adding the two neighbour contributions.',
    ],
    checks: [
      number(
        'An explicit diffusion grid has r = DΔt / Δx² = 0.1. What is r after halving Δx at fixed D and Δt?',
        0.4,
        '',
        'The denominator is four times smaller.',
        0.001,
      ),
      number(
        'Use the explicit 1D diffusion update with r = 0.5, neighbours 3 and 7 and centre 1. What is the updated centre?',
        5,
        '',
        'The old centre weight becomes zero. Average the neighbours.',
      ),
    ],
    recall: [
      'Why must a basic explicit stencil read the old array?',
      'Using already updated neighbours changes the numerical scheme and can introduce directional bias.',
    ],
    lab: 'stencil',
  },
  {
    id: 'surface',
    session: sessions.surface,
    tutorial: tutorials.surface,
    further: further.surface,
    title: 'What changes at small scales?',
    ask: 'Does dividing a solid into smaller pieces change the amount of surface?',
    idea: 'Surface atoms have a different local environment from atoms in the interior. Surface processes can therefore dominate the properties of small particles. For similar shapes, area scales with length squared and volume with length cubed. Smaller pieces have more area per volume.\n\nGeometric surface area gives an upper bound on exposure for a smooth external shape. Particles can aggregate or contact one another, hiding area. Pores and roughness can add area that a simple outer envelope misses. Always specify what a probe can reach.',
    rule: 'Cube of side a     area / volume = 6/a',
    revisit: 'units',
    pause: 'Before adding the new face areas, predict which faces were hidden inside the original cube.',
    worked: [
      'A 2 cm cube has volume 8 cm³ and area 24 cm².',
      'Slice it into eight separated cubes of edge 1 cm. The volume still totals 8 cm³.',
      'Each cube has area 6 cm², giving 48 cm² overall. The new exposed area doubles even though the mass is unchanged.',
    ],
    connection:
      'A voxel model can estimate exposed area by counting faces adjacent to empty space. A coarse grid overestimates some tilted surfaces, so test resolution against a known shape.',
    hints: [
      'Count the six square faces and divide their total area by the cube’s volume. Cancel the common edge powers.',
      'Imagine sticking two flat faces together. Can fluid still reach every face of both particles?',
    ],
    checks: [
      number(
        'What is the area-to-volume ratio of a 3 cm cube?',
        2,
        'cm⁻¹',
        'The six faces have area 54 cm² in total. Divide by the 27 cm³ volume to get 2 cm⁻¹.',
      ),
      choice(
        'With fixed total volume, why can aggregation slow a surface-controlled process?',
        'Contact between particles can hide accessible area',
        'Atoms vanish',
        'The molar mass automatically doubles',
        'Only accessible surface can participate directly in the process.',
      ),
    ],
    recall: [
      'How does area per volume change as a similar shape shrinks?',
      'It increases in inverse proportion to the characteristic length.',
    ],
    lab: 'adsorb',
  },
  {
    id: 'adsorption',
    session: sessions.adsorption,
    tutorial: tutorials.adsorption,
    further: further.adsorption,
    title: 'Sites & adsorption',
    ask: 'Why does a surface sensor eventually stop gaining signal as concentration rises?',
    idea: 'Adsorption accumulates species at an interface. Absorption involves entry into the bulk. A simple Langmuir adsorption model has identical independent sites, one adsorbate per site and a single layer. At equilibrium the rate of arrival on empty sites balances departure from occupied ones.\n\nThe fraction covered θ approaches one as the concentration rises. The affinity parameter K has reciprocal concentration units when the expression uses concentration directly. Multiple site types and lateral interactions can produce different shapes.',
    rule: 'θ = Kc / (1 + Kc)     ·     half coverage at c = 1/K',
    revisit: 'equilibrium',
    pause:
      'As more sites fill, is another fourfold rise in coverage physically possible? Check against the largest allowed fraction.',
    worked: [
      'Use K = 4 L/mmol and c = 0.25 mmol/L. The product Kc equals one.',
      'The coverage is 1 / 2 = 0.50. At c = 1 mmol/L the coverage is 4 / 5 = 0.80.',
      'A fourfold concentration increase raises coverage by a factor of only 1.6. The remaining empty sites are scarce.',
    ],
    connection:
      'For a sensor proportional to coverage, inversion near saturation amplifies noise. Design a calibration with points on both sides of the half-coverage concentration.',
    hints: [
      'The numerator is Kc. Compare occupied sites with all sites by putting one plus that product in the denominator.',
      'Set the occupied and empty fractions equal. What value of Kc makes the numerator half the denominator?',
    ],
    checks: [
      number('For Kc = 9, estimate fractional coverage.', 0.9, '', '9 / (1 + 9) gives 0.9.', 0.001),
      number(
        'At K = 2 L/mmol, what concentration gives half coverage?',
        0.5,
        'mmol/L',
        'Set Kc = 1 and solve for c.',
      ),
    ],
    recall: [
      'Which limit produces a nearly linear adsorption response?',
      'At Kc much smaller than one, θ is approximately Kc.',
    ],
    lab: 'adsorb',
  },
  {
    id: 'membranes',
    session: sessions.membranes,
    tutorial: tutorials.membranes,
    further: further.membranes,
    title: 'Transport through layered films',
    ask: 'If a protective coating has two layers, which one controls the rate?',
    idea: 'For steady one-dimensional diffusion with no accumulation or reaction, each layer carries the same flux. If concentration is continuous across interfaces, the drops add. A layer’s resistance per area is its thickness divided by diffusivity. A thin, slow layer can dominate a much thicker, faster layer.\n\nThis series model assumes constant properties, uniform area and no interfacial partitioning. When the species prefers one material, the concentration can jump at a boundary. Then use consistent partition factors or another driving-force variable.',
    rule: 'J = (cleft − cright) / Σ(Lᵢ / Dᵢ)',
    revisit: 'flux',
    pause:
      'Which layer takes the larger concentration drop at the same flux? Compare the resistance fractions.',
    worked: [
      'Take two resistances of 2,000 and 8,000 s/m. Their sum is 10,000 s/m.',
      'A concentration difference of 5 mol/m³ gives J = 0.0005 mol/(m²·s).',
      'The second layer carries 80% of the concentration drop. Halving the smaller resistance only lowers the total by 10%.',
    ],
    connection:
      'The equations mirror a series resistor network. Verify the model by plotting concentration at every interface and checking that neighbouring fluxes agree.',
    hints: [
      'Add the two resistances because each particle crosses both layers. Divide the total driving difference by that sum.',
      'Imagine a different amount entering and leaving the interface each second. Could the amount stored there stay constant?',
    ],
    checks: [
      number(
        'Resistances of 40 and 60 s/m face a 10 mol/m³ concentration drop. What is the flux?',
        0.1,
        'mol/(m²·s)',
        '10 divided by the series sum of 100 gives 0.1.',
        0.001,
      ),
      choice(
        'Two equal-area layers carry a solute by steady, one-dimensional diffusion without reaction. Which quantity must be the same in both layers?',
        'Flux',
        'Diffusivity',
        'Concentration gradient',
        'No accumulation or reaction means the same amount crosses each equal-area layer per second.',
      ),
    ],
    recall: [
      'Which layer is the best target for increasing transport?',
      'Under this model, reducing the largest resistance usually gives the largest gain for an equal fractional change.',
    ],
  },
]
