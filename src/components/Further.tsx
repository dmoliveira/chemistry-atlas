import { useState } from 'react'
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react'
import type { Reading } from '../content/course'
import { Plot } from '../labs/Plot'
import { add, today } from '../study/records'
import { useStudy } from '../study/Study'
import { Quiz } from './Questions'
import './further.css'

export function Further({ lesson }: { lesson: Reading }) {
  const { id, chapter, position, further } = lesson
  const next = chapter.lessons[position]
  const { data, update } = useStudy()
  const [started, start] = useState(false)
  const solved = data.further.includes(id)
  const { title, paragraphs, chart, question, hint } = further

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
        {solved && (
          <a
            className="text-link next-study"
            href={next ? '#/lesson/' + next.id + '?further=1' : '#/project/' + chapter.id}
          >
            {next ? 'Next study · ' + next.further.title : 'Apply this chapter in a project'}
            <ArrowRight size={16} />
          </a>
        )}
      </details>
      <p className="further-paper">{question.prompt}</p>
    </section>
  )
}
