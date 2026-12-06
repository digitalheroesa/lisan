import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)
 * الوحدة الثالثة: Education Matters (التربية والتعليم والتفكير الناقد ومستقبل الأجيال)
 * السداسي الثاني (Semester 2 / Term 2) — الشعب العلمية والشعب الأدبية (2AS Science & 2AS Lettres)
 * الكتاب المدرسي المعتمد: «Getting Through 2AS» — وزارة التربية الوطنية
 */

export const SECONDARY_2AS_UNIT3_OFFICIAL_DOCUMENT = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)',
  educationalLevel: 'السنة الثانية ثانوي (2AS) — الشعب العلمية والأدبية (2AS Science & 2AS Lettres)',
  phase: 'الطور الثانوي',
  officialTextbook: 'Getting Through 2AS (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي Getting Through 2AS ومخطط التدرج السنوي للتعلمات',
  unitNumber: 3,
  unitTitleEn: 'Unit 3 — Education Matters',
  unitTitleAr: 'الوحدة 3: قضايا التعليم (التربية، التفكير الناقد، والمناهج الدراسية والتعلم مدى الحياة)',
  term: 'السداسي الثاني (Semester 2 / Term 2)',
  vocabularyFocus: [
    { term: 'education', meaning: 'تعليم، تربية', example: 'Education is the key to a better future.' },
    { term: 'knowledge', meaning: 'معرفة', example: 'Knowledge is power, people say.' },
    { term: 'memorize', meaning: 'يحفظ عن ظهر قلب', example: 'Some students memorize without understanding.' },
    { term: 'critical thinking', meaning: 'تفكير ناقد', example: 'Schools should develop critical thinking.' },
    { term: 'curriculum', meaning: 'منهاج دراسي', example: 'The curriculum has changed this year.' },
    { term: 'dropout', meaning: 'متسرب من المدرسة', example: 'The number of dropouts is decreasing.' },
    { term: 'literacy', meaning: 'محو الأمية', example: 'Literacy rates have improved in Algeria.' },
    { term: 'academic', meaning: 'أكاديمي', example: 'His academic results are excellent.' }
  ],
  competencies: [
    'التحكم في معجم قضايا التعليم والتربية: education, knowledge, memorize, critical thinking, curriculum, dropout, literacy, academic.',
    'المقارنة بين الحفظ الآلي (memorization) والفهم والتفكير الناقد (critical thinking).',
    'مناقشة تحديات النظام التربوي وإدماج التكنولوجيا والحد من التسرب المدرسي (dropouts).',
    'تحليل أقوال الفلاسفة والتربويين حول التعليم (Sydney J. Harris) وتحرير مقالات وفق معايير البكالوريا (BAC-style essays).',
    'المقارنة بين النظم التربوية ودور الأستاذ والأسرة في التنمية المجتمعية (Key to development).'
  ]
};

