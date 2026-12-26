# Teaching with Chemistry Atlas

Run either investigation on a phone, laptop or shared classroom display. The calculations work on paper. The optional notebooks use Python 3 with the standard library. Give students the question first and open the answer panel after they have recorded a prediction.

[Open the course](https://dmoliveira.github.io/chemistry-atlas/) · [Study plans](https://dmoliveira.github.io/chemistry-atlas/#/paths) · [Practice room](https://dmoliveira.github.io/chemistry-atlas/#/practice)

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

The [four-year plan](https://dmoliveira.github.io/chemistry-atlas/#/paths/four-years) gives each semester 12 lessons and two projects. In a 14-week term, the last two weeks can be used for replication, revision and presentation. Students can use the same checkpoints at their own pace.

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
