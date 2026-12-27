import type { Tutorial } from './types.ts'

export const tutorials = {
  pressure: {
    concept: {
      heading: 'A force can be large even at ordinary pressure',
      paragraphs: [
        'Imagine a thin panel with room air on both sides. Each side experiences a large force from molecular collisions. The two forces nearly cancel. If a pump removes gas from one side, the remaining pressure difference can bend the panel even though the pressure on the other side has stayed ordinary.',
        'A square metre exposed to a pressure of 100 kPa receives a normal force of 100,000 newtons. A patch one hundredth as large receives one hundredth of that force. Pressure lets you compare how strongly the gas pushes at each location without mixing in the area of the surface.',
        'At the microscopic level, a molecule bouncing from a wall reverses its velocity component perpendicular to that wall. The wall receives a corresponding change of momentum. Summing these impulses over time gives the force. Dividing by the area over which they arrive gives the pressure.',
        'In a smaller volume at fixed temperature, the molecules have less distance to travel before reaching a wall. The number arriving per unit area per second increases. When the gas heats up as well, faster arrivals and larger impulses can increase the pressure further.',
      ],
    },
    method: {
      heading: 'Recover absolute pressure from two instruments',
      paragraphs: [
        'Consider a chamber at 35 kPa below the room, with atmospheric pressure 98 kPa. A gauge reports −35 kPa. Add the room reading to obtain 63 kPa absolute. A second gauge exposed to a different reference pressure could display a different number for the same gas.',
        'Now reduce the chamber volume from 8 L to 6 L at constant temperature and amount. The original product is 63 × 8 = 504 kPa·L. Dividing by 6 L gives 84 kPa absolute, so the gauge now reads −14 kPa in the same room.',
        'Notice the change of sign in the interpretation. The gauge reading is still negative, yet the gas pressure increased by 21 kPa. The gas pushes outward at 84 kPa and the room pushes inward at 98 kPa. The net force still points inward.',
        'Test the limiting case of a chamber initially at room pressure. Its gauge reads zero. Multiplying zero by any compression ratio would predict zero for every volume. The absolute pressure starts at 98 kPa and changes with volume. This makes a useful test for a pressure-conversion routine.',
      ],
    },
    problem: {
      title: 'Check the load on a chamber window',
      setup:
        'A sealed gas chamber has volume 12 L and an internal gauge reading of +20 kPa. The room pressure is 90 kPa. A window has area 40 cm². A movable wall later expands the chamber to 18 L while the gas returns to its original temperature.',
      hint: 'Use absolute pressure in the gas law. For the force, use the pressure difference in pascals and the window area in square metres.',
      parts: [
        [
          'Find the initial absolute pressure and the net force on the window.',
          'The absolute pressure is 110 kPa. The window covers 40 / 10,000 = 0.0040 m². Multiply the pressure difference of 20,000 Pa by that area to get 80 N outward. The larger forces on the two faces mostly cancel.',
        ],
        [
          'Find the final gauge reading and the direction of the force.',
          'The final absolute pressure is 110 × 12 / 18 ≈ 73.33 kPa. The gauge reads −16.67 kPa. The force is about 16,667 × 0.0040 = 66.7 N inward. Expansion has changed which side pushes more strongly.',
        ],
        [
          'At what volume would the net force vanish? Check whether your answer lies within the expansion.',
          'Equal pressure on both faces requires 90 kPa inside. The fixed product is 1,320 kPa·L, so the volume must be 1,320 / 90 ≈ 14.67 L. This lies between 12 and 18 L, consistent with the reversal of direction.',
        ],
      ],
    },
  },
  'ideal-gas': {
    concept: {
      heading: 'How does a microscopic model lead to a gas law?',
      paragraphs: [
        'Imagine a cube with length L and one particle bouncing between opposite faces. If its velocity along one axis is v, it takes time 2L divided by the speed along that axis to return to the same face. Each visit transfers momentum of magnitude twice the particle mass times that speed.',
        'Divide momentum per visit by time between visits. The average force on that face is the particle mass times the squared velocity component divided by L. Divide once more by the face area, L squared. The pressure contribution now contains the volume in its denominator.',
        'Add the contributions of many particles. In an equilibrium gas with no preferred direction, the average squared velocity component is one third of the average squared speed. The pressure times volume is therefore two thirds of the total translational kinetic energy.',
        'Absolute temperature measures the average translational energy per particle in this model. Counting by moles absorbs the conversion from particles into the gas constant R. This connects the equation of state to the motion of the individual particles and explains why a temperature ratio needs an absolute scale.',
      ],
    },
    method: {
      heading: 'Use two states to locate a possible leak',
      paragraphs: [
        'A device records pressure, volume and temperature before and after a disturbance. Solve the ideal gas law for the amount in each state. When you divide the new amount by the original, the gas constant cancels. You need the pressure ratio times the volume ratio divided by the temperature ratio.',
        'Suppose the pressure falls from 120 to 99 kPa and the volume rises from 10 to 12 L. The temperature rises from 300 to 330 K. The three ratios are 0.825, 1.20 and 1.10. Combining them gives 0.825 × 1.20 / 1.10 = 0.90.',
        'The inferred amount fell by ten percent. A pressure drop alone would have suggested a much larger loss. If no gas could have escaped, look for a volume estimate that ignored a connected tube, a temperature reading taken too early or an incorrect pressure reference.',
        'A real gas can depart from the ideal result. One way to describe that departure is the ratio of measured pressure times volume to the ideal prediction for the same amount and temperature. If this ratio changes between states, an apparent change in amount can arise even in a sealed system.',
      ],
    },
    problem: {
      title: 'Check a sealed instrument through a temperature cycle',
      setup:
        'A chamber initially holds 0.200 mol of gas in 5.00 L at 300 K. Use R = 8.314 kPa·L/(mol·K). The chamber expands to 6.00 L and reaches 360 K. A pressure sensor then shows 94.0 kPa absolute.',
      hint: 'Compare the temperature and volume ratios before calculating the second pressure. Use the recorded pressure to infer a separate amount.',
      parts: [
        [
          'Predict both pressures if the amount stays constant.',
          'The first pressure is 0.200 × 8.314 × 300 / 5.00 ≈ 99.77 kPa. Temperature and volume both rise by a factor of 1.20. Their ratio stays fixed, so the predicted second pressure is also 99.77 kPa.',
        ],
        [
          'Use the sensor reading to estimate the final amount and the apparent percentage loss.',
          'The second amount is 94.0 × 6.00 / (8.314 × 360) ≈ 0.1884 mol. The difference is about 0.0116 mol, or 5.8% of the starting amount. The measured pressure is lower by the same fraction because the temperature-to-volume ratio stayed constant.',
        ],
        [
          'Suppose the thermometer was wrong and no gas escaped. What temperature would explain the reading?',
          'Rearrange for temperature. The result is 94.0 × 6.00 / (0.200 × 8.314) ≈ 339.2 K. A gas still warming towards 360 K could give that pressure. A repeat reading after thermal equilibration and an independent thermometer would help distinguish a leak from a temperature error.',
        ],
      ],
    },
  },
  partial: {
    concept: {
      heading: 'What changes when a gas is added to a mixture?',
      paragraphs: [
        'Give each species a colour in a particle simulation. A wall sensor counts impulses from red particles and blue particles separately. When you add more blue particles at fixed volume and temperature, the blue contribution increases. The number of red particles per unit volume is unchanged.',
        'The total pressure increases, so the red fraction of that pressure falls. A smaller fraction of a larger total can correspond to exactly the same partial pressure. This is why a composition sensor and a total pressure sensor provide different pieces of information.',
        'Consider a piston that can move freely under a fixed load. Adding blue particles now increases the volume. The red particles spread out and deliver fewer impulses per unit area. At the same temperature, the red partial pressure falls. The boundary condition decides the outcome.',
        'A report about dilution by an inert gas should therefore say whether the container was rigid or allowed to expand. The two cases have the same change in composition but different changes in the partial pressures that drive gas exchange.',
      ],
    },
    method: {
      heading: 'Convert between dry and humid gas reports',
      paragraphs: [
        'Suppose a gas analyser reports 20% oxygen on a dry basis. It has divided the oxygen amount by the amount of all gases except water. The wet sample has total pressure 100 kPa and water vapour contributes 4 kPa. The dry gases account for the other 96 kPa.',
        'Multiply the dry oxygen fraction by the dry pressure. The result is 0.20 × 96 = 19.2 kPa. Divide that by the entire 100 kPa to obtain a wet mole fraction of 0.192, or 19.2%. The amount of oxygen has not changed during this conversion.',
        'If the wet fraction is the input, reverse the operations. Multiply it by total pressure and divide the result by pressure after subtracting water. This gives the dry fraction. The dry fractions of all the non-water gases should sum to one.',
        'Check whether the water signal is a partial pressure or a relative humidity. Relative humidity compares the water pressure with the equilibrium vapour pressure at the current temperature. You need that temperature-dependent reference to recover the water contribution.',
      ],
    },
    problem: {
      title: 'Compare two gas analysers on the same sample',
      setup:
        'An ideal mixture at 96 kPa contains water vapour at 6 kPa. A dry-basis analyser reports 25% of gas X and 75% of gas Y. A second analyser sees the entire mixture. Later, gas Y is added while temperature and chamber volume remain fixed. No water condenses.',
      hint: 'The dry gases together account for 90 kPa. Calculate all three partial pressures before updating the inventory.',
      parts: [
        [
          'Find the partial pressure and wet mole fraction of each component.',
          'X accounts for 0.25 × 90 = 22.5 kPa. Y accounts for 67.5 kPa. Water supplies the remaining 6 kPa. Dividing by 96 gives wet fractions of 0.234375, 0.703125 and 0.0625. They sum to one.',
        ],
        [
          'Enough Y is added to raise total pressure to 120 kPa. Find the new dry and wet fractions of X.',
          'The extra 24 kPa comes entirely from Y. X and water retain their partial pressures. The wet fraction of X becomes 22.5 / 120 = 0.1875. The dry fraction becomes 22.5 / 114 ≈ 0.1974. Both fractions fall while the partial pressure stays at 22.5 kPa.',
        ],
        [
          'Would the same result follow if the gas were added under a constant 96 kPa load?',
          'For the same amount of added Y, the volume would rise by a factor of 120 / 96 = 1.25. The wet fraction would still be 0.1875. The partial pressure of X would now be 0.1875 × 96 = 18 kPa. The piston changes the volume available to every component.',
        ],
      ],
    },
  },
  molarity: {
    concept: {
      heading: 'Which concentration does a measurement describe?',
      paragraphs: [
        'A chemist records a solution as 0.10 mol/L. A colleague records it as 0.10 mol per kilogram of solvent. The first divides by the volume occupied by the whole solution. The second, called molality, divides by the mass of the solvent alone. The two numbers can be close in dilute water solutions.',
        'Warm a closed sample until its volume increases slightly. If no material reacts or escapes, the amount of solute and the mass of solvent stay fixed. The molality stays fixed. The molarity decreases because the same amount now occupies a larger volume.',
        'A third description uses a mass fraction, with the whole solution mass as the denominator. To convert this to molarity you need the solution density. Density at the reporting temperature bridges the mass and volume descriptions.',
        'A sensor can also respond to a particular dissolved species. A bottle label may specify how much salt was added, while a sensor responds to the free ions formed in solution. The analytical amount and the species concentration agree only under the right chemical assumptions.',
      ],
    },
    method: {
      heading: 'Convert a percentage on a bottle to molarity',
      paragraphs: [
        'Use an illustrative sugar solution that contains 12.0% glucose by mass and has density 1.05 g/mL. Take a basis of one litre of solution. That volume holds 1,000 mL, so the mass is 1,050 g. This is the mass of everything in the litre.',
        'The glucose mass is 0.120 × 1,050 = 126 g. At a rounded molar mass of 180 g/mol this gives 0.700 mol. The chosen basis is one litre, so the molarity is 0.700 mol/L.',
        'For molality, remove the glucose mass from the total. The remaining 924 g of solvent is 0.924 kg. The molality is 0.700 / 0.924, about 0.758 mol per kilogram of solvent. Both descriptions refer to the same sample.',
        'Repeat the calculation using 100 mL. You will obtain one tenth as much solute and one tenth as much solvent. Dividing by the corresponding volume or solvent mass gives the same concentrations. A factor of ten in the answer would indicate a missed conversion of the basis.',
      ],
    },
    problem: {
      title: 'Reconcile two concentration labels',
      setup:
        'A virtual sample contains 9.00 g of glucose in 100.0 mL of solution. The solution weighs 104.0 g. Use 180 g/mol for glucose and assume all remaining mass is water. The sample expands to 102.0 mL in a warmer room without losing material.',
      hint: 'Calculate solute amount and solvent mass once. Only the volume changes between the two measurements.',
      parts: [
        [
          'Find the original molarity, molality and mass percentage.',
          'The sample contains 9.00 / 180 = 0.0500 mol of glucose. The molarity is 0.0500 / 0.1000 = 0.500 mol/L. The solvent mass is 95.0 g, so the molality is about 0.526 mol per kilogram. The mass percentage is 100 × 9 / 104 ≈ 8.65%.',
        ],
        [
          'Find the new molarity and density. Which other values stay fixed?',
          'The new molarity is 0.0500 / 0.1020 ≈ 0.490 mol/L. Density falls from 1.040 to about 1.020 g/mL. The solute mass, amount, molality and mass fraction remain fixed. The two changing quantities share the same volume denominator.',
        ],
        [
          'A database records 0.500 mol/L at both temperatures. Estimate the inventory error in the warmer state.',
          'The stored value would imply 0.500 × 0.1020 = 0.0510 mol. The actual inventory is 0.0500 mol. The error is +0.0010 mol, or +2%. The database could preserve the mass-based composition and include the temperature of each volume measurement.',
        ],
      ],
    },
  },
  dilution: {
    concept: {
      heading: 'A dilution can be correct even when a stock runs out',
      paragraphs: [
        'Picture a dye in a well-mixed tank. Removing a small sample takes dye and solvent in the same proportion. The concentration of the liquid left in the tank stays fixed. The total amount of dye in the tank falls. Next, add pure solvent to the removed sample. Its dye amount stays fixed while its concentration falls.',
        'These are two different operations. An aliquot is a measured portion of the original solution. Its volume determines how much solute leaves the stock. The final volume determines the concentration of the new sample. The remaining stock may be too small for another transfer.',
        'If a stock is unevenly mixed, two equal aliquots may carry different amounts. If the added liquid contains some of the same dye, the final amount includes both contributions. A mass balance works in either case if you can measure the inventory transferred at each step.',
        'The phrase “one in ten” can create ambiguity in a data file. Record the aliquot volume and the final volume explicitly. A transfer of one part into nine parts of solvent gives ten parts in total when volumes add. Adding ten parts of solvent instead would give eleven.',
      ],
    },
    method: {
      heading: 'Plan a dilution backwards from the target',
      paragraphs: [
        'Suppose a model needs 80 mL at 3 mM. The stock is 120 mM. First compute the target amount. One millimole per litre is one micromole per millilitre, so 80 mL at 3 mM contains 240 micromoles.',
        'Each millilitre of the stock carries 120 micromoles. Divide 240 by 120 to get an aliquot of 2 mL. The dilution factor is forty. With additive volumes, 78 mL of solvent brings that aliquot to a final volume of 80 mL.',
        'Now imagine a transfer device that works reliably only above 5 mL. You could prepare an intermediate at 30 mM by a fourfold dilution. An 8 mL portion of that intermediate contains the required 240 micromoles. Diluting it to 80 mL completes a tenfold second step.',
        'The factors multiply to forty. The intermediate lets you use a larger transfer at the cost of a second measurement and unused solution. To choose a route, compare the uncertainty of each operation and the amount of stock available.',
      ],
    },
    problem: {
      title: 'Build a calibration series without exhausting a vial',
      setup:
        'A virtual analyser needs three 20 mL standards at 40, 10 and 2.5 mM. The stock is 160 mM. Each transfer must be at least 5 mL. The standards will be made by serial dilution with pure solvent. Assume exact, additive volumes and conserve the solute.',
      hint: 'Start at the weakest standard. Work backwards to determine how much extra volume each earlier stage needs for the next transfer.',
      parts: [
        [
          'How much of the 10 mM mixture is needed to make the 2.5 mM standard?',
          'The final sample needs 20 × 2.5 = 50 micromoles. At 10 micromoles per millilitre, transfer 5 mL and add 15 mL of solvent. The intermediate needs at least 25 mL so that 20 mL remain after that transfer.',
        ],
        [
          'How much of the 40 mM mixture and original stock do you need?',
          'To make 25 mL at 10 mM, take 6.25 mL of the 40 mM mixture. Prepare 26.25 mL of that mixture to keep 20 mL. This takes 26.25 / 4 = 6.5625 mL of the 160 mM stock. The transfers are all at least 5 mL.',
        ],
        [
          'Verify the design by comparing the solute input with all three final samples.',
          'The stock contributes 160 × 6.5625 = 1,050 micromoles. The final samples contain 800, 200 and 50 micromoles respectively, also 1,050. Making just 20 mL at each step would leave too little of the first two standards for the analyser.',
        ],
      ],
    },
  },
  solubility: {
    concept: {
      heading: 'What can the appearance of a clear solution tell you?',
      paragraphs: [
        'Consider a salt solution with a few crystals at the bottom. Ions leave the solid and enter the liquid. Other ions return to the crystal. At equilibrium the rates match. Adding more crystals can change how much solid you see without changing the dissolved concentration at the same temperature.',
        'A clear liquid might be below its solubility limit, exactly saturated or temporarily above the equilibrium limit. In the last case it is supersaturated. Forming the first stable cluster can take time. A snapshot of the sample leaves that history hidden.',
        'Solubility describes how much of the substance can dissolve at equilibrium. Dissociation describes what happens to the dissolved particles. A sparingly soluble salt can still dissociate almost completely in the small portion that does dissolve. Sugar can dissolve in larger amounts while remaining mostly neutral.',
        'The direction of a temperature effect depends on the substance. A graph for one salt cannot be used as a universal rule for another. For a gas, pressure also matters. Gas escaping from a newly opened drink illustrates the effect of changing the pressure above the liquid.',
      ],
    },
    method: {
      heading: 'Track the dissolved and solid portions together',
      paragraphs: [
        'A teaching model gives a solubility of 30 g per 100 g of water at the higher temperature and 18 g per 100 g of water at the lower temperature. The denominator is water mass. Start with 200 g of water and 50 g of this salt.',
        'At the higher temperature the water could hold 60 g. All 50 g can dissolve, with room for another 10 g. On cooling, the capacity falls to 36 g. If equilibrium is reached and the solid is pure salt, 14 g separates from solution.',
        'The remaining solution weighs 236 g. Its mass fraction of dissolved salt is 36 / 236, about 15.3%. The quoted solubility of 18 g per 100 g of water gives a different number because it uses a different denominator.',
        'Check the system boundary. The remaining solution and the solid weigh 236 + 14 = 250 g together. If some water escaped during cooling, the capacity would be lower. An unexplained mass change would be evidence that you need to update the solvent inventory.',
      ],
    },
    problem: {
      title: 'Find the first point where crystals can appear',
      setup:
        'A hypothetical solid has equilibrium solubility 24 g per 100 g of water at a fixed temperature. A tank contains 30 g of dissolved solute and 150 g of water. Only water can leave. Assume the liquid and any crystals reach equilibrium at every stage.',
      hint: 'Find the smallest water mass that can hold all 30 g. After that point, calculate the dissolved mass from the remaining water.',
      parts: [
        [
          'How much water can leave before the solution first reaches saturation?',
          'Initially the water can hold 36 g, so the sample is below saturation. To keep 30 g dissolved requires 30 / 0.24 = 125 g of water. Removing 25 g reaches saturation. At this boundary the model still permits all the salt to be dissolved.',
        ],
        [
          'If 50 g of water has left in total, how much solute is dissolved and how much is solid?',
          'There are 100 g of water left. At equilibrium it holds 24 g of solute, leaving 6 g of solid. The liquid weighs 124 g. Adding the 6 g of solid and the 50 g of removed water returns the starting mass of 180 g.',
        ],
        [
          'If the solute is a salt that gives two monovalent ions per formula unit, can you infer the conductivity from these masses alone?',
          'The masses let you find an ion amount if you know the formula mass and the fraction dissociated. Conductivity also depends on solution volume, the mobility of the ions and temperature. The mass balance establishes how much material remains in each phase. It leaves the electrical response open.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
