import { Lesson } from '../types';

/**
 * وثيقة المنهاج الرسمي لمادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)
 * وزارة التربية الوطنية — الجمهورية الجزائرية الديمقراطية الشعبية
 * الكتاب المدرسي المعتمد: «Getting Through» (الديوان الوطني للمطبوعات المدرسية ONPS)
 * الوحدة الأولى: Signs of the Times (علامات العصر وأنماط الحياة والتنوع الثقافي)
 * السداسي الأول / الفصل الأول — الشعب العلمية والشعب الأدبية (2AS Science & 2AS Lettres)
 */

export const SECONDARY_2AS_OFFICIAL_DOCUMENT = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'منهاج مادة اللغة الإنجليزية — السنة الثانية ثانوي (2AS)',
  educationalLevel: 'السنة الثانية ثانوي (2AS) — الشعب العلمية والأدبية',
  phase: 'الطور الثانوي',
  officialTextbook: 'Getting Through 2AS (الديوان الوطني للمطبوعات المدرسية ONPS)',
  officialDocRef: 'المنهاج الرسمي لوزارة التربية الوطنية ومخططات التدرج السنوي للتعلمات — 2AS',
  unitNumber: 1,
  unitTitleEn: 'Unit 1: Signs of the Times',
  unitTitleAr: 'الوحدة 1: علامات العصر (أنماط الحياة والتغيرات الاجتماعية والتنوع الثقافي)',
  term: 'السداسي الأول / الفصل الأول (Semester 1 / Term 1)',
  competencies: [
    'التعبير عن العادات والممارسات الماضية مقارنة بالحاضر باستخدام (used to vs. simple present).',
    'استخدام الروابط المنطقية للمقارنة والتباين (whereas, while, unlike, in contrast to).',
    'التعبير عن الإلزام والضرورة في الماضي والحاضر (had to / have to / must).',
    'إتقان النطق الصوتي الصحيح لصيغ النفي والماضي والأصوات الاحتكاكية والانفجارية (/t/, /d/, /ɪd/).',
    'صياغة نصوص وصفية ومقارنات تاريخية حول أنماط العيش واللباس والمأكل والتكنولوجيا بين الأجيال.'
  ]
};

