import type { Reference } from '../../types'

/**
 * Fields an Urdu overlay may supply for a reference record.
 *
 * `id`, `organization`, `title`, `url`, `doi`, `authors`, `year`, `publishedAt`, `version`,
 * `validUntil`, `reviewedAt` and `verificationStatus` deliberately stay out of this overlay. A
 * citation has to remain findable and checkable in the language the publisher used, so only the
 * explanatory prose (`description`), the topic labels and the `limitations` are rendered in Urdu.
 */
export type ReferenceUrdu = Partial<Pick<Reference, 'description' | 'topics' | 'limitations'>>

/**
 * Urdu overlay for the reference library, keyed by reference `id`. Topic arrays keep their English
 * length and order, and acronyms or official programme and resource names (GLASS, CARD, AWaRe,
 * gene symbols such as blaCTX-M or AcrAB-TolC) are left untouched so a filter still reads as the
 * same topic in either language.
 */
export const referenceUr: Record<string, ReferenceUrdu> = {
  'who-amr': {
    description: 'جراثیم ضد ادویات کی مزاحمت (AMR) کا مستند تعارف؛ اس میں اس کے اسباب، اثرات اور عالمی سطح پر اٹھائے گئے اقدامات کا خلاصہ دیا گیا ہے۔',
    topics: ['AMR کی بنیادیں', 'وان ہیلتھ', 'ذمہ دارانہ استعمال'],
    limitations: ['یہ صحتِ عامہ (public health) کا عمومی پس منظر ہے؛ کسی مخصوص جین یا بیکٹیریل آئسولیٹ (isolate) کے لیے ثبوت کے طور پر پیش نہیں کیا جا سکتا۔'],
  },
  aware: {
    description: 'WHO کی وہ رہنمائی جس میں اینٹی بائیوٹکس کو Access، Watch اور Reserve کے گروہوں میں منظم کیا گیا ہے۔',
    topics: ['AWaRe', 'ذمہ دارانہ استعمال'],
    limitations: ['متعلقہ حالت (indication) اور موجودہ مقامی رہنما خطوط کو مدنظر رکھیں؛ صرف یہ کہ دوا کسی AWaRe گروہ میں ہے، یہ نسخے کی سفارش نہیں۔'],
  },
  'aware-2023': {
    description: 'اینٹی بائیوٹکس کی WHO کی 2023 والی درجہ بندی، جس میں انہیں Access، Watch اور Reserve گروہوں میں رکھا گیا ہے۔',
    topics: ['AWaRe', 'اینٹی بائیوٹک درجہ بندی'],
    limitations: [
      'یہ درجہ بندی کسی مخصوص organism کے لیے breakpoint یا phenotype تعین نہیں کرتی۔',
      'موجودہ استعمال کے لیے اس کی جگہ 2025 والے ایڈیشن نے لے لی ہے۔',
    ],
  },
  'aware-2025': {
    description: 'WHO کی موجودہ (2025) AWaRe درجہ بندی، جس کا جائزہ Expert Committee on Selection and Use of Essential Medicines ہر دو سال بعد لیتا ہے۔',
    topics: ['AWaRe', 'اینٹی بائیوٹک درجہ بندی', 'ذمہ دارانہ استعمال'],
    limitations: ['یہ نگرانی اور ذمہ دارانہ استعمال کا ذریعہ ہے؛ گروہ کا نام کسی مخصوص organism کا breakpoint یا نسخے کی سفارش متعین نہیں کرتا۔'],
  },
  'one-health': {
    description: 'وان ہیلتھ کے مربوط نقطہ نظر کا تعارف، جو انسان، جانور اور ماحول کی صحت کو باہم جڑا ہوا دیکھتا ہے۔',
    topics: ['وان ہیلتھ', 'نگرانی'],
    limitations: ['یہ ایک تصوری فریم ورک ہے؛ کسی مخصوص منتقلی کے راستے کو ثابت نہیں کرتا۔'],
  },
  glass: {
    description: 'اینٹی مائیکروبل مزاحمت اور اینٹی مائیکروبلز کے استعمال پر WHO کا عالمی نگرانی نظام (GLASS)۔',
    topics: ['نگرانی', 'کلینیکل AMR'],
    limitations: ['یہ پروگرام کا تعارف ہے؛ مقامی نگرانی کے طریقے اور شمار کی بنیاد (denominator) الگ سے پرکھنے پڑتے ہیں۔'],
  },
  card: {
    description: 'مزاحمت کے جینز، ان کے اصطلاحی ڈھانچے (ontology) اور میکانزم کو آپس میں جوڑنے والا منتخب کردہ علمی ذخیرہ۔',
    topics: ['جین لائبریری', 'مالیکیولر میکانزم', 'AMR اصطلاحی ڈھانچہ'],
    limitations: ['یہ ڈیٹا بیس کا مرکزی صفحہ ہے؛ کسی مخصوص جین سے متعلق دعوے منسلک ontology ریکارڈ کی بنیاد پر کیے جائیں۔'],
  },
  'card-2023': {
    description: 'CARD کا بنیادی مقالہ، جس میں ڈیٹا بیس، اس کے curation کے طریقے اور antibiotic resistance ontology کی تفصیل بیان کی گئی ہے۔',
    topics: ['CARD', 'AMR اصطلاحی ڈھانچہ', 'مزاحمت کے میکانزم'],
    limitations: ['یہ مقالہ وسائل کا تعارف کرواتا ہے؛ انفرادی مریض یا isolate کی تشریح نہیں کرتا۔'],
  },
  'card-ctx-m': {
    description: 'CTX-M قسم کی beta-lactamases کے لیے CARD کا جین خاندان (gene family) والا ontology ریکارڈ۔',
    topics: ['blaCTX-M', 'بیٹا لیکٹامیز', 'انزائمی غیر فعالی'],
    limitations: ['یہ خاندان کی سطح کا ریکارڈ ہے؛ انفرادی variants میں substrate کا پروفائل مختلف ہو سکتا ہے۔'],
  },
  'card-tem': {
    description: 'TEM قسم کی beta-lactamases کے لیے CARD کا جین خاندان والا ontology ریکارڈ۔',
    topics: ['blaTEM', 'بیٹا لیکٹامیز', 'انزائمی غیر فعالی'],
    limitations: ['یہ صرف TEM خاندان کی نشان دہی ہے؛ اس سے ESBL سرگرمی یا inhibitor sensitivity ثابت نہیں ہوتی۔'],
  },
  'card-shv': {
    description: 'SHV قسم کی beta-lactamases کے لیے CARD کا جین خاندان والا ontology ریکارڈ۔',
    topics: ['blaSHV', 'بیٹا لیکٹامیز', 'انزائمی غیر فعالی'],
    limitations: ['وسیع الطیف (extended-spectrum) سرگرمی مخصوص SHV variants پر لاگو ہوتی ہے، پورے خاندان پر نہیں۔'],
  },
  'card-meca': {
    description: 'mecA کا جین ریکارڈ، جس میں PBP2a کے ذریعے ہونے والی beta-lactam مزاحمت سے اس کے تعلق کی وضاحت آتی ہے۔',
    topics: ['mecA', 'PBP2a', 'ہدف کی تبدیلی'],
    limitations: ['phenotype کا انحصار species، جین کے سیاق، اظہار (expression) اور آزمائی گئی دوا پر ہوتا ہے۔'],
  },
  'card-vana': {
    description: 'VanA D-Ala-D-Lac ligase کا جین ریکارڈ، جو glycopeptide مزاحمت میں کردار ادا کرتا ہے۔',
    topics: ['vanA', 'وینکومائسین مزاحمت', 'ہدف کی تبدیلی'],
    limitations: ['VanA کو کام کے لیے VanH اور VanX جیسے مددگار enzymes درکار ہوتے ہیں؛ تنہا جین پورا pathway نہیں ہوتا۔'],
  },
  'card-vana-cluster': {
    description: 'VanA glycopeptide مزاحمت کے میکانزم کو pathway کی سطح پر بیان کرنے والا ontology ریکارڈ۔',
    topics: ['VanA کلسٹر', 'VanH', 'VanX', 'گلائیکو پیپٹائیڈ مزاحمت'],
    limitations: ['pathway کا خلاصہ organism-specific حساسیت کی جانچ (susceptibility testing) کا متبادل نہیں بن سکتا۔'],
  },
  'card-teta': {
    description: 'TetA variants سمیت tetracycline افلیکس کرنے والے پروٹینز کے لیے جین خاندان والا ontology ریکارڈ۔',
    topics: ['tetA', 'ٹیٹراسائکلین افلیکس', 'فعال افلیکس'],
    limitations: ['tetracycline کا طیف (spectrum) variants اور جینیاتی پس منظر کے لحاظ سے بدلتا رہتا ہے۔'],
  },
  'card-sul1': {
    description: 'sul1 کا جین ریکارڈ، جس سے بننے والا dihydropteroate synthase sulfonamides سے متاثر نہیں ہوتا۔',
    topics: ['sul1', 'سلفونامائیڈ مزاحمت', 'فولیٹ کا راستہ'],
    limitations: ['مالیکیولر طریقے سے جین مل جانا اس کی مقدار، زندہ ہونا (viability)، host، اظہار یا phenotype کو ثابت نہیں کرتا۔'],
  },
  'card-acrb': {
    description: 'AcrB کا جین ریکارڈ، جو AcrAB-TolC افلیکس نظام کا transporter حصہ ہے۔',
    topics: ['acrB', 'RND افلیکس', 'متعدد ادویاتی گروہ'],
    limitations: ['صرف جین کی موجودگی اس کے اظہار (expression) یا مزاحمت میں افلیکس کے کردار کی پیمائش نہیں ہے۔'],
  },
  'card-acrab-tolc': {
    description: 'AcrAB-TolC کے تین حصوں پر مشتمل resistance-nodulation-division (RND) افلیکس نظام کا pathway سطح پر ontology ریکارڈ۔',
    topics: ['AcrAB-TolC', 'افلیکس کا راستہ', 'فطری مزاحمت'],
    limitations: ['اس نظام کا کردار regulation، جھلی کی نفوذ پذیری، substrate اور strain کے ساتھ بدلتا رہتا ہے۔'],
  },
  'card-dhfr': {
    description: 'Dihydrofolate reductase (DHFR) کے پروٹین خاندان کا ontology ریکارڈ، جو trimethoprim کے ہدف میں تبدیلی اور اس کے متبادل سے متعلق ہے۔',
    topics: ['DHFR', 'ٹریمیٹوپرم مزاحمت', 'ہدف کا متبادل'],
    limitations: ['دوا سے غیر متاثر ہونے والے DHFR variants ہدف کا متبادل (target replacement) ہیں، مکمل طور پر الگ metabolic bypass نہیں۔'],
  },
  'card-ompf': {
    description: 'OmpF outer-membrane porin کے پروٹین خاندان کا ontology ریکارڈ۔',
    topics: ['OmpF', 'پورین کا فقدان', 'نفوذ پذیری میں کمی'],
    limitations: ['porin کی مقدار کا مطلب یہ نہیں کہ antibiotic کی نفوذ پذیری یا مزاحمت ناپی جا چکی ہے۔'],
  },
  'card-ompc': {
    description: 'OmpC outer-membrane porin کے پروٹین خاندان کا ontology ریکارڈ۔',
    topics: ['OmpC', 'پورین کا اظہار', 'نفوذ پذیری میں کمی'],
    limitations: ['OmpC اور OmpF کی regulation species اور حالات کے لحاظ سے مختلف ہوتی ہے؛ دونوں میں سے کوئی تنہا phenotype نہیں۔'],
  },
  eucast: {
    description: 'رسمی organism-antimicrobial breakpoint tables، جن میں ہر version کے مدتِ اعتبار اور حساسیت کی تشریح (susceptibility interpretation) شامل ہے۔',
    topics: ['MIC', 'بریک پوائنٹس', 'حساسیت', 'بڑھی ہوئی نمائش'],
    limitations: ['یہ ایک version شدہ ذریعہ ہے؛ جس دن استعمال کریں اُس دن کے لیے معتبر table دوبارہ دیکھیں۔ EUCAST کے زمرے بغیر وضاحت کے کسی اور معیار (مثلاً CLSI) پر لاگو نہ کریں۔'],
  },
  'eucast-mic': {
    description: 'MIC پڑھنے اور broth microdilution طریقہ کار کی اصطلاحات سے متعلق EUCAST کی رسمی رہنمائی۔',
    topics: ['MIC', 'لیبارٹری اصطلاحات'],
    limitations: ['یہ طریقہ کار کی خاص رہنمائی ہے؛ اس ایپ میں MIC کی جو اقدار دکھائی گئی ہیں وہ تعلیمی مقصد کے لیے بنائی گئی ہیں، اس گائیڈ سے نہیں لی گئی۔'],
  },
  'ncbi-gene': {
    description: 'NCBI کا ڈیٹا بیس جو جین ریکارڈز، نامگذاری (nomenclature)، sequences اور باہمی حوالوں کو یکجا کرتا ہے۔',
    topics: ['جین کی شناخت', 'حیاتیاتی فعل'],
    limitations: ['یہ ڈیٹا بیس کا مرکزی صفحہ ہے؛ identifiers اور nomenclature کی تصدیق متعلقہ اصل ریکارڈ سے کی جائے۔'],
  },
  'ncbi-genetics': {
    description: 'بنیادی تعلیمی نصابی کتاب، جس میں جینز، جینیاتی تنوع، وراثت اور genome کی ساخت کا بیان آیا ہے۔',
    topics: ['جینیات کی تعلیم', 'جین کا اظہار'],
    limitations: ['یہ عمومی جینیات کا پس منظر ہے؛ کسی مخصوص AMR میکانزم یا موجودہ طبی رہنما خطوط کا براہِ راست ثبوت نہیں۔'],
  },
  'mechanisms-review': {
    description: 'Munita اور Arias کا peer-reviewed جائزہ، جس میں بیکٹیریل antibiotic مزاحمت کے اہم میکانزم بیان کیے گئے ہیں۔',
    topics: ['مالیکیولر میکانزم', 'اینٹی بائیوٹک مزاحمت'],
    limitations: ['یہ وسیع جائزہ ہے؛ انفرادی جینز، variants اور phenotypes کے لیے زیادہ مخصوص ریکارڈ اور laboratory جانچ درکار ہے۔'],
  },
  'mdr-definition': {
    description: 'ماہرین کی وہ بین الاقوامی تجویز جو MDR، XDR اور PDR بیکٹیریا کے لیے حاصل شدہ non-susceptibility کے زمرے بیان کرتی ہے۔',
    topics: ['MDR', 'اصطلاحات', 'حاصل شدہ مزاحمت'],
    limitations: ['یہ تعریفات حاصل شدہ (acquired) non-susceptibility کو فطری (intrinsic) مزاحمت سے جدا کرتی ہیں؛ یہ جین detect کرنے کے قواعد نہیں ہیں۔'],
  },
}
