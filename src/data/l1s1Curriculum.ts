export type M4Model =
  | { type: 'shadowing' }
  | {
      type: 'tap_words';
      target: string;
      items: { sentence: string; answers: string[] }[];
    }
  | {
      type: 'fill_blank';
      items: { prompt: string; options: string[]; answer: string }[];
    }
  | { type: 'notebook_copy' }
  | {
      type: 'stress_terms';
      terms: { word: string; stress?: string; ipa?: string }[];
    }
  | {
      type: 'match_and_question';
      pairs: { en: string; ar: string }[];
      question: { q: string; options: string[]; answer: string };
    }
  | {
      type: 'question';
      question: { q: string; options: string[]; answer: string };
    };

export interface L1S1Card {
  id: string;
  cardIndex?: number;
  session: 1 | 2 | 3;
  module: 'OE' | 'GR' | 'WE' | 'LP' | 'RD' | 'LIT' | 'CIV' | 'SS' | 'TIC';
  ref: string;
  sentence?: string;
  arabic?: string;
  ipa?: string;
  meaning?: string;
  s1: string;
  s2?: string;
  p: string;
  m4?: M4Model;
  teacher?: string;
}

export interface L1S1Week {
  week: number;
  title: string;
  can_do: string[];
  cards: L1S1Card[];
}

export interface L1S1CurriculumData {
  level: string;
  semester: string;
  weeks: L1S1Week[];
}

import { l1s1WeekLessons } from './l1s1Adapter';

export const MODULE_NAMES: Record<string, { ar: string; en: string }> = {
  OE: { ar: 'التعبير الشفوي', en: 'Oral Expression' },
  GR: { ar: 'قواعد اللغة', en: 'Grammar' },
  WE: { ar: 'التعبير الكتابي', en: 'Written Expression' },
  LP: { ar: 'اللسانيات والصوتيات', en: 'Linguistics & Phonetics' },
  RD: { ar: 'القراءة وتحليل النصوص', en: 'Reading & Text Analysis' },
  LIT: { ar: 'دراسة النصوص الأدبية', en: 'Study of Literary Texts' },
  CIV: { ar: 'الحضارة', en: 'Civilisation' },
  SS: { ar: 'مهارات الدراسة', en: 'Study Skills' },
  TIC: { ar: 'تكنولوجيا الإعلام والاتصال', en: 'ICT & E-learning' }
};

function mapLessonCardsToL1S1Cards(sessionNum: 1 | 2 | 3, lessonIdx: number): L1S1Card[] {
  const lesson = l1s1WeekLessons[lessonIdx];
  if (!lesson) return [];

  const modCode =
    lesson.academicModule?.includes('Grammar') ? 'GR' :
    lesson.academicModule?.includes('Written') ? 'WE' :
    lesson.academicModule?.includes('Phonetics') || lesson.academicModule?.includes('Linguistics') ? 'LP' :
    lesson.academicModule?.includes('Reading') ? 'RD' :
    lesson.academicModule?.includes('Oral') ? 'OE' :
    lesson.academicModule?.includes('Study') ? 'SS' : 'GR';

  return lesson.items.map((card, cIdx) => ({
    id: card.id,
    cardIndex: cIdx + 1,
    session: sessionNum,
    module: modCode as any,
    ref: card.academicRef || `الحصة ${sessionNum} • بطاقة ${cIdx + 1}`,
    sentence: card.paragraph || card.en,
    arabic: card.ar,
    ipa: card.ipa,
    meaning: card.context,
    s1: card.introSentence ? `${card.introSentence}\n${card.paragraph || card.en}` : (card.paragraph || card.en),
    p: card.paragraph || card.en,
    teacher: card.context,
    m4: { type: 'shadowing' }
  }));
}

