import type { Tutorial } from './types.ts'

export const tutorials = {
  schema: {
    concept: {
      heading: 'What exactly does one row describe?',
      paragraphs: [
        'A row labelled “water, 100” looks familiar. It might give the boiling temperature in degrees Celsius at a particular pressure. It might give a mass in grams or a percentage in a mixture. A numerical column needs a definition that says which property belongs to which material under which conditions.',
        'A substance name can also be ambiguous. An anhydrous salt and a hydrated form contain different amounts of water per formula unit. A compound can have several structural isomers. A stable identifier helps, but it must refer to the same chemical form as the measured sample.',
        'Now imagine three measurements made on one sample. They share its identity and preparation history. Their individual readings and acquisition times differ. Store the sample as one entity and give each measurement a separate record. This preserves both the relationship and the variation.',
        'A derived value needs a traceable route back to those records. If you correct for an instrument offset, keep the raw reading, calibration version and correction. When the calibration changes you can recompute the result and see which earlier conclusions depended on it.',
      ],
    },
    method: {
      heading: 'Distinguish a bound from a missing value',
      paragraphs: [
        'Consider a concentration column with four entries. The first is 0.020 mM. The second reads below 0.005 mM. The third is blank because no test was run. The fourth is a verified zero in a synthetic control. Each entry carries a different kind of information.',
        'For the first entry, store the observed value. For the second, store an upper bound of 0.005 mM and mark the observation as below the reporting limit. Its possible concentration lies from zero up to that bound in a nonnegative model. A blank has no such numerical constraint.',
        'Suppose you want a simple range for the mean of the three observed cases. Use zero as the lower limit of the bounded reading. The lower mean is 0.020 / 3 ≈ 0.00667 mM. Using the upper limit gives a mean just below 0.025 / 3 ≈ 0.00833 mM.',
        'Replacing the bounded record by a measured zero would collapse this range to its lower edge. Including the missing row as a fourth zero would shift the result again. Make the inclusion rule explicit and preserve limits until you choose a method suited to the analysis.',
      ],
    },
    problem: {
      title: 'Repair a join across instruments and temperatures',
      setup:
        'Sample A has two records at the same temperature and pressure. Instrument one reports 0.120 mmol/L. Instrument two reports 125 µmol/L. Sample B has the same molecular formula but a different structure and a reading below 10 µmol/L. A third instrument lists a temperature rise of 5 °C for A.',
      hint: 'Convert all concentrations to the same unit. Keep sample identity, chemical form and the kind of temperature quantity attached to each value.',
      parts: [
        [
          'Compare the readings on A and state their difference.',
          'The second reading is 0.125 mmol/L. The difference is 0.005 mmol/L, or 5 µmol/L. Their ordinary mean is 0.1225 mmol/L. Whether the difference is significant requires calibration and uncertainty information.',
        ],
        [
          'How should the record for B be stored? Should it be included as a replicate of A?',
          'The bound is 0.010 mmol/L. Store the comparison operator and the limit separately from an exact reading. B has different connectivity and a different sample identity. It belongs in a separate group even if a formula-based search returns both structures.',
        ],
        [
          'What is the temperature rise in kelvin? Propose a validation test for the importer.',
          'A rise of 5 °C is a rise of 5 K. Adding 273.15 applies to absolute temperatures. Supply two labelled inputs, an absolute temperature of 5 °C and a rise of 5 °C. The converter should produce 278.15 K for the first and 5 K for the second.',
        ],
      ],
    },
  },
  features: {
    concept: {
      heading: 'Which neighbours can a fingerprint recognise?',
      paragraphs: [
        'A molecular graph has atoms as vertices and bonds as edges. A descriptor might count every carbon atom or every oxygen atom. Two molecules can agree on both counts while putting the oxygen in completely different surroundings. A local pattern can preserve some of that missing structure.',
        'Start at one atom and label its element. Expand the neighbourhood by one bond and include the identities of the attached atoms and the bond orders. Expanding again adds their neighbours. This gives a family of patterns ranging from individual elements to larger local environments.',
        'A binary fingerprint records whether a pattern appears at least once. A count fingerprint can also distinguish one occurrence from three. A fixed-length representation may map multiple patterns to the same position. This saves space and can introduce collisions.',
        'The best representation depends on the target. A descriptor for oxygen environments may help separate compounds that form different intermolecular interactions. A prediction sensitive to handedness also needs stereochemical information. Inspect which chemical distinctions the feature map can express before choosing a model.',
      ],
    },
    method: {
      heading: 'Compute similarity from counts of active bits',
      paragraphs: [
        'Suppose one molecule activates ten bits and another activates eight. Six are shared. Adding the counts gives eighteen, but that includes the shared bits twice. Subtract six to obtain twelve distinct active bits in the union.',
        'The Tanimoto similarity for these binary sets is 6 / 12 = 0.50. The six shared patterns account for more than half of each individual set. The union denominator also counts patterns present in only one molecule.',
        'Now add twenty inactive positions to both vectors. The intersection and union of the active bits stay fixed. The similarity stays at 0.50. A measure that counted all the shared zeros could appear to improve merely because the vectors became longer.',
        'If both active sets are empty, the union is zero. The ratio is undefined. Decide how to handle such records explicitly. An empty fingerprint might mean a small molecule with no recognised features or a failed structure import. Those cases deserve different treatment.',
      ],
    },
    problem: {
      title: 'Test a fingerprint on two isomers',
      setup:
        'A toy fingerprint has bits for carbon, oxygen, a carbon–carbon bond, an oxygen-bound hydrogen and an oxygen between two carbons. Compare ethanol, with two adjacent carbons and one hydroxyl group, with dimethyl ether, which has two carbons joined through oxygen. Ignore other patterns.',
      hint: 'Write down the active bits for each substance. First use only the two element bits. Then include the local bond patterns.',
      parts: [
        [
          'Find the similarity using only the two element bits.',
          'Both molecules contain carbon and oxygen. Their two active sets are identical, giving an intersection and union of size two. Similarity is one. The representation has discarded the connectivity difference.',
        ],
        [
          'Find the similarity using all five bits.',
          'Ethanol activates carbon, oxygen, carbon–carbon and oxygen-bound hydrogen. Dimethyl ether activates carbon, oxygen and the oxygen bridge. The intersection has two bits and the union five, so the similarity is 0.40.',
        ],
        [
          'Suppose the two oxygen-environment bits collide in a shorter fingerprint. How does the score change?',
          'Both molecules would now share the merged oxygen bit as well as the two element bits. The union contains those three plus the carbon–carbon bit, giving 3 / 4 = 0.75. The rise comes from the mapping. A higher score can hide a chemically relevant distinction.',
        ],
      ],
    },
  },
  split: {
    concept: {
      heading: 'How can a model recognise a test sample it has already seen?',
      paragraphs: [
        'A chemical dataset can contain several observations of one compound. They might come from multiple runs, different temperatures or several instruments. A model can learn a compound’s typical value from the training rows and use it to predict a nearby test row.',
        'That can be a valid task if the intended use is another measurement of a known compound. For a new molecule, the model lacks that history. The same score then answers the wrong question. The independent unit should match what will be unfamiliar at deployment.',
        'Grouping by molecule may still leave very similar relatives on both sides. Holding out a chemical family tests a broader change. For a future batch from the same process, a chronological split might instead be the most informative test.',
        'Preprocessing can also pass information across a split. If the entire dataset determines an average used to fill blanks, the test records have influenced a training decision. Estimate those quantities from the training subset and apply the resulting transformation to the other subsets.',
      ],
    },
    method: {
      heading: 'Estimate the chance that a compound crosses a random split',
      paragraphs: [
        'A compound has five repeated measurements. Assign each row independently to training with probability 0.8 and to test with probability 0.2. All five go to training with probability 0.8 raised to the fifth power, or 0.32768.',
        'All five go to test with probability 0.2 raised to the fifth power, or 0.00032. The remaining probability is 1 − 0.32768 − 0.00032 = 0.672. About two thirds of compounds can occur on both sides of this random split.',
        'From the perspective of a randomly selected test row, the risk looks even larger. Its four companion rows each have probability 0.2 of being in test. The probability of at least one companion in training is 1 − 0.2⁴ = 0.9984.',
        'A group split assigns all rows for an identity together. The overlap probability becomes zero for that identity definition. Verify the actual sets after splitting, because alternate names or different encodings of the same structure can defeat a grouping rule based only on raw text.',
      ],
    },
    problem: {
      title: 'Design a test for unfamiliar chemical families',
      setup:
        'A dataset contains 12 families. Each family has four molecules, each with three repeated measurements. A team wants a final test on two whole families and a validation set on two other whole families. The remaining families are for training.',
      hint: 'Count the independent groups before counting rows. Keep all measurements for any one molecule together with its family.',
      parts: [
        [
          'Calculate the numbers of families, molecules and rows in each partition.',
          'Training has eight families, 32 molecules and 96 rows. Validation has two families, eight molecules and 24 rows. Test has the same counts as validation but different families. The three row counts add to 144.',
        ],
        [
          'A colleague proposes choosing the best model by comparing the two test families repeatedly. What changes in the interpretation?',
          'The choice would depend on the test data, so those families would now serve as validation evidence. Choose the model using the designated validation families. Freeze the decision before evaluating the final two families. If the test influenced selection, obtain fresh evaluation groups.',
        ],
        [
          'Why should a report include the number of families as well as the number of test rows?',
          'The 24 rows represent only two unfamiliar families. A high score on one large or easy family could dominate the result. Report performance by family and the variation across groups. With just two groups, estimates of performance on other families remain uncertain.',
        ],
      ],
    },
  },
  baseline: {
    concept: {
      heading: 'Which simple prediction is the right comparison?',
      paragraphs: [
        'Imagine predicting a material property for every new sample by returning the same value. If the goal is to minimise squared error, a natural choice is the training mean. Moving the constant above or below the mean increases the sum of squared distances.',
        'For absolute error, consider moving the constant a little to the right. Distances to values on the left grow while distances to values on the right shrink. The best location has at least half of the observations on each side or at the constant itself. This is a median.',
        'For the values 2, 3 and 16, the mean is seven while the median is three. The large observation pulls the mean upward. A model compared against a poorly chosen constant can appear more useful than it is for the stated loss.',
        'A stronger baseline can use a simple physical rule. If a sensor should have a known response at zero concentration, a line anchored at that value may be useful. Estimate any unknown parameters on the training data and evaluate every candidate on the same unseen observations.',
      ],
    },
    method: {
      heading: 'Derive the slope by centring both variables',
      paragraphs: [
        'Let each input be its departure from the mean input. Do the same for the observed response. A fitted line with an intercept passes through the two means, so the centred line needs only a slope. Its predicted departure is the slope times the input departure.',
        'Square each prediction error and add them. The result contains the sum of squared response departures, minus twice the slope times the sum of paired products, plus the squared slope times the sum of squared input departures.',
        'This is a quadratic in the slope. Its minimum occurs when the slope times the sum of squared input departures equals the sum of paired products. Dividing gives the least-squares slope. If every input is identical, the denominator vanishes and the data cannot identify a slope.',
        'For inputs 0, 1 and 2 and responses 2, 3 and 7, the centred inputs are −1, 0 and 1. The response mean is four. The paired products sum to five and the squared inputs sum to two. The slope is 2.5 and the intercept is 4 − 2.5 = 1.5.',
      ],
    },
    problem: {
      title: 'Check whether a fitted line earns its complexity',
      setup:
        'Three training cases have input and response pairs (0, 2), (1, 3) and (2, 7). Three independent test cases are (0, 3), (1, 4) and (2, 5). Compare a least-squares line, a training mean and a training median. Use mean absolute error on the test cases.',
      hint: 'Fit each prediction rule on the three training cases. Write the predictions for the three test inputs before calculating the errors.',
      parts: [
        [
          'Find the fitted line and the two constant baselines.',
          'The training means are one and four. The centred product sum is five and the squared input sum is two. The line has slope 2.5 and intercept 1.5. The mean constant is four and the median constant is three.',
        ],
        [
          'Compare the three test scores.',
          'The line predicts 1.5, 4 and 6.5, giving absolute errors 1.5, 0 and 1.5. Its mean error is 1. The mean constant gives errors 1, 0 and 1, averaging about 0.667. The median constant gives 0, 1 and 2, averaging 1. The training mean wins on these test data.',
        ],
        [
          'Can you now fit a new line to the test cases and use its score as a final estimate?',
          'A line through the test cases would fit them perfectly because their responses rise by one at each step. That would use the evaluation observations for fitting. The result can guide a new experiment. Reserve other independent cases to estimate the performance of the revised model.',
        ],
      ],
    },
  },
  metrics: {
    concept: {
      heading: 'Who gets the most weight in an error report?',
      paragraphs: [
        'Imagine a benchmark with ten measurements of one compound and one measurement of another. A row average gives the first compound ten times the influence. That may be suitable when each row represents a future request. It can obscure performance across distinct chemical identities.',
        'To give every molecule equal influence, calculate its mean error first and then average those molecular means. The two approaches agree when each molecule has the same number of observations. They can diverge sharply with uneven replication.',
        'An average also hides the direction of a mistake. A model may consistently overpredict one class and underpredict another. Plot the signed errors by group. A near-zero global mean can coexist with a clear bias in every important subgroup.',
        'The final choice depends on what the prediction controls. If every sample must meet an engineering tolerance, report the fraction within tolerance and the largest miss. If large deviations dominate the cost, inspect squared-error measures and the individual failures.',
      ],
    },
    method: {
      heading: 'Decompose squared error into bias and variation',
      paragraphs: [
        'Suppose the signed errors are −1, +1, +3 and +5 K. Their mean is +2 K. The mean of their squares is (1 + 1 + 9 + 25) / 4 = 9 square kelvin. The root mean squared error is 3 K.',
        'Subtract the mean from each error. The centred values are −3, −1, +1 and +3 K. Their mean square is five. The squared bias is four. Adding these contributions recovers the original mean square of nine.',
        'The decomposition works because the centred errors sum to zero. When you square the sum of a centred error and the mean, the cross terms cancel on averaging. Use the population divisor for this identity, since it describes the observed set of errors.',
        'Subtracting a known constant bias of two from every prediction would leave a root mean squared error of about 2.24 K on these observations. Estimate any correction on separate calibration data. A bias measured on a test set should be reported before it becomes a model update.',
      ],
    },
    problem: {
      title: 'Compare row and molecule averages',
      setup:
        'A boiling-point model makes four predictions for molecule A with errors +1, +1, −1 and −1 K. It makes one prediction for molecule B with error +6 K. Errors are predicted minus observed. The operating tolerance is an absolute error of at most 2 K.',
      hint: 'Compute the absolute errors before averaging. Then give each molecule equal weight by averaging its own errors first.',
      parts: [
        [
          'Calculate the row-level signed mean, mean absolute error and root mean squared error.',
          'The signed errors sum to six, so the mean is +1.2 K. Absolute errors sum to ten, giving 2 K. The squared errors sum to forty, so the root mean squared error is the square root of eight, about 2.83 K.',
        ],
        [
          'Find the molecule-weighted mean absolute error and the proportion of rows within tolerance.',
          'The molecular mean absolute errors are 1 K for A and 6 K for B. Their average is 3.5 K. Four of five rows are inside tolerance, or 80%. Only one of the two molecules passes on all its observations.',
        ],
        [
          'If a service will handle mostly molecules like B, which number would you emphasise?',
          'Show the 6 K error for B and the fact that it exceeds the operating tolerance. The row-level mean of 2 K is dominated by repeats of A. A single B observation cannot characterise a whole chemical family, so obtain more representative examples before estimating future performance.',
        ],
      ],
    },
  },
  domain: {
    concept: {
      heading: 'What happens to requests the model declines?',
      paragraphs: [
        'A prediction service receives a new molecule and a measurement condition. It may have seen close chemical neighbours but never at that pressure. A structure-only similarity score can miss this change. A useful applicability check examines both chemical identity and the requested conditions.',
        'Declining a request can be the right choice if a more reliable measurement is available. That decision also has a cost. A laboratory may need extra time or a human reviewer may have limited capacity. A low error on accepted predictions can coexist with a long queue of unresolved requests.',
        'An error report should identify the denominator of each statistic. Coverage counts accepted requests out of all eligible ones. Conditional error uses only the accepted requests. A separate service-level measure can count how many of the original requests receive an answer inside tolerance.',
        'To evaluate a rule fairly, decide what happens after rejection. If a second model handles the difficult cases, evaluate its actual performance on those cases. If the service simply abstains, record the unresolved fraction. The interpretation depends on the end-to-end process.',
      ],
    },
    method: {
      heading: 'Turn an error threshold into a decision rule',
      paragraphs: [
        'Imagine a validation population of one hundred eligible requests. A strict policy answers sixty and makes six errors beyond tolerance. A broader policy answers ninety and makes eighteen errors beyond tolerance. Each policy is evaluated on the same original population.',
        'The strict policy has coverage 60% and a failure fraction of 6 / 60 = 10% among accepted cases. The broader policy has coverage 90% and a failure fraction of 18 / 90 = 20%. The accepted fraction and the conditional error move in opposite directions.',
        'Count successful answers across the entire population. The first policy has 60 − 6 = 54. The second has 90 − 18 = 72. A team requiring seventy successful automatic answers per hundred would prefer the broader policy under these observations.',
        'A team with a hard limit of 15% failures among accepted answers would choose the strict policy. Specify the requirement before selecting the threshold. Then repeat the evaluation on data held aside from the choice and check whether the improvement persists across important groups.',
      ],
    },
    problem: {
      title: 'Choose a policy under a review budget',
      setup:
        'A validation set contains 120 eligible predictions. Policy A accepts 90, of which 6 exceed tolerance. Policy B accepts 108, of which 12 exceed tolerance. A failed automatic answer costs five units and a referral for manual review costs two. Assume a reviewed request is resolved correctly.',
      hint: 'For each policy, count failures and referrals separately. Divide failures by accepted requests only when computing the conditional failure fraction.',
      parts: [
        [
          'Compare coverage, conditional failure rates and successful automatic answers.',
          'A covers 90 / 120 = 75%, with 6 / 90 ≈ 6.7% failures among accepted cases and 84 successes. B covers 90%, with 12 / 108 ≈ 11.1% failures and 96 successes. The broader rule handles more requests but leaves more mistakes.',
        ],
        [
          'Find the total cost for each policy and apply a limit of twenty manual reviews.',
          'A requires 30 referrals and costs 6 × 5 + 30 × 2 = 90 units. B requires 12 referrals and costs 12 × 5 + 12 × 2 = 84 units. B is cheaper under these assumptions and fits the twenty-review limit. A exceeds the available review capacity.',
        ],
        [
          'At what cost of a failed prediction would the two policies tie? What evidence should accompany the choice?',
          'B makes six additional mistakes while avoiding eighteen referrals. The saved review cost is 36 units. Dividing by six gives a tie at six units per failure. Above that cost, A would be cheaper if enough reviews were available. Check the chosen rule on an untouched set and report the outcomes by chemical family.',
        ],
      ],
    },
  },
} satisfies Record<string, Tutorial>
