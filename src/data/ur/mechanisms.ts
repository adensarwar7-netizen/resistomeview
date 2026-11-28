import type { Mechanism } from '../../types'

/**
 * Fields an Urdu overlay may supply for a mechanism record. `id`, `diagram`, `color`,
 * `classification`, `referenceIds` and `markers` are not offered here on purpose: they belong to
 * the English record, so a mechanism cannot be re-pointed or re-coloured in one language only.
 */
export type MechanismUrdu = Partial<Pick<Mechanism, 'title' | 'shortTitle' | 'description' | 'significance' | 'antimicrobialClasses' | 'limitations'>> & {
  /** Positional: same length and order as the English `steps`, with `id` left untranslated. */
  steps?: { title: string; description: string }[]
}

/**
 * Urdu overlay for the six molecular mechanisms. The steps are shown one at a time beside the
 * animation, so each step keeps the English sequence: entry, molecular event, consequence.
 * Gene symbols, protein names, β-lactam notation and MIC/phenotype terms stay in their
 * international form inside the Urdu sentence.
 */
export const mechanismUr: Record<string, MechanismUrdu> = {
  'enzymatic-inactivation': {
    title: 'انزیموں کے ذریعے اینٹی مائیکروبل کا بے اثر ہونا',
    shortTitle: 'انزیمی بے اثری',
    description: 'بیکٹیریا کے انزائم اینٹی مائیکروبل میں کیمیائی تبدیلی لاتے ہیں یا اسے توڑ دیتے ہیں (hydrolysis)، اس لیے دوا کا اپنے ہدف تک پہنچ کر اسے روک پانا مشکل ہو جاتا ہے۔',
    significance: 'انزائم کے خاندانوں میں سبسٹریٹ (substrate) کی حد تنگ یا وسیع ہو سکتی ہے۔ فرق variant کی سطح تک جاتا ہے، اسی لیے محض خاندان کا نام عام طور پر مکمل مزاحم خصوصیت (resistance phenotype) کی پیش گوئی نہیں کر سکتا۔',
    antimicrobialClasses: ['بیٹا لیکٹمز (β-lactams)'],
    limitations: ['یہاں دی گئی مثالیں β-lactamases کی ہیں؛ کسی نامزد جین خاندان کا ہر رکن ESBL ہی ہو، یہ ضروری نہیں۔'],
    steps: [
      {
        title: 'اینٹی مائیکروبل ہدف کی طرف بڑھتا ہے',
        description: 'دوا کا سالمہ بیکٹیریا کے ہدف کی طرف جاتا ہے؛ β-lactams کے لیے متعلقہ ہدف penicillin-binding proteins ہوتے ہیں۔',
      },
      {
        title: 'مزاحمت کرنے والا انزائم عمل کرتا ہے',
        description: 'β-lactamase اینٹی بائیوٹک سے جڑتا ہے اور اس کا β-lactam حلقہ توڑ دیتا ہے۔',
      },
      {
        title: 'ہدف کی روک تھام کم ہو جاتی ہے',
        description: 'تبدیل شدہ اینٹی بائیوٹک خلیے کی دیوار کی تیاری (cell-wall synthesis) کو اتنی صلاحیت سے نہیں روک پاتا۔ یہ اثر کتنا بڑا ہوگا، یہ انزائم، variant، اظہار (expression) اور بیکٹیریا کے سیاق و سباق پر منحصر ہے۔',
      },
    ],
  },
  'target-alteration': {
    title: 'دوا کے ہدف میں ساختی تبدیلی',
    shortTitle: 'ہدف میں تبدیلی',
    description: 'ہدف یا تو ساختی طور پر بدل جاتا ہے، اس کی جگہ کوئی اور ہدف آ جاتا ہے، یا وہ محفوظ (protected) ہو جاتا ہے؛ اس سے اینٹی مائیکروبل پہلے کی طرح مؤثر طریقے سے جڑ نہیں پاتا، مگر ہدف اپنا لازم حیاتیاتی کام جاری رکھتا ہے۔',
    significance: 'یہ میکانزم کسی دوا کے پورے گروہ کے خلاف بلند سطح کی مزاحمت پیدا کر سکتا ہے۔ یہ مزاحمت، جرثومے کے لحاظ سے، یا تو mutation سے آ سکتی ہے یا متبادل ہدف حاصل کرنے سے۔',
    antimicrobialClasses: ['بیٹا لیکٹمز (β-lactams)', 'گلائیکو پپٹائڈز (Glycopeptides)', 'ٹرائی میتھوپرائم (Trimethoprim)'],
    limitations: ['ہدف کی تبدیلی (target replacement) اور میٹابولک bypass کی وسیع توضیحات آپس میں مل جاتی ہیں؛ ایک ہی مزاحمتی عامل (determinant) مختلف وسائل میں مختلف زمرے میں درج ہو سکتا ہے۔'],
    steps: [
      {
        title: 'عام ہدف دستیاب ہوتا ہے',
        description: 'اینٹی مائیکروبل عام طور پر کسی مخصوص خلیائی ساخت یا انزائم کو پہچان کر اس سے جڑتا ہے۔',
      },
      {
        title: 'ہدف کی ساخت بدل جاتی ہے',
        description: 'اس کی مثالیں PBP2a، تبدیل شدہ peptidoglycan کے پیش رو (precursors)، یا دوا سے غیر متاثر ہونے والا متبادل انزائم ہیں۔',
      },
      {
        title: 'جڑنے کی صلاحیت (binding affinity) گر جاتی ہے',
        description: 'دوا اب بھی موجود ہو سکتی ہے، لیکن وہ بدلے ہوئے ہدف کو مؤثر طریقے سے نہیں روک پاتی۔',
      },
    ],
  },
  'reduced-permeability': {
    title: 'جھلی کی نفوذ پذیری میں کمی',
    shortTitle: 'کم نفوذ پذیری',
    description: 'خلیے کے خول (cell envelope) میں تبدیلیوں کے سبب اینٹی بائیوٹک اندر کم داخل ہوتا ہے، اس لیے اندرونی ہدف تک پہنچنے والا ارتکاز (concentration) کم ہو جاتا ہے۔',
    significance: 'یہ کمی اکثر افلیکس (efflux) یا انزیمی مزاحمت کے ساتھ مل کر اثر دکھاتی ہے۔ اس کا اپنا حصہ کتنا ہوگا، یہ جھلی کی ترکیب، porins، بیکٹیریا کی نوع اور دوا کے سالمے پر منحصر ہے۔',
    antimicrobialClasses: ['اینٹی مائیکروبلز کے متعدد گروہ'],
    limitations: ['OmpF اور OmpC porins ہیں، کوئی phenotype نہیں؛ porin کے اظہار سے اینٹی بائیوٹک کے اندر آنے کا براہِ راست پیمانہ نہیں ملتا۔'],
    steps: [
      {
        title: 'خلیے سے باہر اینٹی بائیوٹک',
        description: 'خلیے کے باہر دوا کا ارتکاز کل نمائش (exposure) کا صرف ایک حصہ ہوتا ہے۔',
      },
      {
        title: 'دوا کا اندر آنا مشکل ہو جاتا ہے',
        description: 'porin کے ذریعے ہونے والا راستہ کم یا تبدیل ہو جانے سے Gram-negative بیرونی جھلی کے پار اندر آنے والا بہاؤ (influx) محدود ہو جاتا ہے۔',
      },
      {
        title: 'خلیے کے اندر نمائش کم ہو جاتی ہے',
        description: 'ہدف تک کم اینٹی بائیوٹک پہنچتا ہے؛ جب کئی میکانزم ساتھ ہوں تو مزاحمت مزید بڑھ سکتی ہے۔',
      },
    ],
  },
  'active-efflux': {
    title: 'دوا کا فعال اخراج',
    shortTitle: 'فعال اخراج (efflux)',
    description: 'خلیائی جھلی کے transport systems اینٹی مائیکروبلز کو خلیے سے باہر نکال دیتے ہیں، جس سے اندر دوا کا جمع ہونا (accumulation) کم ہو جاتا ہے۔',
    significance: 'افلیکس اندرونی (intrinsic) بھی ہو سکتا ہے اور بعد میں حاصل شدہ بھی، اور یہ ایک دوا یا متعدد گروہوں کو متاثر کر سکتا ہے۔ اس کے اظہار (expression) اور تنظیمی حالت (regulatory state) سے اس کے اثر کا زور بدلتا ہے۔',
    antimicrobialClasses: ['ٹائٹراسائیکلنز (Tetracyclines)', 'اینٹی مائیکروبلز کے متعدد گروہ'],
    limitations: ['efflux جین کا ملنا pump کے اظہار، سبسٹریٹ (substrate) کی حد، یا مزاحمت میں اس کے حصے کا پیمانہ نہیں دیتا۔'],
    steps: [
      {
        title: 'دوا خلیے میں داخل ہوتی ہے',
        description: 'اینٹی مائیکروبل خلیے کے خول سے مختلف حد تک گزرتا ہے۔',
      },
      {
        title: 'ٹرانسپورٹر دوا باہر نکالتا ہے',
        description: 'توانائی سے جڑے ہوئے pumps سبسٹریٹس کو سائٹوپلازمک جھلی یا بیرونی جھلی کے نظام کے پار منتقل کرتے ہیں۔',
      },
      {
        title: 'خلیے کے اندر ارتکاز گر جاتا ہے',
        description: 'دوا کا کم جمع ہونا ہدف کو دوا کے اثر سے بچاتا ہے۔ افلیکس اکثر کم نفوذ پذیری کے ساتھ مل کر کام کرتا ہے۔',
      },
    ],
  },
  'pathway-bypass': {
    title: 'میٹابولک راہ سے گریز یا متبادل انزائم',
    shortTitle: 'میٹابولک متبادل راہ',
    description: 'عام انزائم رک جانے (inhibition) کے باوجود کوئی دوسرا، دوا سے غیر متاثر ہونے والا (drug-insensitive) انزائم میٹابولزم کا لازم مرحلہ جاری رکھتا ہے۔ بعض درجہ بندیوں میں یہ بات target replacement کے ساتھ مل جاتی ہے۔',
    significance: 'یہ زمرہ اس نکتے پر زور دیتا ہے کہ مزاحمت صرف ایک بدلے ہوئے دوا ہدف کی بات نہیں ہو سکتی، بلکہ پوری راہ کے جاری رہنے (pathway-level continuity) کی عکاسی بھی ہو سکتی ہے۔ اس لیے اصطلاح اور درجہ بندی واضح طور پر کہہ دینی چاہیے۔',
    antimicrobialClasses: ['سلفونامائیڈز (Sulfonamides)'],
    limitations: ['sul1 کی مثال رکے ہوئے انزائم کی جگہ کوئی اور انزائم دیتی ہے، اس لیے اسے الگ bypass راہ کے بجائے target replacement میں شمار کیا جا سکتا ہے۔ Trimethoprim مزاحم DHFR variants کو یہاں بطورِ الگ bypass مثال استعمال نہیں کیا گیا۔'],
    steps: [
      {
        title: 'عام میٹابولک راہ',
        description: 'کوئی راہ خلیے کے لیے لازم پیداوار، جیسے folate cofactor، پہنچاتی ہے۔',
      },
      {
        title: 'اینٹی مائیکروبل ایک مرحلہ روک دیتا ہے',
        description: 'دوا عام راہ میں شامل کسی انزائم کو روک دیتی ہے۔',
      },
      {
        title: 'متبادل انزائم پیداوار جاری رکھتا ہے',
        description: 'دوا سے غیر متاثر انزائم کی وجہ سے راہ کی لازم پیداوار ملتی رہتی ہے، اگرچہ عام انزائم رکا ہوا ہو۔',
      },
    ],
  },
  'biofilm-tolerance': {
    title: 'بائیو فِلّم سے جڑی برداشت',
    shortTitle: 'بائیو فِلّم برداشت',
    description: 'سطح سے جڑی ہوئی منظم بستیوں میں موجود خلیے کئی ایسی حیاتیاتی (physiological) تبدیلیوں کے سبب اینٹی مائیکروبل کی نمائش میں بھی زندہ رہ سکتے ہیں جو پوری بستی کی سطح (community-level) پر ہوتی ہیں۔',
    significance: 'بائیو فِلّم سے جڑی برداشت (tolerance) وراثی طور پر منتقل ہونے والی مزاحمت (inherited resistance) کے ہم معنی نہیں۔ persister خلیے، ارتکاز کے فرق (gradients) اور matrix کے اثر بیکٹیریا کے بقا کو بڑھا سکتے ہیں، حالانکہ MIC میں کوئی مستقل تبدیلی نہیں آتی۔',
    antimicrobialClasses: ['اینٹی مائیکروبلز کے متعدد گروہ'],
    limitations: ['بائیو فِلّم میں بقا حالات اور طریقے پر منحصر ہے؛ اس سے وراثی طور پر منتقل ہونے والے مزاحمتی میکانزم کا ثبوت نہیں ملتا۔'],
    steps: [
      {
        title: 'بستی بن جاتی ہے',
        description: 'بیکٹیریا سطح سے جڑتے ہیں اور extracellular matrix پیدا کرتے ہیں۔',
      },
      {
        title: 'مقامی حالات مختلف ہوتے ہیں',
        description: 'آکسیجن، غذائیت اور دوا کے فرق (gradients) ایسے خرد ماحول (microenvironments) بناتے ہیں جن کی حیاتیاتی حالت ایک دوسرے سے مختلف ہوتی ہے۔',
      },
      {
        title: 'برداشت بڑھ سکتی ہے',
        description: 'کچھ خلیے نمائش کے بعد بھی زندہ رہتے ہیں اور دوبارہ بڑھ سکتے ہیں۔ اس سے خود بخود یہ ضروری نہیں کہ جینیاتی مزاحمت پیدا ہو گئی ہو۔',
      },
    ],
  },
}
