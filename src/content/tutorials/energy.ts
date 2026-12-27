import type { Tutorial } from './types.ts'

export const tutorials = {
  heat: {
    concept: {
      heading: 'Why does the temperature rise slow down?',
      paragraphs: [
        'A small heater delivers six joules every second to a metal block. At first the block and the room are at the same temperature. A moment later the block is warmer. Heat now leaves through the support, the surrounding air and radiation. The net rate of energy storage falls as the temperature difference grows.',
        'A useful first model treats the whole block as having a single temperature. That requires heat to spread through the block quickly compared with the time over which the heater changes. A sensor beside the heater can report a different temperature from one on the far side when the input is a short pulse.',
        'The block’s heat capacity determines how far its temperature moves for a given energy input. Thermal conductance describes how rapidly heat flows across a connection for a given temperature difference. A heavy block and a well-connected block can both stay cool at first for different reasons.',
        'Run the heater long enough and the outgoing power can match the incoming power. The temperature then stays constant while energy continues to flow. If you switch off the heater, the rate of cooling tells you about the connection to the surroundings.',
      ],
    },
    method: {
      heading: 'Estimate the next temperature from a power balance',
      paragraphs: [
        'Let a block have heat capacity 30 J/K. Its surroundings are at 20 °C. Assume the block loses 0.5 W for every kelvin above that temperature. A heater supplies 6 W. At a block temperature of 24 °C, the temperature difference is four kelvin.',
        'The loss is 0.5 × 4 = 2 W. The remaining 4 W warms the block. For a short interval of three seconds, hold the power at its starting value. This gives 12 J and an estimated rise of 12 / 30 = 0.4 K. The new temperature is 24.4 °C.',
        'Recalculate the loss at the new temperature. It is now 2.2 W. The next three seconds add about 11.4 J, giving a further rise of 0.38 K. This is a simple numerical update. A smaller interval lets the changing loss enter more frequently.',
        'Find the long-time temperature by setting the net power to zero. The loss must reach 6 W, requiring a difference of 12 K. The model therefore approaches 32 °C. The heat capacity affects how quickly the block approaches that value. The steady temperature follows from the power balance.',
      ],
    },
    problem: {
      title: 'Can a processor stay below its temperature limit?',
      setup:
        'A device starts at room temperature, 22 °C. Its housing has heat capacity 40 J/K. The circuit supplies 8 W. Model heat loss as 0.8 W per kelvin above room temperature. The design limit is 30 °C. Use five-second updates with losses evaluated at the start of each interval.',
      hint: 'Calculate the net power for each interval. For the long-time limit, set the outgoing power equal to the input.',
      parts: [
        [
          'Estimate the temperature after the first ten seconds.',
          'Initially the loss is zero. The first five seconds supply 40 J, raising the temperature to 23 °C. The next interval starts with loss 0.8 W, giving 7.2 W net. The added 36 J raises the temperature by 0.9 K to 23.9 °C.',
        ],
        [
          'Is the device safe for continuous operation under this model?',
          'The steady temperature difference is 8 / 0.8 = 10 K, giving 32 °C. The device is cool during the first ten seconds but eventually exceeds the limit. At 30 °C the loss is only 6.4 W, so the temperature would still be climbing.',
        ],
        [
          'Find the largest continuous input allowed by the model and explain how extra thermal mass would affect your answer.',
          'At the limit, the difference from the room is 8 K. The largest matching power is 0.8 × 8 = 6.4 W. Increasing the heat capacity would slow the rise, but the steady balance would still be reached at the same temperature for a given power. Real designs need margin for varying ambient conditions and local hot spots.',
        ],
      ],
    },
  },
  'first-law': {
    concept: {
      heading: 'Which energy belongs inside the boundary?',
      paragraphs: [
        'A cylinder contains gas beneath a movable piston. Treat the gas as the system and the piston as part of its surroundings. When the gas lifts the piston, the gas transfers energy across the boundary as work. The raised piston can store gravitational energy outside the system you chose.',
        'Now draw the boundary around both gas and piston. The contact between them becomes internal. A calculation for that larger system needs to include the change in gravitational energy of the piston. The measured rise has the same physical meaning even though its place in the accounting has changed.',
        'The gas can also receive energy from a warm wall. Heat describes energy in transit because of a temperature difference. Once energy enters, it contributes to the state of the system. The internal energy at a given state carries no label telling you how it arrived.',
        'Ask what happens over a complete cycle. If the gas returns to its original state, its internal energy change is zero. It may have absorbed heat along one part of the path and delivered work along another. Their signed totals must cancel over the whole cycle.',
      ],
    },
    method: {
      heading: 'Calculate the work when the pressure changes',
      paragraphs: [
        'At a constant external pressure of 80 kPa, a 3 L expansion gives work of −240 J on the gas. Picture a graph with volume on the horizontal axis and external pressure on the vertical axis. The rectangle under the path has area 240 kPa·L.',
        'If the pressure rises linearly from 80 to 120 kPa during that same expansion, the area is a trapezoid. Its mean height is 100 kPa. The area becomes 300 kPa·L, so the work on the gas is −300 J. Using the final pressure for the whole interval would overestimate the magnitude.',
        'A measured path may have irregular samples. For each adjacent pair, take the mean of the two pressures and multiply by the signed volume change. Add the contributions and put a minus sign in front. This approximates each segment by a straight line.',
        'The order of the points matters. A compression contributes positive work on the gas. If you sort all measurements by volume, the return path may disappear. Keep the time order and work with signed differences, even when the final volume equals the starting volume.',
      ],
    },
    problem: {
      title: 'Read the energy budget of a piston cycle',
      setup:
        'An idealised gas expands from 2 to 5 L against 140 kPa. Its volume stays at 5 L while the pressure changes. It then returns to 2 L against 80 kPa. A final fixed-volume step restores the initial state. Only heat and pressure–volume work cross the boundary.',
      hint: 'Only the two changing-volume segments do pressure–volume work. Keep the signs of the volume changes and use the fact that the final state equals the initial state.',
      parts: [
        [
          'Find the signed work on the gas for each segment and the whole cycle.',
          'Expansion gives −140 × 3 = −420 J. Compression gives −80 × (−3) = +240 J. Both fixed-volume segments contribute zero work. Net work on the gas is −180 J, so the gas delivers 180 J of work to its surroundings.',
        ],
        [
          'Find the net heat received. If 500 J entered on the heating stages, how much left on the cooling stages?',
          'The change in internal energy over a complete cycle is zero, so net heat received is +180 J. If 500 J entered, 320 J must have left. The energy transferred as net work accounts for the difference.',
        ],
        [
          'What would reversing the entire sequence change?',
          'Reversing the path changes the sign of each volume change at the corresponding pressure. The new net work on the gas is +180 J. Restoring the same state still requires zero internal energy change, so the net heat is −180 J. The separate heat flows need additional information.',
        ],
      ],
    },
  },
  enthalpy: {
    concept: {
      heading: 'Why add pressure times volume to internal energy?',
      paragraphs: [
        'A gas in a cylinder can expand as it receives heat. Part of the input then goes into moving the surroundings. For a closed system doing only pressure–volume work, the change in internal energy is the heat received minus the work delivered to the surroundings.',
        'At constant pressure, that work is the pressure multiplied by the change in volume. Add it back to the internal energy change to obtain the heat received. At constant pressure this sum is the change in internal energy plus the change in pressure times volume as a single product.',
        'That combination defines an enthalpy change. If the pressure changes, the product also changes through the pressure term. A measurement at constant volume can therefore give a different heat than one at constant pressure, even for closely related changes.',
        'When comparing tabulated values, check the physical states. Converting liquid to vapour requires energy even if the molecular formula stays identical. A reaction that produces vapour leaves different final surroundings and a different enthalpy balance from one that produces liquid.',
      ],
    },
    method: {
      heading: 'Use a table of formation enthalpies',
      paragraphs: [
        'A standard formation enthalpy describes forming one mole of a substance from its elements in their reference states. The reference elements have formation enthalpies of zero by convention. To build a reaction, reverse the formation steps for the reactants, then follow the formation steps for the products.',
        'Consider the balanced equation CH₄ + 2O₂ → CO₂ + 2H₂O. Use rounded standard formation enthalpies near 298 K in kilojoules per mole. The values are −74.9 for methane gas, zero for oxygen gas, −393.5 for carbon dioxide gas and −285.8 for liquid water.',
        'The products contribute −393.5 + 2 × (−285.8) = −965.1 kJ. Subtract the reactant total of −74.9 kJ to obtain −890.2 kJ for the equation as written. The minus sign describes an enthalpy decrease of the reacting system.',
        'If the water is vapour, use −241.8 kJ/mol for it. Each mole then raises the product total by 44.0 kJ. The reaction change becomes −802.2 kJ. The 88.0 kJ difference is the energy needed to change the state of two moles of water under these reference conditions.',
      ],
    },
    problem: {
      title: 'Compare a constant-volume measurement with a table',
      setup:
        'A model reaction consumes two moles of ideal gas and produces one mole of ideal gas per mole of reaction. At 300 K a constant-volume measurement gives internal energy change −40.0 kJ per mole of reaction. Ignore condensed-phase volumes and use R = 8.314 J/(mol·K). Assume the initial and final temperatures are equal.',
      hint: 'Use the ideal gas law to calculate the change in the pressure–volume product. Count gaseous products minus gaseous reactants.',
      parts: [
        [
          'What is the change in the pressure–volume product?',
          'The net gas amount changes by −1 mol per mole of reaction. At the same temperature the change in the product is −1 × 8.314 × 300 = −2,494.2 J, about −2.49 kJ per mole of reaction.',
        ],
        [
          'Estimate the reaction enthalpy and compare the two heat signals.',
          'Add the pressure–volume change to the internal energy change. The result is about −42.5 kJ per mole of reaction. At constant pressure with only pressure–volume work, that is the heat received by the system. The surroundings receive about 2.5 kJ more than in the fixed-volume experiment.',
        ],
        [
          'Why does the constant-pressure process release more heat in this example?',
          'The drop in gas amount permits contraction under a constant external pressure. The surroundings do positive work on the gas. To reach the same internal energy change, the system must transfer that extra energy out as heat. A process with no change in gas amount would have equal heat signals under these assumptions.',
        ],
      ],
    },
  },
  entropy: {
    concept: {
      heading: 'What does a count of microscopic arrangements measure?',
      paragraphs: [
        'A snapshot of gas can specify each particle’s position and motion. A pressure reading describes many such snapshots at once. Call the detailed description a microstate and the coarse description a macrostate. Many microstates can fall into the same measured category.',
        'In a simple counting model, give each accessible microstate the same probability. A category containing many microstates is then more likely to appear. The choice of what to count matters. A label that distinguishes individual particles can describe far more arrangements than a record of how many particles occupy each half.',
        'Suppose two independent boxes each allow four arrangements. The first arrangement in one box can occur with any of the four in the other. The combined system permits sixteen. For independent systems the counts multiply, while their entropies add. Taking a logarithm turns the product into a sum.',
        'In a real gas, energy and other constraints restrict the allowed states. The count of left and right choices is a teaching model of just one contribution. A full thermodynamic calculation must include the other accessible degrees of freedom as well.',
      ],
    },
    method: {
      heading: 'Calculate the entropy increase of a free expansion',
      paragraphs: [
        'Imagine an ideal gas occupying the left half of an insulated rigid container, with vacuum to the right. Remove the partition in the model. The gas expands without pushing against external pressure. No heat enters. The internal energy stays fixed, and for an ideal gas so does the temperature.',
        'Each particle now has twice the available volume. In a simple independent position count this doubles the number of available positions for each particle. For N particles the count grows by a factor of two raised to the power N. Taking the natural logarithm gives N times the natural logarithm of two.',
        'Multiplying by the Boltzmann constant converts that logarithm into entropy. For one mole the particle count times the Boltzmann constant equals the gas constant. The entropy change is therefore 8.314 × ln 2 ≈ 5.76 J/K for one mole.',
        'No heat crossed the boundary during this expansion. The increase comes from the irreversible change in accessible arrangements. To calculate the same entropy change using heat divided by temperature, use a reversible path between the same equilibrium states. The actual heat of an irreversible path can give a different value.',
      ],
    },
    problem: {
      title: 'How unlikely is a return to one side?',
      setup:
        'Ten labelled particles each occupy the left or right half of a container independently with equal probability. There are 1,024 equally likely assignments. A sensor records only the number on the left. Use the natural logarithm and express entropy differences in units of the Boltzmann constant.',
      hint: 'Count ways to choose which five particles occupy the left side. The order of the five names does not matter.',
      parts: [
        [
          'Compare the probability of all ten on the left with that of five on each side.',
          'One assignment puts all ten on the left, giving probability 1 / 1,024. For a five-and-five split the number of assignments is 10 × 9 × 8 × 7 × 6 divided by 5 × 4 × 3 × 2 × 1, or 252. The probability is 252 / 1,024, about 24.6%.',
        ],
        [
          'Find the entropy difference between the two macrostates in this model.',
          'The multiplicity ratio is 252 / 1. The entropy difference is ln 252 ≈ 5.53 in units of the Boltzmann constant. This describes the specified macrostates. The entropy of the complete set of 1,024 assignments would use a different count.',
        ],
        [
          'A sensor triggers whenever all particles occupy either side. What is the probability? How would it change for twenty particles?',
          'There are two such assignments, giving 2 / 1,024 ≈ 0.195%. For twenty particles the probability is 2 / 1,048,576, about 0.000191%. The event remains possible but becomes 1,024 times less frequent under independent sampling.',
        ],
      ],
    },
  },
  gibbs: {
    concept: {
      heading: 'Why do heat and entropy compete?',
      paragraphs: [
        'Consider a system in contact with a large reservoir at constant temperature. If the system absorbs heat, the reservoir loses the same amount. The reservoir’s entropy change is the negative of that heat divided by its temperature. The system can still gain entropy through a change in its own internal arrangements.',
        'At constant pressure with only pressure–volume work, the heat received by the system equals its enthalpy change. Add the system and reservoir entropy changes. The combined change is the system entropy change minus the enthalpy change divided by temperature.',
        'Multiply this expression by minus the absolute temperature. The result is the enthalpy change minus temperature times the system entropy change. This is the Gibbs energy change. A positive combined entropy change therefore corresponds to a negative Gibbs energy change for the system.',
        'The sign makes sense in both directions. A system can lose some entropy while releasing enough heat to increase the entropy of its surroundings. A change that absorbs heat can also be favourable if the system gains enough entropy to compensate for the reservoir’s loss.',
      ],
    },
    method: {
      heading: 'Separate the standard reaction from the current mixture',
      paragraphs: [
        'A table gives a standard reaction Gibbs energy for a particular temperature. It describes a reference composition. To find the driving force in a mixture, add the gas constant times temperature times the natural logarithm of the reaction quotient. The quotient compares the activities of products and reactants.',
        'For a one-to-one conversion in an ideal dilute mixture, the quotient can be the product concentration divided by the reactant concentration. Suppose the standard value is zero at 300 K. If the ratio is four, the correction is 8.314 × 300 × ln 4, about +3.46 kJ/mol.',
        'At a ratio of one quarter, the correction is −3.46 kJ/mol. The two mixtures have the same standard value and favour opposite directions. At a ratio of one, the correction vanishes. This is the equilibrium ratio for the chosen zero standard value.',
        'In general, find equilibrium by setting the current driving force to zero. A negative standard value requires a positive correction to balance it. The equilibrium quotient must then be greater than one. The direction of change still depends on where the current quotient lies relative to that value.',
      ],
    },
    problem: {
      title: 'Find the composition where a reaction changes direction',
      setup:
        'A model conversion A ⇌ B at 300 K has standard reaction Gibbs energy −5.0 kJ/mol. The current value equals the standard value plus RT ln Q, with Q equal to the concentration of B divided by that of A. Use RT = 2.50 kJ/mol and keep the total amount fixed at 10 mmol in one volume.',
      hint: 'Compare the current quotient with the value that makes the energy change zero. To recover amounts, combine the ratio with the total inventory.',
      parts: [
        [
          'Predict the favoured direction for a mixture with 2 mmol of A and 8 mmol of B.',
          'The quotient is 8 / 2 = 4. The current energy change is −5.0 + 2.50 × ln 4 ≈ −1.53 kJ/mol. The forward direction is favoured. A mixture can contain mostly B and still favour producing more B.',
        ],
        [
          'Find the equilibrium quotient and the corresponding amounts.',
          'Set the energy change to zero. This gives ln Q = 2, so Q is about 7.39. The amount of A is 10 / (1 + 7.39) ≈ 1.19 mmol. The remaining 8.81 mmol is B. The predicted change agrees with the sign in the first part.',
        ],
        [
          'A second run starts with 0.5 mmol of A and 9.5 mmol of B. What changes?',
          'The quotient is 19. The current energy change is −5.0 + 2.50 × ln 19 ≈ +2.36 kJ/mol. The reverse direction is favoured. The equilibrium amounts are unchanged under the same conditions. The calculation gives no time scale for reaching them.',
        ],
      ],
    },
  },
  'phase-energy': {
    concept: {
      heading: 'What is the thermometer missing during a phase change?',
      paragraphs: [
        'Take two sealed samples of the same material at its melting temperature. One is almost entirely solid. The other is almost entirely liquid. A thermometer can give the same reading in both. To describe the energy stored, you also need the fraction that has melted.',
        'At fixed pressure, adding energy to the mixture increases the amount of liquid. The molecules gain access to different arrangements and interactions. As long as both phases remain in equilibrium, the temperature stays at the transition value. Removing energy reverses the change.',
        'Imagine a heat buffer built into a device. While it melts, it can delay a temperature rise. Once the last solid has melted, the liquid warms according to its heat capacity. During a later cooling period the material must release energy to freeze before it can provide the same buffer again.',
        'An observed plateau depends on heat transfer as well as the material. A sensor far from the region that is melting can show a different temperature. A mixture of substances may also melt over a range. The simple flat segment is a model of a pure substance at a fixed pressure.',
      ],
    },
    method: {
      heading: 'Read the fraction melted from a heating curve',
      paragraphs: [
        'A 20 g sample starts five kelvin below its melting point. Use a solid specific heat of 2 J/(g·K), a latent heat of 100 J/g and a liquid specific heat of 3 J/(g·K). The first temperature rise costs 20 × 2 × 5 = 200 J.',
        'Melting the whole sample then requires 20 × 100 = 2,000 J. On a graph of temperature against input energy, the plateau runs from 200 J to 2,200 J. In this interval divide the energy above 200 J by 2,000 J to find the fraction melted.',
        'After a total input of 700 J, the amount available for melting is 500 J. The fraction melted is one quarter, or 5 g. At 2,500 J the transition has finished. The remaining 300 J heats 20 g of liquid by 300 / 60 = 5 K.',
        'If you plot against time, the width of each segment depends on the net power. A slower heater stretches the curve horizontally. A changing loss can distort the timing. Converting times into energy requires knowing the power actually absorbed by the sample.',
      ],
    },
    problem: {
      title: 'Predict the second heat pulse',
      setup:
        'A 50 g phase-change buffer starts fully solid at its melting point of 40 °C. Its latent heat is 80 J/g and its liquid specific heat is 2.5 J/(g·K). A first pulse supplies 2,500 J. The buffer then releases 1,000 J. A second pulse supplies 3,000 J. Treat the energies as net transfers and assume uniform equilibrium.',
      hint: 'Track the energy stored above the fully solid state at 40 °C. The transition ends at 50 × 80 joules.',
      parts: [
        [
          'What fraction melts in the first pulse? How much remains liquid after cooling?',
          'The full transition requires 4,000 J. The first pulse melts 2,500 / 4,000 = 62.5% of the sample. Losing 1,000 J leaves 1,500 J stored, or 37.5% liquid. Both states remain at 40 °C.',
        ],
        [
          'Find the final temperature after the second pulse.',
          'The second pulse raises stored energy to 4,500 J. The first 2,500 J of that pulse completes melting. The remaining 500 J heats the liquid. Its heat capacity is 50 × 2.5 = 125 J/K, so the rise is 4 K and the final temperature is 44 °C.',
        ],
        [
          'How much heat must leave between pulses to keep the final temperature at or below 40 °C?',
          'The two inputs total 5,500 J. At most 4,000 J may remain stored if the sample is to finish at 40 °C or below. At least 1,500 J must leave between pulses. This is 500 J more than the original cooling interval and leaves the entire sample just melted at the end.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
