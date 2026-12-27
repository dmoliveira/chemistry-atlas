import { sample } from '../../labs/model.ts'
import { number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const oxygenPotential = (ph: number) => 1.229 - 0.05916 * ph

export const further = {
  galvanic: {
    title: 'Follow the charge through a salt bridge',
    paragraphs: [
      'A meter in the wire records a current of 1 mA. A second meter around an ideal salt bridge would detect the same current magnitude at steady state. In the wire the carriers are electrons. In the bridge, positive and negative ions both contribute.',
      'Imagine a line across the bridge in a zinc–copper cell. Potassium ions move towards the copper half-cell, where reduction removes positive charge. Nitrate ions move towards the zinc half-cell, where oxidation creates positive charge.',
      'Current measures the movement of charge. Reversing the direction of travel and reversing the sign of the charge together preserve the direction of the current. A nitrate ion moving one way contributes just as much as a potassium ion moving the other way at the same speed.',
      'Suppose potassium carries 60% of the current and nitrate carries 40%. The fraction carried by each species is its transport number. While 0.010 mol of electrons pass a point in the wire, 0.006 mol of potassium ions and 0.004 mol of nitrate ions cross the line in opposite directions.',
      'The fractions add to one, so the bridge carries the required charge. The calculation counts net crossings at a particular section. Reaching an electrode also depends on how far the ions travel beyond that section. With a doubly charged carrier you would need half as many ions for its share of the charge.',
    ],
    question: number(
      'In a second bridge, potassium carries 70% of the current and nitrate carries the rest. How many millimoles of potassium cross the section while 5.00 mmol of electrons pass through the wire?',
      3.5,
      'mmol',
      'Each potassium ion carries one positive elementary charge. Its share is 0.70 × 5.00 = 3.50 mmol. Nitrate carries the other 1.50 mmol of charge in the same current direction by moving the opposite way.',
    ),
    hint: 'Multiply the total amount of elementary charges by the fraction carried by potassium. Each potassium ion accounts for one such charge.',
  },
  voltage: {
    title: 'Combine two reductions through their free energies',
    paragraphs: [
      'An ion can gain three electrons on its way to a neutral metal. A table gives the potential for gaining the first electron and another potential for gaining the last two. What potential belongs to the complete reduction?',
      'Consider a hypothetical metal X. The reduction X³⁺ + e⁻ → X²⁺ has a standard potential of 1.00 V. The reduction X²⁺ + 2e⁻ → X has a standard potential of 0.10 V. Both use the same reference electrode and standard conditions.',
      'Write each free energy change as −nFE°, where n counts electrons, F is the Faraday constant and E° is the standard potential. The intermediate X²⁺ cancels when the reactions are added. The free energy changes add because the final state of the first step is the initial state of the second.',
      'The first step contributes −96.5 kJ/mol and the second contributes −19.3 kJ/mol. This gives −115.8 kJ/mol in total. Divide by −3F, using 96,485 C/mol for F and converting kilojoules to joules, to obtain 0.40 V for X³⁺ + 3e⁻ → X.',
      'The two-electron step has twice the weight of the one-electron step. A simple mean would give 0.55 V and predict the wrong energy per mole. As a check, the combined potential must lie between the two potentials when both steps are reductions.',
    ],
    question: number(
      'For another metal the first electron is gained at 0.90 V and the next two at 0.30 V. What is the standard potential for the combined reduction?',
      0.5,
      'V',
      'The weighted sum is 1 × 0.90 + 2 × 0.30 = 1.50. Three electrons are transferred, so the resulting potential is 1.50 / 3 = 0.50 V. It lies closer to 0.30 V because that step accounts for two thirds of the charge.',
    ),
    hint: 'Convert each potential to an energy using its own electron count. Recover the voltage using all three electrons.',
  },
  nernst: {
    title: 'Use pH to predict an oxygen electrode potential',
    paragraphs: [
      'A dissolved oxygen sensor and a pH probe share a sample. Changing the acidity can move the equilibrium potential of an oxygen electrode even when the oxygen pressure stays fixed. The reaction quotient explains the size of the change.',
      'Use the reduction O₂ + 4H⁺ + 4e⁻ → 2H₂O at 298.15 K. Take the oxygen activity and liquid water activity to be one. The standard reduction potential is about 1.229 V relative to the standard hydrogen electrode.',
      'The quotient is one divided by the fourth power of the hydrogen ion activity. Its base-ten logarithm is four times the pH. The four in this expression cancels the four electrons in the denominator of the Nernst correction.',
      'The equilibrium potential is therefore 1.229 V minus 0.05916 V for every unit of pH. Inspect pH 0 and pH 7 on the line. The potential falls from about 1.229 V to 0.815 V. The slope stays constant because pH already measures a logarithm.',
      'This model describes a single half-cell against a fixed reference. A real reading also depends on the reference electrode, gas activity and whether the reaction has reached equilibrium. A slow electrode can take time to approach the line.',
    ],
    chart: {
      x: 'pH',
      y: 'Potential (V)',
      series: [sample('Oxygen reduction', 0, 14, oxygenPotential, 56)],
      mark: [7, oxygenPotential(7)],
    },
    question: number(
      'Under these same conditions pH rises from 5 to 7. What is the signed change in the equilibrium potential in millivolts?',
      -118.32,
      'mV',
      'The increase is two pH units. Multiply by −59.16 mV per unit to get −118.32 mV. The higher pH means a lower activity of the hydrogen ions consumed by the reduction.',
      0.1,
    ),
    hint: 'Read the slope of the line. Subtract the initial potential from the final potential and convert volts to millivolts.',
  },
  faraday: {
    title: 'Turn a charge record into a coating thickness',
    paragraphs: [
      'A surface model predicts how much copper a current trace deposits. A designer needs the thickness of the layer. The same mass spread across two different areas gives two different answers.',
      'In a simulated coating run, 1.00 A flows for 600 s. The total charge is 600 C. A measured current efficiency of 90% means that 540 C produce copper. Other reactions account for the remaining charge.',
      'Each copper ion gains two electrons. Divide the useful charge by twice the Faraday constant, 96,485 C/mol, to find about 0.00280 mol of copper. Multiplying by 63.55 g/mol gives 0.178 g.',
      'At a density of 8.96 g/cm³ this mass occupies about 0.0198 cm³. Spread uniformly over 20.0 cm², the layer is 0.000992 cm thick. There are 10,000 micrometres in a centimetre, so the mean thickness is about 9.92 µm.',
      'The charge record constrains the total volume. A map of the local current density can tell you where the film is thickest. If edges attract more current than the centre, a single thickness measurement at an edge can overestimate the average.',
    ],
    question: number(
      'The same copper mass is deposited uniformly on an area of 40.0 cm². What is the new mean thickness in micrometres?',
      4.96,
      'µm',
      'Volume stays fixed. Dividing 0.0198 cm³ by 40.0 cm² gives about 0.000496 cm, or 4.96 µm. Doubling the area halves the thickness.',
      0.02,
    ),
    hint: 'Set the volume equal to area times thickness for both samples. The two volumes are identical.',
  },
  capacity: {
    title: 'Estimate the loaded voltage of a battery pack',
    paragraphs: [
      'Six identical cells can store the same nominal energy in several different arrangements. A small motor imposes a voltage requirement. Its current draw also affects how much of the open-circuit voltage actually reaches the motor.',
      'Model each cell as an ideal source of 3.60 V in series with an internal resistance of 0.060 Ω. Its capacity is 2.00 Ah. Put three of these cells in series. Each carries the same current, so the string has 10.80 V, 0.180 Ω and 2.00 Ah.',
      'Now place two identical strings in parallel. They share the current equally and have the same voltage across their terminals. The combined capacity doubles to 4.00 Ah and the effective internal resistance halves to 0.090 Ω.',
      'The nominal energy is 10.80 V × 4.00 Ah = 43.2 Wh. At a total current of 2.00 A the internal voltage drop is 2.00 A × 0.090 Ω = 0.180 V. The load receives 10.62 V at this state of charge.',
      'The resistance represents energy lost as heat. Here the loss rate is current squared times resistance, or 0.36 W. Real cells change voltage and resistance with temperature, age and state of charge. Use a discharge trace to estimate runtime across a full cycle.',
    ],
    question: number(
      'In the same idealised pack the motor briefly draws 4.00 A. What terminal voltage does the model predict?',
      10.44,
      'V',
      'The internal drop is 4.00 × 0.090 = 0.36 V. Subtracting it from 10.80 V gives 10.44 V. Each string supplies 2.00 A and loses 2.00 × 0.180 = 0.36 V, which checks the parallel calculation.',
    ),
    hint: 'Use the total pack current with the effective resistance. Subtract the resulting voltage drop from the open-circuit voltage.',
  },
  corrosion: {
    title: 'Estimate how quickly oxygen can reach a surface',
    paragraphs: [
      'A wet metal surface can consume dissolved oxygen as part of a corrosion reaction. If the surface consumes oxygen faster than the water replaces it, the supply sets an upper limit on the oxygen reduction current.',
      'Model the water next to the metal as a stationary layer 0.50 mm thick. Beyond it, the oxygen concentration is 0.25 mol/m³. At the surface, take the concentration to be nearly zero. In steady state a straight concentration profile connects the two values.',
      'Use a diffusion coefficient of 2.0 × 10⁻⁹ m²/s. Multiply by the concentration difference and divide by the distance of 0.00050 m. The result is a flux of 1.0 × 10⁻⁶ mol/(m²·s) towards the surface.',
      'Across 20 cm², or 0.0020 m², that flux delivers 2.0 × 10⁻⁹ mol of oxygen per second. A four-electron reduction uses four times that amount of electrons per second. Multiplying by 96,485 C/mol gives a limiting current of about 0.772 mA.',
      'Stirring can thin the stationary layer and speed up the supply. A protective film can introduce a second barrier. The estimate describes one cathodic reaction. A corrosion rate also depends on the available oxidation reactions and the potential at which the currents balance.',
    ],
    question: number(
      'The layer thickens to 1.00 mm with the same area and concentrations. What limiting current does the model predict in milliamperes?',
      0.386,
      'mA',
      'The concentration difference now spans twice the distance, so the gradient and flux halve. The limiting current falls from about 0.772 mA to 0.386 mA.',
      0.002,
    ),
    hint: 'At fixed concentrations, flux is inversely proportional to the thickness. The current is proportional to flux.',
  },
} satisfies Record<string, FurtherStudy>
