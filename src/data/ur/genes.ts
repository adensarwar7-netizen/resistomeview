import type { Gene } from '../../types'

/** Fields an Urdu overlay may supply for a gene record. */
export type GeneUrdu = Partial<Pick<Gene, 'family' | 'category' | 'function' | 'mechanismSummary' | 'oneHealth' | 'interpretationNote' | 'antimicrobialClasses' | 'limitations'>>

/**
 * Urdu overlay for the gene library. `id`, `name`, `classification`, `referenceIds` and the
 * evidence colour stay in the English records; only the prose is translated here, so a gene can
 * never be renamed in one language and not the other. Gene symbols, Latin organism names,
 * abbreviations and β-lactam notation are left in their international form inside the Urdu
 * sentence, and the English term is kept in brackets on first use where Pakistani labs use it.
 */
export const geneUr: Record<string, GeneUrdu> = {
  'bla-ctx-m': {
    family: 'کلاس A β-lactamase',
    category: 'انزائم کے ذریعے دوا کو بے اثر کرنا (enzymatic inactivation)',
    function: 'یہ جین Ambler class A کے extended-spectrum β-lactamase خاندان والے انزائمز کو کوڈ کرتا ہے۔ اس خاندان کے ارکان penicillins اور extended-spectrum cephalosporins کی کئی اقسام کو توڑ سکتے ہیں (hydrolyze)۔',
    mechanismSummary: 'یہ انزائم β-lactam ring کھول دیتا ہے، جس سے اینٹی بائیوٹک کا اپنے cell-wall والے ہدف سے جڑ کر اسے روکنے کی صلاحیت کم ہو جاتی ہے۔',
    antimicrobialClasses: ['ایکسٹینڈڈ اسپیکٹرم سفالوسپورنز (Extended-spectrum cephalosporins)', 'پینسلنز (Penicillins)'],
    oneHealth: 'CTX-M قسم کے جینز طبی لحاظ سے اہم Enterobacterales میں پائے جاتے ہیں، اور جانوروں و ماحول کے بیکٹیریل کمیونٹیز میں بھی رپورٹ کیے گئے ہیں۔ مختلف شعبوں (compartments) میں ان کا ملنا باہمی اشتراک سے تحقیق کا تقاضا ہے، کسی مخصوص منتقلی کے راستے کا ثبوت نہیں۔',
    interpretationNote: 'blaCTX-M کا ملنا ایک resistance determinant کی موجودگی کی تائید کرتا ہے۔ حاصل ہونے والے phenotype کو سمجھنے کے لیے variant، جین کا اظہار (expression)، جینیاتی سیاق (genetic context)، میزبان جاندار (host organism) اور حساسیت کی جانچ (susceptibility testing) ضروری ہیں۔',
    limitations: ['خاندان (family) کی سطح پر ملنا درست substrate profile یا کلینیکل حساسیت متعین نہیں کرتا۔'],
  },
  'bla-tem': {
    family: 'کلاس A β-lactamase',
    category: 'انزائم کے ذریعے دوا کو بے اثر کرنا (enzymatic inactivation)',
    function: 'یہ جین class A β-lactamase کے خاندان والے انزائمز کو کوڈ کرتا ہے۔ TEM کے انفرادی variants مختلف β-lactam substrates کو توڑ سکتے ہیں؛ کچھ ESBL ہیں، اور inhibitors کے سامنے حساسیت variant پر منحصر رہتی ہے۔',
    mechanismSummary: 'β-lactam کا hydrolysis penicillin-binding proteins کو مؤثر طریقے سے روکنے میں رکاوٹ ڈالتا ہے۔ variant کے مطابق یہ سرگرمی مزاحمت کے طیف (profile) کو وسیع یا محدود کر سکتی ہے۔',
    antimicrobialClasses: ['پینسلنز (Penicillins)'],
    oneHealth: 'TEM variants انسانی، جانوری اور ماحولیاتی مائیکرو بائیولوجی کے ڈیٹا سیٹس میں پائے جاتے ہیں۔ تشریح organism اور variant کے حساب سے ہی رکھنی چاہیے۔',
    interpretationNote: 'صرف TEM کا خاندانی نام نہ تو ESBL سرگرمی ثابت کرتا ہے، نہ کسی مخصوص inhibitor کے جواب کی، نہ مکمل مزاحمت کے طیف کی۔ sequence variant اور ناپی گئی حساسیت (measured susceptibility) سیاق سمجھنے کے لیے بنیادی حیثیت رکھتے ہیں۔',
    limitations: ['ہر blaTEM variant ESBL نہیں ہوتا، اور β-lactamase inhibitors کے خلاف سرگرمی variant کے ساتھ بدلتی ہے۔'],
  },
  'bla-shv': {
    family: 'کلاس A β-lactamase',
    category: 'انزائم کے ذریعے دوا کو بے اثر کرنا (enzymatic inactivation)',
    function: 'یہ جین class A β-lactamase کے خاندان والے انزائمز کو کوڈ کرتا ہے، جو کئی بیکٹیریل اقسام میں پائے جاتے ہیں۔ SHV کے خاص variants cephalosporins کے خلاف extended-spectrum سرگرمی رکھتے ہیں۔',
    mechanismSummary: 'انزائم کی مدد سے hydrolysis اینٹی بائیوٹک کو اس سے پہلے بے اثر کر دیتا ہے کہ وہ cell-wall کی تیاری کے اہداف سے بھرپور طریقے سے جڑ سکے۔',
    antimicrobialClasses: ['پینسلنز (Penicillins)', 'ایکسٹینڈڈ اسپیکٹرم سفالوسپورنز (Extended-spectrum cephalosporins)'],
    oneHealth: 'SHV خاندان کے determinants یہ واضح کر دیتے ہیں کہ جین کی سطح پر نگرانی کو organism، variant اور مقامی حساسیت کے اعداد و شمار سے جوڑنا کیوں لازم ہے۔',
    interpretationNote: 'جین کا ملنا ایک مالیکیولر نتیجہ ہے، بذاتِ خود کلینیکل مزاحمت کا فیصلہ نہیں۔ ہر SHV خاندانی انزائم ESBL نہیں ہوتا؛ variant کی نشاندہی اور phenotype کی تصدیق اپنی اہمیت برقرار رکھتی ہیں۔',
    limitations: ['cephalosporins کے خلاف دی گئی سرگرمی صرف متعلقہ SHV variants پر لاگو ہوتی ہے۔'],
  },
  meca: {
    family: 'mecA / PBP2a',
    category: 'ہدف بدل جانا (target alteration)',
    function: 'یہ جین penicillin-binding protein 2a (PBP2a) بناتا ہے، جو cell-wall کی تیاری کا متبادل انزائم ہے اور بہت سے β-lactam اینٹی بائیوٹکس سے کم جڑتا ہے (low affinity)۔',
    mechanismSummary: 'جب معمول کے penicillin-binding proteins رک جائیں تو PBP2a cell-wall کی تیاری جاری رکھ سکتا ہے۔ یہ اثر اینٹی مائیکروبل اور سیاق و سباق پر منحصر رہتا ہے؛ بعض anti-MRSA cephalosporins PBP2a سے جڑ سکتے ہیں۔',
    antimicrobialClasses: ['β-lactams (agent-dependent، یعنی نتیجہ ہر دوا کے لیے الگ)'],
    oneHealth: 'mecA کی اہمیت خاص طور پر staphylococci کی نگرانی میں ہے، چاہے کلینیکل، جانوروں یا ماحولیاتی سیاق ہو۔ اس کی حقیقی معنویت میزبان بیکٹیریا اور genomic سیاق پر منحصر ہے۔',
    interpretationNote: 'staphylococci میں mecA کا ملنا methicillin مزاحمت سے مضبوطی سے جڑا ہوا ہے، لیکن species کی نشاندہی، جین کا سیاق اور تصدیق شدہ phenotype جانچ تشریح کا حصہ بنے رہتے ہیں۔ ceftaroline اور ceftobiprole جیسے PBP2a سے جڑنے والے ادویات کئی MRSA strains پر مؤثر ہیں، مگر ان کے خلاف مزاحمت بھی پائی جاتی ہے؛ حساسیت کا اندازہ mecA کی حالت سے نہیں لگانا چاہیے، اسے جانچ سے یقینی بنانا چاہیے۔',
    limitations: ['PBP2a ہر β-lactam کو ایک جیسا غیر مؤثر نہیں بناتا؛ آزمائی گئی دوا اور بیکٹیریا دونوں اہم ہیں۔'],
  },
  vana: {
    family: 'VanA لائگیز (VanA ligase)',
    category: 'ہدف بدل جانا (target alteration)',
    function: 'یہ جین VanA ligase بناتا ہے، جو کئی انزائمز پر مشتمل glycopeptide-resistance راستے (pathway) کا حصہ ہے۔ VanA بدلے ہوئے precursors استعمال کرتا ہے؛ VanH کی طرف سے D-lactate آتا ہے اور VanX D-Ala-D-Ala precursors ہٹا دیتا ہے۔',
    mechanismSummary: 'VanA کی ہدایت پر cell-wall کے precursor کے سراں D-Ala-D-Lac والی بنتی ہیں، جس سے vancomycin کا جڑنا کم ہو جاتا ہے، مگر peptidoglycan کی تعمیر کا سلسلہ جاری رہتا ہے۔ یہ انزائم خود موجودہ سراں نہیں بدلتا۔',
    antimicrobialClasses: ['وانکومائسین (Vancomycin)', 'ٹیکوپلانین (Teicoplanin)'],
    oneHealth: 'Vancomycin مزاحمت کے determinants طبی اور زرعی نگرانی دونوں میں اہم ہیں۔ ان کے ملنے کی تشریح میزبان organism اور وسیع genomic سیاق کے اندر رکھنی چاہیے۔',
    interpretationNote: 'enterococci یا staphylococci میں vanA کا ملنا انتہائی اہم (high-priority) marker ہے، لیکن مکمل تشریح کے لیے ضمیمہ جینز (accessory genes)، اظہار (expression)، species اور phenotype کی تصدیق درکار ہوتی ہے۔',
    limitations: ['VanA ایک پورے راستے کا ایک جزو ہے؛ صرف vanA کا ملنا اس راستے کے اظہار یا phenotype کی تفصیل بیان نہیں کرتا۔'],
  },
  teta: {
    family: 'TetA ایفلکس پمپ (TetA efflux pump)',
    category: 'فعال ایفلکس (active efflux)',
    function: 'یہ جین major facilitator superfamily سے تعلق رکھنے والا tetracycline efflux transporter بناتا ہے۔ مخصوص tetracyclines کے خلاف اس کا اثر variants کے درمیان بدل سکتا ہے۔',
    mechanismSummary: 'TetA اینٹی بائیوٹک کو cytoplasmic membrane کے پار باہر نکال دیتا ہے، جس سے خلیے کے اندر tetracycline جمع ہونا کم رہ جاتا ہے۔',
    antimicrobialClasses: ['ٹيٹراسائکلنز (Tetracyclines)'],
    oneHealth: 'tetA خاندان کے جینز کلینیکل، زرعی اور ماحولیاتی isolates میں ملتے ہیں۔ ان کا پھیلاؤ اینٹی بائیوٹک کے استعمال اور بیکٹیریا میں جینز کے تبادلے سے متاثر رہتا ہے۔',
    interpretationNote: 'tetracycline مزاحمت کے مختلف جینز مختلف میکانزم استعمال کرتے ہیں۔ tetA کو ribosomal-protection والے جینز کے بدل (interchangeable) نہیں سمجھنا چاہیے، اور نہ ہی یہ ہر tetracycline پر یکساں مؤثر ہوتا ہے۔',
    limitations: ['substrate کا طیف اور مزاحمت میں حصہ variant اور strain کے پس منظر کے ساتھ بدل سکتے ہیں۔'],
  },
  sul1: {
    family: 'Sulfonamide مزاحم DHPS (sulfonamide-resistant DHPS)',
    category: 'راستے کا متبادل (pathway bypass / replacement)',
    function: 'یہ جین dihydropteroate synthase (DHPS) کا ایسا variant کوڈ کرتا ہے جو sulfonamides سے غیر حساس رہتا ہے۔ DHPS بیکٹیریا میں folate کی تیاری کا انزائم ہے۔',
    mechanismSummary: 'متبادل انزائم sulfonamides سے کم مؤثر طریقے سے رکتا ہے، اس لیے folate کی تیاری جاری رہتی ہے۔ بعض درجہ بندیوں میں اسے target replacement بھی کہا جاتا ہے۔',
    antimicrobialClasses: ['سلفونامائڈز (Sulfonamides)'],
    oneHealth: 'sul1 ناپاک پانی (wastewater) اور زرعی AMR نگرانی میں کثرت سے ناپا جاتا ہے۔ یہ مالیکیولر سگنل مختلف میزبانوں کے DNA سے آ سکتا ہے؛ یہ بذاتِ خود زندہ رہنے کی صلاحیت (viability)، جین کی منتقل ہونے کی صلاحیت (mobility)، نمائش، کلینیکل خطرے یا منتقلی کی سمت ثابت نہیں کرتا۔',
    interpretationNote: 'sul1 کا سگنل ایک resistance determinant کی نشاندہی ہے۔ abundance، host attribution، expression اور phenotype الگ الگ سوالات کے جواب دیتے ہیں۔',
    limitations: ['ملنا ماخذ organism، جین کی mobility، راستے کا اظہار یا phenotypic مزاحمت ثابت نہیں کرتا۔'],
  },
  acrb: {
    family: 'RND ایفلکس پمپ (RND efflux pump)',
    category: 'فعال ایفلکس (active efflux)',
    function: 'یہ جین بہت سے Gram-negative بیکٹیریا میں AcrAB-TolC resistance-nodulation-division ایفلکس نظام کا transporter والا حصہ بناتا ہے۔ یہ عام طور پر chromosome پر موجود، اور اکثر فطری (intrinsic) نظام ہوتا ہے۔',
    mechanismSummary: 'AcrB، proton-motive-force پر چلنے والے تین حصوں کے نظام (tripartite system) کے ذریعے ساخت کے لحاظ سے بے تعلق کئی مرکبات کو باہر نکالتا ہے۔ regulation بدلنے سے، کبھی کبھار حاصل شدہ (acquired) regulatory تبدیلیوں کی وجہ سے، مزاحمت میں اس کا حصہ بڑھ سکتا ہے۔',
    antimicrobialClasses: ['اینٹی مائیکروبلز کی متعدد اقسام (multiple antimicrobial classes)'],
    oneHealth: 'وسیع substrate والا ایفلکس نظام intrinsic اور acquired مزاحمت کو آپس میں جوڑتا ہے، اور طبی، زرعی و ماحولیاتی لحاظ سے اہم بیکٹیریا میں پایا جاتا ہے۔',
    interpretationNote: 'ایفلکس کا کردار regulation، porin کے اظہار، substrate اور strain کے پس منظر کے ساتھ بدلتا رہتا ہے۔ صرف acrB کا ملنا اس کے اثر کی پیمائش نہیں کرتا اور acquired مزاحمت کو ثابت نہیں کرتا۔',
    limitations: ['ایک محفوظ (conserved) chromosomal جین intrinsic مزاحمت میں حصہ ڈال سکتا ہے، اس کا مطلب نئے determinant کا حاصل ہونا نہیں۔'],
  },
}
