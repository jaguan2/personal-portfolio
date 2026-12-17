import { useEffect, useRef, useState } from 'react'
import { radioTracks, youtubeVideoId } from './cafeRadioTracks'
import './CafeRadio.css'

function savedVolume() {
  try {
    const saved = localStorage.getItem('cafeRadioVolume')
    const value = Number(saved)
    if (saved !== null && Number.isFinite(value) && value >= 0 && value <= 100) return value
  } catch { /* Use the default when storage is unavailable. */ }
  return 35
}

function VinylRecord() {
  return (
    <svg className="vinyl-record" viewBox="0 0 64 64" aria-hidden="true">
      <g className="tt-record">
        <circle className="tt-vinyl" cx="32" cy="32" r="30" />
        <circle className="tt-groove" cx="32" cy="32" r="25" />
        <circle className="tt-groove" cx="32" cy="32" r="21" />
        <circle className="tt-groove" cx="32" cy="32" r="17" />
        <path className="tt-sheen" d="M13 25a20 20 0 0 1 12-12M39 51a20 20 0 0 0 12-12" />
        <circle className="tt-label" cx="32" cy="32" r="9" />
        <path className="tt-mark" d="M26 26h12v3H26zM26 35h8v2h-8z" />
        <circle className="tt-hole" cx="32" cy="32" r="3" />
      </g>
    </svg>
  )
}


