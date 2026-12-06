import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)
 * الشعبة: آداب ولغات (2AS Lettres et Langues) — جزء 1 / السداسي الأول (Semester 1)
 * الوحدة الأولى: Signs of the Time (التنوع وأنماط الحياة)
 * الكتاب المدرسي المعتمد: «Getting Through 2AS» — وزارة التربية الوطنية
 * عدد الجمل: 98 جملة وبطاقة تعليمية رسمية وموسعة
 */

export const SECONDARY_2AS_UNIT1_LETTRES_OFFICIAL_DOC = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)',
  educationalLevel: 'السنة الثانية ثانوي (2AS) — شعبة آداب ولغات (2AS Lettres et Langues)',
  phase: 'الطور الثانوي',
  officialTextbook: 'Getting Through 2AS (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي Getting Through 2AS — جزء 1 (السداسي الأول)',
  unitNumber: 1,
  unitTitleEn: 'Unit 1: Signs of the Time',
  unitTitleAr: 'الوحدة 1: علامات العصر (التنوع وأنماط الحياة)',
  stream: 'آداب ولغات (2AS Lettres et Langues)',
  term: 'السداسي الأول / جزء 1 (Semester 1 / Part 1)',
  totalSentences: 98,
  competencies: [
    'استكشاف أنماط الحياة (lifestyles) والتنوع الثقافي (diversity) والمقارنة بين العادات التقليدية والحياة المعاصرة.',
    'إتقان استخدام شبه المودال (used to / didn\'t use to / Did you use to...?) للتعبير عن العادات السابقة.',
    'التنبؤ بالمستقبل ودرجات الاحتمال باستخدام will و going to والمودال may و might و could.',
    'صيغ المقارنة والتفضيل (comparatives & superlatives) وصيغة المساواة والنفي (not as... as).',
    'استيعاب أفعال الجر المركبة مع look (look after, look for, look forward to, look up, look down on, look back on).',
    'الوعي الصوتي الإملائي (sound-spelling links) ونطق الحروف المتشابهة والكلمات المتجانسة صوتاً (homophones).',
    'أدوات الربط للمقارنة والتناقض (while, whereas, unlike, because, since, as) وإبداء الرأي بلباقة.',
    'التنوع اللغوي في الجزائر وكتابة الرسائل الإلكترونية للأصدقاء بالمراسلة (penfriends) وإعداد الملف التراكمي (portfolio).'
  ]
};

