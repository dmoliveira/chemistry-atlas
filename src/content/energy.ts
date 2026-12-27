import { tutorials } from './tutorials/energy.ts'
import { further } from './further/energy.ts'
import { sessions } from './sessions/energy.ts'
import { type Lesson, choice, number } from './schema.ts'
export const energy: Lesson[] = [
  {
    id: 'heat',
    session: sessions.heat,
    tutorial: tutorials.heat,
    further: further.heat,
    title: 'Heat, temperature & heat capacity',
    ask: 'A chip and its heat sink reach the same temperature. Will they cool by the same amount if each loses ten joules?',
    idea: 'Temperature helps predict the direction of heat transfer. Heat is energy crossing a boundary because of a temperature difference. A sample’s heat capacity tells us how much energy changes its temperature by one kelvin along a specified process. Divide by mass to obtain specific heat capacity.\n\nFor a modest temperature range with no phase change, treat the specific heat as constant. Give q a positive sign for heat received by the sample. A temperature difference of one kelvin has the same size as a difference of one degree Celsius.',
    rule: 'q = mcΔT     ·     ΔT = Tfinal − Tinitial',
    revisit: 'units',
    pause: 'If you shared that heat between two such blocks, what would happen to the temperature rise?',
    worked: [
      'A 50 g aluminium block with c ≈ 0.90 J/(g·K) absorbs 450 J with negligible losses.',
      'The heat capacity is 50 × 0.90 = 45 J/K.',
      'Divide 450 J by 45 J/K. The temperature rises by 10 K. Doubling the mass halves the rise for the same energy.',
    ],
    connection:
      'A 5 W chip supplies 5 J every second. Estimate an initial temperature slope from power divided by heat capacity. Over longer times a heat-loss term becomes essential.',
    hints: [
      'Multiply the specific heat by the mass for the energy needed per kelvin. Then account for the full temperature rise.',
      'Decide whether the object warms or cools. Divide its signed heat input by its heat capacity in J/K.',
    ],
    checks: [
      number(
        'How much heat raises 100 g of material with c = 2 J/(g·K) by 3 K?',
        600,
        'J',
        'The heat capacity is 100 × 2 = 200 J/K. Multiply by the change of 3 K to get 600 J.',
      ),
      number(
        'A 20 J/K object loses 60 J as heat with no other energy changes. What is its signed temperature change?',
        -3,
        'K',
        'Divide −60 J by 20 J/K.',
      ),
    ],
    recall: [
      'When can the constant-c heat equation mislead?',
      'During a phase change or over a range where the heat capacity changes appreciably.',
    ],
  },
  {
    id: 'first-law',
    session: sessions['first-law'],
    tutorial: tutorials['first-law'],
    further: further['first-law'],
    title: 'Accounting for work',
    ask: 'Can a gas cool while receiving heat?',
    idea: 'Internal energy includes microscopic motion and interactions. For a closed system with no change in bulk kinetic or gravitational energy, its change equals the energy crossing as heat plus work. Here work done on the system is positive. Other disciplines may use positive work out, so state the convention.\n\nA gas that expands against an external pressure transfers energy to its surroundings. With a constant external pressure, pressure–volume work follows directly from the volume change. The final internal energy depends on the state, while the split into heat and work depends on the path.',
    rule: 'ΔU = q + w     ·     w = −Pext ΔV     ·     1 kPa·L = 1 J',
    revisit: 'heat',
    pause:
      'Which transfer is larger, the energy entering as heat or the energy leaving as work? Predict the sign of ΔU.',
    worked: [
      'A gas absorbs 100 J and expands by 2 L against 75 kPa.',
      'The expansion work on the gas is −75 × 2 = −150 J.',
      'Its internal energy changes by 100 − 150 = −50 J. For a fixed amount of ideal gas with positive heat capacity this implies cooling.',
    ],
    connection:
      'At each simulation step, calculate an energy residual from the new state and the recorded transfers. A growing residual often reveals a sign error or missing flux.',
    hints: [
      'Draw a boundary around the system. Assign a positive sign to energy crossing inward and a negative sign to energy leaving.',
      'Compression means final volume minus initial volume is negative. Include the minus sign in −PΔV. One kPa·L equals one joule.',
    ],
    checks: [
      number(
        'A system receives 80 J of work and loses 30 J as heat. What is ΔU?',
        50,
        'J',
        'Use q = −30 J and w = +80 J.',
      ),
      number(
        'At 100 kPa external pressure a gas is compressed by 0.5 L. What is the work on it?',
        50,
        'J',
        'The volume change is −0.5 L. The two negative signs give positive work.',
      ),
    ],
    recall: [
      'Under the chemistry convention, what sign does expansion work have?',
      'Negative if the system expands against a positive pressure.',
    ],
    lab: 'gas',
  },
  {
    id: 'enthalpy',
    session: sessions.enthalpy,
    tutorial: tutorials.enthalpy,
    further: further.enthalpy,
    title: 'Enthalpy & reaction paths',
    ask: 'Can two measured energy changes give a third one that is hard to measure?',
    idea: 'Enthalpy H combines internal energy with the product of pressure and volume. For a closed system at constant pressure with only pressure–volume work, the heat absorbed equals the enthalpy change. A negative value means heat leaves the system.\n\nEnthalpy is a state function. Hess’s law lets you add equations and their enthalpy changes as long as temperatures, pressures and physical states are consistent. Reversing a reaction changes the sign. Scaling its coefficients scales its energy change.',
    rule: 'H = U + PV     ·     ΔH(A → C) = ΔH(A → B) + ΔH(B → C)',
    revisit: 'first-law',
    pause:
      'Which intermediate should cancel when the two paths are added? Predict the sign before summing.',
    worked: [
      'A model has ΔH(A → B) = −40 kJ/mol and ΔH(C → B) = −15 kJ/mol for one-to-one changes.',
      'Reverse the second step to obtain B → C, with ΔH = +15 kJ/mol.',
      'Add the steps. B cancels and ΔH(A → C) = −25 kJ/mol.',
    ],
    connection:
      'A network of thermochemical measurements should sum to zero around a closed cycle within uncertainty. Nonzero loop sums flag inconsistent reference states or suspect measurements.',
    hints: [
      'Use the system’s point of view. Energy released leaves the system. Scale the signed change by the number of moles.',
      'Draw a height difference between the two states. Now walk the same path backwards.',
    ],
    checks: [
      number(
        'A reaction releases 12 kJ per mole converted at constant pressure. What is ΔH for 3 mol?',
        -36,
        'kJ',
        'Release means a negative system enthalpy change. Multiply −12 by 3.',
      ),
      choice(
        'What changes when you reverse a thermochemical equation?',
        'The sign of ΔH',
        'The magnitude of ΔH doubles',
        'The initial and final states stay in place',
        'Reversing exchanges initial and final values of the state function.',
      ),
    ],
    recall: [
      'Why can an artificial path be used in Hess’s law?',
      'The total enthalpy difference is fixed by the endpoint states.',
    ],
  },
  {
    id: 'entropy',
    session: sessions.entropy,
    tutorial: tutorials.entropy,
    further: further.entropy,
    title: 'Counting microstates',
    ask: 'Why does gas spread into an empty compartment even if the total energy stays fixed?',
    idea: 'A macrostate specifies coarse quantities such as total energy and volume. A microstate specifies one microscopic arrangement consistent with them. For equally probable microstates the entropy grows with the logarithm of their count. The natural logarithm, written ln, asks what power of the number e gives its argument. It turns multiplication into addition. For example, two independent choices with three and four outcomes give twelve combinations. The logarithm of twelve is the sum of the logarithms of three and four.\n\nThe symbol Ω counts the microstates and k is the Boltzmann constant, 1.380649 × 10⁻²³ J/K. The logarithm makes entropy additive when independent counts multiply.\n\nIf particles can move into either half of a box, many more arrangements put roughly half on each side than put all on the left. Microscopic reversibility still allows rare fluctuations. Their relative likelihood becomes tiny for a macroscopic sample.',
    rule: 'S = k ln Ω     ·     ΔS = k ln(Ω₂ / Ω₁)',
    revisit: 'particles',
    pause: 'Which overall split has more ways to occur? How does that count enter the logarithm?',
    worked: [
      'Label four independent particles. Each can be left or right, giving 2⁴ = 16 equally likely side assignments.',
      'Only one assignment has all four on the left. Six have exactly two on each side.',
      'The two-and-two macrostate has an entropy advantage of k ln 6 over all-left in this simplified counting model.',
    ],
    connection:
      'Information entropy often uses logarithms base two and reports bits. Physical entropy carries units of J/K. Both quantify multiplicity under suitable probability assumptions.',
    hints: [
      'Give each labelled particle a two-way choice. Multiply the number of choices for successive particles.',
      'Write the change as k times the logarithm of the ratio of final to initial counts.',
    ],
    checks: [
      number(
        'How many side assignments are possible for six labelled particles in two compartments?',
        64,
        '',
        'Two choices for each particle give 2⁶ = 64.',
      ),
      choice(
        'Using k for the Boltzmann constant, how does entropy change when the number of accessible, equally probable microstates doubles?',
        'It increases by k ln 2',
        'It always doubles',
        'It falls to zero',
        'The logarithm turns multiplication of the count into addition of an entropy increment.',
      ),
    ],
    recall: [
      'Why does a logarithm appear in the counting formula?',
      'Independent state counts multiply while the entropies of independent subsystems add.',
    ],
    lab: 'diffusion',
  },
  {
    id: 'gibbs',
    session: sessions.gibbs,
    tutorial: tutorials.gibbs,
    further: further.gibbs,
    title: 'Gibbs energy & direction',
    ask: 'Why can an endothermic change become favourable as temperature rises?',
    idea: 'At fixed temperature and pressure, a spontaneous change in a closed system with only pressure–volume work lowers Gibbs energy. For a reaction, the sign of its reaction Gibbs energy at the current composition indicates the favoured direction. At equilibrium that driving force vanishes.\n\nWhen both the enthalpy and entropy changes are positive, the temperature term may outweigh the energy cost. Use the same energy units for both terms. A favourable sign says nothing about the time needed to cross a kinetic barrier.',
    rule: 'ΔG = ΔH − TΔS     ·     T in kelvin',
    revisit: 'entropy',
    pause: 'At what temperature could the entropy term exactly offset the enthalpy? Check your units.',
    worked: [
      'Suppose ΔH = 24 kJ/mol and ΔS = 80 J/(mol·K). Convert the entropy change to 0.080 kJ/(mol·K).',
      'At 250 K the result is 24 − 20 = +4 kJ/mol. At 350 K it is 24 − 28 = −4 kJ/mol.',
      'If ΔH and ΔS remain nearly constant, the crossover is 24 / 0.080 = 300 K.',
    ],
    connection:
      'A screening routine can discard unfavourable states under chosen conditions. It still needs a rate model before estimating device lifetime or processing time.',
    hints: [
      'Put both energy terms in kJ per mole. Keep the sign of ΔS when subtracting TΔS.',
      'Ask which way Gibbs energy decreases. Activation barriers and heat transfer require additional information.',
    ],
    checks: [
      number(
        'With ΔH = −10 kJ/mol, ΔS = −20 J/(mol·K) and T = 300 K, find ΔG.',
        -4,
        'kJ/mol',
        'Use −10 − 300 × (−0.020) = −4.',
      ),
      choice(
        'A negative reaction Gibbs energy tells us that…',
        'The forward direction is favoured under these conditions',
        'The reaction is instantaneous',
        'The reaction releases heat in every case',
        'Thermodynamic driving force, speed and heat release are different quantities.',
      ),
    ],
    recall: [
      'What must match before subtracting TΔS from ΔH?',
      'Their energy units and the amount basis, for example kJ/mol in both terms.',
    ],
    lab: 'gibbs',
  },
  {
    id: 'phase-energy',
    session: sessions['phase-energy'],
    tutorial: tutorials['phase-energy'],
    further: further['phase-energy'],
    title: 'Energy at a phase boundary',
    ask: 'How can a material absorb energy while a temperature sensor reports a plateau?',
    idea: 'At a fixed pressure, two phases of a pure substance can coexist at their transition temperature. Added energy changes the fraction in each phase. The latent heat records the energy per mass for the transition. Once it finishes, additional heat again changes the temperature.\n\nBuild a heating curve in segments. Use heat capacity within a single phase and a latent-heat term during a change. A mixture or a sample with temperature gradients can show a range rather than a sharp plateau.',
    rule: 'qtransition = mL     ·     qtotal = Σ qsegment',
    revisit: 'heat',
    pause:
      'Does the energy spent melting the ice also increase the temperature? Identify the separate contributions.',
    worked: [
      'Consider 10 g of ice at 0 °C under ordinary atmospheric pressure. Use L = 334 J/g to melt it.',
      'Melting takes 3,340 J. Warming the liquid to 10 °C adds 10 × 4.18 × 10 = 418 J.',
      'The combined input is about 3.76 kJ. Ignoring the plateau misses most of the energy.',
    ],
    connection:
      'A phase-change heat buffer can absorb a short power spike. Divide the available transition energy by excess power to estimate how long the buffer lasts in an ideal model.',
    hints: [
      'The latent heat quotes the energy for each gram that changes phase. Count how many grams undergo the transition.',
      'Rewrite watts as joules per second. How many seconds of the stated power fit in the energy store?',
    ],
    checks: [
      number(
        'A 30 g block has a latent heat of 80 J/g. What energy completes the transition?',
        2400,
        'J',
        'Multiply mass and latent heat.',
      ),
      number(
        'How long can an ideal 2,400 J buffer absorb an excess 20 W?',
        120,
        's',
        'One watt is one joule per second. Divide 2,400 by 20.',
      ),
    ],
    recall: [
      'What changes on the ideal melting plateau?',
      'The proportion of liquid increases at almost constant temperature.',
    ],
    lab: 'phases',
  },
]
