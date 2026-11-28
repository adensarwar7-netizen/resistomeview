import type { Language } from '../types'

const URDU_DIGITS = '٠١٢٣٤٥٦٧٨٩'

export function formatMediaTime(seconds: number, language: Language): string {
  const safeSeconds = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0
  const minutes = Math.floor(safeSeconds / 60)
  const remainder = String(safeSeconds % 60).padStart(2, '0')
  const value = `${minutes}:${remainder}`
  return language === 'ur'
    ? value.replace(/\d/g, (digit) => URDU_DIGITS[Number(digit)])
    : value
}
