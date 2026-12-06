import { Lesson } from '../types';

/**
 * وثيقة المقرر السنوي الرسمي لمادة اللغة الإنجليزية
 * السنة الثالثة من التعليم المتوسط (3AM) — وزارة التربية الوطنية (الجمهورية الجزائرية الديمقراطية الشعبية)
 * الكتاب المدرسي الرسمي: My Book of English – Middle School Year Three (ENAG Editions)
 * السنة الدراسية: 2025 – 2026
 */
export const MIDDLE_3AM_OFFICIAL_DOCUMENT = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'المقرر السنوي لمادة اللغة الإنجليزية — السنة الثالثة متوسط (3AM)',
  educationalLevel: 'السنة الثالثة متوسط (3AM)',
  phase: 'الطور المتوسط',
  officialTextbook: 'My Book of English – Middle School Year Three (الطبعة المعتمدة من وزارة التربية الوطنية – ENAG Editions)',
  academicYear: '2025 – 2026',
  approach: 'المنهاج بالمقاربة بالكفاءات (Approche par les compétences)',
  targetLevelCEFR: 'الفترة (A2) من الإطار الأوروبي المرجعي للغات (CEFR) – تثبيت وتعميق A1 مع الانتقال التدريجي نحو A2',
  weeklyHours: 'ساعتان أسبوعيًا (3 حصص × 35 دقيقة تقريبًا)، ما يعادل نحو 66–70 حصة في السنة الدراسية',
  totalSequences: 4,
  totalTerms: 3,

  // ثانياً: أهداف تدريس الإنجليزية في الطور المتوسط (كما وردت في المنهاج الرسمي)
  objectives: [
    'تمكين المتعلم من التواصل شفهيًا وكتابيًا في مواقف حياتية بسيطة (التفاعل الشفوي، إنتاج رسائل بسيطة وشخصية مناسبة لموقف التواصل).',
    'تمكين المتعلم من فهم واستيعاب النصوص السمعية والبصرية والمكتوبة (الاستماع والقراءة، والتفاعل مع المكتوب والمسموع).',
    'تنمية الكفاءة الثقافية: التعريف بالثقافة الوطنية (التراث الجزائري: الإمزاد، الآلات الموسيقية، التراث الروماني...) وإكساب ثقافة الغير والانفتاح على العالم.',
    'تنمية الكفاءات العرضية (transversales): التعلم الذاتي، التعاون، التكنولوجيا، المواطنة والقيم.'
  ],

  // ثالثاً: الهيكل العام للكتاب المدرسي
  textbookStructure: {
    totalPages: 160,
    contentPages: 'من الصفحة 10 إلى الصفحة 146',
    sequencesCount: 4,
    lessonComponents: [
      { name: 'I listen and do', nature: 'استقبالي', skill: 'الاستماع والفهم' },
      { name: 'I read and do', nature: 'استقبالي', skill: 'القراءة (نص أو نصان) والفهم والاستيعاب' },
      { name: 'I think and write', nature: 'إنتاجي', skill: 'الكتابة الموجهة' },
      { name: 'I learn to integrate', nature: 'إدماجي', skill: 'المهمة الإدماجية (الإنتاج الحر المرتبط بالمشروع)' },
      { name: 'I practise', nature: 'لغوي', skill: 'القواعد (Grammar Tools)' },
      { name: 'I pronounce', nature: 'لغوي', skill: 'الصوتيات (Phonetics)' },
      { name: 'Now I can', nature: 'تقويمي', skill: 'التقويم الذاتي للمقطع' },
      { name: 'مشروع نهاية المقطع', nature: 'إدماجي', skill: 'إنجاز منتوج (Production)' }
    ]
  },

  // رابعاً: المقاطع التعلمية الأربعة بالتفصيل
  sequencesDetailed: [
    {
      sequenceNum: 1,
      nameEn: 'Sequence 1: Me, My Abilities, My Interests and My Personality',
      nameAr: 'أنا، قدراتي، اهتماماتي وشخصيتي',
      term: 'الفصل الأول',
      pages: 'ص 10 – ص 40',
      textThemes: [
        'الطفولة والذكريات (souvenirs d\'enfance) — الاستماع إلى نص عن طفولة لاعب كرة قدم مشهور.',
        'نص عن الآلات الموسيقية الجزائرية من مختلف المناطق (درس I practise – ص24-26).',
        'نص قرائي حول ثقافة الإمزاد (Imzad – التراث الثقافي غير المادي الجزائري) – ص34-36.'
      ],
      lexis: 'القدرات والمهارات، الاهتمامات، صفات الشخصية، أسماء الآلات الموسيقية، أنماط اللباس وأسماء الملابس (styles of clothing).',
      grammar: [
        'أدوات الترتيب والتسلسل: first / secondly / … finally.',
        'أدوات الربط: الإضافة (and)، المقابلة والتعارض (but / while).',
        'صفة المقارنة (The comparative): adj+er than / more + adj + than / less + adj + than (للصفات القصيرة والطويلة).'
      ],
      pronunciation: 'تدريبات نطق مرتبطة بالمفردات والجمل المستهدفة في المقطع.',
      production: 'كتابة نص قصير عن الذات (القدرات والاهتمامات والصفات)، ثم المهمة الإدماجية ومشروع المقطع (منتوج يقدّم المتعلم فيه نفسه).'
    },
    {
      sequenceNum: 2,
      nameEn: 'Sequence 2: Me and My Life Styles (Me and Lifestyles)',
      nameAr: 'أنا وأنماط العيش',
      term: 'الفصل الثاني',
      pages: 'ص 41 – ص 72',
      textThemes: [
        'التراث الروماني في جميلة (ولاية سطيف) – نص قرائي/تمارين حول المواقع الأثرية.',
        'أنماط العيش والموضة لدى المراهقين (styles of life – modes et style de vie des ados).',
        'الحيوانات وأنماط حياتها: أسماء الحيوانات الأليفة والبرية (domestic/wildlife – jungle, forest, desert)، والأنواع المحمية (protected species).'
      ],
      lexis: 'الحيوانات (الأليفة والبرية: الغابة/jungle، الغابة/forest، الصحراء/desert)، مفردات اللباس وأنماطه، مفردات أنماط الحياة.',
      grammar: [
        'الأفعال الناقصة (Modal verbs): must / should للوجوب القوي والوجوب الخفيف (strong and mild obligation).',
        'can / may لطلب الإذن والطلب بأدب (permission / polite request).'
      ],
      pronunciation: 'تدريبات نطق مرتبطة بالمفردات المستهدفة.',
      production: 'وصف أنماط العيش، كتابة نص حول الحيوانات وأنماط حياتها، ثم مشروع المقطع الإدماجي.'
    },
    {
      sequenceNum: 3,
      nameEn: 'Sequence 3: Me and the Scientific World',
      nameAr: 'أنا والعالم العلمي',
      term: 'الفصل الثاني / الثالث',
      pages: 'ص 73 – ص 108',
      textThemes: [
        'الاكتشافات في العلم والتكنولوجيا وشخصيات علمية ورياضية كبرى (grandes figures scientifiques et sportives).',
        'نص حول عالم جزائري (Dr. Bourouis) – بطاقة تعريفية تُستغل لاحقًا في الدرس الإدماجي.'
      ],
      lexis: 'مصطلحات علمية وتكنولوجية، مفردات السير الذاتية (المهنة، الإنجازات، الجوائز...).',
      grammar: [
        'used to (الشبه الناقص): للتعبير عن عادة أو حالة في الماضي (الصيغة الموجبة).',
        'الجمل الوصلية (Relative clauses): الضمائر who / which.',
        'بنية المبني للمجهول الخفيف: to be made of / to be made in.'
      ],
      pronunciation: 'تدريبات نطق مرتبطة بالمقطع.',
      production: 'المهمة الإدماجية المعتمدة (ص103): مناسبة «اليوم الوطني للمخترعين» في الجزائر، يكتب المتعلم السيرة الذاتية للدكتور بورويس انطلاقًا من بطاقة التعريف، ويعرضها في مكتبة عمومية احتفاءً بالمناسبة (الأعمال الفائزة تُكافأ). ثم مشروع المقطع.'
    },
    {
      sequenceNum: 4,
      nameEn: 'Sequence 4: Me and the Environment',
      nameAr: 'أنا والمحيط',
      term: 'الفصل الثالث',
      pages: 'ص 109 – ص 146',
      textThemes: [
        'احترام البيئة وحمايتها (respect et protection de l\'environnement).',
        'وسائل النقل (les moyens de transport) والأنواع المحمية.',
        'قرية المتعلم ومحيطه القريب (son village).'
      ],
      lexis: 'مفردات البيئة (التلوث، الحماية، إعادة التدوير...)، وسائل النقل، مفردات المحيط القروي والطبيعي.',
      grammar: [
        'تثبيت وإدماج ما سبق من قواعد السنة (المقارنة، الأفعال الناقصة، which/who، used to) في سياقات بيئية جديدة.'
      ],
      pronunciation: 'تدريبات النطق والتنغيم والإيقاع في الجمل البيئية التوجيهية.',
      production: 'نصوص حول حماية البيئة، ثم مشروع المقطع (منتوج توعوي حول المحيط).'
    }
  ],

  // خامساً: التوزيع السنوي للمقرر (سنة دراسية ≈ 33 أسبوع)
  yearlyPlan: [
    {
      term: 'الفصل الأول',
      weeks: 'الأسابيع 1–2',
      activities: 'تمهيد بداية السنة + تقويم تشخيصي + تقديم الكتاب والمقاطع',
      evaluation: 'تقويم تشخيصي'
    },
    {
      term: 'الفصل الأول',
      weeks: 'الأسابيع 3–6',
      activities: 'المقطع 1 الاستماع + القراءة (النص الأول)',
      evaluation: 'تقويم تكويني'
    },
    {
      term: 'الفصل الأول',
      weeks: 'الأسابيع 7–9',
      activities: 'المقطع 1 القراءة (النص الثاني/الإمزاد) + القواعد + الصوتيات',
      evaluation: 'اختبار فصلي 1'
    },
    {
      term: 'الفصل الأول',
      weeks: 'الأسابيع 10–12',
      activities: 'المقطع 1 الكتابة + الإدماج + مشروع المقطع — بدء المقطع 2',
      evaluation: 'اختبار المقطع 1'
    },
    {
      term: 'الفصل الثاني',
      weeks: 'الأسابيع 13–16',
      activities: 'المقطع 2 الاستماع + القراءة (التراث/الحيوانات)',
      evaluation: 'تقويم تكويني'
    },
    {
      term: 'الفصل الثاني',
      weeks: 'الأسابيع 17–19',
      activities: 'المقطع 2 القواعد (can/may/must/should) + الصوتيات + الإدماج',
      evaluation: 'اختبار فصلي 2'
    },
    {
      term: 'الفصل الثاني',
      weeks: 'الأسابيع 20–22',
      activities: 'مشروع المقطع 2 + المقطع 3 الاستماع والقراءة',
      evaluation: 'اختبار المقطع 2'
    },
    {
      term: 'الفصل الثالث',
      weeks: 'الأسابيع 23–26',
      activities: 'المقطع 3 القراءة + القواعد (which/who – used to – made of/in)',
      evaluation: 'تقويم تكويني'
    },
    {
      term: 'الفصل الثالث',
      weeks: 'الأسابيع 27–29',
      activities: 'المقطع 3 الكتابة والإدماج (السيرة الذاتية) + المشروع — بدء المقطع 4',
      evaluation: 'اختبار فصلي 3'
    },
    {
      term: 'الفصل الثالث',
      weeks: 'الأسابيع 30–33',
      activities: 'المقطع 4 كاملاً + المشروع + المراجعات العامة والتحضير لشهادة التعليم المتوسط (BEM)',
      evaluation: 'اختبار المقطع 3 + BEM'
    }
  ],

  // سادساً: منهاج التقويم المعتمد
  evaluationSystem: [
    { type: 'التقويم التشخيصي', desc: 'في بداية السنة لتقدير المكتسبات القادمة من السنتين الأولى والثانية متوسط.' },
    { type: 'التقويم التكويني', desc: 'مواكبة مستمرة للدروس (أنشطة I practise / I pronounce / Now I can).' },
    { type: 'التقويم التحصيلي', desc: 'ثلاثة اختبارات فصلية (évaluations trimestrielles) بنسبة المعاملات الرسمية، إضافة إلى اختبارات نهاية المقاطع.' },
    { type: 'الاختبار الموحد الإقليمي لـ (BEM)', desc: 'يشمل الفهم المكتوب (نص قرائي مع أسئلة)، الفهم الشفوي (مقطع استماع مع أسئلة)، والإنتاج المكتوب (نص قصير).' }
  ],

  // سابعاً: خلاصة المكتسبات اللغوية لسنة 3 متوسط
  linguisticSkills: [
    {
      component: 'التفاعل الشفوي',
      skills: 'إنتاج رسائل شفوية بسيطة وشخصية ملائمة لموقف التواصل؛ تعلم مفردات صيغية (formules) مرتبطة بالتفاعل: إعطاء الرأي، طلب الإذن، التعبير عن الوجوب، الدعوة والاقتراح...'
    },
    {
      component: 'التفاعل مع المسموع',
      skills: 'فهم نصوص سمعية قصيرة (حوارات، قصص طفولة، مقابلات...) والتفاعل معها وتنفيذ التعليمات.'
    },
    {
      component: 'التفاعل مع المكتوب',
      skills: 'قراءة نصوص متنوعة (قصصية، وصفية، معلوماتية حول العلم والبيئة والتراث) والإجابة عن أسئلة الفهم والاستيعاب.'
    },
    {
      component: 'الإنتاج المكتوب',
      skills: 'إنتاج نصوص قصيرة ومنظمة: نص تعريفي بالذات، وصف أنماط العيش، سيرة ذاتية، نص حول البيئة، مع احترام التسلسل الزمني والترابط.'
    },
    {
      component: 'القواعد (Grammar)',
      skills: 'الروابط التسلسلية (first/secondly/finally)؛ الإضافة (and) والمقابلة (but/while)؛ صفة المقارنة (short and long adjectives)؛ الأفعال الناقصة may/can (الطلب والإذن) و must/should (الوجوب)؛ الشبه الناقص used to؛ الضمائر الواصلة who/which؛ المبني للمجهول الخفيف to be made of / in.'
    },
    {
      component: 'الصوتيات (Phonetics)',
      skills: 'الأصوات والأنماط الصوتية المستهدفة في دروس I pronounce لكل مقطع (تدريب النطق والإيقاع والتنغيم).'
    },
    {
      component: 'الثقافة والمواطنة',
      skills: 'ثقافة وطنية أولاً (الإمزاد، الآلات الموسيقية، التراث الروماني بجميلة، شخصيات علمية جزائرية)، وثقافة الغير والانفتاح على العالم (علماء ومخترعون، حماية البيئة عالميًا).'
    }
  ]
};

