import { plans } from '../content/plans'
import type { StudyRecord } from './records'

// Each block closes with its own projects. The global course order stays untouched.
export const itineraries = plans.map((plan) => ({
  ...plan,
  steps: plan.blocks.flatMap((block) => [
    ...block.ids.map((id) => ({ page: 'lesson/' + id, id, block, project: false })),
    ...block.projects.map((id) => ({ page: 'project/' + id, id, block, project: true })),
  ]),
}))

export const planById = new Map(itineraries.map((plan) => [plan.id, plan]))
export function planProgress(data: StudyRecord, id = data.plan) {
  const plan = planById.get(id)
  if (!plan) return
  const unfinished = plan.steps.filter((step) =>
    step.project
      ? ![0, 1, 2, 3].every((task) => data.tasks.includes(step.id + '/' + task))
      : !data.done.includes(step.id),
  )
  return {
    plan,
    next: unfinished[0] as (typeof plan.steps)[number] | undefined,
    complete: plan.steps.length - unfinished.length,
    projectsLeft: unfinished.filter((step) => step.project).length,
  }
}
