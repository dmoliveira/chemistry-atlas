import { MediaPack } from './MediaPack'
import { useRef, useState, type SyntheticEvent } from 'react'
import { ArrowRight, Download, FlaskConical, Headphones, Play, Video } from 'lucide-react'
import { films, type Film } from '../content/films'
import { byId, serial } from '../content/catalogue'
import { labById } from '../content/labs'
import { Crumbs, LessonLink, Note, Save, Share } from './Common'
import './films.css'
const file = (film: Film, ext: string) => './films/' + film.id + '.' + ext
function Library() {
  return (
    <div className="inner page">
      <Crumbs items={[['Films & audio']]} />
      <div className="page-title">
        <h1>One-minute films</h1>
        <p>
          Watch a process unfold, listen on the move or follow the transcript. Each film leads to a model
          you can change yourself.
        </p>
      </div>
      <MediaPack />
      <div className="film-grid">
        {films.map((film, i) => (
          <article key={film.id}>
            <a href={'#/film/' + film.id} className="poster">
              <img loading="lazy" width="1280" height="720" alt="" src={file(film, 'jpg')} />
              <span>
                <Play size={18} fill="currentColor" />
                01:00
              </span>
              <h2>{film.title}</h2>
            </a>
            <p>{film.description}</p>
            <div className="title-row">
              <span className="label">Film {serial(i + 1)} · English · CC</span>
              <Save item={'film/' + film.id} />
            </div>
          </article>
        ))}
      </div>
      <div className="panel">
        <h3>Prefer to listen while reading?</h3>
        <p>
          Choose <Headphones size={17} /> Listen in any lesson to have your browser read the explanation,
          example and application aloud. Voices and pronunciation vary by device. Check equations in the
          text.
        </p>
        <a href="#/curriculum" className="text-link">
          Browse lessons <ArrowRight size={16} />
        </a>
      </div>
    </div>
  )
}
function Player({ film }: { film: Film }) {
  const [audio, mode] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null),
    audioRef = useRef<HTMLAudioElement>(null)
  const [time, set] = useState(0)
  const [error, report] = useState('')
  const [speed, change] = useState(1)
  const last = useRef(0)
  const current = () => (audio ? audioRef.current : videoRef.current)
  function switchMode(toAudio: boolean) {
    if (toAudio === audio) return
    const old = current()
    if (old) {
      old.pause()
      last.current = old.currentTime
    }
    report('')
    mode(toAudio)
  }
  async function jump(t: number) {
    const media = current()
    if (!media) return
    try {
      media.currentTime = t
      await media.play()
      report('')
    } catch {
      report('Press Play to continue. If playback is unavailable, the full transcript is below.')
    }
  }
  const attr = {
    controls: true,
    preload: 'metadata',
    'aria-label': film.title,
    onTimeUpdate: (e: SyntheticEvent<HTMLMediaElement>) => set(e.currentTarget.currentTime),
    onLoadedMetadata: (e: SyntheticEvent<HTMLMediaElement>) => {
      if (last.current > 0) e.currentTarget.currentTime = last.current
      e.currentTarget.playbackRate = speed
    },
    onRateChange: (e: SyntheticEvent<HTMLMediaElement>) => change(e.currentTarget.playbackRate),
    onError: () =>
      report('Media unavailable. Reconnect to load the recording or read the transcript below.'),
    onPlaying: () => report(''),
  }
  const active = film.cues.findLastIndex(([t]) => t <= time)
  const next = films[(films.indexOf(film) + 1) % films.length]
  const lab = labById.get(film.lab)!
  return (
    <div className="page inner">
      <Crumbs items={[['Films & audio', 'films'], [film.title]]} />
      <div className="page-title">
        <span className="label">Film {serial(films.indexOf(film) + 1)} · 1 minute</span>
        <h1>{film.title}</h1>
        <p>{film.description}</p>
      </div>
      <div className="split film-view">
        <div>
          <div className="title-row">
            <div className="switcher" role="group" aria-label="Playback mode">
              <button aria-pressed={!audio} onClick={() => switchMode(false)}>
                <Video size={17} />
                Video
              </button>
              <button aria-pressed={audio} onClick={() => switchMode(true)}>
                <Headphones size={17} />
                Audio only
              </button>
            </div>
            <div className="actions">
              <Save item={'film/' + film.id} />
              <Share />
            </div>
          </div>
          {audio ? (
            <div className="audio-card">
              <img src={file(film, 'jpg')} width={1280} height={720} alt="" />
              <audio ref={audioRef} src={file(film, 'mp3')} {...attr} />
            </div>
          ) : (
            <video
              ref={videoRef}
              {...attr}
              playsInline
              poster={file(film, 'jpg')}
              src={file(film, 'mp4')}
            >
              <track kind="captions" label="English" srcLang="en" src={file(film, 'vtt')} default />
            </video>
          )}
          {error && (
            <p className="feedback incorrect" role="alert">
              {error}
            </p>
          )}
          <div className="title-row playback">
            <label>
              Speed{' '}
              <select
                value={speed}
                onChange={(event) => {
                  const s = Number(event.target.value)
                  if (current()) current()!.playbackRate = s
                  change(s)
                }}
              >
                {[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((s) => (
                  <option key={s} value={s}>
                    {s}×
                  </option>
                ))}
              </select>
            </label>
            <div className="actions">
              {['mp4', 'mp3', 'vtt'].map((ext) => (
                <a
                  href={file(film, ext)}
                  key={ext}
                  download
                  className="text-link"
                  aria-label={'Download ' + ext.toUpperCase()}
                >
                  <Download size={15} />
                  {ext.toUpperCase()}
                </a>
              ))}
            </div>
          </div>
          <a href="#/films" className="text-link media-link">
            Save the full set for offline use <ArrowRight size={16} />
          </a>
          <section className="transcript">
            <h2>Transcript</h2>
            <p>Choose a line to play from that moment.</p>
            {film.cues.map(([t, text], i) => (
              <button key={i} aria-current={i === active ? 'true' : undefined} onClick={() => jump(t)}>
                <span>0:{serial(Math.floor(t))}</span>
                {text}
              </button>
            ))}
          </section>
        </div>
        <aside className="stack">
          <div className="panel">
            <span className="label">
              <FlaskConical size={17} /> Try the experiment
            </span>
            <h3>{lab.title}</h3>
            <p>{lab.activity}</p>
            <a className="btn compact" href={'#/lab/' + lab.id}>
              Open lab <ArrowRight size={16} />
            </a>
          </div>
          <LessonLink lesson={byId.get(film.lesson)!} detail />
          <Note item={'film/' + film.id} label="Viewing notes" />
          <a href={'#/film/' + next.id} className="next">
            <span>
              <small>Next film</small>
              {next.title}
            </span>
            <ArrowRight size={20} />
          </a>
        </aside>
      </div>
    </div>
  )
}
export default function Films({ film }: { film?: Film }) {
  return film ? <Player film={film} /> : <Library />
}
