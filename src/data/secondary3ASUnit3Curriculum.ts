import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)
 * الكتاب المدرسي المعتمد: «New Prospects» — وزارة التربية الوطنية / الديوان الوطني للمطبوعات المدرسية ONPS
 * الوحدة الثالثة: Unit 3 — It's a Giant Leap for Mankind
 * الموضوع المحوري: Theme: Astronomy and the Solar System (علم الفلك والمنظومة الشمسية واستكشاف الفضاء)
 * الشعبة: 3AS Science (الشعب العلمية: علوم تجريبية، رياضيات، تقني رياضي، وتسيير واقتصاد)
 * السداسي: السداسي الثاني (Term 2 / Semester 2)
 */

export const SECONDARY_3AS_UNIT3_OFFICIAL_DOC = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)',
  educationalLevel: 'السنة الثالثة ثانوي (3AS) — الشعب العلمية (Science)',
  phase: 'الطور الثانوي • شهادة البكالوريا الرسمية',
  officialTextbook: 'New Prospects (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي New Prospects — السداسي الثاني (Unit 3: It\'s a Giant Leap for Mankind)',
  unitNumber: 3,
  unitTitleEn: 'Unit 3: It\'s a Giant Leap for Mankind',
  unitTitleAr: 'الوحدة الثالثة: خطوة عملاقة للبشرية (علم الفلك والمجموعة الشمسية)',
  theme: 'Astronomy and the Solar System',
  stream: '3AS Science (علوم تجريبية، رياضيات، تقني رياضي، تسيير واقتصاد)',
  term: 'السداسي الثاني (Semester 2 / Term 2)',
  totalCards: 55,
  competencies: [
    'استيعاب وضبط مفاهيم علم الفلك (Astronomy) والمنظومة الشمسية والمجرات الفضائية.',
    'التعرف على تاريخ استكشاف الفضاء الخارجي (Space Exploration) ورحلات الهبوط على سطح القمر ومسبار المريخ.',
    'إدراك الدور الحيوي للأقمار الصناعية (Satellites) والتلسكوبات الفضائية في الاتصالات والملاحة والتنبؤ الجوي.',
    'استيعاب ظاهرة "نظرة الشمول" (Overview Effect) وتأثيرها الإنساني والوجداني على رواد الفضاء.',
    'التحكم في أدوات الربط المركبة والشرطية وصيغ المقارنة والمبني للمجهول لصياغة حجج علمية متماسكة.',
    'تحليل نصوص امتحانات البكالوريا الرسمية (BAC-style Reading Comprehension) حول رحلة أبولو 11 وإنجاز نيل أرمسترونغ.',
    'تفكيك المقولات الفلكية والفلسفية (مثل مقولة Carl Sagan) وكتابة مقالات البكالوريا العلمية حول استكشاف الفضاء (120-150 كلمة).'
  ]
};

