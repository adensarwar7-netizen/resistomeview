import type { GuidanceStep, GuidanceTour } from '../../lib/guidance.ts'
import { isolate } from '../../i18n/core.ts'

/**
 * Prose fields an Urdu overlay may supply for a single tour step.
 *
 * `target`, `rovi`, `action`, `route` and `detail`-independent mechanics are never offered here:
 * the English record decides which component gets highlighted, which character state is shown and
 * what may happen when the visitor presses Next. Switching to Urdu therefore cannot move a
 * highlight, change the presenter, or trigger a navigation that English did not ask for.
 * `id` is repeated, not translated, purely so a reader can see which step each entry belongs to.
 */
export type TourStepUrdu = Partial<Pick<GuidanceStep, 'id' | 'instruction' | 'detail' | 'nextLabel'>>

/** Same field names as the English tour, so a patch can never introduce a new step. */
export type TourUrdu = Partial<Pick<GuidanceTour, 'title' | 'introduction'>> & { steps?: TourStepUrdu[] }

/**
 * Urdu overlay for the guided-demo narration, the NOVA dialogue and the ROVI dialogue.
 *
 * `steps` merges position by position (see `src/i18n/core.ts`), so every tour below carries exactly
 * as many step entries as its English counterpart, in the same order: home 8, explorer 4, case 8,
 * genes 4, mechanisms 5, one-health 3, stewardship 3, references 3, demo-guided 32, demo-quick 18.
 * `demo-showcase` is derived from `demo-guided` at the foot of this file rather than copied.
 * Section names follow the Urdu the interface dictionary already shows (جراثیم سے تعارف،
 * جین لائبریری، مالیکیولر میکانزم، وان ہیلتھ، جدید تجزیہ) so the narration points at what the
 * visitor actually sees. Gene symbols, Latin organism names, MIC/ESBL/AWaRe style abbreviations and
 * units stay in Latin script, wrapped in `isolate()` where they sit inside an Urdu clause.
 * Hedges keep their English strength: a detected gene is potential, not proof; links are illustrative,
 * not demonstrated transmission; indices are teaching values, not measurements.
 */
