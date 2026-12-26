import { classical } from './classical'
import { engineering } from './engineering'
import { simulation } from './simulation'
import type { Model } from './model'
export const models: Record<string, Model> = { ...classical, ...engineering, ...simulation }
