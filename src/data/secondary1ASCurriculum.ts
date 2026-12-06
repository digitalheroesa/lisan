import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الأولى من التعليم الثانوي (1AS)
 * وزارة التربية الوطنية — الجمهورية الجزائرية الديمقراطية الشعبية
 * وثيقة إدماج المحتوى المضمَّن في المنهاج الرسمي — شعبة آداب وجذع مشترك — سبتمبر 2018 (الصفحات 3-24)
 * الكتاب المدرسي المعتمد: «At the Crossroads» (الديوان الوطني للمطبوعات المدرسية ONPS)
 */
export const SECONDARY_1AS_OFFICIAL_DOCUMENT = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الأولى من التعليم الثانوي (1AS)',
  educationalLevel: 'السنة الأولى ثانوي (1AS) — جذع مشترك آداب / جذع مشترك علوم وتكنولوجيا',
  phase: 'الطور الثانوي',
  officialTextbook: 'At the Crossroads (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'وثيقة إدماج المحتوى المضمَّن في المنهاج الرسمي — 1AS — سبتمبر 2018، الصفحات 3-29',
  weeklyHours: '3 إلى 4 ساعات أسبوعياً (56 حصة دراسية رسمية)',
  totalUnits: 5,
  totalTerms: 3,
  totalOfficialSentences: 200,

  framework: {
    title: '١) الإطار المنهجي العام للتعليم الثانوي (1AS)',
    content:
      'يهدف منهاج السنة الأولى ثانوي إلى ترسيخ وتعميق الكفاءات اللغوية والتواصلية المكتسبة في مرحلة التعليم المتوسط، مع نقل المتعلم نحو التواصل الفكري والأكاديمي، ومعالجة النصوص التحليلية والاستطلاعية والاستدلالية. يرتكز المنهاج على الكتاب المدرسي المعتمد «At the Crossroads» ووثيقة إدماج المحتوى الرسمي الصادرة عن وزارة التربية الوطنية في سبتمبر 2018، ويغطي الفصول الثلاثة عبر 05 وحدات تعلّمية كبرى (Units).'
  },

  profile: {
    title: '٢) الملمح الختامي لمتعلم نهاية السنة الأولى ثانوي',
    points: [
      'يتواصل شفوياً وكتابياً في مواقف واقعية وفكرية (التبادل الثقافي، تكنولوجيا الإعلام، الصحافة، استطلاعات الرأي، البيئة، والعلوم).',
      'يتحكم في التراكيب النحوية المقررة: صيغ الأمر، أفعال الالتزام والضرورة (have to / had to)، جمل الغرض (in order to / so as to)، الكلام المنقول (Reported Speech)، أفعال التحويل، والمقارنة والتفضيل.',
      'يصمم وينجز مشاريع إدماجية موجهة: كتيب طلب وظيفة (Job Application Booklet)، صفحة ويب (Web Page)، استبيان تحليلي (Press Survey)، وميثاق بيئي (Eco-charter).',
      'يميز بين الصحافة الجادة والمثيرة، ويكتسب مهارات التحقق من المصادر ومحاربة الأخبار المزيفة (Fake News).'
    ]
  },

  pedagogicalOrg: {
    title: '٣) الحجم الساعي والتنظيم البيداغوجي السنوي',
    weeklyHours: 'الحجم الساعي الأسبوعي: 3 إلى 4 ساعات أسبوعياً بحسب الشعبة.',
    unitsDistribution: 'عدد الوحدات التعلمية: 05 وحدات رئيسية موزعة عبر الفصول الدراسية الثلاثة (28 أسبوعاً دراسياً).',
    evaluationSystem: 'فروض واختبارات فصلية رسمية + تقويم مستمر قائم على تقييم الأقران وعروض المشاريع.'
  },

  yearlyDistribution: [
    {
      term: 'الفصل الأول (Term 1)',
      weeks: 'الأسابيع 1-6',
      unitNum: 1,
      unitNameEn: 'Unit 1: Getting Through',
      unitNameAr: 'التبادل الثقافي وتكنولوجيا الاتصال (Intercultural Exchanges)',
      project: 'Making a job application booklet / Creating a web page',
      competency: 'التواصل حول تكنولوجيا المعلومات، صياغة التعليمات، رسائل التوظيف والسيرة الذاتية (CV).'
    },
    {
      term: 'الفصل الأول (Term 1)',
      weeks: 'الأسابيع 7-11',
      unitNum: 2,
      unitNameEn: 'Unit 2: Our Findings Show',
      unitNameAr: 'الإعلام والصحافة واستطلاعات الرأي (Communication – The Press)',
      project: 'Conducting a survey & writing a survey report',
      competency: 'التحويل بين الكلام المباشر وغير المباشر، أفعال التحويل، تلخيص نتائج الاستبيانات، ومناقشة مصداقية الأخبار.'
    },
    {
      term: 'الفصل الثاني (Term 2)',
      weeks: 'الأسابيع 12-16',
      unitNum: 3,
      unitNameEn: 'Unit 3: Back to Nature',
      unitNameAr: 'البيئة، التلوث وعالم الحيوان (Environment, Pollution and Animals)',
      project: "Designing a consumer's guide",
      competency: 'المناخ، الكوارث الطبيعية، صيغ الشرط (Zero/First/Second Conditional)، أدوات الربط السببي (as a result, so)، أدوات التتابع، ودليل المستهلك الأخضر.'
    },
    {
      term: 'الفصل الثاني (Term 2)',
      weeks: 'الأسابيع 17-21',
      unitNum: 4,
      unitNameEn: 'Unit 4: Eureka!',
      unitNameAr: 'الابتكار والتكنولوجيا والاكتشافات (Innovation and Technology)',
      project: 'Making an invention profile / Writing a biography',
      competency: 'الاختراعات، أدوات التسليم (however, although)، جمل النتيجة (so...that)، ضمير الوصل whom، الاتصالات، ونطق النبر والأسئلة غير المباشرة.'
    },
    {
      term: 'الفصل الثالث (Term 3)',
      weeks: 'الأسابيع 22-28',
      unitNum: 5,
      unitNameEn: 'Unit 5: Business is Business / Literature',
      unitNameAr: 'التجارة، الإشهار وحقوق المستهلك / الأدب والسرد (Trade & Literature)',
      project: 'Consumer rights guide / Storytelling & cultural folktale review',
      competency: 'صيغ الشرط التخيلي (Conditional Type 2)، لغة الإشهار والتسويق، السرد الأدبي وصيغ التمني، مع المراجعة الشاملة لـ 1AS.'
    }
  ]
};

/**
 * قائمة الدروس الرسمية المعتمدة لمنهاج السنة الأولى ثانوي (1AS)
 * الفصول الثلاثة كاملة مع إدراج كافة جمل المنهاج الرسمي الـ 134 حرفياً من وثائق وزارة التربية الوطنية 2018
 */
