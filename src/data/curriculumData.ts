import { UniversityInstitute, Lesson } from '../types';
import {
  L1_S1_SCOPE,
  LEGACY_PROTECTION_METADATA,
  filterL1S1Lessons,
  markLessonAsLegacy
} from '../utils/l1s1ScopeGuard';

export const AFLOU_UNIVERSITY_NAME_AR = 'المركز الجامعي شريف بوشوشة — أفلو';
export const AFLOU_UNIVERSITY_NAME_EN = 'University Centre Cherif Bouchoucha – Aflou';
export const AFLOU_WEBSITE_URL = 'https://www.cu-aflou.edu.dz';

export const universityInstitutes: UniversityInstitute[] = [
  {
    id: 'lit_lang',
    nameAr: 'معهد الآداب واللغات — قسم اللغة الإنجليزية (L1 — S1)',
    nameEn: 'Institute of Literature & Languages — English Licence (L1 — S1)',
    icon: '📘',
    specializations: [
      {
        id: 'english_dept',
        nameAr: 'ليسانس لغة إنجليزية — السنة الأولى السداسي الأول (L1-ENG-S1)',
        nameEn: 'English Licence — L1 — S1',
        instituteId: 'lit_lang',
        isEnglishDept: true,
        recommendedEsp: 'English Licence → L1 → S1 (L1-ENG-S1)'
      }
    ]
  }
];

export const legacyUniversityInstitutes = [
  {
    id: 'law_politics',
    nameAr: 'معهد الحقوق والعلوم السياسية',
    nameEn: 'Institute of Law and Political Science',
    icon: '📗',
    ...LEGACY_PROTECTION_METADATA,
    specializations: [
      {
        id: 'public_law',
        nameAr: 'القانون العام / القانون الدولي العام',
        nameEn: 'Public Law / Public International Law',
        instituteId: 'law_politics',
        recommendedEsp: 'Legal English & International Treaties',
        ...LEGACY_PROTECTION_METADATA
      },
      {
        id: 'private_law',
        nameAr: 'القانون الخاص / القانون الجنائي والعلوم الجنائية',
        nameEn: 'Private Law / Criminal Law & Forensic Sciences',
        instituteId: 'law_politics',
        recommendedEsp: 'Legal Terminology & Contract Law',
        ...LEGACY_PROTECTION_METADATA
      }
    ]
  },
  {
    id: 'econ_mgmt',
    nameAr: 'معهد العلوم الاقتصادية والتجارية وعلوم التسيير',
    nameEn: 'Institute of Economic, Commercial and Management Sciences',
    icon: '📙',
    ...LEGACY_PROTECTION_METADATA,
    specializations: [
      {
        id: 'monetary_banking',
        nameAr: 'اقتصاد نقدي وبنكي',
        nameEn: 'Monetary and Banking Economics',
        instituteId: 'econ_mgmt',
        recommendedEsp: 'Banking & Financial English',
        ...LEGACY_PROTECTION_METADATA
      }
    ]
  },
  {
    id: 'human_social',
    nameAr: 'معهد العلوم الإنسانية والاجتماعية',
    nameEn: 'Institute of Human and Social Sciences',
    icon: '📕',
    ...LEGACY_PROTECTION_METADATA,
    specializations: []
  },
  {
    id: 'sciences',
    nameAr: 'معهد العلوم',
    nameEn: 'Institute of Sciences',
    icon: '💻',
    ...LEGACY_PROTECTION_METADATA,
    specializations: [
      {
        id: 'computer_science',
        nameAr: 'إعلام آلي (أنظمة معلوماتية / ذكاء اصطناعي)',
        nameEn: 'Computer Science (Information Systems / AI)',
        instituteId: 'sciences',
        recommendedEsp: 'Technical English & AI Vocabulary',
        ...LEGACY_PROTECTION_METADATA
      }
    ]
  }
];

