export type Passage = { heading: string; paragraphs: string[] }

type Part = [question: string, solution: string]
export type Problem = {
  title: string
  setup: string
  hint: string
  parts: [Part, Part, Part]
}

export type Tutorial = {
  concept: Passage
  method: Passage
  problem: Problem
}
