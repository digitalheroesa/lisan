import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)
 * الوحدة الثانية: A World of Discovery (عالم الاكتشافات والعلوم والبحث العلمي)
 * السداسي الأول — الشعب العلمية والشعب الأدبية (2AS Science & 2AS Lettres)
 * الكتاب المدرسي المعتمد: «Getting Through 2AS» — وزارة التربية الوطنية
 */

export const SECONDARY_2AS_UNIT2_OFFICIAL_DOCUMENT = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)',
  educationalLevel: 'السنة الثانية ثانوي (2AS) — الشعب العلمية والأدبية (2AS Science & 2AS Lettres)',
  phase: 'الطور الثانوي',
  officialTextbook: 'Getting Through 2AS (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي Getting Through 2AS ومخطط التدرج السنوي للتعلمات',
  unitNumber: 2,
  unitTitleEn: 'Unit 2 — A World of Discovery',
  unitTitleAr: 'الوحدة 2: عالم الاكتشافات (الاكتشافات العلمية، الاستكشاف، والمنهج العلمي)',
  term: 'السداسي الأول (Semester 1 / Term 1)',
  vocabularyFocus: [
    { term: 'discover', meaning: 'يكتشف', example: 'Scientists discover new medicines every year.' },
    { term: 'invention', meaning: 'اختراع', example: 'The invention of the internet changed the world.' },
    { term: 'explore', meaning: 'يستكشف', example: 'Astronauts explore outer space.' },
    { term: 'research', meaning: 'بحث علمي', example: 'Her research focuses on renewable energy.' },
    { term: 'breakthrough', meaning: 'اكتشاف / اختراق علمي', example: 'This medicine is a real breakthrough.' },
    { term: 'experiment', meaning: 'تجربة', example: 'The experiment lasted three months.' },
    { term: 'evidence', meaning: 'دليل، إثبات', example: 'There is strong evidence that the drug works.' },
    { term: 'prove', meaning: 'يثبت', example: 'The study proved that exercise helps the brain.' }
  ],
  competencies: [
    'التحكم في معجم العلوم والاستكشاف: discover, invention, explore, research, breakthrough, experiment, evidence, prove.',
    'صياغة الفرضيات العلمية ومناقشة خطوات المنهج التجريبي (The Scientific Method).',
    'التمييز بين الاكتشاف (Discovery) والاختراع (Invention) والبحث الأكاديمي (Research).',
    'تثمين دور العلماء العرب وتاريخ الإسهامات العلمية العالمية (History of Science).',
    'تحرير نصوص واستجابات لأسئلة تقييمية على نمط امتحان البكالوريا (BAC-style Questions & Essays).'
  ]
};

