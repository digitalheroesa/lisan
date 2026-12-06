import { l3s5WeekLessons } from './l3s5Adapter';
import { L1S1Card, L1S1Week } from './l1s1Curriculum';

export interface L3S5CurriculumData {
  degree: 'licence';
  level: 'L3';
  semester: 'S5';
  weeks: L1S1Week[];
}

function mapLessonCardsToL3S5Cards(sessionNum: 1 | 2 | 3, lessonIdx: number): L1S1Card[] {
  const lesson = l3s5WeekLessons[lessonIdx];
  if (!lesson) return [];

  const modCode =
    lesson.academicModule?.includes('Linguistics') ? 'LP' :
    lesson.academicModule?.includes('Literature') ? 'LIT' :
    lesson.academicModule?.includes('Civilisation') ? 'CIV' :
    lesson.academicModule?.includes('Didactics') ? 'GR' :
    lesson.academicModule?.includes('ESP') ? 'SS' :
    lesson.academicModule?.includes('Methodology') ? 'WE' :
    lesson.academicModule?.includes('Workshop') ? 'RD' :
    lesson.academicModule?.includes('Oral') ? 'OE' :
    lesson.academicModule?.includes('Translation') ? 'WE' :
    lesson.academicModule?.includes('Entreprenariat') ? 'ICT' : 'GR';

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

function buildS5Weeks(): L1S1Week[] {
  const weeks: L1S1Week[] = [];

  const weekTitles = [
    {
      w: 1,
      title: 'الأسبوع 1 (L3 / S5): علم اللغة الاجتماعي، الرومانسية الأمريكية والتعالي، والمجتمع الفيكتوري',
      can_do: ['استيعاب ماهية علم اللغة الاجتماعي ومجتمع الكلام', 'تحليل الفلسفة المتعالية والرومانسية الأمريكية في القرن 19', 'فهم تحولات المجتمع الفيكتوري والثورة الصناعية']
    },
    {
      w: 2,
      title: 'الأسبوع 2 (L3 / S5): التطور التاريخي لطرائق التدريس، نشأة الإنجليزية لأغراض خاصة (ESP)، والبحث العلمي',
      can_do: ['الموازنة بين طرائق تدريس اللغات من النحو والترجمة إلى التواصل', 'فهم خصائص وتطور English for Specific Purposes', 'تطبيق خطوات المنهج العلمي وصياغة الإشكالية الأكاديمية']
    },
    {
      w: 3,
      title: 'الأسبوع 3 (L3 / S5): المقال التفسيري المتقدم، المناظرة والإلقاء الجماهيري، ونظريات التكافؤ في الترجمة',
      can_do: ['كتابة مقال تفسيري وتحليلي محكم بفقرات متماسكة', 'إتقان استراتيجيات المناظرة والرد الحجاجي والإلقاء', 'تطبيق مفاهيم التكافؤ الشكلي والديناميكي لنايدا']
    },
    {
      w: 4,
      title: 'الأسبوع 4 (L3 / S5): ريادة الأعمال والابتكار، التنوع اللغوي واللهجات، والحرف القرمزي لناثانيال هوثورن',
      can_do: ['استيعاب مفاهيم ريادة الأعمال وثقافة الشركات الناشئة', 'التمييز بين اللهجة (Dialect) واللكنة واللسان الفردي (Idiolect)', 'تحليل رواية الحرف القرمزي ورمزية الخطيئة والحرية']
    },
    {
      w: 5,
      title: 'الأسبوع 5 (L3 / S5): التوسع الإمبراطوري البريطاني، الطريقة المباشرة والسمعية الشفهية، وفروع ESP (EAP/EOP)',
      can_do: ['فهم أبعاد الهيمنة الاستعمارية البريطانية في القرن 19', 'تطبيق مبادئ الطريقة المباشرة والسمعية الشفهية ومثالبها', 'التمييز الدقيق بين الإنجليزية الأكاديمية EAP والمهنية EOP']
    },
    {
      w: 6,
      title: 'الأسبوع 6 (L3 / S5): مراجعة الأدبيات والتركيب، القراءة النقدية، والعروض التقديمية في المؤتمرات',
      can_do: ['كتابة مراجعة أدبيات محكمة وتحديد الفجوات البحثية', 'تفكيك النصوص الأكاديمية تحليلياً ونقدياً واستخراج البلاغة', 'تقديم عرض بحثي أكاديمي محكم والمشاركة في الندوات']
    },
    {
      w: 7,
      title: 'الأسبوع 7 (L3 / S5): تقنيات الترجمة المباشرة وغير المباشرة، قلب الظلام لكونراد، ودراسة الجدوى',
      can_do: ['تطبيق تصنيف فينيه وداربلنيه (Transposition, Modulation, Equivalence)', 'تحليل رواية قلب الظلام وتفكيك سرديتها ونقد أتشيبي لها', 'إعداد دراسة جدوى متكاملة تقنياً ومالياً لمشروع ناشئ']
    },
    {
      w: 8,
      title: 'الأسبوع 8 (L3 / S5): بريطانيا بين الحربين والكساد، تصميم المنهاج والمقرر، وتحليل الاحتياجات في ESP',
      can_do: ['فهم الأزمات البريطانية بين الحربين والإضراب العام 1926', 'التمييز بين المنهاج والمقرر وصياغة الأهداف السلوكية', 'إجراء تحليل شامل لاحتياجات المتعلمين (TSA, PSA, Lacks, Wants)']
    },
    {
      w: 9,
      title: 'الأسبوع 9 (L3 / S5): صياغة الفرضيات والعينات، لغات البيجن والكرول، وملفات الإنجاز الإلكترونية',
      can_do: ['صياغة الفرضيات الصفرية والبديلة واختيار عينات البحث', 'تتبع نشأة لغات Pidgins وتطورها إلى Creoles ونظرية بيكرتون', 'تصميم ملف الإنجاز الأكاديمي الرقمي (E-Portfolio) ومذكرات التأمل']
    },
    {
      w: 10,
      title: 'الأسبوع 10 (L3 / S5): الوثائقي الشفوي، ترجمة الأمثال والتعابير، وسير العبيد لفريدريك دوغلاس',
      can_do: ['إنتاج تقرير وثائقي شفوي متعدد الأصوات والمقابلات', 'ترجمة الأمثال والتعابير الاصطلاحية باعتماد التكافؤ الثقافي', 'تحليل سيرة فريدريك دوغلاس وبلاغة التحرر بمحو الأمية']
    },
    {
      w: 11,
      title: 'الأسبوع 11 (L3 / S5): الازدواجية اللغوية والتبديل الرمزي، الكفاءة التواصلية (CLT)، وشعر الأرض الخراب لإليوت',
      can_do: ['المقارنة بين ازدواجية فرغسون وفيشمان وقواعد التبديل الرمزي', 'استيعاب نموذج Canale & Swain للكفاءة التواصلية', 'تحليل المنهج الأسطوري والمعادل الموضوعي في الأرض الخراب']
    },
    {
      w: 12,
      title: 'الأسبوع 12 (L3 / S5): تقرير بيفريدج ودولة الرفاه البريطانية، تصميم مناهج ESP، وتصاميم البحث الكمي والنوعي',
      can_do: ['فهم تأسيس دولة الرفاه البريطانية وخدمة الصحة الوطنية (NHS)', 'تطبيق مناهج تصميم المقررات ونموذج CARS لسويلز', 'الموازنة الإبستمولوجية بين البحوث الكمية والنوعية والتصاميم المختلطة']
    },
    {
      w: 13,
      title: 'الأسبوع 13 (L3 / S5): مقترح البحث والملخص الأكاديمي، مناقشة المذكرة (Viva)، وترجمة الوثائق القانونية',
      can_do: ['كتابة مقترح بحثي أكاديمي محكم وملخص تنفيذي (Abstract)', 'إتقان بروتوكول مناقشة مذكرة التخرج والرد على لجنة التحكيم', 'ترجمة العقود والوثائق الإدارية مع حفظ صيغ الإلزام القانونية']
    },
    {
      w: 14,
      title: 'الأسبوع 14 (L3 / S5): مخطط نموذج العمل (BMC)، تصفية الاستعمار والكومنولث، والتدريس القائم على المهام (TBLT)',
      can_do: ['بناء مخطط نموذج العمل التجاري (BMC) المكون من 9 لبنات لمشروع لغوي', 'تحليل تصفية الاستعمار البريطاني وأزمة السويس 1956 ورياح التغيير', 'تطبيق دورة ويليس الثلاثية للمهام (Pre-task, Task cycle, Language focus)']
    },
    {
      w: 15,
      title: 'الأسبوع 15 (L3 / S5): تقييم مواد ESP وتكييفها، الأشياء تتداعى لتشينوا أتشيبي، وأدوات البيانات والتوثيق (APA 7th)',
      can_do: ['تقييم الكتب المدرسية والمواد الأصيلة في ESP وتكييفها ديداكتيكياً', 'تحليل رواية الأشياء تتداعى كخطاب مضاد واستعادة الهوية الإفريقية', 'تصميم الاستبيانات والمقابلات، التوثيق بنظام APA 7th، وأخلاقيات البحث']
    }
  ];

  weekTitles.forEach((wt, idx) => {
    const lIdx = idx * 3;
    if (l3s5WeekLessons.length >= lIdx + 1) {
      const cards = [
        ...mapLessonCardsToL3S5Cards(1, lIdx),
        ...(l3s5WeekLessons.length >= lIdx + 2 ? mapLessonCardsToL3S5Cards(2, lIdx + 1) : []),
        ...(l3s5WeekLessons.length >= lIdx + 3 ? mapLessonCardsToL3S5Cards(3, lIdx + 2) : [])
      ];
      weeks.push({
        week: wt.w,
        title: wt.title,
        can_do: wt.can_do,
        cards
      });
    }
  });

  return weeks;
}

export const l3s5CurriculumData: L3S5CurriculumData = {
  degree: 'licence',
  level: 'L3',
  semester: 'S5',
  weeks: buildS5Weeks()
};
