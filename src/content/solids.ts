import { tutorials } from './tutorials/solids.ts'
import { further } from './further/solids.ts'
import { sessions } from './sessions/solids.ts'
import { type Lesson, choice, number } from './schema.ts'
export const solids: Lesson[] = [
  {
    id: 'unit-cell',
    session: sessions['unit-cell'],
    tutorial: tutorials['unit-cell'],
    further: further['unit-cell'],
    title: 'Counting atoms in a unit cell',
    ask: 'Why does a cube with atoms drawn at eight corners contain only one atom’s worth of material?',
    idea: 'A crystal repeats a motif at regular lattice positions. A unit cell is a region that tiles the solid by translation. A conventional cell may contain several lattice points. A drawing often shows whole atoms extending far beyond the cell boundary. Count the fraction belonging to the cell.\n\nIn a cubic tiling each corner is shared by eight cubes, each edge by four and each face by two. A point entirely inside belongs to one cell. These weights follow from how cells meet and apply regardless of the radius used to draw a sphere.',
    rule: 'Cubic cell count = corners / 8 + edges / 4 + faces / 2 + interior',
    revisit: 'density',
    pause:
      'If you add a site to each face, how many cells share each new site? Compare with the corner contribution.',
    worked: [
      'A simple cubic cell has eight corner sites. They contribute 8 × ⅛ = 1.',
      'A body-centred cubic cell adds one interior site, giving two.',
      'A face-centred cubic cell instead adds six face sites, giving 1 + 6 × ½ = 4.',
    ],
    connection:
      'A periodic simulation often keeps fractional coordinates in the interval from zero inclusive to one exclusive. The upper boundary wraps to zero, preventing duplicate atoms at cell faces.',
    hints: [
      'Imagine the cube on the other side of each face. How much of each site belongs to the first cube?',
      'Count each corner as one eighth and each shared face site as one half. Interior atoms belong to a single cell.',
    ],
    checks: [
      number(
        'What is the effective count of six occupied face centres?',
        3,
        'atoms',
        'Six faces each contribute one half.',
      ),
      number(
        'A conventional cube has eight corner sites, six face centres and four interior atoms. How many atoms per cell?',
        8,
        'atoms',
        'The contributions are 1 + 3 + 4 = 8.',
      ),
    ],
    recall: ['What is a unit cell for?', 'Translations of the cell reproduce the periodic structure.'],
  },
  {
    id: 'crystal-density',
    session: sessions['crystal-density'],
    tutorial: tutorials['crystal-density'],
    further: further['crystal-density'],
    title: 'Density from lattice spacing',
    ask: 'How do measurements a fraction of a nanometre apart predict a macroscopic density?',
    idea: 'For a single-element crystal, the number of atoms per unit cell and the molar mass give the mass in one repeating unit. Divide by the cell volume to predict the density of an ideal crystal. A cubic cell with edge a has volume a³.\n\nUse a consistent length unit before cubing. Crystal density may differ from a bulk measurement if the object has pores, impurity phases or missing atoms. A disagreement can also reveal a wrong choice of conventional cell.',
    rule: 'ρ = Zcell M / (Nₐ a³) for a cubic elemental cell',
    revisit: 'unit-cell',
    pause: 'If your site count were too small by half, would the density be too high or too low?',
    worked: [
      'Silicon has eight atoms in its conventional diamond cubic cell. Use M = 28.085 g/mol and a ≈ 0.543 nm.',
      'Convert the edge to 5.43 × 10⁻⁸ cm and cube it to obtain 1.60 × 10⁻²² cm³. The cell mass is about 3.73 × 10⁻²² g.',
      'The quotient is about 2.33 g/cm³. A face-centred cubic lattice has four lattice points per conventional cell. Each point has a two-atom basis in diamond cubic silicon. Counting one atom per point would halve the density.',
    ],
    connection:
      'An atomistic file may store a primitive cell while a reference lists a conventional lattice constant. Compute mass and volume using the same cell before comparing predictions.',
    hints: [
      'Sketch a cube twice as wide, deep and tall. Count the original cubes inside it before considering the fixed mass.',
      'The exponents are identical in numerator and denominator. Cancel the common factor of ten raised to that power.',
    ],
    checks: [
      choice(
        'At fixed mass per cubic cell, doubling the edge makes density…',
        'One eighth as large',
        'One half as large',
        'Eight times larger',
        'The new volume is 2³ times as large.',
      ),
      number(
        'A model cell has mass 6 × 10⁻²² g and volume 2 × 10⁻²² cm³. Find its density.',
        3,
        'g/cm³',
        'The powers of ten cancel.',
      ),
    ],
    recall: [
      'Which quantity must be cubed in a cubic density calculation?',
      'The edge length, expressed in the required volume unit’s corresponding length unit.',
    ],
  },
  {
    id: 'diffraction',
    session: sessions.diffraction,
    tutorial: tutorials.diffraction,
    further: further.diffraction,
    title: 'Reading a diffraction peak',
    ask: 'Why does a diffraction instrument often report twice the angle in the equation?',
    idea: 'Waves scattered by parallel crystal planes reinforce one another when their path difference is an integer number of wavelengths. Bragg’s law relates this condition to the spacing d and the angle θ between the incident beam and the planes. The angle between the incident and scattered beams is 2θ in a common measurement geometry.\n\nA peak constrains a spacing. Identifying a structure usually requires several peaks and their intensities. Peak broadening can have several causes, including finite domain size and the instrument itself.',
    rule: 'nλ = 2d sin θ',
    revisit: 'unit-cell',
    pause: 'With the wavelength fixed, what must the sine of the angle do when the spacing shrinks?',
    worked: [
      'For first-order diffraction at 2θ = 60°, take λ = 0.154 nm.',
      'Use θ = 30°, so sin θ = 0.5. The spacing is 0.154 / (2 × 0.5) = 0.154 nm.',
      'At fixed order and wavelength, a smaller spacing produces a larger peak angle as long as the reflection is possible.',
    ],
    connection:
      'JavaScript Math.sin expects radians. Convert the stored 2θ in degrees by multiplying by π/360 before taking the sine.',
    hints: [
      'The detector reports the full scattering angle. The beam makes only half that angle with the reflecting planes.',
      'Isolate d in 2d sin θ = nλ. In degree mode the sine of thirty degrees is one half.',
    ],
    checks: [
      number(
        'An instrument reports 2θ = 80°. Which angle in degrees goes into Bragg’s law?',
        40,
        '°',
        'Halve the reported scattering angle.',
      ),
      number(
        'For n = 1, λ = 0.20 nm and θ = 30°, find d.',
        0.2,
        'nm',
        'The denominator is 2 sin 30° = 1.',
        0.001,
      ),
    ],
    recall: [
      'Why might an algebraic Bragg solution be physically impossible?',
      'If nλ/(2d) exceeds one there is no real angle with that sine.',
    ],
  },
  {
    id: 'defects',
    session: sessions.defects,
    tutorial: tutorials.defects,
    further: further.defects,
    title: 'Vacancies & substitution',
    ask: 'Can a crystal be nearly perfect and still contain billions of missing atoms?',
    idea: 'A vacancy is an unoccupied lattice site. A substitutional atom occupies a site normally held by another element. An interstitial sits between regular sites. These point defects can change transport and electrical behaviour even at low concentrations.\n\nFor independent dilute vacancies at equilibrium, a simple model gives a fraction proportional to exp(−Eᶠ/kᴮT). Creating vacancies costs energy while the number of possible arrangements favours some disorder. Preparation history can freeze in a different population.',
    rule: 'Defect count ≈ site count × defect fraction',
    revisit: 'unit-cell',
    pause:
      'How much larger is the simulated vacancy fraction? Compare the powers of ten for the two models.',
    worked: [
      'Consider 10¹⁸ possible sites and one vacancy per million sites. The fraction is 10⁻⁶.',
      'The sample still contains about 10¹² vacancies. A simulation of 1,000 sites has an expected count of 0.001.',
      'Forcing one vacancy into that small cell produces a fraction of 10⁻³, one thousand times larger than intended.',
    ],
    connection:
      'Report the concentration imposed by the finite simulation box. Repeating a small cell repeats its defect too, which can introduce artificial interactions.',
    hints: [
      'Divide the missing sites by all possible sites, including the empty ones. Convert that fraction into percent.',
      'Check whether the site is vacant, sits between regular sites or contains a different atom at a regular position.',
    ],
    checks: [
      number(
        'A model removes two atoms from 4,000 lattice sites. What is the vacancy percentage?',
        0.05,
        '%',
        '100 × 2 / 4,000 = 0.05.',
        0.0001,
      ),
      choice(
        'A phosphorus atom occupies a regular silicon site. This is…',
        'Substitutional',
        'Interstitial',
        'A vacancy',
        'The site remains occupied, but the occupant is a different element.',
      ),
    ],
    recall: [
      'Why are rare defects hard to simulate directly?',
      'A small model box can represent only coarse fractions such as one defect per box.',
    ],
  },
  {
    id: 'bands',
    session: sessions.bands,
    tutorial: tutorials.bands,
    further: further.bands,
    title: 'Energy bands & band gaps',
    ask: 'Why does a filled band fail to carry steady current like a partially filled band?',
    idea: 'Bringing many atoms together creates large sets of closely spaced electronic states called bands. In a completely filled band the contributions from occupied states cancel. A partially filled band has nearby available states, allowing the population to respond to an electric field.\n\nAn ideal semiconductor has a gap between valence and conduction bands. Excitation can create a conduction electron and a mobile absence called a hole. Actual light absorption also depends on momentum and transition rules. A photon with sufficient energy is only a first test.',
    rule: 'Photon threshold estimate     λmax (nm) ≈ 1,240 / Eg (eV)',
    revisit: 'photons',
    pause: 'What features of an actual solid could blur a threshold predicted from the gap alone?',
    worked: [
      'For a model material with a gap of 2.0 eV, the wavelength estimate is 620 nm.',
      'A 500 nm photon supplies about 2.48 eV, above this gap. An 800 nm photon supplies about 1.55 eV, below it.',
      'The comparison ignores defects, indirect transitions and multiphoton processes. A measured response curve gives a better design limit.',
    ],
    connection:
      'A detector pipeline should store its wavelength-dependent efficiency. A binary threshold is useful for a first pass but can distort reconstructed spectra near the edge.',
    hints: [
      'At the ideal threshold, photon energy equals the gap. Divide the given energy-length product by the gap energy.',
      'Trace the promoted electron back to its original band. What does it leave in the previously occupied state?',
    ],
    checks: [
      number(
        'Use hc ≈ 1,240 eV·nm to estimate the threshold wavelength for a 3.1 eV gap.',
        400,
        'nm',
        'Set photon energy equal to the gap. Divide 1,240 eV·nm by 3.1 eV to obtain 400 nm.',
        0.5,
      ),
      choice(
        'What accompanies a conduction electron excited from a filled valence band?',
        'A hole in the valence band',
        'A missing proton',
        'A second nucleus',
        'The missing valence electron leaves an unoccupied state that behaves as a positive carrier.',
      ),
    ],
    recall: [
      'Why might a photon above the gap still pass through?',
      'Transition probabilities, momentum constraints and sample thickness also affect absorption.',
    ],
    lab: 'bands',
  },
  {
    id: 'doping',
    session: sessions.doping,
    tutorial: tutorials.doping,
    further: further.doping,
    title: 'Doping silicon',
    ask: 'How can one impurity in a million sites alter a semiconductor?',
    idea: 'Silicon has four valence electrons. A substitutional phosphorus atom has five. In the simple donor picture its extra electron can be promoted to the conduction band with relatively little energy. Boron has three valence electrons and can accept an electron, leaving a mobile hole.\n\nAn n-type material has electrons as majority carriers. In p-type material holes dominate. The ionised impurities remain in the lattice and compensate the carrier charge. A bulk piece can be electrically neutral while conducting well.',
    rule: 'Conductivity     σ = q(nμₙ + pμₚ)',
    revisit: 'bands',
    pause:
      'Would doubling the carrier density always double conductivity? Look for the other factor that could change.',
    worked: [
      'Take a model n-type sample with electron density 10¹⁶ cm⁻³ and mobility 1,000 cm²/(V·s). Neglect holes.',
      'With q = 1.602 × 10⁻¹⁹ C, the conductivity is about 1.60 S/cm.',
      'A twofold change in n doubles σ only if mobility stays fixed. Scattering can change mobility as doping increases.',
    ],
    connection:
      'Device simulators distinguish immobile charged dopants from mobile carriers. Adding both to the current expression would count charges that cannot travel through the lattice.',
    hints: [
      'Compare the valence counts of the three dopants with silicon’s four. Which provides one fewer bonding electron?',
      'Group all the sites into blocks of a million. Place one dopant in each block.',
    ],
    checks: [
      choice(
        'Which dopant usually acts as an acceptor in silicon?',
        'Boron',
        'Phosphorus',
        'Arsenic',
        'Boron has one fewer valence electron than silicon.',
      ),
      number(
        'One dopant per million sites corresponds to how many dopants in ten million sites?',
        10,
        'dopants',
        'Multiply the site count by 10⁻⁶.',
      ),
    ],
    recall: [
      'Why can n-type silicon be neutral overall?',
      'Positive ionised donors compensate the mobile electrons in a neutral bulk sample.',
    ],
    lab: 'bands',
  },
]
