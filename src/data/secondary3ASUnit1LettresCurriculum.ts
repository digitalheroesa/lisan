import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)
 * الكتاب المدرسي المعتمد: «New Prospects» — وزارة التربية الوطنية / الديوان الوطني للمطبوعات المدرسية ONPS
 * الوحدة الأولى: Unit 1 — Exploring the Past
 * الموضوع المحوري: Theme: Ancient Civilizations (حضارات العالم القديم والتراث الأثري)
 * الشعبة: 3AS Lettres (شعبتا الآداب والفلسفة، واللغات الأجنبية)
 * السداسي: السداسي الأول (Term 1 / Semester 1)
 */

export const SECONDARY_3AS_UNIT1_LETTRES_OFFICIAL_DOC = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)',
  educationalLevel: 'السنة الثالثة ثانوي (3AS) — شعبة الآداب والفلسفة واللغات الأجنبية',
  phase: 'الطور الثانوي • شهادة البكالوريا الرسمية',
  officialTextbook: 'New Prospects (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي New Prospects — السداسي الأول (Unit 1: Exploring the Past — Ancient Civilizations)',
  unitNumber: 1,
  unitTitleEn: 'Unit 1: Exploring the Past',
  unitTitleAr: 'الوحدة الأولى: استكشاف الماضي (حضارات العالم القديم والتراث الإنساني)',
  theme: 'Ancient Civilizations',
  stream: '3AS Lettres (شعبتا الآداب والفلسفة، واللغات الأجنبية)',
  term: 'السداسي الأول (Semester 1 / Term 1)',
  totalCards: 55,
  competencies: [
    'استيعاب وضبط مفاهيم الحضارات الإنسانية القديمة (Ancient Civilizations) ونشوئها وتطورها عبر التاريخ.',
    'التعرف على التراث الثقافي والأثري الجزائري العريق (الممالك النوميدية، المعالم الرومانية في تيمقاد وجميلة وتيبازة).',
    'إدراك أهمية علم الآثار (Archaeology) والقطع التاريخية في صيانة الذاكرة الجمعية وتوثيق مسار الإنسانية.',
    'التحكم في أدوات الربط التاريخية والحجاجية وصيغ المقارنة والشرط لصياغة مقالات أدبية نقدية متماسكة.',
    'تحليل نصوص امتحانات البكالوريا الرسمية (BAC-style Reading Comprehension) حول ملتقى الحضارات في الجزائر.',
    'تفكيك المقولات الفلسفية والتاريخية (مثل مقولة Marcus Garvey) وتوظيفها في إبراز أهمية دراسة التاريخ للأجيال الصاعدة.',
    'كتابة مقالات البكالوريا الأدبية (Written Production) تتراوح بين 120 و150 كلمة حول الأهرامات وتيمقاد وأهمية علم الآثار.'
  ]
};

