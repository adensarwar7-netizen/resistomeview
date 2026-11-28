import type { Language } from '../types'

export function formatSavedDate(value: string, language: Language) {
  const locale = language === 'ur' ? 'ur-PK-u-nu-arab' : 'en-GB'
  return new Date(value).toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short', hourCycle: 'h23' })
}
