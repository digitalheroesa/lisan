import { Lesson } from '../types';

/**
 * وثيقة المقرر السنوي الرسمي لمادة اللغة الإنجليزية
 * السنة الرابعة من التعليم المتوسط (4AM) — وزارة التربية الوطنية (الجمهورية الجزائرية الديمقراطية الشعبية)
 * المرجع الرسمي: كتاب الإنجليزية الرسمي My Book of English – 4AM (الديوان الوطني للمطبوعات المدرسية ONPS)
 * السنة الدراسية: 2025 – 2026
 */
export const MIDDLE_4AM_OFFICIAL_DOCUMENT = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'المقرر السنوي لمادة اللغة الإنجليزية — السنة الرابعة متوسط (4AM) وتحضير شهادة BEM',
  educationalLevel: 'السنة الرابعة متوسط (4AM)',
  phase: 'الطور المتوسط (شهادة التعليم المتوسط BEM)',
  officialTextbook: 'My Book of English – Middle School Year Four (الديوان الوطني للمطبوعات المدرسية ONPS)',
  academicYear: '2025 – 2026',
  totalSessions: 47,
  totalSequences: 3,
  totalTerms: 3,
  sequences: [
    {
      num: 1,
      nameEn: 'Sequence 1: Me, Universal Landmarks and Outstanding Figures in History, Literature and Arts',
      nameAr: 'أنا، المعالم العالمية والشخصيات البارزة في التاريخ والأدب والفنون',
      term: 'الفصل الأول',
      competence: 'يصف المتعلم معلماً أو شخصية بارزة، ويسرد أحداثاً ماضية، ويستعمل المقارنة والمبني للمجهول، ثم ينتج عرضاً شفهياً ونصاً مكتوباً.',
      lessonsCount: 14
    },
    {
      num: 2,
      nameEn: 'Sequence 2: Me, My Personality and Life Experiences',
      nameAr: 'أنا، شخصيتي وتجارب حياتي',
      term: 'الفصل الثاني',
      competence: 'يصف المتعلم شخصيته، ويتحدث عن ذكرياته وتجارب حياته وطموحاته، وينتج ملفاً شخصياً شفهياً وكتابياً.',
      lessonsCount: 13
    },
    {
      num: 3,
      nameEn: 'Sequence 3: Me, My Community and Citizenship',
      nameAr: 'أنا، مجتمعي ومواطنتي',
      term: 'الفصل الثالث',
      competence: 'يتحدث المتعلم عن المواطنة والمجتمع والبيئة، ويقدم نصائح وحلولاً، ويستعمل الأمر والشرط، ثم ينجز حملة تحسيسية.',
      lessonsCount: 13
    },
    {
      num: 4,
      nameEn: 'Final BEM Comprehensive Review & Remediation',
      nameAr: 'المراجعة الشاملة والمعالجة البيداغوجية والامتحان التجريبي لشهادة BEM',
      term: 'نهاية السنة • شهادة BEM',
      competence: 'مراجعة المهارات الخمس الأساسية لاجتياز امتحان شهادة التعليم المتوسط (BEM) بكفاءة وامتياز.',
      lessonsCount: 7
    }
  ],
  standardLessonFramework: {
    digitalPart: '45 دقيقة: مراجعة (5د) + تمهيد (5د) + استماع وفهم (12د) + مفردات (7د) + نطق (7د) + قاعدة (6د) + خروج (3د)',
    presencePart: '45 دقيقة: إعادة النطق (5د) + تصحيح الاستماع (10د) + تدريب ثنائي (10د) + كتابة في الكراس (10د) + تعبير شفهي (5د) + تقويم الأستاذ (5د)'
  }
};

/**
 * قائمة الدروس الرسمية المعتمدة لمنهاج السنة 4 متوسط (4AM)
 * تتضمن الدروس السنوية الكاملة (47 حصة مرجعية)
 */