export const secondary2ASUnit1LettresLessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: أنماط الحياة، العائلات الممتدة والتقاليد (Lifestyles & Traditions)
  // الجمل 1 إلى 15 (15 جملة)
  // =========================================================================
  {
    id: 's2as_u1_lettres_l1_lifestyles_traditions',
    name: '01 - Lifestyles, Diversity & Extended Families in Algeria',
    category: 'السداسي الأول • 2AS آداب ولغات • Unit 1: Signs of the Time',
    icon: '🏡',
    description: 'مفهوم نمط الحياة (lifestyle) والتنوع الثقافي، تعايش الأصالة والمعاصرة في الجزائر، العائلة الممتدة وجلب المياه وأزياء المناسبات وعادات القصبة العريقة.',
    academicModule: 'Unit 1: Signs of the Time • Part 1: Lifestyles & Social Evolution (Sentences 1 - 15)',
    academicSource: 'Getting Through 2AS — Unit 1: Signs of the Time (آداب ولغات)',
    grammarNotes: 'التعبير عن العادات الماضية: used to + infinitive، والمقارنة الزمنية بين الماضي والحاضر.',
    practiceTip: 'فرّق بين الحياة الريفية الهادئة في الماضي والحياة الحضرية السريعة اليوم، مع استخدام used to live in extended families.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u1_lt_c01',
        num: '[01]',
        en: 'A lifestyle is the way a person or a group of people lives, works, and spends free time.',
        nhqra: 'إِ لَايْفْسْتَايْل إِز ذَا وِي إِ پِيرْسُون أُور إِ غْرُوڤ أُوف پِيپُول لِيڤز، وِيرْكس، آند سْپِيندز فْرِي تَايْم.',
        ar: 'نمط الحياة هو الطريقة والأسلوب الذي يعيش به شخص أو مجموعة من الناس، ويعملون، ويقضون أوقات فراغهم.',
        ipa: '/ə ˈlaɪfstaɪl ɪz ðə weɪ ə ˈpɜːsn ɔːr ə ɡruːp ɒv ˈpiːpl lɪvz wɜːks ænd spendz friː taɪm/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 1: تعريف نمط الحياة (Definition of Lifestyle)'
      },
      {
        id: 's2as_u1_lt_c02',
        num: '[02]',
        en: 'Algeria is a country where traditional and modern lifestyles coexist side by side.',
        nhqra: 'أَلْجِيرِيَا إِز إِ كَانْتْرِي وِير تْرَادِيشُونَال آند مُودِرْن لَايْفْسْتَايْلز كُوئِغْزِيست سَايْد بَاي سَايْد.',
        ar: 'الجزائر بلد يتعايش فيه نمط الحياة التقليدي والأصيل جنباً إلى جنب مع نمط الحياة العصري الحديث.',
        ipa: '/ælˈdʒɪəriə ɪz ə ˈkʌntri weə trəˈdɪʃənl ænd ˈmɒdən ˈlaɪfstaɪlz ˌkəʊɪɡˈzɪst saɪd baɪ saɪd/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 2: التعايش بين الأصالة والمعاصرة في الجزائر'
      },
      {
        id: 's2as_u1_lt_c03',
        num: '[03]',
        en: 'Diversity means the existence of many different types of things or people in one place.',
        nhqra: 'دَايڤِيرْسِيتِي مِينز ذِي إِغْزِيسْتِينس أُوف مِينِي دِيفِيرِينت طَايپـس أُوف ثِينغز أُور پِيپُول إِن وَان پـلِيس.',
        ar: 'التنوع يعني وجود أنواع وأطياف كثيرة ومتباينة من الأشياء أو الأشخاص في مكان واحد.',
        ipa: '/daɪˈvɜːsəti miːnz ði ɪɡˈzɪstəns ɒv ˈmeni ˈdɪfrənt taɪps ɒv θɪŋz ɔː ˈpiːpl ɪn wʌn pleɪs/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 3: تعريف التنوع الثقافي والمجتمعي (Diversity)'
      },
      {
        id: 's2as_u1_lt_c04',
        num: '[04]',
        en: 'Customs and traditions shape the daily behaviour of every society.',
        nhqra: 'كَاسْتُمز آند تْرَادِيشُونز شِيپ ذَا دِيلِي بِيهِيڤْيُور أُوف إِڤْرِي سُوسَايِتِي.',
        ar: 'تُشكل العادات والتقاليد الموروثة السلوك والممارسات اليومية لكل مجتمع.',
        ipa: '/ˈkʌstəmz ænd trəˈdɪʃənz ʃeɪp ðə ˈdeɪli bɪˈheɪvjə ɒv ˈevri səˈsaɪəti/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 4: دور العادات والتقاليد في تشكيل السلوك'
      },
      {
        id: 's2as_u1_lt_c05',
        num: '[05]',
        en: 'In the past, most Algerian families used to live in extended families under one roof.',
        nhqra: 'إِن ذَا پَاسْت، مُوسْت أَلْجِيرِيَان فَامِيلِيز يُوزْد تُو لِيڤ إِن إِكْسْتِينْدِد فَامِيلِيز أَنْدِر وَان رُوف.',
        ar: 'في الماضي، اعتادت معظم العائلات الجزائرية العيش ضمن أسر ممتدة (كبيرة) تحت سقف واحد.',
        ipa: '/ɪn ðə pɑːst məʊst ælˈdʒɪəriən ˈfæməliz juːzd tuː lɪv ɪn ɪkˈstendɪd ˈfæməliz ˈʌndə wʌn ruːf/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 5: الأسرة الممتدة في المجتمع الجزائري'
      },
      {
        id: 's2as_u1_lt_c06',
        num: '[06]',
        en: 'My grandfather used to fetch water from the well before sunrise every single morning.',
        nhqra: 'مَاي غْرَانْدْفَاذِر يُوزْد تُو فِيتش وُوتَر فْرُوم ذَا وِيل بِيفُور سَانْرَايز إِڤْرِي سِينْغِل مُورْنِينغ.',
        ar: 'اعتاد جدي أن يجلب الماء العذب من البئر قبل شروق الشمس في كل صباح دون استثناء.',
        ipa: '/maɪ ˈɡrændfɑːðə juːzd tuː fetʃ ˈwɔːtə frɒm ðə wel bɪˈfɔː ˈsʌnraɪz ˈevri ˈsɪŋɡl ˈmɔːnɪŋ/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 6: عادات الأجداد اليومية وجلب المياه'
      },
      {
        id: 's2as_u1_lt_c07',
        num: '[07]',
        en: 'People used to wear traditional garments such as the burnous and the karakou on special occasions.',
        nhqra: 'پِيپُول يُوزْد تُو وِير تْرَادِيشُونَال غَارْمِينْتس سَاتْش أَز ذَا بِيـرْنُوس آند ذَا كَارَاكُو أُون سْپِيشَال أُوكِيجَنز.',
        ar: 'اعتاد الناس ارتداء الأزياء التقليدية الأصيلة كالبرنوس والكاراكو في المناسبات الخاصة والأفراح.',
        ipa: '/ˈpiːpl juːzd tuː weə trəˈdɪʃənl ˈɡɑːmənts sʌtʃ æz ðə bɜːˈnuːs ænd ðə ˈkærəkuː ɒn ˈspeʃl əˈkeɪʒnz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 7: الأزياء الجزائرية التقليدية (البرنوس والكاراكو)'
      },
      {
        id: 's2as_u1_lt_c08',
        num: '[08]',
        en: 'Choose the correct answer: In the past, life in the countryside was much slower than today. A) was B) is C) will be D) has been.',
        nhqra: 'تْشُوز ذَا كُورِيكْت أَنْسِر: إِن ذَا پَاسْت، لَايْف إِن ذَا كَانْتْرِيسَايْد وَاز مَاتْش سْـلُوور ذَان تُودِي.',
        ar: 'اختر الإجابة الصحيحة: في الماضي، كانت الحياة في الريف أبطأ بكثير من اليوم. (الإجابة الصحيحة: was).',
        ipa: '/tʃuːz ðə kəˈrekt ˈɑːnsə ɪn ðə pɑːst laɪf ɪn ðə ˈkʌntrisaɪd wɒz mʌtʃ ˈsləʊə ðæn təˈdeɪ/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 8: تمرين قواعد — الماضي البسيط في الحديث عن الماضي'
      },
      {
        id: 's2as_u1_lt_c09',
        num: '[09]',
        en: 'Discuss with your partner how technology has changed family habits over the last fifty years.',
        nhqra: 'دِيسْكَاس وِذ يُور پَارْتْنِر هَاو تِكْنُولُوجِي هَاز تْشِينْدجْد فَامِلِي هَابِيتس أُوڤِر ذَا لَاسْت فِيفْتِي يِيرز.',
        ar: 'ناقش مع زميلك كيف غيّرت التكنولوجيا العادات الأسرية على مدار الخمسين سنة الماضية.',
        ipa: '/dɪˈskʌs wɪð jɔː ˈpɑːtnə haʊ tekˈnɒlədʒi hæz tʃeɪndʒd ˈfæməli ˈhæbɪts ˈəʊvə ðə lɑːst ˈfɪfti jɪəz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 9: نشاط حواري — أثر التكنولوجيا على العادات الأسرية'
      },
      {
        id: 's2as_u1_lt_c10',
        num: '[10]',
        en: 'Urban life today is generally faster and more stressful than rural life in the past.',
        nhqra: 'إِيرْبَان لَايْف تُودِي إِز جِينِرَالِي فَاسْتِر آند مُور سْتْرِيسْفُول ذَان رُورَال لَايْف إِن ذَا پَاسْت.',
        ar: 'تعتبر حياة المدينة اليوم عموماً أسرع وأكثر توتراً وإرهاقاً مقارنة بالحياة الريفية في الماضي.',
        ipa: '/ˈɜːbən laɪf təˈdeɪ ɪz ˈdʒenrəli ˈfɑːstə ænd mɔː ˈstresfl ðæn ˈrʊərəl laɪf ɪn ðə pɑːst/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 10: المقارنة بين الحياة الحضرية والريفية'
      },
      {
        id: 's2as_u1_lt_c11',
        num: '[11]',
        en: 'The Kasbah of Algiers, with its narrow alleys and old houses, reflects a lifestyle that is slowly disappearing.',
        nhqra: 'ذَا قَصْبَة أُوف أَلْجِيرْز، وِذ إِتس نَارُو أَلِيز آند أُولْد هَاوْسِيز، رِيفْـلِيكْتس إِ لَايْفْسْتَايْل ذَات إِز سْـلُولِي دِيسَاپِيرِينغ.',
        ar: 'تعكس قصبة الجزائر العتيقة، بأزقتها الضيقة وبيوتها التاريخية، نمط حياة آخذاً في الاندثار تدريجياً.',
        ipa: '/ðə ˈkæzbə ɒv ælˈdʒɪəz wɪð ɪts ˈnærəʊ ˈæliz ænd əʊld ˈhaʊzɪz rɪˈflekts ə ˈlaɪfstaɪl ðæt ɪz ˈsləʊli ˌdɪsəˈpɪərɪŋ/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 11: قصبة الجزائر وتراث أنماط العيش القديمة'
      },
      {
        id: 's2as_u1_lt_c12',
        num: '[12]',
        en: "Rewrite the sentence using 'used to': In the past, women made bread at home. → Women used to make bread at home.",
        nhqra: 'رِيرَايت ذَا سِينْتِينس يُوزِينغ يُوزْد تُو: إِن ذَا پَاسْت، وِيمِين مِيد بْرِيد أَت هُوم. → وِيمِين يُوزْد تُو مِيك بْرِيد أَت هُوم.',
        ar: 'أعد كتابة الجملة باستخدام used to: قديماً كانت النساء يصنعن الخبز في البيت. → اعتادت النساء صنع الخبز في المنزل.',
        ipa: '/ˌriːˈraɪt ðə ˈsentəns ˈjuːzɪŋ juːzd tuː ɪn ðə pɑːst ˈwɪmɪn meɪd bred æt həʊm ˈwɪmɪn juːzd tuː meɪk bred æt həʊm/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 12: تمرين تحويل الجمل إلى صيغة used to'
      },
      {
        id: 's2as_u1_lt_c13',
        num: '[13]',
        en: 'Entertainment in the past was simple: people used to tell stories and play music in the evenings.',
        nhqra: 'إِنْتِرْتِينْمِينت إِن ذَا پَاسْت وَاز سِيمْپِل: پِيپُول يُوزْد تُو تِيل سْتُورِيز آند پـلِي مْيُوزِيك إِن ذِي إِيڤْنِينغز.',
        ar: 'كانت وسائل الترفيه في الماضي بسيطة: اعتاد الناس سرد الحكايات والقصص وعزف الموسيقى في الأمسيات.',
        ipa: '/ˌentəˈteɪnmənt ɪn ðə pɑːst wɒz ˈsɪmpl ˈpiːpl juːzd tuː tel ˈstɔːriz ænd pleɪ ˈmjuːzɪk ɪn ði ˈiːvnɪŋz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 13: سهرات الترفيه الشعبية وسرد القصص قديماً'
      },
      {
        id: 's2as_u1_lt_c14',
        num: '[14]',
        en: 'Traditional cafes used to be places where men gathered to discuss politics and play dominoes.',
        nhqra: 'تْرَادِيشُونَال كَافِيز يُوزْد تُو بِي پـلِيسِيز وِير مِين غَاذِرْد تُو دِيسْكَاس پُولِيتِيكس آند پـلِي دُومِينُوز.',
        ar: 'اعتادت المقاهي الشعبية التقليدية أن تكون فضاءات يجتمع فيها الرجال لمناقشة السياسة ولعب الدومينو.',
        ipa: '/trəˈdɪʃənl ˈkæfeɪz juːzd tuː biː ˈpleɪsɪz weə men ˈɡæðəd tuː dɪˈskʌs ˈpɒlətɪks ænd pleɪ ˈdɒmɪnəʊz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 14: المقاهي الشعبية وفضاءات التواصل الاجتماعي'
      },
      {
        id: 's2as_u1_lt_c15',
        num: '[15]',
        en: 'Modern families tend to spend their weekends in shopping malls rather than in public gardens.',
        nhqra: 'مُودِرْن فَامِيلِيز تِيند تُو سْپِيند ذِير وِيكْـإِيندز إِن شُو پِينغ مُولز رَاذِر ذَان إِن پَابْـلِيك غَارْدِنز.',
        ar: 'تميل العائلات العصرية إلى قضاء عطلات نهاية الأسبوع في المراكز التجارية الكبرى بدلاً من الحدائق العامة.',
        ipa: '/ˈmɒdən ˈfæməliz tend tuː spend ðeə ˌwiːkˈendz ɪn ˈʃɒpɪŋ mɔːlz ˈrɑːðə ðæn ɪn ˈpʌblɪk ˈɡɑːdnz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 15: تحول عادات الترفيه العائلي في المدن الحديثة'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: العادات الغذائية وقواعد "used to" (Food Habits & Used to Rules)
  // الجمل 16 إلى 25 (10 جمل)
  // =========================================================================
  {
    id: 's2as_u1_lettres_l2_food_habits_used_to_rules',
    name: '02 - Food Habits, Cuisine & Grammar Rules of "Used to"',
    category: 'السداسي الأول • 2AS آداب ولغات • Unit 1: Signs of the Time',
    icon: '🍲',
    description: 'الأطباق الجزائرية وتنوع روافدها (الكسكسي والأكلات السريعة)، وتطبيق القواعد النحوية الدقيقة لشبه المودال used to في الإثبات والنفي والسؤال.',
    academicModule: 'Unit 1: Signs of the Time • Part 2: Culinary Habits & Grammar Focus (Sentences 16 - 25)',
    academicSource: 'Getting Through 2AS — Unit 1: Signs of the Time (آداب ولغات)',
    grammarNotes: 'used to + infinitive | النفي: didn\'t use to | السؤال: Did + subject + use to + infinitive?',
    practiceTip: 'احذر من تكرار to (لا تقل used to to play)، واعلم أن الفعل بعد didn\'t use to يعود لأصله المجرد بدون حرف d.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u1_lt_c16',
        num: '[16]',
        en: 'Correct the mistake: My parents use to visit their relatives every Friday. → used to visit.',
        nhqra: 'كُورِيكْت ذَا مِيسْتِيك: مَاي پِيرِينْتس يُوز تُو ڤِيزِيت ذِير رِيلَاتِيڤز إِڤْرِي فْرَايْدِي. → يُوزْد تُو ڤِيزِيت.',
        ar: 'صحح الخطأ: My parents use to visit... تصبح: used to visit (بإضافة d لصيغة الماضي).',
        ipa: '/kəˈrekt ðə mɪˈsteɪk maɪ ˈpeərənts juːz tuː ˈvɪzɪt ðeə ˈrelətɪvz ˈevri ˈfraɪdeɪ juːzd tuː ˈvɪzɪt/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 16: تصحيح الأخطاء الشائعة في كتابة used to'
      },
      {
        id: 's2as_u1_lt_c17',
        num: '[17]',
        en: 'What differences can you notice between the clothes people wore in the past and the clothes they wear today?',
        nhqra: 'وَات دِيفِيرِينسِيز كَان يُو نُوتِيس بِيـتْوِين ذَا كْـلُوذز پِيپُول وُور إِن ذَا پَاسْت آند ذَا كْـلُوذز ذِي وِير تُودِي؟',
        ar: 'ما هي الفروق الجوهرية التي يمكنك ملاحظتها بين ملابس الناس في الماضي والملابس التي يرتدونها اليوم؟',
        ipa: '/wɒt ˈdɪfrənsɪz kæn juː ˈnəʊtɪs bɪˈtwiːn ðə kləʊðz ˈpiːpl wɔːr ɪn ðə pɑːst ænd ðə kləʊðz ðeɪ weə təˈdeɪ/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 17: مقارنة تطور الأزياء واللباس بين الأجيال'
      },
      {
        id: 's2as_u1_lt_c18',
        num: '[18]',
        en: 'Which sentence is correct? A) He used to plays football. B) He used to play football. C) He use to playing football. D) He using to play football.',
        nhqra: 'وِيتش سِينْتِينس إِز كُورِيكْت؟ B) هِي يُوزْد تُو پـلِي فُوتْبُول.',
        ar: 'أي الجمل الآتية صحيحة نحوياً؟ الإجابة الصحيحة هي (B): He used to play football (فعل مجرد بعد used to).',
        ipa: '/wɪtʃ ˈsentəns ɪz kəˈrekt hiː juːzd tuː pleɪ ˈfʊtbɔːl/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 18: اختيار الصيغة النحوية الصحيحة مع الفعل المجرد'
      },
      {
        id: 's2as_u1_lt_c19',
        num: '[19]',
        en: 'Algerian cuisine is a mixture of Amazigh, Arab, Ottoman, and French influences.',
        nhqra: 'أَلْجِيرِيَان كْوِيزِين إِز إِ مِيكْسْتْشُر أُوف أَمَازِيغ، أَرَاب، أُوتُومَان، آند فْرِينْتش إِنْفْـلُوئِينسِيز.',
        ar: 'المطبخ الجزائري مزيج ثري من التأثيرات والروافد الأمازيغية، والعربية، والعثمانية، والفرنسية.',
        ipa: '/ælˈdʒɪəriən kwɪˈziːn ɪz ə ˈmɪkstʃər ɒv ˌæməˈzɪər ˈærəb ˈɒtəmən ænd frentʃ ˈɪnfluənsɪz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 19: الروافد التاريخية والثقافية للمطبخ الجزائري'
      },
      {
        id: 's2as_u1_lt_c20',
        num: '[20]',
        en: 'Couscous is considered the national dish, and families usually eat it together on Fridays.',
        nhqra: 'كُوسْكُوس إِز كُونْسِيدَرْد ذَا نَاشُونَال دِيش، آند فَامِيلِيز يُوجُوالِي إِيت إِت تُوغِيذِر أُون فْرَايْدِيز.',
        ar: 'يُعتبر الكسكسي الطبق الوطني الأول، وتعتاد العائلات على تناوله مجتمعة في أيام الجمعة المباركة.',
        ipa: '/ˈkʊskʊs ɪz kənˈsɪdəd ðə ˈnæʃnəl dɪʃ ænd ˈfæməliz ˈjuːʒuəli iːt ɪt təˈɡeðər ɒn ˈfraɪdeɪz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 20: الكسكسي الجزائري والتقاليد العائلية يوم الجمعة'
      },
      {
        id: 's2as_u1_lt_c21',
        num: '[21]',
        en: 'Food habits have changed: fast food has become popular among teenagers in big cities.',
        nhqra: 'فُود هَابِيتس هَاڤ تْشِينْدجْد: فَاسْت فُود هَاز بِيكَام پُو پـيُولَار أَمُونغ تِينِيجِيرز إِن بِيع سِيتِيز.',
        ar: 'تغيرت العادات الغذائية كثيراً: فقد أصبحت الوجبات السريعة شائعة جداً بين المراهقين في المدن الكبرى.',
        ipa: '/fuːd ˈhæbɪts hæv tʃeɪndʒd fɑːst fuːd hæz bɪˈkʌm ˈpɒpjələr əˈmʌŋ ˈtiːneɪdʒəz ɪn bɪɡ ˈsɪtiz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 21: تحول النمط الغذائي وانتشار الوجبات السريعة'
      },
      {
        id: 's2as_u1_lt_c22',
        num: '[22]',
        en: "When we talk about past habits that no longer exist, we use the semi-modal 'used to'.",
        nhqra: 'وِين وِي تُوك أَبَاوْت پَاسْت هَابِيتس ذَات نُو لُونْغِر إِغْزِيست، وِي يُوز ذَا سِيمِي مُودَال يُوزْد تُو.',
        ar: 'حين نتحدث عن عادات وممارسات ماضية لم تعد قائمة في الحاضر، نستخدم شبه المودال "used to".',
        ipa: '/wen wiː tɔːk əˈbaʊt pɑːst ˈhæbɪts ðæt nəʊ ˈlɒŋɡər ɪɡˈzɪst wiː juːz ðə ˈsemi ˈməʊdl juːzd tuː/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 22: القاعدة الوظيفية لاستخدام used to'
      },
      {
        id: 's2as_u1_lt_c23',
        num: '[23]',
        en: "Note that 'used to' is followed by the base form of the verb, without 'to' before it twice.",
        nhqra: 'نُوت ذَات يُوزْد تُو إِز فُولُود بَاي ذَا بِيْس فُورْم أُوف ذَا ڤِيرْب، وِذَاوْت تُو بِيفُور إِت تْوَايس.',
        ar: 'لاحظ أن "used to" يتبعها الفعل في صيغته الأساسية المجردة (base form)، دون تكرار حرف to.',
        ipa: '/nəʊt ðæt juːzd tuː ɪz ˈfɒləʊd baɪ ðə beɪs fɔːm ɒv ðə vɜːb wɪˈðaʊt tuː bɪˈfɔːr ɪt twaɪs/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 23: ملاحظة تجنب تكرار to بعد used to'
      },
      {
        id: 's2as_u1_lt_c24',
        num: '[24]',
        en: "The negative form of 'used to' is 'didn't use to' in modern spoken English.",
        nhqra: 'ذَا نِيغَاتِيڤ فُورْم أُوف يُوزْد تُو إِز دِيدْنْت يُوز تُو إِن مُودِرْن سْپُو كِن إِنْغْـلِيش.',
        ar: 'صيغة النفي لـ "used to" هي "didn\'t use to" (بدون d بعد use) في اللغة الإنجليزية المعاصرة.',
        ipa: '/ðə ˈneɡətɪv fɔːm ɒv juːzd tuː ɪz ˈdɪdnt juːz tuː ɪn ˈmɒdən ˈspəʊkən ˈɪŋɡlɪʃ/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 24: صيغة النفي الصحيحة didn\'t use to'
      },
      {
        id: 's2as_u1_lt_c25',
        num: '[25]',
        en: 'Did people use to travel long distances by camel in the Sahara? Yes, they did.',
        nhqra: 'دِيد پِيپُول يُوز تُو تْرَاڤِل لُونغ دِيسْتَانْسِيز بَاي كَامِل إِن ذَا سَاهَارَا؟ يَس، ذِي دِيد.',
        ar: 'هل اعتاد الناس قديماً السفر لمسافات طويلة على ظهور الجمال في الصحراء الكبرى؟ نعم، اعتادوا ذلك.',
        ipa: '/dɪd ˈpiːpl juːz tuː ˈtrævl lɒŋ ˈdɪstənsɪz baɪ ˈkæml ɪn ðə səˈhɑːrə jes ðeɪ dɪd/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 25: صياغة السؤال مع Did... use to...?'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: التنبؤ بالمستقبل، المودالز والمقارنة (Future Predictions & Comparisons)
  // الجمل 26 إلى 39 (14 جملة)
  // =========================================================================
  {
    id: 's2as_u1_lettres_l3_predictions_modals_comparatives',
    name: '03 - Future Predictions, Probability Modals & Comparative Structures',
    category: 'السداسي الأول • 2AS آداب ولغات • Unit 1: Signs of the Time',
    icon: '🔮',
    description: 'التنبؤ بالمستقبل وأنماط الحياة القادمة (العمل عن بعد، الذكاء الاصطناعي والروبوتات)، والتعبير عن درجات الاحتمال (will, going to, may, might, could)، مع صيغ المقارنة والتفضيل.',
    academicModule: 'Unit 1: Signs of the Time • Part 3: Future Lifestyles & Degree of Certainty (Sentences 26 - 39)',
    academicSource: 'Getting Through 2AS — Unit 1: Signs of the Time (آداب ولغات)',
    grammarNotes: 'Going to لوجود دليل حاضر، may لإمكانية مرجحة، might و could لاحتمال أقل يقيناً، وصيغة not as... as للمقارنة السلبية.',
    practiceTip: 'وظف صيغة المقارنة: Life in the city is more expensive than life in the countryside، وتوقع المستقبل بـ may و might.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u1_lt_c26',
        num: '[26]',
        en: "To predict the future, English speakers often use 'will', 'going to', or the modal 'may'.",
        nhqra: 'تُو پـرِيدِيكْت ذَا فْيُوتْشُور، إِنْغْـلِيش سْپِيكِيرز أُوفِين يُوز وِيل، غُوِينغ تُو، أُور ذَا مُودَال مِي.',
        ar: 'للتنبؤ بالمستقبل، يستخدم متحدثو الإنجليزية عادةً الصيغ: "will" أو "going to" أو المودال "may".',
        ipa: '/tuː prɪˈdɪkt ðə ˈfjuːtʃə ˈɪŋɡlɪʃ ˈspiːkəz ˈɒfn juːz wɪl ˈɡəʊɪŋ tuː ɔː ðə ˈməʊdl meɪ/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 26: أدوات التنبؤ بالمستقبل في اللغة الإنجليزية'
      },
      {
        id: 's2as_u1_lt_c27',
        num: '[27]',
        en: "We use 'going to' when we have evidence in the present that something will happen.",
        nhqra: 'وِي يُوز غُوِينغ تُو وِين وِي هَاڤ إِيڤِيدِينس إِن ذَا پـرِيزِينت ذَات سَامْثِينغ وِيل هَاپِين.',
        ar: 'نستخدم "going to" عندما نمتلك دليلاً وقرينة واضحة في الحاضر تشير إلى قرب حدوث شيء ما.',
        ipa: '/wiː juːz ˈɡəʊɪŋ tuː wen wiː hæv ˈevɪdəns ɪn ðə ˈpreznt ðæt ˈsʌmθɪŋ wɪl ˈhæpən/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 27: قاعدة استخدام going to مع الأدلة الحاضرة'
      },
      {
        id: 's2as_u1_lt_c28',
        num: '[28]',
        en: 'It may rain tomorrow because the sky is full of dark clouds.',
        nhqra: 'إِت مِي رِين تُومُورُو بِيكُوز ذَا سْكَاي إِز فُول أُوف دَارْك كْـلَاوْدز.',
        ar: 'قد تمطر غداً لأن السماء ملبدة بالغيوم الداكنة (احتمال ممكن).',
        ipa: '/ɪt meɪ reɪn təˈmɒrəʊ bɪˈkɒz ðə skaɪ ɪz fʊl ɒv dɑːk klaʊdz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 28: استخدام may للتعبير عن الاحتمال القائم'
      },
      {
        id: 's2as_u1_lt_c29',
        num: '[29]',
        en: "Might and could express future possibilities that are less certain than 'may'.",
        nhqra: 'مَايْت آند كُود إِكْسْپـرِيس فْيُوتْشُور پُوسِيبِيلِيتِيز ذَات آر لِيس سِيرْتِين ذَان مِي.',
        ar: 'يعبر الفعلان "might" و "could" عن احتمالات مستقبلية أقل تأكيداً ويقيناً من "may".',
        ipa: '/maɪt ænd kʊd ɪkˈspres ˈfjuːtʃə ˌpɒsəˈbɪlətiz ðæt ɑː les ˈsɜːtn ðæn meɪ/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 29: درجات اليقين والاحتمال مع might و could'
      },
      {
        id: 's2as_u1_lt_c30',
        num: '[30]',
        en: 'Predict how lifestyles will change in the next twenty years and justify your answers.',
        nhqra: 'پـرِيدِيكْت هَاو لَايْفْسْتَايْلز وِيل تْشِينْدج إِن ذَا نِيكْست تْوِينْتِي يِيرز آند جَاسْتِيفَاي يُور أَنْسِيرز.',
        ar: 'تنبأ كيف ستتغير أنماط الحياة خلال العشرين سنة القادمة وعلل إجاباتك بالحجج المنطقية.',
        ipa: '/prɪˈdɪkt haʊ ˈlaɪfstaɪlz wɪl tʃeɪndʒ ɪn ðə nekst ˈtwenti jɪəz ænd ˈdʒʌstɪfaɪ jɔːr ˈɑːnsəz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 30: مهمة كتابية — التنبؤ بتغير أنماط العيش'
      },
      {
        id: 's2as_u1_lt_c31',
        num: '[31]',
        en: 'People will probably work from home more often in the future thanks to the Internet.',
        nhqra: 'پِيپُول وِيل پـرُوبَابْلِي وِيرْك فْرُوم هُوم مُور أُوفِين إِن ذَا فْيُوتْشُور ثَانْكس تُو ذِي إِنْتِرْنِيت.',
        ar: 'من المرجح جداً أن يعمل الناس من منازلهم بوتيرة أكبر في المستقبل بفضل شبكة الإنترنت.',
        ipa: '/ˈpiːpl wɪl ˈprɒbəbli wɜːk frɒm həʊm mɔːr ˈɒfn ɪn ðə ˈfjuːtʃə θæŋks tuː ði ˈɪntənet/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 31: العمل عن بعد وأنماط الوظائف المستقبلية'
      },
      {
        id: 's2as_u1_lt_c32',
        num: '[32]',
        en: 'Robots might do most housework, but human relationships will remain essential.',
        nhqra: 'رُوبُوتس مَايْت دُو مُوسْت هَاوْسْوِيرْك، بَات هْيُومَان رِيلِيشَنشِيپـس وِيل رِيمِين إِسِينْشَال.',
        ar: 'قد تؤدي الروبوتات معظم الأعمال المنزلية، لكن العلاقات الإنسانية ستظل ركيزة جوهرية لا غنى عنها.',
        ipa: '/ˈrəʊbɒts maɪt duː məʊst ˈhaʊswɜːk bʌt ˈhjuːmən rɪˈleɪʃnʃɪps wɪl rɪˈmeɪn ɪˈsenʃl/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 32: الروبوتات والذكاء الاصطناعي مقابل العلاقات البشرية'
      },
      {
        id: 's2as_u1_lt_c33',
        num: '[33]',
        en: "Transform into the future with 'may': Technology changes education. → Technology may change education.",
        nhqra: 'تْرَانْسْفُورْم إِنْتُو ذَا فْيُوتْشُور وِذ مِي: تِكْنُولُوجِي تْشِينْدجِز إِيجُوكِيشَن. → تِكْنُولُوجِي مِي تْشِينْدج إِيجُوكِيشَن.',
        ar: 'حوّل الجملة للمستقبل الاحتمالي باستخدام may: "تغير التكنولوجيا التعليم" → "قد تغير التكنولوجيا مجرى التعليم".',
        ipa: '/trænsˈfɔːm ˈɪntuː ðə ˈfjuːtʃə wɪð meɪ tekˈnɒlədʒi tʃeɪndʒɪz ˌedʒuˈkeɪʃn tekˈnɒlədʒi meɪ tʃeɪndʒ ˌedʒuˈkeɪʃn/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 33: تحويل الجمل للمستقبل الاحتمالي مع may'
      },
      {
        id: 's2as_u1_lt_c34',
        num: '[34]',
        en: 'Compare using comparative or superlative forms: fast / faster / the fastest.',
        nhqra: 'كُومْپِير يُوزِينغ كُومْپَارَاتِيڤ أُور سُو پِيرْلَاتِيڤ فُورْمز: فَاسْت / فَاسْتِر / ذَا فَاسْتِيست.',
        ar: 'قارن باستخدام صيغ المقارنة والتفضيل: سريع (fast) / أسرع من (faster) / الأسرع على الإطلاق (the fastest).',
        ipa: '/kəmˈpeə ˈjuːzɪŋ kəmˈpærətɪv ɔː suːˈpɜːlətɪv fɔːmz fɑːst ˈfɑːstə ðə ˈfɑːstɪst/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 34: درجات المقارنة في الصفات القصيرة'
      },
      {
        id: 's2as_u1_lt_c35',
        num: '[35]',
        en: 'Life in the city is more expensive than life in the countryside.',
        nhqra: 'لَايْف إِن ذَا سِيتِي إِز مُور إِكْسْپِينْسِيڤ ذَان لَايْف إِن ذَا كَانْتْرِيسَايْد.',
        ar: 'تكاليف المعيشة والحياة في المدينة أكثر غلاءً من الحياة في الريف.',
        ipa: '/laɪf ɪn ðə ˈsɪti ɪz mɔːr ɪkˈspensɪv ðæn laɪf ɪn ðə ˈkʌntrisaɪd/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 35: المقارنة مع الصفات الطويلة (more expensive than)'
      },
      {
        id: 's2as_u1_lt_c36',
        num: '[36]',
        en: 'The mobile phone is one of the most important inventions of the twentieth century.',
        nhqra: 'ذَا مُوبَايْل فُون إِز وَان أُوف ذَا مُوسْت إِيمْپُورْتَانت إِنْڤِينْشَنز أُوف ذَا تْوِينْتِيِيث سِينْتْشُرِي.',
        ar: 'يُعد الهاتف المحمول أحد أهم وأبرز الاختراعات التكنولوجية في القرن العشرين.',
        ipa: '/ðə ˈməʊbaɪl fəʊn ɪz wʌn ɒv ðə məʊst ɪmˈpɔːtnt ɪnˈvenʃnz ɒv ðə ˈtwentiəθ ˈsentʃəri/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 36: صيغة التفضيل العليا (the most important)'
      },
      {
        id: 's2as_u1_lt_c37',
        num: '[37]',
        en: 'Not as...as is used to show that two things are not equal in quality.',
        nhqra: 'نُوت أَز... أَز إِز يُوزْد تُو شُو ذَات تُو ثِينغز آر نُوت إِيكْوَال إِن كْوَالِيتِي.',
        ar: 'تُستخدم الصيغة "not as... as" للدلالة على أن شيئين غير متساويين في صفة معينة أو جودة ما.',
        ipa: '/nɒt æz æz ɪz juːzd tuː ʃəʊ ðæt tuː θɪŋz ɑː nɒt ˈiːkwəl ɪn ˈkwɒləti/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 37: قاعدة نفي المساواة مع not as... as'
      },
      {
        id: 's2as_u1_lt_c38',
        num: '[38]',
        en: 'Village life is not as stressful as city life in most countries.',
        nhqra: 'ڤِيلِيدج لَايْف إِز نُوت أَز سْتْرِيسْفُول أَز سِيتِي لَايْف إِن مُوسْت كَانْتْرِيز.',
        ar: 'حياة القرية ليست بنفس مستوى التوتر والضغط العصبي الموجود في حياة المدينة في معظم البلدان.',
        ipa: '/ˈvɪlɪdʒ laɪf ɪz nɒt æz ˈstresfl æz ˈsɪti laɪf ɪn məʊst ˈkʌntriz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 38: تطبيق عملي على not as stressful as'
      },
      {
        id: 's2as_u1_lt_c39',
        num: '[39]',
        en: 'Complete: Travelling by plane is more comfortable than travelling by bus.',
        nhqra: 'كُومْپـلِيت: تْرَاڤِلِينغ بَاي پـلِين إِز مُور كَامْفُورْتَابِل ذَان تْرَاڤِلِينغ بَاي بَاس.',
        ar: 'أكمل الجملة: السفر بالطائرة أكثر راحة (more comfortable than) من السفر بالحافلة.',
        ipa: '/kəmˈpliːt ˈtrævlɪŋ baɪ pleɪn ɪz mɔː ˈkʌmftəbl ðæn ˈtrævlɪŋ baɪ bʌs/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 39: تمرين إكمال مقارنة وسائل النقل'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: التراث، حرف القصبة وأفعال الجر مع "Look" (Heritage & Phrasal Verbs)
  // الجمل 40 إلى 47 (8 جمل)
  // =========================================================================
  {
    id: 's2as_u1_lettres_l4_heritage_crafts_phrasal_look',
    name: '04 - Algerian Heritage, Casbah Crafts & Phrasal Verbs with "Look"',
    category: 'السداسي الأول • 2AS آداب ولغات • Unit 1: Signs of the Time',
    icon: '🏺',
    description: 'التراث الجزائري (المعالم، الحرف اليدوية، الموسيقى، النحاسيات والتطريز في قصبة الجزائر)، وأفعال الجر المركبة مع الفعل look ومعانيها المتعددة.',
    academicModule: 'Unit 1: Signs of the Time • Part 4: Cultural Heritage & Phrasal Verbs (Sentences 40 - 47)',
    academicSource: 'Getting Through 2AS — Unit 1: Signs of the Time (آداب ولغات)',
    grammarNotes: 'Phrasal verbs with look: look after (يعتني بـ), look for (يبحث عن), look forward to (يتطلع إلى), look up (يبحث في معجم), look down on (يحتقر/يستصغر), look back on (يسترجع الذكريات).',
    practiceTip: 'وظف phrasal verbs في جمل حقيقية، مثل: look up a word in a dictionary, look after younger siblings.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u1_lt_c40',
        num: '[40]',
        en: 'Heritage includes monuments, crafts, music, and traditions inherited from previous generations.',
        nhqra: 'هِيرِيتِيدْج إِنْكْـلُودز مُونْيُومِينْتس، كْرَافْتس، مْيُوزِيك، آند تْرَادِيشُونز إِنْهِيرِيتِد فْرُوم پـرِيڤِيُوس جِينِيرِيشَنز.',
        ar: 'يشمل التراث المعالم الأثرية، والحرف التقليدية، والموسيقى، والعادات الموروثة عن الأجيال السابقة.',
        ipa: '/ˈherɪtɪdʒ ɪnˈkluːdz ˈmɒnjumənts krɑːfts ˈmjuːzɪk ænd trəˈdɪʃənz ɪnˈherɪtɪd frɒm ˈpriːviəs ˌdʒenəˈreɪʃnz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 40: تعريف شامل للتراث الثقافي والمادي'
      },
      {
        id: 's2as_u1_lt_c41',
        num: '[41]',
        en: 'Craftsmen in the Casbah of Algiers still practise traditional trades such as copperwork and embroidery.',
        nhqra: 'كْرَافْتسْمِين إِن ذَا قَصْبَة أُوف أَلْجِيرْز سْتِيل پـرَاكْتِيس تْرَادِيشُونَال تْرِيدز سَاتْش أَز كُو پِيرْوِيرْك آند إِمْبْرُويدَرِي.',
        ar: 'لا يزال الحرفيون في قصبة الجزائر يمارسون المهن والصنائع التقليدية كصناعة النحاسيات وفنون الطرز.',
        ipa: '/ˈkrɑːftsmən ɪn ðə ˈkæzbə ɒv ælˈdʒɪəz stɪl ˈpræktɪs trəˈdɪʃənl treɪdz sʌtʃ æz ˈkɒpəwɜːk ænd ɪmˈbrɔɪdəri/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 41: الحرف اليدوية في قصبة الجزائر العتيقة'
      },
      {
        id: 's2as_u1_lt_c42',
        num: '[42]',
        en: 'Unfortunately, many young people look down on traditional crafts because they prefer modern jobs.',
        nhqra: 'أَنفُورْتْشُونِيتْلِي، مِينِي يَانغ پِيپُول لُوك دَاوْن أُون تْرَادِيشُونَال كْرَافْتس بِيكُوز ذِي پـرِيفِير مُودِرْن جُوبز.',
        ar: 'للأسف، يستصغر ويستهين العديد من الشباب بالحرف التقليدية لتفضيلهم الوظائف والمهن العصرية.',
        ipa: '/ʌnˈfɔːtʃənətli ˈmeni jʌŋ ˈpiːpl lʊk daʊn ɒn trəˈdɪʃənl krɑːfts bɪˈkɒz ðeɪ prɪˈfɜː ˈmɒdən dʒɒbz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 42: فعل الجر المركب look down on (يحتقر/يستصغر)'
      },
      {
        id: 's2as_u1_lt_c43',
        num: '[43]',
        en: 'To look back on the past means to remember and think about it with emotion.',
        nhqra: 'تُو لُوك بَاك أُون ذَا پَاسْت مِينز تُو رِيمِيمْبِر آند ثِينك أَبَاوْت إِت وِذ إِيمُوشَن.',
        ar: 'استرجاع واستذكار الماضي (look back on) يعني تذكره والتأمل فيه بمشاعر وجدانية وعاطفية صادقة.',
        ipa: '/tuː lʊk bæk ɒn ðə pɑːst miːnz tuː rɪˈmembər ænd θɪŋk əˈbaʊt ɪt wɪð ɪˈməʊʃn/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 43: معنى فعل الجر look back on (استرجاع ذكريات الماضي)'
      },
      {
        id: 's2as_u1_lt_c44',
        num: '[44]',
        en: "Phrasal verbs with 'look' are frequent: look after, look for, look forward to, look up.",
        nhqra: 'فْرِيزَال ڤِيرْبز وِذ لُوك آر فْرِيكْوِينت: لُوك أَفْتِر، لُوك فُور، لُوك فُورْوَارْد تُو، لُوك أَاپ.',
        ar: 'أفعال الجر المركبة مع "look" شائعة جداً في الإنجليزية: يعتني بـ، يبحث عن، يتطلع بشوق إلى، ويبحث في معجم.',
        ipa: '/ˈfreɪzl vɜːbz wɪð lʊk ɑː ˈfriːkwənt lʊk ˈɑːftə lʊk fɔː lʊk ˈfɔːwəd tuː lʊk ʌp/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 44: قائمة بأهم أفعال الجر مع look'
      },
      {
        id: 's2as_u1_lt_c45',
        num: '[45]',
        en: 'Fill in the gap: She is looking forward to visiting her grandmother next weekend.',
        nhqra: 'فِيل إِن ذَا غَاپ: شِي إِز لُوكِينغ فُورْوَارْد تُو ڤِيزِيتِينغ هِير غْرَانْدْمَاذِر نِيكْست وِيكْـإِيند.',
        ar: 'املأ الفراغ: إنها تتطلع بشوق وسرور (looking forward to) لزيارة جدتها في نهاية الأسبوع المقبل.',
        ipa: '/fɪl ɪn ðə ɡæp ʃiː ɪz ˈlʊkɪŋ ˈfɔːwəd tuː ˈvɪzɪtɪŋ hɜː ˈɡrændmʌðə nekst ˌwiːkˈend/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 45: توظيف look forward to + gerund'
      },
      {
        id: 's2as_u1_lt_c46',
        num: '[46]',
        en: 'Grandparents always look after their grandchildren when the parents are at work.',
        nhqra: 'غْرَانْدپِيرِينْتس أُولْوِيز لُوك أَفْتِر ذِير غْرَانْدْتْشِيلْدْرِين وِين ذَا پِيرِينْتس آر أَت وِيرْك.',
        ar: 'يعتني الأجداد دوماً (look after) بأحفادهم الصغار عندما يكون الوالدان في العمل.',
        ipa: '/ˈɡrænpeərənts ˈɔːlweɪz lʊk ˈɑːftə ðeə ˈɡræntʃɪldrən wen ðə ˈpeərənts ɑːr æt wɜːk/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 46: توظيف look after (يعتني بـ / يرعى)'
      },
      {
        id: 's2as_u1_lt_c47',
        num: '[47]',
        en: "If you don't know a word, look it up in a dictionary instead of guessing.",
        nhqra: 'إِف يُو دُونْت نُو إِ وِيرْد، لُوك إِت أَاپ إِن إِ دِيكْشُونَرِي إِنْسْتِيد أُوف غِيسِينغ.',
        ar: 'إذا لم تكن تعرف معنى كلمة ما، ابحث عنها في المعجم والقاموس (look it up) بدلاً من التخمين العشوائي.',
        ipa: '/ɪf juː dəʊnt nəʊ ə wɜːd lʊk ɪt ʌp ɪn ə ˈdɪkʃənri ɪnˈsted ɒv ˈɡesɪŋ/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 47: توظيف look up in a dictionary (البحث في القاموس)'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: الصوتيات والإملاء والكلمات المتجانسة (Phonetics & Homophones)
  // الجمل 48 إلى 51 (4 جمل)
  // =========================================================================
  {
    id: 's2as_u1_lettres_l5_phonetics_spelling_homophones',
    name: '05 - Sound-Spelling Relationships, Pronunciation & Homophones',
    category: 'السداسي الأول • 2AS آداب ولغات • Unit 1: Signs of the Time',
    icon: '🔊',
    description: 'العلاقة بين النطق الصوتي والرمز الكتابي في الإنجليزية (sound-spelling link)، التباين الصوتي للاحقة -ough (مثل tough و bough)، والكلمات المتجانسة صوتاً (their / there / they\'re).',
    academicModule: 'Unit 1: Signs of the Time • Part 5: Sound-Spelling Link & Homophones (Sentences 48 - 51)',
    academicSource: 'Getting Through 2AS — Unit 1: Signs of the Time (آداب ولغات)',
    grammarNotes: 'الرمز الصوتي لا يطابق دائماً الرسم الإملائي: tough /tʌf/, cough /kɒf/, dough /dəʊ/, bough /baʊ/. الكلمات المتشابهة في النطق والمختلفة في المعنى والإملاء (Homophones).',
    practiceTip: 'احفظ الجملة الشعرية الصوتية الشهيرة: heard looks like beard but sounds like bird لتثبيت التباين النطقي.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u1_lt_c48',
        num: '[48]',
        en: 'A sound-spelling link is the relationship between how a word is written and how it is pronounced.',
        nhqra: 'إِ سَاوْنْد-سْپِيلِينغ لِينك إِز ذَا رِيلِيشَنشِيپ بِيـتْوِين هَاو إِ وِيرْد إِز رِيتِن آند هَاو إِت إِز پـرُونَاونْسد.',
        ar: 'الرابط الصوتي-الإملائي هو العلاقة الدقيقة بين طريقة كتابة الكلمة وكيفية نطقها صوتياً.',
        ipa: '/ə saʊnd ˈspelɪŋ lɪŋk ɪz ðə rɪˈleɪʃnʃɪp bɪˈtwiːn haʊ ə wɜːd ɪz ˈrɪtn ænd haʊ ɪt ɪz prəˈnaʊnst/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 48: مفهوم الرابط بين الصوت والرسم الإملائي'
      },
      {
        id: 's2as_u1_lt_c49',
        num: '[49]',
        en: "English spelling is not phonetic, so 'tough', 'bough', 'cough' and 'dough' rhyme differently.",
        nhqra: 'إِنْغْـلِيش سْپِيلِينغ إِز نُوت فُونِيتِيك، سُو تَاف، بَاو، كُوف، آند دُو رَايْم دِيفِيرِينتْلِي.',
        ar: 'الإملاء الإنجليزي ليس صوتياً بحتاً؛ لذلك تختلف نغمات قوافي الكلمات: tough (/tʌf/), bough (/baʊ/), cough (/kɒf/), dough (/dəʊ/).',
        ipa: '/ˈɪŋɡlɪʃ ˈspelɪŋ ɪz nɒt fəˈnetɪk səʊ tʌf baʊ kɒf ænd dəʊ raɪm ˈdɪfrəntli/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 49: تباين نطق تراكيب ough في الإنجليزية'
      },
      {
        id: 's2as_u1_lt_c50',
        num: '[50]',
        en: "Pronounce and compare: 'heard' looks like 'beard' but sounds like 'bird'.",
        nhqra: 'پـرُونَاونس آند كُومْپِير: هِيرْد لُوكس لَايْك بِيرْد بَات سَاوْنْدز لَايْك بِيرْد.',
        ar: 'انطق وقارن: كلمة "heard" تشبه في رسمها "beard" ولكنها تنطق مثل كلمة "bird" (/hɜːd/).',
        ipa: '/prəˈnaʊns ænd kəmˈpeə hɜːd lʊks laɪk bɪəd bʌt saʊndz laɪk bɜːd/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 50: التناقض الصوتي والإملائي بين beard و heard و bird'
      },
      {
        id: 's2as_u1_lt_c51',
        num: '[51]',
        en: "Identify the homophones: their / there / they're — write a sentence with each.",
        nhqra: 'آيْدِينْتِيفَاي ذَا هُومُوفُونز: ذِير / ذِير / ذِي آر — رَايت إِ سِينْتِينس وِذ إِيتش.',
        ar: 'ميّز بين المتجانسات الصوتية (homophones): their (ضمير ملكية) / there (هناك/اسم إشارة) / they\'re (هم يكونون) — واكتب جملة لكل منها.',
        ipa: '/aɪˈdentɪfaɪ ðə ˈhɒməfəʊnz ðeə ðeə ðeə raɪt ə ˈsentəns wɪð iːtʃ/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 51: الكلمات المتجانسة صوتاً (their / there / they\'re)'
      }
    ]
  },

  // =========================================================================
  // الدرس 06: المقارنة بين الأجيال، النزوح الريفي والهوية (Generations & Cultural Identity)
  // الجمل 52 إلى 64 (13 جملة)
  // =========================================================================
  {
    id: 's2as_u1_lettres_l6_generations_rural_exodus_identity',
    name: '06 - Contrasting Lifestyles, Rural Exodus & Preserving Cultural Identity',
    category: 'السداسي الأول • 2AS آداب ولغات • Unit 1: Signs of the Time',
    icon: '🏙️',
    description: 'كتابة المقارنات متعددة الفقرات (ماضي، حاضر، مستقبل)، روابط التناقض (while, whereas, unlike)، النزوح الريفي واستبدال المنازل التقليدية بالعمارات، والحفاظ على الهوية الوطنية وإبداء الرأي بلباقة.',
    academicModule: 'Unit 1: Signs of the Time • Part 6: Contrasting Generations & Cultural Debates (Sentences 52 - 64)',
    academicSource: 'Getting Through 2AS — Unit 1: Signs of the Time (آداب ولغات)',
    grammarNotes: 'Link words of contrast: while, whereas, unlike + noun. عبارات إبداء الرأي: In my opinion, I believe that, As far as I\'m concerned.',
    practiceTip: 'تدرب على كتابة مقال مقارن منظم في 3 فقرات: الماضي مع used to، الحاضر مع المضارع، والمستقبل مع will و may.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u1_lt_c52',
        num: '[52]',
        en: "Write a short paragraph comparing your grandparents' lifestyle with your own.",
        nhqra: 'رَايت إِ شُورْت پَارَاغْرَاف كُومْپِيرِينغ يُور غْرَانْدپِيرِينْتس لَايْفْسْتَايْل وِذ يُور أُون.',
        ar: 'اكتب فقرة موجزة تقارن فيها بين نمط حياة أجدادك في الماضي ونمط حياتك أنت اليوم.',
        ipa: '/raɪt ə ʃɔːt ˈpærəɡrɑːf kəmˈpeərɪŋ jɔː ˈɡrænpeərənts ˈlaɪfstaɪl wɪð jɔːr əʊn/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 52: التعبير الكتابي — مقارنة نمط حياة الأجيال'
      },
      {
        id: 's2as_u1_lt_c53',
        num: '[53]',
        en: 'Organize your comparison into three paragraphs: past, present, and future.',
        nhqra: 'أُورْغَانَايز يُور كُومْپَارِيسُون إِنْتُو ثْرِي پَارَاغْرَافس: پَاسْت، پـرِيزِينت، آند فْيُوتْشُور.',
        ar: 'نظم موضوع المقارنة في ثلاث فقرات متكاملة: الماضي، ثم الحاضر، ثم استشراف المستقبل.',
        ipa: '/ˈɔːɡənaɪz jɔː kəmˈpærɪsn ˈɪntuː θriː ˈpærəɡrɑːfs pɑːst ˈpreznt ænd ˈfjuːtʃə/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 53: الهيكل الثلاثي لمقال المقارنة الزمني'
      },
      {
        id: 's2as_u1_lt_c54',
        num: '[54]',
        en: "In the past paragraph, use 'used to'; in the present, use the present simple; in the future, use 'will' and 'may'.",
        nhqra: 'إِن ذَا پَاسْت پَارَاغْرَاف، يُوز يُوزْد تُو؛ إِن ذَا پـرِيزِينت، يُوز ذَا پـرِيزِينت سِيمْپِل؛ إِن ذَا فْيُوتْشُور، يُوز وِيل آند مِي.',
        ar: 'في فقرة الماضي، استخدم "used to"؛ وفي الحاضر استخدم المضارع البسيط؛ وفي فقرة المستقبل وظف "will" و "may".',
        ipa: '/ɪn ðə pɑːst ˈpærəɡrɑːf juːz juːzd tuː ɪn ðə ˈpreznt juːz ðə ˈpreznt ˈsɪmpl ɪn ðə ˈfjuːtʃə juːz wɪl ænd meɪ/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 54: التنسيق النحوي بين الأزمنة في مقال المقارنة'
      },
      {
        id: 's2as_u1_lt_c55',
        num: '[55]',
        en: 'Leisure activities differ greatly from one generation to another.',
        nhqra: 'لِيجُور أَاكْتِيڤِيتِيز دِيفِر غْرِيتْلِي فْرُوم وَان جِينِيرِيشَن تُو أَنَاذِر.',
        ar: 'تختلف وتتنوع أنشطة الترفيه والتسلية اختلافاً كبيراً وشاسعاً من جيل إلى آخر.',
        ipa: '/ˈleʒər ækˈtɪvətiz ˈdɪfə ˈɡreɪtli frɒm wʌn ˌdʒenəˈreɪʃn tuː əˈnʌðə/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 55: التباين الجيلي في أنشطة أوقات الفراغ'
      },
      {
        id: 's2as_u1_lt_c56',
        num: '[56]',
        en: 'While teenagers today chat online, their grandparents used to play hide-and-seek in the streets.',
        nhqra: 'وَايْل تِينِيجِيرز تُودِي تْشَات أُونْلَايْن، ذِير غْرَانْدپِيرِينْتس يُوزْد تُو پـلِي هَايْد-آند-سِيك إِن ذَا سْتْرِيتس.',
        ar: 'بينما يتسامر مراهقو اليوم عبر المحادثات الرقمية، اعتاد أجدادهم قديماً لعب الغميضة في الأزقة والشوارع.',
        ipa: '/waɪl ˈtiːneɪdʒəz təˈdeɪ tʃæt ˈɒnlaɪn ðeə ˈɡrænpeərənts juːzd tuː pleɪ ˌhaɪdnˈsiːk ɪn ðə striːts/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 56: استخدام رابط المقارنة while مع الأنشطة الترفيهية'
      },
      {
        id: 's2as_u1_lt_c57',
        num: '[57]',
        en: "Use link words such as 'while', 'whereas', and 'unlike' to contrast two lifestyles.",
        nhqra: 'يُوز لِينك وِيرْدز سَاتْش أَز وَايْل، وِيرْآز، آند أَنْلَايْك تُو كُونْتْرَاسْت تُو لَايْفْسْتَايْلز.',
        ar: 'استخدم أدوات وروابط التناقض مثل: "while" و "whereas" (بينما) و "unlike" (على عكس/بخلاف) للمقارنة بين نمطي حياة.',
        ipa: '/juːz lɪŋk wɜːdz sʌtʃ æz waɪl weərˈæz ænd ʌnˈlaɪk tuː kənˈtrɑːst tuː ˈlaɪfstaɪlz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 57: أدوات الربط البلاغية لإظهار التناقض'
      },
      {
        id: 's2as_u1_lt_c58',
        num: '[58]',
        en: 'Unlike his father, who used to read newspapers, Karim gets his news from social media.',
        nhqra: 'أَنْلَايْك هِيز فَاذِر، هُو يُوزْد تُو رِيد نْيُوزپِِيپِيرز، كَرِيم غِيتس هِيز نْيُوز فْرُوم سُوشَال مِيدِيَا.',
        ar: 'على عكس والده، الذي اعتاد قراءة الصحف الورقية، يستقي كريم أخباره اليوم من منصات التواصل الاجتماعي.',
        ipa: '/ʌnˈlaɪk hɪz ˈfɑːðə huː juːzd tuː riːd ˈnjuːzpeɪpəz kəˈriːm ɡets hɪz njuːz frɒm ˈsəʊʃl ˈmiːdiə/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 58: تطبيق أداة التناقض Unlike'
      },
      {
        id: 's2as_u1_lt_c59',
        num: '[59]',
        en: 'Rural exodus has emptied many Algerian villages and changed family structures.',
        nhqra: 'رُورَال إِكْسُودَس هَاز إِمْپْتِيد مِينِي أَلْجِيرِيَان ڤِيلِيجِيز آند تْشِينْدجْد فَامِلِي سْتْرَاكْتْشُورز.',
        ar: 'أدى النزوح والهجرة الريفية نحو المدن إلى إخلاء العديد من القرى الجزائرية وتغيير البنى الأسرية.',
        ipa: '/ˈrʊərəl ˈeksədəs hæz ˈemptid ˈmeni ælˈdʒɪəriən ˈvɪlɪdʒɪz ænd tʃeɪndʒd ˈfæməli ˈstrʌktʃəz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 59: ظاهرة النزوح الريفي (Rural exodus) وأثرها الاجتماعي'
      },
      {
        id: 's2as_u1_lt_c60',
        num: '[60]',
        en: 'Traditional houses with courtyards are being replaced by modern apartment blocks.',
        nhqra: 'تْرَادِيشُونَال هَاوْسِيز وِذ كُورْتْيَارْدز آر بِيينغ رِيپـلِيسْد بَاي مُودِرْن أَپَارْتْمِينت بْـلُوكس.',
        ar: 'يجري استبدال البيوت التقليدية ذات الأفنية الواسعة (وسط الدار) بعمارات وشقق سكنية حديثة.',
        ipa: '/trəˈdɪʃənl ˈhaʊzɪz wɪð ˈkɔːtjɑːdz ɑː ˈbiːɪŋ rɪˈpleɪst baɪ ˈmɒdən əˈpɑːtmənt blɒks/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 60: التحول المعماري من المنازل ذات الأفنية إلى الشقق'
      },
      {
        id: 's2as_u1_lt_c61',
        num: '[61]',
        en: 'How can young Algerians preserve their cultural identity while enjoying modern life?',
        nhqra: 'هَاو كَان يَانغ أَلْجِيرِيَانز پـرِيزِيرْڤ ذِير كَالْتْشُرَال آيْدِينْتِيتِي وَايْل إِنْجُويِينغ مُودِرْن لَايْف؟',
        ar: 'كيف يستطيع الشباب الجزائريون صون هويتهم الثقافية والأصيلة مع الاستمتاع بمتطلبات الحياة العصرية؟',
        ipa: '/haʊ kæn jʌŋ ælˈdʒɪəriənz prɪˈzɜːv ðeə ˈkʌltʃərəl aɪˈdentəti waɪl ɪnˈdʒɔɪɪŋ ˈmɒdən laɪf/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 61: إشكالية التوفيق بين الهوية الثقافية والحداثة'
      },
      {
        id: 's2as_u1_lt_c62',
        num: '[62]',
        en: "Giving opinions politely is an important skill: 'In my opinion', 'I believe that', 'As far as I'm concerned'.",
        nhqra: 'غِيڤِينغ أُو پِينْيُونز پُولَايْتْلِي إِز إِن إِيمْپُورْتَانت سْكِيل: إِن مَاي أُو پِينْيُون، آي بِلِيڤ ذَات، أَز فَار أَز آي إِم كُونْسِيرْند.',
        ar: 'يُعد إبداء الرأي بلباقة مهارة تواصلية هامة: "في رأيي"، "أعتقد أن"، و"فيما يعنيني/حسب تقديري".',
        ipa: '/ˈɡɪvɪŋ əˈpɪnjənz pəˈlaɪtli ɪz ən ɪmˈpɔːtnt skɪl ɪn maɪ əˈpɪnjən aɪ bɪˈliːv ðæt æz fɑːr æz aɪm kənˈsɜːnd/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 62: عبارات التعبير عن الرأي بأسلوب مهذب'
      },
      {
        id: 's2as_u1_lt_c63',
        num: '[63]',
        en: 'In my opinion, respecting old traditions does not prevent us from accepting new ideas.',
        nhqra: 'إِن مَاي أُو پِينْيُون، رِيسْپِيكْتِينغ أُولْد تْرَادِيشُونز دَاز نُوت پـرِيڤِينت أَس فْرُوم أَكْسِيپْتِينغ نْيُو آيْدِيَاز.',
        ar: 'في رأيي الخاص، إن احترام التقاليد الأصيلة لا يعيقنا مطلقاً عن الانفتاح على الأفكار الجديدة وتطبيقها.',
        ipa: '/ɪn maɪ əˈpɪnjən rɪˈspektɪŋ əʊld trəˈdɪʃənz dʌz nɒt prɪˈvent ʌs frɒm əkˈseptɪŋ njuː aɪˈdɪəz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 63: التكامل بين احترام التراث وتبني الأفكار الجديدة'
      },
      {
        id: 's2as_u1_lt_c64',
        num: '[64]',
        en: "Debate: 'Modern technology brings families closer together.' Do you agree or disagree?",
        nhqra: 'دِيبِيت: مُودِرْن تِكْنُولُوجِي بْرِينغز فَامِيلِيز كْـلُوسِر تُوغِيذِر. دُو يُو أَاغْرِي أُور دِيسَاغْرِي؟',
        ar: 'موضوع مناظرة: "التكنولوجيا الحديثة تقرّب أفراد الأسرة من بعضهم البعض." هل توافق أم تعارض ذلك؟',
        ipa: '/dɪˈbeɪt ˈmɒdən tekˈnɒlədʒi brɪŋz ˈfæməliz ˈkləʊsə təˈɡeðə duː juː əˈɡriː ɔː ˌdɪsəˈɡriː/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 64: إشكالية للمناظرة الصفية حول أثر التكنولوجيا الأسري'
      }
    ]
  },

  // =========================================================================
  // الدرس 07: التنوع اللغوي، مراسلة صديق والملف الإنجازي (Linguistic Diversity & E-mails)
  // الجمل 65 إلى 76 (12 جملة)
  // =========================================================================
  {
    id: 's2as_u1_lettres_l7_linguistic_diversity_email_portfolio',
    name: '07 - Linguistic Diversity, Penfriend E-mail & Project Portfolio',
    category: 'السداسي الأول • 2AS آداب ولغات • Unit 1: Signs of the Time',
    icon: '✉️',
    description: 'التنوع اللغوي في الجزائر (العربية، الأمازيغية، الفرنسية، الإنجليزية)، كتابة رسالة إلكترونية لصديق بالمراسلة (penfriend) حول الأكل واللباس والترفيه، وتصميم مشروع نمط الحياة والملف التراكمي (portfolio).',
    academicModule: 'Unit 1: Signs of the Time • Part 7: Written Correspondence & Portfolio (Sentences 65 - 76)',
    academicSource: 'Getting Through 2AS — Unit 1: Signs of the Time (آداب ولغات)',
    grammarNotes: 'هيكل الإيميل: Greeting, Body (Past / Present / Future), Friendly closing (Best wishes / Yours sincerely). الفرق بين will للقرار المفاجئ و going to للخطط المبيتة.',
    practiceTip: 'اكتب بريداً إلكترونياً لصديق أجنبي تعرّفه فيه على عادات الزفاف والطبخ الجزائري، مع تنظيم مسوداتك في ملف Portfolio.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u1_lt_c65',
        num: '[65]',
        en: "Languages and accents also form part of a country's diversity and richness.",
        nhqra: 'لَانْغْوِيدْجِز آند أَاكْسِينْتس أُولْسُو فُورْم پَارْت أُوف إِ كَانْتْرِيز دَايڤِيرْسِيتِي آند رِيتْشْنِس.',
        ar: 'تُشكل اللغات واللهجات المتعددة جزءاً لا يتجزأ من ثراء وتنوع أي بلد وأصالته.',
        ipa: '/ˈlæŋɡwɪdʒɪz ænd ˈæksənts ˈɔːlsəʊ fɔːm pɑːt ɒv ə ˈkʌntriz daɪˈvɜːsəti ænd ˈrɪtʃnəs/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 65: التنوع اللغوي واللهجي كرافد للثراء الثقافي'
      },
      {
        id: 's2as_u1_lt_c66',
        num: '[66]',
        en: 'Algeria is proud of its linguistic diversity: Arabic, Tamazight, French, and English.',
        nhqra: 'أَلْجِيرِيَا إِز پـرَاوْد أُوف إِتس لِينْغْوِيسْتِيك دَايڤِيرْسِيتِي: أَرَابِيك، تَمَازِيغْت، فْرِينْتش، آند إِنْغْـلِيش.',
        ar: 'تعتز الجزائر بتنوعها اللغوي الخلّاق: اللغة العربية، والأمازيغية، والفرنسية، واللغة الإنجليزية.',
        ipa: '/ælˈdʒɪəriə ɪz praʊd ɒv ɪts lɪŋˈɡwɪstɪk daɪˈvɜːsəti ˈærəbɪk ˌtæməˈzɪət frentʃ ænd ˈɪŋɡlɪʃ/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 66: المشهد اللغوي المتعدد في الجزائر'
      },
      {
        id: 's2as_u1_lt_c67',
        num: '[67]',
        en: 'A penfriend is a friend you communicate with by writing letters or e-mails.',
        nhqra: 'إِ پِينْفْرِيند إِز إِ فْرِيند يُو كُومْيُونِيكِيت وِذ بَاي رَايْتِينغ لِيتِيرز أُور إِيمِيلز.',
        ar: 'الصديق بالمراسلة (penfriend) هو صديق تتواصل معه وتبادله الرسائل البريدية أو الإلكترونية بانتظام.',
        ipa: '/ə ˈpenfrend ɪz ə frend juː kəˈmjuːnɪkeɪt wɪð baɪ ˈraɪtɪŋ ˈletəz ɔːr ˈiːmeɪlz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 67: تعريف الصديق بالمراسلة (Penfriend)'
      },
      {
        id: 's2as_u1_lt_c68',
        num: '[68]',
        en: 'Write an e-mail to an English penfriend describing Algerian food, clothes, and entertainment.',
        nhqra: 'رَايت إِن إِيمِيل تُو إِن إِنْغْـلِيش پِينْفْرِيند دِيسْكْرَايْبِينغ أَلْجِيرِيَان فُود، كْـلُوذز، آند إِنْتِرْتِينْمِينت.',
        ar: 'اكتب رسالة بريد إلكتروني إلى صديق إنجليزي بالمراسلة تصف له فيها الأكلات والأزياء والترفيه الجزائري.',
        ipa: '/raɪt ən ˈiːmeɪl tuː ən ˈɪŋɡlɪʃ ˈpenfrend dɪˈskraɪbɪŋ ælˈdʒɪəriən fuːd kləʊðz ænd ˌentəˈteɪnmənt/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 68: مهمة كتابة بريد إلكتروني تعريفي بالثقافة الجزائرية'
      },
      {
        id: 's2as_u1_lt_c69',
        num: '[69]',
        en: "Begin your e-mail with a greeting, ask about your friend's life, then describe your own.",
        nhqra: 'بِيغِين يُور إِيمِيل وِذ إِ غْرِيتِينغ، آسْك أَبَاوْت يُور فْرِينْدز لَايْف، ذِين دِيسْكْرَايْب يُور أُون.',
        ar: 'ابدأ رسالتك الإلكترونية بتحية ودية، واسأل عن أحوال صديقك وحياته، ثم صف له نمط حياتك اليومية.',
        ipa: '/bɪˈɡɪn jɔːr ˈiːmeɪl wɪð ə ˈɡriːtɪŋ ɑːsk əˈbaʊt jɔː frendz laɪf ðen dɪˈskraɪb jɔːr əʊn/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 69: خطوات افتتاح رسالة البريد الإلكتروني'
      },
      {
        id: 's2as_u1_lt_c70',
        num: '[70]',
        en: "End your e-mail with a friendly closing such as 'Best wishes' or 'Yours sincerely'.",
        nhqra: 'إِيند يُور إِيمِيل وِذ إِ فْرِينْدْلِي كْـلُوزِينغ سَاتْش أَز بِيست وِيشِيز أُور يُورز سِينْسِيرْلِي.',
        ar: 'اختتم رسالتك بخاتمة ودية ملائمة مثل "أطيب الأماني" (Best wishes) أو "المخلص لك" (Yours sincerely).',
        ipa: '/end jɔːr ˈiːmeɪl wɪð ə ˈfrendli ˈkləʊzɪŋ sʌtʃ æz best ˈwɪʃɪz ɔː jɔːz sɪnˈsɪəli/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 70: عبارات الاختتام الرسمية والودية في المراسلات'
      },
      {
        id: 's2as_u1_lt_c71',
        num: '[71]',
        en: 'Choose the correct tense: Look! It is going to rain.',
        nhqra: 'تْشُوز ذَا كُورِيكْت تِينس: لُوك! إِت إِز غُوِينغ تُو رِين.',
        ar: 'اختر الزمن الصحيح: انظر! إنها على وشك أن تمطر (is going to rain لوجود دليل مرئي مباشر).',
        ipa: '/tʃuːz ðə kəˈrekt tens lʊk ɪt ɪz ˈɡəʊɪŋ tuː reɪn/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 71: تطبيق عملي على التنبؤ بوجود دليل آني (Look!)'
      },
      {
        id: 's2as_u1_lt_c72',
        num: '[72]',
        en: "Explain the difference between 'will' and 'going to' using your own examples.",
        nhqra: 'إِكْسْپـلِين ذَا دِيفِيرِينس بِيـتْوِين وِيل آند غُوِينغ تُو يُوزِينغ يُور أُون إِغْزَامْپِـلز.',
        ar: 'اشرح الفرق بين "will" (قرار لحظي أو تنبؤ عام) و "going to" (خطة مسبقة أو دليل حاضر) معززاً بأمثلتك الخاصة.',
        ipa: '/ɪkˈspleɪn ðə ˈdɪfrəns bɪˈtwiːn wɪl ænd ˈɡəʊɪŋ tuː ˈjuːzɪŋ jɔːr əʊn ɪɡˈzɑːmplz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 72: التفريق بين will و going to في الاستعمال الفعلي'
      },
      {
        id: 's2as_u1_lt_c73',
        num: '[73]',
        en: 'Your lifestyles project should include pictures and be divided into three parts: past, present, future.',
        nhqra: 'يُور لَايْفْسْتَايْلز پـرُوجِيكْت شُود إِنْكْـلُود پِيكْتْشُورز آند بِي دِيڤَايْدِد إِنْتُو ثْرِي پَارْتس: پَاسْت، پـرِيزِينت، فْيُوتْشُور.',
        ar: 'ينبغي لمشروع أنماط الحياة أن يشتمل على صور توضيحية وأن ينقسم لثلاثة أقسام: الماضي، والحاضر، والمستقبل.',
        ipa: '/jɔː ˈlaɪfstaɪlz ˈprɒdʒekt ʃʊd ɪnˈkluːd ˈpɪktʃəz ænd biː dɪˈvaɪdɪd ˈɪntuː θriː pɑːts pɑːst ˈpreznt ˈfjuːtʃə/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 73: توجيهات إعداد المشروع التواصلي المدرسي'
      },
      {
        id: 's2as_u1_lt_c74',
        num: '[74]',
        en: "Present your project orally and answer your classmates' questions clearly.",
        nhqra: 'پـرِيزِينت يُور پـرُوجِيكْت أُورَالِي آند أَنْسِر يُور كْـلَاسْمِيتس كْوِيسْتْشَنز كْـلِيرْلِي.',
        ar: 'قدّم مشروعك شفهياً أمام زملائك في القسم وأجب عن أسئلتهم واستفساراتهم بوضوح وثقة.',
        ipa: '/prɪˈzent jɔː ˈprɒdʒekt ˈɔːrəli ænd ˈɑːnsə jɔː ˈklɑːsmeɪts ˈkwestʃənz ˈklɪəli/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 74: مهارة الإلقاء الشفهي ومناقشة المشروع'
      },
      {
        id: 's2as_u1_lt_c75',
        num: '[75]',
        en: 'A portfolio is a folder where you keep your exercises and drafts to check your progress.',
        nhqra: 'إِ پُورْتْفُولِيُو إِز إِ فُولْدِر وِير يُو كِيپ يُور إِكْسِرْسَايزِيز آند دْرَافْتس تُو تْشِيك يُور پـرُو غْرِيس.',
        ar: 'الملف الإنجازي (portfolio) هو مصنف تحتفظ فيه بتمارينك ومسوداتك لتقييم ومتابعة تقدمك التعليمي.',
        ipa: '/ə pɔːtˈfəʊliəʊ ɪz ə ˈfəʊldə weə juː kiːp jɔːr ˈeksəsaɪzɪz ænd drɑːfts tuː tʃek jɔː ˈprəʊɡres/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 75: تعريف الملف التراكمي الإنجازي (Portfolio)'
      },
      {
        id: 's2as_u1_lt_c76',
        num: '[76]',
        en: 'Keep your mistakes in the portfolio, correct them, and learn from them.',
        nhqra: 'كِيپ يُور مِيسْتِيكس إِن ذَا پُورْتْفُولِيُو، كُورِيكْت ذِيم، آند لِيرْن فْرُوم ذِيم.',
        ar: 'احتفظ بأخطائك السابقة في ملفك الإنجازي، وصوبها بعناية، وتعلّم منها لتطوير كفاءتك اللغوية.',
        ipa: '/kiːp jɔː mɪˈsteɪks ɪn ðə pɔːtˈfəʊliəʊ kəˈrekt ðem ænd lɜːn frɒm ðem/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 76: التعلم من الأخطاء والتقييم الذاتي'
      }
    ]
  },

  // =========================================================================
  // الدرس 08: الحنين، الأمثال الشعبية ومهارات اللغة والإملاء (Nostalgia & Study Tips)
  // الجمل 77 إلى 87 (11 جملة)
  // =========================================================================
  {
    id: 's2as_u1_lettres_l8_nostalgia_proverbs_study_tips',
    name: '08 - Nostalgia, Proverbs, Reading Tips & Language Mechanics',
    category: 'السداسي الأول • 2AS آداب ولغات • Unit 1: Signs of the Time',
    icon: '📜',
    description: 'مفهوم النوستالجيا والحنين للماضي، الأمثال الإنجليزية (Old habits die hard)، استراتيجيات الفهم القرائي والسمعي، علامات الترقيم، وقواعد جمع الأسماء المنتهية بـ fe.',
    academicModule: 'Unit 1: Signs of the Time • Part 8: Idiomatic Language & Study Skills (Sentences 77 - 87)',
    academicSource: 'Getting Through 2AS — Unit 1: Signs of the Time (آداب ولغات)',
    grammarNotes: 'Punctuation: Capital letters for names, places, months. الجمع الشاذ: life → lives, leaf → leaves. الكلمات المشتركة مع الفرنسية ونطقها.',
    practiceTip: 'سطر تحت الكلمات المفتاحية في الأسئلة قبل قراءة النص، واقرأ أسئلة الاستماع مسبقاً لتحديد المعلومة المطلوبة بدقة.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u1_lt_c77',
        num: '[77]',
        en: "What does the word 'nostalgia' mean? Use it in a sentence about your childhood memories.",
        nhqra: 'وَات دَاز ذَا وِيرْد نُوسْتَالْجِيَا مِين؟ يُوز إِت إِن إِ سِينْتِينس أَبَاوْت يُور تْشَايْلْدْهُود مِيمُورِيز.',
        ar: 'ماذا تعني كلمة "nostalgia" (الحنين إلى الماضي)؟ استخدمها في جملة تصف فيها ذكريات طفولتك.',
        ipa: '/wɒt dʌz ðə wɜːd nɒˈstældʒə miːn juːz ɪt ɪn ə ˈsentəns əˈbaʊt jɔː ˈtʃaɪldhʊd ˈmeməriz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 77: استكشاف مفهوم النوستالجيا واستخدامه في السياق'
      },
      {
        id: 's2as_u1_lt_c78',
        num: '[78]',
        en: 'Nostalgia is a sweet but sad feeling when we remember the past.',
        nhqra: 'نُوسْتَالْجِيَا إِز إِ سْوِيت بَات سَاد فِيلِينغ وِين وِي رِيمِيمْبِر ذَا پَاسْت.',
        ar: 'النوستالجيا شعور دافئ يمتزج بالحلاوة والشجن حين نسترجع ذكريات الأيام الخوالي والماضي الجميل.',
        ipa: '/nɒˈstældʒə ɪz ə swiːt bʌt sæd ˈfiːlɪŋ wen wiː rɪˈmembə ðə pɑːst/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 78: تعريف دقيق لمفهوم الحنين للماضي (Nostalgia)'
      },
      {
        id: 's2as_u1_lt_c79',
        num: '[79]',
        en: "The proverb 'Old habits die hard' means that people find it difficult to change their habits.",
        nhqra: 'ذَا پـرُوڤِيرْب أُولْد هَابِيتس دَاي هَارْد مِينز ذَات پِيپُول فَايْنْد إِت دِيفِيكُولْت تُو تْشِينْدج ذِير هَابِيتس.',
        ar: 'المثل الإنجليزي "العادات القديمة تموت بصعوبة" يعني أن الإنسان يجد مشقة بالغة في تغيير عاداته المتجذرة.',
        ipa: '/ðə ˈprɒvɜːb əʊld ˈhæbɪts daɪ hɑːd miːnz ðæt ˈpiːpl faɪnd ɪt ˈdɪfɪkəlt tuː tʃeɪndʒ ðeə ˈhæbɪts/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 79: شرح المثل الإنجليزي Old habits die hard'
      },
      {
        id: 's2as_u1_lt_c80',
        num: '[80]',
        en: 'Match the words with their definitions: custom, habit, tradition, lifestyle.',
        nhqra: 'مَاتْش ذَا وِيرْدز وِذ ذِير دِيفِينِيشَنز: كَاسْتُم، هَابِيت، تْرَادِيشُون، لَايْفْسْتَايْل.',
        ar: 'طابق كل مصطلح بتعريفه الدقيق: العرف الاجتماعي (custom)، العادة الفردية (habit)، التقليد الموروث (tradition)، ونمط العيش (lifestyle).',
        ipa: '/mætʃ ðə wɜːdz wɪð ðeə ˌdefɪˈnɪʃənz ˈkʌstəm ˈhæbɪt trəˈdɪʃn ˈlaɪfstaɪl/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 80: التمييز المصطلحي بين المفاهيم الاجتماعية'
      },
      {
        id: 's2as_u1_lt_c81',
        num: '[81]',
        en: 'Reading comprehension tip: underline key words in the questions before reading the text.',
        nhqra: 'رِيدِينغ كُومْپـرِيهِينْشَن تِيپ: أَنْدِرْلَايْن كِي وِيرْدز إِن ذَا كْوِيسْتْشَنز بِيفُور رِيدِينغ ذَا تِيكْست.',
        ar: 'نصيحة ذهبية لفهم النص: ضع سطراً تحت الكلمات المفتاحية في الأسئلة قبل الشروع في قراءة النص.',
        ipa: '/ˈriːdɪŋ ˌkɒmprɪˈhenʃn tɪp ˌʌndəˈlaɪn kiː wɜːdz ɪn ðə ˈkwestʃənz bɪˈfɔː ˈriːdɪŋ ðə tekst/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 81: استراتيجية الفهم القرائي والتعامل مع الأسئلة'
      },
      {
        id: 's2as_u1_lt_c82',
        num: '[82]',
        en: 'Listening tip: read the questions first so you know what information to listen for.',
        nhqra: 'لِيسِينِينغ تِيپ: رِيد ذَا كْوِيسْتْشَنز فِيرْست سُو يُو نُو وَات إِنْفُورْمِيشَن تُو لِيسِين فُور.',
        ar: 'نصيحة لمهارة الاستماع: اقرأ الأسئلة أولاً لتعرف تحديداً ما هي المعلومة التي تبحث عنها أثناء الاستماع.',
        ipa: '/ˈlɪsnɪŋ tɪp riːd ðə ˈkwestʃənz fɜːst səʊ juː nəʊ wɒt ˌɪnfəˈmeɪʃn tuː ˈlɪsn fɔː/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 82: استراتيجية الاستماع النشط الموجه بالهدف'
      },
      {
        id: 's2as_u1_lt_c83',
        num: '[83]',
        en: 'Correct the punctuation: ahmed was born in oran on april 20 1990. → Ahmed was born in Oran on April 20, 1990.',
        nhqra: 'كُورِيكْت ذَا پَانْكْتْشُوئِيشَن: أَحْمَد وَاز بُورْن إِن أُورَان أُون إِيپـرِيل 20 1990. → Ahmed was born in Oran on April 20, 1990.',
        ar: 'صحح علامات الترقيم: كتابة الحروف الاستهلالية الكبيرة للأسماء والمدن والشهور ووضع الفاصلة قبل السنة.',
        ipa: '/kəˈrekt ðə ˌpʌŋktʃuˈeɪʃn ˈɑːxməd wɒz bɔːn ɪn ɔːˈrɑːn ɒn ˈeɪprəl ˈtwenti ˈnaɪntiːn ˈnaɪnti/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 83: مهارات الترقيم والحروف الكبيرة في التواريخ'
      },
      {
        id: 's2as_u1_lt_c84',
        num: '[84]',
        en: 'Capital letters are used for names of people, places, months, and at the beginning of sentences.',
        nhqra: 'كَاپِيتَال لِيتِيرز آر يُوزْد فُور نِيمز أُوف پِيپُول، پـلِيسِيز، مَانْثس، آند أَت ذَا بِيغِينِينغ أُوف سِينْتِينْسِيز.',
        ar: 'تُستخدم الحروف الكبيرة (Capital letters) لأسماء الأشخاص، والأماكن، والشهور، وفي بداية كل جملة.',
        ipa: '/ˈkæpɪtl ˈletəz ɑː juːzd fɔː neɪmz ɒv ˈpiːpl ˈpleɪsɪz mʌnθs ænd æt ðə bɪˈɡɪnɪŋ ɒv ˈsentənsɪz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 84: القواعد الأساسية لاستخدام الحروف الكبيرة'
      },
      {
        id: 's2as_u1_lt_c85',
        num: '[85]',
        en: "The plural of 'life' is 'lives', and the plural of 'leaf' is 'leaves'.",
        nhqra: 'ذَا پـلُورَال أُوف لَايْف إِز لَايڤز، آند ذَا پـلُورَال أُوف لِيف إِز لِيڤز.',
        ar: 'صيغة الجمع للأسماء المنتهية بـ fe أو f: جمع life (حياة) هو lives، وجمع leaf (ورقة شجر) هو leaves.',
        ipa: '/ðə ˈplʊərəl ɒv laɪf ɪz laɪvz ænd ðə ˈplʊərəl ɒv liːf ɪz liːvz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 85: الجمع الصوتي والإملائي للأسماء المنتهية بـ f/fe'
      },
      {
        id: 's2as_u1_lt_c86',
        num: '[86]',
        en: "Some words are spelt the same in French and English but pronounced differently, like 'police'.",
        nhqra: 'سَام وِيرْدز آر سْپِيلْت ذَا سِيم إِن فْرِينْتش آند إِنْغْـلِيش بَات پـرُونَاونْسد دِيفِيرِينتْلِي، لَايْك پُولِيس.',
        ar: 'تُكتب بعض الكلمات بنفس الرسم الإملائي في اللغتين الفرنسية والإنجليزية ولكنها تُنطق بشكل مختلف تماماً، مثل كلمة "police".',
        ipa: '/sʌm wɜːdz ɑː spelt ðə seɪm ɪn frentʃ ænd ˈɪŋɡlɪʃ bʌt prəˈnaʊnst ˈdɪfrəntli laɪk pəˈliːs/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 86: التداخل الصوتي بين الفرنسية والإنجليزية'
      },
      {
        id: 's2as_u1_lt_c87',
        num: '[87]',
        en: 'Practice reading the pronunciation poem aloud to improve your sound-spelling awareness.',
        nhqra: 'پـرَاكْتِيس رِيدِينغ ذَا پـرُونُونْسِيِيشَن پُوِيم أَلَاوْد تُو إِيمْپـرُوڤ يُور سَاوْنْد-سْپِيلِينغ أَوِيرْنِس.',
        ar: 'تدرب على قراءة القصيدة الصوتية بصوت جهوري مرتفع لتحسين وعيك وإدراكك للرابط الصوتي-الإملائي.',
        ipa: '/ˈpræktɪs ˈriːdɪŋ ðə prəˌnʌnsiˈeɪʃn ˈpəʊɪm əˈlaʊd tuː ɪmˈpruːv jɔː saʊnd ˈspelɪŋ əˈweənəs/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 87: التدريب الصوتي بالإنشاد الجهرِي'
      }
    ]
  },

  // =========================================================================
  // الدرس 09: الحوارات التراثية، المقالات الحجاجية وتوقعات 2050 (Debates & Arguments)
  // الجمل 88 إلى 98 (11 جملة)
  // =========================================================================
  {
    id: 's2as_u1_lettres_l9_interviews_debates_argumentative',
    name: '09 - Generational Interviews, Family Ties & Argumentative Discourse',
    category: 'السداسي الأول • 2AS آداب ولغات • Unit 1: Signs of the Time',
    icon: '🤝',
    description: 'إجراء المقابلات مع كبار السن، ثراء تقاليد الأعراس، المقارنة الحجاجية بين الريف والمدينة وروابط التعليل (because, since, as)، وحماية الروابط الأسرية وتوقعات عام 2050.',
    academicModule: 'Unit 1: Signs of the Time • Part 9: Field Interviews & Argumentative Writing (Sentences 88 - 98)',
    academicSource: 'Getting Through 2AS — Unit 1: Signs of the Time (آداب ولغات)',
    grammarNotes: 'روابط التعليل: because, since, as لإعطاء الأسباب. صياغة المقال الحجاجي بتعداد الحجج والحلول.',
    practiceTip: 'أجرِ مقابلة مع أحد أجدادك أو كبار العائلة، ولخصها في خمس جمل مستخدماً used to ثلاث مرات على الأقل.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u1_lt_c88',
        num: '[88]',
        en: 'In pairs, interview an older relative about their life in the past and report to the class.',
        nhqra: 'إِن پِيرز، إِنْتِرْڤْيُو إِن أُولْدِر رِيلَاتِيڤ أَبَاوْت ذِير لَايْف إِن ذَا پَاسْت آند رِيپُورْت تُو ذَا كْـلَاس.',
        ar: 'في عمل ثنائي، أجرِ مقابلة مع أحد أقاربك من كبار السن حول تفاصيل حياتهم في الماضي وقدّم تقريراً للقسم.',
        ipa: '/ɪn peəz ˈɪntəvjuː ən ˈəʊldə ˈrelətɪv əˈbaʊt ðeə laɪf ɪn ðə pɑːst ænd rɪˈpɔːt tuː ðə klɑːs/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 88: نشاط ميداني — إجراء مقابلة شفهية مع كبار السن'
      },
      {
        id: 's2as_u1_lt_c89',
        num: '[89]',
        en: "Summarize the interview in five sentences using 'used to' at least three times.",
        nhqra: 'سَامَارَايز ذِي إِنْتِرْڤْيُو إِن فَايڤ سِينْتِينْسِيز يُوزِينغ يُوزْد تُو أَت لِيست ثْرِي تَايْمز.',
        ar: 'لخص المقابلة في خمس جمل موظفاً الصيغة "used to" ثلاث مرات على الأقل لوصف عاداتهم الماضية.',
        ipa: '/ˈsʌməraɪz ði ˈɪntəvjuː ɪn faɪv ˈsentənsɪz ˈjuːzɪŋ juːzd tuː æt liːst θriː taɪmz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 89: تلخيص المقابلة وتطبيق used to'
      },
      {
        id: 's2as_u1_lt_c90',
        num: '[90]',
        en: 'Clothes in Algeria range from the elegant karakou to casual jeans and trainers.',
        nhqra: 'كْـلُوذز إِن أَلْجِيرِيَا رِينْدج فْرُوم ذِي إِلِيغَانت كَارَاكُو تُو كَاجُوال جِينز آند تْرِينِيرز.',
        ar: 'تتنوع الألبسة في الجزائر بين الكاراكو التقليدي الأنيق وسراويل الجينز والأحذية الرياضية العصرية.',
        ipa: '/kləʊðz ɪn ælˈdʒɪəriə reɪndʒ frɒm ði ˈelɪɡənt ˈkærəkuː tuː ˈkæʒuəl dʒiːnz ænd ˈtreɪnəz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 90: التنوع في اللباس الجزائري بين الأصالة والعصرنة'
      },
      {
        id: 's2as_u1_lt_c91',
        num: '[91]',
        en: 'Wedding celebrations show the richness of Algerian traditions with music, food, and costumes.',
        nhqra: 'وِيدِينغ سِيلِيبْرِيشَنز شُو ذَا رِيتْشْنِس أُوف أَلْجِيرِيَان تْرَادِيشُونز وِذ مْيُوزِيك، فُود، آند كُوسْتْيُومز.',
        ar: 'تُظهر احتفالات الأعراس عمق وأصالة التقاليد الجزائرية بما تكتنفه من أنغام موسيقية ومأكولات وأزياء فاخرة.',
        ipa: '/ˈwedɪŋ ˌselɪˈbreɪʃnz ʃəʊ ðə ˈrɪtʃnəs ɒv ælˈdʒɪəriən trəˈdɪʃənz wɪð ˈmjuːzɪk fuːd ænd ˈkɒstjuːmz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 91: الأعراس والاحتفالات الشعبية في الجزائر'
      },
      {
        id: 's2as_u1_lt_c92',
        num: '[92]',
        en: 'Is it better to live in the city or in the countryside? Give three arguments for your choice.',
        nhqra: 'إِز إِت بَاتِر تُو لِيڤ إِن ذَا سِيتِي أُور إِن ذَا كَانْتْرِيسَايْد؟ غِيڤ ثْرِي آرْغْيُومِينْتس فُور يُور تْشُويس.',
        ar: 'أيهما أفضل: العيش في المدينة أم في الريف؟ قدّم ثلاث حجج وبراهين مقنعة تدعم بها اختيارك.',
        ipa: '/ɪz ɪt ˈbetə tuː lɪv ɪn ðə ˈsɪti ɔːr ɪn ðə ˈkʌntrisaɪd ɡɪv θriː ˈɑːɡjumənts fɔː jɔː tʃɔɪs/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 92: إشكالية حجاجية — المفاضلة بين الريف والمدينة'
      },
      {
        id: 's2as_u1_lt_c93',
        num: '[93]',
        en: 'The city offers more job opportunities, but the countryside offers cleaner air and stronger communities.',
        nhqra: 'ذَا سِيتِي أُوفِيرز مُور جُوب أُو پُورْتْيُونِيتِيز، بَات ذَا كَانْتْرِيسَايْد أُوفِيرز كْـلِينِر إِير آند سْتْرُونْغِر كُومْيُونِيتِيز.',
        ar: 'توفر المدينة فرص عمل أكثر تنوعاً، لكن الريف يمنح هواءً أنقى وروابط مجتمعية وإنسانية أكثر تماسكاً.',
        ipa: '/ðə ˈsɪti ˈɒfəz mɔː dʒɒb ˌɒpəˈtjuːnətiz bʌt ðə ˈkʌntrisaɪd ˈɒfəz ˈkliːnər eə ænd ˈstrɒŋɡə kəˈmjuːnətiz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 93: الموازنة الموضوعية بين ميزات المدينة وميزات الريف'
      },
      {
        id: 's2as_u1_lt_c94',
        num: '[94]',
        en: "Use 'because', 'since', and 'as' to give reasons in your argumentative paragraph.",
        nhqra: 'يُوز بِيكُوز، سِينس، آند أَز تُو غِيڤ رِيزُونز إِن يُور آرْغْيُومِينْتَاتِيڤ پَارَاغْرَاف.',
        ar: 'وظف أدوات التعليل والسبب: "because" و "since" و "as" لسوق الحجج والأسباب في فقرتك الإقناعية.',
        ipa: '/juːz bɪˈkɒz sɪns ænd æz tuː ɡɪv ˈriːznz ɪn jɔːr ˌɑːɡjuˈmentətɪv ˈpærəɡrɑːf/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 94: أدوات إبداء الأسباب والتعليل في المقال الحجاجي'
      },
      {
        id: 's2as_u1_lt_c95',
        num: '[95]',
        en: 'Many families now eat dinner in front of the television instead of talking together.',
        nhqra: 'مِينِي فَامِيلِيز نَاو إِيت دِينِر إِن فْرُونت أُوف ذَا تِيلِيڤِيژَن إِنْسْتِيد أُوف تُوكِينغ تُوغِيذِر.',
        ar: 'تتناول عائلات كثيرة اليوم طعام العشاء أمام شاشة التلفاز بدلاً من التحاور والتسامر معاً.',
        ipa: '/ˈmeni ˈfæməliz naʊ iːt ˈdɪnər ɪn frʌnt ɒv ðə ˈtelɪvɪʒn ɪnˈsted ɒv ˈtɔːkɪŋ təˈɡeðə/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 95: تراجع الحوار الأسري أثناء وجبات الطعام'
      },
      {
        id: 's2as_u1_lt_c96',
        num: '[96]',
        en: 'This change may weaken family bonds, so we should protect our mealtime traditions.',
        nhqra: 'ذِيس تْشِينْدج مِي وِيكِن فَامِلِي بُونْدز، سُو وِي شُود پـرُوتِيكْت أَوْر مِيلْتَايْم تْرَادِيشُونز.',
        ar: 'قد يضعف هذا التحول الروابط واللحمة الأسرية؛ لذا ينبغي علينا حماية تقاليد الجلوس معاً على المائدة.',
        ipa: '/ðɪs tʃeɪndʒ meɪ ˈwiːkən ˈfæməli bɒndz səʊ wiː ʃʊd prəˈtekt ˈaʊə ˈmiːltaɪm trəˈdɪʃənz/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 96: الحفاظ على تماسك الروابط الأسرية'
      },
      {
        id: 's2as_u1_lt_c97',
        num: '[97]',
        en: "Write five predictions about the year 2050 using 'will', 'may', and 'might'.",
        nhqra: 'رَايت فَايڤ پـرِيدِيكْشَنز أَبَاوْت ذَا يِير 2050 يُوزِينغ وِيل، مِي، آند مَايْت.',
        ar: 'اكتب خمسة توقعات وتنبؤات استشرافية حول نمط الحياة بحلول عام 2050 موظفاً الصيغ: will و may و might.',
        ipa: '/raɪt faɪv prɪˈdɪkʃənz əˈbaʊt ðə jɪə ˈtwenti ˈfɪfti ˈjuːzɪŋ wɪl meɪ ænd maɪt/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 97: استشراف المستقبل والتنبؤ بأنماط حياة عام 2050'
      },
      {
        id: 's2as_u1_lt_c98',
        num: '[98]',
        en: 'The project-based approach helps you learn English by doing real tasks with your classmates.',
        nhqra: 'ذَا پـرُوجِيكْت-بِيْسد أَپـرُوتش هِيلپـس يُو لِيرْن إِنْغْـلِيش بَاي دُوِينغ رِيَل تَاسْكس وِذ يُور كْـلَاسْمِيتس.',
        ar: 'تساعدك المقاربة المعتمدة على المشاريع (project-based approach) على تعلّم الإنجليزية بإنجاز مهام واقعية وتفاعلية مع زملائك.',
        ipa: '/ðə ˈprɒdʒekt beɪst əˈprəʊtʃ helps juː lɜːn ˈɪŋɡlɪʃ baɪ ˈduːɪŋ ˈrɪəl tɑːsks wɪð jɔː ˈklɑːsmeɪts/',
        context: '2AS آداب ولغات | الوحدة 1 | الجملة 98: البيداغوجيا الحديثة والمقاربة بالمشاريع'
      }
    ]
  }
];
