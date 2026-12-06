import { l2s3WeekLessons } from './l2s3Adapter';
import { L1S1Card, L1S1Week } from './l1s1Curriculum';

export interface L2S3CurriculumData {
  degree: 'licence';
  level: 'L2';
  semester: 'S3';
  weeks: L1S1Week[];
}

function mapLessonCardsToL2S3Cards(sessionNum: 1 | 2 | 3, lessonIdx: number): L1S1Card[] {
  const lesson = l2s3WeekLessons[lessonIdx];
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

function buildS3Weeks(): L1S1Week[] {
  const weeks: L1S1Week[] = [];

  // Week 1 (Lessons 1, 2, 3)
  if (l2s3WeekLessons.length >= 1) {
    const w1Cards = [
      ...mapLessonCardsToL2S3Cards(1, 0), // Lesson 1
      ...(l2s3WeekLessons.length >= 2 ? mapLessonCardsToL2S3Cards(2, 1) : []), // Lesson 2
      ...(l2s3WeekLessons.length >= 3 ? mapLessonCardsToL2S3Cards(3, 2) : [])  // Lesson 3
    ];
    weeks.push({
      week: 1,
      title: 'الأسبوع 1 (L2 / S3): انطلاقة السداسي الثالث — ليسانس لغة إنجليزية',
      can_do: [
        'اكتساب مفاهيم ومخرجات السنة الثانية ليسانس — السداسي الثالث',
        'التدرب على دروس الحصص الأولى وبناء القاعدة المعرفية لـ L2'
      ],
      cards: w1Cards
    });
  }

  // Week 2 (Lessons 4, 5, 6)
  if (l2s3WeekLessons.length >= 4) {
    const w2Cards = [
      ...mapLessonCardsToL2S3Cards(1, 3), // Lesson 4
      ...(l2s3WeekLessons.length >= 5 ? mapLessonCardsToL2S3Cards(2, 4) : []), // Lesson 5
      ...(l2s3WeekLessons.length >= 6 ? mapLessonCardsToL2S3Cards(3, 5) : [])  // Lesson 6: Transitions between Paragraphs
    ];
    weeks.push({
      week: 2,
      title: 'الأسبوع 2 (L2 / S3): الدروس التأسيسية المتتابعة والتماسك بين الفقرات (الانتقالات)',
      can_do: [
        'تطبيق القواعد والمهارات التواصلية المتقدمة لـ L2',
        'اختيار رابط الانتقال المناسب للعلاقة المنطقية وإدراجه في نص مفتوح دون كسر التماسك'
      ],
      cards: w2Cards
    });
  }

  // Week 3 (Lessons 7, 8, 9)
  if (l2s3WeekLessons.length >= 7) {
    const w3Cards = [
      ...mapLessonCardsToL2S3Cards(1, 6), // Lesson 7: Narrative / Descriptive Essays
      ...(l2s3WeekLessons.length >= 8 ? mapLessonCardsToL2S3Cards(2, 7) : []), // Lesson 8: Expository Organization
      ...(l2s3WeekLessons.length >= 9 ? mapLessonCardsToL2S3Cards(3, 8) : [])  // Lesson 9: Phonetics & Phonology
    ];
    weeks.push({
      week: 3,
      title: 'الأسبوع 3 (L2 / S3): المقال السردي والوصفي، تنظيم المقال التفسيري، ومستويات التحليل الصوتي',
      can_do: [
        'التمييز بين السرد والوصف وإنتاج نص موجه يوظف النوعين',
        'تمييز أنماط التنظيم التفسيري الأربعة بإشاراتها وتخطيط مقال إجرائي كامل',
        'التفريق بين الصوتيات والعلم الصوتي والتمثيل بالأزواج الصوتية الصغرى (Minimal pairs)'
      ],
      cards: w3Cards
    });
  }

  // Week 4 (Lessons 10, 11, 12)
  if (l2s3WeekLessons.length >= 10) {
    const w4Cards = [
      ...mapLessonCardsToL2S3Cards(1, 9), // Lesson 10: Reported Speech
      ...(l2s3WeekLessons.length >= 11 ? mapLessonCardsToL2S3Cards(2, 10) : []), // Lesson 11: Morphology & Syntax
      ...(l2s3WeekLessons.length >= 12 ? mapLessonCardsToL2S3Cards(3, 11) : [])  // Lesson 12: Narrative-Descriptive
    ];
    weeks.push({
      week: 4,
      title: 'الأسبوع 4 (L2 / S3): قواعد الكلام المنقول، التحليل الصرفي والتركيبي، والسرد الوصفي المدمج',
      can_do: [
        'نقل الكلام المنقول مع الإرجاع الزمني (backshift) وتحويل الضمائر والتعابير بلا أخطاء',
        'تفكيك الكلمات إلى مورفيمات والحكم على سلامة ترتيب الجملة وفق نظام اللغة',
        'دمج السرد بالوصف في نص واحد تتقدم فيه الأحداث وتتوقف عند مشهد موسع'
      ],
      cards: w4Cards
    });
  }

  // Week 5 (Lessons 13, 14, 15)
  if (l2s3WeekLessons.length >= 13) {
    const w5Cards = [
      ...mapLessonCardsToL2S3Cards(1, 12), // Lesson 13: Passive and Active Forms
      ...(l2s3WeekLessons.length >= 14 ? mapLessonCardsToL2S3Cards(2, 13) : []), // Lesson 14: Semantics
      ...(l2s3WeekLessons.length >= 15 ? mapLessonCardsToL2S3Cards(3, 14) : [])  // Lesson 15: Business Interview (Listening)
    ];
    weeks.push({
      week: 5,
      title: 'الأسبوع 5 (L2 / S3): المبني للمجهول والمعلوم، التحليل الدلالي، والاستماع للمقابلة المهنية',
      can_do: [
        'التحويل بين المبني للمعلوم والمجهول واختيار البناء المناسب لوظيفة النص',
        'التفريق بين المعنى القاموسي والحمل العاطفي (connotation) واختيار الكلمة المناسبة',
        'الاستماع لمقابلة مهنية ومطابقة كل سؤال بنوع الإجابة المتوقع وتقييم الإجابات'
      ],
      cards: w5Cards
    });
  }

  // Week 6 (Lessons 16, 17, 18)
  if (l2s3WeekLessons.length >= 16) {
    const w6Cards = [
      ...mapLessonCardsToL2S3Cards(1, 15), // Lesson 16: Pragmatics
      ...(l2s3WeekLessons.length >= 17 ? mapLessonCardsToL2S3Cards(2, 16) : []), // Lesson 17: Learning Styles & Strategies
      ...(l2s3WeekLessons.length >= 18 ? mapLessonCardsToL2S3Cards(3, 17) : [])  // Lesson 18: Transcription & Connected Speech
    ];
    weeks.push({
      week: 6,
      title: 'الأسبوع 6 (L2 / S3): البراغماتية، أساليب التعلم المستقلة، والنقحرة والكلام المتصل',
      can_do: [
        'تحديد الوظيفة الحقيقية للجملة المموّهة وتصنيف وظائف اللغة (اعتذار، طلب، اقتراح، رفض)',
        'التفريق بين الأسلوب والاستراتيجية وتقييم العادات الدراسية وبناء خطة مراجعة أسبوعية',
        'التمييز بين النقحرة الصوتيمية والصوتية واكتشاف التحولات الحدودية (تجانس/حذف/ربط/وصل)'
      ],
      cards: w6Cards
    });
  }

  // Week 7 (Lessons 19, 20, 21)
  if (l2s3WeekLessons.length >= 19) {
    const w7Cards = [
      ...mapLessonCardsToL2S3Cards(1, 18), // Lesson 19: Interpretation / Analysis / Synthesis
      ...(l2s3WeekLessons.length >= 20 ? mapLessonCardsToL2S3Cards(2, 19) : []), // Lesson 20: Interviews / News / Reports
      ...(l2s3WeekLessons.length >= 21 ? mapLessonCardsToL2S3Cards(3, 20) : [])  // Lesson 21: ICT & Information Literacy
    ];
    weeks.push({
      week: 7,
      title: 'الأسبوع 7 (L2 / S3): تقنيات الإجابة، الاستماع الإخباري، وإتقان تكنولوجيا المعلومات',
      can_do: [
        'التمييز بين مستويات التفكير الثلاثة: التفسير، التحليل، والتركيب والتعامل مع أفعال الأسئلة',
        'استخراج الوقائع والأرقام من الأخبار ونشرات الطقس ومطابقة أسئلة المقابلات بإجاباتها',
        'الحكم على موثوقية المصادر الرقمية بعلاماتها الثلاث وحماية البصمة الرقمية'
      ],
      cards: w7Cards
    });
  }

  // Week 8 (Lessons 22, 23, 24)
  if (l2s3WeekLessons.length >= 22) {
    const w8Cards = [
      ...mapLessonCardsToL2S3Cards(1, 21), // Lesson 22: Talks / Lectures / Presentations
      ...(l2s3WeekLessons.length >= 23 ? mapLessonCardsToL2S3Cards(2, 22) : []), // Lesson 23: Arguing and Persuading
      ...(l2s3WeekLessons.length >= 24 ? mapLessonCardsToL2S3Cards(3, 23) : [])  // Lesson 24: Debating & Discussion Skills
    ];
    weeks.push({
      week: 8,
      title: 'الأسبوع 8 (L2 / S3): استماع المحاضرات والعروض وبناء الحجج ومناظرات الحوار الأكاديمي',
      can_do: [
        'تتبع بنية المحاضرة بإشاراتها (signposts) وتمييز الفكرة الرئيسية من الأمثلة الداعمة',
        'بناء حجة متماسكة بموقف وسببين ودليل والرد المسبق على حجج الطرف الآخر',
        'المشاركة في مناظرة أكاديمية وتوظيف تقنيات أخذ الدور (turn-taking) والدحض العلمي'
      ],
      cards: w8Cards
    });
  }

  // Week 9 (Lessons 25, 26, 27)
  if (l2s3WeekLessons.length >= 25) {
    const w9Cards = [
      ...mapLessonCardsToL2S3Cards(1, 24), // Lesson 25: Expository Definition & Classification
      ...(l2s3WeekLessons.length >= 26 ? mapLessonCardsToL2S3Cards(2, 25) : []), // Lesson 26: Phrases (NP, VP, AdjP, AdvP)
      ...(l2s3WeekLessons.length >= 27 ? mapLessonCardsToL2S3Cards(3, 26) : [])  // Lesson 27: Motivation Talks
    ];
    weeks.push({
      week: 9,
      title: 'الأسبوع 9 (L2 / S3): المقال التفسيري (التعريف والتصنيف)، بنية العبارات، والخطب التحفيزية',
      can_do: [
        'كتابة مقال تفسيري يوظف أسلوبي التعريف الموسع والتصنيف الأكاديمي',
        'التمييز النحوي بين العبارات الاسمية والفعلية والوصفية والظرفية',
        'الاستماع للخطب التحفيزية واستخلاص الرسائل المحورية وتحديد أساليب الإلقاء'
      ],
      cards: w9Cards
    });
  }

  // Week 10 (Lessons 28, 29, 30)
  if (l2s3WeekLessons.length >= 28) {
    const w10Cards = [
      ...mapLessonCardsToL2S3Cards(1, 27), // Lesson 28: Cause and Effect
      ...(l2s3WeekLessons.length >= 29 ? mapLessonCardsToL2S3Cards(2, 28) : []), // Lesson 29: Conditional & If Clauses
      ...(l2s3WeekLessons.length >= 30 ? mapLessonCardsToL2S3Cards(3, 29) : [])  // Lesson 30: Film Reviews
    ];
    weeks.push({
      week: 10,
      title: 'الأسبوع 10 (L2 / S3): مقال السبب والنتيجة، الجمل الشرطية والقلب، ومراجعات الأفلام النقدية',
      can_do: [
        'بناء سلسلة سببية متماسكة وتجنب مغالطات الارتباط السببي الزائف',
        'توظيف حالات الشرط المتقدمة والشرط المختلط وصيغ القلب الشكلي (Inversion)',
        'تحليل مراجعات الأفلام الشفوية واستخدام المعايير الجمالية في النقد الثقافي'
      ],
      cards: w10Cards
    });
  }

  // Week 11 (Lessons 31, 32, 33)
  if (l2s3WeekLessons.length >= 31) {
    const w11Cards = [
      ...mapLessonCardsToL2S3Cards(1, 30), // Lesson 31: Compare and Contrast
      ...(l2s3WeekLessons.length >= 32 ? mapLessonCardsToL2S3Cards(2, 31) : []), // Lesson 32: Discourse Analysis
      ...(l2s3WeekLessons.length >= 33 ? mapLessonCardsToL2S3Cards(3, 32) : [])  // Lesson 33: Function vs Content Words & Weak Forms
    ];
    weeks.push({
      week: 11,
      title: 'الأسبوع 11 (L2 / S3): المقارنة والمفاضلة، تحليل الخطاب وبنية المحادثة، والصيغ الصوتية الضعيفة',
      can_do: [
        'تنظيم مقال المقارنة والمفاضلة بأسلوب النقطة مقابل النقطة',
        'فهم التماسك والترابط ونظرية أفعال الكلام ومبادئ غرايس للمحادثة',
        'التمييز الصوتي بين كلمات المضمون والوظيفة وإتقان اختزال الصوائت إلى Schwa'
      ],
      cards: w11Cards
    });
  }

  // Week 12 (Lessons 34, 35, 36)
  if (l2s3WeekLessons.length >= 34) {
    const w12Cards = [
      ...mapLessonCardsToL2S3Cards(1, 33), // Lesson 34: Reflective Learning & Critical Thinking
      ...(l2s3WeekLessons.length >= 35 ? mapLessonCardsToL2S3Cards(2, 34) : []), // Lesson 35: Journalistic Columns
      ...(l2s3WeekLessons.length >= 36 ? mapLessonCardsToL2S3Cards(3, 35) : [])  // Lesson 36: Media Issues Discussion
    ];
    weeks.push({
      week: 12,
      title: 'الأسبوع 12 (L2 / S3): التعلم التأملي وتفكيك الامتحانات، الأعمدة الصحفية، وقضايا الإعلام الشفوي',
      can_do: [
        'تفكيك أفعال التوجيه الامتحاني وتوظيف التعلم التأملي لتحسين الأداء الأكاديمي',
        'تحليل الأعمدة الصحفية والتمييز بين المعطيات الخبرية والموقف التعليقي للكاتب',
        'المشاركة في حوار شفوي حول قضايا التضليل الإعلامي وحرية الصحافة'
      ],
      cards: w12Cards
    });
  }

  // Week 13 (Lessons 37, 38, 39)
  if (l2s3WeekLessons.length >= 37) {
    const w13Cards = [
      ...mapLessonCardsToL2S3Cards(1, 36), // Lesson 37: Poetic Texts & Prosody
      ...(l2s3WeekLessons.length >= 38 ? mapLessonCardsToL2S3Cards(2, 37) : []), // Lesson 38: Age of Reason & Enlightenment
      ...(l2s3WeekLessons.length >= 39 ? mapLessonCardsToL2S3Cards(3, 38) : [])  // Lesson 39: Oral Storytelling
    ];
    weeks.push({
      week: 13,
      title: 'الأسبوع 13 (L2 / S3): تحليل النصوص الشعرية والعروض، عصر التنوير، وفن السرد الشفوي',
      can_do: [
        'تقطيع الأبيات الشعرية عروضياً وتحديد القافية والبحر والتشبيهات البلاغية',
        'استيعاب أفكار الفلسفة التجريبية البريطانية وعصر العقل والمجال العام للنقاش',
        'توظيف تقنيات السرد الشفوي وتصعيد الحبكة الدرامية وبناء العظة الفلسفية'
      ],
      cards: w13Cards
    });
  }

  // Week 14 (Lessons 40, 41, 42)
  if (l2s3WeekLessons.length >= 40) {
    const w14Cards = [
      ...mapLessonCardsToL2S3Cards(1, 39), // Lesson 40: Multimodal Texts & Visual Rhetoric
      ...(l2s3WeekLessons.length >= 41 ? mapLessonCardsToL2S3Cards(2, 40) : []), // Lesson 41: Industrial Revolution
      ...(l2s3WeekLessons.length >= 42 ? mapLessonCardsToL2S3Cards(3, 41) : [])  // Lesson 42: Digital Literacy & CRAAP Test
    ];
    weeks.push({
      week: 14,
      title: 'الأسبوع 14 (L2 / S3): النصوص متعددة الوسائط، الثورة الصناعية، ومحو الأمية الرقمية والبحثية',
      can_do: [
        'تفكيك الشفرات السيميائية والبلاغة البصرية في الرسوم البيانية والإعلانات',
        'فهم التحولات الاجتماعية والتشريعية الناتجة عن الثورة الصناعية وقوانين المصانع',
        'تطبيق اختبار CRAAP لتقييم المصادر الأكاديمية الرقمية وتوثيق المراجع بأمانة'
      ],
      cards: w14Cards
    });
  }

  // Week 15 (Lessons 43, 44, 45)
  if (l2s3WeekLessons.length >= 43) {
    const w15Cards = [
      ...mapLessonCardsToL2S3Cards(1, 42), // Lesson 43: Administrative Texts & CV
      ...(l2s3WeekLessons.length >= 44 ? mapLessonCardsToL2S3Cards(2, 43) : []), // Lesson 44: Victorian Chartism & Imperialism
      ...(l2s3WeekLessons.length >= 45 ? mapLessonCardsToL2S3Cards(3, 44) : [])  // Lesson 45: Exam Paper Synthesis
    ];
    weeks.push({
      week: 15,
      title: 'الأسبوع 15 (L2 / S3): النصوص الإدارية، الحركة الشارتية والاستعمار، والختام التوليفي للامتحانات',
      can_do: [
        'صياغة السيرة الذاتية ورسائل التحفيز وفق الأسلوب الإداري الأكاديمي المعتمد',
        'تحليل مطالب الحركة الشارتية الديمقراطية وآثار الحكم الاستعماري في الهند',
        'إتقان كتابة المقال التوليفي الشامل والإجابة النموذجية في امتحانات السداسي الثالث'
      ],
      cards: w15Cards
    });
  }

  return weeks;
}

export const l2s3CurriculumData: L2S3CurriculumData = {
  degree: 'licence',
  level: 'L2',
  semester: 'S3',
  weeks: buildS3Weeks()
};