export const secondaryStreamsList = [
  {
    group: 'scientific',
    groupNameAr: '🧪 الشعبة العلمية (Scientific Stream)',
    streams: [
      { id: 'exp_sciences', nameAr: 'علوم تجريبية', nameEn: 'Experimental Sciences' },
      { id: 'math', nameAr: 'رياضيات', nameEn: 'Mathematics' },
      { id: 'tech_math', nameAr: 'تقني رياضي (هندسة ميكانيكية، كهربائية، مدنية، طرائق)', nameEn: 'Technical Mathematics' }
    ]
  },
  {
    group: 'literary',
    groupNameAr: '📖 الشعبة الأدبية واللغات (Literary and Languages Stream)',
    streams: [
      { id: 'arts_philosophy', nameAr: 'آداب وفلسفة', nameEn: 'Arts and Philosophy' },
      { id: 'foreign_languages', nameAr: 'لغات أجنبية (إنجليزية، فرنسية، إسبانية/ألمانية/إيطالية)', nameEn: 'Foreign Languages' }
    ]
  }
];

// Official 9 Modules of English Licence -> L1 -> S1 (L1-ENG-S1) — Strictly limited to the 9 Ledger codes
export const englishDeptOfficialModules = {
  L1: [
    { code: 'GR', name: 'GR', ar: 'قواعد اللغة', placeholder: true, ...L1_S1_SCOPE },
    { code: 'OE', name: 'OE', ar: 'التعبير الشفوي', placeholder: true, ...L1_S1_SCOPE },
    { code: 'WE', name: 'WE', ar: 'التعبير الكتابي', placeholder: true, ...L1_S1_SCOPE },
    { code: 'LP', name: 'LP', ar: 'اللسانيات', placeholder: true, ...L1_S1_SCOPE },
    { code: 'RD', name: 'RD', ar: 'القراءة', placeholder: true, ...L1_S1_SCOPE },
    { code: 'CIV', name: 'CIV', ar: 'الحضارات', placeholder: true, ...L1_S1_SCOPE },
    { code: 'LIT', name: 'LIT', ar: 'الأدب', placeholder: true, ...L1_S1_SCOPE },
    { code: 'SS', name: 'SS', ar: 'مهارات الدراسة', placeholder: true, ...L1_S1_SCOPE },
    { code: 'ICT', name: 'ICT', ar: 'تكنولوجيا المعلومات', placeholder: true, ...L1_S1_SCOPE }
  ],
  L2: [] as { code?: string; name: string; ar: string; placeholder?: boolean }[],
  L3: [] as { code?: string; name: string; ar: string; placeholder?: boolean }[],
  Master: [] as { code?: string; name: string; ar: string; placeholder?: boolean }[]
};

export const legacyEnglishDeptModules = {
  ...LEGACY_PROTECTION_METADATA,
  L2: [
    { name: 'Translation', ar: 'تقنيات الترجمة والتعريب', ...LEGACY_PROTECTION_METADATA },
    { name: 'Anglophone Cultures', ar: 'ثقافات وحضارات الشعوب الناطقة بالإنجليزية', ...LEGACY_PROTECTION_METADATA },
    { name: 'Reading', ar: 'القراءة التحليلية والنقدية', ...LEGACY_PROTECTION_METADATA },
    { name: 'ICT', ar: 'المعلوماتية التطبيقية في تدريس اللغة', ...LEGACY_PROTECTION_METADATA },
    { name: 'Study Skills', ar: 'مهارات التوثيق والبحث', ...LEGACY_PROTECTION_METADATA },
    { name: 'Italian (Supportive Language)', ar: 'اللغة الإيطالية كلغة دعم تكميلية', ...LEGACY_PROTECTION_METADATA },
    { name: 'Written Expression', ar: 'التعبير الكتابي المنهجي', ...LEGACY_PROTECTION_METADATA },
    { name: 'Grammar', ar: 'الصرف والتركيب النحوي', ...LEGACY_PROTECTION_METADATA }
  ],
  L3: [
    { name: 'L3 Littérature (Literature)', ar: 'فرع الأدب الإنجليزي والنقد والنصوص', ...LEGACY_PROTECTION_METADATA },
    { name: 'L3 Linguistics & Language Teaching', ar: 'فرع اللسانيات وديداكتيك تعليم اللغات', ...LEGACY_PROTECTION_METADATA },
    { name: 'Writing & Research Paper', ar: 'الكتابة الأكاديمية وصياغة الورقة البحثية', ...LEGACY_PROTECTION_METADATA },
    { name: 'Sociolinguistics', ar: 'علم الاجتماع اللغوي والتنوع الثقافي', ...LEGACY_PROTECTION_METADATA },
    { name: 'English for Specific Purposes (ESP)', ar: 'الإنجليزية لأغراض خاصة وأكاديمية', ...LEGACY_PROTECTION_METADATA },
    { name: 'Study of Literary & Civilization Texts', ar: 'دراسة النصوص الأدبية والحضارية', ...LEGACY_PROTECTION_METADATA },
    { name: 'Research Methodology', ar: 'منهجية إعداد مذكرة التخرج', ...LEGACY_PROTECTION_METADATA },
    { name: 'Oral Comprehension and Production', ar: 'الفهم والإنتاج الشفوي', ...LEGACY_PROTECTION_METADATA }
  ],
  Master: [
    { name: 'Academic English & Thesis Writing', ar: 'الإنجليزية الأكاديمية وصياغة مذكرة الماستر', ...LEGACY_PROTECTION_METADATA },
    { name: 'Advanced Translation & Terminology', ar: 'الترجمة المتقدمة والمصطلحية المتخصصة', ...LEGACY_PROTECTION_METADATA },
    { name: 'Research Methodology in English', ar: 'منهجية البحث العلمي والنشر في المجلات المحكمة', ...LEGACY_PROTECTION_METADATA },
    { name: 'Conference Presentations & Oral Defense', ar: 'العروض في المؤتمرات والدفاع الشفوي', ...LEGACY_PROTECTION_METADATA }
  ]
};