function buildWeeks(): L1S1Week[] {
  const weeks: L1S1Week[] = [];

  // Week 1 (Lessons 1, 2, 3)
  if (l1s1WeekLessons.length >= 1) {
    const w1Cards = [
      ...mapLessonCardsToL1S1Cards(1, 0),
      ...(l1s1WeekLessons.length >= 2 ? mapLessonCardsToL1S1Cards(2, 1) : []),
      ...(l1s1WeekLessons.length >= 3 ? mapLessonCardsToL1S1Cards(3, 2) : [])
    ];
    weeks.push({
      week: 1,
      title: 'الأسبوع 1: التأسيس الأكاديمي، بنية الجملة، ومدخل الصوتيات',
      can_do: [
        'تقديم النفس والتعرف على نظام LMD ومهارات الدراسة',
        'بناء الجملة الإنجليزية البسيطة والتمييز بين الجملة والعبارة',
        'التمييز بين علم الصوتيات وعلم الأصوات والتعرف على أعضاء النطق'
      ],
      cards: w1Cards
    });
  }

  // Week 2 (Lessons 4, 5, 6)
  if (l1s1WeekLessons.length >= 4) {
    const w2Cards = [
      ...mapLessonCardsToL1S1Cards(1, 3),
      ...(l1s1WeekLessons.length >= 5 ? mapLessonCardsToL1S1Cards(2, 4) : []),
      ...(l1s1WeekLessons.length >= 6 ? mapLessonCardsToL1S1Cards(3, 5) : [])
    ];
    weeks.push({
      week: 2,
      title: 'الأسبوع 2: أقسام الكلام، الأسماء والضمائر، والأصوات الساكنة',
      can_do: [
        'التمييز بين الأسماء والضمائر الفاعلية والمفعولية والملكية',
        'التعرف على أقسام الكلام الثمانية وتحديد وظائفها في الجملة',
        'نطق وتصنيف الأصوات الساكنة ومخارج الحروف وصفاتها'
      ],
      cards: w2Cards
    });
  }

  // Week 3 (Lessons 7, 8, 9)
  if (l1s1WeekLessons.length >= 7) {
    const w3Cards = [
      ...mapLessonCardsToL1S1Cards(1, 6),
      ...(l1s1WeekLessons.length >= 8 ? mapLessonCardsToL1S1Cards(2, 7) : []),
      ...(l1s1WeekLessons.length >= 9 ? mapLessonCardsToL1S1Cards(3, 8) : [])
    ];
    weeks.push({
      week: 3,
      title: 'الأسبوع 3: الصفات والظروف، المحادثة والتقديم، واستراتيجيات القراءة',
      can_do: [
        'استعمال الصفات والظروف وقاعدة اشتقاق -ly ومدخل إلى دي سوسير',
        'تقديم النفس والآخرين بطلاقة وتحديد الفكرة الرئيسية في الاستماع',
        'تطبيق استراتيجيات القراءة الأكاديمية: Skimming و Scanning'
      ],
      cards: w3Cards
    });
  }

  // Week 4 (Lesson 10)
  if (l1s1WeekLessons.length >= 10) {
    const w4Cards = [
      ...mapLessonCardsToL1S1Cards(1, 9)
    ];
    weeks.push({
      week: 4,
      title: 'الأسبوع 4: أدوات الكمية، حروف الجر، وعلاقات سوسير اللغوية',
      can_do: [
        'استعمال أدوات الكمية (many/much, some, few/little) بدقة',
        'توظيف حروف جر الزمان والمكان (on, at, under) في سياقات دقيقة',
        'استيعاب مفهوم سوسير حول العلاقات التتابعية والاختيارية'
      ],
      cards: w4Cards
    });
  }

  // Week 5 (Lessons 11, 12)
  if (l1s1WeekLessons.length >= 11) {
    const w5Cards = [
      ...mapLessonCardsToL1S1Cards(2, 10),
      ...(l1s1WeekLessons.length >= 12 ? mapLessonCardsToL1S1Cards(3, 11) : [])
    ];
    weeks.push({
      week: 5,
      title: 'الأسبوع 5: دوافع دراسة الإنجليزية، التعبير عن الرأي، واستراتيجيات القراءة المتقدمة',
      can_do: [
        'تقديم أسباب واضحة لاختيار دراسة الإنجليزية والتعبير عن الرأي بثقة',
        'تطبيق المعاينة الاستكشافية (Previewing) والتنبؤ بالمحتوى (Predicting)',
        'استخلاص وبناء الاستنتاجات المنطقية (Inferences) المدعومة بقرائن من النص'
      ],
      cards: w5Cards
    });
  }

  // Week 6 (Lessons 13, 14)
  if (l1s1WeekLessons.length >= 13) {
    const w6Cards = [
      ...mapLessonCardsToL1S1Cards(1, 12),
      ...(l1s1WeekLessons.length >= 14 ? mapLessonCardsToL1S1Cards(2, 13) : [])
    ];
    weeks.push({
      week: 6,
      title: 'الأسبوع 6: إدارة الوقت، المراسلات الأكاديمية، ومشكلات الجملة واللسانيات',
      can_do: [
        'تنظيم الوقت وتحديد الأولويات الأكاديمية ووضع خطة أسبوعية متوازنة',
        'كتابة ومراجعة بريد إلكتروني أكاديمي رسمي متكامل العناصر',
        'اكتشاف وتصحيح الجمل الناقصة (Fragments) والمتصلة بلا ربط (Run-ons)',
        'استيعاب الفرق بين اللسانيات التزامنية (Synchronic) والتعاقبية (Diachronic)'
      ],
      cards: w6Cards
    });
  }

  // Week 7 (Lesson 15)
  if (l1s1WeekLessons.length >= 15) {
    const w7Cards = [
      ...mapLessonCardsToL1S1Cards(1, 14)
    ];
    weeks.push({
      week: 7,
      title: 'الأسبوع 7: دمج الجمل، التنسيق والتبعية، وبنية الفقرة الأكاديمية',
      can_do: [
        'دمج الجمل باستخدام أدوات التنسيق (Coordination: and, but, or) وعلامات الترقيم الصحيحة',
        'ربط الجمل الرئيسية والتابعة بالتبعية (Subordination: because, although)',
        'تحديد وبناء جملة الموضوع (Topic Sentence) واستخراج الأفكار الداعمة في الفقرة الأكاديمية'
      ],
      cards: w7Cards
    });
  }

  // Week 8 (Lessons 21 & 22 — خاتمة النصف الأول: مراجعة شاملة 1 و2)
  if (l1s1WeekLessons.length >= 17) {
    const w8Cards = [
      ...mapLessonCardsToL1S1Cards(1, 15), // Lesson 21 (Session 1)
      ...mapLessonCardsToL1S1Cards(2, 16)  // Lesson 22 (Session 2)
    ];
    weeks.push({
      week: 8,
      title: 'الأسبوع 8: خاتمة النصف الأول — المراجعة الشاملة التراكمية (Grammar, Writing, Phonetics, Reading & Oral)',
      can_do: [
        'مراجعة وتثبيت أقسام الكلام الأربعة واكتمال الجملة ومعالجة الـ Fragments و Run-ons',
        'إتقان ربط الأفكار بالتنسيق والتبعية وصيد الأقسام الأربعة داخل الفقرة الأكاديمية',
        'مراجعة الأصوات المزدوجة (Diphthongs) والتمييز بين الأصوات المجهورة والمهموسة',
        'تطبيق القراءة السريعة (Skimming) والمسحية (Scanning) وتحديد جملة الموضوع والتعبير عن الرأي'
      ],
      cards: w8Cards
    });
  }

  return weeks;
}

