import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي لمادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)
 * الكتاب المدرسي المعتمد: «New Prospects» — وزارة التربية الوطنية / الديوان الوطني للمطبوعات المدرسية ONPS
 * الوحدة الثانية: Unit 2 — Safety First
 * الموضوع المحوري: Theme: Advertising, Consumers and Safety (الإشهار والمستهلكون والسلامة العامة)
 * الشعبة: 3AS Science (الشعب العلمية: علوم تجريبية، رياضيات، تقني رياضي، وتسيير واقتصاد)
 * السداسي: السداسي الأول (Term 1 / Semester 1)
 */

export const SECONDARY_3AS_UNIT2_OFFICIAL_DOC = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثالثة ثانوي (3AS / BAC)',
  educationalLevel: 'السنة الثالثة ثانوي (3AS) — الشعب العلمية (Science)',
  phase: 'الطور الثانوي • شهادة البكالوريا الرسمية',
  officialTextbook: 'New Prospects (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'الكتاب المدرسي New Prospects — السداسي الأول (Unit 2: Safety First)',
  unitNumber: 2,
  unitTitleEn: 'Unit 2: Safety First',
  unitTitleAr: 'الوحدة الثانية: السلامة أولاً (الإشهار، المستهلكون، والسلامة العامة)',
  theme: 'Advertising, Consumers and Safety',
  stream: '3AS Science (علوم تجريبية، رياضيات، تقني رياضي، تسيير واقتصاد)',
  term: 'السداسي الأول (Semester 1 / Term 1)',
  totalCards: 55,
  competencies: [
    'استيعاب وضبط مفاهيم حماية المستهلك (Consumer Protection) وسلامة المنتجات الغذائية والدوائية.',
    'التعرف على تقنيات الإشهار والتسويق (Advertising Techniques) ومخاطر الإعلانات المضللة للأطفال والمراهقين.',
    'قراءة وفهم ملصقات المنتجات (Product Labels)، المكونات (Ingredients)، وتواريخ الصلاحية والتحذيرات الصحية.',
    'المقارنة بين المنتجات العضوية (Organic Products) والمنتجات المصنعة، ودعم الاقتصاد الوطني بشراء المنتجات المحلية.',
    'التحكم في أدوات الربط المركبة والشرطية (Although, When, If, Which is why) لصياغة حجج منطقية متماسكة.',
    'تحليل نصوص امتحانات البكالوريا الرسمية (BAC-style Reading Comprehension) والإجابة المنهجية على أسئلة الفهم.',
    'تفكيك المقولات الاقتصادية والتسويقية (مثل "The best advertising is a product that works") وتحرير مقالات البكالوريا.'
  ]
};

