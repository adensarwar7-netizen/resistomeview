import { Languages } from 'lucide-react'
import type { Language } from '../types'
import { useLanguage } from '../i18n/LanguageContext'

const options: { value: Language; label: string; native: string }[] = [
  { value: 'en', label: 'English', native: 'English' },
  { value: 'ur', label: 'اردو', native: 'Urdu' },
]

/** Endonyms, so a saved artifact can state the language it was prepared in without translating the name. */
export const languageNames: Record<Language, string> = { en: options[0].label, ur: options[1].label }

/**
 * The same control is used on the welcome screen, the sign-in screen, the app header and the
 * workspace panel, so a visitor can change language at any point without losing their place.
 */
export function LanguagePicker({ tone = 'light', compact = false }: { tone?: 'light' | 'dark' | 'ghost'; compact?: boolean }) {
  const { language, setLanguage, s } = useLanguage()
  const groupClass = tone === 'dark'
    ? 'border-white/25 bg-white/10'
    : tone === 'ghost'
      ? 'border-transparent bg-transparent'
      : 'border-slate-200 bg-white'

  const buttonClass = (active: boolean) => {
    if (tone === 'dark') {
      return active
        ? 'bg-white text-[#16324F]'
        : 'text-white/75 hover:bg-white/15 hover:text-white'
    }
    return active
      ? 'bg-[#16324F] text-white'
      : 'text-slate-600 hover:bg-slate-100 hover:text-[#16324F]'
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <div
        role="group"
        aria-label={s.language.choose}
        className={`inline-flex items-center gap-1 rounded-lg border p-1 ${groupClass}`}
      >
        {!compact && <Languages size={14} className={`mx-1 shrink-0 ${tone === 'dark' ? 'text-white/70' : 'text-slate-400'}`} aria-hidden="true" />}
        {options.map((option) => {
          const active = language === option.value
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setLanguage(option.value)}
              lang={option.value}
              aria-pressed={active}
              title={`${s.language.switchTo.replace('{language}', option.native)}, ${option.label}`}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${buttonClass(active)} ${option.value === 'ur' ? 'urdu !py-1 text-sm leading-none' : ''}`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
