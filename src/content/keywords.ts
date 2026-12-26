import { lessons } from './course.ts'
import { normalise } from './normalise.ts'

// Search checks each space-separated query fragment independently. A word
// occurring twice in the same lesson therefore needs only one entry.
export const keywords: Record<string, string> = Object.fromEntries(
  lessons.map(({ id, idea }) => [id, [...new Set(normalise(idea).split(/\s+/))].sort().join(' ')]),
)
