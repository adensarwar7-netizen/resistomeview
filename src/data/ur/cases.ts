import type { CaseStudy } from '../../types'

/**
 * Fields an Urdu overlay may supply for a case study. `id`, `number`, `organism`, `geneIds`,
 * `mechanismIds`, `accent`, `classification` and `referenceIds` are deliberately absent: the
 * English record owns the identifiers and the linked evidence, so a case can never point at a
 * different gene set once the interface switches to Urdu.
 */
export type CaseUrdu = Partial<Pick<CaseStudy, 'title' | 'subtitle' | 'summary' | 'explanation' | 'oneHealth' | 'interpretation' | 'antimicrobialClasses' | 'investigationPrompts' | 'limitations'>>

/**
 * Urdu overlay for the three illustrative cases. Each case is a teaching example, not a patient
 * or a surveillance result, and the wording keeps that hedge: gene detection is separated from
 * demonstrated phenotypic resistance, and a possible connection from proven transmission.
 */
export const caseUr: Record<string, CaseUrdu> = {
  esbl: {
    title: 'β-lactam مزاحمت اور ESBL کے میکانزم',
    subtitle: 'مزاحمت کے جین کو ایک قابلِ پیمائش طبی سوال سے جوڑنا',
    summary: 'دیکھیں کہ extended-spectrum β-lactamases اہم β-lactam اینٹی بائیوٹکس کے خلاف حساسیت (susceptibility) کو کیسے کم کر سکتے ہیں، اور جین کی نشان دہی (gene detection) تشریح کا صرف ایک پہلو کیوں ہے۔',
    explanation: 'Extended-spectrum β-lactamases (ESBLs) ان β-lactam اینٹی بائیوٹکس کو توڑتے (hydrolyze) ہیں جن کے خلاف بیکٹیریا عام طور پر حساس (susceptible) ہوتا ہے۔ CTX-M، TEM اور SHV کے خاندانوں میں ایسے variants شامل ہیں جن کی سبسٹریٹ (substrate) حد مختلف ہوتی ہے؛ ہر blaTEM یا blaSHV variant کا ESBL ہونا ضروری نہیں۔ جو phenotype سامنے آتا ہے وہ اس بات پر منحصر ہے کہ کون سا انزائم بن رہا ہے، کتنی مقدار میں، میزبان جرثومہ کون ہے، نفوذ پذیری (permeability) کیسی ہے، اور کوئی اضافی مزاحمتی میکانزم موجود ہے یا نہیں۔',
    oneHealth: 'ESBL بنانے والے Enterobacterales ہسپتالوں، کمیونٹی، زراعت اور ماحولیاتی ذخیروں (reservoirs) میں اہم ہیں۔ مختلف شعبوں میں ملتے جلتے جین ملنا مزید تحقیق کا جواز بن سکتا ہے، مگر یہ بذاتِ خود منتقلی کی سمت یا راستہ ثابت نہیں کرتا۔',
    interpretation: 'اگر مالیکیولر رپورٹ میں نتیجہ آئے جیسے “blaCTX-M detected”، تو اسے نوع کی پہچان (species identification)، ٹیسٹ کے دائرۂ کار (assay scope)، phenotype اور طبی سیاق و سباق کے ساتھ مل کر پڑھا جانا چاہیے۔ اسے براہِ راست مریض کے لیے علاج کی سفارش میں نہیں بدلا جا سکتا۔',
    antimicrobialClasses: ['وسیع اسپیکٹرم سیفروسپورنز (extended-spectrum cephalosporins)', 'پینسلنز (Penicillins)'],
    investigationPrompts: [
      'کون سی تفصیلات جین خاندان کے سگنل کو تصدیق شدہ مزاحم phenotype سے الگ کرتی ہیں؟',
      'دو آئسولیٹس (isolates) میں blaTEM کے variants پائے جانے کے باوجود حساسیت (susceptibility) کے پروفائل مختلف کیوں ہو سکتے ہیں؟',
      'وان ہیلتھ کے کسی تعلق کی تحقیق کے لیے مزید کون سے شواہد درکار ہوں گے؟',
    ],
    limitations: ['یہ ایک تصوراتی آئسولیٹ ہے، کسی مریض کا ڈیٹا نہیں؛ یہ مثال طبی ESBL phenotype کی تعریف نہیں کرتی۔'],
  },
  'environmental-surveillance': {
    title: 'ماحول میں AMR کی نگرانی',
    subtitle: 'وان ہیلتھ نظام میں دیے گئے تعلیمی (illustrative) روابط پر نظر',
    summary: 'غور کریں کہ ماحولیاتی نمونہ گیری (sampling) سے مزاحمتی عوامل (determinants) کیسے سامنے آ سکتے ہیں، اور ساتھ ہی جین کی مقدار (abundance)، بیکٹیریا کے میزبانوں اور ثابت شدہ ظاہری مزاحمت (phenotypic resistance) میں فرق واضح رکھیں۔',
    explanation: 'ناپاک پانی، مٹی، تہہ نشین (sediments) اور سطحی پانی میں مزاحم بیکٹیریا اور خلیے کے باہر موجود (extracellular) مزاحمتی جین ہو سکتے ہیں۔ نمونے کی قسم اور مالیکیولر طریقہ یہی طے کرتے ہیں کہ دراصل کیا ناپا گیا ہے۔ sul1 ایک ایسے متبادل انزائم کی نمائندگی کرتا ہے جو سلفونامائیڈز سے مزاحم ہے، جبکہ tetA اور acrB افلیکس (efflux) کے عوامل ہیں؛ یہ سب ایک ہی میکانزم سے نہیں آتے۔ مزاحمتی جین کا سگنل کئی مختلف میزبانوں سے آ سکتا ہے، اور qPCR سے ناپی جانے والی مقدار خود بخود زندہ مزاحم خلیوں کی گنتی کے برابر نہیں ہوتی۔',
    oneHealth: 'انسانی فضلہ، زرعی بہاؤ (runoff)، مویشی پرورش اور ماحول کی مائیکرو بائل کمیونٹیز پانی، غذا اور ماحولیاتی عمل کے ذریعے آپس میں جڑے ہوئے ہیں۔ نگرانی دباؤ اور ممکنہ راستے پہچان سکتی ہے، مگر کسی منتقلی کے واقعے کو ثابت کرنے کے لیے وبائی (epidemiological) اور مائیکرو بائیولوجی کے منظم، باہم ہم آہنگ شواہد درکار ہوتے ہیں۔',
    interpretation: 'ماحول سے ملنے والے AMR نتائج کو یہ سوال اٹھانے کے لیے استعمال کریں کہ نمونہ کیسے لیا گیا، طریقے آپس میں قابلِ موازنہ ہیں یا نہیں، میزبان کی نسبت (host attribution) کیا ہے، اور مقامی سیاق کیا ہے۔ صرف ایک جیسے جین کی نشان دہی سے نہ زندہ رہنے کی صلاحیت (viability) ثابت ہوتی ہے، نہ جینیاتی نقل (mobility)، نہ نمائش (exposure)، نہ طبی خطرہ، اور نہ ہی منتقلی کی سمت۔ اس تصوراتی مثال کو حقیقی نگرانی کا نتیجہ نہ سمجھیں۔',
    antimicrobialClasses: ['سلفونامائیڈز (Sulfonamides)', 'ٹائٹراسائیکلنز (Tetracyclines)', 'اینٹی مائیکروبلز کے متعدد گروہ'],
    investigationPrompts: [
      'مزاحمتی جین کی مقدار (abundance) ناپتے وقت دراصل کیا گنا جاتا ہے؟',
      'نمونہ گیری اور metadata کے کون سے انتخاب ماحولیاتی مطالعات کو آپس میں قابلِ موازنہ بناتے ہیں؟',
      'طبی، ویٹرنری اور ماحولیاتی ٹیمیں مل کر کوئی مشترکہ نگرانی کا سوال کیسے ترتیب دے سکتی ہیں؟',
    ],
    limitations: ['یہاں کوئی حقیقی نمونہ ڈیٹا، مقام، گنتی یا منتقلی کا واقعہ پیش نہیں کیا گیا۔'],
  },
  efflux: {
    title: 'افلیکس پمپ اور اینٹی مائیکروبل مزاحمت',
    subtitle: 'دوا کا اندر آنا کم ہو جانا ہدف کے بدل جانے جتنا ہی اہم کیوں ہو سکتا ہے',
    summary: 'دیکھیں کہ جھلی کے transport systems خلیے کے اندر اینٹی مائیکروبل کا ارتکاز (concentration) کیسے کم کرتے ہیں اور نفوذ پذیری (permeability) کے ساتھ مل کر مزاحمت کی شکل کیسے بناتے ہیں۔',
    explanation: 'افلیکس نظام خلیے کی توانائی خرچ کر کے اینٹی مائیکروبلز باہر نکالتے ہیں۔ AcrB بہت سے Gram-negative بیکٹیریا میں تین حصوں پر مشتمل (tripartite) نظام کا transport component ہے جس کی سبسٹریٹ (substrate) حد وسیع ہے، جبکہ TetA ایک tetracycline افلیکس ٹرانسپورٹر ہے جس کی سبسٹریٹ حد variant کے مطابق بدل سکتی ہے۔ جو phenotype دیکھا جاتا ہے وہ افلیکس، بیرونی جھلی کی نفوذ پذیری، دوا کے ہدف اور انزائم کی سرگرمی کے مجموعی اثر سے طے ہوتا ہے۔',
    oneHealth: 'افلیکس کے عوامل مختلف بیکٹیریا انواع اور ماحولیاتی نظاموں میں پھیلے ہوئے ہیں۔ چونکہ افلیکس دواؤں کے متعدد گروہوں کو متاثر کر سکتا ہے، اس لیے یہ انسانی طب، ویٹرنری پریکٹس اور ماحولیاتی مائیکرو بائیولوجی، تینوں میں نگرانی اور ذمہ دار استعمال (stewardship) سے متعلق ہے۔',
    interpretation: 'efflux جین کا موجود ہونا pump کے اظہار (expression) کا پیمانہ نہیں دیتا اور نہ یہ ثابت کرتا ہے کہ مزاحمت کی وجہ افلیکس ہی ہے۔ اس کے لیے تنظیمی حالت (regulatory state)، جھلی کی خصوصیات اور ظاہری پیمائشیں (phenotypic measurements) درکار ہوتی ہیں۔',
    antimicrobialClasses: ['ٹائٹراسائیکلنز (Tetracyclines)', 'اینٹی مائیکروبلز کے متعدد گروہ'],
    investigationPrompts: [
      'وسیع سبسٹریٹ والے افلیکس پمپ ایک سے زیادہ اینٹی بائیوٹک گروہوں کے لیے کیوں اہم ہیں؟',
      'کم نفوذ پذیری اور افلیکس ایک دوسرے کو کیسے مضبوط کر سکتے ہیں؟',
      'کون سی پیمائشیں صرف pump کے موجود ہونے اور مزاحمت میں اس کے واقعی حصے میں فرق کرنے میں مدد دیں گی؟',
    ],
    limitations: ['یہ تصوراتی مثال pump کا اظہار، دوا کا خلیے میں جمع ہونا یا حساسیت (susceptibility) نہیں ناپتی۔'],
  },
}
