import { number } from '../schema.ts'
import type { Session } from './types.ts'

export const sessions = {
  schema: {
    goal: 'Design a measurement record that preserves units, identity, conditions and the meaning of missing values.',
    heading: 'When are two measurements comparable?',
    explanation: [
      'Consider two boiling temperatures with the same substance name. One was measured at atmospheric pressure and the other at a lower pressure. The difference may be real. A dataset that drops the pressure column could turn a valid observation into what looks like an outlier.',
      'The identity field needs enough detail for the task. A molecular formula can group isomers that share a composition but have different boiling points. A name can have several spellings. Keep an identifier tied to a documented structure and preserve the source label so that uncertain matches can be reviewed.',
      'A measurement also needs a value, a unit, the method and a reference to the original record. Store the conversion separately from the source. A later change to the unit convention should be reproducible without guessing what an earlier number meant.',
      'A blank field could mean that no measurement was made. A below-limit reading gives an upper bound. A measured zero gives a value with an uncertainty. These cases should have distinct representations. Substituting zero for every missing observation changes the distribution before any model has been fitted.',
    ],
    comparison: {
      title: 'Two ways to store one measurement',
      setup:
        'A calibration file lists 0.50 mmol/L at 25 °C. The device software expects mol/L and kelvin. Compare a correct conversion with a simple change of labels.',
      columns: ['Field', 'Converted value', 'Relabelled value'],
      rows: [
        ['Concentration', '0.00050 mol/L', '0.50 mol/L'],
        ['Temperature', '298.15 K', '25 K'],
        ['Source retained', 'Original row and conversion', 'Only the new labels'],
      ],
      conclusion:
        'The relabelled concentration is a thousand times too high. The temperature is also wrong. Keeping the source values lets you repair the import. A unit field should travel with its quantity through the entire pipeline.',
    },
    experiment: {
      prompt:
        'In Calibration and regression set the probe to 2.5 mM. Record the value, its unit and the predicted signal. Switch the last standard to Outlier and repeat. What other field must change in your record?',
      expected:
        'The two predictions are about 6.02 and 8.33 signal units at the same concentration. Include the calibration version or the actual standards used. Both results are model predictions, so keep their status distinct from measured values.',
    },
    investigation: {
      title: 'Repair an import',
      brief:
        'A source row records a concentration of 250 µmol/L and a temperature of 20 °C. The destination schema uses millimoles per litre and kelvin. A second row has a concentration entry reading below 5 µmol/L.',
      steps: [
        {
          q: number(
            'What concentration belongs in the first destination row?',
            0.25,
            'mM',
            'Dividing 250 by one thousand gives 0.250 mM.',
            0.0001,
          ),
          hint: 'One millimole contains one thousand micromoles. The volume unit does not change.',
        },
        {
          q: number(
            'What temperature belongs in that row?',
            293.15,
            'K',
            'The converted value is 20 + 273.15 = 293.15 K.',
            0.001,
          ),
          hint: 'Convert degrees Celsius to kelvin by adding the offset of 273.15.',
        },
      ],
      reflection:
        'How should the second concentration be stored? Explain why replacing it with zero would change a later analysis.',
      answer:
        'Store the original text and an upper limit of 0.005 mM with a below-limit qualifier. The value is unknown within that bound. Assigning zero would create an exact observation that the instrument never supplied and could bias summaries of low concentrations.',
    },
  },
  features: {
    goal: 'Build a molecular fingerprint, compute its similarity and identify information that the representation discards.',
    heading: 'Which chemical distinctions survive a feature map?',
    explanation: [
      'A descriptor extracts one property from a structure. A list of elemental counts is invariant to the numbering of atoms. It is also unable to distinguish molecules that have identical counts but different connections. If a model depends only on these descriptors, it must assign the same prediction to both.',
      'A binary fingerprint can represent patterns such as the presence of a ring, a carbonyl or a donor group. Choose a fixed meaning for each position. Two sets of active bits have a shared part and a union. Their Tanimoto similarity divides the size of the shared part by the size of the union.',
      'Bits that are zero in both structures contribute nothing. This prevents a large number of absent patterns from making two sparse fingerprints look similar. Repeated occurrences of one pattern also count only once in a binary representation. A count fingerprint would preserve that multiplicity.',
      'A similarity score depends on the particular representation. A coarse fingerprint can give a perfect match to molecules with different connectivity. Test invariance to atom numbering and rotation when those operations should preserve the target. Keep stereochemistry if the property depends on handedness.',
    ],
    comparison: {
      title: 'Change the feature set',
      setup:
        'Ethanol and dimethyl ether have the same molecular formula. Compare a fingerprint that records only present elements with one that also records the oxygen environment.',
      columns: ['Quantity', 'Element bits only', 'Elements plus group bits'],
      rows: [
        ['Ethanol', 'C, H, O', 'C, H, O, alcohol'],
        ['Dimethyl ether', 'C, H, O', 'C, H, O, ether'],
        ['Similarity', '3 / 3 = 1', '3 / 5 = 0.60'],
      ],
      conclusion:
        'Both encodings describe the same two molecules. The score changes because the second encoding records a difference that the first discards. The smaller number is useful only if that distinction matters for the intended prediction.',
    },
    experiment: {
      prompt:
        'Select water in the molecule viewer and rotate it. Compare its geometry with carbon dioxide. For each molecule make a three-bit fingerprint for the presence of carbon, hydrogen and oxygen.',
      expected:
        'Water activates hydrogen and oxygen. Carbon dioxide activates carbon and oxygen. The shared set contains only oxygen and the union has three elements, giving similarity one third. Rotating either molecule leaves those bits unchanged.',
    },
    investigation: {
      title: 'Compare two sparse fingerprints',
      brief:
        'A search system uses eight labelled bits. Molecule A activates bits 1, 2, 5 and 7. Molecule B activates 2, 4 and 5. The other bits are absent.',
      steps: [
        {
          q: number(
            'How many bits are active in at least one molecule?',
            5,
            'bits',
            'The union contains 1, 2, 4, 5 and 7, giving five distinct positions.',
            0,
          ),
          hint: 'List every active position once, including the positions shared by both.',
        },
        {
          q: number(
            'What is the Tanimoto similarity?',
            0.4,
            '',
            'Bits 2 and 5 are shared. Two divided by five gives 0.40. The three positions inactive in both molecules do not contribute.',
            0.001,
          ),
          hint: 'Count the shared active positions and divide by the union size.',
        },
      ],
      reflection:
        'A database adds a hundred new bit positions that are all zero for these two records. What happens to the similarity? What if both fingerprints are empty?',
      answer:
        'The union and intersection of active bits stay the same, so the score remains 0.40. Two empty fingerprints give an empty union. Define a deliberate policy for that case, such as reporting the similarity as undefined until the feature extraction can be checked.',
    },
  },
  split: {
    goal: 'Choose a test split that matches the prediction task and detect overlap between training and evaluation groups.',
    heading: 'What will be new when the model is used?',
    explanation: [
      'Suppose a collection contains repeated measurements of the same molecule. A random split by row can place one measurement in the training set and another in the test set. A model that recognises the molecule may score well without learning how to handle a new structure.',
      'If the intended use is prediction for an unseen molecule, put all its measurements in the same partition. If the aim is a new family, group related structures together. If the intended use is a future measurement, preserve the time ordering and avoid using information that would not yet be available.',
      'Preprocessing can leak information even when the sample IDs are disjoint. A scale factor estimated on the entire dataset uses the test distribution. Fit each transformation inside the training partition, apply the fitted version to validation and test data, and keep the final test untouched while choosing settings.',
      'Report the number of held-out groups, not just the row count. Twenty measurements from one compound provide evidence about that compound. They do not demonstrate performance across twenty chemical families. A group-wise score can also prevent heavily measured compounds from dominating the result.',
    ],
    comparison: {
      title: 'The same forty test rows',
      setup:
        'A table contains twenty compounds with ten repeats each. Compare two splits that both reserve forty rows for evaluation.',
      columns: ['Measure', 'Two repeats from every compound', 'Four whole compounds'],
      rows: [
        ['Training rows', '160', '160'],
        ['Test rows', '40', '40'],
        ['Unseen test identities', '0', '4'],
      ],
      conclusion:
        'The first split tests new observations of known compounds. The second asks about new identities drawn from the same collection. Neither automatically tests a completely new structural family.',
    },
    experiment: {
      prompt:
        'In Calibration and regression keep the original standards and vary the new probe from 0 to 6 mM. Watch the held-out error. Now change the last training standard to Outlier.',
      expected:
        'The probe changes only the displayed prediction. The held-out score stays fixed until the training data change. The three held-out observations are distinct from the standards. This is a calibration example, so it does not establish chemical-family separation.',
    },
    investigation: {
      title: 'Repair a grouped validation split',
      brief:
        'A dataset contains eight families with five molecules per family and three measurements per molecule. Reserve two whole families for a final test and one different family for validation. Train on the remaining families.',
      steps: [
        {
          q: number(
            'How many rows belong in the test set?',
            30,
            'rows',
            'Two families supply ten molecular identities and thirty measurement rows.',
            0,
          ),
          hint: 'Multiply the number of test families by the molecules per family and the repeats per molecule.',
        },
        {
          q: number(
            'How many rows remain for fitting the model?',
            75,
            'rows',
            'Five families remain, each with fifteen records. The training set therefore contains 75 rows.',
            0,
          ),
          hint: 'Remove the two test families and the validation family before multiplying by the records per family.',
        },
      ],
      reflection:
        'A colleague checks only that molecule identifiers are disjoint. Give a failure that would still pass that test.',
      answer:
        'One molecule from a family could be in training and another from the same family in the final test. Their identifiers would be different but the family restriction would fail. Compare the family sets across all three partitions and keep the assignments with the experiment.',
    },
  },
  baseline: {
    goal: 'Fit a simple reference model, measure improvement on held-out samples and decide whether extra complexity is justified.',
    heading: 'What should a model beat?',
    explanation: [
      'Begin with a rule that makes sense for the intended task. A constant prediction can estimate a typical response. A straight line can capture a proportional trend and an offset. A simple physical relationship may be stronger than either. Fit every adjustable quantity using only the training material.',
      'The best constant for a squared-error objective is the training mean. If you move away from it, the sum of squared deviations increases. For absolute error, a median minimises the training objective. Choose a loss aligned with the consequence of a mistake.',
      'For a line, centre the input and response at their training means. Multiply the paired deviations and add the products. This numerator is positive when large inputs tend to accompany large responses. Divide by the sum of squared input deviations to get the slope. If every input is identical, that denominator vanishes.',
      'The intercept places the fitted line through the point made from the two means. Test the result on held-out observations, using the same metric for all candidates. A small training error cannot establish improvement on the intended prediction problem.',
    ],
    comparison: {
      title: 'A line against a constant',
      setup:
        'Three training pairs are (1, 3), (2, 5) and (3, 7). The mean response is five. The fitted line predicts twice the input plus one. Two held-out pairs are (4, 8) and (5, 11).',
      columns: ['Quantity', 'Constant prediction', 'Fitted line'],
      rows: [
        ['Predictions', '5 and 5', '9 and 11'],
        ['Absolute errors', '3 and 6', '1 and 0'],
        ['Mean absolute error', '4.5', '0.5'],
      ],
      conclusion:
        'The line improves the error by four response units on these two observations. Both inputs are beyond the training range. A larger and more representative test would be needed before treating this as evidence of reliable extrapolation.',
    },
    experiment: {
      prompt:
        'In Calibration and regression compare held-out mean absolute error for the original standards and the outlier setting. Check the constant baseline as well as the line.',
      expected:
        'The original line has error about 0.128 against 2.672 for the baseline. With the outlier, the line’s error rises to about 3.496 and the baseline’s to 3.444. The ranking changes.',
    },
    investigation: {
      title: 'Evaluate a linear predictor',
      brief:
        'Use the training pairs (0, 1), (2, 5) and (4, 9). The two test observations are (1, 4) and (3, 6). Fit an ordinary least-squares line and compare with the training-mean baseline using mean absolute error.',
      steps: [
        {
          q: number(
            'What is the fitted slope?',
            2,
            'response units per input unit',
            'The response increases eight units across four input units. The slope is two, and the intercept is one.',
            0.001,
          ),
          hint: 'The training points are collinear. Divide the response change between the outer points by the input change.',
        },
        {
          q: number(
            'How much lower is the line’s test mean absolute error than the constant model’s?',
            0,
            'response units',
            'The line predicts three and seven. The constant predicts five and five. Both have absolute errors of one and one, so the improvement is zero.',
            0,
          ),
          hint: 'Calculate both errors on the same two observations. The baseline predicts the training mean, which is five.',
        },
      ],
      reflection:
        'The line fits all training points perfectly. What would you report about its value on these test data?',
      answer:
        'The line captures a pattern present in the three training records. On these two held-out observations its mean absolute error ties the constant model. Report both scores, the tiny test size and the selected loss. Further data could reveal whether the trend generalises.',
    },
  },
  metrics: {
    goal: 'Choose an error measure, detect a hidden systematic bias and compare models on the same observations.',
    heading: 'Which errors matter to the decision?',
    explanation: [
      'Start by pairing each prediction with the correct observation and unit. Compute prediction minus observation. A positive residual means the model predicts too high. The mean signed residual indicates bias, but errors of opposite signs can cancel.',
      'Mean absolute error treats an error of four as twice as costly as an error of two. Squared error treats it as four times as costly. Taking a square root after averaging squared errors returns to the original unit. This makes large failures more prominent in root mean squared error.',
      'Inspect a residual plot against the measured quantity or an independent descriptor. A model that overpredicts one chemical family and underpredicts another can have negligible overall bias. A plot or a per-family table can reveal a pattern that an aggregate hides.',
      'Choose the primary metric before examining final test scores. If a rare large error matters, report a tail measure or the proportion outside a tolerance as well. Use the same records, weights and units for every candidate.',
    ],
    comparison: {
      title: 'Two models with the same average absolute error',
      setup:
        'Both models predict the same four observations. Their errors are in kelvin. Compare steady error with a single large miss.',
      columns: ['Measure', 'Model A', 'Model B'],
      rows: [
        ['Signed errors', '−2, +2, −2, +2', '0, 0, 0, +8'],
        ['Mean absolute error', '2 K', '2 K'],
        ['Root mean squared error', '2 K', '4 K'],
      ],
      conclusion:
        'The second model makes three perfect predictions but misses one by eight kelvin. Its mean signed error is also positive two kelvin. The first model has zero mean signed error even though none of its predictions is exact.',
    },
    experiment: {
      prompt:
        'In Calibration and regression inspect the held-out errors with and without the outlier. Compare the line and the constant. Could their mean absolute errors alone tell you which sample was overpredicted?',
      expected:
        'No. Each displayed error is an average of magnitudes. The sign and identity of each miss have been lost. Compare predicted and observed values at each held-out point to recover the residuals.',
    },
    investigation: {
      title: 'Find a failure hidden by the mean',
      brief:
        'Four prediction errors are −1, −1, −1 and +3 K. The project allows absolute errors up to 2 K on every observation.',
      steps: [
        {
          q: number(
            'What is the mean signed error?',
            0,
            'K',
            'The three negative errors cancel the positive three. The signed mean is zero.',
            0,
          ),
          hint: 'Add the signed values before dividing by four.',
        },
        {
          q: number(
            'What is the root mean squared error?',
            1.73205,
            'K',
            'The squared errors sum to twelve. Their mean is three, so the root mean squared error is about 1.732 K.',
            0.001,
          ),
          hint: 'Square each error, average the four results and take the positive square root.',
        },
      ],
      reflection:
        'Does this model meet the project requirement? Specify a statistic that answers the requirement directly.',
      answer:
        'One error has magnitude three kelvin, so the model fails the two-kelvin limit. Its maximum absolute error is three and its fraction within tolerance is three out of four. An average below two cannot establish that every observation meets the limit.',
    },
  },
  domain: {
    goal: 'Measure the trade-off between error and coverage and decide when a prediction needs human review.',
    heading: 'Which examples does the model actually serve?',
    explanation: [
      'An applicability domain describes inputs for which the training and validation evidence supports a prediction. A new structure may resemble several known molecules yet differ in an important functional group. A familiar molecule measured under a new pressure can also fall outside the useful range.',
      'A model can abstain when it finds too little support. To evaluate that decision, count the fraction of eligible cases that receive predictions. Then report the error on those cases. A rule that declines difficult examples can reduce the reported error while leaving an important group without answers.',
      'Compare different thresholds on the same validation population. If the target is to cover at least ninety percent of requests, a lower error at fifty percent coverage cannot satisfy the requirement. Inspect performance within important subgroups as well as across the full set.',
      'When a threshold has been chosen, freeze it and test on untouched examples. Record the reason for each abstention. A missing field might call for a data repair. A genuinely unfamiliar chemical family might call for a new measurement or a different model.',
    ],
    comparison: {
      title: 'Two policies on the same population',
      setup:
        'A validation set contains 100 eligible cases. Compare a strict threshold and a more permissive threshold using mean absolute error on accepted predictions.',
      columns: ['Measure', 'Strict policy', 'Permissive policy'],
      rows: [
        ['Accepted cases', '70', '95'],
        ['Coverage', '70%', '95%'],
        ['Mean absolute error on accepted cases', '1.2 K', '2.1 K'],
      ],
      conclusion:
        'A service that needs at least 90% coverage can use only the second policy among these choices. If the accuracy requirement is also below 2 K, neither policy meets both requirements. The next step is to examine rejected cases and improve the evidence.',
    },
    experiment: {
      prompt:
        'In Calibration and regression leave the original standards unchanged. Move the probe from 5 to 6 mM. Which result signals extrapolation? Does the held-out error change?',
      expected:
        'The highest training concentration is 5 mM. At 6 mM the lab warns about extrapolation. The error on the original held-out samples stays unchanged. It cannot certify this new prediction.',
    },
    investigation: {
      title: 'Audit a prediction service',
      brief:
        'A service receives 200 eligible requests. It accepts 160 and gives an average absolute error of 1.5 K for those. In a retrospective audit the remaining 40 cases have mean absolute error 9 K when predictions are forced.',
      steps: [
        {
          q: number(
            'What percentage of requests does the service cover?',
            80,
            '%',
            'The fraction is 160 / 200 = 0.80, giving 80% coverage.',
            0.01,
          ),
          hint: 'Divide the number accepted by the number eligible and multiply by one hundred.',
        },
        {
          q: number(
            'What is the mean absolute error across all cases if predictions are forced?',
            3,
            'K',
            'The accepted group contributes 240 K of absolute error and the rejected group contributes 360 K. Dividing the sum by 200 gives 3 K.',
            0.001,
          ),
          hint: 'Multiply each group’s error by its size, add the totals and divide by the entire population.',
        },
      ],
      reflection:
        'Suppose every rejected case belongs to a new material family. How would you present the result to a team planning to use that family?',
      answer:
        'Report that coverage for the new family is zero under the current policy. Its forced error is six times the accepted-group average. Collect representative measurements for that family, choose a validation split that reflects its intended use and report a fresh test result before extending the model’s domain.',
    },
  },
} satisfies Record<string, Session>
