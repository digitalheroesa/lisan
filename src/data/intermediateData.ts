import { Lesson } from '../types';

export const intermediateLessons: Lesson[] = [
  {
    id: 'int_intro_profile',
    name: 'التعارف الشخصي وتقديم الذات',
    category: 'التواصل الاجتماعي',
    icon: '🗣️',
    description: 'جمل متكاملة لتقديم النفس، العمر، المدينة، والاهتمامات بطلاقة',
    items: [
      { id: 'ip_1', en: 'Nice to meet you, my name is Amina', nhqra: 'نَايس تُو مِيت يُو، مَاي نِيم إِز أَمِينَة', ar: 'تشرفت بلقائك، اسمي أمينة' },
      { id: 'ip_2', en: 'I am originally from Constantine, Algeria', nhqra: 'آي آم أُورِيجِينَالِي فـرُوم قُسَنْطِينَة، أَلْجِيرِيَا', ar: 'أنا أصلاً من قسنطينة، الجزائر' },
      { id: 'ip_3', en: 'I am sixteen years old and I study in high school', nhqra: 'آي آم سِيكسْتِين يِيرْز أُولْد آند آي سْتَادِي إِن هَاي سْكُول', ar: 'عمري ستة عشر عاماً وأدرس في مرحلة التعليم الثانوي' },
      { id: 'ip_4', en: 'I am passionate about learning foreign languages', nhqra: 'آي آم پَاشَنِت أَبَاوْت لِيرْنِينغ فُورِن لَانْغْوِيجِز', ar: 'أنا شغوف بتعلم اللغات الأجنبية' },
      { id: 'ip_5', en: 'Could you tell me a little bit about yourself?', nhqra: 'كُود يُو تِيل مِي إِ لِيتْل بِيت أَبَاوْت يُورْسِيلْف؟', ar: 'هل يمكنك إخباري بالقليل عن نفسك؟' },
      { id: 'ip_6', en: 'I live with my family in a quiet neighbourhood', nhqra: 'آي لِيف وِذ مَاي فَامِلِي إِن إِ كـوَايِت نِيبُورهُود', ar: 'أعيش مع عائلتي في حي هادئ' },
      { id: 'ip_7', en: 'What do you like to do in your leisure time?', nhqra: 'وَات دُو يُو لَايْك تُو دُو إِن يُور لِيجَر تَايْم؟', ar: 'ماذا تحب أن تفعل في وقت فراغك؟' },
      { id: 'ip_8', en: 'It is a pleasure to make your acquaintance', nhqra: 'إِت إِز إِ پـلِيجَر تُو مِيك يُور أَكـوِينْتَانْس', ar: 'إنه لمن دواعي سروري التعرف عليك' },
    ]
  },
  {
    id: 'int_directions_city',
    name: 'الاتجاهات والتنقل داخل المدينة',
    category: 'المدن والملاحة',
    icon: '🗺️',
    description: 'كيف تسأل وتصف المسار بدقة، استخدام المعالم ووسائل النقل الحضري',
    items: [
      { id: 'dc_1', en: 'Excuse me, could you direct me to the nearest metro station?', nhqra: 'إِكْسْكِيُوز مِي، كُود يُو دَايْرِكْت مِي تُو ذَا نِيرِسْت مِتْرُو سْتِيشن؟', ar: 'عفواً، هل يمكنك إرشادي إلى أقرب محطة مترو؟' },
      { id: 'dc_2', en: 'Go straight ahead for two blocks, then turn left', nhqra: 'غُو سْتْرِيت أَهِيـد فُور تُو بْـلُوكس، ذِين تُورن لِفْت', ar: 'سر إلى الأمام لمسافة تقاطعين، ثم انعطف يساراً' },
      { id: 'dc_3', en: 'It is situated directly opposite the central post office', nhqra: 'إِت إِز سِيتْشُوِيتِد دَايْرِكْتْلِي أُوبُوزِت ذَا سِينْتْرَال پُوسْت أُوفِيس', ar: 'إنه يقع مباشرة في الجهة المقابلة لبريد الجزائر المركزي' },
      { id: 'dc_4', en: 'You will find the tramway station on your right-hand side', nhqra: 'يُو وِيل فَايْنْد ذَا تْرَامْوَاي سْتِيشن أُون يُور رَايت-هَاند سَايْد', ar: 'ستجد محطة الترامواي على جانبك الأيمن' },
      { id: 'dc_5', en: 'How far is the Martyr Monument from here by walking?', nhqra: 'هَاوْ فَار إِز ذَا مَارْتِر مُونْيُومِنْت فـرُوم هِير بَاي وُوكِينغ؟', ar: 'كم يبعد مقام الشهيد من هنا مشياً على الأقدام؟' },
      { id: 'dc_6', en: 'Cross the pedestrian crossing and walk past the fountain', nhqra: 'كـرُوس ذَا پِيدِسْتْرِيَان كـرُوسِينغ آند وُوك پَاسْت ذَا فَاوْنْتِن', ar: 'اعبر ممر الراجلين ومر بجانب النافورة' },
      { id: 'dc_7', en: 'I am afraid you are heading in the wrong direction', nhqra: 'آي آم أَفْرِيـد يُو آر هِيدِينغ إِن ذَا رُونغ دَايْرِكْشن', ar: 'أخشى أنك تتجه في الاتجاه الخاطئ' },
    ]
  },
  {
    id: 'int_shopping_market',
    name: 'التسوق والأسواق والمساومة اللبقة',
    category: 'الحياة اليومية',
    icon: '🛍️',
    description: 'محادثات الشراء، الاستفسار عن الأسعار، المقاسات، والخصومات',
    items: [
      { id: 'sm_1', en: 'How much does this pair of trousers cost?', nhqra: 'هَاوْ مَاتش دَاز ذِيس پِير أُوف تْرَاوْزَرْز كُوسْت؟', ar: 'كم سعر هذا السروال؟' },
      { id: 'sm_2', en: 'Do you happen to have this shirt in a medium size?', nhqra: 'دُو يُو هَاپـن تُو هَاف ذِيس شِيرت إِن إِ مِيدْيُوم سَايز؟', ar: 'هل يتوفر لديك هذا القميص بمقاس متوسط (M)؟' },
      { id: 'sm_3', en: 'Could you give me a slight discount if I buy two?', nhqra: 'كُود يُو غِيف مِي إِ سْـلَايت دِيسْكَاوْنت إِف آي بَاي تُو؟', ar: 'هل يمكنك تقديم تخفيض طفيف إذا اشتريت اثنين؟' },
      { id: 'sm_4', en: 'Where are the fitting rooms located, please?', nhqra: 'وِير آر ذَا فِيتِينغ رُومْز لُوكِيْتِد، پـلِيز؟', ar: 'أين توجد غرف قياس الملابس، من فضلك؟' },
      { id: 'sm_5', en: 'Do you accept card payment or only cash?', nhqra: 'دُو يُو أَكْسِپْت كَارْد پِيمِنْت أُور أُونْلِي كَاش؟', ar: 'هل تقبلون الدفع بالبطاقة البنكية أم نقداً فقط؟' },
      { id: 'sm_6', en: 'May I have the receipt for my purchase?', nhqra: 'مَاي آي هَاف ذَا رِسِيت فُور مَاي پُورتشِس؟', ar: 'هل يمكنني الحصول على وصل الشراء؟' },
      { id: 'sm_7', en: 'Can I exchange this item if it does not fit properly?', nhqra: 'كَان آي إِكْسْتْشِينج ذِيس آيْتِم إِف إِت دَاز نَات فِيت پْرُوپَرْلي؟', ar: 'هل يمكنني استبدال هذه القطعة إذا لم تكن مناسبة لي تماماً؟' },
    ]
  },
  {
    id: 'int_restaurant_dining',
    name: 'المطعم وطلب الطعام والوجبات',
    category: 'الضيافة والغذاء',
    icon: '🍽️',
    description: 'حجز الطاولات، مراجعة قائمة الطعام، الطلب، وإبداء الرأي في الوجبة',
    items: [
      { id: 'rd_1', en: 'We would like to reserve a table for four at eight tonight', nhqra: 'وِي وُود لَايْك تُو رِيزِيرف إِ تِيبْل فُور فُور أَت إِيت تُونَايت', ar: 'نود حجز طاولة لأربعة أشخاص الساعة الثامنة مساء اليوم' },
      { id: 'rd_2', en: 'Could we please have a look at the beverage menu?', nhqra: 'كُود وِي پـلِيز هَاف إِ لُوك أَت ذَا بِيڤْرِيج مِينْيُو؟', ar: 'هل يمكننا الاطلاع على قائمة المشروبات من فضلك؟' },
      { id: 'rd_3', en: 'What traditional Algerian dishes do you recommend today?', nhqra: 'وَات تْرَادِيشَنَال أَلْجِيرِيَان دِيشِيز دُو يُو رِيكُومِينْد تُودَي؟', ar: 'ما هي الأطباق الجزائرية التقليدية التي تنصح بها اليوم؟' },
      { id: 'rd_4', en: 'I am allergic to gluten; does this soup contain flour?', nhqra: 'آي آم أَلِيرْجِيك تُو غـلُوتِن؛ دَاز ذِيس سُوپ كُونْتِين فـلَاوَر؟', ar: 'لدي حساسية من الغلوتين؛ هل يحتوي هذا الحساء على طحين القمح؟' },
      { id: 'rd_5', en: 'The roasted lamb was exceptionally tender and flavorful', nhqra: 'ذَا رُوسْتِد لَام وَاز إِكْسِيپْشَنَالِي تِينْدَر آند فـلِيڤُورفُل', ar: 'كان لحم الخروف المشوي طرياً ولذيذاً للغاية' },
      { id: 'rd_6', en: 'Could you bring us the bill when you have a moment?', nhqra: 'كُود يُو بْـرِينغ أَس ذَا بِيـل وِين يُو هَاف إِ مُومِنْت؟', ar: 'هل يمكنك إحضار الفاتورة لنا عندما يتسع وقتك؟' },
    ]
  },
  {
    id: 'int_doctor_health',
    name: 'عند الطبيب والصيدلية ووصف الأعراض',
    category: 'الصحة والعافية',
    icon: '🩺',
    description: 'شرح الأعراض بدقة، طلب الاستشارة الطبية والجرعات الدوائية',
    items: [
      { id: 'dh_1', en: 'I have been suffering from a persistent cough and sore throat', nhqra: 'آي هَاف بِين سَافَرِينغ فـرُوم إِ پِيرْسِيسْتَنْت كُوف آند سُور ثْرُوت', ar: 'أعاني من سعال مستمر والتهاب في الحلق منذ عدة أيام' },
      { id: 'dh_2', en: 'How many times a day should I take this antibiotic?', nhqra: 'هَاوْ مَانِي تَايْمْز إِ دَي شُود آي تِيك ذِيس أَنْتِي بَايُوتِيك؟', ar: 'كم مرة في اليوم يجب أن أتناول هذا المضاد الحيوي؟' },
      { id: 'dh_3', en: 'I feel sharp chest pain whenever I breathe deeply', nhqra: 'آي فِيل شَارب تْشِسْت پِين وِين إِڤَر آي بْـرِيذ دِيپـلِي', ar: 'أشعر بألم حاد في الصدر كلما تنفست بعمق' },
      { id: 'dh_4', en: 'Is it necessary to take this capsule before or after meals?', nhqra: 'إِز إِت نِيسِيسَارِي تُو تِيك ذِيس كَاپـسُول بِيفُور أُور آفْتَر مِيلْز؟', ar: 'هل من الضروري تناول هذه الكبسولة قبل أو بعد الوجبات؟' },
      { id: 'dh_5', en: 'I need to schedule an urgent appointment with a specialist', nhqra: 'آي نِيد تُو سْكِيجُول إِن أُورجِنت أَاپُوينْتْمِنْت وِذ إِ سْپِيشَالِيست', ar: 'أحتاج إلى حجز موعد عاجل مع طبيب أخصائي' },
      { id: 'dh_6', en: 'Please take plenty of bed rest and stay hydrated', nhqra: 'پـلِيز تِيك پـلِينْتِي أُوف بِيـد رِسْت آند سْتَاي هَايْدْرِيْتِد', ar: 'يرجى أخذ قسط وافر من الراحة وشرب الكثير من السوائل' },
    ]
  },
  {
    id: 'int_school_exams',
    name: 'الدراسة والامتحانات والتحضير للشهادات',
    category: 'التعليم والامتحانات',
    icon: '📚',
    description: 'المذاكرة، اجتياز امتحانات شهادة التعليم المتوسط والبكالوريا (BEM & BAC)',
    items: [
      { id: 'se_1', en: 'I am revising diligently for my upcoming Baccalaureate exam', nhqra: 'آي آم رِيڤَايزِينغ دِيلِيجِينتْلِي فُور مَاي أَاپْكَمِينغ بَاكَالُورْيَا إِغْزَام', ar: 'أنا أراجع بجدية واجتهاد لامتحان البكالوريا القادم' },
      { id: 'se_2', en: 'Mathematics and physics demand consistent daily practice', nhqra: 'مَاثِيمَاتِيكس آند فِيزِيكس دِيمَانْد كُونْسِيسْتَنت دَيْلِي پـرَاكْتِيس', ar: 'تتطلب مادتا الرياضيات والفيزياء ممارسة يومية مستمرة' },
      { id: 'se_3', en: 'Our English teacher explained the grammar rules thoroughly', nhqra: 'آوَر إِنغْـلِيش تِيتشر إِكْسْپـلِيند ذَا غـرَامَر رُولز ثُورُولِي', ar: 'شرح أستاذ اللغة الإنجليزية قواعد النحو بإسهاب ووضوح' },
      { id: 'se_4', en: 'Can we form a study group to prepare for the final term?', nhqra: 'كَان وِي فُورم إِ سْتَادِي غـرُوڤ تُو پـرِيپِير فُور ذَا فَايْنَل تِيرم؟', ar: 'هل يمكننا تشكيل فوج دراسي للتحضير لامتحانات الفصل الأخير؟' },
      { id: 'se_5', en: 'Success requires perseverance, discipline, and self-belief', nhqra: 'سَاكْسِس رِيكـوَايَرْز پِيرْسِيڤِيرَانْس، دِيسِيپـلِين، آند سِيلْف بِيلِيف', ar: 'النجاح يتطلب المثابرة، والانضباط، والإيمان بالقدرات' },
    ]
  },
  {
    id: 'int_opinions_debate',
    name: 'إبداء الرأي والحوار والنقاش المهذب',
    category: 'المهارات الفكرية',
    icon: '💭',
    description: 'التعبير عن وجهات النظر، الاتفاق، والاعتراض بأسلوب ديبلوماسي وراقٍ',
    items: [
      { id: 'od_1', en: 'From my personal perspective, renewable energy is essential', nhqra: 'فـرُوم مَاي پِيرْسُونَال پِيرْسْپِيكْتِيڤ، رِينْيُووَبْل إِنِيرْجِي إِز إِسِينْشَل', ar: 'من وجهة نظري الشخصية، فإن الطاقات المتجددة أمر حيوي' },
      { id: 'od_2', en: 'I entirely agree with the salient points you have raised', nhqra: 'آي إِنْتَايِرْلِي أَغـرِي وِذ ذَا سِيلْيَنت پُويْنتس يُو هَاف رِيـزد', ar: 'أنا متفق تماماً مع النقاط الجوهرية التي طرحتها' },
      { id: 'od_3', en: 'I understand your viewpoint; however, let us look at the facts', nhqra: 'آي أَنْدَرْسْتَاند يُور ڤـيُو پُوينت؛ هَاوْإِڤَر، لِيت أَس لُوك أَت ذَا فَاكْتس', ar: 'أفهم وجهة نظرك؛ ولكن مع ذلك، دعنا ننظر إلى الوقائع الملموسة' },
      { id: 'od_4', en: 'Could you substantiate your argument with concrete evidence?', nhqra: 'كُود يُو سَابْسْتَانْشِيِيت يُور آرْغْيُومِنت وِذ كُونْكـرِيت إِڤِيدِنس؟', ar: 'هل يمكنك دعم حجتك بأدلة واقعية ملموسة؟' },
      { id: 'od_5', en: 'There is no doubt that technology shapes our modern society', nhqra: 'ذِير إِز نُو دَاوْت ذَات تِكْنُولُوجِي شِيـپْس آوَر مُودِرن سُوسَايِتِي', ar: 'لا شك في أن التكنولوجيا تؤثر تأثيراً عميقاً في مجتمعنا المعاصر' },
    ]
  },
  {
    id: 'int_technology_digital',
    name: 'التكنولوجيا، الإنترنت والعصر الرقمي',
    category: 'التكنولوجيا والإعلام',
    icon: '💻',
    description: 'مصطلحات الحاسوب، المنصات الإلكترونية، الحماية الرقمية والبرمجة',
    items: [
      { id: 'td_1', en: 'Make sure to activate two-factor authentication for your accounts', nhqra: 'مِيك شُور تُو أَاكْتِيڤِيت تُو-فَاكْتُر أُوثِينْتِيكِيشن فُور يُور أَكَاونْتس', ar: 'تأكد من تفعيل ميزة التحقق بخطوتين لحماية حساباتك' },
      { id: 'td_2', en: 'The server is undergoing regular maintenance tonight', nhqra: 'ذَا سِيرڤَر إِز أَنْدَرغُوئِينغ رِيغْيُولَار مِينْتِينَنْس تُونَايت', ar: 'الخادم يخضع لصيانة دورية مجدولة الليلة' },
      { id: 'td_3', en: 'I am developing a modern web application using React and TypeScript', nhqra: 'آي آم دِيڤِيلُوپِينغ إِ مُودِرن وِيب أَاپـلِيكِيشن يُوزِينغ رِيَاكْت آند تَايپ سْكـرِيپت', ar: 'أنا أقوم بتطوير تطبيق ويب حديث باستخدام رياكت وتايب سكريبت' },
      { id: 'td_4', en: 'Artificial intelligence is transforming global industries rapidly', nhqra: 'آرْتِيفِيشَل إِنْتِلِيجِنس إِز تْرَانْسْفُورْمِينغ غـلُوبَال إِنْدَسْتْرِيز رَاپِيدْلِي', ar: 'الذكاء الاصطناعي يغير مسار الصناعات العالمية بوتيرة متسارعة' },
      { id: 'td_5', en: 'You can download the course materials directly from the cloud portal', nhqra: 'يُو كَان دَاوْنلُود ذَا كُورس مَاتِيرْيَالز دَايْرِكْتْلِي فـرُوم ذَا كـلَاوْد پُورْتَال', ar: 'يمكنك تحميل المطبوعات الدراسية مباشرة من بوابة السحابة الإلكترونية' },
    ]
  }
];
