import { Lesson } from '../types';
import { filterL1S1Lessons, markLessonAsLegacy } from '../utils/l1s1ScopeGuard';

const rawLegacyAdvancedUniversityLessons: Lesson[] = [
  {
    id: 'adv_research_methodology',
    name: 'منهجية البحث والكتابة الأكاديمية (Research Methodology)',
    category: 'البحث العلمي والأكاديمي',
    icon: '🎓',
    academicModule: 'Academic Writing & Research Methodology (Licence L3 & Master 1 LMD)',
    academicSource: 'Swales & Feak (2012) Academic Writing for Graduate Students; Creswell (2018) Research Design; APA 7th Edition',
    description: 'صياغة إشكاليات البحث، مراجعة الأدبيات، الاستشهاد المرجعي، وتوثيق المصادر في الجامعات الجزائرية والعالمية',
    legacy: true,
    visible: false,
    excludedFromL1S1: true,
    items: [
      {
        id: 'rm_1',
        en: 'The primary objective of this empirical study is to investigate the pedagogical efficacy of the Competency-Based Approach.',
        nhqra: 'ذَا پـرَايْمَرِي أُوبْجِيكْتِيڤ أُوف ذِيس إِمْپِيرِيكَل سْتَادِي إِز تُو إِنْڤِسْتِيغِيت ذَا پِيدَاغُوجِيكَل إِفِيكَاسِي أُوف ذَا كُومْپِيتِنسِي-بِيـسْد أَاپـرُوتش',
        ar: 'الهدف الرئيسي من هذه الدراسة الميدانية هو استقصاء الفعالية البيداغوجية للمقاربة بالكفاءات.',
        ipa: '/ðə ˈpraɪ.mər.i əbˈdʒek.tɪv əv ðɪs ɪmˈpɪr.ɪ.kəl ˈstʌd.i ɪz tuː ɪnˈves.tɪ.ɡeɪt/',
        context: 'صياغة أهداف البحث الأكاديمي (Research Objectives) في مقدمة مذكرة التخرج أو الأطروحة.',
        academicRef: 'Canevas National LMD - Module: Research Methodology (Semestre 5/6)'
      },
      {
        id: 'rm_2',
        en: 'A comprehensive literature review reveals a substantial gap regarding learner autonomy in Algerian secondary education.',
        nhqra: 'إِ كُومْپـرِيهِينْسِيڤ لِيتْرَاتشُر رِيڤـيُو رِيڤِيلز إِ سَابْسْتَانْشَل غَـاپ رِيغَارْدِينغ لِيرْنَر أُوتُونُومِي إِن أَلْجِيرِيَان سِيكُونْدَرِي إِديُوكِيشن',
        ar: 'تكشف مراجعة شاملة للأدبيات السابقة عن فجوة بحثية جوهرية تتعلق باستقلالية المتعلم في التعليم الثانوي الجزائري.',
        ipa: '/ə ˌkɒm.prɪˈhen.sɪv ˈlɪt.rə.tʃər rɪˈvjuː rɪˈviːlz ə səbˈstæn.ʃəl ɡæp/',
        context: 'تحديد الفجوة البحثية (Research Gap) لتبرير أصالة موضوع البحث.',
        academicRef: 'Swales, J. M. (1990). Genre Analysis: English in academic and research settings.'
      },
      {
        id: 'rm_3',
        en: 'In accordance with APA Seventh Edition guidelines, in-text parenthetical citations must include the author surname and publication year.',
        nhqra: 'إِن أَكُورْدَانس وِذ إِي پِي إِي سِيفِنث إِدِيشن غَايْدْلَايْنز، إِن-تِيكْست پَارِينْثِيتِيكَل سَايْتِيشنز مَاسْت إِنْكـلُود ذِي أُوثَر سِيرنِيم آند پَابْلِيكِيشن يِير',
        ar: 'وفقاً لإرشادات الجمعية الأمريكية لعلم النفس (APA) الطبعة السابعة، يجب أن تتضمن الاستشهادات التوثيقية اسم المؤلف وسنة النشر.',
        ipa: '/ɪn əˈkɔː.dəns wɪð ˌeɪ.piːˈeɪ ˈsev.ənθ ɪˈdɪʃ.ən/',
        context: 'التوثيق المرجعي الأكاديمي الصارم المعمول به في مذكرات الماستر وأطروحات الدكتوراه.',
        academicRef: 'American Psychological Association (2020). Publication Manual of the APA (7th ed.).'
      },
      {
        id: 'rm_4',
        en: 'The quantitative data were gathered via structured questionnaires administered to a representative sample of two hundred EFL learners.',
        nhqra: 'ذَا كـوَانْتِيتَاتِيڤ دَاتَا وِير غَاذَرْد ڤَايَا سْتْرَاكْتْشُرد كـوِسْتْشُونِيرز أَدْمِينِيسْتَرد تُو إِ رِيپـرِيزِينْتَاتِيڤ سَامْپـل أُوف تُو هَانْدْرِد إِي إِف إِيل لِيرْنَرْز',
        ar: 'تم جمع البيانات الكمية عبر استبيانات مقننة وزعت على عينة ممثلة مكونة من مائتي متعلم للغة الإنجليزية كلغة أجنبية.',
        ipa: '/ðə ˈkwɒn.tɪ.tə.tɪv ˈdeɪ.tə wɜːr ˈɡæð.əd ˈvaɪ.ə/',
        context: 'توصيف أدوات جمع البيانات الميدانية في قسم المنهجية (Methodology Chapter).',
        academicRef: 'Dornyei, Z. (2007). Research Methods in Applied Linguistics. Oxford University Press.'
      },
      {
        id: 'rm_5',
        en: 'The statistical analysis conducted through SPSS yields a statistically significant correlation between phonological awareness and reading fluency.',
        nhqra: 'ذَا سْتَاتِيسْتِيكَل أَنَالِيسِيس كُونْدَاكْتِد ثـرُو إِس پِي إِس إِس يِيلْدز إِ سْتَاتِيسْتِيكَالِي سِيغْنِيفِيكَانْت كُورِلِيشن بِيتْوِين فُونُولُوجِيكَل أَوِيرْنِس آند رِيدِينغ فـلُووِينسِي',
        ar: 'يُظهر التحليل الإحصائي المجري بواسطة برنامج SPSS ارتباطاً ذا دلالة إحصائية بين الوعي الصوتي والطلاقة القرائية.',
        ipa: '/ðə stəˈtɪs.tɪ.kəl əˈnæl.ə.sɪs kənˈdʌk.tɪd θruː/',
        context: 'عرض النتائج الإحصائية الكمية والدلالات المعنوية (p-value).',
        academicRef: 'Pallant, J. (2020). SPSS Survival Manual. McGraw-Hill Education.'
      },
      {
        id: 'rm_6',
        en: 'Notwithstanding the compelling empirical insights, this dissertation acknowledges certain methodological limitations regarding sample homogeneity.',
        nhqra: 'نُوتْوِذْسْتَانْدِينغ ذَا كُومْپِيلِينغ إِمْپِيرِيكَل إِنْسَايْتس، ذِيس دِيسِيرْتِيشن أَكْنُولِيجِز سِيرْتِن مِيثُودُولُوجِيكَل لِيمِيتِيشنز رِيغَارْدِينغ سَامْپـل هُومُوجِينِيتِي',
        ar: 'على الرغم من الرؤى التجريبية البينة، تعترف هذه المذكرة ببعض القيود المنهجية المتعلقة بتجانس العينة.',
        ipa: '/ˌnɒt.wɪðˈstæn.dɪŋ ðə kəmˈpel.ɪŋ ɪmˈpɪr.ɪ.kəl ˈɪn.saɪts/',
        context: 'الإقرار بحدود الدراسة العلمية (Limitations of the Study) بموضوعية أكاديمية.',
        academicRef: 'Creswell, J. W. (2018). Research Design: Qualitative, Quantitative, and Mixed Methods Approaches.'
      }
    ]
  },
  {
    id: 'adv_linguistics_phonetics',
    name: 'اللسانيات وعلم الأصوات الأكاديمي (Linguistics & Phonetics)',
    category: 'العلوم اللغوية',
    icon: '🗣️',
    academicModule: 'General Linguistics & English Phonetics (Licence L1/L2 LMD)',
    academicSource: 'Peter Roach (2009) English Phonetics and Phonology; George Yule (2020) The Study of Language; Noam Chomsky',
    description: 'الفونيتيك، الفونولوجيا، النحو التوليدي، الدلالة، التداولية، والازدواجية اللغوية في السياق الجزائري',
    items: [
      {
        id: 'lp_1',
        en: 'Phonological analysis distinguishes between allophones as phonetic variations and phonemes as contrastive mental representations.',
        nhqra: 'فُونُولُوجِيكَل أَنَالِيسِيس دِيسْتِينغْوِيشِز بِيتْوِين أَالُوفُونز إِز فُونِيتِيك ڤِيرِيِيشنز آند فُونِيمز إِز كُونْتْرَاسْتِيڤ مِينْتَال رِيپـرِيزِينْتِيشنز',
        ar: 'يميز التحليل الفونولوجي بين المتغيرات الصوتية (Allophones) كتحققات نطقية وبين الفونيمات (Phonemes) كوحدات دلالية مميزة في الذهن.',
        ipa: '/ˌfəʊ.nəˈlɒdʒ.ɪ.kəl əˈnæl.ə.sɪs dɪˈstɪŋ.ɡwɪʃ.ɪz/',
        context: 'علم الأصوات الوظيفي (Phonology) ومفهوم الوحدات الصوتية الصامتة والصائتة.',
        academicRef: 'Roach, P. (2009). English Phonetics and Phonology: A practical course (4th ed.). Cambridge University Press.'
      },
      {
        id: 'lp_2',
        en: 'In Generative Grammar, Universal Grammar constitutes the innate cognitive blueprint for natural language acquisition across human species.',
        nhqra: 'إِن جِينِيرَاتِيڤ غـرَامَر، يُونِيڤِيرْسَل غـرَامَر كُونْسْتِيتْيُوتس ذِي إِنِيْت كُوغْنِيتِيڤ بْـلُو پـرِينْت فُور نَاتْشُرَال لَانْغْوِيج أَكـوِيزِيشن',
        ar: 'في النحو التوليدي، يشكل النحو الكلي (Universal Grammar) المخطط المعرفي الفطري لاكتساب اللغات الطبيعية لدى بني البشر.',
        ipa: '/ɪn ˈdʒen.ər.ə.tɪv ˈɡræm.ər ˌjuː.nɪˈvɜː.səl ˈɡræm.ər/',
        context: 'النظرية التوليدية لنعوم تشومسكي (Chomskyan Linguistics) والمكون الفطري (LAD).',
        academicRef: 'Chomsky, N. (1965). Aspects of the Theory of Syntax. MIT Press.'
      },
      {
        id: 'lp_3',
        en: 'Pragmatic competence involves decoding conversational implicatures through adherence to or flouting of Gricean Maxims.',
        nhqra: 'پـرَاغْمَاتِيك كُومْپِيتِنس إِنْڤُولڤـز دِيكُودِينغ كُونڤِيرْسِيشنَال إِمْپـلِيكَاتشُورز ثـرُو أَدْهِيرِنس تُو أُور فـلَاوْتِينغ أُوف غـرَايْسِيَان مَاكْسِيمز',
        ar: 'تتطلب الكفاءة التداولية تفكيك الاستلزام الحواري (Implicature) إما من خلال الالتزام بمبادئ غرايس التخاطبية أو خرقها المتعمد.',
        ipa: '/præɡˈmæt.ɪk ˈkɒm.pɪ.təns ɪnˈvɒlvz dɪˈkəʊ.dɪŋ/',
        context: 'علم التداوليات (Pragmatics): مبدأ التعاون الحواري وقواعد الكم والكيف والملاءمة لغرايس.',
        academicRef: 'Grice, H. P. (1975). Logic and Conversation. Syntax and Semantics, 3, 41-58.'
      },
      {
        id: 'lp_4',
        en: 'Sociolinguistic inquiry into the Algerian linguistic landscape reveals complex code-switching between Algerian Arabic, Tamazight, French, and English.',
        nhqra: 'سُوسِيُولِينغْوِيسْتِيك إِنْكـوَايِرِي إِنْتُو ذِي أَلْجِيرِيَان لِينغْوِيسْتِيك لَانْدْسْكِيب رِيڤِيلز كُومْپـلِيكس كُود-سْوِيتشِينغ بِيتْوِين أَلْجِيرِيَان أَرَابِيك، تَمَازِيغْت، فـرِينتش، آند إِنغْـلِيش',
        ar: 'تكشف البحوث اللسانية الاجتماعية في المشهد اللغوي الجزائري عن تناوب لغوي معقد (Code-switching) بين العربية الجزائرية، الأمازيغية، الفرنسية، والإنجليزية.',
        ipa: '/ˌsəʊ.si.əʊ.lɪŋˈɡwɪs.tɪk ɪnˈkwaɪə.ri/',
        context: 'اللسانيات الاجتماعية والاتصال اللغوي (Language Contact & Diglossia) في الجامعات الجزائرية.',
        academicRef: 'Benrabah, M. (2007). The language planning situation in Algeria. Current Issues in Language Planning, 8(2), 193-252.'
      },
      {
        id: 'lp_5',
        en: 'Morphemic segmentation illustrates how bound derivational affixes alter the grammatical category and semantic nuance of lexical bases.',
        nhqra: 'مُورْفِيمِيك سِيغْمِينْتِيشن إِلَسْتْرِيتس هَاوْ بَاوْنْد دِيرِيڤِيشَنَال أَفِيكْسِيز أُولْتَر ذَا غـرَامَاتِيكَل كَاتِيغُورِي آند سِيمَانْتِيك نْيُووَانْس',
        ar: 'يوضح التقطيع الصرفي كيف تعمل السوابق واللواحق الاشتقاقية المقيدة على تغيير الصنف النحوي والظلال الدلالية للجذور المعجمية.',
        ipa: '/mɔːˈfiː.mɪk ˌseɡ.mənˈteɪ.ʃən/',
        context: 'علم الصرف (Morphology): التمييز بين الاشتقاق (Derivation) والتصريف (Inflection).',
        academicRef: 'Yule, G. (2020). The Study of Language (7th ed.). Cambridge University Press.'
      }
    ]
  },
  {
    id: 'adv_thesis_defense',
    name: 'مناقشة مذكرة الماستر والمؤتمرات الأكاديمية (Thesis Defense Viva)',
    category: 'التخرج والمناقشة',
    icon: '🏛️',
    academicModule: 'Oral Presentation & Thesis Viva Voce (Master 2 & Doctorate)',
    academicSource: 'MESRS Algerian University Doctoral Guidelines; Alley (2013) The Craft of Scientific Presentations',
    description: 'الخطاب الأكاديمي الرسمي أمام لجنة التحكيم، تبرير الإطار النظري، والرد الدبلوماسي على ملاحظات الأساتذة المحكمين',
    items: [
      {
        id: 'td_1',
        en: 'Distinguished members of the jury, honorable supervisor, and esteemed audience, I am deeply privileged to present my Master thesis today.',
        nhqra: 'دِيسْتِينغْوِيشْد مِيمْبَرْز أُوف ذَا جُورِي، أُونُورَابْل سُوڤِيرڤَايزَر، آند إِسْتِيمْد أُودِيَنس، آي آم دِيپـلِي پـرِيڤِيلِيجْد تُو پـرِيزِينْت مَاي مَاسْتَر ثِيسِيس تُودَي',
        ar: 'أعضاء لجنة التحكيم الأفاضل، أستاذي المشرف المحترم، الحضور الكريم، يشرفني جداً أن أقف أمامكم اليوم لعرض مذكرة الماستر.',
        ipa: '/dɪˈstɪŋ.ɡwɪʃt ˈmem.bərz əv ðə ˈdʒʊə.ri/',
        context: 'الافتتاحية الرسمية والبروتوكولية لمناقشة المذكرة أمام أعضاء اللجنة (Soutenance de Mémoire).',
        academicRef: 'Guide de Rédaction et de Soutenance de Mémoire de Master - Université d\'Alger 2 & Constantine 1'
      },
      {
        id: 'td_2',
        en: 'The theoretical framework underpinning this investigation is grounded in Vygotskian sociocultural theory and the Zone of Proximal Development.',
        nhqra: 'ذَا ثِيرِيتِيكَل فـرِيمْوُورك أَنْدَرْپِينِينغ ذِيس إِنْڤِسْتِيغِيشن إِز غـرَاوْنْدِد إِن ڤَايْغُوتْسْكِيَان سُوسِيُوكَالْتْشُرَال ثِيرِي آند ذَا زُون أُوف پـرُوكْسِيمَال دِيڤِيلُوپْمِنْت',
        ar: 'يستند الإطار النظري الذي ترتكز عليه هذه الدراسة إلى النظرية السوسيو-ثقافية لفيغوتسكي ومنطقة النمو القريب (ZPD).',
        ipa: '/ðə ˌθɪəˈret.ɪ.kəl ˈfreɪm.wɜːk ˌʌn.dəˈpɪn.ɪŋ ðɪs/',
        context: 'تبرير اختيار الإطار المفاهيمي والنظري (Theoretical Framework) أمام الممتحنين.',
        academicRef: 'Vygotsky, L. S. (1978). Mind in Society: The development of higher psychological processes.'
      },
      {
        id: 'td_3',
        en: 'I wholeheartedly concur with the examiner remark regarding the sample size; this indeed represents an avenue for subsequent doctoral inquiry.',
        nhqra: 'آي هُولْهَارْتِدْلِي كُونْكَار وِذ ذِي إِغْزَامِينَر رِيمَارك رِيغَارْدِينغ ذَا سَامْپـل سَايز؛ ذِيس إِنْدِيد رِيپـرِيزِينْتس إِن أَڤِينْيُو فُور سَابْسِيكـوِينْت دُوكْتُورَال إِنْكـوَايِرِي',
        ar: 'أتفق تماماً مع ملاحظة الأستاذ الممتحن الدقيقة بشأن حجم العينة؛ وهي في الواقع تمثل مساراً واعداً للتوسع في أطروحة الدكتوراه.',
        ipa: '/aɪ ˌhəʊlˈhɑː.tɪd.li kənˈkɜːr wɪð ðɪ ɪɡˈzæm.ɪ.nərz/',
        context: 'أسلوب أكاديمي دبلوماسي وراقٍ في تقبل ملاحظات ونقد أعضاء لجنة المناقشة.',
        academicRef: 'Murray, R. (2011). How to Survive Your Viva. Open University Press.'
      },
      {
        id: 'td_4',
        en: 'The pedagogical implications of these outcomes advocate for integrating explicit pragmatic instruction into Algerian university syllabi.',
        nhqra: 'ذَا پِيدَاغُوجِيكَل إِمْپـلِيكِيشنز أُوف ذِيز آوْتْكَامز أَدْڤُوكِيت فُور إِنْتِيغـرِيتِينغ إِكْسْپـلِيسِيت پـرَاغْمَاتِيك إِنْسْتْرَاكْشن إِنْتُو أَلْجِيرِيَان يُونِيڤِيرْسِيتِي سِيلَابَاي',
        ar: 'تدعو الآثار البيداغوجية المستخلصة من هذه النتائج إلى دمج التعليم التداولي الصريح ضمن المقررات الدراسية في الجامعات الجزائرية.',
        ipa: '/ðə ˌped.əˈɡɒdʒ.ɪ.kəl ˌɪm.plɪˈkeɪ.ʃənz/',
        context: 'التوصيات البيداغوجية والتعليمية (Pedagogical Recommendations) في ختام المناقشة.',
        academicRef: 'Canevas National de Formation Master - Didactique de l\'Anglais Langue Étrangère (MESRS Algeria)'
      },
      {
        id: 'td_5',
        en: 'In closing, I express my utmost gratitude to my supervisor for his invaluable mentorship, and I welcome any pertinent questions.',
        nhqra: 'إِن كـلُوزِينغ، آي إِكْسْپـرِس مَاي أَتْمُوسْت غـرَاتِيتْيُود تُو مَاي سُوڤِيرڤَايزَر فُور هِيز إِنڤَالْيُووَبْل مِينْتُورْشِيب، آند آي وِيلْكَم إِنِي پِيرْتِينِنت كـوِسْتْشُونز',
        ar: 'وفي الختام، أتوجه بعظيم الامتنان لأستاذي المشرف على توجيهه الثمين والمستمر، ويسعدني تلقي أي استفسارات أو أسئلة من حضراتكم.',
        ipa: '/ɪn ˈkləʊ.zɪŋ aɪ ɪkˈspres maɪ ˈʌt.məʊst ˈɡræt.ɪ.tjuːd/',
        context: 'كلمة الختام وتسليم الكلمة للجنة التحكيم (Floor open for Q&A).',
        academicRef: 'Alley, M. (2013). The Craft of Scientific Presentations. Springer.'
      }
    ]
  },
  {
    id: 'adv_critical_literary',
    name: 'النقد الأدبي والدراسات ما بعد الاستعمارية (Critical Theory & Literature)',
    category: 'الأدب والفكر النقدي',
    icon: '📖',
    academicModule: 'Literary Theory & Postcolonial Studies (Licence L3 & Master 1)',
    academicSource: 'Edward Said (1978) Orientalism; Frantz Fanon (1961) The Wretched of the Earth; Barry (2017) Beginning Theory',
    description: 'التحليل السردي، دراسات ما بعد الاستعمار ونقد الخطاب الاستعماري، وفكر إدوارد سعيد وفرانز فانون في الأدب الأنجلوفوني',
    items: [
      {
        id: 'cl_1',
        en: 'Edward Said groundbreaking paradigm of Orientalism deconstructs how Western canonical texts constructed an essentialized, exoticized Orient.',
        nhqra: 'إِدْوَارْد سَعِيد غـرَاوْنْد بْـرِيكِينغ پَارَادَايْم أُوف أُورِيِينْتَالِيزم دِيكُونْسْتْرَاكْتس هَاوْ وِسْتِيرن كَانُونِيكَل تِيكْسْتس كُونْسْتْرَاكْتِد إِن إِسِينْشَلَايْزد، إِغْزُوتِيسَايْزد أُورِيِينت',
        ar: 'يقوم نموذج "الاستشراق" التأسيسي لإدوارد سعيد بتفكيك الكيفية التي صاغت بها النصوص الغربية الكلاسيكية صورة نمطية وغرائبية للشرق.',
        ipa: '/ˈed.wəd saɪˈiːd ˈɡraʊndˌbreɪ.kɪŋ ˈpær.ə.daɪm/',
        context: 'نظرية ما بعد الاستعمار (Postcolonial Theory) وتفكيك تمثيلات الآخر في الأدب العالمي.',
        academicRef: 'Said, E. W. (1978). Orientalism. Pantheon Books.'
      },
      {
        id: 'cl_2',
        en: 'Fanonian psychoanalytic critique delineates the psychological trauma and alienation inflicted by colonial subjugation upon the colonized psyche.',
        nhqra: 'فَانُونْيَان سَايْكُو أَنَالِيتِيك كـرِيتِيك دِلِينِيِيْتس ذَا سَايْكُولُوجِيكَل تـرَاوْمَا آند إِلْيَنِيشن إِنْفـلِيكْتِد بَاي كُولُونْيَال سَابْجُوغِيشن',
        ar: 'يرسم النقد النفسي التحليلي لفرانز فانون بدقة معالم الصدمة النفسية والاغتراب الذي فرضه الاستعمار على وعي ونفسية الشعوب المستعمرة.',
        ipa: '/fəˈnəʊ.ni.ən ˌsaɪ.kəʊˌæn.əlˈɪt.ɪk krɪˈtiːk/',
        context: 'فكر فرانز فانون ودراسات التحرر الوطني والثقافي في الجامعة الجزائرية.',
        academicRef: 'Fanon, F. (1961). The Wretched of the Earth (Les Damnés de la Terre). Présence Africaine.'
      },
      {
        id: 'cl_3',
        en: 'The narrative employs stream of consciousness to portray the profound existential disillusionment of the protagonist.',
        nhqra: 'ذَا نَارَاتِيڤ إِمْپـلُويز سْتـرِيم أُوف كُونْشَسْنِس تُو پُورْتـرِي ذَا پـرُوفَاوْنْد إِغْزِيسْتِينْشَل دِيسإِلْيُوجَنْمِنْت أُوف ذَا پـرُوتَاغُونِيست',
        ar: 'يوظف السرد تقنية تيار الوعي لتجسيد الخيبة الوجودية العميقة التي تعتري الشخصية الرئيسية.',
        ipa: '/ðə ˈnær.ə.tɪv ɪmˈplɔɪz striːm əv ˈkɒn.ʃəs.nəs/',
        context: 'التقنيات السردية في الرواية الحداثية (Modernist Novel Techniques).',
        academicRef: 'Barry, P. (2017). Beginning Theory: An introduction to literary and cultural theory (4th ed.).'
      },
      {
        id: 'cl_4',
        en: 'Subverting the master narrative through contrapuntal reading allows marginalized voices to reclaim their suppressed historical agency.',
        nhqra: 'سَابْڤِيرْتِينغ ذَا مَاسْتَر نَارَاتِيڤ ثـرُو كُونْتْرَاپُويْنْتَال رِيدِينغ أَلَاوْز مَارْجِينَالَايْزد ڤُويْسِيز تُو رِيكـلِيم ذِير سَاپـرِسْد هِيسْتُورِيكَل إِيجِينسِي',
        ar: 'إن تقويض السردية المهيمنة عبر "القراءة الطباقية" يفسح المجال للأصوات المهمشة لاستعادة فاعليتها التاريخية المصادرة.',
        ipa: '/səbˈvɜː.tɪŋ ðə ˈmɑː.stər ˈnær.ə.tɪv/',
        context: 'القراءة الطباقية (Contrapuntal Reading) لإعادة قراءة الأدب الاستعماري بعيون التحرر.',
        academicRef: 'Said, E. W. (1993). Culture and Imperialism. Chatto & Windus.'
      }
    ]
  },
  {
    id: 'adv_didactics_tefl',
    name: 'ديداكتيك وتعليمية الإنجليزية بالجزائر (Didactics & TEFL / ESP)',
    category: 'التربية والتعليمية',
    icon: '👨‍🏫',
    academicModule: 'TEFL, Didactics & ESP (Licence L3 & Master Didactique)',
    academicSource: 'Algerian Ministry of National Education Curricula; Richards & Rodgers (2014) Approaches and Methods in Language Teaching',
    description: 'المقاربة بالكفاءات (CBA)، التقويم التكويني والتحصيلي، وتصميم مناهج اللغة الإنجليزية لأغراض خاصة (ESP)',
    items: [
      {
        id: 'dt_1',
        en: 'The Competency-Based Approach shifts the pedagogical paradigm from rote memorization to active, problem-solving task execution.',
        nhqra: 'ذَا كُومْپِيتِنسِي-بِيـسْد أَاپـرُوتش شِيفْتس ذَا پِيدَاغُوجِيكَل پَارَادَايْم فـرُوم رُوت مِيمُورَايْزِيشن تُو أَاكْتِيڤ پـرُوبْـلِم-سُولڤِينغ تَاسْك إِكْسِيكْيُوشن',
        ar: 'تنقل المقاربة بالكفاءات المعمول بها في الجزائر النموذج البيداغوجي من التلقين والحفظ الآلي إلى حل المشكلات وإنجاز المهام الإدماجية النشطة.',
        ipa: '/ðə ˈkɒm.pɪ.tən.si beɪst əˈprəʊtʃ ʃɪfts/',
        context: 'المقاربة بالكفاءات المعتمدة في مناهج التعليم المتوسط والثانوي في الجزائر.',
        academicRef: 'Document d\'Accompagnement du Programme d\'Anglais - Ministère de l\'Éducation Nationale Algérie'
      },
      {
        id: 'dt_2',
        en: 'Formative assessment serves as an instructional diagnostic instrument, whereas summative assessment measures cumulative attainment at term end.',
        nhqra: 'فُورْمَاتِيڤ أَاكْسِيسْمِنْت سِيرڤـز إِز إِن إِنْسْتْرَاكْشَنَال دَايَاغْنُوسْتِيك إِنْسْتْرُومِنت، وِيرْآز سَامَاتِيڤ أَاكْسِيسْمِنْت مِيجَرْز كْيُومْيُولَاتِيڤ أَتِينْمِنت',
        ar: 'يعمل التقويم التكويني كأداة تشخيصية أثناء التعلم، بينما يقيس التقويم التحصيلي المكتسبات التراكمية في نهاية الفصل الدراسي.',
        ipa: '/ˈfɔː.mə.tɪv əˈses.mənt sɜːvz æz/',
        context: 'أدوات القياس والتقويم في ديداكتيك اللغات الأجنبية (Language Testing & Assessment).',
        academicRef: 'Brown, H. D., & Abeywickrama, P. (2010). Language Assessment: Principles and classroom practices.'
      },
      {
        id: 'dt_3',
        en: 'English for Specific Purposes course design at scientific universities like USTHB necessitates rigorous target situation needs analysis.',
        nhqra: 'إِنغْـلِيش فُور سْپِيسِيفِيك پِيرپُوسِيز كُورس دِيزَايْن أَت سَايِينْتِيفِيك يُونِيڤِيرْسِيتِيز لَايْك يُوسْتْهَاب نِيسِيسِيتِيْتس رِيغُورَس نِيدز أَنَالِيسِيس',
        ar: 'يتطلب تصميم مقررات الإنجليزية لأغراض نوعية (ESP) بالجامعات العلمية كجامعة هواري بومدين تحليلاً دقيقاً للاحتياجات الأكاديمية والمهنية للطلبة.',
        ipa: '/ˈɪŋ.ɡlɪʃ fɔː spəˈsɪf.ɪk ˈpɜː.pə.sɪz/',
        context: 'تعليم الإنجليزية التقنية والطبية في الجامعات والمعاهد التكنولوجية الجزائرية.',
        academicRef: 'Hutchinson, T., & Waters, A. (1987). English for Specific Purposes: A learning-centred approach. Cambridge University Press.'
      },
      {
        id: 'dt_4',
        en: 'Scaffolding complex linguistic tasks prevents affective filter blockage and fosters intrinsic student motivation in the language classroom.',
        nhqra: 'سْكَافُولْدِينغ كُومْپـلِيكس لِينغْوِيسْتِيك تَاسْكس پـرِيڤِينْتس أَاكْفِيكْتِيڤ فِيلْتَر بْـلُوكِيج آند فُوسْتَرْز إِنْتْرِينْسِيك سْتْيُودِنت مُوتِيڤِيشن',
        ar: 'إن تقديم الدعم البيداغوجي التدريجي (Scaffolding) يمنع حاجز القلق النفسي (Affective Filter) ويعزز الدافعية الذاتية للمتعلم.',
        ipa: '/ˈskæf.əl.dɪŋ kəmˈpleks lɪŋˈɡwɪs.tɪk tɑːsks/',
        context: 'نظرية كراشن في اكتساب اللغة الثانية (Krashen\'s Affective Filter Hypothesis).',
        academicRef: 'Krashen, S. (1982). Principles and Practice in Second Language Acquisition. Pergamon Press.'
      }
    ]
  },
  {
    id: 'adv_translation_studies',
    name: 'الترجمة الأكاديمية والتحليل التقابلي (Translation Studies)',
    category: 'الترجمة والمصطلحات',
    icon: '🔄',
    academicModule: 'Translation & Contrastive Analysis (Licence & Master Traduction)',
    academicSource: 'Vinay & Darbelnet (1995) Comparative Stylistics; Mona Baker (2018) In Other Words; Peter Newmark',
    description: 'تقنيات الترجمة السبعة، معالجة التكافؤ الاصطلاحي، وتحليل التداخل اللغوي السلبي بين العربية، الفرنسية والإنجليزية',
    items: [
      {
        id: 'tr_1',
        en: 'Vinay and Darbelnet oblique translation taxonomy includes transposition, modulation, equivalence, and cultural adaptation.',
        nhqra: 'ڤِينِي آند دَاربِيلْنِيه أُوبـلِيك تْرَانْسْلِيشن تَاكْسُونُومِي إِنْكـلُودز تْرَانْسْپُوزِيشن، مُودْيُولِيشن، إِكـوِيڤَالَنس، آند كَالْتْشُرَال أَدَاپْتِيشن',
        ar: 'يشمل تصنيف فيني وداربلنيه للترجمة غير المباشرة: الإبدال النحوي (Transposition)، والتطويع الدلالي (Modulation)، والتكافؤ، والتكييف الثقافي.',
        ipa: '/ˈvɪn.eɪ ənd ˌdɑː.bəlˈneɪ əˈbliːk trænsˈleɪ.ʃən/',
        context: 'نظريات الترجمة الكلاسيكية والتقنيات المقارنة بين اللغات في المعاهد والجامعات الجزائرية.',
        academicRef: 'Vinay, J. P., & Darbelnet, J. (1995). Comparative Stylistics of French and English: A methodology for translation. John Benjamins.'
      },
      {
        id: 'tr_2',
        en: 'Translators must remain cognizant of false friends and negative syntactic transfer originating from French into academic English prose.',
        nhqra: 'تْرَانْسْلِيْتَرْز مَاسْت رِيمِين كُوغْنِيزَانْت أُوف فُولْس فـرِينْدز آند نِيغَاتِيڤ سِينْتَاكْتِيك تْرَانْسْفِير أُورِيجِينِيْتِينغ فـرُوم فـرِينتش إِنْتُو إِينغْـلِيش',
        ar: 'يجب على المترجمين والباحثين الحذر من "الأصدقاء المزيفين" (Faux amis) والتداخل التركيبي السلبي المنقول من الفرنسية إلى الإنجليزية.',
        ipa: '/trænzˈleɪ.tərz mʌst rɪˈmeɪn ˈkɒɡ.nɪ.zənt əv fɔːls frendz/',
        context: 'إشكالية التداخل اللغوي الثلاثي (Arabic-French-English interference) في الجامعات المغاربية.',
        academicRef: 'Baker, M. (2018). In Other Words: A coursebook on translation (3rd ed.). Routledge.'
      },
      {
        id: 'tr_3',
        en: 'Translating institutional and legal terminology demands formal equivalence to preserve statutory rigor and juristic validity.',
        nhqra: 'تْرَانْسْلِيْتِينغ إِنْسْتِيتْيُوشَنَال آند لِيغَال تِيرْمِينُولُوجِي دِيمَانْدز فُورْمَال إِكـوِيڤَالَنس تُو پـرِيزِيرف سْتَاتْيُوتُورِي رِيغُور',
        ar: 'تقتضي ترجمة المصطلحات المؤسساتية والقانونية الالتزام بالتكافؤ الشكلي الدقيق للحفاظ على الحجية التشريعية الصارمة.',
        ipa: '/trænzˈleɪ.tɪŋ ˌɪn.stɪˈtjuː.ʃən.əl ənd ˈliː.ɡəl/',
        context: 'ترجمة الوثائق الرسمية والتشريعية في الجزائر (مجلس الأمة، المجلات القضائية، والوزارات).',
        academicRef: 'Newmark, P. (1988). A Textbook of Translation. Prentice Hall.'
      }
    ]
  },
  {
    id: 'adv_academic_debate',
    name: 'المناظرة الأكاديمية وصياغة التحفظ العلمي (Academic Debate & Hedging)',
    category: 'البلاغة والجدل الأكاديمي',
    icon: '⚖️',
    academicModule: 'Critical Thinking & Academic Discourse (Master & Doctorate)',
    academicSource: 'Hyland (1998) Hedging in Scientific Research Articles; Walton (2008) Informal Logic',
    description: 'أساليب التحفظ العلمي (Hedging)، تفكيك المغالطات المنطقية، وبناء الحجج الأكاديمية الرصينة في الملتقيات الدولية',
    items: [
      {
        id: 'ad_1',
        en: 'The empirical observations lend tentative credence to the hypothesis, although definitive conclusions warrant longitudinal corroboration.',
        nhqra: 'ذِي إِمْپِيرِيكَل أُوبْزِرڤِيشنز لِينْد تِينْتَاتِيڤ كـرِيدِنس تُو ذَا هَايپُوثِيسِيس، أُولْذُو دِيفِينِيتِيڤ كُونكـلُوجَنز وُورَانْت لُونغِيتْيُودِينَال كُورُوبُورِيشن',
        ar: 'تمنح الملاحظات الميدانية مصداقية مبدئية للفرضية، مع أن استخلاص استنتاجات قاطعة يقتضي توثيقاً عبر دراسة تتبعية طولية.',
        ipa: '/ði ɪmˈpɪr.ɪ.kəl ˌɒb.zəˈveɪ.ʃənz lend ˈten.tə.tɪv ˈkriː.dəns/',
        context: 'استخدام أسلوب التحفظ العلمي (Hedging) لتفادي التعميم المطلق في المقالات العلمية المحكمة.',
        academicRef: 'Hyland, K. (1998). Hedging in Scientific Research Articles. John Benjamins.'
      },
      {
        id: 'ad_2',
        en: 'Conflating correlation with causation constitutes a fundamental logical fallacy that undermines the validity of the inference.',
        nhqra: 'كُونْفـلِيتِينغ كُورِلِيشن وِذ كُوزِيشن كُونْسْتِيتْيُوتس إِ فَانْدَامِينْتَال لُوجِيكَل فَالَاسِي ذَات أَنْدَرْمَايْنز ذَا ڤَالِيدِيتِي أُوف ذِي إِنْفِيرِنس',
        ar: 'إن الخلط بين التلازم والعلية يشكل مغالطة منطقية جوهرية تقوض صحة الاستدلال العلمي.',
        ipa: '/kənˈfleɪ.tɪŋ ˌkɒr.əˈleɪ.ʃən wɪð kɔːˈzeɪ.ʃən/',
        context: 'التفكير النقدي وتفنيد المغالطات المنطقية (Logical Fallacies) في الندوات والمناظرات.',
        academicRef: 'Walton, D. (2008). Informal Logic: A pragmatic approach. Cambridge University Press.'
      },
      {
        id: 'ad_3',
        en: 'While I acknowledge the cogency of that paradigm, its explanatory power remains constrained when applied to peripheral sociolinguistic contexts.',
        nhqra: 'وَايْل آي أَكْنُولِيج ذَا كُوجِينسِي أُوف ذَات پَارَادَايْم، إِتس إِكْسْپـلَانَاتُورِي پَاوَر رِيمِينز كُونْسْتْرِينْد وِين أَاپـلَايْد تُو پِيرِيفِيرَال كُونْتِيكْستس',
        ar: 'في حين أقر بوجاهة وتماسك ذلك النموذج، فإن قدرته التفسيرية تظل محدودة عند تطبيقه على السياقات اللغوية الاجتماعية الطرفية.',
        ipa: '/waɪl aɪ əkˈnɒl.ɪdʒ ðə ˈkəʊ.dʒən.si əv ðæt ˈpær.ə.daɪm/',
        context: 'الاعتراض العلمي المهذب والمؤسس نظرياً في المجلات المحكمة والمؤتمرات.',
        academicRef: 'Swales, J. M., & Feak, C. B. (2012). Academic Writing for Graduate Students (3rd ed.).'
      }
    ]
  }
];

/**
 * Isolated Legacy University Lessons (L2/L3/M1/M2 & General Unscoped University Content)
 * Marked with { legacy: true, visible: false, excludedFromL1S1: true }
 */
export const legacyAdvancedUniversityLessons: Lesson[] =
  rawLegacyAdvancedUniversityLessons.map(markLessonAsLegacy);

/**
 * Active University Lessons strictly guarded by L1_S1_SCOPE ("L1-ENG-S1").
 * Evaluates to [] until S1_ledger_FIXED.json cards are loaded in the next phase.
 */
export const advancedLessons: Lesson[] = filterL1S1Lessons(legacyAdvancedUniversityLessons);

