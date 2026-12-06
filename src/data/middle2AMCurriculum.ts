import { Lesson } from '../types';

/**
 * وثيقة المخطط السنوي الرسمي لمادة اللغة الإنجليزية
 * السنة الثانية من التعليم المتوسط (2AM) — وزارة التربية الوطنية (الجمهورية الجزائرية الديمقراطية الشعبية)
 * الكتاب المدرسي الرسمي: My Book of English – Middle School Year Two
 * السنة الدراسية: 2026 – 2027
 */
export const MIDDLE_2AM_OFFICIAL_DOCUMENT = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'المخطط السنوي لمادة اللغة الإنجليزية — السنة الثانية من التعليم المتوسط (2AM)',
  educationalLevel: 'السنة الثانية متوسط (2AM)',
  phase: 'الطور المتوسط',
  officialTextbook: 'My Book of English – Middle School Year Two (الجيل الثالث)',
  academicYear: '2026 – 2027',
  weeklyHours: '3 (ثلاث) حصص أسبوعياً، مع حصص الدعم والتقوية وفق الحاجات',
  totalSequences: 4,
  totalTerms: 3,

  framework: {
    title: 'أولاً: الإطار العام للمنهاج والكفاءة الختامية',
    content:
      'يدرّس اللغة الإنجليزية في السنة الثانية متوسط بمعدل 3 (ثلاث) حصص أسبوعياً، مع حصص الدعم والتقوية وفق الحاجات.\n' +
      'يقسّم الكتاب المدرسي (My Book of English – Middle School Year Two) إلى أربع وحدات تعلّم-تعليمية (Sequences) مقسمة على ثلاثة فصول دراسية.\n' +
      'تبنى كل Sequence على عشر مراحل ثابتة:\n' +
      'I Listen and Do → I Pronounce → My Grammar Tools → I Practise → I Read and Do → I Learn to Integrate → I Think and Write → Now I Can → I Play and Enjoy → I Read for Pleasure.\n' +
      'تختم السنة بملحقين في الكتاب: My Basic Irregular Verb List و My Trilingual Glossary.'
  },

  finalCompetency: {
    title: 'الكفاءة الختامية العامة',
    description:
      'أن يتمكّن المتعلم، في نهاية السنة الثانية متوسط، من التفاعل والتأويل وإنتاج رسائل شفوية ومكتوبة قصيرة، من النمط الوصفي والسردي، باستعمال دعامات مكتوبة أو شفوية، في وضعيات تواصلية ذات معنى مرتبطة بمحيطه واهتماماته؛ فيتمكن من: فهم وتأويل المنطوق، المشاركة في حوار، فهم وتأويل المقروء، وإنتاج نصوص قصيرة متماسكة.'
  },

  yearlyDistribution: [
    {
      term: 'الفصل الأول',
      sequenceNum: 1,
      nameEn: 'Sequence 1: Me, My Friends and My Family',
      nameAr: 'أنا وأصدقائي وعائلتي',
      fileProject: "File One: A Person's Profile",
      evaluation: 'تقويم مستمر (شفوي + كتابي) + Can I Now',
      startingSituation: 'يتعرف المتعلم على شخصيات الكتاب (Liz وصديقتها الجزائرية Razane) عبر المحادثات الهاتفية وشبكة الإنترنت، لوصف مظهره وأفراد عائلته ومنزله ثم إنتاج ملف تعريفي شخصي.',
      learningObjectives: [
        'يصف المظهر الجسدي لنفسه وللآخرين (الطول، القوام، الشعر، اللون، ملامح الوجه).',
        'يصف الشخصية والصفات.',
        'يتحدث عن أفراد أسرته وأقاربه.',
        'يعبّر عن القدرات والمهارات والأنشطة.',
        'يتحدث عن منزله وغرفه وأثاثه وموقعه.',
        'يكتب ملفاً تعريفياً (Profile) ورسالة إلكترونية عن نفسه وعائلته ومنزله.'
      ],
      grammarTools: "Simple Present (affirm., neg., interro.), Verb to be, Verb to have (got), Can / Can't للقدرات, Like / Love / Enjoy + verb-ing, Adjectives, Possessive adjectives and 's, Plural / Singular.",
      pronunciation: 'نطق النهاية s في الجمع وأفعال المضارع البسيط (/z/ – /s/ – /ɪz/)، التمييز بين can /kən/ و can\'t /kɑːnt/، الحرف الأبكم h و d.'
    },
    {
      term: 'الفصل الأول',
      sequenceNum: 2,
      nameEn: 'Sequence 2: Me and My Shopping',
      nameAr: 'أنا وعادات التسوق',
      fileProject: 'File Two: Shopping Habits (Email + Neighbourhood Map)',
      evaluation: 'الفرض الأول (الاختبار الكتابي) في نهاية الفصل الأول (يناير)',
      startingSituation: 'عيد ميلاد أكرم: تريد أمه إعداد كعكة كبيرة فتطلب منه شراء المكونات؛ يتعلم المتعلم كتابة قائمة التسوق، السؤال عن الكمية والسعر والحجم واللون، وإرشاد الطريق إلى المرافق.',
      learningObjectives: [
        'يعدّ قائمة تسوق.',
        'يسأل عن ويعبّر عن الكمية والوزن والسعر والحجم والشكل واللون.',
        'يحاكي حوار الزبون والبائع.',
        'يحدد مواقع المحلات والمرافق ويوجه نحوها.',
        'يرسم خريطة لحيّه ويصفها.',
        'يكتب رسالة إلكترونية عن عادات التسوق في الجزائر مرفقة بخريطة الحي.'
      ],
      grammarTools: 'How much…? / How many…?, Much / Many / A lot of, Any / Some, There is / There are, What size…? / What shape…?, Imperative, Prepositions of place.',
      pronunciation: 'التمييز بين أصوات النهايات في الكلمات المستعملة (/z/ – /s/)، النطق الصحيح لأسماء الأطعمة والمحلات.'
    },
    {
      term: 'الفصل الثاني',
      sequenceNum: 3,
      nameEn: 'Sequence 3: Me and My Health',
      nameAr: 'أنا وصحتي ونمط العيش السليم',
      fileProject: 'File Three: Healthy Living (Leaflet / Poster)',
      evaluation: 'الفرض الثاني (الاختبار الكتابي) في نهاية الفصل الثاني (مارس)',
      startingSituation: 'يستقبل المتعلم ضيفاً أجنبياً أو يخاطب أصدقاءه، فيحدثهم عن الصحة: أجزاء الجسم، الحالات الصحية، زيارة الطبيب، وكيفية المحافظة على صحة جيدة بالغذاء المتوازن والرياضة، ثم ينتج نشرة توعية.',
      learningObjectives: [
        'يسمّي أجزاء جسم الإنسان الرئيسية.',
        'يعبّر عن الحالة الصحية والأمراض والأعراض.',
        'يحاكي حوار المريض والطبيب.',
        'يعطي نصائح للمحافظة على الصحة.',
        'يتحدث عن الغذاء المتوازن والرياضة.',
        'ينتج نصاً توعوياً قصيراً (نشرة/ملصق/رسالة نصائح).'
      ],
      grammarTools: 'Should / Shouldn\'t (للنصيحة), Must / Mustn\'t (الإلزام والمنع), Have to / Don\'t have to, Present Simple للعادات الصحية, Why…? / Because.',
      pronunciation: 'الأصوات /tʃ/ و /ʃ/ والتمييز بينهما، النطق الصحيح لأسماء أجزاء الجسم والأمراض.'
    },
    {
      term: 'الفصل الثالث',
      sequenceNum: 4,
      nameEn: 'Sequence 4: Me and My Travels',
      nameAr: 'أنا وأسفاري والتراث الجزائري',
      fileProject: 'File Four: Travel Brochure',
      evaluation: 'مراجعة عامة + اختبار BEM وتثبيت المكتسبات',
      startingSituation: 'من خلال محادثات Mounir وصديقته Keltoum، يخطط المتعلم لقضاء العطلة الصيفية في منطقة جديدة: يتعرف على أماكن الجذب السياحي والمعالم والحرف التقليدية والطقس، يقرأ الخريطة ويوصف رحلة سابقة، ثم ينتج دليلاً سياحياً عن مكان في الجزائر.',
      learningObjectives: [
        'يتحدث عن العطل والسفر ووسائل النقل.',
        'يطرح خططاً مستقبلية (التخطيط لرحلة).',
        'يتحدث عن أماكن ومعالم سياحية (في الجزائر).',
        'يتحدث عن الحرف التقليدية والتراث الجزائري.',
        'يسأل ويجيب عن الطقس والمسافات والاتجاهات باستعمال الخريطة.',
        'يصف رحلة سابقة في الماضي.',
        'ينتج دليلاً سياحياً (Travel Brochure) عن مكان سياحي جزائري.'
      ],
      grammarTools: 'Simple Past (affirm., neg., interro.), Future with will / be going to, Demonstratives (this, that, these, those), Prepositions and adverbs of place, Question words (How far, How long, Where, When).',
      pronunciation: 'نطق نهاية -ed في الأفعال المنتظمة (/ɪd/ – /d/ – /t/)، الأصوات /θ/ و /ð/.'
    }
  ],

  tenStepsStructure: [
    '1. I Listen and Do: فهم المنطوق واستخراج المعلومات',
    '2. I Pronounce: العمل على الأصوات والنطق الصحيح',
    '3. My Grammar Tools: اكتشاف المورد النحوي واستنتاج القاعدة',
    '4. I Practise: تدريبات الاستعمال الموظف',
    '5. I Read and Do: فهم المكتوب والتعامل مع النصوص',
    '6. I Learn to Integrate: إدماج الموارد في وضعية ذات معنى (عمل جماعي)',
    '7. I Think and Write: الإنتاج الكتابي الفردي',
    '8. Now I Can: التقويم الذاتي وفق شبكة الكتاب',
    '9. I Play and Enjoy: الألعاب والأنشطة التواصلية',
    '10. I Read for Pleasure: القراءة للاستمتاع'
  ],

  bookAppendices: [
    {
      title: 'My Basic Irregular Verb List',
      desc: 'قائمة الأفعال غير المنتظمة الأساسية المستعملة في السنة (تمهيد إلزامي للسنة الثالثة متوسط).'
    },
    {
      title: 'My Trilingual Glossary',
      desc: 'المعجم الثلاثي (إنجليزي – عربي – فرنسي) لجميع مفردات السنة الثانية متوسط.'
    }
  ],

  crossCurricularValues: [
    'الهوية الوطنية: التعريف بالتراث الجزائري (الحرف التقليدية، المعالم، العادات) عبر Sequence 4.',
    'المواطنة: احترام القواعد والعمل الجماعي في أنشطة I Learn to Integrate و I Play and Enjoy.',
    'الانفتاح على العالم: التواصل مع أقران من بلدان أخرى (Liz, Sandra) واكتشاف ثقافاتهم.',
    'المسؤولية: المحافظة على الصحة (Sequence 3) والمحافظة على البيئة والتراث (Sequence 4).'
  ]
};

