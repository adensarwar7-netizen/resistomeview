import type { Language } from '../../types'

/**
 * Kept free of any game import so the Discover card can render it without
 * pulling the lazy-loaded game chunk into the page bundle.
 */
export const RESISTOME_QUEST_PATH = '/resistome-quest'
export const RESISTOME_QUEST_RETURN_PATH = '/develop'

interface EntryCopy {
  kicker: string
  title: string
  body: string
  cta: string
  note: string
  loading: string
}

const COPY: Record<Language, EntryCopy> = {
  en: {
    kicker: 'New playable mission',
    title: 'Resistome Quest',
    body: 'A cozy lab mystery. Meet isolate K-7 with NOVA and ROVI, run the bench tests, then stamp your own evidence-backed verdict.',
    cta: 'Start the mission',
    note: 'Runs offline · progress saved on this device',
    loading: 'Loading Resistome Quest…',
  },
  ur: {
    kicker: 'نیا کھیلنے قابل مشن',
    title: 'ریسسٹوم کویسٹ',
    body: 'ایک پرسکون لیب کا معمہ۔ نووا اور رووی کے ساتھ نمونہ K-7 دیکھیں، تجربات کریں، پھر اپنے شواہد کے مطابق فیصلے پر مہر لگائیں۔',
    cta: 'مشن شروع کریں',
    note: 'آف لائن چلتا ہے · پیش رفت اسی ڈیوائس پر محفوظ',
    loading: 'ریسسٹوم کویسٹ لوڈ ہو رہا ہے…',
  },
}

export function resistomeQuestEntryCopy(language: Language): EntryCopy {
  return COPY[language] ?? COPY.en
}
