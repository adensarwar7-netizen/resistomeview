import { describe, expect, it } from 'vitest'
import { clampMediaTime, mediaKeyboardAction, resolveMediaDuration } from '../lib/mediaPlayback'

describe('media keyboard controls', () => {
  it('maps play, seek, and mute keys without taking over unrelated keys', () => {
    expect(mediaKeyboardAction(' ', false)).toBe('toggle')
    expect(mediaKeyboardAction('ArrowRight', false)).toBe('forward')
    expect(mediaKeyboardAction('ArrowLeft', false)).toBe('backward')
    expect(mediaKeyboardAction('m', false)).toBe('mute')
    expect(mediaKeyboardAction('M', false)).toBe('mute')
    expect(mediaKeyboardAction('k', false)).toBeNull()
  })

  it('uses the physical M key when the keyboard layout produces a different character', () => {
    expect(mediaKeyboardAction('م', true, 'KeyM')).toBe('mute')
    expect(mediaKeyboardAction('م', true)).toBeNull()
  })

  it('reverses seek directions for the Urdu reading direction', () => {
    expect(mediaKeyboardAction('ArrowLeft', true)).toBe('forward')
    expect(mediaKeyboardAction('ArrowRight', true)).toBe('backward')
    expect(mediaKeyboardAction(' ', true)).toBe('toggle')
  })
})

describe('media seeking', () => {
  it('seeks by five seconds while staying inside the clip', () => {
    expect(clampMediaTime(3, -5, 8)).toBe(0)
    expect(clampMediaTime(3, 5, 8)).toBe(8)
    expect(clampMediaTime(20, 5, 8)).toBe(8)
  })

  it('uses the verified duration when metadata is unavailable', () => {
    expect(resolveMediaDuration(8.042667, Number.NaN)).toBe(8.042667)
    expect(resolveMediaDuration(8.042667, 12)).toBe(12)
    expect(resolveMediaDuration(8.042667, Number.POSITIVE_INFINITY)).toBe(8.042667)
  })
})
