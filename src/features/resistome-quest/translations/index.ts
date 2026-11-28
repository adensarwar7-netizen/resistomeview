import { Language } from '../game-engine/types';
import { en } from './en';
import { ur } from './ur';

const dictionaries = { en, ur } as const;

export function getTranslation(lang: Language, path: string): string {
  const parts = path.split('.');
  let current: unknown = dictionaries[lang];
  for (const part of parts) {
    if (current && typeof current === 'object' && part in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      // Fallback to English if a key is missing
      let fallback: unknown = dictionaries.en;
      for (const fbPart of parts) {
        if (fallback && typeof fallback === 'object' && fbPart in (fallback as Record<string, unknown>)) {
          fallback = (fallback as Record<string, unknown>)[fbPart];
        } else {
          return path;
        }
      }
      return typeof fallback === 'string' ? fallback : path;
    }
  }
  return typeof current === 'string' ? current : path;
}
