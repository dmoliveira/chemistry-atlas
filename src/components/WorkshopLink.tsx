import { ArrowRight, ScanLine } from 'lucide-react'
import { caseLink, isTopic, nextCase, workshopInfo } from '../content/workshops'
import { useStudy } from '../study/Study'

export function WorkshopLink({ chapter }: { chapter: string }) {
  const { data } = useStudy()
  if (!isTopic(chapter)) return null
  const index = nextCase(chapter, data.cases)
  return (
    <a className="workshop-link panel" href={caseLink(chapter, index)}>
      <span className="label">
        <ScanLine size={17} /> Guided workshop
      </span>
      <strong>{workshopInfo[chapter][0]}</strong>
      <span className="text-link">
        {index ? 'Continue with case ' + (index + 1) : 'Predict, explore & apply'}{' '}
        <ArrowRight size={16} />
      </span>
    </a>
  )
}
