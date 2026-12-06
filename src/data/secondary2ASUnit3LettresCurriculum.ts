import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)
 * الشعبة: آداب ولغات (2AS Lettres et Langues) — جزء 3 / السداسي الثاني
 * الوحدة الثالثة: Unit 3 — Waste Not, Want Not (البيئة والموارد العالمية)
 * الكتاب المدرسي المعتمد: «Getting Through 2AS» — وزارة التربية الوطنية
 * عدد الجمل: 102 جملة وبطاقة تعليمية رسمية وموسعة
 */

export const SECONDARY_2AS_UNIT3_LETTRES_OFFICIAL_DOC = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)',
  educationalLevel: 'السنة الثانية ثانوي (2AS) — شعبة آداب ولغات (2AS Lettres et Langues)',
  phase: 'الطور الثانوي',
  officialTextbook: 'Getting Through 2AS (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي Getting Through 2AS — جزء 3 (الوحدة 3: Waste Not, Want Not)',
  unitNumber: 3,
  unitTitleEn: 'Unit 3: Waste Not, Want Not',
  unitTitleAr: 'الوحدة 3: لا تسرف لا تعدم (البيئة والموارد الطبيعية والتنمية المستدامة)',
  stream: 'آداب ولغات (2AS Lettres et Langues)',
  term: 'جزء 3 / السداسي الثاني (Part 3 / Semester 2)',
  totalSentences: 102,
  competencies: [
    'استيعاب مفاهيم البيئة والتلوث بأنواعه (هوائي، مائي، أرضي، سمعي) وأسبابه وعواقبه.',
    'إتقان مثل "Waste not, want not" وثقافة التدوير (Recycling) ومبادئ الـ 3 R\'s (Reduce, Reuse, Recycle).',
    'صيغ المبني للمجهول (Passive Voice) في الحاضر والماضي والمستقبل (will be + Past Participle).',
    'قضايا التصحر (Desertification)، إزالة الغابات (Deforestation)، والاحتباس الحراري (Global Warming).',
    'الطاقات المتجددة والبديلة (شمسية، هوائية، كهرومائية، كتلة حيوية) مقابل نفاد الوقود الأحفوري.',
    'أفعال الإلزام والنهي (must / mustn\'t) لحماية الأنواع المهددة بالانقراض والموارد الحيوية.',
    'اشتقاق الكلمات، اللواحق والسوابق (-able, re-, un-, mis-)، وقواعد النبر في الكلمات المنتهية بـ -tion.',
    'روابط السبب والنتيجة (because, since, due to, therefore, consequently, as a result).',
    'الجمل الشرطية النوع 1 والنوع 2 لربط الأفعال البشرية بالتأثيرات البيئية والتنمية المستدامة (Sustainable Development).'
  ]
};

