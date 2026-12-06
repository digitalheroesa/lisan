import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)
 * الشعبة: آداب ولغات (2AS Lettres et Langues) — جزء 4 / السداسي الثاني
 * الوحدة الرابعة: Unit 4 — Budding Scientist (العلم والتجارب)
 * الكتاب المدرسي المعتمد: «Getting Through 2AS» — وزارة التربية الوطنية
 * عدد الجمل: 100 جملة وبطاقة تعليمية رسمية وموسعة
 */

export const SECONDARY_2AS_UNIT4_LETTRES_OFFICIAL_DOC = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)',
  educationalLevel: 'السنة الثانية ثانوي (2AS) — شعبة آداب ولغات (2AS Lettres et Langues)',
  phase: 'الطور الثانوي',
  officialTextbook: 'Getting Through 2AS (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي Getting Through 2AS — جزء 4 (الوحدة 4: Budding Scientist)',
  unitNumber: 4,
  unitTitleEn: 'Unit 4: Budding Scientist',
  unitTitleAr: 'الوحدة 4: عالم في طور التكوين (العلم، التجارب المخبرية، والأخلاقيات العلمية)',
  stream: 'آداب ولغات (2AS Lettres et Langues)',
  term: 'جزء 4 / السداسي الثاني (Part 4 / Semester 2)',
  totalSentences: 100,
  competencies: [
    'استيعاب خطوات المنهج العلمي التجريبي (The Scientific Method) من الملاحظة إلى الفرضية والاستنتاج.',
    'التعرف على كبار علماء العالم وإسهاماتهم التاريخية (نيوتن، آينشتاين، ماري كوري، لويس باستور، وألكسندر فليمنغ).',
    'استخدام صيغ الأمر (Imperatives) وروابط التتابع الزمني (first, next, then, finally) لكتابة الإرشادات المخبرية.',
    'صيغ المبني للمجهول (Passive Voice) في التقارير العلمية والتركيز على سيرورة التجربة المخبرية.',
    'اشتقاق الكلمات والمصطلحات العلمية باللواحق (-ist, -ology) والسوابق القياسية (kilo-, micro-).',
    'مناقشة الأبعاد الأخلاقية للعلم (Scientific Ethics) وسلاح ذو حدين بين الطب والأسلحة النووية.',
    'الجمل الشرطية من النوع الثالث (Conditional Type 3) وصيغ التمني في الماضي (If only) للتعبير عن الندم والافتراض.',
    'قواعد النطق والصوتيات (ph كـ /f/، و ch كـ /k/، ومجموعات الحروف الصامتة silent letters).',
    'أدوات الربط الزمنية في الماضي (when vs while) والجمع بين الماضي البسيط والماضي المستمر.',
    'إبراز دور البحث العلمي في الجزائر (معهد باستور بالجزائر)، وتفادي الانتحال العلمي (Plagiarism)، وقواعد الكلام المنقول (Reported Speech).'
  ]
};

