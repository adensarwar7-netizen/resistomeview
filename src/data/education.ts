import type { GuideSection, SimulatedMicResult } from '../types'

export const guideSections: GuideSection[] = [
  {
    id: 'what-is-amr',
    en: {
      title: 'What is antimicrobial resistance?',
      intro: 'Antimicrobial resistance (AMR) occurs when bacteria, viruses, fungi, and some parasites change so that medicines no longer work as effectively against them.',
      points: [
        'AMR is a property of microorganisms, not of the person or animal being treated.',
        'Resistance can arise through genetic change or the acquisition of resistance determinants.',
        'An infection with a resistant microorganism can be harder to treat and may require different clinical decisions.',
      ],
    },
    ur: {
      title: 'جراثیم ضد ادویات کی مزاحمت کیا ہے؟',
      intro: 'جراثیم ضد ادویات کی مزاحمت (AMR) اس وقت پیدا ہوتی ہے جب جراثیم، وائرس، فنجی اور بعض طفیلی دافعوں میں تبدیلی آجاتی ہے اور ان سے علاج کے لیے استعمال ہونے والی ادویات پہلے کی طرح مؤثر نہیں رہتیں۔',
      points: [
        'مزاحمت جراثیم، وائرس، فنجی اور بعض طفیلی دافعوں کی خاصیت ہے؛ مریض یا جانور کی خاصیت نہیں۔',
        'مزاحمت جینیاتی تبدیلی یا مزاحمت پیدا کرنے والے عوامل کے حصول سے پیدا ہو سکتی ہے۔',
        'مزاحم علیلاتی عامل کی وجہ سے ہونے والی بیماری کا علاج مشکل ہو سکتا ہے اور طبی فیصلوں میں تبدیلی ضروری ہو سکتی ہے۔',
      ],
    },
  },
  {
    id: 'why-amr-matters',
    en: {
      title: 'Why does AMR matter?',
      intro: 'AMR threatens the effectiveness of modern medicine and affects people, animals, food systems, and ecosystems.',
      points: [
        'Resistant infections can lead to longer illness, more complications, and higher costs.',
        'Surgery, cancer care, transplantation, and intensive care rely on effective antimicrobials.',
        'Surveillance and stewardship are shared responsibilities across sectors and borders.',
      ],
    },
    ur: {
      title: 'جراثیم ضد ادویات کی مزاحمت اہم کیوں ہے؟',
      intro: 'AMR جدید طب کی ادویات کی کارآمدی کو خطرے میں ڈالتی ہے اور انسانوں، جانوروں، غذائی نظام اور ماحولیاتی نظاموں کو متاثر کرتی ہے۔',
      points: [
        'مزاحم انفیکشن کی وجہ سے بیماری طویل ہو سکتی ہے، پیچیدگیاں بڑھ سکتی ہیں اور اخراجات زیادہ ہو سکتے ہیں۔',
        'سرجری، کینسر کا علاج، اعضاء کی پیوندکاری اور انتہائی نگہداری مؤثر جراثیم کش ادویات پر منحصر ہیں۔',
        'نگرانی اور ذمہ دار استعمال تمام شعبوں اور ملکوں کی مشترکہ ذمہ داری ہیں۔',
      ],
    },
  },
  {
    id: 'what-is-one-health',
    en: {
      title: 'What is One Health?',
      intro: 'One Health is an integrated approach that recognizes the close connections among human, animal, and environmental health.',
      points: [
        'People, animals, food, and ecosystems exchange microorganisms and environmental pressures.',
        'Shared surveillance can reveal patterns that a single sector might miss.',
        'A connection is a reason to investigate, not automatic proof of transmission.',
      ],
    },
    ur: {
      title: 'وان ہیلتھ کیا ہے؟',
      intro: 'وان ہیلتھ ایک مربوط نقطہ نظر ہے جو انسان، جانور اور ماحول کی صحت کے درمیان گہرے تعلق کو تسلیم کرتا ہے۔',
      points: [
        'انسان، جانور، غذائی نظام اور ماحولیاتی نظام آپس میں جراثیم اور ماحولیاتی دباؤ کا تبادلہ کرتے ہیں۔',
        'مشترک نگرانی ایسے رجحانات دکھا سکتی ہے جو ایک شعبے سے نظر چھوٹ سکتے ہیں۔',
        'کسی تعلق کو تحقیق کی وجہ سمجھا جائے، لیکن اسے فوراً جراثیم یا مزاحمت کے منتقل ہونے کا ثبوت نہ سمجھا جائے۔',
      ],
    },
  },
  {
    id: 'why-stewardship',
    en: {
      title: 'Why is antibiotic stewardship important?',
      intro: 'Antibiotic stewardship helps preserve the effectiveness of antimicrobials by improving how they are used.',
      points: [
        'Use antibiotics only when indicated, with the right agent, dose, route, and duration.',
        'Diagnostics help distinguish infections that need treatment from those that do not.',
        'Reviewing prescribing and susceptibility data supports better decisions over time.',
      ],
    },
    ur: {
      title: 'اینٹی بائیوٹکس کا ذمہ دارانہ استعمال اہم کیوں ہے؟',
      intro: 'اینٹی بائیوٹکس اسٹیورڈشپ ادویات کی کارآمدگی کو بچانے میں مدد دیتا ہے، کیونکہ اس میں ان کے استعمال کو بہتر بنایا جاتا ہے۔',
      points: [
        'اینٹی بائیوٹکس صرف ضرورت پر، درست دوا، مقدار، طریقہ اور مدت کے ساتھ استعمال کیے جائیں۔',
        'تشخیصی ٹیسٹ یہ سمجھنے میں مدد دیتے ہیں کہ کس انفیکشن کو علاج کی ضرورت ہے۔',
        'نسخوں اور ضد ادویات حساسیت کے ڈیٹا کا جائزہ لینے سے وقت کے ساتھ بہتر فیصلے ممکن ہوتے ہیں۔',
      ],
    },
  },
  {
    id: 'responsible-use',
    en: {
      title: 'How can responsible antimicrobial use help?',
      intro: 'Responsible use reduces avoidable selection pressure while helping patients and animals receive appropriate care.',
      points: [
        'Follow qualified healthcare or veterinary advice; do not share or save leftover antibiotics.',
        'Vaccination, hygiene, sanitation, and infection prevention reduce the need for treatment.',
        'Use surveillance findings to guide education and stewardship, not to make unsupported clinical claims.',
      ],
    },
    ur: {
      title: 'ادویات کا ذمہ دارانہ استعمال کیسے مدد کر سکتا ہے؟',
      intro: 'ادویات کا ذمہ دارانہ استعمال غیر ضروری انتخاباتی دباؤ کم کرتا ہے اور مریضوں اور جانوروں کو مناسب علاج دکھانے میں مدد دیتا ہے۔',
      points: [
        'اہل ڈاکٹر یا ویٹرنری ڈاکٹر کی مشورے پر عمل کریں؛ اینٹی بائیوٹکس بانٹیں یا بچی ہوئی ادویات محفوظ نہ کریں۔',
        'ویکسینیشن، حفظانِ صحت، صفائی اور انفیکشن سے بچاؤ علاج کی ضرورت کم کرتے ہیں۔',
        'نگرانی کے نتائج تعلیم اور بہتر استعمال کے لیے استعمال کریں، غیر مستند طبی دعووں کے لیے نہیں۔',
      ],
    },
  },
]

