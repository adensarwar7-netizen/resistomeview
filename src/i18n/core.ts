import type { Language } from '../types'

export const LANGUAGES: Language[] = ['en', 'ur']
export const STORAGE_KEY = 'resistomeview.language.v1'
export const DEFAULT_LANGUAGE: Language = 'en'

type Tree = { [key: string]: string | Tree }

/**
 * Urdu is layered over the English tree, so any key the Urdu dictionary has not reached
 * yet still renders in English instead of disappearing from the interface.
 */
function merge(base: unknown, patch: unknown): unknown {
  if (typeof base === 'string') return typeof patch === 'string' ? patch : base
  if (patch === null || patch === undefined) return base
  if (Array.isArray(base) || Array.isArray(patch)) {
    if (!Array.isArray(base) || !Array.isArray(patch)) return base
    // Arrays are replaced position by position so an overlay can never add or reorder an entry.
    return base.map((item, index) => (index < patch.length ? merge(item, patch[index]) : item))
  }
  if (typeof patch !== 'object') return base
  if (typeof base !== 'object' || base === null) return patch
  const result: Record<string, unknown> = { ...(base as Record<string, unknown>) }
  for (const [key, value] of Object.entries(patch as Record<string, unknown>)) {
    result[key] = key in result ? merge(result[key], value) : value
  }
  return result
}

export function resolveTree<T>(base: T, patch: unknown, language: Language): T {
  if (language === DEFAULT_LANGUAGE || patch == null) return base
  return merge(base, patch) as T
}

/**
 * Data records keep their English fields and carry an optional `ur` overlay using the same
 * field names, so identifiers, gene symbols, organism names and numbers are never re-typed.
 */
export function localize<T>(record: T, language: Language): T {
  if (language === DEFAULT_LANGUAGE) return record
  const patch = (record as { ur?: unknown }).ur
  return patch == null ? record : (merge(record, patch) as T)
}

/** Same layering, but the overlay lives outside the record, keyed by identifier. */
export function localizeWith<T>(record: T, patch: unknown, language: Language): T {
  return language === DEFAULT_LANGUAGE || patch == null ? record : (merge(record, patch) as T)
}

export function localizeAll<T>(records: readonly T[], language: Language): T[] {
  return records.map((record) => localize(record, language))
}

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as string[]).includes(value)
}

export function readStoredLanguage(): Language | null {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return isLanguage(value) ? value : null
  } catch {
    return null
  }
}

export function storeLanguage(language: Language): boolean {
  if (typeof window === 'undefined') return false
  try {
    window.localStorage.setItem(STORAGE_KEY, language)
    return true
  } catch {
    return false
  }
}

export function directionFor(language: Language): 'rtl' | 'ltr' {
  return language === 'ur' ? 'rtl' : 'ltr'
}

// U+2066 LEFT-TO-RIGHT ISOLATE and U+2069 POP DIRECTIONAL ISOLATE, written by code point so
// no invisible control character sits in the source file.
const LTR_ISOLATE = String.fromCharCode(0x2066)
const POP_ISOLATE = String.fromCharCode(0x2069)

/**
 * Latin identifiers, gene symbols and numeric notation keep left-to-right order inside an
 * Urdu sentence, so they are wrapped in an explicit directional isolate.
 */
export function isolate(value: string): string {
  return LTR_ISOLATE + value + POP_ISOLATE
}

export type { Tree as TranslationTree }
