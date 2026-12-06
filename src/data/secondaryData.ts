import { Lesson } from '../types';

export const secondaryLessons: Lesson[] = [
  // =========================================================================
  // 3AS مسار الشعبة العلمية (Scientific Stream)
  // =========================================================================
  {
    id: 's3as_sci_astronomy_solar',
    name: 'Astronomy & The Solar System (3AS Scientific)',
    category: 'السداسي الثاني • 3AS شعب علمية • Unit 2: Astronomy',
    icon: '🪐',
    academicModule: 'Official 3AS Syllabus • Unit: Astronomy and the Solar System',
    academicSource: 'Algerian Secondary Curriculum • Scientific & Technical Streams',
    description: 'المصطلحات الفلكية، استكشاف الفضاء، الجاذبية، والكواكب المكتشفة في المنظومة الشمسية',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'science',
    grammarNotes: 'صيغ المبني للمجهول (Passive Voice) والتعبير عن الاحتمال واليقين (Must / May / Might be).',
    items: [
      {
        id: 's3as_sci_as_1',
        en: 'Astronomers and space probes explore celestial bodies to investigate the origins of the universe.',
        nhqra: 'أَسْتْرُونُومَرْز آند سْپِيس پـرُوبز إِكْسْپـلُور سِيلِيسْتْشَل بُودِيز تُو إِنڤِيسْتِيغِيت ذَا أُورِيجِينز',
        ar: 'يستكشف علماء الفلك والمسابير الفضائية الأجرام السماوية للتحقق من أصول الكون.',
        ipa: '/əˈstrɒn.ə.mər ænd speɪs prəʊbz/'
      },
      {
        id: 's3as_sci_as_2',
        en: 'The gravitational pull of the moon dictates oceanic tides on planet Earth.',
        nhqra: 'ذَا غـرَاڤِيتِيشنَال پُول أُوف ذَا مُون دِيكْتِيتس أُوشِيَانِيك تَايْدز أُون پـلَانِيت إِيرث',
        ar: 'تحدد قوة الجاذبية للقمر حركة المد والجزر في المحيطات على كوكب الأرض.',
        ipa: '/ðə ˌɡræv.ɪˈteɪ.ʃən.əl pʊl/'
      },
      {
        id: 's3as_sci_as_3',
        en: 'Light-years measure the vast astronomical distances between galaxies in outer space.',
        nhqra: 'لَايت-يِيرز مِيجَر ذَا ڤَاسْت أَسْتْرُونُومِيكَال دِيسْتَانْسِز بِيـتْوِين غَالَاكْسِيز',
        ar: 'تقيس السنوات الضوئية المسافات الفلكية الهائلة بين المجرات في الفضاء الخارجي.',
        ipa: '/ˈlaɪt.jɪəz ˈmeʒ.ər ðə vɑːst/'
      }
    ]
  },
  {
    id: 's3as_sci_writing_bac_essay',
    name: 'BAC Essay Writing & Methodology (Scientific Stream)',
    category: 'السداسي الثاني • 3AS شعب علمية • منهجية تحرير المقال',
    icon: '✍️',
    academicModule: 'Algerian Baccalaureate Written Production (Part Two - Scientific)',
    academicSource: 'National Examination Board (ONEC) Guidelines for Scientific BAC English Exam',
    description: 'خطوات صياغة فقرة ومقال البكالوريا للشعب العلمية: الفكرة المحورية، الروابط المنطقية، والخاتمة السليمة',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'science',
    grammarNotes: 'روابط التضاد والنتيجة (However, Furthermore, Consequently, In spite of, Whereas).',
    items: [
      {
        id: 's3as_sci_we_1',
        en: 'A well-structured academic essay comprises an engaging introduction, cohesive body paragraphs, and a conclusive summary.',
        nhqra: 'إِ وِيل-سْتْرَاكْتشرْد أَاكَادِيمِيك إِسِي كُومْپـرَايزِز إِن إِنْغِيجِينغ إِنْتْرُودَاكْشن، كُوهِيسِيڤ پَارَاغـرَافس',
        ar: 'يتكون المقال الأكاديمي المحكم من مقدمة مشوقة، وفقرات متماسكة، وخاتمة تلخيصية مقنعة.',
        ipa: '/ə ˌwel ˈstrʌk.tʃəd ˌæk.əˈdem.ɪk ˈes.eɪ/'
      },
      {
        id: 's3as_sci_we_2',
        en: 'Cohesive transition words such as "moreover" and "nonetheless" ensure logical progression of arguments in scientific presentations.',
        nhqra: 'كُوهِيسِيڤ تْرَانْزِيشن وِيردز سَاتش أَز مُورْأُوڤَر آند نَانْذَلِيس إِنْشُور لُوجِيكَال پـرُوغرِيشن',
        ar: 'تضمن الروابط البيانية مثل "علاوة على ذلك" و"مع ذلك" تسلسلاً منطقياً سلساً للأفكار العلمية.',
        ipa: '/kəʊˈhiː.sɪv trænˈzɪʃ.ən wɜːdz/'
      }
    ]
  },
  {
    id: 's3as_sci_bac_exam_prep',
    name: 'Baccalaureate Exam Preparation (Scientific Stream)',
    category: 'السداسي الثاني • 3AS شعب علمية • التحضير للبكالوريا',
    icon: '🎯',
    academicModule: 'Official Algerian Baccalaureate English Syllabus (3AS Science)',
    academicSource: 'Algerian Ministry of National Education - Official BAC Curriculum & New Prospects Textbook',
    description: 'نصوص القراءة العلمية، أسئلة الفهم، وتطوير فقرات التعبير الكتابي لامتحان البكالوريا الجزائري للشعب العلمية',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'science',
    items: [
      {
        id: 's3as_sci_bac_1',
        en: 'Scientific innovations and technology must be governed by stringent ethical standards to protect humanity.',
        nhqra: 'سَايِنْتِيفِيك إِنُوڤِيشَنز آند تِكْنُولُوجِي مَاسْت بِي غَاڤِرْند بَاي سْتْرِينْجِنت إِثِيكَال سْتَانْدَارْدز',
        ar: 'يجب أن تُحكم الابتكارات العلمية والتكنولوجيا بمعايير أخلاقية صارمة لحماية الإنسانية.',
        ipa: '/ˌsaɪənˈtɪf.ɪk ˌɪn.əˈveɪ.ʃənz ænd tekˈnɒl.ə.dʒi/'
      },
      {
        id: 's3as_sci_bac_2',
        en: 'Space probes explore celestial bodies to investigate the origins of the solar system and potential extraterrestrial phenomena.',
        nhqra: 'سْپِيس پـرُوبز إِكْسْپـلُور سِيلِيسْتْشَل بُودِيز تُو إِنڤِيسْتِيغِيت ذَا أُورِيجِينز',
        ar: 'تستكشف المسابير الفضائية الأجرام السماوية للتحقق من أصول النظام الشمسي والظواهر الكونية.',
        ipa: '/speɪs prəʊbz ɪkˈsplɔːr/'
      }
    ]
  },

  // =========================================================================
  // 3AS مسار الشعبة الأدبية ولغات (Literary & Languages Stream)
  // =========================================================================
  {
    id: 's3as_lit_ancient_civilizations',
    name: 'Ancient Civilizations (3AS Literary & Languages)',
    category: 'السداسي الأول • 3AS آداب ولغات • Unit 1: Ancient Civilizations',
    icon: '🏛️',
    academicModule: 'Official 3AS Syllabus • Unit: Ancient Civilizations',
    academicSource: 'Algerian Secondary Curriculum • Arts & Philosophy, Foreign Languages',
    description: 'الحضارات الإنسانية العريقة (بابل، مصر القديمة، نوميديا، واليونان)، التراث، والاندثار',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    grammarNotes: 'الماضي التام (Past Perfect: had + V3) وأدوات الربط الزمنية (after, as soon as, before).',
    items: [
      {
        id: 's3as_lit_ac_1',
        en: 'Ancient Mesopotamian and Egyptian civilizations pioneered written laws and irrigation systems.',
        nhqra: 'إِينْشِينت مِيسُوپُوتِيمْيَان آند إِيجِيبْشن سِيڤِيلَايزِيشنز پَايُونِيرْد رِيتن لُوز',
        ar: 'ابتكرت الحضارات القديمة في بلاد الرافدين ومصر القوانين المكتوبة وأنظمة الري المبكرة.',
        ipa: '/ˈeɪn.ʃənt ˌmes.ə.pəˈteɪ.mi.ən/'
      },
      {
        id: 's3as_lit_ac_2',
        en: 'The Numidian Kingdom of Massinissa played a pivotal role in North African agricultural flourishing.',
        nhqra: 'ذَا نْيُومِيدِيَان كِينغْدُوم أُوف مَاسِينِيسَا پـلِيد إِ پِيڤُوتَل رُول إِن نُورث أَفْرِيكَان أَغـرِيكَالْتشر',
        ar: 'لعبت المملكة النوميدية بقيادة ماسينيسا دوراً محورياً في ازدهار الزراعة والتمدن بشمال إفريقيا.',
        ipa: '/njuːˈmɪd.i.ən ˈkɪŋ.dəm/'
      },
      {
        id: 's3as_lit_ac_3',
        en: 'Environmental degradation and internal conflicts frequently caused the collapse of ancient empires.',
        nhqra: 'إِنڤَايْرُونْمِينتَل دِيغْرَادِيشن آند إِنْتِيرنَال كُونْفـلِيكتس كُوزد ذَا كُولَاپس',
        ar: 'غالباً ما أدى التدهور البيئي والنزاعات الداخلية إلى سقوط الإمبراطوريات العريقة.',
        ipa: '/ɪnˌvaɪ.rənˈmen.təl ˌdeɡ.rəˈdeɪ.ʃən/'
      }
    ]
  },
  {
    id: 's3as_lit_writing_bac_essay',
    name: 'BAC Essay Writing & Methodology (Literary Stream)',
    category: 'السداسي الثاني • 3AS آداب ولغات • منهجية تحرير المقال',
    icon: '✍️',
    academicModule: 'Algerian Baccalaureate Written Production (Part Two - Literary & Languages)',
    academicSource: 'National Examination Board (ONEC) Guidelines for Literary BAC English Exam',
    description: 'خطوات صياغة مقال البكالوريا للشعب الأدبية: التمهيد التاريخي والفلسفي، الروابط الأدبية، والتحليل البلاغي',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    grammarNotes: 'روابط التضاد والنتيجة (However, Furthermore, Consequently, In spite of, Whereas).',
    items: [
      {
        id: 's3as_lit_we_1',
        en: 'A comprehensive literary essay integrates textual evidence, historical context, and critical argumentation.',
        nhqra: 'إِ كُومْبْرِيهِينْسِيڤ لِيتِيرَارِي إِسِي إِنْتِيغْرِيتس تِيكْسْتْشُوال إِيڤِيدِينس، هِيسْتُورِيكَال كُونْتِيكْست',
        ar: 'يدمج المقال الأدبي الشامل بين الشواهد النصية، والسياق التاريخي، والمحاجة النقدية الرصينة.',
        ipa: '/ə ˌkɒm.prɪˈhen.sɪv ˈlɪt.ər.ər.i ˈes.eɪ/'
      },
      {
        id: 's3as_lit_we_2',
        en: 'Philosophical inquiry and rhetorical clarity elevate the caliber of written production in the Baccalaureate examination.',
        nhqra: 'فِيلُوسُوفِيكَال إِنْكْوَايرِي آند رِيتُورِيكَال كـلَارِيتِي إِلِيڤِيت ذَا كَالِيبِر أُوف رِيتن پـرُودَاكْشن',
        ar: 'يرتقي الاستقصاء الفلسفي والوضوح البلاغي بمستوى التعبير الكتابي في امتحان شهادة البكالوريا.',
        ipa: '/ˌfɪl.əˈsɒf.ɪ.kəl ɪnˈkwaɪə.ri/'
      }
    ]
  }
];