export const secondary3ASUnit1LettresLessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: Focus on Vocabulary — المصطلحات العشرة الأساسية في الحضارات القديمة والتراث
  // =========================================================================
  {
    id: 's3as_lit_u1_l1_vocabulary_focus',
    name: '01 - Vocabulary Focus: Ancient Civilizations & Archaeological Heritage',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 1: Ancient Civilizations',
    icon: '🏛️',
    description: 'المصطلحات العشرة الجوهرية للوحدة الأولى من كتاب New Prospects: الحضارة، العصور القديمة، التراث، السلالة الحاكمة، علم الآثار، المعلم التذكاري، الأطلال، القطعة الأثرية، الفرعون، والأهرامات.',
    academicModule: 'Unit 1: Exploring the Past • Vocabulary Focus (10 Terms & Examples)',
    academicSource: 'New Prospects 3AS — Unit 1: Ancient Civilizations (Vocabulary Focus)',
    grammarNotes: 'الاشتقاق الاسمي والصفاتي لمصطلحات التاريخ والحضارة: civilization / civilize / civilized, archaeology / archaeologist / archaeological, monument / monumental.',
    practiceTip: 'احفظ المصطلح مع مثاله النموذجي لتوظيفه مباشرة في أسئلة المرادفات والتعريفات في شهادة البكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u1_v01',
        num: '[V01]',
        en: 'The Egyptian civilization built the pyramids.',
        nhqra: 'ذِي إِيجِيبْشَن سِيڤِيلَايزِيشَن بِيلْت ذَا پِيرَامِيدْز',
        ar: 'بنت الحضارة المصرية الأهرامات.',
        ipa: '/ði ɪˈdʒɪp.ʃən ˌsɪv.əl.aɪˈzeɪ.ʃən bɪlt ðə ˈpɪr.ə.mɪdz/',
        context: 'مصطلح: civilization (حضارة) — مجتمع بشري متقدم يتميز بتطور أنظمته الاجتماعية والثقافية والمعمارية.'
      },
      {
        id: 's3as_lit_u1_v02',
        num: '[V02]',
        en: 'Ancient Rome had a powerful army.',
        nhqra: 'إِينْشِينْت رُوم هَاد إِ پَاوِيرفُول آرْمِي',
        ar: 'كانت لروما القديمة جيش قوي.',
        ipa: '/ˈeɪn.ʃənt rəʊm hæd ə ˈpaʊə.fəl ˈɑː.mi/',
        context: 'مصطلح: ancient (قديم / عتيق) — يشير إلى العصور التاريخية الغابرة التي سبقت العصور الوسطى.'
      },
      {
        id: 's3as_lit_u1_v03',
        num: '[V03]',
        en: 'Algeria has a rich cultural heritage.',
        nhqra: 'أَلْجِيرِيَا هَاز إِ رِيتش كَالْتْشُرَال هِيرِيتِيدْج',
        ar: 'تمتلك الجزائر تراثاً ثقافياً غنياً.',
        ipa: '/ælˈdʒɪə.ri.ə hæz ə rɪtʃ ˈkʌl.tʃər.əl ˈher.ɪ.tɪdʒ/',
        context: 'مصطلح: heritage (تراث) — الموروث التاريخي والثقافي والمعماري الذي تتوارثه الأجيال.'
      },
      {
        id: 's3as_lit_u1_v04',
        num: '[V04]',
        en: 'The Ottoman dynasty ruled Algeria for centuries.',
        nhqra: 'ذِي أُوتُومَان دِينَاسْتِي رُولْد أَلْجِيرِيَا فُور سِينْتْشُرِيز',
        ar: 'حكمت السلالة العثمانية الجزائر لعدة قرون.',
        ipa: '/ði ˈɒt.ə.mən ˈdɪn.ə.sti ruːld ælˈdʒɪə.ri.ə fɔː ˈsen.tʃər.iz/',
        context: 'مصطلح: dynasty (سلالة حاكمة) — سلسلة من الحكام المنتمين إلى نفس العائلة أو النسب الملكي.'
      },
      {
        id: 's3as_lit_u1_v05',
        num: '[V05]',
        en: 'Archaeology helps us understand ancient peoples.',
        nhqra: 'آرْكِيُولُوجِي هِيلْپْسْ أَسْ أَنْدِرْسْتَانْد إِينْشِينْت پِيپُول',
        ar: 'يساعدنا علم الآثار على فهم الشعوب القديمة.',
        ipa: '/ˌɑː.kiˈɒl.ə.dʒi helps ʌs ˌʌn.dəˈstænd ˈeɪn.ʃənt ˈpiː.pəl/',
        context: 'مصطلح: archaeology (علم الآثار) — الدراسة العلمية للماضي البشري من خلال التنقيب عن البقايا المادية.'
      },
      {
        id: 's3as_lit_u1_v06',
        num: '[V06]',
        en: 'The Roman monuments are still standing.',
        nhqra: 'ذَا رُومَان مُونْيُومِينْتس آر سْتِيل سْتَانْدِينغ',
        ar: 'لا تزال المعالم الرومانية قائمة حتى اليوم.',
        ipa: '/ðə ˈrəʊ.mən ˈmɒn.jə.mənts ɑː stɪl ˈstæn.dɪŋ/',
        context: 'مصطلح: monument (معلم، نصب تذكاري) — مبنى أو تمثال أو صرح شُيّد لتخليد ذكرى شخصية أو حدث تاريخي.'
      },
      {
        id: 's3as_lit_u1_v07',
        num: '[V07]',
        en: 'We visited the ruins of an old city.',
        nhqra: 'وِي ڤِيزِيتِد ذَا رُوِينْز أُوڤ أَن أُولْد سِيتِي',
        ar: 'زرنا أطلال مدينة قديمة.',
        ipa: '/wiː ˈvɪz.ɪ.tɪd ðə ˈruː.ɪnz əv ən əʊld ˈsɪt.i/',
        context: 'مصطلح: ruins (أطلال) — بقايا المباني والمنشآت المتهدمة جراء مرور الزمن أو الحروب.'
      },
      {
        id: 's3as_lit_u1_v08',
        num: '[V08]',
        en: 'The museum displayed beautiful artifacts.',
        nhqra: 'ذَا مْيُوزِيَم دِيسْپـلِيد بْيُوتِيفُول آرْتِيفَاكْتس',
        ar: 'عرض المتحف قطعاً أثرية بديعة.',
        ipa: '/ðə mjuːˈziː.əm dɪˈspleɪd ˈbjuː.tɪ.fəl ˈɑː.tɪ.fækts/',
        context: 'مصطلح: artifact (قطعة أثرية) — أداة أو حلية أو إناء صنعه الإنسان القديم وحُفظ تاريخياً.'
      },
      {
        id: 's3as_lit_u1_v09',
        num: '[V09]',
        en: 'The pharaoh was buried with his treasures.',
        nhqra: 'ذَا فَارُو وُوز بِيرِيد وِذ هِيز تْرِيجِيرْز',
        ar: 'دُفن الفرعون محاطاً بكنوزه النفيسة.',
        ipa: '/ðə ˈfeə.rəʊ wɒz ˈber.id wɪð hɪz ˈtreʒ.əz/',
        context: 'مصطلح: pharaoh (فرعون) — اللقب الملكي لحكام مصر القديمة الذين اعتُبروا ملوكاً وآلهة.'
      },
      {
        id: 's3as_lit_u1_v10',
        num: '[V10]',
        en: 'The Great Pyramid is one of the wonders of the world.',
        nhqra: 'ذَا غْرِيت پِيرَامِيد إِز وَان أُوڤ ذَا وَانْدِرْز أُوڤ ذَا وِيرْلْد',
        ar: 'الهرم الأكبر هو إحدى عجائب الدنيا.',
        ipa: '/ðə ɡreɪt ˈpɪr.ə.mɪd ɪz wʌn əv ðə ˈwʌn.dəz əv ðə wɜːld/',
        context: 'مصطلح: pyramid (هرم) — صرح معماري ضخم ذو قاعدة مربعة وجدران مثلثة شُيّد كمقبرة ملكية.'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: Sentence Bank (Types A & B) — الجمل التأسيسية والحقائق التاريخية
  // =========================================================================
  {
    id: 's3as_lit_u1_l2_sentence_bank_ab',
    name: '02 - Sentence Bank (Types A & B): Foundational Facts & Historical Monuments',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 1: Ancient Civilizations',
    icon: '📜',
    description: 'جمل التأسيس التاريخي البسيطة (Type A) والمركبة (Type B) حول نشوء الحضارات القديمة، الآثار الرومانية بتيمقاد وجميلة، الحضارة النوميدية في الجزائر، وحضارات الفينيقيين والفراعنة.',
    academicModule: 'Unit 1: Exploring the Past • Sentence Bank (15 Sentences Types A & B)',
    academicSource: 'New Prospects 3AS — Unit 1: Ancient Civilizations (Sentence Bank)',
    grammarNotes: 'استعمال الزمن الماضي البسيط (Past Simple) في سرد الأحداث التاريخية، وصيغ التفضيل (great, beautiful, old).',
    practiceTip: 'استخدم هذه الجمل في التمهيد التاريخي لمقالاتك (Background Information) لدعم طرحك بحقائق تاريخية دقيقة.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u1_s01',
        num: '[S01]',
        en: 'Egypt has a great civilization.',
        nhqra: 'إِيجِيبْت هَاز إِ غْرِيت سِيڤِيلَايزِيشَن',
        ar: 'تمتلك مصر حضارة عظيمة.',
        ipa: '/ˈiː.dʒɪpt hæz ə ɡreɪt ˌsɪv.əl.aɪˈzeɪ.ʃən/',
        context: 'جملة نمط A (بسيطة ومباشرة) — التعريف بالحضارات القديمة الكبرى.'
      },
      {
        id: 's3as_lit_u1_s02',
        num: '[S02]',
        en: 'Pyramids are very old.',
        nhqra: 'پِيرَامِيدْز آر ڤِيرِي أُولْد',
        ar: 'الأهرامات قديمة جداً.',
        ipa: '/ˈpɪr.ə.mɪdz ɑː ˈver.i əʊld/',
        context: 'جملة نمط A — وصف عراقة وقدم المعالم الأثرية التاريخية.'
      },
      {
        id: 's3as_lit_u1_s03',
        num: '[S03]',
        en: 'Heritage must be protected.',
        nhqra: 'هِيرِيتِيدْج مَاسْت بِي پْرُوتِيكْتِد',
        ar: 'يجب حماية التراث.',
        ipa: '/ˈher.ɪ.tɪdʒ mʌst biː prəˈtek.tɪd/',
        context: 'جملة نمط A — توظيف فعل الإلزام (Must be + Past Participle) في صيغة المبني للمجهول لحماية التراث.'
      },
      {
        id: 's3as_lit_u1_s04',
        num: '[S04]',
        en: 'The ruins are beautiful.',
        nhqra: 'ذَا رُوِينْز آر بْيُوتِيفُول',
        ar: 'الأطلال جميلة وبديعة.',
        ipa: '/ðə ˈruː.ɪnz ɑː ˈbjuː.tɪ.fəl/',
        context: 'جملة نمط A — القيمة الجمالية والمعمارية للأطلال القديمة.'
      },
      {
        id: 's3as_lit_u1_s05',
        num: '[S05]',
        en: 'Ancient civilizations left behind monuments that still amaze us today.',
        nhqra: 'إِينْشِينْت سِيڤِيلَايزِيشَنز لِيفْت بِيهَايْنْد مُونْيُومِينْتس ذَات سْتِيل أَمِيز أَسْ تُودِي',
        ar: 'تركت الحضارات القديمة وراءها معالم لا تزال تبهرنا حتى اليوم.',
        ipa: '/ˈeɪn.ʃənt ˌsɪv.əl.aɪˈzeɪ.ʃənz left bɪˈhaɪnd ˈmɒn.jə.mənts ðæt stɪl əˈmeɪz ʌs təˈdeɪ/',
        context: 'جملة نمط B (مركبة) — توظيف ضمير الوصل (that) لربط الإنجاز الحضاري بالأثر الحاضر.'
      },
      {
        id: 's3as_lit_u1_s06',
        num: '[S06]',
        en: 'The Numidian civilization existed in Algeria long before the Romans arrived.',
        nhqra: 'ذَا نْيُومِيدِيَان سِيڤِيلَايزِيشَن إِغْزِيسْتِد إِن أَلْجِيرِيَا لُونغ بِيفُور ذَا رُومَانز أَرَايڤْد',
        ar: 'وُجدت الحضارة النوميدية في الجزائر قبل وصول الرومان بزمن طويل.',
        ipa: '/ðə njuːˈmɪd.i.ən ˌsɪv.əl.aɪˈzeɪ.ʃən ɪɡˈzɪs.tɪd ɪn ælˈdʒɪə.ri.ə lɒŋ bɪˈfɔː ðə ˈrəʊ.mənz əˈraɪvd/',
        context: 'جملة نمط B — إبراز الأسبقية التاريخية للحضارة النوميدية الأمازيغية في الجزائر.'
      },
      {
        id: 's3as_lit_u1_s07',
        num: '[S07]',
        en: 'Archaeology allows us to understand how people lived thousands of years ago.',
        nhqra: 'آرْكِيُولُوجِي أَلَاوْز أَسْ تُو أَنْدِرْسْتَانْد هَاو پِيپُول لِيڤْد ثَاوْزَانْدز أُوڤ يِيرْز أَغُو',
        ar: 'يتيح لنا علم الآثار فهم الكيفية التي عاش بها الناس منذ آلاف السنين.',
        ipa: '/ˌɑː.kiˈɒl.ə.dʒi əˈlaʊz ʌs tuː ˌʌn.dəˈstænd haʊ ˈpiː.pəl lɪvd ˈθaʊ.zəndz əv jɪəz əˈɡəʊ/',
        context: 'جملة نمط B — وظيفة علم الآثار في إعادة بناء الحياة اليومية للشعوب القديمة.'
      },
      {
        id: 's3as_lit_u1_s08',
        num: '[S08]',
        en: 'The Pharaohs of Egypt were considered both kings and gods.',
        nhqra: 'ذَا فَارُوز أُوڤ إِيجِيبْت وِير كُونْسِيدِرْد بُوث كِينغْز آند غُودْز',
        ar: 'اعتُبر فراعنة مصر ملوكاً وآلهة في آنٍ واحد.',
        ipa: '/ðə ˈfeə.rəʊz əv ˈiː.dʒɪpt wɜː kənˈsɪd.əd bəʊθ kɪŋz ænd ɡɒdz/',
        context: 'جملة نمط B — الطبيعة السياسية والدينية للسلطة الملكية في مصر القديمة (Both ... and).'
      },
      {
        id: 's3as_lit_u1_s09',
        num: '[S09]',
        en: 'Algeria is at the crossroads of many ancient civilizations.',
        nhqra: 'أَلْجِيرِيَا إِز أَت ذَا كْرُوسْرُودْز أُوڤ مِينِي إِينْشِينْت سِيڤِيلَايزِيشَنز',
        ar: 'تقع الجزائر عند ملتقى العديد من الحضارات القديمة.',
        ipa: '/ælˈdʒɪə.ri.ə ɪz æt ðə ˈkrɒs.rəʊdz əv ˈmen.i ˈeɪn.ʃənt ˌsɪv.əl.aɪˈzeɪ.ʃənz/',
        context: 'جملة نمط B — الموقع الاستراتيجي للجزائر كجسر تلاقٍ وتفاعل بين الحضارات المتعاقبة.'
      },
      {
        id: 's3as_lit_u1_s21',
        num: '[S21]',
        en: 'The artifact is old.',
        nhqra: 'ذِي آرْتِيفَاكْت إِز أُولْد',
        ar: 'القطعة الأثرية قديمة.',
        ipa: '/ði ˈɑː.tɪ.fækt ɪz əʊld/',
        context: 'جملة نمط A — وصف القطع الأثرية وتاريخيتها.'
      },
      {
        id: 's3as_lit_u1_s22',
        num: '[S22]',
        en: 'The monument is tall.',
        nhqra: 'ذَا مُونْيُومِينْت إِز تُول',
        ar: 'المعلم التذكاري شاهق الارتفاع.',
        ipa: '/ðə ˈmɒn.jə.mənt ɪz tɔːl/',
        context: 'جملة نمط A — وصف الارتفاع الهندسي للصروح والمعالم القديمة.'
      },
      {
        id: 's3as_lit_u1_s23',
        num: '[S23]',
        en: 'Romans built roads.',
        nhqra: 'رُومَانز بِيلْت رُودْز',
        ar: 'بنى الرومان شبكات الطرق.',
        ipa: '/ˈrəʊ.mənz bɪlt rəʊdz/',
        context: 'جملة نمط A — البنية التحتية الرومانية التاريخية كعامل لربط الإمبراطورية.'
      },
      {
        id: 's3as_lit_u1_s24',
        num: '[S24]',
        en: 'The Phoenicians were skilled traders and sailors of the Mediterranean.',
        nhqra: 'ذَا فِينِيشَنز وِير سْكِيلْد تْرِيدِرْز آند سِيلُورْز أُوڤ ذَا مِيدِيتِيرِينِيَان',
        ar: 'كان الفينيقيون تجاراً وبحارة ماهرين في حوض البحر الأبيض المتوسط.',
        ipa: '/ðə fəˈnɪʃ.ənz wɜː skɪld ˈtreɪ.dəz ænd ˈseɪ.ləz əv ðə ˌmed.ɪ.tərˈeɪ.ni.ən/',
        context: 'جملة نمط B — النشاط التجاري والملاحي للفينيقيين وتأسيسهم الموانئ على الساحل الجزائري.'
      },
      {
        id: 's3as_lit_u1_s25',
        num: '[S25]',
        en: 'Many ancient cities have been discovered under modern ones.',
        nhqra: 'مِينِي إِينْشِينْت سِيتِيز هَاڤ بِين دِيسْكَڤِرْد أَنْدِر مُودِيرْن وَانْز',
        ar: 'اكتُشفت العديد من المدن القديمة مدفونة تحت المدن الحديثة.',
        ipa: '/ˈmen.i ˈeɪn.ʃənt ˈsɪt.iz hæv biːn dɪˈskʌv.əd ˈʌn.də ˈmɒd.ən wʌnz/',
        context: 'جملة نمط B — المبني للمجهول في الحاضر التام (have been discovered) للحديث عن الاكتشافات الأثرية التراكمية.'
      },
      {
        id: 's3as_lit_u1_s26',
        num: '[S26]',
        en: 'Timgad and Djémila are two important Roman cities in Algeria.',
        nhqra: 'تِيمْغَاد آند جْمِيلَا آر تُو إِيمْپُورْتَانْت رُومَان سِيتِيز إِن أَلْجِيرِيَا',
        ar: 'تيمقاد وجميلة هما مدينتان رومانيتان مهمتان في الجزائر.',
        ipa: '/tɪmˈɡæd ænd dʒeˈmiː.lə ɑː tuː ɪmˈpɔː.tənt ˈrəʊ.mən ˈsɪt.iz ɪn ælˈdʒɪə.ri.ə/',
        context: 'جملة نمط B — مدينتا تيمقاد وجميلة الأثريتان المصنفتان ضمن التراث العالمي لليونسكو.'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: Sentence Bank (Type C) — الجمل التحليلية والفلسفية المتقدمة
  // =========================================================================
  {
    id: 's3as_lit_u1_l3_sentence_bank_c',
    name: '03 - Sentence Bank (Type C): Advanced Analytical & Cultural Perspectives',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 1: Ancient Civilizations',
    icon: '🏺',
    description: 'الجمل التحليلية والفلسفية المتقدمة (Type C) المركبة ذات الروابط المنطقية (Although, When, The preservation of, If, The invention of) حول حماية التراث والاعتزاز بالهوية الحضارية وإسهامات الإنسان القديم في تشكيل العالم المعاصر.',
    academicModule: 'Unit 1: Exploring the Past • Complex Argumentative Structures (5 Sentences Type C)',
    academicSource: 'New Prospects 3AS — Unit 1: Ancient Civilizations (Advanced Analytical Bank)',
    grammarNotes: 'الروابط المركبة (Concession: Although; Temporal: When; Conditional Type 2: If + past simple, would + stem) وبناء الجمل الطويلة المتوازنة.',
    practiceTip: 'هذه الجمل ترفع علامة المقال في البكالوريا (Language & Style) من المتوسط إلى الممتاز بفضل ثرائها التركيبي.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u1_s10',
        num: '[S10]',
        en: 'Although modern technology has changed our daily life almost completely, the wisdom, art, and architectural achievements of ancient peoples continue to inspire scientists, artists, and historians from every corner of the world.',
        nhqra: 'أُولْذُو مُودِيرْن تِكْنُولُوجِي هَاز تْشِينْجْد آوِر دِيلِي لَايڤ أُولْمُوسْت كُومْپـلِيتْلِي، ذَا وِيزْدَمْ، آرْت، آند آرْكِيتِكْتْشُرَال أَشِيڤْمِينْتس أُوڤ إِينْشِينْت پِيپُول كُونْتِينْيُو تُو إِنْسْپَايِر سَايَنْتِيسْتس، آرْتِيسْتس، آند هِيسْتُورِيَانز فْرُوم إِڤْرِي كُورْنِر أُوڤ ذَا وِيرْلْد',
        ar: 'على الرغم من أن التكنولوجيا الحديثة قد غيّرت حياتنا اليومية بشكل شبه كامل، فإن حكمة وفنون وإنجازات الشعوب القديمة المعمارية ما تزال تلهم العلماء والفنانين والمؤرخين من شتى بقاع الأرض.',
        ipa: '/ɔːlˈðəʊ ˈmɒd.ən tekˈnɒl.ə.dʒi hæz tʃeɪndʒd ˈaʊə ˈdeɪ.li laɪf ˈɔːl.məʊst kəmˈpliːt.li ðə ˈwɪz.dəm ɑːt ænd ˌɑː.kɪˈtek.tʃər.əl əˈtʃiːv.mənts əv ˈeɪn.ʃənt ˈpiː.pəl kənˈtɪn.juː tuː ɪnˈspaɪə ˈsaɪən.tɪsts ˈɑː.tɪsts ænd hɪˈstɔː.ri.ənz frəm ˈev.ri ˈkɔː.nər əv ðə wɜːld/',
        context: 'جملة نمط C (تحليلية واستدراكية) — توظيف أداة الاستدراك (Although) لبيان أسبقية الإرث المعماري والفني القديم على التطور التكنولوجي.'
      },
      {
        id: 's3as_lit_u1_s11',
        num: '[S11]',
        en: 'When we study the history of ancient civilizations such as Egypt, Greece, Rome, and the Numidian kingdoms of North Africa, we discover that human beings have always shared the same fundamental dreams of beauty, knowledge, and power.',
        nhqra: 'وِين وِي سْتَادِي ذَا هِيسْتُورِي أُوڤ إِينْشِينْت سِيڤِيلَايزِيشَنز سَاتش أَز إِيجِيبْت، غْرِيس، رُوم، آند ذَا نْيُومِيدِيَان كِينغْدُومز أُوڤ نُورث أَفْرِيكَا، وِي دِيسْكَڤِر ذَات هْيُومَان بِينغْز هَاڤ أُولْوِيز شِيرْد ذَا سِيم فَانْدَامِينْتَال دْرِيمْز أُوڤ بْيُوتِي، نُولِيدْج، آند پَاوِر',
        ar: 'عندما ندرس تاريخ الحضارات القديمة كحضارة مصر واليونان وروما والممالك النوميدية في شمال إفريقيا، نكتشف أن البشر قد تشاركوا دوماً نفس الأحلام الجوهرية في الجمال والمعرفة والسلطة.',
        ipa: '/wen wiː ˈstʌd.i ðə ˈhɪs.tər.i əv ˈeɪn.ʃənt ˌsɪv.əl.aɪˈzeɪ.ʃənz sʌtʃ æz ˈiː.dʒɪpt ɡriːs rəʊm ænd ðə njuːˈmɪd.i.ən ˈkɪŋ.dəmz əv nɔːθ ˈæf.rɪ.kə wiː dɪˈskʌv.ər ðæt ˈhjuː.mən ˈbiː.ɪŋz hæv ˈɔːl.weɪz ʃeəd ðə seɪm ˌfʌn.dəˈmen.təl driːmz əv ˈbjuː.ti ˈnɒl.ɪdʒ ænd ˈpaʊ.ər/',
        context: 'جملة نمط C — توظيف الأسلوب الاستقرائي المقارن لربط المشترك الإنساني بين الحضارات المتوسطية والمملكة النوميدية.'
      },
      {
        id: 's3as_lit_u1_s12',
        num: '[S12]',
        en: 'The preservation of cultural heritage is not only a matter of national pride; it is also a way of teaching young generations that their identity is rooted in the achievements of those who lived before them.',
        nhqra: 'ذَا پْرِيزِيرْڤِيشَن أُوڤ كَالْتْشُرَال هِيرِيتِيدْج إِز نُوت أُونْلِي إِ مَاتِر أُوڤ نَاشُونَال پْرَايْد؛ إِت إِز أُولْسُو إِ وِي أُوڤ تِيتشِينغ يَانغ جِينِيرِيشَنز ذَات ذِير آيْدِينْتِيتِي إِز رُوتِد إِن ذِي أَشِيڤْمِينْتس أُوڤ ذُوز هُو لِيڤْد بِيفُور ذِيم',
        ar: 'إن الحفاظ على التراث الثقافي ليس مجرد مسألة فخر وطني فحسب؛ بل هو أيضاً وسيلة لتعليم الأجيال الشابة أن هويتهم متجذرة في إنجازات أولئك الذين عاشوا قبلهم.',
        ipa: '/ðə ˌprez.əˈveɪ.ʃən əv ˈkʌl.tʃər.əl ˈher.ɪ.tɪdʒ ɪz nɒt ˈəʊn.li ə ˈmæt.ər əv ˈnæʃ.ən.əl praɪd ɪt ɪz ˈɔːl.səʊ ə weɪ əv ˈtiː.tʃɪŋ jʌŋ ˌdʒen.əˈreɪ.ʃənz ðæt ðeər aɪˈden.tə.ti ɪz ˈruː.tɪd ɪn ðiː əˈtʃiːv.mənts əv ðəʊz huː lɪvd bɪˈfɔː ðem/',
        context: 'جملة نمط C — توظيف التركيب البلاغي المتلازم (Not only ... but also) لبيان البعد القيمي والتربوي لصيانة التراث.'
      },
      {
        id: 's3as_lit_u1_s27',
        num: '[S27]',
        en: 'If young Algerians learned more about the glorious history of their country, they would probably feel prouder of their identity and more motivated to contribute to its future.',
        nhqra: 'إِف يَانغ أَلْجِيرِيَانز لِيرْنْد مُور أَبَاوْت ذَا غْلُورِيَاس هِيسْتُورِي أُوڤ ذِير كَانْتْرِي، ذِي وُود پْرُوبَابْلِي فِيل پْرَاوْدِر أُوڤ ذِير آيْدِينْتِيتِي آند مُور مُوتِيڤِيتِد تُو كُونْتْرِيبْيُوت تُو إِتْس فْيُوتْشُر',
        ar: 'لو تعلم الشباب الجزائريون المزيد عن التاريخ المجيد لبلدهم، لشعروا على الأرجح باعتزاز أكبر بهويتهم ودافعية أعمق للمساهمة في بناء مستقبله.',
        ipa: '/ɪf jʌŋ ælˈdʒɪə.ri.ənz lɜːnd mɔːr əˈbaʊt ðə ˈɡlɔː.ri.əs ˈhɪs.tər.i əv ðeər ˈkʌn.tri ðeɪ wʊd ˈprɒb.ə.bli fiːl ˈpraʊ.dər əv ðeər aɪˈden.tə.ti ænd mɔː ˈməʊ.tɪ.veɪ.tɪd tuː kənˈtrɪb.juːt tuː ɪts ˈfjuː.tʃər/',
        context: 'جملة نمط C — الجملة الشرطية التخيلية (Conditional Type 2: If + past simple, would + verb) لتعزيز الوعي التاريخي لدى الشباب.'
      },
      {
        id: 's3as_lit_u1_s28',
        num: '[S28]',
        en: 'The invention of writing in Mesopotamia, the construction of the pyramids in Egypt, and the legal systems of ancient Rome are all examples of how ancient peoples shaped the world we live in today.',
        nhqra: 'ذِي إِنْڤِينْشَن أُوڤ رَايتِينغ إِن مِيسُوـپُوتِيمْيَا، ذَا كُونْسْتْرَاكْشَن أُوڤ ذَا پِيرَامِيدْز إِن إِيجِيبْت، آند ذَا لِيغَال سِيسْتِمْز أُوڤ إِينْشِينْت رُوم آر أُول إِغْزَامْپُولز أُوڤ هَاو إِينْشِينْت پِيپُول شِيپْت ذَا وِيرْلْد وِي لِيڤ إِن تُودِي',
        ar: 'إن اختراع الكتابة في بلاد الرافدين، وبناء الأهرامات في مصر، والأنظمة القانونية في روما القديمة هي كلها أمثلة على الكيفية التي شكّل بها القدماء العالم الذي نعيش فيه اليوم.',
        ipa: '/ði ɪnˈven.ʃən əv ˈraɪ.tɪŋ ɪn ˌmes.ə.pəˈteɪ.mi.ə ðə kənˈstrʌk.ʃən əv ðə ˈpɪr.ə.mɪdz ɪn ˈiː.dʒɪpt ænd ðə ˈliː.ɡəl ˈsɪs.təmz əv ˈeɪn.ʃənt rəʊm ɑːr ɔːl ɪɡˈzɑːm.pəlz əv haʊ ˈeɪn.ʃənt ˈpiː.pəl ʃeɪpt ðə wɜːld wiː lɪv ɪn təˈdeɪ/',
        context: 'جملة نمط C — سرد الإنجازات التأسيسية المتوازية (Parallel Structure: invention, construction, systems) وأثرها المعاصر.'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: Sentence Bank (Types D & E) — أسئلة الاستقصاء التاريخي والنقاش الصفي
  // =========================================================================
  {
    id: 's3as_lit_u1_l4_sentence_bank_de',
    name: '04 - Sentence Bank (Types D & E): Inquiry Questions & Historical Debate Prompts',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 1: Ancient Civilizations',
    icon: '💬',
    description: 'أسئلة الاستقصاء التاريخي المباشر (Type D) ومحاور النقاش الصفي والحجاج الفكري (Type E) حول المقارنة بين الحضارات القديمة والحديثة، دور السياحة في صيانة المعالم، وأخلاقيات استرجاع القطع الأثرية إلى بلدانها الأصلية.',
    academicModule: 'Unit 1: Exploring the Past • Inquiry & Critical Discussion (15 Sentences Types D & E)',
    academicSource: 'New Prospects 3AS — Unit 1: Ancient Civilizations (Discussion & Debate)',
    grammarNotes: 'صيغ الاستفهام التحليلي المفتوح (Wh- Questions: What, Why, How) وأفعال التوجيه الحجاجي (Discuss, Compare, Explain, Analyze).',
    practiceTip: 'تدرب على الإجابة عن أسئلة Type E بنقاط حجاجية متقابلة (Pros & Cons) لتكون جاهزاً لأي موضوع غير متوقع في البكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u1_s13',
        num: '[S13]',
        en: 'What is the most famous ancient civilization in your opinion?',
        nhqra: 'وَات إِز ذَا مُوسْت فِيمَاس إِينْشِينْت سِيڤِيلَايزِيشَن إِن يُور أُوڤِينْيُون؟',
        ar: 'ما هي أشهر حضارة قديمة في رأيك؟',
        ipa: '/wɒt ɪz ðə məʊst ˈfeɪ.məs ˈeɪn.ʃənt ˌsɪv.əl.aɪˈzeɪ.ʃən ɪn jɔːr əˈpɪn.jən/',
        context: 'سؤال نمط D (استقصائي) — إبداء الرأي الشخصي حول الحضارات التاريخية الأشهر.'
      },
      {
        id: 's3as_lit_u1_s14',
        num: '[S14]',
        en: 'Why are the Egyptian pyramids considered a wonder of the world?',
        nhqra: 'وَاي آر ذِي إِيجِيبْشَن پِيرَامِيدْز كُونْسِيدِرْد إِ وَانْدِر أُوڤ ذَا وِيرْلْد؟',
        ar: 'لماذا تُعتبر الأهرامات المصرية إحدى عجائب الدنيا؟',
        ipa: '/waɪ ɑː ði ɪˈdʒɪp.ʃən ˈpɪr.ə.mɪdz kənˈsɪd.əd ə ˈwʌn.dər əv ðə wɜːld/',
        context: 'سؤال نمط D — تعليل الإعجاز الهندسي والمعماري للأهرامات.'
      },
      {
        id: 's3as_lit_u1_s15',
        num: '[S15]',
        en: 'Can you name an Algerian historical site that you would like to visit?',
        nhqra: 'كَان يُو نِيم أَن أَلْجِيرِيَان هِيسْتُورِيكَال سَايت ذَات يُو وُود لَايْك تُو ڤِيزِيت؟',
        ar: 'هل يمكنك تسمية موقع تاريخي جزائري ترغب في زيارته؟',
        ipa: '/kæn juː neɪm ən ælˈdʒɪə.ri.ən hɪˈstɒr.ɪ.kəl saɪt ðæt juː wʊd laɪk tuː ˈvɪz.ɪt/',
        context: 'سؤال نمط D — ربط المكتسبات المعرفية بالمواقع الأثرية الوطنية (تيمقاد، جميلة، تيبازة، قسنطينة).'
      },
      {
        id: 's3as_lit_u1_s16',
        num: '[S16]',
        en: 'How do archaeologists know what happened thousands of years ago?',
        nhqra: 'هَاو دُو آرْكِيُولُوجِيسْتس نُو وَات هَاپِينْد ثَاوْزَانْدز أُوڤ يِيرْز أَغُو؟',
        ar: 'كيف يعرف علماء الآثار ما حدث منذ آلاف السنين؟',
        ipa: '/haʊ duː ˌɑː.kiˈɒl.ə.dʒɪsts nəʊ wɒt ˈhæp.ənd ˈθaʊ.zəndz əv jɪəz əˈɡəʊ/',
        context: 'سؤال نمط D — المنهجية العلمية لعلم الآثار وفحص الكربون المشع وتحليل النقوش.'
      },
      {
        id: 's3as_lit_u1_s17',
        num: '[S17]',
        en: 'What can we learn from studying ancient civilizations?',
        nhqra: 'وَات كَان وِي لِيرْن فْرُوم سْتَادِيِينغ إِينْشِينْت سِيڤِيلَايزِيشَنز؟',
        ar: 'ما الذي يمكننا تعلمه من دراسة الحضارات القديمة؟',
        ipa: '/wɒt kæn wiː lɜːn frəm ˈstʌd.i.ɪŋ ˈeɪn.ʃənt ˌsɪv.əl.aɪˈzeɪ.ʃənz/',
        context: 'سؤال نمط D — استخلاص الدروس والعبر التاريخية لتفادي أخطاء الماضي.'
      },
      {
        id: 's3as_lit_u1_s18',
        num: '[S18]',
        en: 'Discuss with your classmate whether modern civilization is better than ancient civilizations.',
        nhqra: 'دِيسْكَاس وِذ يُور كـلَاسْمِيت وِذِر مُودِيرْن سِيڤِيلَايزِيشَن إِز بَاتِر ذَان إِينْشِينْت سِيڤِيلَايزِيشَنز',
        ar: 'ناقش مع زميلك ما إذا كانت الحضارة الحديثة أفضل من الحضارات القديمة.',
        ipa: '/dɪˈskʌs wɪð jɔː ˈklɑːs.meɪt ˈweð.ər ˈmɒd.ən ˌsɪv.əl.aɪˈzeɪ.ʃən ɪz ˈbet.ər ðæn ˈeɪn.ʃənt ˌsɪv.əl.aɪˈzeɪ.ʃənz/',
        context: 'محور نقاش نمط E — المقارنة الجدلية بين الراحة التكنولوجية الحديثة والأصالة الروحية والمعمارية القديمة.'
      },
      {
        id: 's3as_lit_u1_s19',
        num: '[S19]',
        en: 'Compare the Egyptian civilization with the Numidian civilization in North Africa.',
        nhqra: 'كُومْپِير ذِي إِيجِيبْشَن سِيڤِيلَايزِيشَن وِذ ذَا نْيُومِيدِيَان سِيڤِيلَايزِيشَن إِن نُورث أَفْرِيكَا',
        ar: 'قارن بين الحضارة المصرية والحضارة النوميدية في شمال إفريقيا.',
        ipa: '/kəmˈpeər ði ɪˈdʒɪp.ʃən ˌsɪv.əl.aɪˈzeɪ.ʃən wɪð ðə njuːˈmɪd.i.ən ˌsɪv.əl.aɪˈzeɪ.ʃən ɪn nɔːθ ˈæf.rɪ.kə/',
        context: 'محور نقاش نمط E — المقارنة الحضارية الإقليمية بين ضفاف النيل والمرتفعات المغاربية.'
      },
      {
        id: 's3as_lit_u1_s20',
        num: '[S20]',
        en: 'Explain why heritage sites should be protected by international law.',
        nhqra: 'إِكْسْپـلِين وَاي هِيرِيتِيدْج سَايتس شُود بِي پْرُوتِيكْتِد بَاي إِنْتِيرنَاشُونَال لُو',
        ar: 'اشرح لماذا يجب حماية المواقع التراثية بموجب القانون الدولي.',
        ipa: '/ɪkˈspleɪn waɪ ˈher.ɪ.tɪdʒ saɪts ʃʊd biː prəˈtek.tɪd baɪ ˌɪn.təˈnæʃ.ən.əl lɔː/',
        context: 'محور نقاش نمط E — المسؤولية الدولية المشتركة لحماية التراث العالمي (اتفاقيات اليونسكو).'
      },
      {
        id: 's3as_lit_u1_s29',
        num: '[S29]',
        en: 'Name three ancient civilizations that still influence modern life.',
        nhqra: 'نِيم ثْرِي إِينْشِينْت سِيڤِيلَايزِيشَنز ذَات سْتِيل إِنْفـلُوِينس مُودِيرْن لَايڤ',
        ar: 'اذكر ثلاث حضارات قديمة لا تزال تؤثر في الحياة المعاصرة.',
        ipa: '/neɪm θriː ˈeɪn.ʃənt ˌsɪv.əl.aɪˈzeɪ.ʃənz ðæt stɪl ˈɪn.flu.əns ˈmɒd.ən laɪf/',
        context: 'سؤال نمط D — استحضار إسهامات الإغريق (الديمقراطية)، الرومان (القانون)، وبابل (الكتابة والتقويم).'
      },
      {
        id: 's3as_lit_u1_s30',
        num: '[S30]',
        en: 'What happened to the great library of Alexandria?',
        nhqra: 'وَات هَاپِينْد تُو ذَا غْرِيت لَايْبْرَارِي أُوڤ أَلِكْسَانْدْرِيَا؟',
        ar: 'ما الذي حدث لمكتبة الإسكندرية العظيمة؟',
        ipa: '/wɒt ˈhæp.ənd tuː ðə ɡreɪt ˈlaɪ.brər.i əv ˌæl.ɪɡˈzɑːn.dri.ə/',
        context: 'سؤال نمط D — مأساة احتراق مكتبة الإسكندرية وفقدان جانب هائل من المخطوطات والعلوم الإنسانية.'
      },
      {
        id: 's3as_lit_u1_s31',
        num: '[S31]',
        en: 'Why did ancient civilizations build pyramids and temples?',
        nhqra: 'وَاي دِيد إِينْشِينْت سِيڤِيلَايزِيشَنز بِيلْد پِيرَامِيدْز آند تِيمْپُولز؟',
        ar: 'لماذا قامت الحضارات القديمة ببناء الأهرامات والمعابد؟',
        ipa: '/waɪ dɪd ˈeɪn.ʃənt ˌsɪv.əl.aɪˈzeɪ.ʃənz bɪld ˈpɪr.ə.mɪdz ænd ˈtem.pəlz/',
        context: 'سؤال نمط D — الدوافع الدينية والجنائزية والسياسية وراء تشييد الصروح العملاقة.'
      },
      {
        id: 's3as_lit_u1_s32',
        num: '[S32]',
        en: 'How can tourism help protect ancient monuments?',
        nhqra: 'هَاو كَان تُورِيزِم هِيلْپ پْرُوتِيكْت إِينْشِينْت مُونْيُومِينْتس؟',
        ar: 'كيف يمكن للسياحة أن تساعد في حماية المعالم القديمة؟',
        ipa: '/haʊ kæn ˈtʊə.rɪ.zəm help prəˈtekt ˈeɪn.ʃənt ˈmɒn.jə.mənts/',
        context: 'سؤال نمط D — الموازنة بين العائدات الاقتصادية للسياحة الثقافية وتكاليف الترميم والصيانة.'
      },
      {
        id: 's3as_lit_u1_s33',
        num: '[S33]',
        en: 'Analyze the role of ancient trade routes in connecting different civilizations.',
        nhqra: 'أَنَالَايز ذَا رُول أُوڤ إِينْشِينْت تْرِيد رُوتس إِن كُونِيكْتِينغ دِيفْرِينْت سِيڤِيلَايزِيشَنز',
        ar: 'حلل دور طرق التجارة القديمة في ربط مختلف الحضارات ببعضها.',
        ipa: '/ˈæn.əl.aɪz ðə rəʊl əv ˈeɪn.ʃənt treɪd ruːts ɪn kəˈnek.tɪŋ ˈdɪf.ər.ənt ˌsɪv.əl.aɪˈzeɪ.ʃənz/',
        context: 'محور نقاش نمط E — طريق الحرير وطرق القوافل الصحراوية كشرايين للتبادل الفكري والسلعي.'
      },
      {
        id: 's3as_lit_u1_s34',
        num: '[S34]',
        en: 'Discuss whether museums should return ancient artifacts to their countries of origin.',
        nhqra: 'دِيسْكَاس وِذِر مْيُوزِيَمز شُود رِيتِيرْن إِينْشِينْت آرْتِيفَاكْتس تُو ذِير كَانْتْرِيز أُوڤ أُورِيجِين',
        ar: 'ناقش ما إذا كان ينبغي للمتاحف إعادة القطع الأثرية القديمة إلى بلدانها الأصلية.',
        ipa: '/dɪˈskʌs ˈweð.ər mjuːˈziː.əmz ʃʊd rɪˈtɜːn ˈeɪn.ʃənt ˈɑː.tɪ.fækts tuː ðeər ˈkʌn.triz əv ˈɒr.ɪ.dʒɪn/',
        context: 'محور نقاش نمط E — قضية العدالة التاريخية واسترداد الآثار المنهوبة في فترات الاستعمار.'
      },
      {
        id: 's3as_lit_u1_s35',
        num: '[S35]',
        en: 'Explain how the discovery of Tutankhamun\'s tomb changed modern archaeology.',
        nhqra: 'إِكْسْپـلِين هَاو ذَا دِيسْكَڤِرِي أُوڤ تُوتَانْخَامُونز تُوم تْشِينْجْد مُودِيرْن آرْكِيُولُوجِي',
        ar: 'اشرح كيف غيّر اكتشاف مقبرة توت عنخ آمون ملامح علم الآثار الحديث.',
        ipa: '/ɪkˈspleɪn haʊ ðə dɪˈskʌv.ər.i əv ˌtuː.tən.kɑːˈmuːnz tuːm tʃeɪndʒd ˈmɒd.ən ˌɑː.kiˈɒl.ə.dʒi/',
        context: 'محور نقاش نمط E — الاكتشاف الأثري لعام 1922 على يد هوارد كارتر ودوره في تأسيس تقنيات الحفر والتوثيق الحديثة.'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: BAC Reading Comprehension — نص ملتقى الحضارات في الجزائر وأسئلة الفهم (Q1)
  // =========================================================================
  {
    id: 's3as_lit_u1_l5_bac_reading_q1',
    name: '05 - BAC Reading Comprehension: Algeria at the Crossroads of Civilizations (Q1)',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 1: Ancient Civilizations',
    icon: '📑',
    description: 'نص البكالوريا النموذجي حول ملتقى الحضارات في الجزائر (الممالك الأمازيغية النوميدية، الاحتلال الروماني وتيمقاد، والفتح العربي الإسلامي) وأسئلة الفهم والتحليل الأربعة المقررة.',
    academicModule: 'BAC Examination Reading Comprehension • Part One: Reading & Interpreting (Q1: a, b, c, d)',
    academicSource: 'New Prospects 3AS — Unit 1: Ancient Civilizations (Official BAC Exam Text & Model Answers)',
    grammarNotes: 'منهجية الإجابة الدقيقة على أسئلة الفهم (Wh- Questions): استخراج المعلومة مباشرة من النص، وتلخيص الفكرة في فقرة متماسكة.',
    practiceTip: 'في السؤال (d)، التزم بالحجم المحدد (8-10 أسطر) واستخدم روابط التعليل (because, since, due to) والأمثلة الواقعية.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u1_bac_q1a',
        num: '[BAC-Q1.a]',
        en: 'Which peoples inhabited Algeria before the Romans? According to the text, long before the Romans, Algeria was inhabited by the Berbers, who founded powerful kingdoms such as Numidia and Mauretania.',
        nhqra: 'وِيتش پِيپُولز إِنْهَابِيتِد أَلْجِيرِيَا بِيفُور ذَا رُومَانز؟ أَكُورْدِينغ تُو ذَا تِيكْسْت، لُونغ بِيفُور ذَا رُومَانز، أَلْجِيرِيَا وُوز إِنْهَابِيتِد بَاي ذَا بِيرْبِيرْز، هُو فَاوْنْدِد پَاوِيرفُول كِينغْدُومز سَاتش أَز نْيُومِيدِيَا آند مُورِيتَانْيَا',
        ar: 'السؤال (أ): من هي الشعوب التي سكنت الجزائر قبل الرومان؟ — الجواب النموذجي: وفقاً للنص، سكن الجزائر قبل الرومان بوقت طويل الأمازيغ، الذين أسسوا ممالك قوية مثل نوميديا وموريطانيا.',
        ipa: '/wɪtʃ ˈpiː.pəlz ɪnˈhæb.ɪ.tɪd ælˈdʒɪə.ri.ə bɪˈfɔː ðə ˈrəʊ.mənz/',
        context: 'سؤال فهم مباشر من النص (Comprehension Question): التدرب على تحديد الفاعل والزمن التاريخي بدقة دون تحوير.'
      },
      {
        id: 's3as_lit_u1_bac_q1b',
        num: '[BAC-Q1.b]',
        en: 'Name two Roman ruins mentioned in the text: The text mentions Timgad, Djémila, and Tipaza as impressive Roman ruins left behind in North Africa.',
        nhqra: 'نِيم تُو رُومَان رُوِينْز مِينْشِينْد إِن ذَا تِيكْسْت: ذَا تِيكْسْت مِينْشِينز تِيمْغَاد، جْمِيلَا، آند تِيپَازَا أَز إِيمْپْرِيسِيڤ رُومَان رُوِينْز لِيفْت بِيهَايْنْد إِن نُورث أَفْرِيكَا',
        ar: 'السؤال (ب): اذكر معلمين من الأطلال الرومانية المذكورة في النص: — الجواب النموذجي: يذكر النص تيمقاد وجميلة وتيبازة كأطلال رومانية مهيبة متبقية في شمال إفريقيا.',
        ipa: '/neɪm tuː ˈrəʊ.mən ˈruː.ɪnz ˈmen.ʃənd ɪn ðə tekst/',
        context: 'سؤال استخراج المعطيات (Scanning & Locating): استخراج الأسماء الجغرافية الصحيحة المذكورة حرفياً في النص.'
      },
      {
        id: 's3as_lit_u1_bac_q1c',
        num: '[BAC-Q1.c]',
        en: 'What did the Arab conquest bring to Algeria? The Arab conquest brought Islam and the Arabic language, which became the fundamental cornerstone of modern Algerian identity.',
        nhqra: 'وَات دِيد ذِي أَرَاب كُونْكْوِيسْت بْرِينغ تُو أَلْجِيرِيَا؟ ذِي أَرَاب كُونْكْوِيسْت بْرُوت إِسْلَام آند ذِي أَرَابِيك لَانْغْوِيدْج، وِيتش بِيكِيم ذَا فَانْدَامِينْتَال كُورْنِرْسْتُون أُوڤ مُودِيرْن أَلْجِيرِيَان آيْدِينْتِيتِي',
        ar: 'السؤال (ج): ماذا جلب الفتح العربي للجزائر؟ — الجواب النموذجي: جلب الفتح العربي الإسلام واللغة العربية، واللذين أصبحا الركيزة الأساسية للهوية الجزائرية المعاصرة.',
        ipa: '/wɒt dɪd ði ˈær.əb ˈkɒŋ.kwest brɪŋ tuː ælˈdʒɪə.ri.ə/',
        context: 'سؤال تلخيص الأثر الحضاري واللغوي والديني الوارد في خاتمة النص.'
      },
      {
        id: 's3as_lit_u1_bac_q1d',
        num: '[BAC-Q1.d]',
        en: 'Describe an ancient site you know and explain why it is important: Timgad is a remarkable Roman city located in Batna, eastern Algeria. Founded by Emperor Trajan around 100 AD, it features a grid urban plan, the Arch of Trajan, a grand theater, and well-preserved thermal baths. It is UNESCO-protected and serves as a testament to Algeria\'s rich historical crossroad.',
        nhqra: 'دِيسْكْرَايْب أَن إِينْشِينْت سَايت يُو نُو آند إِكْسْپـلِين وَاي إِت إِز إِيمْپُورْتَانْت: تِيمْغَاد إِز إِ رِيمَارْكَابُل رُومَان سِيتِي لُوكِيتِد إِن بَاتْنَا، إِيْسْتِيرْن أَلْجِيرِيَا...',
        ar: 'السؤال (د): في فقرة قصيرة (8-10 أسطر)، صف موقعاً أثرياً تعرفه واشرح أهميته: — نموذج تيمقاد: مدينة أثرية متميزة في باتنة أسسها الإمبراطور تراجان سنة 100م، تضم قوس النصر والمسرح الروماني والحمامات، ومصنفة كتراث عالمي لليونسكو شاهداً على عراقة الجزائر.',
        ipa: '/dɪˈskraɪb ən ˈeɪn.ʃənt saɪt juː nəʊ ænd ɪkˈspleɪn waɪ ɪt ɪz ɪmˈpɔː.tənt/',
        context: 'فقرة الإدماج الجزئي للبكالوريا (Text-Related Paragraph): وصف موقع أثري جزائري (الموقع، التأسيس، المعالم البارزة، والقيمة الحضارية).'
      }
    ]
  },

  // =========================================================================
  // الدرس 06: BAC Quotes Analysis & Written Production Strategy (Q2 & Q3)
  // =========================================================================
  {
    id: 's3as_lit_u1_l6_bac_quotes_writing_q2_q3',
    name: '06 - BAC Quotes Analysis & Written Production Strategy (Q2 & Q3)',
    category: 'السداسي الأول • 3AS شعبة آداب ولغات • Unit 1: Ancient Civilizations',
    icon: '✍️',
    description: 'تفكيك مقولة Marcus Garvey الفلسفية حول شجرة الجذور التاريخية وأسئلتها الثلاثة، مع المخططات التوجيهية لمواضيع التعبير الكتابي للبكالوريا (أهرامات مصر، آثار تيمقاد ككنز وطني، وأهمية علم الآثار).',
    academicModule: 'BAC Examination Written Production & Quote Analysis • Part Two (Q2 & Q3)',
    academicSource: 'New Prospects 3AS — Unit 1: Ancient Civilizations (Quote Analysis & Essay Guidelines)',
    grammarNotes: 'استعمال التشبيه البلاغي (Simile: like a tree without roots) وأدوات الإقناع الفلسفي، وتقسيم المقال إلى مقدمة وعرض وخاتمة متماسكة.',
    practiceTip: 'اختر موضوعاً واحداً من مواضيع Q3 واكتب مقالاً كاملاً من 120 إلى 150 كلمة مستعيناً برصيد الجمل والمصطلحات المكتسبة.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u1_bac_q2a',
        num: '[BAC-Q2.a]',
        en: 'Quote Analysis: "A people without the knowledge of their past history, origin, and culture is like a tree without roots." This metaphor means that history provides a nation with stability, identity, and moral nourishment. Just as a rootless tree collapses in the storm, a society detached from its heritage loses its sense of purpose and vulnerability to cultural erasure.',
        nhqra: 'كْوُوت أَنَالِيسِيس: إِ پِيپُول وِذَاوْت ذَا نُولِيدْج أُوڤ ذِير پَاسْت هِيسْتُورِي، أُورِيجِين، آند كَالْتْشُر إِز لَايْك إِ تْرِي وِذَاوْت رُوتس...',
        ar: 'تحليل المقولة: "إن شعباً يجهل تاريخه وماضيه وأصوله وثقافته كشجرة بلا جذور" — المعنى: يمثل التاريخ مصدر الاستقرار والهوية والتغذية المعنوية للأمم؛ فكما تسقط الشجرة الخالية من الجذور عند أول عاصفة، يفقد المجتمع المنقطع عن تراثه هويته ووجوده.',
        ipa: '/ə ˈpiː.pəl wɪˈðaʊt ðə ˈnɒl.ɪdʒ əv ðeə pɑːst ˈhɪs.tər.i/',
        context: 'سؤال تحليل المقولات الأدبية (Philosophical Quote Analysis): تفكيك الاستعارة البلاغية وشرح المغزى الإنساني بأسلوب التلميذ الخاص.'
      },
      {
        id: 's3as_lit_u1_bac_q2b',
        num: '[BAC-Q2.b]',
        en: 'Do you think history classes are important in school? History classes are absolutely vital because they do not merely recount dates; they foster critical thinking, instill patriotic citizenship, and teach students how civilizations rise, prosper, and overcome crises.',
        nhqra: 'دُو يُو ثِينْك هِيسْتُورِي كـلَاسِيز آر إِيمْپُورْتَانْت إِن سْكُول؟ هِيسْتُورِي كـلَاسِيز آر أَبْسُولُوتْلِي ڤَايْتَال بِيكُوز ذِي دُو نُوت مِيرْلِي رِيكَاوْنْت دِيتس...',
        ar: 'هل تعتقد أن حصص التاريخ مهمة في المدرسة؟ — الجواب والتبرير: حصص التاريخ بالغة الأهمية لأنها لا تقتصر على سرد التواريخ، بل تصقل التفكير النقدي، وتغرس المواطنة الإيجابية، وتعلم التلاميذ سنن ازدهار الأمم وتجاوز الأزمات.',
        ipa: '/duː juː θɪŋk ˈhɪs.tər.i ˈklɑː.sɪz ɑːr ɪmˈpɔː.tənt ɪn skuːl/',
        context: 'سؤال إبداء الرأي والتعليل (Justification of Opinion): تقديم حجج بيداغوجية وتربوية واضحة ومقنعة.'
      },
      {
        id: 's3as_lit_u1_bac_q2c',
        num: '[BAC-Q2.c]',
        en: 'Essay Outline: Why Algerian youth should learn more about the ancient civilizations of their country. 1) Introduction: Algeria\'s millennia-old historical continuum. 2) Body: Combating cultural alienation, drawing inspiration from Numidian resilience, and promoting national heritage globally. 3) Conclusion: Historical awareness as fuel for contemporary innovation.',
        nhqra: 'إِسِي آوْتْلَايْن: وَاي أَلْجِيرِيَان يُوث شُود لِيرْن مُور أَبَاوْت ذِي إِينْشِينْت سِيڤِيلَايزِيشَنز أُوڤ ذِير كَانْتْرِي...',
        ar: 'مخطط مقال (10-12 سطراً): لماذا ينبغي للشباب الجزائري معرفة المزيد عن حضارات بلدهم القديمة: مقدمة عن الامتداد التاريخي، وعرض يبرز محاربة التبعية والاستلهام من صمود نوميديا والتعريف بالتراث، وخاتمة تؤكد أن الوعي التاريخي ركيزة للإبداع.',
        ipa: '/waɪ ælˈdʒɪə.ri.ən juːθ ʃʊd lɜːn mɔːr əˈbaʊt ðə ˈeɪn.ʃənt ˌsɪv.əl.aɪˈzeɪ.ʃənz/',
        context: 'مخطط كتابة مقال مصغر للبكالوريا (Guided Writing Scheme) لترسيخ الهوية الوطنية لدى الناشئة.'
      },
      {
        id: 's3as_lit_u1_bac_q3a',
        num: '[BAC-Q3.a]',
        en: 'Written Production Topic A: The pyramids of Egypt: a wonder that still amazes the world. Key points: Built as eternal tombs for Pharaohs, architectural precision without modern machinery, alignment with astronomical constellations, and everlasting tourism appeal.',
        nhqra: 'رِيتن پْرُودَاكْشَن تُوپِيك إِي: ذَا پِيرَامِيدْز أُوڤ إيجِيبْت: إِ وَانْدِر ذَات سْتِيل أَمِيزِيز ذَا وِيرْلْد...',
        ar: 'موضوع التعبير (أ): أهرامات مصر: أعجوبة لا تزال تذهل العالم (120-150 كلمة): بناء مقابر أبدية للفراعنة، الدقة الهندسية المذهلة دون آلات حديثة، التوافق مع النجوم، والجاذبية السياحية الخالدة.',
        ipa: '/ðə ˈpɪr.ə.mɪdz əv ˈiː.dʒɪpt ə ˈwʌn.dər ðæt stɪl əˈmeɪ.zɪz ðə wɜːld/',
        context: 'موضوع التعبير الحر للبكالوريا (Topic 1): وصف الحضارة المصرية القديمة والإعجاز المعماري للأهرامات.'
      },
      {
        id: 's3as_lit_u1_bac_q3b',
        num: '[BAC-Q3.b]',
        en: 'Written Production Topic B: Why the ruins of Timgad are a treasure of Algerian heritage. Key points: Roman Colonia founded by Trajan, the grid design of Cardo and Decumanus, the amphitheater and library, preservation challenges, and national pride.',
        nhqra: 'رِيتن پْرُودَاكْشَن تُوپِيك بِي: وَاي ذَا رُوِينْز أُوڤ تِيمْغَاد آر إِ تْرِيجِر أُوڤ أَلْجِيرِيَان هِيرِيتِيدْج...',
        ar: 'موضوع التعبير (ب): لماذا تُعد أطلال تيمقاد كنزاً للتراث الجزائري (120-150 كلمة): مستعمرة رومانية بناها تراجان، التخطيط الشبكي، المسرح والمكتبة، تحديات الصيانة، ومصدر فخر وطني.',
        ipa: '/waɪ ðə ˈruː.ɪnz əv tɪmˈɡæd ɑːr ə ˈtreʒ.ər əv ælˈdʒɪə.ri.ən ˈher.ɪ.tɪdʒ/',
        context: 'موضوع التعبير الحر للبكالوريا (Topic 2): إبراز القيمة الأثرية والسياحية لمدينة تيمقاد الأثرية في الجزائر.'
      },
      {
        id: 's3as_lit_u1_bac_q3c',
        num: '[BAC-Q3.c]',
        en: 'Written Production Topic C: The importance of archaeology for understanding our past. Key points: Archaeology uncovers material truth beyond written biases, reconstructs daily lives of common people, safeguards cultural relics, and guides our collective future.',
        nhqra: 'رِيتن پْرُودَاكْشَن تُوپِيك سِي: ذِي إِيمْپُورْتَانس أُوڤ آرْكِيُولُوجِي فُور أَنْدِرْسْتَانْدِينغ آوِر پَاسْت...',
        ar: 'موضوع التعبير (ج): أهمية علم الآثار في فهم ماضينا الإنساني (120-150 كلمة): الكشف عن الحقائق المادية بعيداً عن تحيزات المؤرخين، إعادة إحياء تفاصيل الحياة اليومية، حماية القطع التراثية، واستشراف المستقبل.',
        ipa: '/ði ɪmˈpɔː.təns əv ˌɑː.kiˈɒl.ə.dʒi fɔːr ˌʌn.dəˈstæn.dɪŋ ˈaʊə pɑːst/',
        context: 'موضوع التعبير الحر للبكالوريا (Topic 3): الأهمية المنهجية والمعرفية لعلم الآثار في حفظ الذاكرة الإنسانية.'
      }
    ]
  }
];