/**
 * الدروس والبطاقات التعليمية المعتمدة رسمياً لمنهاج السنة الثالثة متوسط (3AM)
 * مصاغة بدقة وفق المقاطع التعلمية الأربعة للكتاب المدرسي الرسمي My Book of English 3
 */
export const middle3AMLessons: Lesson[] = [
  // =================== المقطع الأول (TERM 1) ===================
  {
    id: 'm3am_seq1_abilities_interests',
    name: 'Sequence 1: Me, My Abilities, My Interests and My Personality (أنا، قدراتي، اهتماماتي وشخصيتي)',
    category: 'الفصل الأول • 3AM',
    icon: '🎻',
    description: 'المقطع الأول (ص 10 – 40): ذكريات الطفولة، الآلات الموسيقية التقليدية، ثقافة الإمزاد (التراث الجزائري غير المادي)، أنماط اللباس، والمقارنة',
    academicModule: 'My Book of English – Middle School Year Three (Seq 1) • وزارة التربية الوطنية',
    academicSource: 'الكتاب المدرسي المعتمد من وزارة التربية الوطنية — طبعة ENAG Editions (2025–2026)',
    grammarNotes: 'أدوات الترتيب (First, secondly, finally)، روابط العطف والمقابلة (and, but, while)، صيغة المقارنة (Comparative of equality and superiority with short and long adjectives: adj+er than / more + adj + than / less + adj + than).',
    practiceTip: 'ركز على نص التراث الجزائري لآلة الإمزاد التارقية وصياغة جمل المقارنة بين الآلات الموسيقية وصفات الشخصية.',
    stageTag: '3AM',
    targetLevel: 'middle',
    targetYear: '3AM',
    items: [
      {
        id: 'm3_s1_1',
        en: 'The Imzad is a traditional Algerian bowed string musical instrument played exclusively by Tuareg women.',
        nhqra: 'ذِي إِمْزَاد إِز إِ تـرَادِيشَنَل أَلْجِيرِيَن بَاوْد سْتـرِينغ مْيُوزِيكَل إِنْسْتـرُومَنْت پـلِيد إِكْسْكْلُوسِيفْلِي بَاي تْوَارِغ وِيمِن.',
        ar: 'الإمزاد هي آلة موسيقية وترية تقليدية جزائرية تُعزف حصرياً من قبل نساء الطوارق (التراث اللامادي لليونسكو).',
        ipa: '/ðiː ˈɪmzæd ɪz ə trəˈdɪʃənl ælˈdʒɪəriən baʊd strɪŋ ˈmjuːzɪkl ˈɪnstrəmənt pleɪd ɪkˈskluːsɪvli baɪ ˈtwɑːreɡ ˈwɪmɪn/',
        context: 'I read and do: Algerian Intangible Cultural Heritage — التراث الثقافي اللامادي الجزائري (ص 34)',
        academicRef: 'My Book of English 3 - Sequence 1 / Imzad Cultural Reading (p. 34)'
      },
      {
        id: 'm3_s1_2',
        en: 'First, I introduce myself; secondly, I talk about my childhood memories, and finally I describe my hobbies.',
        nhqra: 'فِيرْسْت، آي إِنْتـرُودْيُوس مَايْسِيلْف؛ سِيكُونْدْلِي، آي تُوك أَبَاوْت مَاي تْشَايْلْدْهُود مِيمُورِيز، آند فَايْنَلِي آي دِسْكْرَايْب مَاي هُوبِيز.',
        ar: 'أولاً، أعرّف بنفسي؛ ثانياً، أتحدث عن ذكريات طفولتي، وأخيراً أصف هواياتي واهتماماتي.',
        ipa: '/fɜːst aɪ ˌɪntrəˈdjuːs maɪˈself ˈsekəndli aɪ tɔːk əˈbaʊt maɪ ˈtʃaɪldhʊd ˈmeməriz ænd ˈfaɪnəli aɪ dɪˈskraɪb maɪ ˈhɒbiz/',
        context: 'I practise: Sequencers and order markers (first / secondly / finally) — أدوات الترتيب والتسلسل',
        academicRef: 'My Book of English 3 - Sequence 1 / I Practise: Sequencers'
      },
      {
        id: 'm3_s1_3',
        en: 'Riyad is more patient and hardworking than his classmates, while his brother is taller and more energetic.',
        nhqra: 'رِيَاض إِز مُور پِيشَنْت آند هَارْدْوِيرْكِينغ ذَان هِيز كْلاَسْمِيتْس، وَايْل هِيز بْـرَاذَر إِز تُولَر آند مُور إِنِيرْجِيتِيك.',
        ar: 'رياض أكثر صبراً واجتهاداً من زملائه، بينما أخوه أطول قامة وأكثر حيوية ونشاطاً.',
        ipa: '/rɪˈjɑːd ɪz mɔː ˈpeɪʃnt ænd ˈhɑːdˌwɜːkɪŋ ðæn hɪz ˈklɑːsmeɪts waɪl hɪz ˈbrʌðər ɪz ˈtɔːlər ænd mɔːr ˌenəˈdʒetɪk/',
        context: 'The Comparative: Short vs Long Adjectives with "while" — المقارنة للصفات القصيرة والطويلة مع أداة التعارض',
        academicRef: 'My Book of English 3 - Sequence 1 / Grammar: The Comparative (p. 24-26)'
      },
      {
        id: 'm3_s1_4',
        en: 'Algerian folk music uses unique traditional instruments like the gasba, the bendir, and the mandole.',
        nhqra: 'أَلْجِيرِيَن فُوك مْيُوزِيك يُوزِيز يُونِيك تـرَادِيشَنَل إِنْسْتـرُومَنْتس لاَيْك ذَا قَصْبَة، ذَا بَنْدِير، آند ذَا مَنْدُول.',
        ar: 'تستخدم الموسيقى الشعبية الجزائرية آلات تقليدية فريدة مثل القصبة، البندير، والمندول العاصمي.',
        ipa: '/ælˈdʒɪəriən fəʊk ˈmjuːzɪk ˈjuːzɪz juːˈniːk trəˈdɪʃənl ˈɪnstrəmənts laɪk ðə ˈɡæzbə ðə benˈdiːr ænd ðə mænˈdəʊl/',
        context: 'Traditional Algerian musical instruments lexis — مفردات الآلات الموسيقية الجزائرية (ص 24)',
        academicRef: 'My Book of English 3 - Sequence 1 / Algerian Heritage Instruments'
      },
      {
        id: 'm3_s1_5',
        en: 'I am keen on modern fashion and sportswear, but Amina prefers wearing traditional dress during celebrations.',
        nhqra: 'آي آم كِين أُون مُودِرن فَا شِن آند سْپُورْتسْوِير، بَات أَمِينَة پـرِيفِيرز وِيرِينغ تـرَادِيشَنَل دْرِيس دْيُورِينغ سِيلِبْـرِيشَنز.',
        ar: 'أنا شغوف بالموضة المعاصرة والملابس الرياضية، بينما تفضل أمينة ارتداء اللباس التقليدي في المناسبات.',
        ipa: '/aɪ æm kiːn ɒn ˈmɒdn ˈfæʃn ænd ˈspɔːtsweər bʌt əˈmiːnə prɪˈfɜːz ˈweərɪŋ trəˈdɪʃənl dres ˈdjʊərɪŋ ˌselɪˈbreɪʃnz/',
        context: 'Styles of clothing and connectors of contrast (but) — أنماط اللباس وأداة التعارض',
        academicRef: 'My Book of English 3 - Sequence 1 / Clothing styles and interests'
      },
      {
        id: 'm3_s1_6',
        en: 'During my early childhood in our village, I could climb high fig trees and swim across the river.',
        nhqra: 'دْيُورِينغ مَاي إِيرْلِي تْشَايْلْدْهُود إِن آوَر ڤِيلِيدْج، آي كُود كْلاَيْم هَاي فِيع تـرِيز آند سْوِيم أَكْـرُوس ذَا رِيڤِر.',
        ar: 'خلال طفولتي المبكرة في قريتنا، كنت أستطيع تسلق أشجار التين العالية والسباحة عبر النهر.',
        ipa: '/ˈdjʊərɪŋ maɪ ˈɜːli ˈtʃaɪldhʊd ɪn ˈaʊə ˈvɪlɪdʒ aɪ kʊd klaɪm haɪ fɪɡ triːz ænd swɪm əˈkrɒs ðə ˈrɪvər/',
        context: 'Childhood memories and past abilities (could) — ذكريات الطفولة والقدرات في الماضي',
        academicRef: 'My Book of English 3 - Sequence 1 / Childhood memories text'
      }
    ]
  },

  // =================== المقطع الثاني (TERM 2) ===================
  {
    id: 'm3am_seq2_lifestyles_heritage',
    name: 'Sequence 2: Me and My Lifestyles (أنا وأنماط العيش)',
    category: 'الفصل الثاني • 3AM',
    icon: '🏛️',
    description: 'المقطع الثاني (ص 41 – 72): التراث الروماني بجميلة (سطيف)، أنماط عيش وموضة المراهقين، والحيوانات البرية والمحمية (الغابة والصحراء)',
    academicModule: 'My Book of English – Middle School Year Three (Seq 2) • وزارة التربية الوطنية',
    academicSource: 'الكتاب المدرسي المعتمد من وزارة التربية الوطنية — طبعة ENAG Editions (2025–2026)',
    grammarNotes: 'الأفعال الناقصة Modal Verbs: must / should (الوجوب القوي والخفيف strong & mild obligation)، can / may (طلب الإذن والطلب المهذب permission & polite request).',
    practiceTip: 'تدرب على التمييز بين الوجوب الأخلاقي والقانوني (must / should) واستخدام may و can في الحوارات المهذبة.',
    stageTag: '3AM',
    targetLevel: 'middle',
    targetYear: '3AM',
    items: [
      {
        id: 'm3_s2_1',
        en: 'Djemila, located in Setif province, is an ancient Roman archaeological site and a UNESCO World Heritage treasure.',
        nhqra: 'جَمِيلَة، لُوكِيتِد إِن سِطِيف پـرُوڤِينس، إِز آن إِنْشَنْت رُومَان آرْكِيُولُوجِيكَل سَايت آند إِ يُونِيسْكُو وِيرْلْد هِيرِيتِدج تـرِيجَر.',
        ar: 'جميلة، الواقعة في ولاية سطيف، موقع أثري روماني قديم وكنز مصنف ضمن التراث العالمي لليونسكو.',
        ipa: '/dʒeˈmiːlə ləʊˈkeɪtɪd ɪn seˈtiːf ˈprɒvɪns ɪz ən ˈeɪnʃənt ˈrəʊmən ˌɑːkiəˈlɒdʒɪkl saɪt ænd ə juːˈneskəʊ wɜːld ˈherɪtɪdʒ ˈtreʒər/',
        context: 'I read and do: Roman ruins of Djemila (Setif) — التراث الروماني في جميلة (ص 44-46)',
        academicRef: 'My Book of English 3 - Sequence 2 / Djemila archaeological heritage text'
      },
      {
        id: 'm3_s2_2',
        en: 'Visitors must follow the safety rules and should not touch or damage the ancient Roman mosaics.',
        nhqra: 'ڤِيزِيتُورز مَاسْت فُولُو ذَا سِيفْتِي رُولز آند شُود نُوت تَاتش أُور دَامِيدج ذِي إِنْشَنْت رُومَان مُوزِييكْس.',
        ar: 'يجب على الزوار الالتزام بقواعد السلامة، وينبغي عليهم ألا يلمسوا أو يتلفوا الفسيفساء الرومانية القديمة.',
        ipa: '/ˈvɪzɪtəz mʌst ˈfɒləʊ ðə ˈseɪfti ruːlz ænd ʃʊd nɒt tʌtʃ ɔː ˈdæmɪdʒ ðiː ˈeɪnʃənt ˈrəʊmən məʊˈzeɪɪks/',
        context: 'Modals: must (strong obligation) and should (mild obligation/advice) — الوجوب القوي والخفيف',
        academicRef: 'My Book of English 3 - Sequence 2 / Grammar: Modals (must & should)'
      },
      {
        id: 'm3_s2_3',
        en: 'May I take photographs inside the historical museum, please? Yes, you may, but without using the flash.',
        nhqra: 'مِي آي تِيك فُوتُوگـرَافس إِنْسَايْد ذَا هِيسْتُورِيكَل مْيُوزِييَم، پـلِيز؟ يِيس، يُو مِي، بَات وِذَاوْت يُوزِينغ ذَا فـلاَش.',
        ar: 'هل تأذن لي بالتقاط صور داخل المتحف التاريخي من فضلك؟ نعم يمكنك ذلك، لكن دون استخدام الفلاش.',
        ipa: '/meɪ aɪ teɪk ˈfəʊtəɡrɑːfs ɪnˈsaɪd ðə hɪˈstɒrɪkl mjuˈziːəm pliːz jes juː meɪ bʌt wɪðˈaʊt ˈjuːzɪŋ ðə flæʃ/',
        context: 'Polite requests and permission (may / can) — طلب الإذن والطلب المهذب',
        academicRef: 'My Book of English 3 - Sequence 2 / Grammar: can and may for permission'
      },
      {
        id: 'm3_s2_4',
        en: 'The Barbary macaque lives in the oak forests of the Atlas Mountains and is a strictly protected wildlife species in Algeria.',
        nhqra: 'ذَا بَارْبَرِي مَكَاك لِيفْز إِن ذِي أُوك فُورِيسْتس أُوف ذِي أَتْلاَس مَاوْنْتِنز آند إِز إِ سْتـرِيكْتْلِي پـرُوتِيكْتِد وَايْلْدلاَيف سْپِيشِيز إِن أَلْجِيرِيَا.',
        ar: 'يعيش قرد المكاك البربري في غابات البلوط بجبال الأطلس، وهو نوع حيواني بري محمي بصرامة في الجزائر.',
        ipa: '/ðə ˈbɑːbəri məˈkɑːk lɪvz ɪn ðiː əʊk ˈfɒrɪsts ɒv ðiː ˈætləs ˈmaʊntɪnz ænd ɪz ə ˈstrɪktli prəˈtektɪd ˈwaɪldlaɪf ˈspiːʃiːz ɪn ælˈdʒɪəriə/',
        context: 'Wildlife and protected species (forest habitat) — الحيوانات البرية والمحمية (بيئة الغابة)',
        academicRef: 'My Book of English 3 - Sequence 2 / Wildlife: protected species'
      },
      {
        id: 'm3_s2_5',
        en: 'In the Algerian Sahara desert, the fennec fox and the dorcas gazelle have adapted to high temperatures and drought.',
        nhqra: 'إِن ذِي أَلْجِيرِيَن سَاهَارَا دِيزِيرت، ذَا فِينِيك فُوكس آند ذَا دُورْكَاس غَازِيل هَاف أَدَاپْتِد تُو هَاي تِيمْپـرِيتْشَارز آند دْرَاوْت.',
        ar: 'في الصحراء الجزائرية الكبرى، تكيّف ثعلب الفنك وغزال دوركاس مع درجات الحرارة المرتفعة والجفاف.',
        ipa: '/ɪn ðiː ælˈdʒɪəriən səˈhɑːrə ˈdezət ðə ˈfenek fɒks ænd ðə ˈdɔːkəs ɡəˈzel hæv əˈdæptɪd tuː haɪ ˈtemprətʃəz ænd draʊt/',
        context: 'Desert fauna and natural ecosystems — بيئة الصحراء والحيوانات البرية (ص 58)',
        academicRef: 'My Book of English 3 - Sequence 2 / Desert wildlife lexis'
      },
      {
        id: 'm3_s2_6',
        en: 'Teenagers today enjoy healthy active lifestyles, combining balanced nutrition, sports, and outdoor activities.',
        nhqra: 'تِينِيجِيرز تُودِي إِنْجُوي هِيلْثِي أَاكْتِيف لاَيْفْسْتَايْلز، كُومْبَايْنِينغ بَالَنْسْد نْيُوتـرِيشَن، سْپُورْتس، آند آوْتْدُور أَاكْتِيڤِيتِيز.',
        ar: 'يستمتع المراهقون اليوم بأنماط حياة صحية ونشطة، تجمع بين التغذية المتوازنة وممارسة الرياضة والأنشطة في الهواء الطلق.',
        ipa: '/ˈtiːneɪdʒəz təˈdeɪ ɪnˈdʒɔɪ ˈhelθi ˈæktɪv ˈlaɪfstaɪlz kəmˈbaɪnɪŋ ˈbælənst njuːˈtrɪʃn spɔːts ænd ˈaʊtdɔːr ækˈtɪvətiz/',
        context: 'Teenagers lifestyles and healthy habits — أنماط عيش المراهقين والصحة',
        academicRef: 'My Book of English 3 - Sequence 2 / Teenagers lifestyles'
      }
    ]
  },

  // =================== المقطع الثالث (TERM 2 / 3) ===================
  {
    id: 'm3am_seq3_scientific_world',
    name: 'Sequence 3: Me and the Scientific World (أنا والعالم العلمي)',
    category: 'الفصل الثاني • 3AM',
    icon: '🔬',
    description: 'المقطع الثالث (ص 73 – 108): الاكتشافات العلمية والتكنولوجية، سيرة المخترع الجزائري د. عبد الرحيم بورويس، اليوم الوطني للمخترعين، ومبني used to و who/which',
    academicModule: 'My Book of English – Middle School Year Three (Seq 3) • وزارة التربية الوطنية',
    academicSource: 'الكتاب المدرسي المعتمد من وزارة التربية الوطنية — طبعة ENAG Editions (2025–2026)',
    grammarNotes: 'الفعل شبه الناقص used to (للعادات والحالات في الماضي)، الجمل الوصلية (Relative clauses: who للأشخاص / which لغير العاقل)، وبنية المبني للمجهول الخفيف (to be made of / to be made in).',
    practiceTip: 'استغل بطاقة السيرة الذاتية للدكتور عبد الرحيم بورويس لكتابة فقرة متكاملة لمشروع اليوم الوطني للمخترعين (ص 103).',
    stageTag: '3AM',
    targetLevel: 'middle',
    targetYear: '3AM',
    items: [
      {
        id: 'm3_s3_1',
        en: 'Dr. Abderrahim Bourouis is a renowned Algerian engineer and researcher who invented the smart Alzheimer shirt "Wonderkit".',
        nhqra: 'دُوكْتُور عَبْد الرَّحِيم بُورُوِيس إِز إِ رِينَاوْنْد أَلْجِيرِيَن إِنْجِنِير آند رِيسِيرْتْشَر هُو إِنْڤِينْتِد ذَا سْمَارت أَلْزَهَايْمَر شِيرْت "وَانْدِرْكِيت".',
        ar: 'الدكتور عبد الرحيم بورويس مهندس وباحث جزائري بارز هو الذي اخترع القميص الذكي لمرضى الزهايمر «Wonderkit».',
        ipa: '/ˈdɒktə ˌæbdəræˈhiːm bʊˈruːɪs ɪz ə rɪˈnaʊnd ælˈdʒɪəriən ˌendʒɪˈnɪər ænd rɪˈsɜːtʃər huː ɪnˈventɪd ðə smɑːt ˈæltsˌhaɪmə ʃɜːt ˈwʌndəkɪt/',
        context: 'I learn to integrate: Algerian scientist biography for National Inventors Day — السيرة الذاتية للمخترع الجزائري (ص 103)',
        academicRef: 'My Book of English 3 - Sequence 3 / Integration task: Dr. Bourouis Biography'
      },
      {
        id: 'm3_s3_2',
        en: 'People used to write letters by hand, but now they communicate instantly via smartphones and emails.',
        nhqra: 'پِـيپْل يُوزْد تُو رَايت لِيتِيرز بَاي هَانْد، بَات نَاو ذِي كُومْيُونِيكِيت إِنْسْتَنْتْلِي ڤَايَا سْمَارْتفُونز آند إِيمِيلز.',
        ar: 'كان الناس يكتبون الرسائل باليد في الماضي، لكنهم الآن يتواصلون فورياً عبر الهواتف الذكية والبريد الإلكتروني.',
        ipa: '/ˈpiːpl juːst tuː raɪt ˈletəz baɪ hænd bʌt naʊ ðeɪ kəˈmjuːnɪkeɪt ˈɪnstəntli ˈvaɪə ˈsmɑːtfəʊnz ænd ˈiːmeɪlz/',
        context: 'Grammar: "used to" for past habits vs present states — التعبير عن عادات الماضي باستخدام used to',
        academicRef: 'My Book of English 3 - Sequence 3 / Grammar: used to'
      },
      {
        id: 'm3_s3_3',
        en: 'Alexander Fleming was the Scottish scientist who discovered penicillin, which revolutionized modern medicine.',
        nhqra: 'أَلِكْزَانْدَر فـلِيمِينغ وَاز ذَا سْكُوتِيش سَايَنْتِيست هُو دِيسْكَڤِيرد پِينِسِيلِين، وِيتش رِيڤُولْيُوشَنَايْزد مُودِرن مِيدِيسِين.',
        ar: 'كان ألكسندر فليمنغ هو العالم الإسكتلندي الذي اكتشف البنسلين، والذي أحدث ثورة كبرى في الطب الحديث.',
        ipa: '/ˌælɪɡˈzɑːndə ˈflemɪŋ wɒz ðə ˈskɒtɪʃ ˈsaɪəntɪst huː dɪˈskʌvəd ˌpenɪˈsɪlɪn wɪtʃ ˌrevəˈluːʃənaɪzd ˈmɒdn ˈmedsn/',
        context: 'Relative pronouns: "who" (for persons) and "which" (for things) — الضمائر الموصولة who و which',
        academicRef: 'My Book of English 3 - Sequence 3 / Grammar: Relative clauses'
      },
      {
        id: 'm3_s3_4',
        en: 'This digital tablet is made of lightweight aluminum and tempered glass, and it was made in an eco-friendly lab.',
        nhqra: 'ذِيس دِيجِيتَل تَابْلِت إِز مِيد أُوف لاَيْتْوِيت أَلْيُومِينْيَم آند تِيمْپـِيرد غـلاَس، آند إِت وَاز مِيد إِن آن إِيكُو فـرِينْدْلِي لاَب.',
        ar: 'هذا اللوح الرقمي مصنوع من الألمنيوم الخفيف والزجاج المقسّى، وقد صُنع في مختبر صديق للبيئة.',
        ipa: '/ðɪs ˈdɪdʒɪtl ˈtæblət ɪz meɪd ɒv ˈlaɪtweɪt ˌæljəˈmɪniəm ænd ˈtempəd ɡlɑːs ænd ɪt wɒz meɪd ɪn ən ˈiːkəʊ ˈfrendli læb/',
        context: 'Passive structures: to be made of (materials) / to be made in (place) — صيغة الصنع والمصدر',
        academicRef: 'My Book of English 3 - Sequence 3 / Grammar: made of & made in'
      },
      {
        id: 'm3_s3_5',
        en: 'On National Inventors Day, outstanding young Algerian students present innovative prototypes in the public library.',
        nhqra: 'أُون نَاشَنَل إِنْڤِينْتُورز دِي، آوْتْسْتَانْدِينغ يَا نغ أَلْجِيرِيَن سْتْيُودَنْتس پـرِيزِينت إِنُووِيتِيف پـرُوتُوتَايپْس إِن ذَا پَابْلِيك لاَيْبْـرَرِي.',
        ar: 'في اليوم الوطني للمخترعين، يعرض الطلبة الجزائريون المتميزون نماذج أولية مبتكرة في المكتبة العامة.',
        ipa: '/ɒn ˈnæʃnəl ɪnˈventəz deɪ aʊtˈstændɪŋ jʌŋ ælˈdʒɪəriən ˈstjuːdnts prɪˈzent ˈɪnəveɪtɪv ˈprəʊtətaɪps ɪn ðə ˈpʌblɪk ˈlaɪbrəri/',
        context: 'National Inventors Day in Algeria: integration task and awards — اليوم الوطني للمخترعين في الجزائر',
        academicRef: 'My Book of English 3 - Sequence 3 / Project & Integration: National Inventors Day'
      },
      {
        id: 'm3_s3_6',
        en: 'Belkacem Haba is an internationally recognized Algerian scientist with hundreds of patented inventions in microelectronics.',
        nhqra: 'بِلْقَاسِم حَبَّة إِز آن إِنْتِيرْنَاشَنَلِي رِيكُوغْنَايْزد أَلْجِيرِيَن سَايَنْتِيست وِذ هَانْدْرِدز أُوف پَاتِينْتِد إِنْڤِينْشَنز إِن مَايْكْرُوإِيلِيكْتـرُونِيكس.',
        ar: 'بلقاسم حبة هو عالم جزائري معترف به دولياً يمتلك مئات براءات الاختراع في الإلكترونيات الدقيقة.',
        ipa: '/belˈkɑːsem ˈhɑːbə ɪz ən ˌɪntəˈnæʃnəli ˈrekəɡnaɪzd ælˈdʒɪəriən ˈsaɪəntɪst wɪð ˈhʌndrədz ɒv ˈpætntɪd ɪnˈvenʃnz ɪn ˌmaɪkrəʊɪlekˈtrɒnɪks/',
        context: 'Algerian figures in science and modern technology — شخصيات علمية جزائرية معاصرة',
        academicRef: 'My Book of English 3 - Sequence 3 / Scientific world biographies'
      }
    ]
  },

  // =================== المقطع الرابع (TERM 3) ===================
  {
    id: 'm3am_seq4_environment_nature',
    name: 'Sequence 4: Me and the Environment (أنا والمحيط البيئي)',
    category: 'الفصل الثالث • 3AM',
    icon: '🌿',
    description: 'المقطع الرابع (ص 109 – 146): احترام وحماية البيئة، وسائل النقل النظيفة، المحيط القروي وقرية المتعلم، مكافحة التلوث، وإعادة التدوير',
    academicModule: 'My Book of English – Middle School Year Three (Seq 4) • وزارة التربية الوطنية',
    academicSource: 'الكتاب المدرسي المعتمد من وزارة التربية الوطنية — طبعة ENAG Editions (2025–2026)',
    grammarNotes: 'إدماج وتثبيت شامل لقواعد السنة في سياقات بيئية: المقارنة (Cleaner than / More eco-friendly than)، الأفعال الناقصة للواجب البيئي (We must protect / We should recycle)، الضمائر الموصولة (The trees which produce oxygen)، وصيغ التوجيه والأمر.',
    practiceTip: 'أعد ملصقاً توعوياً (Poster) لحماية محيط قريتك أو حيك من النفايات البلاستيكية باستخدام أدوات الإقناع والوجوب.',
    stageTag: '3AM',
    targetLevel: 'middle',
    targetYear: '3AM',
    items: [
      {
        id: 'm3_s4_1',
        en: 'We must protect our local environment by reducing single-use plastic, planting trees, and recycling waste.',
        nhqra: 'وِي مَاسْت پـرُوتِيكت آوَر لُوكَل إِنْڤَايْرُونْمَنْت بَاي رِيدْيُوسِينغ سِينغْل يُوز پـلاَسْتِيك، پـلاَنْتِينغ تـرِيز، آند رِيسَايْكْلِينغ وِيست.',
        ar: 'يجب علينا حماية بيئتنا المحلية من خلال تقليل البلاستيك أحادي الاستخدام، غرس الأشجار، وإعادة تدوير النفايات.',
        ipa: '/wiː mʌst prəˈtekt ˈaʊə ˈləʊkl ɪnˈvaɪrənmənt baɪ rɪˈdjuːsɪŋ ˈsɪŋɡl juːs ˈplæstɪk ˈplɑːntɪŋ triːz ænd ˌriːˈsaɪklɪŋ weɪst/',
        context: 'Respect and protection of the environment — احترام البيئة وحمايتها (ص 110)',
        academicRef: 'My Book of English 3 - Sequence 4 / Environment Protection: I listen and do'
      },
      {
        id: 'm3_s4_2',
        en: 'Electric trams and bicycles are cleaner and more sustainable means of transport than private diesel cars.',
        nhqra: 'إِيلِيكْتـرِيك تـرَامز آند بَايْسِيكِلز آر كْلِينَر آند مُور سَسْتِينَبْل مِينز أُوف تـرَانْسْپُورت ذَان پـرَايڤِيت دِيزِل كَارز.',
        ar: 'الترامواي الكهربائي والدراجات الهوائية وسائل نقل أنظف وأكثر استدامة من سيارات الديزل الخاصة.',
        ipa: '/ɪˈlektrɪk træmz ænd ˈbaɪsɪklz ɑː ˈkliːnər ænd mɔː səˈsteɪnəbl miːnz ɒv ˈtrænspɔːt ðæn ˈpraɪvət ˈdiːzl kɑːz/',
        context: 'Means of transport and comparative eco-impact — وسائل النقل والأثر البيئي',
        academicRef: 'My Book of English 3 - Sequence 4 / Means of transport (p. 118)'
      },
      {
        id: 'm3_s4_3',
        en: 'Our village, which is situated between green hills and cedar forests, organizes a clean-up campaign every spring.',
        nhqra: 'آوَر ڤِيلِيدْج، وِيتش إِز سِيتْشُووِيتِد بِيْتْوِين غـرِين هِيلز آند سِيدَار فُورِيسْتس، أُورْغَنَايْزِيز إِ كْلِين أَب كَامْپِين إِڤْرِي سْپـرِينغ.',
        ar: 'قريتنا، التي تقع بين التلال الخضراء وغابات الأرز، تنظم حملة تنظيف واسعة كل ربيع.',
        ipa: '/ˈaʊə ˈvɪlɪdʒ wɪtʃ ɪz ˈsɪtʃueɪtɪd bɪˈtwiːn ɡriːn hɪlz ænd ˈsiːdə ˈfɒrɪsts ˈɔːɡənaɪzɪz ə kliːn ʌp kæmˈpeɪn ˈevri sprɪŋ/',
        context: 'My village and community surroundings with "which" — المحيط القروي والجمل الوصلية',
        academicRef: 'My Book of English 3 - Sequence 4 / My village surroundings (p. 126)'
      },
      {
        id: 'm3_s4_4',
        en: 'Citizens should not dump toxic waste into rivers because water pollution endangers animals and aquatic life.',
        nhqra: 'سِيتِيزِنز شُود نُوت دَامپ تُوكْسِيك وِيست إِنْتُو رِيڤِيرز بِيـكُوز وُوتَر پُولْيُوشَن إِنْدِينْجِيرز أَنِيمَلز آند أَكْوَاتِيك لاَيْف.',
        ar: 'ينبغي على المواطنين عدم إلقاء النفايات السامة في الأنهار لأن تلوث المياه يعرض الحيوانات والحياة المائية للخطر.',
        ipa: '/ˈsɪtɪznz ʃʊd nɒt dʌmp ˈtɒksɪk weɪst ˈɪntə ˈrɪvəz bɪˈkɒz ˈwɔːtə pəˈluːʃn ɪnˈdeɪndʒəz ˈænɪmlz ænd əˈkwætɪk laɪf/',
        context: 'Fighting water and land pollution (should not) — مكافحة تلوث المياه والتربة',
        academicRef: 'My Book of English 3 - Sequence 4 / Combating pollution'
      },
      {
        id: 'm3_s4_5',
        en: 'Renewable solar energy is more abundant in the Algerian desert than any other natural energy resource.',
        nhqra: 'رِينْيُووبْل سُولَار إِنِيرْجِي إِز مُور أَبَانْدَانْت إِن ذِي أَلْجِيرِيَن دِيزِيرت ذَان أَنِي أَاذَر نَاتْشُرَل إِنِيرْجِي رِيسُورس.',
        ar: 'الطاقة الشمسية المتجددة أكثر وفرة في الصحراء الجزائرية من أي مورد طاقة طبيعي آخر.',
        ipa: '/rɪˈnjuːəbl ˈsəʊlər ˈenədʒi ɪz mɔːr əˈbʌndənt ɪn ðiː ælˈdʒɪəriən ˈdezət ðæn ˈeni ˈʌðə ˈnætʃrəl ˈenədʒi rɪˈzɔːs/',
        context: 'Clean energy and natural resources — الطاقة المتجددة والثروات الطبيعية',
        academicRef: 'My Book of English 3 - Sequence 4 / Renewable clean energy'
      },
      {
        id: 'm3_s4_6',
        en: 'For our final project, we designed an illustrated guide about protecting endangered species and sorting rubbish.',
        nhqra: 'فُور آوَر فَايْنَل پـرُوجِيكت، وِي دِيزَايْنْد آن إِلُوسْتـرِيتِد غَايْد أَبَاوْت پـرُوتِيكْتِينغ إِنْدِينْجِيرد سْپِيشِيز آند سُورْتِينغ رَابِيش.',
        ar: 'من أجل مشروعنا النهائي، صممنا دليلاً مصوراً حول حماية الأنواع المهددة بالانقراض وفرز النفايات المنزلية.',
        ipa: '/fɔːr ˈaʊə ˈfaɪnl ˈprɒdʒekt wiː dɪˈzaɪnd ən ˈɪləstreɪtɪd ɡaɪd əˈbaʊt prəˈtektɪŋ ɪnˈdeɪndʒəd ˈspiːʃiːz ænd ˈsɔːtɪŋ ˈrʌbɪʃ/',
        context: 'End of Sequence project: eco-friendly awareness guide — مشروع نهاية المقطع الإدماجي',
        academicRef: 'My Book of English 3 - Sequence 4 / End-of-sequence eco-project'
      }
    ]
  }
];
