import { number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  galvanic: {
    goal: 'Trace both charge paths in a working cell and predict how the electrodes change during discharge.',
    heading: 'How can the wire carry current if the liquids are separated?',
    explanation: [
      'Imagine two beakers connected by a wire and an ion-conducting bridge. Zinc atoms on one side leave the metal as ions. Each atom leaves two electrons behind. The electrons can travel through the wire and combine with a copper ion at the other electrode, adding a copper atom to the solid.',
      'If electrons alone moved, the zinc solution would accumulate positive charge and the copper solution would lose positive charge. A very small imbalance would oppose further transfer. Ions moving across the bridge compensate for those changes. The bulk liquids stay nearly neutral while charge continues to move through the circuit.',
      'Use the reaction to name each electrode. The anode is where oxidation occurs and the cathode is where reduction occurs. In a discharging galvanic cell the anode is negative. An externally driven cell can have the opposite terminal signs while the definitions of anode and cathode remain the same.',
      'A voltmeter draws very little current. It can register a difference in electrical potential when a load would receive very little energy. To diagnose a cell, record the conditions under which voltage was measured and whether both charge paths were available.',
    ],
    comparison: {
      title: 'One reaction, two electrodes',
      setup:
        'Follow one mole of zinc atoms through the ideal reaction. Assume all transferred electrons are accepted by copper ions.',
      columns: ['Observation', 'Zinc side', 'Copper side'],
      rows: [
        ['Change in metal', 'Loses one mole', 'Gains one mole'],
        ['Change in dissolved ions', 'Gains one mole of zinc ions', 'Loses one mole of copper ions'],
        ['Bridge response', 'Anions enter', 'Cations enter'],
      ],
      conclusion:
        'The metal masses change by different amounts even though the mole counts match. One mole of zinc weighs about 65.4 g and one mole of copper about 63.5 g. The difference reflects different atomic masses.',
    },
    experiment: {
      prompt:
        'In the galvanic cell set both ion activities to one. Follow the electron arrows and the ions in the bridge. Open the bridge, then reconnect it. Compare reversible voltage and the steady-current indicator.',
      expected:
        'The model displays about 1.10 V throughout. The steady-current indicator switches from possible to blocked and back. The voltage is an equilibrium estimate, while the bridge determines whether the model permits a sustained current.',
    },
    investigation: {
      title: 'Follow a discharge record',
      brief:
        'A zinc–copper cell transfers 0.60 mol of electrons through its external circuit. The only electrode reactions are zinc oxidation and copper ion reduction, each transferring two electrons per metal atom.',
      steps: [
        {
          q: number(
            'How many moles of zinc enter the solution?',
            0.3,
            'mol',
            'The zinc anode loses 0.60 / 2 = 0.30 mol of metal.',
            0.001,
          ),
          hint: 'Each zinc atom supplies two electrons. Divide the electron amount by that stoichiometric count.',
        },
        {
          q: number(
            'What mass of copper should the cathode gain? Use 63.5 g/mol.',
            19.05,
            'g',
            'Copper ions accept two electrons each, giving 0.30 mol of copper metal. The corresponding mass is 19.05 g.',
            0.01,
          ),
          hint: 'Use the same electron inventory to find the amount of copper, then multiply by its molar mass.',
        },
      ],
      reflection:
        'The measured gain is smaller. List two assumptions you would inspect before blaming the current meter.',
      answer:
        'Some current may support another reduction reaction. Some deposited metal may detach before weighing. Check the products and the electrode surface, then compare the change in dissolved copper with the external charge. The calculation assumed complete recovery and a single reaction.',
    },
  },
  voltage: {
    goal: 'Choose the cathode from a table of reduction potentials and connect voltage to the energy per mole of reaction.',
    heading: 'What does a volt measure?',
    explanation: [
      'Electrical potential difference measures energy per charge. One volt corresponds to one joule per coulomb. A cell can deliver a given energy by moving a small amount of charge across a large potential difference or a larger amount across a smaller one.',
      'Reduction potentials are measured relative to a reference. For a galvanic cell under standard conditions, the more positive reduction potential identifies the reduction side of a favourable pairing. The other half-reaction runs backwards. Subtract its tabulated value when calculating the cell potential.',
      'You may need to multiply a half-reaction to balance electrons. That changes the amount of charge and the total energy transferred. It does not change the voltage. Both the numerator and denominator in joules per coulomb scale by the same factor.',
      'The Gibbs energy change is negative for a favourable forward reaction. Multiply the voltage by the charge corresponding to one mole of reaction as written and change the sign. The result describes reversible electrical work under the stated conditions. A real load usually receives less energy because of losses.',
    ],
    comparison: {
      title: 'Scale a cell equation',
      setup:
        'Use a model cell with a cathode reduction potential of +0.40 V and an anode reduction potential of −0.60 V. Each reaction unit transfers two electrons. Use 96,485 C/mol for the Faraday constant.',
      columns: ['Quantity', 'Original equation', 'Doubled equation'],
      rows: [
        ['Electrons per reaction unit', 'Two', 'Four'],
        ['Cell voltage', '1.00 V', '1.00 V'],
        ['Standard Gibbs energy per mole of reaction', '−193 kJ/mol', '−386 kJ/mol'],
      ],
      conclusion:
        'The doubled equation describes twice as much chemical change per reaction unit. Its energy change doubles. A reading of two volts for the second column would count that scaling twice.',
    },
    experiment: {
      prompt:
        'Run the galvanic cell with both activities at one. Compare its reversible voltage with the value from rounded reduction potentials of +0.34 V for copper and −0.76 V for zinc. What happens if you swap the subtraction order?',
      expected:
        'The difference is 1.10 V in the direction shown by the model. The reversed subtraction gives −1.10 V, the potential for the reversed written reaction at the same conditions. The lab itself keeps the original direction.',
    },
    investigation: {
      title: 'Check a cell design calculation',
      brief:
        'Two hypothetical reduction potentials are +0.25 V for a one-electron reduction and −0.45 V for a two-electron reduction. The positive-potential reaction is the cathode process. The combined equation uses two copies of it for each oxidation.',
      steps: [
        {
          q: number(
            'What is the standard cell voltage?',
            0.7,
            'V',
            'The voltage is 0.25 − (−0.45) = 0.70 V.',
            0.001,
          ),
          hint: 'Subtract the anode’s tabulated reduction potential from the cathode’s. Use the values per unit charge.',
        },
        {
          q: number(
            'What is the standard Gibbs energy change for one mole of the balanced reaction? Use 96,485 C/mol.',
            -135.079,
            'kJ/mol',
            'The energy change is −2 × 96,485 × 0.70 joules per mole, or −135.079 kJ/mol.',
            0.01,
          ),
          hint: 'Two moles of electrons pass per mole of reaction. Multiply the voltage by that charge and include the sign.',
        },
      ],
      reflection:
        'A spreadsheet multiplies the cathode potential by two before subtraction. Explain why the resulting voltage is incorrect.',
      answer:
        'Balancing changes the number of electrons, not the energy per electron. Doubling the cathode potential would give 0.95 V instead of 0.70 V. The factor of two belongs in the charge used for the energy calculation.',
    },
  },
  nernst: {
    goal: 'Predict how changes in ion activity shift a reversible voltage and identify when the direction could reverse.',
    heading: 'Which ratio controls the cell?',
    explanation: [
      'Write the net reaction before writing the quotient. Zinc ions appear among the products and copper ions among the reactants. The pure metals have unit activity in this model. That leaves the activity of zinc ions divided by the activity of copper ions.',
      'The Nernst correction follows from combining the composition dependence of Gibbs energy with electrical work. A rise in the quotient raises reaction Gibbs energy by the gas constant times temperature times the natural logarithm of the quotient. Dividing by the transferred charge and changing sign gives a decrease in reversible voltage.',
      'At room temperature the base-ten form is convenient. In a two-electron reaction each tenfold increase in the quotient reduces voltage by about 29.58 millivolts. A tenfold decrease produces an equal rise. The quotient must be dimensionless and positive for the logarithm.',
      'As a galvanic cell discharges, product ions accumulate and reactant ions are consumed. The quotient can rise, making the driving force smaller. At equilibrium the reaction Gibbs energy vanishes and so does the reversible voltage for that reaction. A measured terminal voltage under load can also fall because of resistance and other losses.',
    ],
    comparison: {
      title: 'Change one activity at a time',
      setup:
        'Use the zinc–copper model at 298.15 K with standard voltage 1.10 V. Both ion activities initially equal one. Compare two departures from this state.',
      columns: ['Property', 'Zinc activity falls to 0.1', 'Copper activity falls to 0.1'],
      rows: [
        ['Quotient', '0.1', '10'],
        ['Voltage change', '+0.02958 V', '−0.02958 V'],
        ['Reversible voltage', '1.12958 V', '1.07042 V'],
      ],
      conclusion:
        'The same tenfold reduction in an activity has opposite effects because the species occupy opposite sides of the reaction. Decreasing both activities by the same factor leaves the quotient unchanged.',
    },
    experiment: {
      prompt:
        'Choose zinc and copper activities of 0.1 and 0.1 in the galvanic cell. Change copper to 0.001 and leave zinc fixed. Predict the quotient and the voltage change.',
      expected:
        'The first quotient is one. The second is 100, so the voltage falls by two increments of 0.02958 V. The displayed value is about 1.041 V.',
    },
    investigation: {
      title: 'Diagnose a voltage change',
      brief:
        'A two-electron cell has a standard potential of 0.80 V at 298.15 K. Its reaction quotient changes from 1 to 0.010. The stated potential is for the forward reaction.',
      steps: [
        {
          q: number(
            'What is the base-ten logarithm of the final quotient?',
            -2,
            '',
            'The quotient is ten to the power minus two, so its base-ten logarithm is minus two.',
            0,
          ),
          hint: 'Find the exponent that turns ten into one hundredth.',
        },
        {
          q: number(
            'What reversible voltage follows from this change?',
            0.85916,
            'V',
            'The correction is −0.05916 V before subtraction. The potential increases to 0.85916 V.',
            0.0001,
          ),
          hint: 'Multiply the logarithm by 0.05916 V divided by the number of electrons, then subtract that contribution from the standard voltage.',
        },
      ],
      reflection:
        'The measured voltage under load is 0.76 V. Can you infer the quotient from that reading alone?',
      answer:
        'The reversible calculation assumes no net current. Under load a voltage drop can arise inside the cell, so applying the equilibrium equation to 0.76 V could infer the wrong composition. Compare a relaxed open-circuit reading, the current and a separate composition measurement.',
    },
  },
  faraday: {
    goal: 'Integrate a current record and convert the useful charge into a material inventory.',
    heading: 'Why does the shape of a current trace matter?',
    explanation: [
      'Count the charge passing through a wire during a short time. One ampere means one coulomb per second. If the current varies, divide the record into intervals where a constant-current or linear approximation is reasonable. The area under the current–time graph gives the transferred charge.',
      'Divide that charge by the Faraday constant to get the amount of electrons. A metal ion that needs two electrons per atom receives half as many moles of atoms as the moles of electrons supplied. A different charge state changes the ratio even for the same metal.',
      'Only part of the charge may contribute to the desired reaction. The current efficiency in this lesson is the fraction devoted to that reaction. Multiply charge by that fraction before calculating the product. Electrical conversion efficiency describes a different kind of loss, so the two percentages cannot be substituted for each other.',
      'An instrument may record positive and negative currents. Decide which sign corresponds to depositing material. If the process reverses, count removed material separately unless both directions share the same reaction and efficiency. Integrating absolute current would lose that distinction.',
    ],
    comparison: {
      title: 'A constant current and a pulse',
      setup:
        'Compare two idealised current profiles lasting 60 seconds. In the pulse case the current falls to zero halfway through. Use 100% current efficiency for both.',
      columns: ['Measure', '1 A throughout', '2 A for the first 30 s'],
      rows: [
        ['First 30 seconds', '30 C', '60 C'],
        ['Last 30 seconds', '30 C', '0 C'],
        ['Total charge', '60 C', '60 C'],
      ],
      conclusion:
        'The two profiles transfer equal charge. Their ideal deposited masses match for a fixed reaction. The higher peak current could still affect competing reactions or the surface structure, so equal charge alone does not guarantee identical films.',
    },
    experiment: {
      prompt:
        'Set the battery lab to 1 Ah and 2 V, then to 2 Ah and 1 V. Compare nominal energy. Convert each ampere-hour capacity to coulombs and predict which one could supply more electrons.',
      expected:
        'Both settings store a nominal 2 Wh. The capacities correspond to 3,600 and 7,200 coulombs. The second stores twice the charge. This lab estimates electrical energy, so electrode chemistry and current efficiency must come from elsewhere.',
    },
    investigation: {
      title: 'Predict the deposited mass',
      brief:
        'A virtual deposition run uses 0.50 A for 120 seconds and 0.20 A for 300 seconds. The metal requires two electrons per atom and has molar mass 64.0 g/mol. Assume 80% of the charge contributes to deposition and use 96,485 C/mol.',
      steps: [
        {
          q: number(
            'What charge passes through the circuit?',
            120,
            'C',
            'The intervals contribute 60 and 60 coulombs. The total is 120 coulombs.',
            0.01,
          ),
          hint: 'Calculate the charge in each time interval and add the two results before applying efficiency.',
        },
        {
          q: number(
            'What deposited mass does the model predict in milligrams?',
            31.839,
            'mg',
            'The useful charge is 96 C. Dividing by twice the Faraday constant gives about 0.0004975 mol of metal. Multiplying by 64 g/mol and converting to milligrams gives about 31.84 mg.',
            0.02,
          ),
          hint: 'Apply the efficiency, divide by the Faraday constant and then by two. Convert the resulting mass in grams to milligrams.',
        },
      ],
      reflection:
        'A program averages the two current values before multiplying by the full duration. Estimate the charge error and explain the correction.',
      answer:
        'The simple mean is 0.35 A and the duration is 420 s, giving 147 C. The error is 27 C high. Weight each current by its duration or integrate the trace directly. The time-weighted mean is about 0.286 A.',
    },
  },
  capacity: {
    goal: 'Convert a charge rating into useful energy and test a duty cycle against a runtime requirement.',
    heading: 'What does an ampere-hour tell you?',
    explanation: [
      'An ampere-hour is a charge inventory. Multiplying it by a representative voltage gives energy in watt-hours. A battery with the same charge rating but higher voltage can deliver more energy. When voltage changes substantially, the relevant average weights each voltage by the charge delivered at that voltage.',
      'A load rated in watts consumes joules per second. A converter can deliver only part of the battery energy to the load. Use its efficiency once, on the side where the energy is known. If a power reading already measures battery-side consumption, applying the converter loss again double-counts it.',
      'A sensor may sleep for most of a cycle and draw a short burst of power to transmit. Add the energy spent in each mode and divide by the total time. A short high-power pulse can contribute more energy than a long idle period.',
      'A runtime estimate also depends on usable capacity. A device may shut down when voltage falls below a threshold. A battery model that assumes all nominal energy is available can overestimate the time to that cutoff.',
    ],
    comparison: {
      title: 'Two ways to double runtime',
      setup:
        'A 4 V source has 2 Ah of capacity. The converter delivers 75% of the stored energy. Compare two changes to an original load of 0.30 W.',
      columns: ['Quantity', 'Double the capacity', 'Halve the power'],
      rows: [
        ['Nominal energy', '16 Wh', '8 Wh'],
        ['Useful energy', '12 Wh', '6 Wh'],
        ['Runtime', '12 / 0.30 = 40 h', '6 / 0.15 = 40 h'],
      ],
      conclusion:
        'Both changes double the original twenty-hour estimate. The first changes the available energy. The second leaves the inventory untouched and consumes it more slowly. The engineering trade-off depends on battery size and the work the load must perform.',
    },
    experiment: {
      prompt:
        'In Battery runtime set voltage to 4 V, capacity to 2 Ah, efficiency to 75% and load to 0.30 W. Change efficiency to 90% without changing the battery. Compare nominal energy, useful energy and runtime.',
      expected:
        'The nominal energy stays at 8 Wh. Useful energy rises from 6 to 7.2 Wh and runtime grows from 20 to 24 hours. A fifteen-point efficiency change increases useful energy by twenty percent in this case.',
    },
    investigation: {
      title: 'Will a sensor last through a shift?',
      brief:
        'A sensor sleeps at 0.020 W for 50 seconds and transmits at 0.50 W for 10 seconds in each minute. Its idealised source is 3 V and 1 Ah. The converter efficiency is 80%. The sensor must run for 24 hours.',
      steps: [
        {
          q: number(
            'What is the average power delivered to the sensor?',
            0.1,
            'W',
            'Sleep consumes 1 J and transmission consumes 5 J. Six joules per minute gives 0.10 W.',
            0.0001,
          ),
          hint: 'Calculate the joules spent in the two modes. Divide the total by 60 seconds.',
        },
        {
          q: number(
            'What runtime does the ideal model predict?',
            24,
            'h',
            'The available energy is 3 × 1 × 0.8 = 2.4 Wh. At 0.10 W it lasts 24 hours.',
            0.01,
          ),
          hint: 'Multiply voltage by capacity, take the usable fraction and divide by the mean load.',
        },
      ],
      reflection:
        'What if ageing lowers the usable charge rating to 0.90 Ah? Estimate the shortfall and name one way to restore a margin.',
      answer:
        'The energy reaching the load falls to 2.16 Wh and runtime to 21.6 hours, a shortfall of 2.4 hours. To reach 24 hours with this capacity, the load must average at most 0.090 W. Reducing transmission time may help if the required data can still be delivered.',
    },
  },
  corrosion: {
    goal: 'Connect local electron flow to mass loss and calculate when an average conceals a deep pit.',
    heading: 'How can a single surface complete a circuit?',
    explanation: [
      'A damp metal surface can support several reactions at once. One region loses metal atoms as positive ions. Electrons travel through the conducting solid and are consumed by a reduction reaction elsewhere. The thin liquid film provides a path for ions. Charge transport can therefore continue without a separate external wire.',
      'Different surface regions can experience different oxygen supplies. In one common model, a poorly aerated patch acts as the anode and a nearby oxygen-rich region supports reduction. The location of attack depends on the environment and which reactions are possible.',
      'A small anodic region connected to a large cathodic region can concentrate metal loss into a small area. For the same total corrosion current, dividing by a smaller active area raises the local current density. The average across the whole device can conceal a severe defect.',
      'Convert a mass loss to volume using the material density. Dividing by the exposed area gives a mean thickness loss. This requires a mass measurement of the missing metal. A surface deposit containing material from the environment can make a simple final weighing misleading.',
    ],
    comparison: {
      title: 'One loss, two damage patterns',
      setup:
        'A sample loses 0.080 g of metal of density 8 g/cm³. Compare uniform loss over 100 cm² with the same loss concentrated uniformly across a single 1 cm² patch.',
      columns: ['Quantity', 'Uniform loss', 'Localised loss'],
      rows: [
        ['Missing volume', '0.010 cm³', '0.010 cm³'],
        ['Affected area', '100 cm²', '1 cm²'],
        ['Depth in affected region', '1 µm', '100 µm'],
      ],
      conclusion:
        'The balance cannot distinguish the two patterns. A surface map can. A single deep pit can matter more than widespread shallow loss when a thin wall separates two fluids.',
    },
    experiment: {
      prompt:
        'Use the galvanic cell as an analogy. Locate the oxidising surface, then interrupt the salt bridge. Which part of a corrosion circuit does this represent?',
      expected:
        'The zinc side is the anode. Opening the bridge interrupts the ionic path, blocking steady current in the ideal model. A wet surface film can play the same role on a single metal. Real corrosion also depends on reaction kinetics and existing surface layers.',
    },
    investigation: {
      title: 'Assess a thin enclosure',
      brief:
        'A synthetic enclosure loses 0.16 g from an exposed area of 80 cm². The metal density is 8 g/cm³. A later scan suggests all the loss came from one uniformly attacked patch of area 2 cm².',
      steps: [
        {
          q: number(
            'What mean thickness loss would a uniform model report across the whole enclosure?',
            2.5,
            'µm',
            'The missing volume is 0.020 cm³. Across 80 cm² that is 0.00025 cm, or 2.5 µm.',
            0.01,
          ),
          hint: 'Divide mass by density, divide by the full area and convert centimetres to micrometres.',
        },
        {
          q: number(
            'What depth would the same loss give over the smaller patch?',
            100,
            'µm',
            'The local estimate is 0.020 / 2 = 0.010 cm, or 100 µm. It is forty times the overall mean.',
            0.1,
          ),
          hint: 'Use the same missing volume but divide by the area of the local patch.',
        },
      ],
      reflection:
        'The original wall was 120 µm thick. Compare the remaining thickness predicted by each model and state which inspection would settle the question.',
      answer:
        'The uniform estimate leaves 117.5 µm. The local estimate leaves only 20 µm in the damaged patch. A spatially resolved thickness measurement across that region can locate the minimum. Even the local average cannot rule out a deeper pit within the patch.',
    },
  },
} satisfies Record<string, Session>
