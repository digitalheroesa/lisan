import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)
 * الكتاب المدرسي المعتمد: «New Prospects» — وزارة التربية الوطنية / الديوان الوطني للمطبوعات المدرسية ONPS
 * الوحدة الأولى: Unit 1 — Ill-Gotten Gains Never Prosper
 * الموضوع المحوري: Theme: Ethics in Business (أخلاقيات العمل والمعاملات التجارية)
 * الشعبة: مشتركة بين جميع الشعب (3AS Science الشعب العلمية & 3AS Lettres الشعب الأدبية)
 * السداسي: السداسي الأول (Term 1 / Semester 1)
 */

export const SECONDARY_3AS_UNIT1_OFFICIAL_DOC = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)',
  educationalLevel: 'السنة الثالثة ثانوي (3AS) — جميع الشعب (علمية وأدبية)',
  phase: 'الطور الثانوي • شهادة البكالوريا الرسمية',
  officialTextbook: 'New Prospects (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي New Prospects — السداسي الأول (Unit 1: Ill-Gotten Gains Never Prosper)',
  unitNumber: 1,
  unitTitleEn: 'Unit 1: Ill-Gotten Gains Never Prosper',
  unitTitleAr: 'الوحدة الأولى: المال الحرام لا يثمر أبداً (أخلاقيات العمل والمعاملات التجارية)',
  theme: 'Ethics in Business',
  stream: 'جميع الشعب (3AS Science العلمية + 3AS Lettres الأدبية)',
  term: 'السداسي الأول (Semester 1 / Term 1)',
  totalCards: 56,
  competencies: [
    'استيعاب وضبط مفاهيم أخلاقيات العمل التجاري (Business Ethics) ومكافحة الفساد والاحتيال المالي.',
    'التعرف على مخاطر تزييف البضائع والأدوية (Counterfeiting) وتأثيرها على صحة المستهلكين واقتصاد الدول.',
    'إبراز دور القوانين والمشرعين الجزائريين في محاربة الفساد ودور المُبلّغين (Whistleblowers) في كشف التجاوزات.',
    'التحكم في أدوات الربط المركبة (Although, When, If, Because, Sooner or Later) لصياغة حجج منطقية متماسكة.',
    'تحليل نصوص امتحانات البكالوريا الرسمية (BAC-style Reading Comprehension) والإجابة المنهجية على أسئلة الفهم.',
    'تفكيك المقولات الفلسفية والأخلاقية (مثل مقولة Potter Stewart) ومقارنة الواجب القانوني بالواجب الأخلاقي.',
    'كتابة فقرات إنشائية حجاجية متقدمة (Written Production) تتراوح بين 120 و150 كلمة حول التنمية والأخلاق في الجزائر.'
  ]
};