/**
 * University L1/S1 Curriculum Data Store
 * Sourced directly from approved l1s1WeekLessons.
 */
export const l1s1CurriculumData: L1S1CurriculumData = {
  level: 'L1',
  semester: 'S1',
  weeks: buildWeeks()
};

// Helper to get cards grouped by session for a week
export function getWeekSessions(week?: L1S1Week) {
  if (!week || !week.cards || week.cards.length === 0) {
    return [
      { sessionNumber: 1, title: 'الحصة الأولى (Session 1)', duration: '30 دقيقة', cards: [] as L1S1Card[] },
      { sessionNumber: 2, title: 'الحصة الثانية (Session 2)', duration: '30 دقيقة', cards: [] as L1S1Card[] },
      { sessionNumber: 3, title: 'الحصة الثالثة (Session 3)', duration: '30 دقيقة', cards: [] as L1S1Card[] }
    ];
  }

  const s1Cards = week.cards.filter((c) => c.session === 1);
  const s2Cards = week.cards.filter((c) => c.session === 2);
  const s3Cards = week.cards.filter((c) => c.session === 3);

  return [
    { sessionNumber: 1, title: 'الحصة الأولى (Session 1)', duration: '30 دقيقة', cards: s1Cards },
    { sessionNumber: 2, title: 'الحصة الثانية (Session 2)', duration: '30 دقيقة', cards: s2Cards },
    { sessionNumber: 3, title: 'الحصة الثالثة (Session 3)', duration: '30 دقيقة', cards: s3Cards }
  ];
}