export const secondary2ASUnit1Lessons: Lesson[] = [
  {
    id: 's2as_u1_l1_listening_considering',
    name: '01 - Listen and Consider: Lifestyles & Used to',
    category: 'السداسي الأول • 2AS شعب علمية • Unit 1: Signs of the Times',
    icon: '🎙️',
    description: 'الاستماع والاستكشاف: مقارنة أنماط الحياة والعيش في الماضي والحاضر والتعبير عن العادات الماضية باستخدام used to.',
    academicModule: 'Unit 1: Signs of the Times • Part 1: Listen and Consider',
    academicSource: 'الكتاب المدرسي Getting Through 2AS، الصفحات 14-21 (وزارة التربية الوطنية)',
    grammarNotes: 'صيغة used to + infinitive للتعبير عن عادات ماضية انقطعت، وصيغة النفي didn\'t use to والسؤال Did you use to...?',
    practiceTip: 'تدرب على المقارنة بين حياة الأجداد وحياة اليوم مستخدماً used to و but now.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    targetStream: 'science',
    items: [
      {
        id: 's2as_u1_l1_c1',
        num: '[01]',
        en: 'In the past, people used to write letters, but now they send instant digital messages.',
        nhqra: 'إِنْ ذَا پَاسْت، پِيپُول يُوزْد تُو رَايت لِيتِيرز، بَات نَاو ذِي سِينْد إِنْسْتَانت دِيجِيتَال مِيسِيدْجِيز.',
        ar: 'في الماضي، اعتاد الناس كتابة الرسائل الورقية، لكنهم الآن يرسلون رسائل رقمية فورية.',
        ipa: '/ɪn ðə pɑːst ˈpiːpəl juːzd tuː raɪt ˈletəz bʌt naʊ ðeɪ send ˈɪnstənt ˈdɪdʒɪtəl ˈmesɪdʒɪz/',
        context: 'Unit 1: Signs of the Times | Listen and Consider | Key Concept: Expressing past habits with "used to"'
      },
      {
        id: 's2as_u1_l1_c2',
        num: '[02]',
        en: 'Did your grandparents use to travel on horseback before the invention of modern automobiles?',
        nhqra: 'دِيد يُور غـرَانْدپِيرَنْتس يُوز تُو تْرَاڤِل أُون هُورْسْبَاك بِيفُور ذِي إِنْڤِينْشَن أُوف مُودِرْن أُوتُومُوبِيلز؟',
        ar: 'هل اعتاد أجدادك السفر على ظهور الخيل قبل اختراع السيارات الحديثة؟',
        ipa: '/dɪd jɔː ˈɡrænpeərənts juːz tuː ˈtrævəl ɒn ˈhɔːsbæk bɪˈfɔː ðə ɪnˈvenʃən ɒv ˈmɒdən ˈɔːtəməbiːlz/',
        context: 'Unit 1: Signs of the Times | Interrogative form with "use to" | Terminology: Horseback, Invention, Modern automobiles'
      },
      {
        id: 's2as_u1_l1_c3',
        num: '[03]',
        en: 'Traditional households did not use to have electrical appliances or microwave ovens.',
        nhqra: 'تْرَادِيشَنَال هَاوْسْهُولْدز دِيد نُوت يُوز تُو هَاڤ إِلِكْتْرِيكَال أَپـلَايَنْسِز أُور مَايْكْرُوويڤ أَڤِنز.',
        ar: 'لم تكن الأسر التقليدية تمتلك أجهزة كهربائية منزلية أو أفران ميكروويف.',
        ipa: '/trəˈdɪʃənəl ˈhaʊshəʊldz dɪd nɒt juːz tuː hæv ɪˈlektrɪkəl əˈplaɪənsɪz ɔː ˈmaɪkrəʊweɪv ˈʌvənz/',
        context: 'Unit 1: Signs of the Times | Negative form: did not use to | Terminology: Traditional households, Electrical appliances'
      },
      {
        id: 's2as_u1_l1_c4',
        num: '[04]',
        en: 'Lifestyles have evolved drastically across generations due to rapid technological innovations.',
        nhqra: 'لَايْفْسْتَايْلز هَاڤ إِيڤُولڤْد دْرَاسْتِيكَلِي أَكْرُوس جِينِيرِيشَنز دْيُو تُو رَاپِيد تِكْنُولُوجِيكَال إِنُوڤِيشَنز.',
        ar: 'تطورت أنماط الحياة بشكل جذري عبر الأجيال بفضل الابتكارات التكنولوجية المتسارعة.',
        ipa: '/ˈlaɪfstaɪlz hæv ɪˈvɒlvd ˈdræstɪkəli əˈkrɒs ˌdʒenəˈreɪʃənz djuː tuː ˈræpɪd ˌteknəˈlɒdʒɪkəl ˌɪnəˈveɪʃənz/',
        context: 'Unit 1: Signs of the Times | Core Theme | Vocabulary: Lifestyles, Generations, Innovations'
      }
    ]
  },
  {
    id: 's2as_u1_l2_read_consider_fashion_food',
    name: '02 - Read and Consider: Traditional Dress, Food & Cultural Identity',
    category: 'السداسي الأول • 2AS شعب علمية • Unit 1: Signs of the Times',
    icon: '👘',
    description: 'القراءة والتحليل: الأزياء التقليدية واللباس والمأكولات الجزائرية مقابل الموضة العالمية المعاصرة وأدوات المقارنة والتباين.',
    academicModule: 'Unit 1: Signs of the Times • Part 2: Read and Consider',
    academicSource: 'الكتاب المدرسي Getting Through 2AS، الصفحات 22-29 (وزارة التربية الوطنية)',
    grammarNotes: 'أدوات المقارنة والتناقض (Connectors of contrast): whereas, while, in contrast to, unlike.',
    practiceTip: 'وظف أداة whereas للمقارنة بين اللباس التقليدي الأصيل والموضة الحديثة.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    targetStream: 'science',
    items: [
      {
        id: 's2as_u1_l2_c1',
        num: '[01]',
        en: 'Traditional Algerian attire reflects regional cultural heritage, whereas contemporary clothing follows global fashion trends.',
        nhqra: 'تْرَادِيشَنَال أَلْجِيرِيَان أَتَايِر رِيفـلِيكْتس رِيجُونَال كَالْتْشُرَال هِيرِيتِيدْج، وِيرْآز كُونْتِيمْپُورَارِي كْلُوذِينغ فُولُوز غـلُوبَال فَاشِن تْرِينْدز.',
        ar: 'يعكس الزي الجزائري التقليدي التراث الثقافي الإقليمي، في حين يتبع اللباس المعاصر صيحات الموضة العالمية.',
        ipa: '/trəˈdɪʃənəl ælˈdʒɪəriən əˈtaɪə rɪˈflekts ˈriːdʒənəl ˈkʌltʃərəl ˈherɪtɪdʒ weərˈæz kənˈtempərəri ˈkləʊðɪŋ ˈfɒləʊz ˈɡləʊbəl ˈfæʃən trendz/',
        context: 'Unit 1: Signs of the Times | Connectors of contrast (whereas) | Vocabulary: Attire, Heritage, Contemporary, Trends'
      },
      {
        id: 's2as_u1_l2_c2',
        num: '[02]',
        en: 'Unlike fast food diets high in saturated fats, Mediterranean culinary habits emphasize fresh vegetables and olive oil.',
        nhqra: 'أَنْلَايْك فَاسْت فُود دَايِيتس هَاي إِن سَاتْشُرِيتِد فَاتس، مِيدِيتِيرِينْيَان كَالِينَرِي هَابِيتس إِمْفَاسَايز فْرِيش ڤِيجْتَبِلز آند أُولِيڤ أُويْل.',
        ar: 'على عكس الوجبات السريعة الغنية بالدهون المشبعة، تركز العادات الغذائية المتوسطية على الخضار الطازجة وزيت الزيتون.',
        ipa: '/ʌnˈlaɪk fɑːst fuːd ˈdaɪəts haɪ ɪn ˈsætʃəreɪtɪd fæts ˌmedɪtəˈreɪniən ˈkʌlɪnəri ˈhæbɪts ˈemfəsaɪz freʃ ˈvedʒtəblz ænd ˈɒlɪv ɔɪl/',
        context: 'Unit 1: Signs of the Times | Contrastive prepositions: Unlike | Vocabulary: Culinary habits, Saturated fats'
      },
      {
        id: 's2as_u1_l2_c3',
        num: '[03]',
        en: 'Preserving national folklore, traditional handicrafts, and gastronomy reinforces the collective memory of society.',
        nhqra: 'پـرِيزِيرْڤِينغ نَاشُونَال فُولْكـلُور، تْرَادِيشَنَال هَانْدِيكْرَافتس، آند غَاسْتْرُونُومِي رِيإِنْفُورْسِز ذَا كُولِيكْتِيڤ مِيمُورِي أُوف سُوسَايِتِي.',
        ar: 'إن الحفاظ على الفولكلور الوطني والصناعات الحرفية التقليدية وفنون الطهي يعزز الذاكرة الجماعية للمجتمع.',
        ipa: '/prɪˈzɜːvɪŋ ˈnæʃənəl ˈfəʊklɔː trəˈdɪʃənəl ˈhændikrɑːfts ænd ɡæˈstrɒnəmi ˌriːɪnˈfɔːsɪz ðə kəˈlektɪv ˈmeməri ɒv səˈsaɪəti/',
        context: 'Unit 1: Signs of the Times | Sociocultural concepts | Vocabulary: Folklore, Handicrafts, Gastronomy, Collective memory'
      },
      {
        id: 's2as_u1_l2_c4',
        num: '[04]',
        en: 'While youth culture embraces cosmopolitan styles, elderly citizens remain devoted to authentic local customs.',
        nhqra: 'وَايْل يُوث كَالْتْشُر إِمْبْرِيسِز كُوزْمُوڤُولِيتَان سْتَايْلز، إِلْدِيرلِي سِيتِيزِنز رِيمِين دِيڤُوتِد تُو أُوثِينْتِيك لُوكَال كَاسْتُمز.',
        ar: 'بينما تقبل ثقافة الشباب على الأنماط العالمية، يظل كبار السن متمسكين بالعادات والتقاليد المحلية الأصيلة.',
        ipa: '/waɪl juːθ ˈkʌltʃər ɪmˈbreɪsɪz ˌkɒzməˈpɒlɪtən staɪlz ˈeldəli ˈsɪtɪzənz rɪˈmeɪn dɪˈvəʊtɪd tuː ɔːˈθentɪk ˈləʊkəl ˈkʌstəmz/',
        context: 'Unit 1: Signs of the Times | Subordinating conjunctions (While) | Vocabulary: Cosmopolitan, Authentic customs'
      }
    ]
  },
  {
    id: 's2as_u1_l3_discovering_language_grammar',
    name: '03 - Discovering Language: Modals of Past Obligation & Phonetics',
    category: 'السداسي الأول • 2AS شعب علمية • Unit 1: Signs of the Times',
    icon: '⚖️',
    description: 'قواعد اللغة والصوتيات: أفعال الإلزام في الماضي (had to) مقابل الحاضر، والنطق الصوتي للاحواحق وتناغم الأصوات.',
    academicModule: 'Unit 1: Signs of the Times • Part 3: Discovering Language',
    academicSource: 'الكتاب المدرسي Getting Through 2AS، الصفحات 30-36 (وزارة التربية الوطنية)',
    grammarNotes: 'التعبير عن الإلزام والضرورة في الماضي باستخدام had to ونفيها didn\'t have to، وأصوات الصوامت الانفجارية والصفيرية.',
    practiceTip: 'لاحظ الفرق بين الضرورة الحالية must / have to والضرورة الماضية had to.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    targetStream: 'science',
    items: [
      {
        id: 's2as_u1_l3_c1',
        num: '[01]',
        en: 'Before modern sanitation systems, citizens had to fetch fresh water manually from natural wells.',
        nhqra: 'بِيفُور مُودِرْن سَانِيتِيشَن سِيسْتِمز، سِيتِيزِنز هَاد تُو فِيتش فْرِيش وُوتَر مَانْيُوالِي فْرُوم نَاتْشُرَال وِيلز.',
        ar: 'قبل وجود شبكات الصرف الصحي الحديثة، كان على المواطنين جلب المياه العذبة يدوياً من الآبار الطبيعية.',
        ipa: '/bɪˈfɔː ˈmɒdən ˌsænɪˈteɪʃən ˈsɪstəmz ˈsɪtɪzənz hæd tuː fetʃ freʃ ˈwɔːtə ˈmænjuəli frɒm ˈnætʃərəl welz/',
        context: 'Unit 1: Signs of the Times | Past obligation: "had to" | Terminology: Sanitation systems, Natural wells'
      },
      {
        id: 's2as_u1_l3_c2',
        num: '[02]',
        en: 'Ancient scholars did not have to worry about cyber security, but they had to preserve physical manuscripts diligently.',
        nhqra: 'إِينْشِينت سْكُولَارز دِيد نُوت هَاڤ تُو وُورِي أَبَاوْت سَايْبَر سِيكْيُورِيتِي، بَات ذِي هَاد تُو پـرِيزِيرْڤ فِيزِيكَال مَانْيُوسْكْرِيپـتس دِيلِيجِينْتْلِي.',
        ar: 'لم يكن على العلماء القدامى القلق بشأن الأمن السيبراني، لكن كان لزاماً عليهم حفظ المخطوطات المادية بعناية فائقة.',
        ipa: '/ˈeɪnʃənt ˈskɒləz dɪd nɒt hæv tuː ˈwʌri əˈbaʊt ˈsaɪbə sɪˈkjʊərɪti bʌt ðeɪ hæd tuː prɪˈzɜːv ˈfɪzɪkəl ˈmænjʊskrɪpts ˈdɪlɪdʒəntli/',
        context: 'Unit 1: Signs of the Times | Absence of past obligation: "did not have to" | Vocabulary: Manuscripts, Cyber security'
      },
      {
        id: 's2as_u1_l3_c3',
        num: '[03]',
        en: 'Grammatical suffixes like "-ed" exhibit distinct phonetic realizations such as /t/, /d/, and /ɪd/.',
        nhqra: 'غـرَامَاتِيكَال سَافِيكْسِز لَايْك "إِي دِي" إِغْزِيبِيت دِيسْتِينكْت فُونِيتِيك رِيالَايزِيشَنز سَاتش أَز /t/، /d/، آند /ɪd/.',
        ar: 'تُظهر اللواحق النحوية مثل "-ed" تمثيلات صوتية متباينة مثل /t/ و /d/ و /ɪd/ بحسب الصوت الساكن السابق.',
        ipa: '/ɡrəˈmætɪkəl ˈsʌfɪksɪz laɪk iː diː ɪɡˈzɪbɪt dɪˈstɪŋkt fəˈnetɪk ˌrɪəlaɪˈzeɪʃənz sʌtʃ æz tiː diː ænd aɪ diː/',
        context: 'Unit 1: Signs of the Times | Pronunciation and phonetics section | Terminology: Suffixes, Phonetic realizations'
      },
      {
        id: 's2as_u1_l3_c4',
        num: '[04]',
        en: 'We must abide by academic rules today, just as preceding generations had to observe social etiquette.',
        nhqra: 'وِي مَاسْت أَبَايْد بَاي أَاكَادِيمِيك رُولز تُودِي، جَاسْت أَز پـرِيسِيدِينغ جِينِيرِيشَنز هَاد تُو أُوبْزِيرْڤ سُوشَال إِيتِيكِيت.',
        ar: 'يجب علينا الالتزام بالقواعد الأكاديمية اليوم، تماماً كما كان على الأجيال السابقة مراعاة آداب السلوك الاجتماعي.',
        ipa: '/wiː mʌst əˈbaɪd baɪ ˌækəˈdemɪk ruːlz təˈdeɪ dʒʌst æz prɪˈsiːdɪŋ ˌdʒenəˈreɪʃənz hæd tuː əbˈzɜːv ˈsəʊʃəl ˌetɪˈket/',
        context: 'Unit 1: Signs of the Times | Modals comparison: must (present) vs. had to (past) | Terminology: Etiquette, Preceding'
      }
    ]
  },
  {
    id: 's2as_u1_l4_developing_skills_writing',
    name: '04 - Developing Skills & Writing: Social Changes Profile',
    category: 'السداسي الأول • 2AS شعب علمية • Unit 1: Signs of the Times',
    icon: '✍️',
    description: 'الإنتاج الكتابي والمهارات الإدماجية: كتابة مقال وصفي تحليلي حول التغيرات الاجتماعية والجيلية، والتفكير النقدي في علامات العصر.',
    academicModule: 'Unit 1: Signs of the Times • Part 4: Developing Skills & Project',
    academicSource: 'الكتاب المدرسي Getting Through 2AS، الصفحات 37-45 (وزارة التربية الوطنية)',
    grammarNotes: 'الروابط المنطقية لترتيب الأفكار والخاتمة: Consequently, Furthermore, In summary, Ultimately.',
    practiceTip: 'اكتب فقرة ملخصة تجمع بين التغير الإيجابي في التكنولوجيا والتحديات التي فرضتها على الروابط الاجتماعية.',
    stageTag: '2AS',
    targetLevel: 'secondary',
    targetYear: '2AS',
    targetStream: 'science',
    items: [
      {
        id: 's2as_u1_l4_c1',
        num: '[01]',
        en: 'Technological globalization has unified global consumption patterns, yet cultural diversity remains a cherished asset.',
        nhqra: 'تِكْنُولُوجِيكَال غـلُوبَالَايزِيشَن هَاز يُونِيفَايْد غـلُوبَال كُونْسَامْپـشَن پَاتِيرنز، يِيت كَالْتْشُرَال دَايڤِيرْسِيتِي رِيمِينز إِ تْشِيرِيشْد أَاسِيت.',
        ar: 'وحّدت العولمة التكنولوجية أنماط الاستهلاك العالمية، ومع ذلك يظل التنوع الثقافي ثروة أصيلة ومقدّرة.',
        ipa: '/ˌteknəˈlɒdʒɪkəl ˌɡləʊbəlaɪˈzeɪʃən hæz ˈjuːnɪfaɪd ˈɡləʊbəl kənˈsʌmpʃən ˈpætənz jet ˈkʌltʃərəl daɪˈvɜːsəti rɪˈmeɪn z ə ˈtʃerɪʃt ˈæset/',
        context: 'Unit 1: Signs of the Times | Developing skills | Key Concept: Technological globalization and cultural diversity'
      },
      {
        id: 's2as_u1_l4_c2',
        num: '[02]',
        en: 'Consequently, sociologists emphasize the importance of striking a balance between modernization and historical heritage.',
        nhqra: 'كُونْسِيكْوِينْتْلِي، سُوسِيُولُوجِيستس إِمْفَاسَايز ذِي إِيمْپُورْتَانس أُوف سْتْرَايْكِينغ إِ بَالَانْس بِيـتْوِين مُودِرْنَايزِيشَن آند هِيسْتُورِيكَال هِيرِيتِيدْج.',
        ar: 'ونتيجة لذلك، يؤكد علماء الاجتماع على أهمية إيجاد توازن بين التحديث العصري والموروث التاريخي.',
        ipa: '/ˈkɒnsɪkwəntli ˌsəʊsiˈɒlədʒɪsts ˈemfəsaɪz ði ɪmˈpɔːtəns ɒv ˈstraɪkɪŋ ə ˈbæləns bɪˈtwiːn ˌmɒdənaɪˈzeɪʃən ænd hɪˈstɒrɪkəl ˈherɪtɪdʒ/',
        context: 'Unit 1: Signs of the Times | Cause-and-effect transition words (Consequently) | Terminology: Modernization, Heritage'
      },
      {
        id: 's2as_u1_l4_c3',
        num: '[03]',
        en: 'The project outcome entails designing an illustrated brochure celebrating Algerian customs and contemporary lifestyle changes.',
        nhqra: 'ذَا پـرُوجِيكْت أَوْتْكَام إِنْتِيلز دِيزَايْنِينغ إِنْ إِلَاسْتْرِيتِد بْرُوشُور سِيلِيبْرِيتِينغ أَلْجِيرِيَان كَاسْتُمز آند كُونْتِيمْپُورَارِي لَايْفْسْتَايْل تْشِينْجِيز.',
        ar: 'تتضمن مخرجات المشروع التعليمي تصميم كتيب مصور يحتفي بالعادات الجزائرية وتغيرات نمط الحياة المعاصر.',
        ipa: '/ðə ˈprɒdʒekt ˈaʊtkʌm ɪnˈteɪlz dɪˈzaɪnɪŋ ən ˈɪləstreɪtɪd ˈbrəʊʃə ˈselɪbreɪtɪŋ ælˈdʒɪəriən ˈkʌstəmz ænd kənˈtempərəri ˈlaɪfstaɪl ˈtʃeɪndʒɪz/',
        context: 'Unit 1: Signs of the Times | Official Unit Project | Terminology: Illustrated brochure, Project outcome'
      },
      {
        id: 's2as_u1_l4_c4',
        num: '[04]',
        en: 'In summary, analyzing the signs of our times empowers learners to understand societal evolution with open-minded discernment.',
        nhqra: 'إِن سَامَارِي، أَنَالَايْزِينغ ذَا سَايْنز أُوف أَوْر تَايْمز إِمْپَاوِيرز لِيرْنِيرز تُو أَنْدِرْسْتَانْد سُوسَايِتَال إِيڤُولُوشَن وِذ أُوپن-مَايْنْدِد دِيسِيرْنْمِينت.',
        ar: 'وخلاصة القول، إن تحليل علامات عصرنا يمكّن المتعلمين من فهم التطور المجتمعي بوعي وبصيرة متفتحة.',
        ipa: '/ɪn ˈsʌməri ˈænəlaɪzɪŋ ðə saɪnz ɒv ˈaʊə taɪmz ɪmˈpaʊəz ˈlɜːnəz tuː ˌʌndəˈstænd səˈsaɪətəl ˌiːvəˈluːʃən wɪð ˈəʊpən ˈmaɪndɪd dɪˈsɜːnmənt/',
        context: 'Unit 1: Signs of the Times | Conclusive synthesis | Terminology: Societal evolution, Open-minded discernment'
      }
    ]
  }
];
