import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)
 * الكتاب المدرسي المعتمد: «New Prospects» — وزارة التربية الوطنية / الديوان الوطني للمطبوعات المدرسية ONPS
 * الوحدة الثانية: Unit 2 — Ill-Gotten Gains Never Prosper
 * الموضوع المحوري: Theme: Ethics in Business — Fighting Fraud and Corruption (أخلاقيات المعاملات التجارية ومكافحة الفساد والاحتيال)
 * الشعبة: 3AS Lettres (شعبتا الآداب والفلسفة، واللغات الأجنبية)
 * السداسي: السداسي الأول (Term 1 / Semester 1)
 */

export const SECONDARY_3AS_UNIT2_LETTRES_OFFICIAL_DOC = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)',
  educationalLevel: 'السنة الثالثة ثانوي (3AS) — شعبة الآداب والفلسفة واللغات الأجنبية',
  phase: 'الطور الثانوي • شهادة البكالوريا الرسمية',
  officialTextbook: 'New Prospects (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي New Prospects — السداسي الأول (Unit 2: Ill-Gotten Gains Never Prosper — Ethics in Business)',
  unitNumber: 2,
  unitTitleEn: 'Unit 2: Ill-Gotten Gains Never Prosper',
  unitTitleAr: 'الوحدة الثانية: المال الحرام لا يثمر أبداً (أخلاقيات التجارة ومكافحة الاحتيال والفساد)',
  theme: 'Ethics in Business — Fighting Fraud and Corruption',
  stream: '3AS Lettres (شعبتا الآداب والفلسفة، واللغات الأجنبية)',
  term: 'السداسي الأول (Semester 1 / Term 1)',
  totalCards: 55,
  competencies: [
    'استيعاب وضبط مفاهيم أخلاقيات العمل التجاري (Business Ethics) ومكافحة الاحتيال المالي (Fraud) والرشوة (Bribery).',
    'التحسيس بخطورة تزييف السلع والأدوية (Counterfeit Medicines) وتهديدها المباشر لأرواح المواطنين واقتصاد الأمة.',
    'معرفة الأطر القانونية والتشريعية في الجزائر لمكافحة الرشوة في القطاعين العام والخاص وحماية الملكية الفكرية.',
    'إتقان صياغة الجمل المركبة والاستدراكية (Although, When, Not only... but also) والشرطية (Conditional Type 2).',
    'تحليل نصوص امتحانات البكالوريا الرسمية (BAC-style Reading Comprehension) حول جرائم التزييف في القرن الحادي والعشرين.',
    'تفكيك المقولات الفكرية والأخلاقية (مثل المقولة الشهيرة حول الصدق في عالم يسوده الغش) والمحاجة النقدية لدور الفرد.',
    'كتابة مقالات أدبية حجاجية متماسكة (Written Production) تتراوح بين 120 و150 كلمة حول مخاطر التسوق الإلكتروني وتنمية الجزائر.'
  ]
};

