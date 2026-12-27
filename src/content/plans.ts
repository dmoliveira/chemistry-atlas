import { course } from './catalogue'
export type Block = { title: string; goal: string; ids: string[]; projects: string[] }
type Plan = { id: string; label: string; title: string; description: string; blocks: Block[] }
const sessions = [
  [
    'Measure a thin film',
    'Build a short measurement report. Connect mass and area to thickness, then explain how an isotope label differs from a bulk atomic weight.',
  ],
  [
    'From shape to reaction',
    'Create a digital molecule card with measured angles, a Lewis structure and a balanced reaction. Check both electron and atom counts.',
  ],
  [
    'Track matter and energy',
    'Write a system-boundary diagram and a calculation that conserves inventory and tracks heat. Carry units through every step.',
  ],
  [
    'Separate rate from equilibrium',
    'Present a simulated decay and a buffer response. Explain why a rate constant and an equilibrium constant answer different questions.',
  ],
  [
    'Design a field instrument',
    'Specify an energy budget and compare candidate polymer housings. Identify where chemical ageing or the environment might invalidate your estimate.',
  ],
  [
    'Read a signal from light',
    'Select a detector using a band-gap threshold, then recover an unknown concentration. Report a noise source the model omits.',
  ],
  [
    'Turn equations into software',
    'Validate a wavefunction and compare two time integrators. Submit convergence plots that distinguish discretisation error from model assumptions.',
  ],
  [
    'Defend a prediction',
    'Estimate a transport property, define a reproducible split and compare a predictor with a baseline. Publish a model card that states when to withhold a prediction.',
  ],
]
const group = (title: string, goal: string, lessons: string, projects = ''): Block => ({
  title,
  goal,
  ids: lessons.split(' '),
  projects: projects ? projects.split(' ') : [],
})
export const plans: Plan[] = [
  {
    id: 'four-years',
    label: 'Four years',
    title: 'Eight semesters of chemistry',
    description:
      'A self-paced companion to a computing or engineering degree. Study one lesson a week for twelve weeks. Each semester connects two chapters through a problem and two projects. Reserve two weeks to test, revise and present your work.',
    blocks: sessions.map(([title, goal], i) => {
      const chapters = course.slice(i * 2, i * 2 + 2)
      return {
        title,
        goal,
        ids: chapters.flatMap((c) => c.lessons.map((l) => l.id)),
        projects: chapters.map((c) => c.id),
      }
    }),
  },
  {
    id: 'afternoon',
    label: 'One afternoon',
    title: 'From an atom to a chip',
    description:
      'A short introduction for curious beginners. Watch the silicon film, build the atom and finish by testing which photons a detector could absorb.',
    blocks: [
      group(
        'Count the particles',
        'Use the atom builder to change an isotope and create an ion. Explain what makes both atoms silicon.',
        'particles identity isotopes',
      ),
      group(
        'Connect structure to light',
        'Check where silicon sits in the periodic table. Compare two photon wavelengths and note which has enough energy to cross the gap.',
        'photons periodicity bands',
      ),
    ],
  },
  {
    id: 'semester',
    label: 'One semester',
    title: 'Chemistry for a first design course',
    description:
      'Twelve weekly topics, with one measurement project and one design project. Finish every block with a short explanation you could give a teammate.',
    blocks: [
      group(
        'Weeks 1–3 · Quantities',
        'Start from a physical measurement and carry units through your calculation.',
        'units density moles',
        'matter',
      ),
      group(
        'Weeks 4–6 · Structure',
        'Build an atom and relate molecular shape to the distribution of charge.',
        'identity geometry polarity',
      ),
      group(
        'Weeks 7–9 · Change',
        'Balance an equation, account for solutions and estimate temperature change.',
        'balancing molarity heat',
      ),
      group(
        'Weeks 10–12 · Devices',
        'Use a redox model to trace current, then budget the runtime of a remote sensor.',
        'redox galvanic capacity',
        'cells',
      ),
    ],
  },
  {
    id: 'computing',
    label: 'Computer science',
    title: 'Computing with chemical models',
    description:
      'Use the chemistry behind a dataset to choose representations, test algorithms and evaluate a small model. If the notation is new, start with the Foundations chapters.',
    blocks: [
      group(
        'Represent a system',
        'Validate quantities, identifiers and invariants. Explain which errors are detectable from a record alone.',
        'units uncertainty identity isotopes formulas balancing',
        'atoms reactions',
      ),
      group(
        'Simulate motion',
        'Build and compare time-stepping methods. Test conservation, boundary conditions and numerical stability.',
        'potential forces verlet periodic-box walk diffusion-grid',
        'simulation transport',
      ),
      group(
        'Evaluate a model',
        'Design a family-aware split, document leakage checks and report honest limits.',
        'schema features split baseline metrics domain',
        'data',
      ),
    ],
  },
  {
    id: 'engineering',
    label: 'Engineering',
    title: 'Materials, power and sensing',
    description:
      'Trace a measurement from the material in a component to the signal at the output. Use the projects to build a design portfolio with assumptions and uncertainty estimates.',
    blocks: [
      group(
        'Specify a material',
        'Link structure to density and performance. Compare two idealised materials and list the missing physical data.',
        'density geometry attraction averages unit-cell crystal-density',
        'carbon matter',
      ),
      group(
        'Set an energy budget',
        'Connect reaction energy and electrical work to the losses in a device.',
        'heat gibbs galvanic voltage capacity corrosion',
        'energy cells',
      ),
      group(
        'Recover a signal',
        'Match a solid to a wavelength, then calibrate a detector and quantify a noise source.',
        'bands doping spectra beer calibration noise',
        'solids sensors',
      ),
    ],
  },
]
