import { useState } from 'react'
import { CheckCircle2, ChevronDown } from 'lucide-react'
import type { FurtherStudy } from '../content/further/types'
import { Plot } from '../labs/Plot'
import { add, today } from '../study/records'
import { useStudy } from '../study/Study'
import { Quiz } from './Questions'
import './further.css'

export function Further({ id, study }: { id: string; study: FurtherStudy }) {
  const { data, update } = useStudy()
  const [started, start] = useState(false)
  const solved = data.further.includes(id)
  const { title, paragraphs, chart, question, hint } = study

  return (
    <section id="further" className="further-study" tabIndex={-1} aria-labelledby="further-title">
      <div className="title-row">
        <span className="label">Further study</span>
        {solved && (
          <span className="solved" role="status">
            <CheckCircle2 size={16} /> Solved
          </span>
        )}
      </div>
      <h2 id="further-title">{title}</h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {chart && <Plot chart={chart} />}
      <details
        className="further-question"
        onToggle={(e) => {
          if (e.currentTarget.open) start(true)
        }}
      >
        <summary>
          {solved ? 'Revisit the question' : 'Try a new situation'}
          <ChevronDown size={18} />
        </summary>
        {started && (
          <Quiz
            q={question}
            hint={hint}
            onGrade={() =>
              update((d) => ({
                ...d,
                further: add(d.further, id),
                days: add(d.days, today()),
              }))
            }
          />
        )}
      </details>
      <p className="further-paper">{question.prompt}</p>
    </section>
  )
}