export const secondary2ASUnit4LettresLessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: المنهج العلمي، الأدوات المخبرية وقوانين الطبيعة (نيوتن والجاذبية)
  // الجمل 1 إلى 16 (16 جملة)
  // =========================================================================
  {
    id: 's2as_u4_lettres_l1_scientific_method_newton',
    name: '01 - The Scientific Method, Laboratory Equipment & Laws of Nature (Newton)',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 4: Budding Scientist',
    icon: '🔬',
    description: 'مفهوم العالم المبتدئ، المنهج العلمي التجريبي من الملاحظة إلى الاستنتاج، صفات العالم الناجح، الفرق بين النظرية والقانون، وإسحاق نيوتن واكتشاف الجاذبية.',
    academicModule: 'Unit 4: Budding Scientist • Part 1: Scientific Methodology & Gravity (Sentences 1 - 16)',
    academicSource: 'Getting Through 2AS — Unit 4: Budding Scientist (آداب ولغات)',
    grammarNotes: 'صياغة التعريفات العلمية باستخدام الأسماء الموصولة (who للأشخاص، which للظواهر والأشياء).',
    practiceTip: 'وظف مفردات: hypothesis, experiment, observation, gravity في سياق شرح خطوات البحث العلمي.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u4_lt_c01',
        num: '[01]',
        en: 'A scientist is a person who studies the natural world through observation and experiments.',
        nhqra: 'إِ سَايْنْتِيْسْت إِز إِ پِيرْسُون هُو سْتَادِيز ذَا نَاتْشُورَال وِيرْلْد ثْرُو أُوبْزِرْڤِيشَن آند إِكْسْپِيرِيمِينْتس.',
        ar: 'العالم هو شخص يدرس العالم الطبيعي من خلال الملاحظة الدقيقة وإجراء التجارب العلمية.',
        ipa: '/ə ˈsaɪəntɪst ɪz ə ˈpɜːsn huː ˈstʌdiz ðə ˈnætʃrəl wɜːld θruː ˌɒbzəˈveɪʃn ænd ɪkˈsperɪmənts/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 1: تعريف العالم والمنهج الاستقصائي'
      },
      {
        id: 's2as_u4_lt_c02',
        num: '[02]',
        en: "'Budding' means developing or beginning to grow, like a bud on a tree.",
        nhqra: 'بَادِينغ مِينز دِيڤِيلُو پِينغ أُور بِيغِينِينغ تُو غْرُو، لَايْك إِ بَاد أُون إِ تْرِي.',
        ar: 'تعني كلمة "Budding" (في طور التكوين/واعد): التطور وبداية النمو، تماماً مثل برعم الشجرة النامي.',
        ipa: '/ˈbʌdɪŋ miːnz dɪˈveləpɪŋ ɔː bɪˈɡɪnɪŋ tuː ɡrəʊ laɪk ə bʌd ɒn ə triː/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 2: شرح دلالة مصطلح Budding في عنوان الوحدة'
      },
      {
        id: 's2as_u4_lt_c03',
        num: '[03]',
        en: 'Science is a systematic study of the structure and behaviour of the physical world.',
        nhqra: 'سَايْنْس إِز إِ سِيسْتِيمَاتِيك سْتَادِي أُوف ذَا سْتْرَاكْتْشُر آند بِيـهِيڤْيُر أُوف ذَا فِيزِيكَال وِيرْلْد.',
        ar: 'العلم هو دراسة منهجية منظمة لبنية العالم المادي وسلوكه وظواهره المختلفة.',
        ipa: '/ˈsaɪəns ɪz ə ˌsɪstəˈmætɪk ˈstʌdi ɒv ðə ˈstrʌktʃə ænd bɪˈheɪvjər ɒv ðə ˈfɪzɪkl wɜːld/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 3: المفهوم الأكاديمي الشامل للعلوم'
      },
      {
        id: 's2as_u4_lt_c04',
        num: '[04]',
        en: 'The scientific method starts with observation and ends with conclusions.',
        nhqra: 'ذَا سَايْنْتِيفِيك مِيثُود سْتَارْتس وِذ أُوبْزِرْڤِيشَن آند إِيندز وِذ كُونكْـلُوجَانز.',
        ar: 'تبدأ الطريقة العلمية بملاحظة الظاهرة وتنتهي بالوصول إلى استنتاجات ونتائج مبرهنة.',
        ipa: '/ðə ˌsaɪənˈtɪfɪk ˈmeθəd stɑːts wɪð ˌɒbzəˈveɪʃn ænd endz wɪð kənˈkluːʒnz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 4: مسار خطوات المنهج العلمي'
      },
      {
        id: 's2as_u4_lt_c05',
        num: '[05]',
        en: 'A hypothesis is a proposed explanation that must be tested by experiments.',
        nhqra: 'إِ هَايْپُوثِيسِيس إِز إِ پـرُو پُوزْد إِكْسْپـلَانِيشَن ذَات مَاسْت بِي تِسْتِد بَاي إِكْسْپِيرِيمِينْتس.',
        ar: 'الفرضية هي تفسير مقترح ومؤقت يجب اختباره والتأكد من صحته عن طريق التجارب المخبرية.',
        ipa: '/ə haɪˈpɒθəsɪs ɪz ə prəˈpəʊzd ˌekspləˈneɪʃn ðæt mʌst biː ˈtestɪd baɪ ɪkˈsperɪmənts/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 5: تعريف الفرضية العلمية (Hypothesis)'
      },
      {
        id: 's2as_u4_lt_c06',
        num: '[06]',
        en: 'An experiment is a scientific test carried out under controlled conditions.',
        nhqra: 'أَن إِكْسْپِيرِيمِينت إِز إِ سَايْنْتِيفِيك تِسْت كَارِيد أَوْت أَنْدِر كُونْتْرُولْد كُونْدِيشَانز.',
        ar: 'التجربة هي اختبار علمي يُجرى وينفذ في ظل شروط وظروف مضبوطة ومتحكم فيها بدقة.',
        ipa: '/ən ɪkˈsperɪmənt ɪz ə ˌsaɪənˈtɪfɪk test ˈkærid aʊt ˈʌndə kənˈtrəʊld kənˈdɪʃnz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 6: تعريف التجربة العلمية المضبوطة'
      },
      {
        id: 's2as_u4_lt_c07',
        num: '[07]',
        en: 'A laboratory is a room equipped for scientific research and experiments.',
        nhqra: 'إِ لَابُورَاتُورِي إِز إِ رُوم إِكْوِيپـد فُور سَايْنْتِيفِيك رِيسِيرْتش آند إِكْسْپِيرِيمِينْتس.',
        ar: 'المختبر (المخبر) هو قاعة مجهزة خصيصاً لإجراء الأبحاث والتجارب العلمية.',
        ipa: '/ə ləˈbɒrətri ɪz ə ruːm ɪˈkwɪpt fɔː ˌsaɪənˈtɪfɪk rɪˈsɜːtʃ ænd ɪkˈsperɪmənts/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 7: تعريف المختبر العلمي وتجهيزاته'
      },
      {
        id: 's2as_u4_lt_c08',
        num: '[08]',
        en: 'Choose the correct word: Scientists use microscopes to see very small objects.',
        nhqra: 'تْشُوز ذَا كُورِيكْت وِيرْد: سَايْنْتِيْسْتس يُوز مَايْكْرُوسْكُو پـس تُو سِي ڤِيرِي سْمُول أُوبْجِيكْتس.',
        ar: 'اختر الكلمة الصحيحة: يستخدم العلماء المجاهر (microscopes) لرؤية الأجسام الدقيقة والمتناهية في الصغر.',
        ipa: '/tʃuːz ðə kəˈrekt wɜːd ˈsaɪəntɪsts juːz ˈmaɪkrəskəʊps tuː siː ˈveri smɔːl ˈɒbdʒɪkts/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 8: التمييز بين المجهر والميكروفون'
      },
      {
        id: 's2as_u4_lt_c09',
        num: '[09]',
        en: 'Discuss: What qualities should a good scientist have?',
        nhqra: 'دِيسْكَاس: وَات كْوَالِيتِيز شُود إِ غُود سَايْنْتِيْسْت هَاڤ؟',
        ar: 'ناقش: ما هي السمات والصفات الأخلاقية والمهنية التي ينبغي أن يتحلى بها العالم الناجح؟',
        ipa: '/dɪˈskʌs wɒt ˈkwɒlətiz ʃʊd ə ɡʊd ˈsaɪəntɪst hæv/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 9: سمات العالم الباحث'
      },
      {
        id: 's2as_u4_lt_c10',
        num: '[10]',
        en: 'A good scientist is curious, patient, honest, and careful with details.',
        nhqra: 'إِ غُود سَايْنْتِيْسْت إِز كْيُورِيُوس، پِيشِينت، أُونِيْسْت، آند كِيرْفُول وِذ دِيتِيلز.',
        ar: 'يتميز العالم الجيد بالشغف والفضول المعرفي، والصبر، والأمانة العلمية، والتدقيق الشديد في التفاصيل.',
        ipa: '/ə ɡʊd ˈsaɪəntɪst ɪz ˈkjʊəriəs ˈpeɪʃnt ˈɒnɪst ænd ˈkeəfl wɪð ˈdiːteɪlz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 10: الصفات الجوهرية للعلماء'
      },
      {
        id: 's2as_u4_lt_c11',
        num: '[11]',
        en: 'Curiosity drives scientists to ask questions about everything around them.',
        nhqra: 'كْيُورِيُوسِيتِي دْرَايڤـز سَايْنْتِيْسْتس تُو آسْك كْوِيسْتْشَانز أَبَاوْت إِڤْرِيثِينغ أَرَاوْنْد ذِيم.',
        ar: 'يدفع الفضول المعرفي العلماء إلى طرح الأسئلة والتساؤل حول كل ما يحيط بهم في هذا الكون.',
        ipa: '/ˌkjʊəriˈɒsəti draɪvz ˈsaɪəntɪsts tuː ɑːsk ˈkwestʃənz əˈbaʊt ˈevriθɪŋ əˈraʊnd ðem/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 11: دور الفضول العلمي في الاكتشاف'
      },
      {
        id: 's2as_u4_lt_c12',
        num: '[12]',
        en: 'A theory is a well-tested explanation of natural phenomena supported by evidence.',
        nhqra: 'إِ ثِيرِي إِز إِ وِيل-تِسْتِد إِكْسْپـلَانِيشَن أُوف نَاتْشُورَال فِينُومِينَا سَاپُورْتِد بَاي إِيڤِيدِينس.',
        ar: 'النظرية هي تفسير مختبر ومثبت جيداً للظواهر الطبيعية، ومدعوم بالأدلة والبراهين القاطعة.',
        ipa: '/ə ˈθɪəri ɪz ə wel ˈtestɪd ˌekspləˈneɪʃn ɒv ˈnætʃrəl fəˈnɒmɪnə səˈpɔːtɪd baɪ ˈevɪdəns/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 12: تعريف النظرية العلمية (Theory)'
      },
      {
        id: 's2as_u4_lt_c13',
        num: '[13]',
        en: 'A law is a statement that describes a natural phenomenon that always happens the same way.',
        nhqra: 'إِ لُو إِز إِ سْتِيتْمِينت ذَات دِيسْكْرَايْبز إِ نَاتْشُورَال فِينُومِينُون ذَات أُولْوِيز هَاپِينز ذَا سِيم وِي.',
        ar: 'القانون العلمي هو تقرير يصف ظاهرة طبيعية تحدث وتتكرر دائماً وعلى النحو ذاته في كل الظروف.',
        ipa: '/ə lɔː ɪz ə ˈsteɪtmənt ðæt dɪˈskraɪbz ə ˈnætʃrəl fəˈnɒmɪnən ðæt ˈɔːlweɪz ˈhæpənz ðə seɪm weɪ/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 13: تعريف القانون الطبيعي والفرق بينه وبين النظرية'
      },
      {
        id: 's2as_u4_lt_c14',
        num: '[14]',
        en: 'Gravity is the force that attracts objects towards the centre of the Earth.',
        nhqra: 'غْرَاڤِيتِي إِز ذَا فُورْس ذَات أَتْرَاكْتس أُوبْجِيكْتس تُووُورْدز ذَا سِينْتِر أُوف ذِي إِيرْث.',
        ar: 'الجاذبية هي القوة الفيزيائية التي تجذب الأجسام والكتل نحو مركز كوكب الأرض.',
        ipa: '/ˈɡrævəti ɪz ðə fɔːs ðæt əˈtrækts ˈɒbdʒɪkts təˈwɔːdz ðə ˈsentər ɒv ði ɜːθ/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 14: مفهوم قوة الجاذبية الأرضية'
      },
      {
        id: 's2as_u4_lt_c15',
        num: '[15]',
        en: 'Isaac Newton discovered the law of gravity when an apple fell from a tree.',
        nhqra: 'آيْزَاك نْيُوتُون دِيسْكَڤِرْد ذَا لُو أُوف غْرَاڤِيتِي وِين أَن أَاپِل فِيل فْرُوم إِ تْرِي.',
        ar: 'اكتشف العالم إسحاق نيوتن قانون الجاذبية الأرضية عندما سقطت تفاحة من الشجرة أمامه.',
        ipa: '/ˈaɪzək ˈnjuːtn dɪˈskʌvəd ðə lɔː ɒv ˈɡrævəti wen ən ˈæpl fel frɒm ə triː/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 15: قصة نيوتن وسقوط التفاحة'
      },
      {
        id: 's2as_u4_lt_c16',
        num: '[16]',
        en: 'Newton formulated his theory of universal gravitation in the seventeenth century.',
        nhqra: 'نْيُوتُون فُورْمْيُولِيتِد هِيز ثِيرِي أُوف يُونِيڤِيرْسَال غْرَاڤِيتِيشَن إِن ذَا سِيڤِينْتِينْث سِينْتْشُورِي.',
        ar: 'صاغ نيوتن نظريته حول الجاذبية الكونية العامة في القرن السابع عشر الميلادي.',
        ipa: '/ˈnjuːtn ˈfɔːmjuleɪtɪd hɪz ˈθɪəri ɒv ˌjuːnɪˈvɜːsl ˌɡrævɪˈteɪʃn ɪn ðə ˌsevnˈtiːnθ ˈsentʃəri/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 16: الصياغة الرياضية للجاذبية الكونية'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: سير كبار العلماء: آينشتاين، ماري كوري والترتيب الزمني
  // الجمل 17 إلى 26 (10 جمل)
  // =========================================================================
  {
    id: 's2as_u4_lettres_l2_biographies_einstein_curie',
    name: '02 - Famous Scientists Biographies: Einstein, Marie Curie & Chronology',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 4: Budding Scientist',
    icon: '💡',
    description: 'سيرة ألبرت آينشتاين والنسبية ومعادلة الطاقة والكتلة، ماري كوري واكتشاف الراديوم وجائزتي نوبل، قواعد كتابة السير الذاتية وتوظيف الماضي البسيط وروابط التسلسل الزمني.',
    academicModule: 'Unit 4: Budding Scientist • Part 2: Biographical Writing & Historical Milestones (Sentences 17 - 26)',
    academicSource: 'Getting Through 2AS — Unit 4: Budding Scientist (آداب ولغات)',
    grammarNotes: 'توظيف الماضي البسيط (Past Simple) للأحداث المكتملة، وروابط التتابع الزمني (first, then, after that, finally).',
    practiceTip: 'اكتب سيرة مختصرة لعالم مستخدماً: was born, studied, discovered, won.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u4_lt_c17',
        num: '[17]',
        en: 'Albert Einstein developed the theory of relativity, which changed modern physics.',
        nhqra: 'أَلْبِرْت آيْنْشْتَايْن دِيڤِيلُو پْت ذَا ثِيرِي أُوف رِيلَاتِيڤِيتِي، وِيتش تْشِينْدجْد مُودِيرْن فِيزِيكْس.',
        ar: 'طور ألبرت آينشتاين نظرية النسبية، التي أحدثت ثورة جذرية وغيرت مفاهيم الفيزياء الحديثة.',
        ipa: '/ˈælbət ˈaɪnstaɪn dɪˈveləpt ðə ˈθɪəri ɒv ˌreləˈtɪvəti wɪtʃ tʃeɪndʒd ˈmɒdn ˈfɪzɪks/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 17: ألبرت آينشتاين ونظرية النسبية'
      },
      {
        id: 's2as_u4_lt_c18',
        num: '[18]',
        en: "Einstein's famous equation E=mc² links energy and mass.",
        nhqra: 'آيْنْشْتَايْنْز فِيمُوس إِكْوِيجَن إِي إِيكْوَلز إِم سِي سْكْوِيرْد لِينكس إِنِيرْجِي آند مَاس.',
        ar: 'تربط معادلة آينشتاين الرياضية والفيزيائية الشهيرة (E=mc²) بين الطاقة والكتلة.',
        ipa: '/ˈaɪnstaɪnz ˈfeɪməs ɪˈkweɪʒn iː ˈiːkwəlz em siː skweəd lɪŋks ˈenədʒi ænd mæs/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 18: معادلة تكافؤ الطاقة والكتلة'
      },
      {
        id: 's2as_u4_lt_c19',
        num: '[19]',
        en: 'Complete: Einstein developed his theory in 1905.',
        nhqra: 'كُومْپـلِيت: آيْنْشْتَايْن دِيڤِيلُو پْت هِيز ثِيرِي إِن نَايْنْتِين أُو فَايف.',
        ar: 'أكمل بصيغة الماضي البسيط: طور (developed) آينشتاين نظريته الرائدة في عام 1905.',
        ipa: '/kəmˈpliːt ˈaɪnstaɪn dɪˈveləpt hɪz ˈθɪəri ɪn ˌnaɪnˈtiːn ˈəʊ faɪv/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 19: تصريف الفعل في الماضي البسيط مع التواريخ'
      },
      {
        id: 's2as_u4_lt_c20',
        num: '[20]',
        en: 'Who was the scientist famous for the law of gravity? Answer in a full sentence.',
        nhqra: 'هُو وَاز ذَا سَايْنْتِيْسْت فِيمُوس فُور ذَا لُو أُوف غْرَاڤِيتِي؟ أَنْسِر إِن إِ فُول سِينْتِينس.',
        ar: 'من هو العالم المشهور بقانون الجاذبية؟ أجب بجملة كاملة: Isaac Newton was the scientist famous for the law of gravity.',
        ipa: '/huː wɒz ðə ˈsaɪəntɪst ˈfeɪməs fɔː ðə lɔː ɒv ˈɡrævəti ˈɑːnsər ɪn ə fʊl ˈsentəns/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 20: صياغة الإجابة الكاملة باللغة الإنجليزية'
      },
      {
        id: 's2as_u4_lt_c21',
        num: '[21]',
        en: 'Marie Curie discovered radium and polonium and won two Nobel Prizes.',
        nhqra: 'مَارِي كْيُورِي دِيسْكَڤِرْد رِيدْيُوم آند پُولُونْيُوم آند وُون تُو نُوبِل پـرَايزِيز.',
        ar: 'اكتشفت العالمة ماري كوري عنصري الراديوم والبولونيوم ونالت جائزتي نوبل في مجالين مختلفين.',
        ipa: '/məˈriː ˈkjʊəri dɪˈskʌvəd ˈreɪdiəm ænd pəˈləʊniəm ænd wʌn tuː nəʊˈbel ˈpraɪzɪz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 21: ماري كوري واكتشاف النشاط الإشعاعي'
      },
      {
        id: 's2as_u4_lt_c22',
        num: '[22]',
        en: 'Marie Curie was the first woman to win a Nobel Prize in Physics and Chemistry.',
        nhqra: 'مَارِي كْيُورِي وَاز ذَا فِيرْسْت وُومَان تُو وِين إِ نُوبِل پـرَايز إِن فِيزِيكْس آند كِيمِيْسْتْرِي.',
        ar: 'كانت ماري كوري أول امرأة في التاريخ تفوز بجائزة نوبل في الفيزياء ثم في الكيمياء.',
        ipa: '/məˈriː ˈkjʊəri wɒz ðə fɜːst ˈwʊmən tuː wɪn ə nəʊˈbel praɪz ɪn ˈfɪzɪks ænd ˈkemɪstri/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 22: الإنجاز التاريخي لماري كوري'
      },
      {
        id: 's2as_u4_lt_c23',
        num: '[23]',
        en: 'Complete the biography: was born, studied, discovered, won.',
        nhqra: 'كُومْپـلِيت ذَا بَايُوغْرَافِي: وَاز بُورْن، سْتَادِيد، دِيسْكَڤِرْد، وُون.',
        ar: 'أكمل السيرة الذاتية بالأفعال المنتظمة وغير المنتظمة: وُلد (was born)، درس (studied)، اكتشف (discovered)، نال وفاز (won).',
        ipa: '/kəmˈpliːt ðə baɪˈɒɡrəfi wɒz bɔːn ˈstʌdid dɪˈskʌvəd wʌn/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 23: أفعال السير الذاتية الأكاديمية'
      },
      {
        id: 's2as_u4_lt_c24',
        num: '[24]',
        en: "Biography tip: use the past simple for completed events in a person's life.",
        nhqra: 'بَايُوغْرَافِي تِيپ: يُوز ذَا پَاسْت سِيمْپِل فُور كُومْپـلِيتِد إِيڤِينْتس إِن إِ پِيرْسُونْز لَايْف.',
        ar: 'نصيحة لكتابة السير: استخدم زمن الماضي البسيط (Past Simple) للتعبير عن الأحداث المكتملة في حياة الشخصية.',
        ipa: '/baɪˈɒɡrəfi tɪp juːz ðə pɑːst ˈsɪmpl fɔː kəmˈpliːtɪd ɪˈvents ɪn ə ˈpɜːsnz laɪf/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 24: التوظيف النحوي للماضي البسيط في السيرة'
      },
      {
        id: 's2as_u4_lt_c25',
        num: '[25]',
        en: "Biography tip: use link words 'first', 'then', 'after that', 'finally' to order events.",
        nhqra: 'بَايُوغْرَافِي تِيپ: يُوز لِينك وِيرْدز فِيرْسْت، ذِين، أَفْتِر ذَات، فَا يْنَالِي تُو أُورْدِر إِيڤِينْتس.',
        ar: 'نصيحة كتابية: وظف روابط الترتيب الزمني مثل: أولاً (first)، ثم (then)، بعد ذلك (after that)، وأخيراً (finally) لتسلسل الأحداث.',
        ipa: '/baɪˈɒɡrəfi tɪp juːz lɪŋk wɜːdz fɜːst ðen ˈɑːftə ðæt ˈfaɪnəli tuː ˈɔːdər ɪˈvents/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 25: روابط التسلسل الزمني في السرد'
      },
      {
        id: 's2as_u4_lt_c26',
        num: '[26]',
        en: 'Write a short biography of a famous Algerian or world scientist.',
        nhqra: 'رَايت إِ شُورْت بَايُوغْرَافِي أُوف إِ فِيمُوس أَلْجِيرِيَان أُور وِيرْلْد سَايْنْتِيْسْت.',
        ar: 'اكتب سيرة ذاتية موجزة لعالم جزائري أو عالمي مشهور (مثل بلقاسم حبة أو ابن الهيثم أو باستور).',
        ipa: '/raɪt ə ʃɔːt baɪˈɒɡrəfi ɒv ə ˈfeɪməs ælˈdʒɪəriən ɔː wɜːld ˈsaɪəntɪst/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 26: الإنتاج الكتابي لتحرير سيرة عالم'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: وحدات القياس، الأجهزة العلمية ومبادئ الكيمياء والفيزياء
  // الجمل 27 إلى 39 (13 جملة)
  // =========================================================================
  {
    id: 's2as_u4_lettres_l3_units_instruments_chemistry',
    name: '03 - Units of Measurement, Scientific Instruments & Basic Chemistry',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 4: Budding Scientist',
    icon: '⚖️',
    description: 'وحدات القياس الدولية (المتر، الكيلوغرام، درجات الحرارة)، أدوات الرصد والمختبر (الميزان، المحرار، البارومتر، التلسكوب)، الجدول الدوري للعناصر، تركيب الماء، التفاعلات الكيميائية، والكهرباء والدوائر الكهربائية.',
    academicModule: 'Unit 4: Budding Scientist • Part 3: Units, Apparatus & Fundamental Chemistry (Sentences 27 - 39)',
    academicSource: 'Getting Through 2AS — Unit 4: Budding Scientist (آداب ولغات)',
    grammarNotes: 'استخدام used to للحديث عن عادات ماضية: She used to work in a laboratory.',
    practiceTip: 'فرّق بين وظائف الأدوات: thermometer (يقيس الحرارة)، barometer (يقيس الضغط الجوي)، telescope (يرصد النجوم).',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u4_lt_c27',
        num: '[27]',
        en: 'Units of measurement: scientists measure length in metres and weight in kilograms.',
        nhqra: 'يُونِيتس أُوف مِيجِرْمِينت: سَايْنْتِيْسْتس مِيجِر لِينكْث إِن مِيتِيرز آند وِيت إِن كِيلُو غْرَامز.',
        ar: 'وحدات القياس: يقيس العلماء الطول بالأمتار ويقيسون الكتلة والوزن بالكيلوغرامات.',
        ipa: '/ˈjuːnɪts ɒv ˈmeʒəmənt ˈsaɪəntɪsts ˈmeʒə leŋθ ɪn ˈmiːtəz ænd weɪt ɪn ˈkɪləɡræmz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 27: وحدات النظام المتري الدولي'
      },
      {
        id: 's2as_u4_lt_c28',
        num: '[28]',
        en: 'Temperature is measured in degrees Celsius or Fahrenheit.',
        nhqra: 'تِيمْپـرَاتْشُر إِز مِيجِرْد إِن دِيغْرِيز سِيلْسِيُوس أُور فَاهْرِينْهَايت.',
        ar: 'تُقاس درجة الحرارة بالدرجات المئوية (سلزيوس) أو بمقياس فهرنهايت.',
        ipa: '/ˈtemprətʃər ɪz ˈmeʒəd ɪn dɪˈɡriːz ˈselsiəs ɔː ˈfærənhaɪt/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 28: وحدات قياس درجات الحرارة'
      },
      {
        id: 's2as_u4_lt_c29',
        num: '[29]',
        en: 'A thermometer measures temperature; a barometer measures atmospheric pressure.',
        nhqra: 'إِ ثِيرْمُومِيتِر مِيجِيرز تِيمْپـرَاتْشُر؛ إِ بَارُومِيتِر مِيجِيرز أَتْمُوسْفِيرِيك پـرِيشُر.',
        ar: 'يقيس المحرار (الترمومتر) درجة الحرارة، بينما يقيس البارومتر مقدار الضغط الجوي.',
        ipa: '/ə θəˈmɒmɪtə ˈmeʒəz ˈtemprətʃə ə bəˈrɒmɪtə ˈmeʒəz ˌætməsˈferɪk ˈpreʃə/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 29: أدوات القياس المخبرية والجوية'
      },
      {
        id: 's2as_u4_lt_c30',
        num: '[30]',
        en: 'Match the instrument with its use: microscope, telescope, thermometer, scale.',
        nhqra: 'مَاتْش ذِي إِنْسْتْرُومِينت وِذ إِتس يُوز: مَايْكْرُوسْكُو پ، تِيلِيسْكُو پ، ثِيرْمُومِيتِر، سْكِيل.',
        ar: 'طابق الأداة باستعمالها: المجهر (للخلايا)، المقراب (للنجوم)، المحرار (للحرارة)، الميزان (للأوزان).',
        ipa: '/mætʃ ði ˈɪnstrəmənt wɪð ɪts juːs ˈmaɪkrəskəʊp ˈtelɪskəʊp θəˈmɒmɪtə skeɪl/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 30: مطابقة الأجهزة المخبرية بوظائفها'
      },
      {
        id: 's2as_u4_lt_c31',
        num: '[31]',
        en: 'A telescope is used to observe distant objects such as stars and planets.',
        nhqra: 'إِ تِيلِيسْكُو پ إِز يُوزْد تُو أُوبْزِيرْڤ دِيسْتَانت أُوبْجِيكْتس سَاتْش أَز سْتَارْز آند پـلَانِيتس.',
        ar: 'يُستخدم المقراب (التلسكوب) لرصد ورؤية الأجرام البعيدة في الفضاء مثل النجوم والكواكب.',
        ipa: '/ə ˈtelɪskəʊp ɪz juːzd tuː əbˈzɜːv ˈdɪstənt ˈɒbdʒɪkts sʌtʃ æz stɑːz ænd ˈplænɪts/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 31: دور التلسكوب في الرصد الفلكي'
      },
      {
        id: 's2as_u4_lt_c32',
        num: '[32]',
        en: 'Correct the mistake: She used to work in a laboratory.',
        nhqra: 'كُورِيكْت ذَا مِيسْتِيك: شِي يُوزْد تُو وِيرْك إِن إِ لَابُورَاتُورِي.',
        ar: 'صحح الخطأ: الصيغة الصحيحة للعادة الماضية هي "used to" بإضافة d: "She used to work in a laboratory".',
        ipa: '/kəˈrekt ðə mɪˈsteɪk ʃiː juːst tuː wɜːk ɪn ə ləˈbɒrətri/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 32: قاعدة used to للعادة المنقطعة'
      },
      {
        id: 's2as_u4_lt_c33',
        num: '[33]',
        en: 'The periodic table organizes all the chemical elements known to science.',
        nhqra: 'ذَا پِيرِيُودِيك تِيبِل أُورْغَانَايزِيز أُول ذَا كِيمِيكَال إِلِيمِينْتس نُون تُو سَايْنْس.',
        ar: 'يرتب الجدول الدوري وينظم جميع العناصر الكيميائية المعروفة لدى العلماء والباحثين.',
        ipa: '/ðə ˌpɪəriˈɒdɪk ˈteɪbl ˈɔːɡənaɪzɪz ɔːl ðə ˈkemɪkl ˈelɪmənts nəʊn tuː ˈsaɪəns/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 33: الجدول الدوري للعناصر الكيميائية'
      },
      {
        id: 's2as_u4_lt_c34',
        num: '[34]',
        en: 'Water is made of two hydrogen atoms and one oxygen atom: H₂O.',
        nhqra: 'وُوتِر إِز مِيد أُوف تُو هَايْدْرُوجِين أَتُومز آند وَان أُوكْسِيجِين أَتُوم: إِيتش تُو أُو.',
        ar: 'يتكون الماء كيميائياً من ذرتي هيدروجين وذرة أكسجين واحدة، وصيغته: H₂O.',
        ipa: '/ˈwɔːtər ɪz meɪd ɒv tuː ˈhaɪdrədʒən ˈætəmz ænd wʌn ˈɒksɪdʒən ˈætəm eɪtʃ tuː əʊ/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 34: التركيب الذري والجزيئي للماء'
      },
      {
        id: 's2as_u4_lt_c35',
        num: '[35]',
        en: 'Chemical reactions happen when substances combine or break apart to form new substances.',
        nhqra: 'كِيمِيكَال رِيَاكْشَانز هَاپِين وِين سَابْسْتَانْسِيز كُومْبَايْن أُور بْرِيك أَاپَارْت تُو فُورْم نْيُو سَابْسْتَانْسِيز.',
        ar: 'تحدث التفاعلات الكيميائية عندما تتحد المواد أو تتفكك لتكوين مواد جديدة ذات خواص مختلفة.',
        ipa: '/ˈkemɪkl riˈækʃnz ˈhæpən wen ˈsʌbstənsɪz kəmˈbaɪn ɔː breɪk əˈpɑːt tuː fɔːm njuː ˈsʌbstənsɪz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 35: تعريف التفاعل الكيميائي'
      },
      {
        id: 's2as_u4_lt_c36',
        num: '[36]',
        en: 'An acid is a chemical substance that tastes sour and turns litmus paper red.',
        nhqra: 'أَن أَا سِيد إِز إِ كِيمِيكَال سَابْسْتَانْس ذَات تِيْسْتس سَاوِر آند تِيرْنْز لِيتْمُوس پِيپِر رِيد.',
        ar: 'الحمض هو مادة كيميائية تتميز بطعمها الحامض وتحول لون ورقة عباد الشمس إلى اللون الأحمر.',
        ipa: '/ən ˈæsɪd ɪz ə ˈkemɪkl ˈsʌbstəns ðæt teɪsts ˈsaʊər ænd tɜːnz ˈlɪtməs ˈpeɪpə red/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 36: خصائص الأحماض وورق عباد الشمس'
      },
      {
        id: 's2as_u4_lt_c37',
        num: '[37]',
        en: 'Electricity is a form of energy produced by the movement of electrons.',
        nhqra: 'إِلِيكْتْرِيسِيتِي إِز إِ فُورْم أُوف إِنِيرْجِي پـرُودْيُوسْد بَاي ذَا مُو ڤْمِينت أُوف إِلِيكْتْرُونز.',
        ar: 'الكهرباء هي شكل من أشكال الطاقة الناتجة عن حركة وتدفق الإلكترونات في الموصلات.',
        ipa: '/ɪˌlekˈtrɪsəti ɪz ə fɔːm ɒv ˈenədʒi prəˈdjuːst baɪ ðə ˈmuːvmənt ɒv ɪˈlektrɒnz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 37: تعريف التيار الكهربائي فيزيائياً'
      },
      {
        id: 's2as_u4_lt_c38',
        num: '[38]',
        en: 'A circuit is a closed path through which electricity flows.',
        nhqra: 'إِ سِيرْكِيت إِز إِ كْـلُوزْد پَاث ثْرُو وِيتش إِلِيكْتْرِيسِيتِي فْـلُوز.',
        ar: 'الدائرة الكهربائية هي مسار مغلق يتدفق ويسري عبره التيار الكهربائي.',
        ipa: '/ə ˈsɜːkɪt ɪz ə kləʊzd pɑːθ θruː wɪtʃ ɪˌlekˈtrɪsəti fləʊz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 38: مفهوم الدائرة الكهربائية المغلقة'
      },
      {
        id: 's2as_u4_lt_c39',
        num: '[39]',
        en: 'A battery stores chemical energy and converts it into electrical energy.',
        nhqra: 'إِ بَاتِرِي سْتُورز كِيمِيكَال إِنِيرْجِي آند كُونْڤِيرْتس إِت إِنْتُو إِلِيكْتْرِيكَال إِنِيرْجِي.',
        ar: 'تخزن البطارية الطاقة الكيميائية وتقوم بتحويلها عند الحاجة إلى طاقة كهربائية.',
        ipa: '/ə ˈbætəri stɔːz ˈkemɪkl ˈenədʒi ænd kənˈvɜːts ɪt ˈɪntuː ɪˈlektrɪkl ˈenədʒi/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 39: مبدأ عمل البطارية الكهربائية'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: روابط التتابع، صيغ الأمر والمبني للمجهول في العلوم
  // الجمل 40 إلى 55 (16 جملة)
  // =========================================================================
  {
    id: 's2as_u4_lettres_l4_instructions_passive_science',
    name: '04 - Sequence Connectors, Imperatives for Lab Work & The Passive Voice',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 4: Budding Scientist',
    icon: '📋',
    description: 'روابط التتابع الزمني لإجراء التجارب، صيغ الأمر (Imperatives) في التعليمات المخبرية، تسجيل البيانات والجداول، المتغيرات (Variables)، وتوظيف المبني للمجهول (Passive Voice) في التقارير العلمية.',
    academicModule: 'Unit 4: Budding Scientist • Part 4: Experimental Procedures, Imperatives & Passive Voice (Sentences 40 - 55)',
    academicSource: 'Getting Through 2AS — Unit 4: Budding Scientist (آداب ولغات)',
    grammarNotes: 'Imperative: Pour the liquid / Heat the solution. Passive Voice: The sample was heated / The bacteria were observed.',
    practiceTip: 'في الكتابة العلمية يفضّل المبني للمجهول لأن التجربة أهم من شخص القائم بها: The process matters more than the person.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u4_lt_c40',
        num: '[40]',
        en: 'Sequence connectors: first, next, then, after that, finally.',
        nhqra: 'سِيكْوِينس كُونِيكْتُورز: فِيرْسْت، نِيكْسْت، ذِين، أَفْتِر ذَات، فَا يْنَالِي.',
        ar: 'روابط التتابع الزمني: أولاً، تالياً، ثم، بعد ذلك، وأخيراً.',
        ipa: '/ˈsiːkwəns kəˈnektəz fɜːst nekst ðen ˈɑːftə ðæt ˈfaɪnəli/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 40: روابط ترتيب خطوات التجربة'
      },
      {
        id: 's2as_u4_lt_c41',
        num: '[41]',
        en: 'Write instructions for a simple experiment using sequence connectors.',
        nhqra: 'رَايت إِنْسْتْرَاكْشَانز فُور إِ سِيمْپِل إِكْسْپِيرِيمِينت يُوزِينغ سِيكْوِينس كُونِيكْتُورز.',
        ar: 'اكتب إرشادات لتنفيذ تجربة علمية بسيطة موظفاً روابط التتابع الزمني لتنظيم المراحل.',
        ipa: '/raɪt ɪnˈstrʌkʃnz fɔːr ə ˈsɪmpl ɪkˈsperɪmənt ˈjuːzɪŋ ˈsiːkwəns kəˈnektəz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 41: كتابة بروتوكول التجربة المخبرية'
      },
      {
        id: 's2as_u4_lt_c42',
        num: '[42]',
        en: "Imperatives are used to give instructions: 'Mix the liquids. Heat the solution. Record the results.'",
        nhqra: 'إِيمْپِيرَاتِيڤـز آر يُوزْد تُو غِيڤ إِنْسْتْرَاكْشَانز: مِيكْس ذَا لِيكْوِيدز. هِيت ذَا سُولُوشَن. رِيكُورْد ذَا رِيزَالْتس.',
        ar: 'تُستخدم صيغ الأمر (Imperatives) لإعطاء التعليمات والتوجيهات المخبرية: "اخلط السوائل. سخن المحلول. سجّل النتائج".',
        ipa: '/ɪmˈperətɪvz ɑː juːzd tuː ɡɪv ɪnˈstrʌkʃnz mɪks ðə ˈlɪkwɪdz hiːt ðə səˈluːʃn rɪˈkɔːd ðə rɪˈzʌlts/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 42: صيغة الأمر في إرشادات السلامة والتجريب'
      },
      {
        id: 's2as_u4_lt_c43',
        num: '[43]',
        en: 'Turn into imperative: You should pour the liquid carefully. → Pour the liquid carefully.',
        nhqra: 'تِيرْن إِنْتُو إِيمْپِيرَاتِيڤ: يُو شُود پُور ذَا لِيكْوِيد كِيرْفُولِي. → پُور ذَا لِيكْوِيد كِيرْفُولِي.',
        ar: 'حوّل إلى صيغة الأمر: "عليك أن تسكب السائل بحذر" تصبح: "اسكب السائل بحذر" (Pour the liquid carefully).',
        ipa: '/tɜːn ˈɪntuː ɪmˈperətɪv pɔː ðə ˈlɪkwɪd ˈkeəfəli/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 43: التحويل من النصح إلى الأمر المباشر'
      },
      {
        id: 's2as_u4_lt_c44',
        num: '[44]',
        en: 'Record your results in a table with clear headings and units.',
        nhqra: 'رِيكُورْد يُور رِيزَالْتس إِن إِ تِيبِل وِذ كْـلِير هِيدِينغز آند يُونِيتس.',
        ar: 'سجّل نتائج قياساتك في جدول منظم يتضمن عناوين واضحة ومحدداً فيه وحدات القياس المستخدمة.',
        ipa: '/rɪˈkɔːd jɔː rɪˈzʌlts ɪn ə ˈteɪbl wɪð klɪə ˈhedɪŋz ænd ˈjuːnɪts/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 44: منهجية تدوين البيانات المخبرية'
      },
      {
        id: 's2as_u4_lt_c45',
        num: '[45]',
        en: 'Draw a conclusion from the results: the data shows that...',
        nhqra: 'دْرُو إِ كُونكْـلُوجَان فْرُوم ذَا رِيزَالْتس: ذَا دَاتَا شُوز ذَات...',
        ar: 'استخلص نتيجة واستنتاجاً من معطيات التجربة: "تُظهر البيانات والنتائج أن...".',
        ipa: '/drɔːr ə kənˈkluːʒn frɒm ðə rɪˈzʌlts ðə ˈdeɪtə ʃəʊz ðæt/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 45: استخلاص النتائج والتعميم العلمي'
      },
      {
        id: 's2as_u4_lt_c46',
        num: '[46]',
        en: "'Data' is usually uncountable in scientific English: 'The data is clear.'",
        nhqra: 'دَاتَا إِز يُوجُوالِي أَنْكَاوْنْتَابِل إِن سَايْنْتِيفِيك إِنغْـلِيش: ذَا دَاتَا إِز كْـلِير.',
        ar: 'تُعامل كلمة "Data" (بيانات/معلومات) غالباً معاملة الاسم المفرد غير المعدود في الإنجليزية العلمية الحديثة: "The data is clear".',
        ipa: '/ˈdeɪtə ɪz ˈjuːʒuəli ʌnˈkaʊntəbl ɪn ˌsaɪənˈtɪfɪk ˈɪŋɡlɪʃ ðə ˈdeɪtə ɪz klɪə/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 46: الخصائص النحوية لكلمة Data'
      },
      {
        id: 's2as_u4_lt_c47',
        num: '[47]',
        en: 'Vocabulary of experiments: variable, control group, measurement, observation, conclusion.',
        nhqra: 'ڤُوكَابْيُولَارِي أُوف إِكْسْپِيرِيمِينْتس: ڤَارِيَابِل، كُونْتْرُول غْرُو پ، مِيجِرْمِينت، أُوبْزِرْڤِيشَن، كُونكْـلُوجَان.',
        ar: 'معجم مصطلحات التجارب: متغير (variable)، عينة ضابطة (control group)، قياس (measurement)، ملاحظة (observation)، استنتاج (conclusion).',
        ipa: '/vəˈkæbjələri ɒv ɪkˈsperɪmənts ˈveəriəbl kənˈtrəʊl ɡruːp ˈmeʒəmənt ˌɒbzəˈveɪʃn kənˈkluːʒn/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 47: المصطلحات الجوهرية للتصميم التجريبي'
      },
      {
        id: 's2as_u4_lt_c48',
        num: '[48]',
        en: 'A variable is any factor that can change or be changed in an experiment.',
        nhqra: 'إِ ڤَارِيَابِل إِز إِنِي فَاكْتُور ذَات كَان تْشِينْدج أُور بِي تْشِينْدجد إِن أَن إِكْسْپِيرِيمِينت.',
        ar: 'المتغير هو أي عامل أو عنصر قابل للتغير أو يمكن تغييره وضبطه أثناء إجراء التجربة.',
        ipa: '/ə ˈveəriəbl ɪz ˈeni ˈfæktə ðæt kæn tʃeɪndʒ ɔː biː tʃeɪndʒd ɪn ən ɪkˈsperɪmənt/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 48: تعريف المتغير التجريبي'
      },
      {
        id: 's2as_u4_lt_c49',
        num: '[49]',
        en: "Ask questions with 'how': How does temperature affect the growth of plants?",
        nhqra: 'آسْك كْوِيسْتْشَانز وِذ هَاو: هَاو دَاز تِيمْپـرَاتْشُر أَا فِيكْت ذَا غْرُوث أُوف پـلَانْتس؟',
        ar: 'اطرح الأسئلة الاستقصائية باستخدام "How": كيف تؤثر درجة الحرارة على نمو النباتات؟',
        ipa: '/ɑːsk ˈkwestʃənz wɪð haʊ haʊ dʌz ˈtemprətʃər əˈfekt ðə ɡrəʊθ ɒv plɑːnts/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 49: صياغة التساؤل العلمي'
      },
      {
        id: 's2as_u4_lt_c50',
        num: '[50]',
        en: 'Answer the question: How does temperature affect the growth of plants?',
        nhqra: 'أَنْسِر ذَا كْوِيسْتْشَن: هَاو دَاز تِيمْپـرَاتْشُر أَا فِيكْت ذَا غْرُوث أُوف پـلَانْتس؟',
        ar: 'أجب عن التساؤل العلمي: كيف تؤثر درجة الحرارة على سرعة نمو النباتات وتكاثرها؟',
        ipa: '/ˈɑːnsə ðə ˈkwestʃən haʊ dʌz ˈtemprətʃər əˈfekt ðə ɡrəʊθ ɒv plɑːnts/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 50: الإجابة العلمية المبرهنة'
      },
      {
        id: 's2as_u4_lt_c51',
        num: '[51]',
        en: 'Plants grow faster in warm temperatures, but extreme heat can kill them.',
        nhqra: 'پـلَانْتس غْرُو فَا سْتِر إِن وُورْم تِيمْپـرَاتْشُورز، بَات إِكْسْتْرِيم هِيت كَان كِيل ذِيم.',
        ar: 'تنمو النباتات بوتيرة أسرع في درجات الحرارة المعتدلة والدافئة، لكن الحرارة الشديدة قد تقضي عليها وتتلفها.',
        ipa: '/plɑːnts ɡrəʊ ˈfɑːstər ɪn wɔːm ˈtemprətʃəz bʌt ɪkˈstriːm hiːt kæn kɪl ðem/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 51: الأثر البيولوجي لدرجات الحرارة'
      },
      {
        id: 's2as_u4_lt_c52',
        num: '[52]',
        en: "Passive voice in science: 'The sample was heated to 100 degrees.'",
        nhqra: 'پَاسِيڤ ڤُويس إِن سَايْنْس: ذَا سَامْپِل وَاز هِيتِد تُو وَان هَانْدْرِد دِيغْرِيز.',
        ar: 'المبني للمجهول في النصوص العلمية: "سُخنت العينة إلى مئة درجة مئوية" (The sample was heated).',
        ipa: '/ˈpæsɪv vɔɪs ɪn ˈsaɪəns ðə ˈsɑːmpl wɒz ˈhiːtɪd tuː wʌn ˈhʌndrəd dɪˈɡriːz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 52: صيغة المجهول في وصف خطوات التجربة'
      },
      {
        id: 's2as_u4_lt_c53',
        num: '[53]',
        en: 'Turn into the passive: The scientist observed the bacteria under the microscope.',
        nhqra: 'تِيرْن إِنْتُو ذَا پَاسِيڤ: ذَا سَايْنْتِيْسْت أُوبْزِيرْڤـد ذَا بَاكْتِيرِيَا أَنْدِر ذَا مَايْكْرُوسْكُو پ.',
        ar: 'حوّل إلى المبني للمجهول: "لاحظ العالم البكتيريا تحت المجهر".',
        ipa: '/tɜːn ˈɪntuː ðə ˈpæsɪv ðə ˈsaɪəntɪst əbˈzɜːvd ðə bækˈtɪəriə ˈʌndə ðə ˈmaɪkrəskəʊp/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 53: تمرين التحويل إلى المبني للمجهول'
      },
      {
        id: 's2as_u4_lt_c54',
        num: '[54]',
        en: 'The bacteria were observed under the microscope by the scientist.',
        nhqra: 'ذَا بَاكْتِيرِيَا وِير أُوبْزِيرْڤـد أَنْدِر ذَا مَايْكْرُوسْكُو پ بَاي ذَا سَايْنْتِيْسْت.',
        ar: 'لُوحظت البكتيريا تحت المجهر من قِبل العالم الباحث.',
        ipa: '/ðə bækˈtɪəriə wɜːr əbˈzɜːvd ˈʌndə ðə ˈmaɪkrəskəʊp baɪ ðə ˈsaɪəntɪst/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 54: جملة المجهول التامة (were observed)'
      },
      {
        id: 's2as_u4_lt_c55',
        num: '[55]',
        en: 'Passive voice is frequent in science because the process matters more than the person.',
        nhqra: 'پَاسِيڤ ڤُويس إِز فْرِيكْوِينت إِن سَايْنْس بِيكُوز ذَا پـرُوسِيس مَاتِيرز مُور ذَان ذَا پِيرْسُون.',
        ar: 'تتكرر صيغة المبني للمجهول بكثرة في الكتابات العلمية لأن الإجراء والعملية بحد ذاتها أهم من هوية القائم بها.',
        ipa: '/ˈpæsɪv vɔɪs ɪz ˈfriːkwənt ɪn ˈsaɪəns bɪˈkɒz ðə ˈprəʊses ˈmætəz mɔː ðæn ðə ˈpɜːsn/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 55: التعليل البيداغوجي لشيوع المبني للمجهول في العلوم'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: الاشتقاق والصرف، باستور، فليمنغ والأخلاقيات العلمية
  // الجمل 56 إلى 70 (15 جملة)
  // =========================================================================
  {
    id: 's2as_u4_lettres_l5_morphology_pasteur_fleming_ethics',
    name: '05 - Word Formation, Medical Breakthroughs (Pasteur/Fleming) & Ethics',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 4: Budding Scientist',
    icon: '🧪',
    description: 'الاشتقاق باللواحق (-ist, -ology) والسوابق (kilo-, micro-)، اكتشافات لويس باستور (البكتيريا، اللقاحات، البسترة)، ألكسندر فليمنغ واكتشاف البنسلين، ومناظرة الأبعاد الأخلاقية للعلم ومسؤولية العلماء.',
    academicModule: 'Unit 4: Budding Scientist • Part 5: Morphology, Medical Discoveries & Scientific Ethics (Sentences 56 - 70)',
    academicSource: 'Getting Through 2AS — Unit 4: Budding Scientist (آداب ولغات)',
    grammarNotes: 'الاشتقاق: science → scientist، observe → observation، discover → discovery. السابقة micro- تعني متناهي الصغر، و kilo- تعني ألفاً.',
    practiceTip: 'شارك في مناظرة: هل قدم العلم للبشرية الخير أكثر من الضرر؟ وظف: saves lives vs weapons of mass destruction.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u4_lt_c56',
        num: '[56]',
        en: 'Word formation: science → scientist; observe → observation; discover → discovery.',
        nhqra: 'وِيرْد فُورْمِيشَن: سَايْنْس → سَايْنْتِيْسْت؛ أُوبْزِيرْڤ → أُوبْزِرْڤِيشَن؛ دِيسْكَڤِر → دِيسْكَڤِرِي.',
        ar: 'صرف واشتقاق الكلمات: science (علم) تصبح scientist (عالم)؛ observe (يلاحظ) تصبح observation (ملاحظة)؛ discover (يكتشف) تصبح discovery (اكتشاف).',
        ipa: '/wɜːd fɔːˈmeɪʃn ˈsaɪəns ˈsaɪəntɪst əbˈzɜːv ˌɒbzəˈveɪʃn dɪˈskʌvə dɪˈskʌvəri/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 56: جداول الاشتقاق الصرفي في الإنجليزية العلمية'
      },
      {
        id: 's2as_u4_lt_c57',
        num: '[57]',
        en: "The suffix '-ist' indicates a person who practises something: scientist, biologist, physicist.",
        nhqra: 'ذَا سَافِيكْس إِيْسْت إِنْدِيكِيتس إِ پِيرْسُون هُو پـرَاكْتِيسِيز سَامْثِينغ: سَايْنْتِيْسْت، بَايُولُوجِيْسْت، فِيزِيسِيْسْت.',
        ar: 'تشير اللاحقة "-ist" إلى الشخص الممارس للمهنة أو التخصص: عالم (scientist)، عالم أحياء (biologist)، فيزيائي (physicist).',
        ipa: '/ðə ˈsʌfɪks ɪst ˈɪndɪkeɪts ə ˈpɜːsn huː ˈpræktɪsɪz ˈsʌmθɪŋ ˈsaɪəntɪst baɪˈɒlədʒɪst ˈfɪzɪsɪst/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 57: الدلالة الصرفية للاحقة -ist'
      },
      {
        id: 's2as_u4_lt_c58',
        num: '[58]',
        en: "The suffix '-ology' means 'the study of': biology, geology, technology.",
        nhqra: 'ذَا سَافِيكْس أُولُوجِي مِينز ذَا سْتَادِي أُوف: بَايُولُوجِي، جِيُولُوجِي، تِيكْنُولُوجِي.',
        ar: 'تعني اللاحقة "-ology" (عِلم أو دراسة كذا): علم الأحياء (biology)، علم طبقات الأرض (geology)، تكنولوجيا (technology).',
        ipa: '/ðə ˈsʌfɪks ˈɒlədʒi miːnz ðə ˈstʌdi ɒv baɪˈɒlədʒi dʒiˈɒlədʒi tekˈnɒlədʒi/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 58: الدلالة المعجمية للاحقة -ology'
      },
      {
        id: 's2as_u4_lt_c59',
        num: '[59]',
        en: "Prefixes of measurement: 'kilo-' means a thousand; 'micro-' means very small.",
        nhqra: 'پـرِيفِيكْسِيز أُوف مِيجِرْمِينت: كِيلُو مِينز إِ ثَاوْزَاند؛ مَايْكْرُو مِينز ڤِيرِي سْمُول.',
        ar: 'بادئات القياس: "kilo-" تعني ألف وحدة (1000)، و "micro-" تعني متناهي الصغر أو جزءاً من مليون.',
        ipa: '/ˈpriːfɪksɪz ɒv ˈmeʒəmənt ˈkɪləʊ miːnz ə ˈθaʊznd ˈmaɪkrəʊ miːnz ˈveri smɔːl/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 59: سوابق القياس kilo- و micro-'
      },
      {
        id: 's2as_u4_lt_c60',
        num: '[60]',
        en: 'A kilogram is a thousand grams; a kilometre is a thousand metres.',
        nhqra: 'إِ كِيلُو غْرَام إِز إِ ثَاوْزَاند غْرَامز؛ إِ كِيلُو مِيتِر إِز إِ ثَاوْزَاند مِيتِيرز.',
        ar: 'الكيلوغرام الواحد يساوي ألف غرام، والكيلومتر الواحد يعادل ألف متر.',
        ipa: '/ə ˈkɪləɡræm ɪz ə ˈθaʊznd ɡræmz ə kɪˈlɒmɪtər ɪz ə ˈθaʊznd ˈmiːtəz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 60: تطبيقات سابقة kilo-'
      },
      {
        id: 's2as_u4_lt_c61',
        num: '[61]',
        en: 'A microscope magnifies objects that are too small to see with the naked eye.',
        nhqra: 'إِ مَايْكْرُوسْكُو پ مَاغْنِيفَايز أُوبْجِيكْتس ذَات آر تُو سْمُول تُو سِي وِذ ذَا نِيكِد آي.',
        ar: 'يقوم المجهر بتكبير الأجسام الدقيقة جداً التي يعجز الإنسان عن رؤيتها بالعين المجردة.',
        ipa: '/ə ˈmaɪkrəskəʊp ˈmæɡnɪfaɪz ˈɒbdʒɪkts ðæt ɑː tuː smɔːl tuː siː wɪð ðə ˈneɪkɪd aɪ/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 61: وظيفة التكبير المجهري'
      },
      {
        id: 's2as_u4_lt_c62',
        num: '[62]',
        en: 'Bacteria are microscopic organisms, some of which cause diseases.',
        nhqra: 'بَاكْتِيرِيَا آر مَايْكْرُوسْكُو پِيك أُورْغَانِيزْمز، سَام أُوف وِيتش كُوز دِيزِيزِيز.',
        ar: 'البكتيريا كائنات حية مجهرية دقيقة، وبعض سلالاتها يسبب أمراضاً للإنسان والحيوان.',
        ipa: '/bækˈtɪəriə ɑː ˌmaɪkrəˈskɒpɪk ˈɔːɡənɪzəmz sʌm ɒv wɪtʃ kɔːz dɪˈziːzɪz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 62: البكتيريا المجهرية والأمراض'
      },
      {
        id: 's2as_u4_lt_c63',
        num: '[63]',
        en: 'Louis Pasteur discovered that bacteria cause many diseases and invented vaccines.',
        nhqra: 'لُوِيس پَاسْتُور دِيسْكَڤِرْد ذَات بَاكْتِيرِيَا كُوز مِينِي دِيزِيزِيز آند إِنْڤِينْتِد ڤَاكْسِينز.',
        ar: 'اكتشف العالم لويس باستور أن البكتيريا تسبب العديد من الأمراض الخطيرة، وابتكر اللقاحات الوقائية.',
        ipa: '/ˈluːi pæˈstɜː dɪˈskʌvəd ðæt bækˈtɪəriə kɔːz ˈmeni dɪˈziːzɪz ænd ɪnˈventɪd ˈvæksiːnz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 63: إنجازات لويس باستور واختراع اللقاحات'
      },
      {
        id: 's2as_u4_lt_c64',
        num: '[64]',
        en: 'Pasteurization is the process of heating liquids to kill harmful bacteria.',
        nhqra: 'پَاسْتُورَايزِيشَن إِز ذَا پـرُوسِيس أُوف هِيتِينغ لِيكْوِيدز تُو كِيل هَارْمْفُول بَاكْتِيرِيَا.',
        ar: 'البسترة هي عملية تسخين السوائل (كالحليب) لدرجة معينة للقضاء على البكتيريا الضارة دون إفسادها.',
        ipa: '/ˌpæstʃəraɪˈzeɪʃn ɪz ðə ˈprəʊses ɒv ˈhiːtɪŋ ˈlɪkwɪdz tuː kɪl ˈhɑːmfl bækˈtɪəriə/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 64: تعريف عملية البسترة وتطبيقاتها'
      },
      {
        id: 's2as_u4_lt_c65',
        num: '[65]',
        en: 'Alexander Fleming discovered penicillin, the first antibiotic, by accident in 1928.',
        nhqra: 'أَلِكْزَانْدِر فْـلِيمِينغ دِيسْكَڤِرْد پِينِيسِيلِين، ذَا فِيرْسْت أَنْتِيبَايُوتِيك، بَاي أَاكْسِيدِينت إِن نَايْنْتِين تْوِينْتِي إِيت.',
        ar: 'اكتشف ألكسندر فليمنغ مادة البنسلين، وهي أول مضاد حيوي في التاريخ، عن طريق الصدفة في عام 1928.',
        ipa: '/ˌælɪɡˈzɑːndə ˈflemɪŋ dɪˈskʌvəd ˌpenɪˈsɪlɪn ðə fɜːst ˌæntibaɪˈɒtɪk baɪ ˈæksɪdənt ɪn ˌnaɪnˈtiːn ˈtwenti eɪt/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 65: قصة اكتشاف المضادات الحيوية والبنسلين'
      },
      {
        id: 's2as_u4_lt_c66',
        num: '[66]',
        en: 'An antibiotic is a medicine that kills bacteria and cures infections.',
        nhqra: 'أَن أَنْتِيبَايُوتِيك إِز إِ مِيدِيسِين ذَات كِيلز بَاكْتِيرِيَا آند كْيُورز إِنْفِيكْشَانز.',
        ar: 'المضاد الحيوي هو دواء طبي يقضي على البكتيريا ويعالج الالتهابات والعدوى الجرثومية.',
        ipa: '/ən ˌæntibaɪˈɒtɪk ɪz ə ˈmedsn ðæt kɪlz bækˈtɪəriə ænd kjʊəz ɪnˈfekʃnz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 66: تعريف المضاد الحيوي ودوره الطبي'
      },
      {
        id: 's2as_u4_lt_c67',
        num: '[67]',
        en: "Debate: 'Science has done more good than harm to humanity.' Discuss in groups.",
        nhqra: 'دِيبِيت: سَايْنْس هَاز دَان مُور غُود ذَان هَارْم تُو هْيُومَانِيتِي. دِيسْكَاس إِن غْرُو ڤـس.',
        ar: 'مناظرة: "لقد قدم العلم للبشرية من الخير والمنافع أكثر مما ألحقه بها من الضرر". ناقش ذلك في أفواج.',
        ipa: '/dɪˈbeɪt ˈsaɪəns hæz dʌn mɔː ɡʊd ðæn hɑːm tuː hjuːˈmænəti dɪˈskʌs ɪn ɡruːps/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 67: موضوع المناظرة الفكرية حول العلم والإنسانية'
      },
      {
        id: 's2as_u4_lt_c68',
        num: '[68]',
        en: 'Science saves lives through medicine, but it also created weapons of mass destruction.',
        nhqra: 'سَايْنْس سِيڤـز لَايڤـز ثْرُو مِيدِيسِين، بَات إِت أُولْسُو كْرِيِيتِد وِيپُونز أُوف مَاس دِيسْتْرَاكْشَن.',
        ar: 'ينقذ العلم ملايين الأرواح بفضل تطور الطب والأدوية، غير أنه ابتكر أيضاً أسلحة الدمار الشامل الفتاكة.',
        ipa: '/ˈsaɪəns seɪvz laɪvz θruː ˈmedsn bʌt ɪt ˈɔːlsəʊ kriˈeɪtɪd ˈwepənz ɒv mæs dɪˈstrʌkʃn/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 68: المفارقة الأخلاقية للاكتشافات العلمية'
      },
      {
        id: 's2as_u4_lt_c69',
        num: '[69]',
        en: 'Nuclear physics can produce clean energy, but it can also produce atomic bombs.',
        nhqra: 'نْيُوكْـلِيير فِيزِيكْس كَان پـرُودْيُوس كْـلِين إِنِيرْجِي، بَات إِت كَان أُولْسُو پـرُودْيُوس أَتُومِيك بُومز.',
        ar: 'يمكن للفيزياء النووية توليد طاقة كهربائية نظيفة، لكنها في الوقت ذاته قادرة على صنع قنابل ذرية مدمرة.',
        ipa: '/ˈnjuːkliə ˈfɪzɪks kæn prəˈdjuːs kliːn ˈenədʒi bʌt ɪt kæn ˈɔːlsəʊ prəˈdjuːs əˈtɒmɪk bɒmz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 69: الطاقة النووية بين الاستخدام السلمي والعسكري'
      },
      {
        id: 's2as_u4_lt_c70',
        num: '[70]',
        en: 'Scientists have a moral responsibility for the uses of their discoveries.',
        nhqra: 'سَايْنْتِيْسْتس هَاڤ إِ مُورَال رِيسْپُونْسِيبِيلِيتِي فُور ذَا يُوزِيز أُوف ذِير دِيسْكَڤِرِيز.',
        ar: 'يتحمل العلماء والباحثون مسؤولية أخلاقية وإنسانية كبرى تجاه مجالات وكيفيات استخدام اكتشافاتهم.',
        ipa: '/ˈsaɪəntɪsts hæv ə ˈmɒrəl rɪˌspɒnsəˈbɪləti fɔː ðə ˈjuːsɪz ɒv ðeə dɪˈskʌvəriz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 70: المسؤولية الأخلاقية للعلماء (Moral Responsibility)'
      }
    ]
  },

  // =========================================================================
  // الدرس 06: الشرط النوع الثالث، التمني، الصوتيات، والماضي المستمر
  // الجمل 71 إلى 88 (18 جملة)
  // =========================================================================
  {
    id: 's2as_u4_lettres_l6_conditionals_phonetics_past_cont',
    name: '06 - Conditional Type 3, Wishes (If Only), Phonetics & Past Continuous',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 4: Budding Scientist',
    icon: '⏳',
    description: 'الجمل الشرطية النوع الثالث (Conditional Type 3) للافتراض في الماضي، صيغ التمني (If only) والندم، القواعد الصوتية (ph كـ /f/، و ch كـ /k/، ومجموعات الحروف الصامتة)، وأدوات الربط الزمنية (when و while).',
    academicModule: 'Unit 4: Budding Scientist • Part 6: Past Conditionals, Phonetics & Time Clauses (Sentences 71 - 88)',
    academicSource: 'Getting Through 2AS — Unit 4: Budding Scientist (آداب ولغات)',
    grammarNotes: 'Conditional Type 3: If + had + V3, would have + V3. Past Continuous: was/were + V-ing مع while و when.',
    practiceTip: 'فرّق بين: while (تدل على حدثين متزامنين طويلي الأمد) و when (حدث قصير قاطع لحدث طويل مستمر).',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u4_lt_c71',
        num: '[71]',
        en: "Speculating: 'If Einstein had not developed his theory, physics would be different today.'",
        nhqra: 'سْپِيكْيُولِيتِينغ: إِف آيْنْشْتَايْن هَاد نُوت دِيڤِيلُو پْت هِيز ثِيرِي، فِيزِيكْس وُود بِي دِيفِرِينت تُودِي.',
        ar: 'الافتراض والتخمين: "لو لم يطور آينشتاين نظريته في ذلك العصر، لكانت الفيزياء مختلفة تماماً في يومنا هذا".',
        ipa: '/ˈspekjuleɪtɪŋ ɪf ˈaɪnstaɪn hæd nɒt dɪˈveləpt hɪz ˈθɪəri ˈfɪzɪks wʊd biː ˈdɪfrənt təˈdeɪ/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 71: الافتراض التاريخي بالشرط المختلط'
      },
      {
        id: 's2as_u4_lt_c72',
        num: '[72]',
        en: "Conditional type 3 expresses regret about the past: 'If I had studied harder, I would have become a scientist.'",
        nhqra: 'كُونْدِيشُونَال تَايْپ ثْرِي إِكْسْپـرِيسِيز رِيغْرِيت أَبَاوْت ذَا پَاسْت: إِف آي هَاد سْتَادِيد هَارْدِر، آي وُود هَاڤ بِيـكَام إِ سَايْنْتِيْسْت.',
        ar: 'يعبر الشرط من النوع الثالث (Type 3) عن الندم وفوات الأوان في الماضي: "لو أنني درست بجد واجتهاد أكبر لأصبحت عالماً".',
        ipa: '/kənˈdɪʃənl taɪp θriː ɪkˈspresɪz rɪˈɡret əˈbaʊt ðə pɑːst ɪf aɪ hæd ˈstʌdid ˈhɑːdə aɪ wʊd hæv bɪˈkʌm ə ˈsaɪəntɪst/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 72: قاعدة الجملة الشرطية الثالثة (الندم)'
      },
      {
        id: 's2as_u4_lt_c73',
        num: '[73]',
        en: 'Complete: If Fleming had not discovered penicillin, millions of people would have died.',
        nhqra: 'كُومْپـلِيت: إِف فْـلِيمِينغ هَاد نُوت دِيسْكَڤِرْد پِينِيسِيلِين، مِيلْيُونز أُوف پِيپُول وُود هَاڤ دَايْد.',
        ar: 'أكمل بصيغة الشرط الثالث: لو لم يكتشف فليمنغ البنسلين، لكان ملايين البشر قد هلكوا وماتوا من أبسط الالتهابات.',
        ipa: '/kəmˈpliːt ɪf ˈflemɪŋ hæd nɒt dɪˈskʌvəd ˌpenɪˈsɪlɪn ˈmɪljənz ɒv ˈpiːpl wʊd hæv daɪd/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 73: تطبيق الشرط الثالث على الاكتشافات الطبية'
      },
      {
        id: 's2as_u4_lt_c74',
        num: '[74]',
        en: 'Answer: If Fleming had not discovered penicillin, millions of people would have died.',
        nhqra: 'أَنْسِر: إِف فْـلِيمِينغ هَاد نُوت دِيسْكَڤِرْد پِينِيسِيلِين، مِيلْيُونز أُوف پِيپُول وُود هَاڤ دَايْد.',
        ar: 'الجواب النموذجي: "لو لم يكتشف فليمنغ البنسلين لكان ملايين الناس قد توفوا".',
        ipa: '/ˈɑːnsər ɪf ˈflemɪŋ hæd nɒt dɪˈskʌvəd ˌpenɪˈsɪlɪn ˈmɪljənz ɒv ˈpiːpl wʊd hæv daɪd/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 74: تأكيد صياغة would have + V3'
      },
      {
        id: 's2as_u4_lt_c75',
        num: '[75]',
        en: "'If only' expresses a wish about the past: 'If only I had paid more attention in physics classes!'",
        nhqra: 'إِف أُونْلِي إِكْسْپـرِيسِيز إِ وِيش أَبَاوْت ذَا پَاسْت: إِف أُونْلِي آي هَاد پِيد مُور أَتِينْشَن إِن فِيزِيكْس كْـلَاسِيز!',
        ar: 'تُعبر عبارة "If only" (يا ليتني/لو أنني فقط) عن أمنية مستحيلة أو ندم عن الماضي: "يا ليتني كنت قد ركزت وانتبهت أكثر في حصص الفيزياء!".',
        ipa: '/ɪf ˈəʊnli ɪkˈspresɪz ə wɪʃ əˈbaʊt ðə pɑːst ɪf ˈəʊnli aɪ hæd peɪd mɔːr əˈtenʃn ɪn ˈfɪzɪks ˈklɑːsɪz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 75: قاعدة If only مع الماضي التام'
      },
      {
        id: 's2as_u4_lt_c76',
        num: '[76]',
        en: "Write three 'if only' sentences about your school years.",
        nhqra: 'رَايت ثْرِي إِف أُونْلِي سِينْتِينسِيز أَبَاوْت يُور سْكُول يِيرز.',
        ar: 'اكتب ثلاث جمل باستخدام "If only" تعبر فيها عن أمنياتك حول مسارك الدراسي السابق.',
        ipa: '/raɪt θriː ɪf ˈəʊnli ˈsentənsɪz əˈbaʊt jɔː skuːl jɪəz/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 76: تمرين كتابة صيغ التمني والندم'
      },
      {
        id: 's2as_u4_lt_c77',
        num: '[77]',
        en: "Sound-spelling: 'ph' is pronounced /f/: physics, pharmacy, photograph.",
        nhqra: 'سَاوْنْد سْپِيلِينغ: پِي إِيتش إِز پـرُونَاوْنسْد /إِف/: فِيزِيكْس، فَارْمَاسِي، فُوتُو غْرَاف.',
        ar: 'قواعد الصوت والرسم الإملائي: يُنطق المركب الحرفي "ph" كصوت /f/ دائماً: مثل physics (فيزياء)، pharmacy (صيدلة)، photograph (صورة).',
        ipa: '/saʊnd ˈspelɪŋ piː eɪtʃ ɪz prəˈnaʊnst ef ˈfɪzɪks ˈfɑːməsi ˈfəʊtəɡrɑːf/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 77: نطق المركب الصوتي ph'
      },
      {
        id: 's2as_u4_lt_c78',
        num: '[78]',
        en: "'Ch' is pronounced /k/ in Greek-origin words: chemistry, school, character.",
        nhqra: 'سِي إِيتش إِز پـرُونَاوْنسْد /كِي/ إِن غْرِيك أُورِيجِين وِيرْدز: كِيمِيْسْتْرِي، سْكُول، كَارَاكْتِر.',
        ar: 'يُنطق المركب "ch" كصوت /k/ في الكلمات ذات الأصل الإغريقي واليوناني: chemistry (كيمياء)، school (مدرسة)، character (شخصية).',
        ipa: '/siː eɪtʃ ɪz prəˈnaʊnst keɪ ɪn ɡriːk ˈɒrɪdʒɪn wɜːdz ˈkemɪstri skuːl ˈkærəktə/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 78: نطق المركب ch كصوت k في المفردات العلمية'
      },
      {
        id: 's2as_u4_lt_c79',
        num: '[79]',
        en: "Pronounce: science /saɪəns/ — the 'sc' combination sounds like /s/ before 'i' and 'e'.",
        nhqra: 'پـرُونَاوْنس: سَايْنْس — ذَا إِس سِي كُومْبِينِيشَن سَاوْنْدز لَايْك /إِس/ بِيفُور آي آند إِي.',
        ar: 'قاعدة نطق science: يلفظ المركب "sc" كصوت /s/ بسيط عندما يتبعه حرف i أو e.',
        ipa: '/prəˈnaʊns ˈsaɪəns ðə es siː ˌkɒmbɪˈneɪʃn saʊndz laɪk es bɪˈfɔːr aɪ ænd iː/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 79: نطق المركب sc في كلمة science ومشتقاتها'
      },
      {
        id: 's2as_u4_lt_c80',
        num: '[80]',
        en: "Silent letters: 'muscle', 'salmon', 'island' — the 'c', 'l' and 's' are silent.",
        nhqra: 'سَايْلِينت لِيتِيرز: مَاسِل، سَامُون، آيـلَانْد — ذَا سِي، إِل آند إِس آر سَايْلِينت.',
        ar: 'الحروف الصامتة: في muscle حرف c صامت، وفي salmon حرف l صامت، وفي island حرف s صامت.',
        ipa: '/ˈsaɪlənt ˈletəz ˈmʌsl ˈsæmən ˈaɪlənd ðə siː el ænd es ɑː ˈsaɪlənt/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 80: الحروف غير المنطوقة في الكلمات العلمية والبيولوجية'
      },
      {
        id: 's2as_u4_lt_c81',
        num: '[81]',
        en: 'Listening: follow a recorded description of an experiment and number the steps in order.',
        nhqra: 'لِيسِينِينغ: فُولُو إِ رِيكُورْدِد دِيسْكْرِيپـشَن أُوف أَن إِكْسْپِيرِيمِينت آند نَامْبِر ذَا سْتِيپـس إِن أُورْدِر.',
        ar: 'نشاط استماع: تتبع التسجيل الصوتي لشرح خطوات التجربة وقم بترقيم المراحل حسب تسلسلها الصحيح.',
        ipa: '/ˈlɪsnɪŋ ˈfɒləʊ ə rɪˈkɔːdɪd dɪˈskrɪpʃn ɒv ən ɪkˈsperɪmənt ænd ˈnʌmbə ðə steps ɪn ˈɔːdə/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 81: الاستماع لبروتوكول التجربة المخبرية'
      },
      {
        id: 's2as_u4_lt_c82',
        num: '[82]',
        en: 'Reading comprehension: underline all the past simple verbs in the biography of Einstein.',
        nhqra: 'رِيدِينغ كُومْپـرِيهِينْشَن: أَنْدِيرْلَايْن أُول ذَا پَاسْت سِيمْپِل ڤِيرْبز إِن ذَا بَايُوغْرَافِي أُوف آيْنْشْتَايْن.',
        ar: 'الفهم القرائي: ضع خطاً تحت جميع أفعال الماضي البسيط الواردة في نص سيرة ألبرت آينشتاين.',
        ipa: '/ˈriːdɪŋ ˌkɒmprɪˈhenʃn ˌʌndəˈlaɪn ɔːl ðə pɑːst ˈsɪmpl vɜːbz ɪn ðə baɪˈɒɡrəfi ɒv ˈaɪnstaɪn/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 82: استخراج أفعال الماضي البسيط من السيرة'
      },
      {
        id: 's2as_u4_lt_c83',
        num: '[83]',
        en: 'Underline connectors of time in the text: before, after, when, while, until.',
        nhqra: 'أَنْدِيرْلَايْن كُونِيكْتُورز أُوف تَايْم إِن ذَا تِيكْسْت: بِيفُور، أَفْتِر، وِين، وَايْل، أَنْتِيل.',
        ar: 'استخرج روابط وظروف الزمان في النص: قبل (before)، بعد (after)، عندما (when)، بينما (while)، حتى (until).',
        ipa: '/ˌʌndəˈlaɪn kəˈnektəz ɒv taɪm ɪn ðə tekst bɪˈfɔːr ˈɑːftə wen waɪl ənˈtɪl/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 83: روابط الزمن والسياق التاريخي'
      },
      {
        id: 's2as_u4_lt_c84',
        num: '[84]',
        en: "'While' connects two long actions happening at the same time in the past.",
        nhqra: 'وَايْل كُونِيكْتس تُو لُونغ أَاكْشَانز هَاپِينِينغ أَت ذَا سِيم تَايْم إِن ذَا پَاسْت.',
        ar: 'تربط الأداة "While" بين حدثين مستمرين طويلين وقعا واستمر حدوثهما في الوقت ذاته في الماضي.',
        ipa: '/waɪl kəˈnekts tuː lɒŋ ˈækʃnz ˈhæpənɪŋ æt ðə seɪm taɪm ɪn ðə pɑːst/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 84: قاعدة استخدام While مع الماضي المستمر'
      },
      {
        id: 's2as_u4_lt_c85',
        num: '[85]',
        en: "'When' connects a short action to a longer background action in the past.",
        nhqra: 'وِين كُونِيكْتس إِ شُورْت أَاكْشَن تُو إِ لُونغِر بَاكْغْرَاوْنْد أَاكْشَن إِن ذَا پَاسْت.',
        ar: 'تربط الأداة "When" حدثاً ماضياً قصيراً ومفاجئاً (بصيغة الماضي البسيط) بحدث كان مستمراً في الخلفية.',
        ipa: '/wen kəˈnekts ə ʃɔːt ˈækʃn tuː ə ˈlɒŋɡə ˈbækɡraʊnd ˈækʃn ɪn ðə pɑːst/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 85: قاعدة استخدام When مع الماضي البسيط والمستمر'
      },
      {
        id: 's2as_u4_lt_c86',
        num: '[86]',
        en: 'While the scientist was recording the results, the temperature suddenly dropped.',
        nhqra: 'وَايْل ذَا سَايْنْتِيْسْت وَاز رِيكُورْدِينغ ذَا رِيزَالْتس، ذَا تِيمْپـرَاتْشُر سَادِينْلِي دْرُو پْت.',
        ar: 'بينما كان العالم منهمكاً في تدوين النتائج، انخفضت درجة الحرارة فجأة وبصورة مفاجئة.',
        ipa: '/waɪl ðə ˈsaɪəntɪst wɒz rɪˈkɔːdɪŋ ðə rɪˈzʌlts ðə ˈtemprətʃə ˈsʌdənli drɒpt/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 86: تطبيق الجمع بين الماضي المستمر والماضي البسيط'
      },
      {
        id: 's2as_u4_lt_c87',
        num: '[87]',
        en: 'Complete with the past simple or past continuous: I was reading when the experiment exploded.',
        nhqra: 'كُومْپـلِيت وِذ ذَا پَاسْت سِيمْپِل أُور پَاسْت كُونْتِينْيُو أُوس: آي وَاز رِيدِينغ وِين ذِي إِكْسْپِيرِيمِينت إِكْسْپـلُودِد.',
        ar: 'أكمل بالماضي المستمر والماضي البسيط: كنت أقرأ (was reading) عندما انفجرت التجربة (exploded).',
        ipa: '/kəmˈpliːt wɪð ðə pɑːst ˈsɪmpl ɔː pɑːst kənˈtɪnjuəs aɪ wɒz ˈriːdɪŋ wen ði ɪkˈsperɪmənt ɪkˈspləʊdɪd/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 87: تمرين التوافق الزمني مع when'
      },
      {
        id: 's2as_u4_lt_c88',
        num: '[88]',
        en: 'Answer: I was reading when the experiment exploded.',
        nhqra: 'أَنْسِر: آي وَاز رِيدِينغ وِين ذِي إِكْسْپِيرِيمِينت إِكْسْپـلُودِد.',
        ar: 'الجواب الصحيح: "كنت أقرأ عندما وقع الانفجار المفاجئ للتجربة في المختبر".',
        ipa: '/ˈɑːnsər aɪ wɒz ˈriːdɪŋ wen ði ɪkˈsperɪmənt ɪkˈspləʊdɪd/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 88: تثبيت قاعدة الماضي المستمر والماضي البسيط'
      }
    ]
  },

  // =========================================================================
  // الدرس 07: العلم في الجزائر، أمانة البحث والانتحال، والكلام المنقول
  // الجمل 89 إلى 100 (12 جملة)
  // =========================================================================
  {
    id: 's2as_u4_lettres_l7_algeria_science_ethics_reported',
    name: '07 - Science in Algeria (Pasteur Institute), Research Ethics & Reported Speech',
    category: 'السداسي الثاني • 2AS آداب ولغات • Unit 4: Budding Scientist',
    icon: '🇩🇿',
    description: 'إسهامات العلماء الجزائريين في الطب والفيزياء والزراعة، معهد باستور بالجزائر، أخلاقيات وأمانة البحث العلمي (توثيق المصادر، قائمة المراجع، وتجنب الانتحال العلمي Plagiarism)، تصميم ملصق علمي، والكلام المنقول (Reported Speech).',
    academicModule: 'Unit 4: Budding Scientist • Part 7: Algerian Research, Academic Integrity & Reported Speech (Sentences 89 - 100)',
    academicSource: 'Getting Through 2AS — Unit 4: Budding Scientist (آداب ولغات)',
    grammarNotes: 'Reported Speech: تحويل الأزمنة للماضي خطوة إلى الوراء (Backshift): "I am happy" → He said he was happy.',
    practiceTip: 'احرص دائماً على صياغة الأفكار بأسلوبك (paraphrase) وذكر المرجع وتجنب النسخ الحرفي دون عزو (plagiarism).',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    items: [
      {
        id: 's2as_u4_lt_c89',
        num: '[89]',
        en: 'Scientists in Algeria contribute to fields such as medicine, physics, and agriculture.',
        nhqra: 'سَايْنْتِيْسْتس إِن أَلْجِيرِيَا كُونْتْرِيبْيُوت تُو فِيلْدز سَاتْش أَز مِيدِيسِين، فِيزِيكْس، آند أَغـرِيكَالْتْشُر.',
        ar: 'يقدم العلماء والباحثون في الجزائر إسهامات معتبرة في ميادين حيوية مثل الطب والفيزياء والعلوم الفلاحية.',
        ipa: '/ˈsaɪəntɪsts ɪn ælˈdʒɪəriə kənˈtrɪbjuːt tuː fiːldz sʌtʃ æz ˈmedsn ˈfɪzɪks ænd ˈæɡrɪkʌltʃə/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 89: إسهامات الباحثين والعلماء الجزائريين'
      },
      {
        id: 's2as_u4_lt_c90',
        num: '[90]',
        en: 'The Pasteur Institute of Algeria is famous for its medical research.',
        nhqra: 'ذَا پَاسْتُور إِنْسْتِيتْيُوت أُوف أَلْجِيرِيَا إِز فِيمُوس فُور إِتس مِيدِيكَال رِيسِيرْتش.',
        ar: 'يشتهر معهد باستور بالجزائر (Institut Pasteur d\'Algérie) بأبحاثه الطبية والبيولوجية المتقدمة وريادته الصحية.',
        ipa: '/ðə pæˈstɜːr ˈɪnstɪtjuːt ɒv ælˈdʒɪəriə ɪz ˈfeɪməs fɔːr ɪts ˈmedɪkl rɪˈsɜːtʃ/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 90: معهد باستور بالجزائر ومكانته العلمية'
      },
      {
        id: 's2as_u4_lt_c91',
        num: '[91]',
        en: 'Research tip: cite your sources when you use information from books or the Internet.',
        nhqra: 'رِيسِيرْتش تِيپ: سَايت يُور سُورْسِيز وِين يُو يُوز إِنْفُورْمِيشَن فْرُوم بُوكس أُور ذِي إِنْتِرْنِيت.',
        ar: 'نصيحة بحثية: اذكر واستشهد دائماً بمصادرك ومراجعك عند اقتباس أي معلومات من الكتب أو الإنترنت.',
        ipa: '/rɪˈsɜːtʃ tɪp saɪt jɔː ˈsɔːsɪz wen juː juːz ˌɪnfəˈmeɪʃn frɒm bʊks ɔː ði ˈɪntənet/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 91: الأمانة العلمية والاستشهاد بالمراجع'
      },
      {
        id: 's2as_u4_lt_c92',
        num: '[92]',
        en: 'A bibliography is a list of the sources you used in your research.',
        nhqra: 'إِ بِيـبْـلِيُو غْرَافِي إِز إِ لِيْسْت أُوف ذَا سُورْسِيز يُو يُوزْد إِن يُور رِيسِيرْتش.',
        ar: 'قائمة المراجع (Bibliography) هي قائمة موثقة بالكتب والمقالات والمصادر التي استعنت بها في بحثك الأكاديمي.',
        ipa: '/ə ˌbɪbliˈɒɡrəfi ɪz ə lɪst ɒv ðə ˈsɔːsɪz juː juːzd ɪn jɔː rɪˈsɜːtʃ/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 92: تعريف الببليوغرافيا وقائمة المراجع'
      },
      {
        id: 's2as_u4_lt_c93',
        num: '[93]',
        en: "Plagiarism is copying someone else's work and presenting it as your own.",
        nhqra: 'پـلِيجِيَارِيزْم إِز كُو پِي يِينغ سَامْوَان إِلْسْس وِيرْك آند پـرِيزِينتِينغ إِت أَز يُور أُون.',
        ar: 'الانتحال العلمي (السرقة الأدبية) هو نسخ عمل شخص آخر ونسبته لنفسك وتقديمه على أنه عملك الخاص.',
        ipa: '/ˈpleɪdʒərɪzəm ɪz ˈkɒpiɪŋ ˈsʌmwʌn elsɪs wɜːk ænd prɪˈzentɪŋ ɪt æz jɔːr əʊn/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 93: تعريف الانتحال العلمي (Plagiarism)'
      },
      {
        id: 's2as_u4_lt_c94',
        num: '[94]',
        en: 'Never plagiarize; always paraphrase and mention the source.',
        nhqra: 'نِيڤِر پـلِيجِيَارَايز؛ أُولْوِيز پَارَافْرِيز آند مِينْشَن ذَا سُورْس.',
        ar: 'إياك والانتحال العلمي مطلقاً؛ أعد صياغة الأفكار بأسلوبك وكلماتك الخاصة واذكر المرجع الأصلي بدقة.',
        ipa: '/ˈnevə ˈpleɪdʒəraɪz ˈɔːlweɪz ˈpærəfreɪz ænd ˈmenʃn ðə sɔːs/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 94: قاعدة الأمانة الأكاديمية وإعادة الصياغة'
      },
      {
        id: 's2as_u4_lt_c95',
        num: '[95]',
        en: 'Project: design a simple science poster and present it using the passive voice.',
        nhqra: 'پـرُوجِيكْت: دِيزَايْن إِ سِيمْپِل سَايْنْس پُوسْتِر آند پـرِيزِينت إِت يُوزِينغ ذَا پَاسِيڤ ڤُويس.',
        ar: 'مشروع صفي: صمم ملصقاً علمياً مبسطاً وقدمه أمام زملائك موظفاً صيغة المبني للمجهول في شرح التجارب.',
        ipa: '/ˈprɒdʒekt dɪˈzaɪn ə ˈsɪmpl ˈsaɪəns ˈpəʊstə ænd prɪˈzent ɪt ˈjuːzɪŋ ðə ˈpæsɪv vɔɪs/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 95: إعداد وعرض الملصق العلمي الصفي'
      },
      {
        id: 's2as_u4_lt_c96',
        num: '[96]',
        en: "Present your experiment: 'First, the materials were prepared. Then, the liquid was heated.'",
        nhqra: 'پـرِيزِينت يُور إِكْسْپِيرِيمِينت: فِيرْسْت، ذَا مَاتِيرِيَالز وِير پـرِيپِيرْد. ذِين، ذَا لِيكْوِيد وَاز هِيتِد.',
        ar: 'قدّم تجربتك: "أولاً، تم تجهيز المواد والأدوات؛ ثم سُخّن السائل حتى الغليان".',
        ipa: '/prɪˈzent jɔːr ɪkˈsperɪmənt fɜːst ðə məˈtɪəriəlz wɜː prɪˈpeəd ðen ðə ˈlɪkwɪd wɒz ˈhiːtɪd/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 96: التقديم الشفوي للتجربة بالمبني للمجهول'
      },
      {
        id: 's2as_u4_lt_c97',
        num: '[97]',
        en: 'Interview a science teacher about the importance of experiments in learning.',
        nhqra: 'إِنْتِرْڤْيُو إِ سَايْنْس تِيتشِر أَبَاوْت ذِي إِيمْپُورْتَانس أُوف إِكْسْپِيرِيمِينْتس إِن لِيرْنِينغ.',
        ar: 'أجرِ مقابلة حوارية مع أستاذ العلوم حول الأهمية التربوية لإجراء التجارب العملية في ترسيخ المعرفة.',
        ipa: '/ˈɪntəvjuː ə ˈsaɪəns ˈtiːtʃər əˈbaʊt ði ɪmˈpɔːtns ɒv ɪkˈsperɪmənts ɪn ˈlɜːnɪŋ/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 97: نشاط المقابلة الصحفية التربوية'
      },
      {
        id: 's2as_u4_lt_c98',
        num: '[98]',
        en: 'Write five sentences reporting what the teacher said about experiments.',
        nhqra: 'رَايت فَايف سِينْتِينسِيز رِيپُورْتِينغ وَات ذَا تِيتشِر سِيد أَبَاوْت إِكْسْپِيرِيمِينْتس.',
        ar: 'اكتب خمس جمل بصيغة الكلام المنقول توثق فيها ما صرح به الأستاذ حول فوائد التجارب العلمية.',
        ipa: '/raɪt faɪv ˈsentənsɪz rɪˈpɔːtɪŋ wɒt ðə ˈtiːtʃə sed əˈbaʊt ɪkˈsperɪmənts/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 98: تمرين نقل أقوال المعلم في المقابلة'
      },
      {
        id: 's2as_u4_lt_c99',
        num: '[99]',
        en: 'The teacher said that experiments helped students understand scientific concepts.',
        nhqra: 'ذَا تِيتشِر سِيد ذَات إِكْسْپِيرِيمِينْتس هِيلْپـد سْتْيُودِينْتس أَنْدِرْسْتَانْد سَايْنْتِيفِيك كُونْسِيپـتس.',
        ar: 'قال الأستاذ إن التجارب المخبرية ساعدت الطلاب على فهم واستيعاب المفاهيم العلمية المجردة.',
        ipa: '/ðə ˈtiːtʃə sed ðæt ɪkˈsperɪmənts helpt ˈstjuːdnts ˌʌndəˈstænd ˌsaɪənˈtɪfɪk ˈkɒnsepts/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 99: تطبيق الكلام المنقول مع تحويل الفعل إلى الماضي'
      },
      {
        id: 's2as_u4_lt_c100',
        num: '[100]',
        en: "Reported speech shifts tenses back: 'I am happy' → He said he was happy.",
        nhqra: 'رِيپُورْتِد سْپِيتش شِيفْتس تِينْسِيز بَاك: آي أَم هَاپِي → هِي سِيد هِي وَاز هَاپِي.',
        ar: 'في الكلام المنقول (Reported Speech) تتراجع الأزمنة خطوة إلى الماضي (Backshift): "I am happy" تصبح "He said he was happy".',
        ipa: '/rɪˈpɔːtɪd spiːtʃ ʃɪfts ˈtensɪz bæk aɪ æm ˈhæpi hiː sed hiː wɒz ˈhæpi/',
        context: '2AS آداب ولغات | الوحدة 4: Budding Scientist | الجملة 100: القاعدة النحوية الأساسية لتغيير الأزمنة في الكلام المنقول'
      }
    ]
  }
];
