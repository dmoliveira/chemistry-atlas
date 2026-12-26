import { properties } from './trends'
import { weights } from './weights'
const families = {
  'Alkali metal': 'Li Na K Rb Cs Fr',
  'Alkaline earth': 'Be Mg Ca Sr Ba Ra',
  'Transition metal':
    'Sc Ti V Cr Mn Fe Co Ni Cu Zn Y Zr Nb Mo Tc Ru Rh Pd Ag Cd Hf Ta W Re Os Ir Pt Au Hg Rf Db Sg Bh Hs Mt Ds Rg Cn',
  'Post-transition metal': 'Al Ga In Sn Tl Pb Bi Po Nh Fl Mc Lv',
  Metalloid: 'B Si Ge As Sb Te',
  'Other nonmetal': 'H C N O P S Se',
  Halogen: 'F Cl Br I At Ts',
  'Noble gas': 'He Ne Ar Kr Xe Rn Og',
  Lanthanide: 'La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu',
  Actinide: 'Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr',
}
export const familyList = Object.keys(families)
const rows = [
  'H . . . . . . . . . . . . . . . . He',
  'Li Be . . . . . . . . . . B C N O F Ne',
  'Na Mg . . . . . . . . . . Al Si P S Cl Ar',
  'K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr',
  'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe',
  'Cs Ba . Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn',
  'Fr Ra . Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og',
  '. . ' + families.Lanthanide,
  '. . ' + families.Actinide,
].map((s) => s.split(' '))
export const elements = weights.map(([symbol, name, weight], i) => {
  const [, configuration, attraction, ionisation] = properties[i]
  const row = rows.findIndex((r) => r.includes(symbol)) + 1
  const column = rows[row - 1].indexOf(symbol) + 1
  const family = Object.entries(families).find(([, v]) => v.split(' ').includes(symbol))![0]
  const period = row > 7 ? row - 2 : row
  return {
    symbol,
    name,
    configuration,
    attraction,
    ionisation,
    weight,
    z: i + 1,
    family,
    row,
    column,
    period,
    group: row > 7 ? undefined : column,
    mass: parseFloat(weight),
  }
})
export type ElementDatum = (typeof elements)[number]
export const bySymbol = new Map<string, ElementDatum>(elements.map((e) => [e.symbol, e]))
export const normalise = (s: string) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .trim()
    .replace(/aluminum/g, 'aluminium')
    .replace(/cesium/g, 'caesium')
    .replace(/sulphur/g, 'sulfur')
