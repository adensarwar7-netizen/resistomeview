/**
 * Urdu overlays for the education dataset in `src/data/education.ts`.
 *
 * The English records stay the source of truth: category ids, MIC numbers, breakpoint values,
 * units and the AWaRe group names themselves are never re-typed here. Two labels are intentionally
 * left in their official form because a learner has to recognise them on a real laboratory report:
 * the WHO group names (Access, Watch, Reserve) stay visible inside their Urdu gloss, and the EUCAST
 * wording "Susceptible, increased exposure (I)" is not renamed into a CLSI-style equivalent.
 *
 * `guideSections` is not duplicated in this file. Each entry in `src/data/education.ts` already
 * carries its own complete Urdu text in an `ur` field (what-is-amr, why-amr-matters,
 * what-is-one-health, why-stewardship, responsible-use), so `localize()` handles those five
 * sections and an overlay keyed by id would only risk the two copies drifting apart.
 */

export const awareCategoryUr: Record<string, { name?: string; description?: string; principle?: string }> = {
  access: {
    name: 'Access (رسائی)',
    description: 'وہ اینٹی بائیوٹکس جو عام انفیکشنز میں پہلے یا دوسرے درجے کے انتخاب کے طور پر رکھے گئے ہیں، اور جن میں مزاحمت کے بڑھنے اور حفاظت (safety) کا پروفائل نسبتاً بہتر ہوتا ہے۔',
    principle: 'استعمال صرف اسی وقت کیا جائے جب طبی طور پر ضروری ہو اور مقامی رہنما خطوط اس کی تائید کریں؛ “Access” کا مطلب یہ ہرگز نہیں کہ یہ ہر انفیکشن کے لیے موزوں ہے۔',
  },
  watch: {
    name: 'Watch (احتیاط)',
    description: 'وہ اینٹی بائیوٹکس جن میں مزاحمت کے انتخاب (selection of resistance) کا امکان زیادہ ہو، یا استعمال کے پھیلاؤ اور زہریلے اثرات (toxicity) کے حوالے سے زیادہ احتیاط درکار ہو۔',
    principle: 'منتخب طور پر استعمال کریں، اور ضرورت (indication)، طیف (spectrum)، کلتھر (culture) کے نتائج اور مدت کا بار بار جائزہ لیتے رہیں۔',
  },
  reserve: {
    name: 'Reserve (آخری سہارا)',
    description: 'وہ اینٹی بائیوٹکس جو مخصوص حالات میں، جب متبادل ادویات موزوں نہ ہوں، آخری سہارے کے طور پر محفوظ رکھے گئے ہیں۔',
    principle: 'ماہرانہ نگرانی، تشخیصی معاونت اور انتہائی ذمہ دارانہ استعمال کے ذریعے ان کی کارآمدی کو محفوظ رکھا جائے۔',
  },
}

/** Keyed by the English `term` string, because that term is what appears on a laboratory report. */
export const terminologyUr: Record<string, { term?: string; definition?: string }> = {
  Susceptibility: {
    term: 'حساسیت (Susceptibility)',
    definition: 'کسی مطبّق معیار کے تحت لیبارٹری کی وہ تشریح جس سے ظاہر ہوتا ہے کہ کوئی antimicrobial agent قابلِ حصول ارتکاز (achievable concentration) پر اُس جاندار کو روکنے کا زیادہ امکان رکھتا ہے۔',
  },
  Resistance: {
    term: 'مزاحمت (Resistance)',
    definition: 'کسی مطبّق معیار کے تحت لیبارٹری کی وہ تشریح جس سے ظاہر ہوتا ہے کہ کوئی antimicrobial agent قابلِ حصول ارتکاز پر اُس جاندار کو روکنے کا کم امکان رکھتا ہے۔',
  },
  'Susceptible, increased exposure (I)': {
    // This is EUCAST's own category wording. It is left verbatim so that it is not mistaken for,
    // or silently mapped onto, CLSI's "intermediate".
    term: 'Susceptible, increased exposure (I)',
    definition: 'یہ EUCAST کی اصطلاح ہے اور اس سے مراد ہے کہ حساسیت کا انحصار کافی نمائش (exposure) حاصل کرنے پر ہے، مثلاً موزوں خوراک اور دیے جانے کے طریقے (regimen) کے ذریعے۔ یہ محض CLSI کی “intermediate” کا مترادف نہیں ہے۔',
  },
  MIC: {
    term: 'MIC (کم از کم مانع ارتکاز)',
    definition: 'Minimum inhibitory concentration، یعنی تعریف شدہ لیبارٹری حالات میں اُس جاندار کی نظر آنے والی نشوونما کو روکنے والا سب سے کم آزمایا گیا antimicrobial ارتکاز۔',
  },
  Breakpoint: {
    term: 'بریک پوائنٹ (Breakpoint)',
    definition: 'وہ تشریحی حد جس کی بنیاد پر کسی مخصوص organism اور antimicrobial کے جوڑے کے MIC کو زمرہ دیا جاتا ہے۔ breakpoints کا انحصار مطبّق معیار اور طبی سیاق و سباق پر ہوتا ہے۔',
  },
}

/**
 * Only the prose label and the interpretation are overlaid. `category`, `mic` and
 * `illustrativeBreakpoint` stay in the English record, and the Latin "Simulated" label is kept
 * beside the Urdu gloss so the placeholder can never be read as a real agent.
 */
export const micResultUr: Record<string, { agent?: string; interpretation?: string }> = {
  access: {
    agent: 'فرضی ایجنٹ A (Simulated Agent A)',
    interpretation: 'یہ فرضی (simulated) MIC اس وضاحتی (illustrative) breakpoint سے کم ہے۔ حقیقی لیبارٹری میں تشریح کا فیصلہ organism اور agent کے جوڑے، نیز اُس پر لاگو ہونے والے معیار کی بنیاد پر ہوتا ہے۔ AWaRe کا گروہ کسی breakpoint یا phenotype کا تعین نہیں کرتا۔',
  },
  watch: {
    agent: 'فرضی ایجنٹ W (Simulated Agent W)',
    interpretation: 'یہ فرضی (simulated) MIC اس وضاحتی (illustrative) breakpoint سے زیادہ ہے۔ یہ تعلیمی موازنہ کسی حقیقی isolate یا کسی طبی سفارش کی نمائندگی نہیں کرتا۔ AWaRe کا گروہ کسی breakpoint یا phenotype کا تعین نہیں کرتا۔',
  },
}
