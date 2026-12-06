import { Lesson } from '../types';

/**
 * وثيقة المنهاج السنوي الرسمي المعياد احترافياً لمادة اللغة الإنجليزية
 * السنة الأولى من التعليم المتوسط — وزارة التربية الوطنية (الجمهورية الجزائرية الديمقراطية الشعبية)
 */
export const MIDDLE_1AM_OFFICIAL_DOCUMENT = {
  country: 'الجمهورية الجزائرية الديمقراطية الشعبية',
  ministry: 'وزارة التربية الوطنية',
  title: 'المنهاج السنوي المُعياد احترافياً لمادة اللغة الإنجليزية — السنة الأولى من التعليم المتوسط',
  educationalLevel: 'السنة الأولى متوسط (1AM)',
  phase: 'الطور المتوسط',
  officialTextbook: 'My Book of English – AM1 (الجيل الثاني)',
  weeklyHours: '3 ساعات (حصتان تعليميتان أسبوعياً)',
  totalFiles: 5,
  totalTerms: 3,

  framework: {
    title: '١) إطار منهجي عام',
    content:
      'يبنى تعليم اللغة الإنجليزية في السنة الأولى متوسط وفق مقاربة الجيل الثاني القائمة على الكفاءات، والتي تهدف إلى تمكين المتعلم من التواصل الفعّال في وضعيات دالة، عبر أربع كفاءات أساسية: الفهم الشفوي (Listening)، التعبير الشفوي (Speaking)، الفهم الكتابي (Reading)، والتعبير الكتابي (Writing)، إلى جانب بناء موارد لغوية (معجم، قواعد، نطق) توظّف ضمن مشاريع تعلّمية إدماجية.\n\nيرتكز تنزيل هذا المنهاج ميدانياً على ثلاث وثائق رسمية مكملة لبعضها: الكتاب المدرسي «My Book of English – AM1»، الوثيقة المرافقة للمنهاج، ودليل الأستاذ، وجميعها صادرة عن وزارة التربية الوطنية عبر الديوان الوطني للمطبوعات المدرسية والمركز الوطني للوثائق التربوية.'
  },

  profile: {
    title: '٢) الملمح الختامي لمتعلم نهاية السنة الأولى متوسط',
    points: [
      'يفهم رسائل شفوية ومكتوبة بسيطة وقصيرة تتعلق بمحيطه القريب (الأسرة، المدرسة، البيت، الأصدقاء).',
      'يتواصل شفوياً وكتابياً للتعريف بنفسه وبالغير، ووصف أشخاص وأماكن وأنشطة يومية.',
      'يوظّف حصيلة معجمية ووظائف لغوية أساسية: التحية، التعارف، الوصف، التعبير عن الملكية والقدرة والذوق.',
      'ينجز مشاريع تواصلية بسيطة (بطاقة تعريف، ملصق، ألبوم صور، دعوة...) بشكل فردي أو ضمن فوج.'
    ]
  },

  pedagogicalOrg: {
    title: '٣) الحجم الساعي والتنظيم البيداغوجي',
    weeklyHours: 'الحجم الساعي الأسبوعي: 3 ساعات (حصتان تعليميتان أسبوعياً).',
    filesDistribution: 'عدد الملفات التعليمية (Files) في السنة: 05 ملفات موزعة على 03 فصول دراسية.',
    sequenceStructure:
      'كل ملف يتضمن 03 تسلسلات (Sequences)، ويختم بمشروع (Project) ومحطة تقويم ذاتي «I Know Now».',
    sequenceComponents:
      'مكونات كل تسلسل: Speak and Listen (فهم وتعبير شفوي) ← Discover and Read (فهم مكتوب) ← Language Outcomes: Pronunciation / Grammar / Vocabulary ← Write and Develop (تعبير كتابي) ← Round-up (تجميع المكتسبات).'
  },

  yearlyDistribution: [
    {
      term: 'الفصل الأول',
      fileNum: 1,
      fileNameEn: 'File 1 - Getting to Know Each Other',
      fileNameAr: 'التعارف والهوية',
      sequences: [
        'Seq.1: My Name, My Family',
        'Seq.2: My Nationality & Address',
        'Seq.3: My Classroom & School Things'
      ],
      targetedCompetency:
        'التعريف بالنفس وبالغير شفوياً وكتابياً (Verb to be، الضمائر، صفات الملكية، أدوات التعريف والتنكير a/an/the)',
      evaluation: 'تقويم تشخيصي + تكويني مستمر'
    },
    {
      term: 'الفصل الأول',
      fileNum: 2,
      fileNameEn: 'File 2 - My Daily Life',
      fileNameAr: 'حياتي اليومية',
      sequences: [
        'Seq.1: My Family Members',
        'Seq.2: My Daily Routine',
        'Seq.3: My Friends'
      ],
      targetedCompetency:
        'وصف الأشخاص والعادات اليومية (المضارع البسيط Present Simple، ظروف التكرار، حروف الجر الزمنية)',
      evaluation: 'الفرض الأول + مراقبة مستمرة'
    },
    {
      term: 'الفصل الثاني',
      fileNum: 3,
      fileNameEn: 'File 3 - My Environment',
      fileNameAr: 'محيطي القريب',
      sequences: [
        'Seq.1: My House',
        'Seq.2: My Neighbourhood',
        'Seq.3: My Town / Village'
      ],
      targetedCompetency:
        'وصف الأماكن وتحديد المواقع (There is/are، حروف الجر المكانية، الأعداد)',
      evaluation: 'اختبار الفصل الثاني'
    },
    {
      term: 'الفصل الثاني',
      fileNum: 4,
      fileNameEn: 'File 4 - My Free Time',
      fileNameAr: 'أوقات الفراغ',
      sequences: [
        'Seq.1: My Hobbies',
        'Seq.2: My Favourite Sport',
        'Seq.3: My Weekend Activities'
      ],
      targetedCompetency:
        'التعبير عن الأذواق والقدرات (like/enjoy + V-ing، can/can\'t، أدوات العطف)',
      evaluation: 'الفرض الثاني + تقويم المشروع'
    },
    {
      term: 'الفصل الثالث',
      fileNum: 5,
      fileNameEn: 'File 5 - Special Days',
      fileNameAr: 'الأيام والمناسبات الخاصة',
      sequences: [
        'Seq.1: My Birthday',
        'Seq.2: National & Religious Celebrations',
        'Seq.3: Presents & Wishes'
      ],
      targetedCompetency:
        'التعبير عن التهاني والمناسبات (أدوات الاستفهام Wh-questions، المستقبل بـ going to)',
      evaluation: 'اختبار الفصل الثالث (نهاية السنة)'
    }
  ],

  evaluationMethodology: {
    title: '٥) منهجية التقويم',
    items: [
      {
        type: 'تشخيصي',
        desc: 'بداية السنة / بداية كل ملف — الكشف عن المكتسبات القبلية ومعالجة الفوارق قبل الشروع في التعلمات الجديدة.'
      },
      {
        type: 'تكويني (مستمر)',
        desc: 'أثناء كل تسلسل وحصة — متابعة تدرّج المتعلم، وتصحيح الأخطاء أولاً بأول عبر أنشطة Round-up و Write and Check.'
      },
      {
        type: 'إجمالي (فصلي)',
        desc: 'نهاية كل فصل دراسي — فرضان واختبار واحد على الأقل في كل فصل حسب التوقيت الرسمي المعتمد وطنياً.'
      },
      {
        type: 'تقويم المشروع',
        desc: 'نهاية كل ملف (File) — إنجاز إدماجي فردي أو جماعي (بطاقة، ملصق، حوار، ألبوم...) يجسّد الكفاءة المستهدفة.'
      }
    ]
  },

  educationalTools: {
    title: '٦) الوسائل التعليمية المعتمدة',
    items: [
      'الكتاب المدرسي للتلميذ: My Book of English – AM1 (الجيل الثاني).',
      'دليل الأستاذ المرافق للكتاب، ويوضح المقاربة المنهجية وتوجيهات تنظيم الأنشطة.',
      'السند الصوتي (Audio CD / ملفات صوتية) لتنمية الفهم الشفوي والتفاعل الشفوي.',
      'الوثيقة المرافقة للمنهاج، الصادرة عن اللجنة الوطنية للمناهج.'
    ]
  },

  pedagogicalTips: {
    title: '٧) توصيات منهجية للأستاذ',
    items: [
      'الانطلاق دوماً من وضعية-مشكلة دالة ترتبط بمحيط المتعلم قبل تقديم أي محتوى لغوي جديد.',
      'تفعيل العمل الجماعي والثنائي (work group / work pair) لتنمية التفاعل الشفوي.',
      'ربط كل تسلسل بمشروع الملف منذ الحصة الأولى ليصبح المتعلم على وعي بالهدف النهائي.',
      'توظيف التقويم التكويني بانتظام لتفادي تراكم الثغرات قبل التقويم الإجمالي.',
      'مراعاة الفروق الفردية عبر أنشطة دعم وتعميق (enrichment / remediation).'
    ]
  },

  officialSources: {
    title: '٨) ملاحظة أمانة علمية ومصادر التحقق',
    links: [
      { name: 'الديوان الوطني للمطبوعات المدرسية', url: 'https://www.onps.dz' },
      { name: 'الموقع الرسمي لوزارة التربية الوطنية', url: 'https://www.education.gov.dz' },
      { name: 'بوابات المناهج والوثائق التربوية المعتمدة (الديوان الوطني للامتحانات والمسابقات والوثائق الرسمية)', url: 'https://www.onec.dz' }
    ]
  }
};

