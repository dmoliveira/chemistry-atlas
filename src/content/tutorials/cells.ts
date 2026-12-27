import type { Tutorial } from './types.ts'

export const tutorials = {
  galvanic: {
    concept: {
      heading: 'Follow a complete circuit through two materials',
      paragraphs: [
        'Imagine a zinc atom at the surface of a metal electrode. It can leave the metal as a positive ion while its electrons remain in the metal. Those electrons can travel through a wire to a different surface. There they can supply the reduction of a copper ion to a neutral copper atom.',
        'The wire gives the electrons a path through the solid. Inside the solution, charged particles are ions. As positive charge enters the zinc solution, the local charge balance calls for compensating ion movement. On the copper side, positive ions are being removed from solution.',
        'A salt bridge allows ions to move without immediately mixing the two bulk solutions. In a simple picture, negative ions travel towards the zinc half-cell and positive ions towards the copper half-cell. A real bridge can also carry current through more than one kind of ion in each direction.',
        'Open the external circuit and the ideal cell can retain a voltage. A high-resistance meter draws very little current and can read that difference. Close the circuit through a load and the system must keep supplying electrons and moving ions to maintain the flow.',
      ],
    },
    method: {
      heading: 'Read cell notation from left to right',
      paragraphs: [
        'The notation for a simple zinc–copper cell begins with solid zinc, then zinc ions in solution. A single vertical line marks a phase boundary. A double line represents the junction between the two solutions. The other side lists copper ions followed by solid copper.',
        'The left side conventionally describes oxidation for the written cell reaction. Each zinc atom releases two electrons. The right side describes reduction. Each copper ion accepts two electrons. Write the two electron counts beside one another and cancel them before adding the half-reactions.',
        'If the electrode reaction transfers 0.10 mol of electrons, divide by two to obtain the amount of metal transformed at each side. About 0.050 mol of zinc leaves the solid and 0.050 mol of copper joins the other solid. Their masses differ because their molar masses differ.',
        'A useful check uses the solution inventories. The zinc ion amount rises by 0.050 mol and the copper ion amount falls by 0.050 mol. Each change represents 0.10 mol of charge units. This is the charge imbalance that ion migration through the junction must counteract in each half-cell.',
      ],
    },
    problem: {
      title: 'Audit a cell with unequal electron counts',
      setup:
        'A virtual cell uses a metal X that forms ions of charge +2 at the anode. At the cathode, ions of Y with charge +1 become neutral metal. Initially 0.25 mol of X and 0.30 mol of Y ions are available. Assume complete conversion up to the first depleted reactant.',
      hint: 'One X atom supplies two electrons. Count the available electron supply and demand separately, then use the smaller quantity.',
      parts: [
        [
          'Write the required metal-to-ion ratio and identify the limiting inventory.',
          'Each X supplies enough electrons for two Y ions. The available X could supply 0.50 mol of electrons. The Y inventory can accept only 0.30 mol. The Y ions limit the discharge under this model.',
        ],
        [
          'Find the change in each metal inventory at that limit.',
          'A transfer of 0.30 mol of electrons consumes 0.15 mol of X and deposits 0.30 mol of Y. The remaining amount of solid X is 0.10 mol. The X solution gains 0.15 mol of divalent ions. The two solutions change by equal magnitudes of charge.',
        ],
        [
          'If only monovalent anions compensated the change at the anode, how many would have to arrive there?',
          'The 0.15 mol of new X ions represent 0.30 mol of positive charge units. A monovalent anion contributes one opposite unit. The anode side therefore needs 0.30 mol of incoming anions under this single-carrier assumption. The bridge composition determines how real carriers share that task.',
        ],
      ],
    },
  },
  voltage: {
    concept: {
      heading: 'What does a reference electrode let you measure?',
      paragraphs: [
        'A voltmeter has two terminals. To assign an electrode potential, compare the electrode of interest with a common reference. Standard reduction tables conventionally assign zero potential to the standard hydrogen electrode. The tabulated differences can then be combined to predict the voltage of a complete cell.',
        'Suppose two electrodes both have negative reduction potentials relative to that reference. The electrode with the larger value still has the greater reduction tendency under the stated conditions. Subtracting the smaller value can produce a positive cell voltage.',
        'The sign depends on the direction of the written reaction. Reversing the reaction exchanges the roles of oxidation and reduction. It changes the sign of the reversible voltage. Changing the number of copies of a reaction changes how much charge is transferred while preserving the voltage.',
        'The reversible voltage describes an energy difference per unit charge. A real load can lower the terminal voltage through resistance, kinetic barriers and transport effects. A large open-circuit reading alone cannot establish how much power the device will deliver.',
      ],
    },
    method: {
      heading: 'Compute the same voltage from two energy balances',
      paragraphs: [
        'Use a hypothetical cathode with reduction potential −0.10 V and an anode with listed reduction potential −0.55 V. Subtract the anode value from the cathode value. The result is −0.10 − (−0.55) = +0.45 V.',
        'Now work in energy units. For two moles of electrons, the charge magnitude is 2 × 96,485 = 192,970 coulombs. The cathode reduction contributes a positive Gibbs energy change of about 19.3 kJ relative to the reference. Reversing the anode reduction gives a contribution of about −106.1 kJ.',
        'Adding those contributions gives about −86.8 kJ. Divide the negative of that change in joules by the transferred charge. The result is approximately 0.45 J per coulomb, or 0.45 V. The common reference cancels in the combined reaction.',
        'Now double the equation. About 173.7 kJ of Gibbs energy becomes available for a charge of 385,940 coulombs. The energy per coulomb is still 0.45 V. Multiplying an electrode potential by a stoichiometric coefficient would break that relationship.',
      ],
    },
    problem: {
      title: 'Choose a direction from three reduction potentials',
      setup:
        'Three hypothetical electrodes have standard reduction potentials of −0.60 V for X, +0.15 V for Y and +0.45 V for Z. Each reduction consumes one electron per ion. Use 96,485 C/mol and assume every electrode pair is compatible.',
      hint: 'Compare the two listed potentials for each pair. The more positive reduction potential acts as the cathode in the favourable standard direction.',
      parts: [
        [
          'Find the largest standard cell voltage and name the two electrode roles.',
          'The largest separation occurs between X and Z. Z is the cathode and X is the anode. The potential is 0.45 − (−0.60) = 1.05 V. The other pairs give 0.75 V for Y with X and 0.30 V for Z with Y.',
        ],
        [
          'Calculate the standard Gibbs energy change for one mole of the selected reaction.',
          'The reaction transfers one mole of electrons. The energy change is −96,485 × 1.05 ≈ −101,309 J, or −101.3 kJ per mole of reaction. Its negative sign is consistent with the positive voltage.',
        ],
        [
          'A table shifts all three potentials up by 0.20 V after changing reference. What happens to your answer?',
          'The selected pair becomes +0.65 V and −0.40 V. Their difference is still 1.05 V, and the reaction energy remains the same. A calculation that mixed entries from the old and new tables could introduce a false voltage shift.',
        ],
      ],
    },
  },
  nernst: {
    concept: {
      heading: 'Where does the logarithmic voltage correction come from?',
      paragraphs: [
        'The chemical driving force changes with composition. For the reaction as written, the Gibbs energy change equals its standard value plus RT times the natural logarithm of the reaction quotient. A larger product-to-reactant activity ratio makes the forward change less favourable.',
        'A reversible cell translates that energy change into voltage. Divide the negative of the Gibbs energy change by the charge transferred per mole of reaction. This charge is the electron count times the Faraday constant. The standard term becomes the standard voltage and the composition term becomes a subtraction.',
        'The size of the correction depends on temperature and the number of transferred electrons. At 298.15 K, changing the quotient by a factor of ten changes a one-electron potential by about 59.16 millivolts. For two electrons the change is half as large.',
        'The quotient uses activities and the balanced equation. A pure metal contributes unit activity while that phase is present. Changing the exposed surface area may change current and reaction speed. In this ideal model it leaves the reversible voltage unchanged.',
      ],
    },
    method: {
      heading: 'Recover an activity ratio from a voltage',
      paragraphs: [
        'For a two-electron cell at 298.15 K, suppose the standard voltage is 1.1000 V and the measured reversible voltage is 1.04084 V. The difference is 0.05916 V. Each tenfold increase in the reaction quotient lowers voltage by 0.02958 V.',
        'Divide the observed drop by the change per decade. The result is two decades, so the quotient is ten squared, or one hundred. For the zinc–copper reaction, this is the ratio of zinc ion activity to copper ion activity.',
        'If the zinc activity is 0.10, the copper activity is 0.0010. A voltage alone gives the ratio. Both activities could be scaled together and the ideal result would stay fixed. To identify one activity, provide the other or another independent measurement.',
        'The inversion magnifies measurement errors. A voltage error of 0.00296 V changes the inferred logarithm by about 0.10. The corresponding multiplicative factor is about 1.26. A small voltage difference can therefore give appreciable uncertainty in the inferred composition.',
      ],
    },
    problem: {
      title: 'Calibrate a concentration cell',
      setup:
        'Two identical metal electrodes contact solutions of the same divalent ion at 298.15 K. The left activity is 0.010 and the right activity is 1.00. Use the dilute reversible model and ignore junction potentials. For reduction on the right the cell voltage is 0.02958 V times the base-ten logarithm of right activity divided by left activity.',
      hint: 'The standard potentials cancel. Calculate the activity ratio first. For the inverse calculation, divide the voltage by the coefficient and raise ten to that power.',
      parts: [
        [
          'Find the initial voltage and the direction of ion transfer through the electrode reactions.',
          'The ratio is 100, so the voltage is 0.02958 × 2 = 0.05916 V. Reduction consumes ions on the higher-activity right side. Oxidation produces ions on the lower-activity left side. The reactions tend to reduce the concentration difference.',
        ],
        [
          'If the left activity stays at 0.010 and the voltage drops to 0.02958 V, what is the right activity?',
          'The logarithm is one, so the ratio is ten. The right activity is 10 × 0.010 = 0.100. The voltage halved because the logarithm changed from two to one. The activity itself fell by a factor of ten.',
        ],
        [
          'What voltage would result if both activities fell by another factor of ten?',
          'The two activities become 0.0010 and 0.010. Their ratio is still ten. The calculated reversible voltage remains 0.02958 V. A change in terminal voltage under load could also reflect changes in resistance, so use a suitable reversible measurement for this inversion.',
        ],
      ],
    },
  },
  faraday: {
    concept: {
      heading: 'What information is missing from a current reading?',
      paragraphs: [
        'A current sensor reports how much charge crosses a section of wire per second. A single reading tells you the instantaneous rate. To estimate the amount of material transformed, you need the total charge over the entire interval and the electron requirement for each transformation.',
        'An electron count gives an upper bound if several processes compete for the same current. A side reaction can consume some of the transferred charge. The fraction that serves the desired transformation is the current efficiency. It can vary with time and operating conditions.',
        'Suppose the current reverses halfway through a trace. In a reversible model, charge moving in the opposite direction can undo some of the earlier change. Adding the absolute values of the two contributions would measure total traffic. The signed sum measures net transfer.',
        'For a deposition model, the mass predicted from charge describes the material transformed at the electrode. Material lost during collection would reduce the recovered mass further. This distinction helps you decide which efficiency a particular measurement actually estimates.',
      ],
    },
    method: {
      heading: 'Integrate a current ramp from sparse readings',
      paragraphs: [
        'A recorded current starts at zero, rises linearly to 2 A over 30 s and falls linearly to zero over the next 20 s. The graph consists of two triangles. The area under each triangle is half its base times its height.',
        'The first interval contributes 30 coulombs and the second contributes 20. The total is 50 coulombs. A constant one ampere over the same fifty seconds would transfer exactly the same charge. The two profiles could still differ in peak heating or reaction efficiency.',
        'Divide by 96,485 C/mol to find about 0.000518 mol of electrons. A divalent ion requires two electrons per transformed atom. At perfect efficiency the material amount would be about 0.000259 mol. A mass calculation then needs the molar mass of the chosen species.',
        'If the efficiency is 80% during the first interval and 60% during the second, use the charge-weighted result. The useful amount of charge is 0.80 × 30 + 0.60 × 20 = 36 coulombs. An ordinary average of the efficiencies would give 35 coulombs and miss the unequal contributions.',
      ],
    },
    problem: {
      title: 'Reconstruct the useful charge from a current log',
      setup:
        'A simulation records 0.50 A for 400 s and then 1.00 A for 300 s. A metal ion requires two electrons per atom and has molar mass 63.55 g/mol. Use 96,485 C/mol. The measured amount deposited is 0.1482 g. Assume no material is lost after deposition.',
      hint: 'Add the charge from the two intervals. Compare the measured mass with the theoretical mass for all the charge before estimating efficiency.',
      parts: [
        [
          'Find the total charge and the time-weighted mean current.',
          'The first interval contributes 200 coulombs and the second 300. The total is 500 coulombs. Dividing by 700 s gives a mean current of about 0.714 A. The unweighted average of the current levels would give 0.750 A.',
        ],
        [
          'Compute the theoretical mass and the implied current efficiency.',
          'The electron amount is 500 / 96,485 ≈ 0.005182 mol. Divide by two and multiply by 63.55 g/mol to obtain about 0.1647 g. The observed fraction is 0.1482 / 0.1647 ≈ 0.90, so about 90% of the charge served the desired reaction.',
        ],
        [
          'If the first interval had perfect efficiency, what efficiency would the second have needed?',
          'The total useful charge is about 450 coulombs. The first interval supplies all of its 200 coulombs, leaving 250 useful coulombs from the second. That requires 250 / 300 ≈ 83.3% efficiency. The final mass alone cannot establish the two interval efficiencies separately.',
        ],
      ],
    },
  },
  capacity: {
    concept: {
      heading: 'What does a battery label hide about a changing load?',
      paragraphs: [
        'Imagine a wireless sensor that spends most of its time asleep. A short transmission draws a much larger current. An average power budget estimates how much energy the sensor uses over a day. The peak current also matters because it can pull the terminal voltage below the device’s cutoff.',
        'A simple battery model puts an internal resistance in series with an ideal voltage source. When current flows, the voltage drop across that resistance is current times resistance. The energy dissipated internally grows with the square of current. Short bursts can therefore be expensive even when their average current is small.',
        'A converter can keep a load voltage steady as the battery voltage changes. It may draw more current from the battery to supply the same power at a lower voltage. Its efficiency can depend on both input voltage and load. The battery current and the sensor current need separate labels.',
        'A design calculation needs two checks. Make sure the stored energy covers the average demand for the required time. Then check that the source can supply the largest current while keeping the voltage in range. A device can pass the energy check and still reset during a transmission.',
      ],
    },
    method: {
      heading: 'Integrate energy over a falling voltage trace',
      paragraphs: [
        'A simulated battery supplies 0.50 A for two hours at a mean terminal voltage of 4.0 V. It then supplies the same current for three hours at a mean voltage of 3.4 V. The first interval delivers 1.0 Ah of charge and the second 1.5 Ah.',
        'Compute energy for each interval. The first gives 4.0 Wh and the second 5.1 Wh. The total is 9.1 Wh. The charge-weighted mean voltage is 9.1 / 2.5 = 3.64 V. Multiplying this mean by the total charge recovers the integrated energy.',
        'If the current also varied, each voltage would still be weighted by the charge delivered during its interval. Averaging voltages by time would then give a different result. Use the product of simultaneous voltage and current readings when you have both traces.',
        'A converter with constant efficiency 85% would supply 7.735 Wh to the load. At a steady 0.30 W this corresponds to about 25.8 hours. This is an energy budget based on the assumed available energy. A different load can change the discharge trace itself.',
      ],
    },
    problem: {
      title: 'Check both runtime and peak voltage',
      setup:
        'A virtual sensor has access to 6.0 Wh of usable energy. It draws 0.10 W for 54 seconds and 1.0 W for 6 seconds each minute. During transmission the battery current peaks at 0.40 A. At the end of the run its open-circuit voltage is 3.30 V and its internal resistance is 0.60 ohms. The device needs at least 3.10 V.',
      hint: 'First find the energy used per minute. Then calculate the peak voltage drop using current times resistance.',
      parts: [
        [
          'Estimate the average power and runtime from energy alone.',
          'One minute uses 0.10 × 54 + 1.0 × 6 = 11.4 J. Divide by sixty seconds to find 0.19 W. The energy estimate gives 6.0 / 0.19 ≈ 31.6 hours, enough for a nominal day of operation.',
        ],
        [
          'Does the device meet the voltage requirement during the final transmission?',
          'The peak drop is 0.40 × 0.60 = 0.24 V. The terminal voltage falls to 3.06 V, below the 3.10 V requirement. The energy budget by itself missed this failure. The actual time to a reset requires the voltage and resistance over the entire discharge.',
        ],
        [
          'Find the largest peak current consistent with the specified end state.',
          'Only 3.30 − 3.10 = 0.20 V of drop is available. Divide by 0.60 ohms to obtain about 0.333 A. This is the boundary in the simple model. A design would need to check a modified transmission schedule against both the peak current and the energy demand.',
        ],
      ],
    },
  },
  corrosion: {
    concept: {
      heading: 'Why can the smallest exposed region suffer the deepest damage?',
      paragraphs: [
        'A local corrosion cell has sites where metal atoms become ions and sites where another species accepts electrons. The metal provides an electronic path between the sites. A conducting film provides the ionic path. The regions can be different parts of the same continuous surface.',
        'In a wet film with unequal access to oxygen, oxygen reduction may be favoured in the better supplied region. Metal dissolution can then concentrate in a less accessible region. Conditions beneath a deposit can differ sharply from those on the open surface.',
        'The charge leaving the anodic sites must balance the charge accepted elsewhere in a steady local cell. If a large cathodic region supports a given total current, concentrating that current on a small anodic patch raises the current per unit area there.',
        'This is why the location of a defect can matter as much as the total mass loss. A wide area of shallow damage may preserve the barrier. A local pit can penetrate a thin wall while barely changing its overall weight. Inspect the distribution of damage before judging a component by an average.',
      ],
    },
    method: {
      heading: 'Convert a local current into a depth estimate',
      paragraphs: [
        'In a hypothetical iron surface model, an anodic patch carries a total current of 2 mA for one day. Convert to amperes and seconds. The charge is 0.002 × 86,400 = 172.8 coulombs. Assume all the current represents iron atoms leaving as ions with charge +2.',
        'Divide the charge by twice the Faraday constant. The amount of iron is about 0.000895 mol. Use 55.85 g/mol to obtain about 0.0500 g of metal. This is a theoretical mass loss based on the chosen reaction and efficiency.',
        'At density 7.9 g/cm³ the lost volume is roughly 0.00633 cm³. Spread across 10 cm², it corresponds to 0.000633 cm, or about 6.33 µm. Across only one square centimetre the same volume gives about 63.3 µm.',
        'The increase comes from dividing by a smaller area. If the total current changed when the affected area changed, you would need a new estimate. A pit that grows deeper or spreads sideways also breaks the constant-area approximation.',
      ],
    },
    problem: {
      title: 'Estimate the risk hidden by a coupon average',
      setup:
        'Two idealised coupons each lose 0.040 g of a metal with density 8.0 g/cm³ over ten days. Each coupon has area 50 cm² and thickness 200 µm. The first loses material uniformly. On the second all the loss is spread uniformly over a patch of 0.50 cm².',
      hint: 'Both coupons lose the same volume. Divide by the affected area and convert centimetres to micrometres.',
      parts: [
        [
          'Find the mean depth loss for the first coupon and the local loss for the second.',
          'The volume lost is 0.040 / 8.0 = 0.0050 cm³. Dividing by 50 cm² gives 0.00010 cm, or 1.0 µm. Dividing by 0.50 cm² instead gives 0.010 cm, or 100 µm. The local loss is one hundred times the coupon-wide average.',
        ],
        [
          'Compare the remaining thicknesses and the implied rates.',
          'The first coupon retains 199 µm everywhere in this model. The affected patch on the second retains 100 µm. The rates are 0.10 and 10 µm per day respectively. One average mass-loss reading would assign the same apparent rate to both.',
        ],
        [
          'What can you conclude about a further ten days of exposure?',
          'A constant local rate would remove the remaining 100 µm and reach the full wall thickness at day twenty. That projection depends on constant conditions and a fixed damaged area. A follow-up depth map would test both assumptions and reveal whether a smaller region is already deeper.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