/**
 * الدروس والبطاقات التعليمية المعتمدة حرفياً لمنهاج السنة الثانية متوسط (2AM)
 * مصاغة بدقة وفق الوحدات الأربع والمراحل العشر للكتاب المدرسي الرسمي
 */
export const middle2AMLessons: Lesson[] = [
  // =================== الفصل الأول (TERM 1) ===================
  {
    id: 'm2am_seq1_family_friends',
    name: 'Sequence 1: Me, My Friends and My Family (أنا وأصدقائي وعائلتي)',
    category: 'الفصل الأول • 2AM',
    icon: '👥',
    description: 'File One: A Person\'s Profile — وصف المظهر الجسدي والشخصية، أفراد الأسرة، والمنزل والغرف والأثاث',
    academicModule: 'My Book of English – Middle School Year Two (Seq 1) • وزارة التربية الوطنية',
    academicSource: 'الكتاب المدرسي الرسمي للجيل الثالث (2026 – 2027) — الديوان الوطني للمطبوعات المدرسية',
    grammarNotes: 'Simple Present (جميع الصيغ)، أفعال to be و to have (got)، استخدام Can / Can\'t للقدرات، like/love/enjoy + V-ing، صفات الملكية و \'s الملكية، وصفات المظهر والشخصية، الجمع المنتظم وغير المنتظم.',
    practiceTip: 'تدرب على التمييز الصوتي للنهاية s (/s/, /z/, /ɪz/) والحرف الأبكم silent h و silent d.',
    stageTag: '2AM',
    targetLevel: 'middle',
    targetYear: '2AM',
    items: [
      {
        id: 'm2_s1_1',
        en: 'Liz is a friendly English girl; she is tall and slim with long wavy brown hair and green eyes.',
        nhqra: 'لِيز إِز إِ فـرِينْدْلِي إِنغْـلِيش غِيرْل؛ شِي إِز تُول آند سْلِيم وِذ لُونغ وِيڤِي بْـرَاوْن هِير آند غـرِين آيز.',
        ar: 'ليز فتاة إنجليزية ودودة؛ هي طويلة القامة ورشيقة ذات شعر بني مموج وطويل وعينين خضراوين.',
        ipa: '/lɪz ɪz ə ˈfrendli ˈɪŋɡlɪʃ ɡɜːl ʃiː ɪz tɔːl ænd slɪm wɪð lɒŋ ˈweɪvi braʊn heər ænd ɡriːn aɪz/',
        context: 'Describing physical appearance and personality — وصف المظهر الخارجي والطباع',
        academicRef: 'My Book of English Year 2 - Sequence 1 / I Listen and Do'
      },
      {
        id: 'm2_s1_2',
        en: 'My friend Razane has got big dark eyes and she wears a smart blue hijab and trainers.',
        nhqra: 'مَاي فـرِيند رَزَان هَاز غُوت بِيع دَارك آيز آند شِي وِيرز إِ سْمَارت بْـلُو حِجَاب آند تـرِينِيرز.',
        ar: 'صديقتي رزان لها عينان داكنتان واسعتان وترتدي حجاباً أزرق أنيقاً وحذاءً رياضياً.',
        ipa: '/maɪ frend rəˈzɑːn hæz ɡɒt bɪɡ dɑːk aɪz ænd ʃiː weəz ə smɑːt bluː hɪˈdʒɑːb ænd ˈtreɪnəz/',
        context: 'Clothes and accessories — الملابس والحجاب والمظهر',
        academicRef: 'My Book of English Year 2 - Sequence 1 / Describing people'
      },
      {
        id: 'm2_s1_3',
        en: 'I can speak Arabic and English fluently, but I cannot play the violin.',
        nhqra: 'آي كَان سْپِيك أَرَابِيك آند إِنغْـلِيش فـلُووِينتْلِي، بَات آي كَانُوت پـلِي ذَا ڤَايُولِين.',
        ar: 'أستطيع التحدث باللغتين العربية والإنجليزية بطلاقة، لكني لا أستطيع العزف على الكمان.',
        ipa: '/aɪ kən spiːk ˈærəbɪk ænd ˈɪŋɡlɪʃ ˈfluːəntli bʌt aɪ ˈkænɒt pleɪ ðə ˌvaɪəˈlɪn/',
        context: 'Can / Can\'t for abilities — التعبير عن المهارات والقدرات',
        academicRef: 'My Book of English Year 2 - Sequence 1 / My Grammar Tools'
      },
      {
        id: 'm2_s1_4',
        en: 'My uncle and aunt live in a modern flat on the second floor with a spacious balcony.',
        nhqra: 'مَاي أَنكِل آند آنت لِيف إِن إِ مُودِرن فـلاَت أُون ذَا سِيكُوند فـلُور وِذ إِ سْپِيشَس بَالْكُونِي.',
        ar: 'يعيش عمي وعمتي في شقة حديثة بالطابق الثاني مع شرفة فسيحة.',
        ipa: '/maɪ ˈʌŋkl ænd ɑːnt lɪv ɪn ə ˈmɒdn flæt ɒn ðə ˈsekənd flɔːr wɪð ə ˈspeɪʃəs ˈbælkəni/',
        context: 'Types of houses and relatives — الأقارب ومواصفات السكن',
        academicRef: 'My Book of English Year 2 - Sequence 1 / Types of houses'
      },
      {
        id: 'm2_s1_5',
        en: 'In our living room, there is a comfortable sofa, two armchairs, a coffee table, and a TV set.',
        nhqra: 'إِن آوَر لِيفِينغ رُوم، ذِير إِز إِ كَمْفُورْتَابْل سُوفَا، تُو آرْمْتْشِيرز، إِ كُوفِي تِيبْل، آند إِ تِي ڤِي سِيت.',
        ar: 'في غرفة معيشتنا، توجد أريكة مريحة، وكرسيان بذراعين، وطاولة قهوة، وجهاز تلفزيون.',
        ipa: '/ɪn ˈaʊə ˈlɪvɪŋ rʊm ðeər ɪz ə ˈkʌmftəbl ˈsəʊfə tuː ˈɑːmtʃeəz ə ˈkɒfi ˈteɪbl ænd ə ˌtiːˈviː set/',
        context: 'Rooms and furniture — غرف وأثاث المنزل',
        academicRef: 'My Book of English Year 2 - Sequence 1 / Lexis: furniture'
      },
      {
        id: 'm2_s1_6',
        en: 'My handsome grandpa is honest and kind; he loves telling us interesting stories on Wednesday.',
        nhqra: 'مَاي هَانْسَم غـرَانْپَا إِز أُونِست آند كَايْنْد؛ هِي لَاڤـز تِيلِينغ أَس إِنْتْرِيسْتِينغ سْتُورِيز أُون وِينْزْدِي.',
        ar: 'جدي الوسيم صادق وطيب القلب؛ يحب أن يروي لنا قصصاً شيقة يوم الأربعاء.',
        ipa: '/maɪ ˈhænsəm ˈɡrænpɑː ɪz ˈɒnɪst ænd kaɪnd hiː lʌvz ˈtelɪŋ ʌs ˈɪntrəstɪŋ ˈstɔːriz ɒn ˈwenzdeɪ/',
        context: 'I Pronounce: Silent letters (honest - silent h, handsome/Wednesday - silent d)',
        academicRef: 'My Book of English Year 2 - Sequence 1 / I Pronounce'
      }
    ]
  },
  {
    id: 'm2am_seq2_shopping',
    name: 'Sequence 2: Me and My Shopping (أنا وعادات التسوق)',
    category: 'الفصل الأول • 2AM',
    icon: '🛒',
    description: 'File Two: Shopping Habits (Email + Neighbourhood Map) — قائمة المشتريات، الكميات والأسعار، وإرشاد الطريق إلى المحلات',
    academicModule: 'My Book of English – Middle School Year Two (Seq 2) • وزارة التربية الوطنية',
    academicSource: 'الكتاب المدرسي الرسمي للجيل الثالث (2026 – 2027) — الديوان الوطني للمطبوعات المدرسية',
    grammarNotes: 'السؤال عن الكمية والعدد: How much...? / How many...?, استخدام Much / Many / A lot of / Some / Any، صيغ الوجود There is/are، صيغ الأحجام والألوان What size/shape...?, صيغة الأمر Imperative لإعطاء الاتجاهات، وحروف الجر المكانية.',
    practiceTip: 'تدرب على حوار المشتري والبائع (Customer - Shop Assistant) مع السؤال عن الأسعار بالدينار الجزائري.',
    stageTag: '2AM',
    targetLevel: 'middle',
    targetYear: '2AM',
    items: [
      {
        id: 'm2_s2_1',
        en: 'For Akram’s birthday cake, we need a kilo of flour, a bottle of milk, and a dozen eggs.',
        nhqra: 'فُور أَكْرَمز بِيرْثْدَي كِيك، وِي نِيد إِ كِيلُو أُوف فـلاَاوَر، إِ بُوتْل أُوف مِيلْك، آند إِ دَازِن إِيغْـز.',
        ar: 'لإعداد كعكة عيد ميلاد أكرم، نحتاج كيلوغراماً من الطحين، وزجاجة حليب، ودستة (12 حبة) بيض.',
        ipa: '/fɔːr ˈækrəmz ˈbɜːθdeɪ keɪk wiː niːd ə ˈkiːləʊ ɒv ˈflaʊər ə ˈbɒtl ɒv mɪlk ænd ə ˈdʌzn eɡz/',
        context: 'Starting-off situation: Writing a shopping list — كتابة قائمة التسوق والمقادير',
        academicRef: 'My Book of English Year 2 - Sequence 2 / Starting-off situation'
      },
      {
        id: 'm2_s2_2',
        en: 'How much are these ripe tomatoes? They are one hundred and fifty dinars a kilo.',
        nhqra: 'هَاوْ مَاتش آر ذِيز رَايپ تُمَاتُوز؟ ذِي آر وَان هَانْدْرِد آند فِيفْتِي دِينَارز إِ كِيلُو.',
        ar: 'بكم هذه الطماطم الناضجة؟ إنها بمائة وخمسين ديناراً للكيلوغرام الواحد.',
        ipa: '/haʊ mʌtʃ ɑːr ðiːz raɪp təˈmɑːtəʊz ðeɪ ɑːr wʌn ˈhʌndrəd ænd ˈfɪfti ˈdiːnɑːz ə ˈkiːləʊ/',
        context: 'Asking about prices and currencies — السؤال عن الأسعار بالدينار',
        academicRef: 'My Book of English Year 2 - Sequence 2 / At the greengrocer\'s'
      },
      {
        id: 'm2_s2_3',
        en: 'Is there any sugar left in the cupboard? No, there isn’t any, but there is some honey.',
        nhqra: 'إِز ذِير إِنِي شُوغَر لِيفْت إِن ذَا كَابُورد؟ نُو، ذِير إِيزْنت إِنِي، بَات ذِير إِز سَام هَانِي.',
        ar: 'هل بقي أي سكر في الخزانة؟ لا، لا يوجد أي سكر، لكن توجد كمية من العسل.',
        ipa: '/ɪz ðeər ˈeni ˈʃʊɡə left ɪn ðə ˈkʌbəd nəʊ ðeər ˈɪznt ˈeni bʌt ðeər ɪz sʌm ˈhʌni/',
        context: 'Countable / Uncountable nouns: Some & Any — الأسماء المعدودة وغير المعدودة',
        academicRef: 'My Book of English Year 2 - Sequence 2 / My Grammar Tools'
      },
      {
        id: 'm2_s2_4',
        en: 'Excuse me, could you try this jacket in medium size? What colour would you prefer?',
        nhqra: 'إِكْسْكْيُوز مِي، كُود يُو تـرَاي ذِيس جَاكِيت إِن مِيدْيُوم سَايز؟ وَات كُولَر وُود يُو پـرِيفِير؟',
        ar: 'معذرة، هل ترغب في قياس هذه السترة بمقاس متوسط؟ ما هو اللون الذي تفضله؟',
        ipa: '/ɪkˈskjuːz miː kəd juː traɪ ðɪs ˈdʒækɪt ɪn ˈmiːdiəm saɪz wɒt ˈkʌlər wʊd juː prɪˈfɜːr/',
        context: 'At the clothes shop: Customer and Shop Assistant — التسوق في متجر الملابس',
        academicRef: 'My Book of English Year 2 - Sequence 2 / Role play'
      },
      {
        id: 'm2_s2_5',
        en: 'Go straight ahead, turn left at the corner; the chemist’s is opposite the supermarket, next to the post office.',
        nhqra: 'غُو سْتْرِيت أَهِيـد، تِيرن لِيفْت أَت ذَا كُورْنَر؛ ذَا كِيمِيستس إِز أُوپُوزِت ذَا سُوپرْمَارْكِيت، نِيكْسْت تُو ذَا پُوسْت أُوفِيس.',
        ar: 'سر إلى الأمام مباشرة، ثم انعطف يساراً عند الزاوية؛ الصيدلية تقع في الجهة المقابلة للسوبرماركت، بجوار مكتب البريد.',
        ipa: '/ɡəʊ streɪt əˈhed tɜːn left æt ðə ˈkɔːnər ðə ˈkemɪsts ɪz ˈɒpəzɪt ðə ˈsuːpəmɑːkɪt nekst tuː ðə ˈpəʊst ˌɒfɪs/',
        context: 'Showing the way and prepositions of place — توجيه الطريق وحروف الجر المكانية',
        academicRef: 'My Book of English Year 2 - Sequence 2 / Showing the way'
      }
    ]
  },

  // =================== الفصل الثاني (TERM 2) ===================
  {
    id: 'm2am_seq3_health',
    name: 'Sequence 3: Me and My Health (أنا وصحتي ونمط العيش السليم)',
    category: 'الفصل الثاني • 2AM',
    icon: '🩺',
    description: 'File Three: Healthy Living (Leaflet / Poster) — أجزاء الجسم، الأعراض والأمراض، عند الطبيب، والنصائح الغذائية والرياضية',
    academicModule: 'My Book of English – Middle School Year Two (Seq 3) • وزارة التربية الوطنية',
    academicSource: 'الكتاب المدرسي الرسمي للجيل الثالث (2026 – 2027) — الديوان الوطني للمطبوعات المدرسية',
    grammarNotes: 'صيغ إعطاء النصائح والإلزام: Should / Shouldn\'t للنصيحة، Must / Mustn\'t للإلزام والمنع، Have to / Don\'t have to، والمضارع البسيط للتعبير عن العادات الصحية اليومية، وأدوات التعليل Why...? / Because.',
    practiceTip: 'تدرب على التمييز الصوتي بين الصوتين الشائعين: /tʃ/ (كما في toothache) و /ʃ/ (كما في shoulder).',
    stageTag: '2AM',
    targetLevel: 'middle',
    targetYear: '2AM',
    items: [
      {
        id: 'm2_s3_1',
        en: 'Doctor: What is the matter with you? Patient: I have got a severe headache and a sore throat.',
        nhqra: 'دُوكتُور: وَات إِز ذَا مَاتَر وِذ يُو؟ پِيشِنت: آي هَاف غُوت إِ سِيڤِير هِيدِيك آند إِ سُور ثْرُوت.',
        ar: 'الطبيب: مما تشتكي؟ المريض: أعاني من صداع حاد والتهاب في الحلق.',
        ipa: '/ˈdɒktər wɒt ɪz ðə ˈmætər wɪð juː ˈpeɪʃnt aɪ hæv ɡɒt ə sɪˈvɪər ˈhedeɪk ænd ə sɔː θrəʊt/',
        context: 'At the doctor\'s: Symptoms and health problems — محاكاة حوار الطبيب والمريض',
        academicRef: 'My Book of English Year 2 - Sequence 3 / At the doctor\'s'
      },
      {
        id: 'm2_s3_2',
        en: 'You should stay in bed, drink warm herbal tea, and take this syrup twice a day.',
        nhqra: 'يُو شُود سْتِي إِن بِيد، دْرِينك وَارْم هِيرْبَال تِي، آند تِيك ذِيس سِيرُوپ تْوَايس إِ دَي.',
        ar: 'ينبغي عليك البقاء في الفراش، وشرب شاي الأعشاب الدافئ، وتناول هذا الدواء مرتين في اليوم.',
        ipa: '/juː ʃʊd steɪ ɪn bed drɪŋk wɔːm ˈhɜːbl tiː ænd teɪk ðɪs ˈsɪrəp twaɪs ə deɪ/',
        context: 'Giving medical advice with Should / Shouldn\'t — تقديم النصائح الطبية',
        academicRef: 'My Book of English Year 2 - Sequence 3 / My Grammar Tools'
      },
      {
        id: 'm2_s3_3',
        en: 'You mustn’t eat too much junk food and sugary snacks because they harm your teeth and stomach.',
        nhqra: 'يُو مَاسْنت إِيت تُو مَاتش جَانك فُود آند شُوغَرِي سْنَاكس بِيكُوز ذِي هَارم يُور تِيث آند سْتُومَاك.',
        ar: 'يجب ألا تكثر من تناول الوجبات السريعة والحلويات السكرية لأنها تضر بأسنانك ومعدتك.',
        ipa: '/juː ˈmʌsnt iːt tuː mʌtʃ dʒʌŋk fuːd ænd ˈʃʊɡəri snæks bɪˈkɒz ðeɪ hɑːm jɔː tiːθ ænd ˈstʌmək/',
        context: 'Must / Mustn\'t for prohibition and health rules — الإلزام والمنع الصحي',
        academicRef: 'My Book of English Year 2 - Sequence 3 / Healthy living'
      },
      {
        id: 'm2_s3_4',
        en: 'A balanced diet includes fresh fruits, green vegetables, milk, cereals, and plenty of clean water.',
        nhqra: 'إِ بَالَانْسْد دَايِت إِنكْـلُودز فـرِيش فـرُوتس، غـرِين ڤِيجِتَابْلز، مِيلْك، سِيرِيَالز، آند پـلِينْتِي أُوف كـلِين وَاتَر.',
        ar: 'يتضمن النظام الغذائي المتوازن الفواكه الطازجة، الخضراوات الخضراء، الحليب، الحبوب، والكثير من الماء النظيف.',
        ipa: '/ə ˈbælənst ˈdaɪət ɪnˈkluːdz freʃ fruːts ɡriːn ˈvedʒtəblz mɪlk ˈsɪəriəlz ænd ˈplenti ɒv kliːn ˈwɔːtər/',
        context: 'Food pyramid and balanced nutrition — الهرم الغذائي والتغذية المتوازنة',
        academicRef: 'My Book of English Year 2 - Sequence 3 / The Food Pyramid'
      },
      {
        id: 'm2_s3_5',
        en: 'Regular physical exercise strengthens your heart, muscles, and bones, and helps you sleep well.',
        nhqra: 'رِيغْيُولَر فِيزِيكَال إِكْسَرْسَايز سْتْرِينغْثِينز يُور هَارت، مَاسِلز، آند بُونز، آند هِيلْپس يُو سْـلِيپ وِيل.',
        ar: 'ممارسة التمارين الرياضية بانتظام تقوي قلبك وعضلاتك وعظامك، وتساعدك على النوم بشكل جيد.',
        ipa: '/ˈreɡjələr ˈfɪzɪkl ˈeksəsaɪz ˈstreŋθənz jɔː hɑːt ˈmʌslz ænd bəʊnz ænd helps juː sliːp wel/',
        context: 'Sport and healthy habits poster — فوائد الرياضة والنشاط البدني',
        academicRef: 'My Book of English Year 2 - Sequence 3 / I Think and Write'
      }
    ]
  },

  // =================== الفصل الثالث (TERM 3) ===================
  {
    id: 'm2am_seq4_travels',
    name: 'Sequence 4: Me and My Travels (أنا وأسفاري والتراث الجزائري)',
    category: 'الفصل الثالث • 2AM',
    icon: '✈️',
    description: 'File Four: Travel Brochure — وسائل النقل، المعالم السياحية الجزائرية، الحرف التقليدية، حالة الطقس، والتخطيط للرحلات',
    academicModule: 'My Book of English – Middle School Year Two (Seq 4) • وزارة التربية الوطنية',
    academicSource: 'الكتاب المدرسي الرسمي للجيل الثالث (2026 – 2027) — الديوان الوطني للمطبوعات المدرسية',
    grammarNotes: 'الزمن الماضي البسيط Simple Past (الأفعال المنتظمة وغير المنتظمة)، زمن المستقبل Future with will / be going to، أسماء الإشارة this/that/these/those، وحروف الجر الخاصة بالحركة والمسافات والاتجاهات.',
    practiceTip: 'تدرب على نطق نهاية الأفعال الماضية المنتظمة -ed بالحالات الثلاث: /t/, /d/, /ɪd/ والأصوات /θ/ و /ð/.',
    stageTag: '2AM',
    targetLevel: 'middle',
    targetYear: '2AM',
    items: [
      {
        id: 'm2_s4_1',
        en: 'Last summer, Mounir and his family travelled to Algiers by coach and visited the Bardo National Museum.',
        nhqra: 'لاَاسْت سَامَر، مُنِير آند هِيز فَامِلِي تـرَاڤِيلْد تُو أَلْجِيرْز بَاي كُوتش آند ڤِيزِيتِد ذَا بَارْدُو نَاشُونَال مْيُوزِيُوم.',
        ar: 'في الصيف الماضي، سافر منير وعائلته إلى الجزائر العاصمة بالحافلة وزاروا المتحف الوطني باردو.',
        ipa: '/lɑːst ˈsʌmər mʊˈnɪər ænd hɪz ˈfæmɪli ˈtrævld tuː ælˈdʒɪəz baɪ kəʊtʃ ænd ˈvɪzɪtɪd ðə ˈbɑːdəʊ ˈnæʃnəl mjuːˈziːəm/',
        context: 'Describing past holidays and monuments — وصف رحلة سابقة والمعالم الوطنية',
        academicRef: 'My Book of English Year 2 - Sequence 4 / I Listen and Do'
      },
      {
        id: 'm2_s4_2',
        en: 'The Berber village of Beni Yenni in Tizi Ouzou is famous for its handcrafted silver jewellery and pottery.',
        nhqra: 'ذَا بِيرْبِير ڤِيلاَاج أُوف بَنِي يَنِّي إِن تِيزِي وِيزُو إِز فِِيمَس فُور إِتس هَانْدكْرَافْتِد سِيلْڤَر جُوولْرِي آند پُوتَرِي.',
        ar: 'تشتهر قرية بني يني الأمازيغية بولاية تيزي وزو بحليها الفضية المصنوعة يدوياً وبالفخار التقليدي.',
        ipa: '/ðə ˈbɜːbər ˈvɪlɪdʒ ɒv ˈbeni ˈjeni ɪn ˈtiːzi ˈuːzuː ɪz ˈfeɪməs fɔːr ɪts ˈhændkrɑːftɪd ˈsɪlvər ˈdʒuːəlri ænd ˈpɒtəri/',
        context: 'Traditional Algerian crafts and heritage — الحرف والصناعات التقليدية والتراث الوطني',
        academicRef: 'My Book of English Year 2 - Sequence 4 / Cultural heritage'
      },
      {
        id: 'm2_s4_3',
        en: 'Next July, we are going to explore the breathtaking landscapes of Djurdjura National Park.',
        nhqra: 'نِيكْسْت جُولاَي، وِي آر غُوئِينغ تُو إِكْسْپـلُور ذَا بْـرِيثْتِيكِينغ لاَنْدْسْكِيپس أُوف جُرْجُرَة نَاشُونَال پَارْك.',
        ar: 'في شهر جويلية القادم، سوف نستكشف المناظر الطبيعية الخلابة للحظيرة الوطنية بجرجرة.',
        ipa: '/nekst dʒuːˈlaɪ wiː ɑːr ˈɡəʊɪŋ tuː ɪkˈsplɔːr ðə ˈbreθteɪkɪŋ ˈlændskeɪps ɒv dʒʊədˈdʒʊərə ˈnæʃnəl pɑːk/',
        context: 'Future plans with be going to — التخطيط المستقبلي للرحلات الاستكشافية',
        academicRef: 'My Book of English Year 2 - Sequence 4 / Planning a trip'
      },
      {
        id: 'm2_s4_4',
        en: 'How far is the ancient Roman city of Timgad from Batna? It is about thirty-five kilometres to the east.',
        nhqra: 'هَاوْ فَار إِز ذِي إِينْشِينت رُومَان سِيتِي أُوف تِيمْغَاد فـرُوم بَاتْنَة؟ إِت إِز أَبَاوْت ثِيرْتِي-فَايڤ كِيلُومِيتِيرز تُو ذِي إِيست.',
        ar: 'كم تبعد مدينة تيمقاد الرومانية الأثرية عن باتنة؟ إنها تبعد حوالي خمسة وثلاثين كيلومتراً إلى الشرق.',
        ipa: '/haʊ fɑːr ɪz ði ˈeɪnʃənt ˈrəʊmən ˈsɪti ɒv tɪmˈɡæd frɒm ˈbætnə ɪt ɪz əˈbaʊt ˌθɜːtiˈfaɪv kɪˈlɒmɪtəz tuː ði iːst/',
        context: 'Distances and directions on a map — المسافات والاتجاهات الجغرافية',
        academicRef: 'My Book of English Year 2 - Sequence 4 / Reading a map'
      },
      {
        id: 'm2_s4_5',
        en: 'In winter, the weather in the northern mountains is snowy and cold, while the Sahara is pleasantly warm and sunny.',
        nhqra: 'إِن وِينْتَر، ذَا وِيذَر إِن ذَا نُورْذِرن مَاوْنْتِنز إِز سْنُووِي آند كُولْد، وَايْل ذَا سَاهَارَا إِز پـلِيزَنتْلِي وَارْم آند سَانِي.',
        ar: 'في فصل الشتاء، يكون الطقس في الجبال الشمالية مثلجاً وبارداً، بينما تكون الصحراء دافئة ومشمسة بشكل لطيف.',
        ipa: '/ɪn ˈwɪntər ðə ˈweðər ɪn ðə ˈnɔːðən ˈmaʊntɪnz ɪz ˈsnəʊi ænd kəʊld waɪl ðə səˈhɑːrə ɪz ˈplezntli wɔːm ænd ˈsʌni/',
        context: 'Weather and seasons in Algeria — الطقس والمناخ وفصول السنة في الجزائر',
        academicRef: 'My Book of English Year 2 - Sequence 4 / Weather & Seasons'
      },
      {
        id: 'm2_s4_6',
        en: 'We consulted the Trilingual Glossary and reviewed irregular verbs before drafting our final travel brochure.',
        nhqra: 'وِي كُونْسَالْتِد ذَا تـرَايْلِينغْـوَال غـلُوسَارِي آند رِيڤْيُود إِيرِيغْيُولَر ڤِيرْبز بِيفُور دْرَافْتِينغ آوَر فَاينَال تـرَاڤِل بْـرُوشُور.',
        ar: 'راجعنا المعجم الثلاثي وقائمة الأفعال الشاذة الأساسية قبل صياغة مطويتنا ودليلنا السياحي الختامي.',
        ipa: '/wiː kənˈsʌltɪd ðə traɪˈlɪŋɡwəl ˈɡlɒsəri ænd rɪˈvjuːd ɪˈreɡjələr vɜːbz bɪˈfɔː ˈdrɑːftɪŋ ˈaʊə ˈfaɪnl ˈtrævl ˈbrəʊʃər/',
        context: 'File Four: Travel Brochure & Appendices — مشروع الدليل السياحي وملحقات الكتاب',
        academicRef: 'My Book of English Year 2 - Appendices & File Four Project'
      }
    ]
  }
];
