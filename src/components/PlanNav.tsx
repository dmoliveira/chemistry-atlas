import { ArrowLeft, ArrowRight, Route } from 'lucide-react'
import type { ReactNode } from 'react'
import { planById } from '../study/itinerary'
import { useStudy } from '../study/Study'
import { titleFor } from './Common'

function usePosition(page: string) {
  const { data } = useStudy()
  const plan = planById.get(data.plan)
  if (!plan) return
  const index = plan.steps.findIndex((s) => s.page === page)
  if (index < 0) return
  return { plan, index }
}

export function PlanMarker({ page }: { page: string }) {
  const position = usePosition(page)
  if (!position) return null
  const { plan, index } = position
  return (
    <a className="plan-marker" href={'#/paths/' + plan.id}>
      <Route size={17} />
      {plan.label} · Step {index + 1} of {plan.steps.length}
    </a>
  )
}

export function PlanNav({ page, children }: { page: string; children: ReactNode }) {
  const position = usePosition(page)
  if (!position) return children
  const { plan, index } = position
  const next = plan.steps[index + 1]
  const prev = plan.steps[index - 1]
  return (
    <nav aria-label="Study plan">
      <a className="next" href={'#/' + (next?.page ?? 'paths/' + plan.id)}>
        <span>
          <small>
            {next
              ? (next.project ? 'Next project' : 'Next lesson') + ' · ' + plan.label
              : 'Plan overview'}
          </small>
          {next ? titleFor(next.page) : plan.title}
        </span>
        <ArrowRight size={24} />
      </a>
      {prev && (
        <a className="text-link previous" href={'#/' + prev.page}>
          <ArrowLeft size={16} /> {titleFor(prev.page)}
        </a>
      )}
    </nav>
  )
}
