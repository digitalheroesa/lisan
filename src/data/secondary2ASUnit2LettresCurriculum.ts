import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)
 * الشعبة: آداب ولغات (2AS Lettres et Langues) — جزء 2 / السداسي الأول-الثاني
 * الوحدة الثانية: Unit 2 — Make Peace (السلام وحل النزاعات)
 * الكتاب المدرسي المعتمد: «Getting Through 2AS» — وزارة التربية الوطنية
 * عدد الجمل: 100 جملة وبطاقة تعليمية رسمية وموسعة
 */

export const SECONDARY_2AS_UNIT2_LETTRES_OFFICIAL_DOC = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)',
  educationalLevel: 'السنة الثانية ثانوي (2AS) — شعبة آداب ولغات (2AS Lettres et Langues)',
  phase: 'الطور الثانوي',
  officialTextbook: 'Getting Through 2AS (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي Getting Through 2AS — جزء 2 (الوحدة 2: Make Peace)',
  unitNumber: 2,
  unitTitleEn: 'Unit 2: Make Peace',
  unitTitleAr: 'الوحدة 2: اصنع السلام (السلام وحل النزاعات والتعايش الإنساني)',
  stream: 'آداب ولغات (2AS Lettres et Langues)',
  term: 'جزء 2 / السداسي الأول-الثاني (Part 2 / Semester 1-2)',
  totalSentences: 100,
  competencies: [
    'استيعاب مفاهيم السلام (peace)، حل النزاعات (conflict resolution)، والوساطة (mediation).',
    'التعرف على منظمات الإغاثة الدولية (UN, Red Cross, Red Crescent) وقضايا اللاجئين وحقوق الإنسان.',
    'دراسة الشخصيات التاريخية الداعية للسلام والمقاومة السلمية (الأمير عبد القادر، غاندي، ومارتن لوثر كينغ).',
    'إتقان المبني للمجهول (Passive Voice) في السياقات الإخبارية والتقارير الرسمية.',
    'صيغ الإلزام والواجب (must / have to) وصيغ النصيحة (should / shouldn\'t).',
    'إبداء الرأي، التعبير عن الموافقة والاعتراض بلباقة، وأساليب الإقناع والمناظرة الفكرية.',
    'قواعد النبر الصوتي (Word Stress in 2-syllable nouns) والنبر التوكيدي (Emphatic Stress).',
    'اشتقاق الكلمات، اللواحق والسوابق (Prefixes: dis-, in-, non-)، وتعابير ومصطلحات السلام (Idioms of peace).',
    'الجمل الشرطية من النوع الثاني (Conditionals Type 2) للتعبير عن المواقف الافتراضية الداعمة للسلام.'
  ]
};

