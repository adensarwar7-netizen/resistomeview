export type MediaKeyboardCommand = 'toggle' | 'forward' | 'backward' | 'mute'

export function mediaKeyboardAction(key: string, isUrdu: boolean, code?: string): MediaKeyboardCommand | null {
  if (key === ' ') return 'toggle'
  if (code === 'KeyM' || key.toLowerCase() === 'm') return 'mute'
  if (key === 'ArrowRight') return isUrdu ? 'backward' : 'forward'
  if (key === 'ArrowLeft') return isUrdu ? 'forward' : 'backward'
  return null
}

export function clampMediaTime(time: number, offset: number, duration: number): number {
  const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : 0
  return Math.min(safeDuration, Math.max(0, time + offset))
}

export function resolveMediaDuration(fallback: number, reported: number): number {
  return Number.isFinite(reported) && reported > 0 ? reported : fallback
}
