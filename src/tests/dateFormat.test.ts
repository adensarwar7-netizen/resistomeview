import { describe, expect, it } from 'vitest'
import { formatSavedDate } from '../lib/dateFormat'

const localDate = new Date(2026, 10, 27, 9, 5)
const isoDate = localDate.toISOString()

describe('saved-date localization', () => {
  it('formats the same stored instant in English', () => {
    expect(formatSavedDate(isoDate, 'en')).toBe('27 Nov 2026, 09:05')
  })

  it('formats the same stored instant in natural Pakistani Urdu', () => {
    expect(formatSavedDate(isoDate, 'ur')).toBe('٢٧ نومبر، ٢٠٢٦، ٠٩:٠٥')
  })
})
