import { tutorials } from './tutorials/rates.ts'
import { further } from './further/rates.ts'
import { sessions } from './sessions/rates.ts'
import { type Lesson, choice, number } from './schema.ts'
export const rates: Lesson[] = [
  {
    id: 'rates',
    session: sessions.rates,
    tutorial: tutorials.rates,
    further: further.rates,
    title: 'Reading a reaction rate',
    ask: 'Why do two sensors watching the same reaction report different slopes?',
    idea: 'An average rate is a change in concentration divided by an elapsed time. Reactant concentrations fall, so a minus sign gives a positive disappearance rate for a forward reaction. Product concentrations rise. At fixed volume, divide each signed slope by its stoichiometric coefficient to obtain a common reaction rate.\n\nAn instantaneous rate is the tangent slope at one time. A short measurement window follows rapid changes more closely but also amplifies measurement noise. Plot the trace before choosing a window.',
    rule: 'For 2A → B     rate = −½ Δ[A]/Δt = Δ[B]/Δt',
    revisit: 'molarity',
    pause:
      'If the reaction consumes two A for each B formed, should the rise in B match the full fall in A?',
    worked: [
      'In 20 s, A falls from 0.80 M to 0.60 M. Its signed slope is −0.010 M/s.',
      'The disappearance rate of A is 0.010 M/s. Two A are used for each B.',
      'The mean reaction rate is 0.005 M/s. B should rise by 0.100 M in that interval.',
    ],
    connection:
      'Two noisy sensors can check one another. Scale each trace by its coefficient and compare slopes. A persistent mismatch might indicate another reaction or an unaccounted volume change.',
    hints: [
      'Calculate the amount of concentration lost over the interval. Report disappearance as a positive rate.',
      'The uncertainty in the numerator stays roughly fixed. What does dividing by a smaller time do to its effect?',
    ],
    checks: [
      number(
        'A falls from 1.0 M to 0.7 M in 10 s. What is its mean disappearance rate?',
        0.03,
        'M/s',
        'Subtract the final concentration from the initial and divide by time.',
        0.0001,
      ),
      choice(
        'What usually happens to a two-point slope estimate as the time interval shrinks at fixed measurement noise?',
        'Noise has greater influence',
        'Noise disappears',
        'The reaction stops',
        'The same concentration error is divided by a smaller time interval.',
      ),
    ],
    recall: [
      'How can a reactant and product have different rates of concentration change?',
      'Stoichiometric coefficients determine how many molecules of each change per reaction event.',
    ],
  },
  {
    id: 'orders',
    session: sessions.orders,
    tutorial: tutorials.orders,
    further: further.orders,
    title: 'Finding a rate law from data',
    ask: 'When concentration doubles and the initial rate quadruples, what exponent fits?',
    idea: 'A rate law links a measured rate to concentrations and a rate constant k. In a power law each exponent is the order for its species. Overall order is their sum. For an overall chemical equation those exponents usually need experimental evidence. A single elementary step has additional mechanistic constraints.\n\nCompare runs at the same temperature and vary one concentration at a time. Taking the ratio cancels k and every unchanged factor. Check that the fitted law predicts a run that was not used to infer the exponents.',
    rule: 'rate = k[A]ᵐ[B]ⁿ     ·     rate₂ / rate₁ = ([A]₂ / [A]₁)ᵐ at fixed [B]',
    revisit: 'rates',
    pause:
      'Use your exponent to predict a third run. What factor in rate would a threefold increase in A give?',
    worked: [
      'At [A] = 0.10 M and fixed [B], rate is 0.002 M/s. At 0.20 M the rate is 0.008 M/s.',
      'The rate ratio is 4 and the concentration ratio is 2. Solve 2ᵐ = 4 to get m = 2.',
      'Tripling A relative to the first run predicts a ninefold rise, to 0.018 M/s.',
    ],
    connection:
      'A log–log slope estimates a power-law exponent from many observations. Logs require positive values. Record how you treat observations below detection instead of silently discarding them.',
    hints: [
      'Find the exponent that makes the concentration factor raised to that power equal the observed rate factor.',
      'Read off every concentration exponent, including an unwritten one. Overall order combines them by addition.',
    ],
    checks: [
      number(
        'Tripling A at fixed B triples the rate. What is the order in A?',
        1,
        '',
        'Three to the first power is three.',
      ),
      number(
        'What is the overall order for rate = k[A]²[B]?',
        3,
        '',
        'The exponent for A is two. B has an implicit exponent of one. Their sum is three.',
      ),
    ],
    recall: [
      'Why hold the other concentrations fixed in an initial-rate comparison?',
      'Their factors cancel in the rate ratio, isolating one exponent.',
    ],
  },
  {
    id: 'halflife',
    session: sessions.halflife,
    tutorial: tutorials.halflife,
    further: further.halflife,
    title: 'First-order decay & half-life',
    ask: 'If half the molecules react in ten seconds, how many remain after another ten?',
    idea: 'In a first-order process each surviving molecule has the same chance per unit time to react at constant conditions. The population falls, so the absolute number reacting per second falls too. Solving the rate equation gives an exponential curve.\n\nThe half-life is the time required to halve the current amount. It is independent of starting concentration for a constant first-order rate constant. A logarithmic plot of the concentration ratio against time should be linear, with slope −k.',
    rule: '[A]ₜ = [A]₀ exp(−kt)     ·     t½ = ln 2 / k',
    revisit: 'orders',
    pause: 'After one and a half half-lives, between which two amounts must the answer lie?',
    worked: [
      'Start at 80 mmol with a half-life of 10 s. The rate constant is 0.693 / 10 ≈ 0.0693 s⁻¹.',
      'At 10, 20 and 30 s the amounts are 40, 20 and 10 mmol.',
      'At 15 s use 80 × 2^(−1.5) ≈ 28.3 mmol. The halfway time between two readings gives a geometric mean.',
    ],
    connection:
      'A loop that subtracts a constant amount per tick eventually goes negative. For first-order loss, multiply the current value by exp(−kΔt). This update stays positive for any finite positive step in exact arithmetic.',
    hints: [
      'Make a table with the starting amount in row zero. Halve the previous entry once for each elapsed interval.',
      'Use the time for which k times time equals the natural logarithm of two. Check that reciprocal seconds cancel.',
    ],
    checks: [
      number(
        'A sample starts at 96 mmol. How much remains after four half-lives?',
        6,
        'mmol',
        'Each interval halves the previous amount. Divide 96 mmol by 2⁴ = 16.',
      ),
      number(
        'For k = 0.231 s⁻¹ use ln 2 ≈ 0.693. Find the half-life.',
        3,
        's',
        'Divide 0.693 by 0.231.',
        0.01,
      ),
    ],
    recall: [
      'Which quantity is constant over successive half-lives?',
      'The fraction remaining, one half of the previous amount.',
    ],
  },
  {
    id: 'activation',
    session: sessions.activation,
    tutorial: tutorials.activation,
    further: further.activation,
    title: 'Activation barriers & catalysts',
    ask: 'Why can a small temperature change produce a large change in reaction time?',
    idea: 'Many reactions must pass through high-energy configurations. The Arrhenius equation models the rate constant with an activation energy Eₐ and a prefactor A. Heating increases the fraction of encounters able to cross a positive barrier. This approximation is most useful over ranges with the same mechanism.\n\nA catalyst provides an alternative pathway and is regenerated overall. It can speed both forward and reverse processes. It changes how soon equilibrium is reached while leaving the equilibrium constant at that temperature unchanged.',
    rule: 'k = A exp(−Eₐ / RT)     ·     slope of ln k vs 1/T = −Eₐ / R',
    revisit: 'rates',
    pause:
      'If the fitted slope is negative, what sign should the activation energy have? How would you report it in kJ/mol?',
    worked: [
      'A fitted straight line has slope −6,000 K on a plot of ln k against 1/T.',
      'Multiply its negative by R = 8.314 J/(mol·K). The activation energy is 49,884 J/mol.',
      'Report 49.9 kJ/mol. A positive activation energy agrees with k increasing as temperature rises.',
    ],
    connection:
      'Accelerated ageing studies extrapolate reaction rates. A straight-line fit at high temperature can fail at room temperature if another degradation mechanism takes over.',
    hints: [
      'The slope equals −Eₐ/R. Isolate Eₐ first in joules per mole and then convert to kilojoules per mole.',
      'Compare the starting and ending states with and without the catalyst. Think about what happens between them.',
    ],
    checks: [
      number(
        'An Arrhenius plot of ln k against 1/T has slope −4,000 K. With R = 8.314 J/(mol·K), what is Eₐ in kJ/mol?',
        33.256,
        'kJ/mol',
        'Multiply 4,000 by 8.314 then divide by 1,000.',
        0.05,
      ),
      choice(
        'What does a catalyst change at a fixed temperature?',
        'The path and rate',
        'The equilibrium constant',
        'The net stoichiometry required by conservation',
        'The catalyst changes the kinetic pathway without changing endpoint free energies.',
      ),
    ],
    recall: [
      'Why is the temperature in the exponential measured in kelvin?',
      'The factor RT represents a thermal energy scale that uses absolute temperature.',
    ],
    lab: 'arrhenius',
  },
  {
    id: 'equilibrium',
    session: sessions.equilibrium,
    tutorial: tutorials.equilibrium,
    further: further.equilibrium,
    title: 'Dynamic equilibrium & Q',
    ask: 'If concentration traces are flat, have all molecular reactions stopped?',
    idea: 'At dynamic equilibrium the forward and reverse rates match. Individual events continue. Concentrations stay steady and can be very different from one another. A steady state sustained by flows can also have constant concentrations, so a flat reading alone is insufficient evidence.\n\nThe reaction quotient Q compares product and reactant activities raised to their stoichiometric powers. At equilibrium Q equals K. In a dilute solution, approximate each activity by concentration divided by its standard concentration. Omit pure solids and liquids in their standard states because their activities are one.',
    rule: 'For A ⇌ 2B     Q = a(B)² / a(A)     ·     Q < K favours products',
    revisit: 'ratios',
    pause:
      'Which change in the numerator and denominator would bring the ratio toward K? Must the amounts become equal?',
    worked: [
      'Use activities a(A) = 0.50 and a(B) = 0.20. The quotient is 0.20² / 0.50 = 0.080.',
      'If K = 0.32, then Q is too small. A net forward change raises B and lowers A.',
      'Both changes increase Q until Q = K. The final amount of A need not equal that of B.',
    ],
    connection:
      'Use ln Q − ln K as a residual when solving for positive equilibrium concentrations spanning many orders of magnitude. Also check the independent atom balances.',
    hints: [
      'Put the product activity on top and the reactant activity below. Read each coefficient as an exponent.',
      'To reach equilibrium the quotient must fall. Ask which direction removes material from the numerator.',
    ],
    checks: [
      number(
        'For A ⇌ B, a(A) = 0.25 and a(B) = 0.75. What is Q?',
        3,
        '',
        'Divide product activity by reactant activity.',
      ),
      choice(
        'Which direction is favoured when Q > K?',
        'Reverse',
        'Forward',
        'Neither, for any Q',
        'A reverse change consumes products and lowers Q towards K.',
      ),
    ],
    recall: [
      'What is equal at dynamic equilibrium?',
      'The rates of forward and reverse reaction, expressed on the same stoichiometric basis.',
    ],
    lab: 'equilibrium',
  },
  {
    id: 'shifts',
    session: sessions.shifts,
    tutorial: tutorials.shifts,
    further: further.shifts,
    title: 'Predicting equilibrium shifts',
    ask: 'Will squeezing a gas mixture always increase the amount of product?',
    idea: 'A pressure change matters through the partial pressures in Q. Compress an ideal gas mixture at fixed temperature and all its partial pressures initially increase by the same factor. Compare the powers in the numerator and denominator to find the net effect. At constant volume, adding an inert ideal gas leaves the reacting partial pressures unchanged.\n\nChanging temperature can change K itself. Raising temperature generally favours the endothermic direction. For a quantitative result you need the equilibrium constant at the new temperature and the material balances.',
    rule: 'At fixed T, K is unchanged by a composition or volume perturbation.',
    revisit: 'equilibrium',
    pause:
      'Did compression multiply the numerator or denominator by a larger factor? Use that comparison to predict direction.',
    worked: [
      'For N₂ + 3H₂ ⇌ 2NH₃, start at equilibrium. Halve the volume while keeping temperature fixed.',
      'Instantaneously all partial pressures double. The numerator of Q gains 2² and the denominator gains 2⁴.',
      'Q becomes K / 4. Forward reaction is favoured. This side also has fewer gas molecules per reaction event.',
    ],
    connection:
      'When writing a solver, separate the instant physical change from the later chemical adjustment. Changing both at once can hide which variable drove the response.',
    hints: [
      'Write Q as a ratio of the two partial pressures. Multiply both by the same factor before simplifying.',
      'Distinguish the current mixture, described by Q, from the equilibrium value K. Which change affects the thermodynamics?',
    ],
    checks: [
      choice(
        'For A(g) ⇌ B(g), what does ideal isothermal compression do to Q?',
        'It leaves Q unchanged',
        'It always doubles Q',
        'It drives Q to zero',
        'The same pressure multiplier appears once above and once below the fraction.',
      ),
      choice(
        'Which change can alter K for a fixed reaction and standard states?',
        'Changing temperature',
        'Adding catalyst',
        'Adding reactant at fixed temperature',
        'K is linked to the standard reaction free energy and temperature.',
      ),
    ],
    recall: [
      'Why does adding an inert ideal gas at fixed volume and temperature leave equilibrium unchanged?',
      'Each reacting partial pressure still equals its original nᵢRT/V.',
    ],
    lab: 'equilibrium',
  },
]