export const tourUr: Record<string, TourUrdu> = {
  home: {
    title: 'یہاں سے شروع کریں',
    introduction: `${isolate('ResistomeView')} میں داخل ہونے کے چار راستوں کا مختصر دورہ۔`,
    steps: [
      {
        id: 'home-question',
        instruction: 'یہ صفحہ ہمیشہ ایک ہی سوال سے شروع ہوتا ہے: آج آپ کیا دریافت کرنا چاہیں گے؟',
        detail: 'کوئی بھی راستہ چنیں۔ “ہوم” کے بٹن سے آپ کسی بھی وقت واپس یہیں آ سکتے ہیں۔',
      },
      {
        id: 'home-entry-microbes',
        instruction: `“جراثیم سے تعارف” کا راستہ حقیقی دنیا کے ${isolate('case studies')} کھولتا ہے۔`,
        detail: 'ہر کیس مزاحمت کے جین، میکانزم اور وان ہیلتھ کے پس منظر کو آپس میں جوڑتا ہے۔',
        nextLabel: 'آگے',
      },
      {
        id: 'home-entry-resistance',
        instruction: `“مزاحمت کو سمجھیں” کا راستہ جین لائبریری کھولتا ہے، جس میں پہلے آسان زبان ہوتی ہے۔`,
      },
      {
        id: 'home-entry-mechanisms',
        instruction: '“مالیکیولر میکانزم” کا صفحہ مرحلہ وار دکھاتا ہے کہ جراثیم اینٹی بائیوٹکس کے سامنے کیسے بچ جاتے ہیں۔',
      },
      {
        id: 'home-entry-onehealth',
        instruction: '“وان ہیلتھ” کا راستہ انسانی، جانوروں اور ماحولیاتی نگرانی کو آپس میں جوڑتا ہے۔',
      },
      {
        id: 'home-view-switch',
        instruction: 'جب بھی آسان نقطہ نظر کی جگہ سائنسی تفصیل چاہیں، یہ سوئچ استعمال کریں۔',
        detail: 'آپ کا انتخاب صرف اسی ورک سپیس کے لیے یاد رکھا جاتا ہے۔',
      },
      {
        id: 'home-advanced',
        instruction: 'چارت، انڈیکس اور میٹا ڈیٹا یہاں “جدید تجزیہ” کے تحت دستیاب رہتے ہیں۔',
      },
      {
        id: 'home-done',
        instruction: 'بس یہی پورا دورہ تھا۔ کوئی راستہ چنیں، یا بعد میں دوبارہ “مجھے رہنمائی دیں” دبائیں۔',
        nextLabel: 'مکمل کریں',
      },
    ],
  },
  explorer: {
    title: 'ایک کیس کا مطالعہ کریں',
    introduction: 'ایک کیس چنیں، پھر اس کے شواہد کی تہیں ترتیب سے دیکھتے جائیں۔',
    steps: [
      {
        id: 'explorer-search',
        instruction: 'کیسوں کی فہرست مختصر کرنے کے لیے تلاش کریں یا موضوع کے حساب سے چھانٹیں۔',
      },
      {
        id: 'explorer-cases',
        instruction: `ہر کارڈ ایک حقیقی صورتحال ہے۔ “جھلک” (${isolate('Quick view')}) اسے یہیں مختصر طور پر دکھاتی ہے۔`,
      },
      {
        id: 'explorer-markers',
        instruction: 'یہ ان تمام کیسوں میں ذکر شدہ مزاحمت کے جین ہیں۔',
        detail: 'ان میں سے کسی ایک کو منتخب کریں تو اس کی تفصیل کھل جاتی ہے۔',
      },
      {
        id: 'explorer-open',
        instruction: 'جب آپ رہنما کیس سرگرمی کے لیے تیار ہوں تو مکمل تجزیہ کھولیں۔',
        nextLabel: 'کیس کھولیں',
      },
    ],
  },
  case: {
    title: 'اس کیس پر کام کریں',
    introduction: 'ایک کیس کو ترتیب سے پڑھنا: نتیجے سے لے کر تشریح کی حدود تک۔',
    steps: [
      {
        id: 'case-summary',
        instruction: 'شروع اس سے کریں کہ کیا ملا، کس جراثیم میں ملا، اور کون سی ادویات شامل تھیں۔',
      },
      {
        id: 'case-explanation',
        instruction: 'یہ اُس نتیجے کی آسان زبان میں وضاحت ہے۔',
        detail: 'سائنسی تفصیل اس کے نیچے موجود حصے میں دستیاب ہے۔',
      },
      {
        id: 'case-mismatch',
        instruction: 'جب جینیاتی نتائج اور تجربہٰتی رپورٹ آپس میں نہ ملتے ہوں تو اسے کیسے دیکھا جائے، یہ یہاں بتایا گیا ہے۔',
      },
      {
        id: 'case-onehealth',
        instruction: 'وان ہیلتھ کا نقطہ نظر دکھاتا ہے کہ ملتے جلتے نتائج کہاں کہاں سامنے آتے ہیں۔',
        detail: 'یہ روابط تعلیمی مثالیں ہیں، منتقلی کا ثبوت نہیں۔',
      },
      {
        id: 'case-genes',
        instruction: 'اس کیس میں نام لیے گئے کسی بھی جین کو کھول کر دیکھیں۔',
      },
      {
        id: 'case-evidence',
        instruction: 'ہر دعوے کے ساتھ اس کے حوالے اور تشریح کی حدود واضح طور پر دکھائی دیتی ہیں۔',
      },
      {
        id: 'case-notes',
        instruction: 'اپنا ذاتی نوٹ لکھیں؛ یہ صرف اسی براؤزر کی ورک سپیس میں محفوظ رہتا ہے۔',
      },
      {
        id: 'case-done',
        instruction: 'آپ نے پورا کیس دیکھ لیا۔ اسے محفوظ کریں یا متعلقہ میکانزم کی طرف جائیں۔',
        nextLabel: 'مکمل کریں',
      },
    ],
  },
  genes: {
    title: 'جین لائبریری استعمال کریں',
    introduction: 'جین تلاش کریں، پھر انہیں اُس سطح پر پڑھیں جتنی آپ کو چاہیے۔',
    steps: [
      {
        id: 'genes-search',
        instruction: `جین کا نام، خاندان یا اینٹی بائیوٹک کا گروہ لکھیں؛ لکھتے ہی پتہ (${isolate('address bar')}) بھی بدلتا رہتا ہے۔`,
      },
      {
        id: 'genes-filters',
        instruction: 'زمرے یا خاندان کے حساب سے مختصر کریں؛ نیچے موجود گنتی بتاتی ہے کہ کتنے جین باقی رہ گئے۔',
      },
      {
        id: 'genes-results',
        instruction: 'کسی جین کو منتخب کریں تو اس کا کام، میکانزم اور حدود پڑھنے کو ملتی ہیں۔',
      },
      {
        id: 'genes-evidence',
        instruction: 'یہ حصہ پوری لائبریری میں استعمال ہونے والی شواہد کی تین سطحیں سمجھاتا ہے۔',
      },
    ],
  },
  mechanisms: {
    title: 'ایک میکانزم کو سمجھیں',
    introduction: 'جراثیم کے بچنے کے چھ طریقے، ہر ایک متحرک ترتیب کی صورت میں۔',
    steps: [
      {
        id: 'mechanism-list',
        instruction: 'ان چھ میکانزم میں سے کوئی ایک منتخب کریں۔',
      },
      {
        id: 'mechanism-diagram',
        instruction: 'یہ نقشہ میکانزم کو حرکت کے ساتھ دکھاتا ہے۔',
        detail: 'حرکت ہیڈر میں موجود بٹن سے روکی جا سکتی ہے۔',
      },
      {
        id: 'mechanism-steps',
        instruction: 'ترتیب کے مراحل ایک ایک کر کے دیکھتے جائیں۔',
      },
      {
        id: 'mechanism-explanation',
        instruction: 'ہر مرحلے کے ساتھ تحریری وضاحت موجود ہے۔',
      },
      {
        id: 'mechanism-markers',
        instruction: 'یہ مثال کے طور پر دیے گئے جین اِسی میکانزم سے کام کرتے ہیں۔ کسی ایک کو کھولیں تو تفصیل نظر آئے گی۔',
      },
    ],
  },
  'one-health': {
    title: 'تینوں شعبوں کا موازنہ',
    introduction: 'انسانی، جانوروں اور ماحولیاتی نگرانی، ایک ہی نظر سے۔',
    steps: [
      {
        id: 'onehealth-map',
        instruction: 'نقشے پر یا نیچے دیے گئے بٹنوں سے شعبہ منتخب کریں۔',
      },
      {
        id: 'onehealth-detail',
        instruction: 'یہ حصہ اُس شعبے کی نگرانی کے موضوعات اور مثالوں کے ساتھ بدلتا ہے۔',
      },
      {
        id: 'onehealth-radar',
        instruction: `یہ تعلیمی انڈیکس صرف زور کے موازنے کے لیے ہیں۔ یہ ناپی گئی شرحِ شیوع (${isolate('prevalence')}) نہیں۔`,
      },
    ],
  },
  stewardship: {
    title: 'ذمہ دارانہ استعمال کو غور سے پڑھیں',
    introduction: `درجہ بندی، اصول، اور حساسیت (${isolate('susceptibility')}) کے نتائج کن الفاظ میں لکھے جاتے ہیں۔`,
    steps: [
      {
        id: 'stewardship-aware',
        instruction: `${isolate('AWaRe')} اینٹی بائیوٹکس کو اِس بنیاد پر گروہوں میں باٹتا ہے کہ انہیں کتنا احتیاط سے استعمال کیا جانا چاہیے۔`,
        detail: 'کسی گروہ میں شامل ہونا بذاتِ خود کسی انفرادی مریض کے لیے علاج کی ہدایت نہیں ہے۔',
      },
      {
        id: 'stewardship-principles',
        instruction: 'ذمہ دارانہ استعمال فیصلوں کا ایک نظام ہے، محض ایک انتخاب نہیں۔',
      },
      {
        id: 'stewardship-mic',
        instruction: `یہ ${isolate('MIC')} کا تعلیمی ایکسپلورر صرف سکھانے کے لیے بنائی گئی اقدار سے دکھاتا ہے کہ نتیجہ کن الفاظ میں لکھا جاتا ہے۔`,
      },
    ],
  },
  references: {
    title: 'حوالے دیکھ لیں',
    introduction: 'اس ایپلیکیشن کے ہر دعوے کا ماخذ کہاں ہے۔',
    steps: [
      {
        id: 'references-search',
        instruction: `حوالوں کی فہرست میں تلاش کریں؛ تلاش کا متن پتے (${isolate('address bar')}) میں محفوظ رہتا ہے۔`,
      },
      {
        id: 'references-list',
        instruction: 'ہر اندراج اپنے ادارے، جائزے کی تاریخ اور تصدیقی حیثیت کے ساتھ دکھائی دیتا ہے۔',
      },
      {
        id: 'references-about',
        instruction: 'یہ حصہ بتاتا ہے کہ ایپلیکیشن کیا ہے، اور کیا نہیں۔',
      },
    ],
  },
  'demo-guided': {
    title: 'نووا کا رہنما دورہ',
    introduction: 'نووا آپ کو اصل ایپلیکیشن میں، ایک ایک اسکرین پر گھماتا ہے۔',
    steps: [
      {
        id: 'demo-welcome',
        instruction: 'سلام، میں نووا ہوں۔ میں ان چھوٹی باتوں کو دیکھتا ہوں جن سے مزاحمت کے بڑے سوالات بنتے ہیں۔',
        detail: `${isolate('ResistomeView')} جراثیم کش ادویات کی مزاحمت، مالیکیولر میکانزم اور وان ہیلتھ کو ایک ہی تعلیمی ورک سپیس میں جوڑتا ہے۔`,
      },
      {
        id: 'demo-purpose',
        instruction: 'یہاں آپ جو کچھ دیکھتے ہیں وہ حوالوں کے ساتھ تعلیمی مواد ہے؛ طبی فیصلہ کرنے کا ذریعہ نہیں۔',
      },
      {
        id: 'demo-role',
        instruction: 'یہ وہ کردار ہے جو آپ نے سائن اِن کے وقت چنا تھا، اور صرف اِسی ڈیوائس کی مقامی ورک سپیس میں رہتا ہے۔',
        detail: 'کوئی اکاؤنٹ نہیں بنتا، اور کچھ بھی براؤزر سے باہر نہیں جاتا۔',
      },
      {
        id: 'demo-language',
        instruction: 'اردو یہاں منتخب کریں تو پوری ایپلیکیشن دائیں سے بائیں ہو جاتی ہے، اِس دورے سمیت۔',
        detail: 'جب چاہیں بدلیں۔ آپ کا لکھا ہوا کچھ نہیں کھوتا۔',
      },
      {
        id: 'demo-entry-microbes',
        instruction: `ایک سوال سے شروع کریں۔ “جراثیم سے تعارف” کا راستہ اصل تعلیمی ${isolate('case studies')} کھولتا ہے۔`,
      },
      {
        id: 'demo-entry-resistance',
        instruction: `“مزاحمت کو سمجھیں” کا راستہ جین لائبریری کھولتا ہے، جس میں پہلے آسان زبان ہوتی ہے۔`,
      },
      {
        id: 'demo-view-switch',
        instruction: 'ہر اسکرین پر تفصیل کی دو سطحیں ہوتی ہیں۔ گہری تفصیل چاہیں تو سائنسی نقطہ نظر پر سوئچ کریں۔',
        detail: 'آپ کا انتخاب صرف اسی ورک سپیس کے لیے یاد رکھا جاتا ہے۔',
      },
      {
        id: 'demo-explorer-search',
        instruction: `ای ایم آر ایکسپلورر ہی کیس فہرست ہے۔ موضوع، جراثیم یا جین کے لحاظ سے چھانٹ کر اسے تنگ کریں۔`,
      },
      {
        id: 'demo-explorer-cases',
        instruction: `ہر کارڈ حقیقی دنیا کا ایک منظر ہے، اور ساتھ مختصر نظارہ ہے جو آپ کو فہرست سے ہٹاتا نہیں۔`,
      },
      {
        id: 'demo-case-summary',
        instruction: `یہ ایپلیکیشن کا اصل کیس ہے: ${isolate('ESBL')} کے ذریعے ہونے والی ${isolate('β-lactam')} مزاحمت۔`,
        detail: 'پہلے خلاصہ پڑھیں، پھر جس حصے میں دلچسپی ہو کھولیں۔ یہاں کچھ بھی بند نہیں۔',
      },
      {
        id: 'demo-case-explanation',
        instruction: 'وضاحت کا حصہ اِسی نتیجے کو آسان زبان میں اور سائنسی تفصیل میں، دونوں طرح پیش کرتا ہے۔',
      },
      {
        id: 'demo-case-mismatch',
        instruction: `یہ حصہ سیدھی بات کرتا ہے: یہ دکھاتا ہے کہ جین، اُس کا اظہار (${isolate('expression')}) اور ناپا گیا نتیجہ کب اختلاف کر سکتے ہیں۔`,
      },
      {
        id: 'demo-genes-results',
        instruction: 'جین لائبریری مزاحمت کے جین دکھاتی ہے، اور ساتھ یہ بھی کہ ہر جین کون سا میکانزم رکھ سکتا ہے۔',
      },
      {
        id: 'demo-genes-evidence',
        instruction: `جین کا ملنا ممکنہ صلاحیت دکھاتا ہے۔ یہ بذاتِ خود کسی مریض میں مزاحم ${isolate('phenotype')} ہونے کا ثبوت نہیں۔`,
        detail: 'یہی فرق جان بوجھ کر ہر جگہ دہرایا گیا ہے جہاں جین کی فہرست دی جاتی ہے۔',
      },
      {
        id: 'demo-mechanism-list',
        instruction: `کوئی میکانزم منتخب کریں، مثلاً انزیم کے ذریعے بے اثری، افلیکس پمپ (${isolate('efflux pump')})، یا ہدف میں تبدیلی۔`,
      },
      {
        id: 'demo-mechanism-diagram',
        instruction: 'یہ نقشہ وہی ہے جو پوری ایپلیکیشن میں استعمال ہوتا ہے۔ ہندسے والا کوئی حصہ منتخب کریں تو معلوم ہوگا کہ وہ کیا کرتا ہے۔',
      },
      {
        id: 'demo-mechanism-steps',
        instruction: 'ترتیب کو اپنی رفتار سے دیکھتے جائیں۔ یہ مراحل میکانزم بیان کرتے ہیں، علاج نہیں۔',
      },
      {
        id: 'demo-develop-sequence',
        instruction: 'یہ تسلسل دکھاتا ہے کہ ایک نسل کے بعد دوسری نسل میں، آبادی کے اندر مزاحمت کیسے بنتی جاتی ہے۔',
      },
      {
        id: 'demo-develop-video',
        instruction: 'ڈسکور اینڈ پلے ویڈیو یہی کہانی چند پرسکون منٹوں میں سناتے ہیں۔',
        detail: 'اب چند سیکنڈ خاموش چل رہے ہیں۔ پوری ویڈیو کے لیے پلیئر خود کھول لیں۔',
      },
      {
        id: 'demo-quest-open',
        instruction: `ریسسٹوم کویسٹ یہی شواہد ایک کھیلنے قابل لیب مشن میں بدلتا ہے۔`,
      },
      {
        id: 'demo-quest-title',
        instruction: 'مشن کے اندر آپ خود تجربہٰتی جانچ چلاتے ہیں اور اپنا فیصلہ خود مہر کرتے ہیں۔',
        detail: 'کھیلتے رہیں، یا واپس نکل آئیں تو دورہ یہیں سے جاری رہے گا۔',
      },
      {
        id: 'demo-glossary',
        instruction: 'لغت ہر اصطلاح کا پہلے سادہ مطلب دیتی ہے، پھر سائنسی۔',
      },
      {
        id: 'demo-onehealth-map',
        instruction: 'وان ہیلتھ انسانوں، جانوروں اور ماحول کو جوڑتا ہے۔ کوئی شعبہ منتخب کریں تاکہ معلوم ہو وہاں کیا نگرانی ہوتی ہے۔',
      },
      {
        id: 'demo-onehealth-detail',
        instruction: `ایک جیسے جین کا ملنا باہم جڑے ہوئے ${isolate('resistome')} کی نشاندہی کرتا ہے۔ یہ تعلیمی روابط ہیں، ثابت شدہ منتقلی نہیں۔`,
      },
      {
        id: 'demo-onehealth-radar',
        instruction: 'یہ چارت شعبوں کے درمیان تعلیمی موضوعات کا موازنہ کرتا ہے۔ انڈیکس سکھانے کے لیے بنایا گیا ہے، ناپا گیا نہیں۔',
      },
      {
        id: 'demo-mic',
        instruction: `یہاں ${isolate('MIC')} اور اُس کا ${isolate('breakpoint')} ساتھ دکھائے جاتے ہیں، تاکہ ${isolate('susceptible')} اور ${isolate('resistant')} کے الفاظ کی کوئی بنیاد رہے۔`,
        detail: `${isolate('Breakpoints')} ہر جراثیم اور ہر دوا کے لحاظ سے مختلف ہوتے ہیں۔ یہ ایکسپلورر تعلیمی مقصد کے لیے بنائی گئی نقل (${isolate('simulation')}) ہے۔`,
      },
      {
        id: 'demo-investigation',
        instruction: 'یہاں آپ اپنا سوال مقرر کرتے ہیں، اور جینوں اور کیسوں کے درمیان شواہد کے نقشے پر چلتے ہیں۔',
      },
      {
        id: 'demo-workspace',
        instruction: 'آپ کا لکھا ہوا اور محفوظ کردہ سب کچھ اِسی ورک سپیس میں رہتا ہے، اور اِسی بٹن سے برآمد ہوتا ہے۔',
        detail: 'گائیڈ می رووی کو واپس لاتا ہے تاکہ وہ آپ کی موجودہ اسکرین سمجھائے۔',
      },
      {
        id: 'demo-references-list',
        instruction: 'ہر دعوے کا پتہ لگایا جا سکتا ہے۔ کوئی حوالہ کھولیں تو معلوم ہوگا کہ اس کی کیا حمایت ہے اور کب جائزہ لیا گیا۔',
      },
      {
        id: 'demo-references-about',
        instruction: `یہ حصہ کھلے الفاظ میں بتاتا ہے کہ ${isolate('ResistomeView')} کیا ہے، اور کیا نہیں۔`,
      },
      {
        id: 'demo-complete',
        instruction: 'آپ نے مزاحمت، مالیکیولر میکانزم اور وان ہیلتھ کے باہمی روابط دیکھ لیے۔ اگلی دریافت آپ کی ہے۔',
        detail: 'خود گھومیں، یا ڈیمو موڈ سے یہ دورہ کسی بھی وقت دوبارہ چلائیں۔',
        nextLabel: 'مکمل کریں',
      },
      {
        id: 'demo-handoff',
        instruction: 'یہ پوری ایپلیکیشن تھی۔ کوئی بھی حصہ ڈیمو موڈ سے کسی بھی وقت دہرائیں۔',
        detail: 'یا دورہ ابھی بند کریں اور وہ اسکرین کھولیں جو آپ کے اپنے سوال سے ملتی ہے۔',
        nextLabel: 'دریافت شروع کریں',
      },
    ],
  },
  'demo-quick': {
    title: 'نووا کا مختصر دورہ',
    introduction: `${isolate('ResistomeView')} دیکھنے کا سب سے مختصر مگر مفید راستہ۔`,
    steps: [
      {
        id: 'quick-welcome',
        instruction: 'میں نووا ہوں۔ چار راستے پوری ایپلیکیشن تک پہنچاتے ہیں، اور آپ کہیں سے بھی شروع کر سکتے ہیں۔',
      },
      {
        id: 'quick-view',
        instruction: 'ہر اسکرین کی ایک آسان اور ایک سائنسی سطح ہوتی ہے۔ یہ سوئچ ان دونوں کے درمیان لے جاتا ہے۔',
      },
      {
        id: 'quick-language',
        instruction: 'اردو یہاں مکمل زبان ہے، ادھوری نہیں۔ بدلیں تو خاکہ بھی ساتھ مڑ جاتا ہے۔',
      },
      {
        id: 'quick-explorer',
        instruction: `ای ایم آر ایکسپلورر میں ہر کیس اسٹڈی موجود ہے، موضوع، جراثیم یا جین کے لحاظ سے چھانٹی جا سکتی ہے۔`,
      },
      {
        id: 'quick-case',
        instruction: 'کیس اسٹڈی مزاحمت کے نتیجے کو اس کے جین، میکانزم اور پس منظر سے جوڑتی ہے۔',
      },
      {
        id: 'quick-genes',
        instruction: 'جین لائبریری مزاحم نشانیاں درج کرتی ہے؛ ملنے والا جین صلاحیت ہے، ثبوت نہیں۔',
      },
      {
        id: 'quick-mechanism',
        instruction: 'ہر میکانزم کو ایک انٹرایکٹو نقشے کی صورت میں دکھایا گیا ہے، جس کے مراحل آپ خود آگے بڑھا کر دیکھ سکتے ہیں۔',
      },
      {
        id: 'quick-develop',
        instruction: 'یہ صفحہ دکھاتا ہے کہ اینٹی بایوٹک دباؤ میں آبادی کے اندر مزاحمت کیسے پروان چڑھتی ہے۔',
      },
      {
        id: 'quick-video',
        instruction: 'مختصر آف لائن ویڈیو وہی سائنس سادہ الفاظ میں سمجھاتی ہیں۔',
      },
      {
        id: 'quick-quest',
        instruction: `ریسسٹوم کویسٹ یہی شواہد پر بنایا گیا ایک کھیلنے قابل لیب مشن ہے۔`,
      },
      {
        id: 'quick-quest-title',
        instruction: 'مشن آف لائن چلتا ہے اور اپنی پیش رفت خود محفوظ رکھتا ہے۔ باہر نکل آئیں تو دورہ جاری رہے گا۔',
      },
      {
        id: 'quick-glossary',
        instruction: 'لغت ہر اصطلاح عام الفاظ میں سمجھاتی ہے، پھر اُس کا سائنسی مطلب۔',
      },
      {
        id: 'quick-onehealth',
        instruction: 'وان ہیلتھ انسانی، جانوروں اور ماحولیاتی نگرانی کو جوڑتا ہے۔ یہاں دیے گئے روابط تعلیمی مثالیں ہیں۔',
      },
      {
        id: 'quick-mic',
        instruction: `${isolate('MIC')} کا ایک تعلیمی ${isolate('(simulated)')} ایکسپلورر دکھاتا ہے کہ تجربہٰتی نتیجہ کیسے پڑھا جاتا ہے۔`,
      },
      {
        id: 'quick-investigation',
        instruction: 'انویسٹی گیشن ورک سپیس میں آپ اپنا سوال بناتے ہیں اور شواہد کا نقشہ آگے بڑھاتے ہیں۔',
      },
      {
        id: 'quick-workspace',
        instruction: 'نوٹس اور نتائج اِسی مقامی ورک سپیس میں محفوظ ہوتے ہیں، اور یہاں سے برآمد ہوتے ہیں۔',
        detail: 'گائیڈ می رووی کو واپس لاتا ہے جب آپ کو کسی اسکرین کی وضاحت چاہیے۔',
      },
      {
        id: 'quick-references',
        instruction: 'ہر ماخذ اپنی تصدیقی حیثیت کے ساتھ درج ہے، اس لیے دعووں کا پتہ لگانا آسان رہتا ہے۔',
      },
      {
        id: 'quick-complete',
        instruction: 'بس یہ تھا مختصر روپ۔ کچھ بھی دوبارہ دیکھیں، یا مکمل رہنما دورہ لیں۔',
        nextLabel: 'مکمل کریں',
      },
    ],
  },
}

/**
 * The showcase narrates the guided walk, so it borrows the guided overlay word for word and changes
 * only how the run is announced. Deriving it here means the two can never drift apart line by line.
 */
tourUr['demo-showcase'] = {
  ...tourUr['demo-guided'],
  title: 'نووا کا نمائشی دورہ',
  introduction: 'ہر اسکرین اپنی ترتیب میں، خود بخود آگے بڑھتے ہوئے، تاکہ دو منٹ کا مظاہرہ بغیر کسی کے ہاتھ لگائے ریکارڈ ہو سکے۔',
}
