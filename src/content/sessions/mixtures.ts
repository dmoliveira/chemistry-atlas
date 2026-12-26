import { number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  pressure: {
    goal: 'Convert between gauge and absolute pressure and predict the effect of a volume change on a sensor reading.',
    heading: 'What pushes on the piston?',
    explanation: [
      'A single collision gives the wall a small impulse, a change in momentum. Over a short interval an enormous number of collisions build up a measurable force. If the same force is distributed across a larger area, each square metre receives less force and the pressure is lower.',
      'For a movable piston, gas on one side and air on the other both push. The net force depends on the difference between the two pressures. A gauge that compares them reads zero when those pressures match. Molecules still strike both sides of the piston at that point.',
      'An absolute pressure scale uses a vacuum as its zero. This scale matters for a gas calculation because pressure reflects how often particles collide with a wall and how much momentum they exchange. At fixed temperature and amount, reducing the volume to half doubles the number of particles per unit volume. The ideal pressure doubles.',
      'A piston can also warm the gas during compression. The inverse volume rule assumes the gas returns to its original temperature. A fast compression can therefore produce a different pressure from a slow compression to the same position.',
    ],
    comparison: {
      title: 'One gas, two sensor readings',
      setup:
        'A rigidly sealed piston assembly begins at 100 kPa absolute with a room pressure of 100 kPa. Hold the amount and temperature fixed while changing the piston position.',
      columns: ['Volume', 'Absolute pressure', 'Gauge reading'],
      rows: [
        ['8 L', '100 kPa', '0 kPa'],
        ['4 L', '200 kPa', '100 kPa'],
        ['2 L', '400 kPa', '300 kPa'],
      ],
      conclusion:
        'Each halving doubles the absolute pressure. The gauge reading increases from 100 to 300 kPa in the last step. If you doubled the gauge reading instead, you would underpredict the final pressure by 100 kPa.',
    },
    experiment: {
      prompt:
        'In the gas piston, keep one mole at 300 K. Compare 20 L, 10 L and 5 L. Record each pressure and the pressure–volume product. Which quantity survives all three changes?',
      expected:
        'The pressures are about 124.7, 249.4 and 498.8 kPa. Their products with the corresponding volumes all give about 2,494 joules. One kilopascal litre equals one joule.',
    },
    investigation: {
      title: 'A piston at a different altitude',
      brief:
        'A chamber at a site with atmospheric pressure 85 kPa contains gas at a gauge pressure of 35 kPa. The piston then reduces the volume from 6 L to 4 L. Assume an ideal gas at constant temperature with no leaks.',
      steps: [
        {
          q: number(
            'What is the initial absolute pressure?',
            120,
            'kPa',
            'The absolute pressure is 85 + 35 = 120 kPa.',
            0.01,
          ),
          hint: 'The gauge reads the excess over the local atmosphere. Add the local reference pressure.',
        },
        {
          q: number(
            'What should the gauge read after compression at the same site?',
            95,
            'kPa',
            'The final absolute pressure is 120 × 6 / 4 = 180 kPa. Subtract 85 to obtain 95 kPa.',
            0.01,
          ),
          hint: 'Multiply the initial absolute pressure by the old-to-new volume ratio. Convert the result back to a gauge reading.',
        },
      ],
      reflection:
        'A report lists 180 kPa without a pressure reference. How large an error could this produce when calculating force on a piston of area 0.01 m²?',
      answer:
        'The actual net force is 95,000 pascals times 0.01 square metres, or 950 newtons. Treating 180 kPa as a gauge reading gives 1,800 newtons. The difference of 850 newtons is the force due to atmospheric pressure on the other face.',
    },
  },
  'ideal-gas': {
    goal: 'Use a pressure, volume and temperature record to infer the amount of gas and test a possible leak.',
    heading: 'How do three observations give one inventory?',
    explanation: [
      'The ideal gas law connects measurements of the same state. A pressure at one time and a temperature recorded after the chamber has cooled can describe two different states. Synchronise the readings and check that the volume refers to the space occupied by the gas.',
      'The product of pressure and volume has units of energy. With pressure in kilopascals and volume in litres the product comes out in joules. The gas constant converts the temperature of one mole into an energy scale. Dividing the pressure–volume product by that scale returns an amount in moles.',
      'When the amount and volume stay fixed, pressure increases in proportion to absolute temperature. Raising a sample from 20 to 40 degrees Celsius gives a temperature ratio of about 1.068. A claim that pressure doubles in this change uses the wrong zero for temperature.',
      'Test the approximation before using it to diagnose a device. Strong attractions can lower pressure relative to the ideal prediction. At high density, the space taken up by molecules can become important. If the chamber contains a liquid that can evaporate, the amount in the gas phase can change even when nothing escapes.',
    ],
    comparison: {
      title: 'Two histories for the same pressure drop',
      setup:
        'An ideal gas occupies 10 L. It begins at 300 K and 150 kPa. Two records end at 135 kPa. The temperature histories differ.',
      columns: ['Measure', 'Cooling only', 'Loss at fixed temperature'],
      rows: [
        ['Final temperature', '270 K', '300 K'],
        ['Final pressure ratio', '135 / 150 = 0.90', '135 / 150 = 0.90'],
        ['Final amount fraction', '0.90 / 0.90 = 1', '0.90 / 1 = 0.90'],
      ],
      conclusion:
        'At fixed volume the amount ratio equals the pressure ratio divided by the temperature ratio. Only the second record indicates a loss of gas from the chamber. Both give exactly the same pressure change.',
    },
    experiment: {
      prompt:
        'Set the gas piston to 10 L and one mole. Compare 250 K with 500 K. Then keep 500 K and increase the volume to 20 L. Predict when the original pressure returns.',
      expected:
        'The initial pressure is about 207.9 kPa. Doubling the temperature doubles the pressure. Doubling the volume as well returns it to about 207.9 kPa. Equal pressure can describe different temperatures and volumes.',
    },
    investigation: {
      title: 'Audit a sealed instrument',
      brief:
        'An instrument holds dry gas in a rigid chamber of volume 8.314 L. It reports 120 kPa at 300 K, followed by 114 kPa at 285 K. Both pressures are absolute. Use the rounded gas constant 8.314 kPa·L/(mol·K).',
      steps: [
        {
          q: number(
            'How many moles of gas are present at the first reading?',
            0.4,
            'mol',
            'The volume and gas constant have the same numerical value in these units. Dividing 120 by 300 gives 0.400 mol.',
            0.0001,
          ),
          hint: 'Divide pressure times volume by the gas constant times the absolute temperature.',
        },
        {
          q: number(
            'How many moles are present at the second reading under the same model?',
            0.4,
            'mol',
            'The second estimate is 114 divided by 285, again 0.400 mol. The pressure decline is consistent with cooling.',
            0.0001,
          ),
          hint: 'Use the new pressure and temperature together. The chamber volume stays fixed.',
        },
      ],
      reflection:
        'Suppose the final temperature were 300 K instead. How much gas would the model say was lost? Give another possible source of the discrepancy.',
      answer:
        'At 300 K the inferred amount would be 0.380 mol, a loss of 0.020 mol or 5%. A temperature probe that reads too high would also make the inferred amount too low. Check the temperatures, pressure calibration and gas model before assigning the discrepancy to a leak.',
    },
  },
  partial: {
    goal: 'Calculate component pressures and distinguish adding another gas from compressing a mixture.',
    heading: 'Which part of the pressure belongs to one gas?',
    explanation: [
      'Imagine a gas mixture in a rigid container. Label the molecules by species. Each group strikes the walls, and their total momentum transfer sets the pressure. In the ideal model you can compute the pressure from each group as if that group occupied the full container by itself at the same temperature.',
      'The partial pressure of a component is proportional to its amount. Dividing its expression by the total pressure cancels the common temperature, volume and gas constant. What remains is its fraction of the total amount. This is the mole fraction, which can differ substantially from the mass fraction.',
      'Adding an inert gas at fixed volume and temperature raises total pressure without changing the partial pressure of a component whose amount stays fixed. Its mole fraction falls because the total amount increases. If the container expands to keep pressure fixed instead, that component’s partial pressure falls.',
      'A measurement made over water can include water vapour. Subtract its partial pressure before estimating the dry gas amount. Use a vapour pressure appropriate to the actual temperature and check whether the gas is saturated with water vapour.',
    ],
    comparison: {
      title: 'Add gas or compress it?',
      setup:
        'A sample begins with partial pressures of 20 kPa for A and 80 kPa for B. Compare adding more B at fixed volume with halving the volume at fixed composition. Keep the temperature constant.',
      columns: ['Pressure', 'Add enough B for 200 kPa total', 'Halve the volume'],
      rows: [
        ['A', '20 kPa', '40 kPa'],
        ['B', '180 kPa', '160 kPa'],
        ['Total', '200 kPa', '200 kPa'],
      ],
      conclusion:
        'Both operations produce the same total pressure. The fraction of A is one tenth after adding B and one fifth after compression. A device sensitive only to A can respond differently to these two mixtures.',
    },
    experiment: {
      prompt:
        'Set the gas piston to 20 L and 300 K. Treat 0.5 mol as gas A alone, then 1.5 mol as gas B alone. Add the pressures and compare with a run at 2 mol.',
      expected:
        'The separate pressures are about 62.4 and 187.1 kPa. Their sum agrees with the two-mole reading of about 249.4 kPa. The model uses one ideal gas at a time, so these repeated runs are a numerical check on additivity.',
    },
    investigation: {
      title: 'A humidity correction',
      brief:
        'A wet gas sample has a total pressure of 101.0 kPa. Water vapour contributes 3.0 kPa. An analyser reports that oxygen makes up 20% of the dry gas by amount. Assume all gases behave ideally.',
      steps: [
        {
          q: number(
            'What is the partial pressure of the dry gas mixture?',
            98,
            'kPa',
            'The dry mixture contributes 101.0 − 3.0 = 98.0 kPa.',
            0.01,
          ),
          hint: 'Remove only the contribution from water vapour.',
        },
        {
          q: number(
            'What partial pressure belongs to oxygen in the wet sample?',
            19.6,
            'kPa',
            'Oxygen supplies one fifth of the dry pressure. Multiplying 98.0 by 0.20 gives 19.6 kPa.',
            0.01,
          ),
          hint: 'The reported fraction uses the dry mixture as its denominator.',
        },
      ],
      reflection:
        'What mistake would produce an oxygen reading of 20.2 kPa? Estimate its effect on the inferred oxygen amount.',
      answer:
        'Multiplying the dry fraction by the wet pressure gives 20.2 kPa. At fixed volume and temperature, the amount error has the same fractional size as the pressure error. The estimate is high by 0.6 divided by 19.6, or about 3.1%.',
    },
  },
  molarity: {
    goal: 'Convert between mass, amount and concentration, and choose the volume that belongs in the denominator.',
    heading: 'Which volume should you divide by?',
    explanation: [
      'A concentration describes an amount of a specified solute in a specified volume of solution. Start by writing the species beside the number. A value of 0.50 mol/L of glucose tells you nothing about the amount of a second solute in the same container.',
      'Dissolving a solid can change the volume. If the initial water volume is 95 mL and the final solution volume is 100 mL, the latter is the volume to use. Taking a small representative sample preserves the concentration because both the solute amount and the volume shrink by the same factor.',
      'Convert mass to amount before calculating molarity. A gram of a heavy molecule represents fewer molecules than a gram of a lighter one. Two samples can have identical mass concentrations and different molarities. For a reaction involving individual molecules, the amount concentration makes the comparison meaningful.',
      'The prefix milli means one thousandth. A millimolar solution holds one millimole per litre. One millilitre is a thousandth of a litre, so a millilitre of that solution holds one micromole. These conversions make a useful test for software that accepts both millilitres and litres.',
    ],
    comparison: {
      title: 'A small sample from a large bottle',
      setup:
        'A well-mixed solution contains 0.20 mol of a solute in 500 mL. Take a 25 mL portion and compare its inventory with that of the original bottle.',
      columns: ['Quantity', 'Original', 'Portion'],
      rows: [
        ['Volume', '500 mL', '25 mL'],
        ['Amount', '200 mmol', '10 mmol'],
        ['Concentration', '0.40 M', '0.40 M'],
      ],
      conclusion:
        'The portion has one twentieth of the original amount and one twentieth of the volume. It has the same molarity. The remaining 475 mL contains 190 mmol. Add the two inventories to check the withdrawal.',
    },
    experiment: {
      prompt:
        'In the dilution bench set stock concentration to 200 mM, stock volume to 10 mL and final volume to 100 mL. Compare this with 5 mL of the same stock diluted to 50 mL.',
      expected:
        'The two final concentrations are 20 mM. The first solution contains 2 mmol and the second contains 1 mmol. A concentration report needs a volume before it can tell you the inventory.',
    },
    investigation: {
      title: 'A calibration sample in a small vial',
      brief:
        'A stock contains 1.80 g of a solute with molar mass 180 g/mol. The final solution volume is 250 mL. The sample is uniform and no solute reacts or escapes.',
      steps: [
        {
          q: number(
            'What is the amount concentration of the stock in millimoles per litre?',
            40,
            'mM',
            'The sample contains 0.010 mol, or 10 mmol. Dividing by 0.250 L gives 40 mmol/L.',
            0.01,
          ),
          hint: 'Convert the mass to moles, then to millimoles. Divide by the final volume in litres.',
        },
        {
          q: number(
            'How many millimoles of solute are in a 15 mL portion?',
            0.6,
            'mmol',
            'The volume is 0.015 L. Multiplying by 40 mmol/L gives 0.600 mmol.',
            0.001,
          ),
          hint: 'Convert the portion to litres and multiply by the stock concentration.',
        },
      ],
      reflection:
        'A colleague divides by the mass of solvent to report a concentration. What is different about that result, and can you recover it from the stated data?',
      answer:
        'Amount per kilogram of solvent is molality. This calculation needs the solvent mass. The final solution volume and the solute mass do not establish it. With the solution density you could find total mass and subtract the solute mass in this two-component example.',
    },
  },
  dilution: {
    goal: 'Design a dilution, predict the effect of a transfer error and track a sample through two stages.',
    heading: 'When is the amount actually conserved?',
    explanation: [
      'A transfer takes a portion of stock into a new container. The amount in that portion is its concentration multiplied by its volume. Adding pure solvent increases the volume without adding any of the solute. The same amount must appear on both sides of the dilution equation.',
      'The final volume includes the transferred stock. If you transfer 5 mL and bring the solution to 50 mL, the dilution factor is ten. Adding 50 mL of solvent to the 5 mL portion would give about 55 mL if the volumes are additive. That would make the concentration lower than intended.',
      'In a serial dilution, mix each stage before withdrawing the next portion. The second container receives only a fraction of the first container’s inventory. The concentration factors multiply. A tenfold dilution followed by a fivefold dilution gives one fiftieth of the original concentration.',
      'A transfer error can affect every later stage. If a stock transfer is 2% too large and the final volume is correct, its concentration is also 2% too high. All subsequent exact dilutions preserve that relative error. Multiple downstream samples can agree with one another and still share a common bias.',
    ],
    comparison: {
      title: 'One target, two routes',
      setup:
        'A virtual instrument needs 2 mM from a 100 mM stock. Compare a single dilution with a serial procedure. All final volumes are defined by the solution after mixing.',
      columns: ['Step', 'Direct route', 'Serial route'],
      rows: [
        ['First transfer', '2 mL to 100 mL', '10 mL to 100 mL'],
        ['First concentration', '2 mM', '10 mM'],
        ['Second transfer', 'None', '10 mL to 50 mL'],
      ],
      conclusion:
        'Both routes reach 2 mM. The direct route uses less stock. The serial route avoids a two-millilitre transfer but adds a second opportunity for error. Which route is better depends on transfer precision and how much solution is needed.',
    },
    experiment: {
      prompt:
        'Set 100 mM stock and a 10 mL transfer. Find the final volume that gives 20 mM. Keep the stock and transfer unchanged, then find the final volume for 5 mM.',
      expected:
        'The two volumes are 50 and 200 mL. Both contain 1 mmol. Reducing concentration by a factor of four requires four times the final volume.',
    },
    investigation: {
      title: 'Trace a dilution error',
      brief:
        'A student starts with 300 mM stock. The first transfer is 4 mL to a final volume of 60 mL. A second transfer takes 5 mL of that well-mixed solution to a final volume of 100 mL.',
      steps: [
        {
          q: number(
            'What is the concentration after the first dilution?',
            20,
            'mM',
            'The first dilution factor is 60 / 4 = 15. The concentration is 300 / 15 = 20 mM.',
            0.01,
          ),
          hint: 'Divide the stock concentration by the first volume ratio.',
        },
        {
          q: number(
            'What is the final concentration after both steps?',
            1,
            'mM',
            'The second factor is 100 / 5 = 20. The two factors multiply to 300, giving 1 mM.',
            0.001,
          ),
          hint: 'The second stock is the first solution. Apply its factor to the intermediate concentration.',
        },
      ],
      reflection:
        'The first transfer was actually 4.2 mL. All other volumes are correct. Estimate the final concentration and explain how to locate the error.',
      answer:
        'The initial transfer was 5% above the intended volume. The first concentration becomes 21 mM and the second becomes 1.05 mM. Compare a retained sample from the first stage with an independently prepared reference. A second exact dilution of the same faulty intermediate will repeat the bias.',
    },
  },
  solubility: {
    goal: 'Distinguish the amount that dissolves from the number of mobile ions and use charge balance to inspect a solution.',
    heading: 'Why can two clear solutions conduct differently?',
    explanation: [
      'Solubility sets a limit on how much material can be present in a solution at equilibrium under specified conditions. A sample below that limit can accept more solute. At the limit, adding solid may increase the amount on the bottom without increasing the dissolved concentration.',
      'A solute that dissolves as neutral molecules can contribute very little to electrical conduction. A salt can instead supply charged ions. An electrolyte is a substance that gives mobile ions in solution. The fraction that forms ions and the ease with which they move both affect the electrical response.',
      'Water molecules orient around ions. Their oxygen ends are drawn towards positive ions and their hydrogen ends towards negative ones. These interactions help stabilise ions separated from the crystal. Dissolution also requires overcoming attractions in the crystal, so one cannot predict solubility by counting charges alone.',
      'For a dilute solution model, count each ion separately. Multiplying its amount by its signed charge gives its contribution to the charge balance. A neutral bulk solution has equal positive and negative charge totals. That condition can hold even when the two ion counts differ.',
    ],
    comparison: {
      title: 'Two salts at equal formula concentration',
      setup:
        'Use ideal complete dissociation and a formula concentration of 10 mM for each salt. Ignore other sources of ions.',
      columns: ['Concentration', 'Sodium chloride', 'Calcium chloride'],
      rows: [
        ['Positive ions', '10 mM sodium ions', '10 mM calcium ions'],
        ['Negative ions', '10 mM chloride ions', '20 mM chloride ions'],
        ['Total ion count per litre', '20 mmol', '30 mmol'],
      ],
      conclusion:
        'The calcium solution has fewer positive ions than negative ions. Each calcium ion contributes twice the positive charge of a sodium ion. Both solutions are electrically neutral, and the two total ion concentrations alone cannot predict their conductivities.',
    },
    experiment: {
      prompt:
        'Use the dilution bench to obtain 10 mM from 100 mM stock by transferring 5 mL to 50 mL. Treat this as a calcium chloride solution. Predict the dissolved chloride concentration, then double the final volume and repeat.',
      expected:
        'The formula concentration falls from 10 to 5 mM. The chloride concentration is twice that value, falling from 20 to 10 mM. The bench tracks formula units. It does not simulate ion mobility, saturation or precipitation.',
    },
    investigation: {
      title: 'An inventory with excess solid',
      brief:
        'At a fixed temperature a virtual solution can hold at most 12 mmol of a salt per 100 mL of final solution. A batch contains 150 mL of solution and 24 mmol of added salt. Assume equilibrium, constant final volume and no other solutes.',
      steps: [
        {
          q: number(
            'How much salt is dissolved?',
            18,
            'mmol',
            'The solution can hold 12 × 1.5 = 18 mmol. The remaining 6 mmol stays solid.',
            0.01,
          ),
          hint: 'Scale the saturation limit by the ratio of volumes. Compare that limit with the available amount.',
        },
        {
          q: number(
            'The salt is calcium chloride. How many millimoles of chloride ions are in the liquid if dissociation is complete?',
            36,
            'mmol',
            'Eighteen millimoles of salt supply 36 mmol of chloride ions. The 18 mmol of calcium ions contribute an equal magnitude of positive charge.',
            0.01,
          ),
          hint: 'Use only the dissolved formula units and count the chloride ions supplied by each.',
        },
      ],
      reflection:
        'At the same temperature the final solution volume rises to 250 mL, with the original solid still present. What now happens to the dissolved amount and concentration?',
      answer:
        'The new saturation limit is 30 mmol, so all 24 mmol can dissolve. The formula concentration is 24 mmol divided by 0.250 L, or 96 mM. More salt is now dissolved even though the concentration has fallen from the original saturation value of 120 mM.',
    },
  },
} satisfies Record<string, Session>
