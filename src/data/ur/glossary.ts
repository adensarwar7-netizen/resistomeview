import type { GlossaryTerm } from '../../types'

/** Fields an Urdu overlay may supply for a glossary card. */
export type GlossaryUrdu = Partial<Pick<GlossaryTerm, 'label' | 'term' | 'plain' | 'scientific' | 'example' | 'deeper'>>

/**
 * Urdu overlay for the glossary. `id` stays in the English record, and gene symbols, Latin
 * organism names, abbreviations, MIC values and units are repeated here in their international
 * form rather than re-named, so a card can never claim a different mechanism in one language.
 * `plain` is written for a school student, `scientific` keeps the full rigour of the English text.
 */
export const glossaryUr: Record<string, GlossaryUrdu> = {
  'resistance-gene': {
    label: 'مزاحمت کا جین',
    term: 'Antimicrobial resistance determinant (مزاحمت کا جینیاتی عامل)',
    plain: 'جراثیم کے ڈی این اے کا وہ ٹکڑا جو اسے اینٹی بائیوٹک کے سامنے بھی زندہ رہنے کا طریقہ دے دیتا ہے۔',
    scientific: 'وہ جینیاتی عامل (genetic determinant) جو کسی پروڈکٹ کی ہدایت رکھتا ہے، یعنی انزائم، افلیکس پمپ کا جزو، بدلا ہوا ہدف، یا دوا کو بدل دینے والا انزائم، اور جس سے اُس جرثومے میں اینٹی مائیکروبل کے خلاف حساسیت کم ہو سکتی ہے جس کے پاس وہ عامل موجود ہو اور اُس کا اظہار (expression) بھی ہو رہا ہو۔',
    example: 'blaCTX-M ایک ایسا انزائم بنانے کی ہدایت رکھتا ہے جو penicillin خاندان کی اینٹی بائیوٹکس، جیسے cefotaxime، کو توڑ دیتا ہے۔',
    deeper: 'جین کا ملنا ممکنہ صلاحیت دکھاتا ہے، حتمی ثبوت نہیں۔ جین کا سیاق و سباق، اظہار کی سطح (expression level)، میزبان جرثومہ، اور اضافی میوٹیشنز، یہ سب لیبارٹری میں ناپے جانے والے نتیجے کو متاثر کرتے ہیں۔',
  },
  'efflux-pump': {
    label: 'دوا کو باہر دھکیلنا',
    term: 'Efflux pump (افلیکس پمپ)',
    plain: 'جراثیم کی دیوار میں لگا ہوا ایک چھوٹا سا پمپ، جو دوا کو کام کرنے سے پہلے واپس باہر نکال دیتا ہے۔',
    scientific: 'جھلی (membrane) پر موجود ایسا transport complex جو توانائی صرف کر کے substrates، جن میں اینٹی مائیکروبل ادویات بھی شامل ہیں، cytoplasm یا periplasm سے باہر نکالتا ہے اور خلیے کے اندر دوا کے جمع ہونے کو کم کر دیتا ہے۔',
    example: 'AcrB، Escherichia coli کے AcrAB–TolC نظام کا حصہ ہے، جو آپس میں کوئی تعلق نہ رکھنے والی کئی اینٹی بائیوٹک کلاسوں کو باہر دھکیل دیتا ہے۔',
    deeper: 'افلیکس عام طور پر MIC کو معمولی سا بڑھاتا ہے اور reduced uptake یا انزیمی بے اثری (enzymatic inactivation) کے ساتھ مل کر کام کرتا ہے۔ اکیلے یہ high-level resistance کی وضاحت کم ہی کر پاتا ہے۔',
  },
  'enzyme-inactivation': {
    label: 'دوا کو تباہ کر دینا',
    term: 'Enzymatic inactivation or modification (انزیمی بے اثری یا تبدیلی)',
    plain: 'جرثومہ ایسا کیمیائی آلہ بناتا ہے جو دوا کو ٹکڑے ٹکڑے کر دیتا ہے۔',
    scientific: 'ایسا انزائم اینٹی مائیکروبل کے مالیکیول کو hydrolyse کرتا ہے یا کیمیائی طور پر بدل دیتا ہے، جس کے بعد وہ مالیکیول اپنے ہدف (target) سے مؤثر طریقے سے نہیں جڑ پاتا۔',
    example: 'Beta-lactamases وہ انزائم ہیں جو penicillins اور cephalosporins میں موجود مشترکہ beta-lactam ring کو hydrolyse کر کے توڑ دیتے ہیں۔',
    deeper: 'انزائمز کی کلاسیں اِس میں فرق رکھتی ہیں کہ وہ کون سی ادویات غیر مؤثر بناتی ہیں۔ Inhibitors کے ساتھ ملنے والی ادویات بعض انزائمز کے خلاف activity واپس لا سکتی ہیں، سب کے خلاف نہیں، اس لیے کسی نتیجے کی تشریح میں انزائم کی کلاس اہم ہے۔',
  },
  'target-modification': {
    label: 'ہدف بدل لینا',
    term: 'Target alteration or replacement (ہدف کا بدل جانا یا متبادل ہدف)',
    plain: 'جرثومہ اپنے اُسی حصے کو بدل لیتا ہے جس پر دوا وار کرتی ہے، تو دوا وہاں فٹ ہی نہیں ہوتی۔',
    scientific: 'دوا کے اصلی ہدف میں میوٹیشن، یا کم affinity والا متبادل ہدف حاصل کر لینا، دوا کے جڑنے کو کم کر دیتا ہے، جبکہ خلیے کا بنیادی فریضہ قائم رہتا ہے۔',
    example: 'mecA جین PBP2a بناتا ہے، جو ایک penicillin-binding protein ہے اور زیادہ تر beta-lactams کے لیے اس کی affinity کم ہوتی ہے۔',
    deeper: 'چند نئے beta-lactams PBP2a سے جڑ بھی جاتے ہیں، اس لیے ہدف بدل جانے کا خود بخود مطلب یہ نہیں کہ اس کلاس کی ہر دوا ناکارہ ہو گئی۔ حساسیت فرض نہیں کی جاتی، اسے test کیا جاتا ہے۔',
  },
  mic: {
    label: 'کم سے کم مؤثر مقدار',
    term: 'Minimum inhibitory concentration (MIC)، کم از کم مانع ارتکاز',
    plain: 'دوا کی وہ سب سے کم مقدار جو ٹیسٹ ٹیوب میں جرثومے کی نظر آنے والی نشوونما روک دے۔',
    scientific: 'اینٹی مائیکروبل کا وہ کم سے کم ارتکاز جو مقررہ incubation کے بعد standardised inoculum کی نظر آنے والی نشوونما روک دے۔ یہ عدد کسی مخصوص organism اور drug کے جوڑے کے لیے رپورٹ کیا جاتا ہے۔',
    example: 'MIC کی قدریں mg/L میں دی جاتی ہیں، عام طور پر دو گنا سیریز (two-fold dilution series) سے، جیسے 0.5، 1، 2 اور 4 mg/L۔',
    deeper: 'MIC طریقے پر منحصر عدد ہے۔ جرثومہ، medium، inoculum کی مقدار، incubation کے حالات، اور کون سا interpretive standard استعمال ہوا، یہ سب عدد بدل سکتے ہیں۔',
  },
  breakpoint: {
    label: 'نتیجے کی طے شدہ کٹ آف',
    term: 'Clinical breakpoint (کلینیکل بریک پوائنٹ)',
    plain: 'وہ متفقہ کٹ آف جس کی بنیاد پر لیبارٹری کے نتیجے کو susceptible یا resistant کہہ دیا جاتا ہے۔',
    scientific: 'MIC یا zone-diameter کی وہ حد جسے کوئی standards body طے کرتی ہے، اور جس سے اوپر organism اور drug کا جوڑا ایک مقررہ dosing scenario کے لیے resistant رپورٹ ہوتا ہے۔',
    example: 'بریک پوائنٹس organisms، agents اور standards bodies کے لحاظ سے مختلف ہوتے ہیں، اور ثبوت یا dosing بدلنے پر ان کی نظرِثانی ہوتی ہے۔',
    deeper: 'ایک breakpoint صرف اُسی species، drug اور method کے لیے لاگو ہوتی ہے جس کے لیے اسے بنایا گیا تھا۔ یہ کوئی universal حیاتیاتی مستقل عدد نہیں۔',
  },
  'evidence-layers': {
    label: 'جین ملنا، جین چلنا، اور واقعی مزاحم ہونا',
    term: 'Genotype، expression اور phenotype',
    plain: 'جین کا ملنا، جین کا سوئچ آن ہو کر فعال ہونا، اور جرثومے کا واقعی دوا کے خلاف ٹھہر جانا، تین الگ الگ باتیں ہیں جو ہمیشہ ایک دوسرے سے میل نہیں کھاتیں۔',
    scientific: 'Genotype (کسی determinant کی detection)، expression (اُس determinant کے transcript یا protein بننا)، اور phenotype (لیبارٹری میں ناپی گئی حساسیت) تین الگ شواہد کی پرتیں ہیں۔',
    example: 'مالیکیولر ٹیسٹ ایسا مزاحمت جین دکھا سکتا ہے جو خاموش ہے، کم expressed ہوتا ہے، یا ایسے organism میں موجود ہے جس میں اس سے MIC نہیں بڑھتا۔',
    deeper: 'پرتوں میں اختلاف توقع کے مطابق ہے اور معلومات دیتا ہے۔ یہ کسی حتمی نتیجے کی بجائے مزید جانچ کی طرف اشارہ کرتا ہے۔',
  },
  'gene-transfer': {
    label: 'جراثیم کا آپس میں ہدایت نامہ بانٹنا',
    term: 'Horizontal gene transfer (جین کی افقی منتقلی)',
    plain: 'جراثیم اپنی مزاحمت کی ہدایتوں کی کاپیاں دوسرے جراثیم کو دے دیتے ہیں، چاہے وہ بالکل مختلف قسم کے ہی کیوں نہ ہوں۔',
    scientific: 'transformation، transduction یا conjugation کے ذریعے جانداروں کے درمیان جینیاتی مواد کا ادھر اُدھر جانا، جو اکثر plasmids اور دیگر mobile elements کے توسط سے ہوتا ہے۔',
    example: 'بہت سے beta-lactamase جین plasmids پر سوار ہوتے ہیں جو Enterobacterales کے مختلف ارکان کے درمیان منتقل ہو سکتے ہیں۔',
    deeper: 'ایک جیسا جین ملنا مشترکہ جینیاتی ذخیرہ بتاتا ہے۔ یہ بذاتِ خود اس بات کا ثبوت نہیں کہ مخصوص افراد، فارموں یا ہسپتالوں کے درمیان منتقلی کا کوئی واقعہ پیش آیا۔',
  },
  plasmid: {
    label: 'سفر کرتا ہوا ڈی این اے کا حلقہ',
    term: 'Plasmid (پلازمڈ)',
    plain: 'ڈی این اے کا چھوٹا حلقہ جو جراثیم کے درمیان آسانی سے ادھر اُدھر جاتا رہتا ہے اور اکثر ایک ساتھ کئی مزاحمت جین رکھتا ہے۔',
    scientific: 'chromosome کے باہر موجود، عام طور پر گول (circular)، خود نقل بنانے والا DNA عنصر جو اکثر اضافی افعال رکھتا ہے، جن میں antimicrobial resistance determinants بھی شامل ہیں۔',
    example: 'ایک ہی plasmid پر beta-lactam، aminoglycoside اور sulfonamide کی مزاحمت کے جین ساتھ ساتھ ہو سکتے ہیں۔',
    deeper: 'Plasmid کی host range، copy number اور stability اس بات پر اثر انداز ہوتی ہیں کہ جین کتنی آسانی سے پھیلتا ہے اور کتنی شدت سے expressed ہوتا ہے۔',
  },
  'one-health': {
    label: 'انسان، جانور اور ماحول مل کر',
    term: 'One Health (وان ہیلتھ)',
    plain: 'انسانی صحت، جانوروں کی صحت اور ماحول کو ایک دوسرے سے جڑی ہوئی ایک ہی تصویر کی طرح دیکھنا۔',
    scientific: 'ایک مربوط ڈھانچہ جو جراثیم کش ادویات کی مزاحمت (AMR) کے ابھرنے اور پھیلنے کا تجزیہ کرتے وقت انسانی، جانوروں، پودوں اور ماحول کی صحت کو باہم جڑا ہوا مانتا ہے۔',
    example: 'ایک ہی علاقے میں clinical isolates، مویشیوں اور wastewater میں ایک ہی مزاحمت جین خاندان مل سکتا ہے۔',
    deeper: 'مختلف شعبوں میں ایک جیسی detections جڑے ہوئے resistome کی بات کرتی ہیں۔ یہ منتقلی کی سمت، راستہ یا وقت طے نہیں کرتیں۔',
  },
  aware: {
    label: 'احتیاط سے استعمال کے گروہ',
    term: 'WHO AWaRe classification',
    plain: 'WHO کی ایسی درجہ بندی جو اینٹی بائیوٹکس کو اِس لحاظ سے ترتیب دیتی ہے کہ انہیں کتنی احتیاط سے استعمال کرنا چاہیے۔',
    scientific: 'WHO AWaRe classification اینٹی بائیوٹکس کو Access، Watch اور Reserve گروہوں میں تقسیم کرتی ہے، تاکہ مناسب استعمال اور قومی stewardship پالیسی کو معاونت ملے۔',
    example: 'بہت سے عام انفیکشنز میں پہلی پسند Access گروہ کی ادویات ہوتی ہیں؛ Reserve گروہ کی ادویات تصدیق شدہ multidrug-resistant انفیکشنز کے لیے سنبھال کر رکھی جاتی ہیں۔',
    deeper: 'یہ گروہ استعمال کی ترجیح بتاتا ہے، کسی انفرادی مریض کے لیے indication نہیں۔ موجودہ WHO فہرست اور قابلِ اعتماد مقامی رہنما اصول مقدم رہتے ہیں۔',
  },
  esbl: {
    label: 'چوڑے دائرے والی دوا توڑنے والے انزائم',
    term: 'Extended-spectrum beta-lactamase (ESBL)',
    plain: 'ایسے انزائم جو عام طور پر دی جانے والی penicillin خاندان کی کئی اینٹی بائیوٹکس کو بے اثر کر دیتے ہیں۔',
    scientific: 'ESBLs oxyimino-cephalosporins اور عام طور پر penicillins کو hydrolyse کرتے ہیں، مگر cephamycins یا carbapenems کو نہیں، اور in vitro میں زیادہ تر clavulanate سے رک جاتے ہیں۔',
    example: 'CTX-M قسم کے انزائم Escherichia coli اور Klebsiella pneumoniae میں عام ہیں۔',
    deeper: 'ESBL بننا لیبارٹری میں تعریف شدہ phenotype ہے۔ ESBL جین کا ملنا phenotype کی تصدیق نہیں کرتا، اور اس سے carbapenems کے خلاف activity کے بارے میں کچھ نہیں بتاتا۔',
  },
  surveillance: {
    label: 'وقت کے ساتھ رجحان پر نظر',
    term: 'AMR surveillance (مزاحمت کی نگرانی)',
    plain: 'نتائج کو مسلسل اور منظم طریقے سے اکٹھا کرنا، تاکہ وقت کے ساتھ رجحان نظر آنے لگے۔',
    scientific: 'مزاحمت اور اینٹی مائیکروبل استعمال کے ڈیٹا کا مسلسل، طریقے کے اعتبار سے معیاری شدہ (method-standardised) جمع کرنا، تجزیہ اور تشریح، اور اُس کا feedback ان تک پہنچانا جو اس پر عمل کر سکتے ہیں۔',
    example: 'ملکی پروگرام organism اور drug کے جوڑے test method اور sampling frame کے ساتھ رپورٹ کرتے ہیں۔',
    deeper: 'قابلِ موازنہ ڈیٹا harmonised طریقوں، denominators اور metadata پر منحصر ہوتا ہے۔ تعلیمی indices ناپی گئی prevalence نہیں ہوتیں۔',
  },
  resistome: {
    label: 'مزاحمت والے جینز کا پورا سیٹ',
    term: 'Resistome (رزسٹوم)',
    plain: 'کسی نمونے، جرثومے یا ماحول میں ملنے والے تمام مزاحمت جینز کا پورا مجموعہ۔',
    scientific: 'کسی genome، microbial community یا ماحول میں موجود antimicrobial resistance determinants، ان کے precursors، اور ساتھ جڑے mobile genetic elements کا مجموعہ۔',
    example: 'ایک wastewater sample کی sequencing سے بیک وقت درجنوں مزاحمت جین خاندان سامنے آ سکتے ہیں۔',
    deeper: 'Resistome پروفائل نمونے میں موجود DNA کی بات کرتے ہیں۔ Relative abundance extraction کے طریقے، sequencing depth اور منتخب database سے بدل سکتی ہے۔',
  },
  'susceptibility-testing': {
    label: 'لیبارٹری میں دوا کی جانچ',
    term: 'Antimicrobial susceptibility testing (AST)',
    plain: 'لیبارٹری کی وہ جانچیں جو بتاتی ہیں کہ کوئی خاص دوا کسی خاص جرثومے کے خلاف اثر کرتی ہے یا نہیں۔',
    scientific: 'معیاری phenotypic طریقے (broth dilution، gradient diffusion یا disc diffusion) جو کنٹرول شدہ حالات میں کسی مخصوص isolate کی نشوونما رکنے کی پیمائش کرتے ہیں۔',
    example: 'لیبارٹری کسی ایک دوا کے لیے isolate کو رپورٹ کرتے وقت یہ الفاظ استعمال کرتی ہے: susceptible، susceptible with increased exposure، یا resistant۔',
    deeper: 'یہ نتیجہ اُسی isolate، اُسی دوا، اُسی method اور اُسی dosing کے سیاق کے لیے ہے۔ اسے دوسرے مریضوں، دوسرے جرثوموں یا دوسرے مقامات پر عام نہیں کیا جا سکتا۔',
  },
}
