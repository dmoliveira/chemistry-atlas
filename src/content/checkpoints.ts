import { levels } from './chapters'

export const stages = [
  {
    id: 'essentials',
    title: 'Before you begin',
    scope: 'Read a formula, handle percentages, convert units and interpret a rate.',
    art: 1,
  },
  {
    id: 'foundations',
    title: levels[0],
    scope: 'Check measurements, ion identities, molecular shapes and reaction counts.',
    art: 2,
  },
  {
    id: 'core',
    title: levels[1],
    scope: 'Track the concentration, heat, reaction rate and pH of a sample.',
    art: 6,
  },
  {
    id: 'applied',
    title: levels[2],
    scope: 'Check the battery, casing, photodetector and calibration of a sensor.',
    art: 11,
  },
  {
    id: 'advanced',
    title: levels[3],
    scope: 'Audit a wave model, force routine, diffusion calculation and data split.',
    art: 14,
  },
] as const
export type Stage = (typeof stages)[number]
export const checkpointSize = 4
export const skillId = (stage: Stage, i: number) => stage.id + '/' + i
export function validSkill(key: string) {
  const [id, index, extra] = key.split('/')
  return extra === undefined && stages.some((s) => s.id === id) && /^[0-3]$/.test(index)
}
