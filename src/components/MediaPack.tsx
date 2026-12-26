import { CheckCircle2, Download, WifiOff } from 'lucide-react'
import { useEffect, useState } from 'react'

type MediaState = { saved: boolean; bytes: number }
type Action = 'status' | 'save' | 'remove'
function request(worker: ServiceWorker, action: Action): Promise<MediaState> {
  return new Promise((resolve, reject) => {
    const { port1, port2 } = new MessageChannel()
    const timeout = window.setTimeout(
      () => {
        port1.close()
        reject(new Error('No offline response'))
      },
      action === 'save' ? 240000 : 12000,
    )
    port1.onmessage = ({ data }) => {
      clearTimeout(timeout)
      port1.close()
      if (data.error || typeof data.saved !== 'boolean') reject(new Error('Offline storage unavailable'))
      else resolve(data)
    }
    worker.postMessage({ type: 'atlas-media', action }, [port2])
  })
}

export function MediaPack() {
  const [info, setInfo] = useState<MediaState>()
  const [busy, setBusy] = useState(false)
  const [delayed, setDelayed] = useState(false)
  const [message, tell] = useState('')
  const [supported, support] = useState(import.meta.env.PROD && 'serviceWorker' in navigator)
  useEffect(() => {
    if (!supported) return
    let active = true
    const workers = navigator.serviceWorker
    // A slow first visit is recoverable. Keep listening for controllerchange.
    const timer = window.setTimeout(() => {
      if (active && !workers.controller) setDelayed(true)
    }, 12000)
    async function update() {
      const worker = workers.controller
      if (!worker) return
      try {
        const result = await request(worker, 'status')
        if (active) setInfo(result)
      } catch {
        if (active) support(false)
      }
    }
    workers.addEventListener('controllerchange', update)
    window.addEventListener('focus', update)
    void update()
    return () => {
      active = false
      window.clearTimeout(timer)
      workers.removeEventListener('controllerchange', update)
      window.removeEventListener('focus', update)
    }
  }, [supported])

  async function toggle() {
    const worker = navigator.serviceWorker.controller
    if (!worker || !info) return
    const saving = !info.saved
    setBusy(true)
    tell(saving ? 'Saving the video and audio files…' : 'Removing the offline files…')
    try {
      const result = await request(worker, saving ? 'save' : 'remove')
      setInfo(result)
      tell(
        result.saved
          ? 'All four films and audio tracks are ready offline.'
          : 'Offline media removed. Lessons and study records are unchanged.',
      )
    } catch {
      tell(
        saving
          ? 'Could not save the set. Check your connection and available storage, or download individual files on each film page.'
          : 'Could not remove the offline media. Please try again.',
      )
    } finally {
      setBusy(false)
    }
  }
  return (
    <section className="media-pack">
      <div>
        <h2>
          {info?.saved ? <CheckCircle2 size={18} /> : <WifiOff size={18} />}{' '}
          {info?.saved ? 'Ready offline' : 'Watch offline'}
        </h2>
        <p role="status">
          {!supported
            ? 'Download individual MP4 or MP3 files on each film page. Browser storage for the full set is unavailable here.'
            : message ||
              (info
                ? info.saved
                  ? 'All four films, MP3 tracks and captions are saved in this browser.'
                  : 'Save all four films and their MP3 tracks on this device. Captions and transcripts are already in the offline course.'
                : delayed
                  ? 'The offline edition is not ready yet. You can download individual MP4 or MP3 files on each film page.'
                  : 'Checking availability in this browser…')}
        </p>
      </div>
      {supported && info && (
        <button type="button" disabled={busy} onClick={toggle} className="btn compact secondary">
          {!info.saved && <Download size={16} />}
          {info.saved
            ? 'Remove offline media'
            : 'Save for offline use · ' + (info.bytes / 1e6).toFixed(1) + ' MB'}
        </button>
      )}
    </section>
  )
}
