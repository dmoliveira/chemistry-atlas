import { useEffect, useMemo, useRef, useState } from 'react'
import { Headphones, Pause, Play, RotateCcw, Square } from 'lucide-react'
import type { Reading } from '../content/course'
import { films } from '../content/films'
import { lessonScript, sections } from '../study/speech'

export function Listen({ lesson }: { lesson: Reading }) {
  const [phase, change] = useState<'ready' | 'speaking' | 'paused' | 'unavailable'>('ready')
  const player = useRef<SpeechSynthesisUtterance | null>(null)
  const [index, setIndex] = useState(0)
  const [speed, setSpeed] = useState(1)
  const script = useMemo(() => lessonScript(lesson), [lesson])
  const active = phase === 'speaking' || phase === 'paused'
  const cue = script[index]
  function stop() {
    const current = player.current
    if (!current) return
    current.onend = current.onerror = null
    player.current = null
    const synth = window.speechSynthesis
    synth.cancel()
    if (synth.paused) synth.resume()
  }
  useEffect(() => stop, [])

  function start(from: number, rate = speed) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      change('unavailable')
      return
    }
    stop()
    function speak(i: number) {
      if (i >= script.length) {
        player.current = null
        change('ready')
        return
      }
      try {
        const utterance = new SpeechSynthesisUtterance(script[i].text)
        utterance.lang = 'en-GB'
        utterance.rate = rate
        utterance.onend = () => {
          if (player.current === utterance) speak(i + 1)
        }
        utterance.onerror = () => {
          if (player.current !== utterance) return
          change('unavailable')
          player.current = null
        }
        player.current = utterance
        setIndex(i)
        window.speechSynthesis.speak(utterance)
      } catch {
        player.current = null
        change('unavailable')
      }
    }
    change('speaking')
    speak(from)
  }

  function toggle() {
    if (phase === 'speaking') {
      window.speechSynthesis.pause()
      change('paused')
    } else if (phase === 'paused') {
      window.speechSynthesis.resume()
      change('speaking')
    } else start(0)
  }

  if (phase === 'unavailable') {
    const film = films.find((f) => f.lesson === lesson.id)
    return (
      <small role="status">
        Device speech unavailable.{' '}
        <a href={film ? '#/film/' + film.id : '#/films'}>Open recorded audio</a>
      </small>
    )
  }

  return (
    <>
      <div className="listen">
        <button
          className="text-link"
          onClick={toggle}
          title="Read this lesson using your browser’s voice"
        >
          {phase === 'speaking' ? (
            <>
              <Pause size={17} /> Pause
            </>
          ) : phase === 'paused' ? (
            <>
              <Play size={17} /> Resume
            </>
          ) : (
            <>
              <Headphones size={18} /> Listen
            </>
          )}
        </button>
        {active && (
          <button
            className="iconbutton"
            aria-label="Stop narration"
            onClick={() => {
              stop()
              change('ready')
            }}
          >
            <Square size={14} />
          </button>
        )}
      </div>
      {active && (
        <div className="narrator" role="group" aria-label="Lesson narration">
          <div className="speech-controls">
            <label className="field">
              Section
              <select
                value={cue.section}
                onChange={(e) =>
                  start(script.findIndex((s) => s.section === Number(e.currentTarget.value)))
                }
              >
                {sections.map((name, i) => (
                  <option value={i} key={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              Speed
              <select
                value={speed}
                onChange={(e) => {
                  const value = Number(e.currentTarget.value)
                  setSpeed(value)
                  start(index, value)
                }}
              >
                {[0.65, 0.8, 1, 1.25, 1.5].map((n) => (
                  <option key={n} value={n}>
                    {n}×
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p>{cue.text}</p>
          <div className="title-row">
            <small>
              Sentence {index + 1} of {script.length}
            </small>
            <button className="text-link" onClick={() => start(index)}>
              <RotateCcw size={15} /> Replay sentence
            </button>
          </div>
        </div>
      )}
    </>
  )
}
