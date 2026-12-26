import { checkpointSize, skillId, stages, type Stage } from '../content/checkpoints'
import { add, today, type StudyRecord, type Result } from './records'

export type Ticket = { key: string; index: number; form: 0 | 1 }
export function stageStatus(data: StudyRecord, stage: Stage) {
  const cards: Ticket[] = Array.from({ length: checkpointSize }, (_, index) => {
    const key = skillId(stage, index)
    return { key, index, form: data.skills[key]?.form === 0 ? 1 : 0 }
  })
  const independent = cards.filter((c) => data.skills[c.key]?.result === 'independent')
  const retry = cards.filter((c) => data.skills[c.key] && data.skills[c.key].result !== 'independent')
  const unseen = cards.filter((c) => !data.skills[c.key])
  return { cards, independent, retry, unseen, pending: [...retry, ...unseen] }
}

export function suggestedStage(data: StudyRecord) {
  return stages.find((s) => stageStatus(data, s).pending.length)
}

export function assess(data: StudyRecord, item: Ticket, result: Result, now = Date.now()): StudyRecord {
  const at = Math.max((data.skills[item.key]?.at ?? -1) + 1, now)
  return {
    ...data,
    days: add(data.days, today(new Date(now))),
    skills: { ...data.skills, [item.key]: { form: item.form, result, at } },
  }
}
