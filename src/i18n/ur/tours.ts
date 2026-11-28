import { isolate } from '../core.ts'

/**
 * Urdu for the tour runtime and the Demo Mode sheet. Mirrors `src/i18n/en/tours.ts` key for key.
 * The character names follow the names the rest of the Urdu interface already uses, and the Latin
 * brand name inside an Urdu clause is wrapped in `isolate()` so bidi cannot reorder it.
 */
export const tours = {
  rovi: 'رووی',
  nova: 'نووا',
  guideStep: '{guide}: {step}',
  dialogLabel: '{guide} کی رہنمائی: {tour}',
  pausedLabel: '{guide} کا دورہ رکا ہوا ہے',
  pauseTour: 'دورہ روکیں',
  demo: {
    headline: `${isolate('ResistomeView')} کا رہنما دورہ کریں`,
    close: 'ڈیمو موڈ بند کریں',
    guidedDuration: 'تقریباً پانچ سے سات منٹ',
    quickDuration: 'تقریباً 2 منٹ',
    showcaseDuration: 'تقریباً 1 منٹ 40 سیکنڈ',
    isolationDetail: 'ڈیمو موڈ مکمل طور پر اِسی براؤزر میں، ڈیمو کے اپنی مقامی ورک سپیس میں چلتا ہے۔ یہ باہر کوئی نہیں بھیجتا، اے پی آئی کی نہیں مانگتا، اور کسی دوسری ورک سپیس کو نہیں پڑھ سکتا۔ جو اقدار صرف سکھانے کے لیے بنائی گئی ہیں، انہیں ایپلیکیشن میں اِیسا ہی لکھا گیا ہے، اور یہاں کوئی بات طبی سفارش نہیں۔',
    novaRunning: 'نووا کا دورہ پہلے سے چل رہا ہے۔ دوبارہ منتخب کرنے کے لیے دورے کے بٹن سے اسے ختم کریں۔',
  },
}
