import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Maximize2, X } from 'lucide-react'
import type { Session } from '../content/sessions/types'
import { ExperimentPrompt } from './Session'
import type { Lab } from '../content/labs'
import { StudyNotice } from '../study/Study'
import { Note } from './Common'

const Experiment = lazy(() => import('../labs/Labs').then(({ Experiment }) => ({ default: Experiment })))

type Props = { lab: Lab; experiment?: Session['experiment'] }
function LabWindow({ lab, close, experiment }: Props & { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = ref.current!
    node.showModal()
    return () => node.close()
  }, [])
  return createPortal(
    <dialog ref={ref} className="lesson-window" aria-labelledby="experiment-title" onCancel={close}>
      <header>
        <h2 id="experiment-title">{lab.title}</h2>
        <button
          type="button"
          className="btn secondary compact"
          onClick={close}
          aria-label="Back to lesson"
        >
          <span>Back to lesson</span>
          <X size={18} />
        </button>
      </header>
      <div className="lab-body">
        {experiment ? (
          <ExperimentPrompt experiment={experiment} />
        ) : (
          <p className="lab-prompt">{lab.activity}</p>
        )}
        <Suspense fallback={<p role="status">Opening the lab…</p>}>
          <Experiment lab={lab} />
        </Suspense>
        <div className="lab-record">
          <Note item={'lab/' + lab.id} label="Lab notes" />
          <a className="text-link" href={'#/lab/' + lab.id} target="_blank" rel="noopener">
            Open lab in a new tab <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <StudyNotice />
    </dialog>,
    document.body,
  )
}

export function LessonLab({ lab, experiment }: Props) {
  const [opened, open] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  function close() {
    open(false)
    requestAnimationFrame(() => button.current?.focus({ preventScroll: true }))
  }
  return (
    <>
      <button type="button" ref={button} aria-haspopup="dialog" onClick={() => open(true)}>
        <img src={'./previews/' + lab.id + '.png'} width={96} height={54} alt="" loading="lazy" />
        <span className="grow">
          <small>Try the lab · {lab.mode}</small>
          <strong>{lab.title}</strong>
        </span>
        <Maximize2 size={18} />
      </button>
      {opened && <LabWindow lab={lab} experiment={experiment} close={close} />}
    </>
  )
}
