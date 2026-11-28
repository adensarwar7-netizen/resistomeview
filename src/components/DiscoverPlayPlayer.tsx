import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { AlertCircle, HardDrive, Keyboard, Loader2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import type { DiscoverVideo, DiscoverVideoId } from '../data/discoverPlay'
import { discoverVideoById } from '../data/discoverPlay'
import { useExperience } from '../context/useExperience'
import { useLanguage } from '../i18n/LanguageContext'
import { clampMediaTime, mediaKeyboardAction, resolveMediaDuration } from '../lib/mediaPlayback'
import { DEMO_PLAY_EVENT } from '../lib/guidance'
import { formatMediaTime } from '../lib/mediaTime'
import { Nova } from './Nova'
import { Rovi } from './Rovi'

interface DiscoverPlayPlayerProps {
  video?: DiscoverVideo
  videoId?: DiscoverVideoId
  showNova?: boolean
  headingLevel?: 2 | 3
  /** `data-rovi` name a Demo Mode step can point at, so the tour highlights this player only. */
  roviTarget?: string
}

export function DiscoverPlayPlayer(props: DiscoverPlayPlayerProps) {
  const video = props.video ?? (props.videoId ? discoverVideoById[props.videoId] : undefined)
  return video ? <DiscoverPlayPlayerInstance key={`${video.id}:${video.src}`} {...props} video={video} /> : null
}

function DiscoverPlayPlayerInstance({
  video,
  showNova = false,
  headingLevel = 2,
  roviTarget,
}: DiscoverPlayPlayerProps & { video: DiscoverVideo }) {
  const { language, isUrdu, s, t } = useLanguage()
  const { animate } = useExperience()
  const videoRef = useRef<HTMLVideoElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const primaryButtonRef = useRef<HTMLButtonElement>(null)
  const retryButtonRef = useRef<HTMLButtonElement>(null)
  const recoverFocusRef = useRef(false)
  const instanceId = useId()
  const [nearViewport, setNearViewport] = useState(false)
  const [playRequested, setPlayRequested] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [buffering, setBuffering] = useState(false)
  const [ended, setEnded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [canSeek, setCanSeek] = useState(false)
  const [muted, setMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(video.duration)
  const [retryVersion, setRetryVersion] = useState(0)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    if (typeof IntersectionObserver !== 'function') {
      setNearViewport(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearViewport(true)
        observer.disconnect()
      }
    }, { rootMargin: '240px' })
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const media = videoRef.current
    if (!media || !playRequested) return
    let cancelled = false
    setBuffering(true)
    media.play().catch((error: DOMException) => {
      if (cancelled) return
      if (error.name !== 'AbortError') setHasError(true)
      setBuffering(false)
    }).finally(() => {
      if (!cancelled) setPlayRequested(false)
    })
    return () => { cancelled = true }
  }, [playRequested, retryVersion])

  useEffect(() => {
    const media = videoRef.current
    return () => { media?.pause() }
  }, [retryVersion])

  useEffect(() => {
    if (!hasError) return
    const active = document.activeElement
    const focusWasInside = active instanceof Node && Boolean(sectionRef.current?.contains(active))
    if (!recoverFocusRef.current && !focusWasInside) return
    recoverFocusRef.current = false
    const frame = window.requestAnimationFrame(() => retryButtonRef.current?.focus())
    return () => window.cancelAnimationFrame(frame)
  }, [hasError])

  const copy = s.discoverPlay.videos[video.id]
  const controls = s.discoverPlay.controls
  const Heading = headingLevel === 3 ? 'h3' : 'h2'
  const titleId = `${instanceId}-title`
  const descriptionId = `${instanceId}-description`
  const captionId = `${instanceId}-caption`
  const shouldLoad = nearViewport || hasStarted || playRequested
  const primaryLabel = ended ? controls.replay : isPlaying ? controls.pause : controls.play
  const PrimaryIcon = ended ? RotateCcw : isPlaying ? Pause : Play
  const MuteIcon = muted ? VolumeX : Volume2

  const focusPrimaryControl = () => {
    window.requestAnimationFrame(() => primaryButtonRef.current?.focus())
  }

  const requestPlayback = () => {
    if (hasError) return
    const active = document.activeElement
    recoverFocusRef.current = active === document.body || Boolean(sectionRef.current?.contains(active))
    if (ended && videoRef.current) {
      videoRef.current.currentTime = 0
      setCurrentTime(0)
      setEnded(false)
    }
    setHasStarted(true)
    setNearViewport(true)
    setPlayRequested(true)
  }

  const playFromOverlay = () => {
    requestPlayback()
    focusPrimaryControl()
  }

  const togglePlayback = () => {
    const media = videoRef.current
    if (!media || hasError) return
    if (ended) {
      requestPlayback()
      return
    }
    if (media.paused) requestPlayback()
    else media.pause()
  }

  const seekBy = (offset: number) => {
    const media = videoRef.current
    if (!media || !canSeek || hasError) return
    const target = clampMediaTime(media.currentTime, offset, duration)
    media.currentTime = target
    setCurrentTime(target)
    setEnded(false)
  }

  const onFrameKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return
    const command = mediaKeyboardAction(event.key, isUrdu, event.code)
    if (!command) return
    event.preventDefault()
    if (command === 'toggle') togglePlayback()
    else if (command === 'mute') setMuted((value) => !value)
    else seekBy(command === 'forward' ? 5 : -5)
  }

  const seekTo = (value: number) => {
    const media = videoRef.current
    if (!media) return
    const target = clampMediaTime(value, 0, duration)
    media.currentTime = target
    setCurrentTime(target)
    setEnded(false)
  }

  const onMediaError = () => {
    const active = document.activeElement
    if (active !== document.body) {
      recoverFocusRef.current = active instanceof Node && Boolean(sectionRef.current?.contains(active))
    }
    setHasError(true)
    setBuffering(false)
    setIsPlaying(false)
  }

  const retry = () => {
    setHasError(false)
    setBuffering(true)
    setCanSeek(false)
    setCurrentTime(0)
    setDuration(video.duration)
    setEnded(false)
    setHasStarted(true)
    setNearViewport(true)
    setRetryVersion((value) => value + 1)
    setPlayRequested(true)
    recoverFocusRef.current = true
    focusPrimaryControl()
  }

  // Demo Mode names one player and asks it to run a few silent seconds. The timer is torn down with
  // the listener, so pausing, skipping, exiting or unmounting can never leave a video running.
  useEffect(() => {
    if (!roviTarget) return
    let timer: number | null = null
    const onDemoPlay = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== roviTarget) return
      const media = videoRef.current
      // Muted first, and always: a tour is never allowed to start sound on somebody's behalf.
      if (media) media.muted = true
      setMuted(true)
      requestPlayback()
      if (timer !== null) window.clearTimeout(timer)
      timer = window.setTimeout(() => { videoRef.current?.pause(); timer = null }, 6000)
    }
    window.addEventListener(DEMO_PLAY_EVENT, onDemoPlay)
    return () => {
      window.removeEventListener(DEMO_PLAY_EVENT, onDemoPlay)
      if (timer !== null) window.clearTimeout(timer)
    }
  }, [roviTarget])

  return (
    <section ref={sectionRef} className="card overflow-hidden" aria-labelledby={titleId} data-discover-video={video.id} data-rovi={roviTarget}>
      <div className="grid items-start gap-5 p-4 sm:p-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(250px,0.78fr)]">
        <div className="min-w-0">
          <div
            ref={frameRef}
            className="group relative aspect-video overflow-hidden rounded-xl bg-[#0B1F33]"
            tabIndex={0}
            onKeyDown={onFrameKeyDown}
            role="region"
            aria-label={`${copy.title}. ${s.discoverPlay.keyboardHint}`}
            aria-describedby={`${descriptionId} ${captionId}`}
          >
            <video
              key={`${video.id}-${retryVersion}`}
              ref={videoRef}
              className="h-full w-full bg-[#0B1F33] object-contain"
              src={shouldLoad ? video.src : undefined}
              poster={video.poster}
              preload="none"
              playsInline
              muted={muted}
              onPlay={() => { setIsPlaying(true); setBuffering(false); setHasStarted(true); setEnded(false) }}
              onPlaying={() => { setIsPlaying(true); setBuffering(false); recoverFocusRef.current = false }}
              onPause={(event) => {
                if (event.currentTarget !== videoRef.current) return
                setIsPlaying(false)
                setBuffering(false)
              }}
              onWaiting={() => setBuffering(true)}
              onCanPlay={() => { setBuffering(false); setCanSeek(true) }}
              onLoadedMetadata={(event) => setDuration(resolveMediaDuration(video.duration, event.currentTarget.duration))}
              onDurationChange={(event) => setDuration(resolveMediaDuration(video.duration, event.currentTarget.duration))}
              onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
              onEnded={() => { setIsPlaying(false); setBuffering(false); setEnded(true) }}
              onError={onMediaError}
              onClick={togglePlayback}
            />

            {!hasStarted && !hasError && (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-[#071827]/55 via-transparent to-transparent">
                <img src={video.poster} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
                <button
                  type="button"
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-[#138A83] text-white shadow-[0_10px_30px_rgba(7,24,39,.3)] transition hover:scale-105 hover:bg-[#0F766E] focus-visible:outline-white sm:h-[72px] sm:w-[72px]"
                  onClick={playFromOverlay}
                  aria-label={`${controls.play}: ${copy.title}`}
                >
                  <Play size={28} fill="currentColor" className="ms-1 rtl:-scale-x-100" aria-hidden="true" />
                </button>
                <span className="absolute bottom-4 rounded-full bg-[#071827]/70 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">{formatMediaTime(video.duration, language)}</span>
              </div>
            )}

            {buffering && !hasError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#071827]/35 text-white" role="status" aria-live="polite">
                {animate ? <Loader2 size={30} className="animate-spin" aria-hidden="true" /> : <Loader2 size={30} aria-hidden="true" />}
                <span className="rounded-full bg-[#071827]/70 px-3 py-1.5 text-xs font-medium">{controls.loading}</span>
              </div>
            )}

            {ended && !hasError && (
              <button
                type="button"
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#071827]/50 text-sm font-semibold text-white"
                onClick={playFromOverlay}
                aria-label={`${controls.replay}: ${copy.title}`}
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-[#138A83]"><RotateCcw size={26} aria-hidden="true" /></span>
                {controls.replay}
              </button>
            )}

            {hasError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#071827]/80 p-5 text-center text-white" role="alert">
                <AlertCircle size={30} className="text-amber-300" aria-hidden="true" />
                <p className="max-w-sm text-sm leading-6">{controls.error}</p>
                <button ref={retryButtonRef} type="button" className="btn-primary !bg-white !px-4 !py-2 !text-xs !text-[#16324F]" onClick={retry}>{controls.retry}</button>
              </div>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button ref={primaryButtonRef} type="button" className="btn-secondary !min-h-10 !gap-2 !px-3 !py-2 !text-xs" onClick={togglePlayback} disabled={hasError} aria-label={`${primaryLabel}: ${copy.title}`}>
              <PrimaryIcon size={15} aria-hidden="true" />
              {primaryLabel}
            </button>
            <button type="button" className="icon-button !h-10 !w-10" onClick={() => setMuted((value) => !value)} aria-label={muted ? controls.unmute : controls.mute} title={muted ? controls.unmute : controls.mute}>
              <MuteIcon size={17} aria-hidden="true" />
            </button>
            <div className="min-w-[180px] flex-1 basis-full sm:basis-56">
              <input
                type="range"
                min={0}
                max={duration}
                step={0.1}
                value={Math.min(currentTime, duration)}
                onChange={(event) => seekTo(Number(event.target.value))}
                disabled={!canSeek || hasError}
                className="h-8 w-full cursor-pointer accent-[#138A83] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label={controls.seek}
                aria-valuetext={t(controls.seekValue, { current: formatMediaTime(currentTime, language), duration: formatMediaTime(duration, language) })}
              />
            </div>
            <span dir="ltr" className="science-mono whitespace-nowrap text-[11px] font-semibold text-slate-500">{formatMediaTime(currentTime, language)} / {formatMediaTime(duration, language)}</span>
          </div>
        </div>

        <div className="min-w-0 space-y-4">
          <div>
            <div className="eyebrow mb-2">{s.discoverPlay.sectionLabel}</div>
            <Heading id={titleId} className={`text-lg font-semibold text-[#16324F] ${isUrdu ? '!tracking-normal' : ''}`}>{copy.title}</Heading>
            <p id={descriptionId} className="mt-2 text-xs leading-6 text-slate-600">{copy.description}</p>
          </div>

          {showNova && (
            <div className="flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50/60 p-3">
              <Nova size={46} state="explaining" animate={animate} className="shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#16324F]">{s.discoverPlay.novaTitle}</div>
                <p className="mt-1 text-[11px] leading-5 text-slate-600">{s.discoverPlay.novaIntro}</p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
            <Rovi size={44} state="explaining" animate={animate} className="shrink-0" />
            <div className="min-w-0">
              <div dir="ltr" className="text-xs font-semibold text-[#138A83]">ROVI</div>
              <p className="mt-1 text-[11px] leading-5 text-slate-600">{copy.roviNote}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 bg-slate-50/70 px-4 py-3 sm:px-5">
        <p id={captionId} className="text-[11px] leading-5 text-slate-500">{copy.caption}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-medium text-slate-400">
          <span className="inline-flex items-center gap-1.5"><HardDrive size={12} aria-hidden="true" />{s.discoverPlay.localNote}</span>
          <span className="inline-flex items-center gap-1.5"><Keyboard size={12} aria-hidden="true" />{s.discoverPlay.keyboardHint}</span>
        </div>
      </div>
    </section>
  )
}
