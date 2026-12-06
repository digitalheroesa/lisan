import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)
 * الكتاب المدرسي المعتمد: «New Prospects» — وزارة التربية الوطنية / الديوان الوطني للمطبوعات المدرسية ONPS
 * الوحدة الرابعة: Unit 4 — We Are a Family
 * الموضوع المحوري: Theme: Feelings, Emotions, Humour and Related Topics (المشاعر، العواطف، الفكاهة، والروابط الأسرية)
 * الشعبة: 3AS Lettres (شعبتا الآداب والفلسفة، واللغات الأجنبية)
 * السداسي: السداسي الثاني (Term 2 / Semester 2)
 */

export const SECONDARY_3AS_UNIT4_LETTRES_OFFICIAL_DOC = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)',
  educationalLevel: 'السنة الثالثة ثانوي (3AS) — شعبة الآداب والفلسفة واللغات الأجنبية',
  phase: 'الطور الثانوي • شهادة البكالوريا الرسمية',
  officialTextbook: 'New Prospects (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي New Prospects — السداسي الثاني (Unit 4: We Are a Family — Feelings & Emotions)',
  unitNumber: 4,
  unitTitleEn: 'Unit 4: We Are a Family',
  unitTitleAr: 'الوحدة الرابعة: نحن عائلة واحدة (المشاعر، العواطف، والفكاهة والروابط الإنسانية)',
  theme: 'Feelings, Emotions, Humour and Related Topics',
  stream: '3AS Lettres (شعبتا الآداب والفلسفة، واللغات الأجنبية)',
  term: 'السداسي الثاني (Semester 2 / Term 2)',
  totalCards: 55,
  competencies: [
    'استيعاب وضبط مفاهيم المشاعر الإنسانية (Emotions & Feelings) والذكاء العاطفي (Emotional Intelligence).',
    'التمييز المعجمي والدلالي الدقيق بين التعاطف السطحي (Sympathy) والتفهم الوجداني العميق (Empathy).',
    'إدراك الوظيفة النفسية والاجتماعية للفكاهة والدعابة الهادفة (Humour & Laughter) في تخفيف القلق والتوتر.',
    'تحليل بنية الروابط الأسرية الجزائرية والعربية التقليدية والمعاصرة وتحديات العصر الرقمي والتفكك الأسري.',
    'التحكم في أدوات الربط المركبة والاستدراكية والشرطية (Although, When, If Type 2) للتعبير عن المواقف الوجدانية.',
    'تحليل نصوص امتحانات البكالوريا الرسمية (BAC-style Reading Comprehension) حول جوهر العائلة ومخاطر العزلة.',
    'تفكيك المقولات الفلسفية والأدبية (مثل مقولة George Santayana الخالدة: "The family is one of nature\'s masterpieces").',
    'كتابة مقالات أدبية حجاجية متماسكة (Written Production) تتراوح بين 120 و150 كلمة حول تقاليد الأسرة الجزائرية، التفهم الوجداني، ومحاربة العزلة في العصر الحديث.'
  ]
};

