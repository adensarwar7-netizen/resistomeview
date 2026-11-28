import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * Motion policy for the intro screens. `data-motion` is written on <html> by the in-app toggle, so
 * it is observed rather than read once: a visitor who turns ambience off mid-transition sees the
 * change immediately.
 */
export function useCozyMotion(): boolean {
  const [animate, setAnimate] = useState(() => !motionIsOff())

  useEffect(() => {
    if (typeof document === 'undefined') return

    const read = () => setAnimate(!motionIsOff())
    const queries = typeof window.matchMedia === 'function'
      ? ['(prefers-reduced-motion: reduce)', '(prefers-reduced-motion: no-preference)'].map((value) => window.matchMedia(value))
      : []
    const observer = new MutationObserver(read)

    for (const query of queries) query.addEventListener('change', read)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] })
    read()

    return () => {
      for (const query of queries) query.removeEventListener('change', read)
      observer.disconnect()
    }
  }, [])

  return animate
}

function motionIsOff(): boolean {
  if (typeof window === 'undefined') return true
  if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  return document.documentElement.dataset.motion === 'off'
}

/**
 * One warm, slowly moving backdrop shared by the welcome overlay and the sign-in screen. It is
 * mounted above the application but below their content, and it stays mounted while the visitor
 * moves from one screen to the other, so the colour fields keep drifting instead of restarting.
 *
 * Everything here is decorative and pointer-transparent. Only seven elements move on desktop and
 * five on a phone, all of them transform and opacity only, and the loops pause while the tab is
 * hidden.
 */
export function CozyScene({ phase = 'welcome' }: { phase?: 'welcome' | 'login' }) {
  const animate = useCozyMotion()
  const [hidden, setHidden] = useState(() => typeof document !== 'undefined' && document.hidden)

  useEffect(() => {
    if (typeof document === 'undefined') return
    const onVisibilityChange = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  if (typeof document === 'undefined') return null

  const classes = ['cozy-scene', animate ? '' : 'cozy-still', hidden ? 'cozy-paused' : ''].filter(Boolean).join(' ')

  return createPortal(
    <div className={classes} data-phase={phase} aria-hidden="true">
      <div className="cozy-wash" />
      <div className="cozy-shift">
        <span className="cozy-field cozy-field-a" />
        <span className="cozy-field cozy-field-b" />
        <span className="cozy-field cozy-field-c" />
        <span className="cozy-orb cozy-orb-1" />
        <span className="cozy-orb cozy-orb-2" />
        <span className="cozy-orb cozy-orb-3" />
        <span className="cozy-orb cozy-orb-4" />
      </div>
      <div className="cozy-grain" />
      <div className="cozy-vignette" />
    </div>,
    document.body,
  )
}
