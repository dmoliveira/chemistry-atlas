export type Film = {
  id: string
  title: string
  lab: string
  lesson: string
  description: string
  cues: [number, string][]
}
export const films: Film[] = [
  {
    id: 'silicon',
    title: 'What makes silicon silicon?',
    lab: 'atom',
    lesson: 'identity',
    description: 'Change a neutron, then an electron, and follow the identity of an atom.',
    cues: [
      [0.2, 'What makes a silicon atom, silicon? Count the protons in its nucleus.'],
      [6.25, 'There are fourteen. That number is its address in the periodic table.'],
      [12.8, 'Now count the neutrons. With fourteen of those, we have silicon twenty-eight.'],
      [19.65, "Add just one neutron. The atom is heavier, but it's still silicon."],
      [26.15, 'We call these different versions of the same element isotopes.'],
      [32.45, 'What if we take an electron away from the neutral atom instead?'],
      [39, 'Fourteen positive charges, thirteen negative ones. One positive charge is left over.'],
      [45.6, 'Now we have an ion. Protons set the identity. Electrons help set the charge.'],
      [53.15, 'Try it yourself. Can you make a different isotope without changing the charge?'],
    ],
  },
  {
    id: 'kinetics',
    title: 'Half of what remains',
    lab: 'rates',
    lesson: 'halflife',
    description: 'Count the remaining molecules in a first-order reaction.',
    cues: [
      [0.2, 'Imagine a sample containing eighty molecules of a reactant.'],
      [6.22, 'Each molecule has the same chance of reacting in the next second.'],
      [12.65, 'Suppose the half-life is ten seconds. How many molecules will remain?'],
      [19.65, 'After ten seconds, we expect forty. After another ten, just twenty.'],
      [26.15, 'Wait ten seconds more. Now we expect ten.'],
      [32.4, 'Each interval takes away the same fraction, but a smaller number.'],
      [39.15, "That's why the curve flattens, even though the rate constant hasn't changed."],
      [45.65, 'With just a few molecules, the actual count will jump around that prediction.'],
      [53.15, 'Try doubling the initial amount. What happens to the half-life?'],
    ],
  },
  {
    id: 'battery',
    title: 'Two routes for charge',
    lab: 'cell',
    lesson: 'galvanic',
    description: 'Trace electrons and ions through a zinc–copper cell.',
    cues: [
      [0.18, 'How does a chemical reaction light a bulb? Start with two metals, zinc and copper.'],
      [6.1, 'In a working cell, zinc atoms give up electrons and become dissolved ions.'],
      [12.8, 'Those electrons travel through the wire. The bulb sits along that path.'],
      [19.7, 'At the other electrode, copper ions accept electrons and become copper metal.'],
      [26.15, 'Follow the mass. The zinc strip gets lighter. The copper strip gets heavier.'],
      [34.7, "But the wire alone can't keep the reaction going."],
      [39.1, 'Ions also move through a salt bridge, keeping each solution nearly neutral.'],
      [45.5, 'Take the bridge away, and charge builds up. The current quickly fades.'],
      [53.25, 'Now try the cell model. Can you predict which way the electrons move?'],
    ],
  },
  {
    id: 'diffusion',
    title: 'A walk without directions',
    lab: 'diffusion',
    lesson: 'walk',
    description: 'Discover the link between elapsed time and the spread of a cloud.',
    cues: [
      [0.2, 'Picture a tiny particle suspended in water. Molecules jostle it from every side.'],
      [6.25, 'Each step seems unpredictable. Can we say anything about a thousand particles?'],
      [12.65, 'Start them together. After a while, some move left. Others move right.'],
      [19.4, 'Their average position stays close to the start, even as the cloud spreads.'],
      [26.25, 'To measure that spread, square each displacement before taking the average.'],
      [32.55, 'For ordinary diffusion, this average grows in proportion to time.'],
      [39.15, 'Take the square root, and you have a typical distance.'],
      [45.65, "So, to double that distance, you'll need four times as long."],
      [53.3, 'Test that idea in the lab. How long would it take to go three times as far?'],
    ],
  },
]