export const middle4AMLessons: Lesson[] = [
  // =========================================================================
  // الفصل الأول • SEQUENCE 1: Universal Landmarks & Outstanding Figures (1 - 14)
  // =========================================================================
  {
    id: 'm4am_s1_l01_initial_situation',
    name: '01 - Initial Situation: Landmarks & Outstanding Figures',
    category: 'الفصل الأول • 4AM',
    icon: '🏛️',
    description: 'التعرف إلى المعالم العالمية والشخصيات البارزة وتحديد موضوع مشروع المقطع الأول.',
    academicModule: 'Sequence 1: Universal Landmarks & Outstanding Figures (ONPS ص 10-15)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'تقديم المفردات الوصفية: landmark, monument, historical figure, ancient, modern, outstanding.',
    practiceTip: 'اكتب في كراسك: A landmark is... / An outstanding figure is... واذكر معلَمين بارزين تعرفهما.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_1_1',
        en: 'This is a famous landmark situated in the heart of Algiers.',
        nhqra: 'ذِسْ إِز إِ فِيمَسْ لاَنْدْمَارْك سِيتْشُوئِيتِدْ إِنْ ذِي هَارْت أُوڤ أَلْجِيرْز.',
        ar: 'هذا مَعْلَمٌ شهير يقع في قلب مدينة الجزائر (مثل مقام الشهيد).',
        context: 'Initial Situation: Introducing universal and national landmarks'
      },
      {
        id: 'm4_1_2',
        en: 'It is an ancient monument that attracts thousands of visitors.',
        nhqra: 'إِتْ إِزْ أَنْ أِينْشَنْتْ مُونْيُومَنْتْ ذَاتْ أَتْـرَاكْتْسْ ثَاوْزَنْدزْ أُوڤ ڤِيزِيتُورْز.',
        ar: 'إنه نَصْبٌ أثري قديم يجذب آلاف الزوار سنوياً.',
        context: 'Describing historical monuments'
      },
      {
        id: 'm4_1_3',
        en: 'Moufdi Zakaria was an outstanding historical figure and the poet of the Algerian Revolution.',
        nhqra: 'مُفْدِي زَكَرِيَّاء وَازْ أَنْ آوْتْسْتَانْدِينغ هِيسْتُورِيكَل فِيقْيُورْ آَنْدْ ذَا پُوئِيتْ أُوڤ ذِي أَلْجِيرِيَنْ رِيڤُولْيُوشَنْ.',
        ar: 'كان مفدي زكرياء شخصية تاريخية بارزة وشاعر الثورة التحريرية الجزائرية ومؤلف النشيد الوطني.',
        context: 'Outstanding figures in Algerian history and literature'
      }
    ]
  },
  {
    id: 'm4am_s1_l02_listen_do1',
    name: '02 - I Listen and Do 1: Spoken Description of a Landmark',
    category: 'الفصل الأول • 4AM',
    icon: '🎧',
    description: 'فهم وصف شفهي لمعلم سياحي وتحديد الموقع وتاريخ البناء والأهمية التاريخية.',
    academicModule: 'Sequence 1: I Listen and Do (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'تراكيب الموقع والتاريخ: It is situated in... / It was built in... / It is famous because...',
    practiceTip: 'املأ بطاقة الاستماع في الكراس: Name, Location, Date, Importance.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_2_1',
        en: 'Where is the landmark situated and when was it built?',
        nhqra: 'وِيرْ إِزْ ذَا لاَنْدْمَارْك سِيتْشُوئِيتِدْ آَنْدْ وِينْ وَازْ إِتْ بِلْتْ؟',
        ar: 'أين يقع هذا المَعْلَم التاريخي ومتى تم بناؤه؟',
        context: 'Listening comprehension key questions'
      },
      {
        id: 'm4_2_2',
        en: 'The Kasbah of Algiers is situated on a hill facing the Mediterranean Sea.',
        nhqra: 'ذَا قَصْبَة أُوڤ أَلْجِيرْز إِزْ سِيتْشُوئِيتِدْ أُونْ إِ هِيلْ فِيسِينغ ذَا مِيدِيتِيرِينِيَنْ سِي.',
        ar: 'تقع قصبة الجزائر العتيقة على هضبة مطلة على البحر الأبيض المتوسط.',
        context: 'Geographical location of Algerian cultural heritage'
      },
      {
        id: 'm4_2_3',
        en: 'It was built in the sixteenth century and is famous because of its unique Ottoman architecture.',
        nhqra: 'إِتْ وَازْ بِلْتْ إِنْ ذَا سِيكْسْتِينْث سِينْتْشُرِي آَنْدْ إِزْ فِيمَسْ بِيكُوزْ أُوڤ إِتْسْ يُونِيكْ أُوتُومَانْ آرْكِيتِكْتْشُرْ.',
        ar: 'بُنيت في القرن السادس عشر وهي مشهورة بسبب طرازها المعماري العثماني الفريد.',
        context: 'Historical construction and reasons for fame'
      }
    ]
  },
  {
    id: 'm4am_s1_l03_practise1',
    name: '03 - I Practise 1: Descriptive Adjectives for Landmarks',
    category: 'الفصل الأول • 4AM',
    icon: '📐',
    description: 'استعمال الصفات المكانية والجمالية في وصف المعالم (high, wide, long, ancient, large).',
    academicModule: 'Sequence 1: I Practise (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'بنية الوصف: The [Noun] is [Adjective]. It is [Adj 1] and [Adj 2]. It is famous because...',
    practiceTip: 'ركّب جملاً تصف بها صومعة حسان، مقام الشهيد، أو قلعة بني حماد في كراسك.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_3_1',
        en: 'The Minaret of Mansourah in Tlemcen is very high and ancient.',
        nhqra: 'ذَا مِينَارِيتْ أُوڤ مَنْصُورَة إِنْ تْلِمْسَانْ إِزْ ڤِيرِي هَاي آَنْدْ أِينْشَنْتْ.',
        ar: 'صومعة المنصورة في تلمسان عالية جداً وأثرية قديمة.',
        context: 'Adjectives of dimension and age: high, ancient'
      },
      {
        id: 'm4_3_2',
        en: 'The street in the old medina is narrow, but the palace courtyard is spacious and wide.',
        nhqra: 'ذَا سْتـرِيتْ إِنْ ذِي أُولْدْ مَدِينَة إِزْ نَارُو، بَاتْ ذَا پَالِيسْ كُورْتْيَارْدْ إِزْ سْبِيشَسْ آَنْدْ وَايْدْ.',
        ar: 'الشارع في المدينة العتيقة ضيق، لكن فناء القصر فسيح وعريض.',
        context: 'Contrasting adjectives: narrow vs wide/spacious'
      }
    ]
  },
  {
    id: 'm4am_s1_l04_grammar1',
    name: '04 - My Grammar Tools 1: Past Simple for Biography & History',
    category: 'الفصل الأول • 4AM',
    icon: '⏳',
    description: 'مراجعة الماضي البسيط واستعماله في تدوين السير الذاتية والتواريخ والأحداث التاريخية.',
    academicModule: 'Sequence 1: My Grammar Tools (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'Past Simple: Regular (-ed) & Irregular verbs. Questions: When was he born? Where did he live? What did he write?',
    practiceTip: 'اكتب في كراسك: He was born in... / He lived in... / He wrote... / He died in...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_4_1',
        en: 'The Algerian novelist Kateb Yacine was born in Constantine in 1929.',
        nhqra: 'ذِي أَلْجِيرِيَنْ نُوڤِلِيسْتْ كَاتِبْ يَاسِينْ وَازْ بُورْنْ إِنْ قَسَنْطِينَة إِنْ نَايْنْتِينْ تْوِينْتِي نَايْنْ.',
        ar: 'وُلد الروائي الجزائري كاتب ياسين بقسنطينة عام 1929.',
        context: 'Past simple for biography: was born in [place/date]'
      },
      {
        id: 'm4_4_2',
        en: 'He wrote the masterpiece "Nedjma" and died in 1989.',
        nhqra: 'هِي رُوتْ ذَا مَاسْتِرپِيسْ "نَجْمَة" آَنْدْ دَايْدْ إِنْ نَايْنْتِينْ إِيتِي نَايْنْ.',
        ar: 'كتب رائعته الأدبية "نجمة" وتوفي عام 1989.',
        context: 'Past simple irregular (write -> wrote) and regular (die -> died)'
      }
    ]
  },
  {
    id: 'm4am_s1_l05_listen_do2',
    name: '05 - I Listen and Do 2: Biography of an Outstanding Figure',
    category: 'الفصل الأول • 4AM',
    icon: '👤',
    description: 'الاستماع إلى سيرة شخصية بارزة واستخراج بطاقة الهوية (ID Card): الميلاد، المهنة، الإنجاز.',
    academicModule: 'Sequence 1: I Listen and Do 2 (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'استخراج عناصر السيرة: Name, Date/Place of birth, Occupation, Main achievement, Date of death.',
    practiceTip: 'أجب شفهياً: Who was he/she? Where was he/she born? What did he/she achieve?',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_5_1',
        en: 'Emir Abdelkader was the founder of the modern Algerian State and a great military leader.',
        nhqra: 'إِمِيرْ عَبْدِ القَادِرْ وَازْ ذَا فَاونْدِرْ أُوڤ ذَا مُودِرْنْ أَلْجِيرِيَنْ سْتِيتْ آَنْدْ إِ قْـرِيتْ مِيلِيتَرِي لِيدِرْ.',
        ar: 'كان الأمير عبد القادر مؤسس الدولة الجزائرية الحديثة وقائداً عسكرياً عظيماً وعالماً شاعراً.',
        context: 'Historical biography profile: leader and founder'
      },
      {
        id: 'm4_5_2',
        en: 'His main achievement was uniting Algerian tribes and defending human rights.',
        nhqra: 'هِيزْ مِينْ أَتْشِيڤْمَنْتْ وَازْ يُونَايْتِينغ أَلْجِيرِيَنْ تـرَايْبزْ آَنْدْ دِيفِينْدِينغ هْيُومَانْ رَايْتْسْ.',
        ar: 'كان إنجازه الرئيسي توحيد القبائل الجزائرية والدفاع عن حقوق الإنسان.',
        context: 'Main achievements in biographical cards'
      }
    ]
  },
  {
    id: 'm4am_s1_l06_grammar2',
    name: '06 - My Grammar Tools 2: The Passive Voice in the Past',
    category: 'الفصل الأول • 4AM',
    icon: '⚙️',
    description: 'المبني للمجهول في الزمن الماضي: Subject + was / were + Past Participle (+ by + Agent).',
    academicModule: 'Sequence 1: Passive Voice in Past Simple (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'Active: An architect designed the museum. -> Passive: The museum was designed by an architect.',
    practiceTip: 'حوّل في كراسك: People built the monument in 1900. / The artist painted the picture.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_6_1',
        en: 'The Martyrs\' Memorial in Algiers was designed by Marian Konieczny and opened in 1982.',
        nhqra: 'ذَا مَارْتِيرْز مِيمُورِيَل إِنْ أَلْجِيرْز وَازْ دِيزَايْنْدْ بَاي مَارْيَان كُونْيِيتْشْنِي آَنْدْ أُوپنْدْ إِنْ نَايْنْتِينْ إِيتِي تُو.',
        ar: 'تم تصميم مقام الشهيد بالجزائر من قِبل ماريان كونيتشني وافتُتح سنة 1982.',
        context: 'Passive voice: was designed / was opened'
      },
      {
        id: 'm4_6_2',
        en: 'Many famous Roman cities in Algeria were founded thousands of years ago.',
        nhqra: 'مِينِي فِيمَسْ رُومَان سِيتِيز إِنْ أَلْجِيرِيَا وِيرْ فَاونْدِدْ ثَاوْزَنْدز أُوڤ يِيرْز أَغُو.',
        ar: 'أُسست مدن رومانية شهيرة كثيرة في الجزائر (مثل تيمقاد وجميلة) منذ آلاف السنين.',
        context: 'Passive voice plural: were + past participle (founded)'
      }
    ]
  },
  {
    id: 'm4am_s1_l07_pronunciation',
    name: '07 - My Pronunciation Tools: Landmark Words & Syllable Stress',
    category: 'الفصل الأول • 4AM',
    icon: '🗣️',
    description: 'التدرب على أصوات الكلمات المرتبطة بالسفر والمعالم ومواضع النبر الصوتي (Syllable Stress).',
    academicModule: 'Sequence 1: Pronunciation Tools (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'التركيز على النبر: FA-mous, MON-u-ment, his-TOR-i-cal, de-SIGNED, ar-chi-TEC-ture.',
    practiceTip: 'استمع للكلمة وحدد المقطع المنبور وسجل صوتك مقارنة بالنموذج الصوتي.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_7_1',
        en: 'Famous, monument, designed, visited, painted, architecture, historical.',
        nhqra: 'فِيمَسْ، مُونْيُومَنْتْ، دِيزَايْنْدْ، ڤِيزِيتِدْ، پِينْتِدْ، آرْكِيتِكْتْشُرْ، هِيسْتُورِيكَل.',
        ar: 'مفردات النطق الأساسية: مشهور، نصب تذكاري، صُمم، زار، رُسم، هندسة معمارية، تاريخي.',
        context: 'Word stress and accurate pronunciation drills'
      }
    ]
  },
  {
    id: 'm4am_s1_l08_i_pronounce',
    name: '08 - I Pronounce: Fluent Sentence Production',
    category: 'الفصل الأول • 4AM',
    icon: '🎙️',
    description: 'إنتاج جمل كاملة سليمة النطق والتنغيم عن المعالم والشخصيات التاريخية.',
    academicModule: 'Sequence 1: I Pronounce (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'الربط الصوتي (Connected Speech) والتنغيم الهابط في الجمل التقريرية.',
    practiceTip: 'اقرأ الجمل بترديد فردي ثم سجّل فقرة من 3 جمل في المنصة.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_8_1',
        en: 'The famous monument was built in Algeria, and the museum was designed by an architect.',
        nhqra: 'ذَا فِيمَسْ مُونْيُومَنْتْ وَازْ بِلْتْ إِنْ أَلْجِيرِيَا، آَنْدْ ذَا مْيُوزِيَمْ وَازْ دِيزَايْنْدْ بَاي أَنْ آرْكِيتِكْتْ.',
        ar: 'شُيِّد المعلم الشهير في الجزائر، وتم تصميم المتحف من قِبل مهندس معماري.',
        context: 'Fluent oral sentence production with proper rhythm'
      }
    ]
  },
  {
    id: 'm4am_s1_l09_practise2',
    name: '09 - I Practise 2: Comparatives (as...as, more...than, less...than)',
    category: 'الفصل الأول • 4AM',
    icon: '⚖️',
    description: 'المقارنة في التساوي والتفاضل: as + adj + as / more + adj + than / less + adj + than.',
    academicModule: 'Sequence 1: Comparative Structures (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'التساوي: as old as / التفاضل للصفات الطويلة: more famous than / النقصان: less modern than.',
    practiceTip: 'اكتب في كراسك مقارنة بين معلمين: A is more famous than B / A is as old as B.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_9_1',
        en: 'The Eiffel Tower is as famous as Big Ben, but the Pyramids are much older.',
        nhqra: 'ذِي آيْفِلْ تَاوَر إِزْ أَزْ فِيمَسْ أَزْ بِيقْ بِينْ، بَاتْ ذَا پِيرَامِيدْز آرْ مَاتْشْ أُولْدِرْ.',
        ar: 'برج إيفل مشهور بقدر شهرة ساعة بيغ بن، ولكن أهرامات الجيزة أقدم بكثير.',
        context: 'Comparative of equality (as...as) and short adjective (-er than)'
      },
      {
        id: 'm4_9_2',
        en: 'Timgad is more ancient than Tipasa, but both are UNESCO World Heritage sites.',
        nhqra: 'تِيمْقَادْ إِزْ مُورْ أِينْشَنْتْ ذَانْ تِيبَازَة، بَاتْ بُوثْ آرْ يُونِيسْكُو وُورْلْدْ هِيرِيتِيدْج سَايْتْسْ.',
        ar: 'تيمقاد أكثر قدماً من تيبازة، وكلاهما موقعان مدرجان في التراث العالمي لليونسكو.',
        context: 'Comparative with long adjectives: more + adjective + than'
      }
    ]
  },
  {
    id: 'm4am_s1_l10_read_do1',
    name: '10 - I Read and Do 1: Reading Text on Landmarks',
    category: 'الفصل الأول • 4AM',
    icon: '📖',
    description: 'قراءة نص استيعابي حول معلم تاريخي أو شخصية بارزة واستخراج التواريخ والأفعال.',
    academicModule: 'Sequence 1: I Read and Do (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'استراتيجيات القراءة: التوقع من العنوان، استخراج أفعال الماضي، وتحديد صيغ المبني للمجهول.',
    practiceTip: 'لخص في كراسك: The text is about... / The important date is... / The place is famous because...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_10_1',
        en: 'The Great Mosque of Algiers (Djamaa el Djazair) features the world\'s tallest minaret.',
        nhqra: 'ذَا قْـرِيتْ مُوسْك أُوڤ أَلْجِيرْز (جَامِعْ الجَزَائِرْ) فِيتْشُرْز ذَا وُورْلْدزْ تُولِيسْتْ مِينَارِيتْ.',
        ar: 'يتميز جامع الجزائر الأعظم بأطول مئذنة في العالم ويعد معلماً إسلامياً وحضارياً بارزاً.',
        context: 'Reading comprehension on landmark texts'
      }
    ]
  },
  {
    id: 'm4am_s1_l11_listen_do3',
    name: '11 - I Listen and Do 3: Travel Itinerary & Chronology',
    category: 'الفصل الأول • 4AM',
    icon: '🗺️',
    description: 'فهم مسار رحلة سياحية وترتيب الأحداث زمنياً باستخدام الروابط (first, then, after that, finally).',
    academicModule: 'Sequence 1: Chronological Order (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'أدوات التسلسل الزمني: First, we visited... Then, we went to... After that, we took pictures... Finally, we returned.',
    practiceTip: 'رتّب خمس جمل سمعتها في الكراس ثم أعد سرد المسار لزميلك.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_11_1',
        en: 'First, we visited the museum; then, we went to the palace, and finally, we took memorable pictures.',
        nhqra: 'فِيرْسْتْ، وِي ڤِيزِيتِدْ ذَا مْيُوزِيَمْ؛ ذِينْ، وِي وِينْتْ تُو ذَا پَالِيسْ، آَنْدْ فَايْنَلِي، وِي تُوكْ مِيمُورَابْلْ پِيكْتْشُرْز.',
        ar: 'أولاً، زرنا المتحف؛ ثم توجهنا إلى القصر، وأخيراً التقطنا صوراً تذكارية رائعة.',
        context: 'Chronological connectors: First, Then, After that, Finally'
      }
    ]
  },
  {
    id: 'm4am_s1_l12_read_do2',
    name: '12 - I Read and Do 2: Analyzing Biographical Profiles',
    category: 'الفصل الأول • 4AM',
    icon: '📜',
    description: 'فهم سيرة قصيرة واستخراج شبكة المعلومات: الميلاد، التعليم، المسار، والإنجاز.',
    academicModule: 'Sequence 1: Biographical Text Analysis (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'شبكة التحليل: Name, Birth, Education, Career, Achievement, Death.',
    practiceTip: 'ركب جملاً تلخيصية: He/She studied... / He/She became... / He/She is famous for...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_12_1',
        en: 'Assia Djebar was an Algerian novelist and filmmaker elected to the Académie Française in 2005.',
        nhqra: 'آسْيَا جَبَّارْ وَازْ أَنْ أَلْجِيرِيَنْ نُوڤِلِيسْتْ آَنْدْ فِيلْم مِيكِرْ إِلِيكْتِدْ تُو ذِي أَكَادِيمِي فْرَانْسِيزْ إِنْ تُو ثَاوْزَنْد آَنْدْ فَايفْ.',
        ar: 'كانت آسيا جبار روائية ومخرجة سينمائية جزائرية بارزة انتُخبت في الأكاديمية الفرنسية سنة 2005.',
        context: 'Biographical profile text analysis'
      }
    ]
  },
  {
    id: 'm4am_s1_l13_think_write',
    name: '13 - I Think and Write: Writing About Landmarks & Figures',
    category: 'الفصل الأول • 4AM',
    icon: '✍️',
    description: 'كتابة فقرة وصفية متماسكة عن معلم أثري أو شخصية تاريخية وفق مخطط منهجي.',
    academicModule: 'Sequence 1: I Think and Write (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'مخطط الكتابة: الاسم، الموقع/التاريخ، الوصف، الإنجاز، وأهمية المعلم/الشخصية.',
    practiceTip: 'اكتب مسودة فقرة تستعمل فيها جملة مبني للمجهول وجملة مقارنة.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_13_1',
        en: 'It is situated in the north of Algeria. It was built centuries ago and is an important part of our heritage.',
        nhqra: 'إِتْ إِزْ سِيتْشُوئِيتِدْ إِنْ ذَا نُورْث أُوڤ أَلْجِيرِيَا. إِتْ وَازْ بِلْتْ سِينْتْشُرِيزْ أَغُو آَنْدْ إِزْ أَنْ إِيمْپُورْتَانْتْ پَارْت أُوڤ آوَر هِيرِيتِيدْج.',
        ar: 'يقع في شمال الجزائر. شُيّد منذ قرون ويعد جزءاً هاماً من تراثنا الوطني الأصيل.',
        context: 'Writing model template for historical landmarks'
      }
    ]
  },
  {
    id: 'm4am_s1_l14_project',
    name: '14 - Review & Project: Landmarks & Figures Portfolio',
    category: 'الفصل الأول • 4AM',
    icon: '🏆',
    description: 'المشروع الأول: إعداد ملف أو مطوية (Brochure) حول معلم جزائري أو شخصية تاريخية أو أدبية.',
    academicModule: 'Sequence 1: Project Work (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'شروط المشروع: عنوان، صورة/رسم، معلومات أساسية، 5 جمل مكتوبة، جملة مبني للمجهول، وجملة مقارنة.',
    practiceTip: 'ألقِ عرضاً شفهياً مدته دقيقة إلى دقيقتين أمام زملائك في القسم.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_14_1',
        en: 'Welcome to our project on Algerian historical landmarks and outstanding world figures.',
        nhqra: 'وِيلْكَامْ تُو آوَر پْـرُوجِيكْتْ أُونْ أَلْجِيرِيَنْ هِيسْتُورِيكَل لاَنْدْمَارْكْسْ آَنْدْ آوْتْسْتَانْدِينغ وُورْلْدْ فِيقْيُورْز.',
        ar: 'مرحباً بكم في مشروعنا البيداغوجي حول المعالم التاريخية الجزائرية والشخصيات العالمية البارزة.',
        context: 'Project oral presentation opening'
      }
    ]
  },

  // =========================================================================
  // الفصل الثاني • SEQUENCE 2: Personality & Life Experiences (15 - 27)
  // =========================================================================
  {
    id: 'm4am_s2_l15_initial_situation',
    name: '15 - Initial Situation: Personality Adjectives',
    category: 'الفصل الثاني • 4AM',
    icon: '🧠',
    description: 'التعرف على صفات الشخصية والطباع الإيجابية والسلبية والتعبير عن الذات.',
    academicModule: 'Sequence 2: Personality & Experiences (ONPS ص 50-55)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'صفات الشخصية: kind, honest, brave, polite, helpful, creative, intelligent, patient, shy, friendly.',
    practiceTip: 'اكتب في كراسك: I am [Adj 1] and [Adj 2]. My best friend is...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_15_1',
        en: 'I am friendly, helpful, and hard-working, but my little brother is sometimes shy.',
        nhqra: 'آي آمْ فْـرِينْدْلِي، هِيلْپْفُولْ، آَنْدْ هَارْدْ وِيرْكِينغ، بَاتْ مَاي لِيتْلْ بْـرَاذَرْ إِزْ سَامْتَايْمْز شَاي.',
        ar: 'أنا ودود ومُعِين ومجتهد، لكن أخي الصغير خجول في بعض الأحيان.',
        context: 'Describing personal character traits'
      },
      {
        id: 'm4_15_2',
        en: 'My friend is honest and polite; she always speaks the truth.',
        nhqra: 'مَاي فْـرِينْدْ إِزْ أُونِيسْتْ آَنْدْ پُولاَيْتْ؛ شِي أُولْوِيزْ سْپِيكْسْ ذَا تْـرُوثْ.',
        ar: 'صديقتي صادقة وأمينة ومؤدبة؛ وهي دائماً تقول الحق.',
        context: 'Positive character virtues: honest and polite'
      }
    ]
  },
  {
    id: 'm4am_s2_l16_listen_do1',
    name: '16 - I Listen and Do 1: Understanding Personality Profiles',
    category: 'الفصل الثاني • 4AM',
    icon: '🎧',
    description: 'فهم حوارات تصف شخصيات الأصدقاء والصفات القيادية ونقاط القوة والضعف.',
    academicModule: 'Sequence 2: I Listen and Do 1 (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'أسئلة الاستماع: What is he/she like? What does he/she like doing? What is his/her best quality?',
    practiceTip: 'املأ بطاقة الشخصية في كراسك: Name, Age, Personality, Hobbies, Strength, Weakness.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_16_1',
        en: 'What is your best quality? - I am patient and always listen to others.',
        nhqra: 'وَاتْ إِزْ يُورْ بِيسْتْ كْوَالِيتِي؟ - آي آمْ پِيشَنْتْ آَنْدْ أُولْوِيزْ لِيسْنْ تُو أَذَرْز.',
        ar: 'ما هي أفضل خصالك؟ - أنا صبور ودائماً ما أنصت للآخرين باهتمام.',
        context: 'Listening dialogue: identifying personality qualities'
      }
    ]
  },
  {
    id: 'm4am_s2_l17_practise1',
    name: '17 - I Practise 1: Feelings and Emotional States',
    category: 'الفصل الثاني • 4AM',
    icon: '😊',
    description: 'التعبير عن المشاعر والحالات النفسية: happy, excited, worried, proud, surprised, angry.',
    academicModule: 'Sequence 2: I Practise (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'التراكيب: I feel... / She is worried about... / He was proud of his achievement.',
    practiceTip: 'عبّر عن شعورك إزاء النجاح في الامتحانات أو زيارة مكان جديد في كراسك.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_17_1',
        en: 'I feel excited about the BEM exam, and my parents will be proud of my success.',
        nhqra: 'آي فِيلْ إِكْسَايْتِدْ أَبَاوْتْ ذَا بِي إِي إِمْ إِقْزَامْ، آَنْدْ مَاي پِيرَنْتْسْ وِيلْ بِي پْـرَاوْدْ أُوڤ مَاي سَاكْسِيسْ.',
        ar: 'أشعر بالحماس تجاه امتحان شهادة BEM، وسيكون والداي فخورين بنجاحي وتفوقي.',
        context: 'Expressing feelings and emotions: excited, proud'
      }
    ]
  },
  {
    id: 'm4am_s2_l18_grammar1',
    name: '18 - My Grammar Tools 1: Comparative and Superlative',
    category: 'الفصل الثاني • 4AM',
    icon: '🥇',
    description: 'المقارنة والتفضيل للصفات القصيرة والطويلة (taller than, the tallest, more careful than, the most successful).',
    academicModule: 'Sequence 2: Comparative & Superlative Degrees (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'Short: -er than / the -est. Long: more...than / the most... Irregular: good -> better -> the best.',
    practiceTip: 'اكتب في كراسك: The most important quality is... / The best experience I had was...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_18_1',
        en: 'Honesty is the most important quality, and he is the most hard-working student in class.',
        nhqra: 'أُونِيسْتِي إِزْ ذَا مُوسْتْ إِيمْپُورْتَانْتْ كْوَالِيتِي، آَنْدْ هِي إِزْ ذَا مُوسْتْ هَارْدْ وِيرْكِينغ سْتْيُودَنْتْ إِنْ كْلاَسْ.',
        ar: 'الصدق هو أهم خصلة، وهو التلميذ الأكثر اجتهاداً ومثابرة في القسم.',
        context: 'Superlative of long adjectives: the most + adjective'
      }
    ]
  },
  {
    id: 'm4am_s2_l19_listen_do2',
    name: '19 - I Listen and Do 2: Childhood Memories',
    category: 'الفصل الثاني • 4AM',
    icon: '🧸',
    description: 'الاستماع إلى ذكريات الطفولة واستعمال العبارة المفتاحية: When I was young / a child...',
    academicModule: 'Sequence 2: Childhood Memories (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'Past Simple with time clauses: When I was a child, I played / visited / lived / learned...',
    practiceTip: 'دوّن في كراسك: When I was young, I... / I often... / I liked...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_19_1',
        en: 'When I was a child, I lived in a peaceful countryside village and played football with my cousins.',
        nhqra: 'وِينْ آي وَازْ إِ تْشَايْلْدْ، آي لِيڤْدْ إِنْ إِ پِيسْفُولْ كَانْتْرِي سَايْدْ ڤِيلِيدْج آَنْدْ پْلِيدْ فُوتْبُولْ وِذْ مَاي كَازِنْز.',
        ar: 'عندما كنت طفلاً صغيراً، عشت في قرية ريفية هادئة ولعبت كرة القدم مع أبناء عمومتي.',
        context: 'Narrating childhood memories with past simple'
      }
    ]
  },
  {
    id: 'm4am_s2_l20_practise2',
    name: '20 - I Practise 2: Narrating a Personal Life Experience',
    category: 'الفصل الثاني • 4AM',
    icon: '📖',
    description: 'سرد تجربة شخصية أو رحلة لا تُنسى بتطبيق أدوات التسلسل الزمني والماضي.',
    academicModule: 'Sequence 2: Narrating Experiences (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'أدوات السرد: Last summer, one day, first, then, after that, finally.',
    practiceTip: 'أجب في كراسك: When? Where? Who was with me? What happened? How did I feel?',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_20_1',
        en: 'Last summer, we travelled to Oran; first we visited the city centre, and then we enjoyed the beach.',
        nhqra: 'لاَسْتْ سَامَرْ، وِي تْـرَاڤِلْدْ تُو وِهْرَانْ؛ فِيرْسْتْ وِي ڤِيزِيتِدْ ذَا سِيتِي سِينْتِرْ، آَنْدْ ذِينْ وِي إِنْجُويْدْ ذَا بِيتْشْ.',
        ar: 'في الصيف الماضي، سافرنا إلى وهران؛ زرنا أولاً وسط المدينة، ثم استمتعنا بشاطئ البحر.',
        context: 'Personal life narrative model with time indicators'
      }
    ]
  },
  {
    id: 'm4am_s2_l21_grammar2',
    name: '21 - My Grammar Tools 2: Past, Present, and Future Tenses',
    category: 'الفصل الثاني • 4AM',
    icon: '🔄',
    description: 'التفريق بين الأزمنة الثلاثة واستعمالها في سياق الحياة والخطط المستقبلية.',
    academicModule: 'Sequence 2: Tense Contrast (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'Present Simple (habits), Past Simple (finished events), Future Simple (will + verb for dreams & plans).',
    practiceTip: 'اكتب في كراسك: Today, I... / Yesterday, I... / Tomorrow, I will...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_21_1',
        en: 'Today I study hard, yesterday I revised my English, and tomorrow I will achieve my dream.',
        nhqra: 'تُودِي آي سْتَادِي هَارْدْ، يِيسْتِرْدِي آي رِيڤَايْزْدْ مَاي إِنْقْلِيشْ، آَنْدْ تُومُورُو آي وِيلْ أَتْشِيڤْ مَاي دْرِيمْ.',
        ar: 'اليوم أجتهد في دراستي، وبالأمس راجعت دروس الإنجليزية، وغداً سأحقق حلمي وطموحي.',
        context: 'Mastering present, past, and future contrast'
      }
    ]
  },
  {
    id: 'm4am_s2_l22_pronunciation',
    name: '22 - My Pronunciation Tools: Pronunciation of Final -ed',
    category: 'الفصل الثاني • 4AM',
    icon: '🔊',
    description: 'قواعد نطق نهاية الأفعال المنتظمة في الماضي (-ed): الحالات الثلاث /t/ و /d/ و /ɪd/.',
    academicModule: 'Sequence 2: Final -ed Pronunciation (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: '/t/ بعد الأصوات المهموسة (p, k, f, s, sh, ch) | /d/ بعد الأصوات المجهورة وحروف العلة | /ɪd/ بعد t و d.',
    practiceTip: 'صنف في جدول بكراسك الأفعال: helped (/t/), played (/d/), visited (/ɪd/).',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_22_1',
        en: 'Helped and watched end in /t/; played and cleaned end in /d/; visited and wanted end in /ɪd/.',
        nhqra: 'هِيلْپْتْ آَنْدْ وُوتْشْتْ إِنْدْ إِنْ /t/؛ پْلِيدْ آَنْدْ كْلِينْدْ إِنْدْ إِنْ /d/؛ ڤِيزِيتِدْ آَنْدْ وُونْتِدْ إِنْدْ إِنْ /ɪd/.',
        ar: 'نهايات الماضي: helped و watched تنتهي بـ /t/، و played و cleaned بـ /d/، و visited و wanted بـ /ɪd/.',
        context: 'Crucial BEM exam question: classifying verbs according to final -ed'
      }
    ]
  },
  {
    id: 'm4am_s2_l23_i_pronounce',
    name: '23 - I Pronounce: Sentence Rhythm & Past Tense Fluency',
    category: 'الفصل الثاني • 4AM',
    icon: '🗣️',
    description: 'التدريب على نطق الجمل السردية في الماضي بإيقاع طبيعي وتسجيل فقرة شخصية.',
    academicModule: 'Sequence 2: I Pronounce (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'التنغيم والوصل الصوتي للأفعال الماضية المنتهية بـ -ed في الجمل.',
    practiceTip: 'سجل فقرة من أربعة أسطر تروي فيها تجربة أو يوماً مميزاً عشته في صغرك.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_23_1',
        en: 'I visited my grandparents, helped my mother at home, and decided to work harder.',
        nhqra: 'آي ڤِيزِيتِدْ مَاي قْـرَانْدْپِيرَنْتْسْ، هِيلْپْتْ مَاي مَـاذَرْ أَتْ هُومْ، آَنْدْ دِسَايْدِدْ تُو وِيرْكْ هَارْدِرْ.',
        ar: 'زرت جدي وجدتي، وساعدت أمي في البيت، وقررت أن أجتهد أكثر في دراستي.',
        context: 'Accurate oral reading of sentences with mixed -ed sounds'
      }
    ]
  },
  {
    id: 'm4am_s2_l24_listen_do3',
    name: '24 - I Listen and Do 3: Future Ambitions and Dream Jobs',
    category: 'الفصل الثاني • 4AM',
    icon: '🚀',
    description: 'فهم الحديث عن المهن المستقبلية والطموح: doctor, engineer, scientist, teacher, programmer.',
    academicModule: 'Sequence 2: Dream Jobs & Ambitions (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'التعبير عن الرغبة والهدف: I want to become... / I would like to be... / I will work hard to...',
    practiceTip: 'اكتب في كراسك: My dream job is... / I like it because... / To achieve my dream, I will...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_24_1',
        en: 'I want to become an engineer or a software programmer to develop technology in Algeria.',
        nhqra: 'آي وُونْتْ تُو بِيكَامْ أَنْ إِنْجِينِيرْ أُورْ إِ سُوڤْتْوِيرْ پْـرُوقْـرَامِرْ تُو دِيڤِيلُوپْ تِكْنُولُوجِي إِنْ أَلْجِيرِيَا.',
        ar: 'أريد أن أصبح مهندساً أو مبرمج برمجيات لأساهم في تطوير التكنولوجيا في وطني الجزائر.',
        context: 'Expressing future career ambition'
      }
    ]
  },
  {
    id: 'm4am_s2_l25_read_do',
    name: '25 - I Read and Do: Reading Autobiographical Memoirs',
    category: 'الفصل الثاني • 4AM',
    icon: '📖',
    description: 'قراءة نص حول تجارب الطفولة ومحطات النجاح واستخراج الصفات والمقارنات.',
    academicModule: 'Sequence 2: I Read and Do (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'استخراج عناصر السيرة الذاتية: الشخصية، التجربة، الصفات، والطموح المستقبلي.',
    practiceTip: 'لخص النص في 4 جمل بكراسك مبرزاً الدروس المستفادة من التجربة.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_25_1',
        en: 'Despite difficulties, he remained determined and succeeded in becoming a famous surgeon.',
        nhqra: 'دِسْپَايْتْ دِيفِيكَالْتِيزْ، هِي رِيمِينْدْ دِيتِيرْمِينْدْ آَنْدْ سَاكْسِيدِدْ إِنْ بِيكَامِينغ إِ فِيمَسْ سِيرْجَنْ.',
        ar: 'على الرغم من الصعوبات، ظل عازماً ومصمماً ونجح في أن يصبح جراحاً مشهوراً.',
        context: 'Reading comprehension on perseverance and life success'
      }
    ]
  },
  {
    id: 'm4am_s2_l26_think_write',
    name: '26 - I Think and Write: Writing "My Profile"',
    category: 'الفصل الثاني • 4AM',
    icon: '✍️',
    description: 'تحرير ملف شخصي متكامل يجمع الهوية، الصفات، ذكريات الطفولة، وأحلام المستقبل.',
    academicModule: 'Sequence 2: I Think and Write (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'بنية My Profile: Name, Age, Personality, Childhood memory, Best experience, Future ambition.',
    practiceTip: 'اكتب في كراسك فقرة منظمة بعنوان "My Personal Profile".',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_26_1',
        en: 'My name is Amin. I am friendly and curious. In the future, I want to become a doctor to help people.',
        nhqra: 'مَاي نِيمْ إِزْ أَمِينْ. آي آمْ فْـرِينْدْلِي آَنْدْ كْيُورْيَسْ. إِنْ ذَا فْيُوتْشُرْ، آي وُونْتْ تُو بِيكَامْ إِ دُو كْتُورْ تُو هِيلْپْ پِيپْلْ.',
        ar: 'اسمي أمين. أنا ودود وفضولي أحب المعرفة. وفي المستقبل، أريد أن أصبح طبيباً لمساعدة الناس.',
        context: 'Model writing for student profile'
      }
    ]
  },
  {
    id: 'm4am_s2_l27_project',
    name: '27 - Review & Project: My Personality & Experiences Portfolio',
    category: 'الفصل الثاني • 4AM',
    icon: '🏆',
    description: 'المشروع الثاني: إعداد ملف وثائقي مصور حول الشخصية، تجارب الطفولة، والطموحات المستقبلية.',
    academicModule: 'Sequence 2: Project Work (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'محتوى الملف: صور شخصية، بطاقة الصفات، نص الذكريات، المهنة المنشودة، وتسجيل صوتي.',
    practiceTip: 'قدّم عرضاً شفهياً لمدة دقيقتين تلخص فيه أهم محطات مسارك وطموحك.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_27_1',
        en: 'This portfolio reflects my personality traits, childhood memories, and future aspirations.',
        nhqra: 'ذِسْ پُورْتْفُولْيُو رِيفْلِيكْتْسْ مَاي پِيرْسُونَالِيتِي تْـرِيتْسْ، تْشَايْلْدْهُودْ مِيمُورِيزْ، آَنْدْ فْيُوتْشُرْ أَسْپِيرِيشَنزْ.',
        ar: 'يعكس هذا الملف سمات شخصيتي وذكريات طفولتي وتطلعاتي وأحلامي المستقبلية.',
        context: 'Portfolio presentation summary'
      }
    ]
  },

  // =========================================================================
  // الفصل الثالث • SEQUENCE 3: Community & Citizenship (28 - 40)
  // =========================================================================
  {
    id: 'm4am_s3_l28_initial_situation',
    name: '28 - Initial Situation: Community, Citizenship, Rights & Duties',
    category: 'الفصل الثالث • 4AM',
    icon: '🤝',
    description: 'مفاهيم المواطنة، الحقوق والواجبات، التضامن، والمسؤولية المجتمعية والبيئية.',
    academicModule: 'Sequence 3: Community & Citizenship (ONPS ص 90-95)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'المفردات: community, citizen, citizenship, rights, duties, responsibility, respect, tolerance, solidarity.',
    practiceTip: 'اكتب في كراسك: A good citizen is... / One right is... / One duty is...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_28_1',
        en: 'A good citizen respects the law, protects public property, and helps his community.',
        nhqra: 'إِ قُودْ سِيتِيزِنْ رِيسْپِيكْتْسْ ذَا لُو، پْـرُوتِيكْتْسْ پَابْلِيكْ پْـرُو پِيرْتِي، آَنْدْ هِيلْپْسْ هِيزْ كُومْيُونِيتِي.',
        ar: 'المواطن الصالح يحترم القانون ويحمي الممتلكات العامة ويساعد مجتمعه ووطنه.',
        context: 'Civic values and good citizenship'
      },
      {
        id: 'm4_28_2',
        en: 'Every student has rights such as education, and duties such as respecting teachers.',
        nhqra: 'إِڤْرِي سْتْيُودَنْتْ هَازْ رَايْتْسْ سَاتْشْ أَزْ إِيجُوكِيشَنْ، آَنْدْ دْيُوتِيزْ سَاتْشْ أَزْ رِيسْپِيكْتِينغ تِيتْشِرْز.',
        ar: 'لكل تلميذ حقوق كالتعليم، وواجبات كاحترام الأساتذة والحفاظ على نظافة المدرسة.',
        context: 'Rights and duties balance in the community'
      }
    ]
  },
  {
    id: 'm4am_s3_l29_listen_do1',
    name: '29 - I Listen and Do 1: Social & Community Problems',
    category: 'الفصل الثالث • 4AM',
    icon: '🎧',
    description: 'فهم مشكلة اجتماعية أو بيئية، وتحديد أسبابها، والجهات المتأثرة، والحلول المقترحة.',
    academicModule: 'Sequence 3: I Listen and Do 1 (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'بطاقة الاستماع: The problem, People affected, The cause, The solution, People who can help.',
    practiceTip: 'اكتب في كراسك: The problem is... / It affects... / The solution is... / We can help by...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_29_1',
        en: 'The problem of littering affects our neighbourhood, and we can solve it through solidarity.',
        nhqra: 'ذَا پْـرُوبْلِم أُوڤ لِيتِرِينغ أَفِيكْتْسْ آوَر نِيبُورْهُودْ، آَنْدْ وِي كَانْ سُولْڤ إِتْ ثْـرُو سُولِيدَارِيتِي.',
        ar: 'مشكلة رمي القمامة تؤثر على حينا، ويمكننا حلها من خلال التضامن والعمل الجماعي.',
        context: 'Identifying social problems and civic solutions'
      }
    ]
  },
  {
    id: 'm4am_s3_l30_grammar1',
    name: '30 - My Grammar Tools 1: The Imperative (Commands & Prohibitions)',
    category: 'الفصل الثالث • 4AM',
    icon: '⚠️',
    description: 'استعمال صيغة الأمر للإرشاد والنهي: Affirmative (Verb) vs Negative (Do not / Don\'t + Verb).',
    academicModule: 'Sequence 3: The Imperative for Civic Rules (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'مثبت: Keep your school clean. Save water. | منفي: Do not throw rubbish. Do not waste energy.',
    practiceTip: 'اكتب في كراسك 4 تعليمات إيجابية للمدرسة و 3 تعليمات نهي للمحافظة على الحي.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_30_1',
        en: 'Keep your school clean, respect public property, and do not throw rubbish in the street.',
        nhqra: 'كِيپْ يُورْ سْكُولْ كْلِينْ، رِيسْپِيكْتْ پَابْلِيكْ پْـرُو پِيرْتِي، آَنْدْ دُو نُوتْ ثْـرُو رَابِيشْ إِنْ ذَا سْتـرِيتْ.',
        ar: 'حافظ على نظافة مدرستك، واحترم الممتلكات العامة، ولا ترمِ النفايات في الشارع.',
        context: 'Civic rules with imperative affirmative and negative'
      }
    ]
  },
  {
    id: 'm4am_s3_l31_practise1',
    name: '31 - I Practise 1: Giving Advice & Suggestions',
    category: 'الفصل الثالث • 4AM',
    icon: '💡',
    description: 'تقديم النصائح والاقتراحات: You should / shouldn\'t, Let us, Why don\'t we, We can.',
    academicModule: 'Sequence 3: Advice and Suggestions (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'النماذج: You should protect the environment. / Why don\'t we organize a charity campaign?',
    practiceTip: 'اكتب في كراسك 3 نصائح لتحسين البيئة المدرسية ومساعدة كبار السن.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_31_1',
        en: 'You should protect nature, and why don\'t we organize a charity campaign to help poor families?',
        nhqra: 'يُو شُودْ پْـرُوتِيكْتْ نِيتْشُرْ، آَنْدْ وَاي دُونْتْ وِي أُورْقَانَايْز إِ تْشَارِيتِي كَامْپِينْ تُو هِيلْپْ پُورْ فَا مِيلِيزْ؟',
        ar: 'ينبغي عليك حماية الطبيعة، ولِمَ لا ننظم حملة تضامنية خيرية لمساعدة العائلات المعوزة؟',
        context: 'Expressing advice (should) and suggestions (why don\'t we)'
      }
    ]
  },
  {
    id: 'm4am_s3_l32_listen_do2',
    name: '32 - I Listen and Do 2: Environmental Protection & Recycling',
    category: 'الفصل الثالث • 4AM',
    icon: '🌱',
    description: 'الاستماع إلى تسجيل حول التلوث البيئي، تدوير البلاستيك، والحفاظ على المياه والمساحات الخضراء.',
    academicModule: 'Sequence 3: Environmental Awareness (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'المفردات: pollution, rubbish, plastic, water, recycling, protect, reduce, reuse, clean.',
    practiceTip: 'اربط المشكلة بالحل وسجل اقتراحين للحد من النفايات البلاستيكية في مدرستك.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_32_1',
        en: 'Pollution is dangerous; we should reduce plastic waste and plant more trees in our towns.',
        nhqra: 'پُولْيُوشَنْ إِزْ دِينْجِرَسْ؛ وِي شُودْ رِيدْيُوسْ پْلاَسْتِيكْ وِيْسْتْ آَنْدْ پْلاَنْتْ مُورْ تْـرِيزْ إِنْ آوَر تَاوْنْز.',
        ar: 'التلوث خطر داهم؛ ينبغي علينا تقليل النفايات البلاستيكية وغرس المزيد من الأشجار في مدننا.',
        context: 'Eco-citizenship and environmental awareness'
      }
    ]
  },
  {
    id: 'm4am_s3_l33_grammar2',
    name: '33 - My Grammar Tools 2: Conditional Type 1 (If-Clause)',
    category: 'الفصل الثالث • 4AM',
    icon: '🔮',
    description: 'استعمال الشرط من النوع الأول: If + Present Simple, will + Verb (النتائج الحقيقية الممكنة).',
    academicModule: 'Sequence 3: Conditional Type 1 (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'القاعدة: If we protect nature, we will live in a clean environment. النفي: If we don\'t recycle, pollution will increase.',
    practiceTip: 'أكمل في كراسك: If I study hard, I will... / If we plant trees, nature will...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_33_1',
        en: 'If we protect nature, we will live in a healthier and cleaner environment.',
        nhqra: 'إِفْ وِي پْـرُوتِيكْتْ نِيتْشُرْ، وِي وِيلْ لِيڤْ إِنْ إِ هِيلْثِيَر آَنْدْ كْلِينِرْ إِنْڤَايْرُونْمَنْتْ.',
        ar: 'إذا حافظنا على الطبيعة، فسنعيش في بيئة أكثر صحة ونظافة.',
        context: 'Conditional Type 1 rule application'
      },
      {
        id: 'm4_33_2',
        en: 'If you study hard throughout the year, you will pass the BEM exam with flying colours.',
        nhqra: 'إِفْ يُو سْتَادِي هَارْدْ ثْـرُوآوْتْ ذَا يِيرْ، يُو وِيلْ پَاسْ ذَا بِي إِي إِمْ إِقْزَامْ وِذْ فْلاَيِينغ كُولُورْز.',
        ar: 'إذا اجتهدت وثابرت طوال السنة، فستجتاز امتحان شهادة BEM بتفوق ونجاح باهر.',
        context: 'Conditional Type 1 for academic encouragement'
      }
    ]
  },
  {
    id: 'm4am_s3_l34_pronunciation',
    name: '34 - My Pronunciation Tools: Pronunciation of Final -s / -es',
    category: 'الفصل الثالث • 4AM',
    icon: '🔊',
    description: 'قواعد نطق نهاية الجمع والفعل في المضارع (-s / -es): الحالات الثلاث /s/ و /z/ و /ɪz/.',
    academicModule: 'Sequence 3: Final -s Pronunciation (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: '/s/ بعد الأصوات المهموسة (p, t, k, f, th) | /z/ بعد الأصوات المجهورة وحروف العلة | /ɪz/ بعد الصفير (s, z, sh, ch, x, ge).',
    practiceTip: 'صنف في كراسك: books (/s/), trees (/z/), watches (/ɪz/). سؤال أساسي في شهادة BEM!',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_34_1',
        en: 'Books and streets end in /s/; trees and bags end in /z/; washes and boxes end in /ɪz/.',
        nhqra: 'بُوكْسْ آَنْدْ سْتـرِيتْسْ إِنْدْ إِنْ /s/؛ تْـرِيزْ آَنْدْ بَاقْزْ إِنْدْ إِنْ /z/؛ وُوشِيزْ آَنْدْ بُوكْسِيزْ إِنْدْ إِنْ /ɪz/.',
        ar: 'نهايات -s: تَنتهي books بـ /s/، و trees بـ /z/، و washes بـ /ɪz/.',
        context: 'BEM Exam benchmark: classifying final -s / -es sounds'
      }
    ]
  },
  {
    id: 'm4am_s3_l35_i_pronounce',
    name: '35 - I Pronounce: Awareness Slogans & Clear Posters',
    category: 'الفصل الثالث • 4AM',
    icon: '📢',
    description: 'قراءة شعارات وملصقات تحسيسية بصوت واضح ونبر مؤثر يخدم الرسالة التوعوية.',
    academicModule: 'Sequence 3: I Pronounce (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'النبر التوكيدي في الشعارات: SAVE water! PLANT trees! PROTECT nature!',
    practiceTip: 'اقرأ الملصق التحسيسي بصوت جهوري مقنع وسجل قراءتك في المنصة.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_35_1',
        en: 'We protect public parks, people recycle plastic bags, and our community watches over nature.',
        nhqra: 'وِي پْـرُوتِيكْتْ پَابْلِيكْ پَارْكْسْ، پِيپْلْ رِيسَايْكْلْ پْلاَسْتِيكْ بَاقْزْ، آَنْدْ آوَر كُومْيُونِيتِي وُوتْشِيزْ أُوڤِرْ نِيتْشُرْ.',
        ar: 'نحن نحمي الحدائق العامة، والناس يعيدون تدوير أكياس البلاستيك، ومجتمعنا يرعى الطبيعة.',
        context: 'Fluency in sentences containing varied -s sounds'
      }
    ]
  },
  {
    id: 'm4am_s3_l36_practise2',
    name: '36 - I Practise 2: Expressing Opinions and Agreeing/Disagreeing',
    category: 'الفصل الثالث • 4AM',
    icon: '🗣️',
    description: 'التعبير عن الرأي والموافقة والاعتراض: I think, I agree, I disagree, In my opinion.',
    academicModule: 'Sequence 3: Expressing Opinions (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'أفعال التفضيل: I like helping / I enjoy voluntary work / I dislike pollution / I disagree with wasting water.',
    practiceTip: 'مارس حواراً مع زميلك: What do you think about recycling? - I think it is useful.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_36_1',
        en: 'I enjoy voluntary work and I believe that protecting public spaces is our collective responsibility.',
        nhqra: 'آي إِنْجُوي ڤُولَنْتَرِي وِيرْكْ آَنْدْ آي بِلِيڤْ ذَاتْ پْـرُوتِيكْتِينغ پَابْلِيكْ سْپِيسِيزْ إِزْ آوَر كُولِيكْتِيڤ رِيسْپُونْسِيبِيلِيتِي.',
        ar: 'أنا أستمتع بالعمل التطوعي وأؤمن بأن حماية الفضاءات والمرافق العامة هي مسؤوليتنا الجماعية.',
        context: 'Expressing civic opinions and civic responsibility'
      }
    ]
  },
  {
    id: 'm4am_s3_l37_listen_do3',
    name: '37 - I Listen and Do 3: Charity Campaigns & Volunteering',
    category: 'الفصل الثالث • 4AM',
    icon: '🎁',
    description: 'فهم حملة تضامنية ومساعدة كبار السن وجمع التبرعات (charity, donation, volunteer).',
    academicModule: 'Sequence 3: Charity Work (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'النماذج: We can collect clothes. / We can help poor families. / We will do it on [date].',
    practiceTip: 'خطط في كراسك لعمل خيري مدرسي: Our charity action is... / We will help...',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_37_1',
        en: 'During Ramadan, volunteers collect food and clothes to distribute to families in need.',
        nhqra: 'دْيُورِينغ رَمَضَانْ، ڤُولَنْتِيرْز كُولِيكْتْ فُودْ آَنْدْ كْلُوذْز تُو دِيسْتْـرِيبْيُوتْ تُو فَا مِيلِيزْ إِنْ نِيدْ.',
        ar: 'خلال شهر رمضان الفضيل، يجمع المتطوعون الأغذية والملابس لتوزيعها على العائلات المحتاجة.',
        context: 'Algerian solidarity traditions and charity work'
      }
    ]
  },
  {
    id: 'm4am_s3_l38_read_do',
    name: '38 - I Read and Do: Active Citizenship Text Analysis',
    category: 'الفصل الثالث • 4AM',
    icon: '📖',
    description: 'قراءة نص حول مبادرة بيئية أو مواطن قدوة، واستخراج التعليمات والحلول وجمل الشرط.',
    academicModule: 'Sequence 3: I Read and Do (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'تحليل النص: تحديد المشكلة، استخراج جمل الأمر، استخراج جمل الشرط If، وتلخيص المقترحات.',
    practiceTip: 'اكتب في كراسك: If people cooperate, our community will become cleaner.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_38_1',
        en: 'When young citizens cooperate with local authorities, they transform dirty spaces into green parks.',
        nhqra: 'وِينْ يَانغ سِيتِيزِنْز كُووپِرِيتْ وِذْ لُوكَل أُوثُورِيتِيزْ، ذِي تْـرَانْسْفُورْم دِيرْتِي سْپِيسِيزْ إِنْتُو قْـرِين پَارْكْسْ.',
        ar: 'عندما يتعاون المواطنون الشباب مع السلطات المحلية، فإنهم يحولون المساحات المهملة إلى حدائق خضراء غناء.',
        context: 'Active youth citizenship text analysis'
      }
    ]
  },
  {
    id: 'm4am_s3_l39_think_write',
    name: '39 - I Think and Write: Awareness Letter or Campaign Poster',
    category: 'الفصل الثالث • 4AM',
    icon: '✍️',
    description: 'تحرير رسالة توعوية أو ملصق تحسيسي يتضمن المشكلة، 4 حلول، تعليمات أمر، وجملة شرطية If.',
    academicModule: 'Sequence 3: I Think and Write (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'نموذج الرسالة: Dear friends... We should keep it clean... Do not throw rubbish... If we work together...',
    practiceTip: 'صمم في كراسك ملصقاً توعوياً تحت شعار: KEEP OUR ENVIRONMENT CLEAN!',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_39_1',
        en: 'Dear friends, our neighbourhood is dirty; let us clean it and plant trees so we can live in peace.',
        nhqra: 'دِيرْ فْـرِينْدْز، آوَر نِيبُورْهُودْ إِزْ دِيرْتِي؛ لِيتْ أَسْ كْلِينْ إِتْ آَنْدْ پْلاَنْتْ تْـرِيزْ سُو وِي كَانْ لِيڤْ إِنْ پِيسْ.',
        ar: 'أعزائي الأصدقاء، حينا يحتاج منا إلى عناية ونظافة؛ فهيا بنا ننظفه ونغرس الأشجار لنعيش في أمان وجمال.',
        context: 'Awareness letter model for civic campaign'
      }
    ]
  },
  {
    id: 'm4am_s3_l40_project',
    name: '40 - Review & Project: Eco-Citizen Campaign for Clean School',
    category: 'الفصل الثالث • 4AM',
    icon: '🏆',
    description: 'المشروع الثالث: إنجاز حملة تحسيسية حول حماية البيئة وترشيد استهلاك الماء ونظافة المؤسسة.',
    academicModule: 'Sequence 3: Eco-Citizen Project (ONPS)',
    academicSource: 'كتاب الإنجليزية الرسمي My Book of English 4AM • وزارة التربية الوطنية',
    grammarNotes: 'عناصر الحملة: شعار جذاب، بيان المشكلة، 4 حلول، 3 تعليمات، جملتان باستعمال If، وعرض شفهي.',
    practiceTip: 'اعرض ملصق الحملة أمام أساتذة وتلاميذ المؤسسة مع تقديم حلول عملية قابلة للتطبيق.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_40_1',
        en: 'Save water, plant trees, recycle plastic, and remember: If we protect nature, we protect our future.',
        nhqra: 'سِيڤْ وُوتِرْ، پْلاَنْتْ تْـرِيزْ، رِيسَايْكْلْ پْلاَسْتِيكْ، آَنْدْ رِيمِيمْبِرْ: إِفْ وِي پْـرُوتِيكْتْ نِيتْشُرْ، وِي پْـرُوتِيكْتْ آوَر فْيُوتْشُرْ.',
        ar: 'اقتصد في الماء، واغرس الأشجار، وأعد تدوير البلاستيك، وتذكر دوماً: إذا حمينا الطبيعة، فإننا نحمي مستقبلنا.',
        context: 'Campaign slogan combining imperative and conditional If'
      }
    ]
  },

  // =========================================================================
  // المراجعة النهائية لشهادة BEM • FINAL REVIEW & REMEDIATION (41 - 47)
  // =========================================================================
  {
    id: 'm4am_s4_l41_bem_listening',
    name: '41 - BEM Final Review: Comprehensive Listening & Auditory Analysis',
    category: 'المراجعة النهائية BEM • 4AM',
    icon: '🎧',
    description: 'نصوص استماع مركبة (معالم، شخصيات، تجارب، قضايا مجتمعية) وأسئلة الفكرة العامة والتفاصيل.',
    academicModule: 'BEM Exam Skills: Listening & Oral Comprehension • وزارة التربية الوطنية',
    academicSource: 'مواضيع ونماذج امتحان شهادة التعليم المتوسط (BEM) الرسمية',
    grammarNotes: 'استخراج الفكرة العامة، الكلمات المفتاحية، واستخلاص الإجابات المباشرة وغير المباشرة.',
    practiceTip: 'سجل إجابة شفهية مدتها 30 إلى 60 ثانية تلخص بها المقطع المسموع بدقة.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_41_1',
        en: 'Listen carefully for dates, names of places, and key actions to identify the general idea of the text.',
        nhqra: 'لِيسْنْ كِيرْفُولِي فُورْ دِيتْسْ، نِيمْز أُوڤ پْلِيسِيزْ، آَنْدْ كِي آكْشَنزْ تُو آيْدِينْتِيفَاي ذَا جِينِرَلْ آيْدِيَا أُوڤ ذَا تِيكْسْتْ.',
        ar: 'استمع بتركيز للتواريخ وأسماء الأماكن والأفعال المفتاحية لتحديد الفكرة العامة للنص بدقة.',
        context: 'Listening strategy for official exam success'
      }
    ]
  },
  {
    id: 'm4am_s4_l42_bem_pronunciation',
    name: '42 - BEM Final Review: Pronunciation Mastery (-ed, -s, Stress)',
    category: 'المراجعة النهائية BEM • 4AM',
    icon: '🔤',
    description: 'مراجعة شاملة لأسئلة النطق الرسمية في BEM: نهايات -ed و -s والمقاطع المنبورة والتمييز الصوتي.',
    academicModule: 'BEM Exam Skills: Phonetics & Pronunciation (ONPS)',
    academicSource: 'مواضيع ونماذج امتحان شهادة التعليم المتوسط (BEM) الرسمية',
    grammarNotes: 'جداول التصنيف الصوتي الثلاثية الإلزامية في موضوع شهادة BEM.',
    practiceTip: 'تدرب على حل 10 أسئلة تصنيف من امتحانات BEM للسنوات السابقة دون خطأ.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_42_1',
        en: 'Classify the words according to the pronunciation of their final -ed: /t/, /d/, /ɪd/.',
        nhqra: 'كْلاَسِيفَاي ذَا وُورْدزْ أَكُورْدِينغ تُو ذَا پْـرُونَنْسِيِيشَنْ أُوڤ ذِيرْ فَايْنَل -ed: /t/، /d/، /ɪd/.',
        ar: 'صنف الكلمات حسب نطق نهايتها -ed: صيغة السؤال الأكثر تكراراً في BEM.',
        context: 'Official BEM phonetics question rubric'
      }
    ]
  },
  {
    id: 'm4am_s4_l43_bem_tenses',
    name: '43 - BEM Final Review: Tenses & Time Relations Masterclass',
    category: 'المراجعة النهائية BEM • 4AM',
    icon: '⏰',
    description: 'المراجعة الشاملة للأزمنة وتصريف الأفعال: Present Simple, Past Simple, Future Simple.',
    academicModule: 'BEM Exam Skills: Verb Tenses & Conjugation',
    academicSource: 'مواضيع ونماذج امتحان شهادة التعليم المتوسط (BEM) الرسمية',
    grammarNotes: 'تدريبات تصحيح الأفعال بين قوسين: Put the verbs in brackets in the correct tense.',
    practiceTip: 'ركز على مؤشرات الزمن: yesterday, last week, ago (Past) / every day, always (Present) / tomorrow, if (Future).',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_43_1',
        en: 'I study English every day; yesterday I studied historical landmarks, and tomorrow I will pass my exam.',
        nhqra: 'آي سْتَادِي إِنْقْلِيشْ إِڤْرِي دِي؛ يِيسْتِرْدِي آي سْتَادِيدْ هِيسْتُورِيكَل لاَنْدْمَارْكْسْ، آَنْدْ تُومُورُو آي وِيلْ پَاسْ مَاي إِقْزَامْ.',
        ar: 'أدرس الإنجليزية كل يوم؛ وبالأمس درست المعالم التاريخية، وغداً سأجتاز امتحاني بنجاح.',
        context: 'Three-tense mastery synthesis'
      }
    ]
  },
  {
    id: 'm4am_s4_l44_bem_grammar',
    name: '44 - BEM Final Review: Grammar & Sentence Transformations',
    category: 'المراجعة النهائية BEM • 4AM',
    icon: '🧩',
    description: 'مراجعة شاملة لجميع التراكيب: المبني للمجهول، المقارنة والتفضيل، الشرط Type 1، والأمر والنصيحة.',
    academicModule: 'BEM Exam Skills: Grammar Mastery & Sentence Syntax',
    academicSource: 'مواضيع ونماذج امتحان شهادة التعليم المتوسط (BEM) الرسمية',
    grammarNotes: 'التحويلات: Active -> Passive / Adjective -> Comparative & Superlative / Advice with should.',
    practiceTip: 'حل تمارين إعادة الصياغة (Sentence Transformation): Re-write sentence (b) so that it means the same as (a).',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_44_1',
        en: 'The landmark was built in 1982. It is more famous than other monuments because of its history.',
        nhqra: 'ذَا لاَنْدْمَارْك وَازْ بِلْتْ إِنْ نَايْنْتِينْ إِيتِي تُو. إِتْ إِزْ مُورْ فِيمَسْ ذَانْ أَذَرْ مُونْيُومَنْتْسْ بِيكُوزْ أُوڤ إِتْسْ هِيسْتُورِي.',
        ar: 'شُيّد المعلم عام 1982. وهو أكثر شهرة من بقية النصب الأخرى بفضل تاريخه العريق.',
        context: 'Synthesizing passive voice with comparative'
      }
    ]
  },
  {
    id: 'm4am_s4_l45_bem_reading_writing',
    name: '45 - BEM Final Review: Reading & Situation of Integration Workshop',
    category: 'المراجعة النهائية BEM • 4AM',
    icon: '📝',
    description: 'استراتيجيات فهم المكتوب وتحرير الوضعية الإدماجية (Situation of Integration) للحصول على 6/6.',
    academicModule: 'BEM Exam Skills: Written Production & Integration',
    academicSource: 'مواضيع ونماذج امتحان شهادة التعليم المتوسط (BEM) الرسمية',
    grammarNotes: 'معايير تقويم الوضعية: الوجاهة (Relevance)، الانسجام (Coherence)، سلامة اللغة (Correct language)، والإتقان (Excellence).',
    practiceTip: 'تدرب على كتابة: وصف معلم، سيرة شخصية، سرد تجربة، ورسالة تحسيسية بمراعاة عدد الكلمات وعلامات الوقف.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_45_1',
        en: 'Always respect the topic, use appropriate connectors, check punctuation, and avoid spelling mistakes.',
        nhqra: 'أُولْوِيزْ رِيسْپِيكْتْ ذَا تُوپِيكْ، يُوزْ أَپْـرُو پْـرِيِيتْ كُونِيكْتُورْز، تْشِيكْ پَانْكْتْشُوِيشَنْ، آَنْدْ أَڤُويْدْ سْپِيلِينغ مِيسْتِيكْسْ.',
        ar: 'احترم دائماً نص الموضوع، واستعمل روابط منطقية مناسبة، وتحقق من علامات الوقف، وتجنب الأخطاء الإملائية.',
        context: 'Criteria for scoring full marks in BEM written production'
      }
    ]
  },
  {
    id: 'm4am_s4_l46_bem_mock_exam',
    name: '46 - BEM Mock Exam: Full Practice Test (موضوع تجريبي كامل)',
    category: 'المراجعة النهائية BEM • 4AM',
    icon: '🎯',
    description: 'امتحان تجريبي كامل يحاكي ورقة BEM الرسمية: فهم المقروء، القواعد والصوتيات، والوضعية الإدماجية.',
    academicModule: 'Official BEM Mock Exam • شهادة التعليم المتوسط الرسمية',
    academicSource: 'الديوان الوطني للامتحانات والمسابقات (ONEC) ووزارة التربية الوطنية',
    grammarNotes: 'الجزء الأول: Reading Comprehension (7 pts) + Mastery of Language (7 pts). الجزء الثاني: Situation of Integration (6 pts).',
    practiceTip: 'اضبط المؤقت لمدة ساعة ونصف وأجب عن كامل الموضوع بتركيز وهدوء دون الاستعانة بالدفتر.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_46_1',
        en: 'Part One: Reading Comprehension and Mastery of Language; Part Two: Situation of Integration.',
        nhqra: 'پَارْتْ وَانْ: رِيدِينغ كُومْپْـرِيهِينْشَنْ آَنْدْ مَاسْتِرِي أُوڤ لاَنْقْوِيدْج؛ پَارْتْ تُو: سِيتْشُوِيشَنْ أُوڤ إِنْتِيقْـرِيشَنْ.',
        ar: 'الجزء الأول: فهم النص والتحكم في اللغة (14 نقطة)؛ الجزء الثاني: الوضعية الإدماجية (6 نقاط).',
        context: 'BEM Exam standard two-part structure'
      }
    ]
  },
  {
    id: 'm4am_s4_l47_bem_remediation',
    name: '47 - BEM Remediation & Success Guidance (المعالجة البيداغوجية)',
    category: 'المراجعة النهائية BEM • 4AM',
    icon: '🌟',
    description: 'معالجة الأخطاء الشائعة، نصائح إدارة الوقت في قاعة الامتحان، واستراتيجيات التفوق والحصول على أعلى علامة.',
    academicModule: 'Pedagogical Remediation & Final Guidance • وزارة التربية الوطنية',
    academicSource: 'التوجيهات التربوية لمفتشي مادة اللغة الإنجليزية للطور المتوسط',
    grammarNotes: 'تشخيص وتصحيح: أخطاء الأزمنة، خلط أصوات -ed و -s، المبني للمجهول، وبناء الجمل المركبة.',
    practiceTip: 'راجع بطاقات التلخيص السريعة ونظم أفكارك وثق في قدراتك لنيل شهادة BEM بمعدل مشرف.',
    stageTag: '4AM',
    targetLevel: 'middle',
    targetYear: '4AM',
    items: [
      {
        id: 'm4_47_1',
        en: 'With continuous practice, dedication, and self-confidence, success in the BEM exam is guaranteed.',
        nhqra: 'وِذْ كُونْتِينْيُوَسْ پْـرَاكْتِيسْ، دِيدِيكِيشَنْ، آَنْدْ سِيلْف كُونْفِيدِينْسْ، سَاكْسِيسْ إِنْ ذَا بِي إِي إِمْ إِقْزَامْ إِزْ قَارَانْتِيدْ.',
        ar: 'بالممارسة المستمرة والاجتهاد والثقة بالنفس، يكون النجاح والتفوق في شهادة BEM مضموناً بإذن الله.',
        context: 'Encouragement and final confidence-building message'
      }
    ]
  }
];
