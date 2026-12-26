// One starting term for every lesson. The lesson supplies context, exceptions and a worked example.
export const glossary: Record<string, [term: string, definition: string]> = {
  particles: [
    'Phase',
    'A region of matter with uniform physical and chemical characteristics. Liquid water and its ice are two phases of the same substance.',
  ],
  substances: [
    'Mixture',
    'A combination of substances whose proportions can vary. A homogeneous mixture has a uniform composition at the scale being considered.',
  ],
  units: [
    'Dimensional analysis',
    'Tracking dimensions such as length and time through an expression. Conversion factors change the units while preserving a quantity.',
  ],
  uncertainty: [
    'Measurement uncertainty',
    'A description of the spread of values reasonably attributable to a measured quantity given the available information.',
  ],
  density: [
    'Density',
    'Mass per unit volume. Density can depend on temperature, pressure, composition and how much empty space a sample contains.',
  ],
  moles: [
    'Mole',
    'The SI unit for amount of substance. One mole contains exactly 6.02214076 × 10²³ specified entities. Name the entity when counting.',
  ],
  identity: [
    'Atomic number',
    'The number of protons in a nucleus, denoted Z. It determines the element independently of charge or isotope.',
  ],
  isotopes: [
    'Isotope',
    'One of the forms of an element distinguished by neutron number. Isotopes have the same Z but different mass numbers.',
  ],
  photons: ['Photon', 'A quantum of electromagnetic radiation. Its energy is proportional to frequency.'],
  orbitals: [
    'Atomic orbital',
    'A one-electron wavefunction associated with an atom. Its squared magnitude describes a probability density.',
  ],
  configuration: [
    'Electron configuration',
    'A description of how electrons occupy the orbitals of an atom, ion or molecule. Superscripts give the occupation numbers.',
  ],
  periodicity: [
    'Ionisation energy',
    'Energy needed to remove an electron from an isolated gas-phase particle. The first value starts from a neutral atom in its ground state.',
  ],
  'bond-types': [
    'Covalent bond',
    'A chemical bond involving shared electron density between atoms. Unequal sharing can produce a polar bond.',
  ],
  lewis: [
    'Lewis structure',
    'A drawing of valence electrons using bonds and lone pairs. Several drawings may be needed to represent delocalised bonding.',
  ],
  'formal-charge': [
    'Formal charge',
    'An electron-counting assignment obtained by splitting bonding electrons equally between bonded partners.',
  ],
  geometry: [
    'VSEPR',
    'Valence shell electron pair repulsion. A model that predicts approximate arrangements by separating regions of electron density around a central atom.',
  ],
  polarity: [
    'Dipole moment',
    'A vector quantity describing separation of charge. In a neutral molecule, contributions can cancel through symmetry.',
  ],
  attraction: [
    'Intermolecular forces',
    'Attractions and repulsions between molecules. Examples include dispersion, dipole interactions and hydrogen bonding.',
  ],
  formulas: [
    'Molar mass',
    'Mass divided by amount of substance. In g/mol its numerical value is closely approximated by the sum of the relative atomic masses in a formula.',
  ],
  balancing: [
    'Chemical equation',
    'A symbolic account of a chemical change. A balanced equation conserves each element and total charge.',
  ],
  ratios: [
    'Stoichiometry',
    'The quantitative relationships between reactants and products expressed by balanced chemical equations.',
  ],
  limiting: [
    'Limiting reactant',
    'A reactant whose initial amount limits the extent of the specified reaction. Two reactants can reach that limit together.',
  ],
  yield: [
    'Percentage yield',
    'The measured product amount divided by the theoretical product amount, times 100. Both amounts must use the same basis.',
  ],
  redox: [
    'Oxidation',
    'An increase in oxidation state. In electron bookkeeping, one species loses electrons while another accepts them.',
  ],
  pressure: [
    'Absolute pressure',
    'Pressure relative to a perfect vacuum. Gas-law calculations require an absolute pressure scale.',
  ],
  'ideal-gas': [
    'Ideal gas',
    'A model of particles with negligible occupied volume and no intermolecular interaction energy. Its equation of state is PV = nRT.',
  ],
  partial: [
    'Partial pressure',
    'For an ideal gas mixture, the pressure a component would exert alone in the same volume at the same temperature.',
  ],
  molarity: [
    'Molarity',
    'Amount of solute divided by the final solution volume, often reported in mol/L or M.',
  ],
  dilution: [
    'Dilution',
    'Lowering a solute concentration by adding solvent. The amount of solute is conserved when there is no loss or reaction.',
  ],
  solubility: [
    'Solubility',
    'The equilibrium amount of solute that dissolves in a specified quantity of solvent or solution under given conditions.',
  ],
  heat: [
    'Specific heat capacity',
    'The energy per unit mass needed for a one-kelvin temperature rise under specified conditions, away from phase changes.',
  ],
  'first-law': [
    'Internal energy',
    'A state function accounting for microscopic energy within a system. For a closed system its change equals heat in plus work done on it.',
  ],
  enthalpy: [
    'Enthalpy',
    'The state function H = U + PV. At constant pressure with only pressure–volume work, the heat supplied equals the enthalpy change.',
  ],
  entropy: [
    'Entropy',
    'A state function connected to the number and probabilities of accessible microscopic configurations. For equally probable states, S = k ln Ω.',
  ],
  gibbs: [
    'Gibbs energy',
    'G = H − TS. At constant temperature and pressure, the sign of the reaction Gibbs energy indicates the favoured direction at the current composition.',
  ],
  'phase-energy': [
    'Latent heat',
    'Energy absorbed or released during a phase transition. A pure substance at constant pressure can change phase without changing temperature.',
  ],
  rates: [
    'Reaction rate',
    'Rate of change of reaction extent. For a constant-volume system, concentration changes can be scaled by stoichiometric coefficients to express a common rate.',
  ],
  orders: [
    'Reaction order',
    'The exponent of a concentration in an empirical rate law. The overall order is the sum of these exponents.',
  ],
  halflife: [
    'Half-life',
    'Time needed for a quantity to fall to half its starting value. For first-order decay it is independent of the starting amount.',
  ],
  activation: [
    'Activation energy',
    'The Arrhenius parameter that quantifies the temperature dependence of a rate constant. For a simple activated process it reflects an energy barrier.',
  ],
  equilibrium: [
    'Equilibrium constant',
    'The equilibrium value of the reaction quotient for a specified reaction, temperature and choice of standard states.',
  ],
  shifts: [
    'Reaction quotient',
    'An activity product Q formed using stoichiometric powers at the current composition. Comparing Q with K predicts which direction is favoured.',
  ],
  protons: [
    'Conjugate acid–base pair',
    'Two species related by the transfer of one proton. The acid has one more proton than its conjugate base.',
  ],
  ph: [
    'pH',
    'The negative base-ten logarithm of hydrogen ion activity. Concentration relative to 1 M is a dilute-solution approximation.',
  ],
  strength: [
    'Acid dissociation constant',
    'The equilibrium constant Kₐ for an acid transferring a proton to water. A larger Kₐ corresponds to a stronger acid in that solvent.',
  ],
  buffer: [
    'Buffer',
    'A mixture that limits pH change on adding a modest amount of acid or base. A common example contains a weak acid and its conjugate base.',
  ],
  titration: [
    'Equivalence point',
    'The stage when the added amount of titrant matches the initial analyte amount according to the reaction stoichiometry. Its pH depends on the chemistry.',
  ],
  'solubility-product': [
    'Solubility product',
    'The equilibrium product of dissolved ion activities raised to their stoichiometric powers for dissolution of a given sparingly soluble solid.',
  ],
  galvanic: [
    'Galvanic cell',
    'An electrochemical cell that can deliver electrical work from a spontaneous redox reaction. Oxidation occurs at the anode and reduction at the cathode.',
  ],
  voltage: [
    'Cell potential',
    'The difference in electric potential between the electrodes. Under reversible conditions it relates to reaction Gibbs energy through ΔG = −nFE.',
  ],
  nernst: [
    'Activity',
    'A dimensionless measure of effective concentration or pressure relative to a standard state. Nonideal interactions can make activities differ from simple concentration ratios.',
  ],
  faraday: [
    'Faraday constant',
    'The magnitude of electric charge per mole of electrons, approximately 96,485 C/mol.',
  ],
  capacity: [
    'Charge capacity',
    'The charge available under specified discharge conditions, often expressed in ampere-hours. One Ah equals 3,600 coulombs.',
  ],
  corrosion: [
    'Corrosion',
    'Deterioration of a material through chemical or electrochemical interaction with its surroundings. Loss may be local rather than uniform.',
  ],
  skeleton: [
    'Carbon skeleton',
    'The connected framework of carbon atoms in an organic structure. It can include straight chains, branches and rings.',
  ],
  groups: [
    'Functional group',
    'A recurring arrangement of atoms associated with a set of characteristic chemical behaviours. The surrounding structure also matters.',
  ],
  isomers: [
    'Isomers',
    'Compounds with the same molecular formula that differ in atom connectivity or spatial arrangement.',
  ],
  chains: [
    'Repeat unit',
    'A structural segment whose repetition describes a regular polymer chain. End groups require separate accounting.',
  ],
  averages: [
    'Dispersity',
    'For a molar mass distribution, the ratio of mass-average molar mass to number-average molar mass. Equal chain masses give a ratio of one.',
  ],
  'polymer-state': [
    'Glass transition',
    'A temperature range over which segmental motion in an amorphous material becomes much more accessible on the observation timescale.',
  ],
  'unit-cell': [
    'Unit cell',
    'A repeating spatial unit of a crystal. Repetition by lattice translations reconstructs the periodic structure.',
  ],
  'crystal-density': [
    'Packing fraction',
    'The fraction of cell volume occupied by model spheres in a specified crystal packing. It depends on the chosen sphere model.',
  ],
  diffraction: [
    'Bragg diffraction',
    'Constructive interference of waves scattered from equally spaced planes when the path difference is an integer multiple of the wavelength.',
  ],
  defects: [
    'Vacancy',
    'A crystal defect in which a normally occupied lattice site is empty. Vacancies can enable atomic diffusion.',
  ],
  bands: [
    'Band gap',
    'The energy separation between the valence-band maximum and conduction-band minimum in a semiconductor or insulator.',
  ],
  doping: [
    'Doping',
    'Introducing selected impurities into a material to alter properties such as its concentration of mobile charge carriers.',
  ],
  spectra: [
    'Spectrum',
    'A quantity, such as intensity or absorbance, measured as a function of wavelength, frequency or another spectral coordinate.',
  ],
  transmission: [
    'Transmittance',
    'The fraction of incident radiant power transmitted through a sample, typically estimated using a reference reading.',
  ],
  beer: [
    'Absorbance',
    'A logarithmic measure defined by A = −log₁₀ T. A transmittance of one tenth corresponds to absorbance one.',
  ],
  calibration: [
    'Calibration',
    'Establishing a relation between a measured signal and reference values, with a stated range and uncertainty.',
  ],
  vibration: [
    'Normal mode',
    'A collective pattern of motion in which the coordinates of a harmonic system oscillate with a common frequency.',
  ],
  noise: [
    'Signal-to-noise ratio',
    'A comparison of signal size with a stated noise measure. Define both quantities and their bandwidth or observation interval.',
  ],
  waves: [
    'De Broglie wavelength',
    'The wavelength associated with a particle of momentum magnitude p, given by h/p.',
  ],
  probability: [
    'Probability density',
    'A quantity whose integral over a region gives the probability of an outcome in that region. The density can carry units.',
  ],
  box: [
    'Quantum number',
    'A discrete label identifying a state or a property of a state. The integer n labels standing waves in the one-dimensional box.',
  ],
  eigen: [
    'Eigenvalue',
    'A scalar by which an operator multiplies a particular nonzero vector. Energy eigenvalues arise from the Hamiltonian operator.',
  ],
  mo: [
    'Molecular orbital',
    'A one-electron wavefunction associated with a molecule. It can extend across multiple atomic centres.',
  ],
  basis: [
    'Basis set',
    'Functions used to represent more complicated functions through linear combinations. A finite basis limits what a calculation can represent.',
  ],
  potential: [
    'Pair potential',
    'A model energy assigned to the relative configuration of two particles. A central pair potential, such as the Lennard–Jones model, depends only on their distance.',
  ],
  forces: [
    'Force',
    'The negative spatial gradient of potential energy for a conservative interaction. Its direction points towards decreasing energy.',
  ],
  verlet: [
    'Velocity Verlet',
    'A time-stepping method that updates velocity in two half steps around a full position update.',
  ],
  'periodic-box': [
    'Periodic boundary conditions',
    'A model in which a particle leaving one side of a simulation box enters through the opposite face.',
  ],
  neighbours: [
    'Neighbour list',
    'A stored set of nearby particle pairs used to avoid repeatedly testing all possible pairs during short-range force calculations.',
  ],
  trajectory: [
    'Trajectory',
    'A sequence of system configurations indexed by time. Adjacent samples are often correlated.',
  ],
  walk: [
    'Mean-square displacement',
    'The average squared distance between positions separated by a given time interval. Its slope can reveal a diffusion coefficient.',
  ],
  flux: [
    'Flux',
    'The amount crossing a unit area per unit time, with a sign or direction set by the chosen surface orientation.',
  ],
  'diffusion-grid': [
    'Finite difference',
    'An approximation to a derivative using values at nearby grid points. Grid spacing and time step affect accuracy and stability.',
  ],
  surface: [
    'Specific surface area',
    'The surface area of a material per unit mass, often reported in m²/g. Which pores are accessible depends on the probe.',
  ],
  adsorption: [
    'Adsorption',
    'Accumulation of a substance at an interface. In a one-layer model the number of adsorption sites limits uptake.',
  ],
  membranes: [
    'Permeability',
    'A transport property relating passage through a material to a driving difference. Definitions and units depend on the transport model.',
  ],
  schema: [
    'Data provenance',
    'The origin and processing history of a record, including sample identity, measurement conditions, source and transformations.',
  ],
  features: [
    'Descriptor',
    'A numerical representation of an aspect of chemical structure or composition used as an input to a model.',
  ],
  split: [
    'Data leakage',
    'Use of information that would be unavailable at prediction time, including test-set information in training or preprocessing.',
  ],
  baseline: [
    'Baseline',
    'A simple prediction rule evaluated on the same held-out examples and metrics as a more complex model.',
  ],
  metrics: [
    'Mean absolute error',
    'The average magnitude of the prediction residuals. MAE has the units of the quantity being predicted.',
  ],
  domain: [
    'Applicability domain',
    'The range of inputs and conditions under which a model has supporting validation evidence.',
  ],
}
