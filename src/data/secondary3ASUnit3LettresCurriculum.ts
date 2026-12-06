import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)
 * الكتاب المدرسي المعتمد: «New Prospects» — وزارة التربية الوطنية / الديوان الوطني للمطبوعات المدرسية ONPS
 * الوحدة الثالثة: Unit 3 — Schools: Different and Alike
 * الموضوع المحوري: Theme: Education in the World — Comparing Educational Systems (التعليم في العالم — مقارنة الأنظمة التعليمية)
 * الشعبة: 3AS Lettres (شعبتا الآداب والفلسفة، واللغات الأجنبية)
 * السداسي: السداسي الثاني (Term 2 / Semester 2)
 */

export const SECONDARY_3AS_UNIT3_LETTRES_OFFICIAL_DOC = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)',
  educationalLevel: 'السنة الثالثة ثانوي (3AS) — شعبة الآداب والفلسفة واللغات الأجنبية',
  phase: 'الطور الثانوي • شهادة البكالوريا الرسمية',
  officialTextbook: 'New Prospects (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي New Prospects — السداسي الثاني (Unit 3: Schools: Different and Alike — Education in the World)',
  unitNumber: 3,
  unitTitleEn: 'Unit 3: Schools: Different and Alike',
  unitTitleAr: 'الوحدة الثالثة: مدارس مختلفة ومتشابهة (مقارنة الأنظمة التعليمية في العالم)',
  theme: 'Education in the World — Comparing Educational Systems',
  stream: '3AS Lettres (شعبتا الآداب والفلسفة، واللغات الأجنبية)',
  term: 'السداسي الثاني (Semester 2 / Term 2)',
  totalCards: 55,
  competencies: [
    'استيعاب وضبط مفاهيم الأنظمة التعليمية المقارنة (Comparative Educational Systems) ومراحل التعليم الأساسي والثانوي والعالي.',
    'التعرف على الفروق الجوهرية بين النظامين البريطاني والأمريكي والمنظومة التعليمية الجزائرية المجانية والإلزامية.',
    'إتقان صياغة أدوات المقارنة والتباين (Whereas, In contrast to, Unlike, While, Similar to, Different from).',
    'التحكم في التراكيب المركبة والاستدراكية (Although, When, If Type 2) لبيان أثر الاستثمار في المعلمين والبنية التحتية.',
    'تحليل نصوص امتحانات البكالوريا الرسمية (BAC-style Reading Comprehension) حول مقارنة التعليم الثانوي والجامعي.',
    'تفكيك المقولات التربوية والفكرية (مثل مقولة Malcolm X الخالدة: "Education is the passport to the future").',
    'كتابة مقالات أدبية حجاجية متماسكة (Written Production) تتراوح بين 120 و150 كلمة حول الدراسة بالخارج، امتحان البكالوريا، واختيار التخصص الجامعي.'
  ]
};