// Isolated Legacy Specialized ESP modules (CS, Banking, Law)
const rawLegacySpecializedLessons: Record<string, Lesson[]> = {
  computer_science: [
    {
      id: 'esp_cs_ai',
      name: 'Technical English: AI, Algorithms & Data Structures',
      category: 'الإنجليزية التقنية والذكاء الاصطناعي',
      icon: '🤖',
      academicModule: 'English for Computer Science & Artificial Intelligence (CU-Aflou)',
      academicSource: 'Russell & Norvig (2020) Artificial Intelligence: A Modern Approach; IEEE Computer Society',
      description: 'مصطلحات الخوارزميات، البرمجة، والتعلم الآلي باللغة الإنجليزية المتخصصة',
      ...LEGACY_PROTECTION_METADATA,
      items: [
        {
          id: 'cs_1',
          en: 'Supervised learning algorithms optimize model parameters by minimizing the loss function on labeled training datasets.',
          nhqra: 'سُوبَرْڤَايْزد لِيرْنِينغ أَلْغُورِيذِمز أُوپْتِيمَايز مُودِل پَارَامِيتَرْز بَاي مِينِيمَايزِينغ ذَا لُوس فَانْكْشن',
          ar: 'تعمل خوارزميات التعلم الخاضع للإشراف على تحسين معلمات النموذج من خلال تقليل دالة الخسارة على بيانات التدريب المصنفة.',
          ipa: '/ˈsuː.pə.vaɪzd ˈlɜː.nɪŋ ˈæl.ɡə.rɪ.ðəm/'
        },
        {
          id: 'cs_2',
          en: 'Object-oriented programming enforces encapsulation, polymorphism, and inheritance across class hierarchies.',
          nhqra: 'أُوبْجِيكْت-أُورِيِينْتِد پـرُوغرَامِينغ إِنْفُورْسِيز إِنْكَاپْسِيُولِيشن، پُولِيمُورْفِيزم، آند إِنْهِيرِيتَانس',
          ar: 'تفرض البرمجة كائنية التوجه مفاهيم الكبسلة، وتعدد الأشكال، والوراثة عبر تسلسل الأصناف البرمجية.',
          ipa: '/ˈɒb.dʒɪkt ˈɔː.ri.en.tɪd ˈprəʊ.ɡræm.ɪŋ/'
        },
        {
          id: 'cs_3',
          en: 'Relational database management systems utilize SQL queries to execute ACID transactions reliably.',
          nhqra: 'رِيلِيشنَال دَاتَابِيس مَانَاجْمِنْت سِيسْتِمز يِوتِيلَايز إِس كِيو إِل كـوِيرِيز',
          ar: 'تستخدم أنظمة إدارة قواعد البيانات العلائقية استعلامات SQL لتنفيذ معاملات ACID بموثوقية عالية.',
          ipa: '/rɪˈleɪ.ʃən.əl ˈdeɪ.tə.beɪs/'
        }
      ]
    }
  ],
  monetary_banking: [
    {
      id: 'esp_econ_banking',
      name: 'Business & Financial English: Banking & Monetary Policy',
      category: 'الإنجليزية الاقتصادية والبنكية',
      icon: '📈',
      academicModule: 'Business English & Financial Markets (CU-Aflou)',
      academicSource: 'Mishkin (2018) The Economics of Money, Banking, and Financial Markets',
      description: 'مصطلحات الأسواق المالية، السياسة النقدية، والتقارير المحاسبية الدولية',
      ...LEGACY_PROTECTION_METADATA,
      items: [
        {
          id: 'ec_1',
          en: 'The Central Bank adjusts benchmark interest rates to mitigate inflationary pressures and stabilize macroeconomic indicators.',
          nhqra: 'ذَا سِينْتْرَال بَانْك أَدْجَاسْتس بِينْشْمَارك إِنْتْرِست رِيتْس تُو مِيتِيغِيت إِنْفـلِيشنَرِي پـرِيشَرْز',
          ar: 'يقوم البنك المركزي بتعديل أسعار الفائدة المرجعية للتخفيف من الضغوط التضخمية وتحقيق استقرار المؤشرات الاقتصادية الكلية.',
          ipa: '/ðə ˈsen.trəl bæŋk əˈdʒʌsts/'
        },
        {
          id: 'ec_2',
          en: 'International Financial Reporting Standards require accurate disclosure of corporate balance sheets and cash flow statements.',
          nhqra: 'إِنْتَرنَاشُونَال فَايْنَانْشَل رِيپُورتِينغ سْتَانْدَارْدز رِيكـوَاير أَكْيُورِيت دِيسْكـلُوجَر',
          ar: 'تتطلب المعايير الدولية للتقارير المالية (IFRS) الإفصاح الدقيق عن الميزانيات العمومية وقوائم التدفقات النقدية للشركات.',
          ipa: '/ˌɪn.təˈnæʃ.ən.əl faɪˈnæn.ʃəl/'
        }
      ]
    }
  ],
  public_law: [
    {
      id: 'esp_law_legal',
      name: 'Legal English: Jurisprudence & International Law',
      category: 'الإنجليزية القانونية والقضائية',
      icon: '⚖️',
      academicModule: 'Legal English & Comparative Law (CU-Aflou)',
      academicSource: 'Blackstone & Garner (2019) Black’s Law Dictionary; UN Charters',
      description: 'المصطلحات القضائية، العقود، والمواثيق الدولية باللغة الإنجليزية القانونية',
      ...LEGACY_PROTECTION_METADATA,
      items: [
        {
          id: 'law_1',
          en: 'The defendant is presumed innocent until proven guilty beyond any reasonable doubt in a fair adversarial hearing.',
          nhqra: 'ذَا دِيفِينْدَانت إِز پـرِيزْيُومْد إِنُوسِينت أَنْتِيل پـرُوڤِن غِيلْتِي بِييُوند إِنِي رِيزُونَابِل دَاوْت',
          ar: 'يُفترض أن المدعى عليه بريء حتى تثبت إدانته بما لا يدع مجالاً للشك المعقول في جلسة محاكمة علنية عادلة.',
          ipa: '/ðə dɪˈfen.dənt ɪz prɪˈzjuːmd/'
        },
        {
          id: 'law_2',
          en: 'Bilateral international treaties must be ratified by sovereign parliaments to acquire binding domestic legal force.',
          nhqra: 'بَايـلَاتِيرَال إِنْتَرنَاشُونَال تْرِيتِيز مَاسْت بِي رَاتِيفَايْد بَاي سُوڤـرِين پَارْلِيمِنْتس',
          ar: 'يجب أن تصادق البرلمانات الوطنية على المعاهدات الدولية الثنائية حتى تكتسب قوة قانونية ملزمة داخلياً.',
          ipa: '/baɪˈlæt.ər.əl ˌɪn.təˈnæʃ.ən.əl ˈtriː.tiz/'
        }
      ]
    }
  ],
  secondary_bac: [
    {
      id: 'sec_bac_exam_prep',
      name: 'Baccalaureate English (BAC): Reading, Ethics & Scientific Innovations',
      category: 'التحضير الرسمي لشهادة البكالوريا',
      icon: '🎯',
      academicModule: 'Official Algerian Baccalaureate English Syllabus (3AS)',
      academicSource: 'Algerian Ministry of National Education - Official BAC Curriculum & New Prospects Textbook',
      description: 'نصوص القراءة، أسئلة الفهم، وتطوير فقرات التعبير الكتابي لامتحان البكالوريا الجزائري',
      ...LEGACY_PROTECTION_METADATA,
      items: [
        {
          id: 'bac_1',
          en: 'Counterfeiting and intellectual piracy undermine honest businesses and jeopardize consumer safety worldwide.',
          nhqra: 'كَاوْنْتَرفِيتِينغ آند إِنْتِيلِيكْتْشُوَل پَايْرَاسِي أَنْدَرْمَايْن أُونِسْت بِيزْنِسِز',
          ar: 'يؤدي التقليد والقرصنة الفكرية إلى تقويض الأعمال التجارية النزيهة وتعريض سلامة المستهلكين للخطر عالمياً (وحدة Ethics in Business).',
          ipa: '/ˈkaʊn.tə.fɪt.ɪŋ ænd ˌɪn.təlˈek.tʃu.əl ˈpaɪ.rə.si/'
        },
        {
          id: 'bac_2',
          en: 'Astronomers and space probes explore celestial bodies to investigate the origins of the solar system and potential extraterrestrial life.',
          nhqra: 'أَسْتْرُونُومَرْز آند سْپِيس پـرُوبز إِكْسْپـلُور سِيلِيسْتْشَل بُودِيز',
          ar: 'يستكشف علماء الفلك والمسابير الفضائية الأجرام السماوية للتحقق من أصول النظام الشمسي وإمكانية وجود حياة فضائية (وحدة Astronomy).',
          ipa: '/əˈstrɒn.ə.mər/'
        },
        {
          id: 'bac_3',
          en: 'Ancient Mesopotamian and Egyptian civilizations pioneered written laws, monumental architecture, and early irrigation systems.',
          nhqra: 'إِينْشِينت مِيسُوپُوتِيمْيَان آند إِيجِيبْشن سِيڤِيلَايزِيشنز پَايُونِيرْد رِيتن لُوز',
          ar: 'ابتكرت الحضارات القديمة في بلاد ما بين النهرين ومصر القوانين المكتوبة والعمارة الصرحية وأنظمة الري المبكرة (وحدة Ancient Civilizations).',
          ipa: '/ˈeɪn.ʃənt ˌmes.ə.pəˈteɪ.mi.ən/'
        }
      ]
    }
  ]
};

export const legacySpecializedUniversityLessons: Record<string, Lesson[]> = {
  computer_science: rawLegacySpecializedLessons.computer_science.map(markLessonAsLegacy),
  monetary_banking: rawLegacySpecializedLessons.monetary_banking.map(markLessonAsLegacy),
  public_law: rawLegacySpecializedLessons.public_law.map(markLessonAsLegacy),
  secondary_bac: rawLegacySpecializedLessons.secondary_bac.map(markLessonAsLegacy)
};

// Filtered through L1_S1_SCOPE guard -> returns empty arrays so no legacy CS/Econ/Law lessons enter L1-S1
export const specializedLessons: Record<string, Lesson[]> = {
  computer_science: filterL1S1Lessons(legacySpecializedUniversityLessons.computer_science),
  monetary_banking: filterL1S1Lessons(legacySpecializedUniversityLessons.monetary_banking),
  public_law: filterL1S1Lessons(legacySpecializedUniversityLessons.public_law),
  secondary_bac: filterL1S1Lessons(legacySpecializedUniversityLessons.secondary_bac)
};
