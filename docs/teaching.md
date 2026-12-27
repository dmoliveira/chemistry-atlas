# Teaching with Chemistry Atlas

Run these activities on a phone, laptop or shared classroom display. The calculations work on paper. The optional notebooks use Python 3 with the standard library. Give students the question first and open the answer panel after they have recorded a prediction.

[Open the course](https://dmoliveira.github.io/chemistry-atlas/) · [Study plans](https://dmoliveira.github.io/chemistry-atlas/#/paths) · [Practice room](https://dmoliveira.github.io/chemistry-atlas/#/practice)

## Plan a first attempt and a return visit

Give everyone the same time for a private attempt. Ask students to note their prediction, units and confidence before discussing their method. Students decide what to share. Leave their notes and JSON backups on their own devices.

| Starting point | Prompt | Where to go next |
| --- | --- | --- |
| [Before you begin](https://dmoliveira.github.io/chemistry-atlas/#/checkpoint/essentials) | What does the small number in a formula count? | [Counting atoms](https://dmoliveira.github.io/chemistry-atlas/#/workshop/matter) and [fractions](https://dmoliveira.github.io/chemistry-atlas/#/maths/fractions) |
| [Foundations](https://dmoliveira.github.io/chemistry-atlas/#/checkpoint/foundations) | Which input runs out first? | [Limiting reactants](https://dmoliveira.github.io/chemistry-atlas/#/workshop/reactions) |
| [Core](https://dmoliveira.github.io/chemistry-atlas/#/checkpoint/core) | Why does a tenfold change move the pH reading by one? | [Logarithms](https://dmoliveira.github.io/chemistry-atlas/#/maths/logs) and [pH](https://dmoliveira.github.io/chemistry-atlas/#/workshop/acids) |
| [Applied](https://dmoliveira.github.io/chemistry-atlas/#/checkpoint/applied) | How can you distinguish a sensor offset from its sensitivity? | [Slope and intercept](https://dmoliveira.github.io/chemistry-atlas/#/maths/lines) and [calibration](https://dmoliveira.github.io/chemistry-atlas/#/workshop/sensors) |
| [Advanced](https://dmoliveira.github.io/chemistry-atlas/#/checkpoint/advanced) | When could a smaller error hide a less useful model? | [Error measures](https://dmoliveira.github.io/chemistry-atlas/#/maths/errors) and [prediction coverage](https://dmoliveira.github.io/chemistry-atlas/#/workshop/data) |

A checkpoint samples four skills. Use a missed item to choose a discussion or a refresher. A correct first response without a hint counts as independent. A correction counts as solved with help. Neither changes lesson credit. Keep every topic available to everyone. These short checks do not establish placement or mastery.

In a later meeting, let students explain the idea without their notes, then return to the [checkpoints](https://dmoliveira.github.io/chemistry-atlas/#/checkpoints) for the other version of each unresolved skill. With three completed lessons they can select **Mix completed lessons** in the practice room. Ask which method they chose and why it fits this question.

### A full session · Can two correct totals hide a bug?

**Allow 45 minutes.** Use [Matter, from drops to particles](https://dmoliveira.github.io/chemistry-atlas/#/lesson/particles). The class will trace water across a boundary, then write a test for a simulator. A sheet of paper with two columns is enough for the inventory.

1. **Five minutes.** Draw the drop, the air around it and the boundary of a closed container. Ask a partner to point to a molecule that has left the drop but stayed inside the container.
2. **Ten minutes.** Work through the example and open **Compare**. Cover the last row and calculate the two totals. Ask which observation would distinguish the sealed and vented boxes if both drops ended the same size.
3. **Ten minutes.** Open **Experiment** and record a prediction for the particle count. Switch between solid, liquid and gas. Explain one change in motion and one count that survives the change. Try both quick checks.
4. **Fifteen minutes.** Open [A leaking cooling loop](https://dmoliveira.github.io/chemistry-atlas/#/lesson/particles?case=1). Give each partner one compartment to audit. Compute the two final counts independently, then compare their sum with the simulation. Write a test that could fail even if the total is right.
5. **Five minutes.** Exchange tests. Try a run with the valve closed and the same phase transfers. Use the worked response to revise one test and mark the lesson complete for later recall.

<details>
<summary>Worked inventory and follow-up</summary>

| Event | Liquid molecules | Vapour molecules | Total inside |
| --- | ---: | ---: | ---: |
| Start | 80 | 20 | 100 |
| 18 evaporate | 62 | 38 | 100 |
| 7 condense | 69 | 31 | 100 |
| 4 escape | 69 | 27 | 96 |

The second program reports 73 and 23. Its total passes, but the liquid count is four high and the vapour count is four low. A test for the liquid inventory can use the balance 80 − 18 + 7 = 69. With the valve closed, the expected final counts are 69 and 31. Changing only the valve should affect the vapour count alone in this model.

On a later visit, use [the diffusion grid](https://dmoliveira.github.io/chemistry-atlas/#/lesson/diffusion-grid). Ask which additional test would catch a negative concentration while the total stays at one. Start from a single pulse and compare diffusion numbers 0.25 and 0.60 after one step. The centre reads 0.50 and −0.20 respectively. The second result fails a nonnegativity check.

</details>

### A full session · How much buffer does an instrument need?

**Allow 60 minutes.** Use [Buffers & logarithmic ratios](https://dmoliveira.github.io/chemistry-atlas/#/lesson/buffer). The goal is to predict a pH after a disturbance and then work backwards from a specification. Start with a table with one column for HA and another for A⁻. Give each student a separate copy for each disturbance.

1. **Ten minutes.** Ask which column loses three units when three millimoles of strong acid enter. Draw the transfer as an arrow. Check that the two columns still add to the same total.
2. **Ten minutes.** Open **Method**. Have one partner isolate the hydronium concentration and the other take the negative logarithm. Compare their result with the rule. Why can both partners use amounts when the solution volume is unknown?
3. **Ten minutes.** Pause the worked example before the last step. Ask students to predict the sign of the pH change before using a calculator. Check the sign in **Experiment** and discuss what would happen if one component ran out.
4. **Twenty minutes.** Open [Design a buffer for a two-sided disturbance](https://dmoliveira.github.io/chemistry-atlas/#/lesson/buffer?problem=1). Assign one pair the smaller sample and one the larger sample. Exchange tables and check each other’s pH values. Solve for the smallest equal starting amounts together.
5. **Ten minutes.** Test two candidate amounts, 9.02 and 9.03 mmol of each component. Decide which meets the model specification using unrounded pH values. Write a test that would catch a program that rounds before comparing against the limit.

<details>
<summary>Worked design and a follow-up test</summary>

For added acid, transfer 3 mmol from A⁻ to HA. For added base, reverse the transfer. The shared volume cancels in the concentration ratio.

| Initial amount of each partner | pH after adding acid | pH after adding base |
| ---: | ---: | ---: |
| 6.00 mmol | 4.5229 | 5.4771 |
| 12.00 mmol | 4.7782 | 5.2218 |
| 9.02 mmol | 4.6997 | 5.3003 |
| 9.03 mmol | 4.7001 | 5.2999 |

The upper limit gives a maximum ratio of 10 raised to 0.30. Let that ratio be r. With x mmol of each partner initially, an added base dose gives (x + 3) / (x − 3) = r. This yields x = 3(r + 1) / (r − 1) ≈ 9.0286 mmol. The acid test uses the reciprocal and gives the same threshold.

At two decimal places both candidates appear to give 4.70 and 5.30. Only 9.03 passes before rounding. Compare the full values with the limits and round only for display. Ask students to double the dose. In this ideal model, doubling both starting amounts preserves both ratios.

</details>

### A first graph · Which window will fog?

**Allow 45 minutes.** Open [Predict when a window will fog](https://dmoliveira.github.io/chemistry-atlas/#/lesson/particles?further=1). Two rooms are at 20 °C. Room A has water vapour pressure 1.40 kPa and room B has 1.20 kPa. Both windows have a patch of glass at 10 °C. Assume that the air near the glass cools at constant pressure with unchanged composition until droplets begin to form.

1. **Five minutes.** Ask students to sketch the two rooms and predict which window will fog. Have them identify the temperature to use for relative humidity and the temperature to use for the onset of condensation.
2. **Ten minutes.** Start at 20 °C on the graph. Move the probe with the arrow keys or tap the curve. Record the saturation pressure at 20, 12 and 10 °C. The horizontal line belongs to room A. Draw a second horizontal line at 1.20 kPa on paper for room B.
3. **Ten minutes.** For each room, find the two adjacent half-degree readings that bracket the dew point. Calculate the relative humidity of the air in each room. Enter the result for room B under **Try a new situation**.
4. **Ten minutes.** In pairs, write a rule that takes glass temperature and water vapour pressure as inputs. Test it with the original windows, then cool both patches to 9 °C. What happens if a reading is exactly on the saturation curve?
5. **Ten minutes.** Compare predictions with the graph and explain any corrections. For a return visit, ask students to calculate the relative humidity in room A if the air warms to 25 °C while the water vapour pressure stays fixed. Would the dew point move?

<details>
<summary>Worked predictions and boundary tests</summary>

| Room | Relative humidity at 20 °C | Dew point bracket | At 10 °C | At 9 °C |
| --- | ---: | --- | --- | --- |
| A | About 60% | 11.5 to 12.0 °C | Condensation favoured | Condensation favoured |
| B | About 51% | 9.5 to 10.0 °C | Below saturation | Condensation favoured |

At 20 °C the saturation pressure is about 2.34 kPa. Divide each room’s vapour pressure by that value and multiply by 100. At 10 °C the saturation pressure is about 1.23 kPa, between the two room pressures. At 9 °C it falls to about 1.15 kPa, below both.

Compare the vapour pressure with the saturation pressure at the **glass**. A positive difference favours condensation. Equality marks the onset of saturation. A negative difference leaves the air below saturation. The graph predicts the equilibrium tendency. The time before a visible droplet appears depends on the surface and heat transfer.

At 25 °C the saturation pressure is about 3.17 kPa. Room A now has relative humidity about 44%. Its dew point is unchanged because 1.40 kPa still intersects the curve at the same temperature. Use [the water vapour data](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=4&Type=ANTOINE) for a calculation without the graph.

</details>

### A second measurement · Which reaction model fits?

**Allow 30 minutes.** Open [Use the second half-life to tell two rate laws apart](https://dmoliveira.github.io/chemistry-atlas/#/lesson/halflife?further=1). A model reaction starts with 80 mmol of A at constant volume. After ten seconds there are 40 mmol left. Students have a budget for one more measurement.

1. **Ten minutes.** Before moving the probe, predict how much remains at 20, 30 and 40 seconds for each model. Compare the remaining fractions on the two curves, then multiply by the initial amount.
2. **Ten minutes.** Choose one of the three times to maximise the separation between predictions in millimoles. Assume a measurement can differ from the true amount by up to 2 mmol. Draw the two ranges around the predictions.
3. **Ten minutes.** Suppose the instrument reports 20 mmol at 30 seconds. Defend a choice between the two models. Then explain how you would respond if the reading were 15 mmol instead.

<details>
<summary>Predictions and interpretation</summary>

| Time | First order | Second order | Absolute difference |
| ---: | ---: | ---: | ---: |
| 20 s | 20 mmol | 26.67 mmol | 6.67 mmol |
| 30 s | 10 mmol | 20 mmol | 10 mmol |
| 40 s | 5 mmol | 16 mmol | 11 mmol |

The first-order model halves the remaining amount every ten seconds. The second-order model divides 80 mmol by one plus the number of ten-second intervals. Of these three times, 40 seconds gives the largest separation. The two ranges are 3–7 and 14–18 mmol, so even the nearest ends are 7 mmol apart.

At 30 seconds a reading of 20 mmol fits the second-order prediction. A reading of 15 mmol misses both ranges, 8–12 and 18–22 mmol. Check the time origin, volume and uncertainty estimate before testing a different rate law. A single measurement can distinguish these candidates without establishing a unique mechanism.

</details>

### First encounter · Count what stays the same

**Allow ten minutes.** Show the first question from [Matter, from drops to particles](https://dmoliveira.github.io/chemistry-atlas/#/lesson/particles). Ask what happened to a water droplet on a warm surface. Sketch a boundary around the surface and the air above it.

1. Ask each partner to draw three water molecules. One partner counts molecules, the other counts atoms of each kind. Compare the two counts with the notation 3 H₂O.
2. In the [water workshop](https://dmoliveira.github.io/chemistry-atlas/#/workshop/matter), predict the total and make a group with 15 atoms. Ask which part of the formula should stay fixed.
3. Close the diagram. Ask the pair to repeat the reasoning with four CO₂ molecules. Then show two water molecules leaving the drop and entering the air inside the boundary. Which counts change?

<details>
<summary>Worked answer and a common misconception</summary>

Three water molecules contain six H atoms and three O atoms. Five such groups contain 15 atoms. Changing a subscript changes which molecule the formula describes. Changing the leading count repeats the same group.

Four carbon dioxide molecules contain four C atoms and eight O atoms, giving 12 atoms in all. Evaporation takes two water molecules out of the drop and adds two to the air. The total in the closed model stays fixed. If someone reports that two molecules vanished, ask them to redraw the boundary and label both inventories.

</details>

### Numerical methods · Catch a factor-of-two error

**Allow fifteen minutes.** Define a toy energy U(x) = x³ in reduced units near x = 1. One student reviews the expression below and one draws the two sample points. Predict the sign of the force before calculating.

```js
// Deliberately incorrect. What distance separates the two samples?
const U = x => x ** 3
const candidate = (x, h) => -(U(x + h) - U(x - h)) / h
```

[![A secant crosses the cubic at two points around x = 1. The displayed slope for an offset of 0.6 is 3.36.](images/derivative.jpg)](https://dmoliveira.github.io/chemistry-atlas/#/maths/derivatives)

1. Move the offset in [Derivatives from nearby values](https://dmoliveira.github.io/chemistry-atlas/#/maths/derivatives) from 0.4 to 0.2. Record each estimated slope and the force predicted by the candidate.
2. Repair one operation. Compare the error in the corrected force with the exact value −3. Explain why the earlier implementation cannot approach that answer.
3. In the [force workshop](https://dmoliveira.github.io/chemistry-atlas/#/workshop/simulation), switch to the quadratic model U(x) = x². Use a negative and a positive position to test both directions. Write a test for x = 0.

<details>
<summary>Numerical answer and follow-up</summary>

The separation is (x + h) − (x − h) = 2h. For the cubic at x = 1 the centred slope is 3 + h². The candidate divides by half the distance and approaches −6. Replace the divisor with `(2 * h)`.

| h | Estimated slope | Candidate force | Corrected force | Absolute error of corrected force |
| --- | --- | --- | --- | --- |
| 0.4 | 3.16 | −6.32 | −3.16 | 0.16 |
| 0.2 | 3.04 | −6.08 | −3.04 | 0.04 |

Halving h quarters the truncation error here. At very small offsets, subtracting nearly equal floating-point values can lose precision. For U(x) = x² the exact force is −2x. Positions −2, 0 and +3 should return +4, 0 and −6. Ask why a test at zero alone would miss the bug.

</details>

## Give a class the same six problems

Open this [measurement worksheet](https://dmoliveira.github.io/chemistry-atlas/#/practice?v=1&set=density.421,moles.731,uncertainty.272,moles.1044,density.944,uncertainty.851) for a warm-up on density, amount of substance and signed bias. **Print worksheet** gives a clean copy with space for calculations. Select **Include answer key** to add a separate page of worked solutions. Leave that page out of student copies.

To build another version, open a chapter and select **Practise this chapter**. Pick one skill to work on a common difficulty, or use the mixed set for two questions on each of three skills. Choose **Begin practice**, then **Share this set**. The link reproduces the questions and inputs. Each reader starts at question one with a blank response. Reopening the link restarts the set.

These are self-checks. Students have access to the solutions. Invite them to compare reasoning, explain one mistake and identify a unit conversion that could have changed the result.

## First meeting · Is the wafer coating too thin?

**Allow 20 minutes.** A coating team spreads 270 µg of aluminium over 10 cm². The target is 100 nm with a tolerance of ±5 nm. The same mass will have to cover twice the area on the next run. Will either coating pass?

1. **Predict.** Sketch both cross sections. Label the dimension you expect to change. Keep the mass and density fixed.
2. **Measure.** Open the [thin-film lab with the first sample](https://dmoliveira.github.io/chemistry-atlas/#/lab/density?rho=2.7&mass=270&area=10&_view=diagram). Select **Record result**. Change the area to 20 cm² and record again.
3. **Explain.** Reconstruct thickness from mass, density and area. Account for the conversion between micrograms and grams and between centimetres and nanometres.
4. **Check.** Write a rule that accepts both endpoints of the tolerance interval. Give a neighbour one passing input, one failing input and one boundary case.
5. **Extend.** Use the [coating project](https://dmoliveira.github.io/chemistry-atlas/#/project/matter) or its [notebook](../public/notebooks/matter.ipynb) to audit five coupons. Which nominal results would you recheck if the balance uncertainty were ±2 µg?

<details>
<summary>Worked answer and discussion prompts</summary>

The [density lesson](https://dmoliveira.github.io/chemistry-atlas/#/lesson/density) gives volume as mass divided by density. Divide the volume by coated area to recover thickness.

For mass in µg, density in g/cm³ and area in cm², the unit factor is 10⁻⁶ × 10⁷ = 10. With density 2.70 g/cm³, the first thickness is 10 × 270 / (2.70 × 10) = **100 nm**. Doubling the area gives **50 nm**. Only the first sample passes.

A direct acceptance rule is `95 <= thickness_nm <= 105`. Ask what happens if a display rounds 94.96 to 95.0 before the comparison. For the project data, [coupon 2](https://dmoliveira.github.io/chemistry-atlas/#/lab/density?rho=2.7&mass=256.5&area=10&_view=diagram) and [coupon 5](https://dmoliveira.github.io/chemistry-atlas/#/lab/density?rho=2.7&mass=567&area=20&_view=diagram) sit exactly on the acceptance boundaries. Recheck those two coupons. With the stated mass uncertainty alone, coupon 1 stays within tolerance. The minimum for coupon 3 rounds to 105.68 nm and the maximum for coupon 4 rounds to 94.81 nm. Both stay outside the accepted range.

The model assumes one flat, uniformly coated face with bulk density. A nonuniform coating could satisfy the mean thickness requirement and still have thin spots.

</details>

## Design session · Can the sensor last five days?

**Allow 50 minutes.** A monitoring unit must work for 120 hours. It repeats a 60-second cycle. Use the [energy and capacity lesson](https://dmoliveira.github.io/chemistry-atlas/#/lesson/capacity), the [sensor project](https://dmoliveira.github.io/chemistry-atlas/#/project/cells) and its [notebook](../public/notebooks/cells.ipynb).

| Mode | Time per cycle | Output power | Energy per cycle |
| --- | ---: | ---: | ---: |
| Sleep | 48 s | 0.005 W | Calculate |
| Measure | 10 s | 0.100 W | Calculate |
| Transmit | 2 s | 1.000 W | Calculate |

The idealised source has a mean voltage of 3.7 V and capacity of 2 Ah. The regulator delivers 80% of that energy to the load.

| Minutes | Student work | Evidence to keep |
| --- | --- | --- |
| 0–5 | Vote on whether the unit lasts five days. Name the mode you think uses the most energy. | A prediction with one reason |
| 5–15 | Find energy per mode and the time-weighted mean power. Check that the cycle lasts 60 seconds. | A table with units |
| 15–25 | Convert source energy to useful watt-hours, then estimate runtime. Enter your mean power in the [runtime lab](https://dmoliveira.github.io/chemistry-atlas/#/lab/capacity). | Calculation, graph and settings link |
| 25–35 | Compare a 10% capacity increase with moving one second from transmission to sleep. Keep other inputs fixed. | Two predictions and a recommendation |
| 35–45 | Exchange **Share settings** links. Check one another’s results in a new tab. Use the notebook to keep full precision. | One independent check and a possible source of error |
| 45–50 | Revisit your initial vote. What missing measurement could change the decision? | A two-sentence conclusion |

<details>
<summary>Worked answer and an independent check</summary>

The three modes consume 0.24, 1.00 and 2.00 J per cycle. Dividing 3.24 J by 60 s gives **0.054 W**. Averaging the three powers directly would give each mode the same time weight.

The source holds an estimated 3.7 × 2 = 7.4 Wh, of which 5.92 Wh reaches the load. At 54 mW, [the graph](https://dmoliveira.github.io/chemistry-atlas/#/lab/capacity?voltage=3.7&capacity=2&efficiency=80&load=0.054&_view=graph) reaches zero at **109.6 h**, short of the requirement. A useful independent check converts 5.92 Wh to 21,312 J and divides by 3.24 J per minute.

- [Increasing capacity to 2.2 Ah](https://dmoliveira.github.io/chemistry-atlas/#/lab/capacity?voltage=3.7&capacity=2.2&efficiency=80&load=0.054&_view=graph) gives **120.6 h**, a margin of about 36 minutes.
- Cutting transmission to one second gives 49 × 0.005 + 10 × 0.100 + 1 × 1.000 = 2.245 J per cycle. The unrounded mean power gives **158.2 h**. The lab accepts whole milliwatts. Entering 37 mW gives 160 h, so use the notebook to quantify the rounding difference.

An engineer should ask whether the shorter transmission still delivers the necessary data. A software test should reject a schedule whose durations fail to sum to 60 seconds. Both teams should state how the model handles voltage, conversion losses and usable capacity.

</details>

## Eight portfolio checkpoints

The [four-year plan](https://dmoliveira.github.io/chemistry-atlas/#/paths/four-years) gives each semester 12 lessons, two projects and a problem connecting the chapters. Have students try the semester problem before the final project. In a 14-week term, use the last two weeks for replication, revision and presentation. Students can use the same checkpoints at their own pace.

| Term | Investigations | What a peer should be able to reproduce |
| ---: | --- | --- |
| 1 | [Coating thickness](https://dmoliveira.github.io/chemistry-atlas/#/project/matter) and [isotope records](https://dmoliveira.github.io/chemistry-atlas/#/project/atoms) | A boundary decision and a rejected record, with reasons |
| 2 | [Bond geometry](https://dmoliveira.github.io/chemistry-atlas/#/project/bonds) and [conservation](https://dmoliveira.github.io/chemistry-atlas/#/project/reactions) | A bond angle from coordinates and a failing conservation test |
| 3 | [Dilution](https://dmoliveira.github.io/chemistry-atlas/#/project/mixtures) and [heat budget](https://dmoliveira.github.io/chemistry-atlas/#/project/energy) | Two calculations with explicit system boundaries |
| 4 | [Half-life](https://dmoliveira.github.io/chemistry-atlas/#/project/rates) and [buffer range](https://dmoliveira.github.io/chemistry-atlas/#/project/acids) | An estimate from noisy data and a limit of the model |
| 5 | [Sensor scheduling](https://dmoliveira.github.io/chemistry-atlas/#/project/cells) and [polymer batches](https://dmoliveira.github.io/chemistry-atlas/#/project/carbon) | A design comparison that identifies how each average was weighted |
| 6 | [Light detector](https://dmoliveira.github.io/chemistry-atlas/#/project/solids) and [optical calibration](https://dmoliveira.github.io/chemistry-atlas/#/project/sensors) | A detector choice and a prediction checked against a standard |
| 7 | [Wave normalisation](https://dmoliveira.github.io/chemistry-atlas/#/project/quantum) and [integration](https://dmoliveira.github.io/chemistry-atlas/#/project/simulation) | A convergence plot and a reproducible numerical error |
| 8 | [Diffusion](https://dmoliveira.github.io/chemistry-atlas/#/project/transport) and [prediction audit](https://dmoliveira.github.io/chemistry-atlas/#/project/data) | An uncertainty estimate, a baseline and a reason to withhold a prediction |

## Review a submission

Give each criterion 0 for absent, 1 for partly demonstrated or 2 for independently reproducible. Use the feedback to choose one revision before assigning a final mark.

| Criterion | Evidence for two points |
| --- | --- |
| Chemical reasoning | The prediction follows from a named idea and states a condition under which it applies. |
| Quantities and units | A reader can follow every conversion and see where rounding occurred. |
| Reproducibility | Another student obtains the same key result using the dataset, settings or code. |
| Verification | A limiting case, independent calculation or held-out example challenges the result. |
| Communication | The conclusion answers the question, quantifies a difference and explains one limitation. |

For peer review, share a settings link or a clean notebook and include one question for the reviewer. Keep study records, personal details and private feedback out of [public discussions](https://github.com/dmoliveira/chemistry-atlas/discussions). A class can use paper or its own submission system without any GitHub account.
