import { number } from '../content/schema'
import { byId, course } from '../content/course'

/** Each question draws fresh input values. Passing an RNG makes every variant testable. */
export function drill(chapter: string, rng = Math.random) {
  const pick = (n: number) => 1 + Math.floor(rng() * n)
  const a = pick(9) + 1,
    b = pick(6) + 1,
    c = pick(5)
  const data = {
    matter: [
      'density',
      number(
        'A film has a mass of ' + a * b + ' g and volume ' + b + ' cm³. Calculate its density.',
        a,
        'g/cm³',
        'Divide the mass ' + a * b + ' g by ' + b + ' cm³.',
      ),
    ],
    atoms: [
      'identity',
      number(
        'An isotope has ' + a + ' protons and mass number ' + (2 * a + c) + '. How many neutrons?',
        a + c,
        'neutrons',
        'Subtract ' + a + ' protons from ' + (2 * a + c) + ' nucleons.',
      ),
    ],
    bonds: [
      'lewis',
      number(
        'An alkane has ' +
          a +
          ' carbon atoms and ' +
          (2 * a + 2) +
          ' hydrogen atoms. How many valence electrons are available for its Lewis structure?',
        6 * a + 2,
        'electrons',
        'Each carbon supplies four electrons and each hydrogen supplies one. Add 4 × ' +
          a +
          ' and ' +
          (2 * a + 2) +
          '.',
      ),
    ],
    reactions: [
      'limiting',
      number(
        'For 2A + B → 3C, a model starts with ' +
          2 * a +
          ' mol A and ' +
          b +
          ' mol B. Find the maximum amount of C.',
        3 * Math.min(a, b),
        'mol',
        'The extent is the lesser of ' + a + ' and ' + b + ' mol. Multiply by three.',
      ),
    ],
    mixtures: [
      'dilution',
      number(
        'A ' +
          a +
          ' mM stock of volume ' +
          c * 10 +
          ' mL is diluted to ' +
          b * c * 10 +
          ' mL. Estimate the new concentration.',
        a / b,
        'mM',
        'The dilution factor is ' + b + '. Divide ' + a + ' mM by this factor.',
        0.005,
      ),
    ],
    energy: [
      'heat',
      number(
        'A ' +
          a +
          ' g sample has c = ' +
          b +
          ' J/(g·K). How much energy raises its temperature by ' +
          c +
          ' K?',
        a * b * c,
        'J',
        'Use q = mcΔT and multiply ' + a + ' × ' + b + ' × ' + c + '.',
      ),
    ],
    rates: [
      'halflife',
      number(
        'A first-order sample starts at ' +
          16 * a +
          ' mmol with a ' +
          b +
          ' s half-life. Find the amount after ' +
          b * c +
          ' s.',
        (16 * a) / 2 ** c,
        'mmol',
        'There are ' + c + ' half-lives. Divide the initial amount by ' + 2 ** c + '.',
      ),
    ],
    acids: [
      'titration',
      number(
        'A strong monoprotic acid sample has volume ' +
          b * c * 10 +
          ' mL and concentration ' +
          a +
          ' mM. What volume of ' +
          b +
          ' mM strong monobasic titrant gives equivalence?',
        10 * a * c,
        'mL',
        'The volume ratio is acid concentration divided by base concentration. Multiply the acid volume by ' +
          a +
          ' / ' +
          b +
          '.',
      ),
    ],
    cells: [
      'capacity',
      number(
        'A model pack rated at ' +
          a +
          ' V and ' +
          b +
          ' Ah powers a ' +
          c +
          ' W load. Estimate ideal runtime.',
        (a * b) / c,
        'h',
        'Divide ' + a * b + ' Wh by ' + c + ' W.',
        0.005,
      ),
    ],
    carbon: [
      'chains',
      number(
        'A chain of ' +
          a * 100 +
          ' repeat units has a repeat molar mass of ' +
          b * 10 +
          ' g/mol. Ignore end groups. Estimate chain molar mass.',
        a * b * 1000,
        'g/mol',
        'Multiply ' + a * 100 + ' by ' + b * 10 + '.',
      ),
    ],
    solids: [
      'defects',
      number(
        'There are ' +
          a * b +
          ' vacancies among ' +
          b * 10000 +
          ' crystal sites. What is the percentage of vacant sites?',
        a / 100,
        '%',
        'Divide the number of vacancies by the original number of sites and multiply by 100.',
        0.0001,
      ),
    ],
    sensors: [
      'calibration',
      number(
        'A sensor has response S = ' +
          a +
          'c + ' +
          b +
          ' with c in mM. The signal is ' +
          (a * c + b) +
          '. Find c.',
        c,
        'mM',
        'Subtract the offset ' + b + ' and divide by the slope ' + a + '.',
      ),
    ],
    quantum: [
      'box',
      number(
        'Find the ratio E' + a + ' / E1 for an electron in a fixed infinite box.',
        a * a,
        '',
        'Each energy scales with the square of its state number, so square ' + a + '.',
      ),
    ],
    simulation: [
      'neighbours',
      number(
        'A direct loop visits every unordered pair among ' + (a * b + c) + ' atoms. How many pairs?',
        ((a * b + c) * (a * b + c - 1)) / 2,
        'pairs',
        'Multiply ' + (a * b + c) + ' by ' + (a * b + c - 1) + ' and divide by two.',
      ),
    ],
    transport: [
      'walk',
      number(
        'In one dimension, D = ' + a + ' µm²/s. Find the mean-square displacement after ' + b + ' s.',
        2 * a * b,
        'µm²',
        'Use 2Dt, so multiply 2 × ' + a + ' × ' + b + '.',
      ),
    ],
    data: [
      'metrics',
      number(
        'Two predictions have residuals of −' + a + ' K and +' + b + ' K. Find MAE.',
        (a + b) / 2,
        'K',
        'Average the magnitudes ' + a + ' and ' + b + '.',
      ),
    ],
  } as const
  const [id, q] = data[chapter as keyof typeof data]
  return { lesson: byId.get(id)!, q, record: undefined }
}
export const drillChapters = course.map((c) => c.id)
