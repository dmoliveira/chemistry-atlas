import type { Tutorial } from './types.ts'

export const tutorials = {
  particles: {
    concept: {
      heading: 'Why can you see mist but look straight through water vapour?',
      paragraphs: [
        'Look at a cold window on a humid morning. The air in front of the glass can be perfectly clear, yet tiny drops grow on the glass. The water was already in the air as individual molecules. When the air near the window cools sufficiently, more of those molecules join the liquid than leave it.',
        'A cloud of tiny liquid droplets scatters visible light in many directions. Water molecules spread through the gas are much harder to see. The white plume above a warm surface is evidence of droplets. A clear patch beside it can contain plenty of water vapour.',
        'Now move the same warm drop into two different rooms. In dry air, few water molecules return to the drop. In very humid air, arrivals are more frequent. At the same temperature the drop can shrink at different rates. This is why a model that uses only the temperature of the surface can miss an important part of the story.',
        'Evaporation takes place at a surface. Boiling involves growing bubbles of vapour within the liquid. A drop can evaporate at room temperature because some molecules already have enough energy to escape from the surface. You can observe a change of phase long before the liquid boils.',
      ],
    },
    method: {
      heading: 'Follow an atom through two different changes',
      paragraphs: [
        'Make a sketch with six oxygen dots and twelve hydrogen dots. Group them in threes, with one oxygen and two hydrogens in each group. Write 6 H₂O underneath. The large number in front counts entire groups. The small number inside a formula belongs to every group.',
        'Move four groups out of the liquid. Write 2 H₂O(l) and 4 H₂O(g). There are still six water molecules, twelve hydrogen atoms and six oxygen atoms. You could reverse the change by moving the same groups back. The only thing your drawing changed was where they were.',
        'For a different thought experiment, imagine all six water molecules rearranged into hydrogen and oxygen gas. Pair up the twelve hydrogen atoms to make six H₂ molecules. Pair up the six oxygen atoms to make three O₂ molecules. The products contain nine molecules in total.',
        'Both changes conserve the number of atoms of each kind. Only the phase change also preserves the number of water molecules. If a program checks just the total atom count, a drawing with thirteen hydrogen atoms and five oxygen atoms would pass. Count each element separately to catch that error.',
      ],
    },
    problem: {
      title: 'Where did the missing water collect?',
      setup:
        'A sealed model chamber contains a warm tray, a cool lid and air. Initially the tray holds 150 water molecules, the air holds 30 and the lid is dry. At the end the tray holds 90 and the air holds 55. All the water remains chemically unchanged.',
      hint: 'Write a separate inventory for each location. Start with the total before trying to reconstruct a sequence of transfers.',
      parts: [
        [
          'How many molecules are on the lid? What would a sensor looking only at the tray report?',
          'There are 180 water molecules initially. The tray and air now account for 90 + 55 = 145. The missing 35 must be on the lid. The tray alone has lost 60. Its reading tells you how much the tray changed, even though the whole chamber lost nothing.',
        ],
        [
          'A camera saw 75 molecules leave the tray. If the only transfers were evaporation from the tray and condensation onto the tray or lid, how many returned to the tray?',
          'The tray would have fallen to 75 if no molecules had returned. It actually ends at 90, so 15 came back. Check the air independently. It gained 75 and lost 15 to the tray and 35 to the lid. Starting at 30 gives 55, as observed.',
        ],
        [
          'Without the camera, could you infer that exactly 75 molecules left? Give a different transfer history consistent with the same final readings.',
          'Sixty could leave the tray, with none returning and 35 condensing on the lid. The air would finish with 30 + 60 − 35 = 55. A pair of still pictures shows a net transfer of 60. Measuring individual events is necessary to recover the number of departures.',
        ],
      ],
    },
  },
  substances: {
    concept: {
      heading: 'What would change if you divided a sample in half?',
      paragraphs: [
        'Imagine cutting a piece of pure copper into two unequal pieces. The smaller piece has less mass. Its atoms still have the same identity as those in the larger one. Now imagine pouring a well-stirred sugar solution into two cups. Each cup has the same composition as the original, even though that composition could have been different in another batch.',
        'A compound has a characteristic composition. Water contains two hydrogen atoms for each oxygen atom. Hydrogen peroxide has two of each. Adding oxygen atoms to a drawing of water changes which substance the drawing represents. Adding more water to an existing solution changes the amounts of the components without changing their identities.',
        'Air is a useful example of a mixture that can look like a single substance. A small parcel contains different gases, principally nitrogen and oxygen. A sample of oxygen alone contains only oxygen atoms, even though they are usually paired in molecules. To classify a sample, ask what kinds of atoms are present and how they are grouped.',
        'Composition can also affect boiling. At a fixed pressure, dissolved salt lowers the tendency of water to escape into the gas. The solution needs a higher temperature to reach that pressure with its vapour. The result depends on what is dissolved and how much. A transparent sample gives you none of that information by itself.',
      ],
    },
    method: {
      heading: 'Two different meanings of ten percent',
      paragraphs: [
        'Suppose a supplier gives a mass percentage and you need a recipe for a numerical model. Ten percent by mass means ten parts of solute in every hundred parts of the whole mixture. For a 250 g batch, multiply 250 g by 0.10 to get 25 g of solute. The remaining 225 g is solvent.',
        'Now imagine a report saying ten grams of solute per hundred grams of solvent. Its denominator is the solvent alone. The mixture weighs 110 g, so the solute fraction is 10 / 110, or about 9.09%. The two descriptions would lead to different batches.',
        'A third label might say 10 g per 100 mL of solution. To turn that into a mass percentage you need the mass of the solution. If 100 mL weighs 108 g, the mass percentage is 100 × 10 / 108, about 9.26%. Volume and mass require a connection through density.',
        'For a data file, keep the numerator, denominator and their units together. A lone value of 10 could describe any of these situations. Rescaling the sample is a useful check. When the amount of every component doubles, every correctly calculated fraction stays fixed.',
      ],
    },
    problem: {
      title: 'Design a blend from two stocks',
      setup:
        'A virtual materials line needs 600 g of a solution containing 12% additive by mass. Two homogeneous stocks contain 5% and 20% of the same additive. Assume that no material enters or leaves during mixing.',
      hint: 'Imagine first filling the entire batch with the weaker stock. Each gram replaced by the stronger stock adds 0.15 g of additive.',
      parts: [
        [
          'How much additive is needed? How much would a batch made entirely from the weaker stock contain?',
          'The target is 600 × 0.12 = 72 g of additive. The weaker stock would give 600 × 0.05 = 30 g. This leaves a shortfall of 42 g. You can close it while keeping the total mass fixed by replacing some of the weaker stock.',
        ],
        [
          'Calculate the mass of each stock and check both inventories.',
          'Each replacement gram contributes 0.20 − 0.05 = 0.15 g of extra additive. Divide 42 g by 0.15 to get 280 g of stronger stock. The remaining 320 g comes from the weaker stock. They contain 56 g and 16 g of additive respectively, giving 72 g in 600 g.',
        ],
        [
          'A technician proposes using equal masses of the two stocks. How far would that miss the target? Could either stock be used to reach 22% by mixing alone?',
          'Equal masses give 300 × 0.05 + 300 × 0.20 = 75 g of additive, or 12.5%. That is 3 g too much. Even if every gram comes from the stronger stock, the fraction reaches only 20%. A 22% target needs a different input or a separation process.',
        ],
      ],
    },
  },
  units: {
    concept: {
      heading: 'What does the prefix attach to?',
      paragraphs: [
        'A ruler marked in millimetres and a drawing in metres describe the same edge with different numbers. Smaller units fit more times along the edge. Before using a calculator, predict which number ought to be larger. This catches a conversion factor turned upside down.',
        'Read a square millimetre as a square whose side is one millimetre. One millimetre is 0.001 metres, so the square covers 0.001 × 0.001 = 0.000001 square metres. In symbols, 1 mm² = 10⁻⁶ m². The exponent acts on the prefix as well as on the base unit.',
        'For a rate, a smaller unit in the denominator has the opposite effect. A needle moving 120 mm in one minute travels 2 mm in one second at constant speed. The length unit stayed fixed. Replacing the minute with a second divided the numerical rate by sixty.',
        'Ratios can carry units even when the numbers look familiar. If a sample has a surface loading of 4 µg/cm², ten square centimetres carry forty micrograms. The unit after the slash tells you what one quoted amount belongs to. Turn that relationship into a multiplication or division by cancelling units.',
      ],
    },
    method: {
      heading: 'Trace a conversion through a data pipeline',
      paragraphs: [
        'Consider a file that gives the thickness of a layer as 0.00000045 m. Move the decimal point seven places to the right to obtain 4.5. Undo that change with a factor of 10⁻⁷. The file entry is therefore 4.5 × 10⁻⁷ m. A calculator may show the same value as 4.5e-7.',
        'A nanometre equals 10⁻⁹ m. Dividing by this length counts how many nanometres fit in the layer. The powers divide by subtracting exponents. Here minus seven minus minus nine equals two, so the answer is 4.5 × 10² nm, or 450 nm.',
        'Check the answer without powers. A micrometre holds a thousand nanometres. The layer is just under half a micrometre, so just under five hundred nanometres makes sense. A result of 0.45 nm would suggest that the program stopped at micrometres and attached the wrong label.',
        'An application can also mix two quantities that share a dimension but use different zero points. A rise of 10 °C equals a rise of 10 K. A temperature of 10 °C equals 283.15 K. Store the distinction between an absolute temperature and a temperature change before applying a conversion.',
      ],
    },
    problem: {
      title: 'The same channel in two files',
      setup:
        'One model describes a rectangular channel by a width of 200 µm, a length of 3 mm and a depth of 50 µm. A second model stores all three dimensions in metres. A pump delivers liquid at a constant 0.6 µL per second. One microlitre occupies one cubic millimetre.',
      hint: 'Choose one length unit for all three sides. Keep the volume and the rate in the same volume unit before finding a time.',
      parts: [
        [
          'Find the channel volume in cubic millimetres and in microlitres.',
          'The dimensions are 0.200 mm, 3 mm and 0.050 mm. The cross section is 0.010 mm². Multiplying by the length gives 0.030 mm³, which is 0.030 µL. The cross section and the volume differ by a length factor.',
        ],
        [
          'What volume should the second file give in cubic metres? How long does it take to deliver one channel volume?',
          'Each millimetre is 0.001 m, so a cubic millimetre is 10⁻⁹ m³. The volume is 3 × 10⁻¹¹ m³. For the time use 0.030 µL divided by 0.6 µL per second. This gives 0.050 s, or 50 milliseconds. It is a volume divided by a volume rate.',
        ],
        [
          'A program reports a fill time of 50 seconds. Find a plausible unit error and design a second check on its output.',
          'Reading 0.6 µL per second as 0.6 nL per second makes the rate a thousand times too small. The volume is 30 nL, which would then take 50 seconds. Test the same input as 600 nL per second and as 0.6 µL per second. The times must agree. Doubling the rate should also halve the time in this model.',
        ],
      ],
    },
  },
  uncertainty: {
    concept: {
      heading: 'Which variations would a repeat measurement reveal?',
      paragraphs: [
        'A display that always reads 10.0 g seems perfectly repeatable. Suppose it rounds to the nearest tenth of a gram. Internal readings of 9.96 g and 10.04 g both appear as 10.0 g. Identical display values can hide variation below the display resolution.',
        'If rounding were the only source of error, a reading of 10.0 g would place the unrounded signal within about 0.05 g of that value. A miscalibrated balance could place the actual mass much farther away. The resolution describes the display. A reference standard helps you evaluate the response of the whole instrument.',
        'Think about what you repeat. Reading the same stationary sample five times checks the stability of the display. Removing and replacing it also tests positioning. Weighing five separately prepared samples adds variation from preparation. Those three experiments answer different questions about the same final number.',
        'Record the readings in order. A series that steadily rises as an instrument warms may have the same range as one that fluctuates around a fixed centre. A plot against time helps you notice drift before you decide whether an average describes the measurement.',
      ],
    },
    method: {
      heading: 'Measure the spread around the mean',
      paragraphs: [
        'Use five readings in grams, 9.98, 9.99, 10.00, 10.01 and 10.02. Their mean is 10.00 g. Subtract it from each reading. The deviations in grams are −0.02, −0.01, 0, +0.01 and +0.02. Adding them gives zero because the mean balances the deviations.',
        'To keep opposite deviations from cancelling, square them. The squares sum to 0.0010 g². For a sample estimate of variance, divide by four. Once you have fitted the mean, the last deviation is fixed by the first four. That leaves four independent deviations for this calculation.',
        'The square root of 0.00025 g² is about 0.0158 g. This sample standard deviation describes the scale of variation in an individual reading. Dividing it by the square root of five gives about 0.0071 g, an estimate of the standard error of the mean under independent, stable repeat measurements.',
        'The distinction matters. Suppose the reference was actually 9.90 g. The same five readings give the same estimated scatter, yet the mean is high by 0.10 g. A small standard error tells you about repeatability of an average. Accuracy still depends on the calibration and the quality of the reference.',
      ],
    },
    problem: {
      title: 'Separate offset, scale and drift',
      setup:
        'A thickness gauge reads 4 nm on a zero reference and 108 nm on a 100 nm reference. Treat the standards as exact for this model. Assume a straight-line response, with reading equal to offset plus gain times thickness. A separate 50 nm standard reads 55 nm.',
      hint: 'Subtract the zero reading from the span reading before calculating the gain. Set the third standard aside until you have derived a correction.',
      parts: [
        [
          'Find the offset and gain. What reading would this calibration predict at 50 nm?',
          'The offset is 4 nm. The reading changes by 104 nm for a change of 100 nm, so the gain is 1.04. At 50 nm the predicted reading is 4 + 1.04 × 50 = 56 nm. The independent check is 1 nm below that prediction.',
        ],
        [
          'A film reads 160 nm. Estimate its thickness and quantify the error from correcting only the offset.',
          'First remove 4 nm, then divide the remaining 156 nm by 1.04. The estimate is 150 nm. Subtracting just the offset would give 156 nm, or 6 nm too high under this model. Substitute 150 nm into the forward equation to recover the original reading.',
        ],
        [
          'The zero reference now reads 7 nm. What would you measure before trusting the estimate?',
          'The zero has moved by 3 nm. Repeat the zero and span readings in alternating order and record their times and temperatures. If both rise by 3 nm the gain remains 1.04. If only the zero rises, the gain changes as well. Recheck the intermediate standard and obtain a reference near 150 nm before relying on extrapolation.',
        ],
      ],
    },
  },
  density: {
    concept: {
      heading: 'What does a balance measure when two layers overlap?',
      paragraphs: [
        'Imagine a chip with a light coating under a dense one. A balance tells you the sum of their masses. If both layers cover the same area, each contributes its density times its thickness to the mass per unit area. There are two thicknesses to find and only one reading.',
        'In a simple model, a 100 nm layer of aluminium and a 50 nm layer of a material twice as dense contribute equally. Either one alone could give the same mass signal. A measurement of the total thickness, or a weighing between the two deposits, would give a second piece of information.',
        'Even one material can have a range of effective densities. Imagine a block of volume 1 cm³ with empty pores occupying a quarter of that volume. If the solid has density 2.70 g/cm³, only 0.75 cm³ contains material. Its mass is 2.025 g, so its density including empty space is 2.025 g/cm³.',
        'The way you define volume matters. Including the pores gives the volume enclosed by the outside of the sample. Excluding them gives the volume of the solid alone. Match the kind of density you use to the volume your calculation needs.',
      ],
    },
    method: {
      heading: 'Estimate thickness from a series of samples',
      paragraphs: [
        'A balance reports mass gains of 145, 280 and 415 µg on three plates with coated areas of 5, 10 and 15 cm². Assume a common thickness and density, with an unknown constant contribution from the holder. Plot the gains vertically against the areas horizontally.',
        'Every increase of 5 cm² adds 135 µg. The slope is 135 / 5 = 27 µg/cm². That slope gives the mass added per unit of coated area. Extending the straight line to zero area leaves 10 µg. A blank plate would help you identify that contribution.',
        'To find the thickness, convert the slope to 0.000027 g/cm² and divide by 2.70 g/cm³. The result is 0.000010 cm, or 100 nm. The grams cancel. Dividing cubic centimetres by square centimetres leaves a length.',
        'Using just the smallest sample gives 145 / 5 = 29 µg/cm². The holder adds a larger fraction of the reading on a smaller plate. Taking a difference between two readings removes a constant contribution. If the contribution changes from plate to plate, the correction needs another model.',
      ],
    },
    problem: {
      title: 'Recover the thickness of a second layer',
      setup:
        'A flat coupon has area 8.00 cm². An aluminium layer of density 2.70 g/cm³ adds 216 µg. After a second, uniform copper layer is added, the total mass gain is 574.4 µg. Use 8.96 g/cm³ for copper and ignore edge coverage.',
      hint: 'Subtract the first gain from the total. Work out the volume of each layer separately before dividing by the common area.',
      parts: [
        [
          'Compute the two volumes in cubic centimetres.',
          'The aluminium contributes 0.000216 g. Dividing by 2.70 g/cm³ gives 0.000080 cm³. The copper contributes 574.4 − 216 = 358.4 µg, or 0.0003584 g. Its volume is 0.0003584 / 8.96 = 0.000040 cm³.',
        ],
        [
          'What is the total thickness in nanometres? How much of it is copper?',
          'The two volumes total 0.000120 cm³. Dividing by 8.00 cm² gives 0.000015 cm, or 150 nm. The copper alone occupies 0.000040 cm³ across the same area, so it is 50 nm thick. The aluminium makes up the other 100 nm.',
        ],
        [
          'If the first weighing were lost, could the final mass alone establish both thicknesses? Give a different pair that fits the reading.',
          'Increasing the aluminium thickness by 10 nm adds 21.6 µg. Removing 21.6 µg of copper reduces its thickness by about 3.01 nm. A pair of about 110 nm and 46.99 nm therefore fits the same final mass. An independent thickness measurement or the intermediate weighing would distinguish the two pairs.',
        ],
      ],
    },
  },
  moles: {
    concept: {
      heading: 'How many atoms fit into a gram?',
      paragraphs: [
        'A gram of aluminium and a gram of copper feel equally heavy. The atoms in the samples have different average masses. With rounded molar masses of 27.0 g/mol for aluminium and 63.5 g/mol for copper, a gram of aluminium contains about 0.0370 mol of atoms. A gram of copper contains about 0.0157 mol.',
        'The ratio of the atom counts is 63.5 / 27.0, about 2.35. The Avogadro constant cancels because it multiplies both mole amounts. A question about relative numbers can often be answered without ever writing the large count.',
        'Now compare equal volumes. One cubic centimetre of aluminium has a mass of about 2.70 g and contains 0.100 mol of atoms. The same volume of copper weighs about 8.96 g and contains about 0.141 mol. The copper sample now contains more atoms. Changing what you hold fixed reverses the conclusion.',
        'Engineers often need the number of sites per unit volume. For a pure uniform solid, divide its density by its molar mass and multiply by the Avogadro constant. The units become atoms per cubic centimetre when density is in grams per cubic centimetre. This connects a bulk measurement to a model of individual atoms.',
      ],
    },
    method: {
      heading: 'Count a compound in three different ways',
      paragraphs: [
        'Consider a sample of calcium chloride, CaCl₂. Use rounded molar masses of 40.08 g/mol for calcium and 35.45 g/mol for chlorine. One formula unit has one calcium ion and two chloride ions. One mole of formula units therefore has mass 40.08 + 2 × 35.45 = 110.98 g.',
        'A sample of 5.549 g contains 5.549 / 110.98 = 0.0500 mol of formula units. In a model where the salt dissolves completely, this supplies 0.0500 mol of calcium ions and 0.1000 mol of chloride ions. Multiply by the formula counts before adding the two amounts.',
        'The total ion amount is 0.1500 mol, corresponding to about 9.03 × 10²² ions. The positive charge counts twice for each calcium ion. The negative charge counts once for each chloride ion. The two charge inventories are equal in magnitude even though the ion counts differ.',
        'Reconstruct the original mass from the components. The calcium contributes 0.0500 × 40.08 = 2.004 g. The chlorine contributes 0.1000 × 35.45 = 3.545 g. Their sum returns 5.549 g. This reverse calculation is an effective check on how you interpreted the subscript.',
      ],
    },
    problem: {
      title: 'Scale a molecular count up to a sample',
      setup:
        'A simulation contains 900 water molecules and 100 carbon dioxide molecules. For this exercise use 18 g/mol for water, 44 g/mol for carbon dioxide and 6.022 × 10²³ entities per mole. A bulk sample has the same molecule ratio and a mass of 20.6 g.',
      hint: 'Imagine replacing each group of 1,000 simulated molecules with one mole of molecules in the same proportions. Count the two species separately.',
      parts: [
        [
          'What is the mass of one mole of this mixture of molecules? What fraction of that mass is carbon dioxide?',
          'One mole of molecules contains 0.900 mol of water and 0.100 mol of carbon dioxide. Their masses are 16.2 g and 4.4 g. The total is 20.6 g. Carbon dioxide contributes 4.4 / 20.6, about 21.4% by mass, even though it accounts for 10% of the molecules.',
        ],
        [
          'Estimate the number of oxygen atoms in the bulk sample. How many hydrogen atoms are there?',
          'The sample contains one mole of molecules. Water supplies 0.900 mol of oxygen atoms and carbon dioxide supplies 0.200 mol. The total is 1.100 mol, about 6.62 × 10²³ oxygen atoms. The water supplies 1.800 mol of hydrogen atoms, about 1.08 × 10²⁴ atoms.',
        ],
        [
          'A program reports three moles of atoms in the sample. Verify that result in two ways and explain what it leaves out.',
          'Both molecules contain three atoms, so one mole of molecules contains three moles of atoms. Counting by element gives 1.800 mol of hydrogen, 1.100 mol of oxygen and 0.100 mol of carbon, also three. The total would be the same for pure water. The element counts reveal the composition.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
