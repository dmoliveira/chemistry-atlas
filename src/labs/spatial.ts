/** Three-dimensional Cartesian coordinates. Molecular lengths are representative, in Å. */
export type V = [number, number, number]
export type Site = { label: string; at: V; share?: number }
export type Edge = [from: number, to: number, order?: number]
export type Structure = {
  name: string
  formula: string
  sites: Site[]
  edges: Edge[]
  shape: string
  angle: string
  polar: string
  explanation: string
}
const rad = Math.PI / 180
export const minus = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const norm = (a: V) => Math.hypot(...a)
export const distance = (a: V, b: V) => norm(minus(a, b))
export function angle(a: V, b: V, c: V) {
  const u = minus(a, b),
    v = minus(c, b)
  const cos = (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (norm(u) * norm(v))
  return Math.acos(Math.min(1, Math.max(-1, cos))) / rad
}
export function rotate([x, y, z]: V, yaw: number, pitch: number): V {
  const X = x * Math.cos(yaw) + z * Math.sin(yaw)
  const Z = z * Math.cos(yaw) - x * Math.sin(yaw)
  return [X, y * Math.cos(pitch) - Z * Math.sin(pitch), y * Math.sin(pitch) + Z * Math.cos(pitch)]
}
function around(n: number, r: number, y: number, offset = 0): V[] {
  return Array.from({ length: n }, (_, i) => {
    const theta = (i * 2 * Math.PI) / n + offset
    return [r * Math.cos(theta), y, r * Math.sin(theta)]
  })
}
function flatRing(n: number, r: number): V[] {
  return around(n, r, 0).map(([x, , z]) => [x, z, 0])
}
function star(centre: string, other: string, coords: V[], order = 1) {
  return {
    sites: [{ label: centre, at: [0, 0, 0] as V }, ...coords.map((at) => ({ label: other, at }))],
    edges: coords.map((_, i) => [0, i + 1, order] as Edge),
  }
}
const waterHalf = 52.25 * rad
const ammoniaHeight = 1.012 * Math.sqrt((1 + 2 * Math.cos(107 * rad)) / 3)
const tetra = 1.09 / Math.sqrt(3)
const carbonPair = (d: number): Site[] => [
  { label: 'C', at: [-d / 2, 0, 0] },
  { label: 'C', at: [d / 2, 0, 0] },
]
export const molecules: Structure[] = [
  {
    name: 'Water',
    formula: 'H₂O',
    shape: 'Bent',
    angle: '104.5°',
    polar: 'Polar',
    ...star(
      'O',
      'H',
      [-1, 1].map((s) => [s * 0.958 * Math.sin(waterHalf), -0.958 * Math.cos(waterHalf), 0]),
    ),
    explanation:
      'Two lone pairs and two bonds surround oxygen. The bent arrangement lets the O–H bond dipoles reinforce one another along the angle bisector.',
  },
  {
    name: 'Carbon dioxide',
    formula: 'CO₂',
    shape: 'Linear',
    angle: '180°',
    polar: 'Nonpolar',
    ...star(
      'C',
      'O',
      [
        [-1.16, 0, 0],
        [1.16, 0, 0],
      ],
      2,
    ),
    explanation:
      'The two equivalent C=O bond dipoles point in opposite directions. Their vector sum is zero, even though each bond is polar.',
  },
  {
    name: 'Methane',
    formula: 'CH₄',
    shape: 'Tetrahedral',
    angle: '109.5°',
    polar: 'Nonpolar',
    ...star('C', 'H', [
      [tetra, tetra, tetra],
      [tetra, -tetra, -tetra],
      [-tetra, tetra, -tetra],
      [-tetra, -tetra, tetra],
    ]),
    explanation:
      'The four equivalent C–H bonds point towards the corners of a tetrahedron. Their vector contributions cancel. Rotate the model to see why a flat cross is misleading.',
  },
  {
    name: 'Ammonia',
    formula: 'NH₃',
    shape: 'Trigonal pyramidal',
    angle: '107°',
    polar: 'Polar',
    ...star('N', 'H', around(3, Math.sqrt(1.012 ** 2 - ammoniaHeight ** 2), -ammoniaHeight, Math.PI / 2)),
    explanation:
      'The nitrogen atom sits above the triangle of hydrogens. Three bonds and one lone pair give a pyramidal shape with a net dipole.',
  },
  {
    name: 'Boron trifluoride',
    formula: 'BF₃',
    shape: 'Trigonal planar',
    angle: '120°',
    polar: 'Nonpolar',
    ...star('B', 'F', flatRing(3, 1.31)),
    explanation:
      'Each of the three equivalent bonds lies in the same plane. Its dipole is balanced by the components of the other two. Turn the molecule edge on to inspect its planarity.',
  },
  {
    name: 'Phosphorus pentachloride',
    formula: 'PCl₅',
    shape: 'Trigonal bipyramidal',
    angle: '90°, 120°, 180°',
    polar: 'Nonpolar',
    ...star('P', 'Cl', [...around(3, 2.02, 0), [0, 2.14, 0], [0, -2.14, 0]]),
    explanation:
      'This idealised isolated molecule has two axial sites and three equatorial ones. Compare an axial and an equatorial distance. Solid phosphorus pentachloride has a different structure.',
  },
  {
    name: 'Sulfur hexafluoride',
    formula: 'SF₆',
    shape: 'Octahedral',
    angle: '90°, 180°',
    polar: 'Nonpolar',
    ...star('S', 'F', [...around(4, 1.56, 0), [0, 1.56, 0], [0, -1.56, 0]]),
    explanation:
      'Six equivalent S–F bonds form three opposing pairs on orthogonal axes. Adjacent fluorines subtend a right angle at sulfur.',
  },
  {
    name: 'Ethene',
    formula: 'C₂H₄',
    shape: 'Planar at C',
    angle: '≈120°',
    polar: 'Nonpolar',
    sites: [
      ...carbonPair(1.34),
      ...[-1, 1].flatMap((s) =>
        [-1, 1].map((t) => ({ label: 'H', at: [s * (0.67 + 0.54), t * 0.54 * Math.sqrt(3), 0] as V })),
      ),
    ],
    edges: [
      [0, 1, 2],
      [0, 2],
      [0, 3],
      [1, 4],
      [1, 5],
    ],
    explanation:
      'Each carbon has three bonding directions. The carbon–carbon double bond constrains rotation and keeps the model planar. The two lines represent a double bond.',
  },
  {
    name: 'Ethane',
    formula: 'C₂H₆',
    shape: 'Tetrahedral at C',
    angle: '≈109.5°',
    polar: 'Nonpolar',
    sites: [
      ...carbonPair(1.54),
      ...[-1, 1].flatMap((s) =>
        around(3, (1.09 * Math.sqrt(8)) / 3, 0, s === 1 ? Math.PI / 3 : 0).map(([y, , z]) => ({
          label: 'H',
          at: [s * (0.77 + 1.09 / 3), y, z] as V,
        })),
      ),
    ],
    edges: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [1, 5],
      [1, 6],
      [1, 7],
    ],
    explanation:
      'This is a staggered conformation. Look down the carbon–carbon axis to see the offset between the two groups of hydrogen atoms. Compare its C–C distance with ethene.',
  },
  {
    name: 'Benzene',
    formula: 'C₆H₆',
    shape: 'Planar ring',
    angle: '120°',
    polar: 'Nonpolar',
    sites: [
      ...flatRing(6, 1.397).map((at) => ({ label: 'C', at })),
      ...flatRing(6, 2.487).map((at) => ({ label: 'H', at })),
    ],
    edges: Array.from({ length: 6 }, (_, i) => [
      [i, (i + 1) % 6, (i % 2) + 1] as Edge,
      [i, i + 6] as Edge,
    ]).flat(),
    explanation:
      'All six C–C distances are equal. Alternating lines show one Lewis representation of the delocalised π system. They do not assign different lengths to adjacent bonds.',
  },
]
export const cells = [
  {
    name: 'Simple cubic',
    code: 'SC',
    neighbours: 6,
    accounting: '8 corners × ⅛',
    explanation:
      'Each corner is shared among eight adjacent cubes. The closest neighbours sit along the three axes, one in each direction.',
  },
  {
    name: 'Body-centred cubic',
    code: 'BCC',
    neighbours: 8,
    accounting: '8 corners × ⅛ + 1 centre',
    explanation:
      'One whole atom lies at the centre. Its eight nearest neighbours occupy the corners. The body diagonal passes through three sites.',
  },
  {
    name: 'Face-centred cubic',
    code: 'FCC',
    neighbours: 12,
    accounting: '8 corners × ⅛ + 6 faces × ½',
    explanation:
      'Each face centre belongs equally to two cubes. The twelve nearest neighbours of an interior site lie along face-diagonal directions in the extended crystal.',
  },
  {
    name: 'Diamond cubic',
    code: 'Diamond',
    neighbours: 4,
    accounting: '8 corners × ⅛ + 6 faces × ½ + 4 interior',
    explanation:
      'A diamond lattice consists of two offset face-centred sublattices. Every site has four nearest neighbours in a tetrahedral arrangement. Silicon is an example.',
  },
]
export function cell(index: number) {
  const sites: Site[] = []
  const edges: Edge[] = []
  for (const x of [0, 1])
    for (const y of [0, 1])
      for (const z of [0, 1]) sites.push({ label: 'Corner', at: [x, y, z], share: 1 / 8 })
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < i; j++) if (distance(sites[i].at, sites[j].at) === 1) edges.push([i, j, 0])
  if (index === 1) sites.push({ label: 'Centre', at: [0.5, 0.5, 0.5], share: 1 })
  if (index >= 2)
    for (let axis = 0; axis < 3; axis++)
      for (const value of [0, 1]) {
        const at: V = [0.5, 0.5, 0.5]
        at[axis] = value
        sites.push({ label: 'Face', at, share: 1 / 2 })
      }
  if (index === 3) {
    for (const at of [
      [0.25, 0.25, 0.25],
      [0.25, 0.75, 0.75],
      [0.75, 0.25, 0.75],
      [0.75, 0.75, 0.25],
    ] as V[]) {
      sites.push({ label: 'Interior', at, share: 1 })
    }
  }
  return { sites, edges, atoms: sites.reduce((a, s) => a + s.share!, 0), ...cells[index] }
}