/**
 * الدروس والبطاقات التعليمية المعتمدة حرفياً لمنهاج السنة الأولى متوسط (1AM)
 * موزعة بدقة على الملفات الخمسة (Files 1 - 5) عبر الفصول الثلاثة
 */
export const middle1AMLessons: Lesson[] = [
  // =================== الفصل الأول (TERM 1) ===================
  {
    id: 'm1am_file1_getting_to_know',
    name: 'File 1: Getting to Know Each Other (التعارف والهوية)',
    category: 'الفصل الأول • 1AM',
    icon: '🤝',
    description: 'Seq.1: My Name, My Family | Seq.2: My Nationality & Address | Seq.3: My Classroom & School Things',
    academicModule: 'My Book of English – AM1 (File 1) • وزارة التربية الوطنية',
    academicSource: 'وزارة التربية الوطنية — الديوان الوطني للمطبوعات المدرسية onps.dz',
    grammarNotes: 'التعريف بالنفس وبالغير شفوياً وكتابياً: استخدام فعل الكينونة Verb to be، الضمائر الشخصية (I, you, he, she, it, we, they)، صفات الملكية (my, your, his, her)، وأدوات التعريف والتنكير (a, an, the).',
    practiceTip: 'تدرب على نطق جمل التحية والتعريف باسمك وجنسيتك وأدوات قسمك وفق نموذج Speak and Listen.',
    stageTag: '1AM',
    targetLevel: 'middle',
    targetYear: '1AM',
    items: [
      {
        id: 'm1_f1_1',
        en: 'Hello, my name is Younes. I am twelve years old.',
        nhqra: 'هَلُو، مَاي نِيم إِز يُونِس. آي آم تْوِيلْف يِيرْز أُولْد.',
        ar: 'مرحباً، اسمي يونس. عمري اثنا عشر عاماً.',
        ipa: '/həˈləʊ maɪ neɪm ɪz ˈjuːnɪs aɪ æm twelv jɪəz əʊld/',
        context: 'Seq.1: My Name, My Family — تقديم الاسم والسن',
        academicRef: 'My Book of English AM1 - File 1 / Seq.1'
      },
      {
        id: 'm1_f1_2',
        en: 'Nice to meet you! This is my father and this is my mother.',
        nhqra: 'نَايس تُو مِيت يُو! ذِيس إِز مَاي فَاذَر آند ذِيس إِز مَاي مَاذَر.',
        ar: 'سُررت بلقائك! هذا أبي وهذه أمي.',
        ipa: '/naɪs tuː miːt juː ðɪs ɪz maɪ ˈfɑːðər ænd ðɪs ɪz maɪ ˈmʌðər/',
        context: 'Seq.1: My Name, My Family — التعريف بأفراد العائلة',
        academicRef: 'My Book of English AM1 - File 1 / Seq.1'
      },
      {
        id: 'm1_f1_3',
        en: 'I am Algerian. I live in Algiers, the capital of Algeria.',
        nhqra: 'آي آم أَلْجِيرِيَان. آي لِيف إِن أَلْجِيرْز، ذَا كَاپِيتَال أُوف أَلْجِيرِيَا.',
        ar: 'أنا جزائري. أعيش في الجزائر العاصمة، عاصمة الجزائر.',
        ipa: '/aɪ æm ælˈdʒɪəriən aɪ lɪv ɪn ælˈdʒɪəz ðə ˈkæpɪtəl ɒv ælˈdʒɪəriə/',
        context: 'Seq.2: My Nationality & Address — الجنسية ومكان الإقامة',
        academicRef: 'My Book of English AM1 - File 1 / Seq.2'
      },
      {
        id: 'm1_f1_4',
        en: 'Where are you from? I am from Constantine.',
        nhqra: 'وِير آر يُو فـرُوم؟ آي آم فـرُوم قُسَنْطِينَة.',
        ar: 'من أين أنت؟ أنا من قسنطينة.',
        ipa: '/weər ɑːr juː frɒm aɪ æm frɒm kɒnstənˈtiːn/',
        context: 'Seq.2: My Nationality & Address — السؤال عن الأصل والمدينة',
        academicRef: 'My Book of English AM1 - File 1 / Seq.2'
      },
      {
        id: 'm1_f1_5',
        en: 'Open your book, please. Take out your pencil and notebook.',
        nhqra: 'أُوپن يُور بُوك، پـلِيز. تِيك آوت يُور پِينْسِل آند نُوتْبُوك.',
        ar: 'افتح كتابك، من فضلك. أخرج قلم الرصاص وكراسك.',
        ipa: '/ˈəʊpən jɔː bʊk pliːz teɪk aʊt jɔː ˈpensəl ænd ˈnəʊtbʊk/',
        context: 'Seq.3: My Classroom & School Things — تعليمات القسم',
        academicRef: 'My Book of English AM1 - File 1 / Seq.3'
      },
      {
        id: 'm1_f1_6',
        en: 'There is a whiteboard, a ruler, and a rubber on the teacher’s desk.',
        nhqra: 'ذِير إِز إِ وَايتْبُورد، إِ رُولَر، آند إِ رَابَر أُون ذَا تِيتْشَرْز دِيسْك.',
        ar: 'توجد سبورة بيضاء، ومسطرة، وممحاة فوق مكتب الأستاذ.',
        ipa: '/ðeər ɪz ə ˈwaɪtbɔːd ə ˈruːlər ænd ə ˈrʌbər ɒn ðə ˈtiːtʃəz desk/',
        context: 'Seq.3: My Classroom & School Things — الأدوات المدرسية وأدوات القسم',
        academicRef: 'My Book of English AM1 - File 1 / Seq.3'
      },
      {
        id: 'm1_f1_7',
        en: 'Please raise your hand before you speak.',
        nhqra: 'پـلِيز رِيز يُور هَاند بِيفُور يُو سْپِيك.',
        ar: 'يرجى رفع يدك قبل أن تتحدث.',
        ipa: '/pliːz reɪz jɔː hænd bɪˈfɔː juː spiːk/',
        context: 'Seq.3: My Classroom & School Things — آداب ونظام القسم',
        academicRef: 'My Book of English AM1 - File 1 / Seq.3'
      }
    ]
  },
  {
    id: 'm1am_file2_daily_life',
    name: 'File 2: My Daily Life (حياتي اليومية)',
    category: 'الفصل الأول • 1AM',
    icon: '⏰',
    description: 'Seq.1: My Family Members | Seq.2: My Daily Routine | Seq.3: My Friends',
    academicModule: 'My Book of English – AM1 (File 2) • وزارة التربية الوطنية',
    academicSource: 'وزارة التربية الوطنية — الديوان الوطني للمطبوعات المدرسية onps.dz',
    grammarNotes: 'وصف الأشخاص والعادات اليومية: المضارع البسيط (Present Simple: I get up, he gets up)، ظروف التكرار (always, usually, sometimes, never)، وحروف الجر الزمنية (at 7:00, in the morning, on Monday).',
    practiceTip: 'رتب أفعال يومك الصباحي والمسائي زمنياً واستخدم أدوات الربط (First, Then, After that).',
    stageTag: '1AM',
    targetLevel: 'middle',
    targetYear: '1AM',
    items: [
      {
        id: 'm1_f2_1',
        en: 'My brother is a pupil in middle school and my sister is a doctor.',
        nhqra: 'مَاي بْـرَاذَر إِز إِ پـيُوپل إِن مِيدْل سْكُول آند مَاي سِيسْتَر إِز إِ دُوكتُور.',
        ar: 'أخي تلميذ في مرحلة التعليم المتوسط وأختي طبيبة.',
        ipa: '/maɪ ˈbrʌðər ɪz ə ˈpjuːpl ɪn ˈmɪdl skuːl ænd maɪ ˈsɪstər ɪz ə ˈdɒktər/',
        context: 'Seq.1: My Family Members — التعريف بمهن أفراد الأسرة',
        academicRef: 'My Book of English AM1 - File 2 / Seq.1'
      },
      {
        id: 'm1_f2_2',
        en: 'My grandparents live in a quiet country house.',
        nhqra: 'مَاي غـرَانْدپِيرَنتس لِيف إِن إِ كـوَايِت كَانْتْرِي هَاوْس.',
        ar: 'يعيش جدّاي في منزل ريفي هادئ.',
        ipa: '/maɪ ˈɡrænpeərənts lɪv ɪn ə ˈkwaɪət ˈkʌntri haʊs/',
        context: 'Seq.1: My Family Members — وصف شجرة العائلة ومسكن الأجداد',
        academicRef: 'My Book of English AM1 - File 2 / Seq.1'
      },
      {
        id: 'm1_f2_3',
        en: 'I wake up at six thirty every morning, wash my face, and brush my teeth.',
        nhqra: 'آي وِيك أَاپ أَت سِيكس ثِيرْتِي إِڤـرِي مُورْنِينغ، وَاش مَاي فِيس، آند بْـرَاش مَاي تِيث.',
        ar: 'أستيقظ في تمام الساعة السادسة والنصف كل صباح، وأغسل وجهي وأنظف أسناني.',
        ipa: '/aɪ weɪk ʌp æt sɪks ˈθɜːti ˈevri ˈmɔːnɪŋ wɒʃ maɪ feɪs ænd brʌʃ maɪ tiːθ/',
        context: 'Seq.2: My Daily Routine — الروتين الصباحي للمتعلم',
        academicRef: 'My Book of English AM1 - File 2 / Seq.2'
      },
      {
        id: 'm1_f2_4',
        en: 'I have breakfast with my family, then I walk to school at seven forty-five.',
        nhqra: 'آي هَاف بْـرِيكْفَاست وِذ مَاي فَامِلِي، ذِين آي وُوك تُو سْكُول أَت سِيڤن فُورْتِي-فَايڤ.',
        ar: 'أتناول وجبة الفطور مع عائلتي، ثم أتوجه مشياً إلى المدرسة في الساعة السابعة وخمس وأربعين دقيقة.',
        ipa: '/aɪ hæv ˈbrekfəst wɪð maɪ ˈfæmɪli ðen aɪ wɔːk tuː skuːl æt ˈsevn ˌfɔːtiˈfaɪv/',
        context: 'Seq.2: My Daily Routine — مواعيد الذهاب للمؤسسة التعليمية',
        academicRef: 'My Book of English AM1 - File 2 / Seq.2'
      },
      {
        id: 'm1_f2_5',
        en: 'In the evening, I do my homework and read an English story.',
        nhqra: 'إِن ذِي إِيڤْنِينغ، آي دُو مَاي هُومْوُورك آند رِيد إِن إِنغْـلِيش سْتُورِي.',
        ar: 'في المساء، أنجز واجباتي المدرسية وأقرأ قصة باللغة الإنجليزية.',
        ipa: '/ɪn ði ˈiːvnɪŋ aɪ duː maɪ ˈhəʊmwɜːk ænd riːd ən ˈɪŋɡlɪʃ ˈstɔːri/',
        context: 'Seq.2: My Daily Routine — المراجعة والواجبات المنزلية',
        academicRef: 'My Book of English AM1 - File 2 / Seq.2'
      },
      {
        id: 'm1_f2_6',
        en: 'My friend Omar is kind, polite, and very smart.',
        nhqra: 'مَاي فـرِيند عُمَر إِز كَايْنْد، پُولاَايت، آند ڤِيرِي سْمَارت.',
        ar: 'صديقي عمر طيب وخلوق وذكي جداً.',
        ipa: '/maɪ frend ˈəʊmɑːr ɪz kaɪnd pəˈlaɪt ænd ˈveri smɑːt/',
        context: 'Seq.3: My Friends — وصف شخصية الصديق',
        academicRef: 'My Book of English AM1 - File 2 / Seq.3'
      },
      {
        id: 'm1_f2_7',
        en: 'We play games and talk together in the schoolyard during the break.',
        nhqra: 'وِي پـلِي غِيمز آند تُوك تُوغِيذَر إِن ذَا سْكُولْيَارد دْيُورِينغ ذَا بْـرِيك.',
        ar: 'نلعب الألعاب ونتحدث معاً في فناء المدرسة أثناء فترة الاستراحة.',
        ipa: '/wiː pleɪ ɡeɪmz ænd tɔːk təˈɡeðər ɪn ðə ˈskuːljɑːd ˈdjʊərɪŋ ðə breɪk/',
        context: 'Seq.3: My Friends — التفاعل الاجتماعي في ساحة الإكمالية',
        academicRef: 'My Book of English AM1 - File 2 / Seq.3'
      }
    ]
  },

  // =================== الفصل الثاني (TERM 2) ===================
  {
    id: 'm1am_file3_my_environment',
    name: 'File 3: My Environment (محيطي القريب)',
    category: 'الفصل الثاني • 1AM',
    icon: '🏡',
    description: 'Seq.1: My House | Seq.2: My Neighbourhood | Seq.3: My Town / Village',
    academicModule: 'My Book of English – AM1 (File 3) • وزارة التربية الوطنية',
    academicSource: 'وزارة التربية الوطنية — الديوان الوطني للمطبوعات المدرسية onps.dz',
    grammarNotes: 'وصف الأماكن وتحديد المواقع: صيغ الوجود (There is للمفرد / There are للجمع)، حروف الجر المكانية (next to, opposite, in front of, behind, between)، والأعداد (Cardinal numbers).',
    practiceTip: 'ارسم مخططاً بسيطاً لمنزلك أو حيك واشرح أين يقع كل مرفق مستخدماً حروف الجر المكانية.',
    stageTag: '1AM',
    targetLevel: 'middle',
    targetYear: '1AM',
    items: [
      {
        id: 'm1_f3_1',
        en: 'Our house has a living room, three bedrooms, and a kitchen.',
        nhqra: 'آوَر هَاوْس هَاز إِ لِيفِينغ رُوم، ثْرِي بِيـدْرُومْز، آند إِ كِيتْشِن.',
        ar: 'يحتوي منزلنا على غرفة معيشة، وثلاث غرف نوم، ومطبخ.',
        ipa: '/ˈaʊər haʊs hæz ə ˈlɪvɪŋ rʊm θriː ˈbedruːmz ænd ə ˈkɪtʃɪn/',
        context: 'Seq.1: My House — أجزاء ومرافق المنزل',
        academicRef: 'My Book of English AM1 - File 3 / Seq.1'
      },
      {
        id: 'm1_f3_2',
        en: 'My bedroom is upstairs, next to the bathroom.',
        nhqra: 'مَاي بِيـدْرُوم إِز أَاپْسْتِيرْز، نِيكْسْت تُو ذَا بَاثْرُوم.',
        ar: 'غرفة نومي في الطابق العلوي، بجوار الحمام.',
        ipa: '/maɪ ˈbedruːm ɪz ˌʌpˈsteəz nekst tuː ðə ˈbɑːθruːm/',
        context: 'Seq.1: My House — موقع الغرفة في المنزل',
        academicRef: 'My Book of English AM1 - File 3 / Seq.1'
      },
      {
        id: 'm1_f3_3',
        en: 'There is a post office and a bakery in my neighbourhood.',
        nhqra: 'ذِير إِز إِ پُوسْت أُوفِيس آند إِ بِيْكَرِي إِن مَاي نِيبُورهُود.',
        ar: 'يوجد مكتب بريد ومخبزة في حيي السكني.',
        ipa: '/ðeər ɪz ə ˈpəʊst ˌɒfɪs ænd ə ˈbeɪkəri ɪn maɪ ˈneɪbəhʊd/',
        context: 'Seq.2: My Neighbourhood — مرافق الحي والمحيط القريب',
        academicRef: 'My Book of English AM1 - File 3 / Seq.2'
      },
      {
        id: 'm1_f3_4',
        en: 'The mosque is located opposite the health centre.',
        nhqra: 'ذَا مَوسْك إِز لُوكِيْتِد أُوپُوزِت ذَا هِيلْث سِينْتَر.',
        ar: 'يقع المسجد في الجهة المقابلة للمركز الصحي.',
        ipa: '/ðə mɒsk ɪz ləʊˈkeɪtɪd ˈɒpəzɪt ðə helθ ˈsentər/',
        context: 'Seq.2: My Neighbourhood — تحديد المواقع والاتجاهات',
        academicRef: 'My Book of English AM1 - File 3 / Seq.2'
      },
      {
        id: 'm1_f3_5',
        en: 'I live in a pleasant town with clean streets and green parks.',
        nhqra: 'آي لِيف إِن إِ پـلِيزَنت تَاوْن وِذ كـلِين سْتْرِيتس آند غـرِين پَارْكس.',
        ar: 'أعيش في بلدة جميلة ذات شوارع نظيفة وحدائق خضراء.',
        ipa: '/aɪ lɪv ɪn ə ˈpleznt taʊn wɪð kliːn striːts ænd ɡriːn pɑːks/',
        context: 'Seq.3: My Town / Village — وصف المدينة أو القرية',
        academicRef: 'My Book of English AM1 - File 3 / Seq.3'
      },
      {
        id: 'm1_f3_6',
        en: 'How many schools are there in your municipality?',
        nhqra: 'هَاوْ مَانِي سْكُولز آر ذِير إِن يُور مْيُونِيسِيپَالِيتِي؟',
        ar: 'كم مدرسة توجد في بلديتك؟',
        ipa: '/haʊ ˈmeni skuːlz ɑːr ðeər ɪn jɔː mjuːˌnɪsɪˈpæləti/',
        context: 'Seq.3: My Town / Village — السؤال عن الأعداد والمرافق العامة',
        academicRef: 'My Book of English AM1 - File 3 / Seq.3'
      }
    ]
  },
  {
    id: 'm1am_file4_free_time',
    name: 'File 4: My Free Time (أوقات الفراغ)',
    category: 'الفصل الثاني • 1AM',
    icon: '⚽',
    description: 'Seq.1: My Hobbies | Seq.2: My Favourite Sport | Seq.3: My Weekend Activities',
    academicModule: 'My Book of English – AM1 (File 4) • وزارة التربية الوطنية',
    academicSource: 'وزارة التربية الوطنية — الديوان الوطني للمطبوعات المدرسية onps.dz',
    grammarNotes: 'التعبير عن الأذواق والقدرات: أفعال التفضيل والميول (like, enjoy, love + Verb-ing e.g. I like drawing)، أفعال القدرة والمهارة (can / can\'t)، وأدوات العطف (and, but, because).',
    practiceTip: 'عبر بالإنجليزية عن رياضتك المفضلة وما تجيده، وعما تفعله مع أصدقائك في عطلة نهاية الأسبوع.',
    stageTag: '1AM',
    targetLevel: 'middle',
    targetYear: '1AM',
    items: [
      {
        id: 'm1_f4_1',
        en: 'In my spare time, I enjoy reading books and drawing nature.',
        nhqra: 'إِن مَاي سْپِير تَايْم، آي إِنْجُوي رِيدِينغ بُوكس آند دْرُوِينغ نِيتْشَر.',
        ar: 'في وقت فراغي، أستمتع بقراءة الكتب ورسم الطبيعة.',
        ipa: '/ɪn maɪ speər taɪm aɪ ɪnˈdʒɔɪ ˈriːdɪŋ bʊks ænd ˈdrɔːɪŋ ˈneɪtʃər/',
        context: 'Seq.1: My Hobbies — الهوايات والاهتمامات الشخصية',
        academicRef: 'My Book of English AM1 - File 4 / Seq.1'
      },
      {
        id: 'm1_f4_2',
        en: 'My hobby is playing chess with my elder brother.',
        nhqra: 'مَاي هُوبِي إِز پـلِيِينغ تْشِيس وِذ مَاي إِيلْدَر بْـرَاذَر.',
        ar: 'هوايتي هي لعب الشطرنج مع أخي الأكبر.',
        ipa: '/maɪ ˈhɒbi ɪz ˈpleɪɪŋ tʃes wɪð maɪ ˈeldər ˈbrʌðər/',
        context: 'Seq.1: My Hobbies — الأنشطة الفكرية وألعاب الذكاء',
        academicRef: 'My Book of English AM1 - File 4 / Seq.1'
      },
      {
        id: 'm1_f4_3',
        en: 'Football is my favourite sport; I can score goals easily.',
        nhqra: 'فُوتْبُول إِز مَاي فِيفُورِيت سْپُورت؛ آي كَان سْكُور غُولز إِيزِلِي.',
        ar: 'كرة القدم هي رياضتي المفضلة؛ يمكنني تسجيل الأهداف بسهولة.',
        ipa: '/ˈfʊtbɔːl ɪz maɪ ˈfeɪvərɪt spɔːt aɪ kæn skɔː ɡəʊlz ˈiːzɪli/',
        context: 'Seq.2: My Favourite Sport — الرياضة المفضلة والقدرة (can)',
        academicRef: 'My Book of English AM1 - File 4 / Seq.2'
      },
      {
        id: 'm1_f4_4',
        en: 'She can swim very well, but she cannot ride a horse.',
        nhqra: 'شِي كَان سْوِيم ڤِيرِي وِيل، بَات شِي كَانُوت رَايْد إِ هُورس.',
        ar: 'هي تستطيع السباحة جيداً جداً، لكنها لا تستطيع ركوب الخيل.',
        ipa: '/ʃiː kæn swɪm ˈveri wel bʌt ʃiː ˈkænɒt raɪd ə hɔːs/',
        context: 'Seq.2: My Favourite Sport — التعبير عن الاستطاعة والعجز (can / cannot)',
        academicRef: 'My Book of English AM1 - File 4 / Seq.2'
      },
      {
        id: 'm1_f4_5',
        en: 'On Friday, I visit my relatives and help my mother at home.',
        nhqra: 'أُون فـرَايْدَي، آي ڤِيزِيت مَاي رِيلَاتِيڤز آند هِيلپ مَاي مَاذَر أَت هُوم.',
        ar: 'يوم الجمعة، أزور أقاربي وأساعد أمي في المنزل.',
        ipa: '/ɒn ˈfraɪdeɪ aɪ ˈvɪzɪt maɪ ˈrelətɪvz ænd help maɪ ˈmʌðər æt həʊm/',
        context: 'Seq.3: My Weekend Activities — أنشطة عطلة نهاية الأسبوع والتراحم العائلي',
        academicRef: 'My Book of English AM1 - File 4 / Seq.3'
      },
      {
        id: 'm1_f4_6',
        en: 'During the weekend, we ride our bicycles in the municipal park.',
        nhqra: 'دْيُورِينغ ذَا وِيكْإِيند، وِي رَايْد آوَر بَايسِيكِلز إِن ذَا مْيُونِيسِيپَال پَارْك.',
        ar: 'خلال عطلة نهاية الأسبوع، نركب دراجاتنا الهوائية في الحديقة البلدية.',
        ipa: '/ˈdjʊərɪŋ ðə ˌwiːkˈend wiː raɪd ˈaʊə ˈbaɪsɪklz ɪn ðə mjuːˌnɪsɪˈpæl pɑːk/',
        context: 'Seq.3: My Weekend Activities — النزهات والرياضة الخارجية',
        academicRef: 'My Book of English AM1 - File 4 / Seq.3'
      }
    ]
  },

  // =================== الفصل الثالث (TERM 3) ===================
  {
    id: 'm1am_file5_special_days',
    name: 'File 5: Special Days (الأيام والمناسبات الخاصة)',
    category: 'الفصل الثالث • 1AM',
    icon: '🎉',
    description: 'Seq.1: My Birthday | Seq.2: National & Religious Celebrations | Seq.3: Presents & Wishes',
    academicModule: 'My Book of English – AM1 (File 5) • وزارة التربية الوطنية',
    academicSource: 'وزارة التربية الوطنية — الديوان الوطني للمطبوعات المدرسية onps.dz',
    grammarNotes: 'التعبير عن التهاني والمناسبات: أدوات الاستفهام (When, What, Which, Where)، زمن المستقبل القريب (be going to للتعبير عن الخطط والاحتفالات)، وصيغ التهاني والتبريكات الرسمية.',
    practiceTip: 'تدرب على كتابة بطاقة تهنئة قصيرة (Greeting Card) لصديقك بمناسبة العيد أو يوم ميلاده.',
    stageTag: '1AM',
    targetLevel: 'middle',
    targetYear: '1AM',
    items: [
      {
        id: 'm1_f5_1',
        en: 'Happy birthday to you! I am going to celebrate my birthday next week.',
        nhqra: 'هَاپِي بِيرْثْدَي تُو يُو! آي آم غُوئِينغ تُو سِيلِيبْرِيت مَاي بِيرْثْدَي نِيكْسْت وِيك.',
        ar: 'عيد ميلاد سعيد لك! سأحتفل بيوم ميلادي الأسبوع القادم.',
        ipa: '/ˈhæpi ˈbɜːθdeɪ tuː juː aɪ æm ˈɡəʊɪŋ tuː ˈselɪbreɪt maɪ ˈbɜːθdeɪ nekst wiːk/',
        context: 'Seq.1: My Birthday — أعياد الميلاد والمستقبل بـ going to',
        academicRef: 'My Book of English AM1 - File 5 / Seq.1'
      },
      {
        id: 'm1_f5_2',
        en: 'When were you born? I was born on the fifth of July.',
        nhqra: 'وِين وِير يُو بُورن؟ آي وَاز بُورن أُون ذَا فِيفْث أُوف جُولاَي.',
        ar: 'متى ولدت؟ ولدت في الخامس من شهر جويلية (يوليو).',
        ipa: '/wen wɜːr juː bɔːn aɪ wɒz bɔːn ɒn ðə fɪfθ ɒv dʒuːˈlaɪ/',
        context: 'Seq.1: My Birthday — السؤال عن تاريخ الميلاد والأشهر',
        academicRef: 'My Book of English AM1 - File 5 / Seq.1'
      },
      {
        id: 'm1_f5_3',
        en: 'Algerians celebrate Independence Day on the fifth of July with pride.',
        nhqra: 'أَلْجِيرِيَانز سِيلِيبْرِيت إِنْدِيپِينْدِينس دَي أُون ذَا فِيفْث أُوف جُولاَي وِذ پـرَايْد.',
        ar: 'يحتفل الجزائريون بعيد الاستقلال في الخامس من جويلية بكل فخر واعتزاز.',
        ipa: '/ælˈdʒɪəriənz ˈselɪbreɪt ˌɪndɪˈpendəns deɪ ɒn ðə fɪfθ ɒv dʒuːˈlaɪ wɪð praɪd/',
        context: 'Seq.2: National & Religious Celebrations — الأعياد والمناسبات الوطنية الجزائرية',
        academicRef: 'My Book of English AM1 - File 5 / Seq.2'
      },
      {
        id: 'm1_f5_4',
        en: 'We celebrate Eid al-Fitr and Eid al-Adha with joy and generosity.',
        nhqra: 'وِي سِيلِيبْرِيت عِيد الفِطْر آند عِيد الأَضْحَى وِذ جُوي آند جِينِيرُوسِيتِي.',
        ar: 'نحتفل بعيد الفطر وعيد الأضحى بفرح وسخاء.',
        ipa: '/wiː ˈselɪbreɪt iːd æl ˈfɪtr ænd iːd æl ˈædhɑː wɪð dʒɔɪ ænd ˌdʒenəˈrɒsəti/',
        context: 'Seq.2: National & Religious Celebrations — الأعياد والمناسبات الدينية',
        academicRef: 'My Book of English AM1 - File 5 / Seq.2'
      },
      {
        id: 'm1_f5_5',
        en: 'I received wonderful presents and greeting cards from my classmates.',
        nhqra: 'آي رِسِيڤْد وَانْدَرفُل پـرِيزِينتس آند غـرِيتِينغ كَارْدز فـرُوم مَاي كـلاَاسْمِيتس.',
        ar: 'تلقيت هدايا رائعة وبطاقات تهنئة من زملائي في القسم.',
        ipa: '/aɪ rɪˈsiːvd ˈwʌndəfl ˈpreznts ænd ˈɡriːtɪŋ kɑːdz frɒm maɪ ˈklɑːsmeɪts/',
        context: 'Seq.3: Presents & Wishes — الهدايا وبطاقات التهنئة',
        academicRef: 'My Book of English AM1 - File 5 / Seq.3'
      },
      {
        id: 'm1_f5_6',
        en: 'Best wishes for health, happiness, and academic success in your studies!',
        nhqra: 'بِيست وِيشِيز فُور هِيلْث، هَاپِينِس، آند أَاكَادِيمِيك سَاكْسِس إِن يُور سْتَادِيز!',
        ar: 'أطيب التمنيات بموفور الصحة والسعادة والنجاح الدراسي في دراستك!',
        ipa: '/best ˈwɪʃɪz fɔː helθ ˈhæpinəs ænd ˌækəˈdemɪk səkˈses ɪn jɔː ˈstʌdiz/',
        context: 'Seq.3: Presents & Wishes — عبارات التهنئة والتشجيع الدراسي',
        academicRef: 'My Book of English AM1 - File 5 / Seq.3'
      }
    ]
  }
];