export const secondary3ASUnit3LettresLessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: Focus on Vocabulary — المصطلحات العشرة الأساسية في الأنظمة التعليمية
  // =========================================================================
  {
    id: 's3as_lit_u3_l1_vocabulary_focus',
    name: '01 - Vocabulary Focus: Education, Curricula & Academic Systems',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 3: Education in the World',
    icon: '🎓',
    description: 'المصطلحات العشرة الجوهرية للوحدة الثالثة من كتاب New Prospects: التعليم، النظام الدراسي، المنهاج، التعليم الإلزامي، الابتدائي، الثانوي، الجامعة، المنحة الدراسية، التخرج، والمقارنة الأكاديمية.',
    academicModule: 'Unit 3: Schools: Different and Alike • Vocabulary Focus (10 Terms & Examples)',
    academicSource: 'New Prospects 3AS — Unit 3: Education in the World (Vocabulary Focus)',
    grammarNotes: 'الاشتقاق الصرفي والوظيفي: educate / education / educational, graduate / graduation, compare / comparison / comparative, compel / compulsory.',
    practiceTip: 'احفظ المصطلحات مع أمثلتها لاستخدامها المباشر في أسئلة التعريفات وإملاء الفراغات في شهادة البكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u3_v01',
        num: '[V01]',
        en: 'Education shapes the future of every nation.',
        nhqra: 'إِيدْيُوكِيشَن شِيپْس ذَا فْيُوتْشُر أُوڤ إِڤْرِي نِيشَن',
        ar: 'التعليم يصقل ويبني مستقبل كل أمة.',
        ipa: '/ˌedʒ.ʊˈkeɪ.ʃən ʃeɪps ðə ˈfjuː.tʃər əv ˈev.ri ˈneɪ.ʃən/',
        context: 'مصطلح: education (تعليم) — عملية التنشئة المعرفية والتربوية الشاملة وتطوير القدرات العقلية والأخلاقية للفرد.'
      },
      {
        id: 's3as_lit_u3_v02',
        num: '[V02]',
        en: 'The American education system is very different from the British one.',
        nhqra: 'ذِي أَمِيرِيكَان إِيدْيُوكِيشَن سِيسْتِم إِز ڤِيرِي دِيفْرِينت فْرُوم ذَا بْرِيتِيش وَان',
        ar: 'النظام التعليمي الأمريكي مختلف تماماً عن نظيره البريطاني.',
        ipa: '/ði əˈmer.ɪ.kən ˌedʒ.ʊˈkeɪ.ʃən ˈsɪs.təm ɪz ˈver.i ˈdɪf.ər.ənt frəm ðə ˈbrɪt.ɪʃ wʌn/',
        context: 'مصطلح: system (نظام) — الهيكلة المنظمة من المدارس والمؤسسات والقوانين التي تدير التعليم في دولة ما.'
      },
      {
        id: 's3as_lit_u3_v03',
        num: '[V03]',
        en: 'The curriculum includes science, languages, and arts.',
        nhqra: 'ذَا كَارِيكْيُولَام إِنْكـلُودز سَايِينس، لَانْغْوِيجِيز، آند آرْتس',
        ar: 'يشمل المنهاج الدراسي العلوم، واللغات، والفنون.',
        ipa: '/ðə kəˈrɪk.jə.ləm ɪnˈkluːdz ˈsaɪ.əns ˈlæŋ.ɡwɪ.dʒɪz ænd ɑːts/',
        context: 'مصطلح: curriculum (منهاج، مقرر دراسي) — مجموع المواد والمقررات التعليمية المعتمدة في المدارس والجامعات.'
      },
      {
        id: 's3as_lit_u3_v04',
        num: '[V04]',
        en: 'Primary education is compulsory in Algeria.',
        nhqra: 'پْرَايْمَرِي إِيدْيُوكِيشَن إِز كُومْپَالْسُورِي إِن أَلْجِيرِيَا',
        ar: 'التعليم الابتدائي إلزامي وإجباري بقوة القانون في الجزائر.',
        ipa: '/ˈpraɪ.mə.ri ˌedʒ.ʊˈkeɪ.ʃən ɪz kəmˈpʌl.sər.i ɪn ælˈdʒɪə.ri.ə/',
        context: 'مصطلح: compulsory (إلزامي، إجباري) — ما يفرضه القانون على جميع الأطفال دون استثناء حتى سن السادسة عشرة.'
      },
      {
        id: 's3as_lit_u3_v05',
        num: '[V05]',
        en: 'Primary school usually starts at age six.',
        nhqra: 'پْرَايْمَرِي سْكُول ي Read more usually starts at age six',
        ar: 'تبدأ المدرسة الابتدائية عادةً في سن السادسة من العمر.',
        ipa: '/ˈpraɪ.mə.ri skuːl ˈjuː.ʒu.ə.li stɑːts æt eɪdʒ sɪks/',
        context: 'مصطلح: primary (ابتدائي) — المرحلة الأولى من التعليم الأساسي المخصصة للأطفال الصغار لتعلم القراءة والحساب.'
      },
      {
        id: 's3as_lit_u3_v06',
        num: '[V06]',
        en: 'Secondary school prepares students for the BAC exam.',
        nhqra: 'سِيكُونْدَرِي سْكُول پْرِيپِيرْز سْتْيُودِينْتس فُور ذَا بَاك إِغْزَام',
        ar: 'تُعِد المدرسة الثانوية الطلاب لاجتياز امتحان شهادة البكالوريا.',
        ipa: '/ˈsek.ən.dri skuːl prɪˈpeəz ˈstjuː.dənts fɔː ðə bæk ɪɡˈzæm/',
        context: 'مصطلح: secondary (ثانوي) — الطور التعليمي المتقدم بعد المتوسط والمؤهل للتعليم الجامعي والتخصصي.'
      },
      {
        id: 's3as_lit_u3_v07',
        num: '[V07]',
        en: 'She wants to attend university next year.',
        nhqra: 'شِي وُونْتس تُو أَتِينْد يُونِيڤِيرْسِيتِي نِيكْسْت يِير',
        ar: 'ترغب في الالتحاق بالجامعة ومواصلة دراستها العليا العام القادم.',
        ipa: '/ʃiː wɒnts tuː əˈtend ˌjuː.nɪˈvɜː.sə.ti nekst jɪər/',
        context: 'مصطلح: university (جامعة) — مؤسسة التعليم العالي والبحث العلمي لمنح الشهادات الأكاديمية العليا.'
      },
      {
        id: 's3as_lit_u3_v08',
        num: '[V08]',
        en: 'He won a scholarship to study in France.',
        nhqra: 'هِى وُون إِ سْكُولَارْشِيپ تُو سْتَادِي إِن فْرَانْس',
        ar: 'فاز بمنحة دراسية جامعية لمواصلة تعليمه في فرنسا.',
        ipa: '/hiː wʌn ə ˈskɒl.ə.ʃɪp tuː ˈstʌd.i ɪn frɑːns/',
        context: 'مصطلح: scholarship (منحة دراسية) — مساعدة مالية تُمنح للطالب المتفوق لتغطية تكاليف دراسته الجامعية.'
      },
      {
        id: 's3as_lit_u3_v09',
        num: '[V09]',
        en: 'She graduated from high school in 2024.',
        nhqra: 'شِي غْرَادْجُوِيتِد فْرُوم هَاي سْكُول إِن تْوِينْتِي تْوِينْتِي فُور',
        ar: 'تخرجت من مرحلة التعليم الثانوي في عام 2024.',
        ipa: '/ʃiː ˈɡrædʒ.u.eɪ.tɪd frəm haɪ skuːl ɪn ˈtwen.ti ˈtwen.ti fɔːr/',
        context: 'مصطلح: graduate (يتخرج) — إتمام المرحلة الدراسية بنجاح ونيل الشهادة الرسمية المؤهلة.'
      },
      {
        id: 's3as_lit_u3_v10',
        num: '[V10]',
        en: "Let's compare the British and American systems.",
        nhqra: 'لِيتْس كُومْپِير ذَا بْرِيتِيش آند أَمِيرِيكَان سِيسْتِمْز',
        ar: 'دعونا نقارن بين النظامين البريطاني والأمريكي.',
        ipa: '/lets kəmˈpeər ðə ˈbrɪt.ɪʃ ænd əˈmer.ɪ.kən ˈsɪs.təmz/',
        context: 'مصطلح: compare (يقارن) — فحص أوجه الشبه والاختلاف بين نظامين أو فكرتين لتبيان المزايا والعيوب.'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: Sentence Bank (Types A & B) — الحقائق التأسيسية ومقارنة المنظومات
  // =========================================================================
  {
    id: 's3as_lit_u3_l2_sentence_bank_ab',
    name: '02 - Sentence Bank (Types A & B): Core Foundations & Comparative Schooling',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 3: Education in the World',
    icon: '🏫',
    description: 'الجمل التأسيسية المباشرة (Type A) والمركبة (Type B) حول الحق في التعليم، سن التعليم الإلزامي في الجزائر (6-16 سنة)، مجانية التعليم العمومي، التخصص الأكاديمي، المنح بالخارج، والمدارس الخاصة.',
    academicModule: 'Unit 3: Schools: Different and Alike • Sentence Bank (15 Sentences Types A & B)',
    academicSource: 'New Prospects 3AS — Unit 3: Education in the World (Sentence Bank)',
    grammarNotes: 'صيغ المقارنة والمقابلة: (share the same... but use, specialize later than, give more freedom in), وحروف الجر الزمنية (begins at... and ends at).',
    practiceTip: 'وظف أفعال المقارنة وصيغ التفضيل لربط الجمل في فقرة حجاجية متماسكة.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u3_s01',
        num: '[S01]',
        en: 'Education is a right.',
        nhqra: 'إِيدْيُوكِيشَن إِز إِ رَايت',
        ar: 'التعليم حق أساسي من حقوق الإنسان.',
        ipa: '/ˌedʒ.ʊˈkeɪ.ʃən ɪz ə raɪt/',
        context: 'جملة نمط A (تأسيسية) — التأكيد الدستوري والدولي على أن التعليم حق لكل طفل.'
      },
      {
        id: 's3as_lit_u3_s02',
        num: '[S02]',
        en: 'Schools teach children.',
        nhqra: 'سْكُولز تِيتش تْشِيلْدْرِين',
        ar: 'تُعلم المدارس الأطفال وتربيهم.',
        ipa: '/skuːlz tiːtʃ ˈtʃɪl.drən/',
        context: 'جملة نمط A — بيان الوظيفة البيداغوجية والاجتماعية المركزية للمدرسة.'
      },
      {
        id: 's3as_lit_u3_s03',
        num: '[S03]',
        en: 'He won a scholarship.',
        nhqra: 'هِى وُون إِ سْكُولَارْشِيپ',
        ar: 'فاز بمنحة دراسية تقديرية.',
        ipa: '/hiː wʌn ə ˈskɒl.ə.ʃɪp/',
        context: 'جملة نمط A — المكافأة الأكاديمية والتشجيع المالي للطلبة المتميزين.'
      },
      {
        id: 's3as_lit_u3_s04',
        num: '[S04]',
        en: 'She will graduate soon.',
        nhqra: 'شِي وِيل غْرَادْجُوِيت سُون',
        ar: 'سوف تتخرج قريباً بنجاح.',
        ipa: '/ʃiː wɪl ˈɡrædʒ.u.eɪt suːn/',
        context: 'جملة نمط A — توظيف المستقبل البسيط (will + stem) للتعبير عن التخرج القريب.'
      },
      {
        id: 's3as_lit_u3_s05',
        num: '[S05]',
        en: 'Education systems around the world share the same goals but use very different methods.',
        nhqra: 'إِيدْيُوكِيشَن سِيسْتِمْز أَرَاوْنْد ذَا وِيرْلْد شِير ذَا سِيم غُولْز بَات يُوز ڤِيرِي دِيفْرِينت مِيثُودْز',
        ar: 'تتشارك أنظمة التعليم حول العالم في نفس الأهداف النبيلة، لكنها تعتمد طرائق ومناهج شديدة التنوع والاختلاف.',
        ipa: '/ˌedʒ.ʊˈkeɪ.ʃən ˈsɪs.təmz əˈraʊnd ðə wɜːld ʃeər ðə seɪm ɡəʊlz bʌt juːz ˈver.i ˈdɪf.ər.ənt ˈmeθ.ədz/',
        context: 'جملة نمط B (مقارنة) — توظيف أداة الاستدراك (but) للتفريق بين وحدة الغايات وتنوع الوسائل.'
      },
      {
        id: 's3as_lit_u3_s06',
        num: '[S06]',
        en: 'In Britain, students usually specialize later than in Algeria.',
        nhqra: 'إِن بْرِيتِن، سْتْيُودِينْتس ي Read more usually specialize later than in Algeria',
        ar: 'في بريطانيا، يتخصص الطلاب عادةً في مرحلة متأخرة مقارنةً بنظرائهم في الجزائر.',
        ipa: '/ɪn ˈbrɪt.ɪn ˈstjuː.dənts ˈjuː.ʒu.ə.li ˈspeʃ.əl.aɪz ˈleɪ.tər ðæn ɪn ælˈdʒɪə.ri.ə/',
        context: 'جملة نمط B — المقارنة الأكاديمية (specialize later than) لتوقيت اختيار التخصص الدراسي.'
      },
      {
        id: 's3as_lit_u3_s07',
        num: '[S07]',
        en: 'American high schools give students more freedom in choosing their subjects.',
        nhqra: 'أَمِيرِيكَان هَاي سْكُولز غِيڤ سْتْيُودِينْتس مُور فْرِيدُوم إِن تْشُوزِينغ ذِير سَابْجِيكْتس',
        ar: 'تمنح المدارس الثانوية الأمريكية الطلاب حرية ومرونة أكبر في اختيار موادهم الدراسية.',
        ipa: '/əˈmer.ɪ.kən haɪ skuːlz ɡɪv ˈstjuː.dənts mɔː ˈfriː.dəm ɪn ˈtʃuː.zɪŋ ðeə ˈsʌb.dʒekts/',
        context: 'جملة نمط B — مرونة نظام المواد الاختيارية (Electives) في المدارس الثانوية الأمريكية.'
      },
      {
        id: 's3as_lit_u3_s08',
        num: '[S08]',
        en: 'Compulsory education in Algeria begins at age six and ends at age sixteen.',
        nhqra: 'كُومْپَالْسُورِي إِيدْيُوكِيشَن إِن أَلْجِيرِيَا بِیغِينز أَت إِيدْج سِيكْس آند إِنْدز أَت إِيدْج سِيكْسْتِين',
        ar: 'يبدأ التعليم الإلزامي في الجزائر في سن السادسة وينتهي في سن السادسة عشرة.',
        ipa: '/kəmˈpʌl.sər.i ˌedʒ.ʊˈkeɪ.ʃən ɪn ælˈdʒɪə.ri.ə bɪˈɡɪnz æt eɪdʒ sɪks ænd endz æt eɪdʒ sɪkˈstiːn/',
        context: 'جملة نمط B — الإطار القانوني والتشريعي للسن القانوني للتعليم الإلزامي في الجزائر.'
      },
      {
        id: 's3as_lit_u3_s09',
        num: '[S09]',
        en: 'Many Algerian students dream of winning a scholarship to study abroad.',
        nhqra: 'مِينِي أَلْجِيرِيَان سْتْيُودِينْتس دْرِيم أُوڤ وِينِينغ إِ سْكُولَارْشِيپ تُو سْتَادِي أَبْرُود',
        ar: 'يحلم الكثير من الطلبة الجزائريين بالظفر بمنحة دراسية لمواصلة تعليمهم في الخارج.',
        ipa: '/ˈmen.i ælˈdʒɪə.ri.ən ˈstjuː.dənts driːm əv ˈwɪn.ɪŋ ə ˈskɒl.ə.ʃɪp tuː ˈstʌd.i əˈbrɔːd/',
        context: 'جملة نمط B — تطلعات الشباب الجزائري نحو التميز الأكاديمي والتبادل العلمي الدولي.'
      },
      {
        id: 's3as_lit_u3_s21',
        num: '[S21]',
        en: 'The school is big.',
        nhqra: 'ذَا سْكُول إِز بِیغ',
        ar: 'المدرسة كبيرة وواسعة.',
        ipa: '/ðə skuːl ɪz bɪɡ/',
        context: 'جملة نمط A — جملة إخبارية وصفية بسيطة لمساحة المنشأة التربوية.'
      },
      {
        id: 's3as_lit_u3_s22',
        num: '[S22]',
        en: 'The exam is hard.',
        nhqra: 'ذِي إِغْزَام إِز هَارْد',
        ar: 'الامتحان صعب ويتطلب جهداً وتركيزاً.',
        ipa: '/ði ɪɡˈzæm ɪz hɑːd/',
        context: 'جملة نمط A — وصف دقة ومعايير التقييم والامتحانات الرسمية.'
      },
      {
        id: 's3as_lit_u3_s23',
        num: '[S23]',
        en: 'He is a teacher.',
        nhqra: 'هِى إِز إِ تِيتشِر',
        ar: 'هو أستاذ ومربٍ فاضل.',
        ipa: '/hiː ɪz ə ˈtiː.tʃər/',
        context: 'جملة نمط A — التعريف بمهنة الأستاذ كركيزة أساسية في العملية التعليمية التعلمية.'
      },
      {
        id: 's3as_lit_u3_s24',
        num: '[S24]',
        en: 'Public schools in Algeria are free and accessible to all children.',
        nhqra: 'پَابْلِيك سْكُولز إِن أَلْجِيرِيَا آر فْرِي آند أَكْسِيسِيبُول تُو أُول تْشِيلْدْرِين',
        ar: 'تتميز المدارس العمومية في الجزائر بكونها مجانية ومتاحة لجميع الأطفال دون استثناء.',
        ipa: '/ˈpʌb.lɪk skuːlz ɪn ælˈdʒɪə.ri.ə ɑː friː ænd əkˈses.ə.bəl tuː ɔːl ˈtʃɪl.drən/',
        context: 'جملة نمط B — المبدأ الدستوري الجزائري في تكافؤ الفرص ومجانية التعليم للجميع.'
      },
      {
        id: 's3as_lit_u3_s25',
        num: '[S25]',
        en: 'Private schools often have smaller classes and better equipment.',
        nhqra: 'پْرَايڤِيت سْكُولز أُوفِن هَاڤ سْمُولِر كـلَاسِيز آند بِيتِر إِكْوِيپْمِينْت',
        ar: 'غالباً ما تتميز المدارس الخاصة بفصول ذات تعداد طلابي أقل وتجهيزات حديثة متطورة.',
        ipa: '/ˈpraɪ.vət skuːlz ˈɒf.ən hæv ˈsmɔː.lər ˈklɑː.sɪz ænd ˈbet.ər ɪˈkwɪp.mənt/',
        context: 'جملة نمط B — صيغ المقارنة (smaller, better) في وصف بيئة التعليم الخاص.'
      },
      {
        id: 's3as_lit_u3_s26',
        num: '[S26]',
        en: 'Studying abroad can be a life-changing experience for young people.',
        nhqra: 'سْتَادِيِينغ أَبْرُود كَان بِي إِ لَايڤ تْشِينْجِينغ إِكْسْپِيرِيِينس فُور يَانغ پِيپُول',
        ar: 'يمكن للدراسة في الخارج أن تكون تجربة فارقة تُغير مجرى حياة الشباب للأفضل.',
        ipa: '/ˈstʌd.i.ɪŋ əˈbrɔːd kæn biː ə ˈlaɪfˌtʃeɪn.dʒɪŋ ɪkˈspɪə.ri.əns fɔː jʌŋ ˈpiː.pəl/',
        context: 'جملة نمط B — استعمال المصدر (Gerund: Studying abroad) للتعبير عن الأثر الثقافي والمهني للدراسة بالخارج.'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: Sentence Bank (Type C) — الجمل التحليلية والفلسفية المتقدمة
  // =========================================================================
  {
    id: 's3as_lit_u3_l3_sentence_bank_c',
    name: '03 - Sentence Bank (Type C): Advanced Educational Philosophy & Strategic Reform',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 3: Education in the World',
    icon: '📚',
    description: 'الجمل التحليلية والفلسفية المتقدمة (Type C) ذات التراكيب المعقدة (Although, When, The right to, If Type 2, The experience of) لبيان الهدف الأسمى للتربية، المقارنة بين التخصص المبكر والعام، مجانية التعليم، والنموذج الفنلندي والسنغافوري.',
    academicModule: 'Unit 3: Schools: Different and Alike • Complex Philosophical Bank (5 Sentences Type C)',
    academicSource: 'New Prospects 3AS — Unit 3: Education in the World (Advanced Synthesis)',
    grammarNotes: 'الروابط المنطقية المركبة: أداة الاستدراك Although، المقابلة المقيدة while، والشرط غير الحقيقي (Conditional Type 2: If + past simple, would + stem).',
    practiceTip: 'وظف هذه التحليلات الاستراتيجية في كتابة مقال البكالوريا لإبراز عمق الطرح وقوة اللغة الإنجليزية الأكاديمية.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u3_s10',
        num: '[S10]',
        en: 'Although every country organizes its education system according to its own history, economy, and culture, the ultimate goal is always the same: to prepare young citizens to think critically, work hard, and contribute positively to the development of their society.',
        nhqra: 'أُولْذُو إِڤْرِي كَانْتْرِي أُورْغَانَايزِيز إِتْس إِيدْيُوكِيشَن سِيسْتِم أَكُورْدِينغ تُو إِتْس أُون هِيسْتُورِي، إِيكُونُومِي، آند كَالْتْشُر، ذِي أُولْتِيمِيت غُول إِز أُولْوِيز ذَا سِيم: تُو پْرِيپِير يَانغ سِيتِيزِينز تُو ثِينْك كْرِيتِيكَالِي، وِيرْك هَارْد، آند كُونْتْرِيبْيُوت پُوزِيتِيڤْلِي تُو ذَا دِيڤِيلُوپْمِينْت أُوڤ ذِير سُوسَايِتِي',
        ar: 'على الرغم من أن كل بلد ينظم نظامه التعليمي وفقاً لتاريخه واقتصاده وثقافته الخاصة، إلا أن الغاية القصوى تظل دائماً واحدة: إعداد المواطنين الشباب للتفكير النقدي، والعمل الجاد، والمساهمة الإيجابية في تنمية مجتمعهم.',
        ipa: '/ɔːlˈðəʊ ˈev.ri ˈkʌn.tri ˈɔː.ɡən.aɪ.zɪz ɪts ˌedʒ.ʊˈkeɪ.ʃən ˈsɪs.təm əˈkɔː.dɪŋ tuː ɪts əʊn ˈhɪs.tər.i iˈkɒn.ə.mi ænd ˈkʌl.tʃər ði ˈʌl.tɪ.mət ɡəʊl ɪz ˈɔːl.weɪz ðə seɪm tuː prɪˈpeər jʌŋ ˈsɪt.ɪ.zənz tuː θɪŋk ˈkrɪt.ɪ.kəl.i wɜːk hɑːd ænd kənˈtrɪb.juːt ˈpɒz.ə.tɪv.li tuː ðə dɪˈvel.əp.mənt əv ðeə səˈsaɪ.ə.ti/',
        context: 'جملة نمط C (تحليلية واستدراكية) — توظيف أداة الاستدراك (Although) والتوازي الثلاثي للأفعال (think critically, work hard, contribute positively).'
      },
      {
        id: 's3as_lit_u3_s11',
        num: '[S11]',
        en: 'When we compare the educational systems of Britain, the United States, and Algeria, we can see that some countries focus on specialization from an early age while others prefer a more general approach, and each strategy has its own advantages and disadvantages.',
        nhqra: 'وِين وِي كُومْپِير ذِي إِيدْيُوكِيشَنَال سِيسْتِمْز أُوڤ بْرِيتِن، ذِي يُونَايْتِد سْتِيتس، آند أَلْجِيرِيَا، وِي كَان سِي ذَات سَام كَانْتْرِيز فُوكَاس أُن سْپِيشَالَايزِيشَن فْرُوم أَن إِيرْلِي إِيدْج وَايْل آَذَرْز پْرِيفِير إِ مُور جِينِرَال أَپْرُوتش، آند إِيتش سْتْرَاتِيجِي هَاز إِتْس أُون أَدْڤَانْتِيجِيز آند دِيسْأَدْڤَانْتِيجِيز',
        ar: 'عندما نقارن بين الأنظمة التعليمية في بريطانيا والولايات المتحدة والجزائر، نلحظ أن بعض الدول تركز على التخصص الدقيق منذ سن مبكرة بينما تفضل دول أخرى نهجاً معرفياً عاماً، ولكل استراتيجية مزاياها وعيوبها الخاصة.',
        ipa: '/wen wiː kəmˈpeər ði ˌedʒ.ʊˈkeɪ.ʃən.əl ˈsɪs.təmz əv ˈbrɪt.ɪn ðə jʊˈnaɪ.tɪd steɪts ænd ælˈdʒɪə.ri.ə wiː kæn siː ðæt sʌm ˈkʌn.triz ˈfəʊ.kəs ɒn ˌspeʃ.əl.aɪˈzeɪ.ʃən frəm ən ˈɜː.li eɪdʒ waɪl ˈʌð.əz prɪˈfɜːr ə mɔː ˈdʒen.ər.əl əˈprəʊtʃ ænd iːtʃ ˈstræt.ə.dʒi hæz ɪts əʊn ədˈvɑːn.tɪ.dʒɪz ænd ˌdɪs.ədˈvɑːn.tɪ.dʒɪz/',
        context: 'جملة نمط C — توظيف أداة المقابلة (while) والموازنة الموضوعية بين استراتيجيتي التخصص والتعليم العام الشامل.'
      },
      {
        id: 's3as_lit_u3_s12',
        num: '[S12]',
        en: 'The right to free, public, and high-quality education is one of the most important achievements of modern societies, because it gives every child — regardless of family income — a real chance to build a better future through knowledge.',
        nhqra: 'ذَا رَايت تُو فْرِي، پَابْلِيك، آند هَاي كْوَالِيتِي إِيدْيُوكِيشَن إِز وَان أُوڤ ذَا مُوسْت إِيمْپُورْتَانْت أَتْشِيڤْمِينْتس أُوڤ مُودِيرْن سُوسَايِتِيز، بِيكُوز إِت غِيڤْز إِڤْرِي تْشَايْلْد — رِيغَارْدْلِيس أُوڤ فَامِيلِي إِنْكَام — إِ رِييَل تْشَانْس تُو بِيلْد إِ بِيتِر فْيُوتْشُر ثْرُو نُولِيدْج',
        ar: 'يُعد الحق في تعليم عمومي مجاني وعالي الجودة أحد أعظم إنجازات المجتمعات الحديثة، لأنه يمنح كل طفل — بصرف النظر عن دخل أسرته — فرصة حقيقية لبناء مستقبل أفضل من خلال المعرفة.',
        ipa: '/ðə raɪt tuː friː ˈpʌb.lɪk ænd haɪ ˈkwɒl.ə.ti ˌedʒ.ʊˈkeɪ.ʃən ɪz wʌn əv ðə məʊst ɪmˈpɔː.tənt əˈtʃiːv.mənts əv ˈmɒd.ən səˈsaɪ.ə.tiz bɪˈkɒz ɪt ɡɪvz ˈev.ri tʃaɪld rɪˈɡɑːd.ləs əv ˈfæm.əl.i ˈɪn.kʌm ə rɪəl tʃɑːns tuː bɪld ə ˈbet.ər ˈfjuː.tʃər θruː ˈnɒl.ɪdʒ/',
        context: 'جملة نمط C — الجملة الاعتراضية (regardless of family income) لترسيخ العدالة الاجتماعية والارتقاء الطبقي بالتعليم.'
      },
      {
        id: 's3as_lit_u3_s27',
        num: '[S27]',
        en: 'If Algerian universities improved the quality of their research and the conditions of their students, fewer young people would feel the need to leave the country in search of better education elsewhere.',
        nhqra: 'إِف أَلْجِيرِيَان يُونِيڤِيرْسِيتِيز إِيمْپْرُوڤْد ذَا كْوَالِيتِي أُوڤ ذِير رِيسِيرْتس آند ذَا كُونْدِيشَنز أُوڤ ذِير سْتْيُودِينْتس، فْيُوِير يَانغ پِيپُول وُود فِيل ذَا نِيد تُو لِيڤ ذَا كَانْتْرِي إِن سِيرْتس أُوڤ بِيتِر إِيدْيُوكِيشَن إِلْسْوِير',
        ar: 'لو طوّرت الجامعات الجزائرية جودة بحوثها العلمية وظروف طلابها، لشعر عدد أقل من الشباب بالحاجة إلى مغادرة الوطن بحثاً عن تعليم أفضل في أماكن أخرى.',
        ipa: '/ɪf ælˈdʒɪə.ri.ən ˌjuː.nɪˈvɜː.sə.tiz ɪmˈpruːvd ðə ˈkwɒl.ə.ti əv ðeə rɪˈsɜːtʃ ænd ðə kənˈdɪʃ.ənz əv ðeə ˈstjuː.dənts ˈfjuː.ər jʌŋ ˈpiː.pəl wʊd fiːl ðə niːd tuː liːv ðə ˈkʌn.tri ɪn sɜːtʃ əv ˈbet.ər ˌedʒ.ʊˈkeɪ.ʃən ˌelsˈweər/',
        context: 'جملة نمط C — الجملة الشرطية التخيلية (Conditional Type 2: If + past simple, would + stem) لمعالجة ظاهرة هجرة الأدمغة الأكاديمية.'
      },
      {
        id: 's3as_lit_u3_s28',
        num: '[S28]',
        en: 'The experience of countries such as Finland, Singapore, and South Korea clearly shows that when governments invest seriously in teacher training, school infrastructure, and modern teaching methods, the results in student achievement can be remarkable.',
        nhqra: 'ذِي إِكْسْپِيرِيِينس أُوڤ كَانْتْرِيز سَاتش أَز فِينْلَانْد، سِينْغَاپُور، آند سَاوْث كُورِيَا كـلِيرْلِي شُوز ذَات وِين غَاڤِرْنْمِينْتس إِنْڤِيسْت سِيرِيَاسْلِي إِن تِيتشِر تْرِينِينغ، سْكُول إِنْفْرَاسْتْرَاكْتْشُر، آند مُودِيرْن تِيتشِينغ مِيثُودْز، ذَا رِيزَالْتس إِن سْتْيُودِينْت أَتْشِيڤْمِينْت كَان بِي رِيمَارْكَابُول',
        ar: 'تُثبت تجربة دول رائدة مثل فنلندا، وسنغافورة، وكوريا الجنوبية بوضوح أنه عندما تستثمر الحكومات بجدية في تدريب الأساتذة، والبنية التحتية للمدارس، وطرائق التدريس الحديثة، تكون النتائج في تحصيل الطلاب مبهرة واستثنائية.',
        ipa: '/ði ɪkˈspɪə.ri.əns əv ˈkʌn.triz sʌtʃ æz ˈfɪn.lənd ˌsɪŋ.əˈpɔːr ænd saʊθ kəˈriː.ə ˈklɪə.li ʃəʊz ðæt wen ˈɡʌv.ən.mənts ɪnˈvest ˈsɪə.ri.əs.li ɪn ˈtiː.tʃər ˈtreɪ.nɪŋ skuːl ˈɪn.frəˌstrʌk.tʃər ænd ˈmɒd.ən ˈtiː.tʃɪŋ ˈmeθ.ədz ðə rɪˈzʌlts ɪn ˈstjuː.dənt əˈtʃiːv.mənt kæn biː rɪˈmɑː.kə.bəl/',
        context: 'جملة نمط C — الاستشهاد بالنماذج التعليمية الدولية الناجحة وبيان ثلاثية النجاح المدرسي: تكوين المعلم، البنية التحتية، والمناهج الحديثة.'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: Sentence Bank (Types D & E) — أسئلة الاستقصاء ومحاور المناظرة التربوية
  // =========================================================================
  {
    id: 's3as_lit_u3_l4_sentence_bank_de',
    name: '04 - Sentence Bank (Types D & E): Inquiry Questions & Educational Debates',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 3: Education in the World',
    icon: '💬',
    description: 'أسئلة الاستقصاء المعرفي (Type D) ومحاور النقاش الصفي الجدلي (Type E) حول المقارنة بين النظامين البريطاني والأمريكي، التخصص المبكر، المنح الدراسية، مجانية الجامعات، تدريس اللغات الأجنبية، الدروس الخصوصية، والتعليم كأقوى سلاح ضد الفقر.',
    academicModule: 'Unit 3: Schools: Different and Alike • Critical Debate Bank (15 Sentences Types D & E)',
    academicSource: 'New Prospects 3AS — Unit 3: Education in the World (Discussion & Debate)',
    grammarNotes: 'صيغ الاستفهام المباشر (Wh- Questions) وأفعال الجدل الفكري المقارن (Discuss, Compare, Explain, Analyze).',
    practiceTip: 'تدرب على تقديم الحجة والدليل المقابل (Counter-argument) لتعزيز مهارات التعبير الشفوي والكتابي للبكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u3_s13',
        num: '[S13]',
        en: 'What is the difference between the British and American education systems?',
        nhqra: 'وَات إِز ذَا دِيفْرِينس بِيتْوِين ذَا بْرِيتِيش آند أَمِيرِيكَان إِيدْيُوكِيشَن سِيسْتِمْز؟',
        ar: 'ما هو الفرق الجوهري بين النظامين التعليميين البريطاني والأمريكي؟',
        ipa: '/wɒt ɪz ðə ˈdɪf.ər.əns bɪˈtwiːn ðə ˈbrɪt.ɪʃ ænd əˈmer.ɪ.kən ˌedʒ.ʊˈkeɪ.ʃən ˈsɪs.təmz/',
        context: 'سؤال نمط D (استقصائي) — المقارنة بين شهادات GCSE / A-Levels البريطانية ونظام High School Diploma الأمريكي.'
      },
      {
        id: 's3as_lit_u3_s14',
        num: '[S14]',
        en: 'At what age does compulsory education start in Algeria?',
        nhqra: 'أَت وَات إِيدْج دَاز كُومْپَالْسُورِي إِيدْيُوكِيشَن سْتَارْت إِن أَلْجِيرِيَا؟',
        ar: 'في أي سن يبدأ التعليم الإلزامي في الجزائر؟',
        ipa: '/æt wɒt eɪdʒ dʌz kəmˈpʌl.sər.i ˌedʒ.ʊˈkeɪ.ʃən stɑːt ɪn ælˈdʒɪə.ri.ə/',
        context: 'سؤال نمط D — استرجاع المعلومة القانونية الدقيقة (سن السادسة من العمر).'
      },
      {
        id: 's3as_lit_u3_s15',
        num: '[S15]',
        en: 'Do you prefer to specialize early or to study general subjects? Why?',
        nhqra: 'دُو يُو پْرِيفِير تُو سْپِيشَالَايز إِيرْلِي أُور تُو سْتَادِي جِينِرَال سَابْجِيكْتس؟ وَاي؟',
        ar: 'هل تفضل التخصص في سن مبكرة أم دراسة مواد معرفية عامة؟ ولماذا؟',
        ipa: '/duː juː prɪˈfɜːr tuː ˈspeʃ.əl.aɪz ˈɜː.li ɔː tuː ˈstʌd.i ˈdʒen.ər.əl ˈsʌb.dʒekts waɪ/',
        context: 'سؤال نمط D — الموازنة الذاتية بين التعمق المبكر في التخصص والتكوين الثقافي الشامل.'
      },
      {
        id: 's3as_lit_u3_s16',
        num: '[S16]',
        en: 'Why are scholarships important for students from developing countries?',
        nhqra: 'وَاي آر سْكُولَارْشِيپْس إِيمْپُورْتَانْت فُور سْتْيُودِينْتس فْرُوم دِيڤِيلُوپِينغ كَانْتْرِيز؟',
        ar: 'لماذا تُعد المنح الدراسية بالغة الأهمية لطلبة الدول النامية؟',
        ipa: '/waɪ ɑː ˈskɒl.ə.ʃɪps ɪmˈpɔː.tənt fɔː ˈstjuː.dənts frəm dɪˈvel.ə.pɪŋ ˈkʌn.triz/',
        context: 'سؤال نمط D — كسر الحواجز المالية واكتساب الخبرات والتقنيات المتقدمة لنقلها للأوطان.'
      },
      {
        id: 's3as_lit_u3_s17',
        num: '[S17]',
        en: 'Should universities be free for everyone? Justify your answer.',
        nhqra: 'شُود يُونِيڤِيرْسِيتِيز بِي فْرِي فُور إِڤْرِيوَان؟ جَاسْتِيفَاي يُور آنْسِر',
        ar: 'هل ينبغي أن تكون الجامعات مجانية للجميع؟ علل إجابتك بحجج مقنعة.',
        ipa: '/ʃʊd ˌjuː.nɪˈvɜː.sə.tiz biː friː fɔːr ˈev.ri.wʌn ˈdʒʌs.tɪ.faɪ jɔːr ˈɑːn.sər/',
        context: 'سؤال نمط D — الجدل الاقتصادي بين العدالة الاجتماعية وتمويل الجامعات وضمان الجودة الأكاديمية.'
      },
      {
        id: 's3as_lit_u3_s18',
        num: '[S18]',
        en: 'Discuss with your classmate whether Algerian students should study more foreign languages.',
        nhqra: 'دِيسْكَاس وِذ يُور كـلَاسْمِيت وِذِر أَلْجِيرِيَان سْتْيُودِينْتس شُود سْتَادِي مُور فُورِين لَانْغْوِيجِيز',
        ar: 'ناقش مع زميلك ما إذا كان ينبغي للطلبة الجزائريين تعلم ودراسة المزيد من اللغات الأجنبية.',
        ipa: '/dɪˈskʌs wɪð jɔː ˈklɑːs.meɪt ˈweð.ər ælˈdʒɪə.ri.ən ˈstjuː.dənts ʃʊd ˈstʌd.i mɔː ˈfɒr.ɪn ˈlæŋ.ɡwɪ.dʒɪz/',
        context: 'محور نقاش نمط E — أهمية التعدد اللغوي (Multilingualism) في البحث العلمي والتنافس في سوق العمل الدولي.'
      },
      {
        id: 's3as_lit_u3_s19',
        num: '[S19]',
        en: 'Compare the French education system with the Algerian one.',
        nhqra: 'كُومْپِير ذَا فْرِينْتش إِيدْيُوكِيشَن سِيسْتِم وِذ ذِي أَلْجِيرِيَان وَان',
        ar: 'قارن بين النظام التعليمي الفرنسي والمنظومة التعليمية الجزائرية.',
        ipa: '/kəmˈpeər ðə frentʃ ˌedʒ.ʊˈkeɪ.ʃən ˈsɪs.təm wɪð ði ælˈdʒɪə.ri.ən wʌn/',
        context: 'محور نقاش نمط E — فحص المشتركات التاريخية والهيكلية في مراحل التعليم وتسميات الشهادات واختلاف المناهج.'
      },
      {
        id: 's3as_lit_u3_s20',
        num: '[S20]',
        en: 'Explain why some students prefer to study in private schools rather than public ones.',
        nhqra: 'إِكْسْپـلِين وَاي سَام سْتْيُودِينْتس پْرِيفِير تُو سْتَادِي إِن پْرَايڤِيت سْكُولز رَاذِر ذَان پَابْلِيك وَانْز',
        ar: 'اشرح الأسباب التي تدفع بعض الطلاب وأولياء أمورهم لتفضيل المدارس الخاصة على العمومية.',
        ipa: '/ɪkˈspleɪn waɪ sʌm ˈstjuː.dənts prɪˈfɜːr tuː ˈstʌd.i ɪn ˈpraɪ.vət skuːlz ˈrɑː.ðər ðæn ˈpʌb.lɪk wʌnz/',
        context: 'محور نقاش نمط E — مناقشة صغر عدد الأفواج، المتابعة الفردية، والوسائل التكنولوجية في مقابل تكاليفها الباهظة.'
      },
      {
        id: 's3as_lit_u3_s29',
        num: '[S29]',
        en: 'Name three countries known for the quality of their education system.',
        nhqra: 'نِيم ثْرِي كَانْتْرِيز نُون فُور ذَا كْوَالِيتِي أُوڤ ذِير إِيدْيُوكِيشَن سِيسْتِم',
        ar: 'اذكر أسماء ثلاث دول تشتهر عالمياً بجودة وكفاءة نظامها التعليمي.',
        ipa: '/neɪm θriː ˈkʌn.triz nəʊn fɔː ðə ˈkwɒl.ə.ti əv ðeə ˌedʒ.ʊˈkeɪ.ʃən ˈsɪs.təm/',
        context: 'سؤال نمط D — استحضار التجارب الرائدة كفنلندا، سنغافورة، كندا، أو اليابان حسب مؤشرات PISA الدولية.'
      },
      {
        id: 's3as_lit_u3_s30',
        num: '[S30]',
        en: 'What are the advantages of studying in a foreign country?',
        nhqra: 'وَات آر ذِي أَدْڤَانْتِيجِيز أُوڤ سْتَادِيِينغ إِن إِ فُورِين كَانْتْرِي؟',
        ar: 'ما هي الإيجابيات والفوائد المكتسبة من مواصلة الدراسة في بلد أجنبي؟',
        ipa: '/wɒt ɑː ði ədˈvɑːn.tɪ.dʒɪz əv ˈstʌd.i.ɪŋ ɪn ə ˈfɒr.ɪn ˈkʌn.tri/',
        context: 'سؤال نمط D — إتقان اللغات الأجنبية، الاعتماد على النفس، الانفتاح الثقافي، وتوسيع الآفاق الوظيفية.'
      },
      {
        id: 's3as_lit_u3_s31',
        num: '[S31]',
        en: 'Why do some families choose to homeschool their children?',
        nhqra: 'وَاي دُو سَام فَامِلِيز تْشُوز تُو هُوم سْكُول ذِير تْشِيلْدْرِين؟',
        ar: 'لماذا تختار بعض العائلات في العالم تعليم أطفالها منزلياً؟',
        ipa: '/waɪ duː sʌm ˈfæm.əl.iz tʃuːz tuː ˈhəʊm.skuːl ðeə ˈtʃɪl.drən/',
        context: 'سؤال نمط D — التعرف على ظاهرة التعليم المنزلي (Homeschooling) وتخصيص وتيرة التعلم والقيم الأسرية.'
      },
      {
        id: 's3as_lit_u3_s32',
        num: '[S32]',
        en: 'Should the BAC exam be replaced by continuous assessment? Why or why not?',
        nhqra: 'شُود ذَا بَاك إِغْزَام بِي رِيپـلِيست بَاي كُونْتِينْيُووَس أَسِيسْمِينْت؟ وَاي أُور وَاي نُوت؟',
        ar: 'هل ينبغي استبدال امتحان البكالوريا بنظام التقييم والمراقبة المستمرة على مدار السنة؟ ولماذا؟',
        ipa: '/ʃʊd ðə bæk ɪɡˈzæm biː rɪˈpleɪst baɪ kənˈtɪn.ju.əs əˈses.mənt waɪ ɔː waɪ nɒt/',
        context: 'سؤال نمط D — قضية رأي بيداغوجية ساخنة بين هيبة الامتحان الوطني الموحد وعدالة المراقبة المستمرة وتقليل التوتر.'
      },
      {
        id: 's3as_lit_u3_s33',
        num: '[S33]',
        en: 'Analyze the impact of private tuition on the Algerian education system.',
        nhqra: 'أَنَالَايز ذِي إِيمْپَاكْت أُوڤ پْرَايڤِيت تْيُويِشَن أُن ذِي أَلْجِيرِيَان إِيدْيُوكِيشَن سِيسْتِم',
        ar: 'حلل أثر وتداعيات الدروس الخصوصية على المنظومة التربوية في الجزائر.',
        ipa: '/ˈæn.əl.aɪz ði ˈɪm.pækt əv ˈpraɪ.vət tʃuːˈɪʃ.ən ɒn ði ælˈdʒɪə.ri.ən ˌedʒ.ʊˈkeɪ.ʃən ˈsɪs.təm/',
        context: 'محور نقاش نمط E — الضغوط المالية على الأولياء وظاهرة الاتكال عليها وتأثيرها على انضباط القسم العادي.'
      },
      {
        id: 's3as_lit_u3_s34',
        num: '[S34]',
        en: 'Discuss whether girls and boys receive equal education opportunities in all countries.',
        nhqra: 'دِيسْكَاس وِذِر غِيرْلز آند بُويز رِيسِيڤ إِيكْوَال إِيدْيُوكِيشَن أُوپُورْتْيُونِيتِيز إِن أُول كَانْتْرِيز',
        ar: 'ناقش ما إذا كانت الفتيات والفتيان ينالون فرصاً تعليمية متكافئة في جميع بلدان العالم.',
        ipa: '/dɪˈskʌs ˈweð.ər ɡɜːlz ænd bɔɪz rɪˈsiːv ˈiː.kwəl ˌedʒ.ʊˈkeɪ.ʃən ˌɒp.əˈtʃuː.nə.tiz ɪn ɔːl ˈkʌn.triz/',
        context: 'محور نقاش نمط E — التحديات التي تواجه تعليم الفتيات في بعض مناطق النزاعات في مقابل تميزهن وتفوقهن في الجزائر.'
      },
      {
        id: 's3as_lit_u3_s35',
        num: '[S35]',
        en: 'Explain why education is considered the most powerful weapon against poverty.',
        nhqra: 'إِكْسْپـلِين وَاي إِيدْيُوكِيشَن إِز كُونْسِيدِرْد ذَا مُوسْت پَاوِيرْفُول وِيپُون أَغِينْسْت پُوڤِيرْتِي',
        ar: 'اشرح لماذا يُعتبر التعليم السلاح الأقوى على الإطلاق في محاربة الفقر والجهل والتخلف.',
        ipa: '/ɪkˈspleɪn waɪ ˌedʒ.ʊˈkeɪ.ʃən ɪz kənˈsɪd.əd ðə məʊst ˈpaʊə.fəl ˈwep.ən əˈɡenst ˈpɒv.ə.ti/',
        context: 'محور نقاش نمط E — استحضار مقولة نيلسون مانديلا الخالدة ودور المعرفة في كسر حلقة الفقر وتوليد الثروة والكرامة.'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: BAC Reading Comprehension — نص مقارنة الأنظمة والجامعات وأسئلة الفهم (Q1)
  // =========================================================================
  {
    id: 's3as_lit_u3_l5_bac_reading_q1',
    name: '05 - BAC Reading Comprehension: Comparing Secondary & University Pathways (Q1)',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 3: Education in the World',
    icon: '📑',
    description: 'نص البكالوريا الرسمي المقارن بين التعليم الثانوي والجامعي في الولايات المتحدة، فرنسا، والجزائر، مع أسئلة الفهم والتحليل الأربعة المقررة وإجاباتها النموذجية.',
    academicModule: 'BAC Examination Reading Comprehension • Part One: Reading & Interpreting (Q1: a, b, c, d)',
    academicSource: 'New Prospects 3AS — Unit 3: Education in the World (Official BAC Exam Text & Model Answers)',
    grammarNotes: 'منهجية القراءة والاستنباط الدقيق لأسئلة الفهم: استخراج مدد الدراسة، المقارنة المالية والمؤسساتية، وصياغة فقرة مقارنة مركزة (8-10 أسطر).',
    practiceTip: 'في السؤال (d)، ابنِ مقارنتك على أوجه الشبه والاختلاف المنظمة مستخدماً أدوات مثل (Unlike, whereas, on the other hand).',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u3_bac_q1a',
        num: '[BAC-Q1.a]',
        en: 'How long does high school last in the United States? According to the text, high school students in the United States usually study four years to earn their diploma.',
        nhqra: 'هَاو لُونغ دَاز هَاي سْكُول لَاسْت إِن ذِي يُونَايْتِد سْتِيتس؟ أَكُورْدِينغ تُو ذَا تِيكْسْت، هَاي سْكُول سْتْيُودِينْتس إِن ذِي يُونَايْتِد سْتِيتس ي Read more usually study four years to earn their diploma',
        ar: 'السؤال (أ): كم تبلغ مدة الدراسة في المرحلة الثانوية في الولايات المتحدة الأمريكية؟ — الجواب النموذجي: وفقاً للنص، يدرس طلاب الثانوية في الولايات المتحدة عادةً لمدة أربع سنوات كاملة للحصول على شهادة التخرج.',
        ipa: '/haʊ lɒŋ dʌz haɪ skuːl lɑːst ɪn ðə jʊˈnaɪ.tɪd steɪts əˈkɔː.dɪŋ tuː ðə tekst haɪ skuːl ˈstjuː.dənts ɪn ðə jʊˈnaɪ.tɪd steɪts ˈjuː.ʒu.ə.li ˈstʌd.i fɔː jɪəz tuː ɜːn ðeə dɪˈpləʊ.mə/',
        context: 'سؤال فهم مباشر من النص (Comprehension Question): استخراج مدة الدراسة الثانوية الأمريكية (four years: 9th to 12th grade).'
      },
      {
        id: 's3as_lit_u3_bac_q1b',
        num: '[BAC-Q1.b]',
        en: 'What is the main difference between American and European universities, according to the text? According to the text, American universities are usually much more expensive, whereas in many European countries like France, university education is almost free.',
        nhqra: 'وَات إِز ذَا مِين دِيفْرِينس بِيتْوِين أَمِيرِيكَان آند يُورُوڤِيَان يُونِيڤِيرْسِيتِيز، أَكُورْدِينغ تُو ذَا تِيكْسْت؟ أَكُورْدِينغ تُو ذَا تِيكْسْت، أَمِيرِيكَان يُونِيڤِيرْسِيتِيز آر ي Read more usually much more expensive, whereas in many European countries like France, university education is almost free',
        ar: 'السؤال (ب): ما هو الفارق الرئيسي بين الجامعات الأمريكية والأوروبية وفقاً للنص؟ — الجواب النموذجي: يوضح النص أن الجامعات الأمريكية باهظة التكاليف وأكثر كلفة بكثير، في حين أن التعليم الجامعي في العديد من البلدان الأوروبية مثل فرنسا مجاني تقريباً.',
        ipa: '/wɒt ɪz ðə meɪn ˈdɪf.ər.əns bɪˈtwiːn əˈmer.ɪ.kən ænd ˌjʊə.rəˈpiː.ən ˌjuː.nɪˈvɜː.sə.tiz əˈkɔː.dɪŋ tuː ðə tekst/',
        context: 'سؤال استخراج المقارنة (Comparative Question): تحديد الفارق المالي الجوهري بين الرسوم الجامعية المرتفعة بأمريكا ومجانيتها بأوروبا.'
      },
      {
        id: 's3as_lit_u3_bac_q1c',
        num: '[BAC-Q1.c]',
        en: "What determines an Algerian student's university path? An Algerian student's future university path is determined by the results obtained in the national Baccalaureate (BAC) exam taken at the end of secondary school.",
        nhqra: 'وَات دِيتِيرْمِينز أَن أَلْجِيرِيَان سْتْيُودِينْتس يُونِيڤِيرْسِيتِي پَاث؟ أَن أَلْجِيرِيَان سْتْيُودِينْتس فْيُوتْشُر يُونِيڤِيرْسِيتِي پَاث إِز دِيتِيرْمِيند بَاي ذَا رِيزَالْتس أُوبْتِينْد إِن ذَا نِيشَنَال بَاكَالُورِيَات (بَاك) إِغْزَام تِيكِن أَت ذِي إِنْد أُوڤ سِيكُونْدَرِي سْكُول',
        ar: 'السؤال (ج): ما الذي يحدد المسار والتخصص الجامعي للطالب الجزائري؟ — الجواب النموذجي: يتحدد المسار الجامعي المستقبلي للطالب الجزائري بناءً على النتائج والمعدل المحصل عليه في امتحان شهادة البكالوريا الوطني الموحد المنظم في نهاية المرحلة الثانوية.',
        ipa: '/wɒt dɪˈtɜː.mɪnz ən ælˈdʒɪə.ri.ən ˈstjuː.dənts ˌjuː.nɪˈvɜː.sə.ti pɑːθ/',
        context: 'سؤال فهم واستنتاج محلي (National Context): دور امتحان البكالوريا الوطني كمعيار وحيد للتوجيه الجامعي في الجزائر.'
      },
      {
        id: 's3as_lit_u3_bac_q1d',
        num: '[BAC-Q1.d]',
        en: 'In a short paragraph (8-10 lines), compare the Algerian BAC exam with the system of another country you know: While the Algerian BAC exam is a decisive nationwide examination determining university placement in one single week, countries like the United States rely on a cumulative GPA over four years along with standardized tests like the SAT, fostering continuous assessment rather than single-exam stress.',
        nhqra: 'إِن إِ شُورْت پَارَاغْرَاف، كُومْپِير ذِي أَلْجِيرِيَان بَاك إِغْزَام وِذ ذَا سِيسْتِم أُوڤ أَنَاذِر كَانْتْرِي: وَايْل ذِي أَلْجِيرِيَان بَاك إِغْزَام إِز إِ دِيسَايْسِيڤ نِيشَن وَايْد إِغْزَامِينِيشَن دِيتِيرْمِينِينغ يُونِيڤِيرْسِيتِي پـلِيسْمِينْت، كَانْتْرِيز لَايْك ذِي يُونَايْتِد سْتِيتس رِلَاي أُن إِ كْيُومْيُولَاتِيڤ جِي پِي إِي آند سْتَانْدَارْدَايزْد تِيستس',
        ar: 'السؤال (د): في فقرة قصيرة (8-10 أسطر)، قارن بين امتحان البكالوريا الجزائري ونظام دولة أخرى تعرفها: — الفقرة النموذجية: في حين يُعتبر امتحان البكالوريا الجزائري محطة وطنية حاسمة وموحدة تُحدد التوجيه الجامعي بناءً على أسبوع واحد، تعتمد دول مثل أمريكا على المعدل التراكمي الموزع على أربع سنوات واختبارات قياسية مقننة، مما يشجع التقييم المستمر ويقلل الضغط النفسي للامتحان الواحد.',
        ipa: '/ɪn ə ʃɔːt ˈpær.ə.ɡrɑːf kəmˈpeər ði ælˈdʒɪə.ri.ən bæk ɪɡˈzæm wɪð ðə ˈsɪs.təm əv əˈnʌð.ər ˈkʌn.tri/',
        context: 'فقرة تحريرية مقارنة من 8-10 أسطر (Text Synthesis & Critical Comparison): توظيف روابط المقابلة والموازنة الموضوعية.'
      }
    ]
  },

  // =========================================================================
  // الدرس 06: BAC Quotes Analysis & Written Production Strategy (Q2 & Q3)
  // =========================================================================
  {
    id: 's3as_lit_u3_l6_bac_quotes_written_q2_q3',
    name: '06 - BAC Quotes Analysis & Written Production Strategy (Q2 & Q3)',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 3: Education in the World',
    icon: '✍️',
    description: 'تفكيك مقولة مالكوم إكس الخالدة حول التعليم كجواز سفر للمستقبل، كتابة مقال إصلاح المنظومة التربوية، وتخطيط مواضيع التعبير الكتابي الحجاجي للبكالوريا (120-150 كلمة): الدراسة بالخارج، مزايا وعيوب البكالوريا، واختيار الجامعة.',
    academicModule: 'BAC Examination Written Production & Quotes Analysis • Part Two: Writing & Argumentation (Q2 & Q3)',
    academicSource: 'New Prospects 3AS — Unit 3: Education in the World (Quotes & Essay Prompts)',
    grammarNotes: 'هندسة المقال الحجاجي والمقارن (Comparison & Contrast Essay): المقدمة بأطروحة واضحة، فقرات العرض المتوازنة بأدلة وأمثلة، والخاتمة بخلاصة ورأي شخصي مدعم.',
    practiceTip: 'اختر موضوعاً واحداً من مواضيع Q3 في الامتحان واكتب مسودتك مع ضبط أدوات الربط وعلامات الترقيم وعدد الكلمات.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u3_bac_q2a',
        num: '[BAC-Q2.a]',
        en: 'Explain the meaning of Malcolm X\'s quote in your own words: "Education is the passport to the future, for tomorrow belongs to those who prepare for it today." Malcolm X metaphorically portrays education as an essential official passport; without knowledge and skills acquired through dedicated learning today, individuals and nations cannot enter the prosperous world of tomorrow.',
        nhqra: 'إِكْسْپـلِين ذَا مِينِينغ أُوڤ مَالْكُولْم إِكْسْز كْوُوت: "إِيدْيُوكِيشَن إِز ذَا پَاسْپُورْت تُو ذَا فْيُوتْشُر، فُور تُومُورُو بِلُونْغز تُو ذُوز هُو پْرِيپِير فُور إِت تُودِي" — مَالْكُولْم إِكْس يُصَوِّر التَّعْلِيمَ مَجَازِيّاً كَجَوَازِ سَفَرٍ حَيَوِيٍّ لَا بُدَّ مِنْهُ لِعُبُورِ أَبْوَابِ الغَدِ المَأْمُول',
        ar: 'السؤال Q2 (أ): اشرح معنى مقولة مالكوم إكس بأسلوبك الخاص: "التعليم هو جواز السفر إلى المستقبل، فالغد ملك لأولئك الذين يستعدون له اليوم" — الشرح النموذجي: يصور مالكوم إكس التعليم مجازياً كجواز سفر رسمي لا غنى عنه؛ فبدون المعارف والمهارات المكتسبة بالتعلم الجاد اليوم، يعجز الأفراد والأمم عن عبور بوابات مستقبل الغد المزدهر.',
        ipa: '/ɪkˈspleɪn ðə ˈmiː.nɪŋ əv ˈmæl.kəm ekses kwəʊt ˌedʒ.ʊˈkeɪ.ʃən ɪz ðə ˈpɑːs.pɔːt tuː ðə ˈfjuː.tʃər/',
        context: 'تحليل المقولة الأدبية والفلسفية (Quote Deconstruction): تفكيك الاستعارة البلاغية (Metaphor of Passport) وربطها بالجهد الاستباقي للتعلم.'
      },
      {
        id: 's3as_lit_u3_bac_q2b',
        num: '[BAC-Q2.b]',
        en: 'Do you agree with Malcolm X\'s idea? Justify your answer: Yes, I fully agree because historical evidence shows that nations that prioritized comprehensive educational investments, such as post-war Japan and modern Singapore, successfully transformed economic scarcity into technological supremacy.',
        nhqra: 'دُو يُو أَغْرِي وِذ مَالْكُولْم إِكْسْز آيْدِيَا؟ جَاسْتِيفَاي يُور آنْسِر: يَس، آي فُولِي أَغْرِي بِيكُوز هِيسْتُورِيكَال إِڤِيدِينس شُوز ذَات نِيشَنز ذَات پْرَايُورِيتَايزْد كُومْپْرِيهِينْسِيڤ إِيدْيُوكِيشَنَال إِنْڤِيسْتْمِينْتس تْرَانْسْفُورْمْد سْكِيرْسِيتِي إِنْتُو تِكْنُولُوجِيكَال سُوڤْرِيمَاسِي',
        ar: 'السؤال Q2 (ب): هل توافق على هذه الفكرة؟ علل إجابتك: — التعليل النموذجي: نعم، أوافق تماماً؛ إذ تُثبت الشواهد التاريخية أن الأمم التي جعلت الاستثمار في التعليم أولويتها القصوى، كاليابان بعد الحرب العالمية وسنغافورة المعاصرة، استطاعت تحويل شح الموارد الطبيعية إلى ريادة تكنولوجية واقتصادية عظمى.',
        ipa: '/duː juː əˈɡriː wɪð ˈmæl.kəm ekses aɪˈdɪə ˈdʒʌs.tɪ.faɪ jɔːr ˈɑːn.sər/',
        context: 'إبداء الموقف الشخصي والتعليل بالأدلة التاريخية الواقعية (Critical Agreement & Concrete Justification).'
      },
      {
        id: 's3as_lit_u3_bac_q2c',
        num: '[BAC-Q2.c]',
        en: 'Write a short essay (10-12 lines) about how the Algerian education system can better prepare students for the future: The Algerian education system can modernize by shifting from rote memorization toward critical thinking, integrating artificial intelligence and digital literacies, updating science laboratories, and fostering multilingual proficiency in scientific research.',
        nhqra: 'رَايت إِ شُورْت إِيسِي أَبَاوْت هَاو ذِي أَلْجِيرِيَان إِيدْيُوكِيشَن سِيسْتِم كَان بِيتِر پْرِيپِير سْتْيُودِينْتس فُور ذَا فْيُوتْشُر: ذِي أَلْجِيرِيَان إِيدْيُوكِيشَن سِيسْتِم كَان مُودِيرْنَايز بَاي شِيفْتِينغ فْرُوم رُوت مِيمُورَايزِيشَن تُووُورْد كْرِيتِيكَال ثِينْكِينغ، آند إِنْتِيغْرِيتِينغ إِي آي',
        ar: 'السؤال Q2 (ج): اكتب مقالاً موجزاً (10-12 سطراً) حول كيفية تطوير المنظومة التربوية الجزائرية لإعداد الطلاب للمستقبل: — المقال النموذجي: يمكن تحديث المنظومة التعليمية الجزائرية من خلال الانتقال من الحفظ الآلي والتلقين إلى التفكير النقدي وحل المشكلات، وإدماج الذكاء الاصطناعي والثقافة الرقمية، وتجهيز المخابر العلمية، وتطوير التمكن اللغوي المتعدد في مجالات البحث العلمي والابتكار.',
        ipa: '/raɪt ə ʃɔːt ˈes.eɪ əˈbaʊt haʊ ði ælˈdʒɪə.ri.ən ˌedʒ.ʊˈkeɪ.ʃən ˈsɪs.təm kæn ˈbet.ər prɪˈpeər ˈstjuː.dənts fɔː ðə ˈfjuː.tʃər/',
        context: 'مقال مقترح للإصلاح التربوي في الجزائر (Educational Reform Vision: 10-12 lines): الانتقال من التلقين إلى المهارات التطبيقية الحديثة.'
      },
      {
        id: 's3as_lit_u3_bac_q3a',
        num: '[BAC-Q3.a]',
        en: 'Written Production Topic A (120-150 words): Why studying abroad can change the life of a young Algerian. An essay highlighting intellectual expansion, experiencing world-class research facilities, learning adaptability, and returning with valuable skills to enrich Algeria\'s socio-economic development.',
        nhqra: 'تُوڤِيك (أ): وَاي سْتَادِيِينغ أَبْرُود كَان تْشِينْج ذَا لَايڤ أُوڤ إِ يَانغ أَلْجِيرِيَان — مَقَالٌ حِجَاجِيٌّ يُبْرِزُ النُّضْجَ الفِكْرِيَّ، وَالتَّمَرُّسَ فِي مَرَاكِزِ البَحْثِ العَالَمِيَّةِ، وَالعَوْدَةَ لِخِدْمَةِ الجَزَائِر',
        ar: 'موضوع التعبير الكتابي (أ): لماذا يمكن للدراسة في الخارج أن تغير حياة الشاب الجزائري — مخطط المقال الحجاجي (120-150 كلمة): يبرز المقال توسيع المدارك الفكرية، واكتساب المرونة الثقافية والاعتماد على النفس، والاحتكاك بمراكز البحث العالمية المتطورة، والعودة بخبرات نوعية للمساهمة في بناء وازدهار الجزائر.',
        ipa: '/waɪ ˈstʌd.i.ɪŋ əˈbrɔːd kæn tʃeɪndʒ ðə laɪf əv ə jʌŋ ælˈdʒɪə.ri.ən/',
        context: 'الموضوع الاختياري الأول للتعبير الكتابي الرسمي (Written Production Topic A): الدراسة بالخارج كفرصة للنمو الذاتي وخدمة الوطن.'
      },
      {
        id: 's3as_lit_u3_bac_q3b',
        num: '[BAC-Q3.b]',
        en: 'Written Production Topic B (120-150 words): The advantages and disadvantages of the BAC exam. A balanced essay exploring its standardized fairness, nationwide meritocracy, and rigorous filter versus psychological pressure, cramming stress, and vulnerability to accidental illness on exam days.',
        nhqra: 'تُوڤِيك (ب): ذِي أَدْڤَانْتِيجِيز آند دِيسْأَدْڤَانْتِيجِيز أُوڤ ذَا بَاك إِغْزَام — مَقَالٌ مُتَوَازِنٌ يَجْمَعُ بَيْنَ عَدَالَةِ المِعْيَارِ الوَطَنِيِّ وَالضُّغُوطِ النَّفْسِيَّةِ لِلِامْتِحَانِ المَصِيرِيّ',
        ar: 'موضوع التعبير الكتابي (ب): إيجابيات وسلبيات امتحان البكالوريا — مخطط المقال المقارن (120-150 كلمة): مقال متوازن يبرز المزايا (العدالة والمساواة وتكافؤ الفرص في معيار وطني موحد يثمن الاستحقاق) في مقابل العيوب (الضغط النفسي الشديد، اختصار جهد سنوات في أسبوع واحد، وخطر التأثر بالمرض أو التوتر الطارئ).',
        ipa: '/ði ədˈvɑːn.tɪ.dʒɪz ænd ˌdɪs.ədˈvɑːn.tɪ.dʒɪz əv ðə bæk ɪɡˈzæm/',
        context: 'الموضوع الاختياري الثاني للتعبير الكتابي الرسمي (Written Production Topic B): مقال الموازنة بين الإيجابيات والسلبيات (Pros & Cons).'
      },
      {
        id: 's3as_lit_u3_bac_q3c',
        num: '[BAC-Q3.c]',
        en: 'Written Production Topic C (120-150 words): How to choose the right university for your future career. An advisory essay addressing personal passion, job market demand, university academic reputation, accreditation, and internship opportunities for a fulfilling professional trajectory.',
        nhqra: 'تُوڤِيك (ج): هَاو تُو تْشُوز ذَا رَايت يُونِيڤِيرْسِيتِي فُور يُور فْيُوتْشُر كَارِير — مَقَالٌ تَوْجِيهِيٌّ يَبْنِي الاخْتِيَارَ عَلَى الشَّغَفِ وَاحْتِيَاجَاتِ سُوقِ العَمَلِ وَالسُّمْعَةِ الأَكَادِيمِيَّة',
        ar: 'موضوع التعبير الكتابي (ج): كيف تختار الجامعة والتخصص المناسب لمسيرتك المهنية المستقبلية — مخطط المقال التوجيهي (120-150 كلمة): يقدم نصائح عملية تبدأ باكتشاف الشغف والقدرات الذاتية، ومطابقتها مع متطلبات سوق العمل المستقبلي، ودراسة السمعة الأكاديمية للجامعة وفرص التدريب الميداني والتربصات التطبيقية.',
        ipa: '/haʊ tuː tʃuːz ðə raɪt ˌjuː.nɪˈvɜː.sə.ti fɔː jɔː ˈfjuː.tʃər kəˈrɪər/',
        context: 'الموضوع الاختياري الثالث للتعبير الكتابي الرسمي (Written Production Topic C): مقال إرشادي توجيهي لاختيار المسار الجامعي والمهني.'
      }
    ]
  }
];
