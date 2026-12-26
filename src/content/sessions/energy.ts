import { number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  heat: {
    goal: 'Use a thermal energy budget to predict a temperature rise and identify which assumptions a real device might violate.',
    heading: 'What does a temperature change cost?',
    explanation: [
      'An energy balance starts by naming the object. A hot chip transfers energy to a cooler heat sink. What leaves the chip as heat enters the sink if there are no other paths. The two heat amounts have opposite signs when each object is considered separately.',
      'Specific heat capacity belongs to a material under stated conditions. Multiplying it by the object’s mass gives the heat capacity of the whole object. A large heat capacity means a large energy transfer is needed for each degree of temperature change. It does not tell you how quickly heat crosses the contact.',
      'If a heater delivers constant power, multiply power by time to get energy. Five watts for twenty seconds gives a hundred joules. Divide by the object’s heat capacity to get the ideal temperature rise. This model works when all the input heats the object and no other process competes.',
      'If two objects reach a common temperature in an insulated enclosure, set their signed heat transfers equal and opposite. The final temperature lies between the starting temperatures. The object with the larger heat capacity changes temperature less, even though the two exchange the same energy.',
    ],
    comparison: {
      title: 'Two blocks share heat',
      setup:
        'An insulated chamber contains a warm block with heat capacity 20 J/K and a cooler block with heat capacity 60 J/K. They reach a common temperature of 35 °C. Check the energy exchanged.',
      columns: ['Reading', 'Warm block', 'Cool block'],
      rows: [
        ['Initial temperature', '80 °C', '20 °C'],
        ['Temperature change', '−45 K', '+15 K'],
        ['Heat transfer', '−900 J', '+900 J'],
      ],
      conclusion:
        'The temperature changes differ by a factor of three. Their energy changes cancel. The final temperature is closer to the starting temperature of the block that needs more energy per degree.',
    },
    experiment: {
      prompt:
        'Set the thermal budget to 50 g, 5 W and 90 s. Compare aluminium and water. Then double the aluminium mass and predict the new rise.',
      expected:
        'The 450 J input raises aluminium by 10 K and water by about 2.15 K. With 100 g of aluminium the rise is 5 K. These are idealised results with no heat loss.',
    },
    investigation: {
      title: 'A sensor that heats in pulses',
      brief:
        'A 40 g aluminium housing begins at 25 °C. Use a constant specific heat of 0.90 J/(g·K). A circuit delivers 6 W for 30 s. All of that energy reaches the housing. In the next interval the housing loses 36 J and receives no additional energy.',
      steps: [
        {
          q: number(
            'What is the temperature after the first interval?',
            30,
            '°C',
            'The housing receives 180 J. Its heat capacity is 36 J/K, so the temperature rises by 5 K to 30 °C.',
            0.01,
          ),
          hint: 'Compute energy from power and time. Divide by the heat capacity and add the starting temperature.',
        },
        {
          q: number(
            'What is the temperature after the loss interval?',
            29,
            '°C',
            'Losing 36 J lowers the temperature by 1 K, to 29 °C.',
            0.01,
          ),
          hint: 'The loss is a negative heat input. Use the same heat capacity.',
        },
      ],
      reflection:
        'A simulation reports 29 °C after both intervals but never exceeds 29 °C. Does its final result establish that it predicts the peak correctly?',
      answer:
        'The final reading agrees with the net energy change of 144 J. The peak is 30 °C at the end of the first interval. A model that spreads losses uniformly over the whole run could miss that peak. Record temperatures at the changes of power and compare the timing of the maximum.',
    },
  },
  'first-law': {
    goal: 'Track energy as heat and work cross a boundary, then test how a different path changes each transfer.',
    heading: 'How do you choose a sign?',
    explanation: [
      'Imagine the gas as your system and the piston as part of its surroundings. An expanding gas pushes the piston outward. It delivers work to the surroundings, so the work on the gas is negative. Pushing the piston inward reverses the transfer. Compression does positive work on the gas.',
      'Work done against a constant external pressure equals the external force times the distance moved. The force is pressure times area. The area multiplied by the distance gives the change in volume. With the convention in this course, the work on the gas is minus the external pressure times that change.',
      'If the pressure changes, split the path into intervals. Compute the signed work for each interval and add the results. A pressure–volume graph shows the magnitude as the area under the external pressure curve for a monotonic expansion.',
      'Internal energy is a state property. Two paths between the same initial and final states give the same change in internal energy. Their heat and work can differ. Knowing only the initial and final volume is insufficient to determine how much work was done.',
    ],
    comparison: {
      title: 'Two paths, one energy change',
      setup:
        'An ideal gas expands from 2 L to 4 L and ends at its starting temperature. Its internal energy depends only on temperature, so the total change is zero. Compare two idealised work histories.',
      columns: ['Contribution', 'Constant 100 kPa resistance', 'Expansion into a vacuum'],
      rows: [
        ['Volume change', '+2 L', '+2 L'],
        ['Work on gas', '−200 J', '0 J'],
        ['Heat absorbed for zero change', '+200 J', '0 J'],
      ],
      conclusion:
        'The expansion into a vacuum has no external pressure to push against. In the first route heat must supply the energy delivered as work. The same initial and final gas states can be connected by different transfers.',
    },
    experiment: {
      prompt:
        'In the gas piston, set one mole at 300 K and compare 10 L with 20 L. The pressure–volume product stays fixed. Can you read the work directly from the difference between these products?',
      expected:
        'The two pressures are about 249 and 125 kPa. Equal products mean equal temperatures in this model. The lab displays states, so it lacks the external-pressure history needed for a work calculation. A zero product difference does not establish zero work.',
    },
    investigation: {
      title: 'An energy log with a sign error',
      brief:
        'A gas absorbs 500 J as heat. It expands by 3.0 L against an external pressure of 120 kPa, then compresses by 1.0 L against 80 kPa. There are no other energy transfers.',
      steps: [
        {
          q: number(
            'What is the net work on the gas?',
            -280,
            'J',
            'Expansion contributes −360 J and compression contributes +80 J. Their sum is −280 J.',
            0.1,
          ),
          hint: 'Calculate each signed pressure–volume contribution. Expansion and compression have opposite signs.',
        },
        {
          q: number(
            'How much does the internal energy increase?',
            220,
            'J',
            'Adding 500 J and −280 J gives an increase of 220 J.',
            0.1,
          ),
          hint: 'Use the total heat received and the signed net work.',
        },
      ],
      reflection:
        'A logger reports a change of 780 J. Which sign convention could explain that result, and how would you repair the update?',
      answer:
        'The gas delivers net work of 280 J to its surroundings. The logger may have added this positive work by the gas to the heat received. With work defined as work by the gas, subtract it. A simple regression test is an insulated expansion against positive pressure, where internal energy must decrease.',
    },
  },
  enthalpy: {
    goal: 'Use a reaction path to compute an enthalpy change and recognise when heat measurements can be combined.',
    heading: 'What makes a detour useful?',
    explanation: [
      'Enthalpy combines the energy inside the system with a pressure–volume term. At constant pressure, expansion raises that term. If expansion is the only work and heat is the only other energy transfer, the increase in the pressure–volume term cancels the expansion work in the energy balance. The heat received then equals the enthalpy change.',
      'A reaction can be difficult to observe directly. An alternative path can pass through several substances whose enthalpy changes are already known. Add the changes and cancel intermediate species. The sum depends on the initial and final states. This is the basis of Hess’s law.',
      'Reversing a reaction switches the sign of its enthalpy change. Multiplying every coefficient by a factor scales the change by the same factor. Always write the amount and state of each substance beside the heat value. Liquid water and water vapour can have different enthalpies at the same temperature.',
      'A calorimeter can report the energy absorbed by its surroundings. If the reaction supplies that energy and losses are negligible, give the reaction the opposite sign. A larger temperature change can arise from a smaller heat capacity, so compare energy rather than temperature alone.',
    ],
    comparison: {
      title: 'Reach the same state by two routes',
      setup:
        'A model transformation takes one mole of A to one mole of C. Two alternative routes use different intermediate states. All changes refer to the same temperature and pressure.',
      columns: ['Change', 'Via B', 'Via D'],
      rows: [
        ['First step', 'A to B, +30 kJ', 'A to D, −20 kJ'],
        ['Second step', 'B to C, −50 kJ', 'D to C, 0 kJ'],
        ['Net change', '−20 kJ', '−20 kJ'],
      ],
      conclusion:
        'The first route absorbs heat and then releases more than it absorbed. The second releases heat at once. Both give the same net enthalpy change. Reversing either full path gives +20 kJ.',
    },
    experiment: {
      prompt:
        'Use the thermal budget as a model of the surroundings. Set 50 g of copper, 5 W and 77 s. Recover the heat from the temperature rise and heat capacity, then assign the sign for the reaction that could have heated that block.',
      expected:
        'The block has a heat capacity of 19.25 J/K and warms by 20 K, so it absorbs 385 J. A reaction supplying all that heat at constant pressure with only pressure–volume work has an enthalpy change of −385 J for that run.',
    },
    investigation: {
      title: 'Find an unmeasured reaction',
      brief:
        'A reference table gives an enthalpy change of −80 kJ for A → C and −30 kJ for B → C. Each equation refers to one mole of material in the stated phase. Find the change for A → B.',
      steps: [
        {
          q: number(
            'What enthalpy change belongs to C → B?',
            30,
            'kJ',
            'The reverse of B → C has the opposite sign, giving +30 kJ.',
            0.01,
          ),
          hint: 'Reversing a process switches which state is the starting point.',
        },
        {
          q: number(
            'What is the change for A → B?',
            -50,
            'kJ',
            'The path adds −80 and +30 kJ to give −50 kJ. Following it with B → C recovers −80 kJ.',
            0.01,
          ),
          hint: 'Use A → C followed by C → B. The intermediate C cancels.',
        },
      ],
      reflection:
        'The two reference entries actually use different phases of C. What extra information is needed to make the calculation valid?',
      answer:
        'Add an enthalpy change connecting the two phases of C at the same conditions. If the first step produces vapour but the reverse of the second requires liquid, include the enthalpy of condensation. Omitting this step would cancel two chemically identical but thermodynamically distinct states.',
    },
  },
  entropy: {
    goal: 'Count microscopic arrangements, compare their probabilities and explain what a macroscopic observation leaves unknown.',
    heading: 'Why does an even split occur so often?',
    explanation: [
      'Label four particles and let each independently occupy either half of a box with equal probability. There are sixteen possible assignments. Only one puts every particle on the left. Six put two particles on each side, because there are six ways to choose which two labels occupy the left half.',
      'This distinction matters. A particular assignment has the same probability as any other assignment. An observed count can correspond to many assignments. The macrostate with more compatible microstates is more likely under these assumptions.',
      'The logarithm in the entropy rule makes independent systems additive. If one system has four possible arrangements and another has three, the combined system has twelve choices. The natural logarithm of twelve is the sum of the natural logarithms of four and three. Multiplying by the Boltzmann constant gives the entropy in joules per kelvin.',
      'A real gas admits many more microscopic possibilities, including different momenta. The box count isolates one contribution. It also illustrates why a visible change can become effectively irreversible in a large sample. An arrangement with all particles in one half is possible, yet its probability falls rapidly as the count grows.',
    ],
    comparison: {
      title: 'Count the arrangements before taking a logarithm',
      setup:
        'Compare two and four labelled particles. Assume the two sides have equal volume and there are no interactions between particles.',
      columns: ['Measure', 'Two particles', 'Four particles'],
      rows: [
        ['All assignments', '4', '16'],
        ['Even split', '2 assignments', '6 assignments'],
        ['Everyone on the left', '1 in 4', '1 in 16'],
      ],
      conclusion:
        'For four particles the even split has probability six sixteenths. All particles on one side is much less likely. The macrostate of an even split also has a larger counting entropy than a specified all-left macrostate.',
    },
    experiment: {
      prompt:
        'In Random walks compare the distribution after one step and after 25. Switch seeds at the same step count. Which is more stable across runs, the predicted spread or the exact positions of individual walkers?',
      expected:
        'The predicted root mean square displacement stays at one and five steps respectively. Individual positions depend on the seed. The walk illustrates many microscopic histories giving similar overall statistics. Its spread is not an entropy measurement.',
    },
    investigation: {
      title: 'A rare fluctuation',
      brief:
        'Six labelled particles choose independently between the two halves of a container. All assignments have equal probability. Compare the macrostate with three particles on each side to the specified state with all six on the left.',
      steps: [
        {
          q: number(
            'How many assignments give a three-and-three split?',
            20,
            'assignments',
            'The number of distinct groups is 6 × 5 × 4 divided by 3 × 2 × 1, which gives 20.',
            0,
          ),
          hint: 'Choose three labels for the left. There are six choices for the first, five for the second and four for the third. Divide by the number of orders of the same three labels.',
        },
        {
          q: number(
            'What is the entropy difference between the even split and all-left state, in units of the Boltzmann constant?',
            2.995732,
            '',
            'The difference divided by the Boltzmann constant is ln 20, about 2.996.',
            0.001,
          ),
          hint: 'The all-left state has one arrangement. Take the natural logarithm of the ratio of the counts.',
        },
      ],
      reflection:
        'A colleague says the probability of an even split must grow towards one for larger systems. How should you qualify that statement?',
      answer:
        'A large sample is likely to have a fraction close to one half on each side. The exact half-and-half count is only one of many nearly even splits. Its probability can fall while the probability of a narrow range of fractions around one half rises.',
    },
  },
  gibbs: {
    goal: 'Calculate a temperature threshold and distinguish a favourable direction from a prediction about speed.',
    heading: 'Which contribution wins?',
    explanation: [
      'At constant temperature and pressure, a process can lower Gibbs energy through a decrease in enthalpy, an increase in entropy or a combination of the two. A positive entropy change helps the forward direction. Multiplying it by absolute temperature converts it into an energy contribution.',
      'A useful way to see this is to consider the surroundings. If the system receives heat at constant pressure, the surroundings lose that heat. For a large reservoir at temperature T, their entropy change is minus the heat divided by T. Combining this with the system entropy change gives the Gibbs criterion for the conditions in this lesson.',
      'For a reaction with positive enthalpy and entropy changes, the entropy contribution eventually wins as temperature increases. With both changes negative, increasing temperature can instead make the forward direction less favourable. A crossing exists only when the calculated temperature is positive and the assumed signs persist over that range.',
      'Use reaction Gibbs energy at the actual composition to discuss direction. A standard value describes specified reference states. Concentrations or activities can shift the result. Even when a direction is favourable, a large activation barrier can keep the change slow.',
    ],
    comparison: {
      title: 'The same heat term, two entropy signs',
      setup:
        'Consider two model reactions with enthalpy change −12 kJ/mol. The entropy changes have equal magnitude and opposite signs. Treat both as constant across the temperature range.',
      columns: ['Temperature', 'Entropy change +40 J/(mol·K)', 'Entropy change −40 J/(mol·K)'],
      rows: [
        ['200 K', '−20 kJ/mol', '−4 kJ/mol'],
        ['300 K', '−24 kJ/mol', '0 kJ/mol'],
        ['400 K', '−28 kJ/mol', '+4 kJ/mol'],
      ],
      conclusion:
        'The exothermic reaction with increasing entropy stays favourable throughout this range. The one with decreasing entropy crosses zero at 300 K. A graph makes the sign change visible because the slope equals minus the entropy change in consistent units.',
    },
    experiment: {
      prompt:
        'In Gibbs energy set enthalpy change to −12 kJ/mol and entropy change to −40 J/(mol·K). Test 200, 300 and 400 K. Then reverse only the entropy sign.',
      expected:
        'The model switches from forward to neither to reverse at the three temperatures. With positive entropy change all three favour the forward direction. Neither reading says how fast any change happens.',
    },
    investigation: {
      title: 'A temperature-sensitive process',
      brief:
        'A model reaction has enthalpy change +18 kJ/mol and entropy change +60 J/(mol·K). Assume fixed composition and that both values remain constant between 250 and 400 K.',
      steps: [
        {
          q: number(
            'At what temperature do the two contributions cancel?',
            300,
            'K',
            'The crossing is 18,000 J/mol divided by 60 J/(mol·K), giving 300 K.',
            0.01,
          ),
          hint: 'Express both energy terms in joules. Divide the enthalpy change by the entropy change.',
        },
        {
          q: number(
            'What is the reaction Gibbs energy at 350 K?',
            -3,
            'kJ/mol',
            'The entropy contribution is 21 kJ/mol. Subtracting it gives −3 kJ/mol, favouring the forward direction.',
            0.01,
          ),
          hint: 'Multiply 350 by 0.060 kJ/(mol·K) and subtract the result from 18 kJ/mol.',
        },
      ],
      reflection:
        'At 350 K a sensor sees no product over ten minutes. Give two explanations and a way to test one of them.',
      answer:
        'An activation barrier may make the reaction too slow for that interval. The actual composition may also differ from the one assumed in the model. Verify the starting composition and look for changes over a longer simulated time at the same temperature. A negative Gibbs energy does not give a waiting time.',
    },
  },
  'phase-energy': {
    goal: 'Split a heating curve into segments and calculate how long a phase change can absorb a power pulse.',
    heading: 'Where does energy go during melting?',
    explanation: [
      'Picture a pure solid at its melting temperature. Solid and liquid can coexist at that pressure. Energy entering the system can convert more solid to liquid while the temperature holds steady. The arrangement and interactions of particles change even though a thermometer shows no rise.',
      'On a heating curve, a sloping segment corresponds to a temperature change within a phase. Its energy cost is the mass times the relevant specific heat times the temperature interval. A horizontal segment corresponds to a phase change. Its energy cost is the mass transformed times the latent heat for that transition.',
      'Read the curve from left to right. If a power source has supplied enough energy to reach the transition but not enough to complete it, calculate the fraction transformed. Only after all of the first phase is gone should you start another temperature calculation with the second phase’s specific heat.',
      'Cooling reverses the sequence. Freezing releases energy to the surroundings. A phase-change material can store energy during a pulse and return it later. Its useful capacity depends on how much of it remains in the starting phase and whether heat can reach it quickly enough.',
    ],
    comparison: {
      title: 'Budget a complete heating cycle',
      setup:
        'A hypothetical material melts at 40 °C. Take 10 g starting at 30 °C. Its solid and liquid specific heats are 2 and 3 J/(g·K), and its latent heat is 100 J/g. Compare a run that stops at melting with one that reaches 50 °C.',
      columns: ['Segment', 'Just reaches melting', 'Ends at 50 °C as liquid'],
      rows: [
        ['Warm the solid', '200 J', '200 J'],
        ['Melt the material', '0 J', '1,000 J'],
        ['Warm the liquid', '0 J', '300 J'],
      ],
      conclusion:
        'Reaching 50 °C costs 1,500 J. Omitting the plateau would predict only 500 J. At constant power the plateau lasts twice as long as both sloping parts together in this example.',
    },
    experiment: {
      prompt:
        'Compare Solid and Liquid in the states of matter lab. Change playback speed while watching the particle count. Which observations help explain melting, and which quantity cannot be inferred from the speed control?',
      expected:
        'The count stays at 48 while liquid particles exchange neighbours. The animation changes the constraints on motion. The speed control changes the display rate, so it does not measure temperature or latent heat.',
    },
    investigation: {
      title: 'A thermal buffer for a device',
      brief:
        'A buffer contains 30 g of a hypothetical material at its melting temperature. It starts completely solid. Its latent heat is 120 J/g and it receives a constant net heating power of 15 W. Assume no heat losses and uniform temperature.',
      steps: [
        {
          q: number(
            'How much energy can the melting process absorb?',
            3600,
            'J',
            'The energy is 30 × 120 = 3,600 J.',
            1,
          ),
          hint: 'Multiply the mass available to melt by the energy needed for each gram.',
        },
        {
          q: number(
            'For how many seconds can the buffer absorb that power before all the solid has melted?',
            240,
            's',
            'At 15 J per second, 3,600 J lasts 240 seconds, or four minutes.',
            0.1,
          ),
          hint: 'One watt delivers one joule per second. Divide the available energy by the rate of delivery.',
        },
      ],
      reflection:
        'A second pulse arrives while half of the material is still liquid. How does this affect the reserve, and what else could limit performance?',
      answer:
        'Only 15 g remains solid, so the remaining phase-change capacity is 1,800 J or 120 seconds at the same power. Poor thermal contact might let the chip overheat before the buffer fully melts. The equilibrium model gives an energy budget, not a guarantee about heat-transfer speed.',
    },
  },
} satisfies Record<string, Session>
