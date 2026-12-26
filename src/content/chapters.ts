export const levels = ['Foundations', 'Core', 'Applied', 'Advanced'] as const
export const repo = 'https://github.com/dmoliveira/chemistry-atlas'
export const stripe = 'https://buy.stripe.com/8x200i8bSgVe3Vl3g8bfO00'
export const sources = {
  chemistry: ['OpenStax · Chemistry 2e', 'https://openstax.org/details/books/chemistry-2e'],
  solid: [
    'MIT · Introduction to Solid State Chemistry',
    'https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/',
  ],
  weights: ['CIAAW · Abridged standard atomic weights', 'https://ciaaw.org/abridged-atomic-weights.htm'],
  constants: ['NIST · Fundamental physical constants', 'https://physics.nist.gov/cuu/Constants/'],
  equilibrium: [
    'OpenStax · Shifting equilibria',
    'https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle',
  ],
  buffer: ['OpenStax · Buffers', 'https://openstax.org/books/chemistry-2e/pages/14-6-buffers'],
  chips: [
    'OpenStax · Semiconductors and doping',
    'https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping',
  ],
  absorbance: [
    'LibreTexts · The Beer–Lambert law',
    'https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Spectroscopy/Electronic_Spectroscopy/Electronic_Spectroscopy_Basics/The_Beer-Lambert_Law',
  ],
  adsorption: [
    'LibreTexts · The Langmuir isotherm',
    'https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Surface_Science_%28Nix%29/03%3A_The_Langmuir_Isotherm',
  ],
  motion: [
    'GROMACS · Molecular dynamics',
    'https://manual.gromacs.org/current/reference-manual/algorithms/molecular-dynamics.html',
  ],
  quantum: ['MIT · Physical Chemistry', 'https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/'],
  md: [
    'GROMACS · Non-bonded interactions',
    'https://manual.gromacs.org/current/reference-manual/functions/nonbonded-interactions.html',
  ],
  learning: ['scikit-learn · Common pitfalls', 'https://scikit-learn.org/stable/common_pitfalls.html'],
  nist: ['NIST · Chemistry WebBook', 'https://webbook.nist.gov/chemistry/'],
} as const

export type Source = keyof typeof sources
type ChapterSpec = [
  id: string,
  title: string,
  description: string,
  lab: string,
  reading: string,
  refs: Source[],
]

const specs: ChapterSpec[] = [
  [
    'matter',
    'Matter & measurement',
    'Start with a drop of water. Learn to count particles, measure properties and keep track of units.',
    'density',
    'Chemistry 2e, chapters 1–3',
    ['chemistry', 'weights', 'constants'],
  ],
  [
    'atoms',
    'Atomic structure',
    'Build an atom, trace its spectrum and read the patterns in the periodic table.',
    'atom',
    'Chemistry 2e, chapters 2 and 6. MIT 3.091SC, lectures 2–7.',
    ['chemistry', 'solid', 'weights'],
  ],
  [
    'bonds',
    'Chemical bonding',
    'Connect electrons to shape, polarity and the properties of materials.',
    'molecules',
    'Chemistry 2e, chapters 7, 8 and 10',
    ['chemistry', 'solid'],
  ],
  [
    'reactions',
    'Chemical reactions',
    'Balance equations, find the limiting reactant and account for every atom.',
    'balance',
    'Chemistry 2e, chapter 4',
    ['chemistry', 'weights'],
  ],
  [
    'mixtures',
    'Gases & solutions',
    'Reason about pressure, dilution, dissolved ions and concentration.',
    'gas',
    'Chemistry 2e, sections 3.3–3.4 and chapters 9 and 11',
    ['chemistry', 'constants'],
  ],
  [
    'energy',
    'Thermodynamics',
    'Follow energy across a boundary and predict which changes are favourable.',
    'heat',
    'Chemistry 2e, chapters 5, 10 and 16',
    ['chemistry', 'constants'],
  ],
  [
    'rates',
    'Kinetics & equilibrium',
    'Separate how fast a system changes from where it ends up.',
    'rates',
    'Chemistry 2e, chapters 12–13',
    ['chemistry', 'equilibrium'],
  ],
  [
    'acids',
    'Acids & bases',
    'Read the logarithmic pH scale and model how a buffer responds.',
    'titration',
    'Chemistry 2e, chapter 14. Work through the buffer examples in section 14.6.',
    ['chemistry', 'buffer'],
  ],
  [
    'cells',
    'Electrochemistry',
    'Trace charge through a cell, predict voltage and estimate stored energy.',
    'cell',
    'Chemistry 2e, chapter 17',
    ['chemistry', 'constants'],
  ],
  [
    'carbon',
    'Organic chemistry & polymers',
    'Recognise functional groups, distinguish isomers and model a chain.',
    'polymer',
    'Chemistry 2e, chapter 20. MIT 3.091SC, lectures 27–29.',
    ['chemistry', 'solid'],
  ],
  [
    'solids',
    'Solids & semiconductors',
    'Go from crystal geometry to vacancies, charge carriers and silicon devices.',
    'lattice',
    'MIT 3.091SC, lectures 13–24',
    ['solid', 'chemistry', 'chips'],
  ],
  [
    'sensors',
    'Spectroscopy & sensors',
    'Use light to measure concentration and test a calibration curve.',
    'optics',
    'Chemistry 2e, chapter 6. Compare spectra in the NIST WebBook.',
    ['chemistry', 'nist', 'absorbance'],
  ],
  [
    'quantum',
    'Quantum chemistry',
    'Explore waves, probability, confinement and electronic structure.',
    'wave',
    'MIT 5.61, quantum mechanics and electronic structure',
    ['quantum', 'constants', 'chemistry'],
  ],
  [
    'simulation',
    'Molecular simulation',
    'Turn a model of interacting particles into a numerical experiment.',
    'potential',
    'GROMACS reference manual, non-bonded interactions',
    ['md', 'motion', 'quantum'],
  ],
  [
    'transport',
    'Transport & interfaces',
    'Link random walks, diffusion, adsorption and surface area.',
    'diffusion',
    'MIT 3.091SC, lectures 24–25. Explore the Langmuir isotherm in LibreTexts.',
    ['solid', 'adsorption'],
  ],
  [
    'data',
    'Chemical data & ML',
    'Turn structures into features and test whether a model generalises.',
    'fit',
    'scikit-learn, common pitfalls. Use data from the NIST WebBook for follow-up.',
    ['learning', 'nist'],
  ],
]

export const chapters = specs.map(([id, title, description, lab, reading, refs], i) => ({
  id,
  title,
  description,
  lab,
  reading,
  refs,
  index: i + 1,
  level: levels[Math.floor(i / 4)],
  art: './art/' + (i + 1) + '.webp',
  color: ['blue', 'orange', 'green', 'plum'][i % 4],
}))
export type Chapter = (typeof chapters)[number]