export const secondary2ASUnit3Lessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: معجم التعليم والتربية والجمل الأساسية (Vocabulary Focus & Foundation)
  // =========================================================================
  {
    id: 's2as_u3_l1_vocabulary_foundation',
    name: '01 - Vocabulary Focus & Fundamental Sentences: Education & Learning',
    category: 'السداسي الثاني • 2AS • Unit 3: Education Matters',
    icon: '📚',
    description: 'المفردات التأسيسية لقضايا التعليم والتربية والمناهج: معاني المصطلحات وتطبيقاتها في جمل واضحة ومباشرة.',
    academicModule: 'Unit 3: Education Matters • Vocabulary Focus & Basic Sentences (Type A)',
    academicSource: 'Getting Through 2AS — Unit 3: Education Matters',
    grammarNotes: 'الأفعال والصفات المرتبطة بالتحصيل الدراسي (academic, literate, knowledgeable) وبناء الجمل التقريرية القصيرة.',
    practiceTip: 'فرّق بين الفعل memorize (الحفظ الآلي) وبين الاسم knowledge (المعرفة الحقيقية والفهم).',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_l1_c1',
        num: '[01]',
        en: 'Education changes lives.',
        nhqra: 'إِيجُوكِيشَن تْشِينْدجِز لَايڤز.',
        ar: 'التعليم يغير مجرى الحياة.',
        ipa: '/ˌedʒuˈkeɪʃn tʃeɪndʒɪz laɪvz/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type A) #1 | Vocabulary: education'
      },
      {
        id: 's2as_u3_l1_c2',
        num: '[02]',
        en: 'She is an academic student.',
        nhqra: 'شِي إِز إِن أَكَادِيمِيك سْتْيُودِينت.',
        ar: 'إنها طالبة ذات ميول ومستوى أكاديمي متميز.',
        ipa: '/ʃiː ɪz ən ˌækəˈdemɪk ˈstjuːdnt/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type A) #2 | Vocabulary: academic'
      },
      {
        id: 's2as_u3_l1_c3',
        num: '[03]',
        en: 'He has strong knowledge of science.',
        nhqra: 'هِي هَاز سْتْرُونغ نُولِيدج أُوف سَايِنس.',
        ar: 'لديه معرفة قوية بالعلوم.',
        ipa: '/hiː hæz strɒŋ ˈnɒlɪdʒ ɒv ˈsaɪəns/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type A) #3 | Vocabulary: knowledge'
      },
      {
        id: 's2as_u3_l1_c4',
        num: '[04]',
        en: 'She dropped out of school last year.',
        nhqra: 'شِي دْرُوپْد أَوْت أُوف سْكُول لَاسْت يِير.',
        ar: 'لقد انقطعت (تسربت) عن الدراسة العام الماضي.',
        ipa: '/ʃiː drɒpt aʊt ɒv skuːl lɑːst jɪə/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type A) #19 | Vocabulary: dropout / drop out'
      },
      {
        id: 's2as_u3_l1_c5',
        num: '[05]',
        en: 'They improved literacy in rural areas.',
        nhqra: 'ذِي إِيمْپـرُوڤد لِيتِيرَاسِي إِن رُورَال إِيرِيَاز.',
        ar: 'لقد حسنوا مستوى محو الأمية والتعليم في المناطق الريفية.',
        ipa: '/ðeɪ ɪmˈpruːvd ˈlɪtərəsi ɪn ˈrʊərəl ˈeəriəz/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type A) #20 | Vocabulary: literacy'
      },
      {
        id: 's2as_u3_l1_c6',
        num: '[06]',
        en: 'The curriculum includes new subjects.',
        nhqra: 'ذَا كُورِيكْيُولَام إِنْكْـلُودز نْيُو سَابْجِيكْتس.',
        ar: 'يتضمن المنهاج الدراسي مواد وموضوعات جديدة.',
        ipa: '/ðə kəˈrɪkjələm ɪnˈkluːdz njuː ˈsʌbdʒɪkts/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type A) #21 | Vocabulary: curriculum'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: التفكير الناقد والمناهج ودور الأسرة والمعلمين (Pedagogical Concepts)
  // =========================================================================
  {
    id: 's2as_u3_l2_critical_thinking_pedagogy',
    name: '02 - Critical Thinking, Curriculum Balance & Educational Values',
    category: 'السداسي الثاني • 2AS • Unit 3: Education Matters',
    icon: '💡',
    description: 'الجمل الموسعة (Type B): الموازنة بين العلوم والآداب، التفكير الناقد مقابل الحفظ، ودور الأسرة والمعلمين في بناء المستقبل.',
    academicModule: 'Unit 3: Education Matters • Pedagogical Values & Core Skills (Type B)',
    academicSource: 'Getting Through 2AS — Unit 3: Education Matters',
    grammarNotes: 'الروابط المركبة: not only... but also...، واستخدام المصدر (Gerund: Memorizing information...) كفاعل للجملة.',
    practiceTip: 'تدرب على توظيف عبارة: Modern education does not only teach facts; it also teaches students how to think critically.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_l2_c1',
        num: '[01]',
        en: 'Modern education does not only teach facts; it also teaches students how to think critically.',
        nhqra: 'مُودِرْن إِيجُوكِيشَن دَاز نُوت أُونْلِي تِيتْش فَاكْتس؛ إِت أُولْسُو تِيتْشِيز سْتْيُودِينْتس هَاو تُو ثِينك كْرِيتِيكَالِي.',
        ar: 'لا يقتصر التعليم الحديث على تلقين الحقائق والمعلومات فحسب؛ بل يعلم الطلاب أيضاً كيف يفكرون تفكيراً نقدياً تحليلياً.',
        ipa: '/ˈmɒdən ˌedʒuˈkeɪʃn dʌz nɒt ˈəʊnli tiːtʃ fækts ɪt ˈɔːlsəʊ ˈtiːtʃɪz ˈstjuːdnts haʊ tuː θɪŋk ˈkrɪtɪkli/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type B) #4 | Core Concept: Critical thinking in education'
      },
      {
        id: 's2as_u3_l2_c2',
        num: '[02]',
        en: 'Many Algerian families consider education to be the most valuable gift they can give their children.',
        nhqra: 'مِينِي أَلْجِيرِيَان فَامِيلِيز كُونْسِيدَر إِيجُوكِيشَن تُو بِي ذَا مُوسْت ڤَالْيُوأَبِل غِيفْت ذِي كَان غِيڤ ذِير تْشِيلْدْرِين.',
        ar: 'تعتبر العديد من العائلات الجزائرية التعليم أثمن وأغلى هدية يمكن أن تقدمها لأبنائها.',
        ipa: '/ˈmeni ælˈdʒɪəriən ˈfæməliz kənˈsɪdə ˌedʒuˈkeɪʃn tuː biː ðə məʊst ˈvæljuəbl ɡɪft ðeɪ kæn ɡɪv ðeə ˈtʃɪldrən/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type B) #5 | Core Concept: Value of education in Algerian society'
      },
      {
        id: 's2as_u3_l2_c3',
        num: '[03]',
        en: 'A good curriculum should balance between science, languages, and arts subjects.',
        nhqra: 'إِ غُود كُورِيكْيُولَام شُود بَالَانس بِيـتْوِين سَايِنس، لَانْغْوِيدْجِز، آند آرْتس سَابْجِيكْتس.',
        ar: 'ينبغي للمنهاج الدراسي الجيد أن يوازن بين المواد العلمية واللغات ومواد الفنون والآداب.',
        ipa: '/ə ɡʊd kəˈrɪkjələm ʃʊd ˈbæləns bɪˈtwiːn ˈsaɪəns ˈlæŋɡwɪdʒɪz ænd ɑːts ˈsʌbdʒɪkts/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type B) #6 | Core Concept: Curriculum design & balance'
      },
      {
        id: 's2as_u3_l2_c4',
        num: '[04]',
        en: 'Memorizing information without understanding it is not real learning.',
        nhqra: 'مِيمُورَايزِينغ إِنْفُورْمِيشَن وِذَاوْت أَنْدِرْسْتَانْدِينغ إِت إِز نُوت رِيَل لِيرْنِينغ.',
        ar: 'إن حفظ المعلومات عن ظهر قلب دون فهمها واستيعابها لا يُعد تعلماً حقيقياً.',
        ipa: '/ˈmeməraɪzɪŋ ˌɪnfəˈmeɪʃn wɪˈðaʊt ˌʌndəˈstændɪŋ ɪt ɪz nɒt ˈrɪəl ˈlɜːnɪŋ/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type B) #7 | Core Concept: Memorization vs. comprehension'
      },
      {
        id: 's2as_u3_l2_c5',
        num: '[05]',
        en: 'Good teachers inspire their students to love learning for life, not just for exams.',
        nhqra: 'غُود تِيتْشِيرز إِنْسْپَايِر ذِير سْتْيُودِينْتس تُو لَاڤ لِيرْنِينغ فُور لَايْف، نُوت جَاسْت فُور إِغْزَامز.',
        ar: 'يلهم المعلمون المتميزون طلابهم حب التعلم مدى الحياة، وليس فقط من أجل اجتياز الامتحانات.',
        ipa: '/ɡʊd ˈtiːtʃəz ɪnˈspaɪə ðeə ˈstjuːdnts tuː lʌv ˈlɜːnɪŋ fɔː laɪf nɒt dʒʌst fɔːr ɪɡˈzæmz/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type B) #22 | Core Concept: Inspirational teaching & lifelong learning'
      },
      {
        id: 's2as_u3_l2_c6',
        num: '[06]',
        en: 'Education gives people the tools they need to fight poverty and build a better future.',
        nhqra: 'إِيجُوكِيشَن غِيڤز پِيپُول ذَا تُولز ذِي نِيد تُو فَاايت پُوڤِيرْتِي آند بِيلْد إِ بَاتِر فْيُوتْشُور.',
        ar: 'يمنح التعليم الناس الأدوات والوسائل التي يحتاجونها لمحاربة الفقر وبناء مستقبل أفضل.',
        ipa: '/ˌedʒuˈkeɪʃn ɡɪvz ˈpiːpl ðə tuːlz ðeɪ niːd tuː faɪt ˈpɒvəti ænd bɪld ə ˈbetə ˈfjuːtʃə/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type B) #23 | Core Concept: Education fighting poverty'
      },
      {
        id: 's2as_u3_l2_c7',
        num: '[07]',
        en: 'Critical thinking is a skill that every student should develop from an early age.',
        nhqra: 'كْرِيتِيكَال ثِينكِينغ إِز إِ سْكِيل ذَات إِڤْرِي سْتْيُودِينت شُود دِيڤِيلُوڤ فْرُوم إِن إِيرْلِي إِيدج.',
        ar: 'التفكير الناقد مهارة ينبغي لكل طالب أن يطورها وينميها منذ سن مبكرة.',
        ipa: '/ˈkrɪtɪkl ˈθɪŋkɪŋ ɪz ə skɪl ðæt ˈevri ˈstjuːdnt ʃʊd dɪˈveləp frɒm ən ˈɜːli eɪdʒ/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type B) #24 | Core Concept: Early critical thinking skills'
      },
      {
        id: 's2as_u3_l2_c8',
        num: '[08]',
        en: 'The role of parents in education is as important as the role of teachers.',
        nhqra: 'ذَا رُول أُوف پِيرِينْتس إِن إِيجُوكِيشَن إِز أَز إِيمْپُورْتَانت أَز ذَا رُول أُوف تِيتْشِيرز.',
        ar: 'دور الأولياء في تربية وتعليم الأبناء يضاهي في أهميته دور المعلمين.',
        ipa: '/ðə rəʊl ɒv ˈpeərənts ɪn ˌedʒuˈkeɪʃn ɪz æz ɪmˈpɔːtnt æz ðə rəʊl ɒv ˈtiːtʃəz/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type B) #25 | Core Concept: Parental involvement in education'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: نصوص التحليل البيداغوجي والتعليم الرقمي (Educational Transformation)
  // =========================================================================
  {
    id: 's2as_u3_l3_pedagogical_transformation',
    name: '03 - Educational Transformation: Technology, Classrooms & Future Citizens',
    category: 'السداسي الثاني • 2AS • Unit 3: Education Matters',
    icon: '🏫',
    description: 'النصوص المركبة والتحليلية (Type C): التعليم الرقمي، تحديات المنظومة التربوية (الاكتظاظ)، واستبدال التلقين بالتعلم التفاعلي والبيئة الأسرية المشجعة.',
    academicModule: 'Unit 3: Education Matters • Complex Educational Analysis (Type C)',
    academicSource: 'Getting Through 2AS — Unit 3: Education Matters',
    grammarNotes: 'الشرط الحقيقي (If clauses)، وروابط التناقض (Although, where...)، والتعليل المنطقي (because...).',
    practiceTip: 'ركز على بنية الفقرة التفسيرية: عرض الفكرة الرئيسية ثم التحديات ثم الحلول المقترحة.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_l3_c1',
        num: '[01]',
        en: 'In today\'s world, education is no longer limited to classrooms and textbooks; thanks to technology, students can now access high-quality lessons, scientific articles, and online courses from anywhere in the world at any time.',
        nhqra: 'إِن تُودِيز وِيرْلْد، إِيجُوكِيشَن إِز نُو لُونْغِر لِيمِيتِد تُو كْـلَاسْرُومز آند تِيكْسْتْبُوكس؛ ثَانْكس تُو تِكْنُولُوجِي، سْتْيُودِينْتس كَان نَاو أَكْسِيس هَاي كْوَالِيتِي لِيسُونز، سَايِنْتِيفِيك آرْتِيكِلز، آند أُونْلَايْن كُورْسِيز فْرُوم إِنِي وِير إِن ذَا وِيرْلْد أَت إِنِي تَايْم.',
        ar: 'في عالم اليوم، لم يعد التعليم مقتصراً على قاعات الدراسة والكتب المدرسية؛ فبفضل التكنولوجيا، بات بإمكان الطلاب الآن الوصول إلى دروس عالية الجودة ومقالات علمية ودورات عبر الإنترنت من أي مكان في العالم وفي أي وقت.',
        ipa: '/ɪn təˈdeɪz wɜːld ˌedʒuˈkeɪʃn ɪz nəʊ ˈlɒŋɡə ˈlɪmɪtɪd tuː ˈklɑːsruːmz ænd ˈtekstbʊks θæŋks tuː tekˈnɒlədʒi ˈstjuːdnts kæn naʊ ˈækses haɪ ˈkwɒləti ˈlesnz ˌsaɪənˈtɪfɪk ˈɑːtɪklz ænd ˈɒnlaɪn ˈkɔːsɪz frɒm ˈeniweə ɪn ðə wɜːld æt ˈeni taɪm/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type C) #8 | Concept: Digital education & global accessibility'
      },
      {
        id: 's2as_u3_l3_c2',
        num: '[02]',
        en: 'Although the Algerian education system has improved a lot in recent decades, there are still challenges such as overcrowded classes, lack of laboratories, and the need for better training of teachers in modern teaching methods.',
        nhqra: 'أُولْذُو ذِي أَلْجِيرِيَان إِيجُوكِيشَن سِيسْتِيم هَاز إِيمْپـرُوڤد إِ لُوت إِن رِيسِينت دِيكِيدز، ذِير آر سْتِيل تْشَالِينْدجِز سَاتْش أَز أُوڤِرْكْرَاوْدِد كْـلَاسِيز، لَاك أُوف لَابُورَاتُورِيز، آند ذَا نِيد فُور بَاتِر تْرِينِينغ أُوف تِيتْشِيرز إِن مُودِرْن تِيتْشِينغ مِيثُودز.',
        ar: 'على الرغم من أن منظومة التعليم الجزائرية قد تطورت كثيراً خلال العقود الأخيرة، إلا أنه لا تزال هناك تحديات قائمة مثل اكتظاظ الأقسام، ونقص المخابر، والحاجة إلى تدريب أفضل للمعلمين على طرائق التدريس الحديثة.',
        ipa: '/ɔːlˈðəʊ ði ælˈdʒɪəriən ˌedʒuˈkeɪʃn ˈsɪstəm hæz ɪmˈpruːvd ə lɒt ɪn ˈriːsnt ˈdekeɪdz ðeər ɑː stɪl ˈtʃælɪndʒɪz sʌtʃ æz ˌəʊvəˈkraʊdɪd ˈklɑːsɪz læk ɒv ləˈbɒrətriz ænd ðə niːd fɔː ˈbetə ˈtreɪnɪŋ ɒv ˈtiːtʃəz ɪn ˈmɒdən ˈtiːtʃɪŋ ˈmeθədz/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type C) #9 | Concept: Challenges and reforms in the Algerian educational system'
      },
      {
        id: 's2as_u3_l3_c3',
        num: '[03]',
        en: 'Developing critical thinking skills in young students is one of the most important goals of education, because citizens who can analyse, question, and reason are the foundation of any healthy democracy and a prosperous society.',
        nhqra: 'دِيڤِيلُوڤِينغ كْرِيتِيكَال ثِينكِينغ سْكِيلز إِن يَانغ سْتْيُودِينْتس إِز وَان أُوف ذَا مُوسْت إِيمْپُورْتَانت غُولز أُوف إِيجُوكِيشَن، بِيكُوز سِيتِيزِينز هُو كَان أَنَالَايز، كْوِيسْتْشَن، آند رِيزُون آر ذَا فَااوْنْدِيشَن أُوف إِنِي هِيلْثِي دِيمُوكْرَاسِي آند إِ پـرُوسْپِيرَس سُوسَايِتِي.',
        ar: 'يُعد تطوير مهارات التفكير الناقد لدى الطلاب اليافعين من أهم أهداف التعليم، لأن المواطنين القادرين على التحليل والمساءلة والاستدلال المنطقي هم عماد وركيزة أي مجتمع مزدهر وديمقراطية سليمة.',
        ipa: '/dɪˈveləpɪŋ ˈkrɪtɪkl ˈθɪŋkɪŋ skɪlz ɪn jʌŋ ˈstjuːdnts ɪz wʌn ɒv ðə məʊst ɪmˈpɔːtənt ɡəʊlz ɒv ˌedʒuˈkeɪʃn bɪˈkɒz ˈsɪtɪznz huː kæn ˈænəlaɪz ˈkwestʃən ænd ˈriːzn ɑː ðə faʊnˈdeɪʃn ɒv ˈeni ˈhelθi dɪˈmɒkrəsi ænd ə ˈprɒspərəs səˈsaɪəti/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type C) #10 | Concept: Critical thinking as foundation of society'
      },
      {
        id: 's2as_u3_l3_c4',
        num: '[04]',
        en: 'If a child grows up in a home where books are valued, questions are welcomed, and curiosity is encouraged, that child will most probably become a lifelong learner who is able to face the challenges of the modern world with confidence and creativity.',
        nhqra: 'إِف إِ تْشَايْلْد غْرُوز أَاپ إِن إِ هُوم وِير بُوكس آر ڤَالْيُود، كْوِيسْتْشَنز آر وِيلْكَامْد، آند كْيُورِيُوسِيتِي إِز إِنْكَارِيدْجْد، ذَات تْشَايْلْد وِيل مُوسْت پـرُوبَابْلِي بِيكَام إِ لَايْفْـلُونغ لِيرْنِير هُو إِز إِيبِل تُو فِيس ذَا تْشَالِينْدجِز أُوف ذَا مُودِرْن وِيرْلْد وِذ كُونْفِيدِينس آند كْرِيِيتِيڤِيتِي.',
        ar: 'إذا نشأ الطفل في بيت يُقدّر الكتب، ويرحب بالأسئلة، ويشجع الفضول المعرفي، فمن المرجح جداً أن يصبح متعلماً مدى الحياة قادراً على مواجهة تحديات العالم المعاصر بثقة وإبداع.',
        ipa: '/ɪf ə tʃaɪld ɡrəʊz ʌp ɪn ə həʊm weə bʊks ɑː ˈvæljuːd ˈkwestʃənz ɑː ˈwelkəmd ænd ˌkjʊəriˈɒsəti ɪz ɪnˈkʌrɪdʒd ðæt tʃaɪld wɪl məʊst ˈprɒbəbli bɪˈkʌm ə ˈlaɪflɒŋ ˈlɜːnə huː ɪz ˈeɪbl tuː feɪs ðə ˈtʃælɪndʒɪz ɒv ðə ˈmɒdən wɜːld wɪð ˈkɒnfɪdəns ænd ˌkriːeɪˈtɪvəti/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type C) #26 | Concept: The home environment and lifelong learning'
      },
      {
        id: 's2as_u3_l3_c5',
        num: '[05]',
        en: 'Many educational experts today believe that the traditional method of teaching, where the teacher speaks and the students only listen, should be replaced by more interactive methods such as group projects, debates, and problem-solving activities.',
        nhqra: 'مِينِي إِيجُوكِيشَنَال إِكْسْپِيرْتس تُودِي بِلِيڤ ذَات ذَا تْرَادِيشُونَال مِيثُود أُوف تِيتْشِينغ، وِير ذَا تِيتْشِير سْپِيكس آند ذَا سْتْيُودِينْتس أُونْلِي لِيسِين، شُود بِي رِيپـلِيسْد بَاي مُور إِنْتِرَاكْتِيڤ مِيثُودز سَاتْش أَز غْرُوڤ پـرُوجِيكْتس، دِيبِيتس، آند پـرُوبْلِم سُولڤِينغ أَاكْتِيڤِيتِيز.',
        ar: 'يرى العديد من خبراء التربية والتعليم اليوم أن طريقة التدريس التقليدية، حيث يتحدث المعلم ويكتفي الطلاب بالاستماع، يجب استبدالها بأساليب أكثر تفاعلية مثل المشاريع الجماعية، والمناظرات، وأنشطة حل المشكلات.',
        ipa: '/ˈmeni ˌedʒuˈkeɪʃənl ˈekspɜːts təˈdeɪ bɪˈliːv ðæt ðə trəˈdɪʃənl ˈmeθəd ɒv ˈtiːtʃɪŋ weə ðə ˈtiːtʃə spiːks ænd ðə ˈstjuːdnts ˈəʊnli ˈlɪsn ʃʊd biː rɪˈpleɪst baɪ mɔːr ˌɪntərˈæktɪv ˈmeθədz sʌtʃ æz ɡruːp ˈprɒdʒekts dɪˈbeɪts ænd ˈprɒbləm ˌsɒlvɪŋ ækˈtɪvətiz/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type C) #27 | Concept: Modern interactive teaching vs. traditional lecturing'
      },
      {
        id: 's2as_u3_l3_c6',
        num: '[06]',
        en: 'The future of any country depends on the quality of education it provides to its young generation, because the students of today will be the doctors, engineers, scientists, and leaders of tomorrow.',
        nhqra: 'ذَا فْيُوتْشُور أُوف إِنِي كَانْتْرِي دِيپِيندز أُون ذَا كْوَالِيتِي أُوف إِيجُوكِيشَن إِت پـرُوڤَايدز تُو إِتس يَانغ جِينِيرِيشَن، بِيكُوز ذَا سْتْيُودِينْتس أُوف تُودِي وِيل بِي ذَا دُو كْتُورز، إِنْجِينِيرز، سَايِنْتِيستس، آند لِيدِيرز أُوف تُومُورُو.',
        ar: 'إن مستقبل أي بلد يعتمد اعتماداً كلياً على جودة التعليم الذي يقدمه لأجياله الشابة، لأن طلاب اليوم هم أطباء ومهندسو وعلماء وقادة الغد.',
        ipa: '/ðə ˈfjuːtʃə ɒv ˈeni ˈkʌntri dɪˈpendz ɒn ðə ˈkwɒləti ɒv ˌedʒuˈkeɪʃn ɪt prəˈvaɪdz tuː ɪts jʌŋ ˌdʒenəˈreɪʃn bɪˈkɒz ðə ˈstjuːdnts ɒv təˈdeɪ wɪl biː ðə ˈdɒktəz ˌendʒɪˈnɪəz ˈsaɪəntɪsts ænd ˈliːdəz ɒv təˈmɒrəʊ/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type C) #28 | Concept: Education as the cornerstone of national future'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: المناقشات التربوية وحوارات الإصلاح (Educational Debates & Inquiry)
  // =========================================================================
  {
    id: 's2as_u3_l4_debates_inquiry',
    name: '04 - Educational Debates, Dropouts & Classroom Inquiry',
    category: 'السداسي الثاني • 2AS • Unit 3: Education Matters',
    icon: '🗣️',
    description: 'الأسئلة الحوارية والجدلية (Types D & E): المقارنة بين الحفظ والتعلم، نظام التقييم، معالجة التسرب المدرسي، والتعليم الرقمي مقابل الحضوري.',
    academicModule: 'Unit 3: Education Matters • Critical Inquiries & Educational Debates (Types D & E)',
    academicSource: 'Getting Through 2AS — Unit 3: Education Matters',
    grammarNotes: 'أسئلة إبداء الرأي والتحليل: What is the difference between...?, Should students be evaluated...?, Discuss whether...',
    practiceTip: 'استخدم مصطلحات الحجاج: High marks versus real understanding، وتأثير اكتظاظ الأقسام.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_l4_c1',
        num: '[01]',
        en: 'What is the difference between memorising and learning?',
        nhqra: 'وَات إِز ذَا دِيفِيرِينس بِيـتْوِين مِيمُورَايزِينغ آند لِيرْنِينغ؟',
        ar: 'ما هو الفرق الجوهري بين الحفظ والتعلّم؟',
        ipa: '/wɒt ɪz ðə ˈdɪfrəns bɪˈtwiːn ˈmeməraɪzɪŋ ænd ˈlɜːnɪŋ/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type D) #11 | Critical Inquiry: Memorizing vs. Learning'
      },
      {
        id: 's2as_u3_l4_c2',
        num: '[02]',
        en: 'Do you think the Algerian school system prepares students well for university?',
        nhqra: 'دُو يُو ثِينك ذِي أَلْجِيرِيَان سْكُول سِيسْتِيم پـرِيپِيرز سْتْيُودِينْتس وِيل فُور يُونِيڤِيرْسِيتِي؟',
        ar: 'هل تعتقد أن المنظومة المدرسية الجزائرية تعد الطلاب إعداداً جيداً للتعليم الجامعي؟',
        ipa: '/duː juː θɪŋk ði ælˈdʒɪəriən skuːl ˈsɪstəm prɪˈpeəz ˈstjuːdnts wel fɔː ˌjuːnɪˈvɜːsəti/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type D) #12 | Critical Inquiry: Secondary to University transition'
      },
      {
        id: 's2as_u3_l4_c3',
        num: '[03]',
        en: 'How can schools reduce the number of dropouts?',
        nhqra: 'هَاو كَان سْكُولز رِيدْيُوس ذَا نَامْبِر أُوف دْرُوپـأَوْتس؟',
        ar: 'كيف يمكن للمدارس أن تقلل من معدلات ونسب المتسربين من التعليم؟',
        ipa: '/haʊ kæn skuːlz rɪˈdjuːs ðə ˈnʌmbə ɒv ˈdrɒpaʊts/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type D) #13 | Critical Inquiry: Combating school dropouts'
      },
      {
        id: 's2as_u3_l4_c4',
        num: '[04]',
        en: 'Should students be evaluated only through exams or through other methods too?',
        nhqra: 'شُود سْتْيُودِينْتس بِي إِيڤَالْيُوئِيتِد أُونْلِي ثْرُو إِغْزَامز أُور ثْرُو أَذِر مِيثُودز تُو؟',
        ar: 'هل ينبغي تقييم الطلاب من خلال الامتحانات فقط، أم عبر طرائق تقييمية أخرى أيضاً؟',
        ipa: '/ʃʊd ˈstjuːdnts biː ɪˈvæljueɪtɪd ˈəʊnli θruː ɪɡˈzæmz ɔː θruː ˈʌðə ˈmeθədz tuː/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type D) #14 | Critical Inquiry: Student evaluation systems'
      },
      {
        id: 's2as_u3_l4_c5',
        num: '[05]',
        en: 'Why is literacy still an important issue in some countries today?',
        nhqra: 'وَاي إِز لِيتِيرَاسِي سْتِيل إِن إِيمْپُورْتَانت إِيشُو إِن سَام كَانْتْرِيز تُودِي؟',
        ar: 'لماذا لا تزال مسألة محو الأمية قضية هامة في بعض بلدان العالم اليوم؟',
        ipa: '/waɪ ɪz ˈlɪtərəsi stɪl ən ɪmˈpɔːtnt ˈɪʃuː ɪn sʌm ˈkʌntriz təˈdeɪ/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type D) #15 | Critical Inquiry: Global literacy challenges'
      },
      {
        id: 's2as_u3_l4_c6',
        num: '[06]',
        en: 'Should the Algerian education system include more technology in classrooms?',
        nhqra: 'شُود ذِي أَلْجِيرِيَان إِيجُوكِيشَن سِيسْتِيم إِنْكْـلُود مُور تِكْنُولُوجِي إِن كْـلَاسْرُومز؟',
        ar: 'هل ينبغي للنظام التعليمي الجزائري إدماج المزيد من التكنولوجيا في الحجرات الدراسية؟',
        ipa: '/ʃʊd ði ælˈdʒɪəriən ˌedʒuˈkeɪʃn ˈsɪstəm ɪnˈkluːd mɔː tekˈnɒlədʒi ɪn ˈklɑːsruːmz/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type D) #29 | Critical Inquiry: Classroom technology in Algeria'
      },
      {
        id: 's2as_u3_l4_c7',
        num: '[07]',
        en: 'What is more important for a student: high marks or real understanding?',
        nhqra: 'وَات إِز مُور إِيمْپُورْتَانت فُور إِ سْتْيُودِينت: هَاي مَارْكس أُور رِيَل أَنْدِرْسْتَانْدِينغ؟',
        ar: 'أيهما أكثر أهمية للطالب: الحصول على علامات مرتفعة أم الفهم والاستيعاب الحقيقي؟',
        ipa: '/wɒt ɪz mɔːr ɪmˈpɔːtnt fɔːr ə ˈstjuːdnt haɪ mɑːks ɔː ˈrɪəl ˌʌndəˈstændɪŋ/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type D) #30 | Critical Inquiry: Grades vs. True understanding'
      },
      {
        id: 's2as_u3_l4_c8',
        num: '[08]',
        en: 'How can parents help their children succeed at school?',
        nhqra: 'هَاو كَان پِيرِينْتس هِيلپ ذِير تْشِيلْدْرِين سَاكْسِيد أَت سْكُول؟',
        ar: 'كيف يمكن للأولياء مساعدة أبنائهم على النجاح والتفوق في المدرسة؟',
        ipa: '/haʊ kæn ˈpeərənts help ðeə ˈtʃɪldrən səkˈsiːd æt skuːl/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type D) #31 | Critical Inquiry: Parental support in education'
      },
      {
        id: 's2as_u3_l4_c9',
        num: '[09]',
        en: 'Why do some students lose interest in school before finishing secondary education?',
        nhqra: 'وَاي دُو سَام سْتْيُودِينْتس لُوز إِنْتْرِست إِن سْكُول بِيفُور فِينِيشِينغ سِيكُونْدَارِي إِيجُوكِيشَن؟',
        ar: 'لماذا يفقد بعض الطلاب اهتمامهم بالدراسة قبل إتمام مرحلة التعليم الثانوي؟',
        ipa: '/waɪ duː sʌm ˈstjuːdnts luːz ˈɪntrəst ɪn skuːl bɪˈfɔː ˈfɪnɪʃɪŋ ˈsekəndri ˌedʒuˈkeɪʃn/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type D) #32 | Critical Inquiry: Student disengagement'
      },
      {
        id: 's2as_u3_l4_c10',
        num: '[10]',
        en: 'Discuss with your classmate whether online learning can replace traditional classrooms.',
        nhqra: 'دِيسْكَاس وِذ يُور كْـلَاسْمِيت وِذِر أُونْلَايْن لِيرْنِينغ كَان رِيپـلِيس تْرَادِيشُونَال كْـلَاسْرُومز.',
        ar: 'ناقش مع زميلك في القسم ما إذا كان التعلم عن بعد عبر الإنترنت قادراً على الحلول محل قاعات الدراسة التقليدية.',
        ipa: '/dɪˈskʌs wɪð jɔː ˈklɑːsmeɪt ˈweðər ˈɒnlaɪn ˈlɜːnɪŋ kæn rɪˈpleɪs trəˈdɪʃənl ˈklɑːsruːmz/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type E) #16 | Collaborative Debate: Online vs. In-person learning'
      },
      {
        id: 's2as_u3_l4_c11',
        num: '[11]',
        en: 'Compare the education system in Algeria with that of a European country you know.',
        nhqra: 'كُومْپِير ذِي إِيجُوكِيشَن سِيسْتِيم إِن أَلْجِيرِيَا وِذ ذَات أُوف إِ يُورُوپِيَان كَانْتْرِي يُو نُو.',
        ar: 'قارن بين النظام التعليمي في الجزائر ونظام دولة أوروبية تعرفها.',
        ipa: '/kəmˈpeə ði ˌedʒuˈkeɪʃn ˈsɪstəm ɪn ælˈdʒɪəriə wɪð ðæt ɒv ə ˌjʊərəˈpiːən ˈkʌntri juː nəʊ/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type E) #17 | Comparative Study: Algerian and European education'
      },
      {
        id: 's2as_u3_l4_c12',
        num: '[12]',
        en: 'Explain why a good teacher can change the life of a student.',
        nhqra: 'إِكْسْپـلِين وَاي إِ غُود تِيتْشِير كَان تْشِينْدج ذَا لَايْف أُوف إِ سْتْيُودِينت.',
        ar: 'اشرح وعلل لماذا يستطيع المعلم المتميز أن يغير مجرى حياة الطالب تماماً.',
        ipa: '/ɪkˈspleɪn waɪ ə ɡʊd ˈtiːtʃə kæn tʃeɪndʒ ðə laɪf ɒv ə ˈstjuːdnt/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type E) #18 | Explanatory Task: Impact of an inspiring teacher'
      },
      {
        id: 's2as_u3_l4_c13',
        num: '[13]',
        en: 'Analyse the impact of overcrowded classrooms on the quality of education.',
        nhqra: 'أَنَالَايز ذِي إِيمْپَاكْت أُوف أُوڤِرْكْرَاوْدِد كْـلَاسْرُومز أُون ذَا كْوَالِيتِي أُوف إِيجُوكِيشَن.',
        ar: 'حلل أثر وتأثير اكتظاظ الحجرات الدراسية على جودة ونوعية التعليم المقدم.',
        ipa: '/ˈænəlaɪz ði ˈɪmpækt ɒv ˌəʊvəˈkraʊdɪd ˈklɑːsruːmz ɒn ðə ˈkwɒləti ɒv ˌedʒuˈkeɪʃn/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type E) #33 | Analytical Task: Impact of overcrowded classes'
      },
      {
        id: 's2as_u3_l4_c14',
        num: '[14]',
        en: 'Discuss whether exams are the best way to measure a student\'s abilities.',
        nhqra: 'دِيسْكَاس وِذِر إِغْزَامز آر ذَا بِيست وِي تُو مِيجُور إِ سْتْيُودِينْتس أَبِيلِيتِيز.',
        ar: 'ناقش ما إذا كانت الامتحانات هي الطريقة المثلى والوحيدة لقياس قدرات وكفاءات الطالب.',
        ipa: '/dɪˈskʌs ˈweðər ɪɡˈzæmz ɑː ðə best weɪ tuː ˈmeʒər ə ˈstjuːdnts əˈbɪlətiz/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type E) #34 | Discussion Task: Effectiveness of formal exams'
      },
      {
        id: 's2as_u3_l4_c15',
        num: '[15]',
        en: 'Explain why education is often called "the key to development".',
        nhqra: 'إِكْسْپـلِين وَاي إِيجُوكِيشَن إِز أُوفِين كُولْد "ذَا كِي تُو دِيڤِيلُوڤْمِينت".',
        ar: 'اشرح لماذا يُطلق على التعليم في كثير من الأحيان وصف "مفتاح التنمية والتطور".',
        ipa: '/ɪkˈspleɪn waɪ ˌedʒuˈkeɪʃn ɪz ˈɒfn kɔːld ðə kiː tuː dɪˈveləpmənt/',
        context: 'Unit 3: Education Matters | Sentence Bank (Type E) #35 | Explanatory Task: Education as the key to development'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: التدريب على أسئلة ومقالات البكالوريا في التعليم (BAC Exam Preparation)
  // =========================================================================
  {
    id: 's2as_u3_l5_bac_exam_prep',
    name: '05 - BAC-Style Examination Tasks & Educational Essays',
    category: 'السداسي الثاني • 2AS • Unit 3: Education Matters',
    icon: '📝',
    description: 'نماذج أسئلة البكالوريا (BAC-style Tasks): تحليل مقولة تحويل المرايا إلى نوافذ، ماهية التعليم الحقيقي، ومواضيع التعبير الكتابي (120-150 كلمة).',
    academicModule: 'Unit 3: Education Matters • Official BAC-Style Evaluation Tasks',
    academicSource: 'Getting Through 2AS — Unit 3: Education Matters',
    grammarNotes: 'منهجية معالجة النصوص الفكرية: الفهم (Comprehension)، الاستدلال، وكتابة المقال الحجاجي (Argumentative Essay).',
    practiceTip: 'اكتب فقرة من 120 إلى 150 كلمة حول دور الأساتذة في بناء مستقبل الأمة، أو أسباب جعل التفكير الناقد في صلب التعليم.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u3_l5_c1',
        num: '[01]',
        en: 'Education is not just about going to school and getting a diploma; it is about developing the mind, the heart, and the character of a person.',
        nhqra: 'إِيجُوكِيشَن إِز نُوت جَاسْت أَبَاوْت غُوِينغ تُو سْكُول آند غِيتِينغ إِ دِيپـلُومَا؛ إِت إِز أَبَاوْت دِيڤِيلُوڤِينغ ذَا مَايْنْد، ذَا هَارْت، آند ذَا كَارَاكْتِر أُوف إِ پِيرْسُون.',
        ar: 'التعليم ليس مجرد ارتياد للمدرسة والحصول على شهادة؛ بل هو تنمية وتطوير لعقل الإنسان وقلبه وشخصيته.',
        ipa: '/ˌedʒuˈkeɪʃn ɪz nɒt dʒʌst əˈbaʊt ˈɡəʊɪŋ tuː skuːl ænd ˈɡetɪŋ ə dɪˈpləʊmə ɪt ɪz əˈbaʊt dɪˈveləpɪŋ ðə maɪnd ðə hɑːt ænd ðə ˈkærəktər ɒv ə ˈpɜːsn/',
        context: 'Unit 3: BAC-style Task Q1 | Core Statement on the true essence of education'
      },
      {
        id: 's2as_u3_l5_c2',
        num: '[02]',
        en: 'According to the author, what is education really about, and do you think school only prepares students for diplomas?',
        nhqra: 'أَكُورْدِينغ تُو ذِي أُوثُور، وَات إِز إِيجُوكِيشَن رِيَلِي أَبَاوْت، آند دُو يُو ثِينك سْكُول أُونْلِي پـرِيپِيرز سْتْيُودِينْتس فُور دِيپـلُومَاز؟',
        ar: 'بحسب الكاتب، ما هو جوهر التعليم الحقيقي، وهل ترى أن المدرسة تقتصر على إعداد الطلاب للشهادات فحسب؟',
        ipa: '/əˈkɔːdɪŋ tuː ði ˈɔːθə wɒt ɪz ˌedʒuˈkeɪʃn ˈrɪəli əˈbaʊt ænd duː juː θɪŋk skuːl ˈəʊnli prɪˈpeəz ˈstjuːdnts fɔː dɪˈpləʊməz/',
        context: 'Unit 3: BAC-style Task Q1 (a & b) | Reading comprehension and justification'
      },
      {
        id: 's2as_u3_l5_c3',
        num: '[03]',
        en: 'The whole purpose of education is to turn mirrors into windows.',
        nhqra: 'ذَا هُول پِيرْپُوس أُوف إِيجُوكِيشَن إِز تُو تِيرْن مِيرُورز إِنْتُو وِينْدُوز.',
        ar: '«الهدف الأسمى والغاية الكبرى من التعليم هي تحويل المرايا (التمحور حول الذات) إلى نوافذ (الانفتاح على العالم).» — سيدني هاريس',
        ipa: '/ðə həʊl ˈpɜːpəs ɒv ˌedʒuˈkeɪʃn ɪz tuː tɜːn ˈmɪrəz ˈɪntuː ˈwɪndəʊz/',
        context: 'Unit 3: BAC-style Task Q2 | Sydney J. Harris quote on educational vision'
      },
      {
        id: 's2as_u3_l5_c4',
        num: '[04]',
        en: 'Why does the author compare mirrors to windows, and how does education open new windows in your own life?',
        nhqra: 'وَاي دَاز ذِي أُوثُور كُومْپِير مِيرُورز تُو وِينْدُوز، آند هَاو دَاز إِيجُوكِيشَن أُوپن نْيُو وِينْدُوز إِن يُور أُون لَايْف؟',
        ar: 'لماذا قارن الكاتب المرايا بالنوافذ، وكيف يفتح التعليم نوافذ وآفاقاً جديدة في حياتك الشخصية؟',
        ipa: '/waɪ dʌz ði ˈɔːθə kəmˈpeə ˈmɪrəz tuː ˈwɪndəʊz ænd haʊ dʌz ˌedʒuˈkeɪʃn ˈəʊpən njuː ˈwɪndəʊz ɪn jɔːr əʊn laɪf/',
        context: 'Unit 3: BAC-style Task Q2 (b & c) | Metaphorical interpretation and self-reflection'
      },
      {
        id: 's2as_u3_l5_c5',
        num: '[05]',
        en: 'Topic 1: Write an essay of 120-150 words examining the role of teachers in shaping the future of a nation.',
        nhqra: 'تُوپِيك 1: رَايت إِن إِسِي أُوف 120-150 وِيردز إِغْزَامِينِينغ ذَا رُول أُوف تِيتْشِيرز إِن شِيپِينغ ذَا فْيُوتْشُور أُوف إِ نِيشَن.',
        ar: 'الموضوع 1: اكتب مقالاً من 120 إلى 150 كلمة تبين فيه الدور الجوهري للمعلمين في تشكيل وبناء مستقبل الأمة.',
        ipa: '/ˈtɒpɪk wʌn raɪt ən ˈeseɪ ɒv wʌn ˈhʌndrəd ænd ˈtwenti tuː wʌn ˈhʌndrəd ænd ˈfɪfti wɜːdz ɪɡˈzæmɪnɪŋ ðə rəʊl ɒv ˈtiːtʃəz ɪn ˈʃeɪpɪŋ ðə ˈfjuːtʃər ɒv ə ˈneɪʃn/',
        context: 'Unit 3: BAC-style Written Expression Q3 (a) | Essay on teachers\' role'
      },
      {
        id: 's2as_u3_l5_c6',
        num: '[06]',
        en: 'Topic 2 & 3: Why critical thinking should be at the centre of education, or the challenges facing the Algerian education system today.',
        nhqra: 'تُوپِيك 2 آند 3: وَاي كْرِيتِيكَال ثِينكِينغ شُود بِي أَت ذَا سِينْتِر أُوف إِيجُوكِيشَن، أُور ذَا تْشَالِينْدجِز فِيسِينغ ذِي أَلْجِيرِيَان إِيجُوكِيشَن سِيسْتِيم تُودِي.',
        ar: 'الموضوع 2 و3: لماذا يجب أن يكون التفكير الناقد في صميم التعليم، أو التحديات المعاصرة التي تواجه المنظومة التعليمية في الجزائر.',
        ipa: '/ˈtɒpɪk tuː ænd θriː waɪ ˈkrɪtɪkl ˈθɪŋkɪŋ ʃʊd biː æt ðə ˈsentər ɒv ˌedʒuˈkeɪʃn ɔː ðə ˈtʃælɪndʒɪz ˈfeɪsɪŋ ði ælˈdʒɪəriən ˌedʒuˈkeɪʃn ˈsɪstəm təˈdeɪ/',
        context: 'Unit 3: BAC-style Written Expression Q3 (b & c) | Essays on critical thinking and Algerian educational challenges'
      }
    ]
  }
];
