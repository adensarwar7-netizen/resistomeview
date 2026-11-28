import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Language } from '../types'
import { en, type Dictionary } from './en'
import { ur } from './ur'
import { DEFAULT_LANGUAGE, directionFor, isLanguage, readStoredLanguage, resolveTree, storeLanguage, STORAGE_KEY } from './core'

export type Strings = Dictionary

interface LanguageValue {
  language: Language
  dir: 'rtl' | 'ltr'
  isUrdu: boolean
  /** The resolved dictionary: Urdu where it has been written, English underneath. */
  s: Strings
  setLanguage: (language: Language) => void
  /** Fills `{name}` placeholders in a translated string. */
  t: (template: string, values?: Record<string, string | number>) => string
}

const LanguageContext = createContext<LanguageValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => readStoredLanguage() ?? DEFAULT_LANGUAGE)

  useEffect(() => {
    const root = document.documentElement
    root.lang = language
    root.dir = directionFor(language)
  }, [language])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== STORAGE_KEY) return
      const stored = readStoredLanguage()
      if (isLanguage(stored)) setLanguageState(stored)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const setLanguage = useCallback((value: Language) => {
    setLanguageState(value)
    storeLanguage(value)
  }, [])

  const s = useMemo(() => resolveTree(en, ur, language), [language])

  const t = useCallback((template: string, values?: Record<string, string | number>) => {
    if (!values) return template
    return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match))
  }, [])

  const value = useMemo<LanguageValue>(
    () => ({ language, dir: directionFor(language), isUrdu: language === 'ur', s, setLanguage, t }),
    [language, s, setLanguage, t],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageValue {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}

/** Safe for components that may render before the provider exists, such as tests and static exports. */
export function useLanguageOptional(): LanguageValue | null {
  return useContext(LanguageContext)
}
