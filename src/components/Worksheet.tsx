import { useState } from 'react'
import { Copy, Link2, Printer } from 'lucide-react'
import { type Drill, setPath } from '../study/drills'
import { displayAnswer } from '../study/records'
import { useStudy } from '../study/Study'

export function Worksheet({ deck }: { deck: Drill[] }) {
  const { notify } = useStudy()
  const [sharing, share] = useState(false)
  const [answers, include] = useState(false)
  const link = new URL(setPath(deck), new URL('./', location.href)).href
  const chapter = deck.every((entry) => entry.lesson.chapter.id === deck[0].lesson.chapter.id)
    ? deck[0].lesson.chapter.title
    : 'Mixed chapters'
  return (
    <>
      <div className="worksheet-tools">
        <div className="actions">
          <button className="text-link" aria-expanded={sharing} onClick={() => share(!sharing)}>
            <Link2 size={17} /> Share this set
          </button>
          <button className="text-link" onClick={() => window.print()}>
            <Printer size={17} /> Print worksheet
          </button>
          <label>
            <input type="checkbox" checked={answers} onChange={(e) => include(e.currentTarget.checked)} />{' '}
            Include answer key
          </label>
        </div>
        {sharing && (
          <div className="worksheet-link">
            <label className="field">
              Practice link
              <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} />
            </label>
            <button
              className="btn compact secondary"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(link)
                  notify('Practice link copied')
                } catch {
                  window.prompt('Copy the practice link', link)
                }
              }}
            >
              <Copy size={16} /> Copy link
            </button>
            <small>
              Anyone with this link starts at question one with the same six problems. It leaves out your
              answers, score and notes.
            </small>
          </div>
        )}
      </div>
      <div className="worksheet">
        <h2>{chapter} · Numerical practice</h2>
        <p>Name ____________________________________&nbsp;&nbsp;&nbsp; Date ____________________</p>
        <p>Show your reasoning. Keep unrounded values until the last step.</p>
        <ol>
          {deck.map(({ code, q }) => (
            <li key={code}>
              {q.prompt}
              <div className="answer-line">
                <span>Answer</span>
                <span>{q.unit}</span>
              </div>
            </li>
          ))}
        </ol>
        {answers && (
          <div className="answer-key">
            <h2>{chapter} · Answer key</h2>
            <ol>
              {deck.map(({ code, q, lesson }) => (
                <li key={code}>
                  <strong>{displayAnswer(q)}</strong> · {lesson.title}
                  <p>{q.why}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </>
  )
}
