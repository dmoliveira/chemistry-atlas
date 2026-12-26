import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, RefreshCcw, WifiOff } from 'lucide-react'
import { askWorker } from '../study/worker'

type Status = { current: boolean; missing: number; total: number }

export function CoursePack() {
  const [state, show] = useState<'loading' | 'checking' | 'error' | 'repairing' | Status>('loading')
  const [request, setRequest] = useState(0)
  const repair = useRef(false)
  const supported = import.meta.env.PROD && 'serviceWorker' in navigator
  useEffect(() => {
    if (!supported) return
    let alive = true
    const workers = navigator.serviceWorker
    const timer = window.setTimeout(() => {
      if (alive && !workers.controller) show('error')
    }, 30000)
    async function check() {
      const worker = workers.controller
      if (!worker) {
        show('loading')
        return
      }
      const restore = repair.current
      repair.current = false
      show(restore ? 'repairing' : 'checking')
      try {
        const entry = document.querySelector<HTMLScriptElement>('script[type=module][src]')?.src
        const info = await askWorker<Status>(
          worker,
          { type: 'atlas-course', action: restore ? 'repair' : 'status', entry },
          restore ? 120000 : 10000,
        )
        if (alive && worker === workers.controller) show(info)
      } catch {
        if (alive && worker === workers.controller) show('error')
      }
    }
    void check()
    workers.addEventListener('controllerchange', check)
    return () => {
      alive = false
      clearTimeout(timer)
      workers.removeEventListener('controllerchange', check)
    }
  }, [supported, request])
  if (!supported) return null
  const ready = typeof state === 'object' && state.current && !state.missing
  const incomplete = typeof state === 'object' && state.current && state.missing > 0
  const busy = state === 'checking' || state === 'repairing'
  return (
    <section className="panel course-pack">
      <div className="label">
        {ready ? <CheckCircle2 size={17} /> : <WifiOff size={17} />} Offline course
      </div>
      <p role="status">
        {state === 'loading'
          ? 'Preparing this browser for offline study. Keep the atlas open while it saves.'
          : state === 'checking'
            ? 'Checking the saved course files…'
            : state === 'repairing'
              ? 'Restoring missing files…'
              : state === 'error'
                ? 'Could not confirm offline access. Check your connection and storage, close all atlas tabs and reopen the course online.'
                : !state.current
                  ? 'An earlier edition is stored. Close all atlas tabs and reopen online to finish updating.'
                  : ready
                    ? 'Ready offline. Lessons, exercises, diagrams, labs and notebooks are saved in this browser.'
                    : state.total -
                      state.missing +
                      ' of ' +
                      state.total +
                      ' files present. Reconnect to restore the rest.'}
      </p>
      <div className="actions">
        <button
          type="button"
          className="text-link"
          disabled={busy}
          onClick={() => {
            repair.current = incomplete
            setRequest((n) => n + 1)
          }}
        >
          <RefreshCcw size={15} /> {incomplete ? 'Restore missing files' : 'Check again'}
        </button>
        <a href="#/films" className="text-link">
          Save films separately <ArrowRight size={15} />
        </a>
      </div>
    </section>
  )
}
