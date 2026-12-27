import { sample } from '../../labs/model.ts'
import { choice, number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const electrons = (excess: number) => (excess + Math.sqrt(excess ** 2 + 4)) / 2

export const further = {
  'unit-cell': {
    title: 'Find the fraction of a cube occupied by atoms',
    paragraphs: [
      'Imagine replacing the atoms of a metal with hard spheres of radius r. How much of a unit cell belongs to the spheres? The answer depends on the direction in which neighbouring spheres just touch.',
      'A simple cubic cell contains one sphere after sharing its corners. Spheres touch along an edge, so the edge is 2r. Divide the sphere volume, 4πr³ / 3, by the cube volume, 8r³. The occupied fraction is π / 6, about 0.524.',
      'A body-centred cubic cell contains two spheres. Along the body diagonal, a corner sphere touches the central sphere, which touches the opposite corner sphere. The two radii at the ends and the central diameter span 4r.',
      'The diagonal of a cube with edge a is √3 × a. Equating this to 4r gives a = 4r / √3. The occupied fraction is twice the sphere volume divided by the cube of this edge. The radii cancel, leaving π√3 / 8, about 0.680.',
      'The central site lets the structure pack more sphere volume into each cubic centimetre. In a real metal the electron density varies smoothly through the crystal. The hard-sphere fraction helps compare geometries and the sizes of gaps between sites.',
    ],
    question: number(
      'A face-centred cubic cell contains four spheres. They touch along a face diagonal, so the edge is 4r / √2. What percentage of the cell volume is occupied?',
      74.05,
      '%',
      'Four sphere volumes give 16πr³ / 3. Divide by the cube of 4r / √2 to get π√2 / 6, about 0.7405. The occupied percentage is about 74.05%.',
      0.1,
    ),
    hint: 'Choose r = 1 to simplify the arithmetic. Multiply the volume of a single sphere by four before dividing by the cell volume.',
  },
  'crystal-density': {
    title: 'Count surface sites on two faces of one crystal',
    paragraphs: [
      'Two samples cut from the same crystal can have identical bulk densities and different numbers of exposed atoms per square nanometre. A surface reaction needs a count per area. The first step is to decide which atoms lie in the exposed plane.',
      'Take a face-centred cubic metal with cell edge a = 0.400 nm. The plane parallel to a cube face is called a (100) plane. A square repeat on this plane has one atom at its centre and four shared corner atoms.',
      'Each corner belongs to four surface squares. Together the corners contribute one atom, so the square contains two sites. Its area is 0.160 nm². The planar density is 2 / 0.160 = 12.5 sites per square nanometre.',
      'A (111) plane cuts through three adjacent faces at their centres. Those centres form an equilateral triangle with side a / √2. The surface can be tiled with rhombuses made of two such triangles. Each rhombus has one effective site and area √3 × a² / 4.',
      'For the same cell edge, that area is about 0.0693 nm². The density is about 14.4 sites per square nanometre. The denser surface offers more sites per area. The energy of binding at those sites can also change with the neighbours surrounding each atom.',
    ],
    question: number(
      'A second face-centred cubic solid has edge 0.500 nm. How many sites per square nanometre lie in an ideal (100) plane?',
      8,
      'sites/nm²',
      'The square contains two sites and has area 0.500² = 0.250 nm². Its density is 2 / 0.250 = 8 sites per square nanometre. The larger edge gives fewer sites per area.',
    ),
    hint: 'Use the same two-dimensional sharing rule as before. The surface repeat has area a².',
  },
  diffraction: {
    title: 'Estimate crystal domain size from peak width',
    paragraphs: [
      'A powder pattern has a peak at the expected angle but the peak is broad. A small crystal domain contains fewer repeating planes. With fewer planes contributing, a wider range of angles can still give appreciable constructive interference.',
      'An instrument also broadens peaks. Measure a large-domain standard under the same conditions. For an approximate Gaussian model, subtract the square of the instrument width from the square of the observed width, then take the square root.',
      'A sample peak has full width at half maximum of 0.25° on the scattering angle axis. The standard gives 0.15°. The corrected width is √(0.25² − 0.15²) = 0.20°. Multiply by π / 180 to obtain 0.00349 radians.',
      'The Scherrer estimate divides the wavelength times a shape factor by the corrected width in radians times the cosine of the Bragg angle. For a peak centred at 2θ = 60°, use θ = 30°. With wavelength 0.154 nm and shape factor 0.90, the estimate is 0.90 × 0.154 / (0.00349 × 0.866), about 46 nm.',
      'This is a length over which the lattice scatters coherently in the measured direction. A particle can contain several domains. Variations in lattice spacing can broaden the peak too, so compare several reflections before attributing the full width to size.',
    ],
    question: number(
      'The corrected width of another sample is 0.40° at the same peak position. Keeping the wavelength and shape factor fixed, estimate the domain size in nanometres.',
      22.92,
      'nm',
      'The corrected width is now 0.40 × π / 180 radians. Substituting gives 0.90 × 0.154 / (0.00698 × 0.866), about 22.9 nm. Twice the width at the same angle means half the estimated size.',
      0.2,
    ),
    hint: 'The cosine and the numerator stay fixed. Compare the corrected widths, or convert the new width to radians and calculate directly.',
  },
  defects: {
    title: 'Balance vacancies in an ionic crystal',
    paragraphs: [
      'Remove a positive ion from the interior of an ionic crystal and the remaining lattice has one more negative charge than before. An atomistic model must account for this change when it creates a vacancy.',
      'Consider a crystal with one sodium site per chloride site. Removing one sodium ion leaves a vacancy with effective charge −1 relative to the perfect crystal. Removing one chloride ion leaves an effective charge +1. The two changes cancel.',
      'A set of missing ions that preserves the overall stoichiometry is a Schottky defect. In a physical crystal the displaced ions can join the surface. The empty sites in the interior need not be adjacent. Counting the vacancy populations alone does not specify their positions.',
      'A model with 10,000 sites of each type and 20 vacancies on each sublattice contains 9,980 sodium ions and 9,980 chloride ions. Both vacancy fractions are 0.2%. The net ionic charge is still zero.',
      'For a lattice with one doubly positive ion and two singly negative ions per formula unit, a neutral set requires three missing ions. The vacancy counts differ even when the fractions of vacant sites are equal. Other compensation mechanisms, including changes in electronic charge, are possible in real materials.',
    ],
    question: number(
      'A model of MX₂ has 2,000 positive sites and 4,000 negative sites. Each M ion has charge +2 and each X ion has charge −1. If 12 M sites are vacant, how many X vacancies preserve neutrality with no other defects?',
      24,
      'vacancies',
      'Twelve missing positive ions give an effective charge of −24. Each missing negative ion supplies +1, so 24 X vacancies restore neutrality. The fractions are equal at 12 / 2,000 = 24 / 4,000 = 0.006.',
    ),
    hint: 'Count charge units lost from each sublattice. Each missing M ion must be balanced by the removal of two X ions.',
  },
  bands: {
    title: 'Explain why some semiconductors emit light more readily',
    paragraphs: [
      'An electron can return from a conduction band to a vacant state in a valence band. The energy difference might be released as a photon. Whether this transition is likely depends on the positions of the two states in the band diagram.',
      'A band diagram plots energy against a variable called wave vector. It tracks crystal momentum, which describes how the electron wave changes from cell to cell. The light emitted in an ordinary optical transition carries very little crystal momentum on the scale of the diagram.',
      'In a direct-gap material the conduction band minimum and valence band maximum occur at the same wave vector. An electron near the minimum can fill a hole near the maximum by emitting a photon with little change in wave vector. Gallium arsenide is an example.',
      'In an indirect-gap material such as silicon, the two extrema occur at different wave vectors. A lattice vibration can take up or supply the missing crystal momentum. A quantum of this vibration is called a phonon. The additional participant makes light emission near the gap less likely.',
      'Suppose two candidate materials both have a gap of 1.4 eV. Both have a photon wavelength scale near 886 nm. To choose an emitter, inspect the band extrema and the competing ways a carrier can lose energy. Equal gaps alone leave that choice unresolved.',
    ],
    question: choice(
      'A measured valence maximum is at wave vector zero and the conduction minimum is at a different, inequivalent wave vector. What can assist a photon transition between these extrema?',
      'A lattice vibration that supplies or absorbs crystal momentum',
      'A second electron in the same filled valence state',
      'A change of the wavelength unit from nanometres to metres',
      'The gap is indirect. Energy and crystal momentum must both balance. A phonon can account for the wave-vector difference while a photon carries most of the energy.',
    ),
    hint: 'Look for a physical participant that can exchange momentum with the electron while the photon carries energy away.',
  },
  doping: {
    title: 'Recover the minority carrier concentration',
    paragraphs: [
      'In a semiconductor at thermal equilibrium, an electron promoted across the gap leaves a hole behind. Donors can supply extra electrons. A simple model predicts how the hole population changes as the electron population grows.',
      'Let the intrinsic carrier concentration be the density of either carrier in an undoped sample. Divide both carrier densities by this intrinsic value. Call the resulting electron ratio n and the hole ratio p. In the dilute equilibrium model at fixed temperature, their product is one.',
      'Suppose fully ionised donors outnumber acceptors by three times the intrinsic concentration. Electrical neutrality requires n − p = 3. Substituting p = 1 / n gives n² − 3n − 1 = 0. The positive root is about 3.303, so p is about 0.303.',
      'If the intrinsic concentration is 10¹⁰ cm⁻³, the electron density is about 3.303 × 10¹⁰ cm⁻³ and the hole density is about 3.03 × 10⁹ cm⁻³. Their difference is the net donor density. Their product is the square of the intrinsic concentration.',
      'Move along the graph from an excess of acceptors to an excess of donors. At zero excess the two ratios are both one. Well to the right, the electron ratio approaches the net donor ratio. Using this shortcut close to zero would miss a large population of thermally generated carriers.',
    ],
    chart: {
      x: 'Net donors / intrinsic density',
      y: 'Carrier / intrinsic density',
      series: [
        sample('Electrons', -5, 5, electrons, 100),
        sample('Holes', -5, 5, (excess) => 1 / electrons(excess), 100),
      ],
      mark: [0, 1],
      zero: true,
    },
    question: number(
      'At the same temperature a sample has an electron concentration four times the intrinsic concentration. What is its hole concentration as a fraction of the intrinsic value?',
      0.25,
      '',
      'The product of the two ratios is one. The hole ratio is 1 / 4 = 0.25. The net donor ratio would be 4 − 0.25 = 3.75, which also satisfies neutrality.',
    ),
    hint: 'Use the equilibrium product of the two normalised densities. The answer is a fraction of one.',
  },
} satisfies Record<string, FurtherStudy>