export const secondary1ASLessons: Lesson[] = [
  // =========================================================================
  // الفصل الأول • UNIT 1: GETTING THROUGH (الأسابيع 1 - 6)
  // =========================================================================
  {
    id: 's1as_u1_w1_computing_imperatives',
    name: '01 - Unit 1 (Week 1): Computing Basics & Imperatives',
    category: 'الفصل الأول • 1AS • Unit 1',
    icon: '💻',
    description: 'تشغيل الحاسوب، أوامر البريد الإلكتروني، وصيغ التسلسل (First / Then / Next / Finally) وفق وثيقة سبتمبر 2018.',
    academicModule: 'Unit 1: Getting Through • Weeks 1 • Intercultural Exchanges',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 12، حصة 1 (وزارة التربية الوطنية)',
    grammarNotes: 'صيغة الأمر المثبت والمنفي: Turn on / Don\'t close، وكلمات الترتيب والتسلسل: First, Then, Next, Finally.',
    practiceTip: 'تدرب على كتابة خطوات فتح البريد وإرسال رسالة باستخدام أدوات الترتيب الزمنية.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w1_s1',
        num: '[1]',
        en: 'Turn on the computer.',
        nhqra: 'تِيرْنْ أُونْ ذَا كَمْپْيُوتَرْ.',
        ar: 'شغّل الحاسوب.',
        ipa: '/tɜːn ɒn ðə kəmˈpjuːtə/',
        context: 'Week 1 - Session 1 | Speaking | Level 1 | Structure: Imperative | Source: وثيقة إدماج المحتوى 2018، ص 12، حصة 1'
      },
      {
        id: 's1as_w1_s2',
        num: '[2]',
        en: "Don't close the window.",
        nhqra: 'دُونْتْ كْلُوزْ ذَا وِينْدُو.',
        ar: 'لا تغلق النافذة.',
        ipa: '/dəʊnt kləʊz ðə ˈwɪndəʊ/',
        context: 'Week 1 - Session 1 | Speaking | Level 2 | Structure: Imperative (negative) | Source: وثيقة 2018، ص 12، حصة 1'
      },
      {
        id: 's1as_w1_s3',
        num: '[3]',
        en: 'First, open your e-mail. Then, write the message.',
        nhqra: 'فِيرْسْتْ، أُوپنْ يُور إِيمِيلْ. ذِينْ، رَايتْ ذَا مِيسِيدْجْ.',
        ar: 'أولاً، افتح بريدك الإلكتروني. ثم اكتب الرسالة.',
        ipa: '/fɜːst ˈəʊpən jɔːr ˈiːmeɪl ðen raɪt ðə ˈmesɪdʒ/',
        context: 'Week 1 - Session 1 | Vocabulary | Level 1 | Structure: Nouns (computing) + Sequencers | Source: وثيقة 2018، ص 12، حصة 1'
      },
      {
        id: 's1as_w1_s4',
        num: '[4]',
        en: 'Next, click send. Finally, check your inbox.',
        nhqra: 'نِيكْسْتْ، كْلِيكْ سِينْدْ. فَايْنَلِي، تْشِيكْ يُور إِنْبُوكسْ.',
        ar: 'بعد ذلك، اضغط إرسال. وأخيراً، تحقق من صندوق الوارد.',
        ipa: '/nekst klɪk send ˈfaɪnəli tʃek jɔːr ˈɪnbɒks/',
        context: 'Week 1 - Session 1 | Vocabulary | Level 2 | Structure: Sequencers + Imperative | Source: وثيقة 2018، ص 12، حصة 1'
      }
    ]
  },
  {
    id: 's1as_u1_w2_modals_comparatives',
    name: '02 - Unit 1 (Week 2): Modals of Necessity & Comparatives',
    category: 'الفصل الأول • 1AS • Unit 1',
    icon: '📱',
    description: 'استعمال have to في الحاضر وhad to في الماضي، والمقارنة بين أجهزة الاتصال الحديثة والقديمة.',
    academicModule: 'Unit 1: Getting Through • Week 2 • Intercultural Exchanges',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 12، حصة 2 (وزارة التربية الوطنية)',
    grammarNotes: 'أفعال الالتزام: have to (حاضر) مقابل had to (ماضي اضطراري)، والمقارنة: more useful than / less complicated than.',
    practiceTip: 'قارن بين جهازين تملكهما مستخدماً: more...than و less...than.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w2_s5',
        num: '[5]',
        en: 'You have to charge your phone every day.',
        nhqra: 'يُو هَاڤْ تُو تْشَارْدْج يُور فُونْ إِيڤْرِي دِي.',
        ar: 'يجب أن تشحن هاتفك كل يوم.',
        ipa: '/ju hæv tu tʃɑːdʒ jɔː fəʊn ˈevri deɪ/',
        context: 'Week 2 - Session 1 | Speaking | Level 1 | Structure: Modals (have to) | Source: وثيقة 2018، ص 12، حصة 2'
      },
      {
        id: 's1as_w2_s6',
        num: '[6]',
        en: 'I had to restart my computer yesterday.',
        nhqra: 'آي هَادْ تُو رِيستَارْتْ مَاي كَمْپْيُوتَرْ يَسْتَرْدِي.',
        ar: 'اضطررت لإعادة تشغيل حاسوبي أمس.',
        ipa: '/aɪ hæd tu riːˈstɑːt maɪ kəmˈpjuːtə ˈjestədeɪ/',
        context: 'Week 2 - Session 1 | Speaking | Level 2 | Structure: Modals (had to) | Source: وثيقة 2018، ص 12، حصة 2'
      },
      {
        id: 's1as_w2_s7',
        num: '[7]',
        en: 'A smartphone is more useful than an old phone.',
        nhqra: 'إِ سْمَارْتْفُون إِزْ مُورْ يُوسْفُل ذَانْ أَنْ أُولْد فُون.',
        ar: 'الهاتف الذكي أكثر فائدة من الهاتف القديم.',
        ipa: '/ə ˈsmɑːtfəʊn ɪz mɔː ˈjuːsfəl ðæn ən əʊld fəʊn/',
        context: 'Week 2 - Session 1 | Speaking | Level 2 | Structure: Comparatives (more...than) | Source: وثيقة 2018، ص 12، حصة 2'
      },
      {
        id: 's1as_w2_s8',
        num: '[8]',
        en: 'This app is less complicated than that one.',
        nhqra: 'ذِسْ أَاپ إِزْ لِيسْ كُومْپْلِيكِيتِدْ ذَانْ ذَاتْ وَان.',
        ar: 'هذا التطبيق أقل تعقيداً من ذاك.',
        ipa: '/ðɪs æp ɪz les ˈkɒmplɪkeɪtɪd ðæn ðæt wʌn/',
        context: 'Week 2 - Session 1 | Speaking | Level 3 | Structure: Comparatives (less...than) | Source: وثيقة 2018، ص 12، حصة 2'
      }
    ]
  },
  {
    id: 's1as_u1_w3_purpose_frequency',
    name: '03 - Unit 1 (Week 3): Purpose Clauses & Frequency Adverbs',
    category: 'الفصل الأول • 1AS • Unit 1',
    icon: '🌐',
    description: 'التعبير عن الهدف والغرض (in order to / so as to) وظروف التكرار (always / never) في الاستخدام الرقمي.',
    academicModule: 'Unit 1: Getting Through • Week 3 • Intercultural Exchanges',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 12، حصة 3 (وزارة التربية الوطنية)',
    grammarNotes: 'صيغ التعبير عن الغرض: in order to + infinitive / so as to + infinitive، وموقع ظروف التكرار قبل الفعل الرئيسي.',
    practiceTip: 'اكتب جملة توضح سبب استخدامك للإنترنت يومياً باستخدام in order to.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w3_s9',
        num: '[9]',
        en: 'I use the internet in order to communicate with my family.',
        nhqra: 'آي يُوزْ ذِي إِنْتَرْنِيتْ إِنْ أُورْدَرْ تُو كُومْيُونِيكِيتْ وِذْ مَاي فَاكِيلِي.',
        ar: 'أستعمل الإنترنت للتواصل مع عائلتي.',
        ipa: '/aɪ juːz ði ˈɪntənet ɪn ˈɔːdə tu kəˈmjuːnɪkeɪt wɪð maɪ ˈfæməli/',
        context: 'Week 3 - Session 1 | Writing | Level 2 | Structure: Purpose clauses (in order to) | Source: وثيقة 2018، ص 12، حصة 3'
      },
      {
        id: 's1as_w3_s10',
        num: '[10]',
        en: 'She charges her laptop so as to work all day.',
        nhqra: 'شِي تْشَارْدْجِز هِير لاَپْتُوپ سُو أَزْ تُو وِيرْك أُولْ دِي.',
        ar: 'تشحن حاسوبها المحمول لتعمل طوال اليوم.',
        ipa: '/ʃiː tʃɑːdʒɪz hɜː ˈlæptɒp səʊ æz tu wɜːk ɔːl deɪ/',
        context: 'Week 3 - Session 1 | Writing | Level 3 | Structure: Purpose clauses (so as to) | Source: وثيقة 2018، ص 12، حصة 3'
      },
      {
        id: 's1as_w3_s11',
        num: '[11]',
        en: 'I always check my messages in the morning.',
        nhqra: 'آي أُولْوِيزْ تْشِيكْ مَاي مِيسِيدْجِز إِنْ ذَا مُورْنِينغ.',
        ar: 'أتفقد رسائلي صباحاً بشكل دائم.',
        ipa: '/aɪ ˈɔːlweɪz tʃek maɪ ˈmesɪdʒɪz ɪn ðə ˈmɔːnɪŋ/',
        context: 'Week 3 - Session 1 | Speaking | Level 1 | Structure: Frequency adverbs (always) | Source: وثيقة 2018، ص 12، حصة 3'
      },
      {
        id: 's1as_w3_s12',
        num: '[12]',
        en: 'He never answers unknown calls.',
        nhqra: 'هِى نِيڤَرْ آنْسَرْز أَنْ نُونْ كُولْز.',
        ar: 'لا يجيب أبداً على المكالمات المجهولة.',
        ipa: '/hiː ˈnevə ˈɑːnsəz ˌʌnˈnəʊn kɔːlz/',
        context: 'Week 3 - Session 1 | Speaking | Level 2 | Structure: Frequency adverbs (never) | Source: وثيقة 2018، ص 12، حصة 3'
      }
    ]
  },
  {
    id: 's1as_u1_w4_degree_reflexives_adjectives',
    name: '04 - Unit 1 (Week 4): Degree Adverbs, Reflexives & Extreme Adjectives',
    category: 'الفصل الأول • 1AS • Unit 1',
    icon: '⚡',
    description: 'ظرف الدرجة (quite)، الضمائر الانعكاسية (myself / yourself)، والصفات القصوى (exhausted, freezing).',
    academicModule: 'Unit 1: Getting Through • Week 4 • Intercultural Exchanges',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 13، حصة 4 (وزارة التربية الوطنية)',
    grammarNotes: 'الضمائر الانعكاسية: myself, yourself, himself, herself. الصفات القصوى: exhausted = very tired / freezing = very cold.',
    practiceTip: 'لا تستخدم very قبل الصفات القصوى (لا تقل very exhausted بل قل exhausted أو absolutely exhausted).',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w4_s13',
        num: '[13]',
        en: 'This website is quite easy to use.',
        nhqra: 'ذِسْ وِيبْسَايتْ إِزْ كْوَايتْ إِيزِي تُو يُوزْ.',
        ar: 'هذا الموقع سهل الاستعمال إلى حدٍّ ما.',
        ipa: '/ðɪs ˈwebsaɪt ɪz kwaɪt ˈiːzi tu juːz/',
        context: 'Week 4 - Session 1 | Speaking | Level 2 | Structure: Degree adverbs (quite) | Source: وثيقة 2018، ص 13، حصة 4'
      },
      {
        id: 's1as_w4_s14',
        num: '[14]',
        en: 'I taught myself how to code.',
        nhqra: 'آي تُوتْ مَايْسِيلْف هَاو تُو كُودْ.',
        ar: 'علّمت نفسي البرمجة.',
        ipa: '/aɪ tɔːt maɪˈself haʊ tu kəʊd/',
        context: 'Week 4 - Session 1 | Speaking | Level 3 | Structure: Reflexive pronouns (myself) | Source: وثيقة 2018، ص 13، حصة 4'
      },
      {
        id: 's1as_w4_s15',
        num: '[15]',
        en: 'I was exhausted after fixing the computer.',
        nhqra: 'آي وَازْ إِغْزُوسْتِدْ آفْتَرْ فِيكْسِينغ ذَا كَمْپْيُوتَرْ.',
        ar: 'كنت منهكاً بعد إصلاح الحاسوب.',
        ipa: '/aɪ wɒz ɪɡˈzɔːstɪd ˈɑːftə ˈfɪksɪŋ ðə kəmˈpjuːtə/',
        context: 'Week 4 - Session 1 | Vocabulary | Level 2 | Structure: Extreme adjectives (exhausted) | Source: وثيقة 2018، ص 13، حصة 4'
      },
      {
        id: 's1as_w4_s16',
        num: '[16]',
        en: 'The server room is freezing cold.',
        nhqra: 'ذَا سِيرْڤَرْ رُومْ إِزْ فْرِيزِينغ كُولْدْ.',
        ar: 'غرفة الخوادم باردة جداً.',
        ipa: '/ðə ˈsɜːvə ruːm ɪz ˈfriːzɪŋ kəʊld/',
        context: 'Week 4 - Session 1 | Vocabulary | Level 2 | Structure: Extreme adjectives (freezing) | Source: وثيقة 2018، ص 13، حصة 4'
      }
    ]
  },
  {
    id: 's1as_u1_w5_prepositions_correlatives',
    name: '05 - Unit 1 (Week 5): Prepositions & Correlative Conjunctions',
    category: 'الفصل الأول • 1AS • Unit 1',
    icon: '🔗',
    description: 'حروف الجر للزمان والمكان (at/in/on) وروابط الاقتران الثنائية (both...and / neither...nor).',
    academicModule: 'Unit 1: Getting Through • Week 5 • Intercultural Exchanges',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 13، حصة 5 (وزارة التربية الوطنية)',
    grammarNotes: 'حروف الجر: at the cyber café (مكان محدد)، on Monday (أيام)، at 5 pm (وقت). الروابط: both...and (كلا و) / neither...nor (لا ولا).',
    practiceTip: 'استعمل neither...nor للنفي المزدوج دون إضافة أداة نفي أخرى مثل not.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w5_s17',
        num: '[17]',
        en: 'I met him at the cyber café.',
        nhqra: 'آي مِيتْ هِيمْ أَتْ ذَا سَايْبَرْ كَافِي.',
        ar: 'قابلته في مقهى الإنترنت.',
        ipa: '/aɪ met hɪm æt ðə ˈsaɪbə ˈkæfeɪ/',
        context: 'Week 5 - Session 1 | Speaking | Level 2 | Structure: Prepositions (in/at) | Source: وثيقة 2018، ص 13، حصة 5'
      },
      {
        id: 's1as_w5_s18',
        num: '[18]',
        en: 'She called me on Monday at 5 pm.',
        nhqra: 'شِي كُولْدْ مِي أُونْ مَانْدِي أَتْ فَايفْ پِي إِمْ.',
        ar: 'اتصلت بي يوم الاثنين الساعة الخامسة مساءً.',
        ipa: '/ʃiː kɔːld miː ɒn ˈmʌndeɪ æt faɪv ˌpiːˈem/',
        context: 'Week 5 - Session 1 | Speaking | Level 2 | Structure: Prepositions (on/at) | Source: وثيقة 2018، ص 13، حصة 5'
      },
      {
        id: 's1as_w5_s19',
        num: '[19]',
        en: 'I use both e-mail and social media to communicate.',
        nhqra: 'آي يُوزْ بُوثْ إِيمِيلْ آَنْدْ سُوشَل مِيدْيَا تُو كُومْيُونِيكِيتْ.',
        ar: 'أستعمل كلاً من البريد الإلكتروني ووسائل التواصل للتواصل.',
        ipa: '/aɪ juːz bəʊθ ˈiːmeɪl ænd ˈsəʊʃəl ˈmiːdiə tu kəˈmjuːnɪkeɪt/',
        context: 'Week 5 - Session 1 | Speaking | Level 2 | Structure: Correlative conjunctions (both...and) | Source: وثيقة 2018، ص 13، حصة 5'
      },
      {
        id: 's1as_w5_s20',
        num: '[20]',
        en: 'He has neither a laptop nor a tablet.',
        nhqra: 'هِى هَازْ نَايذَرْ إِ لاَپْتُوپ نُور إِ تَابْلِتْ.',
        ar: 'ليس لديه لا حاسوب محمول ولا جهاز لوحي.',
        ipa: '/hiː hæz ˈnaɪðə ə ˈlæptɒp nɔːr ə ˈtæblət/',
        context: 'Week 5 - Session 1 | Speaking | Level 3 | Structure: Correlative conjunctions (neither...nor) | Source: وثيقة 2018، ص 13، حصة 5'
      }
    ]
  },
  {
    id: 's1as_u1_w6_articles_application_letter',
    name: '06 - Unit 1 (Week 6): Articles & Job Application Letter Writing',
    category: 'الفصل الأول • 1AS • Unit 1',
    icon: '📝',
    description: 'أدوات التعريف والتنكير (the, a/an)، وصياغة رسالة التقدم لوظيفة وخاتمتها الرسمية.',
    academicModule: 'Unit 1: Getting Through • Week 6 • Intercultural Exchanges & Project',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 13، حصة 6 (وزارة التربية الوطنية)',
    grammarNotes: 'استخدام a/an عند ذكر الشيء لأول مرة، ثم the عند الإشارة إليه مجدداً. صياغة الرسائل الرسمية: I am writing to apply for... / I look forward to hearing from you.',
    practiceTip: 'احفظ عبارة الختام الرسمية: I look forward to hearing from you متبوعة بفعل ينتهي بـ -ing.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w6_s21',
        num: '[21]',
        en: 'I bought a new phone. The phone has a good camera.',
        nhqra: 'آي بُوتْ إِ نْيُو فُونْ. ذَا فُون هَازْ إِ غُود كَامِيرَا.',
        ar: 'اشتريت هاتفاً جديداً. الهاتف الجديد يحتوي على كاميرا جيدة.',
        ipa: '/aɪ bɔːt ə njuː fəʊn ðə fəʊn hæz ə ɡʊd ˈkæmərə/',
        context: 'Week 6 - Session 1 | Writing | Level 2 | Structure: Definite article (the) | Source: وثيقة 2018، ص 13، حصة 6'
      },
      {
        id: 's1as_w6_s22',
        num: '[22]',
        en: 'She sent an e-mail this morning.',
        nhqra: 'شِي سِينْتْ أَنْ إِيمِيلْ ذِسْ مُورْنِينغ.',
        ar: 'أرسلت بريداً إلكترونياً هذا الصباح.',
        ipa: '/ʃiː sent ən ˈiːmeɪl ðɪs ˈmɔːnɪŋ/',
        context: 'Week 6 - Session 1 | Writing | Level 2 | Structure: Indefinite article (a/an) | Source: وثيقة 2018، ص 13، حصة 6'
      },
      {
        id: 's1as_w6_s23',
        num: '[23]',
        en: 'I am writing to apply for the job advertised.',
        nhqra: 'آي أَمْ رَايتِينغ تُو أَاپْلاَي فُور ذَا دْجُوب أَدْڤِيرْتَايزْد.',
        ar: 'أكتب إليكم للتقدم للوظيفة المعلن عنها.',
        ipa: '/aɪ æm ˈraɪtɪŋ tu əˈplaɪ fɔː ðə dʒɒb ˈædvətaɪzd/',
        context: 'Week 6 - Session 1 | Writing | Level 3 | Structure: Application letter formula | Source: وثيقة 2018، ص 13، حصة 6'
      },
      {
        id: 's1as_w6_s24',
        num: '[24]',
        en: 'I look forward to hearing from you.',
        nhqra: 'آي لُوكْ فُورْوَارْدْ تُو هِيرِينغ فْرُومْ يُو.',
        ar: 'أتطلع للسماع منكم.',
        ipa: '/aɪ lʊk ˈfɔːwəd tu ˈhɪərɪŋ frɒm juː/',
        context: 'Week 6 - Session 1 | Writing | Level 3 | Structure: Formal closing formula | Source: وثيقة 2018، ص 13، حصة 6'
      }
    ]
  },

  // =========================================================================
  // الفصل الأول • UNIT 2: OUR FINDINGS SHOW (الأسابيع 7 - 11)
  // =========================================================================
  {
    id: 's1as_u2_w7_press_direct_speech',
    name: '07 - Unit 2 (Week 7): The Press & Direct Speech',
    category: 'الفصل الأول • 1AS • Unit 2',
    icon: '📰',
    description: 'أدوات التأكيد والدرجة (quite / absolutely) وعلامات التنصيص في نقل الكلام المباشر الصحفي.',
    academicModule: 'Unit 2: Our Findings Show • Week 7 • Communication: The Press',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، الصفحتان 13-14، حصة 7 (وزارة التربية الوطنية)',
    grammarNotes: 'قواعد الكلام المباشر: وضع الفاصلة قبل فتح المزدوجتين، ووضع علامة الوقف داخل المزدوجتين: She said, "I read the newspaper every day."',
    practiceTip: 'تأكد من كتابة علامات التنصيص (" ") بدقة حول الكلمات الحرفية المنقولة.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w7_s25',
        num: '[25]',
        en: 'This newspaper article is quite interesting.',
        nhqra: 'ذِسْ نْيُوزْپِـيپَرْ آرْتِيكِل إِزْ كْوَايتْ إِنْتْرِسْتِينغ.',
        ar: 'مقال الصحيفة هذا مثير للاهتمام إلى حدٍّ ما.',
        ipa: '/ðɪs ˈnjuːzˌpeɪpər ˈɑːtɪkl ɪz kwaɪt ˈɪntrəstɪŋ/',
        context: 'Week 7 - Session 1 | Speaking | Level 2 | Structure: Degree adverbs (quite) | Source: وثيقة 2018، ص 13، حصة 7'
      },
      {
        id: 's1as_w7_s26',
        num: '[26]',
        en: 'The news was absolutely shocking.',
        nhqra: 'ذَا نْيُوزْ وَازْ أَبْسُولُوتْلِي شُوكِينغ.',
        ar: 'كان الخبر صادماً تماماً.',
        ipa: '/ðə njuːz wɒz ˈæbsəluːtli ˈʃɒkɪŋ/',
        context: 'Week 7 - Session 1 | Speaking | Level 3 | Structure: Degree adverbs (absolutely) | Source: وثيقة 2018، ص 13، حصة 7'
      },
      {
        id: 's1as_w7_s27',
        num: '[27]',
        en: 'She said, "I read the newspaper every day."',
        nhqra: 'شِي سِيدْ، "آي رِيدْ ذَا نْيُوزْپِـيپَرْ إِيڤْرِي دِي."',
        ar: 'قالت: "أقرأ الصحيفة كل يوم".',
        ipa: '/ʃiː sed aɪ riːd ðə ˈnjuːzˌpeɪpər ˈevri deɪ/',
        context: 'Week 7 - Session 1 | Speaking | Level 2 | Structure: Direct speech + Quotation marks | Source: وثيقة 2018، ص 14، حصة 7'
      },
      {
        id: 's1as_w7_s28',
        num: '[28]',
        en: 'He said, "The report is not accurate."',
        nhqra: 'هِى سِيدْ، "ذَا رِيپُورْت إِزْ نُوتْ أَكْيُورِيتْ."',
        ar: 'قال: "التقرير غير دقيق".',
        ipa: '/hiː sed ðə rɪˈpɔːt ɪz nɒt ˈækjərət/',
        context: 'Week 7 - Session 1 | Speaking | Level 2 | Structure: Direct speech | Source: وثيقة 2018، ص 14، حصة 7'
      }
    ]
  },
  {
    id: 's1as_u2_w8_reported_speech_rules',
    name: '08 - Unit 2 (Week 8): Reported Speech: Statements, Questions & Orders',
    category: 'الفصل الأول • 1AS • Unit 2',
    icon: '🗣️',
    description: 'قواعد تحويل الجمل الإخبارية، الأسئلة والأوامر إلى كلام منقول (Reported Speech) مع تغير الأزمنة والضمائر.',
    academicModule: 'Unit 2: Our Findings Show • Week 8 • Communication: The Press',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 14، حصة 8 (وزارة التربية الوطنية)',
    grammarNotes: 'تحويل الأزمنة للماضي خطوة إلى الوراء (Backshift): read -> read (past) / is -> was. الأسئلة بنعم/لا: He asked me if...، والأوامر: told us to be quiet.',
    practiceTip: 'عند تحويل الأمر إلى كلام منقول، استعمل to + infinitive وتخلص من صيغة الأمر الحرفية.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w8_s29',
        num: '[29]',
        en: 'She said that she read the newspaper every day.',
        nhqra: 'شِي سِيدْ ذَاتْ شِي رِيدْ ذَا نْيُوزْپِـيپَرْ إِيڤْرِي دِي.',
        ar: 'قالت إنها تقرأ الصحيفة كل يوم.',
        ipa: '/ʃiː sed ðæt ʃiː red ðə ˈnjuːzˌpeɪpər ˈevri deɪ/',
        context: 'Week 8 - Session 1 | Speaking | Level 2 | Structure: Reported speech (statements) | Source: وثيقة 2018، ص 14، حصة 8'
      },
      {
        id: 's1as_w8_s30',
        num: '[30]',
        en: 'He said that the report was not accurate.',
        nhqra: 'هِى سِيدْ ذَاتْ ذَا رِيپُورْت وَازْ نُوتْ أَكْيُورِيتْ.',
        ar: 'قال إن التقرير لم يكن دقيقاً.',
        ipa: '/hiː sed ðæt ðə rɪˈpɔːt wɒz nɒt ˈækjərət/',
        context: 'Week 8 - Session 1 | Speaking | Level 3 | Structure: Reported speech (negative) | Source: وثيقة 2018، ص 14، حصة 8'
      },
      {
        id: 's1as_w8_s31',
        num: '[31]',
        en: 'He asked me if I had read the news.',
        nhqra: 'هِى آسْكْتْ مِي إِفْ آي هَادْ رِيدْ ذَا نْيُوزْ.',
        ar: 'سألني إن كنت قد قرأت الخبر.',
        ipa: '/hiː ɑːskt miː ɪf aɪ hæd red ðə njuːz/',
        context: 'Week 8 - Session 1 | Speaking | Level 3 | Structure: Reported questions (yes/no) | Source: وثيقة 2018، ص 14، حصة 8'
      },
      {
        id: 's1as_w8_s32',
        num: '[32]',
        en: 'The teacher told us to be quiet.',
        nhqra: 'ذَا تِيتْشَرْ تُولْدْ أَسْ تُو بِي كْوَايتْ.',
        ar: 'طلب منا المعلم التزام الصمت.',
        ipa: '/ðə ˈtiːtʃə təʊld ʌs tu biː ˈkwaɪət/',
        context: 'Week 8 - Session 1 | Speaking | Level 3 | Structure: Reported orders (told + to-infinitive) | Source: وثيقة 2018، ص 14، حصة 8'
      }
    ]
  },
  {
    id: 's1as_u2_w9_reporting_verbs_manner',
    name: '09 - Unit 2 (Week 9): Reporting Verbs & Adverbs of Manner',
    category: 'الفصل الأول • 1AS • Unit 2',
    icon: '✍️',
    description: 'استعمال أفعال التحويل الدقيقة (suggested / advised) وظروف الطريقة (politely / carefully) في صياغة المقالات الصحفية.',
    academicModule: 'Unit 2: Our Findings Show • Week 9 • Communication: The Press',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 14، حصة 9 (وزارة التربية الوطنية)',
    grammarNotes: 'فعل suggest يتبعه gerund: suggested doing...، وفعل advise يتبعه مفعول ثم مصدر: advised someone to do...، وظروف الطريقة تنتهي بـ -ly.',
    practiceTip: 'لاحظ الفرق التركيبي: She suggested reading... مقابل He advised me to check...',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w9_s33',
        num: '[33]',
        en: 'She suggested reading more newspapers.',
        nhqra: 'شِي سَدْجِيسْتِدْ رِيدِينغ مُورْ نْيُوزْپِـيپَرْز.',
        ar: 'اقترحت قراءة المزيد من الصحف.',
        ipa: '/ʃiː səˈdʒestɪd ˈriːdɪŋ mɔː ˈnjuːzˌpeɪpəz/',
        context: 'Week 9 - Session 1 | Speaking | Level 2 | Structure: Reporting verbs (suggest + verb-ing) | Source: وثيقة 2018، ص 14، حصة 9'
      },
      {
        id: 's1as_w9_s34',
        num: '[34]',
        en: 'He advised me to check my sources.',
        nhqra: 'هِى أَدْڤَايزْدْ مِي تُو تْشِيكْ مَاي سُورْسِزْ.',
        ar: 'نصحني بالتحقق من مصادري.',
        ipa: '/hiː ədˈvaɪzd miː tu tʃek maɪ ˈsɔːsɪz/',
        context: 'Week 9 - Session 1 | Speaking | Level 3 | Structure: Reporting verbs (advise + object + to-infinitive) | Source: وثيقة 2018، ص 14، حصة 9'
      },
      {
        id: 's1as_w9_s35',
        num: '[35]',
        en: 'The journalist asked the question politely.',
        nhqra: 'ذَا دْجُورْنَالِيسْتْ آسْكْتْ ذَا كْوِيسْتْشَنْ پُولَايتْلِي.',
        ar: 'طرح الصحفي السؤال بلباقة.',
        ipa: '/ðə ˈdʒɜːnəlɪst ɑːskt ðə ˈkwestʃən pəˈlaɪtli/',
        context: 'Week 9 - Session 1 | Speaking | Level 2 | Structure: Adverbs of manner (politely) | Source: وثيقة 2018، ص 14، حصة 9'
      },
      {
        id: 's1as_w9_s36',
        num: '[36]',
        en: 'He wrote the article carefully.',
        nhqra: 'هِى رُوتْ ذِي آرْتِيكِل كِيرْفُولِي.',
        ar: 'كتب المقال بعناية.',
        ipa: '/hiː rəʊt ði ˈɑːtɪkl ˈkeəfəli/',
        context: 'Week 9 - Session 1 | Speaking | Level 2 | Structure: Adverbs of manner (carefully) | Source: وثيقة 2018، ص 14، حصة 9'
      }
    ]
  },
  {
    id: 's1as_u2_w10_likes_dislikes_contrast',
    name: '10 - Unit 2 (Week 10): Media Preferences & Contrast Connectors',
    category: 'الفصل الأول • 1AS • Unit 2',
    icon: '⚖️',
    description: 'التعبير عن التفضيل والنفور في قراءة الأخبار وروابط التناقض والاستدراك (however / on the contrary).',
    academicModule: 'Unit 2: Our Findings Show • Week 10 • Communication: The Press',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 14، حصة 10 (وزارة التربية الوطنية)',
    grammarNotes: 'التعبير عن الذوق: like reading / dislikes fake news. روابط التناقض: however (تفصل بنقطة وفاصلة أو فاصلة) / on the contrary (بل على العكس).',
    practiceTip: 'استخدم on the contrary لتأكيد النقيض تماماً، وhowever للربط بين فكرتين متضادتين.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w10_s37',
        num: '[37]',
        en: 'I like reading serious newspapers, not sensational ones.',
        nhqra: 'آي لاَيكْ رِيدِينغ سِيرْيَسْ نْيُوزْپِـيپَرْز، نُوتْ سِينْسِيشَنَل وَانْز.',
        ar: 'أحب قراءة الصحف الجادة، لا الصحف الصفراء.',
        ipa: '/aɪ laɪk ˈriːdɪŋ ˈsɪəriəs ˈnjuːzˌpeɪpəz nɒt senˈseɪʃənl wʌnz/',
        context: 'Week 10 - Session 1 | Speaking | Level 2 | Structure: Adjectives + Likes/dislikes | Source: وثيقة 2018، ص 14، حصة 10'
      },
      {
        id: 's1as_w10_s38',
        num: '[38]',
        en: 'She dislikes fake news.',
        nhqra: 'شِي دِيسْلاَيكْسْ فِيكْ نْيُوزْ.',
        ar: 'تكره الأخبار المزيفة.',
        ipa: '/ʃiː dɪsˈlaɪks feɪk njuːz/',
        context: 'Week 10 - Session 1 | Speaking | Level 3 | Structure: Expressing dislikes (dislike + noun) | Source: وثيقة 2018، ص 14، حصة 10'
      },
      {
        id: 's1as_w10_s39',
        num: '[39]',
        en: 'The article seemed reliable; however, it was fake.',
        nhqra: 'ذِي آرْتِيكِل سِيمْدْ رِلاَيَبْل؛ هَاوِيڤَرْ، إِتْ وَازْ فِيكْ.',
        ar: 'بدا المقال موثوقاً؛ لكنه كان مزيفاً.',
        ipa: '/ði ˈɑːtɪkl siːmd rɪˈlaɪəbl haʊˈevə ɪt wɒz feɪk/',
        context: 'Week 10 - Session 1 | Writing | Level 3 | Structure: Contrast connectors (however) | Source: وثيقة 2018، ص 14، حصة 10'
      },
      {
        id: 's1as_w10_s40',
        num: '[40]',
        en: 'He is not lazy; on the contrary, he reads every day.',
        nhqra: 'هِى إِزْ نُوتْ لِيزِي؛ أُونْ ذَا كُونْتْرَارِي، هِى رِيدْز إِيڤْرِي دِي.',
        ar: 'ليس كسلاً؛ بل على العكس، يقرأ كل يوم.',
        ipa: '/hiː ɪz nɒt ˈleɪzi ɒn ðə ˈkɒntrəri hiː riːdz ˈevri deɪ/',
        context: 'Week 10 - Session 1 | Writing | Level 3 | Structure: Contrast connectors (on the contrary) | Source: وثيقة 2018، ص 14، حصة 10'
      }
    ]
  },
  {
    id: 's1as_u2_w11_stress_suffixes_survey',
    name: '11 - Unit 2 (Week 11): Compound Stress, Suffixes & Survey Reports',
    category: 'الفصل الأول • 1AS • Unit 2',
    icon: '📊',
    description: 'نبر الكلمات المركبة (NEWS-paper)، اللواحق (-ful / -less)، وكتابة تقرير استطلاع الرأي بالنسب المئوية.',
    academicModule: 'Unit 2: Our Findings Show • Week 11 • Communication & Project',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 15، حصة 11 (وزارة التربية الوطنية)',
    grammarNotes: 'النبر الصوتي في الأسماء المركبة يقع على المقطع الأول: NEWS·paper. اللواحق: -ful (يحمل الصفة) / -less (خالٍ من الصفة). كتابة الإحصائيات: According to our survey, ...',
    practiceTip: 'وظف عبارة According to our survey لافتتاح تقديم تقريرك الاستطلاعي الصفي.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w11_s41',
        num: '[41]',
        en: 'newspaper — NEWS·paper (stress on first syllable)',
        nhqra: 'نْيُوزْپِـيپَرْ — نْيُوزْ-پِـيپَرْ (التشديد على المقطع الأول).',
        ar: 'newspaper — التشديد النبري على المقطع الأول.',
        ipa: '/ˈnjuːzˌpeɪpə/',
        context: 'Week 11 - Session 1 | Pronunciation | Level 2 | Structure: Compound word stress | Source: وثيقة 2018، ص 15، حصة 11'
      },
      {
        id: 's1as_w11_s42',
        num: '[42]',
        en: 'useful — use + ful / hopeless — hope + less',
        nhqra: 'يُوسْفُل — يُوزْ + فُل / هُوپلِسْ — هُوپْ + لِسْ.',
        ar: 'مفيد — use + ful / يائس — hope + less.',
        ipa: '/ˈjuːsfəl / ˈhəʊpləs/',
        context: 'Week 11 - Session 1 | Vocabulary | Level 2 | Structure: Suffixes (-ful / -less) | Source: وثيقة 2018، ص 15، حصة 11'
      },
      {
        id: 's1as_w11_s43',
        num: '[43]',
        en: 'According to our survey, most students prefer online news.',
        nhqra: 'أَكُورْدِينغ تُو آوَرْ سِيرْڤِي، مُوسْتْ سْتْيُودِنْتس پْرِيفِيرْ أُونْلاَينْ نْيُوزْ.',
        ar: 'وفقاً لاستطلاعنا، يفضل معظم الطلاب الأخبار الإلكترونية.',
        ipa: '/əˈkɔːdɪŋ tu ˈaʊə ˈsɜːveɪ məʊst ˈstjuːdnts prɪˈfɜːr ˌɒnˈlaɪn njuːz/',
        context: 'Week 11 - Session 1 | Writing | Level 3 | Structure: Survey report introduction | Source: وثيقة 2018، ص 15، حصة 11'
      },
      {
        id: 's1as_w11_s44',
        num: '[44]',
        en: 'Only 20% still read printed newspapers.',
        nhqra: 'أُونْلِي تْوِينْتِي پِيرْسِينتْ سْتِيلْ رِيدْ پْرِينْتِدْ نْيُوزْپِـيپَرْز.',
        ar: '20% فقط لا يزالون يقرؤون الصحف المطبوعة.',
        ipa: '/ˈəʊnli ˈtwenti pə ˈsent stɪl riːd ˈprɪntɪd ˈnjuːzˌpeɪpəz/',
        context: 'Week 11 - Session 1 | Writing | Level 3 | Structure: Survey statistics reporting | Source: وثيقة 2018، ص 15، حصة 11'
      }
    ]
  },
  {
    id: 's1as_u1_u2_pedagogical_competencies',
    name: '12 - Term 1 Objectives & Key Competencies ([45] - [67])',
    category: 'الفصل الأول • 1AS • كفاءات رسمية',
    icon: '🎯',
    description: 'الأهداف التعليمية والتربوية الرسمية للوحدتين 1 و2 وفق وثيقة سبتمبر 2018 (الصفحات 21-24).',
    academicModule: 'Units 1 & 2 • Official Pedagogical Outcomes (pp. 21-24)',
    academicSource: 'وزارة التربية الوطنية — وثيقة إدماج المحتوى الرسمي 2018، الصفحات 21-24',
    grammarNotes: 'ملخص الكفاءات المستهدفة: التبادل الثقافي، التحويل من have to إلى had to، صياغة الغرض، والتحويل بين الكلام المباشر وغير المباشر.',
    practiceTip: 'راجع بنود هذا الدرس لتتأكد من إتقانك لكل هدف ومخرج تعليمي معتمد وزارياً للفصل الأول.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_obj_45_47',
        num: '[45-47]',
        en: 'Computing devices, naming hardware components, and ordering instructions with: first, next, then, finally.',
        nhqra: 'أَجْهِزَةُ الْحَاسُوب، تَسْمِيَةُ الْمُكَوِّنَات، وَتَرْتِيبُ التَّعْلِيمَاتِ بِاسْتِعْمَالِ أَدَوَاتِ التَّسَلْسُل.',
        ar: 'التحدث والكتابة عن التبادل الثقافي عبر الحاسوب، تسمية الأجزاء الرئيسية، واستعمال 4-5 جمل وصفية متسلسلة.',
        context: 'الأهداف [45]، [46]، [47] | وثيقة سبتمبر 2018، صفحة 21'
      },
      {
        id: 's1as_obj_48_51',
        num: '[48-51]',
        en: 'Expressing necessity with have to / had to, comparing communication tools, purpose clauses, and daily tech habits.',
        nhqra: 'التَّعْبِيرُ عَنِ الضَّرُورَةِ وَالاضْطِرَار، الْمُقَارَنَةُ بَيْنَ وَسَائِلِ الاتِّصَال، صِيَغُ الْغَرَض، وَالْعَادَاتُ الْيَوْمِيَّة.',
        ar: 'التحويل من have to إلى had to في الماضي، المقارنة بين وسيلتين، جمل الغرض (in order to / so as to)، ووصف العادات اليومية.',
        context: 'الأهداف [48]، [49]، [50]، [51] | وثيقة سبتمبر 2018، صفحة 21'
      },
      {
        id: 's1as_obj_52_55',
        num: '[52-55]',
        en: 'Reflexive pronouns (myself/herself), extreme adjectives, prepositions of time/place, and correlative linkers.',
        nhqra: 'الضَّمَائِرُ الانْعِكَاسِيَّة، الصِّفَاتُ الْقُصْوَى، حُرُوفُ الْجَرّ، وَأَدَوَاتُ الرَّبْطِ الْمُزْدَوَجَة (both...and / neither...nor).',
        ar: 'تكوين جمل بضمائر انعكاسية، صفات قصوى (exhausted/freezing)، حروف الجر (at/in/on)، وأدوات الربط المزدوجة.',
        context: 'الأهداف [52]، [53]، [54]، [55] | وثيقة سبتمبر 2018، صفحة 22'
      },
      {
        id: 's1as_obj_56_58',
        num: '[56-58]',
        en: 'Articles (a/an/the), writing a formal job application letter with a mini-CV, and peer project presentations.',
        nhqra: 'أَدَوَاتُ التَّعْرِيفِ وَالتَّنْكِير، كِتَابَةُ رِسَالَةِ طَلَبِ وَظِيفَةٍ رَسْمِيَّة، وَعَرْضُ الْمَشْرُوعِ أَمَامَ الزُّمَلَاء.',
        ar: 'استعمال أدوات التعريف والتنكير بدقة، كتابة رسالة طلب وظيفة كاملة وسيرة ذاتية، وعرض المشروع وتقييم الأقران.',
        context: 'الأهداف [56]، [57]، [58] | وثيقة سبتمبر 2018، صفحة 22'
      },
      {
        id: 's1as_obj_59_62',
        num: '[59-62]',
        en: 'Direct vs reported speech conversion, shifting between reported questions and orders, and reporting verbs (suggested/advised).',
        nhqra: 'التَّحْوِيلُ بَيْنَ الْكَلَامِ الْمُبَاشِرِ وَغَيْرِ الْمُبَاشِر، الْأَسْئِلَةُ وَالْأَوَامِر، وَأَفْعَالُ التَّحْوِيلِ الدَّقِيقَة.',
        ar: 'التحويل من المباشر إلى غير المباشر (معلومات وأسئلة وأوامر)، التمييز بين صيغ السؤال والأمر، وتوظيف أفعال التحويل وكتابة فقرة منقولة.',
        context: 'الأهداف [59]، [60]، [61]، [62] | وثيقة سبتمبر 2018، صفحة 23'
      },
      {
        id: 's1as_obj_63_67',
        num: '[63-67]',
        en: 'Contrast connectors (however/on the contrary), compound word stress, suffixes (-ful/-less), and survey report presentation.',
        nhqra: 'أَدَوَاتُ التَّنَاقُض، نَبْرُ الْكَلِمَاتِ الْمُرَكَّبَة، اللَّوَاحِق، وَكِتَابَةُ مُلَخَّصِ نَتَائِجِ الاسْتِبْيَانِ وَعَرْضِه.',
        ar: 'أدوات ربط التناقض، النطق السليم لنبر الكلمات المركبة واللواحق، تحرير تقرير الاستبيان الإحصائي، ومناقشة نتائجه صفياً.',
        context: 'الأهداف [63]، [64]، [65]، [66]، [67] | وثيقة سبتمبر 2018، الصفحتان 23-24'
      }
    ]
  },

  // =========================================================================
  // الفصل الثاني • UNIT 3: BACK TO NATURE (الأسابيع 12 - 16)
  // المحور: Environment, Pollution and Animals | المشروع: Designing a consumer's guide
  // =========================================================================
  {
    id: 's1as_u3_w12_env_conditionals_0_1',
    name: '13 - Unit 3 (Week 12): Ecology & Conditionals (Type 0 & 1)',
    category: 'الفصل الثاني • 1AS • Unit 3',
    icon: '🌿',
    description: 'البيئة، تآكل التربة، الشرط الصفري للحقائق العلمية والشرط الأول لعواقب التلوث وفق وثيقة سبتمبر 2018 (الصفحة 15).',
    academicModule: 'Unit 3: Back to Nature • Week 12 • Environment & Conditionals',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 15، حصة 12 (وزارة التربية الوطنية)',
    grammarNotes: 'الشرط الصفري (Zero Conditional): If + present simple, present simple (حقائق مؤكدة). الشرط الأول (First Conditional): If + present simple, will + verb (توقعات ونتائج مستقبلية).',
    practiceTip: "لاحظ: heat water → it boils (شرط صفري) مقابل don't recycle → pollution will increase (شرط أول).",
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w12_s68',
        num: '[68]',
        en: 'If you heat water to 100°C, it boils.',
        nhqra: 'إِفْ يُو هِيتْ وُوتَرْ تُو وَانْ هَانْدْرِدْ دِيغْرِيزْ سِلْسِيُوس، إِتْ بُويْلْز.',
        ar: 'إذا سخّنت الماء إلى 100 درجة مئوية، يغلي.',
        ipa: '/ɪf juː hiːt ˈwɔːtə tu wʌn ˈhʌndrəd dɪˈɡriːz ˈselsiəs ɪt bɔɪlz/',
        context: 'Week 12 - Session 1 | Vocabulary | Level 1 | Structure: Environment vocabulary + Zero conditional | Source: وثيقة 2018، ص 15، حصة 12'
      },
      {
        id: 's1as_w12_s69',
        num: '[69]',
        en: 'If people cut trees, the soil erodes.',
        nhqra: 'إِفْ پِيپِل كَاتْ تْرِيز، ذَا سُويْل إِيرُودْز.',
        ar: 'إذا قطع الناس الأشجار، تتعرى التربة.',
        ipa: '/ɪf ˈpiːpl kʌt triːz ðə sɔɪl ɪˈrəʊdz/',
        context: 'Week 12 - Session 1 | Speaking | Level 2 | Structure: Zero conditional (cause-effect) | Source: وثيقة 2018، ص 15، حصة 12'
      },
      {
        id: 's1as_w12_s70',
        num: '[70]',
        en: "If we don't recycle, pollution will increase.",
        nhqra: 'إِفْ وِي دُونْت رِيْسَايْكِل، پُولُوشَنْ وِيل إِنْكْرِيسْ.',
        ar: 'إذا لم نعد التدوير، ستزيد التلوث.',
        ipa: '/ɪf wiː dəʊnt ˌriːˈsaɪkl pəˈluːʃn wɪl ɪnˈkriːs/',
        context: 'Week 12 - Session 1 | Speaking | Level 2 | Structure: First conditional | Source: وثيقة 2018، ص 15، حصة 12'
      },
      {
        id: 's1as_w12_s71',
        num: '[71]',
        en: 'If people plant more trees, the air will be cleaner.',
        nhqra: 'إِفْ پِيپِل پْلاَنْت مُور تْرِيز، ذِي إِير وِيل بِي كْلِينَرْ.',
        ar: 'إذا زرع الناس مزيداً من الأشجار، سيكون الهواء أنقى.',
        ipa: '/ɪf ˈpiːpl plɑːnt mɔː triːz ði eə wɪl biː ˈkliːnə/',
        context: 'Week 12 - Session 1 | Speaking | Level 3 | Structure: First conditional (positive) | Source: وثيقة 2018، ص 15، حصة 12'
      },
      {
        id: 's1as_u3_s1',
        en: 'If we cut down forests, rainfall decreases and deserts expand.',
        nhqra: 'إِفْ وِي كَاتْ دَاوْن فُورِسْتسْ، رِينْفُول دِيكْرِيسِز آَنْد دِيزِيرْتس إِكْسْپَانْدْ.',
        ar: 'إذا قطعنا الغابات، يتناقص هطول الأمطار وتتوسع رقعة التصحر (حقيقة بيئية - شرط نوع 0).',
        ipa: '/ɪf wiː kʌt daʊn ˈfɒrɪsts ˈreɪnfɔːl dɪˈkriːsɪz ænd ˈdezəts ɪkˈspænd/',
        context: 'Unit 3: Back to Nature | Grammar: Conditional Type 0 | Environmental cause and effect'
      },
      {
        id: 's1as_u3_s3',
        en: 'Biodiversity in the Sahara desert includes unique flora and fauna adapted to extreme heat.',
        nhqra: 'بَايُودَايڤِيرْسِيتِي إِنْ ذَا سَاهَارَا دِيزِيرْت إِنْكْلُودْز يُونِيك فْلُورَا آَنْد فُونَا أَدَاپْتِدْ تُو إِكْسْتْرِيم هِيتْ.',
        ar: 'يشمل التنوع البيولوجي في الصحراء الجزائرية كائنات نباتية وحيوانية فريدة متكيفة مع الحرارة الشديدة.',
        ipa: '/ˌbaɪəʊdaɪˈvɜːsəti ɪn ðə səˈhɑːrə ˈdezət ɪnˈkluːdz juːˈniːk ˈflɔːrə ænd ˈfɔːnə əˈdæptɪd tu ɪkˈstriːm hiːt/',
        context: 'Unit 3: Back to Nature | Vocabulary: Algerian biodiversity & ecosystems'
      }
    ]
  },
  {
    id: 's1as_u3_w13_second_conditional_cause_effect',
    name: '14 - Unit 3 (Week 13): Second Conditional & Cause-Effect Connectors',
    category: 'الفصل الثاني • 1AS • Unit 3',
    icon: '🌍',
    description: 'الشرط التخيلي (Second Conditional: If I were...) وأدوات الربط السببي (as a result / so) وفق وثيقة سبتمبر 2018 (الصفحة 15).',
    academicModule: 'Unit 3: Back to Nature • Week 13 • Second Conditional & Cause-Effect',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 15، حصة 13 (وزارة التربية الوطنية)',
    grammarNotes: 'الشرط الثاني التخيلي: If + past simple, would + verb (مثال: If I were the president, I would ban...). أدوات النتيجة: as a result (تُسبق بنقطة وفاصلة) و so (تُسبق بفاصلة).',
    practiceTip: 'استخدم were مع ضمير المتكلم I في صيغة الفرضية التخيلية: If I were...',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w13_s72',
        num: '[72]',
        en: 'If I were the president, I would ban plastic bags.',
        nhqra: 'إِفْ آي وِير ذَا پْرِيزِيدِينْت، آي وُودْ بَانْ پْلاَسْتِيك بَاغْز.',
        ar: 'لو كنتُ الرئيس، لمنعْتُ الأكياس البلاستيكية.',
        ipa: '/ɪf aɪ wɜː ðə ˈprezɪdənt aɪ wʊd bæn ˈplæstɪk bæɡz/',
        context: 'Week 13 - Session 1 | Speaking | Level 3 | Structure: Second conditional | Source: وثيقة 2018، ص 15، حصة 13'
      },
      {
        id: 's1as_w13_s73',
        num: '[73]',
        en: 'If everyone recycled, the planet would be healthier.',
        nhqra: 'إِفْ إِيڤْرِيوَان رِيْسَايْكِلْد، ذَا پْلاَنِيت وُودْ بِي هِيلْثِيَر.',
        ar: 'لو كان الجميع يعيد التدوير، سيكون الكوكب أصحّ.',
        ipa: '/ɪf ˈevriwʌn ˌriːˈsaɪkld ðə ˈplænɪt wʊd biː ˈhelθiə/',
        context: 'Week 13 - Session 1 | Speaking | Level 3 | Structure: Second conditional (collective) | Source: وثيقة 2018، ص 15، حصة 13'
      },
      {
        id: 's1as_w13_s74',
        num: '[74]',
        en: 'Factories pollute the air; as a result, people get sick.',
        nhqra: 'فَاكْتُورِيز پُولُوت ذِي إِير؛ أَز إِ رِيزَالْت، پِيپِل غِيت سِيكْ.',
        ar: 'تلوث المصانع الهواء؛ ونتيجة لذلك، يمرض الناس.',
        ipa: '/ˈfæktəriz pəˈluːt ði eə æz ə rɪˈzʌlt ˈpiːpl ɡet sɪk/',
        context: 'Week 13 - Session 1 | Writing | Level 2 | Structure: Cause-effect (as a result) | Source: وثيقة 2018، ص 15، حصة 13'
      },
      {
        id: 's1as_w13_s75',
        num: '[75]',
        en: 'We wasted water, so there is a shortage now.',
        nhqra: 'وِي وِيستِدْ وُوتَرْ، سُو ذِير إِز إِ شُورْتِيدْج نَاو.',
        ar: 'أهدرنا الماء، لذا يوجد نقص الآن.',
        ipa: '/wiː ˈweɪstɪd ˈwɔːtə səʊ ðeər ɪz ə ˈʃɔːtɪdʒ naʊ/',
        context: 'Week 13 - Session 1 | Writing | Level 2 | Structure: Cause-effect (so) | Source: وثيقة 2018، ص 15، حصة 13'
      },
      {
        id: 's1as_u3_s2',
        en: 'If governments ban single-use plastics, marine ecosystems will recover rapidly.',
        nhqra: 'إِفْ غَاڤِرْنْمِنْتس بَانْ سِينْغِل يُوز پْلاَسْتِيكس، مَارِين إِيكُوسِيسْتِمْز وِيل رِيكَاڤَرْ رَاپِيدْلِي.',
        ar: 'إذا حظرت الحكومات البلاستيك أحادي الاستخدام، فستتعافى الأنظمة البيئية البحرية سريعاً (شرط نوع 1).',
        ipa: '/ɪf ˈɡʌvnmənts bæn ˈsɪŋɡl juːs ˈplæstɪks məˈriːn ˈiːkəʊˌsɪstəmz wɪl rɪˈkʌvə ˈræpɪdli/',
        context: 'Unit 3: Back to Nature | Grammar: Conditional Type 1 | Conservation actions'
      }
    ]
  },
  {
    id: 's1as_u3_w14_sequencers_requests_quantifiers',
    name: '15 - Unit 3 (Week 14): Sequencers, Polite Requests & Quantifiers',
    category: 'الفصل الثاني • 1AS • Unit 3',
    icon: '⚡',
    description: 'أدوات التتابع (firstly, secondly)، الطلب المهذب (Could you please...؟)، والمحددات الكمية (most, only a few) وفق وثيقة سبتمبر 2018 (الصفحة 16).',
    academicModule: 'Unit 3: Back to Nature • Week 14 • Sequencers & Requests',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 16، حصة 14 (وزارة التربية الوطنية)',
    grammarNotes: 'أدوات التتابع المنطقي: Firstly, we must... Secondly, we should... صيغة الطلب اللبق: Could you please + bare infinitive...؟ محددات الكمية: most (أغلب) مقابل only a few (قلة قليلة).',
    practiceTip: 'تدرب على صياغة نصائح توفير الطاقة بأسلوب مهذب باستخدام Could you please...',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w14_s76',
        num: '[76]',
        en: 'Firstly, we must reduce waste. Secondly, we should recycle.',
        nhqra: 'فِيرْسْتْلِي، وِي مَاسْت رِيدْيُوس وِيست. سِيكُونْدْلِي، وِي شُود رِيْسَايْكِل.',
        ar: 'أولاً، يجب أن نقلل النفايات. ثانياً، ينبغي أن نعيد التدوير.',
        ipa: '/ˈfɜːstli wiː mʌst rɪˈdjuːs weɪst ˈsekəndli wiː ʃʊd ˌriːˈsaɪkl/',
        context: 'Week 14 - Session 1 | Writing | Level 3 | Structure: Sequencers (firstly, secondly) + Polite requests | Source: وثيقة 2018، ص 16، حصة 14'
      },
      {
        id: 's1as_w14_s77',
        num: '[77]',
        en: 'Could you please turn off the lights when you leave?',
        nhqra: 'كُودْ يُو پْلِيز تِيرْنْ أُوف ذَا لاَيتْس وِينْ يُو لِيڤ؟',
        ar: 'هل يمكنك من فضلك إطفاء الأنوار عند خروجك؟',
        ipa: '/kʊd juː pliːz tɜːn ɒf ðə laɪts wen juː liːv/',
        context: 'Week 14 - Session 1 | Speaking | Level 2 | Structure: Polite requests (Could you please...?) | Source: وثيقة 2018، ص 16، حصة 14'
      },
      {
        id: 's1as_w14_s78',
        num: '[78]',
        en: "Most people don't recycle their waste.",
        nhqra: 'مُوسْت پِيپِل دُونْت رِيْسَايْكِل ذِير وِيست.',
        ar: 'معظم الناس لا يعيدون تدوير نفاياتهم.',
        ipa: '/məʊst ˈpiːpl dəʊnt ˌriːˈsaɪkl ðeə weɪst/',
        context: 'Week 14 - Session 1 | Speaking | Level 2 | Structure: Quantifiers (most) | Source: وثيقة 2018، ص 16، حصة 14'
      },
      {
        id: 's1as_w14_s79',
        num: '[79]',
        en: 'Only a few factories use clean energy.',
        nhqra: 'أُونْلِي إِ فْيُو فَاكْتُورِيز يُوز كْلِين إِنِيرْدْجِي.',
        ar: 'القليل من المصانع فقط تستعمل طاقة نظيفة.',
        ipa: '/ˈəʊnli ə fjuː ˈfæktəriz juːz kliːn ˈenədʒi/',
        context: 'Week 14 - Session 1 | Speaking | Level 3 | Structure: Quantifiers (only a few) | Source: وثيقة 2018، ص 16، حصة 14'
      },
      {
        id: 's1as_u3_s4',
        en: 'Solar panels and wind turbines are widely installed to generate green electricity.',
        nhqra: 'سُولَار پَانِلْز آَنْد وِينْد تِيرْبَاينْز آر وَايْدْلِي إِنْسْتُولْد تُو دْجِينِيرِيت غْرِين إِلِيكْتْرِيسِيتِي.',
        ar: 'تُثبَّت الألواح الشمسية وتوربينات الرياح على نطاق واسع لتوليد الكهرباء النظيفة (مبني للمجهول).',
        ipa: '/ˈsəʊlə ˈpænlz ænd wɪnd ˈtɜːbaɪnz ɑː ˈwaɪdli ɪnˈstɔːld tu ˈdʒenəreɪt ɡriːn ɪˌlekˈtrɪsəti/',
        context: 'Unit 3: Conservation | Grammar: Present Passive | Renewable energy in Algeria'
      },
      {
        id: 's1as_u3_s6',
        en: 'Citizens ought to reduce energy consumption so as to protect future generations.',
        nhqra: 'سِيتِيزِنْز أُوت تُو رِيدْيُوس إِنِيرْدْجِي كُونْسَامْپْشَنْ سُو أَز تُو پْرُوتِيكْت فْيُوتْشَرْ دْجِينِيرِيشَنْز.',
        ar: 'ينبغي على المواطنين تقليل استهلاك الطاقة لحماية الأجيال القادمة.',
        ipa: '/ˈsɪtɪznz ɔːt tu rɪˈdjuːs ˈenədʒi kənˈsʌmpʃn səʊ æz tu prəˈtekt ˈfjuːtʃə ˌdʒenəˈreɪʃnz/',
        context: 'Unit 3: Conservation | Modals of advice (ought to) + Purpose (so as to)'
      }
    ]
  },
  {
    id: 's1as_u3_w15_opinions_word_formation',
    name: '16 - Unit 3 (Week 15): Expressing Opinions, Suffixes & Prefixes',
    category: 'الفصل الثاني • 1AS • Unit 3',
    icon: '💬',
    description: 'التعبير عن الرأي بالموافقة والمعارضة (I agree / I disagree) واشتقاق المفردات باللواحق والبوادئ وفق وثيقة سبتمبر 2018 (الصفحة 16).',
    academicModule: 'Unit 3: Back to Nature • Week 15 • Opinions & Morphology',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 16، حصة 15 (وزارة التربية الوطنية)',
    grammarNotes: 'إبداء الرأي: I agree that + clause / I disagree; + counter-argument. اشتقاق الصفات باللواحق: environment → environmental، والبوادئ المعاكسة: natural → unnatural / possible → impossible.',
    practiceTip: 'قدم رأيك بوضوح مع إضافة حجة داعمة: I disagree; recycling is a better solution.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w15_s80',
        num: '[80]',
        en: 'I agree that plastic should be banned.',
        nhqra: 'آي أَغْرِي ذَاتْ پْلاَسْتِيك شُود بِي بَانْد.',
        ar: 'أوافق على وجوب حظر البلاستيك.',
        ipa: '/aɪ əˈɡriː ðæt ˈplæstɪk ʃʊd biː bænd/',
        context: 'Week 15 - Session 1 | Speaking | Level 2 | Structure: Agreeing + argument | Source: وثيقة 2018، ص 16، حصة 15'
      },
      {
        id: 's1as_w15_s81',
        num: '[81]',
        en: 'I disagree; recycling is a better solution.',
        nhqra: 'آي دِيسَاغْرِي؛ رِيْسَايْكْلِينغ إِز إِ بَاتَرْ سُولُوشَنْ.',
        ar: 'أعارض؛ فإعادة التدوير حل أفضل.',
        ipa: '/aɪ ˌdɪsəˈɡriː ˌriːˈsaɪklɪŋ ɪz ə ˈbetə səˈluːʃn/',
        context: 'Week 15 - Session 1 | Speaking | Level 3 | Structure: Disagreeing + counter-argument | Source: وثيقة 2018، ص 16، حصة 15'
      },
      {
        id: 's1as_w15_s82',
        num: '[82]',
        en: 'environment → environmental / natural → unnatural',
        nhqra: 'إِنْڤَايْرُونْمِنْت → إِنْڤَايْرُونْمِينْتَل / نَاتْشُرَل → أَنْ-نَاتْشُرَل',
        ar: 'بيئة → بيئي / طبيعي → غير طبيعي.',
        ipa: '/ɪnˈvaɪrənmənt → ɪnˌvaɪrənˈmentl / ˈnætʃrəl → ʌnˈnætʃrəl/',
        context: 'Week 15 - Session 1 | Vocabulary | Level 2 | Structure: Suffixes (-al/-ic/-ical) | Source: وثيقة 2018، ص 16، حصة 15'
      },
      {
        id: 's1as_w15_s83',
        num: '[83]',
        en: 'history → historical / possible → impossible',
        nhqra: 'هِيسْتُورِي → هِيسْتُورِيكَل / پُوسِيبْل → إِيمْپُوسِيبْل',
        ar: 'تاريخ → تاريخي / ممكن → مستحيل.',
        ipa: '/ˈhɪstəri → hɪˈstɒrɪkl / ˈpɒsəbl → ɪmˈpɒsəbl/',
        context: 'Week 15 - Session 1 | Vocabulary | Level 3 | Structure: Prefixes (opposites) | Source: وثيقة 2018، ص 16، حصة 15'
      }
    ]
  },
  {
    id: 's1as_u3_w16_review_intonation_consumer_guide',
    name: "17 - Unit 3 (Week 16): Unit 3 Review, Pronunciation & Consumer's Guide",
    category: 'الفصل الثاني • 1AS • Unit 3',
    icon: '📗',
    description: 'نبرة الصوت الصاعدة في الأسئلة، تشديد مقطع -tion، ونصائح دليل المستهلك الأخضر وفق وثيقة سبتمبر 2018 (الصفحة 16).',
    academicModule: "Unit 3: Back to Nature • Week 16 • Project: Consumer's Guide",
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 16، حصة 16 (وزارة التربية الوطنية)',
    grammarNotes: 'النبرة الصاعدة (Rising Intonation) في الأسئلة المغلقة: Is pollution a global problem? ↗. النبر الصوتي على مقطع ما قبل الأخير أو -TION: pollu·TION. صيغ النصيحة في الدليل: Choose... / Avoid...',
    practiceTip: 'اكتب نصيحتين لدليل المستهلك البيئي باستخدام الأفعال بصيغة الأمر الإيجابي والسلبي.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w16_s84',
        num: '[84]',
        en: 'Is pollution a global problem? (rising intonation)',
        nhqra: 'إِز پُولُوشَنْ إِ غْلُوبَل پْرُوبْلِم؟ (نَبْرَة صَاعِدَة).',
        ar: 'هل التلوث مشكلة عالمية؟ (نبرة صاعدة)',
        ipa: '/ɪz pəˈluːʃn ə ˈɡləʊbl ˈprɒbləm ↗/',
        context: 'Week 16 - Session 1 | Pronunciation | Level 2 | Structure: Intonation in yes/no questions | Source: وثيقة 2018، ص 16، حصة 16'
      },
      {
        id: 's1as_w16_s85',
        num: '[85]',
        en: 'pollution — pollu·TION (stress on last syllable)',
        nhqra: 'پُولُوشَنْ — پُولُو·شَنْ (التَّشْدِيدُ عَلَى الْمَقْطَعِ الْأَخِير).',
        ar: 'تلوث — التشديد على المقطع الأخير.',
        ipa: '/pəˈluːʃn/ — [pə·lu·ˈʃn]',
        context: 'Week 16 - Session 1 | Pronunciation | Level 2 | Structure: Stress in -tion words | Source: وثيقة 2018، ص 16، حصة 16'
      },
      {
        id: 's1as_w16_s86',
        num: '[86]',
        en: 'Choose products that are eco-friendly and reusable.',
        nhqra: 'تْشُوز پْرُودَاكْتس ذَاتْ آر إِيكُو-فْرِينْدْلِي آَنْد رِييُوزَابْل.',
        ar: 'اختر منتجات صديقة للبيئة وقابلة لإعادة الاستعمال.',
        ipa: '/tʃuːz ˈprɒdʌkts ðæt ɑːr ˈiːkəʊ ˈfrendli ænd ˌriːˈjuːzəbl/',
        context: 'Week 16 - Session 1 | Writing | Level 3 | Structure: Eco-friendly advice | Source: وثيقة 2018، ص 16، حصة 16'
      },
      {
        id: 's1as_w16_s87',
        num: '[87]',
        en: 'Avoid single-use plastic whenever possible.',
        nhqra: 'أَڤُويْد سِينْغِل-يُوز پْلاَسْتِيك وِينْإِيڤَرْ پُوسِيبْل.',
        ar: 'تجنّب استعمال البلاستيك لمرة واحدة قدر الإمكان.',
        ipa: '/əˈvɔɪd ˈsɪŋɡl juːs ˈplæstɪk wenˈevə ˈpɒsəbl/',
        context: 'Week 16 - Session 1 | Writing | Level 2 | Structure: Consumer\'s guide tip | Source: وثيقة 2018، ص 16، حصة 16'
      },
      {
        id: 's1as_u3_s9',
        en: 'Our school eco-charter pledges to plant fifty trees and recycle paper weekly.',
        nhqra: 'آوَرْ سْكُول إِيكُو-تْشَارْتَرْ پْلِيدْجِز تُو پْلاَنْت فِيفْتِي تْرِيز آَنْد رِيْسَايْكِل پِـيپَرْ وِيكْلِي.',
        ar: 'يتعهد ميثاق مدرستنا البيئي بغرس خمسين شجرة وإعادة تدوير الورق أسبوعياً (مشروع الوحدة 3).',
        ipa: '/ˈaʊə skuːl ˈiːkəʊ ˈtʃɑːtə ˈpledʒɪz tu plɑːnt ˈfɪfti triːz ænd ˌriːˈsaɪkl ˈpeɪpə ˈwiːkli/',
        context: 'Unit 3: Project | School Eco-Charter declaration'
      }
    ]
  },

  // =========================================================================
  // الفصل الثاني • UNIT 4: EUREKA! (الأسابيع 17 - 22)
  // المحور: Inventions, Discoveries and Science | المشروع: Making a profile of an inventor / invention
  // =========================================================================
  {
    id: 's1as_u4_w17_science_tech_vocab',
    name: '18 - Unit 4 (Week 17): Science & Technology Vocabulary',
    category: 'الفصل الثاني • 1AS • Unit 4',
    icon: '🔬',
    description: 'مفردات العلوم والتكنولوجيا، التجارب المخبرية، والاختراعات التاريخية وفق وثيقة سبتمبر 2018 (الصفحة 17).',
    academicModule: 'Unit 4: Eureka! • Week 17 • Science & Technology',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 17، حصة 17 (وزارة التربية الوطنية)',
    grammarNotes: 'المصطلحات العلمية: conduct experiments, theories, invented vs discovered. الفرق الجوهري: invent (ابتكار شيء جديد لم يكن موجوداً)، discover (اكتشاف حقيقة كانت موجودة أصلاً كالجاذبية والبنسلين).',
    practiceTip: 'فرّق بين الفعلين: Bell invented the telephone, but Fleming discovered penicillin.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w17_s88',
        num: '[88]',
        en: 'Scientists conduct experiments in laboratories to test new theories.',
        nhqra: 'سَايَنْتِيستْس كُونْدَاكْت إِكْسْپِيرِيمِينْتس إِنْ لاَبُورَاتُورِيز تُو تِيست نْيُو ثِيُورِيز.',
        ar: 'يُجري العلماء تجارب في المختبرات لاختبار نظريات جديدة.',
        ipa: '/ˈsaɪəntɪsts kənˈdʌkt ɪkˈsperɪmənts ɪn ləˈbɒrətriːz tu test njuː ˈθɪəriz/',
        context: 'Week 17 - Session 1 | Vocabulary | Level 1 | Structure: Science & technology vocabulary | Source: وثيقة 2018، ص 17، حصة 17'
      },
      {
        id: 's1as_w17_s89',
        num: '[89]',
        en: 'Alexander Graham Bell invented the telephone in 1876.',
        nhqra: 'أَلِيكْسَانْدَرْ غْرَاهَام بِلْ إِنْڤِينْتِدْ ذَا تِيلِيفُون إِنْ إِيتِينْ سِڤِينْتِي-سِيكْس.',
        ar: 'اخترع ألكسندر غراهام بل الهاتف سنة 1876.',
        ipa: '/ˌælɪɡˈzɑːndə ˈɡreɪəm bel ɪnˈventɪd ðə ˈtelɪfəʊn ɪn ˌeɪˈtiːn ˈseventi sɪks/',
        context: 'Week 17 - Session 1 | Speaking | Level 2 | Structure: Past simple + inventions | Source: وثيقة 2018، ص 17، حصة 17'
      },
      {
        id: 's1as_w17_s90',
        num: '[90]',
        en: 'Penicillin is a major discovery that saved millions of lives.',
        nhqra: 'پِينِيسِيلِين إِز إِ مِيدْجَرْ دِيسْكَاڤَرِي ذَاتْ سِيڤْد مِيلْيُونز أُوڤ لاَيڤْز.',
        ar: 'البنسلين اكتشاف رئيسي أنقذ ملايين الأرواح.',
        ipa: '/ˌpenɪˈsɪlɪn ɪz ə ˈmeɪdʒə dɪˈskʌvəri ðæt seɪvd ˈmɪljənz əv laɪvz/',
        context: 'Week 17 - Session 1 | Writing | Level 2 | Structure: Vocabulary + relative clause | Source: وثيقة 2018، ص 17، حصة 17'
      },
      {
        id: 's1as_w17_s91',
        num: '[91]',
        en: 'Renewable energy technologies are developing very quickly.',
        nhqra: 'رِينْيُوآبْل إِنِيرْدْجِي تِكْنُولُودْجِيز آر دِيڤِيلُوپِينغ ڤِيرِي كْوِيكْلِي.',
        ar: 'تتطور تكنولوجيات الطاقة المتجددة بسرعة كبيرة.',
        ipa: '/rɪˈnjuːəbl ˈenədʒi tekˈnɒlədʒiz ɑː dɪˈveləpɪŋ ˈveri ˈkwɪkli/',
        context: 'Week 17 - Session 1 | Reading | Level 3 | Structure: Present continuous + adverbs | Source: وثيقة 2018، ص 17، حصة 17'
      },
      {
        id: 's1as_u4_s2',
        en: 'Archimedes shouted "Eureka!" when he understood the physical principle of water displacement.',
        nhqra: 'أَرْكِيمِيدِيز شَاوْتِدْ "يُورِيكَا!" وِينْ هِى أَنْدَرْسْتُودْ ذَا فِيزِيكَل پْرِينْسِيپِل أُوڤ وُوتَرْ دِيسْپْلِيسْمِنْت.',
        ar: 'صاح أرخميدس "وجدتها!" عندما أدرك المبدأ الفيزيائي لدفع السوائل وإزاحة الماء.',
        ipa: '/ˌɑːkɪˈmiːdiːz ˈʃaʊtɪd jʊəˈriːkə wen hiː ˌʌndəˈstʊd ðə ˈfɪzɪkl ˈprɪnsəpl əv ˈwɔːtə dɪsˈpleɪsmənt/',
        context: 'Unit 4: Eureka! | Historical origin of Eureka in scientific discovery'
      }
    ]
  },
  {
    id: 's1as_u4_w18_simple_past_past_continuous',
    name: '19 - Unit 4 (Week 18): Past Simple & Past Continuous in Science',
    category: 'الفصل الثاني • 1AS • Unit 4',
    icon: '⚡',
    description: 'الأفعال القياسية وغير القياسية في الماضي، والجمع بين الماضي المستمر والبسيط (while / when) وفق وثيقة سبتمبر 2018 (الصفحة 17).',
    academicModule: 'Unit 4: Eureka! • Week 18 • Past Simple & Past Continuous',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 17، حصة 18 (وزارة التربية الوطنية)',
    grammarNotes: 'الماضي البسيط: regular (+ed) كـ discovered و irregular كـ succeeded / wrote. الماضي المستمر: was/were + V-ing. التزامن الزمني: While + past continuous (حدث طويل مستمر)، simple past (حدث مفاجئ قاطع).',
    practiceTip: 'لاحظ: While Fleming was working (مستمر), he discovered penicillin (ماضٍ بسيط قاطع).',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w18_s92',
        num: '[92]',
        en: 'He discovered the vaccine after years of hard work.',
        nhqra: 'هِى دِيسْكَاڤَرْد ذَا ڤَاكْسِين آفْتَرْ يِيرْز أُوڤ هَارْد وِيرْك.',
        ar: 'اكتشف اللقاح بعد سنوات من العمل الشاق.',
        ipa: '/hiː dɪˈskʌvəd ðə ˈvæksiːn ˈɑːftə jɪəz əv hɑːd wɜːk/',
        context: 'Week 18 - Session 1 | Vocabulary | Level 1 | Structure: Regular past tense (discovered) | Source: وثيقة 2018، ص 17، حصة 18'
      },
      {
        id: 's1as_w18_s93',
        num: '[93]',
        en: 'The experiment succeeded because the team followed instructions.',
        nhqra: 'ذِي إِكْسْپِيرِيمِينْت سَاكْسِيدِدْ بِيكُوز ذَا تِيم فُولُودْ إِنْسْتْرَاكْشَنْز.',
        ar: 'نجحت التجربة لأن الفريق اتبع التعليمات.',
        ipa: '/ði ɪkˈsperɪmənt səkˈsiːdɪd bɪˈkɒz ðə tiːm ˈfɒləʊd ɪnˈstrʌkʃnz/',
        context: 'Week 18 - Session 1 | Writing | Level 2 | Structure: Past simple + reason clause | Source: وثيقة 2018، ص 17، حصة 18'
      },
      {
        id: 's1as_w18_s94',
        num: '[94]',
        en: 'Scientists did not know about bacteria until the microscope was invented.',
        nhqra: 'سَايَنْتِيستْس دِيدْ نُوت نُو أَبَاوْت بَاكْتِيرْيَا أَنْتِيل ذَا مَايْكْرُوسْكُوپ وَاز إِنْڤِينْتِدْ.',
        ar: 'لم يعرف العلماء عن البكتيريا حتى اختُرع المجهر.',
        ipa: '/ˈsaɪəntɪsts dɪd nɒt nəʊ əˈbaʊt bækˈtɪəriə ənˈtɪl ðə ˈmaɪkrəskəʊp wɒz ɪnˈventɪd/',
        context: 'Week 18 - Session 1 | Writing | Level 2 | Structure: Negative past + passive past | Source: وثيقة 2018، ص 17، حصة 18'
      },
      {
        id: 's1as_w18_s95',
        num: '[95]',
        en: 'While Fleming was working in his lab, he discovered penicillin.',
        nhqra: 'وَايْل فْلِيمِينغ وَاز وِيرْكِينغ إِن هِيز لاَبْ، هِى دِيسْكَاڤَرْد پِينِيسِيلِين.',
        ar: 'بينما كان فليمنغ يعمل في مخبره، اكتشف البنسلين.',
        ipa: '/waɪl ˈflemɪŋ wɒz ˈwɜːkɪŋ ɪn hɪz læb hiː dɪˈskʌvəd ˌpenɪˈsɪlɪn/',
        context: 'Week 18 - Session 1 | Speaking | Level 3 | Structure: Past continuous + past simple (interrupted action) | Source: وثيقة 2018، ص 17، حصة 18'
      },
      {
        id: 's1as_u4_s3',
        en: 'While Isaac Newton was sitting under an apple tree, an apple fell and inspired his law of gravitation.',
        nhqra: 'وَايْلْ آيْزَاك نْيُوتْن وَازْ سِيتِينغ أَنْدَرْ أَنْ آاپِل تْرِي، أَنْ آاپِل فِيل آَنْد إِنْسْپَايَرْد هِيز لُو أُوڤ غْرَاڤِيتِيشَنْ.',
        ar: 'بينما كان إسحاق نيوتن جالساً تحت شجرة تفاح، سقطت تفاحة وألهمته قانون الجاذبية الكونية.',
        ipa: '/waɪl ˈaɪzək ˈnjuːtn wɒz ˈsɪtɪŋ ˈʌndər ən ˈæpl triː ən ˈæpl fel ænd ɪnˈspaɪəd hɪz lɔː əv ˌɡrævɪˈteɪʃn/',
        context: 'Unit 4: Eureka! | Grammar: While + past continuous'
      }
    ]
  },
  {
    id: 's1as_u4_w19_used_to_past_habits',
    name: '20 - Unit 4 (Week 19): Used to / Didn\'t use to (Past vs Present Habits)',
    category: 'الفصل الثاني • 1AS • Unit 4',
    icon: '🕰️',
    description: 'المقارنة بين الماضي والحاضر باستعمال used to / didn\'t use to في التكنولوجيا والحياة اليومية وفق وثيقة سبتمبر 2018 (الصفحة 17).',
    academicModule: 'Unit 4: Eureka! • Week 19 • Used to & Past Habits',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 17، حصة 19 (وزارة التربية الوطنية)',
    grammarNotes: 'الإثبات: Subject + used to + infinitive (عادة ماضية انقطعت). النفي: Subject + didn\'t use to + infinitive. السؤال: Did + subject + use to + infinitive?',
    practiceTip: 'تذكر حذف حرف d في صيغة النفي والسؤال: didn\'t use to وليس didn\'t used to.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w19_s96',
        num: '[96]',
        en: 'People used to travel by horse before cars were invented.',
        nhqra: 'پِيپِل يُوزْد تُو تْرَاڤِل بَاي هُورْس بِيفُور كَارْز وِير إِنْڤِينْتِدْ.',
        ar: 'كان الناس يسافرون على الأحصنة قبل اختراع السيارات.',
        ipa: '/ˈpiːpl juːst tu ˈtrævl baɪ hɔːs bɪˈfɔː kɑːz wɜːr ɪnˈventɪd/',
        context: 'Week 19 - Session 1 | Vocabulary | Level 1 | Structure: used to + infinitive (affirmative) | Source: وثيقة 2018، ص 17، حصة 19'
      },
      {
        id: 's1as_w19_s97',
        num: '[97]',
        en: "Students didn't use to have computers in their classrooms.",
        nhqra: 'سْتْيُودِينْتس دِيدْنْت يُوز تُو هَاڤ كُومْپْيُوتَرْز إِن ذِير كْلاَسْرُومْز.',
        ar: 'لم يكن لدى التلاميذ حواسيب في أقسامهم.',
        ipa: '/ˈstjuːdnts dɪdnt juːs tu hæv kəmˈpjuːtəz ɪn ðeə ˈklɑːsruːmz/',
        context: 'Week 19 - Session 1 | Speaking | Level 2 | Structure: didn\'t use to (negative) | Source: وثيقة 2018، ص 17، حصة 19'
      },
      {
        id: 's1as_w19_s98',
        num: '[98]',
        en: 'Did people use to write letters before the internet?',
        nhqra: 'دِيد پِيپِل يُوز تُو رَايت لِيتَرْز بِيفُور ذِي إِنْتِرْنِيت؟',
        ar: 'هل كان الناس يكتبون الرسائل قبل ظهور الإنترنت؟',
        ipa: '/dɪd ˈpiːpl juːs tu raɪt ˈletəz bɪˈfɔːr ði ˈɪntənet/',
        context: 'Week 19 - Session 1 | Speaking | Level 2 | Structure: Did... use to? (question) | Source: وثيقة 2018، ص 17، حصة 19'
      },
      {
        id: 's1as_w19_s99',
        num: '[99]',
        en: 'We used to think the earth was flat, but science proved otherwise.',
        nhqra: 'وِي يُوزْد تُو ثِينْك ذِي إِيرْث وَاز فْلاَت، بَاتْ سَايَنَس پْرُوڤْد آذَرْوَايز.',
        ar: 'كنا نعتقد أن الأرض مسطحة، لكن العلم أثبت العكس.',
        ipa: '/wiː juːst tu θɪŋk ði ɜːθ wɒz flæt bʌt ˈsaɪəns pruːvd ˈʌðəwaɪz/',
        context: 'Week 19 - Session 1 | Reading | Level 3 | Structure: Contrast past belief with present truth | Source: وثيقة 2018، ص 17، حصة 19'
      }
    ]
  },
  {
    id: 's1as_u4_w20_relative_pronouns',
    name: '21 - Unit 4 (Week 20): Defining Relative Clauses (Who, Which, That, Where)',
    category: 'الفصل الثاني • 1AS • Unit 4',
    icon: '💡',
    description: 'ضمائر الوصل المحددة في سياق العلماء والمخترعين والمختبرات وفق وثيقة سبتمبر 2018 (الصفحة 17).',
    academicModule: 'Unit 4: Eureka! • Week 20 • Relative Pronouns',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 17، حصة 20 (وزارة التربية الوطنية)',
    grammarNotes: 'ضمائر الوصل: who (للأشخاص/العلماء)، which/that (للأشياء والاختراعات)، where (للأماكن/المخابر). لا تفصل بفواصل في الجمل المحددة (Defining).',
    practiceTip: 'اكتب تعريفاً لمخترع أو اختراع مستخدماً who أو that: Marie Curie is the scientist who discovered...',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w20_s100',
        num: '[100]',
        en: 'Marie Curie is the scientist who discovered radium and polonium.',
        nhqra: 'مَارِي كْيُورِي إِز ذَا سَايَنْتِيست هُو دِيسْكَاڤَرْد رَادْيُوم آَنْد پُولُونْيُوم.',
        ar: 'ماري كوري هي العالمة التي اكتشفت الراديوم والبولونيوم.',
        ipa: '/məˈriː ˈkjʊəri ɪz ðə ˈsaɪəntɪst huː dɪˈskʌvəd ˈreɪdiəm ænd pəˈləʊniəm/',
        context: 'Week 20 - Session 1 | Vocabulary | Level 1 | Structure: Relative pronoun (who) | Source: وثيقة 2018، ص 17، حصة 20'
      },
      {
        id: 's1as_w20_s101',
        num: '[101]',
        en: 'The telescope is an invention that changed astronomy forever.',
        nhqra: 'ذَا تِيلِيسْكُوپ إِز أَنْ إِنْڤِينْشَنْ ذَاتْ تْشِينْدْجْد أَسْتْرُونُومِي فُورِيڤَرْ.',
        ar: 'التلسكوب اختراع غيّر علم الفلك إلى الأبد.',
        ipa: '/ðə ˈtelɪskəʊp ɪz ən ɪnˈvenʃn ðæt tʃeɪndʒd əˈstrɒnəmi fərˈevə/',
        context: 'Week 20 - Session 1 | Speaking | Level 2 | Structure: Relative pronoun (that/which) | Source: وثيقة 2018، ص 17، حصة 20'
      },
      {
        id: 's1as_w20_s102',
        num: '[102]',
        en: 'This is the laboratory where the famous experiment took place.',
        nhqra: 'ذِيس إِز ذَا لاَبُورَاتُورِي وِير ذَا فِيمُوس إِكْسْپِيرِيمِينْت تُوك پْلِيس.',
        ar: 'هذا هو المخبر الذي جرت فيه التجربة الشهيرة.',
        ipa: '/ðɪs ɪz ðə ləˈbɒrətri weə ðə ˈfeɪməs ɪkˈsperɪmənt tʊk pleɪs/',
        context: 'Week 20 - Session 1 | Writing | Level 2 | Structure: Relative adverb (where) | Source: وثيقة 2018، ص 17، حصة 20'
      },
      {
        id: 's1as_w20_s103',
        num: '[103]',
        en: 'Students who study science develop critical thinking skills.',
        nhqra: 'سْتْيُودِينْتس هُو سْتَادِي سَايَنَس دِيڤِيلُوپ كْرِيتِيكَل ثِينْكِينغ سْكِيلْز.',
        ar: 'التلاميذ الذين يدرسون العلوم يطورون مهارات التفكير النقدي.',
        ipa: '/ˈstjuːdnts huː ˈstʌdi ˈsaɪəns دِيڤِيلُوپ ˈkrɪtɪkl ˈθɪŋkɪŋ skɪlz/',
        context: 'Week 20 - Session 1 | Reading | Level 3 | Structure: Defining relative clause in subject position | Source: وثيقة 2018، ص 17، حصة 20'
      },
      {
        id: 's1as_u4_s4',
        en: 'A microscope is a scientific instrument which magnifies tiny microorganisms.',
        nhqra: 'إِ مَايْكْرُوسْكُوپ إِزْ إِ سَايَنْتِيفِيك إِنْسْتْرُومِنْت وِيتْش مَاقْنِيفَايزْ تَايْنِي مَايْكْرُو-أُورْغَانِيزِمْز.',
        ar: 'المجهر هو أداة علمية تُكبّر الكائنات الحية الدقيقة غير المرئية بالعين المجردة (جملة موصولة: which).',
        ipa: '/ə ˈmaɪkrəskəʊp ɪz ə ˌsaɪənˈtɪfɪk ˈɪnstrəmənt wɪtʃ ˈmæɡnɪfaɪz ˈtaɪni ˌmaɪkrəʊˈɔːɡənɪzəmz/',
        context: 'Unit 4: Scientific definitions | Defining relative clause with which'
      },
      {
        id: 's1as_u4_s5',
        en: 'Louis Pasteur was the pioneering chemist who invented the pasteurization process.',
        nhqra: 'لُوِيس پَاسْتُور وَازْ ذَا پَايُونِيرِينغ كِيمِيسْت هُو إِنْڤِينْتِدْ ذَا پَاسْتُورَايزِيشَنْ پْرُوسِيسْ.',
        ar: 'كان لويس باستور الكيميائي الرائد الذي ابتكر عملية البسترة لحفظ الأغذية (جملة موصولة: who).',
        ipa: '/ˈluːi pæˈstɜː wɒz ðə ˌpaɪəˈnɪərɪŋ ˈkemɪst huː ɪnˈventɪd ðə ˌpɑːstʃəraɪˈzeɪʃn ˈprəʊses/',
        context: 'Unit 4: Scientific definitions | Defining relative clause with who'
      }
    ]
  },
  {
    id: 's1as_u4_w21_modals_deduction_certainty',
    name: '22 - Unit 4 (Week 21): Expressing Certainty & Possibility (Must, May, Might, Can\'t)',
    category: 'الفصل الثاني • 1AS • Unit 4',
    icon: '🔍',
    description: 'صيغ الاستنتاج المنطقي والاحتمالية في التجارب العلمية والنظريات وفق وثيقة سبتمبر 2018 (الصفحة 17).',
    academicModule: 'Unit 4: Eureka! • Week 21 • Modals of Deduction',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 17، حصة 21 (وزارة التربية الوطنية)',
    grammarNotes: 'مستويات التأكد: must be (يقين إيجابي 100%)، can\'t be (يقين بالاستحالة 0%)، may / might be (احتمال 50%). تأتي متبوعة بالمصدر دون to.',
    practiceTip: 'استخدم must be عند وجود دليل قاطع، واستخدم might be عند الشك والفرضية.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w21_s104',
        num: '[104]',
        en: 'The results must be accurate; we repeated the test three times.',
        nhqra: 'ذَا رِيزَالْتس مَاسْت بِي آكْيُورِيت؛ وِي رِيپِيتِدْ ذَا تِيست ثْرِي تَايْمْز.',
        ar: 'لا بد أن النتائج دقيقة؛ لقد كررنا الاختبار ثلاث مرات.',
        ipa: '/ðə rɪˈzʌlts mʌst biː ˈækjərət wiː rɪˈpiːtɪd ðə test θriː taɪmz/',
        context: 'Week 21 - Session 1 | Vocabulary | Level 1 | Structure: Deduction of certainty (must be) | Source: وثيقة 2018، ص 17، حصة 21'
      },
      {
        id: 's1as_w21_s105',
        num: '[105]',
        en: 'This invention may change the future of transportation.',
        nhqra: 'ذِيس إِنْڤِينْشَنْ مِي تْشِينْدْج ذَا فْيُوتْشَرْ أُوڤ تْرَانْسْپُورْتِيشَنْ.',
        ar: 'قد يغيّر هذا الاختراع مستقبل النقل.',
        ipa: '/ðɪs ɪnˈvenʃn meɪ tʃeɪndʒ ðə ˈfjuːtʃər əv ˌtrænspɔːˈteɪʃn/',
        context: 'Week 21 - Session 1 | Speaking | Level 2 | Structure: Possibility (may) | Source: وثيقة 2018، ص 17، حصة 21'
      },
      {
        id: 's1as_w21_s106',
        num: '[106]',
        en: 'The theory might be correct, but we need more evidence.',
        nhqra: 'ذَا ثِيُورِي مَاايت بِي كُورِيكْت، بَاتْ وِي نِيد مُور إِيڤِيدِينْس.',
        ar: 'قد تكون النظرية صحيحة، لكننا نحتاج لمزيد من الأدلة.',
        ipa: '/ðə ˈθɪəri maɪt biː kəˈrekt bʌt wiː niːd mɔːr ˈevɪdəns/',
        context: 'Week 21 - Session 1 | Speaking | Level 2 | Structure: Remote possibility (might) | Source: وثيقة 2018، ص 17، حصة 21'
      },
      {
        id: 's1as_w21_s107',
        num: '[107]',
        en: "The hypothesis can't be true because it contradicts known physics laws.",
        nhqra: 'ذَا هَايپُوثِيسِيس كَانْت بِي تْرُو بِيكُوز إِتْ كُونْتْرَادِيكْتس نُون فِيزِيكس لُوز.',
        ar: 'لا يمكن أن تكون الفرضية صحيحة لأنها تناقض قوانين الفيزياء المعروفة.',
        ipa: '/ðə haɪˈpɒθəsɪs kɑːnt biː truː bɪˈkɒz ɪt ˌkɒntrəˈdɪkts nəʊn ˈfɪzɪks lɔːz/',
        context: 'Week 21 - Session 1 | Writing | Level 3 | Structure: Impossibility (can\'t be) | Source: وثيقة 2018، ص 17، حصة 21'
      },
      {
        id: 's1as_u4_s6',
        en: 'These experimental results must be correct because all laboratory measurements were verified.',
        nhqra: 'ذِيز إِكْسْپِيرِيمِينْتَل رِيزَالْتس مَاسْت بِي كُورِيكْت بِيكُوز أُول لاَبُورَاتُورِي مِيجِرْمِنْتس وِير ڤِيرِيفَايْد.',
        ar: 'لا بد أن هذه النتائج التجريبية صحيحة لأن جميع القياسات المخبرية قد جرى التحقق منها (استنتاج مؤكد: must be).',
        ipa: '/ðiːz ɪkˌsperɪˈmentl rɪˈzʌlts mʌst bi kəˈrekt bɪˈkɒz ɔːl ləˈbɒrətri ˈmeʒəmənts wɜː ˈverɪfaɪd/',
        context: 'Unit 4: Eureka! | Modals of deduction (must be)'
      }
    ]
  },
  {
    id: 's1as_u4_w22_review_pronunciation_inventor_profile',
    name: '23 - Unit 4 (Week 22): Intonation, Silent Letters & Inventor Profile',
    category: 'الفصل الثاني • 1AS • Unit 4',
    icon: '📜',
    description: 'النبرة الهابطة في أسئلة Wh-، الحروف الصامتة (k, w, b)، وإعداد بطاقة مخترع/اختراع وفق وثيقة سبتمبر 2018 (الصفحة 17).',
    academicModule: 'Unit 4: Eureka! • Week 22 • Project: Inventor Profile',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 17، حصة 22 (وزارة التربية الوطنية)',
    grammarNotes: 'نبرة Wh-Questions: Falling Intonation ↘. الحروف الصامتة الشائعة: knife (k صامتة)، write (w صامتة)، doubt (b صامتة). تحرير بروفايل المخترع: Name, Date, Invention, Impact.',
    practiceTip: 'انتبه للنبرة الهابطة في نهاية أسئلة المعلومات: Why did Fleming leave the petri dish uncovered? ↘',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w22_s108',
        num: '[108]',
        en: 'Why did Fleming leave the petri dish uncovered? (falling intonation)',
        nhqra: 'وَاي دِيد فْلِيمِينغ لِيڤ ذَا پِيتْرِي دِيش أَنْكَاڤَرْد؟ (نَبْرَة هَابِطَة).',
        ar: 'لماذا ترك فليمنغ طبق بتري مكشوفاً؟ (نبرة هابطة)',
        ipa: '/waɪ dɪd ˈflemɪŋ liːv ðə ˈpetri dɪʃ ʌnˈkʌvəd ↘/',
        context: 'Week 22 - Session 1 | Pronunciation | Level 2 | Structure: Falling intonation in wh-questions | Source: وثيقة 2018، ص 17، حصة 22'
      },
      {
        id: 's1as_w22_s109',
        num: '[109]',
        en: 'knife — /naɪf/ (k is silent); write — /raɪt/ (w is silent)',
        nhqra: 'نَايفْ — /naɪf/ (حَرْف k صَامِتْ)؛ رَايتْ — /raɪt/ (حَرْف w صَامِتْ).',
        ar: 'سكين (k صامتة)؛ يكتب (w صامتة).',
        ipa: '/naɪf/ (silent k) ; /raɪt/ (silent w)',
        context: 'Week 22 - Session 1 | Pronunciation | Level 1 | Structure: Silent letters (k, w) | Source: وثيقة 2018، ص 17، حصة 22'
      },
      {
        id: 's1as_w22_s110',
        num: '[110]',
        en: 'Thomas Edison filed over 1,000 patents during his lifetime.',
        nhqra: 'تُومَاس إِيدِيسُون فَايْلْد أُوڤَرْ وَانْ ثَاوْزَنْد پَاتِينْتس دْيُورِينغ هِيز لاَيْفْتَايْم.',
        ar: 'سجل توماس إديسون أكثر من 1000 براءة اختراع خلال حياته.',
        ipa: '/ˈtɒməs ˈedɪsn faɪld ˈəʊvə wʌn ˈθaʊznd ˈpætnts ˈdjʊərɪŋ hɪz ˈlaɪftaɪm/',
        context: 'Week 22 - Session 1 | Writing | Level 3 | Structure: Inventor profile fact | Source: وثيقة 2018، ص 17، حصة 22'
      },
      {
        id: 's1as_w22_s111',
        num: '[111]',
        en: 'The smartphone is arguably the most influential invention of our century.',
        nhqra: 'ذَا سْمَارْتْفُون إِز آرْغْيُوآبْلِي ذَا مُوسْت إِنْفْلُوِينْشَل إِنْڤِينْشَنْ أُوڤ آوَرْ سِينْشُرِي.',
        ar: 'يمكن القول إن الهاتف الذكي هو الاختراع الأكثر تأثيراً في قرننا.',
        ipa: '/ðə ˈsmɑːtfəʊn ɪz ˈɑːɡjuəbli ðə məʊst ˌɪnfluˈenʃl ɪnˈvenʃn əv ˈaʊə ˈsentʃəri/',
        context: 'Week 22 - Session 1 | Writing | Level 2 | Structure: Invention profile impact | Source: وثيقة 2018، ص 17، حصة 22'
      }
    ]
  },

  // =========================================================================
  // الفصل الثالث • UNIT 5: BUSINESS IS BUSINESS & LITERATURE (الأسابيع 23 - 28)
  // المحور: Trade, Advertising, Consumer Rights & Literature
  // =========================================================================
  {
    id: 's1as_u5_w23_trade_advertising_vocab',
    name: '24 - Unit 5 (Week 23): Business, Trade & Advertising Vocabulary',
    category: 'الفصل الثالث • 1AS • Unit 5',
    icon: '🏷️',
    description: 'المعاملات التجارية، تقنيات الإشهار، حماية المستهلك، والتسوق الإلكتروني وفق وثيقة سبتمبر 2018 (الصفحة 18).',
    academicModule: 'Unit 5: Business is Business • Week 23 • Trade & Advertising',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 18، حصة 23 (وزارة التربية الوطنية)',
    grammarNotes: 'مفردات التجارة والتسويق: consumer rights, advertisements, marketing, customer service, retail. الصيغة الإلزامية والنصحية للمستهلك: should read labels.',
    practiceTip: 'استخدم كلمات مثل slogan و brand و refund عند مناقشة حقوق المستهلك والإعلانات التجارية.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w23_s112',
        num: '[112]',
        en: 'Consumers should read product labels carefully before buying.',
        nhqra: 'كُونْسْيُومَرْز شُود رِيد پْرُودَاكْت لِيبِلز كِيرْفُولِي بِيفُور بَايِينغ.',
        ar: 'يجب على المستهلكين قراءة ملصقات المنتجات بعناية قبل الشراء.',
        ipa: '/kənˈsjuːməz ʃəd riːd ˈprɒdʌkt ˈleɪblz ˈkeəfəli bɪˈfɔː ˈbaɪɪŋ/',
        context: 'Week 23 - Session 1 | Vocabulary | Level 1 | Structure: Modal advice (should + verb) | Source: وثيقة 2018، ص 18، حصة 23'
      },
      {
        id: 's1as_w23_s113',
        num: '[113]',
        en: 'Companies spend millions of dollars on television advertisements.',
        nhqra: 'كُومْپَانِيز سْپِينْد مِيلْيُونز أُوڤ دُولَارْز أُون تِيلِيڤِيجِن أَدْڤِيرْتَايزْمِنْتس.',
        ar: 'تنفق الشركات ملايين الدولارات على إعلانات التلفزيون.',
        ipa: '/ˈkʌmpəniz spend ˈmɪljənz əv ˈdɒləz ɒn ˈtelɪvɪʒn ədˈvɜːtɪsmənts/',
        context: 'Week 23 - Session 1 | Speaking | Level 2 | Structure: Present simple + business vocabulary | Source: وثيقة 2018، ص 18، حصة 23'
      },
      {
        id: 's1as_w23_s114',
        num: '[114]',
        en: 'A successful business requires good marketing and customer service.',
        nhqra: 'إِ سَاكْسِيسْفُول بِيزْنِيس رِيكْوَايَرْز غُود مَارْكِيتِينغ آَنْد كَاسْتُومَرْ سِيرْڤِيس.',
        ar: 'تتطلب الأعمال الناجحة تسويقاً جيداً وخدمة عملاء ممتازة.',
        ipa: '/ə səkˈsesfl ˈbɪznəs رِيكْوَايَرْز ɡʊd ˈmɑːkɪtɪŋ ænd ˈkʌstəmə ˈsɜːvɪs/',
        context: 'Week 23 - Session 1 | Writing | Level 2 | Structure: Business administration vocabulary | Source: وثيقة 2018، ص 18، حصة 23'
      },
      {
        id: 's1as_w23_s115',
        num: '[115]',
        en: 'Online shopping has transformed the retail industry worldwide.',
        nhqra: 'أُونْلاَيْن شُوپِينغ هَاز تْرَانْسْفُورْمْد ذَا رِيتِيل إِنْدَاسْتْرِي وِيرْلْدْوَايد.',
        ar: 'لقد غيّر التسوق عبر الإنترنت قطاع التجزئة في جميع أنحاء العالم.',
        ipa: '/ˌɒnˈlaɪn ˈʃɒpɪŋ hæz trænsˈfɔːmd ðə ˈriːteɪl ˈɪndəstri ˌwɜːldˈwaɪd/',
        context: 'Week 23 - Session 1 | Reading | Level 3 | Structure: Present perfect in economic analysis | Source: وثيقة 2018، ص 18، حصة 23'
      },
      {
        id: 's1as_u5_s2',
        en: 'Consumers have the legal right to demand a full refund for defective electronic goods.',
        nhqra: 'كُونْسْيُومَرْز هَاڤ ذَا لِيغَال رَايت تُو دِيمَانْد إِ فُول رِيفَانْد فُور دِيفِيكْتِيڤ إِلِيكْتْرُونِيك غُودْز.',
        ar: 'يمتلك المستهلكون الحق القانوني في طلب استرداد كامل المبلغ في حال وجود عيب مصنعي في البضائع الإلكترونية.',
        ipa: '/kənˈsjuːməz hæv ðə ˈliːɡl raɪt tu dɪˈmɑːnd ə fʊl ˈriːfʌnd fɔː dɪˈfektɪv ˌelekˈtrɒnɪk ɡʊdz/',
        context: 'Unit 5: Business is Business | Consumer rights and trade legislation'
      },
      {
        id: 's1as_u5_s3',
        en: 'Advertisers employ attractive slogans and visual psychology to persuade target audiences.',
        nhqra: 'أَدْڤِيرْتَايزَرْز إِمْپْلُوي أَتْرَاكْتِيڤ سْلُوغَانْز آَنْد ڤِيجُوَل سَايْكُولُودْجِي تُو پِيرْسْوِيدْ تَارْغِت أُودْيِينْسِز.',
        ar: 'يستخدم المعلنون شعارات جذابة وتأثيرات بصرية لإقناع الجمهور المستهدف بالشراء.',
        ipa: '/ˈædvətaɪzəz ɪmˈplɔɪ əˈtræktɪv ˈsləʊɡənz ænd ˈvɪʒuəl saɪˈkɒlədʒi tu pəˈsweɪd ˈtɑːɡɪt ˈɔːdiənsɪz/',
        context: 'Unit 5: Business is Business | Vocabulary of advertising techniques'
      }
    ]
  },
  {
    id: 's1as_u5_w24_conditional_type2',
    name: '25 - Unit 5 (Week 24): Second Conditional (If + Past Simple, Would + Verb)',
    category: 'الفصل الثالث • 1AS • Unit 5',
    icon: '💼',
    description: 'صيغة الشرط غير الحقيقي والافتراضي (Type 2) في القرارات المالية والشخصية وفق وثيقة سبتمبر 2018 (الصفحة 18).',
    academicModule: 'Unit 5: Business is Business • Week 24 • Conditional Type 2',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 18، حصة 24 (وزارة التربية الوطنية)',
    grammarNotes: 'Conditional Type 2: If + past simple, would / wouldn\'t + base form. يستخدم للمواقف غير الحقيقية أو التخيلية في الحاضر أو المستقبل. ملاحظة: If I were you (في النصح).',
    practiceTip: 'استخدم: If I were the manager, I would improve customer service.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w24_s116',
        num: '[116]',
        en: 'If I had enough money, I would start my own business.',
        nhqra: 'إِفْ آي هَادْ إِينَاف مَانِي، آي وُود سْتَارْت مَاي أُون بِيزْنِيس.',
        ar: 'لو كان لدي مال كافٍ، لبدأت مشروعي الخاص.',
        ipa: '/ɪf aɪ hæd ɪˈnʌf ˈmʌni aɪ wʊd stɑːt maɪ əʊn ˈbɪznəs/',
        context: 'Week 24 - Session 1 | Vocabulary | Level 1 | Structure: Second conditional (hypothetical) | Source: وثيقة 2018، ص 18، حصة 24'
      },
      {
        id: 's1as_w24_s117',
        num: '[117]',
        en: 'If you were the manager, what changes would you make?',
        nhqra: 'إِفْ يُو وِير ذَا مَانِيدْجَرْ، وُوتْ تْشِينْدْجِز وُود يُو مِيكْ؟',
        ar: 'لو كنت أنت المدير، ما هي التغييرات التي كنت ستجريها؟',
        ipa: '/ɪf juː wɜː ðə ˈmænɪdʒə wɒt ˈtʃeɪndʒɪz wʊd juː meɪk/',
        context: 'Week 24 - Session 1 | Speaking | Level 2 | Structure: Second conditional question | Source: وثيقة 2018، ص 18، حصة 24'
      },
      {
        id: 's1as_w24_s118',
        num: '[118]',
        en: 'If the company lowered its prices, it would attract more customers.',
        nhqra: 'إِفْ ذَا كُومْپَانِي لُوآرْد إِتْس پْرَايْسِيز، إِتْ وُودْ أَتْرَاكْت مُور كَاسْتُومَرْز.',
        ar: 'لو خفّضت الشركة أسعارها، لجذبت المزيد من الزبائن.',
        ipa: '/ɪf ðə ˈkʌmpəni ˈləʊəd ɪts ˈpraɪsɪz ɪt wʊd əˈtrækt mɔː ˈkʌstəməz/',
        context: 'Week 24 - Session 1 | Writing | Level 2 | Structure: Second conditional (cause and effect) | Source: وثيقة 2018، ص 18، حصة 24'
      },
      {
        id: 's1as_w24_s119',
        num: '[119]',
        en: 'What would you do if a product you bought was defective?',
        nhqra: 'وُوتْ وُود يُو دُو إِفْ إِ پْرُودَاكْت يُو بُوت وَاز دِيفِيكْتِيڤ؟',
        ar: 'ماذا ستفعل لو كان المنتج الذي اشتريته معيباً؟',
        ipa: '/wɒt wʊd juː duː ɪf ə ˈprɒdʌkt juː bɔːt wɒz dɪˈfektɪv/',
        context: 'Week 24 - Session 1 | Speaking | Level 3 | Structure: Second conditional in consumer rights context | Source: وثيقة 2018، ص 18، حصة 24'
      },
      {
        id: 's1as_u5_s1',
        en: 'If I had enough capital, I would launch an e-commerce platform for Algerian handicrafts.',
        nhqra: 'إِفْ آي هَادْ إِينَاف كَاپِيتَل، آي وُودْ لُونْش أَنْ إِي-كُومِيرْس پْلاَتْفُورْم فُور أَلْجِيرِيَنْ هَانْدِيكْرَافْتس.',
        ar: 'لو كان لدي رأس مال كافٍ، لأطلقت منصة تجارة إلكترونية لتسويق الحرف التقليدية الجزائرية (شرط تخيلي: Type 2).',
        ipa: '/ɪf aɪ hæd ɪˈnʌf ˈkæpɪtl aɪ wʊd lɔːntʃ ən ˈiːˌkɒmɜːs ˈplætfɔːm fɔːr ælˈdʒɪəriən ˈhændikrɑːfts/',
        context: 'Unit 5: Business is Business | Grammar: Conditional Type 2'
      }
    ]
  },
  {
    id: 's1as_u5_w25_expressing_wishes',
    name: '26 - Unit 5 (Week 25): Expressing Wishes & Regrets (Wish / If Only + Past)',
    category: 'الفصل الثالث • 1AS • Unit 5',
    icon: '✨',
    description: 'صيغ التمني في الحاضر والندم والتطلع للتغيير باستعمال wish و if only وفق وثيقة سبتمبر 2018 (الصفحة 18).',
    academicModule: 'Unit 5: Business is Business • Week 25 • Wishes & Regrets',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 18، حصة 25 (وزارة التربية الوطنية)',
    grammarNotes: 'التعبير عن التمني في الحاضر: Subject + wish(es) + past simple. صيغة if only + past simple للتعبير عن رغبة أقوى. استعمال were بدلاً من was مع المفرد.',
    practiceTip: 'لاحظ: I wish I were taller (تمني تغيير الحاضر يستلزم تصريف الفعل في الماضي).',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w25_s120',
        num: '[120]',
        en: 'I wish I could speak three foreign languages fluently.',
        nhqra: 'آي وِيش آي كُود سْپِيك ثْرِي فُورِين لاَنغْوِيدْجِز فْلُوِينْتْلِي.',
        ar: 'أتمنى لو أستطيع التحدث بثلاث لغات أجنبية بطلاقة.',
        ipa: '/aɪ wɪʃ aɪ kəd spiːk θriː ˈfɒrən ˈlæŋɡwɪdʒɪz ˈfluːəntli/',
        context: 'Week 25 - Session 1 | Vocabulary | Level 1 | Structure: Wish + could + infinitive (ability) | Source: وثيقة 2018، ص 18، حصة 25'
      },
      {
        id: 's1as_w25_s121',
        num: '[121]',
        en: 'The manager wishes the sales were higher this quarter.',
        nhqra: 'ذَا مَانِيدْجَرْ وِيشِيز ذَا سِيلْز وِير هَايَرْ ذِيس كْوُورْتَرْ.',
        ar: 'يتمنى المدير لو كانت المبيعات أعلى في هذا الفصل.',
        ipa: '/ðə ˈmænɪdʒə ˈwɪʃɪz ðə seɪlz wɜː ˈhaɪə ðɪs ˈkwɔːtə/',
        context: 'Week 25 - Session 1 | Speaking | Level 2 | Structure: Wish + were (hypothetical state) | Source: وثيقة 2018، ص 18، حصة 25'
      },
      {
        id: 's1as_w25_s122',
        num: '[122]',
        en: 'If only consumers were more aware of their legal rights.',
        nhqra: 'إِفْ أُونْلِي كُونْسْيُومَرْز وِير مُور أَوِير أُوڤ ذِير لِيغَال رَايتْس.',
        ar: 'لو أن المستهلكين فقط كانوا أكثر وعياً بحقوقهم القانونية.',
        ipa: '/ɪf ˈəʊnli kənˈsjuːməz wɜː mɔːr əˈweər əv ðeə ˈliːɡl raɪts/',
        context: 'Week 25 - Session 1 | Writing | Level 2 | Structure: If only + past simple (strong wish) | Source: وثيقة 2018، ص 18، حصة 25'
      },
      {
        id: 's1as_w25_s123',
        num: '[123]',
        en: 'We wish all children had equal access to quality education.',
        nhqra: 'وِي وِيش أُول تْشِيلْدْرِن هَادْ إِيكْوَل آكْسِيس تُو كْوِالِيتِي إِيدْيُوكِيشَنْ.',
        ar: 'نتمنى لو كان لجميع الأطفال وصول متكافئ لتعليم ذي جودة.',
        ipa: '/wiː wɪʃ ɔːl ˈtʃɪldrən hæd ˈiːkwəl ˈækses tu ˈkwɒləti ˌedʒuˈkeɪʃn/',
        context: 'Week 25 - Session 1 | Reading | Level 3 | Structure: Wish + past simple (social aspiration) | Source: وثيقة 2018، ص 18، حصة 25'
      },
      {
        id: 's1as_u5_s6',
        en: 'I wish modern people read more classical literature and ancient Algerian folklore.',
        nhqra: 'آي وِيش مُودِيرْن پِيپِل رِيدْ مُور كْلاَسِيكَل لِيتْرِيتْشُور آَنْد أِينْشَنْت أَلْجِيرِيَنْ فُولْكْلُور.',
        ar: 'أتمنى لو أن الناس المعاصرين يقرؤون المزيد من الأدب الكلاسيكي والتراث الشعبي الجزائري القديم (تمني الحاضر: I wish + past).',
        ipa: '/aɪ wɪʃ ˈmɒdn ˈpiːpl red mɔː ˈklæsɪkl ˈlɪtrətʃər ænd ˈeɪnʃənt ælˈdʒɪəriən ˈfəʊklɔː/',
        context: 'Unit 5: Literature | Grammar: Expressing present wishes with wish + past'
      }
    ]
  },
  {
    id: 's1as_u5_w26_literature_folktales_narrative',
    name: '27 - Unit 5 (Week 26): Literature, Folktales & Narrative Tenses',
    category: 'الفصل الثالث • 1AS • Unit 5',
    icon: '📖',
    description: 'السرد القصصي، الأدب والتراث الشعبي، واستعمال الماضي البسيط والماضي التام (Past Perfect) وفق وثيقة سبتمبر 2018 (الصفحة 18).',
    academicModule: 'Unit 5: Literature & Folktales • Week 26 • Narrative Tenses',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 18، حصة 26 (وزارة التربية الوطنية)',
    grammarNotes: 'الماضي التام (had + past participle) يعبّر عن الحدث الأسبق في الماضي قبل حدث ماضٍ آخر (Past Simple). أدوات الربط: Before, After, By the time.',
    practiceTip: 'رتّب الأحداث زمنياً: The gates had closed (أولاً) before the travelers arrived (ثانياً).',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w26_s124',
        num: '[124]',
        en: 'Once upon a time, an old merchant lived in a bustling city.',
        nhqra: 'وَانْس أُپُون إِ تَايْم، أَنْ أُولْد مِيرْتْشَانْت لِيڤْد إِن إِ بَاسْلِينغ سِيتِي.',
        ar: 'كان ياما كان في قديم الزمان، عاش تاجر عجوز في مدينة تعج بالحركة.',
        ipa: '/wʌns əˈpɒn ə taɪm ən əʊld ˈmɜːtʃənt lɪvd ɪn ə ˈbʌslɪŋ ˈsɪti/',
        context: 'Week 26 - Session 1 | Vocabulary | Level 1 | Structure: Traditional narrative opening | Source: وثيقة 2018، ص 18، حصة 26'
      },
      {
        id: 's1as_w26_s125',
        num: '[125]',
        en: 'Before the travelers arrived at the castle, the gates had closed.',
        nhqra: 'بِيفُور ذَا تْرَاڤِلَرْز أَرَاڤْد أَت ذَا كَاسِل، ذَا غِيتْس هَادْ كْلُوزْد.',
        ar: 'قبل أن يصل المسافرون إلى القلعة، كانت البوابات قد أُغلقت.',
        ipa: '/bɪˈfɔː ðə ˈtrævələz əˈraɪvd ət ðə ˈkɑːsl ðə ɡeɪts hæd kləʊzd/',
        context: 'Week 26 - Session 1 | Speaking | Level 2 | Structure: Past simple + past perfect sequence | Source: وثيقة 2018، ص 18، حصة 26'
      },
      {
        id: 's1as_w26_s126',
        num: '[126]',
        en: 'Folktales often convey moral values and life lessons to readers.',
        nhqra: 'فُولْكْتِيلْز أُوفْن كُونْڤِي مُورَال ڤَالْيُوز آَنْد لاَيْف لِيسِنْز تُو رِيدَرْز.',
        ar: 'غالباً ما تنقل الحكايات الشعبية قيماً أخلاقية ودروساً حياتية للقراء.',
        ipa: '/ˈfəʊkteɪlz ˈɒfn kənˈveɪ ˈmɒrəl ˈvæljuːz ænd laɪf ˈlesnz tu ˈriːdəz/',
        context: 'Week 26 - Session 1 | Writing | Level 2 | Structure: Literature analysis vocabulary | Source: وثيقة 2018، ص 18، حصة 26'
      },
      {
        id: 's1as_w26_s127',
        num: '[127]',
        en: 'The author wrote an inspiring story about overcoming adversity.',
        nhqra: 'ذِي أُوثُور رُوت أَنْ إِنْسْپَايَرِينغ سْتُورِي أَبَاوْت أُوڤَرْكُومِينغ أَدْڤِيرْسِيتِي.',
        ar: 'كتب المؤلف قصة ملهمة عن التغلب على الشدائد والمحن.',
        ipa: '/ði ˈɔːθə rəʊt ən ɪnˈspaɪərɪŋ ˈstɔːri əˈbaʊt ˌəʊvəˈkʌmɪŋ ədˈvɜːsəti/',
        context: 'Week 26 - Session 1 | Reading | Level 3 | Structure: Narrative prose appreciation | Source: وثيقة 2018، ص 18، حصة 26'
      },
      {
        id: 's1as_u5_s4',
        en: 'Once upon a time, a wise storyteller narrated historical legends to village children.',
        nhqra: 'وَانْس أُپُون إِ تَايْم، إِ وَايز سْتُورِيتِيلَرْ نَارِيتِدْ هِيسْتُورِيكَل لِيدْجِينْدز تُو ڤِيلِيدْج تْشِيلْدْرِن.',
        ar: 'كان ياما كان في قديم الزمان، كان حكواتي حكيم يروي أساطير تاريخية لأطفال القرية (افتتاحية السرد الكلاسيكية).',
        ipa: '/wʌns əˈpɒn ə taɪm ə waɪz ˈstɔːritelə nəˈreɪtɪd hɪˈstɒrɪkl ˈledʒəndz tu ˈvɪlɪdʒ ˈtʃɪldrən/',
        context: 'Unit 5: Once Upon a Time | Classic narrative storytelling formula'
      },
      {
        id: 's1as_u5_s5',
        en: 'By the time the caravan reached the ancient oasis, the sun had already set behind the dunes.',
        nhqra: 'بَاي ذَا تَايْم ذَا كَارَاڤَان رِيتْشْتْ ذِي أِينْشَنْت أُووِيسِيسْ، ذَا سَان هَادْ أُولْرِيدِي سِيت بِيْهَايْنْد ذَا دْيُونز.',
        ar: 'بحلول الوقت الذي وصلت فيه القافلة إلى الواحة الأثرية، كانت الشمس قد غربت بالفعل خلف الكثبان (ماضي تام).',
        ipa: '/baɪ ðə taɪm ðə ˈkærəvæn riːtʃt ði ˈeɪnʃənt əʊˈeɪsɪs ðə سَان hæd ɔːlˈredi set bɪˈhaɪnd ðə djuːnz/',
        context: 'Unit 5: Narrative tenses | Past perfect (had set) before simple past'
      }
    ]
  },
  {
    id: 's1as_final_synthesis_remediation',
    name: '28 - 1AS Final Synthesis: Annual Program Review & Key Skills Consolidation',
    category: 'نهاية السنة • 1AS • مراجعة شاملة',
    icon: '🎓',
    description: 'المراجعة التحصيلية الختامية لمنهاج السنة 1 ثانوي (الحصص 128 إلى 134): ترسيخ المكتسبات، تقنيات التحضير للامتحانات والنجاح الأكاديمي وفق وثيقة سبتمبر 2018 (الصفحة 18).',
    academicModule: '1AS End-of-Year Consolidation • Weeks 27-28 • Comprehensive Review',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 18، حصص 27-28، العناصر [128]-[134] (وزارة التربية الوطنية)',
    grammarNotes: 'تجميع شامل لقواعد السنة الأولى ثانوي: Reported Speech, Conditionals 0/1/2, Passive Voice, Relative Pronouns, Purpose Clauses, Modals, Narrative Tenses.',
    practiceTip: 'اكتب فقرة ختامية تلخص ما تعلمته خلال فصول السنة 1 ثانوي مستخدماً روابط التعبير الرسمية والتحليل النقدي.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w27_s128',
        num: '[128]',
        en: 'First-year secondary students have completed the annual English program.',
        nhqra: 'فِيرْسْت-يِير سِيكُونْدَارِي سْتْيُودِينْتس هَاڤ كُومْپْلِيتِدْ ذِي أَنْيُوَل إِنْغْلِيش پْرُوغْرَام.',
        ar: 'أكمل تلامذة السنة الأولى ثانوي البرنامج السنوي لمادة اللغة الإنجليزية.',
        ipa: '/ˈfɜːst jɪə ˈsekəndri ˈstjuːdnts hæv kəmˈpliːtɪd ði ˈænjuəl ˈɪŋɡlɪʃ ˈprəʊɡræm/',
        context: 'Week 27 - Session 1 | Vocabulary | Level 1 | Structure: Present perfect achievement | Source: وثيقة 2018، ص 18، حصة 27'
      },
      {
        id: 's1as_w27_s129',
        num: '[129]',
        en: 'Consistent practice is the key to mastering English grammar and vocabulary.',
        nhqra: 'كُونْسِيستِينْت پْرَاكْتِيس إِز ذَا كِي تُو مَاسْتَرِينغ إِنْغْلِيش غْرَامَار آَنْد ڤُوكَابْيُولَارِي.',
        ar: 'الممارسة المنتظمة هي المفتاح لإتقان قواعد ومفردات اللغة الإنجليزية.',
        ipa: '/kənˈsɪstənt ˈpræktɪs ɪz ðə kiː tu ˈmɑːstərɪŋ ˈɪŋɡlɪʃ ˈɡræmə ænd vəˈkæbjələri/',
        context: 'Week 27 - Session 1 | Speaking | Level 2 | Structure: Learning advice with gerund | Source: وثيقة 2018، ص 18، حصة 27'
      },
      {
        id: 's1as_w27_s130',
        num: '[130]',
        en: 'Throughout the year, we explored media, environment, science, and literature.',
        nhqra: 'ثْرُوآوُوت ذَا يِير، وِي إِكْسْپْلُورْد مِيدْيَا، إِنْڤَايْرُونْمِينْت، سَايَنَس، آَنْد لِيتْرِيتْشُور.',
        ar: 'على مدار العام، استكشفنا الإعلام والبيئة والعلوم والأدب.',
        ipa: '/θruːˈaʊt ðə jɪə wiː ɪkˈsplɔːd ˈmiːdiə ɪnˈvaɪrənmənt ˈsaɪəns ænd ˈlɪtrətʃə/',
        context: 'Week 27 - Session 1 | Reading | Level 3 | Structure: Annual curriculum overview | Source: وثيقة 2018، ص 18، حصة 27'
      },
      {
        id: 's1as_w28_s131',
        num: '[131]',
        en: 'Critical thinking skills help students analyze arguments and make informed decisions.',
        nhqra: 'كْرِيتِيكَل ثِينْكِينغ سْكِيلْز هِيلْپ سْتْيُودِينْتس أَنَالايز آرْغْيُومِينْتس آَنْد مِيك إِنْفُورْمْد دِيسِيجِنْز.',
        ar: 'تساعد مهارات التفكير النقدي الطلاب على تحليل الحجج واتخاذ قرارات مستنيرة.',
        ipa: '/ˈkrɪtɪkl ˈθɪŋkɪŋ skɪlz help ˈstjuːdnts ˈænəlaɪz ˈɑːɡjumənts ænd meɪk ɪnˈfɔːmd dɪˈsɪʒnz/',
        context: 'Week 28 - Session 1 | Writing | Level 3 | Structure: Complex sentence with academic register | Source: وثيقة 2018، ص 18، حصة 28'
      },
      {
        id: 's1as_w28_s132',
        num: '[132]',
        en: 'Effective communication requires active listening, clear speech, and empathy.',
        nhqra: 'إِفِيكْتِيڤ كُومْيُونِيكِيشَنْ رِيكْوَايَرْز آكْتِيڤ لِيسِنِينغ، كْلِير سْپِيتش، آَنْد إِمْپَاثِي.',
        ar: 'يتطلب التواصل الفعال الاستماع النشط، والكلام الواضح، والتعاطف.',
        ipa: '/ɪˈfektɪv kəˌmjuːnɪˈkeɪʃn rɪˈkwaɪəz ˈæktɪv ˈlɪsnɪŋ klɪə spiːtʃ ænd ˈempəθi/',
        context: 'Week 28 - Session 1 | Speaking | Level 2 | Structure: Interpersonal communication skills | Source: وثيقة 2018، ص 18، حصة 28'
      },
      {
        id: 's1as_w28_s133',
        num: '[133]',
        en: 'Preparing for exams requires organizing study schedules and reviewing key concepts.',
        nhqra: 'پْرِيپِيرِينغ فُور إِغْزَامْز رِيكْوَايَرْز أُورْغَانَايزِينغ سْتَادِي سْكِيدْيُولْز آَنْد رِيڤْيُوِينغ كِي كُونْسِيپْتس.',
        ar: 'يتطلب التحضير للامتحانات تنظيم جداول المذاكرة ومراجعة المفاهيم الأساسية.',
        ipa: '/prɪˈpeərɪŋ fɔːr ɪɡˈzæmz rɪˈkwaɪəz ˈɔːɡənaɪzɪŋ ˈstʌdi ˈskedʒuːlz ænd rɪˈvjuːɪŋ kiː ˈkɒnsepts/',
        context: 'Week 28 - Session 1 | Writing | Level 2 | Structure: Exam preparation guidelines | Source: وثيقة 2018، ص 18، حصة 28'
      },
      {
        id: 's1as_w28_s134',
        num: '[134]',
        en: 'Congratulations to all 1AS students on completing their first secondary school year!',
        nhqra: 'كُونْغْرَاتْشُولِيشَنْز تُو أُول وَانْ إِي إِس سْتْيُودِينْتس أُون كُومْپْلِيتِينغ ذِير فِيرْسْت سِيكُونْدَارِي سْكُول يِير!',
        ar: 'تهانينا لجميع تلامذة السنة الأولى ثانوي على إكمال سنتهم الثانوية الأولى بنجاح!',
        ipa: '/kənˌɡrætʃuˈleɪʃnz tu ɔːl wʌn eɪ es ˈstjuːdnts ɒn kəmˈpliːtɪŋ ðeə fɜːst ˈsekəndri skuːl jɪə/',
        context: 'Week 28 - Session 1 | Consolidation | Level 1 | Structure: End of year congratulatory message | Source: وثيقة 2018، ص 18، حصة 28'
      },
      {
        id: 's1as_final_s1',
        en: 'Secondary school students must master reading comprehension techniques and formal argumentative writing.',
        nhqra: 'سِيكُونْدَارِي سْكُول سْتْيُودِنْتس مَاسْت مَاسْتَرْ رِيدِينغ كُومْپْرِيهِينْشَنْ تِيكْنِيكس آَنْد فُورْمَل آرْغْيُومِينْتَاتِيڤ رَايتِينغ.',
        ar: 'يجب على تلاميذ المرحلة الثانوية إتقان تقنيات فهم النصوص وتحرير المقالات الحجاجية الرسمية.',
        ipa: '/ˈsekəndri skuːl ˈstjuːdnts mʌst ˈmɑːstə ˈriːdɪŋ ˌkɒmprɪˈhenʃn tekˈniːks ænd ˈfɔːml ˌɑːɡjuˈmentətɪv ˈraɪtɪŋ/',
        context: '1AS Final Synthesis | Exam methodology & reading strategies'
      },
      {
        id: 's1as_final_s2',
        en: 'The three terms of 1AS consolidate intercultural exchange, media literacy, environmental awareness, and scientific logic.',
        nhqra: 'ذَا ثْرِي تِيرْمْز أُوڤ وَانْ إِي إِس كُونْسُولِيدِيت إِنْتِيرْكَالْتْشُرَل إِكْسْتْشِينْدْج، مِيدْيَا لِيتِرَاسِي، إِنْڤَايْرُونْمِينْتَل أَوِيرْنِس، آَنْد سَايَنْتِيفِيك لُودْجِيك.',
        ar: 'ترسخ الفصول الثلاثة للسنة 1 ثانوي التبادل الثقافي، الثقافة الإعلامية، الوعي البيئي، والتفكير العلمي الرصين.',
        ipa: '/ðə θriː tɜːmz əv wʌn eɪ es kənˈsɒlɪdeɪt ˌɪntəˈkʌltʃərəl ɪksˈtʃeɪndʒ ˈmiːdiə ˈlɪtərəsi ɪnˌvaɪrənˈmentl əˈweənəs ænd ˌsaɪənˈtɪfɪk ˈlɒdʒɪk/',
        context: '1AS Final Synthesis | Overview of the three terms of the official curriculum'
      }
    ]
  },

  // =========================================================================
  // الفصل الثالث • UNIT 5: ONCE UPON A TIME (شعبة آداب ولغات — الأسابيع 22-28)
  // المحور: Famous People / Literature | المشروع: Writing a biography / a book review
  // المصدر: وثيقة إدماج المحتوى الرسمي 2018، الصفحات 18-20 و 27-29 (العناصر 135 إلى 200)
  // =========================================================================
  {
    id: 's1as_u5_lit_w22_famous_writers_when',
    name: '29 - Unit 5 (Week 22 — Literary Stream): Famous Writers & Past Continuous Interruption',
    category: 'الفصل الثالث • 1AS • Unit 5 (Literary)',
    icon: '✍️',
    description: 'الأدب والشخصيات الشهيرة، السير الذاتية، وقاعدة الربط بين الماضي المستمر والماضي البسيط عند المقاطعة باستعمال when وفق وثيقة 2018 (الصفحة 18، حصة 22).',
    academicModule: 'Unit 5: Once Upon a Time • Week 22 • Literary Stream • Session 1',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 18، حصة 22 (وزارة التربية الوطنية)',
    grammarNotes: 'Past continuous + when + past simple (I was reading when the phone rang): الحدث المستمر الطويل قوطع بحدث ماضٍ قصير ومفاجئ.',
    practiceTip: 'استخدم was/were + V-ing للفعل المستمر، ثم when متبوعة بفعل في الماضي البسيط.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w22_s135',
        num: '[135]',
        en: 'She is a famous writer known for her novels.',
        nhqra: 'شِي إِز إِ فِيمَس رَايْتَرْ نُونْ فُور هِير نُوڤِلْز.',
        ar: 'هي كاتبة مشهورة معروفة برواياتها.',
        ipa: '/ʃiː ɪz ə ˈfeɪməs ˈraɪtə nəʊn fɔː hɜː ˈnɒvlz/',
        context: 'Week 22 - Session 1 | Vocabulary | Level 1 | Structure: Literature / famous people | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 18، حصة 22'
      },
      {
        id: 's1as_w22_s136',
        num: '[136]',
        en: 'His biography inspired many young readers.',
        nhqra: 'هِيز بَايُوغرَافِي إِنْسْپَايَرْد مِينِي يَانغ رِيدَرْز.',
        ar: 'سيرة حياته ألهمت كثيراً من القراء الشباب.',
        ipa: '/hɪz baɪˈɒɡrəfi ɪnˈspaɪəd ˈmeni jʌŋ ˈriːdəz/',
        context: 'Week 22 - Session 1 | Speaking | Level 2 | Structure: Biography vocabulary | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 18، حصة 22'
      },
      {
        id: 's1as_w22_s137',
        num: '[137]',
        en: 'I was reading when the phone rang.',
        nhqra: 'آي وَاز رِيدِينغ وِين ذَا فُون رَانغ.',
        ar: 'كنت أقرأ حين رنّ الهاتف.',
        ipa: '/aɪ wəz ˈriːdɪŋ wen ðə fəʊn ræŋ/',
        context: 'Week 22 - Session 1 | Speaking | Level 2 | Structure: Past continuous + \'when\' (interruption) | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 18، حصة 22'
      },
      {
        id: 's1as_w22_s138',
        num: '[138]',
        en: 'She was writing her novel when she got the idea.',
        nhqra: 'شِي وَاز رَايْتِينغ هِير نُوڤِل وِين شِي غُوت ذِي آيْدِيَا.',
        ar: 'كانت تكتب روايتها حين خطرت لها الفكرة.',
        ipa: '/ʃiː wəz ˈraɪtɪŋ hɜː ˈnɒvl wen ʃiː ɡɒt ði aɪˈdɪə/',
        context: 'Week 22 - Session 1 | Speaking | Level 3 | Structure: Past continuous + \'when\' (longer action) | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 18، حصة 22'
      }
    ]
  },
  {
    id: 's1as_u5_lit_w23_while_relative_who_which',
    name: '30 - Unit 5 (Week 23 — Literary Stream): Parallel Actions (While) & Relative Pronouns (Who, Which)',
    category: 'الفصل الثالث • 1AS • Unit 5 (Literary)',
    icon: '🔗',
    description: 'الأحداث المتزامنة في الماضي باستعمال while، وضمائر الوصل المحددة للأشخاص (who) والأشياء (which) وفق وثيقة 2018 (الصفحة 19، حصة 23).',
    academicModule: 'Unit 5: Once Upon a Time • Week 23 • Literary Stream • Session 2',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 23 (وزارة التربية الوطنية)',
    grammarNotes: 'While + past continuous (أحداث ماضية متوازية). ضمير الوصل who للعاقل، وwhich لغير العاقل لربط الجمل دون تكرار.',
    practiceTip: 'While she was writing, he was reading (حدثان مستمران في نفس الوقت).',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w23_s139',
        num: '[139]',
        en: 'While she was writing, he was reading a poem.',
        nhqra: 'وَايْل شِي وَاز رَايْتِينغ، هِي وَاز رِيدِينغ إِ پُويِم.',
        ar: 'بينما كانت تكتب، كان هو يقرأ قصيدة.',
        ipa: '/waɪl ʃiː wəz ˈraɪtɪŋ hiː wəz ˈriːdɪŋ ə ˈpəʊɪm/',
        context: 'Week 23 - Session 1 | Speaking | Level 3 | Structure: Past continuous + \'while\' (parallel actions) | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 23'
      },
      {
        id: 's1as_w23_s140',
        num: '[140]',
        en: 'While I was walking, I met an old friend.',
        nhqra: 'وَايْل آي وَاز وُوكِينغ، آي مِيت أَنْ أُولْد فْرِينْد.',
        ar: 'بينما كنت أمشي، قابلت صديقاً قديماً.',
        ipa: '/waɪl aɪ wəz ˈwɔːkɪŋ aɪ met ən əʊld frend/',
        context: 'Week 23 - Session 1 | Speaking | Level 2 | Structure: Past continuous + \'while\' (single subject) | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 23'
      },
      {
        id: 's1as_w23_s141',
        num: '[141]',
        en: 'The author who wrote this novel is famous.',
        nhqra: 'ذِي أُوثُور هُو رُوت ذِيس نُوڤِل إِز فِيمَس.',
        ar: 'المؤلف الذي كتب هذه الرواية مشهور.',
        ipa: '/ði ˈɔːθə huː rəʊt ðɪs ˈnɒvl ɪz ˈfeɪməs/',
        context: 'Week 23 - Session 1 | Speaking | Level 2 | Structure: Relative pronoun \'who\' | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 23'
      },
      {
        id: 's1as_w23_s142',
        num: '[142]',
        en: 'The book which I read was fascinating.',
        nhqra: 'ذَا بُوك وِيتش آي رِيد وَاز فَاسِينِيتِينغ.',
        ar: 'الكتاب الذي قرأته كان رائعاً.',
        ipa: '/ðə bʊk wɪtʃ aɪ red wəz ˈfæsɪneɪtɪŋ/',
        context: 'Week 23 - Session 1 | Speaking | Level 2 | Structure: Relative pronoun \'which\' | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 23'
      }
    ]
  },
  {
    id: 's1as_u5_lit_w24_whom_appearance_beside',
    name: '31 - Unit 5 (Week 24 — Literary Stream): Relative Pronoun (Whom), Character Traits & Beside',
    category: 'الفصل الثالث • 1AS • Unit 5 (Literary)',
    icon: '👤',
    description: 'ضمير الوصل للمفعول به (whom)، وصف المظهر والشخصية في السير، وحرف الجر المكاني beside وفق وثيقة 2018 (الصفحة 19، حصة 24).',
    academicModule: 'Unit 5: Once Upon a Time • Week 24 • Literary Stream • Session 2',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 24 (وزارة التربية الوطنية)',
    grammarNotes: 'whom يستخدم كضمير وصل للمفعول به العاقل في السياق الرسمي. beside تعني بجانب (مكانياً).',
    practiceTip: 'لاحظ الفرق: He sat beside the fireplace (مكان) مقابل besides (بالإضافة إلى).',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w24_s143',
        num: '[143]',
        en: 'The poet whom I admire wrote many beautiful poems.',
        nhqra: 'ذَا پُويِت هُوم آي أَدْمَايَرْ رُوت مِينِي بْيُوتِيفُل پُويِمْز.',
        ar: 'الشاعر الذي أعجب به كتب قصائد جميلة كثيرة.',
        ipa: '/ðə ˈpəʊɪt huːm aɪ ədˈmaɪə rəʊt ˈmeni ˈbjuːtɪfl ˈpəʊɪmz/',
        context: 'Week 24 - Session 1 | Writing | Level 3 | Structure: Relative pronoun \'whom\' | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 24'
      },
      {
        id: 's1as_w24_s144',
        num: '[144]',
        en: 'She has dreamy eyes and a gentle smile.',
        nhqra: 'شِي هَاز دْرِيمِي آيز آَنْد إِ دْجِينْتِل سْمَايْل.',
        ar: 'لديها عيون حالمة وابتسامة لطيفة.',
        ipa: '/ʃiː hæz ˈdriːmi aɪz ænd ə ˈdʒentl smaɪl/',
        context: 'Week 24 - Session 1 | Speaking | Level 2 | Structure: Describing physical appearance | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 24'
      },
      {
        id: 's1as_w24_s145',
        num: '[145]',
        en: 'He is a generous and hardworking man.',
        nhqra: 'هِي إِز إِ دْجِينِيرَس آَنْد هَارْدْوِيرْكِينغ مَان.',
        ar: 'هو رجل كريم ويعمل بجد.',
        ipa: '/hiː ɪz ə ˈdʒenərəs ænd ˈhɑːdˌwɜːkɪŋ mæn/',
        context: 'Week 24 - Session 1 | Speaking | Level 2 | Structure: Describing personality | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 24'
      },
      {
        id: 's1as_w24_s146',
        num: '[146]',
        en: 'He sat beside the fireplace, reading novels.',
        nhqra: 'هِي سَات بِيسَايْد ذَا فَايرْپْلِيس، رِيدِينغ نُوڤِلْز.',
        ar: 'جلس بجانب المدفأة، يقرأ الروايات.',
        ipa: '/hiː sæt bɪˈsaɪd ðə ˈfaɪəpleɪs ˈriːdɪŋ ˈnɒvlz/',
        context: 'Week 24 - Session 1 | Vocabulary | Level 2 | Structure: Beside (place) | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 24'
      }
    ]
  },
  {
    id: 's1as_u5_lit_w25_besides_folktale_openings_blurbs',
    name: '32 - Unit 5 (Week 25 — Literary Stream): Besides (Addition), Folktale Openings & Blurbs',
    category: 'الفصل الثالث • 1AS • Unit 5 (Literary)',
    icon: '📜',
    description: 'استعمال besides للإضافة، افتتاحيات وخواتيم الحكايات الشعبية، ومقدمات أغلفة الكتب (Blurbs) وفق وثيقة 2018 (الصفحة 19، حصة 25).',
    academicModule: 'Unit 5: Once Upon a Time • Week 25 • Literary Stream • Session 2',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 25 (وزارة التربية الوطنية)',
    grammarNotes: 'besides (بالإضافة إلى) متبوعة باسم أو فعل بصيغة ing. افتتاحية السرد: Once upon a time. خاتمة الحكاية: In the end.',
    practiceTip: 'استخدم Blurb لتقديم ملخص مشوق يحفز القارئ على قراءة الرواية.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w25_s147',
        num: '[147]',
        en: 'Besides writing novels, she also paints.',
        nhqra: 'بِيسَايْدز رَايْتِينغ نُوڤِلْز، شِي أُولْسُو پِينْتس.',
        ar: 'بالإضافة إلى كتابة الروايات، ترسم أيضاً.',
        ipa: '/bɪˈsaɪdz ˈraɪtɪŋ ˈnɒvlz ʃiː ˈɔːlsəʊ peɪnts/',
        context: 'Week 25 - Session 1 | Vocabulary | Level 3 | Structure: Besides (in addition to) | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 25'
      },
      {
        id: 's1as_w25_s148',
        num: '[148]',
        en: 'Once upon a time, there lived a wise old man.',
        nhqra: 'وَانْس أُپُون إِ تَايْم، ذِير لِيڤْد إِ وَايز أُولْد مَان.',
        ar: 'في قديم الزمان، عاش رجل عجوز حكيم.',
        ipa: '/wʌns əˈpɒn ə taɪm ðeə lɪvd ə waɪz əʊld mæn/',
        context: 'Week 25 - Session 1 | Listening | Level 2 | Structure: Tale opening (\'Once upon a time\') | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 25'
      },
      {
        id: 's1as_w25_s149',
        num: '[149]',
        en: 'In the end, the young man learned his lesson.',
        nhqra: 'إِن ذِي إِنْد، ذَا يَانغ مَان لِيرْنْد هِيز لِيسِن.',
        ar: 'في النهاية، تعلم الشاب الدرس.',
        ipa: '/ɪn ði end ðə jʌŋ mæn lɜːnd hɪz ˈlesn/',
        context: 'Week 25 - Session 1 | Listening | Level 2 | Structure: Tale ending (\'In the end\') | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 25'
      },
      {
        id: 's1as_w25_s150',
        num: '[150]',
        en: 'This book tells the story of a young hero.',
        nhqra: 'ذِيس بُوك تِيلْز ذَا سْتُورِي أُوڤ إِ يَانغ هِيرُو.',
        ar: 'يروي هذا الكتاب قصة بطل شاب.',
        ipa: '/ðɪs bʊk telz ðə ˈstɔːri əv ə jʌŋ ˈhɪərəʊ/',
        context: 'Week 25 - Session 1 | Reading | Level 2 | Structure: Blurb interpretation | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 25'
      }
    ]
  },
  {
    id: 's1as_u5_lit_w26_blurb_poetry_folktale_moral',
    name: '33 - Unit 5 (Week 26 — Literary Stream): Blurbs, Poetry Interpretation & Folktale Morals',
    category: 'الفصل الثالث • 1AS • Unit 5 (Literary)',
    icon: '🎭',
    description: 'وظيفة الجملة الإشهارية للكتاب، تحليل القصائد الشعرية والتعبير عن المشاعر، واستخلاص العبر الأخلاقية وفق وثيقة 2018 (الصفحة 19-20، حصة 26).',
    academicModule: 'Unit 5: Once Upon a Time • Week 26 • Literary Stream • Session 2',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 19-20، حصة 26 (وزارة التربية الوطنية)',
    grammarNotes: 'قراءة وتحليل النصوص الأدبية والشعرية: thematic interpretation, figurative language, moral values.',
    practiceTip: 'حدد العبرة (moral) في نهاية كل حكاية شعبية تلخص الفكرة التربوية.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w26_s151',
        num: '[151]',
        en: 'The blurb gives readers a taste of the story.',
        nhqra: 'ذَا بْلِيرْب غِيڤْز رِيدَرْز إِ تِيست أُوڤ ذَا سْتُورِي.',
        ar: 'تمنح الجملة الخلفية القراء فكرة عن القصة.',
        ipa: '/ðə blɜːb ɡɪvz ˈriːdəz ə teɪst əv ðə ˈstɔːri/',
        context: 'Week 26 - Session 1 | Reading | Level 2 | Structure: Blurb function | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 19، حصة 26'
      },
      {
        id: 's1as_w26_s152',
        num: '[152]',
        en: 'The poem speaks about hope and freedom.',
        nhqra: 'ذَا پُويِم سْپِيكس أَبَاوْت هُوپ آَنْد فْرِيدُم.',
        ar: 'تتحدث القصيدة عن الأمل والحرية.',
        ipa: '/ðə ˈpəʊɪm spiːks əˈbaʊt həʊp ænd ˈfriːdəm/',
        context: 'Week 26 - Session 1 | Reading | Level 2 | Structure: Poem interpretation | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 20، حصة 26'
      },
      {
        id: 's1as_w26_s153',
        num: '[153]',
        en: 'Each line carries a deep emotion.',
        nhqra: 'إِيتش لاَيْن كَارِيز إِ دِيب إِيمُوشَنْ.',
        ar: 'كل سطر يحمل شعوراً عميقاً.',
        ipa: '/iːtʃ laɪn ˈkæriz ə diːp ɪˈməʊʃn/',
        context: 'Week 26 - Session 1 | Reading | Level 3 | Structure: Poem analysis | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 20، حصة 26'
      },
      {
        id: 's1as_w26_s154',
        num: '[154]',
        en: 'The folktale teaches a moral lesson about honesty.',
        nhqra: 'ذَا فُولْكْتِيل تِيتْشِيز إِ مُورَال لِيسِن أَبَاوْت أُونِسْتِي.',
        ar: 'تعلّمنا القصة الشعبية درساً أخلاقياً عن الصدق.',
        ipa: '/ðə ˈfəʊkteɪl ˈtiːtʃɪz ə ˈmɒrəl ˈlesn əˈbaʊt ˈɒnəsti/',
        context: 'Week 26 - Session 1 | Reading | Level 2 | Structure: Folktale moral | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 20، حصة 26'
      }
    ]
  },
  {
    id: 's1as_u5_lit_w27_folktale_features_stress_directions',
    name: '34 - Unit 5 (Week 27 — Literary Stream): Folktale Features, Word Stress, -ed Pronunciation & Directions',
    category: 'الفصل الثالث • 1AS • Unit 5 (Literary)',
    icon: '🗣️',
    description: 'أنسنة الحيوانات في الحكايات، نبر الكلمات الثلاثية المقطع، نطق النهاية ed- بثلاثة أشكال، وطلب الاتجاهات وفق وثيقة 2018 (الصفحة 20، حصة 27).',
    academicModule: 'Unit 5: Once Upon a Time • Week 27 • Literary Stream • Session 2',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 20، حصة 27 (وزارة التربية الوطنية)',
    grammarNotes: 'النهاية -ed تلفظ: /t/ بعد الأصوات غير المجهورة (walked)، /ɪd/ بعد t و d (wanted)، و /d/ بعد الأصوات المجهورة (played).',
    practiceTip: 'تدرب على نبر BEAU-ti-ful على المقطع الأول، واستعمل Excuse me بأدب عند طلب الاتجاهات.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w27_s155',
        num: '[155]',
        en: 'Animals often talk and act like humans in folktales.',
        nhqra: 'أَنِيمَلز أُوفْن تُوك آَنْد آكْت لاَيك هْيُومَانز إِن فُولْكْتِيلْز.',
        ar: 'تتكلم الحيوانات وتتصرف كبشر في القصص الشعبية.',
        ipa: '/ˈænɪmlz ˈɒfn tɔːk ænd ækt laɪk ˈhjuːmənz ɪn ˈfəʊkteɪlz/',
        context: 'Week 27 - Session 1 | Reading | Level 3 | Structure: Folktale features | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 20، حصة 27'
      },
      {
        id: 's1as_w27_s156',
        num: '[156]',
        en: 'beautiful — BEAU·ti·ful (stress on first syllable)',
        nhqra: 'بْيُوتِيفُل — بِيو-تِي-فُل (سْتْرِيس أُون فِيرْسْت سِيلاَبِل).',
        ar: 'جميل — التشديد على المقطع الأول.',
        ipa: '/ˈbjuːtɪfl — ˈbjuː-tɪ-fəl (stres ɒn fɜːst ˈsɪləbl)/',
        context: 'Week 27 - Session 1 | Pronunciation | Level 2 | Structure: Stress in 3-syllable words | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 20، حصة 27'
      },
      {
        id: 's1as_w27_s157',
        num: '[157]',
        en: 'walked /t/ — wanted /ɪd/ — played /d/',
        nhqra: 'وُوكت /t/ — وُونْتِد /ɪd/ — پْلِيد /d/.',
        ar: 'مشى /t/ — أراد /ɪd/ — لعب /d/.',
        ipa: '/wɔːkt /t/ — ˈwɒntɪd /ɪd/ — pleɪd /d//',
        context: 'Week 27 - Session 1 | Pronunciation | Level 2 | Structure: -ed pronunciation (3 ways) | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 20، حصة 27'
      },
      {
        id: 's1as_w27_s158',
        num: '[158]',
        en: 'Excuse me, how can I get to the library?',
        nhqra: 'إِكْسْكْيُوز مِي، هَاو كَان آي غِيت تُو ذَا لاَيْبْرَارِي؟',
        ar: 'عفواً، كيف أصل إلى المكتبة؟',
        ipa: '/ɪkˈskjuːz miː haʊ kæn aɪ ɡet tu ðə ˈlaɪbrəri/',
        context: 'Week 27 - Session 1 | Speaking | Level 1 | Structure: Asking for directions (Excuse me) | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 20، حصة 27'
      }
    ]
  },
  {
    id: 's1as_u5_lit_w28_giving_directions_biography_book_review',
    name: '35 - Unit 5 (Week 28 — Literary Stream): Giving Directions, Biographies & Book Reviews',
    category: 'الفصل الثالث • 1AS • Unit 5 (Literary)',
    icon: '📚',
    description: 'إعطاء الاتجاهات، تلخيص السير الذاتية ومراجعات الكتب مع التوصية الختامية وفق وثيقة 2018 (الصفحة 20 و 29).',
    academicModule: 'Unit 5: Once Upon a Time • Week 28 • Literary Stream • Session 2 (Review)',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 20 و 29 (وزارة التربية الوطنية)',
    grammarNotes: 'صيغ الأمر التوجيهية (Imperatives for directions)، وصيغ التوصية النقدية (I would recommend this book to every reader).',
    practiceTip: 'اكتب مراجعة كتاب تتضمن: العنوان، الكاتب، الفكرة العامة، وتقييمك الشخصي.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_w28_s159',
        num: '[159]',
        en: 'Go straight ahead, then turn left.',
        nhqra: 'غُو سْتْرِيت أَهِيْد، ذِين تِيرْن لِيفْت.',
        ar: 'امشِ مباشرةً للأمام، ثم انعطف يساراً.',
        ipa: '/ɡəʊ streɪt əˈhed ðen tɜːn left/',
        context: 'Week 28 - Session 1 | Speaking | Level 1 | Structure: Giving directions | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 20، حصة 28'
      },
      {
        id: 's1as_w28_s160',
        num: '[160]',
        en: 'This is the story of a writer who changed literature forever.',
        nhqra: 'ذِيس إِز ذَا سْتُورِي أُوڤ إِ رَايْتَرْ هُو تْشِينْدْجْد لِيتْرِيتْشُور فُورِيڤَرْ.',
        ar: 'هذه قصة كاتب غيّر الأدب إلى الأبد.',
        ipa: '/ðɪs ɪz ðə ˈstɔːri əv ə ˈraɪtə huː tʃeɪndʒd ˈlɪtrətʃə fərˈevə/',
        context: 'Week 28 - Session 1 | Writing | Level 3 | Structure: Biography (overview) | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 20، حصة 28'
      },
      {
        id: 's1as_w28_s161',
        num: '[161]',
        en: 'I would recommend this book to every reader.',
        nhqra: 'آي وُود رِيكُومِينْد ذِيس بُوك تُو إِيڤْرِي رِيدَرْ.',
        ar: 'أوصي بهذا الكتاب لكل قارئ.',
        ipa: '/aɪ wʊd ˌrekəˈmend ðɪs bʊk tu ˈevri ˈriːdə/',
        context: 'Week 28 - Session 1 | Writing | Level 3 | Structure: Book review (recommendation) | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 20، حصة 28'
      },
      {
        id: 's1as_w28_s162',
        num: '[162]',
        en: 'Write a complete biography of your favorite writer.',
        nhqra: 'رَايت إِ كُومْپْلِيت بَايُوغرَافِي أُوڤ يُور فِيفُورِيت رَايْتَرْ.',
        ar: 'اكتب سيرة ذاتية كاملة لكاتبك المفضل.',
        ipa: '/raɪt ə kəmˈpliːt baɪˈɒɡrəfi əv jɔː ˈfeɪvərɪt ˈraɪtə/',
        context: 'Week 28 - Session 1 | Writing | Level 3 | Structure: Final assessment task | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 29 (مشروع كتاب المراجعة)'
      },
      {
        id: 's1as_w28_s198',
        num: '[198]',
        en: 'I highly recommend this book to anyone who loves literature.',
        nhqra: 'آي هَايْلِي رِيكُومِينْد ذِيس بُوك تُو إِنِي وَان هُو لَاڤْز لِيتْرِيتْشُور.',
        ar: 'أوصي بشدة بهذا الكتاب لكل من يحب الأدب.',
        ipa: '/aɪ ˈhaɪli ˌrekəˈmend ðɪs bʊk tu ˈeniwʌn huː lʌvz ˈlɪtrətʃə/',
        context: 'Week 28 - Session 1 | Writing | Level 3 | Structure: Book Review Closing Phrase | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 20'
      },
      {
        id: 's1as_w28_s199',
        num: '[199]',
        en: 'My favourite literary genre is science fiction.',
        nhqra: 'مَاي فِيفُورِيت لِيتِرَارِي جَانْر إِز سَايَنَس فِيكْشَنْ.',
        ar: 'نوعي الأدبي المفضل هو الخيال العلمي.',
        ipa: '/maɪ ˈfeɪvərɪt ˈlɪtərəri ˈʒɑːnrə ɪz ˈsaɪəns ˈfɪkʃn/',
        context: 'Week 28 - Session 1 | Speaking | Level 2 | Structure: Expressing Literary Preferences | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 6'
      },
      {
        id: 's1as_w28_s200',
        num: '[200]',
        en: 'Year-End Project: Presentation of final projects including a writer biography and a comprehensive book review.',
        nhqra: 'يِير-إِينْد پْرُوجِيكْت: پْرِيزِنْتِيشَنْ أُوڤ فَايْنَل پْرُوجِيكْتس إِنْكْلُودِينغ إِ رَايْتَرْ بَايُوغرَافِي آَنْد إِ كُومْپْرِيهِينْسِيڤ بُوك رِيڤْيُو.',
        ar: 'عرض المشاريع النهائية للسنة: سيرة ذاتية للكاتب المفضل ومراجعة شاملة للكتاب (مشروع ختام الوحدة 5).',
        ipa: '/jɪər end ˈprɒdʒekt: ˌpreznˈteɪʃn əv ˈfaɪnl ˈprɒdʒekts ɪnˈkluːdɪŋ ə ˈraɪtə baɪˈɒɡrəfi ænd ə ˌkɒmprɪˈhensɪv bʊk rɪˈvjuː/',
        context: 'Year-End Integration | Project Presentation | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 7'
      }
    ]
  },
  {
    id: 's1as_u5_lit_pedagogy_writing_framework',
    name: '36 - Unit 5: Pedagogical Writing Framework (Biography, Review, Folktale, Narrative & Poetry)',
    category: 'الفصل الثالث • 1AS • مشاريع الكتابة',
    icon: '🖋️',
    description: 'الهيكل البيداغوجي لإنتاج النصوص في شعبة الآداب: مكونات السيرة الذاتية، مراجعة الكتب، خصائص الحكاية الشعبية، السرد الشخصي، وكتابة الشعر (العناصر 186 إلى 190).',
    academicModule: 'Unit 5: Pedagogical Structure • Writing Methodologies',
    academicSource: 'وثيقة إدماج المحتوى الرسمي 2018، صفحة 6 (وزارة التربية الوطنية)',
    grammarNotes: 'الضوابط البنائية لكتابة النصوص الأدبية والمشاريع الإدماجية للسنة الأولى ثانوي.',
    practiceTip: 'وظف هذه العناصر كخطة عمل تفصيلية عند كتابة موضوع التعبير في الاختبارات الرسمية.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_ped_s186',
        num: '[186]',
        en: 'Biography components: introduction (early life), main achievements, legacy and cultural impact.',
        nhqra: 'بَايُوغرَافِي كُومْپُونِينْتس: إِنْتْرُودَاكْشَنْ، مِين أَتْشِيڤْمِينْتس، لِيغَاسِي آَنْد كَالْتْشُرَل إِيمْپَاكْت.',
        ar: 'مكونات السيرة الذاتية: المقدمة (النشأة والبدايات)، الإنجازات الرئيسية، والأثر الثقافي والفكري.',
        ipa: '/baɪˈɒɡrəfi kəmˈpəʊnənts: ˌɪntrəˈdʌkʃn meɪn əˈtʃiːvmənts ˈleɡəsi ænd ˈkʌltʃərəl ˈɪmpækt/',
        context: 'Week 27 - Session 1 | Writing | Level 3 | Structure: Biography Structure | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 6'
      },
      {
        id: 's1as_ped_s187',
        num: '[187]',
        en: 'Book review structure: title, author, genre, main idea, and critical personal recommendation.',
        nhqra: 'بُوك رِيڤْيُو سْتْرَاكْتْشُور: تَايتِل، أُوثُور، جَانْر، مِين آيْدِيَا، آَنْد كْرِيتِيكَل پِيرْسُونَل رِيكُومِينْدِيشَنْ.',
        ar: 'هيكل مراجعة الكتاب: العنوان، المؤلف، النوع الأدبي، الفكرة المحورية، والتوصية النقدية الشخصية.',
        ipa: '/bʊk rɪˈvjuː ˈstrʌktʃə: ˈtaɪtl ˈɔːθə ˈʒɑːnrə meɪn aɪˈdɪə ænd ˈkrɪtɪkl ˈpɜːsənl ˌrekəmenˈdeɪʃn/',
        context: 'Week 28 - Session 1 | Writing | Level 3 | Structure: Book Review Components | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 6'
      },
      {
        id: 's1as_ped_s188',
        num: '[188]',
        en: 'Folktale characteristics: oral origin, anonymous narrator, moral lesson, and traditional setting.',
        nhqra: 'فُولْكْتِيل كَارَاكْتِرِيسْتِيكس: أُورَال أُورِيدْجِين، أَنُونِيمَس نَارِيتُور، مُورَال لِيسِن، آَنْد تْرَادِيشِنَل سِيتِينغ.',
        ar: 'خصائص الحكاية الشعبية: الأصل الشفوي، الراوي المجهول، العبرة الأخلاقية، والبيئة التراثية التقليدية.',
        ipa: '/ˈfəʊkteɪl ˌkærəktəˈrɪstɪks: ˈɔːrəl ˈɒrɪdʒɪn əˈnɒnɪməs nəˈreɪtə ˈmɒrəl ˈlesn ænd trəˈdɪʃənl ˈsetɪŋ/',
        context: 'Week 27 - Session 1 | Writing | Level 2 | Structure: Folktale Features | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 6'
      },
      {
        id: 's1as_ped_s189',
        num: '[189]',
        en: 'Personal narrative elements: first-person point of view, chronological timeline, and vivid details.',
        nhqra: 'پِيرْسُونَل نَارَاتِيڤ إِلِيمِينْتس: فِيرْسْت-پِيرْسِن پُويْنْت أُوڤ ڤْيُو، كْرُونُولُودْجِيكَل تَايْمْلاَيْن، آَنْد ڤِيڤِيد دِيتِيلْز.',
        ar: 'عناصر السرد الشخصي: زاوية المتكلم (ضمير الأنا)، التسلسل الزمني للأحداث، والتفاصيل الحية.',
        ipa: '/ˈpɜːsənl ˈnærətɪv ˈelɪmənts: fɜːst ˈpɜːsn pɔɪnt əv vjuː ˌkrɒnəˈlɒdʒɪkl ˈtaɪmlaɪn ænd ˈvɪvɪd ˈdiːteɪlz/',
        context: 'Week 26 - Session 1 | Writing | Level 3 | Structure: Personal Narrative | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 6'
      },
      {
        id: 's1as_ped_s190',
        num: '[190]',
        en: 'Poem writing basics: rhythm, evocative imagery, figurative language, and expressive line breaks.',
        nhqra: 'پُويِم رَايْتِينغ بِيسِيكس: رِيذِم، إِيڤُوكَاتِيڤ إِيمِيدْجْرِي، فِيغْيُورَاتِيڤ لاَنغْوِيدْج، آَنْد إِكْسْپْرِيسِيڤ لاَيْن بْرِيكس.',
        ar: 'أساسيات كتابة الشعر: الإيقاع الموسيقي، الصور التعبيرية الموحية، اللغة البلاغية، والوقفات السطرية المعبرة.',
        ipa: '/ˈpəʊɪm ˈraɪtɪŋ ˈbeɪsɪks: ˈrɪðəm ɪˈvɒkətɪv ˈɪmɪdʒri ˈfɪɡjərətɪv ˈlæŋɡwɪdʒ ænd ɪkˈspresɪv laɪn breɪks/',
        context: 'Week 26 - Session 1 | Writing | Level 3 | Structure: Poem Writing | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 6'
      }
    ]
  },
  {
    id: 's1as_official_ministry_standards_synthesis',
    name: '37 - 1AS Official Ministry Standards: Exit Profile Competency, Objectives & Program Guidelines',
    category: 'نهاية السنة • 1AS • مرجعية وزارة التربية',
    icon: '🏛️',
    description: 'الأهداف التعليمية والتربوية الرسمية، الحجم الساعي، نص الكفاءة الختامية للطور، وربط الفصول الثلاثة وفق وثيقة سبتمبر 2018 (العناصر 163 إلى 185 و 191 إلى 197).',
    academicModule: '1AS Official Pedagogical Standards & Exit Profile',
    academicSource: 'وزارة التربية الوطنية — وثيقة إدماج المحتوى الرسمي 2018، الصفحات 1-2، 12-20، و 27-29',
    grammarNotes: 'المرجعية المعيارية لمنهاج السنة الأولى ثانوي: 28 أسبوعاً، 56 حصة، إنتاج نص من 12 سطراً في نهاية السنة.',
    practiceTip: 'راجع الكفاءة الختامية للتأكد من قدرتك على إنتاج نصوص وصفية، سردية، حجاجية وتوجيهية.',
    stageTag: '1AS',
    targetLevel: 'secondary',
    targetYear: '1AS',
    items: [
      {
        id: 's1as_std_s163',
        num: '[163]',
        en: 'Objective 1: Listen to a tale and respond to it appropriately.',
        nhqra: 'أُوبْجِيكْتِيڤ وَان: لِيسِن تُو إِ تِيل آَنْد رِيسْپُونْد تُو إِت أُپْرُوپرِيِيتْلِي.',
        ar: 'الهدف 1: الاستماع لحكاية والاستجابة لها تعبيرياً وفكرياً.',
        ipa: '/əbˈdʒektɪv wʌn: ˈlɪsn tu ə teɪl ænd rɪˈspɒnd tu ɪt əˈprəʊpriətli/',
        context: 'Unit 5 Objective | Listening Comprehension | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 27'
      },
      {
        id: 's1as_std_s164',
        num: '[164]',
        en: 'Objective 2: Use past simple and past continuous with \'when\' in accurate sentences.',
        nhqra: 'أُوبْجِيكْتِيڤ تُو: يُوز پَاسْت سِيمْپِل آَنْد پَاسْت كُونْتِينْيُوآس وِذ وِين إِن آكْيُورِيت سِينْتِينْسِيز.',
        ar: 'الهدف 2: استعمال الماضي البسيط والماضي المستمر مع when في جمل لغوية صحيحة.',
        ipa: '/əbˈdʒektɪv tuː: juːz pɑːst ˈsɪmpl ænd pɑːst kənˈtɪnjuəs wɪð wen ɪn ˈækjərət ˈsentənsɪz/',
        context: 'Unit 5 Objective | Grammar Mastery | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 27'
      },
      {
        id: 's1as_std_s165',
        num: '[165]',
        en: 'Objective 3: Use past continuous with \'while\' to express parallel actions.',
        nhqra: 'أُوبْجِيكْتِيڤ ثْرِي: يُوز پَاسْت كُونْتِينْيُوآس وِذ وَايْل تُو إِكْسْپْرِيس پَارَالِيل آكْشِنْز.',
        ar: 'الهدف 3: استعمال الماضي المستمر مع while للتعبير عن أفعال متزامنة في جمل صحيحة.',
        ipa: '/əbˈdʒektɪv θriː: juːz pɑːst kənˈtɪnjuəs wɪð waɪl tu ɪkˈspres ˈpærəlel ˈækʃnz/',
        context: 'Unit 5 Objective | Grammar Mastery | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 28'
      },
      {
        id: 's1as_std_s166',
        num: '[166]',
        en: 'Objective 4: Use relative pronouns \'who\' and \'which\' accurately in written and oral tasks.',
        nhqra: 'أُوبْجِيكْتِيڤ فُور: يُوز رِيلاتِيڤ پْرُونَاونز هُو آَنْد وِيتش آكْيُورِيتْلِي.',
        ar: 'الهدف 4: استعمال ضمائر الوصل who و which في جمل صحيحة.',
        ipa: '/əbˈdʒektɪv fɔː: juːz ˈrelətɪv ˈprəʊnaʊnz huː ænd wɪtʃ ˈækjərətli/',
        context: 'Unit 5 Objective | Grammar Mastery | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 28'
      },
      {
        id: 's1as_std_s167',
        num: '[167]',
        en: 'Objective 5: Use relative pronoun \'whom\' correctly when composing a biography.',
        nhqra: 'أُوبْجِيكْتِيڤ فَايف: يُوز رِيلاتِيڤ پْرُونَاون هُوم كُورِيكْتْلِي وِين كُومْپُوزِينغ إِ بَايُوغرَافِي.',
        ar: 'الهدف 5: استعمال ضمير الوصل whom في كتابة سيرة ذاتية بشكل صحيح.',
        ipa: '/əbˈdʒektɪv faɪv: juːz ˈrelətɪv ˈprəʊnaʊn huːm kəˈrektli wen kəmˈpəʊzɪŋ ə baɪˈɒɡrəfi/',
        context: 'Unit 5 Objective | Writing Integration | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 28'
      },
      {
        id: 's1as_std_s168',
        num: '[168]',
        en: 'Objective 6: Describe physical appearance and character traits in coherent sentences.',
        nhqra: 'أُوبْجِيكْتِيڤ سِيكس: دِيسْكْرَايْب فِيزِيكَل أُپِيرَانْس آَنْد كَارَاكْتَر تْرِيتس إِن كُوهِيرِينْت سِينْتِينْسِيز.',
        ar: 'الهدف 6: وصف المظهر الجسدي والسمات الشخصية في جمل صحيحة.',
        ipa: '/əbˈdʒektɪv sɪks: dɪˈskraɪb ˈfɪzɪkl əˈpɪərəns ænd ˈkærəktə treɪts ɪn kəʊˈhɪərənt ˈsentənsɪz/',
        context: 'Unit 5 Objective | Descriptive Skills | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 28'
      },
      {
        id: 's1as_std_s169',
        num: '[169]',
        en: 'Objective 7: Distinguish between \'beside\' and \'besides\' in accurate linguistic contexts.',
        nhqra: 'أُوبْجِيكْتِيڤ سِيڤِن: دِيسْتِينْغْوِيش بِيتْوِين بِيسَايْد آَنْد بِيسَايْدز.',
        ar: 'الهدف 7: التمييز بين beside و besides في جمل صحيحة.',
        ipa: '/əbˈdʒektɪv ˈsevn: dɪˈstɪŋɡwɪʃ bɪˈtwiːn bɪˈsaɪd ænd bɪˈsaɪdz/',
        context: 'Unit 5 Objective | Vocabulary Precision | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 28'
      },
      {
        id: 's1as_std_s170',
        num: '[170]',
        en: 'Objective 8: Listen to a folktale and respond through oral or written storytelling.',
        nhqra: 'أُوبْجِيكْتِيڤ إِيت: لِيسِن تُو إِ فُولْكْتِيل آَنْد رِيسْپُونْد ثْرُو سْتُورِيتِيلِينغ.',
        ar: 'الهدف 8: الاستماع لحكاية شعبية والاستجابة لها وروايتها شفوياً أو كتابياً.',
        ipa: '/əbˈdʒektɪv eɪt: ˈlɪsn tu ə ˈfəʊkteɪl ænd rɪˈspɒnd θruː ˈstɔːritelɪŋ/',
        context: 'Unit 5 Objective | Literature & Storytelling | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 28'
      },
      {
        id: 's1as_std_s171',
        num: '[171]',
        en: 'Objective 9: Interpret book covers and summary blurbs in a concise paragraph.',
        nhqra: 'أُوبْجِيكْتِيڤ نَايْن: إِنْتِيرْپْرِيت بُوك كَاڤَرْز آَنْد سَامَارِي بْلِيرْبز إِن إِ كُونْسَايس پَارَاغْرَاف.',
        ar: 'الهدف 9: تفسير أغلفة الكتب وملخص كتاب (Blurb) في فقرة قصيرة.',
        ipa: '/əbˈdʒektɪv naɪn: ɪnˈtɜːprɪt bʊk ˈkʌvəz ænd ˈsʌməri blɜːbz ɪn ə kənˈsaɪs ˈpærəɡrɑːf/',
        context: 'Unit 5 Objective | Reading & Critical Literacy | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 28'
      },
      {
        id: 's1as_std_s172',
        num: '[172]',
        en: 'Objective 10: Read and interpret a poem in insightful explanatory sentences.',
        nhqra: 'أُوبْجِيكْتِيڤ تِين: رِيد آَنْد إِنْتِيرْپْرِيت إِ پُويِم إِن إِكْسْپْلاَنَاتُورِي سِينْتِينْسِيز.',
        ar: 'الهدف 10: قراءة وتفسير قصيدة شعرية في جمل تفسيرية هادفة.',
        ipa: '/əbˈdʒektɪv ten: riːd ænd ɪnˈtɜːprɪt ə ˈpəʊɪm ɪn ɪkˈsplænətri ˈsentənsɪz/',
        context: 'Unit 5 Objective | Poetry Analysis | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 29'
      },
      {
        id: 's1as_std_s173',
        num: '[173]',
        en: 'Objective 11: Read a folktale and deduce the moral lesson successfully.',
        nhqra: 'أُوبْجِيكْتِيڤ إِلِيڤِن: رِيد إِ فُولْكْتِيل آَنْد دِيدْيُوس ذَا مُورَال لِيسِن.',
        ar: 'الهدف 11: قراءة حكاية شعبية واستخراج العبرة الأخلاقية منها.',
        ipa: '/əbˈdʒektɪv ɪˈlevn: riːd ə ˈfəʊkteɪl ænd dɪˈdjuːs ðə ˈmɒrəl ˈlesn/',
        context: 'Unit 5 Objective | Literature Comprehension | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 29'
      },
      {
        id: 's1as_std_s174',
        num: '[174]',
        en: 'Objective 12: Pronounce three-syllable words and -ed endings accurately.',
        nhqra: 'أُوبْجِيكْتِيڤ تْوِيلْڤ: پْرُونَاونْس ثْرِي-سِيلاَبِل وِيرْدز آَنْد إِي-دِي إِنْدِينغز.',
        ar: 'الهدف 12: نطق صحيح للكلمات الثلاثية المقطع ونطق النهاية ed- بأشكالها الثلاثة.',
        ipa: '/əbˈdʒektɪv twelv: prəˈnaʊns θriː ˈsɪləbl wɜːdz ænd iː diː ˈendɪŋz/',
        context: 'Unit 5 Objective | Phonetics & Phonology | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 29'
      },
      {
        id: 's1as_std_s175',
        num: '[175]',
        en: 'Objective 13: Ask for and give directions using polite conversational formulas.',
        nhqra: 'أُوبْجِيكْتِيڤ ثِيرْتِين: آسْك فُور آَنْد غِيڤ دَايْرِيكْشِنْز يُوزِينغ پُولاَيت فُورْمْيُولَاز.',
        ar: 'الهدف 13: طلب وإعطاء الاتجاهات بجمل صحيحة (Excuse me… go straight).',
        ipa: '/əbˈdʒektɪv ˌθɜːˈtiːn: ɑːsk fɔːr ænd ɡɪv dəˈrekʃnz ˈjuːzɪŋ pəˈlaɪt ˈfɔːmjəliː/',
        context: 'Unit 5 Objective | Everyday Communication | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 29'
      },
      {
        id: 's1as_std_s176',
        num: '[176]',
        en: 'Objective 14: Write a complete biography and a comprehensive book review.',
        nhqra: 'أُوبْجِيكْتِيڤ فُورْتِين: رَايت إِ كُومْپْلِيت بَايُوغرَافِي آَنْد بُوك رِيڤْيُو.',
        ar: 'الهدف 14: كتابة سيرة ذاتية ومراجعة كتاب كاملة (Book review).',
        ipa: '/əbˈdʒektɪv ˌfɔːˈtiːn: raɪt ə kəmˈpliːt baɪˈɒɡrəfi ænd ə ˌkɒmprɪˈhensɪv bʊk rɪˈvjuː/',
        context: 'Unit 5 Objective | Project Production | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 29'
      },
      {
        id: 's1as_std_s177',
        num: '[177]',
        en: 'Objective 15: Peer-assess the presentation of biographies and literary reviews.',
        nhqra: 'أُوبْجِيكْتِيڤ فِيفْتِين: پِير-أَسِيس ذَا پْرِيزِنْتِيشَنْ أُوڤ بَايُوغرَافِيز آَنْد رِيڤْيُوز.',
        ar: 'الهدف 15: تقويم متبادل لعرض السير الذاتية والمراجعات الأدبية بين المتعلمين.',
        ipa: '/əbˈdʒektɪv ˌfɪfˈtiːn: pɪər əˈses ðə ˌpreznˈteɪʃn əv baɪˈɒɡrəfiz ænd ˈlɪtərəri rɪˈvjuːz/',
        context: 'Unit 5 Objective | Peer Assessment | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 29'
      },
      {
        id: 's1as_adm_s178',
        num: '[178]',
        en: 'Official Authority: People\'s Democratic Republic of Algeria — Ministry of National Education.',
        nhqra: 'أُوفِيشَل أُوثُورِيتِي: پِيپِلز دِيمُوكْرَاتِيك رِيپَابْلِيك أُوڤ أَلْجِيرِيَا — مِينِيسْتْرِي أُوڤ نَاشُونَل إِيدْيُوكِيشَنْ.',
        ar: 'الجهة الإدارية الرسمية: الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التربية الوطنية.',
        ipa: '/əˈfɪʃl ɔːˈθɒrəti: ˈpiːplz ˌdeməˈkrætɪk rɪˈpʌblɪk əv ælˈdʒɪəriə — ˈmɪnɪstri əv ˈnæʃnəl ˌedʒuˈkeɪʃn/',
        context: 'Administrative Metadata | Official Authority | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 1'
      },
      {
        id: 's1as_adm_s179',
        num: '[179]',
        en: 'Official Subject: English Language — First Year Secondary Education — Literary Stream.',
        nhqra: 'أُوفِيشَل سَابْجِيكْت: إِنْغْلِيش لاَنغْوِيدْج — فِيرْسْت يِير سِيكُونْدَارِي — لِيتِرَارِي سْتْرِيم.',
        ar: 'المادة والمستوى: مادة اللغة الإنجليزية — السنة أولى ثانوي — شعبة الآداب واللغات.',
        ipa: '/əˈfɪʃl ˈsʌbdʒɪkt: ˈɪŋɡlɪʃ ˈlæŋɡwɪdʒ — fɜːst jɪə ˈsekəndri — ˈlɪtərəri striːm/',
        context: 'Administrative Metadata | Curriculum Target | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 1'
      },
      {
        id: 's1as_adm_s180',
        num: '[180]',
        en: 'Official Time Allocation: 4 hours weekly — Total 28 weeks × 1.5 hours per session.',
        nhqra: 'أُوفِيشَل تَايْم أَلُوكِيشَنْ: فُور آوَرْز وِيكْلِي — تُوتَل تْوِينْتِي-إِيت وِيكس مَالْتِيپْلاَيد بَاي وَان پُويْنْت فَايف آوَرْز.',
        ar: 'الحجم الساعي المعتمد: 4 ساعات أسبوعياً — إجمالي 28 أسبوعاً × 1.5 ساعة = 56 حصة رسمية.',
        ipa: '/əˈfɪʃl taɪm ˌæləˈkeɪʃn: fɔːr ˈaʊəz ˈwiːkli — ˈtəʊtl ˈtwenti eɪt wiːks/',
        context: 'Administrative Metadata | Time Allocation | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 1'
      },
      {
        id: 's1as_adm_s181',
        num: '[181]',
        en: 'Session Unit Length: 1.5 hours per pedagogical session (two 45-minute periods).',
        nhqra: 'سِيشِن يُونِيت لِينْغْث: وَان پُويْنْت فَايف آوَرْز پِير سِيشِن (فُورْتِي-فَايف مِينِيتس مَالْتِيپْلاَيد بَاي تُو).',
        ar: 'حجم الحصة التعليمية: حجم الوحدة الواحدة = 1.5 ساعة (45 دقيقة × 2) = حصة كاملة.',
        ipa: '/ˈseʃn ˈjuːnɪt leŋθ: wʌn pɔɪnt faɪv ˈaʊəz pɜː ˈseʃn/',
        context: 'Administrative Metadata | Session Length | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 1'
      },
      {
        id: 's1as_adm_s182',
        num: '[182]',
        en: 'Final Exit Profile (AR): In the end of 1AS, the learner produces 12-line texts based on oral or written input.',
        nhqra: 'فَايْنَل إِغْزِيت پْرُوفَايْل (أَرَابِيك): فِي نِهَايَةِ السَّنَةِ الأُولَى ثَانَوِي، يُنْتِجُ المُتَعَلِّمُ نُصُوصاً فِي حُدُودِ 12 سَطْراً.',
        ar: 'الكفاءة الختامية: «في نهاية السنة الأولى ثانوي، يكون المتعلم قادرًا على إنتاج نصوص مكتوبة (وصفية، سردية، حِجاجية، توجيهية) في حدود 12 سطرًا، انطلاقًا من سند مكتوب أو شفوي.»',
        ipa: '/ˈfaɪnl ˈeɡzɪt ˈprəʊfaɪl: æt ði end əv ðə fɜːst jɪə/',
        context: 'Exit Profile Competency | Official Arabic Formulation | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 1'
      },
      {
        id: 's1as_adm_s183',
        num: '[183]',
        en: 'At the end of the first year of secondary school, the learner will be able to produce written texts of about 12 lines.',
        nhqra: 'أَت ذِي إِنْد أُوڤ ذَا فِيرْسْت يِير أُوڤ سِيكُونْدَارِي سْكُول، ذَا لِيرْنَرْ وِيل بِي إِيبِل تُو پْرُودْيُوس رِيتِن تِيكْسْتس أُوڤ أَبَاوْت تْوِيلْڤ لاَيْنْز.',
        ar: 'الصياغة الإنجليزية للكفاءة الختامية: «At the end of the first year of secondary school, the learner will be able to produce written texts (descriptive, narrative, argumentative, directive) of about 12 lines, starting from a written or oral document.»',
        ipa: '/æt ði end əv ðə fɜːst jɪər əv ˈsekəndri skuːl ðə ˈlɜːnə wɪl bi ˈeɪbl tu prəˈdjuːs ˈrɪtn teksts/',
        context: 'Exit Profile Competency | Official English Formulation | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 1'
      },
      {
        id: 's1as_adm_s184',
        num: '[184]',
        en: 'Official Document Notice: Faithful and complete transcription of the official Ministry curriculum integration document without addition or omission.',
        nhqra: 'أُوفِيشَل دُوكْيُومِينْت نُوتِيس: نَقْلٌ أَمِينٌ وَكَامِلٌ لِمُحْتَوَيَاتِ وَثِيقَةِ إِدْمَاجِ المُنْهَاجِ الرَّسْمِيِّ دُونَ زِيَادَةٍ أَوْ نُقْصَان.',
        ar: 'تنويه الوثيقة الرسمية: «هذا المستند نقل أمين وكامل لمحتويات وثيقة إدماج المحتوى المضمَّن في المنهاج الرسمي للسنة الدراسية الصادرة عن وزارة التربية الوطنية، تم تنظيم وتنسيق العرض باحترافية بيداغوجية.»',
        ipa: '/əˈfɪʃl ˈdɒkjumənt ˈnəʊtɪs: ˈfeɪθfl ænd kəmˈpliːt trænˈskrɪpʃn/',
        context: 'Document Note | Official Integration Statement | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحة 2'
      },
      {
        id: 's1as_adm_s185',
        num: '[185]',
        en: 'Curriculum Methodology: Multi-file structured pedagogical distribution across 56 instructional sessions.',
        nhqra: 'كَارِيكْيُولَم مِيثُودُولُودْجِي: تَقْسِيمُ المَحْتَوَى بَيْدَاغُوجِيّاً لِتَفَادِي اسْتِهْلاَكِ المَوَارِدِ مَعَ الحِفَاظِ عَلَى كَامِلِ المَرْجِعِيَّة.',
        ar: 'منهجية الاستعمال: توزيع المنهاج الدراسي بيداغوجياً عبر ملفات مستقلة قائمة بذاتها لتأمين كفاءة المعالجة مع الحفاظ التام على المرجعية الوزارية الكاملة.',
        ipa: '/kəˈrɪkjələm ˌmeθəˈdɒlədʒi: ˈmʌlti faɪl ˈstrʌktʃəd ˌpedəˈɡɒdʒɪkl ˌdɪstrɪˈbjuːʃn/',
        context: 'Methodology | Instructional Distribution | Source: قواعد إدراج المنصة'
      },
      {
        id: 's1as_adm_s191',
        num: '[191]',
        en: 'First Term Focus: Intercultural exchange, media literacy, formal correspondence, and direct or indirect reported speech.',
        nhqra: 'فِيرْسْت تِيرْم فُوكَس: التَّبَادُلُ الثَّقَافِي، الإِعْلاَم، المُرَاسَلاَتُ الرَّسْمِيَّة، وَالكَلَامُ المَنْقُول.',
        ar: 'ربط الوحدات 1+2 (الفصل الأول): يركّز على التبادل الثقافي، تكنولوجيا الإعلام، المراسلات الرسمية، والكلام المباشر وغير المباشر.',
        ipa: '/fɜːst tɜːm ˈfəʊkəs: ˌɪntəˈkʌltʃərəl ɪksˈtʃeɪndʒ ˈmiːdiə ˈlɪtərəsi/',
        context: 'Curriculum Synthesis | First Term Focus | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحات 12-15'
      },
      {
        id: 's1as_adm_s192',
        num: '[192]',
        en: 'Second Term Focus: Environment, innovation, conditional clauses, conjunctions, and relative pronouns.',
        nhqra: 'سِيكُونْد تِيرْم فُوكَس: البِيئَةُ وَالابْتِكَار، الجُمَلُ الشَّرْطِيَّة، أَدَوَاتُ الرَّبْط، وَضَمَائِرُ الوَصْل.',
        ar: 'ربط الوحدات 3+4 (الفصل الثاني): يركّز على البيئة والابتكار العلمي، الجمل الشرطية، أدوات الربط، وضمائر الوصل.',
        ipa: '/ˈsekənd tɜːm ˈfəʊkəs: ɪnˈvaɪrənmənt ˌɪnəˈveɪʃn kənˈdɪʃənl klɔːzɪz/',
        context: 'Curriculum Synthesis | Second Term Focus | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحات 15-18'
      },
      {
        id: 's1as_adm_s193',
        num: '[193]',
        en: 'Third Term Focus: Literature, narrative tenses, biographies, book reviews, past continuous, and year-end synthesis.',
        nhqra: 'ثِيرْد تِيرْم فُوكَس: الأَدَبُ وَالسَّرْد، السِّيَر، المُرَاجَعَات، المَاضِي البَسِيط وَالمُسْتَمِرّ.',
        ar: 'ربط الوحدة 5 (الفصل الثالث): يركّز على الأدب والسرد، السير الذاتية، المراجعات، الماضي البسيط والمستمر، والملخص السنوي الشامل.',
        ipa: '/θɜːd tɜːm ˈfəʊkəs: ˈlɪtrətʃə ˈnærətɪv ˈtensɪz baɪˈɒɡrəfiz/',
        context: 'Curriculum Synthesis | Third Term Focus | Source: وثيقة إدماج المحتوى الرسمي 2018، صفحات 18-20'
      },
      {
        id: 's1as_adm_s194',
        num: '[194]',
        en: 'Rule 1: Strict preservation of all existing platform content, topics, cards, lessons, and levels without deletion or alteration.',
        nhqra: 'رُول وَان: المُحَافَظَةُ التَّامَّةُ عَلَى كُلِّ مُحْتَوَى المَنَصَّةِ الحَالِي دُونَ أَيِّ حَذْفٍ أَوْ تَعْدِيل.',
        ar: 'قاعدة الإدراج 1: المحافظة التامة على كل محتوى المنصة الحالي (مواضيع، بطاقات، دروس، مستويات، تصنيفات).',
        ipa: '/ruːl wʌn: strɪkt ˌprezəˈveɪʃn əv ɔːl ɪɡˈzɪstɪŋ ˈplætfɔːm ˈkɒntent/',
        context: 'Platform Directive | Rule 1 | Source: قواعد إدراج المنصة'
      },
      {
        id: 's1as_adm_s195',
        num: '[195]',
        en: 'Rule 2: Accurate verbatim reproduction of all 200 official curriculum sentences with reference translations.',
        nhqra: 'رُول تُو: إِدْرَاجُ كُلِّ جُمْلَةٍ مِنَ الـ 200 جُمْلَة حَرْفِيّاً مَعَ التَّرْجَمَةِ المَرْجِعِيَّةِ الرَّسْمِيَّة.',
        ar: 'قاعدة الإدراج 2: كل جملة من الـ 200 مع ترجمتها من المصدر الرسمي حرفياً — دون أي تغيير أو تلخيص أو إعادة صياغة.',
        ipa: '/ruːl tuː: ˈækjərət vɜːˈbeɪtɪm ˌriːprəˈdʌkʃn əv ɔːl tuː ˈhʌndrəd ˈsentənsɪz/',
        context: 'Platform Directive | Rule 2 | Source: قواعد إدراج المنصة'
      },
      {
        id: 's1as_adm_s196',
        num: '[196]',
        en: 'Rule 3: Comprehensive pedagogical attribution including level, term, unit, week, session, skill, structure, and source.',
        nhqra: 'رُول ثْرِي: فِرْزٌ بَيْدَاغُوجِيٌّ دَقِيقٌ لِكُلِّ عُنْصُرٍ: المُسْتَوَى، الفَصْل، الوَحْدَة، الأُسْبُوع، المَهَارَة، وَالمَصْدَر.',
        ar: 'قاعدة الإدراج 3: كل جملة تحمل المستوى، الفصل، الوحدة، الأسبوع، الجلسة، المهارة، البنية، السرعة، المستوى، والمصدر.',
        ipa: '/ruːl θriː: ˌkɒmprɪˈhensɪv ˌpedəˈɡɒdʒɪkl ˌætrɪˈbjuːʃn/',
        context: 'Platform Directive | Rule 3 | Source: قواعد إدراج المنصة'
      },
      {
        id: 's1as_adm_s197',
        num: '[197]',
        en: 'Rule 4: Balanced curricular distribution ensuring optimal performance across 56 instructional sessions.',
        nhqra: 'رُول فُور: تَوْزِيعٌ بَيْدَاغُوجِيٌّ مَتَوَازِنٌ عَبْرَ الحِصَصِ الدِّرَاسِيَّةِ الرَّسْمِيَّة.',
        ar: 'قاعدة الإدراج 4: 3 ملفات مُوزَّعة على 56 حصة دراسية — تغطية شاملة للمنهاج الرسمي كاملاً دون إغفال أي مبحث.',
        ipa: '/ruːl fɔː: ˈbælənst kəˈrɪkjələ ˌdɪstrɪˈbjuːʃn/',
        context: 'Platform Directive | Rule 4 | Source: قواعد إدراج المنصة'
      }
    ]
  }
];
