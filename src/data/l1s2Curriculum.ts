import { l1s2WeekLessons } from './l1s2Adapter';
import { L1S1Card, L1S1Week, MODULE_NAMES } from './l1s1Curriculum';

export interface L1S2CurriculumData {
  level: 'L1';
  semester: 'S2';
  weeks: L1S1Week[];
}

function mapLessonCardsToL1S2Cards(sessionNum: 1 | 2 | 3, lessonIdx: number): L1S1Card[] {
  const lesson = l1s2WeekLessons[lessonIdx];
  if (!lesson) return [];

  const modCode =
    lesson.academicModule?.includes('Grammar') ? 'GR' :
    lesson.academicModule?.includes('Written') ? 'WE' :
    lesson.academicModule?.includes('Phonetics') || lesson.academicModule?.includes('Linguistics') ? 'LP' :
    lesson.academicModule?.includes('Reading') ? 'RD' :
    lesson.academicModule?.includes('Oral') || lesson.academicModule?.includes('Listening') ? 'OE' :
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

function buildS2Weeks(): L1S1Week[] {
  const weeks: L1S1Week[] = [];

  // Week 1 (Lessons 1, 2, 3)
  if (l1s2WeekLessons.length >= 1) {
    const w1Cards = [
      ...mapLessonCardsToL1S2Cards(1, 0), // Lesson 1: Grammar + Bloomfield
      ...(l1s2WeekLessons.length >= 2 ? mapLessonCardsToL1S2Cards(2, 1) : []), // Lesson 2: Paragraph
      ...(l1s2WeekLessons.length >= 3 ? mapLessonCardsToL1S2Cards(3, 2) : [])  // Lesson 3: Syllable & Stress
    ];
    weeks.push({
      week: 1,
      title: 'الأسبوع 1: انطلاقة S2 — الأفعال الناقصة، تنظيم الفقرة، والمقطع الصوتي والنبرة',
      can_do: [
        'التمييز بين الأفعال التامة والناقصة (do/be/have) والمضارع البسيط والمستمر',
        'استيعاب أجزاء الفقرة الأكاديمية الثلاثة (topic, supporting, concluding) وعلامات الترقيم',
        'تقطيع الكلمات إلى مقاطع صوتية (Syllables) وتحديد النبرة الصحيحة (Stress)'
      ],
      cards: w1Cards
    });
  }

  // Week 2 (Lessons 4, 5)
  if (l1s2WeekLessons.length >= 4) {
    const w2Cards = [
      ...mapLessonCardsToL1S2Cards(1, 3), // Lesson 4: Past Simple vs Present Perfect + Modals
      ...(l1s2WeekLessons.length >= 5 ? mapLessonCardsToL1S2Cards(2, 4) : [])  // Lesson 5: Listening for Purpose + Background
    ];
    weeks.push({
      week: 2,
      title: 'الأسبوع 2: الأزمنة التامة، الأفعال الناقصة الشرطية، واستراتيجيات الاستماع والتواصل',
      can_do: [
        'المقارنة بين الماضي البسيط والمضارع التام مع أو بدون زمن محدد',
        'توظيف الأفعال الناقصة الشرطية (Modals: can, must, should) للقدرة والإلزام والنصيحة',
        'تحديد الفكرة المحورية وغرض المتحدث (To inform, invite, advise) وتقديم التخصص بطلاقة'
      ],
      cards: w2Cards
    });
  }

  // Week 3 (Lessons 6, 7, 8)
  if (l1s2WeekLessons.length >= 6) {
    const w3Cards = [
      ...mapLessonCardsToL1S2Cards(1, 5), // Lesson 6: Phrasal Verbs
      ...(l1s2WeekLessons.length >= 7 ? mapLessonCardsToL1S2Cards(2, 6) : []), // Lesson 7: Intonation
      ...(l1s2WeekLessons.length >= 8 ? mapLessonCardsToL1S2Cards(3, 7) : [])  // Lesson 8: Descriptive & Narrative Paragraphs
    ];
    weeks.push({
      week: 3,
      title: 'الأسبوع 3: الأفعال المركبة، أنماط التنغيم الصوتي، والفقرات الوصفية والسردية',
      can_do: [
        'فهم واستخدام الأفعال المركبة الشائعة (look up, turn on/off, carry on) وإدراك أثر الـ particle على المعنى',
        'التمييز بين نغمات الصوت الهابطة والصاعدة (Falling vs Rising Intonation) في الأسئلة والجمل الخبرية',
        'كتابة وتحليل الفقرات الوصفية (بالمشاعر والتفاصيل الحسية) والسردية (بالترتيب الزمني وأدوات التسلسل)'
      ],
      cards: w3Cards
    });
  }

  // Week 4 (Lessons 9, 10, 11)
  if (l1s2WeekLessons.length >= 9) {
    const w4Cards = [
      ...mapLessonCardsToL1S2Cards(1, 8), // Lesson 9: Conditionals Type 0 & Type 1
      ...(l1s2WeekLessons.length >= 10 ? mapLessonCardsToL1S2Cards(2, 9) : []), // Lesson 10: Coherence & Cohesion
      ...(l1s2WeekLessons.length >= 11 ? mapLessonCardsToL1S2Cards(3, 10) : [])  // Lesson 11: Civilisation The United States & Columbus
    ];
    weeks.push({
      week: 4,
      title: 'الأسبوع 4: الجمل الشرطية، الاتساق والانسجام النصي، ومدخل لحضارة الولايات المتحدة',
      can_do: [
        'صياغة واستخدام الجمل الشرطية من النوعين الصفري والأول (Conditionals Type 0 & Type 1) بدقة وتوظيف الفاصلة',
        'تحقيق الاتساق والانسجام (Coherence & Cohesion) بأدوات الربط (however, therefore) والإحالة الضميرية والتكرار',
        'استيعاب معالم حضارة الولايات المتحدة الأمريكية الجغرافية ورحلة كريستوفر كولومبوس عام 1492 وتأثيرها'
      ],
      cards: w4Cards
    });
  }

  // Week 5 (Lessons 12, 13, 14)
  if (l1s2WeekLessons.length >= 12) {
    const w5Cards = [
      ...mapLessonCardsToL1S2Cards(1, 11), // Lesson 12: Listening — Summarizing & Paraphrasing
      ...(l1s2WeekLessons.length >= 13 ? mapLessonCardsToL1S2Cards(2, 12) : []), // Lesson 13: Writing — Descriptive Narration
      ...(l1s2WeekLessons.length >= 14 ? mapLessonCardsToL1S2Cards(3, 13) : [])  // Lesson 14: Literary 1 — Beowulf & Chaucer
    ];
    weeks.push({
      week: 5,
      title: 'الأسبوع 5: التلخيص وإعادة الصياغة، السرد الوصفي الحسي، وبواكير الأدب الإنجليزي (بيوولف وتشوسر)',
      can_do: [
        'تلخيص النصوص في جملة واحدة جامعة وإعادة صياغة الأفكار بكلمات بديلة لتفادي الانتحال الأكاديمي',
        'كتابة نصوص سردية وصفية تمزج بين أحداث الماضي وتفاصيل الحواس الخمس وأحوال الكيفية (Show, Don\'t Tell)',
        'التعرف على ملحمة بيوولف في الإنجليزية القديمة وحكايات كنتربري لتشوسر في الإنجليزية الوسطى'
      ],
      cards: w5Cards
    });
  }

  // Week 6 (Lessons 15, 16, 17)
  if (l1s2WeekLessons.length >= 15) {
    const w6Cards = [
      ...mapLessonCardsToL1S2Cards(1, 14), // Lesson 15: Phonetics/CEO — Pitch & Intonation
      ...(l1s2WeekLessons.length >= 16 ? mapLessonCardsToL1S2Cards(2, 15) : []), // Lesson 16: Civilisation — Settlements & Slavery
      ...(l1s2WeekLessons.length >= 17 ? mapLessonCardsToL1S2Cards(3, 16) : [])  // Lesson 17: Literary 2 — Shakespeare & Defoe
    ];
    weeks.push({
      week: 6,
      title: 'الأسبوع 6: نبرات الصوت واللحن، المستوطنات الأولى وتاريخ العبودية، ومسرح شكسبير وصعود الرواية',
      can_do: [
        'إتقان نبرات الصعود (Rising) والهبوط (Falling) في الأسئلة والجمل ونطق الحوارات بلحن طبيعي',
        'استيعاب قصة أول مستوطنة إنجليزية في جيمس تاون (1607) وتاريخ العبودية القسري في المزارع الأمريكية',
        'فهم أبعاد مسرح شكسبير الإليزابيثي وسوناتاته وصعود فن الرواية الحديثة مع دانيال ديفو وروبنسون كروزو'
      ],
      cards: w6Cards
    });
  }

  // Week 7 (Lessons 18, 19, 20)
  if (l1s2WeekLessons.length >= 18) {
    const w7Cards = [
      ...mapLessonCardsToL1S2Cards(1, 17), // Lesson 18: Writing — Basic Essay Structure + Semiotics Dose S2-3
      ...(l1s2WeekLessons.length >= 19 ? mapLessonCardsToL1S2Cards(2, 18) : []), // Lesson 19: Listening — Inference & Prediction + Life Stories
      ...(l1s2WeekLessons.length >= 20 ? mapLessonCardsToL1S2Cards(3, 19) : [])  // Lesson 20: Oral — Advice & Instructions
    ];
    weeks.push({
      week: 7,
      title: 'الأسبوع 7: بنية المقال الأكاديمي، الاستنتاج والتنبؤ، وتقديم النصيحة والتعليمات الإرشادية',
      can_do: [
        'تخطيط وبناء المقال الأكاديمي ثلاثي الأركان: المقدمة مع Thesis statement، والعرض، والخاتمة',
        'استنتاج المعاني والتنبؤ بأحداث قصص الحياة، وتوظيف الماضي البسيط في التتابع السردي',
        'تقديم النصيحة المهذبة (should / Why don\'t you) وإعطاء تعليمات مرتبة بأدوات التسلسل المنطقي'
      ],
      cards: w7Cards
    });
  }

  // Week 8 (Lessons 21, 22) — Final Teaching Units & S2 Phonetics Review
  if (l1s2WeekLessons.length >= 21) {
    const w8Cards = [
      ...mapLessonCardsToL1S2Cards(1, 20), // Lesson 21: Writing — Expository & Comparison Paragraphs
      ...(l1s2WeekLessons.length >= 22 ? mapLessonCardsToL1S2Cards(2, 21) : [])  // Lesson 22: Phonetics — Clusters & Syllabic Consonants + Review
    ];
    weeks.push({
      week: 8,
      title: 'الأسبوع 8: الفقرات التفسيرية والمقارنة، مجموعات السواكن، والمراجعة الشاملة للسداسي الثاني',
      can_do: [
        'كتابة فقرات المقارنة بأدوات التشابه (both, similar) والتباين (however, unlike) والفقرات التفسيرية المدعمة بالأدلة',
        'نطق مجموعات السواكن (Clusters) في بداية الكلمة ونهايتها، وتمييز المقاطع الصامتة (Syllabic Consonants)',
        'استحضار ومراجعة كافة مخرجات السداسي الثاني (قواعد، صوتيات، كتابة، واستماع) استعداداً لتقييم الختام'
      ],
      cards: w8Cards
    });
  }

  return weeks;
}

export const l1s2CurriculumData: L1S2CurriculumData = {
  level: 'L1',
  semester: 'S2',
  weeks: buildS2Weeks()
};
