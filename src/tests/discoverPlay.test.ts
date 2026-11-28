import { describe, expect, it } from 'vitest'
import { discoverVideos, videoForMechanism } from '../data/discoverPlay'
import { formatMediaTime } from '../lib/mediaTime'
import { resolveTree } from '../i18n/core'
import { en } from '../i18n/en'
import { ur } from '../i18n/ur'

describe('Discover & Play media catalog', () => {
  it('provides one correctly paired local asset for each scientific topic', () => {
    expect(discoverVideos.map((video) => video.id)).toEqual([
      'understanding-amr',
      'beta-lactamase',
      'efflux-pump',
      'horizontal-gene-transfer',
      'one-health',
    ])
    expect(discoverVideos.map((video) => video.src)).toEqual([
      '/videos/01-understanding-amr.mp4',
      '/videos/02-beta-lactamase.mp4',
      '/videos/03-efflux-pump.mp4',
      '/videos/04-horizontal-gene-transfer.mp4',
      '/videos/05-one-health.mp4',
    ])
    expect(discoverVideos.map((video) => video.poster)).toEqual([
      '/posters/01-understanding-amr.png',
      '/posters/02-beta-lactamase.png',
      '/posters/03-efflux-pump.png',
      '/posters/04-horizontal-gene-transfer.png',
      '/posters/05-one-health.png',
    ])
  })

  it('attaches mechanism videos only to their matching explanations', () => {
    expect(videoForMechanism('enzymatic-inactivation')?.id).toBe('beta-lactamase')
    expect(videoForMechanism('active-efflux')?.id).toBe('efflux-pump')
    expect(videoForMechanism('target-alteration')).toBeUndefined()
    expect(videoForMechanism('unknown')).toBeUndefined()
  })

  it('provides Urdu titles, descriptions, captions, guidance, and controls for every video', () => {
    const urdu = resolveTree(en, ur, 'ur')
    for (const video of discoverVideos) {
      expect(urdu.discoverPlay.videos[video.id].title).not.toBe(en.discoverPlay.videos[video.id].title)
      expect(urdu.discoverPlay.videos[video.id].description).not.toBe(en.discoverPlay.videos[video.id].description)
      expect(urdu.discoverPlay.videos[video.id].caption).not.toBe(en.discoverPlay.videos[video.id].caption)
      expect(urdu.discoverPlay.videos[video.id].roviNote).not.toBe(en.discoverPlay.videos[video.id].roviNote)
    }
    for (const key of ['play', 'pause', 'replay', 'seek', 'seekValue', 'mute', 'unmute', 'loading', 'error', 'retry'] as const) {
      expect(urdu.discoverPlay.controls[key]).not.toBe(en.discoverPlay.controls[key])
      expect(urdu.discoverPlay.controls[key].length).toBeGreaterThan(0)
    }
    for (const key of ['eyebrow', 'novaTitle', 'novaIntro', 'sectionLabel', 'localNote', 'keyboardHint'] as const) {
      expect(urdu.discoverPlay[key]).not.toBe(en.discoverPlay[key])
      expect(urdu.discoverPlay[key].length).toBeGreaterThan(0)
    }
  })
})

describe('localized media time', () => {
  it('formats elapsed seconds for English controls', () => {
    expect(formatMediaTime(0, 'en')).toBe('0:00')
    expect(formatMediaTime(65.8, 'en')).toBe('1:05')
    expect(formatMediaTime(600, 'en')).toBe('10:00')
  })

  it('uses Urdu digits without changing the underlying time', () => {
    expect(formatMediaTime(65.8, 'ur')).toBe('١:٠٥')
    expect(formatMediaTime(600, 'ur')).toBe('١٠:٠٠')
  })

  it('keeps unavailable or invalid durations safe', () => {
    expect(formatMediaTime(Number.NaN, 'en')).toBe('0:00')
    expect(formatMediaTime(Number.POSITIVE_INFINITY, 'en')).toBe('0:00')
    expect(formatMediaTime(-4, 'en')).toBe('0:00')
  })
})
