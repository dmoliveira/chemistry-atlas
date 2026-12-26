import { exercises } from './exercises.ts'
import type { Topic } from '../content/workshops.ts'

export const exerciseTitles = Object.fromEntries(
  Object.entries(exercises).map(([id, exercise]) => [id, exercise.title]),
) as Record<Topic, string>