export const simulatedMicResults: SimulatedMicResult[] = [
  {
    id: 'access',
    agent: 'Simulated Agent A',
    category: 'Access',
    mic: 0.5,
    illustrativeBreakpoint: 2,
    interpretation: 'The simulated MIC is below the illustrative breakpoint. In a real laboratory, the organism–agent combination and an applicable standard determine interpretation. AWaRe category does not determine a breakpoint or phenotype.',
  },
  {
    id: 'watch',
    agent: 'Simulated Agent W',
    category: 'Watch',
    mic: 16,
    illustrativeBreakpoint: 8,
    interpretation: 'The simulated MIC is above the illustrative breakpoint. This educational comparison does not describe a real isolate or a clinical recommendation. AWaRe category does not determine a breakpoint or phenotype.',
  },
]

export const micScale = [0.25, 0.5, 1, 2, 4, 8, 16, 32]

export const awareCategories = [
  {
    id: 'access',
    name: 'Access',
    color: '#138A83',
    description: 'Antibiotics intended as first- or second-choice options for common infections, with a relatively favorable resistance and safety profile.',
    principle: 'Use when clinically indicated and supported by local guidance; “Access” does not mean appropriate for every infection.',
  },
  {
    id: 'watch',
    name: 'Watch',
    color: '#D69B36',
    description: 'Antibiotics with a higher potential for selection of resistance, broader use concerns, or greater toxicity considerations.',
    principle: 'Use selectively and review the indication, spectrum, cultures, and duration.',
  },
  {
    id: 'reserve',
    name: 'Reserve',
    color: '#C94C4C',
    description: 'Antibiotics intended as last-resort options for selected situations when alternatives are unsuitable.',
    principle: 'Protect effectiveness through expert oversight, diagnostic support, and careful stewardship.',
  },
]

export const terminology = [
  {
    term: 'Susceptibility',
    definition: 'A laboratory interpretation indicating that an antimicrobial is likely to inhibit a microorganism at an achievable concentration, using an applicable standard.',
  },
  {
    term: 'Resistance',
    definition: 'A laboratory interpretation indicating that an antimicrobial is unlikely to inhibit a microorganism at an achievable concentration, using an applicable standard.',
  },
  {
    term: 'Susceptible, increased exposure (I)',
    definition: 'EUCAST terminology indicating that susceptibility depends on achieving sufficient exposure, such as through an appropriate regimen. It is not simply a synonym for CLSI “intermediate.”',
  },
  {
    term: 'MIC',
    definition: 'Minimum inhibitory concentration: the lowest tested antimicrobial concentration that prevents visible microbial growth under defined laboratory conditions.',
  },
  {
    term: 'Breakpoint',
    definition: 'An interpretive threshold used to categorize an MIC for a specific organism–antimicrobial combination. Breakpoints depend on the applicable standard and clinical context.',
  },
]
