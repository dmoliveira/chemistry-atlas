import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { storageKey, initial, parseRecord, type StudyRecord } from './records'
type Update = (fn: (current: StudyRecord) => StudyRecord) => void
type StudyState = {
  toast: string
  data: StudyRecord
  update: Update
  notify: (s: string) => void
  stored: boolean
}
const Context = createContext<StudyState | null>(null)
function load() {
  try {
    const raw = localStorage.getItem(storageKey)
    return { data: raw ? parseRecord(raw) : initial(), stored: true }
  } catch {
    return { data: initial(), stored: false }
  }
}
export function StudyProvider({ children }: { children: ReactNode }) {
  const [state, set] = useState(load)
  const current = useRef(state)
  const [toast, announce] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const notify = useCallback((s: string) => {
    clearTimeout(timer.current)
    announce(s)
    timer.current = setTimeout(() => announce(''), 2700)
  }, [])
  useEffect(() => {
    function sync(e: StorageEvent) {
      if (e.key !== storageKey || !current.current.stored) return
      const next = load()
      current.current = next
      set(next)
    }
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('storage', sync)
      clearTimeout(timer.current)
    }
  }, [])
  const update: Update = useCallback((fn) => {
    const prev = current.current
    const next = { ...prev, data: fn(prev.data) }
    if (prev.data === next.data) return
    if (prev.stored)
      try {
        localStorage.setItem(storageKey, JSON.stringify(next.data))
      } catch {
        next.stored = false
      }
    current.current = next
    set(next)
  }, [])
  return (
    <Context.Provider value={{ ...state, update, notify, toast }}>
      {!state.stored && (
        <p className="warning" role="alert">
          Browser storage unavailable or unreadable. New work is kept in this tab only.{' '}
          <a href="#/progress">Export a backup</a> before closing.
        </p>
      )}
      {children}
      <StudyNotice />
    </Context.Provider>
  )
}
export function useStudy() {
  const ctx = useContext(Context)
  if (!ctx) throw Error('StudyProvider is missing')
  return ctx
}

export function StudyNotice() {
  const { toast } = useStudy()
  return (
    <div className={'toast' + (toast ? ' shown' : '')} role="status" aria-live="polite">
      {toast}
    </div>
  )
}