export const secondary3ASUnit2LettresLessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: Focus on Vocabulary — المصطلحات العشرة الأساسية في الأخلاقيات ومحاربة الفساد
  // =========================================================================
  {
    id: 's3as_lit_u2_l1_vocabulary_focus',
    name: '01 - Vocabulary Focus: Ethics, Anti-Fraud & Business Integrity',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 2: Ethics in Business',
    icon: '⚖️',
    description: 'المصطلحات العشرة الجوهرية للوحدة الثانية من كتاب New Prospects: أخلاقيات المهنة، الاحتيال، الفساد، الرشوة، النزاهة والصدق، التزييف، عمليات النصب، القانون، الملكية، والعدالة.',
    academicModule: 'Unit 2: Ill-Gotten Gains Never Prosper • Vocabulary Focus (10 Terms & Examples)',
    academicSource: 'New Prospects 3AS — Unit 2: Ethics in Business (Vocabulary Focus)',
    grammarNotes: 'الاشتقاق الاسمي والصفاتي: ethics / ethical, fraud / fraudulent, corrupt / corruption, honest / honesty, justice / justify.',
    practiceTip: 'احفظ المصطلح مع مثاله النموذجي لتوظيفه مباشرة في أسئلة المرادفات والتعريفات في شهادة البكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u2_v01',
        num: '[V01]',
        en: 'Business ethics must guide every company.',
        nhqra: 'بِيزْنِس إِثِيكْس مَاسْت غَايْد إِڤْرِي كَامْپَانِي',
        ar: 'يجب أن توجه أخلاقيات العمل كل شركة ومؤسسة.',
        ipa: '/ˈbɪz.nɪs ˈeθ.ɪks mʌst ɡaɪd ˈev.ri ˈkʌm.pə.ni/',
        context: 'مصطلح: ethics (أخلاقيات) — المبادئ والقيم المعنوية التي تحكم السلوك المهني والتجاري السليم.'
      },
      {
        id: 's3as_lit_u2_v02',
        num: '[V02]',
        en: 'The manager was accused of fraud.',
        nhqra: 'ذَا مَانِيجِر وُوز أَكْيُوزْد أُوڤ فْرُود',
        ar: 'اتُّهِم المدير بارتكاب جريمة احتيال وتزوير مالي.',
        ipa: '/ðə ˈmæn.ɪ.dʒər wɒz əˈkjuːzd əv frɔːd/',
        context: 'مصطلح: fraud (احتيال) — الخداع المتعمد للحصول على مكاسب مالية غير مشروعة أو حرمان الآخرين من حقوقهم.'
      },
      {
        id: 's3as_lit_u2_v03',
        num: '[V03]',
        en: 'Corruption harms the economy of a country.',
        nhqra: 'كُورَاپْشَن هَارْمْز ذِي إِيكُونُومِي أُوڤ إِ كَانْتْرِي',
        ar: 'يضر الفساد باقتصاد البلد واستقراره المالي.',
        ipa: '/kəˈrʌp.ʃən hɑːmz ði iˈkɒn.ə.mi əv ə ˈkʌn.tri/',
        context: 'مصطلح: corruption (فساد) — إساءة استخدام المنصب العام أو السلطة لتحقيق مكاسب ومنافع خاصة.'
      },
      {
        id: 's3as_lit_u2_v04',
        num: '[V04]',
        en: 'Offering a bribe is a serious crime.',
        nhqra: 'أُوفِرِينغ إِ بْرَايْب إِز إِ سِيرِيَاس كْرَايْم',
        ar: 'تقديم الرشوة يُعد جريمة خطيرة يعاقب عليها القانون.',
        ipa: '/ˈɒf.ər.ɪŋ ə braɪb ɪz ə ˈsɪə.ri.əs kraɪm/',
        context: 'مصطلح: bribe (رشوة) — مبلغ مالي أو هدية تُقدَّم لشخص ذي نفوذ لحمله على التصرف بطريقة غير شريفة.'
      },
      {
        id: 's3as_lit_u2_v05',
        num: '[V05]',
        en: 'An honest employee never cheats his company.',
        nhqra: 'أَن أُونِسْت إِيمْپـلُويِي نِيڤِر تْشِيتس هِيز كَامْپَانِي',
        ar: 'الموظف الشريف الصادق لا يغش شركته أبداً.',
        ipa: '/ən ˈɒn.ɪst ɪmˈplɔɪ.iː ˈnev.ər tʃiːts hɪz ˈkʌm.pə.ni/',
        context: 'مصطلح: honest (صادق، شريف ونزيه) — صفة للشخص الذي يتحلى بالأمانة والاستقامة ويرفض الخداع.'
      },
      {
        id: 's3as_lit_u2_v06',
        num: '[V06]',
        en: 'The police seized counterfeit money.',
        nhqra: 'ذَا پُولِيس سِيزْد كَاوْنْتِرْفِيت مَانِي',
        ar: 'صادرت الشرطة أموالاً مزيّفة ومقلدة.',
        ipa: '/ðə pəˈliːs siːzd ˈkaʊn.tə.fɪt ˈmʌn.i/',
        context: 'مصطلح: counterfeit (مزيّف) — سلعة أو نقد صُنع تقليداً للمنتج الأصلي بنية الغش والخداع.'
      },
      {
        id: 's3as_lit_u2_v07',
        num: '[V07]',
        en: 'Many people fell victim to an online scam.',
        nhqra: 'مِينِي پِيپُول فِيل ڤِيكْتِيم تُو أَن أُونْلَايْن سْكَام',
        ar: 'وقع الكثير من الناس ضحية عملية نصب واحتيال عبر الإنترنت.',
        ipa: '/ˈmen.i ˈpiː.pəl fel ˈvɪk.tɪm tuː ən ˈɒn.laɪn skæm/',
        context: 'مصطلح: scam (عملية نصب) — مخطط غير قانوني لخداع الناس وسلب أموالهم وممتلكاتهم.'
      },
      {
        id: 's3as_lit_u2_v08',
        num: '[V08]',
        en: 'Laws must be respected by everyone.',
        nhqra: 'لُوز مَاسْت بِي رِيسْپِيكْتِد بَاي إِڤْرِيوَان',
        ar: 'يجب أن يحترم الجميع القوانين دون استثناء.',
        ipa: '/lɔːz mʌst biː rɪˈspek.tɪd baɪ ˈev.ri.wʌn/',
        context: 'مصطلح: law (قانون) — القواعد والتشريعات الملزمة الصادرة عن السلطة لحماية النظام العام والعدل.'
      },
      {
        id: 's3as_lit_u2_v09',
        num: '[V09]',
        en: 'Stealing property is a crime.',
        nhqra: 'سْتِيلِينغ پْرُوڤِيرْتِي إِز إِ كْرَايْم',
        ar: 'سرقة الممتلكات والملكية الخاصة جريمة يعاقب عليها القانون.',
        ipa: '/ˈstiː.lɪŋ ˈprɒp.ə.ti ɪz ə kraɪm/',
        context: 'مصطلح: property (ملكية، ممتلكات) — الأشياء والأموال والحقوق المادية أو الفكرية المملوكة لشخص أو جهة.'
      },
      {
        id: 's3as_lit_u2_v10',
        num: '[V10]',
        en: 'Justice must be served to all citizens.',
        nhqra: 'جَاسْتِيس مَاسْت بِي سِيرْڤْد تُو أُول سِيتِيزِينز',
        ar: 'يجب إحقاق العدالة لجميع المواطنين دون تمييز.',
        ipa: '/ˈdʒʌs.tɪs mʌst biː sɜːvd tuː ɔːl ˈsɪt.ɪ.zənz/',
        context: 'مصطلح: justice (عدالة) — الإنصاف وتطبيق القوانين بنزاهة وإعطاء كل ذي حق حقه ومعاقبة الجناة.'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: Sentence Bank (Types A & B) — القواعد الأساسية والأثر المؤسساتي والاجتماعي
  // =========================================================================
  {
    id: 's3as_lit_u2_l2_sentence_bank_ab',
    name: '02 - Sentence Bank (Types A & B): Core Principles & Corporate Integrity',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 2: Ethics in Business',
    icon: '📜',
    description: 'جمل التأسيس الأخلاقي البسيطة (Type A) والمركبة (Type B) حول مكافحة الفساد، رفض الرشوة، حماية الثقة بين المواطنين والحكومة، المحاكم المتخصصة، وسرقة الملكية الفكرية وتزييف العلامات التجارية.',
    academicModule: 'Unit 2: Ill-Gotten Gains Never Prosper • Sentence Bank (15 Sentences Types A & B)',
    academicSource: 'New Prospects 3AS — Unit 2: Ethics in Business (Sentence Bank)',
    grammarNotes: 'استعمال صيغ المبني للمجهول (Passive Voice: Money can be counterfeit, Laws must be respected)، وجمل الوصل (Relative Clauses with that/who).',
    practiceTip: 'وظف هذه الجمل التأسيسية كأدلة وحجج مساندة في فقرات العرض أثناء كتابة المقال الحجاجي.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u2_s01',
        num: '[S01]',
        en: 'Corruption is a crime.',
        nhqra: 'كُورَاپْشَن إِز إِ كْرَايْم',
        ar: 'الفساد جريمة.',
        ipa: '/kəˈrʌp.ʃən ɪz ə kraɪm/',
        context: 'جملة نمط A (مباشرة وتأسيسية) — التأكيد القاطع على الطبيعة الإجرامية للفساد.'
      },
      {
        id: 's3as_lit_u2_s02',
        num: '[S02]',
        en: 'He refused a bribe.',
        nhqra: 'هِى رِيفْيُوزْد إِ بْرَايْب',
        ar: 'رفض قبول الرشوة.',
        ipa: '/hiː rɪˈfjuːzd ə braɪb/',
        context: 'جملة نمط A — موقف النزاهة الفردية والامتناع عن أخذ الرشوة.'
      },
      {
        id: 's3as_lit_u2_s03',
        num: '[S03]',
        en: 'She is honest.',
        nhqra: 'شِي إِز أُونِسْت',
        ar: 'هي إنسانة شريفة وصادقة.',
        ipa: '/ʃiː ɪz ˈɒn.ɪst/',
        context: 'جملة نمط A — وصف النزاهة الأخلاقية والتحلي بالصدق.'
      },
      {
        id: 's3as_lit_u2_s04',
        num: '[S04]',
        en: 'Money can be counterfeit.',
        nhqra: 'مَانِي كَان بِي كَاوْنْتِرْفِيت',
        ar: 'يمكن للأموال أن تكون مزيّفة ومقلدة.',
        ipa: '/ˈmʌn.i kæn biː ˈkaʊn.tə.fɪt/',
        context: 'جملة نمط A — توظيف الفعل المساعد (Can be + Adjective) للدلالة على إمكانية تزييف العملة.'
      },
      {
        id: 's3as_lit_u2_s05',
        num: '[S05]',
        en: 'Fraud and corruption damage the trust between citizens and their government.',
        nhqra: 'فْرُود آند كُورَاپْشَن دَامِيدْج ذَا تْرَاسْت بِيتْوِين سِيتِيزِينز آند ذِير غَاڤِرْنْمِينْت',
        ar: 'يُلحق الاحتيال والفساد ضرراً بليغاً بالثقة المتبادلة بين المواطنين وحكومتهم.',
        ipa: '/frɔːd ænd kəˈrʌp.ʃən ˈdæm.ɪdʒ ðə trʌst bɪˈtwiːn ˈsɪt.ɪ.zənz ænd ðeə ˈɡʌv.ən.mənt/',
        context: 'جملة نمط B (مركبة) — الأثر الاجتماعي والسياسي المدمر لتفشي الفساد على الثقة العامة.'
      },
      {
        id: 's3as_lit_u2_s06',
        num: '[S06]',
        en: 'Companies that respect business ethics succeed in the long term.',
        nhqra: 'كَامْپَانِيز ذَات رِيسْپِيكْت بِيزْنِس إِثِيكْس سَاكْسِيد إِن ذَا لُونغ تِيرْم',
        ar: 'الشركات التي تحترم أخلاقيات العمل تنجح وتزدهر على المدى الطويل.',
        ipa: '/ˈkʌm.pə.niz ðæt rɪˈspekt ˈbɪz.nɪs ˈeθ.ɪks səkˈsiːd ɪn ðə lɒŋ tɜːm/',
        context: 'جملة نمط B — جملة الوصل المقيدة (that respect) لبيان أن الأخلاق استثمار استراتيجي رابح.'
      },
      {
        id: 's3as_lit_u2_s07',
        num: '[S07]',
        en: 'Many countries have created special courts to fight corruption.',
        nhqra: 'مِينِي كَانْتْرِيز هَاڤ كْرِيِيتِد سْپِيشَال كُورْتس تُو فَاايت كُورَاپْشَن',
        ar: 'أنشأت بلدان عديدة محاكم وهيئات قضائية متخصصة لمكافحة الفساد.',
        ipa: '/ˈmen.i ˈkʌn.triz hæv kriˈeɪ.tɪd ˈspeʃ.əl kɔːts tuː faɪt kəˈrʌp.ʃən/',
        context: 'جملة نمط B — التدابير المؤسساتية والتشريعية في الحاضر التام (have created) لملاحقة المفسدين.'
      },
      {
        id: 's3as_lit_u2_s08',
        num: '[S08]',
        en: 'Imitating a famous brand is a form of intellectual theft.',
        nhqra: 'إِيمِيتِيتِينغ إِ فِيمَاس بْرَانْد إِز إِ فُورْم أُوڤ إِنْتِيلِكْتْشُوال ثِيفْت',
        ar: 'يُعد تقليد علامة تجارية مشهورة شكلاً من أشكال سرقة الملكية الفكرية.',
        ipa: '/ˈɪm.ɪ.teɪ.tɪŋ ə ˈfeɪ.məs brænd ɪz ə fɔːm əv ˌɪn.təlˈek.tʃu.əl θeft/',
        context: 'جملة نمط B — استعمال المصدر (Gerund: Imitating) كفاعل لتعريف انتهاك حقوق الملكية الفكرية.'
      },
      {
        id: 's3as_lit_u2_s09',
        num: '[S09]',
        en: 'Honest business builds a strong economy and a healthy society.',
        nhqra: 'أُونِسْت بِيزْنِس بِيلْدز إِ سْتْرُونغ إِيكُونُومِي آند إِ هِيلْثِي سُوسَايِتِي',
        ar: 'تبني التجارة النزيهة الشريفة اقتصاداً قوياً ومجتمعاً معافى.',
        ipa: '/ˈɒn.ɪst ˈbɪz.nɪs bɪldz ə strɒŋ iˈkɒn.ə.mi ænd ə ˈhel.θi səˈsaɪ.ə.ti/',
        context: 'جملة نمط B — العلاقة الطردية المتلازمة بين النزاهة الاقتصادية والتماسك المجتمعي.'
      },
      {
        id: 's3as_lit_u2_s21',
        num: '[S21]',
        en: 'He stole money.',
        nhqra: 'هِى سْتُول مَانِي',
        ar: 'سرق المال.',
        ipa: '/hiː stəʊl ˈmʌn.i/',
        context: 'جملة نمط A — صيغة الماضي البسيط من الفعل الشاذ (steal / stole / stolen) لبيان جريمة السرقة.'
      },
      {
        id: 's3as_lit_u2_s22',
        num: '[S22]',
        en: 'The law is strict.',
        nhqra: 'ذَا لُو إِز سْتْرِيكْت',
        ar: 'القانون صارم وحازم.',
        ipa: '/ðə lɔː ɪz strɪkt/',
        context: 'جملة نمط A — وصف صرامة وحزم النصوص التشريعية في ردع المخالفين.'
      },
      {
        id: 's3as_lit_u2_s23',
        num: '[S23]',
        en: 'Justice is blind.',
        nhqra: 'جَاسْتِيس إِز بْلَايْنْد',
        ar: 'العدالة عمياء (لا تحابي أحداً ولا تميّز).',
        ipa: '/ˈdʒʌs.tɪs ɪz blaɪnd/',
        context: 'جملة نمط A — مثل قانوني عالمي يرمز إلى حياد ونزاهة القضاء وتطبيقه على الجميع بمساواة تامة.'
      },
      {
        id: 's3as_lit_u2_s24',
        num: '[S24]',
        en: 'Many famous brands suffer losses because of counterfeit products.',
        nhqra: 'مِينِي فِيمَاس بْرَانْدْز سَافِر لُوسِيز بِيكُوز أُوڤ كَاوْنْتِرْفِيت پْرُودَاكْتس',
        ar: 'تتكبد العديد من العلامات التجارية الشهيرة خسائر فادحة بسبب المنتجات المقلدة والمزيّفة.',
        ipa: '/ˈmen.i ˈfeɪ.məs brændz ˈsʌf.ər ˈlɒs.ɪz bɪˈkɒz əv ˈkaʊn.tə.fɪt ˈprɒd.ʌkts/',
        context: 'جملة نمط B — الأثر الاقتصادي السلبي للتزوير على إيرادات وسمعة الشركات الشرعية.'
      },
      {
        id: 's3as_lit_u2_s25',
        num: '[S25]',
        en: 'Algeria has laws against bribery in both the public and private sectors.',
        nhqra: 'أَلْجِيرِيَا هَاز لُوز أَغِينْسْت بْرَايْبَرِي إِن بُوث ذَا پَابْلِيك آند پْرَايڤِيت سِيكْتُورْز',
        ar: 'تمتلك الجزائر قوانين وتشريعات صارمة تجرّم الرشوة في كلا القطاعين العام والخاص.',
        ipa: '/ælˈdʒɪə.ri.ə hæz lɔːz əˈɡenst ˈbraɪ.bər.i ɪn bəʊθ ðə ˈpʌb.lɪk ænd ˈpraɪ.vət ˈsek.təz/',
        context: 'جملة نمط B — الإطار التشريعي الوطني لمكافحة الفساد في الجزائر (Both ... and).'
      },
      {
        id: 's3as_lit_u2_s26',
        num: '[S26]',
        en: 'Online scams have increased dramatically during the last decade.',
        nhqra: 'أُونْلَايْن سْكَامْز هَاڤ إِنْكْرِيست دْرَامَاتِيكَالِي دْيُورِينغ ذَا لَاسْت دِيكِيد',
        ar: 'تزايدت عمليات النصب والاحتيال الإلكتروني بشكل هائل ومقلق خلال العقد الماضي.',
        ipa: '/ˈɒn.laɪn skæmz hæv ɪnˈkriːst drəˈmæt.ɪ.kəl.i ˈdjʊə.rɪŋ ðə lɑːst ˈdek.eɪd/',
        context: 'جملة نمط B — الحاضر التام مع الظرف (increased dramatically) لوصف التنامي الخطر للجرائم الإلكترونية.'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: Sentence Bank (Type C) — الجمل التحليلية والفلسفية المتقدمة
  // =========================================================================
  {
    id: 's3as_lit_u2_l3_sentence_bank_c',
    name: '03 - Sentence Bank (Type C): Advanced Ethical Reasoning & Long-Term Impacts',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 2: Ethics in Business',
    icon: '💡',
    description: 'الجمل التحليلية والفلسفية المتقدمة (Type C) ذات التراكيب المركبة (Although, When, Not only... but also, If, The story of) لبيان زوال المال الحرام، حتمية كشف الحقيقة، ومسؤولية المواطن الجزائري في محاربة الفساد.',
    academicModule: 'Unit 2: Ill-Gotten Gains Never Prosper • Complex Argumentative Bank (5 Sentences Type C)',
    academicSource: 'New Prospects 3AS — Unit 2: Ethics in Business (Advanced Reasoning)',
    grammarNotes: 'الروابط المنطقية المتقدمة: أداة الاستدراك Although، التركيب التلازمي Not only... but also، الجمل الشرطية من النوع الثاني (Conditional Type 2: If + past simple, would + stem).',
    practiceTip: 'وظف هذه الجمل الاستدراكية في افتتاحية أو خاتمة مقالك الأدبي لإظهار قدرتك على التفكير النقدي المتزن.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u2_s10',
        num: '[S10]',
        en: 'Although some dishonest people may become rich quickly through fraud or bribery, history has shown that ill-gotten gains never truly prosper, because sooner or later the truth comes out and the consequences always follow.',
        nhqra: 'أُولْذُو سَام دِيسْأُونِسْت پِيپُول مِي بِيكَام رِيتش كْوِيكْلِي ثْرُو فْرُود أُور بْرَايْبَرِي، هِيسْتُورِي هَاز شُون ذَات إِيل غُوتِن غِينْز نِيڤِر تْرُولِي پْرُوسْپِر، بِيكُوز سُونِر أُور لِيتِر ذَا تْرُوث كَامْز آوُت آند ذَا كُونْسِيكْوِينْسِيز أُولْوِيز فُولُو',
        ar: 'على الرغم من أن بعض الأشخاص غير النزهاء قد يثرون بسرعة من خلال الاحتيال أو الرشوة، إلا أن التاريخ أثبت أن المكاسب غير المشروعة لا تزدهر حقاً أبداً، لأنه عاجلاً أم آجلاً تظهر الحقيقة وتلحقها العواقب حتماً.',
        ipa: '/ɔːlˈðəʊ sʌm dɪˈsɒn.ɪst ˈpiː.pəl meɪ bɪˈkʌm rɪtʃ ˈkwɪk.li θruː frɔːd ɔː ˈbraɪ.bər.i ˈhɪs.tər.i hæz ʃəʊn ðæt ˌɪl.ɡɒt.ən ɡeɪnz ˈnev.ər ˈtruː.li ˈprɒs.pər bɪˈkɒz ˈsuː.nər ɔː ˈleɪ.tər ðə truːθ kʌmz aʊt ænd ðə ˈkɒn.sɪ.kwən.sɪz ˈɔːl.weɪz ˈfɒl.əʊ/',
        context: 'جملة نمط C (تحليلية واستدراكية) — توظيف (Although) وتأصيل الحكمة المحورية للوحدة: المال الحرام لا يثمر أبداً.'
      },
      {
        id: 's3as_lit_u2_s11',
        num: '[S11]',
        en: 'When companies decide to put short-term profits above ethics and start selling counterfeit products, polluting the environment, or exploiting their workers, they may earn more money for a while, but they lose the trust of their customers forever.',
        nhqra: 'وِين كَامْپَانِيز دِيسَايْد تُو پُوت شُورْت تِيرْم پْرُوفِيتس أَبَاڤ إِثِيكْس آند سْتَارْت سِيلِينغ كَاوْنْتِرْفِيت پْرُودَاكْتس، پُولْيُوتِينغ ذِي إِنْڤَايْرُونْمِينْت، أُور إِكْسْپـلُويْتِينغ ذِير وِيرْكِرْز، ذِي مِي إِيرْن مُور مَانِي فُور إِ وَايْل، بَات ذِي لُوز ذَا تْرَاسْت أُوڤ ذِير كَاسْتُومِرْز فُورِيفِر',
        ar: 'عندما تقرر الشركات تقديم الأرباح قصيرة الأجل على الأخلاق وتبدأ في بيع السلع المزيّفة، أو تلويث البيئة، أو استغلال عمالها، فقد تجني المزيد من الأموال لفترة مؤقتة، لكنها تخسر ثقة زبائنها إلى الأبد.',
        ipa: '/wen ˈkʌm.pə.niz dɪˈsaɪd tuː pʊt ʃɔːt tɜːm ˈprɒf.ɪts əˈbʌv ˈeθ.ɪks ænd stɑːt ˈsel.ɪŋ ˈkaʊn.tə.fɪt ˈprɒd.ʌkts pəˈluː.tɪŋ ði ɪnˈvaɪ.rən.mənt ɔːr ɪkˈsplɔɪ.tɪŋ ðeə ˈwɜː.kəz ðeɪ meɪ ɜːn mɔː ˈmʌn.i fɔːr ə waɪl bʌt ðeɪ luːz ðə trʌst əv ðeə ˈkʌs.tə.məz fəˈrev.ər/',
        context: 'جملة نمط C — توظيف الأسلوب الشرطي الزمني المتوازي (selling, polluting, exploiting) لمقارنة الربح المؤقت بالخسارة الأبدية للثقة.'
      },
      {
        id: 's3as_lit_u2_s12',
        num: '[S12]',
        en: 'Fighting corruption is not only the responsibility of the government and the police; it is also the daily duty of every citizen who refuses to pay bribes, reports suspicious activities, and demands transparency from public institutions.',
        nhqra: 'فَاايتِينغ كُورَاپْشَن إِز نُوت أُونْلِي ذَا رِيسْپُونْسِيبِيلِيتِي أُوڤ ذَا غَاڤِرْنْمِينْت آند ذَا پُولِيس؛ إِت إِز أُولْسُو ذَا دِيلِي دْيُوتِي أُوڤ إِڤْرِي سِيتِيزِين هُو رِيفْيُوزِيز تُو پِي بْرَايْبْز، رِيپُورْتس سَاسْپِيشَاس أَكْتِيفِيتِيز، آند دِيمَانْدز تْرَانْسْپَارِينْسِي فْرُوم پَابْلِيك إِنْسْتِيتْيُوشَنز',
        ar: 'إن مكافحة الفساد ليست مسؤولية الحكومة والشرطة فحسب؛ بل هي أيضاً الواجب اليومي لكل مواطن يرفض دفع الرشاوى، ويُبلغ عن الأنشطة المشبوهة، ويطالب بالشفافية من المؤسسات العمومية.',
        ipa: '/ˈfaɪ.tɪŋ kəˈrʌp.ʃən ɪz nɒt ˈəʊn.li ðə rɪˌspɒn.sɪˈbɪl.ə.ti əv ðə ˈɡʌv.ən.mənt ænd ðə pəˈliːs ɪt ɪz ˈɔːl.səʊ ðə ˈdeɪ.li ˈdjuː.ti əv ˈev.ri ˈsɪt.ɪ.zən huː rɪˈfjuː.zɪz tuː peɪ braɪbz rɪˈpɔːts səˈspɪʃ.əs ækˈtɪv.ə.tiz ænd dɪˈmɑːndz trænˈspær.ən.si frəm ˈpʌb.lɪk ˌɪn.stɪˈtjuː.ʃənz/',
        context: 'جملة نمط C — البناء البلاغي المتلازم (Not only ... but also) لترسيخ مفهوم المواطنة الإيجابية والشفافية المؤسساتية.'
      },
      {
        id: 's3as_lit_u2_s27',
        num: '[S27]',
        en: 'If every young Algerian decided today to build his or her future on honesty, hard work, and respect for the law, our country would quickly become one of the most successful nations in the region.',
        nhqra: 'إِف إِڤْرِي يَانغ أَلْجِيرِيَان دِيسَايْدِد تُودِي تُو بِيلْد هِيز أُور هِير فْيُوتْشُر أُن أُونِسْتِي، هَارْد وِيرْك، آند رِيسْپِيكْت فُور ذَا لُو، آوِر كَانْتْرِي وُود كْوِيكْلِي بِيكَام وَان أُوڤ ذَا مُوسْت سَاكْسِسْفُول نِيشَنز إِن ذَا رِيجِين',
        ar: 'لو قرر كل شاب وشابة جزائرية اليوم بناء مستقبلهم على النزاهة والعمل الجاد واحترام القانون، لأصبح بلدنا سريعاً واحداً من أنجح الأمم في المنطقة.',
        ipa: '/ɪf ˈev.ri jʌŋ ælˈdʒɪə.ri.ən dɪˈsaɪ.dɪd təˈdeɪ tuː bɪld hɪz ɔː hɜː ˈfjuː.tʃər ɒn ˈɒn.ɪ.sti hɑːd wɜːk ænd rɪˈspekt fɔː ðə lɔː ˈaʊə ˈkʌn.tri wʊd ˈkwɪk.li bɪˈkʌm wʌn əv ðə məʊst səkˈses.fəl ˈneɪ.ʃənz ɪn ðə ˈriː.dʒən/',
        context: 'جملة نمط C — الجملة الشرطية التخيلية (Conditional Type 2: If + past simple, would + stem) لاستنهاض الهمم الوطنية.'
      },
      {
        id: 's3as_lit_u2_s28',
        num: '[S28]',
        en: 'The story of a famous person who lost everything because of fraud reminds us that dishonest gains may last for a moment, but their negative consequences can last for a lifetime.',
        nhqra: 'ذَا سْتُورِي أُوڤ إِ فِيمَاس پِيرْسِن هُو لُوسْت إِڤْرِيثِينغ بِيكُوز أُوڤ فْرُود رِيمَايْنْدز أَسْ ذَات دِيسْأُونِسْت غِينْز مِي لَاسْت فُور إِ مُومِينْت، بَات ذِير نِيغَاتِيڤ كُونْسِيكْوِينْسِيز كَان لَاسْت فُور إِ لَايڤْتَايْم',
        ar: 'إن قصة الشخص الشهير الذي فقد كل شيء بسبب الاحتيال تذكرنا بأن المكاسب غير المشروعة قد تدوم للحظة، لكن عواقبها الوخيمة يمكن أن تستمر مدى الحياة.',
        ipa: '/ðə ˈstɔː.ri əv ə ˈfeɪ.məs ˈpɜː.sən huː lɒst ˈev.ri.θɪŋ bɪˈkɒz əv frɔːd rɪˈmaɪndz ʌs ðæt dɪˈsɒn.ɪst ɡeɪnz meɪ lɑːst fɔːr ə ˈməʊ.mənt bʌt ðeə ˈneɡ.ə.tɪv ˈkɒn.sɪ.kwən.sɪz kæn lɑːst fɔːr ə ˈlaɪf.taɪm/',
        context: 'جملة نمط C — أسلوب العبرة والمقابلة البلاغية بين زوال اللذة اللحظية (for a moment) وبقاء الأثر السلبي مدى الحياة (for a lifetime).'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: Sentence Bank (Types D & E) — أسئلة الاستقصاء الأخلاقي ومحاور النقاش الصفي
  // =========================================================================
  {
    id: 's3as_lit_u2_l4_sentence_bank_de',
    name: '04 - Sentence Bank (Types D & E): Inquiry Questions & Ethical Dilemmas Debates',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 2: Ethics in Business',
    icon: '💬',
    description: 'أسئلة الاستقصاء المباشر (Type D) ومحاور النقاش الصفي والتفكير النقدي (Type E) حول الفرق بين النصب والفساد، الرشوة، مكافحة الغش المدرسي، التمييز بين المنتجات الأصلية والمقلدة، ومكافأة المبلّغين عن الفساد.',
    academicModule: 'Unit 2: Ill-Gotten Gains Never Prosper • Inquiry & Critical Discussion (15 Sentences Types D & E)',
    academicSource: 'New Prospects 3AS — Unit 2: Ethics in Business (Discussion & Debate)',
    grammarNotes: 'أسئلة الاستفهام المعرفي (Wh- Questions: What, Why, How) وأفعال التوجيه الجدلي (Discuss, Compare, Explain, Analyze).',
    practiceTip: 'تدرب على صياغة إجابات شفهية وكتابية تقدم حججاً متوازنة مع الاستشهاد بأمثلة واقعية ملموسة.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u2_s13',
        num: '[S13]',
        en: 'What is the difference between fraud and corruption?',
        nhqra: 'وَات إِز ذَا دِيفْرِينس بِيتْوِين فْرُود آند كُورَاپْشَن؟',
        ar: 'ما هو الفرق الدقيق بين الاحتيال والفساد؟',
        ipa: '/wɒt ɪz ðə ˈdɪf.ər.əns bɪˈtwiːn frɔːd ænd kəˈrʌp.ʃən/',
        context: 'سؤال نمط D (استقصائي) — التمييز المفاهيمي بين الاحتيال المالي والخداع وإساءة استعمال السلطة العامة.'
      },
      {
        id: 's3as_lit_u2_s14',
        num: '[S14]',
        en: 'Why is bribery considered a serious crime?',
        nhqra: 'وَاي إِز بْرَايْبَرِي كُونْسِيدِرْد إِ سِيرِيَاس كْرَايْم؟',
        ar: 'لماذا تُعتبر الرشوة جريمة بالغة الخطورة؟',
        ipa: '/waɪ ɪz ˈbraɪ.bər.i kənˈsɪd.əd ə ˈsɪə.ri.əs kraɪm/',
        context: 'سؤال نمط D — تعليل الآثار التخريبية للرشوة على تكافؤ الفرص وسيادة القانون.'
      },
      {
        id: 's3as_lit_u2_s15',
        num: '[S15]',
        en: 'Do you think corruption exists in Algeria? Where?',
        nhqra: 'دُو يُو ثِينْك كُورَاپْشَن إِغْزِيسْتس إِن أَلْجِيرِيَا؟ وِير؟',
        ar: 'هل تعتقد أن الفساد موجود في الجزائر؟ وأين يتجلى؟',
        ipa: '/duː juː θɪŋk kəˈrʌp.ʃən ɪɡˈzɪsts ɪn ælˈdʒɪə.ri.ə weər/',
        context: 'سؤال نمط D — النقاش الواقعي حول مظاهر الفساد البيروقراطي والمالي وكيفية التصدي لها.'
      },
      {
        id: 's3as_lit_u2_s16',
        num: '[S16]',
        en: 'How can companies protect themselves against counterfeiting?',
        nhqra: 'هَاو كَان كَامْپَانِيز پْرُوتِيكْت ذِيمْسِيْلڤْز أَغِينْسْت كَاوْنْتِرْفِيتِينغ؟',
        ar: 'كيف يمكن للشركات حماية نفسها ومنتجاتها ضد التزييف والتقليد؟',
        ipa: '/haʊ kæn ˈkʌm.pə.niz prəˈtekt ðəmˈselvz əˈɡenst ˈkaʊn.tə.fɪ.tɪŋ/',
        context: 'سؤال نمط D — الوسائل التكنولوجية (رموز الاستجابة السريعة، الهولوغرام) والتسجيل القانوني للعلامات.'
      },
      {
        id: 's3as_lit_u2_s17',
        num: '[S17]',
        en: 'What are the qualities of an honest business person?',
        nhqra: 'وَات آر ذَا كْوَالِيتِيز أُوڤ أَن أُونِسْت بِيزْنِس پِيرْسِن؟',
        ar: 'ما هي السمات والصفات التي تميز رجل الأعمال الشريف والنزيه؟',
        ipa: '/wɒt ɑː ðə ˈkwɒl.ə.tiz əv ən ˈɒn.ɪst ˈbɪz.nɪs ˈpɜː.sən/',
        context: 'سؤال نمط D — الخصال القيادية والأخلاقية (الشفافية، الصدق، المسؤولية المجتمعية والبيئية).'
      },
      {
        id: 's3as_lit_u2_s18',
        num: '[S18]',
        en: 'Discuss with your classmate whether money earned dishonestly can ever bring happiness.',
        nhqra: 'دِيسْكَاس وِذ يُور كـلَاسْمِيت وِذِر مَانِي إِيرْنْد دِيسْأُونِسْتْلِي كَان إِڤِر بْرِينغ هَاپِينِيس',
        ar: 'ناقش مع زميلك ما إذا كان المال المكتسب بطرق غير شريفة يمكن أن يجلب السعادة الحقيقية يوماً.',
        ipa: '/dɪˈskʌs wɪð jɔː ˈklɑːs.meɪt ˈweð.ər ˈmʌn.i ɜːnd dɪˈsɒn.ɪst.li kæn ˈev.ər brɪŋ ˈhæp.i.nəs/',
        context: 'محور نقاش نمط E — المقارنة الفلسفية والأخلاقية بين الراحة المادية اللحظية وراحة الضمير والسلام الداخلي.'
      },
      {
        id: 's3as_lit_u2_s19',
        num: '[S19]',
        en: 'Compare the role of ethics in business and in medicine.',
        nhqra: 'كُومْپِير ذَا رُول أُوڤ إِثِيكْس إِن بِيزْنِس آند إِن مِيدِيسِين',
        ar: 'قارن بين دور الأخلاقيات في مجال الأعمال ودورها في مهنة الطب.',
        ipa: '/kəmˈpeər ðə rəʊl əv ˈeθ.ɪks ɪn ˈbɪz.nɪs ænd ɪn ˈmed.sɪn/',
        context: 'محور نقاش نمط E — قسم أبقراط الطبي في حماية الأرواح ومسؤولية الشركات في صيانة صحة المستهلكين.'
      },
      {
        id: 's3as_lit_u2_s20',
        num: '[S20]',
        en: 'Explain why fighting corruption should start at school.',
        nhqra: 'إِكْسْپـلِين وَاي فَاايتِينغ كُورَاپْشَن شُود سْتَارْت أَت سْكُول',
        ar: 'اشرح لماذا ينبغي أن تبدأ مكافحة الفساد من المدرسة والمنظومة التعليمية.',
        ipa: '/ɪkˈspleɪn waɪ ˈfaɪ.tɪŋ kəˈrʌp.ʃən ʃʊd stɑːt æt skuːl/',
        context: 'محور نقاش نمط E — محاربة الغش في الامتحانات وغرس قيم النزاهة والانضباط لدى التلاميذ منذ الصغر.'
      },
      {
        id: 's3as_lit_u2_s29',
        num: '[S29]',
        en: 'Name three types of fraud common in modern society.',
        nhqra: 'نِيم ثْرِي تَايپْس أُوڤ فْرُود كُومُون إِن مُودِيرْن سُوسَايِتِي',
        ar: 'اذكر ثلاثة أنواع من الاحتيال الشائعة في المجتمع المعاصر.',
        ipa: '/neɪm θriː taɪps əv frɔːd ˈkɒm.ən ɪn ˈmɒd.ən səˈsaɪ.ə.ti/',
        context: 'سؤال نمط D — استحضار الاحتيال الضريبي، الاحتيال الإلكتروني والتصيد، وتزييف المنتجات والشهادات.'
      },
      {
        id: 's3as_lit_u2_s30',
        num: '[S30]',
        en: 'Why do some people choose to cheat in business?',
        nhqra: 'وَاي دُو سَام پِيپُول تْشُوز تُو تْشِيت إِن بِيزْنِس؟',
        ar: 'لماذا يختار بعض الناس الغش في المعاملات التجارية؟',
        ipa: '/waɪ duː sʌm ˈpiː.pəl tʃuːz tuː tʃiːt ɪn ˈbɪz.nɪs/',
        context: 'سؤال نمط D — تحليل الدوافع النفسية والاقتصادية كالجشع والرغبة في الثراء السريع وسوء تطبيق القوانين.'
      },
      {
        id: 's3as_lit_u2_s31',
        num: '[S31]',
        en: 'How can a customer recognize a counterfeit product?',
        nhqra: 'هَاو كَان إِ كَاسْتُومِر رِيكُوغْنَايز إِ كَاوْنْتِرْفِيت پْرُودَاكْت؟',
        ar: 'كيف يمكن للمستهلك التمييز والتعرف على السلعة المزيّفة والمقلدة؟',
        ipa: '/haʊ kæn ə ˈkʌs.tə.mər ˈrek.əɡ.naɪz ə ˈkaʊn.tə.fɪt ˈprɒd.ʌkt/',
        context: 'سؤال نمط D — فحص التغليف، الأخطاء الإملائية، الأسعار المنخفضة جداً، والتحقق من الأرقام التسلسلية.'
      },
      {
        id: 's3as_lit_u2_s32',
        num: '[S32]',
        en: 'What would you do if a friend asked you to help him cheat in an exam?',
        nhqra: 'وَات وُود يُو دُو إِف إِ فْرِينْد آسْكْت يُو تُو هِيلْپ هِيم تْشِيت إِن أَن إِغْزَام؟',
        ar: 'ماذا ستفعل لو طلب منك صديق مساعدته على الغش في الامتحان؟',
        ipa: '/wɒt wʊd juː duː ɪf ə frend ɑːskt juː tuː help hɪm tʃiːt ɪn ən ɪɡˈzæm/',
        context: 'سؤال نمط D — معضلة أخلاقية واقعية تختبر الموازنة بين الصداقة والنزاهة الأكاديمية والالتزام بالقانون.'
      },
      {
        id: 's3as_lit_u2_s33',
        num: '[S33]',
        en: 'Analyze the impact of corruption on the development of developing countries.',
        nhqra: 'أَنَالَايز ذِي إِيمْپَاكْت أُوڤ كُورَاپْشَن أُن ذَا دِيڤِيلُوپْمِينْت أُوڤ دِيڤِيلُوپِينغ كَانْتْرِيز',
        ar: 'حلل أثر الفساد على جهود التنمية الاقتصادية والاجتماعية في الدول النامية.',
        ipa: '/ˈæn.əl.aɪz ði ˈɪm.pækt əv kəˈrʌp.ʃən ɒn ðə dɪˈvel.əp.mənt əv dɪˈvel.ə.pɪŋ ˈkʌn.triz/',
        context: 'محور نقاش نمط E — إهدار الموارد العامة، تدهور البنية التحتية، ونفور المستثمرين والشركاء الدوليين.'
      },
      {
        id: 's3as_lit_u2_s34',
        num: '[S34]',
        en: 'Discuss whether companies should reward employees who report unethical behavior.',
        nhqra: 'دِيسْكَاس وِذِر كَامْپَانِيز شُود رِيوُورْد إِيمْپـلُويِيز هُو رِيپُورْت أَن إِثِيكَال بِيهِيڤْيُور',
        ar: 'ناقش ما إذا كان ينبغي للشركات مكافأة وحماية الموظفين الذين يُبلغون عن السلوكيات غير الأخلاقية.',
        ipa: '/dɪˈskʌs ˈweð.ər ˈkʌm.pə.niz ʃʊd rɪˈwɔːd ɪmˈplɔɪ.iːz huː rɪˈpɔːt ʌnˈeθ.ɪ.kəl bɪˈheɪ.vjər/',
        context: 'محور نقاش نمط E — مفهوم التبليغ عن الفساد (Whistleblowing) وحماية المبلغين من الانتقام الوظيفي.'
      },
      {
        id: 's3as_lit_u2_s35',
        num: '[S35]',
        en: 'Explain why "ill-gotten gains never prosper" is a universal truth.',
        nhqra: 'إِكْسْپـلِين وَاي إِيل غُوتِن غِينْز نِيڤِر پْرُوسْپِر إِز إِ ي Read more universal truth',
        ar: 'اشرح لماذا يُعتبر القول "المال الحرام لا يثمر أبداً" حقيقة كونية متفقاً عليها إنسانياً.',
        ipa: '/ɪkˈspleɪn waɪ ˌɪl.ɡɒt.ən ɡeɪnz ˈnev.ər ˈprɒs.pər ɪz ə ˌjuː.nɪˈvɜː.səl truːθ/',
        context: 'محور نقاش نمط E — البعد الفلسفي والأخلاقي الكوني لحتمية زوال المكاسب غير المشروعة وتأنيب الضمير.'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: BAC Reading Comprehension — نص جريمة التزييف في القرن 21 وأسئلة الفهم (Q1)
  // =========================================================================
  {
    id: 's3as_lit_u2_l5_bac_reading_q1',
    name: '05 - BAC Reading Comprehension: Counterfeiting — A Dangerous 21st-Century Crime (Q1)',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 2: Ethics in Business',
    icon: '📑',
    description: 'نص البكالوريا الرسمي حول تزييف البضائع والأدوية المغشوشة ومخاطرها القاتلة (تقديرات منظمة الصحة العالمية لمليون وفاة سنوياً)، مع أسئلة الفهم والتحليل الأربعة المقررة وإجاباتها النموذجية.',
    academicModule: 'BAC Examination Reading Comprehension • Part One: Reading & Interpreting (Q1: a, b, c, d)',
    academicSource: 'New Prospects 3AS — Unit 2: Ethics in Business (Official BAC Exam Text & Model Answers)',
    grammarNotes: 'منهجية الإجابة الدقيقة على أسئلة الفهم (Comprehension Questions) واستخراج المعطيات الإحصائية وحسابات النسب، وصياغة فقرة المقترح والحلول (Recommendations).',
    practiceTip: 'في السؤال (d)، اقترح إجراءات عملية ملموسة يستطيع المواطن الجزائري القيام بها مثل مقاطعة السلع المشبوهة والتبليغ لمصالح حماية المستهلك.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u2_bac_q1a',
        num: '[BAC-Q1.a]',
        en: 'According to the text, what kinds of products can be counterfeited today? According to the text, counterfeiting is no longer limited to fake money; it now includes fake medicines, fake clothes, fake electronic devices, and even fake diplomas.',
        nhqra: 'أَكُورْدِينغ تُو ذَا تِيكْسْت، وَات كَايْنْدز أُوڤ پْرُودَاكْتس كَان بِي كَاوْنْتِرْفِيتِد تُودِي؟ أَكُورْدِينغ تُو ذَا تِيكْسْت، كَاوْنْتِرْفِيتِينغ إِز نُو لُونْغِر لِيمِيتِد تُو فِيك مَانِي؛ إِت نَاو إِنْكـلُودز فِيك مِيدِيسِينز، فِيك كـلُوذز، فِيك إِلِكْتْرُونِيك دِيڤَايسِيز، آند إِيڤِن فِيك دِيپـلُومَاز',
        ar: 'السؤال (أ): وفقاً للنص، ما هي أنواع المنتجات التي يمكن تزييفها وتقليدها اليوم؟ — الجواب النموذجي: وفقاً للنص، لم يعد التزييف مقتصراً على النقود المزيفة؛ بل بات يشمل اليوم الأدوية المغشوشة، الملابس المقلدة، الأجهزة الإلكترونية المزورة، وحتى الشهادات الجامعية المزيفة.',
        ipa: '/əˈkɔː.dɪŋ tuː ðə tekst wɒt kaɪndz əv ˈprɒd.ʌkts kæn biː ˈkaʊn.tə.fɪ.tɪd təˈdeɪ/',
        context: 'سؤال فهم مباشر من النص (Comprehension Question): استخراج قائمة المنتجات المزيفة المذكورة في النص بدقة دون زيادة أو نقصان.'
      },
      {
        id: 's3as_lit_u2_bac_q1b',
        num: '[BAC-Q1.b]',
        en: 'How many people die every year because of fake medicines? The text states that the World Health Organization (WHO) estimates that more than one million people die every year because of fake medicines.',
        nhqra: 'هَاو مِينِي پِيپُول دَاي إِڤْرِي يِير بِيكُوز أُوڤ فِيك مِيدِيسِينز؟ ذَا تِيكْسْت سْتِيتس ذَات ذَا وِيرْلْد هِيلْث أُورْغَانَايزِيشَن إِسْتِيمِيتس ذَات مُور ذَان وَان مِيلْيُون پِيپُول دَاي إِڤْرِي يِير بِيكُوز أُوڤ فِيك مِيدِيسِينز',
        ar: 'السؤال (ب): كم عدد الأشخاص الذين يموتون سنوياً بسبب الأدوية المزيفة والمغشوشة؟ — الجواب النموذجي: يوضح النص أن تقديرات منظمة الصحة العالمية تشير إلى وفاة أكثر من مليون شخص كل عام بسبب الأدوية المزيفة.',
        ipa: '/haʊ ˈmen.i ˈpiː.pəl daɪ ˈev.ri jɪər bɪˈkɒz əv feɪk ˈmed.sɪnz/',
        context: 'سؤال استخراج الإحصائيات (Statistical Data Scanning): تحديد الرقم الدقيق مع ذكر المنظمة المرجعية (منظمة الصحة العالمية WHO).'
      },
      {
        id: 's3as_lit_u2_bac_q1c',
        num: '[BAC-Q1.c]',
        en: 'Why is counterfeiting considered more dangerous than ordinary theft? Counterfeiting is considered more dangerous than ordinary theft because it does not only harm companies and steal revenue, but it directly kills innocent people when applied to medicines and essential goods.',
        nhqra: 'وَاي إِز كَاوْنْتِرْفِيتِينغ كُونْسِيدِرْد مُور دِينْجِرَاس ذَان أُورْدِينَارِي ثِيفْت؟ كَاوْنْتِرْفِيتِينغ إِز كُونْسِيدِرْد مُور دِينْجِرَاس ذَان أُورْدِينَارِي ثِيفْت بِيكُوز إِت دَاز نُوت أُونْلِي هَارْم كَامْپَانِيز آند سْتِيل رِيڤِينْيُو، بَات إِت دَايْرِيكْتْلِي كِيلز إِنُوسِينْت پِيپُول وِين أَاپـلَايْد تُو مِيدِيسِينز آند إِسِينْشَال غُودْز',
        ar: 'السؤال (ج): لماذا يُعتبر التزييف أكثر خطورة من السرقة العادية؟ — الجواب النموذجي: يُعتبر التزييف أكثر خطورة لأنه لا يقتصر على إلحاق الضرر المالي بالشركات وسرقة أرباحها، بل يقتل الأبرياء بشكل مباشر عندما يتعلق الأمر بالأدوية والسلع الأساسية.',
        ipa: '/waɪ ɪz ˈkaʊn.tə.fɪ.tɪŋ kənˈsɪd.əd mɔː ˈdeɪn.dʒər.əs ðæn ˈɔː.dən.ri θeft/',
        context: 'سؤال التعليل والمقارنة (Inference & Reasoning): استنتاج الفارق الجوهري بين السرقة المالية البحتة والجرائم التي تهدد حياة الإنسان.'
      },
      {
        id: 's3as_lit_u2_bac_q1d',
        num: '[BAC-Q1.d]',
        en: 'How Algerian citizens can help fight counterfeiting: Algerian citizens can contribute actively by buying exclusively from licensed pharmacies and authorized retailers, verifying certification labels, reporting suspicious products to consumer protection associations, and raising family awareness about the mortal dangers of fake goods.',
        nhqra: 'هَاو أَلْجِيرِيَان سِيتِيزِينز كَان هِيلْپ فَاايت كَاوْنْتِرْفِيتِينغ: أَلْجِيرِيَان سِيتِيزِينز كَان كُونْتْرِيبْيُوت أَاكْتِيڤْلِي بَاي بَايِينغ إِكْسْكـلُوسِيڤْلِي فْرُوم لَايْسِينْسْت فَارْمَاسِيز آند أُوثُورَايْزْد رِيتِيلِرْز، ڤِيرِيفَايِينغ سِيرْتِيفِيكِيشَن لِيبُولز، رِيپُورْتِينغ سَاسْپِيشَاس پْرُودَاكْتس تُو كُونْسْيُومِر پْرُوتِيكْشَن أَسُوسِيِيشَنز، آند رِيزِينغ فَامِيلِي أَوِيرْنِيس أَبَاوْت ذَا مُورْتَال دِينْجِرْز أُوڤ فِيك غُودْز',
        ar: 'السؤال (د) — فقرة الحلول والمقترحات (8-10 أسطر): كيف يساهم المواطن الجزائري في محاربة التزييف؟ — النموذج: يمكن للمواطن الجزائري المساهمة بفعالية عبر الشراء حصراً من الصيدليات المعتمدة والمتاجر المرخصة، والتحقق من ملصقات الجودة والضمان، والتبليغ عن السلع المشبوهة لجمعيات حماية المستهلك ومصالح الرقابة، ونشر الوعي الأسري بمخاطر السلع المقلدة القاتلة.',
        ipa: '/haʊ ælˈdʒɪə.ri.ən ˈsɪt.ɪ.zənz kæn help faɪt ˈkaʊn.tə.fɪ.tɪŋ/',
        context: 'فقرة إنتاجية مختصرة مدمجة (Short Integrative Paragraph): تقديم حلول عملية قابلة للتطبيق على أرض الواقع الجزائري.'
      }
    ]
  },

  // =========================================================================
  // الدرس 06: BAC Quotes Analysis & Written Production Strategy (Q2 & Q3)
  // =========================================================================
  {
    id: 's3as_lit_u2_l6_bac_quotes_writing',
    name: '06 - BAC Quotes Analysis & Written Production Strategy (Q2 & Q3)',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 2: Ethics in Business',
    icon: '🖋️',
    description: 'تحليل المقولة الأخلاقية الخالدة حول الصدق وتغيير العالم، ومخططات الإنتاج الكتابي الرسمي لمواضيع البكالوريا الأدبية الثلاثة المقررة (مخاطر الشراء عبر الإنترنت، أهمية محاربة الفساد لتنمية الجزائر، وصفات رجل الأعمال الشريف).',
    academicModule: 'BAC Examination Written Production • Part Two: Writing & Rhetoric (Q2: a, b, c & Q3: a, b, c)',
    academicSource: 'New Prospects 3AS — Unit 2: Ethics in Business (Official BAC Essay Topics & Argumentative Blueprints)',
    grammarNotes: 'منهجية تحرير المقال الحجاجي والمقارن (Argumentative & Cause/Effect Essay): صياغة الأطروحة (Thesis Statement)، فقرات التعليل المدعومة بالأمثلة، والخاتمة المانحة لحلول استشرافية.',
    practiceTip: 'اختر موضوعاً واحداً من مواضيع Q3 والتزم بعدد الكلمات المحدد (120-150 كلمة)، مع استعمال أدوات الربط (Furthermore, In contrast, Consequently).',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u2_bac_q2a',
        num: '[BAC-Q2.a]',
        en: 'Explain the meaning of the quote: "We cannot afford to be honest in a world of cheaters, but we can change the world by being honest ourselves." This quote challenges the cynical excuse that widespread dishonesty justifies our own corruption; instead, it argues that genuine social transformation begins with individual moral courage and uncompromising personal integrity.',
        nhqra: 'إِكْسْپـلِين ذَا مِينِينغ أُوڤ ذَا كْوُوت: "وِي كَانُوت أَفُورْد تُو بِي أُونِسْت إِن إِ وِيرْلْد أُوڤ تْشِيتِرْز، بَات وِي كَان تْشِينْج ذَا وِيرْلْد بَاي بِيينغ أُونِسْت آوِرْسِيْلڤْز." ذِيس كْوُوت تْشَالِينْجِيز ذَا سِينِيكَال إِكْسْكْيُوز ذَات وَايْدْسْپْرِيد دِيسْأُونِسْتِي جَاسْتِيفَايز آوِر أُون كُورَاپْشَن؛ إِنْسْتِيد، إِت آرْغْيُوز ذَات جِينْيُوِين سُوشَال تْرَانْسْفُورْمِيشَن بِيغِينز وِذ إِنْدِيڤِيدْجُوال مُورَال كَارِيج آند أَنكُومْپْرُومَايزِينغ پِيرْسُونَال إِنْتِيغْرِيتِي',
        ar: 'السؤال 2 (أ) — شرح معنى المقولة بأسلوبك الخاص: تتحدى هذه المقولة الذريعة الانهزامية القائلة بأن انتشار الغش يبرر لنا الانحراف، وتؤكد في المقابل أن التغيير المجتمعي الحقيقي يبدأ من الشجاعة الأخلاقية للفرد ونزاهته الذاتية الثابتة.',
        ipa: '/ɪkˈspleɪn ðə ˈmiː.nɪŋ əv ðə kwəʊt/',
        context: 'تحليل ونقد المقولات الأخلاقية (Quote Paraphrasing & Interpretation): إعادة صياغة الحكمة الفلسفية بلغة أدبية رصينة.'
      },
      {
        id: 's3as_lit_u2_bac_q2b',
        num: '[BAC-Q2.b]',
        en: 'Do you think one honest person can really change the world? Yes, history proves that a single honest individual can ignite a chain reaction of integrity; when one person refuses a bribe, reports injustice, or leads by example, they inspire others to stand up and create lasting systemic change.',
        nhqra: 'دُو يُو ثِينْك وَان أُونِسْت پِيرْسِن كَان رِيلِي تْشِينْج ذَا وِيرْلْد؟ يِس، هِيسْتُورِي پْرُوڤْز ذَات إِ سِينْغُول أُونِسْت إِنْدِيڤِيدْجُوال كَان إِغْنَاايت إِ تْشِين رِيَاكْشَن أُوڤ إِنْتِيغْرِيتِي؛ وِين وَان پِيرْسِن رِيفْيُوزِيز إِ بْرَايْب، رِيپُورْتس إِنْجَاسْتِيس، أُور لِيدْز بَاي إِغْزَامْپُول، ذِي إِنْسْپَايِر أَاذِرْز تُو سْتَانْد أَاپ آند كْرِيِيت لَاسْتِينغ سِيسْتِيمِيك تْشِينْج',
        ar: 'السؤال 2 (ب) — هل يمكن لشخص نزيه واحد أن يغيّر العالم حقاً؟ علل إجابتك: نعم، يثبت التاريخ أن فرداً شريفاً واحداً يستطيع إشعال تفاعل تسلسلي من النزاهة؛ فعندما يرفض شخص ما الرشوة أو يبلغ عن الظلم أو يقدم قدوة حسنة، فإنه يلهم الآخرين للوقوف بحزم وإحداث تغيير هيكلي دائم.',
        ipa: '/duː juː θɪŋk wʌn ˈɒn.ɪst ˈpɜː.sən kæn ˈrɪə.li tʃeɪndʒ ðə wɜːld/',
        context: 'التعليل والتبرير المنطقي (Justification & Advocacy): بناء حجة إيجابية تؤمن بقوة التأثير الإيجابي للقدوة الفردية.'
      },
      {
        id: 's3as_lit_u2_bac_q2c',
        num: '[BAC-Q2.c]',
        en: 'Write a short essay (10-12 lines) about the importance of ethics in modern business: Business ethics represents the backbone of economic sustainability, ensuring that enterprises thrive on fair competition rather than fraudulent exploitation; companies that uphold ethical values cultivate enduring customer trust, attract honorable talent, and safeguard societal well-being.',
        nhqra: 'رَايت إِ شُورْت إِسِي أَبَاوْت ذِي إِيمْپُورْتَانْس أُوڤ إِثِيكْس إِن مُودِيرْن بِيزْنِس: بِيزْنِس إِثِيكْس رِيپْرِيزِينْتس ذَا بَاكْبُون أُوڤ إِيكُونُومِيك سَاسْتِينَاابِيلِيتِي، إِنْشُورِينغ ذَات إِنْتِرْپْرَايزِيز ثْرَايڤ أُن فِير كُومْپِيتِيشَن رَاذِر ذَان فْرُودْيُولِينْت إِكْسْپـلُويْتِيشَن؛ كَامْپَانِيز ذَات أَاپْهُولْد إِثِيكَال ڤَالْيُوز كَالْتِيڤِيت إِنْدْيُورِينغ كَاسْتُومِر تْرَاسْت، أَتْرَاكْت أُونُورَابُول تَالِينْت، آند سِيفْغَارْد سُوسَايِتَال وِيلْبِيينغ',
        ar: 'السؤال 2 (ج) — مقال أدبي موجز (10-12 سطراً) حول أهمية الأخلاق في التجارة الحديثة: تمثل أخلاقيات الأعمال العمود الفقري للاستدامة الاقتصادية، حيث تضمن ازدهار المؤسسات عبر المنافسة العادلة والشريفة بدلاً من الاحتيال والاستغلال؛ فالشركات التي تتمسك بالقيم الأخلاقية تبني ثقة راسخة مع زبائنها، وتستقطب الكفاءات النزيهة، وتحمي سلامة المجتمع.',
        ipa: '/raɪt ə ʃɔːt ˈes.eɪ əˈbaʊt ði ɪmˈpɔː.təns əv ˈeθ.ɪks ɪn ˈmɒd.ən ˈbɪz.nɪs/',
        context: 'تحرير مقال تحليلي مركب (Short Analytical Essay): التعبير عن مفهوم المسؤولية المجتمعية للشركات (CSR) بلغة أدبية فصيحة.'
      },
      {
        id: 's3as_lit_u2_bac_q3a',
        num: '[BAC-Q3.a]',
        en: 'Topic (a) — The dangers of buying counterfeit products online: Digital commerce has facilitated the proliferation of counterfeit merchandise, exposing online shoppers to severe financial fraud, identity theft through malicious platforms, and catastrophic health hazards when buying counterfeit cosmetics or counterfeit pharmaceuticals that lack quality controls.',
        nhqra: 'تُوپِيك (أ) — ذَا دِينْجِرْز أُوڤ بَايِينغ كَاوْنْتِرْفِيت پْرُودَاكْتس أُونْلَايْن: دِيجِيتَال كُومِيرْس هَاز فَاسِيلِيتِيتِد ذَا پْرُولِيفِيرِيشَن أُوڤ كَاوْنْتِرْفِيت مِيرْتْشَانْدَايز، إِكْسْپُوزِينغ أُونْلَايْن شُوڤِرْز تُو سِيڤِير فَايْنَاشَال فْرُود، آيْدِينْتِيتِي ثِيفْت ثْرُو مَالِيشَاس پـلَاتْفُورْمز، آند كَاتَاسْتْرُوفِيك هِيلْث هَازَارْدز وِين بَايِينغ كَاوْنْتِرْفِيت كُوزْمِيتِيكْس أُور كَاوْنْتِرْفِيت فَارْمَاسْيُوتِيكَالز ذَات لَاك كْوَالِيتِي كُونْتْرُولز',
        ar: 'الموضوع (أ) — مخاطر شراء المنتجات المقلدة عبر الإنترنت (120-150 كلمة): سهلت التجارة الرقمية انتشار السلع المغشوشة، مما يعرض المتسوقين للاحتيال المالي وسرقة الهوية وبيانات البطاقات البنكية، بالإضافة إلى الأخطار الصحية الكارثية عند شراء مستحضرات التجميل أو الأدوية المقلدة الخالية من الرقابة.',
        ipa: '/ðə ˈdeɪn.dʒəz əv ˈbaɪ.ɪŋ ˈkaʊn.tə.fɪt ˈprɒd.ʌkts ˈɒn.laɪn/',
        context: 'مخطط موضوع التعبير الكتابي الأول (BAC Topic A Blueprint): مقال سببي-تحذيري يربط بين التجارة الإلكترونية ومخاطر الغش التجاري.'
      },
      {
        id: 's3as_lit_u2_bac_q3b',
        num: '[BAC-Q3.b]',
        en: 'Topic (b) — Why fighting corruption is essential for the development of Algeria: Eradicating corruption constitutes the indispensable prerequisite for Algeria\'s comprehensive renaissance, as it restores public funds into vital infrastructure and healthcare, attracts productive foreign investments, guarantees meritocracy for Algerian youth, and anchors genuine social justice.',
        nhqra: 'تُوپِيك (ب) — وَاي فَاايتِينغ كُورَاپْشَن إِز إِسِينْشَال فُور ذَا دِيڤِيلُوپْمِينْت أُوڤ أَلْجِيرِيَا: إِيرَادِيكِيتِينغ كُورَاپْشَن كُونْسْتِيتْيُوتس ذِي إِنْدِيسْپِينْسَابُول پْرِيرِيكْوِيزِيت فُور أَلْجِيرِيَاز كُومْپْرِيهِينْسِيڤ رِينِيسَانْس، أَز إِت رِيسْتُورْز پَابْلِيك فَانْدز إِنْتُو ڤَايْتَال إِنْفْرَاسْتْرَاكْتْشُر آند هِيلْثْكِير، أَتْرَاكْتس پْرُودَاكْتِيڤ فُورِين إِنْڤِيسْتْمِينْتس، غَارَانْتِيز مِيرِيتُوكْرَاسِي فُور أَلْجِيرِيَان يَاوث، آند أَنْكُورْز جِينْيُوِين سُوشَال جَاسْتِيس',
        ar: 'الموضوع (ب) — لماذا يُعد القضاء على الفساد ركيزة لا غنى عنها لتنمية الجزائر (120-150 كلمة): يمثل استئصال الفساد شرطاً مسبقاً لا غنى عنه لتحقيق نهضة وطنية شاملة في الجزائر، إذ يسمح بتوجيه المال العام نحو البنية التحتية والمدارس والمستشفيات، وجلب الاستثمارات المنتجة، وترسيخ مبدأ الكفاءة والاستحقاق وتكافؤ الفرص أمام الشباب الجزائري.',
        ipa: '/waɪ ˈfaɪ.tɪŋ kəˈrʌp.ʃən ɪz ɪˈsen.ʃəl fɔː ðə dɪˈvel.əp.mənt əv ælˈdʒɪə.ri.ə/',
        context: 'مخطط موضوع التعبير الكتابي الثاني (BAC Topic B Blueprint): مقال حجاجي وطني يربط الشفافية والنزاهة بازدهار الجزائر المستقبلي.'
      },
      {
        id: 's3as_lit_u2_bac_q3c',
        num: '[BAC-Q3.c]',
        en: 'Topic (c) — The qualities that every honest business person should have: An exemplary business leader must embody unshakeable integrity, total financial transparency, genuine respect for workers\' dignity and environmental standards, and the moral wisdom to recognize that public trust is infinitely more valuable than transient, illicit profit.',
        nhqra: 'تُوپِيك (ج) — ذَا كْوَالِيتِيز ذَات إِڤْرِي أُونِسْت بِيزْنِس پِيرْسِن شُود هَاڤ: أَن إِغْزِيمْپـلَارِي بِيزْنِس لِيدِر مَاسْت إِيمْبُودِي أَنشِيكَابُول إِنْتِيغْرِيتِي، تُوتَال فَايْنَاشَال تْرَانْسْپَارِينْسِي، جِينْيُوِين رِيسْپِيكْت فُور وِيرْكِرْز دِيغْنِيتِي آند إِنْڤَايْرُونْمِينْتَال سْتَانْدَارْدز، آند ذَا مُورَال وِيزْدَمْ تُو رِيكُوغْنَايز ذَات پَابْلِيك تْرَاسْت إِز إِنْفِينِيتْلِي مُور ڤَالْيُوأَبُول ذَان تْرَانْزِيِينْت، إِيلِيسِيت پْرُوفِيت',
        ar: 'الموضوع (ج) — الخصال والسمات التي يجب أن يتحلى بها كل رجل أعمال شريف (120-150 كلمة): يجب على رائد الأعمال المثالي أن يجسد نزاهة لا تتزعزع، وشفافية مالية تامة، واحتراماً حقيقياً لكرامة العمال والمعايير البيئية، وأن يمتلك الحكمة الأخلاقية التي تجعله يدرك أن كسب ثقة الناس واحترامهم أثمن بما لا يقاس من أي ربح عابر غير مشروع.',
        ipa: '/ðə ˈkwɒl.ə.tiz ðæt ˈev.ri ˈɒn.ɪst ˈbɪz.nɪs ˈpɜː.sən ʃʊd hæv/',
        context: 'مخطط موضوع التعبير الكتابي الثالث (BAC Topic C Blueprint): مقال وصفي-أخلاقي يحدد المعايير القيادية للأعمال الشريفة.'
      }
    ]
  }
];