function CafeRadio() {
  const playerRef = useRef(null)
  const holderRef = useRef(null)
  const wrapperRef = useRef(null)
  const triggerRef = useRef(null)
  const closeRef = useRef(null)
  const trackRef = useRef(radioTracks[0])
  const loadedVideoRef = useRef(null)
  const wantsPlaybackRef = useRef(false)
  const startingRef = useRef(false)
  const [open, setOpen] = useState(false)
  const [interacted, setInteracted] = useState(false)
  const [initialized, setInitialized] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [starting, setStartingState] = useState(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const [track, setTrack] = useState(radioTracks[0])
  const [title, setTitle] = useState(track.title)
  const [artist, setArtist] = useState(track.artist)
  const [link, setLink] = useState('')
  const [linkError, setLinkError] = useState('')
  const [volume, setVolume] = useState(savedVolume)
  const volumeRef = useRef(volume)

  const setStarting = value => {
    startingRef.current = value
    setStartingState(value)
  }

  const closePanel = (restoreFocus = false) => {
    setOpen(false)
    if (restoreFocus) triggerRef.current?.focus()
  }

  // Prepare after the page has loaded, without starting any music.
  useEffect(() => {
    if (navigator.connection?.saveData) return
    let delay
    let idle
    const prepare = () => {
      delay = window.setTimeout(() => {
        if (document.hidden) return
        if (window.requestIdleCallback) {
          idle = window.requestIdleCallback(() => setInitialized(true), { timeout: 3000 })
        } else setInitialized(true)
      }, 1200)
    }
    if (document.readyState === 'complete') prepare()
    else window.addEventListener('load', prepare, { once: true })
    return () => {
      window.removeEventListener('load', prepare)
      window.clearTimeout(delay)
      if (idle !== undefined) window.cancelIdleCallback(idle)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const outside = event => {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false)
    }
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  useEffect(() => {
    if (!initialized) return
    let disposed = false
    let created = false
    let previousReady
    let apiReady
    setReady(false)
    setError('')
    const fail = (message, resetPlayer = true) => {
      if (disposed) return
      window.clearTimeout(timeout)
      wantsPlaybackRef.current = false
      setError(message)
      if (resetPlayer) setReady(false)
      setPlaying(false)
      setStarting(false)
    }
    const apiFailure = () => fail('YouTube could not connect. Retry or open the track on YouTube.')
    const timeout = window.setTimeout(apiFailure, 15000)
    const updateDetails = player => {
      try {
        const data = player.getVideoData?.()
        if (data?.video_id && data.video_id !== trackRef.current.id) return
        if (data?.title) setTitle(data.title)
        if (data?.author) setArtist(data.author)
      } catch { /* Keep the selected track's fallback details. */ }
    }
    const createPlayer = () => {
      if (disposed || created || !holderRef.current || !window.YT?.Player) return
      created = true
      const mount = document.createElement('div')
      holderRef.current.replaceChildren(mount)
      loadedVideoRef.current = trackRef.current.id
      playerRef.current = new window.YT.Player(mount, {
        height: '200',
        width: '320',
        videoId: loadedVideoRef.current,
        playerVars: { autoplay: 0, playsinline: 1, origin: window.location.origin },
        events: {
          onReady: event => {
            if (disposed) return
            window.clearTimeout(timeout)
            event.target.setVolume(volumeRef.current)
            setReady(true)
            if (loadedVideoRef.current !== trackRef.current.id) {
              loadedVideoRef.current = trackRef.current.id
              if (wantsPlaybackRef.current) event.target.loadVideoById(trackRef.current.id)
              else event.target.cueVideoById(trackRef.current.id)
            } else if (wantsPlaybackRef.current) event.target.playVideo()
            updateDetails(event.target)
          },
          onStateChange: event => {
            if (disposed) return
            const currentId = event.target.getVideoData?.().video_id
            if (currentId && currentId !== trackRef.current.id) return
            if (event.data === window.YT.PlayerState.PLAYING) {
              // A late response must not restart cancelled playback.
              if (!wantsPlaybackRef.current) {
                event.target.pauseVideo()
                return
              }
              setPlaying(true)
              setStarting(false)
              setError('')
              updateDetails(event.target)
            } else {
              setPlaying(false)
              if (event.data === window.YT.PlayerState.BUFFERING) {
                setStarting(wantsPlaybackRef.current)
              } else if (event.data === window.YT.PlayerState.PAUSED) {
                // YouTube can pause the previous video while loading a new one.
                if (!startingRef.current) wantsPlaybackRef.current = false
              } else if (event.data === window.YT.PlayerState.ENDED) {
                if (wantsPlaybackRef.current) {
                  event.target.seekTo(0, true)
                  event.target.playVideo()
                } else setStarting(false)
              }
            }
          },
          onError: event => {
            const unavailable = [100, 101, 150].includes(event.data)
            fail(unavailable
              ? 'This track is unavailable in the player. Choose another track or open it on YouTube.'
              : 'This track could not play. Retry or choose another track.', false)
          },
          onAutoplayBlocked: () => fail('Press Play to start music, or open the track on YouTube.', false)
        }
      })
    }
    let script = document.getElementById('yt-iframe-api')
    if (window.YT?.Player) createPlayer()
    else {
      previousReady = window.onYouTubeIframeAPIReady
      apiReady = () => {
        if (typeof previousReady === 'function') previousReady()
        createPlayer()
      }
      window.onYouTubeIframeAPIReady = apiReady
      if (!script) {
        script = document.createElement('script')
        script.id = 'yt-iframe-api'
        script.src = 'https://www.youtube.com/iframe_api'
        script.async = true
        document.body.appendChild(script)
      }
      script.addEventListener('error', apiFailure)
    }
    return () => {
      disposed = true
      window.clearTimeout(timeout)
      script?.removeEventListener('error', apiFailure)
      if (apiReady && window.onYouTubeIframeAPIReady === apiReady) window.onYouTubeIframeAPIReady = previousReady
      try { playerRef.current?.destroy?.() } catch { /* Already removed. */ }
      playerRef.current = null
    }
  }, [initialized, attempt])

  // onReady only confirms the API; a video can still stall while buffering.
  useEffect(() => {
    if (!starting) return
    const timeout = window.setTimeout(() => {
      wantsPlaybackRef.current = false
      playerRef.current?.pauseVideo?.()
      setStarting(false)
      setPlaying(false)
      setError('This track is taking too long. Retry or choose another track.')
    }, 20000)
    return () => window.clearTimeout(timeout)
  }, [starting, track.id, attempt])

  const prepareRetry = () => {
    if (error && !ready) {
      if (!window.YT?.Player) document.getElementById('yt-iframe-api')?.remove()
      setAttempt(value => value + 1)
    }
    setInitialized(true)
  }
  const startPlayback = () => {
    wantsPlaybackRef.current = true
    setStarting(true)
    setError('')
    if (ready) playerRef.current?.playVideo()
    prepareRetry()
  }
  const togglePlayback = () => {
    if (wantsPlaybackRef.current || playing || starting) {
      wantsPlaybackRef.current = false
      setStarting(false)
      if (ready) playerRef.current?.pauseVideo()
      setPlaying(false)
    } else startPlayback()
  }
  const openRadio = () => {
    if (open) setOpen(false)
    else {
      setInteracted(true)
      setOpen(true)
      if (!playing && !starting) startPlayback()
    }
  }
  const selectTrack = selected => {
    trackRef.current = selected
    setTrack(selected)
    setTitle(selected.title)
    setArtist(selected.artist)
    setLinkError('')
    setError('')
    setPlaying(false)
    setStarting(true)
    wantsPlaybackRef.current = true
    if (ready) {
      loadedVideoRef.current = selected.id
      playerRef.current?.loadVideoById(selected.id)
    }
    prepareRetry()
  }
  const playLink = event => {
    event.preventDefault()
    const id = youtubeVideoId(link)
    if (!id) {
      setLinkError('Enter a YouTube video link, such as youtube.com/watch?v=…')
      return
    }
    selectTrack(radioTracks.find(item => item.id === id) || {
      id, label: 'Your selection', title: 'Your YouTube selection', artist: 'YouTube'
    })
  }
  const changeVolume = event => {
    const value = Number(event.target.value)
    volumeRef.current = value
    setVolume(value)
    if (ready) playerRef.current?.setVolume(value)
    try { localStorage.setItem('cafeRadioVolume', String(value)) } catch { /* Visit-only volume is fine. */ }
  }

  return (
    <>
      <div className="cafe-radio-holder" ref={holderRef} aria-hidden="true" inert />
      <div className="cafe-radio-widget" ref={wrapperRef} onBlurCapture={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}>
        {open && (
          <section className={`radio-panel ${playing ? 'is-playing' : ''}`} id="cafe-radio-controls" role="dialog" aria-modal="false" aria-labelledby="radio-heading">
            <div className="radio-panel-record"><VinylRecord /></div>
            <div className="radio-copy">
              <p id="radio-heading" className="radio-heading">Café radio</p>
              <a className="radio-track" href={`https://www.youtube.com/watch?v=${track.id}`} target="_blank" rel="noopener noreferrer" title={title} aria-label={`Listen to ${title} on YouTube`}>{title}</a>
              <p className="radio-artist">{artist}</p>
            </div>
            <div className="radio-actions">
              <button type="button" className="radio-play radio-control" onClick={togglePlayback} aria-label={starting ? 'Cancel music loading' : playing ? 'Pause music' : 'Play music'}>
                {starting ? (
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
                ) : playing ? (
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M7 4v16l14-8z" /></svg>
                )}
              </button>
              <button type="button" className="radio-close radio-control" ref={closeRef} onClick={() => closePanel(true)} aria-label="Close music controls">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
              </button>
            </div>
            <div className="radio-volume">
              <label htmlFor="cafe-radio-volume" className="radio-sr-only">Volume</label>
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                {volume > 0 ? <path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" /> : <path d="m16 9 6 6m0-6-6 6" />}
              </svg>
              <input id="cafe-radio-volume" type="range" min="0" max="100" step="1" value={volume} onChange={changeVolume} aria-valuetext={`${volume} percent`} title={`Volume: ${volume}%`} />
            </div>
            <div className="radio-stations">
              <label htmlFor="cafe-radio-station">Music</label>
              <select id="cafe-radio-station" value={track.id} onChange={event => selectTrack(radioTracks.find(item => item.id === event.target.value) || track)}>
                {radioTracks.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
                {!radioTracks.some(item => item.id === track.id) && <option value={track.id}>{title}</option>}
              </select>
            </div>
            <form className="radio-link-form" onSubmit={playLink}>
              <label htmlFor="cafe-radio-link">Or play a YouTube link</label>
              <div className="radio-link-inputs">
                <input id="cafe-radio-link" type="text" inputMode="url" autoComplete="off" placeholder="Paste a video link" value={link} onChange={event => { setLink(event.target.value); setLinkError('') }} aria-invalid={Boolean(linkError)} aria-describedby={linkError ? 'radio-link-error' : undefined} />
                <button type="submit">Play</button>
              </div>
              {linkError && <p id="radio-link-error" className="radio-link-error" role="alert">{linkError}</p>}
            </form>
            <p className="radio-status" role="status">{error ? 'Playback unavailable' : starting ? 'Starting music…' : playing ? 'Now playing' : ready ? 'Ready when you are' : 'Connecting to YouTube…'}</p>
            {error && <p className="radio-error">{error} <button type="button" onClick={startPlayback}>Retry</button></p>}
          </section>
        )}
        <button type="button" className={`cafe-radio ${playing ? 'is-playing' : ''}`} ref={triggerRef} onClick={openRadio}
          aria-label={open ? 'Close cafe radio' : playing || starting ? 'Open cafe radio controls' : 'Play cafe radio'}
          aria-expanded={open} aria-controls="cafe-radio-controls" aria-haspopup="dialog" title="Café radio">
          <VinylRecord />
          <span className="radio-playback-badge" aria-hidden="true">
            {starting ? '…' : playing ? (
              <svg viewBox="0 0 16 16" width="10" height="10" fill="currentColor"><path d="M4 3h3v10H4zm5 0h3v10H9z" /></svg>
            ) : (
              <svg viewBox="0 0 16 16" width="10" height="10" fill="currentColor"><path d="M5 3v10l8-5z" /></svg>
            )}
          </span>
        </button>
        <p className="radio-feedback" role="status" hidden={!interacted || open || (!starting && !error)}>{error || 'Starting music… Open the radio to pause or change tracks.'}</p>
      </div>
    </>
  )
}

export default CafeRadio
