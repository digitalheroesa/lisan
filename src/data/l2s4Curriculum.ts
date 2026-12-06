import { l2s4WeekLessons } from './l2s4Adapter';
import { L1S1Card, L1S1Week } from './l1s1Curriculum';

export interface L2S4CurriculumData {
  degree: 'licence';
  level: 'L2';
  semester: 'S4';
  weeks: L1S1Week[];
}

function mapLessonCardsToL2S4Cards(sessionNum: 1 | 2 | 3, lessonIdx: number): L1S1Card[] {
  const lesson = l2s4WeekLessons[lessonIdx];
  if (!lesson) return [];

  const modCode =
    lesson.academicModule?.includes('Grammar') ? 'GR' :
    lesson.academicModule?.includes('Written') ? 'WE' :
    lesson.academicModule?.includes('Phonetics') || lesson.academicModule?.includes('Linguistics') ? 'LP' :
    lesson.academicModule?.includes('Reading') ? 'RD' :
    lesson.academicModule?.includes('Oral') || lesson.academicModule?.includes('Listening') ? 'OE' :
    lesson.academicModule?.includes('Literature') ? 'LIT' :
    lesson.academicModule?.includes('Civilisations') ? 'CIV' :
    lesson.academicModule?.includes('Study') ? 'SS' :
    lesson.academicModule?.includes('Digital') ? 'ICT' : 'GR';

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

function buildS4Weeks(): L1S1Week[] {
  const weeks: L1S1Week[] = [];

  const weekTitles = [
    {
      w: 1,
      title: 'الأسبوع 1 (L2 / S4): المقال الجدلي، أدوات الربط والجمل التابعة، وفن رواية الطرفة',
      can_do: ['صياغة الأطروحة الجدلية والدفاع عنها', 'الربط النحوي بأدوات التنسيق والتبعية', 'رواية واقعة شخصية هادفة بطلاقة']
    },
    {
      w: 2,
      title: 'الأسبوع 2 (L2 / S4): المدرسة البنيوية لدوسوسير، أدب الثورة (توماس بين)، والثورة الأمريكية',
      can_do: ['فهم ثنائيات دوسوسير والبنيوية', 'تحليل بلاغة النثر الثوري لتوماس بين', 'استيعاب أسباب ونتائج الثورة الأمريكية 1776']
    },
    {
      w: 3,
      title: 'الأسبوع 3 (L2 / S4): أنماط الجمل التركيبية، القراءة النقدية للدعاوى، ونبر الكلمات المركبة',
      can_do: ['تنويع الجمل بين البسيطة والمركبة والمعقدة', 'تصنيف الدعاوى الحجاجية وفق نموذج تولمين', 'تطبيق قواعد نبر الزوائد اللفظية والأسماء المركبة']
    },
    {
      w: 4,
      title: 'الأسبوع 4 (L2 / S4): الدفاع عن الرأي، المدرسة العقلية لتشومسكي، والسرد الموجه بالصور',
      can_do: ['بناء الأرضية المشتركة والإقناع الحجاجي', 'استيعاب النحو الكلي وفطرة اللغة لدى تشومسكي', 'سرد قصة شفوية متسلسلة انطلاقاً من صور']
    },
    {
      w: 5,
      title: 'الأسبوع 5 (L2 / S4): الرومانسية الأمريكية (ريب فان وينكل)، التوازي النحوي، وإعادة الصياغة',
      can_do: ['تحليل قصة ريب فان وينكل ورمزيتها التاريخية', 'ضبط التوازي وتصحيح الجمل الناقصة والمدمجة', 'إعادة الصياغة الأكاديمية والتركيب التوليفي']
    },
    {
      w: 6,
      title: 'الأسبوع 6 (L2 / S4): ثلاثية الإقناع الأرسطية، التوسع نحو الغرب، ونبر الجملة والإيقاع',
      can_do: ['تفكيك أساليب الإقناع (Ethos, Pathos, Logos)', 'فهم عقيدة القدر المتجلي وتوسع الغرب الأمريكي', 'التحكم بنبر الجملة والإيقاع الصوتي المتزامن']
    },
    {
      w: 7,
      title: 'الأسبوع 7 (L2 / S4): قوطية إدغار ألان بو (سقوط بيت آشر)، اللسانيات الوظيفية، وفن المقابلة',
      can_do: ['تحليل قصة بو ووحدة الأثر والقوطية النفسية', 'استيعاب الوظائف الكبرى الثلاث ونظرية المقام لهاليداي', 'إدارة المقابلات الشفوية وتوظيف استراتيجية STAR']
    },
    {
      w: 8,
      title: 'الأسبوع 8 (L2 / S4): بطاقات الاقتباس والتوثيق، المغالطات والاستدلال، والحرب الأهلية الأمريكية',
      can_do: ['إعداد بطاقات الاقتباس وتوثيق APA وMLA', 'كشف المغالطات المنطقية والاستدلال السليم', 'استيعاب أسباب ونتائج الحرب الأهلية الأمريكية']
    },
    {
      w: 9,
      title: 'الأسبوع 9 (L2 / S4): أفعال الامتحانات (Analyse, Discuss)، هكلبيري فين، والتقديم الإخباري',
      can_do: ['تفكيك أفعال التوجيه الامتحاني وهيكلة الإجابة', 'فهم الواقعية والأدب المناطقي لمارك توين', 'الإلقاء التلفزيوني الإخباري ببنية الهرم المقلوب']
    },
    {
      w: 10,
      title: 'الأسبوع 10 (L2 / S4): نغمات التنغيم الخمس، الابتكار والتعاون الرقمي، والتلازمات اللفظية',
      can_do: ['استخدام نغمات التنغيم للتعبير عن المعنى والموقف', 'التعاون البحثي السحابي والتوثيق المشترك', 'توظيف المتلازمات اللفظية والترقيم الأكاديمي']
    },
    {
      w: 11,
      title: 'الأسبوع 11 (L2 / S4): ديزي ميلر لهنري جيمس، مرحلة إعادة البناء، والعروض الأكاديمية الرسمية',
      can_do: ['تحليل التقاليد الأرستقراطية والصدام الثقافي', 'استيعاب التعديلات الدستورية لإعادة البناء', 'إلقاء عرض أكاديمي رسمي وإدارة الأسئلة']
    },
    {
      w: 12,
      title: 'الأسبوع 12 (L2 / S4): التحليل البلاغي والبصري، النطق الأمريكي والبريطاني، وحصر موضوع البحث',
      can_do: ['تفكيك الحجاج البصري في الملصقات والرسوم', 'المقارنة الصوتية بين اللكنتين الأمريكية والبريطانية', 'حصر موضوع مذكرة التخرج بصياغة سؤال إشكالي']
    },
    {
      w: 13,
      title: 'الأسبوع 13 (L2 / S4): نظام الحكم الأمريكي وفصل السلطات، الهوية الرقمية، وأسئلة التقييم',
      can_do: ['فهم فروع الحكم الثلاثة والضوابط والتوازنات', 'إدارة البصمة الرقمية والأمان الأكاديمي', 'الإجابة المنهجية عن أسئلة Evaluate وTo what extent']
    },
    {
      w: 14,
      title: 'الأسبوع 14 (L2 / S4): التعليق الأدبي المقارن، مقارنة المدارس اللسانية، والدفاع الشفوي',
      can_do: ['كتابة تعليق أدبي مقارن بين الرومانسية والواقعية', 'الموازنة الإبستمولوجية بين دوسوسير وتشومسكي وهاليداي', 'الدفاع عن مشروع البحث الشفوي وتصميم الشرائح']
    },
    {
      w: 15,
      title: 'الأسبوع 15 (L2 / S4): الإتقان التركيبي الشامل، التطور الدستوري، والختام التوليفي للسداسي 4',
      can_do: ['المراجعة التركيبية الشاملة للجمل الأكاديمية', 'استيعاب وثيقة الحقوق والمراجعة القضائية الدستورية', 'كتابة المقال الجدلي التوليفي الخماسي الشامل لختام S4']
    }
  ];

  weekTitles.forEach((wt, idx) => {
    const lIdx = idx * 3;
    if (l2s4WeekLessons.length >= lIdx + 1) {
      const cards = [
        ...mapLessonCardsToL2S4Cards(1, lIdx),
        ...(l2s4WeekLessons.length >= lIdx + 2 ? mapLessonCardsToL2S4Cards(2, lIdx + 1) : []),
        ...(l2s4WeekLessons.length >= lIdx + 3 ? mapLessonCardsToL2S4Cards(3, lIdx + 2) : [])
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

export const l2s4CurriculumData: L2S4CurriculumData = {
  degree: 'licence',
  level: 'L2',
  semester: 'S4',
  weeks: buildS4Weeks()
};