export const secondary3ASUnit2Lessons: Lesson[] = [
  // =========================================================================
  // الدرس 01: Focus on Vocabulary — المصطلحات العشرة الأساسية في الإشهار وسلامة المستهلك
  // =========================================================================
  {
    id: 's3as_u2_l1_vocabulary_focus',
    name: '01 - Vocabulary Focus: Advertising, Consumers & Safety Terminology',
    category: 'السداسي الأول • 3AS شعب علمية • Unit 2: Safety First',
    icon: '🏷️',
    description: 'المصطلحات العشرة الجوهرية للوحدة الثانية من كتاب New Prospects: الإعلان، المستهلك، السلامة والأمان، المنتج، الملصق، المكونات، الإشهار، الجودة، التحذير، وحرية الاختيار.',
    academicModule: 'Unit 2: Safety First • Vocabulary Focus (10 Terms & Examples)',
    academicSource: 'New Prospects 3AS — Unit 2: Safety First (Vocabulary Focus)',
    grammarNotes: 'الاشتقاق الاسمي والفعلي للمصطلحات: advertise / advertising / advertisement, consume / consumer / consumption.',
    practiceTip: 'احفظ المصطلح مع مثاله النموذجي لتوظيفه مباشرة في أسئلة المرادفات والتعريفات في شهادة البكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u2_v01',
        num: '[V01]',
        en: 'Companies advertise their products on TV and social media.',
        nhqra: 'كَامْپَانِيزْ أَدْڤِيرْتَايزْ ذِيرْ پْرُودَاكْتْسْ أُون تِي ڤِي آند سُوشَل مِيدْيَا',
        ar: 'تُعلن الشركات وتسوّق لمنتجاتها عبر التلفاز ومنصات التواصل الاجتماعي.',
        ipa: '/ˈkʌm.pə.niz ˈæd.və.taɪz ðeər ˈprɒd.ʌkts ɒn ˌtiːˈviː ænd ˈsəʊ.ʃəl ˈmiː.di.ə/',
        context: 'Term: advertise (يعلن، يسوّق) • New Prospects Unit 2 Vocabulary Table'
      },
      {
        id: 's3as_u2_v02',
        num: '[V02]',
        en: 'Consumers have the right to know what they buy.',
        nhqra: 'كُونْسْيُومَرْز هَاڤ ذَا رَايْت تُو نُو وَاتْ ذِي بَايْ',
        ar: 'للمستهلكين كامل الحق في معرفة طبيعة ومصدر ما يشترونه بدقة.',
        ipa: '/kənˈsjuː.məz hæv ðə raɪt tuː nəʊ wɒt ðeɪ baɪ/',
        context: 'Term: consumer (مستهلك) • New Prospects Unit 2 Vocabulary Table'
      },
      {
        id: 's3as_u2_v03',
        num: '[V03]',
        en: 'Product safety must be the first priority of every company.',
        nhqra: 'پْرُودَاكْت سِيفْتِي مَاسْت بِى ذَا فِيرْسْت پْرَايُورِيتِي أُوڤ إِيڤْرِي كَامْپَانِي',
        ar: 'سلامة وأمان المنتج يجب أن تكون الأولوية القصوى والمطلقة لكل شركة.',
        ipa: '/ˈprɒd.ʌkt ˈseɪf.ti mʌst biː ðə fɜːst praɪˈɒr.ə.ti əv ˈev.ri ˈkʌm.pə.ni/',
        context: 'Term: safety (سلامة، أمان) • New Prospects Unit 2 Vocabulary Table'
      },
      {
        id: 's3as_u2_v04',
        num: '[V04]',
        en: 'Organic products are becoming more popular.',
        nhqra: 'أُورْغَانِيك پْرُودَاكْتْسْ آر بِيكَامِينغ مُور پُوڤْيُولَار',
        ar: 'أصبحت المنتجات العضوية والطبيعية تحظى بشعبية وإقبال متزايدين.',
        ipa: '/ɔːˈɡæn.ɪk ˈprɒd.ʌkts ɑːr bɪˈkʌm.ɪŋ mɔːr ˈpɒp.jə.lər/',
        context: 'Term: product (منتج) • New Prospects Unit 2 Vocabulary Table'
      },
      {
        id: 's3as_u2_v05',
        num: '[V05]',
        en: 'Always read the label before buying food.',
        nhqra: 'أُولْوِيز رِيد ذَا لِيبِل بِيفُور بَايِينغ فُودْ',
        ar: 'اقرأ دائماً الملصق التعريفي والبيانات المرفقة قبل شراء أي مادة غذائية.',
        ipa: '/ˈɔːl.weɪz riːd ðə ˈleɪ.bəl bɪˈfɔːr ˈbaɪ.ɪŋ fuːd/',
        context: 'Term: label (ملصق، بطاقة بيانات) • New Prospects Unit 2 Vocabulary Table'
      },
      {
        id: 's3as_u2_v06',
        num: '[V06]',
        en: 'Some ingredients can cause allergies.',
        nhqra: 'سَام إِنْغْرِيدِيَنْتْسْ كَان كُوز أَلِيرْجِيز',
        ar: 'يمكن لبعض المكونات والمواد الحافظة أن تسبب حساسية صحية خطيرة.',
        ipa: '/sʌm ɪnˈɡriː.di.ənts kæn kɔːz ˈæl.ə.dʒiz/',
        context: 'Term: ingredient (مكوّن، عنصر غذائي) • New Prospects Unit 2 Vocabulary Table'
      },
      {
        id: 's3as_u2_v07',
        num: '[V07]',
        en: 'Advertising influences what people buy.',
        nhqra: 'أَدْڤِيرْتَايزِينغ إِنْفْلُوإِنْسِيز وَات پِيپِلْ بَايْ',
        ar: 'يؤثر الإشهار والدعاية تأثيراً مباشراً على ما يقتنيه الناس ويستهلكونه.',
        ipa: '/ˈæd.və.taɪ.zɪŋ ˈɪn.flu.əns.ɪz wɒt ˈpiː.pəl baɪ/',
        context: 'Term: advertising (إعلانات، إشهار) • New Prospects Unit 2 Vocabulary Table'
      },
      {
        id: 's3as_u2_v08',
        num: '[V08]',
        en: 'Customers want good quality at a fair price.',
        nhqra: 'كَاسْتُومَرْز وُونْت غُود كْوُولِيتِي أَتْ إِ فِير پْرَايسْ',
        ar: 'يرغب الزبائن والمستهلكون في الحصول على جودة عالية بسعر عادل ومعقول.',
        ipa: '/ˈkʌs.tə.məz wɒnt ɡʊd ˈkwɒl.ə.ti æt ə feər praɪs/',
        context: 'Term: quality (جودة ونوعية) • New Prospects Unit 2 Vocabulary Table'
      },
      {
        id: 's3as_u2_v09',
        num: '[V09]',
        en: 'Cigarette packets carry a health warning.',
        nhqra: 'سِيغَارِيت پَاكِيتْس كَارِي إِ هِيلْث وُورْنِينغ',
        ar: 'تحمل علب السجائر والتبغ تحذيراً صحياً رسمياً ملزماً قانوناً.',
        ipa: '/ˌsɪɡ.ərˈet ˈpæk.ɪts ˈkær.i ə helθ ˈwɔː.nɪŋ/',
        context: 'Term: warning (تحذير وتنبيه صحي) • New Prospects Unit 2 Vocabulary Table'
      },
      {
        id: 's3as_u2_v10',
        num: '[V10]',
        en: 'Consumers today have a wide choice of products.',
        nhqra: 'كُونْسْيُومَرْز تُودِي هَاڤ إِ وَايْد تْشُويس أُوڤ پْرُودَاكْتْس',
        ar: 'يمتلك المستهلكون اليوم تشكيلة واسعة وخيارات متعددة من السلع والمنتجات.',
        ipa: '/kənˈsjuː.məz təˈdeɪ hæv ə waɪd tʃɔɪs əv ˈprɒd.ʌkts/',
        context: 'Term: choice (خيار، تنوع المنتجات) • New Prospects Unit 2 Vocabulary Table'
      }
    ]
  },

  // =========================================================================
  // الدرس 02: Sentence Bank (Types A & B) — الجمل التأسيسية البسيطة والمركبة
  // =========================================================================
  {
    id: 's3as_u2_l2_sentence_bank_types_a_b',
    name: '02 - Sentence Bank (Types A & B): Advertising Impact & Consumer Rights',
    category: 'السداسي الأول • 3AS شعب علمية • Unit 2: Safety First',
    icon: '🛡️',
    description: 'بنك الجمل الوزاري الرسمي (الأنماط A و B): الجمل التأسيسية البسيطة والمركبة حول تأثير الإشهار، قراءة الملصقات، الأطعمة العضوية، القوانين الصارمة لحماية الأطفال، ودعم المنتوج الوطني.',
    academicModule: 'Unit 2: Sentence Bank • Type A (Simple Foundation) & Type B (Compound & Applied Rules)',
    academicSource: 'New Prospects 3AS — Unit 2: Safety First (Sentence Bank)',
    grammarNotes: 'دراسة صيغ الجمل البسيطة (Subject + Verb + Object) والجمل المركبة بالأفعال الشرطية والمعدلة (should, can, are grown).',
    practiceTip: 'احرص على حفظ الجمل التأسيسية (Type A) لضبط الإملاء، والجمل المركبة (Type B) لتوظيفها في فقرات الإنتاج الكتابي.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u2_s01',
        num: '[S01]',
        en: 'Advertising influences us.',
        nhqra: 'أَدْڤِيرْتَايزِينغ إِنْفْلُوإِنْسِيزْ أَسْ',
        ar: 'الإشهار يؤثر فينا وفي اختياراتنا اليومية.',
        ipa: '/ˈæd.və.taɪ.zɪŋ ˈɪn.flu.əns.ɪz ʌs/',
        context: '(Type A) Simple Foundation Statement • Unit 2'
      },
      {
        id: 's3as_u2_s02',
        num: '[S02]',
        en: 'He read the label.',
        nhqra: 'هِى رِيد ذَا لِيبِل',
        ar: 'لقد قرأ الملصق الإرشادي للمنتج بتمعن.',
        ipa: '/hiː red ðə ˈleɪ.bəl/',
        context: '(Type A) Past Simple of "read" • Unit 2'
      },
      {
        id: 's3as_u2_s03',
        num: '[S03]',
        en: 'The product is safe.',
        nhqra: 'ذَا پْرُودَاكْت إِز سِيفْ',
        ar: 'المنتج آمن ومستوفٍ لمعايير الجودة والسلامة.',
        ipa: '/ðə ˈprɒd.ʌkt ɪz seɪf/',
        context: '(Type A) Quality Statement in Present Simple • Unit 2'
      },
      {
        id: 's3as_u2_s04',
        num: '[S04]',
        en: 'She is a consumer.',
        nhqra: 'شِي إِز إِ كُونْسْيُومَر',
        ar: 'إنها مستهلكة واعية بحقوقها وواجباتها.',
        ipa: '/ʃiː ɪz ə kənˈsjuː.mər/',
        context: '(Type A) Role Identification • Unit 2'
      },
      {
        id: 's3as_u2_s21',
        num: '[S21]',
        en: 'The warning is clear.',
        nhqra: 'ذَا وُورْنِينغ إِز كْلِيرْ',
        ar: 'التحذير الصحي صريح وواضح ولا لبس فيه.',
        ipa: '/ðə ˈwɔː.nɪŋ ɪz klɪər/',
        context: '(Type A) Safety Notification • Unit 2'
      },
      {
        id: 's3as_u2_s22',
        num: '[S22]',
        en: 'The quality is high.',
        nhqra: 'ذَا كْوُولِيتِي إِز هَايْ',
        ar: 'الجودة والنوعية رفيعة المستوى وتطابق المقاييس.',
        ipa: '/ðə ˈkwɒl.ə.ti ɪz haɪ/',
        context: '(Type A) High Standard Statement • Unit 2'
      },
      {
        id: 's3as_u2_s23',
        num: '[S23]',
        en: 'She has a choice.',
        nhqra: 'شِي هَاز إِ تْشُويسْ',
        ar: 'لديها حرية الاختيار بين عدة بدائل وسلع.',
        ipa: '/ʃiː hæz ə tʃɔɪs/',
        context: '(Type A) Consumer Empowerment • Unit 2'
      },
      {
        id: 's3as_u2_s05',
        num: '[S05]',
        en: 'Consumers should always read the label before buying food products.',
        nhqra: 'كُونْسْيُومَرْز شُود أُولْوِيز رِيد ذَا لِيبِل بِيفُور بَايِينغ فُود پْرُودَاكْتْس',
        ar: 'ينبغي على المستهلكين دائماً قراءة البطاقة المرفقة قبل شراء المنتجات الغذائية.',
        ipa: '/kənˈsjuː.məz ʃʊd ˈɔːl.weɪz riːd ðə ˈleɪ.bəl bɪˈfɔːr ˈbaɪ.ɪŋ fuːd ˈprɒd.ʌkts/',
        context: '(Type B) Prescriptive Compound Statement (should + bare inf) • Unit 2'
      },
      {
        id: 's3as_u2_s06',
        num: '[S06]',
        en: 'Modern advertising uses many techniques to convince people to buy.',
        nhqra: 'مُودِرْن أَدْڤِيرْتَايزِينغ يُوزِيز مِينِي تِكْنِيكْس تُو كُونْڤِينْس پِيپِل تُو بَايْ',
        ar: 'تستخدم الإعلانات المعاصرة تقنيات واستراتيجيات متعددة لإقناع الناس بالشراء.',
        ipa: '/ˈmɒd.ən ˈæd.və.taɪ.zɪŋ ˈjuːz.ɪz ˈmen.i tekˈniːks tuː kənˈvɪns ˈpiː.pəl tuː baɪ/',
        context: '(Type B) Informative Statement on Marketing Psychology • Unit 2'
      },
      {
        id: 's3as_u2_s07',
        num: '[S07]',
        en: 'Some ingredients in food can cause serious allergies in children.',
        nhqra: 'سَام إِنْغْرِيدِيَنْتْس إِن فُود كَان كُوز سِيرِيُوس أَلِيرْجِيز إِن تْشِيلْدْرِن',
        ar: 'قد تتسبب بعض مكونات الأغذية في حدوث حساسية خطيرة لدى الأطفال.',
        ipa: '/sʌm ɪnˈɡriː.di.ənts ɪn fuːd kæn kɔːz ˈsɪə.ri.əs ˈæl.ə.dʒiz ɪn ˈtʃɪl.drən/',
        context: '(Type B) Health Hazard Warning (can cause) • Unit 2'
      },
      {
        id: 's3as_u2_s08',
        num: '[S08]',
        en: 'Organic products are grown without chemical pesticides.',
        nhqra: 'أُورْغَانِيك پْرُودَاكْتْس آر غْرُون وِيذَاوت كِيمِيكَال پِيسْتِيسَايْدز',
        ar: 'تُزرع المنتجات العضوية وتُنتج دون استعمال المبيدات الحشرية الكيميائية.',
        ipa: '/ɔːˈɡæn.ɪk ˈprɒd.ʌkts ɑːr ɡrəʊn wɪˈðaʊt ˈkem.ɪ.kəl ˈpes.tɪ.saɪdz/',
        context: '(Type B) Passive Voice Construction (are grown) • Unit 2'
      },
      {
        id: 's3as_u2_s09',
        num: '[S09]',
        en: 'The government has strict laws about advertising to children.',
        nhqra: 'ذَا غَاڤِرْنْمِينْت هَاز سْتْرِيكْت لُوز أَبَاوت أَدْڤِيرْتَايزِينغ تُو تْشِيلْدْرِن',
        ar: 'تسن الحكومة قوانين وتشريعات صارمة تقيد الإشهار الموجه لفئة الأطفال.',
        ipa: '/ðə ˈɡʌv.ən.mənt hæz strɪkt lɔːz əˈbaʊt ˈæd.və.taɪ.zɪŋ tuː ˈtʃɪl.drən/',
        context: '(Type B) Regulatory Policy Statement • Unit 2'
      },
      {
        id: 's3as_u2_s24',
        num: '[S24]',
        en: 'Cigarette advertising is banned in many countries.',
        nhqra: 'سِيغَارِيت أَدْڤِيرْتَايزِينغ إِز بَانْد إِن مِينِي كَانْتْرِيز',
        ar: 'يُحظر الإعلان عن السجائر والتبغ حظراً باتاً في الكثير من دول العالم.',
        ipa: '/ˌsɪɡ.ərˈet ˈæd.və.taɪ.zɪŋ ɪz bænd ɪn ˈmen.i ˈkʌn.triz/',
        context: '(Type B) Passive Voice Regulatory Statement (is banned) • Unit 2'
      },
      {
        id: 's3as_u2_s25',
        num: '[S25]',
        en: 'Some advertisements use famous people to sell their products.',
        nhqra: 'سَام أَدْڤِيرْتَايزْمِينْتْس يُوز فِيمُوس پِيپِل تُو سِيل ذِير پْرُودَاكْتْس',
        ar: 'تعتمد بعض الإعلانات على المشاهير والنجوم لترويج وبيع منتجاتها.',
        ipa: '/sʌm ədˈvɜː.tɪs.mənts juːz ˈfeɪ.məs ˈpiː.pəl tuː sel ðeər ˈprɒd.ʌkts/',
        context: '(Type B) Marketing Strategy (Celebrity Endorsement) • Unit 2'
      },
      {
        id: 's3as_u2_s26',
        num: '[S26]',
        en: 'Buying local products supports the national economy.',
        nhqra: 'بَايِينغ لُوكَال پْرُودَاكْتْس سَاپُورْتْس ذَا نَاشُونَال إِيكُونُومِي',
        ar: 'شراء واقتناء المنتجات المحلية يدعم ويعزز الاقتصاد الوطني الجزائري.',
        ipa: '/ˈbaɪ.ɪŋ ˈləʊ.kəl ˈprɒd.ʌkts səˈpɔːts ðə ˈnæʃ.ən.əl ɪˈkɒn.ə.mi/',
        context: '(Type B) Civic & Economic Responsibility (Gerund subject) • Unit 2'
      }
    ]
  },

  // =========================================================================
  // الدرس 03: Sentence Bank (Type C) — الجمل المركبة والتحليلية المتقدمة
  // =========================================================================
  {
    id: 's3as_u2_l3_sentence_bank_type_c',
    name: '03 - Sentence Bank (Type C): Advanced Analytical & Conditional Sentences',
    category: 'السداسي الأول • 3AS شعب علمية • Unit 2: Safety First',
    icon: '⚖️',
    description: 'بنك الجمل الوزاري الرسمي (النمط C): الجمل المركبة والتحليلية المطولة التي تناقش التضليل الإعلاني، ثقافة الاستهلاك، جمعيات حماية المستهلك، حماية السوق الجزائرية، والآثار السلبية للوجبات السريعة وإعلاناتها.',
    academicModule: 'Unit 2: Sentence Bank • Type C (Complex, Conditional & Evaluative Statements)',
    academicSource: 'New Prospects 3AS — Unit 2: Safety First (Sentence Bank)',
    grammarNotes: 'الروابط المنطقية المركبة: روابط التناقض (Although)، روابط السبب والنتيجة (which is why)، وصيغ الشرط النوع الأول والثاني (If + Past Simple, would + inf).',
    practiceTip: 'هذه الجمل تمثل الركيزة الأهم لكتابة الفقرة والمقال في امتحان شهادة البكالوريا لشعب العلوم والتكنولوجيا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u2_s10',
        num: '[S10]',
        en: 'Although advertising plays an important role in informing consumers about new products, it can also be misleading when companies use exaggerated claims, hidden warnings, or unrealistic images that push people into buying things they do not really need.',
        nhqra: 'أُولْذُو أَدْڤِيرْتَايزِينغ پْلِيز إِن إِيمْپُورْتَانت رُول إِن إِنْفُورْمِينغ كُونْسْيُومَرْز أَبَاوت نْيُو پْرُودَاكْتْس، إِت كَان أُولْسُو بِى مِيسْلِيدِينغ وِين كَامْپَانِيز يُوز إِغْزَاجِرِيتِد كْلِيمْز، هِيدِن وُورْنِينغز، أُور أَنْرِيَالِيسْتِيك إِيمِيجِيز ذَات پُوش پِيپِل إِنْتُو بَايِينغ ثِينغز ذِي دُو نُوت رِيَالِي نِيدْ',
        ar: 'رغم أن الإشهار يلعب دوراً هاماً في إعلام المستهلكين بالمنتجات الجديدة، إلا أنه قد يكون مضللاً عندما تلجأ الشركات إلى ادعاءات مبالغ فيها، أو تحذيرات مخفية، أو صور خيالية تدفع الناس لشراء أشياء لا يحتاجونها في الواقع.',
        ipa: '/ɔːlˈðəʊ ˈæd.və.taɪ.zɪŋ pleɪz ən ɪmˈpɔː.tənt rəʊl ɪn ɪnˈfɔː.mɪŋ kənˈsjuː.məz əˈbaʊt njuː ˈprɒd.ʌkts, ɪt kæn ˈɔːl.səʊ biː ˌmɪsˈliː.dɪŋ wen ˈkʌm.pə.niz juːz ɪɡˈzædʒ.ə.reɪ.tɪd kleɪmz/',
        context: '(Type C) Concession Clause with "Although" & Critical Advertising Analysis • Unit 2'
      },
      {
        id: 's3as_u2_s11',
        num: '[S11]',
        en: 'When we choose what to eat, what to wear, or what medicine to take, we are making decisions that affect not only our health but also the health of our families, which is why consumer education is now considered a basic life skill.',
        nhqra: 'وِين وِي تْشُوز وَات تُو إِيتْ، وَات تُو وِيرْ، أُور وَات مِيدِيسِن تُو تِيكْ، وِي آر مِيكِينغ دِيسِيژِنز ذَات أَفِيكْت نُوت أُونْلِي آوَر هِيلْث بَات أُولْسُو ذَا هِيلْث أُوڤ آوَر فَامِيلِيزْ، وِيتش إِز وَاي كُونْسْيُومَر إِيدْيُوكِيشَن إِز نَاو كُونْسِيدَرْد إِ بِيْسِيك لَايْف سْكِيلْ',
        ar: 'عندما نختار ما نأكله أو نرتديه أو ما نتناوله من دواء، فإننا نتخذ قرارات تؤثر ليس فقط على صحتنا بل على صحة عائلاتنا أيضاً، ولهذا السبب أصبح التثقيف الاستهلاكي مهارة حياتية أساسية.',
        ipa: '/wen wiː tʃuːz wɒt tuː iːt, wɒt tuː weər, ɔːr wɒt ˈmed.sɪn tuː teɪk, wiː ɑːr ˈmeɪ.kɪŋ dɪˈsɪʒ.ənz ðæt əˈfekt nɒt ˈəʊn.li ˈaʊər helθ bʌt ˈɔːl.səʊ ðə helθ əv ˈaʊər ˈfæm.əl.iz/',
        context: '(Type C) Correlative Structure "not only... but also" & Result Clause • Unit 2'
      },
      {
        id: 's3as_u2_s12',
        num: '[S12]',
        en: 'The role of consumer protection associations is to defend the rights of ordinary people, to test the quality of products sold in the market, and to publish honest reports that help citizens make safe and informed choices.',
        nhqra: 'ذَا رُول أُوڤ كُونْسْيُومَر پْرُوتِيكْشَن أَسُوسِييِشَنز إِز تُو دِيفِيند ذَا رَايْتْس أُوڤ أُورْدِينَارِي پِيپِل، تُو تِيسْت ذَا كْوُولِيتِي أُوڤ پْرُودَاكْتْس سُولْد إِن ذَا مَارْكِيت، آند تُو پَابْلِيش أُونِسْت رِيپُورْتْس ذَات هِيلْپ سِيتِيزِنز مِيك سِيف آند إِنْفُورْمْد تْشُويسِيز',
        ar: 'يتمثل دور جمعيات حماية المستهلك في الدفاع عن حقوق عامة الناس، واختبار جودة السلع والمنتجات المعروضة في السوق، ونشر تقارير نزيهة تساعد المواطنين على اتخاذ خيارات آمنة ومدروسة.',
        ipa: '/ðə rəʊl əv kənˈsjuː.mər prəˈtek.ʃən əˌsəʊ.siˈeɪ.ʃənz ɪz tuː dɪˈfend ðə raɪts əv ˈɔː.dən.ri ˈpiː.pəl, tuː test ðə ˈkwɒl.ə.ti əv ˈprɒd.ʌkts səʊld ɪn ðə ˈmɑː.kɪt/',
        context: '(Type C) Parallel Infinitive Structures (to defend, to test, to publish) • Unit 2'
      },
      {
        id: 's3as_u2_s27',
        num: '[S27]',
        en: 'If every Algerian consumer learned to read product labels carefully, compare prices, and refuse to buy fake or unsafe goods, the market would become much safer and more honest in just a few years.',
        nhqra: 'إِف إِيڤْرِي أَلْجِيرِيَان كُونْسْيُومَر لِيرْنْد تُو رِيد پْرُودَاكْت لِيبِلز كِيرْفُولِي، كُومْپِير پْرَايسِيز، آند رِيفْيُوز تُو بَاي فِيك أُور أَن سِيف غُودْز، ذَا مَارْكِيت وُود بِيكَام مَاتش سِيفَر آند مُور أُونِسْت إِن جَاسْت إِ فْيُو يِيرْز',
        ar: 'لو تعلّم كل مستهلك جزائري قراءة ملصقات المنتجات بعناية، ومقارنة الأسعار، ورفض شراء السلع المغشوشة أو غير الآمنة، لأصبح السوق أكثر أماناً ونزاهة في غضون بضع سنوات فقط.',
        ipa: '/ɪf ˈev.ri ælˈdʒɪə.ri.ən kənˈsjuː.mər lɜːnd tuː riːd ˈprɒd.ʌkt ˈleɪ.bəlz ˈkeə.fəl.i, kəmˈpeər ˈpraɪs.ɪz, ænd rɪˈfjuːz tuː baɪ feɪk ɔːr ʌnˈseɪf ɡʊdz, ðə ˈmɑː.kɪt wʊd bɪˈkʌm mʌtʃ ˈseɪ.fər/',
        context: '(Type C) Second Conditional (Unreal/Hypothetical Situation: If + Past, would + inf) • Unit 2'
      },
      {
        id: 's3as_u2_s28',
        num: '[S28]',
        en: 'The misuse of mobile phones while driving, the addiction to junk food, and the overconsumption of sugary drinks are all examples of how advertising can have a negative impact on public health when it is not properly controlled.',
        nhqra: 'ذَا مِيسْ يُوز أُوڤ مُوبَايْل فُونز وَايْل دْرَايڤِينغ، ذِي أَدِيكْشَن تُو جَانْك فُود، آند ذِي أُوڤِيركُونْسَامْپشَن أُوڤ شُو غَارِي دْرِينْكْس آر أُول إِغْزَامْپِلز أُوڤ هَاو أَدْڤِيرْتَايزِينغ كَان هَاڤ إِ نِيغَاتِيڤ إِيمْپَاكْت أُون پَابْلِيك هِيلْث وِين إِت إِز نُوت پْرُو پِيرْلِي كُونْتْرُولْد',
        ar: 'إن الاستخدام الخاطئ للهواتف المحمولة أثناء القيادة، والإدمان على الوجبات السريعة، والإفراط في استهلاك المشروبات السكرية، كلها أمثلة حية على الكيفية التي يمكن للإشهار أن يؤثر بها سلباً على الصحة العامة حين لا يخضع لرقابة محكمة.',
        ipa: '/ðə ˌmɪsˈjuːs əv ˈməʊ.baɪl fəʊnz waɪl ˈdraɪ.vɪŋ, ðɪ əˈdɪk.ʃən tuː dʒʌŋk fuːd, ænd ðɪ ˌəʊ.və.kənˈsʌmp.ʃən əv ˈʃʊɡ.ər.i drɪŋks ɑːr ɔːl ɪɡˈzɑːm.pəlz əv haʊ ˈæd.və.taɪ.zɪŋ kæn hæv ə ˈneɡ.ə.tɪv ˈɪm.pækt/',
        context: '(Type C) Complex Noun Phrases as Subject with Passive Dependent Clause • Unit 2'
      }
    ]
  },

  // =========================================================================
  // الدرس 04: Sentence Bank (Types D & E) — أسئلة التفكير النقدي ومواضيع النقاش
  // =========================================================================
  {
    id: 's3as_u2_l4_sentence_bank_types_d_e',
    name: '04 - Sentence Bank (Types D & E): Critical Inquiries & Classroom Debates',
    category: 'السداسي الأول • 3AS شعب علمية • Unit 2: Safety First',
    icon: '💬',
    description: 'بنك الجمل الوزاري الرسمي (الأنماط D و E): أسئلة الفهم والتفكير النقدي الموجهة (Type D) ومواضيع المناقشة الجماعية والتحليلية (Type E) حول حظر إعلانات المدارس، التمييز بين المنتجات العضوية، النصب الإلكتروني، ومقولة "الزبون هو الملك".',
    academicModule: 'Unit 2: Sentence Bank • Type D (Critical Thinking Questions) & Type E (Debates & Oral/Written Tasks)',
    academicSource: 'New Prospects 3AS — Unit 2: Safety First (Sentence Bank)',
    grammarNotes: 'تراكيب أدوات الاستفهام المتقدمة (What, Why, How, Should) وصيغ المقارنة والمحاجة (Compare, Analyze, Discuss).',
    practiceTip: 'تدرب على صياغة إجابات كاملة لكل سؤال من هذه الأسئلة لتوظيفها في أسئلة فهم النصوص والتعبير الكتابي للبكالوريا.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u2_s13',
        num: '[S13]',
        en: 'What information should a food label contain?',
        nhqra: 'وَات إِنْفُورْمِيشَن شُود إِ فُود لِيبِل كُونْتِينْ؟',
        ar: 'ما هي المعلومات والبيانات الإلزامية التي يجب أن يتضمنها ملصق المنتجات الغذائية (المكونات، تاريخ الصلاحية، بلد المنشأ، والقيمة الغذائية)؟',
        ipa: '/wɒt ˌɪn.fəˈmeɪ.ʃən ʃʊd ə fuːd ˈleɪ.bəl kənˈteɪn?/',
        context: '(Type D) Critical Inquiry on Product Regulations • Unit 2'
      },
      {
        id: 's3as_u2_s14',
        num: '[S14]',
        en: 'Why is advertising to children considered unethical by some people?',
        nhqra: 'وَاي إِز أَدْڤِيرْتَايزِينغ تُو تْشِيلْدْرِن كُونْسِيدَرْد أَن إِثِيكَال بَاي سَام پِيپِلْ؟',
        ar: 'لماذا يعتبر الإشهار الموجه للأطفال سلوكاً غير أخلاقي في نظر بعض الخبراء (بسبب قلة إدراكهم وسهولة استغلال براءتهم)؟',
        ipa: '/waɪ ɪz ˈæd.və.taɪ.zɪŋ tuː ˈtʃɪl.drən kənˈsɪd.əd ʌnˈeθ.ɪ.kəl baɪ sʌm ˈpiː.pəl?/',
        context: '(Type D) Moral Dilemma Question in Advertising Ethics • Unit 2'
      },
      {
        id: 's3as_u2_s15',
        num: '[S15]',
        en: 'Do you trust advertisements on TV? Why or why not?',
        nhqra: 'دُو يُو تْرَاسْت أَدْڤِيرْتَايزْمِينْتْس أُون تِي ڤِي؟ وَاي أُور وَاي نُوتْ؟',
        ar: 'هل تثق في الإعلانات المعروضة على شاشات التلفزيون؟ ولماذا تثق أو لا تثق بها؟',
        ipa: '/duː juː trʌst ədˈvɜː.tɪs.mənts ɒn ˌtiːˈviː? waɪ ɔːr waɪ nɒt?/',
        context: '(Type D) Personal Stance & Justification Question • Unit 2'
      },
      {
        id: 's3as_u2_s16',
        num: '[S16]',
        en: 'How can social media advertising be dangerous for teenagers?',
        nhqra: 'هَاو كَان سُوشَل مِيدْيَا أَدْڤِيرْتَايزِينغ بِى دِينْجِرُوس فُور تِينْ إِيجَرْز؟',
        ar: 'كيف يمكن لإعلانات مواقع التواصل الاجتماعي أن تشكل خطراً على فئة المراهقين (الترويج للمظاهر الزائفة والمنتجات مجهولة المصدر)؟',
        ipa: '/haʊ kæn ˈsəʊ.ʃəl ˈmiː.di.ə ˈæd.və.taɪ.zɪŋ biː ˈdeɪn.dʒər.əs fɔːr ˈtiːnˌeɪ.dʒəz?/',
        context: '(Type D) Social Impact Question on Digital Marketing • Unit 2'
      },
      {
        id: 's3as_u2_s17',
        num: '[S17]',
        en: 'What is the difference between organic and conventional food?',
        nhqra: 'وَات إِز ذَا دِيفْرِينس بِيـتْوِين أُورْغَانِيك آند كُونْڤِينْشُونَال فُودْ؟',
        ar: 'ما هو الفرق الجوهري بين الأغذية العضوية الطبيعية والأغذية التقليدية المعالجة كيميائياً؟',
        ipa: '/wɒt ɪz ðə ˈdɪf.ər.əns bɪˈtwiːn ɔːˈɡæn.ɪk ænd kənˈven.ʃən.əl fuːd?/',
        context: '(Type D) Comparative Technical Question • Unit 2'
      },
      {
        id: 's3as_u2_s29',
        num: '[S29]',
        en: 'Name three things you should check before buying food.',
        nhqra: 'نِيم ثْرِي ثِينغز يُو شُود تْشِيك بِيفُور بَايِينغ فُودْ',
        ar: 'اذكر ثلاثة أمور أساسية يجب عليك التحقق منها قبل شراء أي طعام (تاريخ الصلاحية، قائمة المكونات، وسلامة التعليب).',
        ipa: '/neɪm θriː θɪŋz juː ʃʊd tʃek bɪˈfɔːr ˈbaɪ.ɪŋ fuːd/',
        context: '(Type D) Practical Consumer Safety Checklist • Unit 2'
      },
      {
        id: 's3as_u2_s30',
        num: '[S30]',
        en: 'Why do some companies exaggerate the qualities of their products?',
        nhqra: 'وَاي دُو سَام كَامْپَانِيز إِغْزَاجِرِيت ذَا كْوُولِيتِيز أُوڤ ذِير پْرُودَاكْتْسْ؟',
        ar: 'لماذا تلجأ بعض الشركات إلى تضخيم والمبالغة في مزايا ومواصفات منتجاتها (لتحقيق ربح سريع وجذب الزبائن السذج)؟',
        ipa: '/waɪ duː sʌm ˈkʌm.pə.niz ɪɡˈzædʒ.ə.reɪt ðə ˈkwɒl.ə.tiz əv ðeər ˈprɒd.ʌkts?/',
        context: '(Type D) Ethical Business Inquiry on False Claims • Unit 2'
      },
      {
        id: 's3as_u2_s31',
        num: '[S31]',
        en: 'How do you know if an online advertisement is a scam?',
        nhqra: 'هَاو دُو يُو نُو إِف أَن أُونْلَايْن أَدْڤِيرْتَايزْمِينْت إِز إِ سْكَامْ؟',
        ar: 'كيف تميز وتكتشف ما إذا كان الإعلان عبر الإنترنت عملية احتيال ونصب مالي (عروض مبالغ فيها وطلب معلومات مصرفية سرية)؟',
        ipa: '/haʊ duː juː nəʊ ɪf ən ˈɒn.laɪn ədˈvɜː.tɪs.mənt ɪz ə skæm?/',
        context: '(Type D) Cybersecurity & Consumer Vigilance Question • Unit 2'
      },
      {
        id: 's3as_u2_s32',
        num: '[S32]',
        en: 'Should celebrities be paid to advertise unhealthy products?',
        nhqra: 'شُود سِيلِيبْرِيتِيز بِى پِيد تُو أَدْڤِيرْتَايز أَن هِيلْثِي پْرُودَاكْتْسْ؟',
        ar: 'هل يجوز دفع أموال للمشاهير للترويج لمنتجات مضرة بالصحة كالمشروبات السكرية والوجبات غير الصحية؟',
        ipa: '/ʃʊd səˈleb.rə.tiz biː peɪd tuː ˈæd.və.taɪz ʌnˈhel.θi ˈprɒd.ʌkts?/',
        context: '(Type D) Moral Accountability Question for Influencers • Unit 2'
      },
      {
        id: 's3as_u2_s18',
        num: '[S18]',
        en: 'Discuss with your classmate whether all advertising should be banned in schools.',
        nhqra: 'دِيسْكَاس وِيذ يُور كْلَاسْمِيت وِيذَر أُول أَدْڤِيرْتَايزِينغ شُود بِى بَانْد إِن سْكُولْز',
        ar: 'ناقش مع زميلك في القسم مسألة حظر جميع أشكال الإعلانات التجارية داخل المؤسسات التعليمية والمدارس.',
        ipa: '/dɪˈskʌs wɪð jɔːr ˈklɑːs.meɪt ˈweð.ər ɔːl ˈæd.və.taɪ.zɪŋ ʃʊd biː bænd ɪn skuːlz/',
        context: '(Type E) Classroom Debate Prompt on Educational Neutrality • Unit 2'
      },
      {
        id: 's3as_u2_s19',
        num: '[S19]',
        en: 'Compare advertising on TV with advertising on the internet.',
        nhqra: 'كُومْپِير أَدْڤِيرْتَايزِينغ أُون تِي ڤِي وِيذ أَدْڤِيرْتَايزِينغ أُون ذِي إِنْتِرْنِيت',
        ar: 'قارن بين الإعلانات المبثوثة عبر التلفزيون وتلك المنتشرة على شبكة الإنترنت من حيث الانتشار والتحكم والتأثير.',
        ipa: '/kəmˈpeər ˈæd.və.taɪ.zɪŋ ɒn ˌtiːˈviː wɪð ˈæd.və.taɪ.zɪŋ ɒn ðɪ ˈɪn.tə.net/',
        context: '(Type E) Comparative Media Analysis Task • Unit 2'
      },
      {
        id: 's3as_u2_s20',
        num: '[S20]',
        en: 'Explain why consumer awareness is essential for a healthy society.',
        nhqra: 'إِكْسْپْلِين وَاي كُونْسْيُومَر أَوِيرْنِس إِز إِسِينْشَل فُور إِ هِيلْثِي سُوسَايِتِي',
        ar: 'اشرح وعلل لماذا يُعد الوعي الاستهلاكي عنصراً جوهرياً لبناء مجتمع سليم وصحي.',
        ipa: '/ɪkˈspleɪn waɪ kənˈsjuː.mər əˈweə.nəs ɪz ɪˈsen.ʃəl fɔːr ə ˈhel.θi səˈsaɪ.ə.ti/',
        context: '(Type E) Expository Essay/Speech Preparation • Unit 2'
      },
      {
        id: 's3as_u2_s33',
        num: '[S33]',
        en: 'Analyze the impact of advertising on the eating habits of teenagers.',
        nhqra: 'أَنَالَايز ذِي إِيمْپَاكْت أُوڤ أَدْڤِيرْتَايزِينغ أُون ذِي إِيتِينغ هَابِيتْس أُوڤ تِينْ إِيجَرْز',
        ar: 'حلّل أثر الإشهار والدعاية التجارية على العادات الغذائية وسلوكيات الأكل لدى فئة المراهقين.',
        ipa: '/ˈæn.əl.aɪz ðɪ ˈɪm.pækt əv ˈæd.və.taɪ.zɪŋ ɒn ðɪ ˈiː.tɪŋ ˈhæb.ɪts əv ˈtiːnˌeɪ.dʒəz/',
        context: '(Type E) Analytical Essay Prompt on Youth Health Trends • Unit 2'
      },
      {
        id: 's3as_u2_s34',
        num: '[S34]',
        en: 'Discuss whether governments should limit the amount of advertising children see.',
        nhqra: 'دِيسْكَاس وِيذَر غَاڤِرْنْمِينْتْس شُود لِيمِيت ذِي أَمَاوْنْت أُوڤ أَدْڤِيرْتَايزِينغ تْشِيلْدْرِن سِي',
        ar: 'ناقش ما إذا كان يجب على الحكومات تقييد حجم وتواتر الإعلانات التجارية التي يتعرض لها الأطفال.',
        ipa: '/dɪˈskʌs ˈweð.ər ˈɡʌv.ən.mənts ʃʊd ˈlɪm.ɪt ðɪ əˈmaʊnt əv ˈæd.və.taɪ.zɪŋ ˈtʃɪl.drən siː/',
        context: '(Type E) Argumentative Debate on Government Regulation • Unit 2'
      },
      {
        id: 's3as_u2_s35',
        num: '[S35]',
        en: 'Explain why "the customer is king" is still a useful principle in modern business.',
        nhqra: 'إِكْسْپْلِين وَاي "ذَا كَاسْتُومَر إِز كِينغ" إِز سْتِيل إِ يُوسْفُول پْرِينْسِيپِل إِن مُودِرْن بِيزْنِس',
        ar: 'اشرح لماذا لا يزال مبدأ "الزبون هو الملك" قاعدة قيّمة ومفيدة في التجارة المعاصرة لضمان النزاهة ورضا المستهلك.',
        ipa: '/ɪkˈspleɪn waɪ "ðə ˈkʌs.tə.mər ɪz kɪŋ" ɪz stɪl ə ˈjuːs.fəl ˈprɪn.sə.pəl ɪn ˈmɒd.ən ˈbɪz.nɪs/',
        context: '(Type E) Business Philosophy & Customer Service Exposition • Unit 2'
      }
    ]
  },

  // =========================================================================
  // الدرس 05: BAC Reading Comprehension — أسئلة الفهم وتحليل النص الوزاري (Q1)
  // =========================================================================
  {
    id: 's3as_u2_l5_bac_reading_comprehension',
    name: '05 - BAC Reading Comprehension: Unsafe Products & Consumer Agencies (Q1)',
    category: 'السداسي الأول • 3AS شعب علمية • Unit 2: Safety First',
    icon: '📝',
    description: 'نموذج النص الرسمي للبكالوريا (BAC Reading Comprehension): نص متكامل حول المنتجات الخطيرة، وكالات حماية المستهلك الحكومية، معالجة الأسئلة الأربعة الوزارية، وفقرة حلول المواطن الجزائري لحماية نفسه.',
    academicModule: 'Unit 2: BAC-style Questions • Reading Comprehension & Text Evaluation (Q1)',
    academicSource: 'New Prospects 3AS — Unit 2: Safety First (BAC Assessment Section Q1)',
    grammarNotes: 'منهجية الإجابة وفق سلم التنقيط الوزاري الرسمي للبكالوريا: الاستخراج الدقيق، إعادة الصياغة، وصياغة فقرة حلول مقترحة.',
    practiceTip: 'اقرأ النص واستخرج الشواهد النصية حرفياً، ثم صيغ إجابة السؤال التلخيصي بأسلوبك الخاص في 8 إلى 10 أسطر.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u2_bac_q1_a',
        num: '[BAC Q1(a)]',
        en: 'According to the text, what kinds of dangerous products are sold to consumers? (Toys with toxic chemicals, food with harmful additives, and medicines without proper labels).',
        nhqra: 'أَكُورْدِينغ تُو ذَا تِيكْسْت، وَات كَايْنْدز أُوڤ دِينْجِرُوس پْرُودَاكْتْس آر سُولْد تُو كُونْسْيُومَرْز؟',
        ar: 'وفقاً للنص، ما هي أنواع السلع الخطيرة التي تُباع للمستهلكين؟ (ألعاب أطفال تحتوي على مواد كيميائية سامة، أغذية بها مضافات ومواد حافظة ضارة، وأدوية تُباع دون ملصقات إرشادية صحيحة).',
        ipa: '/əˈkɔː.dɪŋ tuː ðə tekst, wɒt kaɪndz əv ˈdeɪn.dʒər.əs ˈprɒd.ʌkts ɑːr səʊld tuː kənˈsjuː.məz?/',
        context: 'Reading Comprehension (Fact Retrieval): "Every year, millions of consumers around the world buy products that are dangerous for their health or for their families..."'
      },
      {
        id: 's3as_u2_bac_q1_b',
        num: '[BAC Q1(b)]',
        en: 'What is the role of consumer protection agencies? (To test products before they reach the market and punish companies that break safety rules).',
        nhqra: 'وَات إِز ذَا رُول أُوڤ كُونْسْيُومَر پْرُوتِيكْشَن إِيجِينْسِيز؟',
        ar: 'ما هو الدور والواجب الأساسي لوكالات وهيئات حماية المستهلك الحكومية؟ (فحص واختبار المنتجات قبل وصولها للأسواق، ومعاقبة ومحاسبة الشركات التي تخرق معايير السلامة والأمان).',
        ipa: '/wɒt ɪz ðə rəʊl əv kənˈsjuː.mər prəˈtek.ʃən ˈeɪ.dʒən.siz?/',
        context: 'Reading Comprehension (Role Identification): Testing before commercialization & enforcing legal punishments for violators.'
      },
      {
        id: 's3as_u2_bac_q1_c',
        num: '[BAC Q1(c)]',
        en: 'What message does the author want to give at the end of the text? (Profit must never come before people\'s health and safety).',
        nhqra: 'وَات مِيسِيج دَاز ذِي أُوثر وُونْت تُو غِيڤ أَت ذِي إِنْد أُوڤ ذَا تِيكْسْت؟',
        ar: 'ما هي الرسالة الجوهرية والغاية التي يريد الكاتب إيصالها في ختام النص؟ (أن جني الأرباح المالية يجب ألا يسبق أبداً صحة وسلامة الإنسان والمجتمع).',
        ipa: '/wɒt ˈmes.ɪdʒ dʌz ði ˈɔː.θər wɒnt tuː ɡɪv æt ðɪ end əv ðə tekst?/',
        context: 'Reading Comprehension (Author Purpose): "The message is clear: profit must never come before people\'s health and safety."'
      },
      {
        id: 's3as_u2_bac_q1_d',
        num: '[BAC Q1(d)]',
        en: 'In a short paragraph (8-10 lines), explain how Algerian citizens can protect themselves from unsafe products.',
        nhqra: 'إِن إِ شُورْت پَارَاغـرَاف، إِكْسْپْلِين هَاو أَلْجِيرِيَان سِيتِيزِنز كَان پْرُوتِيكْت ذِيمْسِلْڤز فْرُوم أَن سِيف پْرُودَاكْتْس',
        ar: 'في فقرة موجزة (8-10 أسطر)، اشرح كيف يمكن للمواطن الجزائري حماية نفسه وعائلته من السلع غير الآمنة (فحص ملصقات المنتجات، الإبلاغ عن المنتجات المغشوشة لمصالح التجارة وحماية المستهلك، مقاطعة الماركات المريبة، وتفضيل المنتجات المعتمدة محلياً).',
        ipa: '/ɪn ə ʃɔːt ˈpær.ə.ɡrɑːf, ɪkˈspleɪn haʊ ælˈdʒɪə.ri.ən ˈsɪt.ɪ.zənz kæn prəˈtekt ðəmˈselvz frɒm ʌnˈseɪf ˈprɒd.ʌkts/',
        context: 'BAC Written Synthesis Task: Consumer self-protection strategies in Algeria (verification, reporting fraud, healthy shopping).'
      }
    ]
  },

  // =========================================================================
  // الدرس 06: BAC Quotes & Written Production Strategy (Q2 & Q3)
  // =========================================================================
  {
    id: 's3as_u2_l6_bac_quotes_written_production',
    name: '06 - BAC Quotes Analysis & Written Production Strategy (Q2 & Q3)',
    category: 'السداسي الأول • 3AS شعب علمية • Unit 2: Safety First',
    icon: '✍️',
    description: 'تحليل المقولة الاقتصادية حول جودة المنتج (Q2)، واستراتيجية تحرير المواضيع الثلاثة للتعبير الكتابي في امتحان البكالوريا (Q3): تدريس التربية الاستهلاكية في المدارس، مخاطر الإعلانات المضللة عبر وسائل التواصل، وكيفية قراءة ملصق الطعام.',
    academicModule: 'Unit 2: BAC-style Questions • Quote Critical Analysis (Q2) & Written Production Topics (Q3)',
    academicSource: 'New Prospects 3AS — Unit 2: Safety First (BAC Assessment Section Q2 & Q3)',
    grammarNotes: 'منهجية كتابة مقال البكالوريا (120-150 كلمة): الأطروحة (Thesis Statement)، فقرات العرض المدعمة بالحجج والأمثلة، والخاتمة الملخصة.',
    practiceTip: 'اختر أحد المواضيع المقترحة وطبق عليه خطوات كتابة المقال العلمي للشعب العلمية والتقنية.',
    stageTag: '3AS',
    targetLevel: 'secondary',
    targetYear: '3AS',
    items: [
      {
        id: 's3as_u2_bac_q2_a',
        num: '[BAC Q2(a)]',
        en: 'Explain the meaning of the quote: "The best advertising is a product that works." — Anonymous',
        nhqra: 'إِكْسْپْلِين ذَا مِينِينغ أُوڤ ذَا كْوُوت: "ذَا بِيسْت أَدْڤِيرْتَايزِينغ إِز إِ پْرُودَاكْت ذَات وِيرْكْس"',
        ar: 'اشرح معنى مقولة: "أفضل إعلان وأنجح ترويج هو منتج يؤدي وظيفته بفعالية وكفاءة" (الجودة الحقيقية ورضا الزبون هما أفضل دعاية لأي شركة دون الحاجة لحملات باهظة أو مضللة).',
        ipa: '/ɪkˈspleɪn ðə ˈmiː.nɪŋ əv ðə kwəʊt: "ðə best ˈæd.və.taɪ.zɪŋ ɪz ə ˈprɒd.ʌkt ðæt wɜːks"/',
        context: 'Quote Interpretation: High performance, durability, and reliability speak louder than deceptive publicity.'
      },
      {
        id: 's3as_u2_bac_q2_b',
        num: '[BAC Q2(b)]',
        en: 'Do you agree with this idea: "The best advertising is a product that works"? Justify your answer with an example.',
        nhqra: 'دُو يُو أُغْرِي وِيذ ذِيس آيْدِيَا؟ جَاسْتِيفَاي يُور آنْسَر وِيذ أَن إِغْزَامْپِل',
        ar: 'هل توافق على هذه الفكرة؟ علل إجابتك بمثال واقعي (نعم، لأن المنتجات الممتازة تكسب ثقة المستهلك وينصح بها الأصدقاء "الدعاية الشفهية Word of Mouth" مثل الأجهزة الموثوقة أو الأدوية الفعالة).',
        ipa: '/duː juː əˈɡriː wɪð ðɪs aɪˈdɪə? ˈdʒʌs.tɪ.faɪ jɔːr ˈɑːn.sər wɪð ən ɪɡˈzɑːm.pəl/',
        context: 'Critical Justification: Consumer loyalty is earned through authentic product quality rather than aggressive marketing.'
      },
      {
        id: 's3as_u2_bac_q2_c',
        num: '[BAC Q2(c)]',
        en: 'Write a short essay (10-12 lines) about the qualities of a good and honest advertisement.',
        nhqra: 'رَايْت إِ شُورْت إِسِي أَبَاوت ذَا كْوُولِيتِيز أُوڤ إِ غُود آند أُونِسْت أَدْڤِيرْتَايزْمِينْت',
        ar: 'اكتب مقالاً قصيراً (10-12 سطراً) حول معايير الإشهار الجيد والنزيه (الصدق في عرض المواصفات، الوضوح في الأسعار والتحذيرات، احترام ذكاء المستهلك، وعدم استغلال الأطفال أو إخفاء العيوب).',
        ipa: '/raɪt ə ʃɔːt ˈes.eɪ əˈbaʊt ðə ˈkwɒl.ə.tiz əv ə ɡʊd ænd ˈɒn.ɪst ədˈvɜː.tɪs.mənt/',
        context: 'Core Qualities: Transparency, truthful claims, visible health warnings, fair comparison, and ethical responsibility.'
      },
      {
        id: 's3as_u2_bac_q3_a',
        num: '[BAC Q3(a)]',
        en: 'Topic A: Why consumer education should be taught in schools (120-150 words).',
        nhqra: 'تُوپِيك إِي: وَاي كُونْسْيُومَر إِيدْيُوكِيشَن شُود بِى تُوت إِن سْكُولْز',
        ar: 'الموضوع (أ): لماذا يجب تدريس التربية والتثقيف الاستهلاكي في المدارس (120-150 كلمة: إكساب الأجيال مهارة قراءة الملصقات، ترشيد الإنفاق، تجنب الأطعمة الضارة، وحماية حقوقهم كمستهلكين مستقبليين).',
        ipa: '/ˈtɒp.ɪk eɪ: waɪ kənˈsjuː.mər ˌedʒ.ʊˈkeɪ.ʃən ʃʊd biː tɔːt ɪn skuːlz/',
        context: 'BAC Written Production Topic 1: Curricular importance of financial literacy, healthy diet, and legal consumer rights.'
      },
      {
        id: 's3as_u2_bac_q3_b',
        num: '[BAC Q3(b)]',
        en: 'Topic B: The dangers of false advertising on social media (120-150 words).',
        nhqra: 'تُوپِيك بِي: ذَا دِينْجِرْز أُوڤ فُولْس أَدْڤِيرْتَايزِينغ أُون سُوشَل مِيدْيَا',
        ar: 'الموضوع (ب): مخاطر الإعلانات المضللة والترويج الكاذب عبر وسائل التواصل الاجتماعي (120-150 كلمة: استغلال المؤثرين لثقة المتابعين، بيع مستحضرات وأدوية مغشوشة، سرقة البيانات المالية، وانعدام الرقابة).',
        ipa: '/ˈtɒp.ɪk biː: ðə ˈdeɪn.dʒəz əv fɔːls ˈæd.və.taɪ.zɪŋ ɒn ˈsəʊ.ʃəl ˈmiː.di.ə/',
        context: 'BAC Written Production Topic 2: Digital marketing fraud, influencer accountability, and youth vulnerability.'
      },
      {
        id: 's3as_u2_bac_q3_c',
        num: '[BAC Q3(c)]',
        en: 'Topic C: How to read a food label correctly (120-150 words).',
        nhqra: 'تُوپِيك سِي: هَاو تُو رِيد إِ فُود لِيبِل كُورِيكْتْلِي',
        ar: 'الموضوع (ج): الدليل العملي لكيفية قراءة وتفسير ملصق المواد الغذائية بطريقة صحيحة (120-150 كلمة: التحقق من تاريخ انتهاء الصلاحية، قراءة جدول السعرات ونسب السكريات، فحص المواد الحافظة المسببة للحساسية، وشهادات الجودة الوطنية).',
        ipa: '/ˈtɒp.ɪk siː: haʊ tuː riːd ə fuːd ˈleɪ.bəl kəˈrekt.li/',
        context: 'BAC Written Production Topic 3: Practical guide to nutritional values, expiry dates, allergens, and halal/organic certifications.'
      }
    ]
  }
];

// Dedicated Scientific Stream Unit 2 (3AS Science: Experimental Sciences, Mathematics, Technical Math, Management)
export const secondary3ASUnit2SciLessons: Lesson[] = secondary3ASUnit2Lessons.map((l) => ({
  ...l,
  id: l.id.replace('s3as_', 's3as_sci_'),
  category: l.category ? l.category.replace('3AS بكالوريا', '3AS شعب علمية') : 'السداسي الأول • 3AS شعب علمية • Unit 2: Safety First',
  stageTag: '3AS',
  targetLevel: 'secondary' as const,
  targetYear: '3AS',
  targetStream: 'science',
  items: l.items.map((it) => ({
    ...it,
    id: it.id.replace('s3as_', 's3as_sci_')
  }))
}));
