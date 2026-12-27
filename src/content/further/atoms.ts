import { sample } from '../../labs/model.ts'
import { choice, number } from '../schema.ts'
import type { FurtherStudy } from './types.ts'

const kineticEnergy = (wavelength: number) => Math.max(0, 1240 / wavelength - 2.5)

export const further = {
  identity: {
    title: 'Put the nucleus and the atom on the same scale',
    paragraphs: [
      'A diagram of an atom usually makes the nucleus large enough to count its protons. What size would it have in a drawing that also respected the scale of the electron cloud? Choose a model atom with radius 100 pm and nuclear radius 3 fm. These are representative sizes. An electron cloud has a gradual edge.',
      'The prefix pico means one trillionth. A picometre contains a thousand femtometres. So the atomic radius is 100,000 fm and the nuclear radius is only 3 / 100,000 of that distance. Scale both radii by the same factor and their ratio stays fixed.',
      'Imagine that the electron cloud extends 10 m from the centre of a hall. In the enlarged model the nucleus has radius 10 × 3 / 100,000 metres, or 0.30 mm. A small dot near the centre represents nearly all the mass of an atom spread across the hall.',
      'Volume magnifies the difference. For two spheres, the volume ratio is the cube of the radius ratio. Cubing 0.00003 gives 0.000000000000027. The nucleus occupies a tiny fraction of the model volume. The electron distribution still determines much of the atom’s interaction with neighbouring atoms.',
      'An image of the atom can preserve relative size or make the nuclear contents easy to inspect. A good diagram that enlarges the nucleus separately should label that change of scale. Otherwise, counting visible pixels would give a poor estimate of the size ratio.',
    ],
    question: number(
      'In a smaller model the atomic radius is 1.00 m. Keep the original ratio of radii. What is the nuclear radius in micrometres?',
      30,
      'µm',
      'One metre contains one million micrometres. Multiply 1,000,000 by 3 / 100,000 to obtain 30 µm. This is the radius. The diameter would be 60 µm.',
    ),
    hint: 'Convert the model’s atomic radius to micrometres first. Multiply by the ratio of nuclear radius to atomic radius.',
  },
  isotopes: {
    title: 'Predict the three peaks of a two-atom isotope pattern',
    paragraphs: [
      'Suppose a mass spectrum shows a group of three peaks separated by two mass units. Could two atoms of the same element produce this pattern? Use an idealised chlorine sample with three quarters chlorine-35 and one quarter chlorine-37. Assume independent sampling and equal detector response for each molecular ion.',
      'A pair of light atoms gives nominal mass 70. A pair of heavy atoms gives 74. One of each gives 72. These labels use sums of mass numbers. A high-resolution instrument would resolve more precise masses.',
      'For two light atoms, multiply the two light fractions to get 0.75 × 0.75 = 0.5625. For two heavy atoms the product is 0.25 × 0.25 = 0.0625. For a mixed pair there are two ways to draw the atoms. Each has probability 0.75 × 0.25.',
      'The mixed peak therefore carries a fraction 0.375. The three fractions sum to one and give a peak ratio of 9 to 6 to 1. The middle peak combines both orders because exchanging the two atoms leaves the nominal mass unchanged.',
      'A single atom of this sample would show two isotope contributions with a ratio of 3 to 1. The extra peak in the pair carries information about how the atoms are grouped. This interpretation assumes the instrument records intact singly charged molecular ions.',
    ],
    question: number(
      'A different batch is 80% light and 20% heavy by atom count. Out of 10,000 independently formed chlorine pairs, how many mixed pairs would you expect?',
      3200,
      'pairs',
      'The mixed fraction is 2 × 0.80 × 0.20 = 0.32. Multiplying by 10,000 gives 3,200 mixed pairs. The expected counts of the two pure pairs are 6,400 and 400. All three expected counts add to 10,000, although actual samples fluctuate.',
    ),
    hint: 'Count both orders of the two isotope choices. They give the same peak.',
  },
  photons: {
    title: 'Find the longest wavelength that releases an electron',
    paragraphs: [
      'A light sensor can eject electrons when a photon transfers enough energy to a surface electron. The minimum energy needed to escape is called the work function. Suppose a model surface has a work function of 2.50 eV and each electron absorbs at most one photon.',
      'Part of the photon energy pays the cost of leaving the surface. The rest can appear as kinetic energy. An electron that loses some energy before escape will be slower, so the difference between the photon energy and the work function predicts the maximum kinetic energy.',
      'For light at 400 nm the photon energy is 1,240 / 400 = 3.10 eV. Subtract 2.50 eV to get a maximum of 0.60 eV. At 500 nm the photon energy is only 2.48 eV. The model predicts no emission at that wavelength.',
      'Set the photon energy equal to the work function to find the threshold. Solving 1,240 / wavelength = 2.50 gives 496 nm. Shorter wavelengths supply more energy per photon. Greater intensity at a fixed wavelength supplies more photons per second.',
      'Follow the curve from shorter to longer wavelengths. At the threshold it meets the horizontal axis. The flat part beyond that point indicates that the surface emits no electrons in this model.',
    ],
    chart: {
      x: 'Wavelength (nm)',
      y: 'Maximum kinetic energy (eV)',
      series: [sample('Single-photon model', 280, 620, kineticEnergy, 170)],
      mark: [400, kineticEnergy(400)],
      zero: true,
    },
    question: number(
      'For the same surface, what maximum kinetic energy would a 310 nm photon give an emitted electron? Use 1,240 eV·nm for the energy conversion.',
      1.5,
      'eV',
      'At 310 nm the photon has 1,240 / 310 = 4.00 eV. Paying the 2.50 eV work function leaves 1.50 eV. Doubling the number of photons at this wavelength could increase the emission rate without changing this maximum.',
      0.01,
    ),
    hint: 'Find the energy carried by one photon, then subtract the energy needed to leave the surface.',
  },
  orbitals: {
    title: 'Where is a hydrogen electron most likely to be found?',
    paragraphs: [
      'For hydrogen in its lowest state the probability density is greatest at the nucleus. Yet the most likely distance from the nucleus is a positive number. To understand both observations, decide what kind of measurement you are counting.',
      'Imagine two small boxes of equal volume, one near the nucleus and one farther out. The inner box has the greater probability. Now compare two spherical shells of equal, very small thickness. The outer shell has a larger surface area, so it contains more space in which to find the electron.',
      'Measure distance in units of the Bohr radius, about 53 pm, and call the resulting number x. In the hydrogen ground state the local density falls as the exponential of −2x. A thin shell introduces an additional factor of x² from its area. The probability per unit distance is therefore proportional to x² times the exponential of −2x.',
      'At x = 1, the shell factor is the exponential of −2. At x = 2, the area is four times larger but the local density is only about 0.135 times its value at x = 1. The shell probability per unit distance is about 0.541 times its value at x = 1.',
      'The competition produces a maximum at one Bohr radius. A computer that samples only the density along a line would miss the growth of shell area. This is why a histogram of distances from the centre differs from a plot of density through the centre.',
    ],
    question: number(
      'Compare very thin shells of equal thickness at x = 3 and x = 1. What is the probability per unit distance at x = 3 divided by its value at x = 1?',
      0.165,
      '',
      'The area ratio is 3² / 1² = 9. The density ratio is the exponential of −6 divided by the exponential of −2, which is the exponential of −4. Multiplying gives about 0.165. The density decrease more than offsets the increased area.',
      0.001,
    ),
    hint: 'Divide the two area factors first. For the density ratio, subtract the two exponents before taking the exponential.',
  },
  configuration: {
    title: 'Count unpaired electrons in iron ions',
    paragraphs: [
      'An iron atom illustrates why a filling order is a starting guide. Neutral iron has 26 electrons. Its ground state contains an argon core of 18 electrons, six electrons in the 3d subshell and two in 4s. The two outer s electrons leave first in the sequence leading to the ion with charge +2.',
      'The first ion has one 4s electron and six 3d electrons. Removing the remaining 4s electron leaves 24 electrons in all, including six in 3d. After the next removal, the ion with charge +3 has five 3d electrons. Track the total alongside the subshell labels.',
      'In a free ion, the five d orbitals can each take one electron before pairing begins. For six d electrons, the first five occupy separate orbitals. The sixth joins one of them. That leaves four singly occupied orbitals and one pair.',
      'For five d electrons, all five orbitals are singly occupied in this model. The ion with fewer electrons has more unpaired electrons. A program that removes electrons from the last written subshell can predict the wrong magnetic behaviour.',
      'The surroundings matter. In a compound, neighbouring atoms can split the energies of the d orbitals. A sufficiently large splitting can make pairing favourable earlier. The count for a free ion is a useful reference when testing a model of a particular compound.',
    ],
    question: number(
      'For the free iron ion with charge +3, how many electrons are unpaired in the ground-state configuration described above?',
      5,
      'electrons',
      'The ion has 26 − 3 = 23 electrons. Subtract the 18 in the closed argon core. Five remain, one in each 3d orbital. The two 4s electrons left before the third electron was removed from 3d.',
    ),
    hint: 'Count the electrons outside the argon core and place one in each available d orbital before pairing.',
  },
  periodicity: {
    title: 'Explain two dips in the ionisation energy trend',
    paragraphs: [
      'Across a row of the periodic table, the first ionisation energy often rises. More protons attract the outer electrons. However, the kind of orbital occupied by the next electron also changes. Two neighbouring elements can reveal which influence is stronger.',
      'Magnesium requires about 7.65 eV to remove its first electron from an isolated ground-state atom. Aluminium requires only about 5.99 eV. Magnesium has a filled 3s subshell. Aluminium adds a 3p electron, the one that leaves first.',
      'In these atoms a 3s electron penetrates the inner electron cloud more effectively than a 3p electron. The 3p electron experiences more shielding and occupies a higher-energy subshell. This helps explain why the additional proton in aluminium comes with a lower first ionisation energy.',
      'A second dip occurs from nitrogen to oxygen. Nitrogen has three 2p electrons, each in a separate orbital. Oxygen adds a fourth and creates a pair. Repulsion between the paired electrons helps make the first removal easier in oxygen.',
      'The two dips have different explanations. Compare the outer configurations before deciding what caused a change. A line of increasing atomic numbers alone cannot describe which occupied orbital supplied the departing electron.',
    ],
    question: choice(
      'Nitrogen and oxygen have first ionisation energies of about 14.53 and 13.62 eV. Which new feature of the oxygen configuration helps explain the decrease?',
      'Two electrons share one of the 2p orbitals',
      'The outer electron moves into the third shell',
      'Oxygen has fewer protons than nitrogen',
      'The two atoms use the same outer shell. Oxygen has one more proton and one more electron. Its fourth p electron must pair with one of the first three. Removing an electron from that pair relieves some repulsion.',
    ),
    hint: 'Draw three boxes for the p orbitals. Place the first three electrons separately and look at where the fourth must go.',
  },
} satisfies Record<string, FurtherStudy>