export const secondary2ASUnit3LettresLessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: البيئة، أنواع التلوث، والتدوير وقواعد المبني للمجهول
  // الجمل 1 إلى 17 (17 جملة)
  // =========================================================================
  {
    id: 's2as_u3_lettres_l1_pollution_recycling_passive',
    name: '01 - Environment, Types of Pollution, Recycling & The Passive Voice',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 3: Waste Not, Want Not',
    icon: '🌱',
    description: 'مفهوم البيئة، أنواع التلوث ومسبباته، مبادئ إعادة التدوير، مثل «Waste not, want not»، وقواعد صياغة المبني للمجهول في الحاضر والماضي والمستقبل.',
    academicModule: 'Unit 3: Waste Not, Want Not • Part 1: Pollution, Recycling & Passive Forms (Sentences 1 - 17)',
    academicSource: 'Getting Through 2AS — Unit 3: Waste Not, Want Not (آداب ولغات)',
    grammarNotes: 'صياغة المبني للمجهول في الحاضر (are recycled)، الماضي (were cleaned)، والمستقبل (will be banned).',
    practiceTip: 'وظف قاعدة المبني للمجهول للتركيز على الحدث البيئي: Plastic bags are recycled / Cigarette smoking will be banned.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_lt_c01',
        num: '[01]',
        en: 'The environment is everything that surrounds us: air, water, land, plants, and animals.',
        nhqra: 'ذِي إِنْڤَايْرُونْمِينت إِز إِڤْرِيثِينغ ذَات سَرَاوْنْدز أَس: إِير، وُوتِر، لَانْد، پـلَانْتس، آند أَنِيمَالز.',
        ar: 'البيئة هي كل ما يحيط بنا: الهواء، والماء، واليابسة، والنباتات، والحيوانات.',
        ipa: '/ði ɪnˈvaɪrənmənt ɪz ˈevriθɪŋ ðæt səˈraʊndz ʌs eə ˈwɔːtə lænd plɑːnts ænd ˈænɪmlz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 1: المفهوم الشامل للبيئة'
      },
      {
        id: 's2as_u3_lt_c02',
        num: '[02]',
        en: 'Pollution is the contamination of the environment by harmful substances.',
        nhqra: 'پُولُوشَن إِز ذَا كُونْتَامِينِيشَن أُوف ذِي إِنْڤَايْرُونْمِينت بَاي هَارْمْفُول سَابْسْتَانْسِيز.',
        ar: 'التلوث هو إفساد البيئة وتلويثها بواسطة مواد وضارة وسموم مؤذية.',
        ipa: '/pəˈluːʃn ɪz ðə kənˌtæmɪˈneɪʃn ɒv ði ɪnˈvaɪrənmənt baɪ ˈhɑːmfl ˈsʌbstənsɪz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 2: تعريف التلوث البيئي'
      },
      {
        id: 's2as_u3_lt_c03',
        num: '[03]',
        en: 'There are several types of pollution: air pollution, water pollution, soil pollution, and noise pollution.',
        nhqra: 'ذِير آر سِيڤِرَال تَايْپـس أُوف پُولُوشَن: إِير پُولُوشَن، وُوتِر پُولُوشَن، سُو يْل پُولُوشَن، آند نُو يْز پُولُوشَن.',
        ar: 'توجد عدة أنواع رئيسية للتلوث: تلوث الهواء، تلوث المياه، تلوث التربة، والتلوث الضوضائي (السمعي).',
        ipa: '/ðeər ɑː ˈsevrəl taɪps ɒv pəˈluːʃn eə pəˈluːʃn ˈwɔːtə pəˈluːʃn sɔɪl pəˈluːʃn ænd nɔɪz pəˈluːʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 3: تصنيف أنواع التلوث البيئي'
      },
      {
        id: 's2as_u3_lt_c04',
        num: '[04]',
        en: 'Fumes from factories and car exhausts are the main causes of air pollution.',
        nhqra: 'فْيُومز فْرُوم فَاكْتُورِيز آند كَار إِغْزُوسْتس آر ذَا مِين كُوزِيز أُوف إِير پُولُوشَن.',
        ar: 'تعد الأدخنة المنبعثة من المصانع وعوادم السيارات الأسباب الرئيسية لتلوث الهواء.',
        ipa: '/fjuːmz frɒm ˈfæktriz ænd kɑːr ɪɡˈzɔːsts ɑː ðə meɪn ˈkɔːzɪz ɒv eə pəˈluːʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 4: مسببات تلوث الهواء والغلاف الجوي'
      },
      {
        id: 's2as_u3_lt_c05',
        num: '[05]',
        en: 'Water pollution kills fish and makes drinking water dangerous for humans.',
        nhqra: 'وُوتِر پُولُوشَن كِيلز فِيش آند مِيكْس دْرِينكِينغ وُوتِر دِينْجِرُوس فُور هْيُومَانز.',
        ar: 'يتسبب تلوث المياه في هلاك الأسماك ويجعل مياه الشرب خطيرة وضارة بصحة الإنسان.',
        ipa: '/ˈwɔːtə pəˈluːʃn kɪlz fɪʃ ænd meɪks ˈdrɪŋkɪŋ ˈwɔːtə ˈdeɪndʒərəs fɔː ˈhjuːmənz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 5: عواقب تلوث المسطحات المائية ومياه الشرب'
      },
      {
        id: 's2as_u3_lt_c06',
        num: '[06]',
        en: 'Choose the correct answer: Plastic bags are a major source of pollution.',
        nhqra: 'تْشُوز ذَا كُورِيكْت أَنْسِر: پـلَاسْتِيك بَاغْز آر إِ مِيجُور سُورْس أُوف پُولُوشَن.',
        ar: 'اختر الإجابة الصحيحة: الأكياس البلاستيكية تُعد (are) مصدراً رئيسياً للتلوث البيئي.',
        ipa: '/tʃuːz ðə kəˈrekt ˈɑːnsə ˈplæstɪk bæɡz ɑːr ə ˈmeɪdʒə sɔːs ɒv pəˈluːʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 6: التوافق النحوي ومخاطر البلاستيك'
      },
      {
        id: 's2as_u3_lt_c07',
        num: '[07]',
        en: 'Discuss: What can we do as students to reduce pollution in our city?',
        nhqra: 'دِيسْكَاس: وَات كَان وِي دُو أَز سْتْيُودِينْتس تُو رِيدْيُوس پُولُوشَن إِن أُوَر سِيتِي؟',
        ar: 'ناقش: ما الذي بوسعنا كطلبة أن نفعله للحد من التلوث والنفايات في مدينتنا؟',
        ipa: '/dɪˈskʌs wɒt kæn wiː duː æz ˈstjuːdnts tuː rɪˈdjuːs pəˈluːʃn ɪn ˈaʊə ˈsɪti/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 7: المبادرات الطلابية للحد من التلوث'
      },
      {
        id: 's2as_u3_lt_c08',
        num: '[08]',
        en: 'Waste is any material that is thrown away because it is no longer needed.',
        nhqra: 'وِيْسْت إِز إِنِي مَاتِيرِيَال ذَات إِز ثْرُون أَوِي بِيكُوز إِت إِز نُو لُونْغِر نِيدِد.',
        ar: 'النفايات والفضلات هي أي مادة يتم التخلص منها ورميها لعدم الحاجة إليها بعد الآن.',
        ipa: '/weɪst ɪz ˈeni məˈtɪəriəl ðæt ɪz θrəʊn əˈweɪ bɪˈkɒz ɪt ɪz nəʊ ˈlɒŋɡə ˈniːdɪd/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 8: تعريف النفايات والمهملات (Waste)'
      },
      {
        id: 's2as_u3_lt_c09',
        num: '[09]',
        en: 'Recycling means processing waste materials so that they can be used again.',
        nhqra: 'رِيسَايْكْـلِينغ مِينز پـرُوسِيسِينغ وِيْسْت مَاتِيرِيَالز سُو ذَات ذِي كَان بِي يُوزْد أَغِين.',
        ar: 'إعادة التدوير تعني معالجة المواد المستهلكة والنفايات لكي يتسنى استخدامها مرة أخرى.',
        ipa: '/ˌriːˈsaɪklɪŋ miːnz ˈprəʊsesɪŋ weɪst məˈtɪəriəlz səʊ ðæt ðeɪ kæn biː juːzd əˈɡen/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 9: تعريف رسكلة وإعادة تدوير النفايات'
      },
      {
        id: 's2as_u3_lt_c10',
        num: '[10]',
        en: 'Recyclable materials include paper, glass, plastic, and aluminium cans.',
        nhqra: 'رِيسَايْكْـلَابِل مَاتِيرِيَالز إِنْكْـلُود پِيپِر، غْـلَاس، پـلَاسْتِيك، آند أَلْيُومِينْيُوم كَانز.',
        ar: 'تشمل المواد القابلة لإعادة التدوير كلاً من الورق والزجاج والبلاستيك وعلب الألومنيوم.',
        ipa: '/ˌriːˈsaɪkləbl məˈtɪəriəlz ɪnˈkluːd ˈpeɪpə ɡlɑːs ˈplæstɪk ænd ˌæljəˈmɪniəm kænz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 10: أمثلة المواد القابلة للتدوير'
      },
      {
        id: 's2as_u3_lt_c11',
        num: '[11]',
        en: "The proverb 'Waste not, want not' means that if you don't waste things, you will never lack them.",
        nhqra: 'ذَا پـرُوڤِيرْب وِيْسْت نُوت، وُونْت نُوت مِينز ذَات إِف يُو دُونْت وِيْسْت ثِينغز، يُو وِيل نِيڤِر لَاك ذِيم.',
        ar: 'المثل الإنجليزي "لا تُسرف لا تعدم" يعني أنك إذا لم تُهدر وتبذر الأشياء، فلن تشكو من نقصها أبداً.',
        ipa: '/ðə ˈprɒvɜːb weɪst nɒt wɒnt nɒt miːnz ðæt ɪf juː dəʊnt weɪst θɪŋz juː wɪl ˈnevə læk ðem/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 11: شرح المثل الشعبي وعنوان الوحدة'
      },
      {
        id: 's2as_u3_lt_c12',
        num: '[12]',
        en: 'Turn into the passive: People recycle glass bottles. → Glass bottles are recycled.',
        nhqra: 'تِيرْن إِنْتُو ذَا پَاسِيڤ: پِيپُول رِيسَايْكِل غْـلَاس بُوتِلز. → غْـلَاس بُوتِلز آر رِيسَايْكِلد.',
        ar: 'حوّل للمبني للمجهول: "يعيد الناس تدوير القوارير الزجاجية" → "تُعاد رسكلة القوارير الزجاجية".',
        ipa: '/tɜːn ˈɪntuː ðə ˈpæsɪv ˈpiːpl ˌriːˈsaɪkl ɡlɑːs ˈbɒtlz ɡlɑːs ˈbɒtlz ɑː ˌriːˈsaɪkld/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 12: تحويل الجمل للمجهول في الحاضر البسيط'
      },
      {
        id: 's2as_u3_lt_c13',
        num: '[13]',
        en: "The passive voice is formed with the verb 'to be' and the past participle.",
        nhqra: 'ذَا پَاسِيڤ ڤُويس إِز فُورْمْد وِذ ذَا ڤِيرْب تُو بِي آند ذَا پَاسْت پَارْتِيسِيپِل.',
        ar: 'تُصاغ صيغة المبني للمجهول باستخدام الفعل المساعد "to be" متبوعاً بالتصريف الثالث للفعل (Past Participle).',
        ipa: '/ðə ˈpæsɪv vɔɪs ɪz fɔːmd wɪð ðə vɜːb tuː biː ænd ðə pɑːst ˈpɑːtɪsɪpl/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 13: القاعدة العامة لصياغة المبني للمجهول'
      },
      {
        id: 's2as_u3_lt_c14',
        num: '[14]',
        en: "Future passive: 'Many water zones will be depleted if pollution continues.'",
        nhqra: 'فْيُوتْشُر پَاسِيڤ: مِينِي وُوتِر زُونز وِيل بِي دِيپـلِيتِد إِف پُولُوشَن كُونْتِينْيُوز.',
        ar: 'المبني للمجهول في المستقبل: "سوف تُستنزف مناطق مائية عديدة إذا ما استمر التلوث على وتيرته".',
        ipa: '/ˈfjuːtʃə ˈpæsɪv ˈmeni ˈwɔːtə zəʊnz wɪl biː dɪˈpliːtɪd ɪf pəˈluːʃn kənˈtɪnjuːz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 14: صيغة المجهول في المستقبل (will be + P.P)'
      },
      {
        id: 's2as_u3_lt_c15',
        num: '[15]',
        en: 'Correct the passive: The beaches is cleaned every morning. → The beaches are cleaned.',
        nhqra: 'كُورِيكْت ذَا پَاسِيڤ: ذَا بِيتشِيز إِز كْـلِينْد إِڤْرِي مُورْنِينغ. → ذَا بِيتشِيز آر كْـلِينْد.',
        ar: 'صحح صيغة المبني للمجهول: "The beaches is cleaned..." غير صحيحة، والتصحيح: "The beaches are cleaned" لأن الشواطئ جمع.',
        ipa: '/kəˈrekt ðə ˈpæsɪv ðə ˈbiːtʃɪz ɑː kliːnd/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 15: مطابقة الفاعل الجمع مع فعل be'
      },
      {
        id: 's2as_u3_lt_c16',
        num: '[16]',
        en: "Passive in the past: 'The beaches were cleaned after the oil spill.'",
        nhqra: 'پَاسِيڤ إِن ذَا پَاسْت: ذَا بِيتشِيز وِير كْـلِينْد أَفْتِر ذِي أُو يْل سْپِيل.',
        ar: 'المبني للمجهول في الماضي: "نُظفت الشواطئ بعد وقوع التسرب النفطي وتلوث المياه".',
        ipa: '/ˈpæsɪv ɪn ðə pɑːst ðə ˈbiːtʃɪz wɜː kliːnd ˈɑːftə ði ɔɪl spɪl/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 16: صيغة المجهول في الماضي البسيط (were cleaned)'
      },
      {
        id: 's2as_u3_lt_c17',
        num: '[17]',
        en: 'Choose the right form: Cigarette smoking will be banned next year.',
        nhqra: 'تْشُوز ذَا رَايْت فُورْم: سِيغَارِيت سْمُوكِينغ وِيل بِي بَانْد نِيكْسْت يِير.',
        ar: 'اختر الصيغة الصحيحة: سيتم حظر تدخين السجائر (will be banned) خلال العام المقبل.',
        ipa: '/tʃuːz ðə raɪt fɔːm ˈsɪɡəret ˈsməʊkɪŋ wɪl biː bænd nekst jɪə/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 17: تطبيق صيغة المستقبل للمجهول (will be banned)'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: التصحر، الطاقات المتجددة، الاحتباس وأفعال الإلزام
  // الجمل 18 إلى 34 (17 جملة)
  // =========================================================================
  {
    id: 's2as_u3_lettres_l2_desertification_renewables_modals',
    name: '02 - Deforestation, Desertification, Renewable Energy & Modals',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 3: Waste Not, Want Not',
    icon: '☀️',
    description: 'إزالة الغابات، زحف التصحر في الجزائر والصحراء الكبرى، الطاقات المتجددة والبديلة (شمسية ورياح)، الاحتباس الحراري، طبقة الأوزون، وأفعال الإلزام والنهي (must / mustn\'t).',
    academicModule: 'Unit 3: Waste Not, Want Not • Part 2: Ecology, Alternative Energy & Modals of Obligation (Sentences 18 - 34)',
    academicSource: 'Getting Through 2AS — Unit 3: Waste Not, Want Not (آداب ولغات)',
    grammarNotes: 'Must للإلزام والواجب البيئي الحتمي، و Mustn\'t للنهي القاطع (Prohibition) مثل: We mustn\'t hunt endangered animals.',
    practiceTip: 'فرّق بين الطاقات المتجددة (solar, wind) والوقود الأحفوري القابل للنفاد (fossil fuels: oil, coal).',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_lt_c18',
        num: '[18]',
        en: 'Deforestation is the destruction of forests, which reduces oxygen and destroys habitats.',
        nhqra: 'دِيفُورِيسْتِيشَن إِز ذَا دِيسْتْرَاكْشَن أُوف فُورِيسْتس، وِيتش رِيدْيُوسِيز أُوكْسِيجِين آند دِيسْتْرُو يْز هَابِيتَاتس.',
        ar: 'إزالة الغابات وقطع الأشجار يدمر الثروة الغابية، مما يقلل من نسبة الأكسجين ويدمر المواطن الطبيعية للكائنات.',
        ipa: '/diːˌfɒrɪˈsteɪʃn ɪz ðə dɪˈstrʌkʃn ɒv ˈfɒrɪsts wɪtʃ rɪˈdjuːsɪz ˈɒksɪdʒən ænd dɪˈstrɔɪz ˈhæbɪtæts/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 18: ظاهرة إزالة الغابات وأثرها المناخي'
      },
      {
        id: 's2as_u3_lt_c19',
        num: '[19]',
        en: 'Desertification turns fertile land into desert, and it threatens many countries like Algeria.',
        nhqra: 'دِيزِيرْتِيفِيكِيشَن تِيرْنْز فِيرْتَايْل لَانْد إِنْتُو دِيزِيرْت، آند إِت ثْرِيتِينْز مِينِي كَانْتْرِيز لَايْك أَلْجِيرِيَا.',
        ar: 'يحوّل التصحر الأراضي الخصبة إلى صحراء قاحلة، وهو يهدد العديد من بلدان العالم كالجزائر.',
        ipa: '/dɪˌzɜːtɪfɪˈkeɪʃn tɜːnz ˈfɜːtaɪl lænd ˈɪntuː ˈdezət ænd ɪt ˈθretnz ˈmeni ˈkʌntriz laɪk ælˈdʒɪəriə/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 19: خطر التصحر على البيئة الجزائرية'
      },
      {
        id: 's2as_u3_lt_c20',
        num: '[20]',
        en: 'The Sahara is expanding southward because of climate change and overgrazing.',
        nhqra: 'ذَا سَاهَارَا إِز إِكْسْپَانْدِينغ سَاوْثْوِيرْد بِيكُوز أُوف كْـلَايْمَات تْشِينْدج آند أُوڤِيرْغْرِيزِينغ.',
        ar: 'تتوسع الصحراء الكبرى وتزحف نحو الجنوب نتيجة للتغير المناخي والرعي الجائر المفرط.',
        ipa: '/ðə səˈhɑːrə ɪz ɪkˈspændɪŋ ˈsaʊθwəd bɪˈkɒz ɒv ˈklaɪmət tʃeɪndʒ ænd ˌəʊvəˈɡreɪzɪŋ/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 20: زحف الصحراء والرعي الجائر'
      },
      {
        id: 's2as_u3_lt_c21',
        num: '[21]',
        en: 'Renewable energies come from natural sources that never run out, such as the sun and wind.',
        nhqra: 'رِينْيُو أَبِل إِنِيرْجِيز كَام فْرُوم نَاتْشُورَال سُورْسِيز ذَات نِيڤِر رَان أَوْت، سَاتْش أَز ذَا سَان آند وِينْد.',
        ar: 'تأتي الطاقات المتجددة من مصادر طبيعية لا تنفد ولا تنضب أبداً، مثل أشعة الشمس وقوة الرياح.',
        ipa: '/rɪˈnjuːəbl ˈenədʒiz kʌm frɒm ˈnætʃrəl ˈsɔːsɪz ðæt ˈnevə rʌn aʊt sʌtʃ æz ðə sʌn ænd wɪnd/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 21: تعريف الطاقات المتجددة النظيفة'
      },
      {
        id: 's2as_u3_lt_c22',
        num: '[22]',
        en: 'Solar panels convert sunlight into electricity without producing pollution.',
        nhqra: 'سُولَار پَانِلز كُونْڤِيرْت سَانْـلَايْت إِنْتُو إِلِيكْتْرِيسِيتِي وِيذَاوْت پـرُودْيُوسِينغ پُولُوشَن.',
        ar: 'تقوم الألواح الشمسية بتحويل ضوء الشمس إلى طاقة كهربائية دون التسبب في أي تلوث للبيئة.',
        ipa: '/ˈsəʊlə ˈpænlz kənˈvɜːt ˈsʌnlaɪt ˈɪntuː ɪˌlekˈtrɪsəti wɪˈðaʊt prəˈdjuːsɪŋ pəˈluːʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 22: دور الألواح الشمسية في إنتاج طاقة نظيفة'
      },
      {
        id: 's2as_u3_lt_c23',
        num: '[23]',
        en: 'Wind turbines transform the power of the wind into clean energy.',
        nhqra: 'وِينْد تِيرْبَايْنْز تْرَانْسْفُورْم ذَا پَاوِر أُوف ذَا وِينْد إِنْتُو كْـلِين إِنِيرْجِي.',
        ar: 'تحوّل توربينات الرياح (المولدات الهوائية) طاقة الرياح الحركية إلى طاقة نظيفة خالية من الانبعاثات.',
        ipa: '/wɪnd ˈtɜːbaɪnz trænsˈfɔːm ðə ˈpaʊər ɒv ðə wɪnd ˈɪntuː kliːn ˈenədʒi/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 23: توربينات وطاقة الرياح'
      },
      {
        id: 's2as_u3_lt_c24',
        num: '[24]',
        en: 'List four types of alternative energy mentioned in your textbook: wind, solar, biomass, hydro-electric.',
        nhqra: 'لِيْسْت فُور تَايْپـس أُوف أُولْتِيرْنَاتِيڤ إِنِيرْجِي مِينْشَانْد إِن يُور تِيكْسْتْبُوك: وِينْد، سُولَار، بَايُومَاس، هَايْدْرُو إِلِيكْتْرِيك.',
        ar: 'اذكر أربعة أنواع من الطاقة البديلة الواردة في كتابك: طاقة الرياح، الطاقة الشمسية، طاقة الكتلة الحيوية، والطاقة الكهرومائية.',
        ipa: '/lɪst fɔː taɪps ɒv ɔːlˈtɜːnətɪv ˈenədʒi ˈmenʃnd ɪn jɔː ˈtekstbʊk wɪnd ˈsəʊlə ˈbaɪəʊmæs ˌhaɪdrəʊɪˈlektrɪk/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 24: مصادر الطاقة البديلة في الكتاب المدرسي'
      },
      {
        id: 's2as_u3_lt_c25',
        num: '[25]',
        en: 'Fossil fuels such as oil and coal will run out one day, so we must find alternatives.',
        nhqra: 'فُوسِيل فْيُولز سَاتْش أَز أُو يْل آند كُول وِيل رَان أَوْت وَان دِي، سُو وِي مَاسْت فَايْنْد أُولْتِيرْنَاتِيڤـز.',
        ar: 'سوف ينفد الوقود الأحفوري كالنفط والفحم يوماً ما، لذلك يجب علينا حتماً إيجاد مصادر بديلة.',
        ipa: '/ˈfɒsl fjuːəlz sʌtʃ æz ɔɪl ænd kəʊl wɪl rʌn aʊt wʌn deɪ səʊ wiː mʌst faɪnd ɔːlˈtɜːnətɪvz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 25: حتمية البحث عن بدائل للوقود الأحفوري'
      },
      {
        id: 's2as_u3_lt_c26',
        num: '[26]',
        en: 'Global warming is the rise in the Earth’s temperature caused by greenhouse gases.',
        nhqra: 'غْـلُوبَال وُورْمِينغ إِز ذَا رَايز إِن ذِي إِيرْثْس تِيمْپـرَاتْشُر كُوزْد بَاي غْرِينْهَاوْس غَاسِيز.',
        ar: 'الاحترار العالمي هو الارتفاع في درجة حرارة كوكب الأرض الناجم عن تراكم غازات الاحتباس الحراري.',
        ipa: '/ˈɡləʊbl ˈwɔːmɪŋ ɪz ðə raɪz ɪn ði ɜːθs ˈtemprətʃə kɔːzd baɪ ˈɡriːnhaʊs ˈɡæsɪz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 26: تعريف ظاهرة الاحتباس الحراري'
      },
      {
        id: 's2as_u3_lt_c27',
        num: '[27]',
        en: 'The greenhouse effect is natural, but human activity makes it stronger and dangerous.',
        nhqra: 'ذَا غْرِينْهَاوْس إِفِيكْت إِز نَاتْشُورَال، بَات هْيُومَان أَاكْتِيڤِيتِي مِيكْس إِت سْتْرُونغِر آند دِينْجِرُوس.',
        ar: 'تعد ظاهرة الدفيئة (الاحتباس الحراري) طبيعية، غير أن الأنشطة البشرية الملوثة تجعلها مفرطة وشديدة الخطورة.',
        ipa: '/ðə ˈɡriːnhaʊs ɪˈfekt ɪz ˈnætʃrəl bʌt ˈhjuːmən ækˈtɪvəti meɪks ɪt ˈstrɒŋɡə ænd ˈdeɪndʒərəs/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 27: أثر الأنشطة البشرية على الغلاف الجوي'
      },
      {
        id: 's2as_u3_lt_c28',
        num: '[28]',
        en: 'True or false: Global warming has no effect on sea levels. → False, it melts the ice caps.',
        nhqra: 'تْرُو أُور فُولْس: غْـلُوبَال وُورْمِينغ هَاز نُو إِفِيكْت أُون سِي لِيڤِلز. → فُولْس، إِت مِيلْتس ذِي أَا يْس كَاپـس.',
        ar: 'صحيح أم خطأ: ليس للاحتباس الحراري أي تأثير على منسوب مياه البحار. → خطأ، لأنه يذيب القمم الجليدية.',
        ipa: '/truː ɔː fɔːls ˈɡləʊbl ˈwɔːmɪŋ hæz nəʊ ɪˈfekt ɒn siː ˈlevlz fɔːls ɪt melts ði aɪs kæps/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 28: ذوبان الجليد وارتفاع منسوب مياه البحار'
      },
      {
        id: 's2as_u3_lt_c29',
        num: '[29]',
        en: 'The ozone layer protects us from harmful ultraviolet rays.',
        nhqra: 'ذِي أُوزُون لِييِر پـرُوتِيكْتس أَس فْرُوم هَارْمْفُول أُولْتْرَاڤَايُولِيت رِيـز.',
        ar: 'تحمينا طبقة الأوزون في الغلاف الجوي من أخطار الأشعة فوق البنفسجية الضارة بصحة الكائنات.',
        ipa: '/ði ˈəʊzəʊn ˈleɪə prəˈtekts ʌs frɒm ˈhɑːmfl ˌʌltrəˈvaɪələt reɪz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 29: الدور الحيوي لطبقة الأوزون'
      },
      {
        id: 's2as_u3_lt_c30',
        num: '[30]',
        en: 'Chemicals called CFCs damage the ozone layer.',
        nhqra: 'كِيمِيكَالز كُولْد سِي إِف سِيز دَامِيدْج ذِي أُوزُون لِييِر.',
        ar: 'تتسبب المواد الكيميائية المعروفة بمركبات الكلوروفلوروكربون (CFCs) في الإضرار بطبقة الأوزون وثقبها.',
        ipa: '/ˈkemɪklz kɔːld ˌsiː ef ˈsiːz ˈdæmɪdʒ ði ˈəʊzəʊn ˈleɪə/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 30: مخاطر مركبات CFCs على الأوزون'
      },
      {
        id: 's2as_u3_lt_c31',
        num: '[31]',
        en: 'Endangered species are animals and plants that risk disappearing forever.',
        nhqra: 'إِينْدِينْجِيرْد سْپِيشِيز آر أَنِيمَالز آند پـلَانْتس ذَات رِيسْك دِيسَاپِيرِينغ فُورِيڤِر.',
        ar: 'الأنواع المهددة بالانقراض هي حيوانات ونباتات تواجه خطر الزوال والاندثار إلى الأبد.',
        ipa: '/ɪnˈdeɪndʒəd ˈspiːʃiːz ɑːr ˈænɪmlz ænd plɑːnts ðæt rɪsk ˌdɪsəˈpɪərɪŋ fərˈevə/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 31: تعريف الكائنات والأنواع المهددة بالانقراض'
      },
      {
        id: 's2as_u3_lt_c32',
        num: '[32]',
        en: 'We mustn’t hunt animals in danger of extinction.',
        nhqra: 'وِي مَاسَنْت هَانْت أَنِيمَالز إِن دِينْجِر أُوف إِكْسْتِينكْشَن.',
        ar: 'يُحظر علينا حظراً قاطعاً صيد الحيوانات المعرضة لخطر الانقراض.',
        ipa: '/wiː ˈmʌsnt hʌnt ˈænɪmlz ɪn ˈdeɪndʒər ɒv ɪkˈstɪŋkʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 32: صيغة النهي القاطع (mustn\'t) لحماية الحياة البرية'
      },
      {
        id: 's2as_u3_lt_c33',
        num: '[33]',
        en: 'Complete with must/mustn’t: We must protect our human resources.',
        nhqra: 'كُومْپـلِيت وِذ مَاسْت/مَاسَنْت: وِي مَاسْت پـرُوتِيكْت أُوَر هْيُومَان رِيسُورْسِيز.',
        ar: 'أكمل بـ must أو mustn’t: يجب علينا حتماً (must) حماية مواردنا وثرواتنا الطبيعية والبشرية.',
        ipa: '/kəmˈpliːt wɪð mʌst ˈmʌsnt wiː mʌst prəˈtekt ˈaʊə ˈhjuːmən rɪˈsɔːsɪz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 33: تطبيق صيغة الوجوب والإلزام (must)'
      },
      {
        id: 's2as_u3_lt_c34',
        num: '[34]',
        en: 'Write a paragraph using modals of obligation about protecting the environment.',
        nhqra: 'رَايت إِ پَارَاغْرَاف يُوزِينغ مُودَالز أُوف أُوبْـلِيغِيشَن أَبَاوْت پـرُوتِيكْتِينغ ذِي إِنْڤَايْرُونْمِينت.',
        ar: 'اكتب فقرة إنشائية موظفاً أفعال الإلزام والواجب (must, have to, mustn\'t) حول سبل حماية البيئة.',
        ipa: '/raɪt ə ˈpærəɡrɑːf ˈjuːzɪŋ ˈməʊdlz ɒv ˌɒblɪˈɡeɪʃn əˈbaʊt prəˈtektɪŋ ði ɪnˈvaɪrənmənt/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 34: الإنتاج الكتابي وتوظيف أفعال المودال البيئية'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: اللواحق والسوابق، النبر الصوتي وروابط السبب والنتيجة
  // الجمل 35 إلى 47 (13 جملة)
  // =========================================================================
  {
    id: 's2as_u3_lettres_l3_morphology_stress_cause_effect',
    name: '03 - Word Formation (Suffix -able, Prefix re-), Word Stress & Cause/Effect Linkers',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 3: Waste Not, Want Not',
    icon: '🔤',
    description: 'اشتقاق الكلمات باللاحقة -able والبادئة re-، شعار الـ 3 R\'s، قواعد النبر الصوتي في الأسماء المنتهية بـ -tion، وروابط السبب والنتيجة (because, since, due to, therefore, consequently).',
    academicModule: 'Unit 3: Waste Not, Want Not • Part 3: Morphology, Phonetics & Cause-Effect Connectors (Sentences 35 - 47)',
    academicSource: 'Getting Through 2AS — Unit 3: Waste Not, Want Not (آداب ولغات)',
    grammarNotes: 'النبر يقع على المقطع الذي يسبق اللاحقة -tion مباشرة: pol-LU-tion, pro-TEC-tion.',
    practiceTip: 'فرّق بين أدوات السبب (because, since + clause; due to + noun phrase) وأدوات النتيجة (therefore, as a result, consequently).',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_lt_c35',
        num: '[35]',
        en: "The suffix '-able' means 'can be': recyclable, renewable, biodegradable.",
        nhqra: 'ذَا سَافِيكْس أَيْبِل مِينز كَان بِي: رِيسَايْكْـلَابِل، رِينْيُو أَبِل، بَايُودِيغْرِيدَابِل.',
        ar: 'تعني اللاحقة "-able" القابلية والقدرة (يمكن أن يُفعل به كذا): قابل للتدوير، قابل للتجدد، قابل للتحلل الحيوي.',
        ipa: '/ðə ˈsʌfɪks əbl miːnz kæn biː ˌriːˈsaɪkləbl rɪˈnjuːəbl ˌbaɪəʊdɪˈɡreɪdəbl/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 35: الدلالة الصرفية للاحقة -able'
      },
      {
        id: 's2as_u3_lt_c36',
        num: '[36]',
        en: "The prefix 're-' means 'again': reuse, recycle, reduce, rethink.",
        nhqra: 'ذَا پـرِيفِيكْس رِي مِينز أَغِين: رِي يُوز، رِيسَايْكِل، رِيدْيُوس، رِي ثِينك.',
        ar: 'تعني البادئة "re-" التكرار وإعادة الشيء مجدداً: إعادة الاستخدام، إعادة التدوير، إعادة التفكير والتقييم.',
        ipa: '/ðə ˈpriːfɪks riː miːnz əˈɡen ˌriːˈjuːz ˌriːˈsaɪkl rɪˈdjuːs ˌriːˈθɪŋk/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 36: الدلالة الصرفية للبادئة re-'
      },
      {
        id: 's2as_u3_lt_c37',
        num: '[37]',
        en: 'The three R’s of the environment are Reduce, Reuse, and Recycle.',
        nhqra: 'ذَا ثْرِي آرْز أُوف ذِي إِنْڤَايْرُونْمِينت آر رِيدْيُوس، رِي يُوز، آند رِيسَايْكِل.',
        ar: 'القواعد البيئية الذهبية الثلاث (The 3 R\'s) هي: التقليص (Reduce)، وإعادة الاستخدام (Reuse)، والتدوير (Recycle).',
        ipa: '/ðə θriː ɑːz ɒv ði ɪnˈvaɪrənmənt ɑː rɪˈdjuːs ˌriːˈjuːz ænd ˌriːˈsaɪkl/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 37: استراتيجية الـ 3 R\'s البيئية'
      },
      {
        id: 's2as_u3_lt_c38',
        num: '[38]',
        en: 'Form adjectives from these verbs: pollute → polluting/polluted; contaminate → contaminated.',
        nhqra: 'فُورْم أَدْجِيكْتِيڤـز فْرُوم ذِيز ڤِيرْبز: پُولُوت → پُولُوتِينغ/پُولُوتِد؛ كُونْتَامِينِيت → كُونْتَامِينِيتِد.',
        ar: 'صُغ الصفات من هذه الأفعال: pollute (يُلَوّث) تصبح polluting أو polluted؛ و contaminate (يُفْسِد) تصبح contaminated.',
        ipa: '/fɔːm ˈædʒɪktɪvz frɒm ðiːz vɜːbz pəˈluːt pəˈluːtɪŋ pəˈluːtɪd kənˈtæmɪneɪt kənˈtæmɪneɪtɪd/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 38: اشتقاق الصفات من الأفعال'
      },
      {
        id: 's2as_u3_lt_c39',
        num: '[39]',
        en: "Word stress: nouns ending in '-tion' usually have the stress on the syllable before the ending.",
        nhqra: 'وِيرْد سْتْرِيس: نَاوْنْز إِينْدِينغ إِن شَن يُوجُوالِي هَاڤ ذَا سْتْرِيس أُون ذَا سِيلَابِل بِيفُور ذِي إِينْدِينغ.',
        ar: 'قاعدة النبر: الأسماء المنتهية بـ "-tion" يقع النبر الصوتي فيها دائماً على المقطع الصوتي السابق للّاحقة مباشرة.',
        ipa: '/wɜːd stres naʊnz ˈendɪŋ ɪn ʃn ˈjuːʒuəli hæv ðə stres ɒn ðə ˈsɪləbl bɪˈfɔː ðɪ ˈendɪŋ/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 39: قاعدة النبر الصوتي للأسماء المنتهية بـ tion'
      },
      {
        id: 's2as_u3_lt_c40',
        num: '[40]',
        en: 'Pronounce: polLUtion, contamiNAtion, proTECtion, deserTIfication.',
        nhqra: 'پـرُونَاوْنس: پُولـلُوشَن، كُونْتَامِيـنِيشَن، پـرُو تِيكْشَن، دِيزِيرْتِيـفِيكِيشَن.',
        ar: 'انطق مع تطبيق النبر: polLUtion (النبر على LU)، contamiNAtion (النبر على NA)، proTECtion (النبر على TEC).',
        ipa: '/prəˈnaʊns pəˈluːʃn kənˌtæmɪˈneɪʃn prəˈtekʃn dɪˌzɜːtɪfɪˈkeɪʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 40: تطبيق صوتي على مقاطع النبر'
      },
      {
        id: 's2as_u3_lt_c41',
        num: '[41]',
        en: 'Punctuation matters: a comma can change the meaning of a sentence completely.',
        nhqra: 'پَانكْتْشُوِيشَن مَاتِيرز: إِ كُومَا كَان تْشِينْدج ذَا مِينِينغ أُوف إِ سِينْتِينس كُومْپـلِيتْلِي.',
        ar: 'علامات الوقف والترقيم بالغة الأهمية: يمكن للفاصلة الواحدة أن تغير معنى الجملة بالكامل.',
        ipa: '/ˌpʌŋktʃuˈeɪʃn ˈmætəz ə ˈkɒmə kæn tʃeɪndʒ ðə ˈmiːnɪŋ ɒv ə ˈsentəns kəmˈpliːtli/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 41: أهمية علامات الترقيم في دقة المعنى'
      },
      {
        id: 's2as_u3_lt_c42',
        num: '[42]',
        en: 'Rewrite with correct punctuation: Animals in danger of extinction must be protected.',
        nhqra: 'رِيرَايت وِذ كُورِيكْت پَانكْتْشُوِيشَن: أَنِيمَالز إِن دِينْجِر أُوف إِكْسْتِينكْشَن مَاسْت بِي پـرُوتِيكْتِد.',
        ar: 'أعد الكتابة بالترقيم السليم: بدء الجملة بحرف كبير (A) ووضع نقطة في النها (.) لتصبح جملة صحيحة نحوياً.',
        ipa: '/ˌriːˈraɪt wɪð kəˈrekt ˌpʌŋktʃuˈeɪʃn ˈænɪmlz ɪn ˈdeɪndʒər ɒv ɪkˈstɪŋkʃn mʌst biː prəˈtektɪd/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 42: تمرين علامات الترقيم وبداية ونهاية الجملة'
      },
      {
        id: 's2as_u3_lt_c43',
        num: '[43]',
        en: "Reading strategy: find the cause-effect connectors such as 'because', 'so', 'as a result'.",
        nhqra: 'رِيدِينغ سْتْرَاتِيجِي: فَايْنْد ذَا كُوز إِفِيكْت كُونِيكْتُورز سَاتْش أَز بِيكُوز، سُو، أَز إِ رِيزَالْت.',
        ar: 'استراتيجية القراءة: حدد أدوات الربط المعبرة عن السبب والنتيجة مثل: "because" (لأن)، و "so" (لذلك)، و "as a result" (نتيجة لذلك).',
        ipa: '/ˈriːdɪŋ ˈstrætədʒi faɪnd ðə kɔːz ɪˈfekt kəˈnektəz sʌtʃ æz bɪˈkɒz səʊ æz ə rɪˈzʌlt/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 43: استراتيجيات استخراج العلاقات السببية في النصوص'
      },
      {
        id: 's2as_u3_lt_c44',
        num: '[44]',
        en: 'Causes of air pollution include factory fumes and car exhaust.',
        nhqra: 'كُوزِيز أُوف إِير پُولُوشَن إِنْكْـلُود فَاكْتُورِي فْيُومز آند كَار إِغْزُوست.',
        ar: 'تتضمن أسباب تلوث الهواء أدخنة المصانع وعوادم السيارات.',
        ipa: '/ˈkɔːzɪz ɒv eə pəˈluːʃn ɪnˈkluːd ˈfæktri fjuːmz ænd kɑːr ɪɡˈzɔːst/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 44: أسباب تلوث الهواء'
      },
      {
        id: 's2as_u3_lt_c45',
        num: '[45]',
        en: 'As a result of pollution, many diseases such as asthma are increasing.',
        nhqra: 'أَز إِ رِيزَالْت أُوف پُولُوشَن، مِينِي دِيزِيزِيز سَاتْش أَز أَسْثْمَا آر إِنْكْرِيسِينغ.',
        ar: 'نتيجة للتلوث والملوثات البيئية، تتزايد الإصابة بالعديد من الأمراض التنفسية كالربو والحساسية.',
        ipa: '/æz ə rɪˈzʌlt ɒv pəˈluːʃn ˈmeni dɪˈziːzɪz sʌtʃ æz ˈæsmə ɑːr ɪnˈkriːsɪŋ/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 45: عواقب التلوث على صحة الجهاز التنفسي'
      },
      {
        id: 's2as_u3_lt_c46',
        num: '[46]',
        en: 'Link words of cause and effect: because, since, due to, therefore, consequently.',
        nhqra: 'لِينك وِيرْدز أُوف كُوز آند إِفِيكْت: بِيكُوز، سِينْس، دْيُو تُو، ذِيرْفُور، كُونْسِيكْوِينْتْلِي.',
        ar: 'أدوات ربط السبب والنتيجة: because و since و due to (للسبب)، و therefore و consequently (للنتيجة والخلاصة).',
        ipa: '/lɪŋk wɜːdz ɒv kɔːz ænd ɪˈfekt bɪˈkɒz sɪns djuː tuː ˈðeəfɔː ˈkɒnsɪkwəntli/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 46: قائمة أدوات السبب والنتيجة الرسمية'
      },
      {
        id: 's2as_u3_lt_c47',
        num: '[47]',
        en: 'Complete with a linker: Because the water was polluted, the fish died.',
        nhqra: 'كُومْپـلِيت وِذ إِ لِينكِر: بِيكُوز ذَا وُوتِر وَاز پُولُوتِد، ذَا فِيش دَايْد.',
        ar: 'أكمل بأداة ربط مناسبة: "لأن المياه كانت ملوثة (Because)، نفقت الأسماك وهلكت".',
        ipa: '/kəmˈpliːt wɪð ə ˈlɪŋkə bɪˈkɒz ðə ˈwɔːtə wɒz pəˈluːtɪd ðə fɪʃ daɪd/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 47: تطبيق أداة السبب (Because)'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: البيان الصحفي، كارثة إكسون فالديز، والتنمية المستدامة
  // الجمل 48 إلى 63 (16 جملة)
  // =========================================================================
  {
    id: 's2as_u3_lettres_l4_press_release_exxon_sustainability',
    name: '04 - Press Releases, Oil Spills (Exxon Valdez) & Sustainable Development',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 3: Waste Not, Want Not',
    icon: '📰',
    description: 'كتابة بيان صحفي رسمي، كارثة ناقلة النفط إكسون فالديز، حماية الحياة البحرية، مناظرة التنمية الاقتصادية مقابل البيئة، ومفهوم التنمية المستدامة والنفايات (Litter vs Garbage).',
    academicModule: 'Unit 3: Waste Not, Want Not • Part 4: Ecological Disasters, Press Releases & Sustainable Living (Sentences 48 - 63)',
    academicSource: 'Getting Through 2AS — Unit 3: Waste Not, Want Not (آداب ولغات)',
    grammarNotes: 'توظيف المستقبل للمجهول في البيانات الرسمية: The beaches will be cleaned; the birds will be washed.',
    practiceTip: 'فرّق بدقة بين: litter (القمامة المرمية في الأماكن العامة) و garbage/rubbish (النفايات المنزلية).',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_lt_c48',
        num: '[48]',
        en: 'Write a press release apologizing for an environmental disaster and promising reparation.',
        nhqra: 'رَايت إِ پـرِيس رِلِيس أَاپُولُوجَايزِينغ فُور أَن إِنْڤَايْرُونْمِينتَال دِيزَاسْتِر آند پـرُومِيسِينغ رِيپَارِيشَن.',
        ar: 'اكتب بياناً صحفياً رسمياً تقدم فيه اعتذاراً عن وقوع كارثة بيئية وتتعهد فيه بإصلاح الأضرار والتعويض.',
        ipa: '/raɪt ə pres rɪˈliːs əˈpɒlədʒaɪzɪŋ fɔːr ən ɪnˌvaɪrənˈmentl dɪˈzɑːstə ænd ˈprɒmɪsɪŋ ˌrepəˈreɪʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 48: كتابة البيان الصحفي البيئي (Press Release)'
      },
      {
        id: 's2as_u3_lt_c49',
        num: '[49]',
        en: "Use the future passive in your press release: 'The beaches will be cleaned; the birds will be washed.'",
        nhqra: 'يُوز ذَا فْيُوتْشُر پَاسِيڤ إِن يُور پـرِيس رِلِيس: ذَا بِيتشِيز وِيل بِي كْـلِينْد؛ ذَا بِيـرْدز وِيل بِي وُوشْد.',
        ar: 'وظف صيغة المستقبل للمجهول في بيانك: "سيتم تنظيف الشواطئ؛ وسيتم غسل وتطهير الطيور المتضررة من النفط".',
        ipa: '/juːz ðə ˈfjuːtʃə ˈpæsɪv ɪn jɔː pres rɪˈliːs ðə ˈbiːtʃɪz wɪl biː kliːnd ðə bɜːdz wɪl biː wɒʃt/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 49: المجهول المستقبلي في التعهدات والبيانات'
      },
      {
        id: 's2as_u3_lt_c50',
        num: '[50]',
        en: 'The Exxon Valdez catastrophe was one of the worst oil spills in history.',
        nhqra: 'ذِي إِكْسُون ڤَالْدِيز كَاتَاسْتْرُوفِي وَاز وَان أُوف ذَا وِيرْسْت أُو يْل سْپِيلز إِن هِيسْتُورِي.',
        ar: 'كانت كارثة ناقلة النفط "إكسون فالديز" واحدة من أسوأ كوارث التسرب النفطي والتلوث البحري في التاريخ.',
        ipa: '/ði ˌeksɒn vælˈdez kəˈtæstrəfi wɒz wʌn ɒv ðə wɜːst ɔɪl spɪlz ɪn ˈhɪstri/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 50: كارثة إكسون فالديز البيئية'
      },
      {
        id: 's2as_u3_lt_c51',
        num: '[51]',
        en: 'An oil spill happens when crude oil escapes into the sea and kills marine life.',
        nhqra: 'أَن أُو يْل سْپِيل هَاپِينْز وِين كْرُود أُو يْل إِسْكِيپـس إِنْتُو ذَا سِي آند كِيلز مَارِين لَايْف.',
        ar: 'يحدث التسرب النفطي عندما يتسرب البترول الخام إلى مياه البحر مما يؤدي إلى نفوق وهلاك الأحياء البحرية.',
        ipa: '/ən ɔɪl spɪl ˈhæpənz wen kruːd ɔɪl ɪˈskeɪps ˈɪntuː ðə siː ænd kɪlz məˈriːn laɪf/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 51: تعريف التسرب النفطي وتأثيره على البيئة البحرية'
      },
      {
        id: 's2as_u3_lt_c52',
        num: '[52]',
        en: 'Marine life needs decades to recover after a serious oil spill.',
        nhqra: 'مَارِين لَايْف نِيدز دِيكِيدز تُو رِيكَاڤِر أَفْتِر إِ سِيرِيُوس أُو يْل سْپِيل.',
        ar: 'تحتاج الحياة البحرية إلى عقود طويلة لتتعافى وتستعيد توازنها بعد وقوع تسرب نفطي خطير.',
        ipa: '/məˈriːn laɪf niːdz ˈdekeɪdz tuː rɪˈkʌvə ˈɑːftər ə ˈsɪəriəs ɔɪl spɪl/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 52: الأثر الممتد للتلوث النفطي عبر العقود'
      },
      {
        id: 's2as_u3_lt_c53',
        num: '[53]',
        en: "Debate: 'Economic development is more important than environmental protection.' Discuss.",
        nhqra: 'دِيبِيت: إِيكُونُومِيك دِيڤِيلُو پْمِينت إِز مُور إِيمْپُورْتَانت ذَان إِنْڤَايْرُونْمِينتَال پـرُوتِيكْشَن. دِيسْكَاس.',
        ar: 'مناظرة: "التنمية الاقتصادية أكثر أهمية من حماية البيئة". ناقش وفند هذه الأطروحة.',
        ipa: '/dɪˈbeɪt ˌiːkəˈnɒmɪk dɪˈveləpmənt ɪz mɔːr ɪmˈpɔːtnt ðæn ɪnˌvaɪrənˈmentl prəˈtekʃn dɪˈskʌs/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 53: مناظرة الاقتصاد مقابل حماية البيئة'
      },
      {
        id: 's2as_u3_lt_c54',
        num: '[54]',
        en: 'Sustainable development means using resources today without destroying them for future generations.',
        nhqra: 'سَاسْتِينْ أَبِل دِيڤِيلُو پْمِينت مِينز يُوزِينغ رِيسُورْسِيز تُودِي وِيذَاوْت دِيسْتْرُو يِينغ ذِيم فُور فْيُوتْشُر جِينِيرِيشَنز.',
        ar: 'التنمية المستدامة تعني استغلال موارد اليوم لتلبية الاحتياجات دون تدميرها أو حرمان الأجيال القادمة منها.',
        ipa: '/səˈsteɪnəbl dɪˈveləpmənt miːnz ˈjuːzɪŋ rɪˈsɔːsɪz təˈdeɪ wɪˈðaʊt dɪˈstrɔɪɪŋ ðem fɔː ˈfjuːtʃə ˌdʒenəˈreɪʃnz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 54: التعريف الدقيق لمفهوم التنمية المستدامة'
      },
      {
        id: 's2as_u3_lt_c55',
        num: '[55]',
        en: 'World resources are limited, so rich countries should not waste them.',
        nhqra: 'وِيرْلْد رِيسُورْسِيز آر لِيمِيتِد، سُو رِيتش كَانْتْرِيز شُود نُوت وِيْسْت ذِيم.',
        ar: 'الموارد الطبيعية في العالم محدودة، لذا لا ينبغي للدول الغنية والمتقدمة أن تبددها وتسرف فيها.',
        ipa: '/wɜːld rɪˈsɔːsɪz ɑː ˈlɪmɪtɪd səʊ rɪtʃ ˈkʌntriz ʃʊd nɒt weɪst ðem/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 55: العدالة المناخية ومسؤولية الدول الغنية'
      },
      {
        id: 's2as_u3_lt_c56',
        num: '[56]',
        en: 'Poverty and hunger push some people to overuse natural resources.',
        nhqra: 'پُوڤِيرْتِي آند هَانْغِر پُوش سَام پِيپُول تُو أُوڤِيرْيُوز نَاتْشُورَال رِيسُورْسِيز.',
        ar: 'قد يدفع الفقر والجوع بعض المجتمعات والأفراد إلى الإفراط الاضطراري في استنزاف الموارد الطبيعية.',
        ipa: '/ˈpɒvəti ænd ˈhʌŋɡə pʊʃ sʌm ˈpiːpl tuː ˌəʊvəˈjuːz ˈnætʃrəl rɪˈsɔːsɪz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 56: العلاقة بين الفقر واستنزاف الموارد'
      },
      {
        id: 's2as_u3_lt_c57',
        num: '[57]',
        en: "Giving your opinion: 'As far as I'm concerned, protecting nature is everyone's duty.'",
        nhqra: 'غِيڤِينغ يُور أُو پِينْيُون: أَز فِار أَز آيـم كُونْسِيرْنْد، پـرُوتِيكْتِينغ نِيتْشُر إِز إِڤْرِي وَانْز دْيُوتِي.',
        ar: 'إبداء الرأي: "فيما يخصني ومن وجهة نظري، فإن حماية الطبيعة واجب يقع على عاتق الجميع دون استثناء".',
        ipa: '/ˈɡɪvɪŋ jɔːr əˈpɪnjən æz fɑːr æz aɪm kənˈsɜːnd prəˈtektɪŋ ˈneɪtʃə ɪz ˈevriwʌnz ˈdjuːti/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 57: عبارات إبداء الرأي الشخصي حول البيئة'
      },
      {
        id: 's2as_u3_lt_c58',
        num: '[58]',
        en: 'Match the words with their definitions: waste, refuse, garbage, litter, rubbish.',
        nhqra: 'مَاتْش ذَا وِيرْدز وِذ ذِير دِيفِينِيشَنز: وِيْسْت، رِيفْيُوز، غَارْبِيدْج، لِيتِر، رَابِيش.',
        ar: 'طابق الكلمات بتعريفاتها الدقيقة: waste (نفايات عامة)، refuse (مخلفات)، garbage (قمامة عضوية)، litter (قمامة الشوارع)، rubbish (مهملات).',
        ipa: '/mætʃ ðə wɜːdz wɪð ðeə ˌdefɪˈnɪʃnz weɪst ˈrefjuːs ˈɡɑːbɪdʒ ˈlɪtə ˈrʌbɪʃ/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 58: التمييز المعجمي بين مفردات النفايات'
      },
      {
        id: 's2as_u3_lt_c59',
        num: '[59]',
        en: "'Litter' means waste thrown carelessly in public places.",
        nhqra: 'لِيتِر مِينز وِيْسْت ثْرُون كِيرْلِيسْلِي إِن پَابْـلِيك پـلِيسِيز.',
        ar: 'تعني كلمة "Litter" القمامة والفضلات الملقاة بإهمال واستهتار في الأماكن والساحات العامة.',
        ipa: '/ˈlɪtə miːnz weɪst θrəʊn ˈkeələsli ɪn ˈpʌblɪk ˈpleɪsɪz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 59: تعريف القمامة في الأماكن العامة'
      },
      {
        id: 's2as_u3_lt_c60',
        num: '[60]',
        en: 'People start pollution. People can stop it. — explain this slogan in your own words.',
        nhqra: 'پِيپُول سْتَارْت پُولُوشَن. پِيپُول كَان سْتُوپ إِت. — إِكْسْپـلِين ذِيس سْـلُو غَان إِن يُور أُون وِيرْدز.',
        ar: 'الإنسان هو من يبدأ التلوث، والإنسان وحده القادر على إيقافه — اشرح هذا الشعار بأسلوبك الخاص.',
        ipa: '/ˈpiːpl stɑːt pəˈluːʃn ˈpiːpl kæn stɒp ɪt ɪkˈspleɪn ðɪs ˈsləʊɡən ɪn jɔːr əʊn wɜːdz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 60: تحليل شعار المسؤولية الإنسانية عن التلوث'
      },
      {
        id: 's2as_u3_lt_c61',
        num: '[61]',
        en: 'The slogan means that humans are responsible for pollution, so only they can end it.',
        nhqra: 'ذَا سْـلُو غَان مِينز ذَات هْيُومَانز آر رِيسْپُونْسِيبِل فُور پُولُوشَن، سُو أُونْلِي ذِي كَان إِيند إِت.',
        ar: 'يعني هذا الشعار أن البشر هم المسؤولون عن إحداث التلوث، ولذا فإنهم الوحيدون القادرون على وضع حد له.',
        ipa: '/ðə ˈsləʊɡən miːnz ðæt ˈhjuːmənz ɑː rɪˈspɒnsəbl fɔː pəˈluːʃn səʊ ˈəʊnli ðeɪ kæn end ɪt/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 61: التفسير المنطقي للشعار البيئي'
      },
      {
        id: 's2as_u3_lt_c62',
        num: '[62]',
        en: 'Write an article for your school magazine about how to keep your school clean.',
        nhqra: 'رَايت أَن آرْتِيكِل فُور يُور سْكُول مَاغَازِين أَبَاوْت هَاو تُو كِيپ يُور سْكُول كْـلِين.',
        ar: 'اكتب مقالاً لمجلة المدرسة حول الطرق الفعالة للحفاظ على نظافة المؤسسة التربوية وجمالها.',
        ipa: '/raɪt ən ˈɑːtɪkl fɔː jɔː skuːl ˌmæɡəˈziːn əˈbaʊt haʊ tuː kiːp jɔː skuːl kliːn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 62: كتابة مقال المجلة المدرسية عن النظافة'
      },
      {
        id: 's2as_u3_lt_c63',
        num: '[63]',
        en: 'Suggest practical solutions: more bins, recycling corners, awareness campaigns.',
        nhqra: 'سَاجِيسْت پـرَاكْتِيكَال سُولُوشَنز: مُور بِينز، رِيسَايْكْـلِينغ كُورْنِيرز، أَوِيرْنِيس كَامْپِينز.',
        ar: 'اقترح حلولاً عملية: زيادة عدد سلات المهملات، تخصيص زوايا للفرز والتدوير، وتنظيم حملات توعوية دورية.',
        ipa: '/səˈdʒest ˈpræktɪkl səˈluːʃnz mɔː bɪnz ˌriːˈsaɪklɪŋ ˈkɔːnəz əˈweənəs kæmˈpeɪnz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 63: الحلول الميدانية والعملية لنظافة المدارس'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: استراتيجيات الاستماع، المقارنة، الجمل الشرطية والحدائق الوطنية
  // الجمل 64 إلى 76 (13 جملة)
  // =========================================================================
  {
    id: 's2as_u3_lettres_l5_listening_comparatives_conditionals_heritage',
    name: '05 - Listening Strategies, Comparatives/Superlatives, Conditionals & Algerian National Parks',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 3: Waste Not, Want Not',
    icon: '🏞️',
    description: 'استراتيجيات تدوين الملاحظات، صيغ المقارنة (less...than) والتفضيل (the most precious)، الجمل الشرطية النوع 1 و2، معجم الحفظ والصيانة، والحظائر الوطنية الجزائرية (الطاسيلي ناجر والتراث العالمي).',
    academicModule: 'Unit 3: Waste Not, Want Not • Part 5: Listening Skills, Comparisons, Conditionals & Heritage Conservation (Sentences 64 - 76)',
    academicSource: 'Getting Through 2AS — Unit 3: Waste Not, Want Not (آداب ولغات)',
    grammarNotes: 'Conditional Type 1: If + present, will + stem. Conditional Type 2: If + past simple, would + stem.',
    practiceTip: 'استخدم Conditional Type 1 للنتائج الواقعية، و Conditional Type 2 للفرضيات التخيلية: If we planted more trees, the air would be cleaner.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_lt_c64',
        num: '[64]',
        en: 'Listening: identify the types of pollution mentioned in the recording and take notes.',
        nhqra: 'لِيسِينِينغ: آيْدِينْتِيفَاي ذَا تَايْپـس أُوف پُولُوشَن مِينْشَانْد إِن ذَا رِيكُورْدِينغ آند تِيك نُوتس.',
        ar: 'مهارة الاستماع: حدد أنواع التلوث المذكورة في التسجيل الصوتي ودوّن ملاحظاتك الأساسية.',
        ipa: '/ˈlɪsnɪŋ aɪˈdentɪfaɪ ðə taɪps ɒv pəˈluːʃn ˈmenʃnd ɪn ðə rɪˈkɔːdɪŋ ænd teɪk nəʊts/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 64: تدريب الاستماع واستخراج المعلومات'
      },
      {
        id: 's2as_u3_lt_c65',
        num: '[65]',
        en: 'Note-taking tip: write only key words, not full sentences.',
        nhqra: 'نُوت تِيكِينغ تِيپ: رَايت أُونْلِي كِي وِيرْدز، نُوت فُول سِينْتِينسِيز.',
        ar: 'نصيحة لتدوين الملاحظات: اكتب الكلمات المفتاحية الأساسية فقط وتجنب كتابة الجمل الكاملة لتوفير الوقت.',
        ipa: '/ˈnəʊt teɪkɪŋ tɪp raɪt ˈəʊnli kiː wɜːdz nɒt fʊl ˈsentənsɪz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 65: منهجية أخذ وتدوين رؤوس الأقلام'
      },
      {
        id: 's2as_u3_lt_c66',
        num: '[66]',
        en: "Compare with 'less...than': Solar energy is less polluting than coal energy.",
        nhqra: 'كُومْپِير وِذ لِيس ذَان: سُولَار إِنِيرْجِي إِز لِيس پُولُوتِينغ ذَان كُول إِنِيرْجِي.',
        ar: 'قارن باستخدام "less...than": الطاقة الشمسية أقل تلويثاً للبيئة من الطاقة المستمدة من الفحم الحجري.',
        ipa: '/kəmˈpeə wɪð les ðæn ˈsəʊlər ˈenədʒi ɪz les pəˈluːtɪŋ ðæn kəʊl ˈenədʒi/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 66: أسلوب المقارنة بالنقصان (less...than)'
      },
      {
        id: 's2as_u3_lt_c67',
        num: '[67]',
        en: "Superlatives: 'The most dangerous form of pollution is air pollution.'",
        nhqra: 'سُو پِيرْلَاتِيڤـز: ذَا مُوسْت دِينْجِرُوس فُورْم أُوف پُولُوشَن إِز إِير پُولُوشَن.',
        ar: 'صيغ التفضيل العليا: "أخطر أشكال التلوث البيئي على الإطلاق هو تلوث الهواء".',
        ipa: '/suːˈpɜːlətɪvz ðə məʊst ˈdeɪndʒərəs fɔːm ɒv pəˈluːʃn ɪz eə pəˈluːʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 67: صيغة التفضيل العليا للصفات الطويلة (the most + adj)'
      },
      {
        id: 's2as_u3_lt_c68',
        num: '[68]',
        en: 'Complete with the superlative: Water is one of the most precious resources on Earth.',
        nhqra: 'كُومْپـلِيت وِذ ذَا سُو پِيرْلَاتِيڤ: وُوتِر إِز وَان أُوف ذَا مُوسْت پـرِيشُوس رِيسُورْسِيز أُون إِيرْث.',
        ar: 'أكمل بصيغة التفضيل العليا: الماء هو واحد من أثمن الموارد وأغلاها (the most precious) على كوكب الأرض.',
        ipa: '/kəmˈpliːt wɪð ðə suːˈpɜːlətɪv ˈwɔːtər ɪz wʌn ɒv ðə məʊst ˈpreʃəs rɪˈsɔːsɪz ɒn ɜːθ/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 68: تطبيق صيغة التفضيل العليا (the most precious)'
      },
      {
        id: 's2as_u3_lt_c69',
        num: '[69]',
        en: "Conditional type 1: 'If we don't act now, the problem will get worse.'",
        nhqra: 'كُونْدِيشُونَال تَايْپ وَان: إِف وِي دُونْت أَاكْت نَاو، ذَا پـرُوبْـلِيم وِيل غِيت وِيرْس.',
        ar: 'الشرط من النوع الأول (Type 1): "إذا لم نتحرك ونتصرف الآن، فإن المشكلة ستتفاقم وتزداد سوءاً".',
        ipa: '/kənˈdɪʃənl taɪp wʌn ɪf wiː dəʊnt ækt naʊ ðə ˈprɒbləm wɪl ɡet wɜːs/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 69: الجملة الشرطية الأولى للنتائج المحتملة'
      },
      {
        id: 's2as_u3_lt_c70',
        num: '[70]',
        en: 'Write three conditional sentences linking human actions to environmental consequences.',
        nhqra: 'رَايت ثْرِي كُونْدِيشُونَال سِينْتِينسِيز لِينكِينغ هْيُومَان أَاكْشَنز تُو إِنْڤَايْرُونْمِينتَال كُونْسِيكْوِينْسِيز.',
        ar: 'اكتب ثلاث جمل شرطية تربط بين التصرفات والممارسات البشرية والنتائج والآثار البيئية المترتبة عليها.',
        ipa: '/raɪt θriː kənˈdɪʃənl ˈsentənsɪz ˈlɪŋkɪŋ ˈhjuːmən ˈækʃnz tuː ɪnˌvaɪrənˈmentl ˈkɒnsɪkwənsɪz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 70: صياغة الجمل الشرطية البيئية'
      },
      {
        id: 's2as_u3_lt_c71',
        num: '[71]',
        en: "'If we planted more trees, the air would be cleaner.' — which conditional is this? Type 2.",
        nhqra: 'إِف وِي پـلَانْتِد مُور تْرِيز، ذِي إِير وُود بِي كْـلِينِر. — وِيتش كُونْدِيشُونَال إِز ذِيس؟ تَايْپ تُو.',
        ar: '"لو أننا غرسنا مزيداً من الأشجار لكان الهواء أكثر نقاءً" — أي نوع من الجمل الشرطية هذا؟ إنه النوع الثاني (Type 2).',
        ipa: '/ɪf wiː ˈplɑːntɪd mɔː triːz ði eə wʊd biː ˈkliːnə wɪtʃ kənˈdɪʃənl ɪz ðɪs taɪp tuː/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 71: تحديد الجملة الشرطية من النوع الثاني (افتراضية)'
      },
      {
        id: 's2as_u3_lt_c72',
        num: '[72]',
        en: 'Vocabulary of conservation: preserve, protect, save, restore, maintain.',
        nhqra: 'ڤُوكَابْيُولَارِي أُوف كُونْسِرْڤِيشَن: پـرِيزِيرْڤ، پـرُوتِيكْت، سِيڤ، رِيسْتُور، مِينْتِين.',
        ar: 'معجم حماية وصيانة البيئة: يصون (preserve)، يحمي (protect)، ينقذ (save)، يسترجع ويرمم (restore)، يحافظ على (maintain).',
        ipa: '/vəˈkæbjələri ɒv ˌkɒnsəˈveɪʃn prɪˈzɜːv prəˈtekt seɪv rɪˈstɔː meɪnˈteɪn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 72: معجم الحفظ والصيانة الطبيعية'
      },
      {
        id: 's2as_u3_lt_c73',
        num: '[73]',
        en: "'To restore' means to bring something back to its original good condition.",
        nhqra: 'تُو رِيسْتُور مِينز تُو بْرِينغ سَامْثِينغ بَاك تُو إِتس أُورِيجِينَال غُود كُونْدِيشَن.',
        ar: 'الفعل "restore" (يسترجع أو يرمم) يعني إعادة الشيء إلى حالته الطيبة والسليمة الأصلية.',
        ipa: '/tuː rɪˈstɔː miːnz tuː brɪŋ ˈsʌmθɪŋ bæk tuː ɪts əˈrɪdʒənl ɡʊd kənˈdɪʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 73: الدلالة المعجمية للفعل restore'
      },
      {
        id: 's2as_u3_lt_c74',
        num: '[74]',
        en: 'The Algerian government has created national parks to protect wildlife.',
        nhqra: 'ذِي أَلْجِيرِيَان غَاڤِرْنْمِينت هَاز كْرِيِيتِد نَاشُونَال پَارْكس تُو پـرُوتِيكْت وَايْلْدْلَايْف.',
        ar: 'أنشأت الحكومة الجزائرية حظائر ومحميات وطنية كبرى لحماية الحياة البرية والأنواع النادرة.',
        ipa: '/ði ælˈdʒɪəriən ˈɡʌvnmənt hæz kriˈeɪtɪd ˈnæʃnəl pɑːks tuː prəˈtekt ˈwaɪldlaɪf/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 74: دور الحظائر الوطنية الجزائرية في حماية التنوع البيولوجي'
      },
      {
        id: 's2as_u3_lt_c75',
        num: '[75]',
        en: "The Tassili n'Ajjer is a UNESCO World Heritage site famous for its rock art.",
        nhqra: 'ذَا طَاسِيلِي نَاجِر إِز إِ يُونِيسْكُو وِيرْلْد هِيرِيتِيدْج سَايت فِيمُوس فُور إِتس رُوك آرْت.',
        ar: 'تعد حظيرة "طاسيلي ناجر" بالجزائر موقعاً مسجلاً في التراث العالمي لليونسكو مشهوراً بفنونه ونقوشه الصخرية الخالدة.',
        ipa: '/ðə tæˈsiːliː ˈnædʒər ɪz ə juːˈneskəʊ wɜːld ˈherɪtɪdʒ saɪt ˈfeɪməs fɔːr ɪts rɒk ɑːt/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 75: طاسيلي ناجر والتراث العالمي لليونسكو'
      },
      {
        id: 's2as_u3_lt_c76',
        num: '[76]',
        en: 'Heritage protection is also a form of environmental conservation.',
        nhqra: 'هِيرِيتِيدْج پـرُوتِيكْشَن إِز أُولْسُو إِ فُورْم أُوف إِنْڤَايْرُونْمِينتَال كُونْسِرْڤِيشَن.',
        ar: 'إن حماية التراث الإنساني والطبيعي وصيانته هي أيضاً شكل جوهري من أشكال الحفاظ على البيئة.',
        ipa: '/ˈherɪtɪdʒ prəˈtekʃn ɪz ˈɔːlsəʊ ə fɔːm ɒv ɪnˌvaɪrənˈmentl ˌkɒnsəˈveɪʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 76: التكامل بين حماية التراث وحماية البيئة'
      }
    ]
  },

  // =========================================================================
  // الدرس 06: مشاريع التدوير، الكلام المنقول، الحروف الصامتة والتعابير الاصطلاحية
  // الجمل 77 إلى 89 (13 جملة)
  // =========================================================================
  {
    id: 's2as_u3_lettres_l6_projects_reported_speech_phonetics_idioms',
    name: '06 - Poster Projects, Reported Speech, Silent Letters & Environmental Idioms',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 3: Waste Not, Want Not',
    icon: '🎨',
    description: 'إعداد ملصق التدوير، لعب أدوار المقابلة البيئية، الكلام المنقول (Reported Speech)، المتجانسات اللفظية (Homophones)، الحروف الصامتة (Silent Letters)، وتعابير الحكمة الإنجليزية (Idioms).',
    academicModule: 'Unit 3: Waste Not, Want Not • Part 6: Project Work, Reported Speech, Silent Letters & Idioms (Sentences 77 - 89)',
    academicSource: 'Getting Through 2AS — Unit 3: Waste Not, Want Not (آداب ولغات)',
    grammarNotes: 'Reported speech: تحويل الزمن للماضي عند النقل: The ecologist said that recycling was vital.',
    practiceTip: 'احذر من نطق الحروف الصامتة في: knight (k صامتة), hour (h صامتة), wrong (w صامتة), island (s صامتة).',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_lt_c77',
        num: '[77]',
        en: "Project: make a poster about recycling with the slogan 'Waste not, want not'.",
        nhqra: 'پـرُوجِيكْت: مِيك إِ پُوسْتِر أَبَاوْت رِيسَايْكْـلِينغ وِذ ذَا سْـلُو غَان وِيْسْت نُوت، وُونْت نُوت.',
        ar: 'مشروع صفي: صمم ملصقاً توعوياً حول التدوير متضمناً شعار "لا تسرف، لا تعدم" (Waste not, want not).',
        ipa: '/ˈprɒdʒekt meɪk ə ˈpəʊstə əˈbaʊt ˌriːˈsaɪklɪŋ wɪð ðə ˈsləʊɡən weɪst nɒt wɒnt nɒt/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 77: إعداد ملصق المشروع الصفي التوعوي'
      },
      {
        id: 's2as_u3_lt_c78',
        num: '[78]',
        en: 'Present your poster and persuade your classmates to apply the three R’s.',
        nhqra: 'پـرِيزِينت يُور پُوسْتِر آند پِيرْسْوِيد يُور كْـلَاسْمِيتس تُو أَاپـلَاي ذَا ثْرِي آرْز.',
        ar: 'اعرض ملصقك أمام زملائك واقنعهم بتبني وتطبيق قواعد الـ 3 R\'s (التقليص، إعادة الاستخدام، التدوير).',
        ipa: '/prɪˈzent jɔː ˈpəʊstə ænd pəˈsweɪd jɔː ˈklɑːsmeɪts tuː əˈplaɪ ðə θriː ɑːz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 78: العرض التقديمي والإقناع الشفوي'
      },
      {
        id: 's2as_u3_lt_c79',
        num: '[79]',
        en: 'Role-play: one student is a journalist, another is an ecologist — interview about pollution.',
        nhqra: 'رُول پـلِي: وَان سْتْيُودِينت إِز إِ جِيرْنَالِيسْت، أَنَاذِر إِز أَن إِيكُولُوجِيسْت — إِنْتِرْڤْيُو أَبَاوْت پُولُوشَن.',
        ar: 'لعب أدوار: يقوم طالب بدور صحفي والآخر بدور خبير بيئي — في مقابلة حوارية حول التلوث وحلوله.',
        ipa: '/ˈrəʊlpleɪ wʌn ˈstjuːdnt ɪz ə ˈdʒɜːnəlɪst əˈnʌðər ɪz ən iːˈkɒlədʒɪst ˈɪntəvjuː əˈbaʊt pəˈluːʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 79: نشاط تبادل الأدوار والمقابلة الصحفية'
      },
      {
        id: 's2as_u3_lt_c80',
        num: '[80]',
        en: "Report the interview: 'The ecologist said that recycling was vital.'",
        nhqra: 'رِيپُورْت ذِي إِنْتِرْڤْيُو: ذِي إِيكُولُوجِيسْت سِيد ذَات رِيسَايْكْـلِينغ وَاز ڤَايْتَال.',
        ar: 'انقل مجريات المقابلة (الكلام المنقول): "صرح الخبير البيئي بأن إعادة التدوير مسألة حيوية وبالغة الأهمية".',
        ipa: '/rɪˈpɔːt ði ˈɪntəvjuː ði iːˈkɒlədʒɪst sed ðæt ˌriːˈsaɪklɪŋ wɒz ˈvaɪtl/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 80: تحويل الكلام المباشر إلى كلام منقول (Reported Speech)'
      },
      {
        id: 's2as_u3_lt_c81',
        num: '[81]',
        en: "Homophones review: write sentences with 'waste/waist' and 'pollution/solution'.",
        nhqra: 'هُومُوفُونز رِيڤْيُو: رَايت سِينْتِينسِيز وِذ وِيْسْت/وِيْسْت آند پُولُوشَن/سُولُوشَن.',
        ar: 'مراجعة المتجانسات الصوتية (نفس النطق مع اختلاف المعنى والرسم): مثل waste (إسراف/نفايات) و waist (الخصر).',
        ipa: '/ˈhɒməfəʊnz rɪˈvjuː raɪt ˈsentənsɪz wɪð weɪst weɪst ænd pəˈluːʃn səˈluːʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 81: الكلمات المتجانسة صوتياً (Homophones)'
      },
      {
        id: 's2as_u3_lt_c82',
        num: '[82]',
        en: "Silent letters: 'waste' starts with a silent 'w'; pronounce it /weɪst/.",
        nhqra: 'سَايْلِينت لِيتِيرز: وِيْسْت سْتَارْتس وِذ إِ سَايْلِينت دَبِلْيُو؛ پـرُونَاوْنس إِت وِيْسْت.',
        ar: 'الحروف الصامتة: دراسة الأصوات الصامتة في الكلمات وطريقة النطق الفونيتيكي السليم /weɪst/.',
        ipa: '/ˈsaɪlənt ˈletəz weɪst stɑːts wɪð ə ˈsaɪlənt ˈdʌbljuː prəˈnaʊns ɪt weɪst/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 82: الحروف الصامتة والنطق الصوتي'
      },
      {
        id: 's2as_u3_lt_c83',
        num: '[83]',
        en: 'Write five sentences with words containing silent letters: knight, hour, know, wrong, island.',
        nhqra: 'رَايت فَايف سِينْتِينسِيز وِذ وِيرْدز كُونْتِينِينغ سَايْلِينت لِيتِيرز: نَايت، أُوَر، نُو، رُونغ، آيـلَانْد.',
        ar: 'اكتب خمس جمل تتضمن كلمات بها حروف غير منطوقة (صامتة): knight (فارس)، hour (ساعة)، know (يعرف)، wrong (خاطئ)، island (جزيرة).',
        ipa: '/raɪt faɪv ˈsentənsɪz wɪð wɜːdz kənˈteɪnɪŋ ˈsaɪlənt ˈletəz naɪt ˈaʊə nəʊ rɒŋ ˈaɪlənd/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 83: أمثلة الحروف الصامتة في اللغة الإنجليزية'
      },
      {
        id: 's2as_u3_lt_c84',
        num: '[84]',
        en: "Idiom: 'Don't cry over spilled milk' — don't complain about what cannot be undone.",
        nhqra: 'إِيدِيُوم: دُونْت كْرَاي أُوڤِير سْپِيلْد مِيلك — دُونْت كُومْپـلِين أَبَاوْت وَات كَانُوت بِي أَنْدَان.',
        ar: 'مثل شائع: "لا تبكِ على اللبن المسكوب" — أي لا تتأسف أو تشتكِ مما فات ووقع ولا يمكن استدراكه.',
        ipa: '/ˈɪdiəm dəʊnt kraɪ ˈəʊvə spɪld mɪlk dəʊnt kəmˈpleɪn əˈbaʊt wɒt ˈkænɒt biː ʌnˈdʌn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 84: الأمثال والتعابير الاصطلاحية الإنجليزية (Idioms)'
      },
      {
        id: 's2as_u3_lt_c85',
        num: '[85]',
        en: "Idiom: 'Every cloud has a silver lining' — every bad situation has something good in it.",
        nhqra: 'إِيدِيُوم: إِڤْرِي كْـلَاوْد هَاز إِ سِيلْڤِر لَايْنِينغ — إِڤْرِي بَاد سِيتْشُوِيشَن هَاز سَامْثِينغ غُود إِن إِت.',
        ar: 'مثل شائع: "وراء كل سحابة داكنة بصيص نور وضياء" — أي أن كل موقف عصيب يحمل في طياته جانباً إيجابياً وبشرى خير.',
        ipa: '/ˈɪdiəm ˈevri klaʊd hæz ə ˈsɪlvə ˈlaɪnɪŋ ˈevri bæd ˌsɪtʃuˈeɪʃn hæz ˈsʌmθɪŋ ɡʊd ɪn ɪt/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 85: التفاؤل والأمثال الإنجليزية الدالة على الأمل'
      },
      {
        id: 's2as_u3_lt_c86',
        num: '[86]',
        en: "True or false: 'Climate change' and 'global warming' are exactly the same thing. → False.",
        nhqra: 'تْرُو أُور فُولْس: كْـلَايْمَات تْشِينْدج آند غْـلُوبَال وُورْمِينغ آر إِغْزَاكْتْلِي ذَا سِيم ثِينغ. → فُولْس.',
        ar: 'صحيح أم خطأ: مصطلحا "التغير المناخي" و"الاحتباس الحراري" هما شيء متطابق تماماً دون فرق. → خطأ.',
        ipa: '/truː ɔː fɔːls ˈklaɪmət tʃeɪndʒ ænd ˈɡləʊbl ˈwɔːmɪŋ ɑːr ɪɡˈzæktli ðə seɪm θɪŋ fɔːls/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 86: الفرق العلمي الدقيق بين التغير المناخي والاحتباس'
      },
      {
        id: 's2as_u3_lt_c87',
        num: '[87]',
        en: 'Climate change is the broader phenomenon; global warming is one aspect of it.',
        nhqra: 'كْـلَايْمَات تْشِينْدج إِز ذَا بْرُودِر فِينُومِينُون؛ غْـلُوبَال وُورْمِينغ إِز وَان أَا سْپِيكْت أُوف إِت.',
        ar: 'التغير المناخي هو الظاهرة الأوسع والأشمل؛ في حين يمثل الاحترار العالمي وجهاً وجزءاً واحداً منها.',
        ipa: '/ˈklaɪmət tʃeɪndʒ ɪz ðə ˈbrɔːdə fəˈnɒmɪnən ˈɡləʊbl ˈwɔːmɪŋ ɪz wʌn ˈæspekt ɒv ɪt/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 87: التوضيح المفهومي لظواهر المناخ'
      },
      {
        id: 's2as_u3_lt_c88',
        num: '[88]',
        en: 'What would happen if the polar ice caps melted completely? Discuss consequences.',
        nhqra: 'وَات وُود هَاپِين إِف ذَا پُولَار أَا يْس كَاپـس مِيلْتِد كُومْپـلِيتْلِي؟ دِيسْكَاس كُونْسِيكْوِينْسِيز.',
        ar: 'ماذا سيحدث لو ذابت القمم والصفائح الجليدية القطبية تماماً؟ ناقش العواقب الكارثية المحتملة.',
        ipa: '/wɒt wʊd ˈhæpən ɪf ðə ˈpəʊlər aɪs kæps ˈmeltɪd kəmˈpliːtli dɪˈskʌs ˈkɒnsɪkwənsɪz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 88: سيناريو ذوبان الجليد القطبي (Conditionals Type 2)'
      },
      {
        id: 's2as_u3_lt_c89',
        num: '[89]',
        en: 'Sea levels would rise and many coastal cities would disappear under water.',
        nhqra: 'سِي لِيڤِلز وُود رَايز آند مِينِي كُوسْتَال سِيتِيز وُود دِيسَاپِير أَنْدِر وُوتِر.',
        ar: 'سيرتفع منسوب مياه البحار وتغرق العديد من المدن الساحلية الكبرى وتختفي تحت وطأة المياه.',
        ipa: '/siː ˈlevlz wʊd raɪz ænd ˈmeni ˈkəʊstl ˈsɪtiz wʊd ˌdɪsəˈpɪər ˈʌndə ˈwɔːtə/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 89: غرق المدن الساحلية نتيجة ارتفاع منسوب البحار'
      }
    ]
  },

  // =========================================================================
  // الدرس 07: الإملاء والتهجئة، البادئات un- و mis-، التسميد وتلخيص الوحدة
  // الجمل 90 إلى 102 (13 جملة)
  // =========================================================================
  {
    id: 's2as_u3_lettres_l7_spelling_poetry_prefixes_composting',
    name: '07 - Spelling, Nature Poetry, Prefixes (un-, mis-), Organic Composting & Unit Synthesis',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 3: Waste Not, Want Not',
    icon: '🍃',
    description: 'الإملاء والتهجئة الدقيقة للكلمات الصعبة (environment, government, pollution)، كتابة شعر الطبيعة والقوافي، السوابق un- و mis-، استبدال الأكياس البلاستيكية، التسميد العضوي (Composting)، وتلخيص شامل للوحدة.',
    academicModule: 'Unit 3: Waste Not, Want Not • Part 7: Orthography, Poetry, Prefixation & Ecological Solutions (Sentences 90 - 102)',
    academicSource: 'Getting Through 2AS — Unit 3: Waste Not, Want Not (آداب ولغات)',
    grammarNotes: 'السوابق: un- تفيد النفي والضد (unsafe, unhealthy)، و mis- تفيد الخطأ وسوء الاستخدام (misuse, mismanage).',
    practiceTip: 'احفظ الإملاء الصحيح: environment (تحتوي على n صامتة بعد r)، و government (تحتوي على n بعد r).',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_lt_c90',
        num: '[90]',
        en: "Dictation: 'Factories must stop pouring chemicals into rivers.' Check spelling and punctuation.",
        nhqra: 'دِيكْتِيشَن: فَاكْتُورِيز مَاسْت سْتُوپ پُورِينغ كِيمِيكَالز إِنْتُو رِيڤِيرز. تْشِيك سْپِيلِينغ آند پَانكْتْشُوِيشَن.',
        ar: 'تمرين إملاء: "يجب على المصانع أن تكف فوراً عن صب المواد الكيميائية في الأنهار". راجع الإملاء وعلامات الوقف بدقة.',
        ipa: '/dɪkˈteɪʃn ˈfæktriz mʌst stɒp ˈpɔːrɪŋ ˈkemɪklz ˈɪntuː ˈrɪvəz tʃek ˈspelɪŋ ænd ˌpʌŋktʃuˈeɪʃn/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 90: تمرين الإملاء والتدقيق اللغوي'
      },
      {
        id: 's2as_u3_lt_c91',
        num: '[91]',
        en: "Spelling focus: 'environment' (not enviroment), 'government' (not goverment), 'pollution' (double 'l').",
        nhqra: 'سْپِيلِينغ فُوكَس: إِنْڤَايْرُونْمِينت، غَاڤِرْنْمِينت، پُولُوشَن (دَابِل إِل).',
        ar: 'التركيز الإملائي: كلمة environment (بحرف n قبل m)، و government (بحرف n قبل m)، و pollution (بحرفي l مضاعفين).',
        ipa: '/ˈspelɪŋ ˈfəʊkəs ɪnˈvaɪrənmənt ˈɡʌvnmənt pəˈluːʃn ˈdʌbl el/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 91: تصحيح الأخطاء الإملائية الشائعة'
      },
      {
        id: 's2as_u3_lt_c92',
        num: '[92]',
        en: 'Reading comprehension: find the main idea and two supporting details in the text.',
        nhqra: 'رِيدِينغ كُومْپـرِيهِينْشَن: فَايْنْد ذَا مِين آيْدِيَا آند تُو سَاپُورْتِينغ دِيتِيلز إِن ذَا تِيكْسْت.',
        ar: 'الفهم القرائي: استخرج الفكرة العامة للنص وفكرتين ثانويتين داعمتين لها.',
        ipa: '/ˈriːdɪŋ ˌkɒmprɪˈhenʃn faɪnd ðə meɪn aɪˈdɪə ænd tuː səˈpɔːtɪŋ ˈdiːteɪlz ɪn ðə tekst/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 92: مهارات الفهم والاستيعاب القرائي'
      },
      {
        id: 's2as_u3_lt_c93',
        num: '[93]',
        en: 'A topic sentence often appears at the beginning of a paragraph.',
        nhqra: 'إِ تُوپِيك سِينْتِينس أُوفِين أَاپِيرز أَت ذَا بِيغِينِينغ أُوف إِ پَارَاغْرَاف.',
        ar: 'غالباً ما ترد الجملة المفتاحية الحاملة للفكرة الأساسية (Topic sentence) في مستهل الفقرة وبدايتها.',
        ipa: '/ə ˈtɒpɪk ˈsentəns ˈɒfn əˈpɪəz æt ðə bɪˈɡɪnɪŋ ɒv ə ˈpærəɡrɑːf/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 93: بنية الفقرة والجملة المفتاحية'
      },
      {
        id: 's2as_u3_lt_c94',
        num: '[94]',
        en: 'Write a five-line poem about nature using words you learned in this unit.',
        nhqra: 'رَايت إِ فَايف لَايْن پُو يِم أَبَاوْت نِيتْشُر يُوزِينغ وِيرْدز يُو لِيرْنْد إِن ذِيس يُونِيت.',
        ar: 'اكتب قصيدة شعرية وجيزة من خمسة أسطر عن جمال الطبيعة موظفاً المفردات والمصطلحات التي تعلمتها في هذه الوحدة.',
        ipa: '/raɪt ə faɪv laɪn ˈpəʊɪm əˈbaʊt ˈneɪtʃə ˈjuːzɪŋ wɜːdz juː lɜːnd ɪn ðɪs ˈjuːnɪt/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 94: التعبير الشعري الإبداعي عن الطبيعة'
      },
      {
        id: 's2as_u3_lt_c95',
        num: '[95]',
        en: 'Rhyming practice: sun/run, sky/high, green/clean, tree/sea.',
        nhqra: 'رَايْمِينغ پـرَاكْتِيس: سَان/رَان، سْكَاي/هَاي، غْرِين/كْـلِين، تْرِي/سِي.',
        ar: 'تدريب على القافية والترنيم: sun/run (شمس/يجري)، sky/high (سماء/عالٍ)، green/clean (أخضر/نظيف)، tree/sea (شجرة/بحر).',
        ipa: '/ˈraɪmɪŋ ˈpræktɪs sʌn rʌn skaɪ haɪ ɡriːn kliːn triː siː/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 95: القوافي الشعرية الإنجليزية'
      },
      {
        id: 's2as_u3_lt_c96',
        num: '[96]',
        en: "The prefix 'un-' means 'not': unavoidable, unsafe, unhealthy, unnatural.",
        nhqra: 'ذَا پـرِيفِيكْس أَن مِينز نُوت: أَنَاڤُو يْدَابِل، أَنْسِيف، أَنْهِيلْثِي، أَنْنَاتْشُورَال.',
        ar: 'تعني البادئة "un-" النفي (غير أو ليس): unavoidable (لا مفر منه)، unsafe (غير آمن)، unhealthy (غير صحي)، unnatural (غير طبيعي).',
        ipa: '/ðə ˈpriːfɪks ʌn miːnz nɒt ˌʌnəˈvɔɪdəbl ʌnˈseɪf ʌnˈhelθi ʌnˈnætʃrəl/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 96: الدلالة الصرفية للبادئة un-'
      },
      {
        id: 's2as_u3_lt_c97',
        num: '[97]',
        en: "Form words with 'mis-': misuse, mismanage, misinform, mislead.",
        nhqra: 'فُورْم وِيرْدز وِذ مِيس: مِيسْيُوز، مِيسْمَانِيدْج، مِيسْإِنْفُورْم، مِيسْـلِيد.',
        ar: 'صُغ كلمات بالبادئة "mis-" التي تفيد الخطأ وسوء الفعل: misuse (يسيء استخدام)، mismanage (يسيء إدارة وتدبير)، misinform (يضلل إعلامياً)، mislead (يقود لخطأ).',
        ipa: '/fɔːm wɜːdz wɪð mɪs ˌmɪsˈjuːs ˌmɪsˈmænɪdʒ ˌmɪsɪnˈfɔːm ˌmɪsˈliːd/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 97: الدلالة الصرفية للبادئة mis-'
      },
      {
        id: 's2as_u3_lt_c98',
        num: '[98]',
        en: 'Answer in a full sentence: Why should we stop using plastic bags?',
        nhqra: 'أَنْسِر إِن إِ فُول سِينْتِينس: وَاي شُود وِي سْتُوپ يُوزِينغ پـلَاسْتِيك بَاغْز؟',
        ar: 'أجب بجملة تامة ومفيدة: لماذا ينبغي لنا التوقف التام عن استخدام الأكياس البلاستيكية؟',
        ipa: '/ˈɑːnsə ɪn ə fʊl ˈsentəns waɪ ʃʊd wiː stɒp ˈjuːzɪŋ ˈplæstɪk bæɡz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 98: سؤال التعليل حول أضرار الأكياس البلاستيكية'
      },
      {
        id: 's2as_u3_lt_c99',
        num: '[99]',
        en: 'Plastic bags take hundreds of years to decompose, so we should use fabric bags instead.',
        nhqra: 'پـلَاسْتِيك بَاغْز تِيك هَانْدْرِدز أُوف يِيرز تُو دِيكُومْپُوز، سُو وِي شُود يُوز فَابْرِيك بَاغْز إِنْسْتِيد.',
        ar: 'تستغرق الأكياس البلاستيكية مئات السنين لكي تتحلل، ولذا يجب علينا استبدالها واستخدام الأكياس القماشية بدلاً منها.',
        ipa: '/ˈplæstɪk bæɡz teɪk ˈhʌndrədz ɒv jɪəz tuː ˌdiːkəmˈpəʊz səʊ wiː ʃʊd juːz ˈfæbrɪk bæɡz ɪnˈsted/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 99: بطء تحلل البلاستيك والبدائل القماشية'
      },
      {
        id: 's2as_u3_lt_c100',
        num: '[100]',
        en: 'Composting is turning organic waste into natural fertilizer for plants.',
        nhqra: 'كُومْپُوسْتِينغ إِز تِيرْنِينغ أُورْغَانِيك وِيْسْت إِنْتُو نَاتْشُورَال فِيرْتِيلَايزِر فُور پـلَانْتس.',
        ar: 'التسميد العضوي (Composting) هو تحويل النفايات والمخلفات العضوية إلى سماد طبيعي غني ومغذٍ للنباتات.',
        ipa: '/ˈkɒmpɒstɪŋ ɪz ˈtɜːnɪŋ ɔːˈɡænɪk weɪst ˈɪntuː ˈnætʃrəl ˈfɜːtəlaɪzə fɔː plɑːnts/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 100: تعريف التسميد العضوي للنفايات الطبيعية'
      },
      {
        id: 's2as_u3_lt_c101',
        num: '[101]',
        en: 'Organic waste includes fruit peels, vegetable scraps, and leaves.',
        nhqra: 'أُورْغَانِيك وِيْسْت إِنْكْـلُودز فْرُوت پِيلز، ڤِيجِيتَابِل سْكْرَاپـس، آند لِيڤـز.',
        ar: 'تشمل النفايات العضوية القابلة للتحلل قشور الفواكه، وبقايا الخضروات، وأوراق الأشجار الجافة.',
        ipa: '/ɔːˈɡænɪk weɪst ɪnˈkluːdz fruːt piːlz ˈvedʒtəbl skræps ænd liːvz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 101: مكونات وأمثلة النفايات العضوية'
      },
      {
        id: 's2as_u3_lt_c102',
        num: '[102]',
        en: 'Summarize the unit in three sentences using at least five new words.',
        nhqra: 'سَامَرَايز ذَا يُونِيت إِن ثْرِي سِينْتِينسِيز يُوزِينغ أَت لِيْسْت فَايف نْيُو وِيرْدز.',
        ar: 'لخص الأفكار الجوهرية للوحدة في ثلاث جمل تامة موظفاً على الأقل خمس مفردات بيئية جديدة اكتسبتها.',
        ipa: '/ˈsʌməraɪz ðə ˈjuːnɪt ɪn θriː ˈsentənsɪz ˈjuːzɪŋ æt liːst faɪv njuː wɜːdz/',
        context: '2AS آداب ولغات | الوحدة 3: Waste Not, Want Not | الجملة 102: تلخيص الوحدة والإنتاج التركيبي الختامي'
      }
    ]
  }
];