export const secondary3ASUnit3Lessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: Focus on Vocabulary — المصطلحات العشرة الأساسية في علم الفلك والفضاء
  // =========================================================================
  {
    id: 's3as_u3_l1_vocabulary_focus',
    name: '01 - Vocabulary Focus: Astronomy & Solar System Terminology',
    category: 'السداسي الثاني • 3AS شعب علمية • Unit 3: Astronomy',
    icon: '🔭',
    description: 'المصطلحات العشرة الجوهرية للوحدة الثالثة من كتاب New Prospects: علم الفلك، الكوكب، المجموعة الشمسية، المدار، المجرة، النجم، التلسكوب، رائد الفضاء، القمر الصناعي، والكون.',
    academicModule: 'Unit 3: It\'s a Giant Leap for Mankind • Vocabulary Focus (10 Terms & Examples)',
    academicSource: 'New Prospects 3AS — Unit 3: Astronomy (Vocabulary Focus)',
    grammarNotes: 'الاشتقاق الاسمي والصفاتي للمصطلحات الفلكية: astronomy / astronomer / astronomical, universe / universal, orbit / orbital.',
    practiceTip: 'احفظ المصطلح مع مثاله النموذجي لتوظيفه مباشرة في أسئلة المرادفات والتعريفات في شهادة البكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u3_v01',
        num: '[V01]',
        en: 'Astronomy is one of the oldest sciences in the world.',
        nhqra: 'أَسْتْرُونُومِي إِز وَان أُوڤ ذِي أُولْدِسْت سَايِنْسِيز إِن ذَا وِيرْلْد',
        ar: 'علم الفلك هو أحد أقدم العلوم الطبيعية في تاريخ البشرية والعالم.',
        ipa: '/əˈstrɒn.ə.mi ɪz wʌn əv ðiː ˈəʊl.dɪst ˈsaɪ.ən.sɪz ɪn ðə wɜːld/',
        context: 'Term: astronomy (علم الفلك) • New Prospects Unit 3 Vocabulary Table'
      },
      {
        id: 's3as_u3_v02',
        num: '[V02]',
        en: 'The Earth is the third planet from the Sun.',
        nhqra: 'ذِي إِيرْث إِز ذَا ثِيرْد پْلَانِيت فْرُوم ذَا سَان',
        ar: 'كوكب الأرض هو الكوكب الثالث بُعداً وترتيباً عن الشمس في مجموعتنا.',
        ipa: '/ðiː ɜːθ ɪz ðə θɜːd ˈplæn.ɪt frɒm ðə sʌn/',
        context: 'Term: planet (كوكب) • New Prospects Unit 3 Vocabulary Table'
      },
      {
        id: 's3as_u3_v03',
        num: '[V03]',
        en: 'Our solar system has eight planets.',
        nhqra: 'آوَر سُولَار سِيسْتِم هَاز إِيت پْلَانِيتْس',
        ar: 'تضم منظومتنا ومجموعتنا الشمسية ثمانية كواكب رئيسية تدور حول الشمس.',
        ipa: '/ˈaʊər ˈsəʊ.lər ˈsɪs.təm hæz eɪt ˈplæn.ɪts/',
        context: 'Term: solar system (المجموعة الشمسية) • New Prospects Unit 3 Vocabulary Table'
      },
      {
        id: 's3as_u3_v04',
        num: '[V04]',
        en: 'The Moon orbits the Earth every 27 days.',
        nhqra: 'ذَا مُون أُورْبِيتْس ذِي إِيرْث إِيڤْرِي تْوِينْتِي سِيڤِن دِيز',
        ar: 'يدور القمر في فلك ومدار حول كوكب الأرض مرة كل 27 يوماً تقريباً.',
        ipa: '/ðə muːn ˈɔː.bɪts ðiː ɜːθ ˈev.ri ˈtwen.ti ˈsev.ən deɪz/',
        context: 'Term: orbit (مدار، يدور في فلك) • New Prospects Unit 3 Vocabulary Table'
      },
      {
        id: 's3as_u3_v05',
        num: '[V05]',
        en: 'The Milky Way is our galaxy.',
        nhqra: 'ذَا مِيلْكِي وِي إِز آوَر غَالَاكْسِي',
        ar: 'مجرة درب التبانة هي المجرة الكونية التي ينتمي إليها نظامنا الشمسي.',
        ipa: '/ðə ˌmɪl.ki ˈweɪ ɪz ˈaʊər ˈɡæl.ək.si/',
        context: 'Term: galaxy (مجرة) • New Prospects Unit 3 Vocabulary Table'
      },
      {
        id: 's3as_u3_v06',
        num: '[V06]',
        en: 'The Sun is the closest star to the Earth.',
        nhqra: 'ذَا سَان إِز ذَا كْلُوسِسْت سْتَار تُو ذِي إِيرْث',
        ar: 'الشمس هي النجم الأقرب مسافةً إلى كوكب الأرض ومصدر الضوء والحرارة.',
        ipa: '/ðə sʌn ɪz ðə ˈkləʊ.sɪst stɑːr tuː ðiː ɜːθ/',
        context: 'Term: star (نجم) • New Prospects Unit 3 Vocabulary Table'
      },
      {
        id: 's3as_u3_v07',
        num: '[V07]',
        en: 'The Hubble telescope has taken amazing pictures of space.',
        nhqra: 'ذَا هَابِل تِيلِيسْكُوپ هَاز تِيكِن أَمِيزِينغ پِيكْتْشُورز أُوڤ سْپِيس',
        ar: 'التقط مرصد وتلسكوب هابل الفضائي صوراً مذهلة وفريدة لأعماق الفضاء السحيق.',
        ipa: '/ðə ˈhʌb.əl ˈtel.ɪ.skəʊp hæz ˈteɪ.kən əˈmeɪ.zɪŋ ˈpɪk.tʃəz əv speɪs/',
        context: 'Term: telescope (تلسكوب، مرصد فلكي) • New Prospects Unit 3 Vocabulary Table'
      },
      {
        id: 's3as_u3_v08',
        num: '[V08]',
        en: 'The astronaut spent six months on the International Space Station.',
        nhqra: 'ذِي أَسْتْرُونَوت سْپِينْت سِيكْس مَانْثْس أُون ذِي إِنْتِرْنِيشُونَال سْپِيس سْتِيشَن',
        ar: 'أمضى رائد الفضاء ستة أشهر كاملة على متن محطة الفضاء الدولية لإجراء البحوث.',
        ipa: '/ðiː ˈæs.trə.nɔːt spent sɪks mʌnθs ɒn ðiː ˌɪn.təˈnæʃ.ən.əl speɪs ˈsteɪ.ʃən/',
        context: 'Term: astronaut (رائد فضاء) • New Prospects Unit 3 Vocabulary Table'
      },
      {
        id: 's3as_u3_v09',
        num: '[V09]',
        en: 'Thousands of satellites orbit the Earth today.',
        nhqra: 'ثَاوْزَانْدز أُوڤ سَاتِلَايتْس أُورْبِيت ذِي إِيرْث تُودِي',
        ar: 'تدور آلاف الأقمار الصناعية حول كوكب الأرض اليوم لأغراض الاتصال والمراقبة.',
        ipa: '/ˈθaʊ.zəndz əv ˈsæt.əl.aɪts ˈɔː.bɪt ðiː ɜːθ təˈdeɪ/',
        context: 'Term: satellite (قمر صناعي) • New Prospects Unit 3 Vocabulary Table'
      },
      {
        id: 's3as_u3_v10',
        num: '[V10]',
        en: 'The universe contains billions of galaxies.',
        nhqra: 'ذَا يُونِيڤِيرْس كُونْتِينْز بِيلْيُونز أُوڤ غَالَاكْسِيز',
        ar: 'يحتوي الكون الفسيح على مليارات المجرات الممتدة في أرجاء الفضاء.',
        ipa: '/ðə ˈjuː.nɪ.vɜːs kənˈteɪnz ˈbɪl.jənz əv ˈɡæl.ək.siz/',
        context: 'Term: universe (كون، الفضاء الشامل) • New Prospects Unit 3 Vocabulary Table'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: Sentence Bank (Types A & B) — الجمل الفلكية التأسيسية والمركبة
  // =========================================================================
  {
    id: 's3as_u3_l2_sentence_bank_types_a_b',
    name: '02 - Sentence Bank (Types A & B): Celestial Bodies, Orbits & Discoveries',
    category: 'السداسي الثاني • 3AS شعب علمية • Unit 3: Astronomy',
    icon: '🪐',
    description: 'بنك الجمل الوزاري الرسمي (الأنماط A و B): الجمل التأسيسية البسيطة والمركبة حول النجوم والكواكب، مدار القمر، الثقوب السوداء، سرعة الضوء، هبوط نيل أرمسترونغ على القمر، ودور الأقمار الصناعية في الاتصالات.',
    academicModule: 'Unit 3: Sentence Bank • Type A (Simple Foundation) & Type B (Compound & Scientific Facts)',
    academicSource: 'New Prospects 3AS — Unit 3: Astronomy (Sentence Bank)',
    grammarNotes: 'الحقائق العلمية بصيغة الحاضر البسيط (Present Simple for Scientific Facts) والجمل الإخبارية السردية (Past Simple).',
    practiceTip: 'احرص على توظيف مصطلحات الأجرام السماوية (celestial bodies, orbit, light-years) في تحرير موضوع البكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u3_s01',
        num: '[S01]',
        en: 'The Sun is a star.',
        nhqra: 'ذَا سَان إِز إِ سْتَار',
        ar: 'الشمس نجم مشتعل ومضيء بذاته في الفضاء.',
        ipa: '/ðə sʌn ɪz ə stɑːr/',
        context: '(Type A) Fundamental Astronomical Fact • Unit 3'
      },
      {
        id: 's3as_u3_s02',
        num: '[S02]',
        en: 'The Earth orbits the Sun.',
        nhqra: 'ذِي إِيرْث أُورْبِيتْس ذَا سَان',
        ar: 'تدور الأرض حول الشمس في مدار إهليلجي محدد.',
        ipa: '/ðiː ɜːθ ˈɔː.bɪts ðə sʌn/',
        context: '(Type A) Planetary Motion Fact • Unit 3'
      },
      {
        id: 's3as_u3_s03',
        num: '[S03]',
        en: 'She is an astronaut.',
        nhqra: 'شِي إِز أَن أَسْتْرُونَوت',
        ar: 'إنها رائدة فضاء مؤهلة للمهمات الكونية.',
        ipa: '/ʃiː ɪz ən ˈæs.trə.nɔːt/',
        context: '(Type A) Professional Identity in Space Science • Unit 3'
      },
      {
        id: 's3as_u3_s04',
        num: '[S04]',
        en: 'Galaxies are huge.',
        nhqra: 'غَالَاكْسِيز آر هْيُوج',
        ar: 'المجرات هائلة الحجم وتضم ملايين النجوم والكواكب.',
        ipa: '/ˈɡæl.ək.siz ɑːr hjuːdʒ/',
        context: '(Type A) Cosmic Scale Statement • Unit 3'
      },
      {
        id: 's3as_u3_s21',
        num: '[S21]',
        en: 'Mars is red.',
        nhqra: 'مَارْز إِز رِيد',
        ar: 'كوكب المريخ يتميز بلونه الأحمر لاحتواء تربته على أكاسيد الحديد.',
        ipa: '/mɑːz ɪz red/',
        context: '(Type A) Planetary Visual Feature • Unit 3'
      },
      {
        id: 's3as_u3_s22',
        num: '[S22]',
        en: 'The sky is dark.',
        nhqra: 'ذَا سْكَاي إِز دَارْك',
        ar: 'السماء في أعماق الفضاء الخارجي مظلمة وحالكة.',
        ipa: '/ðə skaɪ ɪz dɑːk/',
        context: '(Type A) Observational Fact • Unit 3'
      },
      {
        id: 's3as_u3_s23',
        num: '[S23]',
        en: 'Stars are bright.',
        nhqra: 'سْتَارْز آر بْرَايْت',
        ar: 'النجوم ساطعة ومضيئة تشع طاقة حرارية وضوئية.',
        ipa: '/stɑːz ɑːr braɪt/',
        context: '(Type A) Stellar Luminosity Statement • Unit 3'
      },
      {
        id: 's3as_u3_s05',
        num: '[S05]',
        en: 'Astronomy is the science that studies the stars, planets, and the universe.',
        nhqra: 'أَسْتْرُونُومِي إِز ذَا سَايِنْس ذَات سْتَادِيز ذَا سْتَارْز، پْلَانِيتْس، آند ذَا يُونِيڤِيرْس',
        ar: 'علم الفلك هو العلم الذي يختص بدراسة النجوم والكواكب والكون ومكوناته.',
        ipa: '/əˈstrɒn.ə.mi ɪz ðə ˈsaɪ.əns ðæt ˈstʌd.iz ðə stɑːz, ˈplæn.ɪts, ænd ðə ˈjuː.nɪ.vɜːs/',
        context: '(Type B) Definitional Relative Clause Statement (that studies...) • Unit 3'
      },
      {
        id: 's3as_u3_s06',
        num: '[S06]',
        en: 'Telescopes allow scientists to see objects that are millions of light-years away.',
        nhqra: 'تِيلِيسْكُوپس أَلَاو سَايِنْتِيسْتْس تُو سِي أُوبْجِيكْتْس ذَات آر مِيلْيُونز أُوڤ لَايت-يِيرز أَوِي',
        ar: 'تتيح التلسكوبات والمراصد للعلماء رصد أجرام سماوية تبعد ملايين السنوات الضوئية.',
        ipa: '/ˈtel.ɪ.skəʊps əˈlaʊ ˈsaɪən.tɪsts tuː siː ˈɒb.dʒekts ðæt ɑːr ˈmɪl.jənz əv ˈlaɪtˌjɪəz əˈweɪ/',
        context: '(Type B) Scientific Capacity Statement (allow + obj + to inf) • Unit 3'
      },
      {
        id: 's3as_u3_s07',
        num: '[S07]',
        en: 'The Moon is the only natural satellite of the Earth.',
        nhqra: 'ذَا مُون إِز ذِي أُونْلِي نَاتْشُورَال سَاتِلَايت أُوڤ ذِي إِيرْث',
        ar: 'القمر هو التابع والقمر الطبيعي الوحيد لكوكب الأرض.',
        ipa: '/ðə muːn ɪz ðiː ˈəʊn.li ˈnætʃ.ər.əl ˈsæt.əl.aɪt əv ðiː ɜːθ/',
        context: '(Type B) Scientific Classification • Unit 3'
      },
      {
        id: 's3as_u3_s08',
        num: '[S08]',
        en: 'Satellites are used for communication, weather forecasting, and navigation.',
        nhqra: 'سَاتِلَايتْس آر يُوزْد فُور كُومْيُونِيكِيشَن، وِيذَر فُورْكَاسْتِينغ، آند نَاڤِيغِيشَن',
        ar: 'تُستخدم الأقمار الصناعية للاتصالات، والتنبؤ بالأحوال الجوية، وأنظمة الملاحة وتحديد المواقع.',
        ipa: '/ˈsæt.əl.aɪts ɑːr juːzd fɔːr kəˌmjuː.nɪˈkeɪ.ʃən, ˈweð.ər ˈfɔː.kɑː.stɪŋ, ænd ˌnæv.ɪˈɡeɪ.ʃən/',
        context: '(Type B) Passive Voice for Technology Application (are used for + gerund) • Unit 3'
      },
      {
        id: 's3as_u3_s09',
        num: '[S09]',
        en: 'In 1969, Neil Armstrong became the first person to walk on the Moon.',
        nhqra: 'إِن نَايْنْتِين سِيكْسْتِي نَايْن، نِيل أَرْمْسْتْرُونغ بِيكِيم ذَا فِيرْسْت پِيرْسِن تُو وُوك أُون ذَا مُون',
        ar: 'في عام 1969، أصبح نيل أرمسترونغ أول إنسان في التاريخ يمشي على سطح القمر.',
        ipa: '/ɪn ˈnaɪn.tiːn ˈsɪk.sti naɪn, niːl ˈɑːm.strɒŋ bɪˈkeɪm ðə fɜːst ˈpɜː.sən tuː wɔːk ɒn ðə muːn/',
        context: '(Type B) Historical Narrative Sentence in Past Simple • Unit 3'
      },
      {
        id: 's3as_u3_s24',
        num: '[S24]',
        en: 'Jupiter is the largest planet in our solar system.',
        nhqra: 'جُو پِيتَر إِز ذَا لَارْجِسْت پْلَانِيت إِن آوَر سُولَار سِيسْتِم',
        ar: 'كوكب المشتري هو أكبر وأضخم كواكب مجموعتنا الشمسية على الإطلاق.',
        ipa: '/ˈdʒuː.pɪ.tər ɪz ðə ˈlɑː.dʒɪst ˈplæn.ɪt ɪn ˈaʊər ˈsəʊ.lər ˈsɪs.təm/',
        context: '(Type B) Superlative Adjective Form (the largest) • Unit 3'
      },
      {
        id: 's3as_u3_s25',
        num: '[S25]',
        en: 'Light from the Sun takes about eight minutes to reach the Earth.',
        nhqra: 'لَايت فْرُوم ذَا سَان تِيكْس أَبَاوت إِيت مِينِيتْس تُو رِيتش ذِي إِيرْث',
        ar: 'يستغرق الضوء المنبعث من الشمس نحو ثماني دقائق للوصول إلى سطح الأرض.',
        ipa: '/laɪt frɒm ðə sʌn teɪks əˈbaʊt eɪt ˈmɪn.ɪts tuː riːtʃ ðiː ɜːθ/',
        context: '(Type B) Physics and Astronomy Quantitative Fact • Unit 3'
      },
      {
        id: 's3as_u3_s26',
        num: '[S26]',
        en: 'Black holes are some of the most mysterious objects in the universe.',
        nhqra: 'بْلَاك هُولْز آر سَام أُوڤ ذَا مُوسْت مِيسْتِيرِيُوس أُوبْجِيكْتْس إِن ذَا يُونِيڤِيرْس',
        ar: 'تعد الثقوب السوداء من أكثر الظواهر والأجرام غموضاً وإثارة في الكون الفسيح.',
        ipa: '/blæk həʊlz ɑːr sʌm əv ðə məʊst mɪˈstɪə.ri.əs ˈɒb.dʒekts ɪn ðə ˈjuː.nɪ.vɜːs/',
        context: '(Type B) Astrophysics Statement with Superlative Degree • Unit 3'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: Sentence Bank (Type C) — الجمل الفلكية والفلسفية المركبة والمتقدمة
  // =========================================================================
  {
    id: 's3as_u3_l3_sentence_bank_type_c',
    name: '03 - Sentence Bank (Type C): Advanced Cosmic Perspectives & Scientific Vision',
    category: 'السداسي الثاني • 3AS شعب علمية • Unit 3: Astronomy',
    icon: '🌌',
    description: 'بنك الجمل الوزاري الرسمي (النمط C): الجمل المركبة والتحليلية المطولة التي تناقش اتساع الكون، أثر "نظرة الشمول" العاطفية لدى رواد الفضاء، تشجيع الأطفال الجزائريين على ارتياد المراصد الفلكية، والبحث عن حياة خارج كوكب الأرض.',
    academicModule: 'Unit 3: Sentence Bank • Type C (Complex, Conditional & Philosophical Statements)',
    academicSource: 'New Prospects 3AS — Unit 3: Astronomy (Sentence Bank)',
    grammarNotes: 'الروابط المنطقية المركبة: روابط التناقض (Although)، الجمل الزمنية المعقدة (When)، والجمل الشرطية (Second Conditional: If + Past, would + verb).',
    practiceTip: 'هذه الجمل تمدك بأفكار جاهزة ومصطلحات راقية لكتابة التعبير الكتابي (Written Production) في البكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u3_s10',
        num: '[S10]',
        en: 'Although the universe is so vast that it is almost impossible for the human mind to imagine, the discoveries made by astronomers during the last century have completely changed the way we understand our place in space and time.',
        nhqra: 'أُولْذُو ذَا يُونِيڤِيرْس إِز سُو ڤَاسْت ذَات إِت إِز أُولْمُوسْت إِيمْپُوسِيبِل فُور ذَا هْيُومَان مَايْنْد تُو إِيمَاجِين، ذَا دِيسْكَڤَرِيز مِيد بَاي أَسْتْرُونُومَرْز دْيُورِينغ ذَا لَاسْت سِينْتْشُورِي هَاڤ كُومْپْلِيتْلِي تْشِينْجْد ذَا وِي وِي أَنْدِرْسْتَانْد آوَر پْلِيس إِن سْپِيس آند تَايْم',
        ar: 'رغم أن الكون شاسع وفخم إلى درجة يصعب على العقل البشري تصورها، فإن الاكتشافات التي حققها علماء الفلك خلال القرن الماضي غيرت جذرياً فهمنا لمكاننا وموقعنا في الزمان والمكان.',
        ipa: '/ɔːlˈðəʊ ðə ˈjuː.nɪ.vɜːs ɪz səʊ vɑːst ðæt ɪt ɪz ˈɔːl.məʊst ɪmˈpɒs.ə.bəl fɔːr ðə ˈhjuː.mən maɪnd tuː ɪˈmædʒ.ɪn, ðə dɪˈskʌv.ər.iz meɪd baɪ əˈstrɒn.ə.məz/',
        context: '(Type C) Concession Clause with "Although" & Consecutive Clause (so vast that...) • Unit 3'
      },
      {
        id: 's3as_u3_s11',
        num: '[S11]',
        en: 'When astronauts look at the Earth from space, they often describe a unique feeling called the "overview effect": a deep emotional realization that borders, wars, and divisions are meaningless when seen from a tiny blue planet floating alone in the dark.',
        nhqra: 'وِين أَسْتْرُونَوتْس لُوك أَت ذِي إِيرْث فْرُوم سْپِيس، ذِي أُوفِن دِيسْكْرَايْب إِ يُونِيك فِيلِينغ كُولْد ذِي "أُوڤِيرڤْيُو إِيفِيكْت": إِ دِيب إِيمُوشُونَال رِيَالايزِيشَن ذَات بُورْدَرْز، وُورْز، آند دِيڤِيژِنز آر مِينِينغْلِس وِين سِين فْرُوم إِ تَايْنِي بْلُو پْلَانِيت فْلُوتِينغ أَلُون إِن ذَا دَارْك',
        ar: 'حين ينظر رواد الفضاء إلى الأرض من الفضاء الخارجي، يصفون شعوراً فريداً يُدعى "أثر نظرة الشمول": وهو إدراك وجداني عميق بأن الحدود والحروب والانقسامات لا معنى لها حين تُرى من كوكب أزرق ضئيل يسبح وحيداً في عتمة الفضاء.',
        ipa: '/wen ˈæs.trə.nɔːts lʊk æt ðiː ɜːθ frɒm speɪs, ðeɪ ˈɒf.ən dɪˈskraɪb ə juːˈniːk ˈfiː.lɪŋ kɔːld ðiː ˈəʊ.və.vjuː ɪˈfekt/',
        context: '(Type C) Complex Temporal Structure & Philosophical Overview Effect • Unit 3'
      },
      {
        id: 's3as_u3_s12',
        num: '[S12]',
        en: 'The study of astronomy has always been more than just looking at the stars; it has pushed human beings to ask deeper questions about the origin of the universe, the possibility of life on other planets, and the future of our own civilization.',
        nhqra: 'ذَا سْتَادِي أُوڤ أَسْتْرُونُومِي هَاز أُولْوِيز بِين مُور ذَان جَاسْت لُوكِينغ أَت ذَا سْتَارْز؛ إِت هَاز پُوشْد هْيُومَان بِيئِينغز تُو آسْك دِيپَر كْوِيسْتْشَنز أَبَاوت ذِي أُورِيجِين أُوڤ ذَا يُونِيڤِيرْس، ذَا پُوسِيبِيلِيتِي أُوڤ لَايْف أُون أَذَر پْلَانِيتْس، آند ذَا فْيُوتْشَر أُوڤ آوَر أُون سِيڤِيلَايزِيشَن',
        ar: 'لطالما كانت دراسة علم الفلك أكثر من مجرد تأمل النجوم؛ فقد دفعت البشر لطرح أسئلة أعمق حول أصل الكون، وإمكانية وجود حياة على كواكب أخرى، ومستقبل حضارتنا الإنسانية.',
        ipa: '/ðə ˈstʌd.i əv əˈstrɒn.ə.mi hæz ˈɔːl.weɪz biːn mɔːr ðæn dʒʌst ˈlʊk.ɪŋ æt ðə stɑːz; ɪt hæz pʊʃt ˈhjuː.mən ˈbiː.ɪŋz tuː ɑːsk ˈdiː.pər ˈkwes.tʃənz/',
        context: '(Type C) Coordinate Sentences with Semicolon & Philosophical Inquiry • Unit 3'
      },
      {
        id: 's3as_u3_s27',
        num: '[S27]',
        en: 'If every child in Algeria had the chance to visit a real observatory and look through a telescope at the rings of Saturn, our country would probably produce many more passionate scientists in the future.',
        nhqra: 'إِف إِيڤْرِي تْشَايْلْد إِن أَلْجِيرِيَا هَاد ذَا تْشَانْس تُو ڤِيزِيت إِ رِيَال أُوبْزِيرْڤَاتُورِي آند لُوك ثْرُو إِ تِيلِيسْكُوپ أَت ذَا رِينغز أُوڤ سَاتِيرْن، آوَر كَانْتْرِي وُود پْرُوبَابْلِي پْرُودْيُوس مِينِي مُور پَاشُونِيت سَايِنْتِيسْتْس إِن ذَا فْيُوتْشَر',
        ar: 'لو حظي كل طفل في الجزائر بفرصة زيارة مرصد فلكي حقيقي والنظر عبر التلسكوب إلى حلقات زحل المذهلة، لأثمرت بلادنا حتماً علماء فلك وباحثين شغوفين أكثر في المستقبل.',
        ipa: '/ɪf ˈev.ri tʃaɪld ɪn ælˈdʒɪə.ri.ə hæd ðə tʃɑːns tuː ˈvɪz.ɪt ə rɪəl əbˈzɜː.və.tər.i ænd lʊk θruː ə ˈtel.ɪ.skəʊp æt ðə rɪŋz əv ˈsæt.ən, ˈaʊər ˈkʌn.tri wʊd ˈprɒb.ə.bli prəˈdʒuːs/',
        context: '(Type C) Second Conditional (Unreal/Hypothetical Situation for Algerian Scientific Youth) • Unit 3'
      },
      {
        id: 's3as_u3_s28',
        num: '[S28]',
        en: 'The discovery of thousands of planets orbiting other stars, made possible by modern telescopes, has opened the exciting possibility that we may not be alone in the universe.',
        nhqra: 'ذَا دِيسْكَڤَرِي أُوڤ ثَاوْزَانْدز أُوڤ پْلَانِيتْس أُورْبِيتِينغ أَذَر سْتَارْز، مِيد پُوسِيبِل بَاي مُودِرْن تِيلِيسْكُوپس، هَاز أُو پِينْد ذِي إِكْسَايْتِينغ پُوسِيبِيلِيتِي ذَات وِي مِي نُوت بِى أَلُون إِن ذَا يُونِيڤِيرْس',
        ar: 'إن اكتشاف آلاف الكواكب التي تدور حول نجوم أخرى، بفضل التلسكوبات والمراصد المعاصرة، فتح الباب أمام الاحتمال المثير بأننا قد لا نكون وحدنا في هذا الكون الشاسع.',
        ipa: '/ðə dɪˈskʌv.ər.i əv ˈθaʊ.zəndz əv ˈplæn.ɪts ˈɔː.bɪt.ɪŋ ˈʌð.ər stɑːz, meɪd ˈpɒs.ə.bəl baɪ ˈmɒd.ən ˈtel.ɪ.skəʊps, hæz ˈəʊ.pənd ðiː ɪkˈsaɪ.tɪŋ ˌpɒs.əˈbɪl.ə.ti/',
        context: '(Type C) Reduced Relative Clause (made possible by...) with Modal of Possibility (may not be) • Unit 3'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: Sentence Bank (Types D & E) — أسئلة الاستقصاء العلمي والنقاش الصفي
  // =========================================================================
  {
    id: 's3as_u3_l4_sentence_bank_types_d_e',
    name: '04 - Sentence Bank (Types D & E): Scientific Inquiries & Astronomy Debates',
    category: 'السداسي الثاني • 3AS شعب علمية • Unit 3: Astronomy',
    icon: '💬',
    description: 'بنك الجمل الوزاري الرسمي (الأنماط D و E): أسئلة التفكير العلمي التخصصية (Type D) ومواضيع المناقشات الصفية الحجاجية (Type E) حول المقارنة بين الكواكب والنجوم، سياحة الفضاء، إسهامات علماء الفلك العرب، ومحطة الفضاء الدولية.',
    academicModule: 'Unit 3: Sentence Bank • Type D (Scientific Questions) & Type E (Classroom Debates & In-Depth Analyses)',
    academicSource: 'New Prospects 3AS — Unit 3: Astronomy (Sentence Bank)',
    grammarNotes: 'صيغ الاستفهام العلمي وأفعال المناقشة والمقارنة والتحليل (Compare, Analyze, Discuss, Explain).',
    practiceTip: 'تدرب على صياغة إجابات نموذجية لهذه الأسئلة للاستعانة بها في أسئلة فهم النص والتعبير الموجه في امتحان البكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u3_s13',
        num: '[S13]',
        en: 'What is the difference between a planet and a star?',
        nhqra: 'وَات إِز ذَا دِيفْرِينس بِيـتْوِين إِ پْلَانِيت آند إِ سْتَار؟',
        ar: 'ما هو الفرق الجوهري بين الكوكب والنجم (الكواكب أجرام معتمة تعكس الضوء، بينما النجوم أجرام ملتهبة تولد طاقتها ذاتياً)؟',
        ipa: '/wɒt ɪz ðə ˈdɪf.ər.əns bɪˈtwiːn ə ˈplæn.ɪt ænd ə stɑːr?/',
        context: '(Type D) Comparative Astronomical Question • Unit 3'
      },
      {
        id: 's3as_u3_s14',
        num: '[S14]',
        en: 'Why was the Moon landing considered a "giant leap for mankind"?',
        nhqra: 'وَاي وَاز ذَا مُون لَانْدِينغ كُونْسِيدَرْد إِ "جَايَانْت لِيپ فُور مَانْكَايْنْد"؟',
        ar: 'لماذا اعتُبر الهبوط على سطح القمر "خطوة عملاقة للبشرية" (لأنه أثبت قدرة الإنسان على مغادرة كوكبه والوصول لعوالم أخرى)؟',
        ipa: '/waɪ wəz ðə muːn ˈlæn.dɪŋ kənˈsɪd.əd ə ˈdʒaɪ.ənt liːp fɔːr mænˈkaɪnd?/',
        context: '(Type D) Historical Significance Inquiry • Unit 3'
      },
      {
        id: 's3as_u3_s15',
        num: '[S15]',
        en: 'Do you think humans will live on Mars one day? Why?',
        nhqra: 'دُو يُو ثِينْك هْيُومَانز وِيل لِيڤ أُون مَارْز وَان دِي؟ وَاي؟',
        ar: 'هل تعتقد أن البشر سيعيشون على كوكب المريخ يوماً ما؟ وما هي أسبابك العلمية وتوقعاتك؟',
        ipa: '/duː juː θɪŋk ˈhjuː.mənz wɪl lɪv ɒn mɑːz wʌn deɪ? waɪ?/',
        context: '(Type D) Speculative Scientific Question on Martian Colonization • Unit 3'
      },
      {
        id: 's3as_u3_s16',
        num: '[S16]',
        en: 'How do satellites improve our daily life?',
        nhqra: 'هَاو دُو سَاتِلَايتْس إِيمْپْرُوڤ آوَر دِيلِي لَايْف؟',
        ar: 'كيف تسهم الأقمار الصناعية في تحسين وتسهيل حياتنا اليومية (عبر الإنترنت، التوجيه GPS، والبث الفضائي)؟',
        ipa: '/haʊ duː ˈsæt.əl.aɪts ɪmˈpruːv ˈaʊər ˈdeɪ.li laɪf?/',
        context: '(Type D) Technology Impact Question • Unit 3'
      },
      {
        id: 's3as_u3_s17',
        num: '[S17]',
        en: 'What would happen if the Sun disappeared for one second?',
        nhqra: 'وَات وُود هَاپِن إِف ذَا سَان دِيسَاپِيرْد فُور وَان سِيكُوند؟',
        ar: 'ماذا سيحدث لكوكب الأرض والمنظومة الشمسية لو اختفت الشمس لمدة ثانية واحدة (انعدام الجاذبية والظلام الفوري)؟',
        ipa: '/wɒt wʊd ˈhæp.ən ɪf ðə sʌn ˌdɪs.əˈpɪəd fɔːr wʌn ˈsek.ənd?/',
        context: '(Type D) Hypothetical Astrophysics Physics Question • Unit 3'
      },
      {
        id: 's3as_u3_s29',
        num: '[S29]',
        en: 'Name the eight planets of our solar system.',
        nhqra: 'نِيم ذِي إِيت پْلَانِيتْس أُوڤ آوَر سُولَار سِيسْتِم',
        ar: 'اذكر أسماء الكواكب الثمانية في مجموعتنا الشمسية (عطارد، الزهرة، الأرض، المريخ، المشتري، زحل، أورانوس، نبتون).',
        ipa: '/neɪm ðiː eɪt ˈplæn.ɪts əv ˈaʊər ˈsəʊ.lər ˈsɪs.təm/',
        context: '(Type D) Factual Recall of Solar Planets • Unit 3'
      },
      {
        id: 's3as_u3_s30',
        num: '[S30]',
        en: 'Why is the Sun so important for life on Earth?',
        nhqra: 'وَاي إِز ذَا سَان سُو إِيمْپُورْتَانت فُور لَايْف أُون إِيرْث؟',
        ar: 'لماذا تعد الشمس بالغة الأهمية والضرورة لاستمرار الحياة على الأرض (التمثيل الضوئي، دورة المياه، والدفء)؟',
        ipa: '/waɪ ɪz ðə sʌn səʊ ɪmˈpɔː.tənt fɔːr laɪf ɒn ɜːθ?/',
        context: '(Type D) Ecological & Astronomical Necessity • Unit 3'
      },
      {
        id: 's3as_u3_s31',
        num: '[S31]',
        en: 'What is a light-year?',
        nhqra: 'وَات إِز إِ لَايت-يِير؟',
        ar: 'ما هي السنة الضوئية (المسافة التي يقطعها الضوء في الفراغ خلال سنة كاملة، وتبلغ حوالي 9.46 تريليون كيلومتر)؟',
        ipa: '/wɒt ɪz ə ˈlaɪtˌjɪər?/',
        context: '(Type D) Scientific Definition of Astronomical Distance • Unit 3'
      },
      {
        id: 's3as_u3_s32',
        num: '[S32]',
        en: 'Do you think space tourism will become common in the future?',
        nhqra: 'دُو يُو ثِينْك سْپِيس تُورِيزِم وِيل بِيكَام كُومُون إِن ذَا فْيُوتْشَر؟',
        ar: 'هل تعتقد أن سياحة الفضاء ستصبح نشاطاً متاحاً وشائعاً للبشر العاديين في المستقبل؟',
        ipa: '/duː juː θɪŋk speɪs ˈtʊə.rɪ.zəm wɪl bɪˈkʌm ˈkɒm.ən ɪn ðə ˈfjuː.tʃər?/',
        context: '(Type D) Future Commercial Technology Evaluation • Unit 3'
      },
      {
        id: 's3as_u3_s18',
        num: '[S18]',
        en: 'Discuss with your classmate whether we should spend more money on space exploration or on Earth problems.',
        nhqra: 'دِيسْكَاس وِيذ يُور كْلَاسْمِيت وِيذَر وِي شُود سْپِيند مُور مَانِي أُون سْپِيس إِكْسْپْلُورِيشَن أُور أُون إِيرْث پْرُوبْلِمْز',
        ar: 'ناقش مع زميلك ما إذا كان ينبغي إنفاق أموال أكثر على استكشاف الفضاء أو توجيهها لحل مشاكل الأرض كالفقر والأوبئة والتغير المناخي.',
        ipa: '/dɪˈskʌs wɪð jɔːr ˈklɑːs.meɪt ˈweð.ər wiː ʃʊd spend mɔːr ˈmʌn.i ɒn speɪs ˌek.spləˈreɪ.ʃən ɔːr ɒn ɜːθ ˈprɒb.ləmz/',
        context: '(Type E) Resource Allocation Classroom Debate • Unit 3'
      },
      {
        id: 's3as_u3_s19',
        num: '[S19]',
        en: 'Compare the contribution of Arab astronomers with that of modern Western astronomers.',
        nhqra: 'كُومْپِير ذَا كُونْتْرِيبْيُوشَن أُوڤ أَرَاب أَسْتْرُونُومَرْز وِيذ ذَات أُوڤ مُودِرْن وِيسْتِرْن أَسْتْرُونُومَرْز',
        ar: 'قارن بين إسهامات علماء الفلك المسلمين والعرب التاريخية (كالبتاني والصوفي والبيروني) وإنجازات علماء الغرب المعاصرين.',
        ipa: '/kəmˈpeər ðə ˌkɒn.trɪˈbjuː.ʃən əv ˈær.əb əˈstrɒn.ə.məz wɪð ðæt əv ˈmɒd.ən ˈwes.tən əˈstrɒn.ə.məz/',
        context: '(Type E) Historical & Comparative Civilization Analysis • Unit 3'
      },
      {
        id: 's3as_u3_s20',
        num: '[S20]',
        en: 'Explain how the Hubble telescope changed our understanding of the universe.',
        nhqra: 'إِكْسْپْلِين هَاو ذَا هَابِل تِيلِيسْكُوپ تْشِينْجْد آوَر أَنْدِرْسْتَانْدِينغ أُوڤ ذَا يُونِيڤِيرْس',
        ar: 'اشرح كيف أحدث تلسكوب هابل الفضائي ثورة في إدراكنا لعمر الكون وتمدد المجرات والثقوب السوداء.',
        ipa: '/ɪkˈspleɪn haʊ ðə ˈhʌb.əl ˈtel.ɪ.skəʊp tʃeɪndʒd ˈaʊər ˌʌn.dəˈstæn.dɪŋ əv ðə ˈjuː.nɪ.vɜːs/',
        context: '(Type E) Expository Essay Topic on Telescopic Discoveries • Unit 3'
      },
      {
        id: 's3as_u3_s33',
        num: '[S33]',
        en: 'Analyze the scientific importance of the International Space Station.',
        nhqra: 'أَنَالَايز ذَا سَايِنْتِيفِيك إِيمْپُورْتَانس أُوڤ ذِي إِنْتِرْنِيشُونَال سْپِيس سْتِيشَن',
        ar: 'حلّل الأهمية العلمية لمحطة الفضاء الدولية (ISS) كمنصة فريدة للتجارب في بيئة انعدام الجاذبية والتعاون الإنساني المشترك.',
        ipa: '/ˈæn.əl.aɪz ðə ˌsaɪənˈtɪf.ɪk ɪmˈpɔː.təns əv ðiː ˌɪn.təˈnæʃ.ən.əl speɪs ˈsteɪ.ʃən/',
        context: '(Type E) Scientific Exposition Prompt on International Space Research • Unit 3'
      },
      {
        id: 's3as_u3_s34',
        num: '[S34]',
        en: 'Discuss whether private companies should be allowed to own asteroids.',
        nhqra: 'دِيسْكَاس وِيذَر پْرَايڤِيت كَامْپَانِيز شُود بِى أَلَاود تُو أُون أَسْتِيرُويْدز',
        ar: 'ناقش ما إذا كان يجوز قانونياً وأخلاقياً السماح للشركات التجارية الخاصة بامتلاك الكويكبات واستغلال ثرواتها المعدنية.',
        ipa: '/dɪˈskʌs ˈweð.ər ˈpraɪ.vət ˈkʌm.pə.niz ʃʊd biː əˈlaʊd tuː əʊn ˈæs.tər.ɔɪdz/',
        context: '(Type E) Space Law & Commercial Ethics Debate • Unit 3'
      },
      {
        id: 's3as_u3_s35',
        num: '[S35]',
        en: 'Explain why astronomy is often called "the oldest science".',
        nhqra: 'إِكْسْپْلِين وَاي أَسْتْرُونُومِي إِز أُوفِن كُولْد "ذِي أُولْدِسْت سَايِنْس"',
        ar: 'اشرح وعلل لماذا يُطلق على علم الفلك غالباً لقب "أقدم العلوم" لأن الحضارات القديمة اعتمدت على حركة النجوم للزراعة والملاحة والتقاويم.',
        ipa: '/ɪkˈspleɪn waɪ əˈstrɒn.ə.mi ɪz ˈɒf.ən kɔːld "ðiː ˈəʊl.dɪst ˈsaɪ.əns"/',
        context: '(Type E) History of Science Definitional Essay • Unit 3'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: BAC Reading Comprehension — نص رحلة أبولو 11 وأسئلة الفهم (Q1)
  // =========================================================================
  {
    id: 's3as_u3_l5_bac_reading_comprehension',
    name: '05 - BAC Reading Comprehension: Apollo 11 & The Moon Landing (Q1)',
    category: 'السداسي الثاني • 3AS شعب علمية • Unit 3: Astronomy',
    icon: '📝',
    description: 'نموذج نص البكالوريا الرسمي (BAC Reading Comprehension): نص تاريخي وعلمي حول مهمة أبولو 11 التاريخية، مشي نيل أرمسترونغ على سطح القمر، تكاليف الرحلة، والأسئلة الوزارية الأربعة بما فيها فقرة مستقبل ارتياد الفضاء.',
    academicModule: 'Unit 3: BAC-style Questions • Reading Comprehension & Text Evaluation (Q1)',
    academicSource: 'New Prospects 3AS — Unit 3: Astronomy (BAC Assessment Section Q1)',
    grammarNotes: 'منهجية معالجة أسئلة فهم النص في شهادة البكالوريا: تحديد التواريخ، استخراج العبارات المقتبسة، والتلخيص في فقرة منسجمة.',
    practiceTip: 'اقرأ النص بدقة، استخرج الشواهد النصية حرفياً لـ (a, b, c)، وصغ الإجابة الحجاجية لـ (d) في 8 إلى 10 أسطر.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u3_bac_q1_a',
        num: '[BAC Q1(a)]',
        en: 'According to the text, when did Neil Armstrong walk on the Moon? (On July 20th, 1969).',
        nhqra: 'أَكُورْدِينغ تُو ذَا تِيكْسْت، وِين دِيد نِيل أَرْمْسْتْرُونغ وُوك أُون ذَا مُون؟',
        ar: 'وفقاً للنص، متى مشى رائد الفضاء نيل أرمسترونغ على سطح القمر؟ (في العشرين من جويلية عام 1969).',
        ipa: '/əˈkɔː.dɪŋ tuː ðə tekst, wen dɪd niːl ˈɑːm.strɒŋ wɔːk ɒn ðə muːn?/',
        context: 'Reading Comprehension (Fact Retrieval): "On July 20th, 1969, the American astronaut Neil Armstrong became the first human being to walk on the Moon."'
      },
      {
        id: 's3as_u3_bac_q1_b',
        num: '[BAC Q1(b)]',
        en: 'What famous words did Neil Armstrong say as he stepped onto the lunar surface? ("That\'s one small step for man, one giant leap for mankind.")',
        nhqra: 'وَات فِيمُوس وِيرْدز دِيد نِيل أَرْمْسْتْرُونغ سِي أَز هِى سْتِيپْت أُونْتُو ذَا لُونَر سِيرْفِيس؟',
        ar: 'ما هي الكلمات التاريخية الشهيرة التي نطق بها نيل أرمسترونغ فور وطأت قدماه سطح القمر؟ ("إنها خطوة صغيرة لإنسان، ولكنها قفزة عملاقة للبشرية جمعاء").',
        ipa: '/wɒt ˈfeɪ.məs wɜːdz dɪd niːl ˈɑːm.strɒŋ seɪ æz hiː stept ˈɒn.tuː ðə ˈluː.nər ˈsɜː.fɪs?/',
        context: 'Reading Comprehension (Famous Historic Quotation): "That\'s one small step for man, one giant leap for mankind."'
      },
      {
        id: 's3as_u3_bac_q1_c',
        num: '[BAC Q1(c)]',
        en: 'How many years did it take to prepare the Apollo 11 mission? (It took more than ten years of hard work).',
        nhqra: 'هَاو مِينِي يِيرْز دِيد إِت تِيك تُو پْرِيپِير ذِي أَاپُولُو إِيلِيڤِن مِيشن؟',
        ar: 'كم سنة استغرقت الترتيبات والاستعدادات لإنجاز مهمة أبولو 11 بنجاح؟ (استغرقت أكثر من عشر سنوات من العمل الدؤوب والأبحاث الشاقة والتضحيات).',
        ipa: '/haʊ ˈmen.i jɪəz dɪd ɪt teɪk tuː prɪˈpeər ðiː əˈpɒl.əʊ ɪˈlev.ən ˈmɪʃ.ən?/',
        context: 'Reading Comprehension (Duration Analysis): "The Apollo 11 mission was the result of more than ten years of hard work..."'
      },
      {
        id: 's3as_u3_bac_q1_d',
        num: '[BAC Q1(d)]',
        en: 'In a short paragraph (8-10 lines), explain why space exploration is important for the future of humanity.',
        nhqra: 'إِن إِ شُورْت پَارَاغـرَاف، إِكْسْپْلِين وَاي سْپِيس إِكْسْپْلُورِيشَن إِز إِيمْپُورْتَانت فُور ذَا فْيُوتْشَر أُوڤ هْيُومَانِيتِي',
        ar: 'في فقرة وجيزة (8-10 أسطر)، اشرح لماذا يعد استكشاف الفضاء أمراً حيوياً لمستقبل الإنسانية (تطوير تكنولوجيات متقدمة، البحث عن موارد طاقوية بديلة، دراسة التغير المناخي للأرض، وحماية كوكبنا من الكويكبات الخطيرة).',
        ipa: '/ɪn ə ʃɔːt ˈpær.ə.ɡrɑːf, ɪkˈspleɪn waɪ speɪs ˌek.spləˈreɪ.ʃən ɪz ɪmˈpɔː.tənt fɔːr ðə ˈfjuː.tʃər əv hjuːˈmæn.ə.ti/',
        context: 'BAC Written Synthesis Task: Strategic rationale for space exploration (tech spinoffs, planetary defense, clean energy, and future survival).'
      }
    ]
  },

  // =========================================================================
  // الدرس 06: BAC Quotes & Written Production Strategy (Q2 & Q3)
  // =========================================================================
  {
    id: 's3as_u3_l6_bac_quotes_written_production',
    name: '06 - BAC Quotes Analysis & Written Production Strategy (Q2 & Q3)',
    category: 'السداسي الثاني • 3AS شعب علمية • Unit 3: Astronomy',
    icon: '✍️',
    description: 'تحليل مقولة كارل ساغان الشهيرة حول الاكتشافات الكونية (Q2)، واستراتيجية معالجة المواضيع الثلاثة للتعبير الكتابي في البكالوريا (Q3): استمرار ارتياد الفضاء، دور الأقمار الصناعية، وكوكب ترغب في زيارته ولماذا.',
    academicModule: 'Unit 3: BAC-style Questions • Quote Critical Analysis (Q2) & Written Production Topics (Q3)',
    academicSource: 'New Prospects 3AS — Unit 3: Astronomy (BAC Assessment Section Q2 & Q3)',
    grammarNotes: 'منهجية تحرير المقال العلمي للبكالوريا (120-150 كلمة): المقدمة المشوقة، العرض المدعم بالبراهين العلمية، والخاتمة المفتوحة.',
    practiceTip: 'اختر أحد مواضيع التعبير الكتابي وطبق عليه منهجية تحرير مقال البكالوريا الرسمي للشعب العلمية.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u3_bac_q2_a',
        num: '[BAC Q2(a)]',
        en: 'Explain the meaning of the quote: "Somewhere, something incredible is waiting to be known." — Carl Sagan',
        nhqra: 'إِكْسْپْلِين ذَا مِينِينغ أُوڤ ذَا كْوُوت: "سَامْوِير، سَامْثِينغ إِنْكْرِيدِيبِل إِز وِيتِينغ تُو بِى نُون"',
        ar: 'اشرح معنى مقولة الفلكي كارل ساغان: "في مكان ما هناك، ينتظرنا شيء مذهل لكي يُكتشف ويُعرف" (أن الكون مليء بالأسرار والظواهر العظيمة التي تنتظر العقل البشري والفضول العلمي لكشفها).',
        ipa: '/ɪkˈspleɪn ðə ˈmiː.nɪŋ əv ðə kwəʊt: "ˈsʌm.weər, ˈsʌm.θɪŋ ɪnˈkred.ə.bəl ɪz ˈweɪ.tɪŋ tuː biː nəʊn"/',
        context: 'Quote Interpretation: The inexhaustible nature of cosmic wonders and the drive of human scientific curiosity.'
      },
      {
        id: 's3as_u3_bac_q2_b',
        num: '[BAC Q2(b)]',
        en: 'Do you agree with this idea: "Somewhere, something incredible is waiting to be known"? Justify your answer with an example.',
        nhqra: 'دُو يُو أُغْرِي وِيذ ذِيس آيْدِيَا؟ جَاسْتِيفَاي يُور آنْسَر وِيذ أَن إِغْزَامْپِل',
        ar: 'هل توافق على فكرة ساغان؟ علل إجابتك بمثال علمي واقعي (نعم، لأن اكتشاف الماء على المريخ وتلسكوب جيمس ويب يؤكدان أن كل تقدم تكنولوجي يكشف أسراراً لم نكن نتخيلها أبداً).',
        ipa: '/duː juː əˈɡriː wɪð ðɪs aɪˈdɪə? ˈdʒʌs.tɪ.faɪ jɔːr ˈɑːn.sər wɪð ən ɪɡˈzɑːm.pəl/',
        context: 'Critical Justification: Technological leaps (James Webb Space Telescope, exoplanets, gravitational waves) prove Sagan right.'
      },
      {
        id: 's3as_u3_bac_q2_c',
        num: '[BAC Q2(c)]',
        en: 'Write a short essay (10-12 lines) about the importance of astronomy for modern science.',
        nhqra: 'رَايْت إِ شُورْت إِسِي أَبَاوت ذِي إِيمْپُورْتَانس أُوڤ أَسْتْرُونُومِي فُور مُودِرْن سَايِنْس',
        ar: 'اكتب مقالاً قصيراً (10-12 سطراً) حول أهمية علم الفلك للعلوم المعاصرة (اختبار قوانين الفيزياء في ظروف مستحيلة كالثقوب السوداء، ابتكار حساسات التصوير الرقمي، والأنظمة البصرية التي طوّرت الطب والاتصالات).',
        ipa: '/raɪt ə ʃɔːt ˈes.eɪ əˈbaʊt ðɪ ɪmˈpɔː.təns əv əˈstrɒn.ə.mi fɔːr ˈmɒd.ən ˈsaɪ.əns/',
        context: 'Core Scientific Importance: Fundamental physics testing, optics breakthroughs, digital imaging technology, and GPS systems.'
      },
      {
        id: 's3as_u3_bac_q3_a',
        num: '[BAC Q3(a)]',
        en: 'Topic A: Why humans should continue to explore space (120-150 words).',
        nhqra: 'تُوپِيك إِي: وَاي هْيُومَانز شُود كُونْتِينْيُو تُو إِكْسْپْلُور سْپِيس',
        ar: 'الموضوع (أ): لماذا يجب على البشرية مواصلة استكشاف الفضاء الخارجي (120-150 كلمة: مواجهة تحديات انقراض الموارد، تطوير تقنيات طبية وبيئية متقدمة، الإلهام العلمي للشباب، والبحث عن كواكب صالحة للعيش).',
        ipa: '/ˈtɒp.ɪk eɪ: waɪ ˈhjuː.mənz ʃʊd kənˈtɪn.juː tuː ɪkˈsplɔːr speɪs/',
        context: 'BAC Written Production Topic 1: The imperative of space exploration for human knowledge, survival, and technology transfer.'
      },
      {
        id: 's3as_u3_bac_q3_b',
        num: '[BAC Q3(b)]',
        en: 'Topic B: The role of satellites in modern communication (120-150 words).',
        nhqra: 'تُوپِيك بِي: ذَا رُول أُوڤ سَاتِلَايتْس إِن مُودِرْن كُومْيُونِيكِيشَن',
        ar: 'الموضوع (ب): الدور الحيوي للأقمار الصناعية في الاتصالات المعاصرة (120-150 كلمة: ربط القارات عبر الإنترنت، الملاحة الجوية والبحرية بنظام GPS، مراقبة الكوارث الطبيعية والتنبؤ بالطقس في الجزائر والعالم).',
        ipa: '/ˈtɒp.ɪk biː: ðə rəʊl əv ˈsæt.əl.aɪts ɪn ˈmɒd.ən kəˌmjuː.nɪˈkeɪ.ʃən/',
        context: 'BAC Written Production Topic 2: Satellite networks, global digital connection, disaster management, and telecommunications.'
      },
      {
        id: 's3as_u3_bac_q3_c',
        num: '[BAC Q3(c)]',
        en: 'Topic C: A planet you would like to visit and why (120-150 words).',
        nhqra: 'تُوپِيك سِي: إِ پْلَانِيت يُو وُود لَايْك تُو ڤِيزِيت آند وَاي',
        ar: 'الموضوع (ج): كوكب في المجموعة الشمسية تود وتتمنى زيارته موضحاً الأسباب العلمية لاختيارك (120-150 كلمة: وصف الكوكب كالمريخ أو زحل، طبيعة غلافه الجوي، براكينه أو حلقاته الجليدية، وما يمكن للبشر استكشافه هناك).',
        ipa: '/ˈtɒp.ɪk siː: ə ˈplæn.ɪt juː wʊd laɪk tuː ˈvɪz.ɪt ænd waɪ/',
        context: 'BAC Written Production Topic 3: Descriptive & imaginative essay on planetary exploration (Mars or Saturn) with factual science.'
      }
    ]
  }
];

// Dedicated Scientific Stream Unit 3 (3AS Science: Experimental Sciences, Mathematics, Technical Math, Management)
export const secondary3ASUnit3SciLessons: Lesson[] = secondary3ASUnit3Lessons.map((l) => ({
  ...l,
  id: l.id.replace('s3as_', 's3as_sci_'),
  category: l.category ? l.category.replace('3AS بكالوريا', '3AS شعب علمية') : 'السداسي الثاني • 3AS شعب علمية • Unit 3: Astronomy',
  stageTag: '3AS',
  targetLevel: 'secondary' as const,
  targetYear: '3AS',
  targetStream: 'science',
  items: l.items.map((it) => ({
    ...it,
    id: it.id.replace('s3as_', 's3as_sci_')
  }))
}));