export const secondary3ASUnit4LettresLessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: Focus on Vocabulary — المصطلحات العشرة الأساسية في العواطف والأسرة
  // =========================================================================
  {
    id: 's3as_lit_u4_l1_vocabulary_focus',
    name: '01 - Vocabulary Focus: Family Dynamics, Emotions & Human Bonds',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 4: Feelings & Emotions',
    icon: '❤️',
    description: 'المصطلحات العشرة الجوهرية للوحدة الرابعة من كتاب New Prospects: الأسرة، العاطفة، الشعور، حس الفكاهة، التعاطف، التماهي الوجداني، المودة، العلاقات الإنسانية، الوحدة والعزلة، والضحك العلاجي.',
    academicModule: 'Unit 4: We Are a Family • Vocabulary Focus (10 Terms & Examples)',
    academicSource: 'New Prospects 3AS — Unit 4: Feelings, Emotions and Humour (Vocabulary Focus)',
    grammarNotes: 'الاشتقاق الصرفي والدلالي: feel / feeling, emotion / emotional, humour / humorous, sympathize / sympathy / sympathetic, empathize / empathy / empathetic, lonely / loneliness, laugh / laughter.',
    practiceTip: 'فرّق بدقة بين Sympathy (الشفقة والمواساة) وEmpathy (أن تضع نفسك مكان الآخر وتشعر بألمه الفعلي).',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u4_v01',
        num: '[V01]',
        en: 'Family is the most important thing in life.',
        nhqra: 'فَامِلِي إِز ذَا مُوسْت إِيمْپُورْتَانْت ثِينْغ إِن لَايڤ',
        ar: 'العائلة هي أثمن وأهم شيء في حياة الإنسان.',
        ipa: '/ˈfæm.əl.i ɪz ðə məʊst ɪmˈpɔː.tənt θɪŋ ɪn laɪf/',
        context: 'مصطلح: family (عائلة، أسرة) — الخلية الاجتماعية والوجدانية الأساسية التي تحتضن الفرد وتمنحه الأمان والانتماء.'
      },
      {
        id: 's3as_lit_u4_v02',
        num: '[V02]',
        en: 'Love is the strongest emotion human beings can feel.',
        nhqra: 'لَاڤ إِز ذَا سْتْرُونْغِيست إِيمُوشَن هْيُومَان بِيِينغز كَان فِيل',
        ar: 'الحب هو أعمق وأقوى عاطفة يمكن للبشر أن يشعروا بها.',
        ipa: '/lʌv ɪz ðə ˈstrɒŋ.ɡɪst ɪˈməʊ.ʃən ˈhjuː.mən ˈbiː.ɪŋz kæn fiːl/',
        context: 'مصطلح: emotion (عاطفة، انفعال وجداني) — حالة نفسية وشعورية مركبة تصدر عن القلب والوجدان وتوجه السلوك البشري.'
      },
      {
        id: 's3as_lit_u4_v03',
        num: '[V03]',
        en: 'She tried to control her feelings.',
        nhqra: 'شِي تْرَايْد تُو كُونْتْرُول هِير فِيلِينغز',
        ar: 'حاولت جاهدة ضبط مشاعرها والتحكم في أحاسيسها.',
        ipa: '/ʃiː traɪd tuː kənˈtrəʊl hɜː ˈfiː.lɪŋz/',
        context: 'مصطلح: feeling (شعور، إحساس) — الإدراك الذاتي الواعي للحالات الوجدانية كالسرور أو الحزن أو القلق.'
      },
      {
        id: 's3as_lit_u4_v04',
        num: '[V04]',
        en: 'British humour is famous worldwide.',
        nhqra: 'بْرِيتِيش هْيُومِر إِز فِيمَاس وِيرْلْد وَايْد',
        ar: 'تشتهر الفكاهة البريطانية الذكية بانتشارها وشهرتها في جميع أنحاء العالم.',
        ipa: '/ˈbrɪt.ɪʃ ˈhjuː.mər ɪz ˈfeɪ.məs ˌwɜːldˈwaɪd/',
        context: 'مصطلح: humour (حس الفكاهة، الدعابة) — القدرة على إدراك المواقف المرحة والتعبير عنها بظرف ورشاقة ذهنية.'
      },
      {
        id: 's3as_lit_u4_v05',
        num: '[V05]',
        en: 'He showed sympathy to the grieving family.',
        nhqra: 'هِى شُود سِيمْپَاثِي تُو ذَا غْرِيڤِينغ فَامِلِي',
        ar: 'أبدى تعاطفاً ومواساة صادقة للعائلة المفجوعة في مصابها.',
        ipa: '/hiː ʃəʊd ˈsɪm.pə.θi tuː ðə ˈɡriː.vɪŋ ˈfæm.əl.i/',
        context: 'مصطلح: sympathy (تعاطف، شفقة ومواساة) — مشاعر الأسى والتضامن مع شخص يعاني من محنة أو حزن.'
      },
      {
        id: 's3as_lit_u4_v06',
        num: '[V06]',
        en: "Empathy helps us understand other people's pain.",
        nhqra: 'إِمْپَاثِي هِيلْپْس آس آنْدِرْسْتَانْد آَذِر پِيپُولز پِين',
        ar: 'يساعدنا التماهي الوجداني (التعاطف العميق) على فهم وتذوق آلام الآخرين ومشاركتهم إياها.',
        ipa: '/ˈem.pə.θi helps ʌs ˌʌn.dəˈstænd ˈʌð.ər ˈpiː.pəlz peɪn/',
        context: 'مصطلح: empathy (تماهٍ وجداني، تفهم نفسي عميق) — القدرة على تقمص مشاعر الآخرين ووضع النفس مكانهم تماماً.'
      },
      {
        id: 's3as_lit_u4_v07',
        num: '[V07]',
        en: 'Mothers show affection to their children every day.',
        nhqra: 'مَاذِرْز شُو أَفِيكْشَن تُو ذِير تْشِيلْدْرِين إِڤْرِي دِي',
        ar: 'تغمر الأمهات أطفالهن بالمودة والحنان والدفء كل يوم.',
        ipa: '/ˈmʌð.əz ʃəʊ əˈfek.ʃən tuː ðeə ˈtʃɪl.drən ˈev.ri deɪ/',
        context: 'مصطلح: affection (مودة، عطف، حنان) — مشاعر الحب الرقيقة واللطيفة المصحوبة بالرعاية والاهتمام الدائم.'
      },
      {
        id: 's3as_lit_u4_v08',
        num: '[V08]',
        en: 'Good relationships require trust and honesty.',
        nhqra: 'غُود رِيلِيشَنشِيپْس رِيكْوَايِر تْرَاسْت آند أُونِيسْتِي',
        ar: 'تتطلب العلاقات الإنسانية الطيبة والوطيدة الثقة المتبادلة والصدق التام.',
        ipa: '/ɡʊd rɪˈleɪ.ʃən.ʃɪps rɪˈkwaɪər trʌst ænd ˈɒn.ə.sti/',
        context: 'مصطلح: relationship (علاقة، صلة) — الرابطة التفاعلية والوجدانية التي تجمع بين الأقارب أو الأصدقاء أو الشركاء.'
      },
      {
        id: 's3as_lit_u4_v09',
        num: '[V09]',
        en: 'Loneliness can be very painful for elderly people.',
        nhqra: 'لُونْلِينِيس كَان بِي ڤِيرِي پِينْفُول فُور إِلْدِرْلِي پِيپُول',
        ar: 'يمكن للوحدة والعزلة الاجتماعية أن تكون مؤلمة وقاسية للغاية على كبار السن.',
        ipa: '/ˈləʊn.li.nəs kæn biː ˈver.i ˈpeɪn.fəl fɔːr ˈel.dəl.i ˈpiː.pəl/',
        context: 'مصطلح: loneliness (وحدة، عزلة وجدانية) — الشعور الحزين بالفراغ الداخلي وغياب الصحبة والتواصل الإنساني.'
      },
      {
        id: 's3as_lit_u4_v10',
        num: '[V10]',
        en: 'Laughter is the best medicine.',
        nhqra: 'لَافْتِر إِز ذَا بِيسْت مِيدِيسِين',
        ar: 'الضحك الصادق هو أنجع دواء وأفضل علاج لراحة النفس والبدن.',
        ipa: '/ˈlɑːf.tər ɪz ðə best ˈmed.ɪ.sən/',
        context: 'مصطلح: laughter (ضحك، مرح) — التعبير الصوتي والجسدي العفوي عن الفرح والسرور وتخفيف ضغوط الحياة.'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: Sentence Bank (Types A & B) — الروابط الأسرية والأثر النفسي للفكاهة
  // =========================================================================
  {
    id: 's3as_lit_u4_l2_sentence_bank_ab',
    name: '02 - Sentence Bank (Types A & B): Core Affections & Family Support',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 4: Feelings & Emotions',
    icon: '👨‍👩‍👧‍👦',
    description: 'الجمل التأسيسية المباشرة (Type A) والمركبة (Type B) حول أهمية الأسرة، التعبير عن العاطفة، الدعم في اللحظات الصعبة، الفكاهة في تخفيف القلق، دور الأسرة القوية في بناء المجتمع، وأثر الكلمة الطيبة.',
    academicModule: 'Unit 4: We Are a Family • Sentence Bank (15 Sentences Types A & B)',
    academicSource: 'New Prospects 3AS — Unit 4: Feelings, Emotions and Humour (Sentence Bank)',
    grammarNotes: 'الأفعال الشرطية والمقارنة: (should support, powerful way to reduce, allows us to feel, makes life much easier, produce strong societies, can change... into).',
    practiceTip: 'وظف الأفعال المعبرة عن المشاعر والأثر الوجداني في صياغة فقرات حجاجية متماسكة للبكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u4_s01',
        num: '[S01]',
        en: 'Family is important.',
        nhqra: 'فَامِلِي إِز إِيمْپُورْتَانْت',
        ar: 'العائلة ركيزة بالغة الأهمية.',
        ipa: '/ˈfæm.əl.i ɪz ɪmˈpɔː.tənt/',
        context: 'جملة نمط A (تأسيسية بسيطة) — التقرير المباشر للأهمية المحورية للأسرة في حياة الإنسان.'
      },
      {
        id: 's3as_lit_u4_s02',
        num: '[S02]',
        en: 'She showed affection.',
        nhqra: 'شِي شُود أَفِيكْشَن',
        ar: 'أظهرت مودة ولطفاً وعطفاً كبيراً.',
        ipa: '/ʃiː ʃəʊd əˈfek.ʃən/',
        context: 'جملة نمط A — التعبير عن المشاعر الوجدانية الرقيقة في الماضي البسيط.'
      },
      {
        id: 's3as_lit_u4_s03',
        num: '[S03]',
        en: 'He felt lonely.',
        nhqra: 'هِى فِيلْت لُونْلِي',
        ar: 'شعر بالوحدة والغربة والعزلة.',
        ipa: '/hiː felt ˈləʊn.li/',
        context: 'جملة نمط A — استخدام فعل الحواس والشعور (feel -> felt) متبوعاً بالصفة.'
      },
      {
        id: 's3as_lit_u4_s04',
        num: '[S04]',
        en: 'Laughter is healthy.',
        nhqra: 'لَافْتِر إِز هِيلْثِي',
        ar: 'الضحك والمرح أمر صحي ومفيد للبدن والنفس.',
        ipa: '/ˈlɑːf.tər ɪz ˈhel.θi/',
        context: 'جملة نمط A — الحقيقة البيولوجية والنفسية حول الفوائد الصحية للمرح.'
      },
      {
        id: 's3as_lit_u4_s05',
        num: '[S05]',
        en: 'Family members should support each other in difficult moments.',
        nhqra: 'فَامِلِي مِيمْبِرْز شُود سَاپُورْت إِيتش آَذِر إِن دِيفِيكَالْت مُومِينْتس',
        ar: 'ينبغي على أفراد الأسرة الواحدة مساندة ودعم بعضهم البعض في اللحظات والمواقف العصيبة.',
        ipa: '/ˈfæm.əl.i ˈmem.bəz ʃʊd səˈpɔːt iːtʃ ˈʌð.ər ɪn ˈdɪf.ɪ.kəlt ˈməʊ.mənts/',
        context: 'جملة نمط B (واجب وتضامن) — توظيف الفعل المساعد (should) للتعبير عن الواجب الأخلاقي للتكافل الأسري.'
      },
      {
        id: 's3as_lit_u4_s06',
        num: '[S06]',
        en: 'Humour is a powerful way to reduce stress and anxiety.',
        nhqra: 'هْيُومِر إِز إِ پَاوِيرْفُول وِي تُو رِيدْيُوس سْتْرِيس آند آنْغْزَايِتِي',
        ar: 'تُعد الفكاهة الهادفة وسيلة فعالة وقوية لتخفيف الضغوط النفسية والقلق والتوتر.',
        ipa: '/ˈhjuː.mər ɪz ə ˈpaʊə.fəl weɪ tuː rɪˈdʒuːs stres ænd æŋˈzaɪ.ə.ti/',
        context: 'جملة نمط B — الأثر النفسي والعلاجي للفكاهة في امتصاص الضغوط اليومية.'
      },
      {
        id: 's3as_lit_u4_s07',
        num: '[S07]',
        en: 'Empathy allows us to feel what other people are feeling.',
        nhqra: 'إِمْپَاثِي أَلَاوْز آس تُو فِيل وَات آَذِر پِيپُول آر فِيلِينغ',
        ar: 'يُتيح لنا التماهي الوجداني والتعاطف العميق أن نشعر بحقيقة ما يمر به الآخرون ويحسونه.',
        ipa: '/ˈem.pə.θi əˈlaʊz ʌs tuː fiːl wɒt ˈʌð.ər ˈpiː.pəl ɑː ˈfiː.lɪŋ/',
        context: 'جملة نمط B — تعريف دلالي متقدم للتفهم الوجداني (Empathy).'
      },
      {
        id: 's3as_lit_u4_s08',
        num: '[S08]',
        en: 'Loneliness affects millions of elderly people around the world.',
        nhqra: 'لُونْلِينِيس أَفِيكْتس مِيلْيُونز أُوڤ إِلْدِرْلِي پِيپُول أَرَاوْنْد ذَا وِيرْلْد',
        ar: 'تؤثر مشكلة الوحدة والعزلة على ملايين المسنين وكبار السن حول العالم.',
        ipa: '/ˈləʊn.li.nəs əˈfekts ˈmɪl.jənz əv ˈel.dəl.i ˈpiː.pəl əˈraʊnd ðə wɜːld/',
        context: 'جملة نمط B — البعد الإنساني والاجتماعي لظاهرة عزلة المسنين في المجتمعات المعاصرة.'
      },
      {
        id: 's3as_lit_u4_s09',
        num: '[S09]',
        en: 'A good sense of humour makes life much easier and more enjoyable.',
        nhqra: 'إِ غُود سِينْس أُوڤ هْيُومِر مِيكْس لَايڤ مَاتش إِيزِيِير آند مُور إِنْجُويَابُول',
        ar: 'يجعل التمتع بحس الفكاهة السليم الحياة أسهل بكثير وأكثر بهجة وإمتاعاً.',
        ipa: '/ə ɡʊd sens əv ˈhjuː.mər meɪks laɪf mʌtʃ ˈiː.zi.ər ænd mɔːr ɪnˈdʒɔɪ.ə.bəl/',
        context: 'جملة نمط B — صيغ المقارنة المعززة (much easier, more enjoyable) في وصف جودة الحياة.'
      },
      {
        id: 's3as_lit_u4_s21',
        num: '[S21]',
        en: 'He loves his sister.',
        nhqra: 'هِى لَاڤز هِيز سِيسْتِر',
        ar: 'هو يحب أخته ويعتز بها.',
        ipa: '/hiː lʌvz hɪz ˈsɪs.tər/',
        context: 'جملة نمط A — المحبة الأخوية النقية في نطاق الأسرة الواحدة.'
      },
      {
        id: 's3as_lit_u4_s22',
        num: '[S22]',
        en: 'She smiled at him.',
        nhqra: 'شِي سْمَايْلْد أَت هِيم',
        ar: 'ابتسمت له بود وترحاب.',
        ipa: '/ʃiː smaɪld æt hɪm/',
        context: 'جملة نمط A — الابتسامة كأبسط لغة للتواصل والمودة الإنسانية.'
      },
      {
        id: 's3as_lit_u4_s23',
        num: '[S23]',
        en: 'The child cried.',
        nhqra: 'ذَا تْشَايْلْد كْرَايْد',
        ar: 'بكى الطفل تعبيراً عن حزنه أو حاجته.',
        ipa: '/ðə tʃaɪld kraɪd/',
        context: 'جملة نمط A — البكاء كاستجابة وجدانية فطرية وطبيعية للإنسان.'
      },
      {
        id: 's3as_lit_u4_s24',
        num: '[S24]',
        en: 'Strong families produce strong societies.',
        nhqra: 'سْتْرُونْغ فَامِلِيز پْرُودْيُوس سْتْرُونْغ سُوسَايِتِيز',
        ar: 'الأسرة المتماسكة والقوية تُنشئ مجتمعات صلبة ومزدهرة.',
        ipa: '/strɒŋ ˈfæm.əl.iz prəˈdʒuːs strɒŋ səˈsaɪ.ə.tiz/',
        context: 'جملة نمط B — العلاقة السببية الجوهرية في علم الاجتماع بين صلاح الأسرة وقوة المجتمع.'
      },
      {
        id: 's3as_lit_u4_s25',
        num: '[S25]',
        en: 'A kind word can change a difficult day into a pleasant one.',
        nhqra: 'إِ كَايْنْد وِيرْد كَان تْشِينْج إِ دِيفِيكَالْت دِي إِنْتُو إِ پـلِيزَانْت وَان',
        ar: 'يمكن للكلمة الطيبة الرقيقة أن تحول يوماً شاقاً مليئاً بالصعاب إلى يوم بهيج ومريح.',
        ipa: '/ə kaɪnd wɜːd kæn tʃeɪndʒ ə ˈdɪf.ɪ.kəlt deɪ ˈɪn.tuː ə ˈplez.ənt wʌn/',
        context: 'جملة نمط B — الأثر السحري للكلمة الطيبة (الصدقة المعنوية) في تخفيف معاناة النفوس.'
      },
      {
        id: 's3as_lit_u4_s26',
        num: '[S26]',
        en: 'Children who grow up in loving families usually become confident adults.',
        nhqra: 'تْشِيلْدْرِين هُو غْرُو أَاپ إِن لَاڤِينغ فَامِلِيز ي Read more usually become confident adults',
        ar: 'الأطفال الذين ينشأون في كنف أسر يسودها الحب والاهتمام يصبحون عادةً راشدين يتمتعون بثقة عالية بأنفسهم.',
        ipa: '/ˈtʃɪl.drən huː ɡrəʊ ʌp ɪn ˈlʌv.ɪŋ ˈfæm.əl.iz ˈjuː.ʒu.ə.li bɪˈkʌm ˈkɒn.fɪ.dənt ˈæd.ʌlts/',
        context: 'جملة نمط B — جملة الموصول (who grow up...) لربط التنشئة العاطفية السليمة ببناء الشخصية الواثقة.'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: Sentence Bank (Type C) — الجمل التحليلية والفلسفية المتقدمة
  // =========================================================================
  {
    id: 's3as_lit_u4_l3_sentence_bank_c',
    name: '03 - Sentence Bank (Type C): Advanced Emotional Reasoning & Family Heritage',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 4: Feelings & Emotions',
    icon: '📖',
    description: 'الجمل التحليلية والفلسفية المتقدمة (Type C) ذات التراكيب المعقدة (Although, When, The ability to, If Type 2, The stories we hear) لبيان صمود الروابط العاطفية رغم المسافات، تقوية العلاقات بالضحك المشترك، التماهي الوجداني كأساس للتسامح، التعبير بالكلمات بدلاً من العنف، وكنز الذكريات الأسرية.',
    academicModule: 'Unit 4: We Are a Family • Complex Philosophical Bank (5 Sentences Type C)',
    academicSource: 'New Prospects 3AS — Unit 4: Feelings, Emotions and Humour (Advanced Synthesis)',
    grammarNotes: 'الروابط المنطقية والتراكيب البلاغية: الاستدراك Although، الجملة الحالية المزدوجة (not only... but also)، التراكيب الشرطية التخيلية (Conditional Type 2)، والنسق التكراري الموازي (The stories..., the meals..., the tears...).',
    practiceTip: 'وظف النسق التعبيري الراقي في كتابة مقال البكالوريا لإبراز البعد الفلسفي والأدبي الرصين.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u4_s10',
        num: '[S10]',
        en: 'Although modern life often separates family members geographically because of work, study, or migration, the emotional bonds that unite them usually remain very strong and continue to shape their identities for a lifetime.',
        nhqra: 'أُولْذُو مُودِيرْن لَايڤ أُوفِن سِيپَارِيتس فَامِلِي مِيمْبِرْز جِيُو غْرَافِيكَالِي بِيكُوز أُوڤ وِيرْك، سْتَادِي، أُور مَايغْرِيشَن، ذِي إِيمُوشَنَال بُونْدز ذَات يُونَايت ذِيم ي Read more usually remain very strong and continue to shape their identities for a lifetime',
        ar: 'على الرغم من أن إيقاع الحياة المعاصرة غالباً ما يباعد بين أفراد الأسرة جغرافياً بسبب ظروف العمل أو الدراسة أو الهجرة، إلا أن الروابط والوشائج العاطفية التي تجمعهم تظل عادةً راسخة بقوة وتواصل صقل وتحديد هوياتهم طوال مسار حياتهم.',
        ipa: '/ɔːlˈðəʊ ˈmɒd.ən laɪf ˈɒf.ən ˈsep.ər.eɪts ˈfæm.əl.i ˈmem.bəz ˌdʒiː.əˈɡræf.ɪ.kəl.i bɪˈkɒz əv wɜːk ˈstʌd.i ɔː maɪˈɡreɪ.ʃən ði ɪˈməʊ.ʃən.əl bɒndz ðæt juːˈnaɪt ðem ˈjuː.ʒu.ə.li rɪˈmeɪn ˈver.i strɒŋ ænd kənˈtɪn.juː tuː ʃeɪp ðeər aɪˈden.tə.tiz fɔːr ə ˈlaɪf.taɪm/',
        context: 'جملة نمط C (تحليلية واستدراكية) — استخدام رابط الاستدراك (Although) لبيان صمود الروابط الروحية في وجه التباعد الجغرافي.'
      },
      {
        id: 's3as_lit_u4_s11',
        num: '[S11]',
        en: 'When we laugh together with our family or friends, we are not only enjoying a pleasant moment; we are also strengthening the invisible emotional ties that make our relationships deeper and more meaningful.',
        nhqra: 'وِين وِي لَاف تُوغِيذِر وِذ آوَر فَامِلِي أُور فْرِينْدز، وِي آر نُوت أُونْلِي إِنْجُويِينغ إِ پـلِيزَانْت مُومِينْت؛ وِي آر أُولْسُو سْتْرِينغْثِنِينغ ذِي إِنڤِيزِيبُول إِيمُوشَنَال تَايز ذَات مِيك آوَر رِيلِيشَنشِيپْس دِيپِر آند مُور مِينِينغْفُول',
        ar: 'عندما نضحك معاً رفقة عائلاتنا أو أصدقائنا، فنحن لا نقتصر فقط على الاستمتاع بلحظة مرحة عابرة؛ بل نقوم في الواقع بتعزيز وتمتين تلك الأواصر العاطفية الخفية التي تجعل علاقاتنا أكثر عمقاً وأعظم معنى ومغزى.',
        ipa: '/wen wiː lɑːf təˈɡeð.ər wɪð ˈaʊə ˈfæm.əl.i ɔː frendz wiː ɑː nɒt ˈəʊn.li ɪnˈdʒɔɪ.ɪŋ ə ˈplez.ənt ˈməʊ.mənt wiː ɑːr ˈɔːl.səʊ ˈstreŋ.θən.ɪŋ ði ɪnˈvɪz.ə.bəl ɪˈməʊ.ʃən.əl taɪz ðæt meɪk ˈaʊə rɪˈleɪ.ʃən.ʃɪps ˈdiː.pər ænd mɔː ˈmiː.nɪŋ.fəl/',
        context: 'جملة نمط C — توظيف التركيب البلاغي الراقي (not only... but also) لبيان الأثر الوجداني للضحك المشترك.'
      },
      {
        id: 's3as_lit_u4_s12',
        num: '[S12]',
        en: "The ability to understand another person's feelings — what psychologists call empathy — is one of the most important human qualities, because it is the foundation of kindness, tolerance, and genuine friendship.",
        nhqra: 'ذِي أَبِيلِيتِي تُو آنْدِرْسْتَانْد أَنَاذِر پِيرْسُونز فِيلِينغز — وَات سَايْكُولُوجِيسْتس كُول إِمْپَاثِي — إِز وَان أُوڤ ذَا مُوسْت إِيمْپُورْتَانْت هْيُومَان كْوَالِيتِيز، بِيكُوز إِت إِز ذَا فَاوْنْدِيشَن أُوڤ كَايْنْدْنِيس، تُولِرَانس، آند جِينْيُوِين فْرِينْدشِيپ',
        ar: 'إن القدرة على تفهم مشاعر شخص آخر ومعايشتها — وهو ما يطلق عليه علماء النفس اسم "التماهي الوجداني" — تُعد واحدة من أنبل وأهم الخصال الإنسانية، لأنها تمثل الحجر الأساس لكل لطف وتسامح وصداقة حقيقية صادقة.',
        ipa: '/ði əˈbɪl.ə.ti tuː ˌʌn.dəˈstænd əˈnʌð.ə ˈpɜː.sənz ˈfiː.lɪŋz wɒt saɪˈkɒl.ə.dʒɪsts kɔːl ˈem.pə.θi ɪz wʌn əv ðə məʊst ɪmˈpɔː.tənt ˈhjuː.mən ˈkwɒl.ə.tiz bɪˈkɒz ɪt ɪz ðə faʊnˈdeɪ.ʃən əv ˈkaɪnd.nəs ˈtɒl.ər.əns ænd ˈdʒen.ju.ɪn ˈfrend.ʃɪp/',
        context: 'جملة نمط C — الجملة الاعتراضية التعريفية (what psychologists call empathy) والتعداد الثلاثي لفضائل النفس (kindness, tolerance, friendship).'
      },
      {
        id: 's3as_lit_u4_s27',
        num: '[S27]',
        en: 'If every parent taught their children to express their feelings in words instead of violence, our society would become much safer and happier for everyone.',
        nhqra: 'إِف إِڤْرِي پِيرِينت تُوت ذِير تْشِيلْدْرِين تُو إِكْسْپْرِيس ذِير فِيلِينغز إِن وِيرْدز إِنْسْتِيد أُوڤ ڤَايُولَانس، آوَر سُوسَايِتِي وُود بِيْكَام مَاتش سِيفِر آند هَاپِيِير فُور إِڤْرِيوَان',
        ar: 'لو علّم كل والدين أطفالهما التعبير عن مشاعرهم واختلاجات نفوسهم بالكلمات والحوار بدلاً من اللجوء إلى العنف، لأصبح مجتمعنا أكثر أماناً وطمأنينة وسعادة للجميع.',
        ipa: '/ɪf ˈev.ri ˈpeə.rənt tɔːt ðeə ˈtʃɪl.drən tuː ɪkˈspres ðeə ˈfiː.lɪŋz ɪn wɜːdz ɪnˈsted əv ˈvaɪə.ləns ˈaʊə səˈsaɪ.ə.ti wʊd bɪˈkʌm mʌtʃ ˈseɪ.fər ænd ˈhæp.i.ər fɔːr ˈev.ri.wʌn/',
        context: 'جملة نمط C — الشرط التخيلي (Conditional Type 2: If + past simple, would + stem) لترقية الذكاء العاطفي الأسري والوقاية من العنف.'
      },
      {
        id: 's3as_lit_u4_s28',
        num: '[S28]',
        en: 'The stories we hear from our grandparents, the meals we share on Fridays, and the tears we wipe during difficult moments are all part of the invisible treasure that we call "family memories".',
        nhqra: 'ذَا سْتُورِيز وِي هِير فْرُوم آوَر غْرَانْد پِيرِينْتس، ذَا مِيلز وِي شِير أُن فْرَايْدِيز، آند ذَا تِيرْز وِي وَايپ دْيُورِينغ دِيفِيكَالْت مُومِينْتس آر أُول پَارْت أُوڤ ذِي إِنڤِيزِيبُول تْرِيجِر ذَات وِي كُول "فَامِلِي مِيمُورِيز"',
        ar: 'إن الحكايات التي نسمعها من أجدادنا، والوجبات التي نتشاركها في لقاءات أيام الجمعة، والدموع التي نمسحها في اللحظات الصعبة، كلها تشكل جزءاً من ذلك الكنز الثمين الخفي الذي نسميه "الذكريات الأسرية".',
        ipa: '/ðə ˈstɔː.riz wiː hɪə frəm ˈaʊə ˈɡrænˌpeə.rənts ðə miːlz wiː ʃeər ɒn ˈfraɪ.deɪz ænd ðə tɪəz wiː waɪp ˈdʒʊə.rɪŋ ˈdɪf.ɪ.kəlt ˈməʊ.mənts ɑːr ɔːl pɑːt əv ði ɪnˈvɪz.ə.bəl ˈtreʒ.ər ðæt wiː kɔːl ˈfæm.əl.i ˈmem.ər.iz/',
        context: 'جملة نمط C — النسق الأدبي البليغ المستوحى من الثقافة والتقاليد الجزائرية (Friday family meals) وتكريم الأجداد.'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: Sentence Bank (Types D & E) — أسئلة الاستقصاء ومحاور المناظرة الأسرية
  // =========================================================================
  {
    id: 's3as_lit_u4_l4_sentence_bank_de',
    name: '04 - Sentence Bank (Types D & E): Inquiry Questions & Emotional Debates',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 4: Feelings & Emotions',
    icon: '💬',
    description: 'أسئلة الاستقصاء النفسي والاجتماعي (Type D) ومحاور النقاش الصفي الجدلي (Type E) حول مثل "الدم لا يصير ماء"، أسباب الشعور بالوحدة وسط الزحام، أثر الفكاهة في حل المشكلات، احتفالات الأسرة الجزائرية، الفرق بين العطف والتماهي، أثر التكنولوجيا، دور الأب التقليدي والحديث، صلة الرحم بالمهجر، العواطف الإنسانية المشتركة، والذكاء العاطفي مقابل الذكاء العقلي.',
    academicModule: 'Unit 4: We Are a Family • Critical Dialogue Bank (15 Sentences Types D & E)',
    academicSource: 'New Prospects 3AS — Unit 4: Feelings, Emotions and Humour (Debate Prompts)',
    grammarNotes: 'صيغ الاستفهام التفسيري (Wh- Questions) وأفعال الجدل الفلسفي والمقارن (Discuss, Compare, Explain, Analyze).',
    practiceTip: 'تدرب على شرح الأمثال التراثية الإنجليزية ومقارنتها بالحكم والأمثال الشعبية الجزائرية.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u4_s13',
        num: '[S13]',
        en: 'What does the expression "blood is thicker than water" mean?',
        nhqra: 'وَات دَاز ذِي إِكْسْپْرِيشَن "بـلَاد إِز ثِيكِر ذَان وُوتِر" مِين؟',
        ar: 'ماذا تعني العبارة الإنجليزية الشهيرة: "الدم أثخن وأقوى من الماء" (رابطة الدم لا تنفصم)؟',
        ipa: '/wɒt dʌz ði ɪkˈspreʃ.ən blʌd ɪz ˈθɪk.ər ðæn ˈwɔː.tər miːn/',
        context: 'سؤال نمط D (استقصائي دلالي) — شرح المثل التراثي القائل بأن الروابط العائلية أمتن وأولى من كل العلاقات الأخرى.'
      },
      {
        id: 's3as_lit_u4_s14',
        num: '[S14]',
        en: 'Why do some people feel lonely even when they are surrounded by others?',
        nhqra: 'وَاي دُو سَام پِيپُول فِيل لُونْلِي إِيڤِن وِين ذِي آر سَرَاوْنْدِد بَاي آَذَرْز؟',
        ar: 'لماذا يشعر بعض الأشخاص بالوحدة القاتلة رغم أنهم محاطون بالناس من كل جانب؟',
        ipa: '/waɪ duː sʌm ˈpiː.pəl fiːl ˈləʊn.li ˈiː.vən wen ðeɪ ɑː səˈraʊn.dɪd baɪ ˈʌð.əz/',
        context: 'سؤال نمط D — التفرقة النفسية بين التواجد الجسدي السطحي والتواصل الوجداني العميق والمشترك.'
      },
      {
        id: 's3as_lit_u4_s15',
        num: '[S15]',
        en: 'Do you think humour can solve serious problems? Why or why not?',
        nhqra: 'دُو يُو ثِينْك هْيُومِر كَان سُولڤ سِيرِيَاس پْرُوبـلِيمْز؟ وَاي أُور وَاي نُوت؟',
        ar: 'هل تعتقد أن حس الفكاهة قادر على حل المشكلات الجادة والمعقدة؟ ولماذا؟',
        ipa: '/duː juː θɪŋk ˈhjuː.mər kæn sɒlv ˈsɪə.ri.əs ˈprɒb.ləmz waɪ ɔː waɪ nɒt/',
        context: 'سؤال نمط D — دور الفكاهة في كسر الجمود وتغيير زاوية النظر للمشكلات دون الاستخفاف بجوهرها.'
      },
      {
        id: 's3as_lit_u4_s16',
        num: '[S16]',
        en: 'How do Algerian families usually celebrate important occasions?',
        nhqra: 'هَاو دُو أَلْجِيرِيَان فَامِلِيز ي Read more usually celebrate important occasions',
        ar: 'كيف تحتفل العائلات الجزائرية عادةً بالمناسبات والأعياد الهامة؟',
        ipa: '/haʊ duː ælˈdʒɪə.ri.ən ˈfæm.əl.iz ˈjuː.ʒu.ə.li ˈsel.ə.breɪt ɪmˈpɔː.tənt əˈkeɪ.ʒənz/',
        context: 'سؤال نمط D (محلي وسياقي) — تقاليد الضيافة، التزاور في الأعياد، إعداد الأطباق التقليدية، وصلة الرحم.'
      },
      {
        id: 's3as_lit_u4_s17',
        num: '[S17]',
        en: 'What is the difference between sympathy and empathy?',
        nhqra: 'وَات إِز ذَا دِيفْرِينس بِيتْوِين سِيمْپَاثِي آند إِمْپَاثِي؟',
        ar: 'ما هو الفارق الجوهري والدقيق بين التعاطف (Sympathy) والتماهي الوجداني (Empathy)؟',
        ipa: '/wɒt ɪz ðə ˈdɪf.ər.əns bɪˈtwiːn ˈsɪm.pə.θi ænd ˈem.pə.θi/',
        context: 'سؤال نمط D — التمييز بين الإشفاق الخارجي (Feeling for someone) والتقمص الوجداني المشترك (Feeling with someone).'
      },
      {
        id: 's3as_lit_u4_s18',
        num: '[S18]',
        en: 'Discuss with your classmate whether modern technology weakens family relationships.',
        nhqra: 'دِيسْكَاس وِذ يُور كـلَاسْمِيت وِذِر مُودِيرْن تِكْنُولُوجِي وِيكِنز فَامِلِي رِيلِيشَنشِيپْس',
        ar: 'ناقش مع زميلك في القسم ما إذا كانت التكنولوجيا ووسائل التواصل الحديثة تُضعف العلاقات والروابط الأسرية.',
        ipa: '/dɪˈskʌs wɪð jɔː ˈklɑːs.meɪt ˈweð.ər ˈmɒd.ən tekˈnɒl.ə.dʒi ˈwiː.kənz ˈfæm.əl.i rɪˈleɪ.ʃən.ʃɪps/',
        context: 'محور نقاش نمط E — مناقشة العزلة الرقمية وشاشات الهواتف في مقابل تسهيل التواصل مع الأقارب البعيدين.'
      },
      {
        id: 's3as_lit_u4_s19',
        num: '[S19]',
        en: 'Compare the role of the father in traditional and modern Algerian families.',
        nhqra: 'كُومْپِير ذَا رُول أُوڤ ذَا فَاذِر إِن تْرَادِيشَنَال آند مُودِيرْن أَلْجِيرِيَان فَامِلِيز',
        ar: 'قارن بين دور الأب ومكانته بين الأسرة الجزائرية التقليدية وتلك المعاصرة.',
        ipa: '/kəmˈpeər ðə rəʊl əv ðə ˈfɑː.ðər ɪn trəˈdɪʃ.ən.əl ænd ˈmɒd.ən ælˈdʒɪə.ri.ən ˈfæm.əl.iz/',
        context: 'محور نقاش نمط E — تطور دور الأب من السلطة الأبوية الصارمة وتوفير القوت إلى المشاركة التربوية والوجدانية المباشرة.'
      },
      {
        id: 's3as_lit_u4_s20',
        num: '[S20]',
        en: 'Explain why it is important to keep in touch with relatives who live abroad.',
        nhqra: 'إِكْسْپـلِين وَاي إِت إِز إِيمْپُورْتَانْت تُو كِيپ إِن تَاتش وِذ رِيلَاتِيڤز هُو لِيڤ أَبْرُود',
        ar: 'اشرح لماذا يُعتبر الحفاظ على التواصل الدائم مع الأقارب المغتربين في الخارج أمراً بالغ الأهمية.',
        ipa: '/ɪkˈspleɪn waɪ ɪt ɪz ɪmˈpɔː.tənt tuː kiːp ɪn tʌtʃ wɪð ˈrel.ə.tɪvz huː lɪv əˈbrɔːd/',
        context: 'محور نقاش نمط E — ترسيخ الهوية الوطنية وحماية الأبناء في المهجر من الانقطاع عن جذورهم وأسرهم.'
      },
      {
        id: 's3as_lit_u4_s29',
        num: '[S29]',
        en: 'Name three emotions that every human being experiences.',
        nhqra: 'نِيم ثْرِي إِيمُوشَنز ذَات إِڤْرِي هْيُومَان بِيِينغ إِكْسْپِيرِيِينسِيز',
        ar: 'اذكر أسماء ثلاث عواطف يشعر بها ويختبرها كل إنسان على وجه الأرض.',
        ipa: '/neɪm θriː ɪˈməʊ.ʃənz ðæt ˈev.ri ˈhjuː.mən ˈbiː.ɪŋ ɪkˈspɪə.ri.ən.sɪz/',
        context: 'سؤال نمط D — استحضار العواطف الإنسانية الفطرية العالمية (كالبهجة Joy، الحزن Sadness، والخوف Fear).'
      },
      {
        id: 's3as_lit_u4_s30',
        num: '[S30]',
        en: 'What can you do to help a friend who is feeling sad?',
        nhqra: 'وَات كَان يُو دُو تُو هِيلْپ إِ فْرِينْد هُو إِز فِيلِينغ سَاد؟',
        ar: 'ما الذي يمكنك القيام به لمساعدة صديق مقرب يمر بلحظات حزن وكآبة؟',
        ipa: '/wɒt kæn juː duː tuː help ə frend huː ɪz ˈfiː.lɪŋ sæd/',
        context: 'سؤال نمط D — الإنصات الفعال (Active Listening)، الحضور الوجداني، وإظهار الدعم دون إطلاق أحكام مسبقة.'
      },
      {
        id: 's3as_lit_u4_s31',
        num: '[S31]',
        en: 'Why do some people prefer comedy films to serious ones?',
        nhqra: 'وَاي دُو سَام پِيپُول پْرِيفِير كُومِيدِي فِيلْمز تُو سِيرِيَاس وَانْز؟',
        ar: 'لماذا يفضل بعض الناس مشاهدة الأفلام الكوميدية على الأعمال الدرامية الجادة؟',
        ipa: '/waɪ duː sʌm ˈpiː.pəl prɪˈfɜːr ˈkɒm.ə.di fɪlmz tuː ˈsɪə.ri.əs wʌnz/',
        context: 'سؤال نمط D — الهروب الإيجابي من ضغوط العمل وإفراز هرمونات السعادة عبر الضحك.'
      },
      {
        id: 's3as_lit_u4_s32',
        num: '[S32]',
        en: 'How do family traditions differ between Algeria and other countries?',
        nhqra: 'هَاو دُو فَامِلِي تْرَادِيشَنز دِيفِر بِيتْوِين أَلْجِيرِيَا آند آَذِر كَانْتْرِيز؟',
        ar: 'كيف تختلف التقاليد والعادات الأسرية بين الجزائر وبلدان العالم الأخرى؟',
        ipa: '/haʊ duː ˈfæm.əl.i trəˈdɪʃ.ənz ˈdɪf.ər bɪˈtwiːn ælˈdʒɪə.ri.ə ænd ˈʌð.ər ˈkʌn.triz/',
        context: 'سؤال نمط D — مقارنة التضامن العائلي الممتد والتكافل الجماعي بالجزائر في مقابل الفردانية في بعض المجتمعات الغربية.'
      },
      {
        id: 's3as_lit_u4_s33',
        num: '[S33]',
        en: 'Analyze the impact of migration on family relationships in Algeria.',
        nhqra: 'أَنَالَايز ذِي إِيمْپَاكْت أُوڤ مَايغْرِيشَن أُن فَامِلِي رِيلِيشَنشِيپْس إِن أَلْجِيرِيَا',
        ar: 'حلل أثر الهجرة والتغرب على العلاقات والروابط الأسرية في المجتمع الجزائري.',
        ipa: '/ˈæn.əl.aɪz ði ˈɪm.pækt əv maɪˈɡreɪ.ʃən ɒn ˈfæm.əl.i rɪˈleɪ.ʃən.ʃɪps ɪn ælˈdʒɪə.ri.ə/',
        context: 'محور نقاش نمط E — الحنين (Nostalgia)، الأعباء النفسية لغياب المعيل، ودور التحويلات المالية في مساندة الأهل.'
      },
      {
        id: 's3as_lit_u4_s34',
        num: '[S34]',
        en: 'Discuss whether humour should be used in serious discussions about politics.',
        nhqra: 'دِيسْكَاس وِذِر هْيُومِر شُود بِي يُوزد إِن سِيرِيَاس دِيسْكَاشَنز أَبَاوْت پُولِيتِيكس',
        ar: 'ناقش ما إذا كان يجدر توظيف السخرية والفكاهة (Satire) في النقاشات السياسية والاجتماعية الجادة.',
        ipa: '/dɪˈskʌs ˈweð.ər ˈhjuː.mər ʃʊd biː juːzd ɪn ˈsɪə.ri.əs dɪˈskʌʃ.ənz əˈbaʊt ˈpɒl.ə.tɪks/',
        context: 'محور نقاش نمط E — فن الكاريكاتير والسخرية البناءة كوسيلة لتوصيل النقد السياسي بذكاء وسلاسة.'
      },
      {
        id: 's3as_lit_u4_s35',
        num: '[S35]',
        en: 'Explain why emotional intelligence is as important as intellectual intelligence.',
        nhqra: 'إِكْسْپـلِين وَاي إِيمُوشَنَال إِنْتِيلِيجِينس إِز أَز إِيمْپُورْتَانْت أَز إِنْتِيلِيكْتْشُوال إِنْتِيلِيجِينس',
        ar: 'اشرح لماذا يُعتبر الذكاء العاطفي (EQ) لا يقل أهمية عن الذكاء العقلي والأكاديمي (IQ).',
        ipa: '/ɪkˈspleɪn waɪ ɪˈməʊ.ʃən.əl ɪnˈtel.ɪ.dʒəns ɪz æz ɪmˈpɔː.tənt æz ˌɪn.təlˈek.tʃu.əl ɪnˈtel.ɪ.dʒəns/',
        context: 'محور نقاش نمط E — الموازنة المتساوية (as important as) لإدارة الانفعالات، والقيادة الناجحة، وبناء علاقات متوازنة.'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: BAC Reading Comprehension — نص جوهر العائلة وتحديات العصر وأسئلة الفهم (Q1)
  // =========================================================================
  {
    id: 's3as_lit_u4_l5_bac_reading_q1',
    name: '05 - BAC Reading Comprehension: The Essence of Family & Modern Isolation (Q1)',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 4: Feelings & Emotions',
    icon: '📑',
    description: 'نص البكالوريا الرسمي حول المعنى الحقيقي للأسرة، وكيف يتعلم الأطفال القيم بالملاحظة، وأسباب شعور الشباب بالعزلة في العصر الرقمي، مع أسئلة الفهم والتحليل الأربعة المقررة وإجاباتها النموذجية.',
    academicModule: 'BAC Examination Reading Comprehension • Part One: Reading & Interpreting (Q1: a, b, c, d)',
    academicSource: 'New Prospects 3AS — Unit 4: Feelings & Emotions (Official BAC Exam Text & Model Answers)',
    grammarNotes: 'منهجية القراءة والاستنباط لأسئلة الفهم في البكالوريا: استخراج التعريفات، تفسير السلوكيات، تحديد الأسباب والنتائج، وصياغة فقرة مقترحات عملية (8-10 أسطر).',
    practiceTip: 'في السؤال (d)، اقترح حلولاً واقعية قابلة للتطبيق داخل البيت الجزائري لتقريب أفراد الأسرة من بعضهم.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u4_bac_q1a',
        num: '[BAC-Q1.a]',
        en: 'According to the text, what does it really mean to be a family? According to the text, being a family is not merely sharing the same name or house; it means sharing emotions, cherished memories, and mutual responsibilities in an atmosphere where every member feels safe, respected, and loved.',
        nhqra: 'أَكُورْدِينغ تُو ذَا تِيكْسْت، وَات دَاز إِت رِييَلِي مِين تُو بِي إِ فَامِلِي؟ أَكُورْدِينغ تُو ذَا تِيكْسْت، بِيِينغ إِ فَامِلِي إِز نُوت مِيرْلِي شِيرِينغ ذَا سِيم نِيم أُور هَاوْس؛ إِت مِينز شِيرِينغ إِيمُوشَنز، مِيمُورِيز، آند رِيسْپُونْسِبِيلِيتِيز',
        ar: 'السؤال (أ): وفقاً للنص، ماذا يعني حقاً أن نكون عائلة واحدة؟ — الجواب النموذجي: يوضح النص أن معنى العائلة لا يقتصر على مجرد الاشتراك في نفس اللقب العائلي أو العيش تحت سقف منزل واحد؛ بل يعني تقاسم المشاعر الصادقة، والذكريات العزيزة، والمسؤوليات المشتركة في بيئة يشعر فيها كل فرد بالأمان والاحترام والمحبة.',
        ipa: '/əˈkɔː.dɪŋ tuː ðə tekst wɒt dʌz ɪt ˈrɪə.li miːn tuː biː ə ˈfæm.əl.i/',
        context: 'سؤال استخراج فهم مباشر من النص (Reading Comprehension): استخلاص جوهر العائلة الحقيقي المتجاوز للمشتركات المادية.'
      },
      {
        id: 's3as_lit_u4_bac_q1b',
        num: '[BAC-Q1.b]',
        en: 'How do children learn values, according to the text? According to the text, children learn essential values — including how to behave properly, how to love sincerely, and how to forgive genuinely — by closely observing and imitating the daily actions of their parents and grandparents.',
        nhqra: 'هَاو دُو تْشِيلْدْرِين لِيرْن ڤَالْيُوز، أَكُورْدِينغ تُو ذَا تِيكْسْت؟ أَكُورْدِينغ تُو ذَا تِيكْسْت، تْشِيلْدْرِين لِيرْن إِسِينْشَال ڤَالْيُوز بَاي كـلُوسْلِي أُوبْزِيرْڤِينغ ذَا دِيلِي آكْشَنز أُوڤ ذِير پِيرِينْتس آند غْرَانْد پِيرِينْتس',
        ar: 'السؤال (ب): كيف يتعلم الأطفال القيم والمبادئ وفقاً للنص؟ — الجواب النموذجي: يوضح النص أن الأطفال يكتسبون القيم الأساسية — بما في ذلك حسن السلوك، والمحبة الصادقة، والقدرة على التسامح — من خلال المشاهدة الدقيقة والقدوة اليومية لسلوكيات والديهم وأجدادهم.',
        ipa: '/haʊ duː ˈtʃɪl.drən lɜːn ˈvæl.juːz əˈkɔː.dɪŋ tuː ðə tekst/',
        context: 'سؤال استدلال تربوي من النص (Observational Learning): مبدأ التعلم بالقدوة الحية والتماهي مع الأهل.'
      },
      {
        id: 's3as_lit_u4_bac_q1c',
        num: '[BAC-Q1.c]',
        en: 'Why do many young people feel lonely today? Many young people feel lonely today because families spend very little genuine quality time together, largely due to excessive absorption in smartphones, addictive social media, and demanding working hours.',
        nhqra: 'وَاي دُو مِينِي يَانغ پِيپُول فِيل لُونْلِي تُودِي؟ مِينِي يَانغ پِيپُول فِيل لُونْلِي تُودِي بِيكُوز فَامِلِيز سْپِينْد ڤِيرِي لِيتْل رِييَل تَايْم تُوغِيذِر، لَارْجْلِي دْيُو تُو سْمَارْت فُونز، سُوشَال مِيدِيَا، آند لُونغ وِيرْكِينغ آوَرْز',
        ar: 'السؤال (ج): لماذا يشعر الكثير من الشباب بالوحدة في عالم اليوم؟ — الجواب النموذجي: يشعر الكثير من الشباب بالعزلة والوحدة لأن أفراد الأسر يقضون أوقاتاً حقيقية قليلة جداً معاً، ويعود ذلك أساساً إلى الانغماس في الهواتف الذكية، والإدمان على منصات التواصل الاجتماعي، وساعات العمل الطويلة والمرهقة.',
        ipa: '/waɪ duː ˈmen.i jʌŋ ˈpiː.pəl fiːl ˈləʊn.li təˈdeɪ/',
        context: 'سؤال تحديد الأسباب (Cause & Effect): تشخيص أزمة العزلة الرقمية (Digital Disconnection) رغم التقارب الجسدي.'
      },
      {
        id: 's3as_lit_u4_bac_q1d',
        num: '[BAC-Q1.d]',
        en: 'In a short paragraph (8-10 lines), suggest three activities that can bring Algerian families closer together: To bridge generational gaps, Algerian families can revive weekly collective family meals without screens, organize shared outdoor excursions during weekends, and designate an evening hour for collective storytelling where grandparents share family history and moral heritage with the youth.',
        nhqra: 'إِن إِ شُورْت پَارَاغْرَاف، سَاجِيست ثْرِي آكْتِيڤِيتِيز ذَات كَان بْرِينغ أَلْجِيرِيَان فَامِلِيز كـلُوسِر تُوغِيذِر: تُو بْرِيدْج جِينِرِيشَنَال غَاپْس، أَلْجِيرِيَان فَامِلِيز كَان رِيڤَايڤ وِيكْلِي كُولِيكْتِيڤ فْرَايْدِي مِيلز وِذَاوْت سْكْرِينز، آند أُورْغَانَايز آوُت دُور إِكْسْكِيرْشَنز',
        ar: 'السؤال (د): في فقرة قصيرة (8-10 أسطر)، اقترح ثلاثة أنشطة عملية من شأنها تقريب أفراد الأسرة الجزائرية من بعضهم: — الفقرة النموذجية: لتجاوز الفجوة بين الأجيال، يمكن للأسر الجزائرية إحياء وجبات الطعام العائلية الأسبوعية المشتركة بعيداً عن الشاشات، وتنظيم رحلات ونزهات عائلية في عطلة نهاية الأسبوع، وتخصيص جلسة مسائية منتظمة يستمع فيها الأبناء لحكايات الأجداد وتاريخ الأسرة وتراثها الأخلاقي الأصيل.',
        ipa: '/ɪn ə ʃɔːt ˈpær.ə.ɡrɑːf səˈdʒest θriː ækˈtɪv.ə.tiz ðæt kæn brɪŋ ælˈdʒɪə.ri.ən ˈfæm.əl.iz ˈkləʊ.sər təˈɡeð.ər/',
        context: 'فقرة اقتراح حلول بديلة (Actionable Synthesis Paragraph: 8-10 lines): اقتراح حلول اجتماعية مستمدة من التقاليد الجزائرية.'
      }
    ]
  },

  // =========================================================================
  // الدرس 06: BAC Quotes Analysis & Written Production Strategy (Q2 & Q3)
  // =========================================================================
  {
    id: 's3as_lit_u4_l6_bac_quotes_written_q2_q3',
    name: '06 - BAC Quotes Analysis & Written Production Strategy (Q2 & Q3)',
    category: 'السداسي الثاني • 3AS شعبة آداب ولغات • Unit 4: Feelings & Emotions',
    icon: '✍️',
    description: 'تفكيك مقولة جورج سانتايانا الخالدة ("The family is one of nature\'s masterpieces")، كتابة مقال الشخصية الأسرية الأكثر تأثيراً في حياتك، وتخطيط مواضيع التعبير الكتابي الحجاجي للبكالوريا (120-150 كلمة): تقاليد الأسرة الجزائرية، التفهم الوجداني، ومحاربة العزلة في المجتمع الحديث.',
    academicModule: 'BAC Examination Written Production & Quotes Analysis • Part Two: Writing & Argumentation (Q2 & Q3)',
    academicSource: 'New Prospects 3AS — Unit 4: Feelings, Emotions and Humour (Quotes & Essay Prompts)',
    grammarNotes: 'هندسة المقال الحجاجي والتعبيري (Descriptive & Reflective Essay): بناء المقدمة الجاذبة، تفصيل الأدلة النفسية والاجتماعية في العرض، والخاتمة بخلاصة أخلاقية مؤثرة.',
    practiceTip: 'اختر موضوعاً واحداً من مواضيع Q3 في الامتحان مع التركيز على الثراء المعجمي ودقة الروابط وسلامة علامات الترقيم.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    targetStream: 'lettres',
    items: [
      {
        id: 's3as_lit_u4_bac_q2a',
        num: '[BAC-Q2.a]',
        en: 'Explain the meaning of George Santayana\'s quote in your own words: "The family is one of nature\'s masterpieces." Santayana views the family as a supreme artistic and evolutionary creation; just like an extraordinary masterpiece, a healthy family harmoniously blends diverse personalities, unconditional love, and mutual resilience into an enduring structure of human life.',
        nhqra: 'إِكْسْپـلِين ذَا مِينِينغ أُوڤ جُورْج سَانْتَايَانَاز كْوُوت: "ذَا فَامِلِي إِز وَان أُوڤ نِيتْشُرْز مَاسْتِر پِيسِيز" — سَانْتَايَانَا يَرَى الأُسْرَةَ كَتُحْفَةٍ فَنِّيَّةٍ وَفِطْرِيَّةٍ خَالِدَةٍ تَنْسِجُ اخْتِلَافَاتِ الأَفْرَادِ فِي سِمْفُونِيَّةٍ وَجْدَانِيَّةٍ مُتَنَاغِمَة',
        ar: 'السؤال Q2 (أ): اشرح معنى مقولة الفيلسوف جورج سانتايانا بأسلوبك الخاص: "الأسرة هي إحدى أروع تحف الطبيعة" — الشرح النموذجي: يرى سانتايانا أن الأسرة صرح فطري وإنساني بديع يشبه أعظم التحف الفنية الخالدة؛ إذ تجمع بانسجام رائع بين شخصيات متباينة، وتوحدها بروابط الحب غير المشروط والتضامن المشترك في بنيان متماسك.',
        ipa: '/ɪkˈspleɪn ðə ˈmiː.nɪŋ əv dʒɔːdʒ ˌsæn.tiˈɑː.nəz kwəʊt ðə ˈfæm.əl.i ɪz wʌn əv ˈneɪ.tʃəz ˈmɑː.stə.piː.sɪz/',
        context: 'تحليل المقولة الفلسفية والأدبية (Philosophical Quote Analysis): تفكيك استعارة "التحفة الفنية" (Nature\'s Masterpiece).'
      },
      {
        id: 's3as_lit_u4_bac_q2b',
        num: '[BAC-Q2.b]',
        en: 'Do you agree with George Santayana\'s idea? Justify your answer: Yes, I strongly agree because without the nurturing sanctuary of the family, human beings would be emotionally fragile, morally aimless, and deprived of the foundational security needed to thrive.',
        nhqra: 'دُو يُو أَغْرِي وِذ جُورْج سَانْتَايَانَاز آيْدِيَا؟ جَاسْتِيفَاي يُور آنْسِر: يَس، آي سْتْرُونْغْلِي أَغْرِي بِيكُوز وِذَاوْت ذَا نِيرْتْشُورِينغ سَانْكْتْشُوَارِي أُوڤ ذَا فَامِلِي، هْيُومَان بِيِينغز وُود بِي إِيمُوشَنَالِي فْرَاجَايْل',
        ar: 'السؤال Q2 (ب): هل توافق على هذه الفكرة؟ علل إجابتك: — التعليل النموذجي: نعم، أوافق بشدة؛ فبدون الملاذ العاطفي والتربوي الآمن الذي توفره الأسرة، سيعاني الإنسان من الهشاشة النفسية، والتخبط القيمي، ويفقد الأمان الأساسي الضروري للنمو والازدهار.',
        ipa: '/duː juː əˈɡriː wɪð dʒɔːdʒ ˌsæn.tiˈɑː.nəz aɪˈdɪə ˈdʒʌs.tɪ.faɪ jɔːr ˈɑːn.sər/',
        context: 'إبداء الموقف الشخصي والتعليل الفلسفي الرصين (Critical Agreement & Ethical Justification).'
      },
      {
        id: 's3as_lit_u4_bac_q2c',
        num: '[BAC-Q2.c]',
        en: 'Write a short essay (10-12 lines) about the person in your family who has influenced you the most and explain why: The person who influenced me the most is my grandfather; through his patient storytelling, unwavering integrity, and lifelong devotion to our family, he taught me that true strength lies in humility, respect for knowledge, and unwavering compassion toward others.',
        nhqra: 'رَايت إِ شُورْت إِيسِي أَبَاوْت ذَا پِيرْسُن إِن يُور فَامِلِي هُو هَاز إِنْفـلُوِينْسد يُو ذَا مُوسْت: ذَا پِيرْسُن هُو إِنْفـلُوِينْسد مِي ذَا مُوسْت إِز مَاي غْرَانْد فَاذِر؛ ثْرُو هِيز پِيشِينت سْتُورِي تِيلِينغ، آند دِيڤُوشَن تُو آوَر فَامِلِي',
        ar: 'السؤال Q2 (ج): اكتب مقالاً موجزاً (10-12 سطراً) حول أكثر شخص في عائلتك أثر في حياتك واشرح الأسباب: — المقال النموذجي: أكثر شخص أثر في تكويني هو جدي الفاضل؛ فمن خلال حكاياته الحكيمة، ونزاهته الراسخة، وتفانيه المتواصل في رعاية أسرتنا، غرس في أعماقي أن القوة الحقيقية تكمن في التواضع، وتقدير العلم والمعرفة، والتعاطف اللامحدود مع سائر البشر.',
        ipa: '/raɪt ə ʃɔːt ˈes.eɪ əˈbaʊt ðə ˈpɜː.sən ɪn jɔː ˈfæm.əl.i huː hæz ˈɪn.flu.ənst juː ðə məʊst/',
        context: 'مقال شخصي تعبيري (Personal Reflective Essay: 10-12 lines): تكريم القدوة الأسرية وإبراز الفضائل الأخلاقية.'
      },
      {
        id: 's3as_lit_u4_bac_q3a',
        num: '[BAC-Q3.a]',
        en: 'Written Production Topic A (120-150 words): The importance of family traditions in Algerian culture. An essay celebrating intergenerational solidarity, Ramadan and Eid gatherings, collective Friday couscous, and how these cherished customs safeguard cultural identity and social cohesion.',
        nhqra: 'تُوڤِيك (أ): ذِي إِيمْپُورْتَانس أُوڤ فَامِلِي تْرَادِيشَنز إِن أَلْجِيرِيَان كَالْتْشُر — مَقَالٌ حِجَاجِيٌّ يَحْتَفِي بِالتَّضَامُنِ بَيْنَ الأَجْيَالِ، وَأَجْوَاءِ رَمَضَانَ وَالأَعْيَادِ، وَكُسْكُسِ الجُمُعَةِ العَائِلِيِّ التَّلِيد',
        ar: 'موضوع التعبير الكتابي (أ): أهمية التقاليد الأسرية في الثقافة الجزائرية — مخطط المقال الحجاجي (120-150 كلمة): مقال يحتفي بالتضامن والتكافل بين الأجيال في المجتمع الجزائري، وأجواء الألفة في رمضان والأعياد، واجتماع العائلة حول طبق الكسكس يوم الجمعة، وكيف تسهم هذه العادات في صون الهوية الوطنية والتماسك الاجتماعي.',
        ipa: '/ði ɪmˈpɔː.təns əv ˈfæm.əl.i trəˈdɪʃ.ənz ɪn ælˈdʒɪə.ri.ən ˈkʌl.tʃər/',
        context: 'الموضوع الاختياري الأول للتعبير الكتابي الرسمي (Written Production Topic A): التراث والتقاليد الأسرية الجزائرية الأصيلة.'
      },
      {
        id: 's3as_lit_u4_bac_q3b',
        num: '[BAC-Q3.b]',
        en: 'Written Production Topic B (120-150 words): Why empathy is the most important quality in human relationships. An essay arguing how walking in someone else\'s shoes prevents conflicts, heals emotional wounds, dismantles prejudice, and builds enduring friendships.',
        nhqra: 'تُوڤِيك (ب): وَاي إِمْپَاثِي إِز ذَا مُوسْت إِيمْپُورْتَانْت كْوَالِيتِي إِن هْيُومَان رِيلِيشَنشِيپْس — مَقَالٌ يُبَيِّنُ أَنَّ التَّفَهُّمَ الوِجْدَانِيَّ يَحْمِي مِنَ النِّزَاعَاتِ وَيَبْنِي جُسُورَ المَوَدَّةِ الخَالِدَة',
        ar: 'موضوع التعبير الكتابي (ب): لماذا يُعد التماهي الوجداني (Empathy) الصفة الأسمى في العلاقات الإنسانية — مخطط المقال الإقناعي (120-150 كلمة): يبرهن المقال كيف أن وضع النفس مكان الآخر وتفهم ظروفه يقي من النزاعات، ويضمد الجراح النفسية، ويزيل الأحكام المسبقة والأنانية، ويبني صداقات وشراكات إنسانية راسخة.',
        ipa: '/waɪ ˈem.pə.θi ɪz ðə məʊst ɪmˈpɔː.tənt ˈkwɒl.ə.ti ɪn ˈhjuː.mən rɪˈleɪ.ʃən.ʃɪps/',
        context: 'الموضوع الاختياري الثاني للتعبير الكتابي الرسمي (Written Production Topic B): قوة التفهم الوجداني في بناء السلام والتضامن.'
      },
      {
        id: 's3as_lit_u4_bac_q3c',
        num: '[BAC-Q3.c]',
        en: 'Written Production Topic C (120-150 words): The dangers of loneliness in modern society and how to fight it. An analytical essay examining the health risks of chronic isolation, digital addiction, and proposing proactive community volunteering, youth clubs, and family re-engagement as effective remedies.',
        nhqra: 'تُوڤِيك (ج): ذَا دِينْجِرْز أُوڤ لُونْلِينِيس إِن مُودِيرْن سُوسَايِتِي آند هَاو تُو فَايت إِت — مَقَالٌ تَحْلِيلِيٌّ يَسْتَعْرِضُ مَخَاطِرَ العُزْلَةِ الرَّقْمِيَّةِ وَيَقْتَرِحُ الحُلُولَ المَيْدَانِيَّةَ الفَعَّالَة',
        ar: 'موضوع التعبير الكتابي (ج): مخاطر الوحدة والعزلة في المجتمع المعاصر وكيفية التصدي لها — مخطط المقال التحليلي (120-150 كلمة): مقال يفحص التداعيات الصحية والنفسية الخطيرة للعزلة المزمنة والإدمان الرقمي على الشاشات، ويقترح حلولاً مجتمعية عملية مثل العمل التطوعي، ونوادي الشباب، والعودة لدفء التواصل الأسري الحي.',
        ipa: '/ðə ˈdeɪn.dʒəz əv ˈləʊn.li.nəs ɪn ˈmɒd.ən səˈsaɪ.ə.ti ænd haʊ tuː faɪt ɪt/',
        context: 'الموضوع الاختياري الثالث للتعبير الكتابي الرسمي (Written Production Topic C): محاربة العزلة في العصر الرقمي الحديث.'
      }
    ]
  }
];
