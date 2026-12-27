import { tutorials } from './tutorials/data.ts'
import { further } from './further/data.ts'
import { sessions } from './sessions/data.ts'
import { type Lesson, choice, number } from './schema.ts'
export const data: Lesson[] = [
  {
    id: 'schema',
    session: sessions.schema,
    tutorial: tutorials.schema,
    further: further.schema,
    title: 'A trustworthy chemical data set',
    ask: 'Two files report a boiling point of 100 and 373.15. Is either one wrong?',
    idea: 'A property record needs a chemical identity, measured quantity, units, conditions, method and source. Temperature values can refer to different scales and boiling temperatures depend on pressure. Two records with the same formula may also describe different isomers. Keep original values alongside normalised fields.\n\nDistinguish missing observations, below-detection results and numerical zero. Treat repeated measurements as related evidence. A reliable join uses stable identifiers plus relevant conditions and flags ambiguous matches for review.',
    rule: 'A measurement belongs to a particular substance, method and set of conditions.',
    revisit: 'isomers',
    pause:
      'Matching converted temperatures is only one check. Which original details would you retain to audit the comparison?',
    worked: [
      'One record gives 100.00 °C and another gives 373.15 K. Convert the first by adding 273.15.',
      'The numbers now match. Verify compound identity, pressure, method and precision before merging anything.',
      'Keep the two source records and create a derived comparison field. This lets a later reader audit every conversion.',
    ],
    connection:
      'Use a typed schema with a unit field or unit-specific column names. Add tests for unsupported units, duplicate identifiers and measurements recorded only as upper limits.',
    hints: [
      'The freezing point of water at ordinary pressure is near 0 °C, or 273.15 K. The step size is the same on the two scales.',
      'Think back to ethanol and dimethyl ether. Does counting atoms tell you which atoms are connected?',
    ],
    checks: [
      number(
        'Convert 25.00 °C to kelvin.',
        298.15,
        'K',
        'The kelvin and Celsius scales have the same increment. Add the offset of 273.15.',
        0.001,
      ),
      choice(
        'Why can molecular formula be an unsafe join key?',
        'Different isomers can share a formula',
        'A formula always specifies temperature',
        'All samples have identical purity',
        'Atom counts alone do not fix connectivity or stereochemistry.',
      ),
    ],
    recall: [
      'Why retain raw values after converting units?',
      'To audit the transformation and recover from incorrect source assumptions.',
    ],
  },
  {
    id: 'features',
    session: sessions.features,
    tutorial: tutorials.features,
    further: further.features,
    title: 'From structures to features',
    ask: 'What molecular information survives when a graph becomes a vector?',
    idea: 'A descriptor turns a chemical structure into a number. Examples include molar mass, count of heavy atoms and number of hydrogen-bond donors. A binary fingerprint records the presence of chosen structural patterns. Distinct structures can share the same descriptor vector. The representation sets a ceiling on what the model can distinguish.\n\nFor binary fingerprints the Tanimoto similarity counts shared active bits divided by the number active in either vector. A value of one means the chosen bit sets match. Collisions and omitted features can still hide structural differences.',
    rule: 'T(A,B) = |A ∩ B| / |A ∪ B| for a nonempty union',
    revisit: 'schema',
    pause:
      'Could a different descriptor distinguish two molecules with the same fingerprint? Name a chemical detail it could encode.',
    worked: [
      'Let A activate bits {1, 2, 5, 8} and B activate {2, 5, 7}.',
      'Their intersection contains two bits and the union contains five. The similarity is 2 / 5 = 0.40.',
      'A new descriptor could separate molecules that these bits treat alike. Record the fingerprint definition with every score.',
    ],
    connection:
      'Test features for invariance to atom renumbering and rigid rotation when the target is a scalar molecular property. Decide explicitly how to handle two empty bit sets.',
    hints: [
      'The denominator is already the union. Avoid counting the shared bits a second time.',
      'Draw the bonds around the oxygen in each structure. Which descriptor records that local difference?',
    ],
    checks: [
      number(
        'Two fingerprints share 3 active bits out of 6 in their union. What is their Tanimoto similarity?',
        0.5,
        '',
        'Divide the intersection size by the union size. Three shared bits out of six give 0.5.',
      ),
      choice(
        'Which feature distinguishes ethanol from dimethyl ether?',
        'Count of O–H groups',
        'Molar mass alone',
        'Count of carbon atoms',
        'Both have formula C₂H₆O. Only ethanol contains an O–H bond.',
      ),
    ],
    recall: [
      'What does a fingerprint similarity of one establish?',
      'The active bit sets match under that representation. Unique chemical identity still needs checking.',
    ],
    lab: 'molecules',
  },
  {
    id: 'split',
    session: sessions.split,
    tutorial: tutorials.split,
    further: further.split,
    title: 'Splitting by chemical family',
    ask: 'A model scores well on a random split. Will it predict a new family of compounds?',
    idea: 'Imagine a spreadsheet with several measurements for each molecule. Training data fit the model. Validation data help choose settings. A final test estimates performance after those decisions are fixed. Allowing test information to influence a decision is a form of leakage.\n\nThe split defines the question. A random row split may place repeats of one molecule in training and test. A group split by identity probes unseen molecules. Holding out entire structural families can pose a harder extrapolation task. A time split tests future observations under historical training.\n\nChoose a split resembling the intended use. Fit scalers, feature selectors and imputation on training records within each fold. Use validation data to choose settings and reserve an untouched test set for a final comparison.',
    rule: 'For disjoint groups     groups(train) ∩ groups(test) = ∅',
    revisit: 'schema',
    pause:
      'When every molecule has five repeats, how many genuinely new molecular identities support the test score?',
    worked: [
      'There are 100 measurements from 20 molecules with five repeats each. A row shuffle can put the same molecule on both sides.',
      'Hold out four whole molecules. This gives 20 test rows and 80 training rows with no shared identity.',
      'The test still contains only four independent molecular identities. Report performance per molecule as well as per row.',
    ],
    connection:
      'Persist group IDs and a split manifest. Compare candidate models on exactly the same test records, preprocessing rules and metric definitions.',
    hints: [
      'Count only the held-out identities. Include every repeat of each one on the same side of the split.',
      'Imagine a new molecule arriving tomorrow. Which observations would already have been available when you fitted the preprocessing?',
    ],
    checks: [
      number(
        'A data set contains 30 molecules with 3 readings each. How many test rows come from holding out 6 entire molecules?',
        18,
        'rows',
        'Six molecules each contribute three records.',
      ),
      choice(
        'When should a fitted feature scaler learn its mean?',
        'From the training partition of each fold',
        'From the full data before splitting',
        'From the test labels',
        'Using the full distribution leaks information from the held-out partition.',
      ),
    ],
    recall: [
      'When would a family-held-out split be useful?',
      'When deployment involves chemical families absent from training.',
    ],
  },
  {
    id: 'baseline',
    session: sessions.baseline,
    tutorial: tutorials.baseline,
    further: further.baseline,
    title: 'A baseline before a model',
    ask: 'How much does a fitted line improve on predicting one constant?',
    idea: 'A baseline gives a meaningful reference score. The training mean minimises squared training error among constant predictions. The training median minimises absolute training error. Choose the loss before comparing models. A physically motivated approximation can be a more demanding baseline.\n\nFor a simple least-squares line, the slope is the sum of paired centred products divided by the sum of squared centred inputs. The intercept passes the line through the two means. If all inputs are identical the slope is unidentified.',
    rule: 'm = Σ(xᵢ−x̄)(yᵢ−ȳ) / Σ(xᵢ−x̄)²     ·     b = ȳ − m x̄',
    revisit: 'split',
    pause:
      'How could you tell whether a fitted slope adds value over the constant prediction? Choose data outside the fit.',
    worked: [
      'Use calibration points (1, 3), (2, 5) and (3, 7). The input and output means are 2 and 5.',
      'The centred product sum is 4 and squared input sum is 2. The line is y = 2x + 1.',
      'For an unused point (4, 8.5) the line predicts 9, with absolute error 0.5. The mean baseline predicts 5, with error 3.5. One test point gives weak evidence.',
    ],
    connection:
      'Include the baseline in the same evaluation function. A one-feature regression can be inspected by plotting the fitted line, observed points and residuals side by side.',
    hints: [
      'Multiply the new input by the slope before adding the constant intercept.',
      'Move a constant prediction a little to the right. For absolute loss the number of observations to either side determines the change.',
    ],
    checks: [
      number(
        'For y = 1.5x + 2, what is the prediction at x = 4?',
        8,
        '',
        'The slope contributes 1.5 × 4 = 6. Add the intercept of 2 to obtain 8.',
      ),
      choice(
        'Which constant minimises total absolute training error?',
        'A training median',
        'The maximum target',
        'A test-set mean',
        'The median minimises the sum of absolute deviations on the training set.',
      ),
    ],
    recall: [
      'What makes an evaluation against a baseline fair?',
      'Both predictors use the same permitted information, held-out examples and scoring rule.',
    ],
  },
  {
    id: 'metrics',
    session: sessions.metrics,
    tutorial: tutorials.metrics,
    further: further.metrics,
    title: 'Error metrics & residuals',
    ask: 'Two models have the same average absolute error. Can one still make much larger mistakes?',
    idea: 'To judge predictions on boiling temperatures, put predictions and observations on the same scale and pair them by sample. A residual compares prediction and observation. Here use predicted minus observed, so positive means overprediction. Mean absolute error treats deviations linearly. Root mean squared error gives larger deviations extra influence and returns to the target units. A mean signed error can conceal cancellation.\n\nInspect residuals by chemical family, target range, source and date. Systematic patterns can indicate missing chemistry or a change in measurement protocol. Small groups need uncertainty estimates, ideally resampled at the level of independent units.',
    rule: 'MAE = mean(|e|)     ·     RMSE = √mean(e²)',
    revisit: 'baseline',
    pause:
      'Redistribute the same total absolute error into one large miss. Which score will penalise that more?',
    worked: [
      'For errors −2, 0 and +2 K, signed mean error is zero. MAE is 4/3 ≈ 1.33 K.',
      'The squared errors sum to eight. RMSE is √(8/3) ≈ 1.63 K.',
      'For errors 0, 0 and 4 K the MAE stays at 1.33 K, but RMSE rises to about 2.31 K.',
    ],
    connection:
      'An evaluation report should include units, sample count, per-group results and a residual plot. Never compare MAE in kelvin directly with a score calculated on a logarithmic target.',
    hints: [
      'For each pair take the distance between prediction and observation. Average the distances, keeping both cases.',
      'Square each error before taking their mean. Only then undo the square with a root.',
    ],
    checks: [
      number(
        'Predicted values are 4 and 10. Observations are 1 and 9. What is MAE?',
        2,
        '',
        'The absolute errors are three and one. Their mean is two.',
      ),
      number('What is RMSE for errors 0 and 4?', 2.828427, '', 'Compute √((0 + 16) / 2).', 0.01),
    ],
    recall: [
      'How can a signed mean error be zero for an inaccurate model?',
      'Positive and negative prediction errors can cancel.',
    ],
  },
  {
    id: 'domain',
    session: sessions.domain,
    tutorial: tutorials.domain,
    further: further.domain,
    title: 'Knowing when to abstain',
    ask: 'How should a model respond to a new molecule far outside the training set?',
    idea: 'An applicability domain describes the region where you have evidence for a model’s use. Check whether features, conditions and chemical families resemble training examples. A distance or similarity threshold is a warning heuristic. Choose the threshold using validation data, then freeze it. Measure coverage and error together on a separate final test set. Close neighbours can have quite different properties.\n\nImagine two models for boiling point. One answers every request. The other declines a quarter of the molecules, including every member of a rare chemical family. A small error on the remaining cases says little about that family. Report which groups were declined and why, alongside the error on the cases the model accepted.',
    rule: 'Coverage = accepted predictions / eligible examples',
    revisit: 'metrics',
    pause:
      'If you require an answer for every case, how should you combine errors from two groups of different sizes?',
    worked: [
      'A model is offered 200 test molecules and accepts 150. Its coverage is 75%.',
      'Accepted cases have MAE 2 K. A retrospective audit of the 50 rejected cases gives MAE 10 K if predictions are forced.',
      'The forced overall MAE is (150 × 2 + 50 × 10) / 200 = 4 K. Quoting 2 K alone hides the selection.',
    ],
    connection:
      'Return a structured result with prediction, units, domain checks, model version and a reason for abstention. Log missing data separately from out-of-domain inputs. Publish a small model card with failure examples.',
    hints: [
      'Begin with the eligible population. Remove the declined cases before computing the percentage served.',
      'The threshold is a tunable choice. Which partition can support tuning while keeping a final independent assessment?',
    ],
    checks: [
      number(
        'A model declines 24 of 120 eligible samples. What percentage does it cover?',
        80,
        '%',
        '96 accepted divided by 120 equals 0.8.',
      ),
      choice(
        'Where should a rejection threshold be chosen?',
        'On validation examples',
        'By repeatedly examining test error',
        'After discarding inconvenient cases',
        'A separate validation set preserves the final test as independent evidence.',
      ),
    ],
    recall: [
      'Which two numbers should accompany an abstaining model’s result?',
      'Coverage and error on the covered set, with the same evaluation population clearly defined.',
    ],
  },
]
