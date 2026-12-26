/** Plain-language equivalents for the compact rule in every lesson.
 * Shared by the visual reader and the device voice. */
export const inWords: Record<string, string> = {
  particles:
    'Liquid water becomes water vapour. The letter in parentheses changes because the phase changes. Each molecule still contains two hydrogen atoms and one oxygen atom.',
  substances:
    'Divide the mass of the component you care about by the mass of the whole sample, in the same units. Multiply the fraction by one hundred to express it as a percentage.',
  units:
    'One micrometre is one millionth of a metre, or one thousand nanometres. A millilitre occupies the same volume as a cube one centimetre on each side.',
  uncertainty:
    'Average the readings, then subtract the trusted reference value. A positive difference means the instrument reads high at this point.',
  density:
    'Divide mass by volume to get density. For a uniform film, divide the added mass by density to find volume, then divide that volume by the coated area to find thickness.',
  moles:
    'Divide sample mass by molar mass to get the amount in moles. Multiply that amount by the Avogadro constant to count the specified particles.',

  identity:
    'Add protons and neutrons for the mass number. Subtract electrons from protons to get the net charge in elementary charge units.',
  isotopes:
    'Multiply each isotope mass by the fraction of atoms of that isotope, then add the products. The fractions must add to one.',
  photons:
    'Multiply frequency by the Planck constant to get photon energy. Equivalently, divide the product of the Planck constant and the speed of light by the vacuum wavelength.',
  orbitals:
    'Each orbital holds at most two electrons. The s, p, d and f subshells have one, three, five and seven orbitals, respectively. Their capacities are two, six, ten and fourteen electrons.',
  configuration:
    'Neutral silicon has fourteen electrons. Ten fill the same inner orbitals as neon. Two occupy the three s subshell and two occupy the three p subshell.',
  periodicity:
    'First ionisation removes one electron from a neutral, isolated gaseous atom. The remaining ion has one positive elementary charge.',

  'bond-types':
    'The positive and negative charges in a neutral formula unit must balance. Multiply each charge by the number of ions of that type, then check that the sum is zero.',
  lewis:
    'A single bond line represents a pair of shared electrons. A double bond represents two such pairs. Include unshared pairs when checking the electron count.',
  'formal-charge':
    'Start with the valence electron count of the free atom. Subtract every nonbonding electron on that atom and one electron for each bond line attached to it.',
  geometry:
    'In the ideal arrangements, two electron regions lie opposite each other, three spread out in a plane, and four point to the corners of a tetrahedron. The respective angles are 180, 120 and about 109.5 degrees.',
  polarity:
    'Add dipoles as arrows, taking account of their directions. Two arrows of equal length pointing in opposite directions cancel exactly.',
  attraction:
    'At the boiling temperature, the equilibrium vapour pressure of the liquid equals the surrounding pressure. Changing the surrounding pressure changes the boiling temperature.',

  formulas:
    'For each occurrence of an element, multiply its subscript by any enclosing group multiplier and the coefficient in front of the formula. An omitted number means one. Add repeated occurrences.',
  balancing:
    'Count every element on both sides. Adjust the numbers in front of the formulas until each element has the same count on both sides, keeping the formulas intact.',
  ratios:
    'Use the balanced equation. Multiply moles of reactant consumed by the product coefficient and divide by the reactant coefficient to obtain moles of product.',
  limiting:
    'For each reactant, divide the available amount in moles by its positive coefficient. The smallest result sets the maximum reaction extent.',
  yield:
    'Divide the mass of pure product recovered by the theoretical mass of product. Multiply the result by one hundred for percentage yield.',
  redox:
    'A zinc atom loses two electrons to become a zinc ion with charge plus two. A copper ion with charge plus two gains two electrons to become neutral copper.',

  pressure:
    'Pressure is perpendicular force per unit area. One pascal is one newton per square metre. For a fixed amount of ideal gas at constant temperature, absolute pressure times volume stays constant.',
  'ideal-gas':
    'Absolute pressure times volume equals the amount in moles times the gas constant times absolute temperature. With pressure in kilopascals and volume in litres, use 8.314 for the gas constant and kelvin for temperature.',
  partial:
    'Divide the moles of one gas by the total moles of gas. In an ideal mixture, multiply that mole fraction by the total pressure to find the partial pressure.',
  molarity:
    'Divide moles of solute by litres of final solution. The same numerical concentration can be expressed in millimoles per millilitre.',
  dilution:
    'With no loss or reaction, the amount of solute stays constant. Initial concentration times initial volume equals final concentration times final volume.',
  solubility:
    'In the complete dissociation model, each formula unit of calcium chloride gives one calcium ion and two chloride ions. There are twice as many chloride ions as calcium ions.',

  heat: 'For a single phase with constant specific heat, multiply mass by specific heat capacity and by the final temperature minus the initial temperature.',
  'first-law':
    'Add the heat entering the system to the work done on it. At constant external pressure, expansion work on the system is minus pressure times the volume change. One kilopascal litre equals one joule.',
  enthalpy:
    'Enthalpy is internal energy plus pressure times volume. To find an overall enthalpy change, add the changes along successive steps. Reversing a step reverses its sign.',
  entropy:
    'For equally probable microstates, multiply the natural logarithm of their count by the Boltzmann constant. For a change in entropy, divide the final count by the initial count before taking the logarithm.',
  gibbs:
    'At fixed temperature, subtract absolute temperature times the entropy change from the enthalpy change. Put both energy terms in matching units before subtracting.',
  'phase-energy':
    'Multiply the mass changing phase by the specific latent heat. Add the heat for each warming, cooling and phase change step, using consistent signs.',

  rates:
    'If two units of reactant A form one unit of product B at fixed volume, B appears half as fast as A disappears. Divide the increase in B concentration by elapsed time.',
  orders:
    'Multiply the rate constant by each reactant concentration raised to its measured order. Changing only one concentration by a factor changes the rate by that factor raised to its order.',
  halflife:
    'For first-order decay, multiply the initial amount by the exponential of minus the rate constant times elapsed time. The half-life is the natural logarithm of two divided by the rate constant.',
  activation:
    'The Arrhenius rate constant is the prefactor times an exponential. Its exponent is minus activation energy divided by the product of the gas constant and absolute temperature.',
  equilibrium:
    'When one A forms two B, square the activity of B and divide by the activity of A. If this reaction quotient is below the equilibrium constant, the net reaction favours products.',
  shifts:
    'At a fixed temperature the equilibrium constant for a given reaction stays the same. Changing composition or volume may change the reaction quotient, so the system can shift.',

  protons:
    'An acid transfers a proton to water. The products are hydronium and the conjugate base left behind by the acid.',
  ph: 'Take the base-ten logarithm of hydrogen ion activity and reverse its sign to get pH. A drop of one pH unit means ten times the activity.',
  strength:
    'For a weak monoprotic acid, multiply its acid constant by its initial concentration using molar numerical values. Take the square root to estimate the hydronium concentration. This assumes little dissociation and negligible contribution from water.',
  buffer:
    'In a buffer, divide the conjugate base concentration by the acid concentration. Add the base-ten logarithm of that ratio to the acid’s p K a to estimate pH.',
  titration:
    'At equivalence in a one-to-one neutralisation, the moles of acid and base match. Multiply each concentration by its corresponding volume and set the two products equal.',
  'solubility-product':
    'When a salt releases one metal ion and two anions, its solubility product equals the metal ion activity times the square of the anion activity at equilibrium with the solid.',

  galvanic:
    'In the zinc and copper cell, zinc metal becomes dissolved zinc ions while dissolved copper ions become copper metal. Two electrons travel through the wire for each zinc atom oxidised.',
  voltage:
    'Subtract the standard reduction potential at the anode from the one at the cathode. Multiply this voltage by minus the moles of electrons per mole of reaction and the Faraday constant for the standard molar Gibbs energy change.',
  nernst:
    'At 298.15 kelvin, start with the standard cell voltage. Subtract 0.05916 volts times the base-ten logarithm of the reaction quotient divided by the number of electrons transferred in the balanced reaction.',
  faraday:
    'The area under a current versus time graph gives charge. For deposited mass, multiply that charge by current efficiency and molar mass, then divide by the product of the charge number and the Faraday constant.',
  capacity:
    'Multiplying mean voltage by capacity in ampere hours gives an estimate of energy in watt hours. Divide the usable energy by mean load power in watts to estimate hours of operation.',
  corrosion:
    'At an anodic site, a neutral iron atom can lose two electrons and enter solution as an iron ion with charge plus two. A reduction reaction consumes those electrons elsewhere.',

  skeleton:
    'For an acyclic alkane, double the number of carbon atoms and add two to get the number of hydrogen atoms in one molecule.',
  groups:
    'An alcohol has a hydroxyl group attached to a saturated carbon. An ether has an oxygen joining two carbon groups. A carboxylic acid has a carbon double bonded to oxygen and single bonded to a hydroxyl group.',
  isomers:
    'First compare the counts of every element. If they match, compare which atoms are connected. If the connections match too, the arrangement in space may still differ.',
  chains:
    'Ignoring the end groups, multiply the number of repeat units in a chain by the molar mass of one repeat unit to estimate the chain molar mass.',
  averages:
    'For the number average, multiply each chain molar mass by how many chains have it and divide the sum by the total chain count. For the mass average, multiply each value by its mass fraction and add the results.',
  'polymer-state':
    'Compare the operating temperature with the glass transition range measured on a relevant time scale. A polymer can respond differently to a short impact and a long sustained load.',

  'unit-cell':
    'In a cubic cell, count an eighth of each corner atom, a quarter of each edge atom, half of each face atom and all of each interior atom. Add the contributions.',
  'crystal-density':
    'For a cubic elemental crystal, multiply the atom count per cell by molar mass and divide by the Avogadro constant to get the mass of one cell. Divide that mass by the cube of its edge length.',
  diffraction:
    'Multiply diffraction order by wavelength. This equals twice the spacing between planes times the sine of the angle between the beam and those planes. An instrument reporting twice that angle requires halving the reading.',
  defects:
    'Multiply the total number of sites by the fraction that have the specified defect to estimate the defect count. Convert a percentage to a fraction first.',
  bands:
    'For the photon energy threshold, divide 1,240 electron volt nanometres by the band gap in electron volts. The result is the longest vacuum wavelength in nanometres with that energy or more.',
  doping:
    'Multiply each carrier concentration by its mobility. Add the electron and hole contributions, then multiply by the magnitude of the elementary charge to get conductivity.',

  spectra:
    'Divide the speed of light in metres per second by the vacuum wavelength in metres to get frequency in hertz. Convert nanometres to metres first.',
  transmission:
    'Divide transmitted intensity by the reference intensity to obtain fractional transmittance. Absorbance is the negative base-ten logarithm of this fraction.',
  beer: 'Multiply the molar absorptivity by the optical path length and molar concentration. With consistent units the product is a dimensionless absorbance.',
  calibration:
    'A straight-line calibration predicts signal as slope times concentration plus intercept. To recover an unknown concentration, subtract the intercept from the signal and divide by the nonzero slope.',
  vibration:
    'Multiply the two masses and divide by their sum to get the reduced mass. Divide the force constant by the reduced mass, take the square root and divide by two times pi to estimate frequency.',
  noise:
    'For independent readings of similar precision, divide the sample standard deviation by the square root of the number of readings to estimate the standard error of their mean.',

  waves:
    'Divide the Planck constant by the magnitude of a particle’s momentum to get its de Broglie wavelength. Doubling the momentum halves this wavelength.',
  probability:
    'The area under the probability density over all space must be one. On a fine one-dimensional grid, sum the squared magnitudes of the amplitudes times the grid spacing over the region of interest.',
  box: 'In a one-dimensional infinite box, the wave has a whole number of half wavelengths across the width. Energy equals the square of that number times the squared Planck constant, divided by eight times the mass times the squared width.',
  eigen:
    'To approximate the negative second derivative on a uniform grid, double the central value, subtract both neighbouring values and divide the result by the square of the grid spacing.',
  mo: 'Count electrons in bonding orbitals, subtract electrons in antibonding orbitals and divide by two. The result is the bond order in this molecular orbital model.',
  basis:
    'For the same variational ground-state problem, enlarging the space of possible trial functions while preserving the old ones can lower the best energy or leave it unchanged.',

  potential:
    'For a Lennard–Jones pair, divide the size parameter by the separation. Raise this ratio to the twelfth power and subtract its sixth power. Multiply the difference by four times the well depth.',
  forces:
    'Estimate the slope by subtracting the potential energy one step to the left from the potential energy one step to the right and dividing by twice the step size. Reverse its sign for the force.',
  verlet:
    'Update velocity for half a time step with the old acceleration. Move the position for a full step using that velocity. Recalculate acceleration at the new position and finish the other half of the velocity step.',
  'periodic-box':
    'Divide the displacement by the box length and round to the nearest integer. Subtract that many box lengths from the original displacement to obtain a nearest periodic image.',
  neighbours:
    'Compare twice the largest distance travelled by any particle since the last list update with the extra thickness of the neighbour shell. Rebuild when that doubled distance reaches the thickness.',
  trajectory:
    'For nearly independent blocks of equal length, divide the standard deviation of the block means by the square root of the number of blocks. This estimates the uncertainty of the overall mean.',

  walk: 'In one dimension, mean-square displacement equals twice the diffusion coefficient times elapsed time. For independent equal steps in either direction with equal probabilities, divide squared step length by twice the step time to get the diffusion coefficient.',
  flux: 'Multiply the concentration gradient by minus the diffusion coefficient to get diffusive flux. For uniform normal flux, multiply by the area to obtain the amount crossing per unit time.',
  'diffusion-grid':
    'Multiply the diffusion coefficient by the time step and divide by squared grid spacing to get the grid ratio. Each neighbour gets this weight. The centre gets one minus twice the ratio.',
  surface:
    'A cube has six square faces. Divide their combined area by the cube volume and the result simplifies to six divided by the edge length.',
  adsorption:
    'In a Langmuir model, multiply the binding constant by the concentration. Divide this product by one plus the product to get fractional coverage. Half coverage occurs at the reciprocal of the binding constant.',
  membranes:
    'For each layer, divide thickness by diffusivity. Add these resistances and divide the left concentration minus the right concentration by that sum to get steady flux in this model.',

  schema:
    'A number alone cannot identify a measurement. Keep the substance, units, method and measurement conditions together so that comparisons have a clear meaning.',
  features:
    'Count the active fingerprint bits shared by both structures. Divide by the number of distinct bits active in at least one of them. This similarity requires a nonempty union.',
  split:
    'For a group holdout, compare the group identifiers in training with the ones in testing. No identifier should appear in both collections.',
  baseline:
    'Centre both variables by subtracting their respective means. Divide the sum of paired products by the sum of squared centred inputs for the slope. Subtract slope times mean input from mean output for the intercept.',
  metrics:
    'For mean absolute error, average the magnitudes of the errors. For root mean square error, square the errors, take their mean and then take the square root.',
  domain:
    'Divide the number of accepted predictions by the total number of eligible examples to get coverage. Report it alongside the error measured on accepted predictions.',
}
