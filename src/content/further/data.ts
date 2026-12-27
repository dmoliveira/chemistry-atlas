import { sample } from '../../labs/model.ts'
import { choice, number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const prediction = (penalty: number) => 50 + (3 * 12) / (6 + penalty)

export const further = {
  schema: {
    title: 'Translate a logarithmic solubility into a mass concentration',
    paragraphs: [
      'Two databases describe the same compound in water at the same temperature and pH. One lists a solubility of 200 mg/L. The other lists log S of −3.00. Can both records be correct?',
      'Check what the logarithm measures. In this dataset log S means the base-ten logarithm of the numerical value of solubility in mol/L. The entry −3.00 corresponds to 10⁻³ mol/L, or one millimole per litre.',
      'The measured molecular form has molar mass 200 g/mol. Multiplying by 0.001 mol/L gives 0.200 g/L, or 200 mg/L. The records agree numerically once the conversion uses the same molecular form.',
      'A log value depends on the reference unit. The logarithm of the numerical concentration in mmol/L would be zero for the very same solution. Substituting that zero into the molar convention would predict a concentration a thousand times too high.',
      'Store the original value, the log base, the reference unit and the identity used to obtain molar mass. Preserve the measurement conditions and source identifier. Matching concentrations are a reason to check for duplicate reports of one experiment before treating them as independent observations.',
    ],
    question: number(
      'A compound of molar mass 150 g/mol has log S = −4.00 with the mol/L convention. What is its solubility in mg/L?',
      15,
      'mg/L',
      'The molar solubility is 0.0001 mol/L. Multiplying by 150 g/mol gives 0.015 g/L. Multiplying by 1,000 converts that to 15 mg/L.',
    ),
    hint: 'Undo the logarithm first. Convert moles to grams with the molar mass, then convert grams to milligrams.',
  },
  features: {
    title: 'Recover information lost by a binary fingerprint',
    paragraphs: [
      'A simple fingerprint stores whether a chain contains a terminal carbon group and whether it contains an internal carbon group. Propane and butane both turn on both bits. The binary similarity is one, even though the chains have different lengths.',
      'Keep the same two features but count how often each appears. In straight-chain propane there are two terminal CH₃ groups and one internal CH₂ group. The count vector is (2, 1). Straight-chain butane has vector (2, 2).',
      'A count-based version of the overlap score adds the smaller count in each position and divides by the sum of the larger counts. For these two molecules the shared count is 2 + 1 = 3. The combined count is 2 + 2 = 4. Their similarity becomes 0.75.',
      'This definition reduces to the familiar intersection divided by union for binary entries. For counts it detects the extra internal group. Two long chains differing by one group can still have very high similarity because the extra count is small relative to the total.',
      'The count vector records local environments at the chosen level of detail. It can still assign identical values to structures with different arrangements. Before training a predictor, check whether molecules sharing a vector have very different measured properties.',
    ],
    question: number(
      'Compare straight-chain propane, with counts (2, 1), to straight-chain pentane, with counts (2, 3). What is their count-based overlap score?',
      0.6,
      '',
      'The smaller counts sum to 2 + 1 = 3. The larger counts sum to 2 + 3 = 5. Divide to get 3 / 5 = 0.60. The binary fingerprint would still report one.',
    ),
    hint: 'For each position take the smaller count for the numerator and the larger count for the denominator.',
  },
  split: {
    title: 'Keep test measurements out of data preparation',
    paragraphs: [
      'A model predicting a material property uses a measured descriptor. Some measurements are missing. The team fills missing entries with the mean of the available readings. The order of those operations affects the validity of the test.',
      'Suppose the training readings are 1, 3 and 5. Their mean is three. A test set contains one missing value and a measured value of nine. A fitted replacement rule uses three for the missing entry and preserves the observed nine.',
      'If you compute the mean before splitting the data, the four available readings give (1 + 3 + 5 + 9) / 4 = 4.5. The missing test value now depends on another test case. A new request would receive different predictions depending on which other requests happened to arrive with it.',
      'The same issue arises when you estimate a scaling factor, select variables or tune a similarity threshold. Fit each learned transformation on the training subset. Apply the stored transformation to validation or test records without refitting it.',
      'During cross-validation each fold has its own training subset. Recompute the replacement rule inside each fold. Then test the pipeline by predicting a single held-out row alone and in a batch. With the same fitted model the result should agree.',
    ],
    question: choice(
      'A new test batch includes a reading of 100 and a row with a missing descriptor. The training readings are still 1, 3 and 5. Which replacement should the deployed model use?',
      'Three, the stored training mean',
      'One hundred, the mean of the new batch',
      '27.25, the mean after combining training and test readings',
      'The learned replacement is fixed at (1 + 3 + 5) / 3 = 3. Using the new batch would change the model input for the missing row. Combining the data would also let held-out observations affect model preparation.',
    ),
    hint: 'Imagine the missing row arrives on its own. Which value can the fitted pipeline supply without seeing any other test request?',
  },
  baseline: {
    title: 'Control how strongly a fitted line responds to a feature',
    paragraphs: [
      'A small set of measurements suggests a steep linear trend. One unusual compound has considerable influence. A ridge regression adds a cost for a steep slope, so the model needs stronger evidence to make a large change in its prediction.',
      'Centre the feature and response by subtracting their training means. Let the feature have mean two and the response have mean 50. Suppose the sum of squared centred features is six and the sum of their products with centred responses is twelve.',
      'Ordinary least squares gives slope 12 / 6 = 2. Ridge regression minimises the sum of squared residuals plus a nonnegative penalty times the square of the slope. With an unpenalised intercept, the slope is 12 / (6 + penalty).',
      'At penalty six the slope becomes one. For a feature value of five, the prediction is 50 + 1 × (5 − 2) = 53. With no penalty the prediction would be 56. Both lines pass through the training means.',
      'Explore how the prediction approaches 50 as the penalty grows. A large penalty can suppress a genuine trend. Use held-out validation data to choose a penalty, and keep the feature units fixed. Rescaling a feature changes the size of the slope needed for the same prediction.',
    ],
    chart: {
      x: 'Slope penalty',
      y: 'Prediction at feature = 5',
      series: [sample('Ridge prediction', 0, 24, prediction, 96)],
      mark: [6, prediction(6)],
      bounds: [50, 56],
    },
    question: number(
      'Keep the same means and sums. What does the model predict at feature value five with a penalty of two?',
      54.5,
      '',
      'The slope is 12 / (6 + 2) = 1.5. The feature is three units above its mean. The predicted response is 50 + 1.5 × 3 = 54.5. It lies between the two earlier predictions.',
    ),
    hint: 'Add the penalty to the denominator of the slope. Then apply the slope to the distance from the mean feature value.',
  },
  metrics: {
    title: 'Score the uncertainty of a chemical prediction',
    paragraphs: [
      'A screening model reports a probability that a compound will pass a solubility threshold. Two models give the same yes or no answers at a cutoff of 0.5. Their probability estimates can still differ in quality.',
      'Code a pass as one and a failure as zero. For each compound subtract the outcome from the predicted probability and square the difference. The mean of these squares is the Brier score for the binary event. A smaller score is better.',
      'Four new compounds give outcomes 1, 0, 1 and 0. The first model reports probabilities 0.9, 0.1, 0.6 and 0.4. Its squared errors are 0.01, 0.01, 0.16 and 0.16. The mean is 0.085.',
      'A second model reports 0.6, 0.4, 0.6 and 0.4. All four classifications are still correct. Each squared error is 0.16, so the score is 0.16. The first model assigns more probability to two outcomes that actually occur.',
      'These four cases illustrate scoring. To assess calibration, gather many cases with similar predicted probabilities and compare the observed passing fraction with the prediction. A score can improve because a model ranks cases better, estimates probabilities better or both.',
    ],
    question: number(
      'A model assigns probability 0.8 to each of four compounds. Three pass and one fails. What is the binary Brier score for these four predictions?',
      0.19,
      '',
      'The three passes each contribute (0.8 − 1)² = 0.04. The failure contributes 0.8² = 0.64. The average is (3 × 0.04 + 0.64) / 4 = 0.19. The confident error contributes most of the score.',
    ),
    hint: 'Calculate the squared error for a pass and for a failure separately. Average over all four outcomes, counting the pass three times.',
  },
  domain: {
    title: 'Build a prediction interval from held-out errors',
    paragraphs: [
      'A model estimates a melting temperature of 40 °C for a new compound. A point estimate alone gives no range for the uncertainty. A separate calibration set can supply a range using errors from compounds the model has never seen.',
      'Keep the fitted model fixed. For nine calibration compounds, suppose the absolute errors in degrees Celsius, sorted from smallest to largest, are 1, 2, 2, 3, 4, 5, 5, 6 and 9. A split conformal interval uses an error selected by its rank.',
      'For target coverage 80%, multiply the number of calibration examples plus one by 0.80. Round up to the next integer when needed. Here 10 × 0.80 gives rank eight. The eighth error is six degrees, so report 40 ± 6 °C, from 34 to 46 °C.',
      'The extra position accounts for a future example. If the calibration and new examples are exchangeable, the new error can occupy any rank among the ten. Using the eighth calibration error as the radius gives at least 80% coverage across repeated draws. Ties can make the interval conservative.',
      'This guarantee concerns the population sampled under those assumptions. It gives no specific coverage rate for a rare chemical family. A change of instrument or an unfamiliar family can break exchangeability. Check performance separately on examples that reflect the intended use.',
    ],
    question: number(
      'For the same nine calibration errors, choose 90% target coverage. What is the upper endpoint in degrees Celsius for a prediction of 40 °C?',
      49,
      '°C',
      'The rank is (9 + 1) × 0.90 = 9. The ninth error is 9 °C. The interval is 40 ± 9 °C, or 31 to 49 °C. Higher target coverage here requires a wider interval.',
    ),
    hint: 'Use the calibration count plus one in the rank calculation. Add the selected absolute error to the point prediction for the upper endpoint.',
  },
} satisfies Record<string, FurtherStudy>