export const secondary3ASUnit1Lessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: Focus on Vocabulary — المصطلحات العشرة الأساسية في أخلاقيات الأعمال
  // =========================================================================
  {
    id: 's3as_u1_l1_vocabulary_focus',
    name: '01 - Vocabulary Focus: Core Business Ethics Terminology & Meaning',
    category: 'السداسي الأول • 3AS بكالوريا • Unit 1: Ethics in Business',
    icon: '📖',
    description: 'المصطلحات العشرة الجوهرية للوحدة الأولى من كتاب New Prospects: أخلاقيات المهنة، الاحتيال، الفساد، الرشوة، التزييف، الأمانة، الربح، القانون، الثقة، والسمعة.',
    academicModule: 'Unit 1: Ill-Gotten Gains Never Prosper • Vocabulary Focus (10 Terms & Examples)',
    academicSource: 'New Prospects 3AS — Unit 1: Ethics in Business (Vocabulary Focus)',
    grammarNotes: 'الاشتقاق الاسمي والصفاتي للمصطلحات: ethical / ethics, fraudulent / fraud, corrupt / corruption.',
    practiceTip: 'احفظ المصطلح مع مثاله النموذجي لتوظيفه مباشرة في أسئلة المرادفات والتعريفات في شهادة البكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u1_v01',
        num: '[V01]',
        en: 'Business ethics are essential for a healthy economy.',
        nhqra: 'بِيزْنِس إِثِيكْسْ آر إِسِينْشَل فُور إِ هِيلْثِي إِيكُونُومِي',
        ar: 'أخلاقيات العمل ضرورية لاقتصاد معافى وسليم.',
        ipa: '/ˈbɪz.nɪs ˈeθ.ɪks ɑːr ɪˈsen.ʃəl fɔːr ə ˈhel.θi ɪˈkɒn.ə.mi/',
        context: 'Term: ethics (أخلاقيات) • New Prospects Unit 1 Vocabulary Table'
      },
      {
        id: 's3as_u1_v02',
        num: '[V02]',
        en: 'The company was accused of financial fraud.',
        nhqra: 'ذَا كَامْپَانِي وَاز أَكْيُوزْد أُوڤ فَايْنَاشَل فْرُودْ',
        ar: 'اتُّهِمَت الشركة بارتكاب احتيال وتزوير مالي.',
        ipa: '/ðə ˈkʌm.pə.ni wəz əˈkjuːzd əv faɪˈnæn.ʃəl frɔːd/',
        context: 'Term: fraud (احتيال / نصب مالي) • New Prospects Unit 1 Vocabulary Table'
      },
      {
        id: 's3as_u1_v03',
        num: '[V03]',
        en: 'Corruption slows down the development of countries.',
        nhqra: 'كُورَاپْشَن سْلُوزْ دَاوْن ذَا دِيڤِيلُوپْمِنْت أُوڤ كَانْتْرِيزْ',
        ar: 'الفساد يبطئ ويعرقل تنمية وتطور البلدان.',
        ipa: '/kəˈrʌp.ʃən sləʊz daʊn ðə dɪˈvel.əp.mənt əv ˈkʌn.triz/',
        context: 'Term: corruption (فساد) • New Prospects Unit 1 Vocabulary Table'
      },
      {
        id: 's3as_u1_v04',
        num: '[V04]',
        en: 'He was arrested for accepting a bribe.',
        nhqra: 'هِى وَاز أَرِيسْتِدْ فُور أَكْسِيپْتِينغ إِ بْرَايْبْ',
        ar: 'أُلقي القبض عليه بتهمة قبول رشوة مالية.',
        ipa: '/hiː wəz əˈres.tɪd fɔːr əkˈsep.tɪŋ ə braɪb/',
        context: 'Term: bribe (رشوة) • New Prospects Unit 1 Vocabulary Table'
      },
      {
        id: 's3as_u1_v05',
        num: '[V05]',
        en: 'Counterfeit medicines can kill people.',
        nhqra: 'كَاوْنْتَرْفِيت مِيدِيسِنْز كَان كِيل پِيپِلْ',
        ar: 'الأدوية المزيّفة والمغشوشة يمكن أن تقتل الناس.',
        ipa: '/ˈkaʊn.tə.fɪt ˈmed.sɪnz kæn kɪl ˈpiː.pəl/',
        context: 'Term: counterfeit (مزيّف / مقلّد) • New Prospects Unit 1 Vocabulary Table'
      },
      {
        id: 's3as_u1_v06',
        num: '[V06]',
        en: 'Honesty is the foundation of every successful business.',
        nhqra: 'أُونِسْتِي إِزْ ذَا فَاونْدِيشَن أُوڤ إِيڤْرِي سَاكْسِسْفُول بِيزْنِسْ',
        ar: 'الصدق والأمانة هما حجر الأساس والركيزة لكل تجارة ناجحة.',
        ipa: '/ˈɒn.ə.sti ɪz ðə faʊnˈdeɪ.ʃən əv ˈev.ri səkˈses.fəl ˈbɪz.nɪs/',
        context: 'Term: honesty (صدق، أمانة ونزاهة) • New Prospects Unit 1 Vocabulary Table'
      },
      {
        id: 's3as_u1_v07',
        num: '[V07]',
        en: 'Companies exist to make a profit, but not at any cost.',
        nhqra: 'كَامْپَانِيز إِغْزِيسْت تُو مِيك إِ پْرُوفِيتْ، بَات نُوتْ أَتْ أِينِي كُوسْتْ',
        ar: 'تتواجد الشركات لتحقيق الربح، لكن ليس بأي ثمن كان وبأي وسيلة غير مشروعة.',
        ipa: '/ˈkʌm.pə.niz ɪɡˈzɪst tuː meɪk ə ˈprɒf.ɪt bʌt nɒt æt ˈen.i kɒst/',
        context: 'Term: profit (ربح / مكسب مالي) • New Prospects Unit 1 Vocabulary Table'
      },
      {
        id: 's3as_u1_v08',
        num: '[V08]',
        en: 'Breaking the law leads to serious punishments.',
        nhqra: 'بْرِيكِينغ ذَا لُو لِيدْز تُو سِيرِيُوس پَانِيشْمِنْتْسْ',
        ar: 'مخالفة القانون تؤدي إلى عقوبات قضائية وجنائية صارمة.',
        ipa: '/ˈbreɪ.kɪŋ ðə lɔː liːdz tuː ˈsɪə.ri.əs ˈpʌn.ɪʃ.mənts/',
        context: 'Term: law (قانون / تشريع) • New Prospects Unit 1 Vocabulary Table'
      },
      {
        id: 's3as_u1_v09',
        num: '[V09]',
        en: 'Customers must be able to trust the brands they buy.',
        nhqra: 'كَاسْتُومَرْز مَاسْت بِى إِيبِل تُو تْرَاسْت ذَا بْرَانْدْز ذِي بَايْ',
        ar: 'يجب أن يكون المستهلكون قادرين على الثقة بالعلامات التجارية التي يشترونها.',
        ipa: '/ˈkʌs.tə.məz mʌst biː ˈeɪ.bəl tuː trʌst ðə brændz ðeɪ baɪ/',
        context: 'Term: trust (ثقة) • New Prospects Unit 1 Vocabulary Table'
      },
      {
        id: 's3as_u1_v10',
        num: '[V10]',
        en: 'A good reputation takes years to build and seconds to lose.',
        nhqra: 'إِ غُود رِيپْيُوتِيشَن تِيكْس يِيرْز تُو بِيلْد آند سِيكُونْدز تُو لُوزْ',
        ar: 'السمعة الحسنة تتطلب سنوات لبنائها، وبضع ثوانٍ لفقدانها.',
        ipa: '/ə ɡʊd ˌrep.jəˈteɪ.ʃən teɪks jɪəz tuː bɪld ænd ˈsek.əndz tuː luːz/',
        context: 'Term: reputation (سمعة وصيت تجاري) • New Prospects Unit 1 Vocabulary Table'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: Sentence Bank (Types A & B) — القواعد الأساسية والأثر القانوني والاجتماعي
  // =========================================================================
  {
    id: 's3as_u1_l2_sentence_bank_types_a_b',
    name: '02 - Sentence Bank (Types A & B): Integrity, Counterfeiting & Legal Rules',
    category: 'السداسي الأول • 3AS بكالوريا • Unit 1: Ethics in Business',
    icon: '⚖️',
    description: 'بنك الجمل الوزاري الرسمي (الأنماط A و B): الجمل التأسيسية البسيطة والمركبة حول الجرائم المالية، التزييف، القوانين الجزائرية الصارمة، ودور المبلغين عن الفساد.',
    academicModule: 'Unit 1: Sentence Bank • Type A (Simple Foundation) & Type B (Compound & Applied Rules)',
    academicSource: 'New Prospects 3AS — Unit 1: Ethics in Business (Sentence Bank)',
    grammarNotes: 'دراسة صيغ الجمل البسيطة (Subject + Verb + Object) والجمل المركبة بروابط التنسيق والسبب (because, and, to).',
    practiceTip: 'ركز على الكلمات المفتاحية في كل جملة: crime, bribe, honesty, fake, asset, prison sentences, whistleblowers.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u1_s01',
        num: '[S01]',
        en: 'Fraud is a crime.',
        nhqra: 'فْرُودْ إِزْ إِ كْرَايْمْ',
        ar: 'الاحتيال والتزوير جريمة يعاقب عليها القانون.',
        ipa: '/frɔːd ɪz ə kraɪm/',
        context: '(Type A) Simple Foundation Statement • Unit 1'
      },
      {
        id: 's3as_u1_s02',
        num: '[S02]',
        en: 'He refused a bribe.',
        nhqra: 'هِى رِيفْيُوزْد إِ بْرَايْبْ',
        ar: 'لقد رفض استلام الرشوة.',
        ipa: '/hiː rɪˈfjuːzd ə braɪb/',
        context: '(Type A) Moral Decision in the Past Simple • Unit 1'
      },
      {
        id: 's3as_u1_s03',
        num: '[S03]',
        en: 'She values honesty.',
        nhqra: 'شِي ڤَالْيُوزْ أُونِسْتِي',
        ar: 'إنها تُقدّر النزاهة والصدق تقديراً عالياً.',
        ipa: '/ʃiː ˈvæl.juːz ˈɒn.ə.sti/',
        context: '(Type A) Core Ethical Value in Present Simple • Unit 1'
      },
      {
        id: 's3as_u1_s04',
        num: '[S04]',
        en: 'The product is fake.',
        nhqra: 'ذَا پْرُودَاكْت إِزْ فِيكْ',
        ar: 'هذا المنتج مقلّد ومغشوش.',
        ipa: '/ðə ˈprɒd.ʌkt ɪz feɪk/',
        context: '(Type A) Commercial Description • Unit 1'
      },
      {
        id: 's3as_u1_s21',
        num: '[S21]',
        en: 'He broke the law.',
        nhqra: 'هِى بْرُوك ذَا لُو',
        ar: 'لقد خرق القانون وتعدى على أحكامه.',
        ipa: '/hiː brəʊk ðə lɔː/',
        context: '(Type A) Irregular Past Simple of "break" • Unit 1'
      },
      {
        id: 's3as_u1_s22',
        num: '[S22]',
        en: 'She lost her job.',
        nhqra: 'شِي لُوسْت هِيرْ جُوبْ',
        ar: 'لقد فقدت وظيفتها نتيجة التصرف غير الأخلاقي.',
        ipa: '/ʃiː lɒst hɜːr dʒɒb/',
        context: '(Type A) Consequence of Unethical Conduct • Unit 1'
      },
      {
        id: 's3as_u1_s23',
        num: '[S23]',
        en: 'Trust is rare.',
        nhqra: 'تْرَاسْت إِزْ رِيرْ',
        ar: 'الثقة في عالم الأعمال عملة نادرة وثمينة.',
        ipa: '/trʌst ɪz reər/',
        context: '(Type A) Aphorism on Business Confidence • Unit 1'
      },
      {
        id: 's3as_u1_s05',
        num: '[S05]',
        en: 'Ethics in business means doing the right thing even when no one is watching.',
        nhqra: 'إِثِيكْسْ إِن بِيزْنِس مِينْز دُوئِينغ ذَا رَايْت ثِينغ إِيڤِن وِين نُو وَان إِز وُوتْشِينغ',
        ar: 'أخلاقيات العمل تعني فعل الصواب حتى عندما لا يراقبك أحد.',
        ipa: '/ˈeθ.ɪks ɪn ˈbɪz.nɪs miːnz ˈduː.ɪŋ ðə raɪt θɪŋ ˈiː.vən wen nəʊ wʌn ɪz ˈwɒtʃ.ɪŋ/',
        context: '(Type B) Definitional Compound Sentence on Conscience • Unit 1'
      },
      {
        id: 's3as_u1_s06',
        num: '[S06]',
        en: 'Many companies lose customers because they do not respect ethical rules.',
        nhqra: 'مِينِي كَامْپَانِيز لُوز كَاسْتُومَرْز بِيكُوز ذِي دُو نُوت رِيسْپِيكْت إِثِيكَل رُولْز',
        ar: 'تفقد العديد من الشركات زبائنها لأنها لا تحترم القواعد والمعايير الأخلاقية.',
        ipa: '/ˈmen.i ˈkʌm.pə.niz luːz ˈkʌs.tə.məz bɪˈkɒz ðeɪ duː nɒt rɪˈspekt ˈeθ.ɪ.kəl ruːlz/',
        context: '(Type B) Cause and Effect Relationship (because) • Unit 1'
      },
      {
        id: 's3as_u1_s07',
        num: '[S07]',
        en: 'Counterfeiting harms both companies and consumers at the same time.',
        nhqra: 'كَاوْنْتَرْفِيتِينغ هَارْمْز بُوث كَامْپَانِيز آند كُونْسْيُومَرْز أَت ذَا سِيم تَايْم',
        ar: 'التزييف يلحق الضرر بكل من الشركات والمستهلكين في الوقت نفسه.',
        ipa: '/ˈkaʊn.tə.fɪt.ɪŋ hɑːmz bəʊθ ˈkʌm.pə.niz ænd kənˈsjuː.məz æt ðə seɪm taɪm/',
        context: '(Type B) Correlative Conjunction "both ... and" • Unit 1'
      },
      {
        id: 's3as_u1_s08',
        num: '[S08]',
        en: 'A strong reputation is the most valuable asset of any company.',
        nhqra: 'إِ سْتْرُونغ رِيپْيُوتِيشَن إِز ذَا مُوسْت ڤَالْيُوَبِل أَسِيت أُوڤ أِينِي كَامْپَانِي',
        ar: 'السمعة القوية هي أثمن وأهم أصول أي شركة تجارية.',
        ipa: '/ə strɒŋ ˌrep.jəˈteɪ.ʃən ɪz ðə məʊst ˈvæl.jə.bəl ˈæs.et əv ˈen.i ˈkʌm.pə.ni/',
        context: '(Type B) Superlative Adjective Construction ("the most valuable") • Unit 1'
      },
      {
        id: 's3as_u1_s09',
        num: '[S09]',
        en: 'Algerian laws punish corruption with severe prison sentences.',
        nhqra: 'أَلْجِيرِيَان لُوز پَانِيش كُورَاپْشَن وِيذ سِيڤِير پْرِيزِن سِينْتِنسِز',
        ar: 'تعاقب القوانين الجزائرية جرائم الفساد بعقوبات سجنية مشددة.',
        ipa: '/ælˈdʒɪə.ri.ən lɔːz ˈpʌn.ɪʃ kəˈrʌp.ʃən wɪð sɪˈvɪər ˈprɪz.ən ˌsen.tən.sɪz/',
        context: '(Type B) Algerian Legal Framework on Anti-Corruption • Unit 1'
      },
      {
        id: 's3as_u1_s24',
        num: '[S24]',
        en: 'Banks must follow strict ethical rules to protect their clients.',
        nhqra: 'بَانْكْس مَاسْت فُولُو سْتْرِيكْت إِثِيكَل رُولْز تُو پْرُوتِيكْت ذِير كْلَايَنْتس',
        ar: 'يجب على البنوك اتباع قواعد أخلاقية صارمة لحماية عملائها.',
        ipa: '/bæŋks mʌst ˈfɒl.əʊ strɪkt ˈeθ.ɪ.kəl ruːlz tuː prəˈtekt ðeər ˈklaɪ.ənts/',
        context: '(Type B) Modal of Obligation (must) & Infinitive of Purpose (to protect) • Unit 1'
      },
      {
        id: 's3as_u1_s25',
        num: '[S25]',
        en: 'Buying counterfeit goods supports illegal networks and harms honest workers.',
        nhqra: 'بَايِينغ كَاوْنْتَرْفِيت غُودْز سَاپُورْتس إِلِيغَال نِيتْوِيرْكس آند هَارْمْز أُونِسْت وِيرْكَرْز',
        ar: 'شراء السلع المقلدة يدعم الشبكات غير القانونية ويضر بالعمال النزهاء.',
        ipa: '/ˈbaɪ.ɪŋ ˈkaʊn.tə.fɪt ɡʊdz səˈpɔːts ɪˈliː.ɡəl ˈnet.wɜːks ænd hɑːmz ˈɒn.ɪst ˈwɜː.kəz/',
        context: '(Type B) Gerund Subject ("Buying") & Parallel Predicates • Unit 1'
      },
      {
        id: 's3as_u1_s26',
        num: '[S26]',
        en: 'Whistleblowers play an important role in exposing corporate fraud.',
        nhqra: 'وِيسِـل بْلُوَرْز پْلِي أَن إِمْپُورْتَانت رُول إِن إِكْسْپُوزِينغ كُورْپُورِيت فْرُودْ',
        ar: 'يلعب المبلّغون عن المخالفات دوراً هاماً في فضح الاحتيال داخل الشركات.',
        ipa: '/ˈwɪs.əlˌbləʊ.əz pleɪ ən ɪmˈpɔː.tənt rəʊl ɪn ɪkˈspəʊ.zɪŋ ˈkɔː.pər.ət frɔːd/',
        context: '(Type B) Preposition + Gerund ("in exposing") • Unit 1'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: Sentence Bank (Type C) — الجمل التحليلية المركبة والروابط المنطقية لشهادة البكالوريا
  // =========================================================================
  {
    id: 's3as_u1_l3_sentence_bank_type_c_complex',
    name: '03 - Sentence Bank (Type C): Complex Baccalaureate Reasoning & Connectors',
    category: 'السداسي الأول • 3AS بكالوريا • Unit 1: Ethics in Business',
    icon: '🧩',
    description: 'الجمل التحليلية المتقدمة (Type C): صياغة التناقض (Although)، الشروط والتوقع (If / When)، روابط النتيجة، والتحليل الاقتصادي الرصين المؤهل لعلامة ممتازة في البكالوريا.',
    academicModule: 'Unit 1: Sentence Bank • Type C (Advanced Complex Argumentative Reasoning)',
    academicSource: 'New Prospects 3AS — Unit 1: Ethics in Business (Type C Complex Sentences)',
    grammarNotes: 'الروابط المنطقية المعقدة: Concession (Although), Condition (If + past simple / would), Result (sooner or later), Relative clauses.',
    practiceTip: 'هذه الجمل هي القالب المثالي لبناء فقرات التعبير الكتابي (Written Production) في موضوع مكافحة الفساد.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u1_s10',
        num: '[S10]',
        en: 'Although some dishonest businesspeople may become rich quickly through fraud or bribery, history has repeatedly shown that ill-gotten gains never truly prosper, because sooner or later the truth comes out and the consequences always follow.',
        nhqra: 'أُولْذُو سَام دِيسْأُونِسْت بِيزْنِس‌پِيپِل مِي بِيكَام رِيتْش كْوِيكْلِي ثْرُو فْرُود أُور بْرَايْبَرِي، هِيسْتُورِي هَاز رِيپِيتِدْلِي شُون ذَات إِلْ-غُوتِن غِينْز نِيڤِر تْرُولِي پْرُوسْپِر، بِيكُوز سُونَور أُور لِيتِر ذَا تْرُوث كَامْز آوتْ آند ذَا كُونْسِيكْوِينْسِيز أُولْوِيز فُولُو',
        ar: 'على الرغم من أن بعض رجال الأعمال غير النزهاء قد يثرون بسرعة عن طريق الاحتيال أو الرشوة، إلا أن التاريخ أثبت مراراً وتكراراً أن المكاسب غير المشروعة لا تزدهر أبداً، لأنه عاجلاً أم آجلاً تنكشف الحقيقة وتتبعها العواقب حتماً.',
        ipa: '/ɔːlˈðəʊ sʌm dɪsˈɒn.ɪst ˈbɪz.nɪsˌpiː.pəl meɪ bɪˈkʌm rɪtʃ ˈkwɪk.li θruː frɔːd ɔːr ˈbraɪ.bər.i, ˈhɪs.tər.i hæz rɪˈpiː.tɪd.li ʃəʊn ðæt ˌɪlˈɡɒt.ən ɡeɪnz ˈnev.ər ˈtruː.li ˈprɒs.pər, bɪˈkɒz ˈsuː.nər ɔːr ˈleɪ.tər ðə truːθ kʌmz aʊt ænd ðə ˈkɒn.sɪ.kwən.sɪz ˈɔːl.weɪz ˈfɒl.əʊ/',
        context: '(Type C) Central Proverb Explanation (Although ... because sooner or later) • Unit 1'
      },
      {
        id: 's3as_u1_s11',
        num: '[S11]',
        en: 'When a company decides to ignore ethics in order to make more profit, it may succeed for a short period, but it will eventually lose the trust of its customers, the respect of its partners, and the support of its employees.',
        nhqra: 'وِين إِ كَامْپَانِي دِيسَايْدز تُو إِغْنُور إِثِيكْس إِن أُورْدِر تُو مِيك مُور پْرُوفِيتْ، إِت مِي سَاكْسِيد فُور إِ شُورْت پِيرِيُودْ، بَات إِت وِيل إِيڤِينْتْشُوَلِي لُوز ذَا تْرَاسْت أُوڤ إِتس كَاسْتُومَرْز، ذَا رِيسْپِيكْت أُوڤ إِتس پَارْتْنَرْز، آند ذَا سَاپُورْت أُوڤ إِتس إِمْپْلُويِيزْ',
        ar: 'عندما تقرر شركة تجاهل الأخلاقيات من أجل جني المزيد من الأرباح، فقد تنجح لفترة قصيرة، لكنها ستخسر في نهاية المطاف ثقة عملائها، واحترام شركائها، ودعم موظفيها.',
        ipa: '/wen ə ˈkʌm.pə.ni dɪˈsaɪdz tuː ɪɡˈnɔːr ˈeθ.ɪks ɪn ˈɔː.dər tuː meɪk mɔːr ˈprɒf.ɪt, ɪt meɪ səkˈsiːd fɔːr ə ʃɔːt ˈpɪə.ri.əd, bʌt ɪt wɪl ɪˈven.tʃu.ə.li luːz ðə trʌst əv ɪts ˈkʌs.tə.məz, ðə rɪˈspekt əv ɪts ˈpɑːt.nəz, ænd ðə səˈpɔːt əv ɪts ɪmˈplɔɪ.iːz/',
        context: '(Type C) Temporal Clause (When) + Concession (may ... but will eventually) • Unit 1'
      },
      {
        id: 's3as_u1_s12',
        num: '[S12]',
        en: 'The fight against corruption is not only the responsibility of governments and judges; it is also the moral duty of every citizen who refuses to cheat, refuses to pay bribes, and demands transparency in every public institution.',
        nhqra: 'ذَا فَاايْت أَغِينْسْت كُورَاپْشَن إِز نُوت أُونْلِي ذَا رِيسْپُونْسِيبِيلِيتِي أُوڤ غَاڤِرْنْمِنْتس آند جَادْجِيز؛ إِت إِز أُولْسُو ذَا مُورَال دْيُوتِي أُوڤ إِيڤْرِي سِيتِيزِن هُو رِيفْيُوزِيز تُو تْشِيت، رِيفْيُوزِيز تُو پِي بْرَايْبز، آند دِيمَانْدز تْرَانْسْپَارِنْسِي إِن إِيڤْرِي پَابْلِيك إِنْسْتِيتْيُوشَن',
        ar: 'إن مكافحة الفساد ليست مسؤولية الحكومات والقضاة فحسب؛ بل هي أيضاً واجب أخلاقي على كل مواطن يرفض الغش، ويرفض دفع الرشاوى، ويطالب بالشفافية في كل مؤسسة عامة.',
        ipa: '/ðə faɪt əˈɡenst kəˈrʌp.ʃən ɪz nɒt ˈəʊn.li ðə rɪˌspɒn.sɪˈbɪl.ə.ti əv ˈɡʌv.ən.mənts ænd ˈdʒʌdʒ.ɪz; ɪt ɪz ˈɔːl.səʊ ðə ˈmɒr.əl ˈdjuː.ti əv ˈev.ri ˈsɪt.ɪ.zən huː rɪˈfjuː.zɪz tuː tʃiːt, rɪˈfjuː.zɪz tuː peɪ braɪbz, ænd dɪˈmɑːndz trænˈspær.ən.si ɪn ˈev.ri ˈpʌb.lɪk ˌɪn.stɪˈtjuː.ʃən/',
        context: '(Type C) Correlative Conjunction "not only ... but also" with Relative Clauses • Unit 1'
      },
      {
        id: 's3as_u1_s27',
        num: '[S27]',
        en: 'If every young Algerian decided today to build his or her career on honesty, hard work, and respect for the law, our country would quickly become one of the most attractive places for international investment.',
        nhqra: 'إِف إِيڤْرِي يَانغ أَلْجِيرِيَان دِيسَايْدِد تُودِي تُو بِيلْد هِيز أُور هِير كَارِير أُون أُونِسْتِي، هَارْد وِيرْك، آند رِيسْپِيكْت فُور ذَا لُو، آوَر كَانْتْرِي وُود كْوِيكْلِي بِيكَام وَان أُوڤ ذَا مُوسْت أَتْرَاكْتِيڤ پْلِيسِز فُور إِنْتِرْنَاشَنَال إِنْڤِيسْتْمِنْت',
        ar: 'إذا قرر كل شاب وشابة في الجزائر اليوم بناء مسيرتهم المهنية على الصدق والعمل الجاد واحترام القانون، فسيصبح بلدنا سريعاً واحداً من أكثر الوجهات جاذبية للاستثمار الدولي.',
        ipa: '/ɪf ˈev.ri jʌŋ ælˈdʒɪə.ri.ən dɪˈsaɪ.dɪd təˈdeɪ tuː bɪld hɪz ɔːr hɜː kəˈrɪər ɒn ˈɒn.ɪ.sti, hɑːd wɜːk, ænd rɪˈspekt fɔːr ðə lɔː, ˈaʊər ˈkʌn.tri wʊd ˈkwɪk.li bɪˈkʌm wʌn əv ðə məʊst əˈtræk.tɪv ˈpleɪ.sɪz fɔːr ˌɪn.təˈnæʃ.ən.əl ɪnˈvest.mənt/',
        context: '(Type C) Conditional Type 2 (Hypothetical national vision for Algeria) • Unit 1'
      },
      {
        id: 's3as_u1_s28',
        num: '[S28]',
        en: 'The story of well-known companies that collapsed because of fraud reminds us that ethical shortcuts may bring temporary profit, but they almost always lead to long-term disaster.',
        nhqra: 'ذَا سْتُورِي أُوڤ وِيل-نُون كَامْپَانِيز ذَات كُولَاپْسْت بِيكُوز أُوڤ فْرُودْ رِيمَايْنْدز أَس ذَات إِثِيكَل شُورْتْكَاتس مِي بْرِينغ تِيمْپُورَارِي پْرُوفِيتْ، بَات ذِي أُولْمُوست أُولْوِيز لِيد تُو لُونغ-تِيرْم دِيزَاسْتِر',
        ar: 'تذكرنا قصة الشركات المعروفة التي انهارت بسبب الاحتيال بأن الطرق المختصرة غير الأخلاقية قد تجلب ربحاً مؤقتاً، لكنها تؤدي دائماً تقريباً إلى كارثة طويلة المدى.',
        ipa: '/ðə ˈstɔː.ri əv ˌwelˈnəʊn ˈkʌm.pə.niz ðæt kəˈlæpst bɪˈkɒz əv frɔːd rɪˈmaɪndz ʌs ðæt ˈeθ.ɪ.kəl ˈʃɔːt.kʌts meɪ brɪŋ ˈtem.pər.ər.i ˈprɒf.ɪt, bʌt ðeɪ ˈɔːl.məʊst ˈɔːl.weɪz liːd tuː ˈlɒŋ.tɜːm dɪˈzɑː.stər/',
        context: '(Type C) Complex Noun Clause ("reminds us that...") • Unit 1'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: Sentence Bank (Type D) — أسئلة الفهم والتحليل ودراسة الحالات
  // =========================================================================
  {
    id: 's3as_u1_l4_sentence_bank_type_d_questions',
    name: '04 - Sentence Bank (Type D): Comprehension & Case Study Questions',
    category: 'السداسي الأول • 3AS بكالوريا • Unit 1: Ethics in Business',
    icon: '❓',
    description: 'الأسئلة التحليلية ودراسة الحالات (Type D): التمييز بين القانون والأخلاق، عمالة الأطفال، التقدم الجزائري في مكافحة الفساد، التعرف على السلع المزيفة، والتصرف حيال سرقة المدير.',
    academicModule: 'Unit 1: Sentence Bank • Type D (Analytical Inquiry & Ethical Decision-Making)',
    academicSource: 'New Prospects 3AS — Unit 1: Ethics in Business (Type D Questions)',
    grammarNotes: 'صياغة الأسئلة الاستفهامية المباشرة (Wh- questions) والأسئلة الافتراضية الشرطية (What would you do if...?).',
    practiceTip: 'تدرب على صياغة إجابة نموذجية مختصرة لكل سؤال لاكتساب طلاقة التعبير في امتحانات البكالوريا الشفوية والكتابية.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u1_s13',
        num: '[S13]',
        en: 'What is the difference between ethics and law in business?',
        nhqra: 'وُوت إِز ذَا دِيفْرِينس بِيْتْوِين إِثِيكْس آند لُو إِن بِيزْنِسْ؟',
        ar: 'ما هو الفرق بين الأخلاق والقانون في مجال التجارة والأعمال؟',
        ipa: '/wɒt ɪz ðə ˈdɪf.ər.əns bɪˈtwiːn ˈeθ.ɪks ænd lɔː ɪn ˈbɪz.nɪs/',
        context: '(Type D) Law is legally enforceable; ethics is internal moral conscience • Unit 1'
      },
      {
        id: 's3as_u1_s14',
        num: '[S14]',
        en: 'Why do some companies continue to use child labor even though it is illegal?',
        nhqra: 'وَاي دُو سَام كَامْپَانِيز كُونْتِينْيُو تُو يُوز تْشَايْلْد لِيبُور إِيڤِن ذُو إِت إِز إِلِيغَال؟',
        ar: 'لماذا تواصل بعض الشركات استخدام عمالة الأطفال على الرغم من أنها غير قانونية؟',
        ipa: '/waɪ duː sʌm ˈkʌm.pə.niz kənˈtɪn.juː tuː juːz tʃaɪld ˈleɪ.bər ˈiː.vən ðəʊ ɪt ɪz ɪˈliː.ɡəl/',
        context: '(Type D) Driven by cheap production costs and maximizing unfair profits • Unit 1'
      },
      {
        id: 's3as_u1_s15',
        num: '[S15]',
        en: 'Do you think Algeria has made progress in fighting corruption? Why?',
        nhqra: 'دُو يُو ثِينك أَلْجِيرِيَا هَاز مِيد پْرُوغْرِيس إِن فَاايْتِينغ كُورَاپْشَن؟ وَاي؟',
        ar: 'هل تعتقد أن الجزائر حققت تقدماً في مكافحة الفساد؟ ولماذا؟',
        ipa: '/duː juː θɪŋk ælˈdʒɪə.ri.ə hæz meɪd ˈprəʊ.ɡres ɪn ˈfaɪ.tɪŋ kəˈrʌp.ʃən? waɪ/',
        context: '(Type D) Evaluation of anti-corruption judicial bodies in Algeria • Unit 1'
      },
      {
        id: 's3as_u1_s16',
        num: '[S16]',
        en: 'How can a consumer recognize a counterfeit product?',
        nhqra: 'هَاو كَان إِ كُونْسْيُومِر رِيكُوغْنَايْز إِ كَاوْنْتَرْفِيت پْرُودَاكْتْ؟',
        ar: 'كيف يمكن للمستهلك التعرف على المنتج المقلد والمغشوش؟',
        ipa: '/haʊ kæn ə kənˈsjuː.mər ˈrek.əɡ.naɪz ə ˈkaʊn.tə.fɪt ˈprɒd.ʌkt/',
        context: '(Type D) Through suspicious cheap prices, poor packaging, and missing barcodes • Unit 1'
      },
      {
        id: 's3as_u1_s17',
        num: '[S17]',
        en: 'What would you do if you saw your manager stealing from the company?',
        nhqra: 'وُوت وُود يُو دُو إِف يُو سُو يُور مَانِيجِر سْتِيلِينغ فْرُوم ذَا كَامْپَانِي؟',
        ar: 'ماذا ستفعل إذا رأيت مديرك يسرق من الشركة؟',
        ipa: '/wɒt wʊd juː duː ɪf juː sɔː jɔː ˈmæn.ɪ.dʒər ˈstiː.lɪŋ frɒm ðə ˈkʌm.pə.ni/',
        context: '(Type D) Dilemma of Whistleblowing (Second Conditional: would + infinitive) • Unit 1'
      },
      {
        id: 's3as_u1_s29',
        num: '[S29]',
        en: 'Name three types of fraud common in modern business.',
        nhqra: 'نِيم ثْرِي تَايْپْس أُوڤ فْرُود كُومُون إِن مُودِرْن بِيزْنِسْ',
        ar: 'اذكر ثلاثة أنواع شائعة من الاحتيال في عالم الأعمال المعاصر.',
        ipa: '/neɪm θriː taɪps əv frɔːd ˈkɒm.ən ɪn ˈmɒd.ən ˈbɪz.nɪs/',
        context: '(Type D) Examples: Tax evasion, accounting fraud, and false advertising • Unit 1'
      },
      {
        id: 's3as_u1_s30',
        num: '[S30]',
        en: 'Why do some governments tolerate corruption?',
        nhqra: 'وَاي دُو سَام غَاڤِرْنْمِنْتس تُولِيرِيت كُورَاپْشَن؟',
        ar: 'لماذا تتسامح بعض الحكومات مع الفساد؟',
        ipa: '/waɪ duː sʌm ˈɡʌv.ən.mənts ˈtɒl.ər.eɪt kəˈrʌp.ʃən/',
        context: '(Type D) Analysis of weak institutions and conflicts of interest • Unit 1'
      },
      {
        id: 's3as_u1_s31',
        num: '[S31]',
        en: 'How do ethical companies attract better employees?',
        nhqra: 'هَاو دُو إِثِيكَل كَامْپَانِيز أَتْرَاكْت بِيْتِر إِمْپْلُويِيز؟',
        ar: 'كيف تجذب الشركات ذات المعايير الأخلاقية موظفين أفضل وأكفأ؟',
        ipa: '/haʊ duː ˈeθ.ɪ.kəl ˈkʌm.pə.niz əˈtrækt ˈbet.ər ɪmˈplɔɪ.iːz/',
        context: '(Type D) Fair treatment, safe environment, and corporate pride attract top talents • Unit 1'
      },
      {
        id: 's3as_u1_s32',
        num: '[S32]',
        en: 'Should companies be allowed to spy on their employees to prevent theft?',
        nhqra: 'شُود كَامْپَانِيز بِى أَلَاود تُو سْپَاي أُون ذِير إِمْپْلُويِيز تُو پْرِيڤِينت ثِيفْت؟',
        ar: 'هل ينبغي السماح للشركات بالتجسس على موظفيها لمنع السرقة؟',
        ipa: '/ʃʊd ˈkʌm.pə.niz biː əˈlaʊd tuː spaɪ ɒn ðeər ɪmˈplɔɪ.iːz tuː prɪˈvent θeft/',
        context: '(Type D) Ethical Balance between Privacy Rights and Company Property Security • Unit 1'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: Sentence Bank (Type E) — مواضيع النقاش والمناظرة والتحليل الاقتصادي
  // =========================================================================
  {
    id: 's3as_u1_l5_sentence_bank_type_e_debate',
    name: '05 - Sentence Bank (Type E): Advanced Debate & Socio-Economic Analysis',
    category: 'السداسي الأول • 3AS بكالوريا • Unit 1: Ethics in Business',
    icon: '🗣️',
    description: 'مواضيع المناظرة والنقاش المعمق (Type E): هل يجلب المال غير المشروع السعادة؟ مقارنة أخلاقيات التجارة بأخلاقيات الطب، التربية المدرسية، والتداعيات الاقتصادية للفساد على الدول النامية.',
    academicModule: 'Unit 1: Sentence Bank • Type E (Debate Prompts, Comparative Ethics & Economic Impact)',
    academicSource: 'New Prospects 3AS — Unit 1: Ethics in Business (Type E Debate Topics)',
    grammarNotes: 'أساليب الحجاج والمناظرة: Expressing opinion (In my view, I strongly believe), Comparison (Compared with), Cause & Effect.',
    practiceTip: 'تدرب على كتابة أطروحة وحجج داعمة وبراهين مضادة لكل موضوع من هذه المواضيع التحضيرية للبكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u1_s18',
        num: '[S18]',
        en: 'Discuss with your classmate whether money earned dishonestly can ever bring real happiness.',
        nhqra: 'دِيسْكَاس وِيذ يُور كْلَاسْمِيت وِيذِر مَانِي إِيرْنْد دِيسْأُونِسْتْلِي كَان إِيڤِر بْرِينغ رِيَل هَاپِينِيسْ',
        ar: 'ناقش مع زميلك في القسم ما إذا كان المال المكتسب بطرق غير نزيهة يمكن أن يجلب سعادة حقيقية على الإطلاق.',
        ipa: '/dɪˈskʌs wɪð jɔː ˈklɑːs.meɪt ˈweð.ər ˈmʌn.i ɜːnd dɪsˈɒn.ɪst.li kæn ˈev.ər brɪŋ rɪəl ˈhæp.i.nəs/',
        context: '(Type E) Moral Debate on Conscience vs Material Wealth • Unit 1'
      },
      {
        id: 's3as_u1_s19',
        num: '[S19]',
        en: 'Compare the role of ethics in business with the role of ethics in medicine.',
        nhqra: 'كُومْپِير ذَا رُول أُوڤ إِثِيكْس إِن بِيزْنِس وِيذ ذَا رُول أُوڤ إِثِيكْس إِن مِيدِيسِين',
        ar: 'قارن بين دور الأخلاقيات في مجال الأعمال ودورها في مهنة الطب.',
        ipa: '/kəmˈpeər ðə rəʊl əv ˈeθ.ɪks ɪn ˈbɪz.nɪs wɪð ðə rəʊl əv ˈeθ.ɪks ɪn ˈmed.sɪn/',
        context: '(Type E) Comparative Ethics: Hippocratic Oath vs Corporate Code of Conduct • Unit 1'
      },
      {
        id: 's3as_u1_s20',
        num: '[S20]',
        en: 'Explain why fighting corruption should start at school.',
        nhqra: 'إِكْسْپْلِين وَاي فَاايْتِينغ كُورَاپْشَن شُود سْتَارْت أَت سْكُول',
        ar: 'اشرح لماذا يجب أن تبدأ معركة محاربة الفساد من المدرسة منذ الصغر.',
        ipa: '/ɪkˈspleɪn waɪ ˈfaɪ.tɪŋ kəˈrʌp.ʃən ʃʊd stɑːt æt skuːl/',
        context: '(Type E) Civic Education: Instilling values of integrity and discouraging cheating early • Unit 1'
      },
      {
        id: 's3as_u1_s33',
        num: '[S33]',
        en: 'Analyze the economic consequences of corruption on developing countries.',
        nhqra: 'أَنَالَايْز ذِي إِيكُونُومِيك كُونْسِيكْوِينْسِيز أُوڤ كُورَاپْشَن أُون دِيڤِيلُوپِينغ كَانْتْرِيز',
        ar: 'حلّل العواقب والآثار الاقتصادية الوخيمة للفساد على البلدان النامية.',
        ipa: '/ˈæn.əl.aɪz ði ˌiː.kəˈnɒm.ɪk ˈkɒn.sɪ.kwən.sɪz əv kəˈrʌp.ʃən ɒn dɪˈvel.ə.pɪŋ ˈkʌn.triz/',
        context: '(Type E) Economic Analysis: Drain of public funds, inflation, and poor infrastructure • Unit 1'
      },
      {
        id: 's3as_u1_s34',
        num: '[S34]',
        en: 'Discuss whether companies should publicly expose unethical competitors.',
        nhqra: 'دِيسْكَاس وِيذِر كَامْپَانِيز شُود پَابْلِيكْلِي إِكْسْپُوز أَنإِثِيكَل كُومْپِيتِيتُورْز',
        ar: 'ناقش ما إذا كان ينبغي للشركات فضح المنافسين غير الأخلاقيين علناً أمام الجمهور.',
        ipa: '/dɪˈskʌs ˈweð.ər ˈkʌm.pə.niz ʃʊd ˈpʌb.lɪ.kli ɪkˈspəʊz ˌʌnˈeθ.ɪ.kəl kəmˈpet.ɪ.təz/',
        context: '(Type E) Legal reporting to authorities vs public smear campaigns • Unit 1'
      },
      {
        id: 's3as_u1_s35',
        num: '[S35]',
        en: 'Explain why ethics in business is more important today than ever before.',
        nhqra: 'إِكْسْپْلِين وَاي إِثِيكْس إِن بِيزْنِس إِز مُور إِمْپُورْتَانت تُودِي ذَان إِيڤِر بِيْفُور',
        ar: 'اشرح لماذا أصبحت أخلاقيات العمل اليوم أكثر أهمية من أي وقت مضى.',
        ipa: '/ɪkˈspleɪn waɪ ˈeθ.ɪks ɪn ˈbɪz.nɪs ɪz mɔːr ɪmˈpɔː.tənt təˈdeɪ ðæn ˈev.ər bɪˈfɔː/',
        context: '(Type E) Global supply chains, social media transparency, and climate responsibility • Unit 1'
      }
    ]
  },

  // =========================================================================
  // الدرس 06: BAC-Style Questions — ورشة مواضيع البكالوريا الرسمية (نصوص، مقولات وتعبير)
  // =========================================================================
  {
    id: 's3as_u1_l6_bac_questions_workshop',
    name: '06 - BAC-Style Questions: Text Comprehension, Quote Analysis & Essays',
    category: 'السداسي الأول • 3AS بكالوريا • Unit 1: Ethics in Business',
    icon: '🎯',
    description: 'أسئلة البكالوريا النموذجية الثلاثة: Q1 نص فهم رسمي حول التزييف ومخاطر الأدوية المغشوشة وأسئلته (a,b,c,d)، Q2 تحليل مقولة القاضي Potter Stewart وصفات التاجر النزيه، و Q3 مواضيع التعبير الإنشائي الثلاثة.',
    academicModule: 'Unit 1: BAC Exam Simulation • Reading Comprehension (Q1), Quote Analysis (Q2) & Written Production (Q3)',
    academicSource: 'New Prospects 3AS — BAC-Style Questions (Ethics in Business)',
    grammarNotes: 'تقنيات الإجابة على أسئلة البكالوريا: Rephrasing, Direct Evidence from Text, paragraph structure (Topic sentence, supporting arguments, conclusion).',
    practiceTip: 'احرص على كتابة نص من 120 إلى 150 كلمة مستعملاً الروابط: Firstly, Furthermore, In addition, Consequently, To conclude.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u1_bac_q1_text',
        num: '[BAC Q1 - Text]',
        en: 'Counterfeiting is no longer just about fake money or fake handbags. Today, counterfeiters produce fake medicines, fake electronic components, fake diplomas, and even fake food. The World Health Organization estimates that one million people die every year because of fake medicines, especially in Africa and Asia. Counterfeiting is not a victimless crime — it kills, it destroys jobs, and it funds organized crime. To fight this threat, governments must cooperate, companies must protect their brands, and citizens must refuse to buy suspicious products.',
        nhqra: 'كَاوْنْتَرْفِيتِينغ إِز نُو لُونْغِر جَاسْت أَبَاوت فِيك مَانِي أُور فِيك هَانْدْبَاغْز. تُودِي، كَاوْنْتَرْفِيتِيرْز پْرُودْيُوس فِيك مِيدِيسِنْز، فِيك إِلِيكْتْرُونِيك كُومْپُونِينْتس، فِيك دِيپْلُومَاز، آند إِيڤِن فِيك فُود...',
        ar: 'لم يعد التزييف مقتصراً على النقود المزيفة أو الحقائب المقلدة. فاليوم ينتج المزورون أدوية مزيفة، ومكونات إلكترونية مزورة، وشهادات مزيفة، وحتى أغذية مقلدة. تقدر منظمة الصحة العالمية أن مليون شخص يموتون سنوياً بسبب الأدوية المزيفة، خاصة في إفريقيا وآسيا. التزييف ليس جريمة بلا ضحايا؛ فهو يقتل، ويدمر الوظائف، ويمول الجريمة المنظمة. ولمحاربة هذا التهديد، يجب على الحكومات التعاون، وعلى الشركات حماية علاماتها، وعلى المواطنين رفض شراء السلع المشبوهة.',
        ipa: '/ˈkaʊn.tə.fɪt.ɪŋ ɪz nəʊ ˈlɒŋ.ɡər dʒʌst əˈbaʊt feɪk ˈmʌn.i ɔːr feɪk ˈhænd.bæɡz.../',
        context: 'BAC Reading Comprehension Text on Counterfeiting & Global Risks • Unit 1'
      },
      {
        id: 's3as_u1_bac_q1_a',
        num: '[BAC Q1(a)]',
        en: 'According to the text, what new kinds of products are being counterfeited today?',
        nhqra: 'أَكُورْدِينغ تُو ذَا تِيكْسْت، وُوت نْيُو كَايْنْدز أُوڤ پْرُودَاكْتس آر بِينغ كَاوْنْتَرْفِيتِد تُودِي؟',
        ar: 'حسب النص، ما هي الأنواع الجديدة من المنتجات التي يتم تزييفها اليوم؟ (الإجابة النموذجية: أدوية، مكونات إلكترونية، شهادات علمية، وأغذية).',
        ipa: '/əˈkɔː.dɪŋ tuː ðə tekst, wɒt njuː kaɪndz əv ˈprɒd.ʌkts ɑːr ˈbiː.ɪŋ ˈkaʊn.tə.fɪ.tɪd təˈdeɪ/',
        context: 'Answer: Today, counterfeiters produce fake medicines, fake electronic components, fake diplomas, and fake food.'
      },
      {
        id: 's3as_u1_bac_q1_b',
        num: '[BAC Q1(b)]',
        en: 'How many people die every year because of fake medicines?',
        nhqra: 'هَاو مِينِي پِيپِل دَاي إِيڤْرِي يِير بِيكُوز أُوڤ فِيك مِيدِيسِنْز؟',
        ar: 'كم عدد الأشخاص الذين يلقون حتفهم سنوياً بسبب الأدوية المزيفة؟ (الإجابة النموذجية: يقدر بنحو مليون شخص سنوياً وفق إحصاءات منظمة الصحة العالمية).',
        ipa: '/haʊ ˈmen.i ˈpiː.pəl daɪ ˈev.ri jɪər bɪˈkɒz əv feɪk ˈmed.sɪnz/',
        context: 'Answer: The World Health Organization (WHO) estimates that one million people die every year because of fake medicines.'
      },
      {
        id: 's3as_u1_bac_q1_c',
        num: '[BAC Q1(c)]',
        en: 'Why does the author call counterfeiting "not a victimless crime"?',
        nhqra: 'وَاي دَاز ذِي أُوثر كُول كَاوْنْتَرْفِيتِينغ نُوت إِ ڤِيكْتِيملِس كْرَايْمْ؟',
        ar: 'لماذا يؤكد الكاتب أن التزييف "ليس جريمة بدون ضحايا"؟ (الإجابة النموذجية: لأنه يقتل الناس، يدمر مناصب العمل، ويمول شبكات الجريمة المنظمة).',
        ipa: '/waɪ dʌz ði ˈɔː.θər kɔːl ˈkaʊn.tə.fɪt.ɪŋ nɒt ə ˈvɪk.tɪm.ləs kraɪm/',
        context: 'Answer: Because it kills innocent patients, destroys legitimate jobs, and finances organized criminal networks.'
      },
      {
        id: 's3as_u1_bac_q1_d',
        num: '[BAC Q1(d)]',
        en: 'In a short paragraph (8-10 lines), explain how Algerian citizens can help in the fight against counterfeiting.',
        nhqra: 'إِن إِ شُورْت پَارَاغْرَاف، إِكْسْپْلِين هَاو أَلْجِيرِيَان سِيتِيزِنز كَان هِيلْپ إِن ذَا فَاايْت أَغِينْسْت كَاوْنْتَرْفِيتِينغ',
        ar: 'في فقرة موجزة (8-10 أسطر)، اشرح كيف يمكن للمواطنين الجزائريين المساعدة في محاربة التزييف (رفض الشراء من الأسواق الموازية، الإبلاغ عن السلع المغشوشة لمصالح حماية المستهلك، ونشر الوعي المجتمعي).',
        ipa: '/ɪn ə ʃɔːt ˈpær.ə.ɡrɑːf, ɪkˈspleɪn haʊ ælˈdʒɪə.ri.ən ˈsɪt.ɪ.zənz kæn help ɪn ðə faɪt əˈɡenst ˈkaʊn.tə.fɪt.ɪŋ/',
        context: 'Synthesis Task: Consumer awareness, boycotting suspicious cheap goods, and reporting fraud to Algerian authorities.'
      },
      {
        id: 's3as_u1_bac_q2_quote',
        num: '[BAC Q2 - Quote]',
        en: '"Ethics is knowing the difference between what you have a right to do and what is right to do." — Potter Stewart',
        nhqra: 'إِثِيكْس إِز نُوِينغ ذَا دِيفْرِينس بِيْتْوِين وُوت يُو هَاڤ إِ رَايْت تُو دُو آند وُوت إِز رَايْت تُو دُو — پُوتِر سْتْيُووَارْت',
        ar: '«الأخلاق هي أن تعرف الفرق بين ما يحق لك قانوناً فعله، وما هو صواب أن تفعله أخلاقياً.» — القاضي بوتر ستيوارت.',
        ipa: '/ˈeθ.ɪks ɪz ˈnəʊ.ɪŋ ðə ˈdɪf.ər.əns bɪˈtwiːn wɒt juː hæv ə raɪt tuː duː ænd wɒt ɪz raɪt tuː duː/',
        context: 'Famous Jurist Quote on Law vs Morality (Supreme Court Justice Potter Stewart) • Unit 1'
      },
      {
        id: 's3as_u1_bac_q2_a',
        num: '[BAC Q2(a)]',
        en: 'Explain the meaning of this quote in your own words.',
        nhqra: 'إِكْسْپْلِين ذَا مِينِينغ أُوڤ ذِيس كْوُوت إِن يُور أُون وِيرْدز',
        ar: 'اشرح معنى هذه المقولة بأسلوبك الخاص (القانون يحدد الحد الأدنى المسموح به، بينما ترتقي الأخلاق بالإنسان لفعل الواجب النبيل حتى لو سمح القانون بعكس ذلك).',
        ipa: '/ɪkˈspleɪn ðə ˈmiː.nɪŋ əv ðɪs kwəʊt ɪn jɔːr əʊn wɜːdz/',
        context: 'Interpretation: The law defines what is legally permissible, whereas ethics defines what is morally upright and fair.'
      },
      {
        id: 's3as_u1_bac_q2_b',
        num: '[BAC Q2(b)]',
        en: 'Do you agree with this idea? Justify your answer with one example.',
        nhqra: 'دُو يُو أَغْرِي وِيذ ذِيس آيْدِيَا؟ جَاسْتِيفَاي يُور آنْسِر وِيذ وَان إِغْزَامْپِل',
        ar: 'هل توافق على هذه الفكرة؟ علل إجابتك بمثال من الواقع (مثال: رفع أسعار المواد الغذائية أثناء الأزمات قد يكون قانونياً في السوق الحرة، لكنه غير أخلاقي وظالم للفقراء).',
        ipa: '/duː juː əˈɡriː wɪð ðɪs aɪˈdɪə? ˈdʒʌs.tɪ.faɪ jɔːr ˈɑːn.sər wɪð wʌn ɪɡˈzɑːm.pəl/',
        context: 'Critical Justification: Price gouging during crises might not violate market law, but it violates basic human morality.'
      },
      {
        id: 's3as_u1_bac_q2_c',
        num: '[BAC Q2(c)]',
        en: 'Write a short essay (10-12 lines) about the qualities that every honest businessperson should have.',
        nhqra: 'رَايْت إِ شُورْت إِسِي أَبَاوت ذَا كْوُولِيتِيز ذَات إِيڤْرِي أُونِسْت بِيزْنِس‌پِيرْسِن شُود هَاڤ',
        ar: 'اكتب مقالاً قصيراً (10-12 سطراً) حول الصفات والخصائص التي يجب أن يتحلى بها كل رجل أعمال نزيه (الصدق، الشفافية، العدل مع العمال، وحماية البيئة).',
        ipa: '/raɪt ə ʃɔːt ˈes.eɪ əˈbaʊt ðə ˈkwɒl.ə.tiz ðæt ˈev.ri ˈɒn.ɪst ˈbɪz.nɪsˌpɜː.sən ʃʊd hæv/',
        context: 'Core Qualities: Transparency, fair wages, truthfulness in advertising, social responsibility, and integrity.'
      },
      {
        id: 's3as_u1_bac_q3_a',
        num: '[BAC Q3(a)]',
        en: 'Topic A: Why fighting corruption is essential for the development of Algeria (120-150 words).',
        nhqra: 'تُوپِيك إِي: وَاي فَاايْتِينغ كُورَاپْشَن إِز إِسِينْشَل فُور ذَا دِيڤِيلُوپْمِنْت أُوڤ أَلْجِيرِيَا',
        ar: 'الموضوع (أ): لماذا تعد مكافحة الفساد أمراً جوهرياً وحاسماً لتنمية وتطور الجزائر (120-150 كلمة: استرجاع الأموال المنهوبة، تشجيع الاستثمار، وتحسين التعليم والمستشفيات).',
        ipa: '/ˈtɒp.ɪk eɪ: waɪ ˈfaɪ.tɪŋ kəˈrʌp.ʃən ɪz ɪˈsen.ʃəl fɔːr ðə dɪˈvel.əp.mənt əv ælˈdʒɪə.ri.ə/',
        context: 'BAC Composition Topic 1: Economic growth, justice, infrastructure, and youth opportunity in Algeria.'
      },
      {
        id: 's3as_u1_bac_q3_b_c',
        num: '[BAC Q3(b,c)]',
        en: 'Topics B & C: The dangers of buying counterfeit products online & The vital role of ethics in modern business.',
        nhqra: 'تُوپِيكْس بِي آند سِي: ذَا دِينْجِرْز أُوڤ بَايِينغ كَاوْنْتَرْفِيت پْرُودَاكْتس أُونْلَايْن، آند ذَا ڤَايْتَل رُول أُوڤ إِثِيكْس إِن مُودِرْن بِيزْنِسْ',
        ar: 'الموضوعان (ب و ج): أخطار شراء السلع المقلدة عبر الإنترنت (سرقة المعطيات والسلع التالفة)، ودور الأخلاق المحوري في استدامة ونجاح التجارة المعاصرة (120-150 كلمة).',
        ipa: '/ˈtɒp.ɪks biː ænd siː: ðə ˈdeɪn.dʒəz əv ˈbaɪ.ɪŋ ˈkaʊn.tə.fɪt ˈprɒd.ʌkts ˈɒn.laɪn/',
        context: 'BAC Composition Topics 2 & 3: Cybersecurity dangers, financial fraud, brand protection, and corporate responsibility.'
      }
    ]
  }
];

// Dedicated Scientific Stream Unit 1 (3AS Science: Experimental Sciences, Mathematics, Technical Math, Management)
export const secondary3ASUnit1SciLessons: Lesson[] = secondary3ASUnit1Lessons.map((l) => ({
  ...l,
  id: l.id.replace('s3as_', 's3as_sci_'),
  category: l.category ? l.category.replace('3AS بكالوريا', '3AS شعب علمية') : 'السداسي الأول • 3AS شعب علمية • Unit 1: Ethics in Business',
  stageTag: '3AS',
  targetLevel: 'secondary' as const,
  targetYear: '3AS',
  targetStream: 'science',
  items: l.items.map((it) => ({
    ...it,
    id: it.id.replace('s3as_', 's3as_sci_')
  }))
}));