export const secondary2ASUnit2LettresLessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: مفهوم السلام، حل النزاعات والتعايش (Peace, Conflict & Coexistence)
  // الجمل 1 إلى 16 (16 جملة)
  // =========================================================================
  {
    id: 's2as_u2_lettres_l1_peace_coexistence',
    name: '01 - Peace Principles, Conflict Resolution & Peaceful Coexistence',
    category: 'السداسي الأول-الثاني • 2AS آداب ولغات • Unit 2: Make Peace',
    icon: '🕊️',
    description: 'المفاهيم الجوهرية للسلام وحل النزاعات، دور الوساطة والحوار، حقوق الإنسان، ونبذ الأحكام المسبقة وتجربة المصالحة الوطنية في الجزائر.',
    academicModule: 'Unit 2: Make Peace • Part 1: Core Principles of Peace & Dialogue (Sentences 1 - 16)',
    academicSource: 'Getting Through 2AS — Unit 2: Make Peace (آداب ولغات)',
    grammarNotes: 'أساليب التعبير عن المفاهيم المجردة (Definitions with Relative Clauses: who, which, where).',
    practiceTip: 'وظف مفردات: mediation, tolerance, coexistence للتعبير عن أهمية الحوار في حل النزاعات بدلاً من العنف.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_lt_c01',
        num: '[01]',
        en: 'Peace is not simply the absence of war; it is the presence of justice and mutual respect.',
        nhqra: 'پِيس إِز نُوت سِيمْپـلِي ذِي أَبْسِينس أُوف وُور؛ إِت إِز ذَا پـرِيزِينس أُوف جَاسْتِيس آند مْيُوتْشُوال رِيسْپِيكْت.',
        ar: 'السلام ليس مجرد غياب الحرب؛ بل هو حضور العدالة والاحترام المتبادل بين البشر.',
        ipa: '/piːs ɪz nɒt ˈsɪmpli ði ˈæbsəns ɒv wɔː ɪt ɪz ðə ˈprezns ɒv ˈdʒʌstɪs ænd ˈmjuːtʃuəl rɪˈspekt/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 1: المفهوم الفلسفي الحقيقي للسلام'
      },
      {
        id: 's2as_u2_lt_c02',
        num: '[02]',
        en: 'A conflict is a serious disagreement or argument between people, groups, or countries.',
        nhqra: 'إِ كُونْفْـلِيكْت إِز إِ سِيرِيُوس دِيسَاغْرِيمِينت أُور آرْغْيُومِينت بِيـتْوِين پِيپُول، غْرُوڤـس، أُور كَانْتْرِيز.',
        ar: 'النزاع أو الصراع هو خلاف حاد أو جدال خطير بين الأفراد، أو الجماعات، أو الدول.',
        ipa: '/ə ˈkɒnflɪkt ɪz ə ˈsɪəriəs ˌdɪsəˈɡriːmənt ɔːr ˈɑːɡjumənt bɪˈtwiːn ˈpiːpl ɡruːps ɔː ˈkʌntriz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 2: تعريف النزاع والخلاف (Conflict)'
      },
      {
        id: 's2as_u2_lt_c03',
        num: '[03]',
        en: 'Conflict resolution means finding a peaceful solution to a disagreement.',
        nhqra: 'كُونْفْـلِيكْت رِيزُولُوشَن مِينز فَايْنْدِينغ إِ پِيسْفُول سُولُوشَن تُو إِ دِيسَاغْرِيمِينت.',
        ar: 'حل النزاعات يعني إيجاد وتسوية خلاف بطرق سلمية وحلول توافقية.',
        ipa: '/ˈkɒnflɪkt ˌrezəˈluːʃn miːnz ˈfaɪndɪŋ ə ˈpiːsfl səˈluːʃn tuː ə ˌdɪsəˈɡriːmənt/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 3: مفهوم تسوية النزاعات سلمياً'
      },
      {
        id: 's2as_u2_lt_c04',
        num: '[04]',
        en: 'A mediator is a neutral person who helps both sides of a conflict reach an agreement.',
        nhqra: 'إِ مِيدِيِيتُور إِز إِ نْيُوتْرَال پِيرْسُون هُو هِيلْپـس بُوث سَايْدز أُوف إِ كُونْفْـلِيكْت رِيتش أَن أُوغْرِيمِينت.',
        ar: 'الوسيط هو شخص محايد يساعد طرفي النزاع على التوصل إلى اتفاق مشترك وحل يرضيهما.',
        ipa: '/ə ˈmiːdieɪtə ɪz ə ˈnjuːtrəl ˈpɜːsn huː helps bəʊθ saɪdz ɒv ə ˈkɒnflɪkt riːtʃ ən əˈɡriːmənt/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 4: تعريف دور الوسيط الحيادي (Mediator)'
      },
      {
        id: 's2as_u2_lt_c05',
        num: '[05]',
        en: 'Choose the correct word: After long negotiations, the two countries signed a peace treaty.',
        nhqra: 'تْشُوز ذَا كُورِيكْت وِيرْد: أَفْتِر لُونغ نِيغُوشِيِيشَنز، ذَا تُو كَانْتْرِيز سَايْنْد إِ پِيس تْرِيتِي.',
        ar: 'اختر الكلمة الصحيحة: بعد مفاوضات طويلة (negotiations)، وقع البلدان معاهدة سلام.',
        ipa: '/tʃuːz ðə kəˈrekt wɜːd ˈɑːftə lɒŋ nɪˌɡəʊʃiˈeɪʃnz ðə tuː ˈkʌntriz saɪnd ə piːs ˈtriːti/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 5: المفاوضات ومعاهدات السلام'
      },
      {
        id: 's2as_u2_lt_c06',
        num: '[06]',
        en: 'Discuss: Why is dialogue more effective than violence in solving conflicts?',
        nhqra: 'دِيسْكَاس: وَاي إِز دَايَالُوغ مُور إِفِيكْتِيڤ ذَان ڤَايُولِينس إِن سُولْڤِينغ كُونْفْـلِيكْتس؟',
        ar: 'ناقش: لماذا يعتبر الحوار أكثر فاعلية وجدوى من العنف في حل النزاعات وتجاوز الخلافات؟',
        ipa: '/dɪˈskʌs waɪ ɪz ˈdaɪəlɒɡ mɔːr ɪˈfektɪv ðæn ˈvaɪələns ɪn ˈsɒlvɪŋ ˈkɒnflɪkts/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 6: الحوار كبديل حضاري للعنف'
      },
      {
        id: 's2as_u2_lt_c07',
        num: '[07]',
        en: 'Violence breeds more violence, while dialogue opens the door to understanding.',
        nhqra: 'ڤَايُولِينس بْرِيدز مُور ڤَايُولِينس، وَايْل دَايَالُوغ أُو پِينز ذَا دُور تُو أَنْدِرْسْتَانْدِينغ.',
        ar: 'العنف لا يولد إلا مزيداً من العنف، في حين يفتح الحوار الباب نحو التفاهم والانسجام.',
        ipa: '/ˈvaɪələns briːdz mɔː ˈvaɪələns waɪl ˈdaɪəlɒɡ ˈəʊpənz ðə dɔː tuː ˌʌndəˈstændɪŋ/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 7: أثر العنف مقارنة بأثر الحوار'
      },
      {
        id: 's2as_u2_lt_c08',
        num: '[08]',
        en: 'The United Nations was created in 1945 to maintain international peace and security.',
        nhqra: 'ذِي يُونَايْتِد نِيشَنز وَاز كْرِيِيتِد إِن نَايْنْتِين فُورْتِي فَايف تُو مِينْتِين إِنْتِرْنَاشُونَال پِيس آند سِيكْيُورِيتِي.',
        ar: 'تأسست منظمة الأمم المتحدة عام 1945 بهدف حفظ السلام والأمن الدوليين.',
        ipa: '/ði juːˈnaɪtɪd ˈneɪʃnz wɒz kriˈeɪtɪd ɪn ˌnaɪnˈtiːn ˈfɔːti faɪv tuː meɪnˈteɪn ˌɪntəˈnæʃnəl piːs ænd sɪˈkjʊərəti/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 8: تأسيس هيئة الأمم المتحدة ورسالتها'
      },
      {
        id: 's2as_u2_lt_c09',
        num: '[09]',
        en: 'Human rights are the basic freedoms that every person deserves, such as life, freedom, and education.',
        nhqra: 'هْيُومَان رَايْتس آر ذَا بِيْسِيك فْرِيدُمز ذَات إِڤْرِي پِيرْسُون دِيزِيرْڤز، سَاتْش أَز لَايْف، فْرِيدُم، آند إِيجُوكِيشَن.',
        ar: 'حقوق الإنسان هي الحريات الأساسية التي يستحقها كل إنسان، كالحق في الحياة والحرية والتعليم.',
        ipa: '/ˈhjuːmən raɪts ɑː ðə ˈbeɪsɪk ˈfriːdəmz ðæt ˈevri ˈpɜːsn dɪˈzɜːvz sʌtʃ æz laɪf ˈfriːdəm ænd ˌedʒuˈkeɪʃn/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 9: تعريف حقوق الإنسان الأساسية'
      },
      {
        id: 's2as_u2_lt_c10',
        num: '[10]',
        en: 'Tolerance means accepting people even when their beliefs or customs are different from yours.',
        nhqra: 'تُولِيرَانْس مِينز أَكْسِيپْتِينغ پِيپُول إِيڤِين وِين ذِير بِلِيفْس أُور كَاسْتُمز آر دِيفِيرِينت فْرُوم يُورْز.',
        ar: 'التسامح يعني قبول الآخرين واحترامهم حتى وإن اختلفت معتقداتهم أو عاداتهم عن معتقداتك.',
        ipa: '/ˈtɒlərəns miːnz əkˈseptɪŋ ˈpiːpl ˈiːvn wen ðeə bɪˈliːfs ɔː ˈkʌstəmz ɑː ˈdɪfrənt frɒm jɔːz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 10: قيمة التسامح وقبول الاختلاف'
      },
      {
        id: 's2as_u2_lt_c11',
        num: '[11]',
        en: 'A prejudice is an unfair opinion about someone that is not based on facts or experience.',
        nhqra: 'إِ پـرِيجُودِيس إِز أَن أَنْفِير أُو پِينْيُون أَبَاوْت سَامْوَان ذَات إِز نُوت بِيْسْت أُون فَاكْتس أُور إِكْسْپِيرِيِينس.',
        ar: 'الحكم المسبق أو التعصب هو رأي جائر وغير منصف تجاه شخص ما دون الاستناد لحقائق أو تجربة واقعية.',
        ipa: '/ə ˈpredʒədɪs ɪz ən ˌʌnˈfeər əˈpɪnjən əˈbaʊt ˈsʌmwʌn ðæt ɪz nɒt beɪst ɒn fækts ɔːr ɪkˈspɪəriəns/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 11: مفهوم الحكم المسبق والتعصب'
      },
      {
        id: 's2as_u2_lt_c12',
        num: '[12]',
        en: 'Prejudices divide societies, so education is the best weapon against them.',
        nhqra: 'پـرِيجُودِيسِيز دِيفَايْد سُوسَايِتِيز، سُو إِيجُوكِيشَن إِز ذَا بِيْسْت وِيپُون أَغِينْسْت ذِيم.',
        ar: 'تؤدي الأحكام المسبقة إلى تفكيك المجتمعات وانقسامها، لذا يُعد التعليم أفضل سلاح لمكافحتها.',
        ipa: '/ˈpredʒədɪsɪz dɪˈvaɪd səˈsaɪətiz səʊ ˌedʒuˈkeɪʃn ɪz ðə best ˈwepən əˈɡenst ðem/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 12: محاربة الأحكام المسبقة بالتعليم والتنوير'
      },
      {
        id: 's2as_u2_lt_c13',
        num: '[13]',
        en: 'Complete the sentence: People should be judged by their character, not by their colour or religion.',
        nhqra: 'كُومْپـلِيت ذَا سِينْتِينس: پِيپُول شُود بِي جَادْجْد بَاي ذِير كَارَاكْتِر، نُوت بَاي ذِير كَالُور أُور رِيلِيجَن.',
        ar: 'أكمل الجملة: ينبغي الحكم على الأشخاص بناءً على أخلاقهم وشخصيتهم، لا على أساس لونهم أو دينهم.',
        ipa: '/kəmˈpliːt ðə ˈsentəns ˈpiːpl ʃʊd biː dʒʌdʒd baɪ ðeə ˈkærəktə nɒt baɪ ðeə ˈkʌlər ɔː rɪˈlɪdʒən/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 13: معيار الحكم الأخلاقي والإنساني'
      },
      {
        id: 's2as_u2_lt_c14',
        num: '[14]',
        en: 'What can young people do to promote peace in their schools and neighbourhoods?',
        nhqra: 'وَات كَان يَانغ پِيپُول دُو تُو پـرُومُوت پِيس إِن ذِير سْكُولز آند نِيبُورهُودز؟',
        ar: 'ما الذي يمكن أن يقدمه الشباب والناشئة لتعزيز ثقافة السلام في مدارسهم وأحيائهم السكنية؟',
        ipa: '/wɒt kæn jʌŋ ˈpiːpl duː tuː prəˈməʊt piːs ɪn ðeə skuːlz ænd ˈneɪbəhʊdz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 14: دور الشباب في ترسيخ السلام المدرسي والمجتمعي'
      },
      {
        id: 's2as_u2_lt_c15',
        num: '[15]',
        en: 'Coexistence is living together peacefully despite differences in religion, language, or culture.',
        nhqra: 'كُوإِغْزِيسْتِينس إِز لِيڤِينغ تُوغِيذِر پِيسْفُولِي دِيسْپَايت دِيفِيرِينسِيز إِن رِيلِيجَن، لَانْغْوِيدْج، أُور كَالْتْشُر.',
        ar: 'التعايش السلمي هو العيش معاً في وئام وأمان على الرغم من الاختلافات في الدين واللغة والثقافة.',
        ipa: '/ˌkəʊɪɡˈzɪstəns ɪz ˈlɪvɪŋ təˈɡeðə ˈpiːsflli dɪˈspaɪt ˈdɪfrənsɪz ɪn rɪˈlɪdʒən ˈlæŋɡwɪdʒ ɔː ˈkʌltʃə/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 15: تعريف التعايش السلمي والتعدد الثقافي'
      },
      {
        id: 's2as_u2_lt_c16',
        num: '[16]',
        en: "Algeria's history shows that dialogue and national reconciliation can heal deep wounds.",
        nhqra: 'أَلْجِيرِيَاز هِيسْتُورِي شُوز ذَات دَايَالُوغ آند نَاشُونَال رِيكُونْسِيلِيِيشَن كَان هِيل دِيپ وُونْدز.',
        ar: 'يُبين تاريخ الجزائر أن الحوار الصادق والمصالحة الوطنية قادران على تضميد أعمق الجراح.',
        ipa: '/ælˈdʒɪəriəz ˈhɪstri ʃəʊz ðæt ˈdaɪəlɒɡ ænd ˈnæʃnəl ˌrekənsɪliˈeɪʃn kæn hiːl diːp wuːndz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 16: تجربة المصالحة الوطنية في الجزائر'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: معاهدات الهدنة، العمل الإنساني والمبني للمجهول (Humanitarian Aid & Passive)
  // الجمل 17 إلى 31 (15 جملة)
  // =========================================================================
  {
    id: 's2as_u2_lettres_l2_humanitarian_aid_passive',
    name: '02 - Ceasefires, Humanitarian Aid, Non-Violence & The Passive Voice',
    category: 'السداسي الأول-الثاني • 2AS آداب ولغات • Unit 2: Make Peace',
    icon: '🤝',
    description: 'الهدنة ووقف إطلاق النار، الهلال والصليب الأحمر، قضية اللاجئين، قادة اللاعنف (غاندي ومارتن لوثر كينغ)، وقواعد المبني للمجهول (Passive Voice).',
    academicModule: 'Unit 2: Make Peace • Part 2: Humanitarian Action & Passive Voice (Sentences 17 - 31)',
    academicSource: 'Getting Through 2AS — Unit 2: Make Peace (آداب ولغات)',
    grammarNotes: 'صياغة المبني للمجهول: Subject + be (في نفس زمن الجملة) + Past Participle.',
    practiceTip: 'استخدم المبني للمجهول عندما يكون الفعل أو الحدث أكثر أهمية من الفاعل، مثل: The treaty was signed in Paris.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_lt_c17',
        num: '[17]',
        en: 'A ceasefire is an agreement to stop fighting for a period of time.',
        nhqra: 'إِ سِيسْفَايِر إِز أَن أُوغْرِيمِينت تُو سْتُوپ فَايْتِينغ فُور إِ پِيرِيُود أُوف تَايْم.',
        ar: 'وقف إطلاق النار (الهدنة) هو اتفاق بين الأطراف المتحاربة على تعليق القتال لفترة زمنية محددة.',
        ipa: '/ə ˈsiːsfaɪə ɪz ən əˈɡriːmənt tuː stɒp ˈfaɪtɪŋ fɔːr ə ˈpɪəriəd ɒv taɪm/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 17: تعريف الهدنة ووقف إطلاق النار (Ceasefire)'
      },
      {
        id: 's2as_u2_lt_c18',
        num: '[18]',
        en: 'The Red Cross and the Red Crescent provide humanitarian aid in conflict zones.',
        nhqra: 'ذَا رِيد كْرُوس آند ذَا رِيد كْرِيسِينت پـرُوڤَايْد هْيُومَانِيتِيرِيَان إِيد إِن كُونْفْـلِيكْت زُونز.',
        ar: 'تقدم منظمتا الصليب الأحمر والهلال الأحمر المساعدات الإنسانية والإغاثية في مناطق النزاعات والحروب.',
        ipa: '/ðə red krɒs ænd ðə red ˈkreznt prəˈvaɪd hjuːˌmænɪˈteəriən eɪd ɪn ˈkɒnflɪkt zəʊnz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 18: دور الهلال الأحمر والصليب الأحمر'
      },
      {
        id: 's2as_u2_lt_c19',
        num: '[19]',
        en: 'War causes destruction, displacement, and suffering that last for generations.',
        nhqra: 'وُور كُوزِيز دِيسْتْرَاكْشَن، دِيسْپـلِيسْمِينت، آند سَافِرِينغ ذَات لَاسْت فُور جِينِيرِيشَنز.',
        ar: 'تتسبب الحرب في الدمار والتهجير القسري ومعاناة إنسانية تستمر آثارها لأجيال متعاقبة.',
        ipa: '/wɔː ˈkɔːzɪz dɪˈstrʌkʃn dɪsˈpleɪsmənt ænd ˈsʌfərɪŋ ðæt lɑːst fɔː ˌdʒenəˈreɪʃnz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 19: العواقب الكارثية والمدمرة للحروب'
      },
      {
        id: 's2as_u2_lt_c20',
        num: '[20]',
        en: 'Refugees are people who leave their homes because of war, violence, or persecution.',
        nhqra: 'رِيفْيُوجِيز آر پِيپُول هُو لِيڤ ذِير هُومز بِيكُوز أُوف وُور، ڤَايُولِينس، أُور پِيرْسِيكْيُوشَن.',
        ar: 'اللاجئون هم أشخاص اضطروا لترك ديارهم وأوطانهم بسبب ويلات الحرب أو العنف أو الاضطهاد.',
        ipa: '/ˌrefjuˈdʒiːz ɑː ˈpiːpl huː liːv ðeə həʊmz bɪˈkɒz ɒv wɔː ˈvaɪələns ɔː ˌpɜːsɪˈkjuːʃn/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 20: التعريف القانوني والإنساني للاجئ (Refugee)'
      },
      {
        id: 's2as_u2_lt_c21',
        num: '[21]',
        en: "Which of these words is a synonym of 'war'? A) harmony B) conflict C) peace D) treaty.",
        nhqra: 'وِيتش أُوف ذِيز وِيرْدز إِز إِ سِينُونِيم أُوف وُور؟ B) كُونْفْـلِيكْت.',
        ar: 'أي من الكلمات الآتية مرادف لكلمة "war" (حرب)؟ الإجابة الصحيحة هي (B: conflict).',
        ipa: '/wɪtʃ ɒv ðiːz wɜːdz ɪz ə ˈsɪnənɪm ɒv wɔː ˈkɒnflɪkt/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 21: تمرين المفردات والمرادفات'
      },
      {
        id: 's2as_u2_lt_c22',
        num: '[22]',
        en: 'A peace treaty is a formal agreement that officially ends a war.',
        nhqra: 'إِ پِيس تْرِيتِي إِز إِ فُورْمَال أُوغْرِيمِينت ذَات أُوفِيشَالِي إِيندز إِ وُور.',
        ar: 'معاهدة السلام هي اتفاق رسمي وموثق يضع حداً للحرب والنزاع المسلح بصفة قانونية.',
        ipa: '/ə piːs ˈtriːti ɪz ə ˈfɔːml əˈɡriːmənt ðæt əˈfɪʃəli endz ə wɔː/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 22: تعريف معاهدة السلام الرسمية (Peace Treaty)'
      },
      {
        id: 's2as_u2_lt_c23',
        num: '[23]',
        en: 'The Nobel Peace Prize honours people who have worked hard to promote peace.',
        nhqra: 'ذَا نُوبِل پِيس پـرَايز أُونُورز پِيپُول هُو هَاڤ وِيرْكْد هَارْد تُو پـرُومُوت پِيس.',
        ar: 'تُكرّم جائزة نوبل للسلام الشخصيات والهيئات التي بذلت جهوداً استثنائية لتعزيز السلام العالمي.',
        ipa: '/ðə nəʊˈbel piːs praɪz ˈɒnəz ˈpiːpl huː hæv wɜːkt hɑːd tuː prəˈməʊt piːs/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 23: جائزة نوبل للسلام'
      },
      {
        id: 's2as_u2_lt_c24',
        num: '[24]',
        en: 'Martin Luther King fought for civil rights using non-violent methods only.',
        nhqra: 'مَارْتِين لُو ثِر كِينغ فُوت فُور سِيڤِيل رَايْتس يُوزِينغ نُون ڤَايُولِينت مِيثُودز أُونْلِي.',
        ar: 'ناضل مارتن لوثر كينغ من أجل الحقوق المدنية متبعاً الأساليب السلمية واللاعنفية فقط.',
        ipa: '/ˈmɑːtɪn ˈluːθə kɪŋ fɔːt fɔː ˈsɪvl raɪts ˈjuːzɪŋ nɒn ˈvaɪələnt ˈmeθədz ˈəʊnli/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 24: كفاح مارتن لوثر كينغ السلمي'
      },
      {
        id: 's2as_u2_lt_c25',
        num: '[25]',
        en: "Mahatma Gandhi led India's independence movement through peaceful resistance.",
        nhqra: 'مَاهَاتْمَا غَانْدِي لِيد إِنْدِيَاز إِنْدِيپِينْدِينس مُوڤْمِينت ثْرُو پِيسْفُول رِيزِيسْتَانْس.',
        ar: 'قاد المهاتما غاندي حركة استقلال الهند عبر منهج المقاومة السلمية والعصيان المدني.',
        ipa: '/məˈhætmə ˈɡɑːndi led ˈɪndiəz ˌɪndɪˈpendəns ˈmuːvmənt θruː ˈpiːsfl rɪˈzɪstəns/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 25: المهاتما غاندي والمقاومة السلمية'
      },
      {
        id: 's2as_u2_lt_c26',
        num: '[26]',
        en: 'Non-violence is the policy of using peaceful methods rather than force to achieve political goals.',
        nhqra: 'نُون ڤَايُولِينس إِز ذَا پُولِيسِي أُوف يُوزِينغ پِيسْفُول مِيثُودز رَاذِر ذَان فُورْس تُو أَتْشِيڤ پُولِيتِيكَال غُولز.',
        ar: 'اللاعنف هو نهج ومبدأ يعتمد الوسائل السلمية بدلاً من القوة لتحقيق الأهداف والمطالب السياسية.',
        ipa: '/nɒn ˈvaɪələns ɪz ðə ˈpɒləsi ɒv ˈjuːzɪŋ ˈpiːsfl ˈmeθədz ˈrɑːðə ðæn fɔːs tuː əˈtʃiːv pəˈlɪtɪkl ɡəʊlz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 26: تعريف مبدأ اللاعنف (Non-violence)'
      },
      {
        id: 's2as_u2_lt_c27',
        num: '[27]',
        en: 'Rewrite using the passive: People elected a new leader. → A new leader was elected.',
        nhqra: 'رِيرَايت يُوزِينغ ذَا پَاسِيڤ: پِيپُول إِلِيكْتِد إِ نْيُو لِيدِر. → إِ نْيُو لِيدِر وَاز إِلِيكْتِد.',
        ar: 'أعد الكتابة بالمبني للمجهول: "انتخب الناس قائداً جديداً" → "تم انتخاب قائد جديد".',
        ipa: '/ˌriːˈraɪt ˈjuːzɪŋ ðə ˈpæsɪv ˈpiːpl ɪˈlektɪd ə njuː ˈliːdə ə njuː ˈliːdə wɒz ɪˈlektɪd/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 27: تحويل الجملة إلى صيغة المبني للمجهول'
      },
      {
        id: 's2as_u2_lt_c28',
        num: '[28]',
        en: 'The passive voice is often used in news reports when the action is more important than the doer.',
        nhqra: 'ذَا پَاسِيڤ ڤُويس إِز أُوفِين يُوزْد إِن نْيُوز رِيپُورْتس وِين ذِي أَاكْشَن إِز مُور إِيمْپُورْتَانت ذَان ذَا دُوإِر.',
        ar: 'تُستخدم صيغة المبني للمجهول كثيراً في التقارير الإخبارية عندما يكون الفعل والحدث أهم من الفاعل.',
        ipa: '/ðə ˈpæsɪv vɔɪs ɪz ˈɒfn juːzd ɪn njuːz rɪˈpɔːts wen ði ˈækʃn ɪz mɔːr ɪmˈpɔːtnt ðæn ðə ˈduːə/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 28: الوظيفة التداولية للمبني للمجهول في الصحافة'
      },
      {
        id: 's2as_u2_lt_c29',
        num: '[29]',
        en: 'Active: The mediator solved the problem. Passive: The problem was solved by the mediator.',
        nhqra: 'أَاكْتِيڤ: ذَا مِيدِيِيتُور سُولْڤْد ذَا پـرُوبْـلِيم. پَاسِيڤ: ذَا پـرُوبْـلِيم وَاز سُولْڤْد بَاي ذَا مِيدِيِيتُور.',
        ar: 'المبني للمعلوم: حل الوسيط المشكلة. المبني للمجهول: حُلّت المشكلة على يد الوسيط.',
        ipa: '/ˈæktɪv ðə ˈmiːdieɪtə sɒlvd ðə ˈprɒbləm ˈpæsɪv ðə ˈprɒbləm wɒz sɒlvd baɪ ðə ˈmiːdieɪtə/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 29: مقارنة بين المبني للمعلوم والمبني للمجهول'
      },
      {
        id: 's2as_u2_lt_c30',
        num: '[30]',
        en: 'Turn into the passive: They signed the treaty in Paris. → The treaty was signed in Paris.',
        nhqra: 'تِيرْن إِنْتُو ذَا پَاسِيڤ: ذِي سَايْنْد ذَا تْرِيتِي إِن پَارِيس. → ذَا تْرِيتِي وَاز سَايْنْد إِن پَارِيس.',
        ar: 'حوّل للمبني للمجهول: "وقعوا المعاهدة في باريس" → "وُقّعت المعاهدة في باريس".',
        ipa: '/tɜːn ˈɪntuː ðə ˈpæsɪv ðeɪ saɪnd ðə ˈtriːti ɪn ˈpærɪs ðə ˈtriːti wɒz saɪnd ɪn ˈpærɪs/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 30: تطبيق تحويل معاهدات السلام للمجهول'
      },
      {
        id: 's2as_u2_lt_c31',
        num: '[31]',
        en: 'Choose the correct passive form: The refugees were helped by local volunteers.',
        nhqra: 'تْشُوز ذَا كُورِيكْت پَاسِيڤ فُورْم: ذَا رِيفْيُوجِيز وِير هِيلْپْت بَاي لُوكَال ڤُولُونْتِيرز.',
        ar: 'اختر الصيغة الصحيحة للمجهول: قُدمت المساعدة للاجئين (were helped) من قبل متطوعين محليين.',
        ipa: '/tʃuːz ðə kəˈrekt ˈpæsɪv fɔːm ðə ˌrefjuˈdʒiːz wɜː helpt baɪ ˈləʊkl ˌvɒlənˈtɪəz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 31: مطابقة صيغة المجهول مع الجمع (were helped)'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: إبداء الرأي، أساليب الإقناع واشتقاق الكلمات (Opinions & Word Formation)
  // الجمل 32 إلى 45 (14 جملة)
  // =========================================================================
  {
    id: 's2as_u2_lettres_l3_opinions_persuasion_prefixes',
    name: '03 - Debating Skills, Polite Disagreement & Word Formation (Prefixes)',
    category: 'السداسي الأول-الثاني • 2AS آداب ولغات • Unit 2: Make Peace',
    icon: '🗣️',
    description: 'مهارات التعبير عن الرأي، الاتفاق والاعتراض المهذب، الإقناع واقتراح المبادرات السلمية، مع دراسة اللواحق والسوابق (Prefixes: dis-, in-, non-) لتوليد الأضداد.',
    academicModule: 'Unit 2: Make Peace • Part 3: Opinion, Polite Disagreement & Prefixation (Sentences 32 - 45)',
    academicSource: 'Getting Through 2AS — Unit 2: Make Peace (آداب ولغات)',
    grammarNotes: 'صياغة الأضداد بالبادئات: agree/disagree, tolerance/intolerance, violence/non-violence.',
    practiceTip: 'استخدم صيغ الحوار الدبلوماسي: I see your point, but...، و Why don\'t we organize a peace day?.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_lt_c32',
        num: '[32]',
        en: "Expressing opinions is essential when debating: 'I strongly believe that...', 'It seems to me that...'.",
        nhqra: 'إِكْسْپـرِيسِينغ أُو پِينْيُونز إِز إِسِينْشَال وِين دِيبِيتِينغ: آي سْتْرُونغْلِي بِلِيڤ ذَات...، إِت سِيمز تُو مِي ذَات...',
        ar: 'يعد التعبير عن الرأي ركيزة أساسية أثناء المناظرات: "أعتقد جازماً أن..."، "يبدو لي أن...".',
        ipa: '/ɪkˈspresɪŋ əˈpɪnjənz ɪz ɪˈsenʃl wen dɪˈbeɪtɪŋ aɪ ˈstrɒŋli bɪˈliːv ðæt ɪt siːmz tuː miː ðæt/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 32: عبارات التعبير عن الرأي في المناظرات'
      },
      {
        id: 's2as_u2_lt_c33',
        num: '[33]',
        en: 'In my opinion, children should learn about peace education from a very young age.',
        nhqra: 'إِن مَاي أُو پِينْيُون، تْشِيلْدْرِين شُود لِيرْن أَبَاوْت پِيس إِيجُوكِيشَن فْرُوم إِ ڤِيرِي يَانغ إِيدْج.',
        ar: 'في رأيي، ينبغي للأطفال أن يتعلموا مبادئ التربية على السلام والتسامح منذ نعومة أظفارهم.',
        ipa: '/ɪn maɪ əˈpɪnjən ˈtʃɪldrən ʃʊd lɜːn əˈbaʊt piːs ˌedʒuˈkeɪʃn frɒm ə ˈveri jʌŋ eɪdʒ/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 33: إبداء الرأي حول التربية على السلام'
      },
      {
        id: 's2as_u2_lt_c34',
        num: '[34]',
        en: "Agreeing: 'I agree with you', 'That's a good point', 'Exactly'.",
        nhqra: 'أُوغْرِيِينغ: آي أُوغْرِي وِذ يُو، ذَاتس إِ غُود پُو يْنْت، إِغْزَاكْتْلِي.',
        ar: 'التعبير عن الموافقة: "أنا أتفق معك تماماً"، "هذه نقطة وجيهة جداً"، "بالضبط".',
        ipa: '/əˈɡriːɪŋ aɪ əˈɡriː wɪð juː ðæts ə ɡʊd pɔɪnt ɪɡˈzæktli/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 34: عبارات التعبير عن الموافقة والتأييد'
      },
      {
        id: 's2as_u2_lt_c35',
        num: '[35]',
        en: "Disagreeing politely: 'I see your point, but...', 'I'm afraid I don't agree because...'.",
        nhqra: 'دِيسَاغْرِيِينغ پُولَايْتْلِي: آي سِي يُور پُو يْنْت، بَات...، آيـم أَفْرِيد آي دُونْت أُوغْرِي بِيكُوز...',
        ar: 'الاعتراض بأدب ولباقة: "أتفهم وجهة نظرك، ولكن..."، "أخشى أنني لا أوافق الرأي لأن...".',
        ipa: '/ˌdɪsəˈɡriːɪŋ pəˈlaɪtli aɪ siː jɔː pɔɪnt bʌt aɪm əˈfreɪd aɪ dəʊnt əˈɡriː bɪˈkɒz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 35: أسلوب الاعتراض الدبلوماسي والمهذب'
      },
      {
        id: 's2as_u2_lt_c36',
        num: '[36]',
        en: 'Role-play a dialogue between two students who disagree about school uniforms.',
        nhqra: 'رُول پـلِي إِ دَايَالُوغ بِيـتْوِين تُو سْتْيُودِينْتس هُو دِيسَاغْرِي أَبَاوْت سْكُول يُونِيفُورْمز.',
        ar: 'مثل حواراً وتبادل أدوار بين تلميذين يختلفان في الرأي حول فرض الزي المدرسي الموحد.',
        ipa: '/ˈrəʊlpleɪ ə ˈdaɪəlɒɡ bɪˈtwiːn tuː ˈstjuːdnts huː ˌdɪsəˈɡriː əˈbaʊt skuːl ˈjuːnɪfɔːmz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 36: نشاط لعب الأدوار والتعبير عن الاختلاف'
      },
      {
        id: 's2as_u2_lt_c37',
        num: '[37]',
        en: 'Persuading means convincing someone to accept your point of view using arguments.',
        nhqra: 'پِيرْسْوِيدِينغ مِينز كُونْڤِينْسِينغ سَامْوَان تُو أَكْسِيپْت يُور پُو يْنْت أُوف ڤْيُو يُوزِينغ آرْغْيُومِينْتس.',
        ar: 'الإقناع يعني جعل شخص ما يقتنع بوجهة نظرك ويتبناها بالاعتماد على الحجج والبراهين المنطقية.',
        ipa: '/pəˈsweɪdɪŋ miːnz kənˈvɪnsɪŋ ˈsʌmwʌn tuː əkˈsept jɔː pɔɪnt ɒv vjuː ˈjuːzɪŋ ˈɑːɡjumənts/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 37: مفهوم الإقناع والحجاج المنطقي'
      },
      {
        id: 's2as_u2_lt_c38',
        num: '[38]',
        en: 'Give three arguments to convince your classmates that peace starts at home.',
        nhqra: 'غِيڤ ثْرِي آرْغْيُومِينْتس تُو كُونْڤِينْس يُور كْـلَاسْمِيتس ذَات پِيس سْتَارْتس أَت هُوم.',
        ar: 'قدم ثلاث حجج مقنعة لزملائك في القسم تؤكد أن السلام ينبع أولاً من داخل البيت والأسرة.',
        ipa: '/ɡɪv θriː ˈɑːɡjumənts tuː kənˈvɪns jɔː ˈklɑːsmeɪts ðæt piːs stɑːts æt həʊm/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 38: صياغة الحجج حول منطلق السلام الأسري'
      },
      {
        id: 's2as_u2_lt_c39',
        num: '[39]',
        en: "Suggesting: 'Why don't we organize a peace day at school?' 'Let's invite a speaker.'",
        nhqra: 'سَاجِيسْتِينغ: وَاي دُونْت وِي أُورْغَانَايز إِ پِيس دِي أَت سْكُول؟ لِيتس إِنْڤَايت إِ سْپِيكِر.',
        ar: 'تقديم المقترحات: "لِمَ لا ننظم يوماً للسلام في مدرستنا؟"، "دعونا نوجه دعوة لمحاضر مختص".',
        ipa: '/səˈdʒestɪŋ waɪ dəʊnt wiː ˈɔːɡənaɪz ə piːs deɪ æt skuːl lets ɪnˈvaɪt ə ˈspiːkə/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 39: صياغة الاقتراحات والمبادرات الصفية'
      },
      {
        id: 's2as_u2_lt_c40',
        num: '[40]',
        en: 'Reconciliation is the process of becoming friendly again after a disagreement.',
        nhqra: 'رِيكُونْسِيلِيِيشَن إِز ذَا پـرُوسِيس أُوف بِيكَامِينغ فْرِينْدْلِي أَغِين أَفْتِر إِ دِيسَاغْرِيمِينت.',
        ar: 'المصالحة والوفاق هي مسار استعادة المودة والعلاقات الطيبة مجدداً بعد وقوع خلاف أو نزاع.',
        ipa: '/ˌrekənsɪliˈeɪʃn ɪz ðə ˈprəʊses ɒv bɪˈkʌmɪŋ ˈfrendli əˈɡen ˈɑːftər ə ˌdɪsəˈɡriːmənt/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 40: تعريف المصالحة وبناء الثقة (Reconciliation)'
      },
      {
        id: 's2as_u2_lt_c41',
        num: '[41]',
        en: 'Forgiveness is a powerful tool that frees both the victim and the offender.',
        nhqra: 'فُورْغِيڤْنِيس إِز إِ پَاوِيرْفُول تُول ذَات فْرِيز بُوث ذَا ڤِيكْتِيم آند ذِي أُوفِينْدِر.',
        ar: 'التسامح والصفح أداة قوية ونافذة تحرر الضحية والجاني معاً من قيود الأحقاد.',
        ipa: '/fəˈɡɪvnəs ɪz ə ˈpaʊəfl tuːl ðæt friːz bəʊθ ðə ˈvɪktɪm ænd ði əˈfendə/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 41: أثر التسامح والعفو النفسي والاجتماعي'
      },
      {
        id: 's2as_u2_lt_c42',
        num: '[42]',
        en: 'Match the words to their opposites: war/peace, hatred/love, conflict/harmony, enemy/friend.',
        nhqra: 'مَاتْش ذَا وِيرْدز تُو ذِير أُو پُوزِيتس: وُور/پِيس، هِيـتْرِد/لَاڤ، كُونْفْـلِيكْت/هَارْمُونِي، إِنِيمِي/فْرِينْد.',
        ar: 'طابق الكلمات بأضدادها: حرب/سلام، كراهية/محبة، نزاع/انسجام وتناغم، عدو/صديق.',
        ipa: '/mætʃ ðə wɜːdz tuː ðeər ˈɒpəzɪts wɔː piːs ˈheɪtrɪd lʌv ˈkɒnflɪkt ˈhɑːməni ˈenəmi frend/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 42: ثنائيات الأضداد في معجم السلام والنزاع'
      },
      {
        id: 's2as_u2_lt_c43',
        num: '[43]',
        en: "Word formation: The noun of 'reconcile' is 'reconciliation'; the adjective is 'reconcilable'.",
        nhqra: 'وِيرْد فُورْمِيشَن: ذَا نَاوْن أُوف رِيكُونْسَايْل إِز رِيكُونْسِيلِيِيشَن؛ ذِي أَدْجِيكْتِيڤ إِز رِيكُونْسَايْلَابِل.',
        ar: 'اشتقاق الكلمات: الاسم من الفعل reconcile (يصالح) هو reconciliation (مصالحة) والصفة reconcilable (قابل للمصالحة).',
        ipa: '/wɜːd fɔːˈmeɪʃn ðə naʊn ɒv ˈrekənsaɪl ɪz ˌrekənsɪliˈeɪʃn ði ˈædʒɪktɪv ɪz ˌrekənˈsaɪləbl/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 43: الاشتقاق اللغوي لمفردات المصالحة'
      },
      {
        id: 's2as_u2_lt_c44',
        num: '[44]',
        en: 'Add the correct prefix to form antonyms: agree → disagree, tolerance → intolerance, violence → non-violence.',
        nhqra: 'أَاد ذَا كُورِيكْت پـرِيفِيكْس تُو فُورْم أَنْتُونِيمز: أُوغْرِي → دِيسَاغْرِي، تُولِيرَانْس → إِنْتُولِيرَانْس، ڤَايُولِينس → نُون ڤَايُولِينس.',
        ar: 'أضف البادئة المناسبة لتكوين الأضداد: agree تصبح disagree، و tolerance تصبح intolerance، و violence تصبح non-violence.',
        ipa: '/æd ðə kəˈrekt ˈpriːfɪks tuː fɔːm ˈæntənɪmz əˈɡriː ˌdɪsəˈɡriː ˈtɒlərəns ɪnˈtɒlərəns ˈvaɪələns nɒn ˈvaɪələns/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 44: استخدام البوادئ لتوليد الأضداد (Prefixation)'
      },
      {
        id: 's2as_u2_lt_c45',
        num: '[45]',
        en: "The prefix 'dis-' changes the meaning of a word to its opposite, as in 'appear / disappear'.",
        nhqra: 'ذَا پـرِيفِيكْس دِيس تْشِينْدجِز ذَا مِينِينغ أُوف إِ وِيرْد تُو إِتس أُو پُوزِيت، أَز إِن أَاپِير / دِيسَاپِير.',
        ar: 'تغير البادئة "dis-" معنى الكلمة إلى ضدها تماماً، تماماً كما في: appear (يظهر) / disappear (يختفي).',
        ipa: '/ðə ˈpriːfɪks dɪs tʃeɪndʒɪz ðə ˈmiːnɪŋ ɒv ə wɜːd tuː ɪts ˈɒpəzɪt æz ɪn əˈpɪə ˌdɪsəˈpɪə/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 45: الوظيفة الدلالية للبادئة dis-'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: أفعال الإلزام، النصيحة والنبر الصوتي (Modals & Word Stress)
  // الجمل 46 إلى 59 (14 جملة)
  // =========================================================================
  {
    id: 's2as_u2_lettres_l4_modals_word_stress',
    name: '04 - Modals of Obligation, Advice & Word/Emphatic Stress',
    category: 'السداسي الأول-الثاني • 2AS آداب ولغات • Unit 2: Make Peace',
    icon: '🎙️',
    description: 'كتابة الخطاب السلمي، أفعال الإلزام والواجب (must, have to)، أفعال النصيحة والتوجيه (should, shouldn\'t)، وقواعد النبر في الأسماء والنبر التوكيدي (Emphatic Stress).',
    academicModule: 'Unit 2: Make Peace • Part 4: Modals of Duty, Advice & Phonological Stress (Sentences 46 - 59)',
    academicSource: 'Getting Through 2AS — Unit 2: Make Peace (آداب ولغات)',
    grammarNotes: 'Must/have to للواجب القاطع، should/shouldn\'t للنصيحة الأخلاقية، والنبر على المقطع الأول في الأسماء الثنائية المقاطع.',
    practiceTip: 'انتبه للنبر التوكيدي: نبر كلمة معينة يغير دلالة الجملة بالكامل، مثل: I didn\'t say SHE stole the money.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_lt_c46',
        num: '[46]',
        en: 'Write a speech for Peace Day at your school using persuasive language and modal verbs.',
        nhqra: 'رَايت إِ سْپِيتش فُور پِيس دِي أَت يُور سْكُول يُوزِينغ پِيرْسْوِيسِيڤ لَانْغْوِيدْج آند مُودَال ڤِيرْبز.',
        ar: 'اكتب خطاباً بمناسبة يوم السلام في مدرستك مستخدماً لغة إقناعية وأفعال المودال المناسبة.',
        ipa: '/raɪt ə spiːtʃ fɔː piːs deɪ æt jɔː skuːl ˈjuːzɪŋ pəˈsweɪsɪv ˈlæŋɡwɪdʒ ænd ˈməʊdl vɜːbz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 46: كتابة خطاب يوم السلام المدرسي'
      },
      {
        id: 's2as_u2_lt_c47',
        num: '[47]',
        en: "Begin your speech with 'Ladies and gentlemen' and end with 'Thank you for listening'.",
        nhqra: 'بِيغِين يُور سْپِيتش وِذ لِيدِيز آند جِينْتِيلْمِين آند إِيند وِذ ثَانك يُو فُور لِيسِينِينغ.',
        ar: 'ابدأ خطابك بعبارة "سيداتي وسادتي" واختتمه بقولك "شكراً جزيلاً لحسن استماعكم".',
        ipa: '/bɪˈɡɪn jɔː spiːtʃ wɪð ˈleɪdiz ænd ˈdʒentlmən ænd end wɪð θæŋk juː fɔː ˈlɪsnɪŋ/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 47: البنية الافتتاحية والختامية للخطاب الرسمي'
      },
      {
        id: 's2as_u2_lt_c48',
        num: '[48]',
        en: "Modals of obligation: 'must' and 'have to' express strong necessity or duty.",
        nhqra: 'مُودَالز أُوف أُوبْـلِيغِيشَن: مَاسْت آند هَاڤ تُو إِكْسْپـرِيس سْتْرُونغ نِسِيسِيتِي أُور دْيُوتِي.',
        ar: 'أفعال الإلزام: يعبر الفعلان "must" و "have to" عن الضرورة الحتمية أو الواجب القانوني والأخلاقي الصارم.',
        ipa: '/ˈməʊdlz ɒv ˌɒblɪˈɡeɪʃn mʌst ænd hæv tuː ɪkˈspres strɒŋ nɪˈsesəti ɔː ˈdjuːti/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 48: قاعدة أفعال الإلزام والضرورة'
      },
      {
        id: 's2as_u2_lt_c49',
        num: '[49]',
        en: 'We must respect others if we want them to respect us in return.',
        nhqra: 'وِي مَاسْت رِيسْپِيكْت أَذِيرز إِف وِي وُونْت ذِيم تُو رِيسْپِيكْت أَاْس إِن رِيتِيرْن.',
        ar: 'يجب علينا احترام الآخرين بالضرورة إذا أردنا منهم أن يبادلونا الاحترام في المقابل.',
        ipa: '/wiː mʌst rɪˈspekt ˈʌðəz ɪf wiː wɒnt ðem tuː rɪˈspekt ʌs ɪn rɪˈtɜːn/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 49: توظيف must للتعبير عن الواجب المتبادل'
      },
      {
        id: 's2as_u2_lt_c50',
        num: '[50]',
        en: 'Countries have to respect international law to avoid conflicts.',
        nhqra: 'كَانْتْرِيز هَاڤ تُو رِيسْپِيكْت إِنْتِرْنَاشُونَال لُو تُو أَڤُويد كُونْفْـلِيكْتس.',
        ar: 'يتوجب على الدول احترام القانون الدولي وتطبيقه لتجنب النزاعات والحروب.',
        ipa: '/ˈkʌntriz hæv tuː rɪˈspekt ˌɪntəˈnæʃnəl lɔː tuː əˈvɔɪd ˈkɒnflɪkts/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 50: توظيف have to للإلزام الخارجي والقانوني'
      },
      {
        id: 's2as_u2_lt_c51',
        num: '[51]',
        en: "Modals of advice: 'should' and 'shouldn't' tell us what is the right thing to do.",
        nhqra: 'مُودَالز أُوف أَدْڤَايس: شُود آند شُودْنْت تِيل أَاْس وَات إِز ذَا رَايت ثِينغ تُو دُو.',
        ar: 'أفعال النصيحة: يرشدنا الفعلان "should" و "shouldn\'t" إلى التصرف الصائب والمستحب فعله أو اجتنابه.',
        ipa: '/ˈməʊdlz ɒv ədˈvaɪs ʃʊd ænd ˈʃʊdnt tel ʌs wɒt ɪz ðə raɪt θɪŋ tuː duː/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 51: وظيفة should و shouldn\'t في تقديم النصح'
      },
      {
        id: 's2as_u2_lt_c52',
        num: '[52]',
        en: "Children shouldn't be exposed to violent films or video games.",
        nhqra: 'تْشِيلْدْرِين شُودْنْت بِي إِكْسْپُوزْد تُو ڤَايُولِينت فِيلْمز أُور ڤِيدِيُو غِيمز.',
        ar: 'ينبغي ألا يتعرض الأطفال لمشاهدة الأفلام العنيفة أو ألعاب الفيديو القتالية.',
        ipa: '/ˈtʃɪldrən ˈʃʊdnt biː ɪkˈspəʊzd tuː ˈvaɪələnt fɪlmz ɔː ˈvɪdiəʊ ɡeɪmz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 52: نصيحة وقائية للأطفال من مظاهر العنف'
      },
      {
        id: 's2as_u2_lt_c53',
        num: '[53]',
        en: 'Give advice: My friend is always fighting with his classmates. What should he do?',
        nhqra: 'غِيڤ أَدْڤَايس: مَاي فْرِينْد إِز أُولْوِيز فَايْتِينغ وِذ هِيز كْـلَاسْمِيتس. وَات شُود هِي دُو؟',
        ar: 'قدم نصيحة: صديقي يتشاجر دائماً مع زملائه في الصف، فماذا ينبغي عليه أن يفعل؟',
        ipa: '/ɡɪv ədˈvaɪs maɪ frend ɪz ˈɔːlweɪz ˈfaɪtɪŋ wɪð hɪz ˈklɑːsmeɪts wɒt ʃʊd hiː duː/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 53: نشاط تقديم النصح لحل النزاعات الصفية'
      },
      {
        id: 's2as_u2_lt_c54',
        num: '[54]',
        en: 'Complete with should/shouldn\'t: You should apologize when you make a mistake.',
        nhqra: 'كُومْپـلِيت وِذ شُود/شُودْنْت: يُو شُود أَا پُولُوجَايز وِين يُو مِيك إِ مِيسْتِيك.',
        ar: 'أكمل بـ should أو shouldn\'t: ينبغي عليك أن تعتذر عندما ترتكب خطأ ما.',
        ipa: '/kəmˈpliːt wɪð ʃʊd ˈʃʊdnt juː ʃʊd əˈpɒlədʒaɪz wen juː meɪk ə mɪˈsteɪk/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 54: ثقافة الاعتذار والاعتراف بالخطأ'
      },
      {
        id: 's2as_u2_lt_c55',
        num: '[55]',
        en: 'Word stress is important: in two-syllable nouns, stress usually falls on the first syllable.',
        nhqra: 'وِيرْد سْتْرِيس إِز إِيمْپُورْتَانت: إِن تُو سِيلَابِل نَاوْنْز، سْتْرِيس يُوجُوالِي فُولز أُون ذَا فِيرْسْت سِيلَابِل.',
        ar: 'النبر اللفظي بالغ الأهمية: في الأسماء المكونة من مقطعين، يقع النبر عادةً على المقطع الصوتي الأول.',
        ipa: '/wɜːd stres ɪz ɪmˈpɔːtnt ɪn tuː ˈsɪləbl naʊnz stres ˈjuːʒuəli fɔːlz ɒn ðə fɜːst ˈsɪləbl/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 55: قاعدة النبر في الأسماء ثنائية المقاطع'
      },
      {
        id: 's2as_u2_lt_c56',
        num: '[56]',
        en: 'Pronounce: TAble, MANage, CULture — stress the first syllable of these nouns.',
        nhqra: 'پـرُونَاوْنس: تِيـبِل، مَانِيدْج، كَالْتْشُر — سْتْرِيس ذَا فِيرْسْت سِيلَابِل أُوف ذِيز نَاوْنْز.',
        ar: 'انطق بدقة: TA-ble و MAN-age و CUL-ture — مع توكيد النبر الصوتي على المقطع الأول في هذه الكلمات.',
        ipa: '/prəˈnaʊns ˈteɪbl ˈmænɪdʒ ˈkʌltʃə stres ðə fɜːst ˈsɪləbl ɒv ðiːz naʊnz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 56: أمثلة تطبيقية على نبر المقطع الأول'
      },
      {
        id: 's2as_u2_lt_c57',
        num: '[57]',
        en: 'Emphatic stress: the most important word in a sentence receives the strongest stress.',
        nhqra: 'إِمْفَاتِيك سْتْرِيس: ذَا مُوسْت إِيمْپُورْتَانت وِيرْد إِن إِ سِينْتِينس رِسِيڤز ذَا سْتْرُونغِيست سْتْرِيس.',
        ar: 'النبر التوكيدي: الكلمة الأكثر أهمية ودلالة في الجملة تتلقى النبر الصوتي الأقوى والأبرز.',
        ipa: '/ɪmˈfætɪk stres ðə məʊst ɪmˈpɔːtnt wɜːd ɪn ə ˈsentəns rɪˈsiːvz ðə ˈstrɒŋɡɪst stres/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 57: تعريف النبر التوكيدي (Emphatic Stress)'
      },
      {
        id: 's2as_u2_lt_c58',
        num: '[58]',
        en: "'I didn't say SHE stole the money' — stressing 'she' changes the meaning completely.",
        nhqra: 'آي دِيدْنْت سِي شِي سْتُول ذَا مَانِي — سْتْرِيسِينغ شِي تْشِينْدجِز ذَا مِينِينغ كُومْپـلِيتْلِي.',
        ar: '"لم أقل إن هي التي سرقت المال" — إن نبر كلمة "she" يغير المعنى بالكامل للدلالة على شخص آخر.',
        ipa: '/aɪ ˈdɪdnt seɪ ʃiː stəʊl ðə ˈmʌni ˈstresɪŋ ʃiː tʃeɪndʒɪz ðə ˈmiːnɪŋ kəmˈpliːtli/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 58: مثال تطبيقي على تغير المعنى مع النبر التوكيدي'
      },
      {
        id: 's2as_u2_lt_c59',
        num: '[59]',
        en: 'Practise reading sentences with emphatic stress in pairs and notice the meaning changes.',
        nhqra: 'پـرَاكْتِيس رِيدِينغ سِينْتِينسِيز وِذ إِمْفَاتِيك سْتْرِيس إِن پِيرْز آند نُوتِيس ذَا مِينِينغ تْشِينْدجِز.',
        ar: 'تدرب مع زميلك على قراءة الجمل بنبر توكيدي متغير، ولاحظ كيف يتغير المعنى الدلالي في كل مرة.',
        ipa: '/ˈpræktɪs ˈriːdɪŋ ˈsentənsɪz wɪð ɪmˈfætɪk stres ɪn peəz ænd ˈnəʊtɪs ðə ˈmiːnɪŋ ˈtʃeɪndʒɪz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 59: نشاط ثنائي للتدرب على النبر التوكيدي'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: استراتيجيات القراءة، المقال الحجاجي ورسائل الصحافة (Reading & Writing)
  // الجمل 60 إلى 75 (16 جملة)
  // =========================================================================
  {
    id: 's2as_u2_lettres_l5_reading_strategies_argumentative',
    name: '05 - Reading Strategies, Argumentative Essays & Public Press Letters',
    category: 'السداسي الأول-الثاني • 2AS آداب ولغات • Unit 2: Make Peace',
    icon: '📰',
    description: 'استراتيجيات القراءة (Topic sentences, Skimming, Scanning, أدوات الاستفهام، سياق النص)، بنية المقال الحجاجي، مناظرة الحرب العادلة مقابل مذهب السلامية (Pacifism)، ورسائل الصحف.',
    academicModule: 'Unit 2: Make Peace • Part 5: Critical Reading & Argumentative Discourse (Sentences 60 - 75)',
    academicSource: 'Getting Through 2AS — Unit 2: Make Peace (آداب ولغات)',
    grammarNotes: 'روابط التنظيم المنطقي: firstly, secondly, finally، وصيغ الرسائل الرسمية: Dear Editor... I hope the authorities...',
    practiceTip: 'حدد الجملة المفتاحية (topic sentence) في كل فقرة لفهم الفكرة المحورية بسرعة ودقة.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_lt_c60',
        num: '[60]',
        en: 'Reading strategy: identify the topic sentence of each paragraph to understand the main idea.',
        nhqra: 'رِيدِينغ سْتْرَاتِيجِي: آيْدِينْتِيفَاي ذَا تُو پِيك سِينْتِينس أُوف إِيتش پَارَاغْرَاف تُو أَنْدِرْسْتَانْد ذَا مِين آيْدِيَا.',
        ar: 'استراتيجية القراءة: حدد الجملة الافتتاحية المحورية (topic sentence) في كل فقرة لفهم الفكرة الرئيسية.',
        ipa: '/ˈriːdɪŋ ˈstrætədʒi aɪˈdentɪfaɪ ðə ˈtɒpɪk ˈsentəns ɒv iːtʃ ˈpærəɡrɑːf tuː ˌʌndəˈstænd ðə meɪn aɪˈdɪə/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 60: استراتيجية تحديد الجملة المفتاحية في الفقرة'
      },
      {
        id: 's2as_u2_lt_c61',
        num: '[61]',
        en: 'Skim the text quickly to get the general idea before reading it in detail.',
        nhqra: 'سْكِيم ذَا تِيكْست كْوِيكْـلِي تُو غِيت ذَا جِينِرَال آيْدِيَا بِيفُور رِيدِينغ إِت إِن دِيتِيل.',
        ar: 'تصفح النص سريعاً (Skimming) لأخذ فكرة عامة وشاملة قبل الشروع في قراءته بالتفصيل.',
        ipa: '/skɪm ðə tekst ˈkwɪkli tuː ɡet ðə ˈdʒenrəl aɪˈdɪə bɪˈfɔː ˈriːdɪŋ ɪt ɪn ˈdiːteɪl/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 61: تقنية التصفح السريع لأخذ الفكرة العامة'
      },
      {
        id: 's2as_u2_lt_c62',
        num: '[62]',
        en: 'Scan the text to find specific information such as dates, names, and numbers.',
        nhqra: 'سْكَان ذَا تِيكْست تُو فَايْنْد سْپِسِيفِيك إِنْفُورْمِيشَن سَاتْش أَز دِيتس، نِيمز، آند نَامْبِيرز.',
        ar: 'امسح النص ضوئياً (Scanning) للبحث عن معلومات محددة ودقيقة كالتواريخ والأسماء والأرقام.',
        ipa: '/skæn ðə tekst tuː faɪnd spəˈsɪfɪk ˌɪnfəˈmeɪʃn sʌtʃ æz deɪts neɪmz ænd ˈnʌmbəz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 62: تقنية المسح الضوئي للمعلومات الدقيقة'
      },
      {
        id: 's2as_u2_lt_c63',
        num: '[63]',
        en: 'Question words: who (person), what (thing), where (place), when (time), why (reason), how (manner).',
        nhqra: 'كْوِيسْتْشَن وِيرْدز: هُو (پِيرْسُون)، وَات (ثِينغ)، وِير (پـلِيس)، وِين (تَايْم)، وَاي (رِيزُون)، هَاو (مَانِر).',
        ar: 'أدوات الاستفهام: who (للشخص)، what (للشيء)، where (للمكان)، when (للزمان)، why (للسبب)، how (للكيفية).',
        ipa: '/ˈkwestʃən wɜːdz huː wɒt weə wen waɪ haʊ/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 63: أدوات الاستفهام واستخراج المعطيات'
      },
      {
        id: 's2as_u2_lt_c64',
        num: '[64]',
        en: 'What is the main idea of a text about peaceful conflict resolution? Find it in one sentence.',
        nhqra: 'وَات إِز ذَا مِين آيْدِيَا أُوف إِ تِيكْست أَبَاوْت پِيسْفُول كُونْفْـلِيكْت رِيزُولُوشَن؟ فَايْنْد إِت إِن وَان سِينْتِينس.',
        ar: 'ما هي الفكرة الرئيسية لنص يتناول الحل السلمي للنزاعات؟ لخصها في جملة واحدة دقيقة.',
        ipa: '/wɒt ɪz ðə meɪn aɪˈdɪə ɒv ə tekst əˈbaʊt ˈpiːsfl ˈkɒnflɪkt ˌrezəˈluːʃn faɪnd ɪt ɪn wʌn ˈsentəns/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 64: تلخيص الفكرة الرئيسية في جملة واحدة'
      },
      {
        id: 's2as_u2_lt_c65',
        num: '[65]',
        en: 'Guessing meaning from context: if you don\'t know a word, read the sentences around it.',
        nhqra: 'غِيسِينغ مِينِينغ فْرُوم كُونْتِيكْست: إِف يُو دُونْت نُو إِ وِيرْد، رِيد ذَا سِينْتِينسِيز أَرَاوْنْد إِت.',
        ar: 'تخمين المعنى من السياق: إذا صادفت كلمة غريبة، اقرأ الجمل المحيطة بها لاستنتاج معناها بدقة.',
        ipa: '/ˈɡesɪŋ ˈmiːnɪŋ frɒm ˈkɒntekst ɪf juː dəʊnt nəʊ ə wɜːd riːd ðə ˈsentənsɪz əˈraʊnd ɪt/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 65: مهارة استنتاج معاني الكلمات من السياق'
      },
      {
        id: 's2as_u2_lt_c66',
        num: '[66]',
        en: 'Write a paragraph about the importance of tolerance in a multicultural society like Algeria.',
        nhqra: 'رَايت إِ پَارَاغْرَاف أَبَاوْت ذِي إِيمْپُورْتَانس أُوف تُولِيرَانْس إِن إِ مَالْتِيكَالْتْشُرَال سُوسَايِتِي لَايْك أَلْجِيرِيَا.',
        ar: 'اكتب فقرة إنشائية حول أهمية التسامح والتعايش في مجتمع متعدد الثقافات كالجزائر.',
        ipa: '/raɪt ə ˈpærəɡrɑːf əˈbaʊt ði ɪmˈpɔːtns ɒv ˈtɒlərəns ɪn ə ˌmʌltiˈkʌltʃərəl səˈsaɪəti laɪk ælˈdʒɪəriə/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 66: التعبير الكتابي حول التسامح في المجتمع الجزائري'
      },
      {
        id: 's2as_u2_lt_c67',
        num: '[67]',
        en: "Use connectors such as 'firstly', 'secondly', 'finally' to organize your paragraph.",
        nhqra: 'يُوز كُونِيكْتُورز سَاتْش أَز فِيرْسْتْلِي، سِيكُونْدْلِي، فَايْنَالِي تُو أُورْغَانَايز يُور پَارَاغْرَاف.',
        ar: 'استخدم أدوات الربط والترتيب المنطقي كـ: "أولاً"، و"ثانياً"، و"ختاماً" لتنظيم أفكار فقرتك.',
        ipa: '/juːz kəˈnektəz sʌtʃ æz ˈfɜːstli ˈsekəndli ˈfaɪnəli tuː ˈɔːɡənaɪz jɔː ˈpærəɡrɑːf/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 67: أدوات الربط والتسلسل المنطقي للأفكار'
      },
      {
        id: 's2as_u2_lt_c68',
        num: '[68]',
        en: 'An argumentative essay has an introduction, body paragraphs with arguments, and a conclusion.',
        nhqra: 'أَن آرْغْيُومِينْتَاتِيڤ إِسِي هَاز أَن إِنْتْرُودَاكْشَن، بُودِي پَارَاغْرَافْس وِذ آرْغْيُومِينْتس، آند إِ كُونْكْـلُوجَن.',
        ar: 'يتكون المقال الحجاجي من مقدمة، وفقرات العرض المدعمة بالحجج والشواهد، وخاتمة تركيبية.',
        ipa: '/ən ˌɑːɡjuˈmentətɪv ˈeseɪ hæz ən ˌɪntrəˈdʌkʃn ˈbɒdi ˈpærəɡrɑːfs wɪð ˈɑːɡjumənts ænd ə kənˈkluːʒn/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 68: البنية المنهجية للمقال الحجاجي (Argumentative Essay)'
      },
      {
        id: 's2as_u2_lt_c69',
        num: '[69]',
        en: 'In the conclusion, restate your opinion and give a final recommendation.',
        nhqra: 'إِن ذَا كُونْكْـلُوجَن، رِيْسْتِيت يُور أُو پِينْيُون آند غِيڤ إِ فَايْنَال رِيكُومِينْدِيشَن.',
        ar: 'في الخاتمة، أعد تأكيد رأيك وموقفك وقدم توصية أو مقترحاً ختامياً هادفاً.',
        ipa: '/ɪn ðə kənˈkluːʒn ˌriːˈsteɪt jɔːr əˈpɪnjən ænd ɡɪv ə ˈfaɪnl ˌrekəmenˈdeɪʃn/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 69: صياغة الخاتمة والتوصيات في المقال'
      },
      {
        id: 's2as_u2_lt_c70',
        num: '[70]',
        en: "Debate motion: 'War can never be justified.' Prepare arguments for and against.",
        nhqra: 'دِيبِيت مُوشَن: وُور كَان نِيڤِر بِي جَاسْتِيفَايْد. پـرِيپِير آرْغْيُومِينْتس فُور آند أَغِينْسْت.',
        ar: 'موضوع المناظرة: "لا يمكن تبرير الحرب بأي حال من الأحوال". جهز الحجج المؤيدة والمعارضة.',
        ipa: '/dɪˈbeɪt ˈməʊʃn wɔː kæn ˈnevə biː ˈdʒʌstɪfaɪd prɪˈpeər ˈɑːɡjumənts fɔːr ænd əˈɡenst/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 70: موضوع مناظرة حول شرعية الحرب والنزاعات'
      },
      {
        id: 's2as_u2_lt_c71',
        num: '[71]',
        en: 'A just war argument claims that war is acceptable only in self-defence.',
        nhqra: 'إِ جَاسْت وُور آرْغْيُومِينت كْـلِيمز ذَات وُور إِز أَكْسِيپْتَابِل أُونْلِي إِن سِيلْف دِيفِينس.',
        ar: 'تذهب حجة "الحرب العادلة" إلى أن اللجوء للحرب مقبول ومشروع فقط في حالة الدفاع الشرعي عن النفس.',
        ipa: '/ə dʒʌst wɔːr ˈɑːɡjumənt kleɪmz ðæt wɔːr ɪz əkˈseptəbl ˈəʊnli ɪn self dɪˈfens/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 71: نظرية الحرب العادلة وحق الدفاع عن النفس'
      },
      {
        id: 's2as_u2_lt_c72',
        num: '[72]',
        en: 'Pacifists reject all wars and believe every conflict can be solved peacefully.',
        nhqra: 'پَاسِيفِيستس رِيجِيكْت أُول وُورز آند بِلِيڤ إِڤْرِي كُونْفْـلِيكْت كَان بِي سُولْڤْد پِيسْفُولِي.',
        ar: 'يرفض دعاة مذهب السلامية (Pacifists) جميع الحروب ويؤمنون بإمكانية حل أي نزاع بطرق سلمية بحتة.',
        ipa: '/ˈpæsɪfɪsts rɪˈdʒekt ɔːl wɔːz ænd bɪˈliːv ˈevri ˈɒnflɪkt kæn biː sɒlvd ˈpiːsflli/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 72: فلسفة دعاة السلام ونبذ الحروب (Pacifism)'
      },
      {
        id: 's2as_u2_lt_c73',
        num: '[73]',
        en: 'Write a letter to a newspaper expressing your concern about violence among teenagers.',
        nhqra: 'رَايت إِ لِيتِر تُو إِ نْيُوزپِيپِر إِكْسْپـرِيسِينغ يُور كُونْسِيرْن أَبَاوْت ڤَايُولِينس أَمُونغ تِينِيجِيرز.',
        ar: 'اكتب رسالة إلى جريدة تعبر فيها عن قلقك البالغ إزاء ظاهرة العنف المتفشية بين المراهقين.',
        ipa: '/raɪt ə ˈletə tuː ə ˈnjuːzpeɪpə ɪkˈspresɪŋ jɔː kənˈsɜːn əˈbaʊt ˈvaɪələns əˈmʌŋ ˈtiːneɪdʒəz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 73: كتابة رسالة إلى المحرر حول العنف المدرسي'
      },
      {
        id: 's2as_u2_lt_c74',
        num: '[74]',
        en: "Begin: 'Dear Editor, I am writing to express my deep concern about...'",
        nhqra: 'بِيغِين: دِير إِيدِيتُور، آي أَم رَايتِينغ تُو إِكْسْپـرِيس مَاي دِيپ كُونْسِيرْن أَبَاوْت...',
        ar: 'ابدأ رسالتك بـ: "سيدي رئيس التحرير المحترم، أكتب إليكم لأعبر عن قلقي العميق إزاء...".',
        ipa: '/bɪˈɡɪn dɪər ˈedɪtə aɪ æm ˈraɪtɪŋ tuː ɪkˈspres maɪ diːp kənˈsɜːn əˈbaʊt/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 74: العبارة النموذجية لافتتاح رسالة صحفية'
      },
      {
        id: 's2as_u2_lt_c75',
        num: '[75]',
        en: "End your letter: 'I hope the authorities will take this problem seriously.'",
        nhqra: 'إِيند يُور لِيتِر: آي هُوپ ذِي أُوثُورِيتِيز وِيل تِيك ذِيس پـرُوبْـلِيم سِيرِيُوسْلِي.',
        ar: 'اختتم رسالتك بقولك: "آمل أن تولي السلطات والجهات المعنية هذه المعضلة العناية والجدية اللازمة".',
        ipa: '/end jɔː ˈletə aɪ həʊp ði ɔːˈθɒrətiz wɪl teɪk ðɪs ˈprɒbləm ˈsɪəriəsli/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 75: خاتمة رسالة صحفية ومناشدة السلطات'
      }
    ]
  },

  // =========================================================================
  // الدرس 06: الإعلام، شعارات وأمثال السلام وشخصيات تاريخية (Media & Peace Figures)
  // الجمل 76 إلى 89 (14 جملة)
  // =========================================================================
  {
    id: 's2as_u2_lettres_l6_media_peace_figures_idioms',
    name: '06 - Role of Media, Peace Idioms, Historical Figures & Spelling Rules',
    category: 'السداسي الأول-الثاني • 2AS آداب ولغات • Unit 2: Make Peace',
    icon: '📜',
    description: 'دور وسائل الإعلام وشبكات التواصل في ترسيخ السلام أو تأجيج الصراع، شعارات السلام (Slogans)، تعابير وأمثال السلام (bury the hatchet)، أعلام السلام (الأمير عبد القادر)، وقواعد الإملاء.',
    academicModule: 'Unit 2: Make Peace • Part 6: Media Responsibility, Idioms & Peace Icons (Sentences 76 - 89)',
    academicSource: 'Getting Through 2AS — Unit 2: Make Peace (آداب ولغات)',
    grammarNotes: 'Peace idioms: bury the hatchet (يطوي صفحة الخلاف), turn the other cheek, live and let live.',
    practiceTip: 'استحضر سيرة الأمير عبد القادر الجزائري كمثال تاريخي ناصع للفروسية وحماية الأبرياء وصنع السلام.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_lt_c76',
        num: '[76]',
        en: 'The media play a double role: they can spread hate or promote peace.',
        nhqra: 'ذَا مِيدِيَا پـلِي إِ دَابِل رُول: ذِي كَان سْپـرِيد هِيت أُور پـرُومُوت پِيس.',
        ar: 'تلعب وسائل الإعلام دوراً مزدوجاً: فبإمكانها نشر الكراهية والتحريض، أو نشر ثقافة السلام والوئام.',
        ipa: '/ðə ˈmiːdiə pleɪ ə ˈdʌbl rəʊl ðeɪ kæn spred heɪt ɔː prəˈməʊt piːs/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 76: الدور المزدوج للإعلام في النزاع والسلام'
      },
      {
        id: 's2as_u2_lt_c77',
        num: '[77]',
        en: 'Responsible journalists verify facts before publishing them to avoid inciting violence.',
        nhqra: 'رِيسْپُونْسِيبِل جِيرْنَالِيستس ڤِيرِيفَاي فَاكْتس بِيفُور پَابْـلِيشِينغ ذِيم تُو أَڤُويد إِنْسَايْتِينغ ڤَايُولِينس.',
        ar: 'يتحقق الصحفيون المسؤولون من صحة الوقائع قبل نشرها تجنباً لتأجيج العنف والتحريض عليه.',
        ipa: '/rɪˈspɒnsəbl ˈdʒɜːnəlɪsts ˈverɪfaɪ fækts bɪˈfɔː ˈpʌblɪʃɪŋ ðem tuː əˈvɔɪd ɪnˈsaɪtɪŋ ˈvaɪələns/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 77: أخلاقيات الصحافة وتجنب إثارة العنف'
      },
      {
        id: 's2as_u2_lt_c78',
        num: '[78]',
        en: 'Social media can be used to spread messages of peace among young people.',
        nhqra: 'سُوشَال مِيدِيَا كَان بِي يُوزْد تُو سْپـرِيد مِسِيجِيز أُوف پِيس أَمُونغ يَانغ پِيپُول.',
        ar: 'يمكن استغلال وسائل التواصل الاجتماعي لبث ونشر رسائل السلام والتآخي بين فئات الشباب.',
        ipa: '/ˈsəʊʃl ˈmiːdiə kæn biː juːzd tuː spred ˈmesɪdʒɪz ɒv piːs əˈmʌŋ jʌŋ ˈpiːpl/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 78: شبكات التواصل الاجتماعي في خدمة السلام'
      },
      {
        id: 's2as_u2_lt_c79',
        num: '[79]',
        en: 'Create a poster with a slogan promoting peace and present it to the class.',
        nhqra: 'كْرِيِيت إِ پُوسْتِر وِذ إِ سْـلُوغَان پـرُومُوتِينغ پِيس آند پـرِيزِينت إِت تُو ذَا كْـلَاس.',
        ar: 'صمم ملصقاً جدارياً يحمل شعاراً يدعو للسلام وقدمه في عرض لزملائك داخل القسم.',
        ipa: '/kriˈeɪt ə ˈpəʊstə wɪð ə ˈsləʊɡən prəˈməʊtɪŋ piːs ænd prɪˈzent ɪt tuː ðə klɑːs/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 79: تصميم ملصق وشعار دعوي للسلام'
      },
      {
        id: 's2as_u2_lt_c80',
        num: '[80]',
        en: "A slogan should be short, memorable, and meaningful, like 'Make peace, not war'.",
        nhqra: 'إِ سْـلُوغَان شُود بِي شُورْت، مِيمُورَابِل، آند مِينِينغْفُول، لَايْك: مِيك پِيس، نُوت وُور.',
        ar: 'يجب أن يكون الشعار مقتضباً، وسهل التذكر، وذا معنى بليغ، مثل: "اصنعوا السلام، لا الحرب".',
        ipa: '/ə ˈsləʊɡən ʃʊd biː ʃɔːt ˈmemərəbl ænd ˈmiːnɪŋfl laɪk meɪk piːs nɒt wɔː/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 80: معايير صياغة الشعارات المؤثرة'
      },
      {
        id: 's2as_u2_lt_c81',
        num: '[81]',
        en: "Idioms of peace: 'turn the other cheek', 'bury the hatchet', 'live and let live'.",
        nhqra: 'إِيدِيُومز أُوف پِيس: تِيرْن ذِي أَذِر تْشِيك، بِيرِي ذَا هَاتْشِيت، لِيڤ آند لِيت لِيڤ.',
        ar: 'تعابير اصطلاحية للسلام: "أدر الخد الآخر"، "ادفن فأس الحرب (تصالح)"، "عش ودع غيرك يعيش".',
        ipa: '/ˈɪdiəmz ɒv piːs tɜːn ði ˈʌðə tʃiːk ˈberi ðə ˈhætʃɪt lɪv ænd let lɪv/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 81: الأمثال والتعابير الاصطلاحية الدالة على السلام'
      },
      {
        id: 's2as_u2_lt_c82',
        num: '[82]',
        en: "'Bury the hatchet' means to end a conflict and become friends again.",
        nhqra: 'بِيرِي ذَا هَاتْشِيت مِينز تُو إِيند إِ كُونْفْـلِيكْت آند بِيكَام فْرِينْدز أَغِين.',
        ar: 'يعني التعبير "دفن فأس الحرب" إنهاء الخصومة وتصفية الخلاف والعودة إلى الصداقة والمودة.',
        ipa: '/ˈberi ðə ˈhætʃɪt miːnz tuː end ə ˈkɒnflɪkt ænd bɪˈkʌm frendz əˈɡen/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 82: شرح معنى المصطلح الشهير bury the hatchet'
      },
      {
        id: 's2as_u2_lt_c83',
        num: '[83]',
        en: 'Complete the idiom: After years of rivalry, the two brothers decided to bury the hatchet.',
        nhqra: 'كُومْپـلِيت ذِي إِيدِيُوم: أَفْتِر يِيرز أُوف رَايڤَالرِي، ذَا تُو بْرَاذِيرز دِيسَايْدِد تُو بِيرِي ذَا هَاتْشِيت.',
        ar: 'أكمل التعبير الاصطلاحي: بعد سنوات من الخصام والتنافس، قرر الشقيقان أن يتصالحا ويدفنا فأس الخلاف (hatchet).',
        ipa: '/kəmˈpliːt ði ˈɪdiəm ˈɑːftə jɪəz ɒv ˈraɪvlri ðə tuː ˈbrʌðəz dɪˈsaɪdɪd tuː ˈberi ðə ˈhætʃɪt/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 83: تطبيق عملي على إكمال المصطلح bury the hatchet'
      },
      {
        id: 's2as_u2_lt_c84',
        num: '[84]',
        en: 'Give examples of peaceful figures from Algerian or world history and explain their methods.',
        nhqra: 'غِيڤ إِغْزَامْپـلز أُوف پِيسْفُول فِ يغْيُورز فْرُوم أَلْجِيرِيَان أُور وِيرْلْد هِيسْتُورِي آند إِكْسْپـلِين ذِير مِيثُودز.',
        ar: 'اذكر أمثلة لشخصيات بارزة صنعت السلام في التاريخ الجزائري أو العالمي واشرح مناهجهم.',
        ipa: '/ɡɪv ɪɡˈzɑːmplz ɒv ˈpiːsfl ˈfɪɡəz frɒm ælˈdʒɪəriən ɔː wɜːld ˈhɪstri ænd ɪkˈspleɪn ðeə ˈmeθədz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 84: استعراض أعلام السلام في التاريخ الجزائري والعالمي'
      },
      {
        id: 's2as_u2_lt_c85',
        num: '[85]',
        en: 'Abdelkader El Djezairi is remembered for his honourable conduct during the resistance.',
        nhqra: 'عَبْدِ القَادِر الجَزَائِرِي إِز رِيمِيمْبَرْد فُور هِيز أُونُورَابِل كُونْدَاكْت دْيُورِينغ ذَا رِيزِيسْتَانْس.',
        ar: 'يُخلد التاريخ ذكرى الأمير عبد القادر الجزائري لنهجه النبيل والشريف وسلوكه الإنساني السامي أثناء المقاومة وبعدها.',
        ipa: '/ˈæbdəlˈkɑːdər el ˈdʒezaɪri ɪz rɪˈmembəd fɔː hɪz ˈɒnrəbl ˈkɒndʌkt ˈdjʊərɪŋ ðə rɪˈzɪstəns/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 85: الأمير عبد القادر كرمز للفروسية الإنسانية والسلام'
      },
      {
        id: 's2as_u2_lt_c86',
        num: '[86]',
        en: "Che Guevara said: 'The true revolutionary is guided by great feelings of love.'",
        nhqra: 'تْشِي غِيڤَارَا سِيد: ذَا تْرُو رِيڤُولُوشُونَرِي إِز غَايْدِد بَاي غْرِيت فِيلِينغز أُوف لَاڤ.',
        ar: 'قال تشي جيفارا: "إن الثائر الحقيقي هو من يسترشد بمشاعر حب عميقة وجياشة".',
        ipa: '/tʃeɪ ɡəˈvɑːrə sed ðə truː ˌrevəˈluːʃnəri ɪz ˈɡaɪdɪd baɪ ɡreɪt ˈfiːlɪŋz ɒv lʌv/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 86: مقولة حول الدوافع الإنسانية للتحرر'
      },
      {
        id: 's2as_u2_lt_c87',
        num: '[87]',
        en: "Listening tip: don't panic if you miss a word; focus on the general message.",
        nhqra: 'لِيسِينِينغ تِيپ: دُونْت پَانِيك إِف يُو مِيس إِ وِيرْد؛ فُوكَس أُون ذَا جِينِرَال مِسِيدْج.',
        ar: 'نصيحة للاستماع: لا ترتبك إن فاتتك كلمة ما؛ ركز انتباهك على المعنى والرسالة العامة للنص.',
        ipa: '/ˈlɪsnɪŋ tɪp dəʊnt ˈpænɪk ɪf juː mɪs ə wɜːd ˈfəʊkəs ɒn ðə ˈdʒenrəl ˈmesɪdʒ/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 87: إرشادات الاستماع الفعال وفهم المعنى العام'
      },
      {
        id: 's2as_u2_lt_c88',
        num: '[88]',
        en: 'Dictation practice: write down sentences about peace and check your spelling carefully.',
        nhqra: 'دِيكْتِيشَن پـرَاكْتِيس: رَايت دَاوْن سِينْتِينسِيز أَبَاوْت پِيس آند تْشِيك يُور سْپِيلِينغ كِيرْفُولِي.',
        ar: 'تمرين إملاء: اكتب الجمل الملقاة عليك حول السلام ودقق في سلامة هجائها وإملائها بعناية.',
        ipa: '/dɪkˈteɪʃn ˈpræktɪs raɪt daʊn ˈsentənsɪz əˈbaʊt piːs ænd tʃek jɔː ˈspelɪŋ ˈkeəfəli/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 88: تدريب الإملاء والكتابة الإملائية الدقيقة'
      },
      {
        id: 's2as_u2_lt_c89',
        num: '[89]',
        en: "Spelling focus: 'necessary' has one 'c' and two 's's; 'separate' is not 'seperate'.",
        nhqra: 'سْپِيلِينغ فُوكَس: نِسِيسِيرِي هَاز وَان سِي آند تُو إِسِيز؛ سِيپَارِيت إِز نُوت سِيپِيرِيت.',
        ar: 'تدقيق إملائي: تُكتب كلمة "necessary" بحرف c واحد وحرفي s، وتُكتب "separate" بـ a في الوسط وليس e.',
        ipa: '/ˈspelɪŋ ˈfəʊkəs ˈnesəsəri hæz wʌn siː ænd tuː ˈesɪz ˈseprət ɪz nɒt ˈsepəreɪt/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 89: التنبيه إلى الأخطاء الإملائية الشائعة'
      }
    ]
  },

  // =========================================================================
  // الدرس 07: مراجعة المعجم، جدارية السلام والجمل الشرطية (Conditionals Type 2)
  // الجمل 90 إلى 100 (11 جملة)
  // =========================================================================
  {
    id: 's2as_u2_lettres_l7_conditionals_peace_wall_project',
    name: '07 - Word Families, The Peace Wall Project & Conditionals Type 2',
    category: 'السداسي الأول-الثاني • 2AS آداب ولغات • Unit 2: Make Peace',
    icon: '🎨',
    description: 'العائلات اللغوية (peace/peaceful/pacify)، مراجعة المفردات الأساسية، مشروع جدارية السلام المدرسية (Peace Wall)، وقاعدة الجمل الشرطية من النوع الثاني (If + Past Simple, would + Verb).',
    academicModule: 'Unit 2: Make Peace • Part 7: Synthesizing Vocab, Projects & Conditionals Type 2 (Sentences 90 - 100)',
    academicSource: 'Getting Through 2AS — Unit 2: Make Peace (آداب ولغات)',
    grammarNotes: 'Conditionals Type 2 للمواقف الافتراضية والتمنيات: If countries spent less on weapons, they would spend more on education.',
    practiceTip: 'استخدم If I were a leader, I would... لصياغة مقترحات خيالية ملهمة لحل النزاعات ونشر السلام.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_lt_c90',
        num: '[90]',
        en: "The word 'peaceful' is an adjective; the noun is 'peace'; the verb is 'pacify'.",
        nhqra: 'ذَا وِيرْد پِيسْفُول إِز أَن أَدْجِيكْتِيڤ؛ ذَا نَاوْن إِز پِيس؛ ذَا ڤِيرْب إِز پَاسِيفَاي.',
        ar: 'كلمة "peaceful" صفة (مسالم/هادئ)، والاسم منها هو "peace" (سلام)، والفعل هو "pacify" (يهدئ/يسكّن/يصالح).',
        ipa: '/ðə wɜːd ˈpiːsfl ɪz ən ˈædʒɪktɪv ðə naʊn ɪz piːs ðə vɜːb ɪz ˈpæsɪfaɪ/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 90: عائلة كلمة السلام (الصفة والاسم والفعل)'
      },
      {
        id: 's2as_u2_lt_c91',
        num: '[91]',
        en: 'Reading comprehension question: What does the author suggest as the best way to solve conflicts?',
        nhqra: 'رِيدِينغ كُومْپـرِيهِينْشَن كْوِيسْتْشَن: وَات دَاز ذِي أُوثُور سَاجِيست أَز ذَا بِيْسْت وِي تُو سُولْڤ كُونْفْـلِيكْتس؟',
        ar: 'سؤال فهم النص: ما الذي يقترحه الكاتب كأفضل سبيل ووسيلة لفض النزاعات وحلها؟',
        ipa: '/ˈriːdɪŋ ˌkɒmprɪˈhenʃn ˈkwestʃən wɒt dʌz ði ˈɔːθə səˈdʒest æz ðə best weɪ tuː sɒlv ˈkɒnflɪkts/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 91: أسئلة استيعاب وفهم المقروء'
      },
      {
        id: 's2as_u2_lt_c92',
        num: '[92]',
        en: 'True or false: The United Nations was founded before World War II. → False.',
        nhqra: 'تْرُو أُور فُولْس: ذِي يُونَايْتِد نِيشَنز وَاز فَاونْدِد بِيفُور وِيرْلْد وُور تُو. → فُولْس.',
        ar: 'صحيح أم خطأ: تأسست الأمم المتحدة قبل الحرب العالمية الثانية. → خطأ (تأسست عام 1945 عقب انتهاء الحرب).',
        ipa: '/truː ɔː fɔːls ði juːˈnaɪtɪd ˈneɪʃnz wɒz ˈfaʊndɪd bɪˈfɔː wɜːld wɔː tuː fɔːls/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 92: تمرين صح أم خطأ حول تاريخ الأمم المتحدة'
      },
      {
        id: 's2as_u2_lt_c93',
        num: '[93]',
        en: "Vocabulary review: define 'harmony', 'negotiate', 'ceasefire', 'reconciliation' in your own words.",
        nhqra: 'ڤُوكَابْيُولَرِي رِيڤْيُو: دِيفَايْن هَارْمُونِي، نِيغُوشِيِيت، سِيسْفَايِر، رِيكُونْسِيلِيِيشَن إِن يُور أُون وِيرْدز.',
        ar: 'مراجعة المعجم: عرّف بأسلوبك الخاص الكلمات الآتية: الانسجام (harmony)، يفاوض (negotiate)، الهدنة (ceasefire)، والمصالحة (reconciliation).',
        ipa: '/vəˈkæbjələri rɪˈvjuː dɪˈfaɪn ˈhɑːməni nɪˈɡəʊʃieɪt ˈsiːsfaɪə ˌrekənsɪliˈeɪʃn ɪn jɔːr əʊn wɜːdz/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 93: مراجعة وترسيخ المفاهيم الأساسية للوحدة'
      },
      {
        id: 's2as_u2_lt_c94',
        num: '[94]',
        en: "Project idea: organize a 'Peace Wall' where students write messages of hope.",
        nhqra: 'پـرُوجِيكْت آيْدِيَا: أُورْغَانَايز إِ پِيس وُول وِير سْتْيُودِينْتس رَايت مِسِيجِيز أُوف هُوپ.',
        ar: 'فكرة مشروع القسم: إعداد وتنظيم "جدارية السلام" يدوّن عليها التلاميذ رسائل أمل وتآخٍ.',
        ipa: '/ˈprɒdʒekt aɪˈdɪə ˈɔːɡənaɪz ə piːs wɔːl weə ˈstjuːdnts raɪt ˈmesɪdʒɪz ɒv həʊp/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 94: مشروع جدارية السلام (Peace Wall Project)'
      },
      {
        id: 's2as_u2_lt_c95',
        num: '[95]',
        en: 'Present your peace project and explain how it can reduce conflicts at school.',
        nhqra: 'پـرِيزِينت يُور پِيس پـرُوجِيكْت آند إِكْسْپـلِين هَاو إِت كَان رِيدْيُوس كُونْفْـلِيكْتس أَت سْكُول.',
        ar: 'اعرض مشروع السلام الخاص بك واشرح كيف يساهم في الحد من الخلافات والمشاحنات في المدرسة.',
        ipa: '/prɪˈzent jɔː piːs ˈprɒdʒekt ænd ɪkˈspleɪn haʊ ɪt kæn rɪˈdjuːs ˈkɒnflɪkts æt skuːl/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 95: تقديم المشروع الصفي وأثره في حل النزاعات'
      },
      {
        id: 's2as_u2_lt_c96',
        num: '[96]',
        en: 'If people learned to listen to each other, the world would be a safer place.',
        nhqra: 'إِف پِيپُول لِيرْنْد تُو لِيسِين تُو إِيتش أَذِر، ذَا وِيرْلْد وُود بِي إِ سِيفِر پـلِيس.',
        ar: 'لو تعلم الناس الإنصات لبعضهم البعض بحق، لكان العالم مكاناً أكثر أمناً وطمأنينة.',
        ipa: '/ɪf ˈpiːpl lɜːnd tuː ˈlɪsn tuː iːtʃ ˈʌðə ðə wɜːld wʊd biː ə ˈseɪfə pleɪs/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 96: شرطية النوع الثاني في تعزيز ثقافة الاستماع'
      },
      {
        id: 's2as_u2_lt_c97',
        num: '[97]',
        en: "Conditionals type 2 express imaginary situations in the present: 'If I were a leader, I would promote dialogue.'",
        nhqra: 'كُونْدِيشُونَالز طَايپ تُو إِكْسْپـرِيس إِيمَاجِينَرِي سِيتْشُوِيشَنز إِن ذَا پـرِيزِينت: إِف آي وِير إِ لِيدِر، آي وُود پـرُومُوت دَايَالُوغ.',
        ar: 'تعبر الجمل الشرطية من النوع الثاني (Conditionals Type 2) عن مواقف افتراضية خيالية في الحاضر: "لو كنت قائداً، لروجت للحوار".',
        ipa: '/kənˈdɪʃənlz taɪp tuː ɪkˈspres ɪˈmædʒɪnri ˌsɪtʃuˈeɪʃnz ɪn ðə ˈpreznt ɪf aɪ wɜːr ə ˈliːdə aɪ wʊd prəˈməʊt ˈdaɪəlɒɡ/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 97: قاعدة الجمل الشرطية النوع الثاني (Conditionals Type 2)'
      },
      {
        id: 's2as_u2_lt_c98',
        num: '[98]',
        en: 'Complete: If countries (spend) less on weapons, they (spend) more on education.',
        nhqra: 'كُومْپـلِيت: إِف كَانْتْرِيز (سْپِيند) لِيس أُون وِيپُونز، ذِي (سْپِيند) مُور أُون إِيجُوكِيشَن.',
        ar: 'أكمل تمرين الشرطية: If countries (spend) less on weapons, they (spend) more on education.',
        ipa: '/kəmˈpliːt ɪf ˈkʌntriz spend les ɒn ˈwepənz ðeɪ spend mɔːr ɒn ˌedʒuˈkeɪʃn/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 98: تمرين تطبيقي على صياغة فعل الشرط وجوابه'
      },
      {
        id: 's2as_u2_lt_c99',
        num: '[99]',
        en: 'Answer key: If countries spent less on weapons, they would spend more on education.',
        nhqra: 'أَنْسِر كِي: إِف كَانْتْرِيز سْپِينْت لِيس أُون وِيپُونز، ذِي وُود سْپِيند مُور أُون إِيجُوكِيشَن.',
        ar: 'الإجابة النموذجية: لو أنفقت الدول قدراً أقل على التسلح (spent)، لأنفقت ميزانيات أكبر على التعليم (would spend).',
        ipa: '/ˈɑːnsə kiː ɪf ˈkʌntriz spent les ɒn ˈwepənz ðeɪ wʊd spend mɔːr ɒn ˌedʒuˈkeɪʃn/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 99: تصحيح تمرين Conditionals Type 2'
      },
      {
        id: 's2as_u2_lt_c100',
        num: '[100]',
        en: "Write five 'if' sentences about how to make your school a more peaceful place.",
        nhqra: 'رَايت فَايف إِف سِينْتِينسِيز أَبَاوْت هَاو تُو مِيك يُور سْكُول إِ مُور پِيسْفُول پـلِيس.',
        ar: 'اكتب خمس جمل شرطية تبدأ بـ "If" حول كيفية جعل مدرستك بيئة تعليمية أكثر أمناً وسلاماً ومحبة.',
        ipa: '/raɪt faɪv ɪf ˈsentənsɪz əˈbaʊt haʊ tuː meɪk jɔː skuːl ə mɔː ˈpiːsfl pleɪs/',
        context: '2AS آداب ولغات | الوحدة 2: Make Peace | الجملة 100: إنتاج كتابي باستخدام الجمل الشرطية لنشر السلام المدرسي'
      }
    ]
  }
];