export const secondary2ASUnit2Lessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: المفردات العلمية والتراكيب الأساسية (Vocabulary Focus & Foundation)
  // =========================================================================
  {
    id: 's2as_u2_l1_vocabulary_foundation',
    name: '01 - Vocabulary Focus & Basic Sentences: Science & Discovery',
    category: 'السداسي الأول • 2AS • Unit 2: A World of Discovery',
    icon: '🔬',
    description: 'المفردات التأسيسية لعالم الاكتشافات والعلوم: معاني المصطلحات وتطبيقاتها في جمل أساسية، واستخدام الأفعال العلمية.',
    academicModule: 'Unit 2: A World of Discovery • Vocabulary Focus & Basic Sentences (Type A)',
    academicSource: 'Getting Through 2AS — Unit 2: A World of Discovery',
    grammarNotes: 'الأفعال التقريرية وأفعال النشاط العلمي في الحاضر البسيط، وتكوين الأسماء من الأفعال (discover -> discovery, invent -> invention).',
    practiceTip: 'فرّق بدقة بين discover (اكتشاف ما هو موجود أصلاً كالجاذبية) و invent (ابتكار شيء جديد لم يكن موجوداً كالهاتف).',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_l1_c1',
        num: '[01]',
        en: 'Scientists discover new things every day.',
        nhqra: 'سَايِنْتِيستس دِيسْكَڤِر نْيُو ثِينغز إِڤْرِي دِي.',
        ar: 'يكتشف العلماء أشياء جديدة كل يوم.',
        ipa: '/ˈsaɪəntɪsts dɪˈskʌvə njuː θɪŋz ˈevri deɪ/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type A) #1 | Vocabulary: discover'
      },
      {
        id: 's2as_u2_l1_c2',
        num: '[02]',
        en: 'The invention of the telescope was important.',
        nhqra: 'ذِي إِنْڤِينْشَن أُوف ذَا تِيلِيسْكُوپ وَاز إِيمْپُورْتَانت.',
        ar: 'كان اختراع المقراب (التلسكوب) مهماً.',
        ipa: '/ði ɪnˈvenʃən ɒv ðə ˈtelɪskəʊp wɒz ɪmˈpɔːtənt/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type A) #2 | Vocabulary: invention'
      },
      {
        id: 's2as_u2_l1_c3',
        num: '[03]',
        en: 'He works in a research laboratory.',
        nhqra: 'هِي وِيرْكس إِن إِ رِيسِيرْتْش لَابُورَاتُورِي.',
        ar: 'هو يعمل في مخبر للبحوث العلمية.',
        ipa: '/hiː wɜːks ɪn ə rɪˈsɜːtʃ ləˈbɒrətri/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type A) #3 | Vocabulary: research'
      },
      {
        id: 's2as_u2_l1_c4',
        num: '[04]',
        en: 'She made an important discovery.',
        nhqra: 'شِي مِيد إِن إِيمْپُورْتَانت دِيسْكَڤِرِي.',
        ar: 'لقد حققت اكتشافاً مهماً.',
        ipa: '/ʃiː meɪd ən ɪmˈpɔːtənt dɪˈskʌvəri/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type A) #19 | Vocabulary: discovery'
      },
      {
        id: 's2as_u2_l1_c5',
        num: '[05]',
        en: 'They are exploring the desert.',
        nhqra: 'ذِي آر إِكْسْپـلُورِينغ ذَا دِيزِيرت.',
        ar: 'إنهم يستكشفون الصحراء.',
        ipa: '/ðeɪ ɑːr ɪkˈsplɔːrɪŋ ðə ˈdezət/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type A) #20 | Vocabulary: explore'
      },
      {
        id: 's2as_u2_l1_c6',
        num: '[06]',
        en: 'The results prove his theory.',
        nhqra: 'ذَا رِيزَالْتس پـرُوڤ هِيز ثِيرِي.',
        ar: 'تُثبت النتائج نظريته.',
        ipa: '/ðə rɪˈzʌlts pruːv hɪz ˈθɪəri/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type A) #21 | Vocabulary: prove, theory'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: الاستكشاف العلمي والطب والتكنولوجيا (Scientific Exploration & Progress)
  // =========================================================================
  {
    id: 's2as_u2_l2_exploration_progress',
    name: '02 - Scientific Exploration & Technological Progress',
    category: 'السداسي الأول • 2AS • Unit 2: A World of Discovery',
    icon: '🚀',
    description: 'الجمل التركيبية الموسعة (Type B): استكشاف أعماق البحار، دور الطب والتكنولوجيا، والأدلة العلمية والتاريخ العلمي الجزائري والعربي.',
    academicModule: 'Unit 2: A World of Discovery • Complex Scientific Exploration (Type B)',
    academicSource: 'Getting Through 2AS — Unit 2: A World of Discovery',
    grammarNotes: 'بناء الجمل المركبة باستخدام ضمائر الوصل (who, which) والعبارات المصدرية (Gerund as subject: Exploring the deep sea...).',
    practiceTip: 'استخدم صيغ المقارنة العلمية: faster and more accurate than before.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_l2_c1',
        num: '[01]',
        en: 'Many of the medicines we use today were discovered by scientists who spent years doing research.',
        nhqra: 'مِينِي أُوف ذَا مِيدِيسِينز وِي يُوز تُودِي وِير دِيسْكَڤِرد بَاي سَايِنْتِيستس هُو سْپِينت يِيرز دُوئِينغ رِيسِيرْتْش.',
        ar: 'العديد من الأدوية التي نستخدمها اليوم اكتشفها علماء أمضوا سنوات في إجراء البحوث.',
        ipa: '/ˈmeni ɒv ðə ˈmedsnz wiː juːz təˈdeɪ wɜː dɪˈskʌvəd baɪ ˈsaɪəntɪsts huː spent jɪəz ˈduːɪŋ rɪˈsɜːtʃ/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type B) #4 | Key Concept: Medical discoveries & research'
      },
      {
        id: 's2as_u2_l2_c2',
        num: '[02]',
        en: 'Exploring the deep sea is one of the most exciting scientific adventures of our time.',
        nhqra: 'إِكْسْپـلُورِينغ ذَا دِيپ سِي إِز وَان أُوف ذَا مُوسْت إِكْسَايتِينغ سَايِنْتِيفِيك أَدْڤِينْتْشُورز أُوف أَوْر تَايْم.',
        ar: 'يُعد استكشاف أعماق البحار من أكثر المغامرات العلمية إثارة في عصرنا الحالي.',
        ipa: '/ɪkˈsplɔːrɪŋ ðə diːp siː ɪz wʌn ɒv ðə məʊst ɪkˈsaɪtɪŋ ˌsaɪənˈtɪfɪk ədˈventʃəz ɒv ˈaʊə taɪm/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type B) #5 | Key Concept: Deep sea exploration'
      },
      {
        id: 's2as_u2_l2_c3',
        num: '[03]',
        en: 'Modern technology has made scientific experiments faster and more accurate than before.',
        nhqra: 'مُودِرْن تِكْنُولُوجِي هَاز مِيد سَايِنْتِيفِيك إِكْسْپِيرِيمِينْتس فَاْسْتِر آند مُور أَكْيُورِيت ذَان بِيفُور.',
        ar: 'جعلت التكنولوجيا الحديثة التجارب العلمية أسرع وأكثر دقة مما كانت عليه من قبل.',
        ipa: '/ˈmɒdən tekˈnɒlədʒi hæz meɪd ˌsaɪənˈtɪfɪk ɪkˈsperɪmənts ˈfɑːstə ænd mɔːr ˈækjərət ðæn bɪˈfɔː/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type B) #6 | Key Concept: Accuracy in scientific experiments'
      },
      {
        id: 's2as_u2_l2_c4',
        num: '[04]',
        en: 'A major breakthrough in medicine can save millions of lives around the world.',
        nhqra: 'إِ مِيدْجُور بْرِيكْثْرُو إِن مِيدِيسِين كَان سِيڤ مِيلْيُونز أُوف لَايڤز أَرَاوْنْد ذَا وِيرْلْد.',
        ar: 'يمكن لاكتشاف طبي كبير (اختراق نوعي) أن ينقذ ملايين الأرواح حول العالم.',
        ipa: '/ə ˈmeɪdʒə ˈbreɪkθruː ɪn ˈmedsn kæn seɪv ˈmɪljənz ɒv laɪvz əˈraʊnd ðə wɜːld/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type B) #7 | Key Concept: Medical breakthrough'
      },
      {
        id: 's2as_u2_l2_c5',
        num: '[05]',
        en: 'Without scientific evidence, a theory remains only an idea that has not yet been tested.',
        nhqra: 'وِذَاوْت سَايِنْتِيفِيك إِيڤِيدِينس، إِ ثِيرِي رِيمِينز أُونْلِي إِنْ آيْدِيَا ذَات هَاز نُوت يِيت بِين تِيسْتِد.',
        ar: 'دون دليل علمي، تظل النظرية مجرد فكرة لم تُختبر بعد.',
        ipa: '/wɪˈðaʊt ˌsaɪənˈtɪfɪk ˈevɪdəns ə ˈθɪəri rɪˈmeɪnz ˈəʊnli ən aɪˈdɪə ðæt hæz nɒt jet biːn ˈtestɪd/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type B) #22 | Key Concept: Scientific evidence & hypothesis'
      },
      {
        id: 's2as_u2_l2_c6',
        num: '[06]',
        en: 'New inventions can change the way people work and communicate in just a few years.',
        nhqra: 'نْيُو إِنْڤِينْشَنز كَان تْشِينْدج ذَا وِي پِيپُول وِيرك آند كُومْيُونِيكِيت إِن جَاسْت إِ فْيُو يِيرز.',
        ar: 'يمكن للاختراعات الجديدة أن تغير طريقة عمل الناس وتواصلهم في بضع سنوات فقط.',
        ipa: '/njuː ɪnˈvenʃənz kæn tʃeɪndʒ ðə weɪ ˈpiːpl wɜːk ænd kəˈmjuːnɪkeɪt ɪn dʒʌst ə fjuː jɪəz/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type B) #23 | Key Concept: Technological impact'
      },
      {
        id: 's2as_u2_l2_c7',
        num: '[07]',
        en: 'Curiosity is the most important quality for anyone who wants to become a scientist.',
        nhqra: 'كْيُورِيُوسِيتِي إِز ذَا مُوسْت إِيمْپُورْتَانت كْوَالِيتِي فُور إِنِي وَان هُو وَانْتس تُو بِيكَام إِ سَايِنْتِيست.',
        ar: 'الفضول المعرفي هو أهم صفة لأي شخص يريد أن يصبح عالماً.',
        ipa: '/ˌkjʊəriˈɒsəti ɪz ðə məʊst ɪmˈpɔːtənt ˈkwɒləti fɔːr ˈeniwʌn huː wɒnts tuː bɪˈkʌm ə ˈsaɪəntɪsts/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type B) #24 | Key Concept: Curiosity in science'
      },
      {
        id: 's2as_u2_l2_c8',
        num: '[08]',
        en: 'Algeria has a long history of famous scholars who contributed to world science.',
        nhqra: 'أَلْجِيرِيَا هَاز إِ لُونغ هِيسْتُورِي أُوف فِيمَس سْكُولَارز هُو كُونْتْرِيبْيُوتِد تُو وِيرْلْد سَايِنس.',
        ar: 'للجزائر تاريخ طويل من العلماء الأعلام الذين ساهموا في مسيرة العلوم العالمية.',
        ipa: '/ælˈdʒɪəriə hæz ə lɒŋ ˈhɪstəri ɒv ˈfeɪməs ˈskɒləz huː kənˈtrɪbjuːtɪd tuː wɜːld ˈsaɪəns/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type B) #25 | Key Concept: Algerian scholars & heritage'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: نصوص المنهج العلمي والتحليل المتقدم (The Scientific Method & Analysis)
  // =========================================================================
  {
    id: 's2as_u2_l3_scientific_method',
    name: '03 - The Scientific Method, Laboratories & Accidental Discoveries',
    category: 'السداسي الأول • 2AS • Unit 2: A World of Discovery',
    icon: '🧪',
    description: 'النصوص المركبة والتحليلية (Type C): خطوات المنهج العلمي الصارم، الاكتشافات العرضية (البنسلين)، والتعاون العلمي الدولي.',
    academicModule: 'Unit 2: A World of Discovery • Academic Scientific Analysis (Type C)',
    academicSource: 'Getting Through 2AS — Unit 2: A World of Discovery',
    grammarNotes: 'أدوات الربط المنطقي المتقدمة: When clauses, Participle clauses (forming, collecting, analysing), Contrast clauses (Although...).',
    practiceTip: 'احفظ خطوات المنهج العلمي: forming a hypothesis, collecting data, analysing results, and drawing conclusions.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_l3_c1',
        num: '[01]',
        en: 'Throughout history, human beings have always been curious about the world around them, and this curiosity has led to great discoveries that have completely changed the way we live, communicate, and understand the universe.',
        nhqra: 'ثْرُووَاوْت هِيسْتُورِي، هْيُومَان بِيئِينغز هَاڤ أُولْوِيز بِين كْيُورِيَس أَبَاوْت ذَا وِيرْلْد أَرَاوْنْد ذِيم، آند ذِيس كْيُورِيُوسِيتِي هَاز لِيد تُو غْرِيت دِيسْكَڤِرِيز ذَات هَاڤ كُومْپـلِيتْلِي تْشِينْدجْد ذَا وِي وِي لِيڤ، كُومْيُونِيكِيت، آند أَنْدِرْسْتَانْد ذَا يُونِيڤِيرس.',
        ar: 'على مر التاريخ، كان البشر دائماً شغوفين وفضوليين لمعرفة العالم من حولهم، وقد قاد هذا الفضول إلى اكتشافات عظيمة غيرت تماماً الطريقة التي نعيش بها ونتواصل ونفهم بها الكون.',
        ipa: '/θruːˈaʊt ˈhɪstəri ˈhjuːmən ˈbiːɪŋz hæv ˈɔːlweɪz biːn ˈkjʊəriəs əˈbaʊt ðə wɜːld əˈraʊnd ðem ænd ðɪs ˌkjʊəriˈɒsəti hæz led tuː ɡreɪt dɪˈskʌvəriz ðæt hæv kəmˈpliːtli tʃeɪndʒd ðə weɪ wiː lɪv kəˈmjuːnɪkeɪt ænd ˌʌndəˈstænd ðə ˈjuːnɪvɜːs/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type C) #8 | Concept: History of human curiosity & discoveries'
      },
      {
        id: 's2as_u2_l3_c2',
        num: '[02]',
        en: 'When scientists carry out an experiment, they must follow strict steps: forming a hypothesis, collecting data, analysing the results, and then drawing a clear conclusion based on the evidence they have gathered.',
        nhqra: 'وِين سَايِنْتِيستس كَارِي أَوْت إِن إِكْسْپِيرِيمِينت، ذِي مَاسْت فُولُو سْتْرِيكْت سْتِيپْس: فُورْمِينغ إِ هَايْپُوثِيسِيس، كُولِيكْتِينغ دَاتَا، أَنَالَايْزِينغ ذَا رِيزَالْتس، آند ذِين دْرُوئِينغ إِ كْـلِير كُونْكْـلُوجَن بِيْسْد أُون ذِي إِيڤِيدِينس ذِي هَاڤ غَاذِيرْد.',
        ar: 'عندما يُجري العلماء تجربة، يجب عليهم اتباع خطوات صارمة: صياغة الفرضية، جمع البيانات، تحليل النتائج، ومن ثم استخلاص نتيجة واضحة بناءً على الأدلة التي جمعوها.',
        ipa: '/wen ˈsaɪəntɪsts ˈkæri aʊt ən ɪkˈsperɪmənt ðeɪ mʌst ˈfɒləʊ strɪkt steps ˈfɔːmɪŋ ə haɪˈpɒθəsɪs kəˈlektɪŋ ˈdeɪtə ˈænəlaɪzɪŋ ðə rɪˈzʌlts ænd ðen ˈdrɔːɪŋ ə klɪə kənˈkluːʒən beɪst ɒn ði ˈevɪdəns ðeɪ hæv ˈɡæðəd/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type C) #9 | Concept: The Scientific Method steps'
      },
      {
        id: 's2as_u2_l3_c3',
        num: '[03]',
        en: 'Some of the most important discoveries in history, such as penicillin and electricity, happened almost by accident, which shows that careful observation and an open mind are essential qualities for any good scientist.',
        nhqra: 'سَام أُوف ذَا مُوسْت إِيمْپُورْتَانت دِيسْكَڤِرِيز إِن هِيسْتُورِي، سَاتْش أَز پِينِيسِيلِين آند إِلِيكْتْرِيسِيتِي، هَاپِينْد أُولْمُوست بَاي أَكْسِيدِينت، وِيتْش شُوز ذَات كِيرْفُول أُوبْزِرڤِيشَن آند إِن أُوپن مَايْنْد آر إِسِينْشَل كْوَالِيتِيز فُور إِنِي غُود سَايِنْتِيست.',
        ar: 'إن بعض أهم الاكتشافات في التاريخ، مثل البنسلين والكهرباء، حدثت تقريباً عن طريق الصدفة، وهو ما يوضح أن الملاحظة الدقيقة والعقل المتفتح صفتان أساسيتان لأي عالم متميز.',
        ipa: '/sʌm ɒv ðə məʊst ɪmˈpɔːtənt dɪˈskʌvəriz ɪn ˈhɪstəri sʌtʃ æz ˌpenəˈsɪlɪn ænd ɪˌlekˈtrɪsəti ˈhæpənd ˈɔːlməʊst baɪ ˈæksɪdənt wɪtʃ ʃəʊz ðæt ˈkeəfʊl ˌɒbzəˈveɪʃən ænd ən ˈəʊpən maɪnd ɑːr ɪˈsenʃəl ˈkwɒlətiz fɔːr ˈeni ɡʊd ˈsaɪəntɪst/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type C) #10 | Concept: Accidental discoveries & observation'
      },
      {
        id: 's2as_u2_l3_c4',
        num: '[04]',
        en: 'If you visit a modern laboratory today, you will see scientists wearing white coats, using advanced computers, and cooperating with researchers from different countries in order to find solutions to the most difficult problems facing humanity.',
        nhqra: 'إِف يُو ڤِيزِيت إِ مُودِرْن لَابُورَاتُورِي تُودِي، يُو وِيل سِي سَايِنْتِيستس وِيرِينغ وَايت كُوتس، يُوزِينغ أَدْڤَانْسْد كُومْپـيُوتِيرز، آند كُووُوپِرِيتِينغ وِذ رِيسِيرْتْشِيرز فْرُوم دِيفِيرِينت كَانْتْرِيز إِن أُورْدِر تُو فَاينْد سُولُوشَنز تُو ذَا مُوسْت دِيفِيكَالت پـرُوبْلِمز فِيسِينغ هْيُومَانِيتِي.',
        ar: 'إذا زرت مخبراً حديثاً اليوم، سترى علماء يرتدون مآزر بيضاء، ويستخدمون حواسيب متطورة، ويتعاونون مع باحثين من مختلف الدول لإيجاد حلول لأصعب المشكلات التي تواجه البشرية.',
        ipa: '/ɪf juː ˈvɪzɪt ə ˈmɒdən ləˈbɒrətri təˈdeɪ juː wɪl siː ˈsaɪəntɪsts ˈweərɪŋ waɪt kəʊts ˈjuːzɪŋ ədˈvɑːnst kəmˈpjuːtəz ænd kəʊˈɒpəreɪtɪŋ wɪð rɪˈsɜːtʃəz frɒm ˈdɪfrənt ˈkʌntriz ɪn ˈɔːdə tuː faɪnd səˈluːʃənz tuː ðə məʊst ˈdɪfɪkəlt ˈprɒbləmz ˈfeɪsɪŋ hjuːˈmænəti/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type C) #26 | Concept: Modern laboratory work & international collaboration'
      },
      {
        id: 's2as_u2_l3_c5',
        num: '[05]',
        en: 'Although some people think that we already know almost everything about our planet, scientists continue to discover new species of plants and animals every year, especially in the deep oceans that remain largely unexplored.',
        nhqra: 'أُولْذُو سَام پِيپُول ثِينك ذَات وِي أُولْرِيدِي نُو أُولْمُوست إِڤْرِي ثِينغ أَبَاوْت أَوْر پـلَانِيت، سَايِنْتِيستس كُونْتِينْيُو تُو دِيسْكَڤِر نْيُو سْپِيشِيز أُوف پـلَانْتس آند أَنِيمَالز إِڤْرِي يِير، إِسْپِيشَالِي إِن ذَا دِيپ أُوشَنز ذَات رِيمِين لَارْدجْلِي أَنِيكْسْپـلُورْد.',
        ar: 'على الرغم من اعتقاد بعض الناس أننا نعرف كل شيء تقريباً عن كوكبنا، إلا أن العلماء يواصلون اكتشاف أنواع جديدة من النباتات والحيوانات كل عام، خاصة في المحيطات العميقة التي لا تزال غير مستكشفة إلى حد كبير.',
        ipa: '/ɔːlˈðəʊ sʌm ˈpiːpl θɪŋk ðæt wiː ɔːlˈredi nəʊ ˈɔːlməʊst ˈevrɪθɪŋ əˈbaʊt ˈaʊə ˈplænɪt ˈsaɪəntɪsts kənˈtɪnjuː tuː dɪˈskʌvə njuː ˈspiːʃiːz ɒv plɑːnts ænd ˈænɪmlz ˈevri jɪə ɪˈspeʃəli ɪn ðə diːp ˈəʊʃənz ðæt rɪˈmeɪn ˈlɑːdʒli ˌʌnɪkˈsplɔːd/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type C) #27 | Concept: Biodiversity & unexplored frontiers'
      },
      {
        id: 's2as_u2_l3_c6',
        num: '[06]',
        en: 'The greatest scientific discoveries of the past, from gravity to vaccines, all began with a simple question that someone dared to ask, which proves that curiosity is the true engine of human progress.',
        nhqra: 'ذَا غْرِيتِست سَايِنْتِيفِيك دِيسْكَڤِرِيز أُوف ذَا پَاسْت، فْرُوم غْرَاڤِيتِي تُو ڤَاكْسِينز، أُول بِیغَان وِذ إِ سِيمْپِل كْوِيسْتْشَن ذَات سَامْوَان دِيرْد تُو آسْك، وِيتْش پـرُوڤز ذَات كْيُورِيُوسِيتِي إِز ذَا تْرُو إِنْجِين أُوف هْيُومَان پـرُوغْرِيس.',
        ar: 'إن أعظم الاكتشافات العلمية في الماضي، من الجاذبية إلى اللقاحات، بدأت جميعها بسؤال بسيط تجرأ شخص ما على طرحه، مما يثبت أن الفضول هو المحرك الحقيقي للتقدم الإنساني.',
        ipa: '/ðə ˈɡreɪtɪst ˌsaɪənˈtɪfɪk dɪˈskʌvəriz ɒv ðə pɑːst frɒm ˈɡrævəti tuː ˈvæksiːnz ɔːl bɪˈɡæn wɪð ə ˈsɪmpl ˈkwestʃən ðæt ˈsʌmwʌn deəd tuː ɑːsk wɪtʃ pruːvz ðæt ˌkjʊəriˈɒsəti ɪz ðə truː ˈendʒɪn ɒv ˈhjuːmən ˈprəʊɡres/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type C) #28 | Concept: Scientific inquiry as engine of progress'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: الأسئلة التفكيرية وحوارات النقاش (Discussion, Debates & Reasoning)
  // =========================================================================
  {
    id: 's2as_u2_l4_debates_reasoning',
    name: '04 - Scientific Debates, Critical Inquiry & Reasoning',
    category: 'السداسي الأول • 2AS • Unit 2: A World of Discovery',
    icon: '💬',
    description: 'الأسئلة الحوارية والاستكشافية (Types D & E): دور العلماء العرب، استكشاف الفضاء والبيئة، وأخلاقيات التقدم العلمي والتعلم من الفشل.',
    academicModule: 'Unit 2: A World of Discovery • Critical Inquiry & Scientific Debates (Types D & E)',
    academicSource: 'Getting Through 2AS — Unit 2: A World of Discovery',
    grammarNotes: 'صيغ الأسئلة المفتوحة والشرطية: What would life be like without...?, Why do you think...?, Should governments...?',
    practiceTip: 'تدرب على المقارنة والتحليل العلمي: Compare the work of ancient Arab scientists with modern researchers.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_l4_c1',
        num: '[01]',
        en: 'What is the most important scientific discovery of the 21st century?',
        nhqra: 'وَات إِز ذَا مُوسْت إِيمْپُورْتَانت سَايِنْتِيفِيك دِيسْكَڤِرِي أُوف ذَا تْوِينْتِي فِيرْسْت سِينْتْشُرِي؟',
        ar: 'ما هو أهم اكتشاف علمي في القرن الحادي والعشرين؟',
        ipa: '/wɒt ɪz ðə məʊst ɪmˈpɔːtənt ˌsaɪənˈtɪfɪk dɪˈskʌvəri ɒv ðə ˌtwenti ˈfɜːst ˈsentʃəri/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type D) #11 | Critical Question: 21st century discoveries'
      },
      {
        id: 's2as_u2_l4_c2',
        num: '[02]',
        en: 'Why do you think space exploration is important for humanity?',
        nhqra: 'وَاي دُو يُو ثِينك سْپِيس إِكْسْپـلُورِيشَن إِز إِيمْپُورْتَانت فُور هْيُومَانِيتِي؟',
        ar: 'لماذا تعتقد أن استكشاف الفضاء مهم للبشرية؟',
        ipa: '/waɪ duː juː θɪŋk speɪs ˌekspləˈreɪʃən ɪz ɪmˈpɔːtənt fɔː hjuːˈmænəti/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type D) #12 | Critical Question: Space exploration'
      },
      {
        id: 's2as_u2_l4_c3',
        num: '[03]',
        en: 'Do you believe that all inventions have a positive effect on society?',
        nhqra: 'دُو يُو بِلِيڤ ذَات أُول إِنْڤِينْشَنز هَاڤ إِ پُوزِيتِيڤ إِفِيكْت أُون سُوسَايِتِي؟',
        ar: 'هل تعتقد أن جميع الاختراعات لها تأثير إيجابي على المجتمع؟',
        ipa: '/duː juː bɪˈliːv ðæt ɔːl ɪnˈvenʃənz hæv ə ˈpɒzətɪv ɪˈfekt ɒn səˈsaɪəti/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type D) #13 | Critical Question: Impact of inventions'
      },
      {
        id: 's2as_u2_l4_c4',
        num: '[04]',
        en: 'How can scientific research help solve environmental problems?',
        nhqra: 'هَاو كَان سَايِنْتِيفِيك رِيسِيرْتْش هِيلپ سُولڤ إِنْڤَايْرُونْمِينْتَال پـرُوبْلِمز؟',
        ar: 'كيف يمكن للبحث العلمي أن يساعد في حل المشكلات البيئية؟',
        ipa: '/haʊ kæn ˌsaɪənˈtɪfɪk rɪˈsɜːtʃ help sɒlv ɪnˌvaɪrənˈmentl ˈprɒbləmz/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type D) #14 | Critical Question: Science and environment'
      },
      {
        id: 's2as_u2_l4_c5',
        num: '[05]',
        en: 'What would life be like without the discoveries of penicillin?',
        nhqra: 'وَات وُود لَايْف بِي لَايْك وِذَاوْت ذَا دِيسْكَڤِرِيز أُوف پِينِيسِيلِين؟',
        ar: 'كيف ستكون الحياة لولا اكتشافات البنسلين والمضادات الحيوية؟',
        ipa: '/wɒt wʊd laɪf biː laɪk wɪˈðaʊt ðə dɪˈskʌvəriz ɒv ˌpenəˈsɪlɪn/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type D) #15 | Hypothetical Question: Life without penicillin'
      },
      {
        id: 's2as_u2_l4_c6',
        num: '[06]',
        en: 'What role did Arab scientists play in the history of science?',
        nhqra: 'وَات رُول دِيد أَرَاب سَايِنْتِيستس پـلِي إِن ذَا هِيسْتُورِي أُوف سَايِنس؟',
        ar: 'ما الدور الذي لعبه العلماء العرب في تاريخ العلوم؟',
        ipa: '/wɒt rəʊl dɪd ˈærəb ˈsaɪəntɪsts pleɪ ɪn ðə ˈhɪstəri ɒv ˈsaɪəns/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type D) #29 | Heritage Question: Arab scholars in science'
      },
      {
        id: 's2as_u2_l4_c7',
        num: '[07]',
        en: 'Should governments spend more money on space exploration or on education?',
        nhqra: 'شُود غَاڤِرْنْمِنْتس سْپِيند مُور مَانِي أُون سْپِيس إِكْسْپـلُورِيشَن أُور أُون إِيجُوكِيشَن؟',
        ar: 'هل ينبغي للحكومات إنفاق المزيد من الأموال على استكشاف الفضاء أم على التعليم؟',
        ipa: '/ʃʊd ˈɡʌvnmənts spend mɔː ˈmʌni ɒn speɪs ˌekspləˈreɪʃn ɔːr ɒn ˌedʒuˈkeɪʃn/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type D) #30 | Policy Debate: Space spending vs. education'
      },
      {
        id: 's2as_u2_l4_c8',
        num: '[08]',
        en: 'Can a discovery be considered truly great if it is not useful to humanity?',
        nhqra: 'كَان إِ دِيسْكَڤِرِي بِي كُونْسِيدَرد تْرُولِي غْرِيت إِف إِت إِز نُوت يُوسْفُول تُو هْيُومَانِيتِي؟',
        ar: 'هل يمكن اعتبار الاكتشاف عظيماً حقاً إذا لم يكن نافعاً للبشرية؟',
        ipa: '/kæn ə dɪˈskʌvəri biː kənˈsɪdəd ˈtruːli ɡreɪt ɪf ɪt ɪz nɒt ˈjuːsfl tuː hjuːˈmænəti/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type D) #31 | Ethics Question: Utility of discoveries'
      },
      {
        id: 's2as_u2_l4_c9',
        num: '[09]',
        en: 'Why do scientists publish their results in international journals?',
        nhqra: 'وَاي دُو سَايِنْتِيستس پَابْـلِيش ذِير رِيزَالْتس إِن إِنْتَرنَاشُونَال جِيرْنَالز؟',
        ar: 'لماذا ينشر العلماء نتائجهم في مجلات علمية دولية محكّمة؟',
        ipa: '/waɪ duː ˈsaɪəntɪsts ˈpʌblɪʃ ðeə rɪˈzʌlts ɪn ˌɪntəˈnæʃnəl ˈdʒɜːnlz/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type D) #32 | Academic Question: Scientific publication'
      },
      {
        id: 's2as_u2_l4_c10',
        num: '[10]',
        en: 'Discuss with your classmates whether scientific progress always benefits human beings.',
        nhqra: 'دِيسْكَاس وِذ يُور كْـلَاسْمِيتس وِذِر سَايِنْتِيفِيك پـرُوغْرِيس أُولْوِيز بِينِيفِيتس هْيُومَان بِيئِينغز.',
        ar: 'ناقش مع زملائك في القسم ما إذا كان التقدم العلمي يفيد البشر دائماً.',
        ipa: '/dɪˈskʌs wɪð jɔː ˈklɑːsmeɪts ˈweðə ˌsaɪənˈtɪfɪk ˈprəʊɡres ˈɔːlweɪz ˈbenɪfɪts ˈhjuːmən ˈbiːɪŋz/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type E) #16 | Classroom Debate: Scientific progress'
      },
      {
        id: 's2as_u2_l4_c11',
        num: '[11]',
        en: 'Compare the work of ancient Arab scientists with that of modern researchers.',
        nhqra: 'كُومْپِير ذَا وِيرك أُوف إِينْشِينت أَرَاب سَايِنْتِيستس وِذ ذَات أُوف مُودِرْن رِيسِيرْتْشِيرز.',
        ar: 'قارن بين أعمال العلماء العرب القدامى وأعمال الباحثين المعاصرين.',
        ipa: '/kəmˈpeə ðə wɜːk ɒv ˈeɪnʃənt ˈærəb ˈsaɪəntɪsts wɪð ðæt ɒv ˈmɒdən rɪˈsɜːtʃəz/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type E) #17 | Analytical Task: Ancient vs. Modern science'
      },
      {
        id: 's2as_u2_l4_c12',
        num: '[12]',
        en: 'Explain why the scientific method is important in any serious experiment.',
        nhqra: 'إِكْسْپـلِين وَاي ذَا سَايِنْتِيفِيك مِيثُود إِز إِيمْپُورْتَانت إِن إِنِي سِيرِيَس إِكْسْپِيرِيمِينت.',
        ar: 'اشرح لماذا يُعد المنهج العلمي مهماً في أي تجربة جادة.',
        ipa: '/ɪkˈspleɪn waɪ ðə ˌsaɪənˈtɪfɪk ˈmeθəd ɪz ɪmˈpɔːtənt ɪn ˈeni ˈsɪəriəs ɪkˈsperɪmənt/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type E) #18 | Explanatory Task: Importance of method'
      },
      {
        id: 's2as_u2_l4_c13',
        num: '[13]',
        en: 'Analyse the importance of collaboration between scientists from different countries.',
        nhqra: 'أَنَالَايز ذِي إِيمْپُورْتَانس أُوف كُولَابُورِيشَن بِيـتْوِين سَايِنْتِيستس فْرُوم دِيفِيرِينت كَانْتْرِيز.',
        ar: 'حلل أهمية التعاون بين العلماء من مختلف البلدان.',
        ipa: '/ˈænəlaɪz ði ɪmˈpɔːtəns ɒv kəˌlæbəˈreɪʃn bɪˈtwiːn ˈsaɪəntɪsts frɒm ˈdɪfrənt ˈkʌntriz/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type E) #33 | Analytical Task: International cooperation'
      },
      {
        id: 's2as_u2_l4_c14',
        num: '[14]',
        en: 'Discuss how the discovery of electricity changed the daily life of human beings.',
        nhqra: 'دِيسْكَاس هَاو ذَا دِيسْكَڤِرِي أُوف إِلِيكْتْرِيسِيتِي تْشِينْدجْد ذَا دِيلِي لَايْف أُوف هْيُومَان بِيئِينغز.',
        ar: 'ناقش كيف غير اكتشاف الكهرباء الحياة اليومية للبشر.',
        ipa: '/dɪˈskʌs haʊ ðə dɪˈskʌvəri ɒv ɪˌlekˈtrɪsəti tʃeɪndʒd ðə ˈdeɪli laɪf ɒv ˈhjuːmən ˈbiːɪŋz/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type E) #34 | Discussion Task: Discovery of electricity'
      },
      {
        id: 's2as_u2_l4_c15',
        num: '[15]',
        en: 'Explain why some scientific experiments fail and how scientists learn from failure.',
        nhqra: 'إِكْسْپـلِين وَاي سَام سَايِنْتِيفِيك إِكْسْپِيرِيمِينْتس فِيل آند هَاو سَايِنْتِيستس لِيرن فْرُوم فِيلْيُور.',
        ar: 'اشرح لماذا تفشل بعض التجارب العلمية وكيف يتعلم العلماء من الفشل.',
        ipa: '/ɪkˈspleɪn waɪ sʌm ˌsaɪənˈtɪfɪk ɪkˈsperɪmənts feɪl ænd haʊ ˈsaɪəntɪsts lɜːn frɒm ˈfeɪljə/',
        context: 'Unit 2: A World of Discovery | Sentence Bank (Type E) #35 | Explanatory Task: Learning from failure'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: التدريب على أسئلة ومقالات البكالوريا (BAC-Style Examination Preparation)
  // =========================================================================
  {
    id: 's2as_u2_l5_bac_exam_prep',
    name: '05 - BAC-Style Examination Tasks & Written Production',
    category: 'السداسي الأول • 2AS • Unit 2: A World of Discovery',
    icon: '📝',
    description: 'نماذج أسئلة البكالوريا (BAC-style Questions): تحليل أقوال آينشتاين في الفضول العلمي، وأسئلة الفهم، ومواضيع التعبير الكتابي (120-150 كلمة).',
    academicModule: 'Unit 2: A World of Discovery • Official BAC-Style Evaluation Tasks',
    academicSource: 'Getting Through 2AS — Unit 2: A World of Discovery',
    grammarNotes: 'منهجية معالجة النصوص العلمية: أسئلة الفهم (Comprehension)، التبرير (Justification)، وإعادة الصياغة (Paraphrasing).',
    practiceTip: 'اختر موضوعاً من مواضيع الإنتاج الكتابي الثلاثة واكتب فقرة من 120 إلى 150 كلمة مستخدماً مفردات الوحدة.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u2_l5_c1',
        num: '[01]',
        en: 'Scientific discovery is not only about finding new things; it is also about asking better questions and daring to challenge old ideas.',
        nhqra: 'سَايِنْتِيفِيك دِيسْكَڤِرِي إِز نُوت أُونْلِي أَبَاوْت فَاينْدِينغ نْيُو ثِينغز؛ إِت إِز أُولْسُو أَبَاوْت آسْكِينغ بَاتِر كْوِيسْتْشَنز آند دِيرِينغ تُو تْشَالِينْدج أُولْد آيْدِيَاز.',
        ar: 'لا يقتصر الاكتشاف العلمي على إيجاد أشياء جديدة فحسب؛ بل يتعلق أيضاً بطرح أسئلة أفضل والجرأة على تحدي الأفكار القديمة.',
        ipa: '/ˌsaɪənˈtɪfɪk dɪˈskʌvəri ɪz nɒt ˈəʊnli əˈbaʊt ˈfaɪndɪŋ njuː θɪŋz ɪt ɪz ˈɔːlsəʊ əˈbaʊt ˈɑːskɪŋ ˈbetə ˈkwestʃənz ænd ˈdeərɪŋ tuː ˈtʃælɪndʒ əʊld aɪˈdɪəz/',
        context: 'Unit 2: BAC-style Question Q1 | Reading text on the true nature of discovery'
      },
      {
        id: 's2as_u2_l5_c2',
        num: '[02]',
        en: 'What is scientific discovery about, according to the author, and why does the author mention asking better questions?',
        nhqra: 'وَات إِز سَايِنْتِيفِيك دِيسْكَڤِرِي أَبَاوْت، أَكُورْدِينغ تُو ذِي أُوثُور، آند وَاي دَاز ذِي أُوثُور مِينْشَن آسْكِينغ بَاتِر كْوِيسْتْشَنز؟',
        ar: 'عمّ يعبّر الاكتشاف العلمي بحسب الكاتب، ولماذا ذكر الكاتب طرح أسئلة أفضل؟',
        ipa: '/wɒt ɪz ˌsaɪənˈtɪfɪk dɪˈskʌvəri əˈbaʊt əˈkɔːdɪŋ tuː ði ˈɔːθə ænd waɪ dʌz ði ˈɔːθə ˈmenʃn ˈɑːskɪŋ ˈbetə ˈkwestʃənz/',
        context: 'Unit 2: BAC-style Question Q1 (a & b) | Comprehension & Textual Analysis'
      },
      {
        id: 's2as_u2_l5_c3',
        num: '[03]',
        en: 'The important thing is not to stop questioning; curiosity has its own reason for existing.',
        nhqra: 'ذِي إِيمْپُورْتَانت ثِينغ إِز نُوت تُو سْتُوپ كْوِيسْتْشَنِينغ؛ كْيُورِيُوسِيتِي هَاز إِتس أُون رِيزُون فُور إِغْزِيسْتِينغ.',
        ar: '«الشيء المهم هو ألا تتوقف عن التساؤل؛ فللفضول المعرفي سببه الخاص في الوجود.» — ألبرت آينشتاين',
        ipa: '/ði ɪmˈpɔːtənt θɪŋ ɪz nɒt tuː stɒp ˈkwestʃənɪŋ ˌkjʊəriˈɒsəti hæz ɪts əʊn ˈriːzn fɔːr ɪɡˈzɪstɪŋ/',
        context: 'Unit 2: BAC-style Question Q2 | Albert Einstein Quote on curiosity'
      },
      {
        id: 's2as_u2_l5_c4',
        num: '[04]',
        en: 'Why is curiosity considered the engine of scientific discovery, and how has it influenced your academic subjects?',
        nhqra: 'وَاي إِز كْيُورِيُوسِيتِي كُونْسِيدَرد ذِي إِنْجِين أُوف سَايِنْتِيفِيك دِيسْكَڤِرِي، آند هَاو هَاز إِت إِنْفْلُوِينْسْد يُور أَكَادِيمِيك سَابْجِيكْتس؟',
        ar: 'لماذا يُعتبر الفضول محرك الاكتشاف العلمي، وكيف أثر في موادك الدراسية؟',
        ipa: '/waɪ ɪz ˌkjʊəriˈɒsəti kənˈsɪdəd ði ˈendʒɪn ɒv ˌsaɪənˈtɪfɪk dɪˈskʌvəri ænd haʊ hæz ɪt ˈɪnfluənst jɔːr ˌækəˈdemɪk ˈsʌbdʒɪkts/',
        context: 'Unit 2: BAC-style Question Q2 (b & c) | Personal reflection & application'
      },
      {
        id: 's2as_u2_l5_c5',
        num: '[05]',
        en: 'Topic 1: Write an essay of 120-150 words examining the importance of scientific research in modern society.',
        nhqra: 'تُوپِيك 1: رَايت إِن إِسِي أُوف 120-150 وِيردز إِغْزَامِينِينغ ذِي إِيمْپُورْتَانس أُوف سَايِنْتِيفِيك رِيسِيرْتْش إِن مُودِرْن سُوسَايِتِي.',
        ar: 'الموضوع 1: اكتب مقالاً من 120 إلى 150 كلمة تبحث فيه أهمية البحث العلمي في المجتمع المعاصر.',
        ipa: '/ˈtɒpɪk wʌn raɪt ən ˈeseɪ ɒv wʌn ˈhʌndrəd ænd ˈtwenti tuː wʌn ˈhʌndrəd ænd ˈfɪfti wɜːdz ɪɡˈzæmɪnɪŋ ði ɪmˈpɔːtəns ɒv ˌsaɪənˈtɪfɪk rɪˈsɜːtʃ ɪn ˈmɒdən səˈsaɪəti/',
        context: 'Unit 2: BAC-style Written Expression Q3 (a) | Written production topic'
      },
      {
        id: 's2as_u2_l5_c6',
        num: '[06]',
        en: 'Topic 2 & 3: Why space exploration matters for humanity, or a great scientific discovery that changed the world.',
        nhqra: 'تُوپِيك 2 آند 3: وَاي سْپِيس إِكْسْپـلُورِيشَن مَاتِيرز فُور هْيُومَانِيتِي، أُور إِ غْرِيت سَايِنْتِيفِيك دِيسْكَڤِرِي ذَات تْشِينْدجْد ذَا وِيرْلْد.',
        ar: 'الموضوع 2 و3: لماذا يهم استكشاف الفضاء مستقبل البشرية، أو قصة اكتشاف علمي عظيم غيّر مجرى العالم.',
        ipa: '/ˈtɒpɪk tuː ænd θriː waɪ speɪs ˌekspləˈreɪʃn ˈmætəz fɔː hjuːˈmænəti ɔːr ə ɡreɪt ˌsaɪənˈtɪfɪk dɪˈskʌvəri ðæt tʃeɪndʒd ðə wɜːld/',
        context: 'Unit 2: BAC-style Written Expression Q3 (b & c) | Written production topics'
      }
    ]
  }
];
