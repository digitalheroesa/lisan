import { Lesson, LegacyScopeMetadata } from '../types';
import { legacyAdvancedUniversityLessons } from './advancedData';
import { legacySpecializedUniversityLessons } from './curriculumData';
import {
  L1_S1_SCOPE,
  LEGACY_PROTECTION_METADATA,
  filterL1S1Items,
  markLessonAsLegacy
} from '../utils/l1s1ScopeGuard';

export type UniversityYearFilter = 'L1';

export interface UniversityInstituteDef extends LegacyScopeMetadata {
  id: 'english' | 'cs' | 'econ' | 'law';
  nameAr: string;
  nameEn: string;
  icon: string;
  accentColor: string;
  badgeColor: string;
  desc: string;
}

export interface UniversityUnitCardDef extends LegacyScopeMetadata {
  id: string;
  numeral: string;
  name: string;
  instituteId: 'english' | 'cs' | 'econ' | 'law';
  instituteNameAr: string;
  year: 'L1' | 'L2' | 'L3' | 'M1' | 'M2';
  yearLabel: string;
  badge: string;
  badgeColor: string;
  accentColor: string;
  icon: string;
  academicRef: string;
  academicSource: string;
  desc: string;
  lesson: Lesson;
}

export const L1_S1_CURRICULUM_STATE = {
  ...L1_S1_SCOPE,
  sourceLedger: 'S1_ledger_FIXED.json',
  totalSlots: 250,
  totalCards: 100,
  totalModules: 9,
  weeksRange: 'W01 → W14',
  status: 'READY FOR NEW CURRICULUM'
} as const;

export const universityInstitutesList: UniversityInstituteDef[] = [
  {
    id: 'english',
    nameAr: 'قسم اللغة الإنجليزية — ليسانس L1 السداسي الأول (S1)',
    nameEn: 'English Licence → L1 → S1 (L1-ENG-S1)',
    icon: '📘',
    accentColor: '#c5a059',
    badgeColor: 'bg-[#c5a059]/15 text-[#c5a059] border-[#c5a059]/30',
    desc: 'المسار الجامعي الموحد: English Licence → L1 → S1 (جاهز لاستقبال S1_ledger_FIXED.json: 250 خانة، 100 بطاقة، 9 مقاييس، W01 → W14)',
    ...L1_S1_SCOPE
  }
];

export const legacyUniversityInstitutesList: UniversityInstituteDef[] = [
  {
    id: 'cs',
    nameAr: 'معهد الإعلام الآلي والذكاء الاصطناعي',
    nameEn: 'Institute of Computer Science & Artificial Intelligence',
    icon: '🤖',
    accentColor: '#0ea5e9',
    badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    desc: 'الإنجليزية التقنية التخصصية ESP: الخوارزميات، البرمجة كائنية التوجه، أنظمة قواعد البيانات، التعلم الآلي، والشبكات العصبية',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'econ',
    nameAr: 'معهد العلوم الاقتصادية والتجارية وعلوم التسيير',
    nameEn: 'Institute of Economic, Commercial & Management Sciences',
    icon: '📈',
    accentColor: '#10b981',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    desc: 'الإنجليزية الاقتصادية والبنكية ESP: الأسواق المالية، السياسة النقدية، معايير المحاسبة الدولية IFRS، وإدارة المخاطر',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'law',
    nameAr: 'معهد الحقوق والعلوم السياسية',
    nameEn: 'Institute of Law & Political Science',
    icon: '⚖️',
    accentColor: '#a855f7',
    badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    desc: 'المصطلحات القانونية والقضائية ESP: القانون الدستوري، العقود، المحاكمات العادلة، المعاهدات الدولية، والتحكيم التجاري',
    ...LEGACY_PROTECTION_METADATA
  }
];

// Helper to find legacy lesson by id
const getAdvLesson = (id: string): Lesson => {
  const found =
    legacyAdvancedUniversityLessons.find((l) => l.id === id) ||
    legacyAdvancedUniversityLessons[0];
  return markLessonAsLegacy(found);
};

const getEspCsLesson = (): Lesson => {
  return markLessonAsLegacy(
    legacySpecializedUniversityLessons.computer_science?.[0] ||
      legacyAdvancedUniversityLessons[0]
  );
};

const getEspEconLesson = (): Lesson => {
  return markLessonAsLegacy(
    legacySpecializedUniversityLessons.monetary_banking?.[0] ||
      legacyAdvancedUniversityLessons[0]
  );
};

const getEspLawLesson = (): Lesson => {
  return markLessonAsLegacy(
    legacySpecializedUniversityLessons.public_law?.[0] ||
      legacyAdvancedUniversityLessons[0]
  );
};

// Isolated Legacy University Units (L1 old/mixed, L2, L3, M1, M2, CS, Econ, Law)
const rawLegacyUniversityUnits: UniversityUnitCardDef[] = [
  // =========================================================================
  // 1) السنة الأولى ليسانس (L1)
  // =========================================================================
  {
    id: 'univ_l1_english_phonetics',
    numeral: '٠١',
    name: 'اللسانيات وعلم الأصوات الأكاديمي (Linguistics & Phonetics)',
    instituteId: 'english',
    instituteNameAr: 'قسم اللغة الإنجليزية',
    year: 'L1',
    yearLabel: 'السنة الأولى ليسانس L1',
    badge: 'L1 LMD • السداسي الأول/الثاني • مادة أساسية',
    badgeColor: 'bg-[#c5a059]/15 text-[#c5a059] border-[#c5a059]/30',
    accentColor: '#c5a059',
    icon: '🗣️',
    academicRef: 'Canevas National LMD — General Linguistics & English Phonetics (L1)',
    academicSource: 'Peter Roach (2009) English Phonetics and Phonology; Noam Chomsky',
    desc: 'الفونيتيك، الفونولوجيا، الفونيم والألوفون، النحو التوليدي، ومبادئ الاكتساب اللغوي الفطري (Universal Grammar).',
    lesson: getAdvLesson('adv_linguistics_phonetics')
  },
  {
    id: 'univ_l1_cs_foundations',
    numeral: '٠٢',
    name: 'Technical English: Computing Foundations & Algorithms',
    instituteId: 'cs',
    instituteNameAr: 'معهد الإعلام الآلي والذكاء الاصطناعي',
    year: 'L1',
    yearLabel: 'السنة الأولى ليسانس L1',
    badge: 'L1 إعلام آلي • مصطلحات الخوارزميات والبرمجة',
    badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    accentColor: '#0ea5e9',
    icon: '💻',
    academicRef: 'مقررات الإعلام الآلي — جامعة هواري بومدين والمركز الجامعي بأفلو',
    academicSource: 'Russell & Norvig (2020) Artificial Intelligence; IEEE Computer Society',
    desc: 'المصطلحات التقنية الأساسية: بنية الحاسوب، لغات البرمجة، الخوارزميات، والبيانات الأولية بالإنجليزية.',
    lesson: getEspCsLesson()
  },
  {
    id: 'univ_l1_econ_banking_intro',
    numeral: '٠٣',
    name: 'Business English: Introduction to Banking & Markets',
    instituteId: 'econ',
    instituteNameAr: 'معهد العلوم الاقتصادية والتجارية',
    year: 'L1',
    yearLabel: 'السنة الأولى ليسانس L1',
    badge: 'L1 علوم اقتصادية • المعاملات المالية والمصرفية',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    accentColor: '#10b981',
    icon: '🏦',
    academicRef: 'مقرر الإنجليزية الاقتصادية المشترك — السنة الأولى جذع مشترك اقتصاد',
    academicSource: 'Mishkin (2018) The Economics of Money, Banking, and Financial Markets',
    desc: 'مفاهيم الاقتصاد الجزئي، أدوار البنوك التجارية، الحسابات الجارية، والمصطلحات المصرفية الدولية.',
    lesson: getEspEconLesson()
  },
  {
    id: 'univ_l1_law_intro',
    numeral: '٠٤',
    name: 'Legal English: Introduction to Law & Courts',
    instituteId: 'law',
    instituteNameAr: 'معهد الحقوق والعلوم السياسية',
    year: 'L1',
    yearLabel: 'السنة الأولى ليسانس L1',
    badge: 'L1 حقوق • مدخل للعلوم القانونية والمحاكم',
    badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    accentColor: '#a855f7',
    icon: '⚖️',
    academicRef: 'مقرر المصطلحات القانونية — كليات الحقوق بالجامعات الجزائرية',
    academicSource: 'Blackstone & Garner (2019) Black’s Law Dictionary; UN Charters',
    desc: 'مفهوم سيادة القانون، قرينة البراءة، المحاكمات العلنية، والمصطلحات القانونية الإنجليزية الأساسية.',
    lesson: getEspLawLesson()
  },

  // =========================================================================
  // 2) السنة الثانية ليسانس (L2)
  // =========================================================================
  {
    id: 'univ_l2_english_translation',
    numeral: '٠١',
    name: 'الترجمة الأكاديمية والتحليل التقابلي (Translation Studies)',
    instituteId: 'english',
    instituteNameAr: 'قسم اللغة الإنجليزية',
    year: 'L2',
    yearLabel: 'السنة الثانية ليسانس L2',
    badge: 'L2 LMD • تقنيات التعريب والترجمة المقارنة',
    badgeColor: 'bg-[#c5a059]/15 text-[#c5a059] border-[#c5a059]/30',
    accentColor: '#c5a059',
    icon: '🔄',
    academicRef: 'Canevas National LMD — Translation & Contrastive Analysis (Semestre 3/4)',
    academicSource: 'Vinay & Darbelnet (1995) Comparative Stylistics; Mona Baker (2018) In Other Words',
    desc: 'تقنيات الترجمة السبعة، معالجة التكافؤ الاصطلاحي، وتحليل التداخل اللغوي السلبي والأصدقاء المزيفين (Faux amis).',
    lesson: getAdvLesson('adv_translation_studies')
  },
  {
    id: 'univ_l2_cs_oop_db',
    numeral: '٠٢',
    name: 'Technical English: OOP & Relational Database Systems (SQL)',
    instituteId: 'cs',
    instituteNameAr: 'معهد الإعلام الآلي والذكاء الاصطناعي',
    year: 'L2',
    yearLabel: 'السنة الثانية ليسانس L2',
    badge: 'L2 إعلام آلي • البرمجة الكائنية وقواعد البيانات',
    badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    accentColor: '#0ea5e9',
    icon: '🗄️',
    academicRef: 'مناهج معاهد التكنولوجيا — Database & Object-Oriented Paradigms',
    academicSource: 'Russell & Norvig (2020); Silberschatz Database System Concepts',
    desc: 'الكبسلة والوراثة وتعدد الأشكال (OOP)، واستعلامات SQL ومعاملات ACID في قواعد البيانات العلائقية.',
    lesson: getEspCsLesson()
  },
  {
    id: 'univ_l2_econ_ifrs',
    numeral: '٠٣',
    name: 'Business English: Accounting Standards & IFRS Disclosures',
    instituteId: 'econ',
    instituteNameAr: 'معهد العلوم الاقتصادية والتجارية',
    year: 'L2',
    yearLabel: 'السنة الثانية ليسانس L2',
    badge: 'L2 محاسبة وتسيير • المعايير الدولية للتقارير المالية',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    accentColor: '#10b981',
    icon: '📊',
    academicRef: 'مقرر المحاسبة والمالية — المعايير الدولية IFRS والتقارير المحاسبية',
    academicSource: 'International Accounting Standards Board (IASB); Mishkin (2018)',
    desc: 'الميزانيات العمومية، التدفقات النقدية، التدقيق المالي، والإفصاح المحاسبي للشركات بالإنجليزية.',
    lesson: getEspEconLesson()
  },
  {
    id: 'univ_l2_law_contracts',
    numeral: '٠٤',
    name: 'Legal English: Contract Law & Criminal Jurisprudence',
    instituteId: 'law',
    instituteNameAr: 'معهد الحقوق والعلوم السياسية',
    year: 'L2',
    yearLabel: 'السنة الثانية ليسانس L2',
    badge: 'L2 حقوق • قانون العقود والمسؤولية المدنية',
    badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    accentColor: '#a855f7',
    icon: '📜',
    academicRef: 'مقرر القانون الخاص — كليات الحقوق والعلوم القانونية',
    academicSource: 'Black’s Law Dictionary; Treitel on The Law of Contract',
    desc: 'صياغة العقود والشروط الجزائية، الالتزامات القانونية، والإجراءات الجزائية في المرافعات القضائية.',
    lesson: getEspLawLesson()
  },

  // =========================================================================
  // 3) السنة الثالثة ليسانس (L3)
  // =========================================================================
  {
    id: 'univ_l3_english_critical_theory',
    numeral: '٠١',
    name: 'النقد الأدبي والدراسات ما بعد الاستعمارية (Critical Theory & Literature)',
    instituteId: 'english',
    instituteNameAr: 'قسم اللغة الإنجليزية',
    year: 'L3',
    yearLabel: 'السنة الثالثة ليسانس L3',
    badge: 'L3 تخصص أدب وحضارة • فكر إدوارد سعيد وفرانز فانون',
    badgeColor: 'bg-[#c5a059]/15 text-[#c5a059] border-[#c5a059]/30',
    accentColor: '#c5a059',
    icon: '📖',
    academicRef: 'Canevas National LMD — Literary Theory & Postcolonial Studies (L3)',
    academicSource: 'Edward Said (1978) Orientalism; Frantz Fanon (1961) The Wretched of the Earth',
    desc: 'التحليل السردي، تفكيك الخطاب الاستعماري، القراءة الطباقية، وتقنيات تيار الوعي في الأدب الإنجليزي.',
    lesson: getAdvLesson('adv_critical_literary')
  },
  {
    id: 'univ_l3_english_didactics',
    numeral: '٠٢',
    name: 'ديداكتيك وتعليمية الإنجليزية بالجزائر (Didactics & TEFL / ESP)',
    instituteId: 'english',
    instituteNameAr: 'قسم اللغة الإنجليزية',
    year: 'L3',
    yearLabel: 'السنة الثالثة ليسانس L3',
    badge: 'L3 تخصص لسانيات وديداكتيك • المقاربة بالكفاءات CBA',
    badgeColor: 'bg-[#c5a059]/15 text-[#c5a059] border-[#c5a059]/30',
    accentColor: '#c5a059',
    icon: '👨‍🏫',
    academicRef: 'Canevas National LMD — TEFL, Didactics & ESP (Semestre 5/6)',
    academicSource: 'Document d\'Accompagnement du Programme d\'Anglais (وزارة التربية الوطنية)',
    desc: 'المقاربة بالكفاءات المعمول بها بالجزائر، التقويم التكويني والتحصيلي، وتصميم مناهج ESP بالجامعات.',
    lesson: getAdvLesson('adv_didactics_tefl')
  },
  {
    id: 'univ_l3_english_research_methodology',
    numeral: '٠٣',
    name: 'منهجية البحث وإعداد مذكرة التخرج (Research Methodology & APA 7)',
    instituteId: 'english',
    instituteNameAr: 'قسم اللغة الإنجليزية',
    year: 'L3',
    yearLabel: 'السنة الثالثة ليسانس L3',
    badge: 'L3 ليسانس • إعداد مشروع التخرج وكتابة المذكرة',
    badgeColor: 'bg-[#c5a059]/15 text-[#c5a059] border-[#c5a059]/30',
    accentColor: '#c5a059',
    icon: '🎓',
    academicRef: 'Canevas National LMD — Academic Writing & Research Methodology (L3/M1)',
    academicSource: 'Swales & Feak (2012); Creswell (2018); APA 7th Edition Guidelines',
    desc: 'صياغة إشكاليات البحث، مراجعة الأدبيات، الاستشهاد المرجعي APA 7، وتحليل أدوات جمع البيانات الكمية والنوعية.',
    lesson: getAdvLesson('adv_research_methodology')
  },
  {
    id: 'univ_l3_cs_ml_optimization',
    numeral: '٠٤',
    name: 'Technical English: Machine Learning & Optimization',
    instituteId: 'cs',
    instituteNameAr: 'معهد الإعلام الآلي والذكاء الاصطناعي',
    year: 'L3',
    yearLabel: 'السنة الثالثة ليسانس L3',
    badge: 'L3 أنظمة معلومات وذكاء اصطناعي • التعلم الآلي',
    badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    accentColor: '#0ea5e9',
    icon: '🤖',
    academicRef: 'مناهج ليسانس إعلام آلي — Machine Learning & Intelligent Systems',
    academicSource: 'Russell & Norvig (2020) Artificial Intelligence: A Modern Approach',
    desc: 'خوارزميات التعلم الإشرافي (Supervised Learning)، دوال الخسارة، وبيانات التدريب والاختبار.',
    lesson: getEspCsLesson()
  },
  {
    id: 'univ_l3_econ_macro_policy',
    numeral: '٠٥',
    name: 'Business English: Monetary Policy & Central Banking',
    instituteId: 'econ',
    instituteNameAr: 'معهد العلوم الاقتصادية والتجارية',
    year: 'L3',
    yearLabel: 'السنة الثالثة ليسانس L3',
    badge: 'L3 اقتصاد نقدي وبنكي • السياسة النقدية والبنك المركزي',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    accentColor: '#10b981',
    icon: '📈',
    academicRef: 'مقررات ليسانس اقتصاد نقدي — بنك الجزائر والسياسات النقدية الكلية',
    academicSource: 'Mishkin (2018) The Economics of Money, Banking, and Financial Markets',
    desc: 'تعديل أسعار الفائدة المرجعية، مكافحة التضخم، والتحكم في المؤشرات الاقتصادية الكلية باللغة التخصصية.',
    lesson: getEspEconLesson()
  },
  {
    id: 'univ_l3_law_international',
    numeral: '٠٦',
    name: 'Legal English: Public International Law & Treaties',
    instituteId: 'law',
    instituteNameAr: 'معهد الحقوق والعلوم السياسية',
    year: 'L3',
    yearLabel: 'السنة الثالثة ليسانس L3',
    badge: 'L3 قانون عام • القانون الدولي العام والاتفاقيات',
    badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    accentColor: '#a855f7',
    icon: '🌐',
    academicRef: 'مقررات ليسانس القانون العام — المعاهدات الدولية والسيادة الوطنية',
    academicSource: 'UN Charters; Brownlie’s Principles of Public International Law',
    desc: 'تصديق البرلمانات على المعاهدات الدولية الثنائية، وقواعد القانون الدولي العام والسيادة القضائية.',
    lesson: getEspLawLesson()
  },

  // =========================================================================
  // 4) ماستر 1 (M1)
  // =========================================================================
  {
    id: 'univ_m1_english_debate_hedging',
    numeral: '٠١',
    name: 'المناظرة الأكاديمية وصياغة التحفظ العلمي (Academic Debate & Hedging)',
    instituteId: 'english',
    instituteNameAr: 'قسم اللغة الإنجليزية',
    year: 'M1',
    yearLabel: 'ماستر 1 (M1)',
    badge: 'Master 1 • البلاغة والجدل الأكاديمي والتحفظ العلمي',
    badgeColor: 'bg-[#c5a059]/15 text-[#c5a059] border-[#c5a059]/30',
    accentColor: '#c5a059',
    icon: '⚖️',
    academicRef: 'Canevas National Master — Critical Thinking & Academic Discourse (M1)',
    academicSource: 'Hyland (1998) Hedging in Scientific Research Articles; Walton (2008) Informal Logic',
    desc: 'أساليب التحفظ العلمي (Hedging)، تفكيك المغالطات المنطقية، وبناء الحجج الأكاديمية في الملتقيات الدولية.',
    lesson: getAdvLesson('adv_academic_debate')
  },
  {
    id: 'univ_m1_english_adv_methodology',
    numeral: '٠٢',
    name: 'منهجية البحث والنشر في المجلات المحكمة (Advanced Research & Publishing)',
    instituteId: 'english',
    instituteNameAr: 'قسم اللغة الإنجليزية',
    year: 'M1',
    yearLabel: 'ماستر 1 (M1)',
    badge: 'Master 1 • النشر الأكاديمي وتحليل البيانات SPSS',
    badgeColor: 'bg-[#c5a059]/15 text-[#c5a059] border-[#c5a059]/30',
    accentColor: '#c5a059',
    icon: '📊',
    academicRef: 'Canevas National Master Didactique & Littérature (MESRS Algeria)',
    academicSource: 'Dornyei (2007) Research Methods in Applied Linguistics; Pallant (2020) SPSS Manual',
    desc: 'التحليل الإحصائي للبيانات عبر SPSS، صياغة المقالات العلمية المحكمة، ومعايير النشر الدولي.',
    lesson: getAdvLesson('adv_research_methodology')
  },
  {
    id: 'univ_m1_cs_deep_learning_ethics',
    numeral: '٠٣',
    name: 'Technical English: Deep Learning Architectures & AI Ethics',
    instituteId: 'cs',
    instituteNameAr: 'معهد الإعلام الآلي والذكاء الاصطناعي',
    year: 'M1',
    yearLabel: 'ماستر 1 (M1)',
    badge: 'Master 1 ذكاء اصطناعي • النماذج العصبية وأخلاقيات AI',
    badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    accentColor: '#0ea5e9',
    icon: '🧠',
    academicRef: 'مناهج ماستر الذكاء الاصطناعي والأنظمة الموزعة — USTHB & CU-Aflou',
    academicSource: 'Goodfellow et al. (2016) Deep Learning; IEEE Standards on AI Ethics',
    desc: 'الشبكات العصبية العميقة، معمارية المحولات (Transformers)، الحوسبة السحابية، وأخلاقيات الذكاء الاصطناعي.',
    lesson: getEspCsLesson()
  },
  {
    id: 'univ_m1_econ_econometrics_risk',
    numeral: '٠٤',
    name: 'Business English: Econometric Modeling & Financial Risk',
    instituteId: 'econ',
    instituteNameAr: 'معهد العلوم الاقتصادية والتجارية',
    year: 'M1',
    yearLabel: 'ماستر 1 (M1)',
    badge: 'Master 1 اقتصاد ومالية • القياس الاقتصادي وإدارة المخاطر',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    accentColor: '#10b981',
    icon: '📉',
    academicRef: 'مناهج ماستر العلوم المالية والتأمينات — النماذج القياسية والتحليل المالي',
    academicSource: 'Greene (2018) Econometric Analysis; Hull (2018) Risk Management and Financial Institutions',
    desc: 'النماذج القياسية الاقتصادية، التنبؤ بالسلاسل الزمنية، استراتيجيات التحوط، والمخاطر الائتمانية.',
    lesson: getEspEconLesson()
  },
  {
    id: 'univ_m1_law_sovereignty_arbitration',
    numeral: '٠٥',
    name: 'Legal English: Sovereign Parliaments & Bilateral Conventions',
    instituteId: 'law',
    instituteNameAr: 'معهد الحقوق والعلوم السياسية',
    year: 'M1',
    yearLabel: 'ماستر 1 (M1)',
    badge: 'Master 1 قانون دولي وقضائي • المعاهدات والسيادة الدبلوماسية',
    badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    accentColor: '#a855f7',
    icon: '🏛️',
    academicRef: 'مناهج ماستر القانون الدولي العام والعلوم الدبلوماسية',
    academicSource: 'Vienna Convention on the Law of Treaties (1969); ICJ Jurisprudence',
    desc: 'اتفاقية فيينا لقانون المعاهدات، الدبلوماسية الدولية، وحصانات الدول أمام القضاء الأجنبي.',
    lesson: getEspLawLesson()
  },

  // =========================================================================
  // 5) ماستر 2 (M2)
  // =========================================================================
  {
    id: 'univ_m2_english_thesis_defense',
    numeral: '٠١',
    name: 'مناقشة مذكرة الماستر والمؤتمرات الأكاديمية (Thesis Defense Viva Voce)',
    instituteId: 'english',
    instituteNameAr: 'قسم اللغة الإنجليزية',
    year: 'M2',
    yearLabel: 'ماستر 2 (M2)',
    badge: 'Master 2 • التحضير الرسمي لمناقشة مذكرة التخرج Soutenance',
    badgeColor: 'bg-[#c5a059]/15 text-[#c5a059] border-[#c5a059]/30',
    accentColor: '#c5a059',
    icon: '🏛️',
    academicRef: 'MESRS Algerian University Guidelines — Thesis Defense Viva Voce (M2 & Doctorate)',
    academicSource: 'Alley (2013) The Craft of Scientific Presentations; Guide de Soutenance Alger 2',
    desc: 'الخطاب الأكاديمي الرسمي أمام لجنة التحكيم، تبرير الإطار النظري، والرد الدبلوماسي على أسئلة الممتحنين.',
    lesson: getAdvLesson('adv_thesis_defense')
  },
  {
    id: 'univ_m2_cs_capstone_defense',
    numeral: '٠٢',
    name: 'Technical English: Master Thesis Defense in Computing & AI',
    instituteId: 'cs',
    instituteNameAr: 'معهد الإعلام الآلي والذكاء الاصطناعي',
    year: 'M2',
    yearLabel: 'ماستر 2 (M2)',
    badge: 'Master 2 إعلام آلي • مناقشة مذكرة الماستر في الذكاء الاصطناعي',
    badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    accentColor: '#0ea5e9',
    icon: '🖥️',
    academicRef: 'دليل مناقشة مذكرات ماستر الإعلام الآلي والذكاء الاصطناعي (MESRS)',
    academicSource: 'IEEE Computer Society Professional Presentation Guidelines',
    desc: 'عرض المعماريات البرمجية، النتائج التجريبية والخوارزميات، والإجابة على استفسارات لجنة المناقشة.',
    lesson: getEspCsLesson()
  },
  {
    id: 'univ_m2_econ_banking_defense',
    numeral: '٠٣',
    name: 'Business English: Master Thesis Defense in Banking & Finance',
    instituteId: 'econ',
    instituteNameAr: 'معهد العلوم الاقتصادية والتجارية',
    year: 'M2',
    yearLabel: 'ماستر 2 (M2)',
    badge: 'Master 2 علوم اقتصادية • مناقشة مذكرة ماستر بنوك ومالية',
    badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    accentColor: '#10b981',
    icon: '💼',
    academicRef: 'دليل إعداد ومناقشة مذكرات الماستر في العلوم الاقتصادية والتسيير',
    academicSource: 'MESRS Master Graduation Guide — Economics and Finance',
    desc: 'عرض الدراسات القياسية الميدانية، السياسات المصرفية، والتوصيات الاقتصادية الموجهة للقطاع البنكي.',
    lesson: getEspEconLesson()
  },
  {
    id: 'univ_m2_law_arbitration_defense',
    numeral: '٠٤',
    name: 'Legal English: International Commercial Arbitration & Viva Voce',
    instituteId: 'law',
    instituteNameAr: 'معهد الحقوق والعلوم السياسية',
    year: 'M2',
    yearLabel: 'ماستر 2 (M2)',
    badge: 'Master 2 حقوق • مناقشة مذكرة التخرج والتحكيم الدولي',
    badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    accentColor: '#a855f7',
    icon: '⚖️',
    academicRef: 'دليل مناقشة مذكرات الماستر في العلوم القانونية والتحكيم الدولي',
    academicSource: 'UNCITRAL Arbitration Rules; International Chamber of Commerce (ICC)',
    desc: 'مرافعات التحكيم التجاري الدولي، إنفاذ أحكام المحكمين، والدفاع عن أطروحة الماستر أمام لجنة الأساتذة.',
    lesson: getEspLawLesson()
  }
];

export const legacyUniversityUnits: UniversityUnitCardDef[] = rawLegacyUniversityUnits.map((u) => ({
  ...u,
  ...LEGACY_PROTECTION_METADATA,
  lesson: markLessonAsLegacy(u.lesson)
}));

/**
 * Active University Units strictly guarded by L1_S1_SCOPE ("L1-ENG-S1").
 * Evaluates to [] (0 units) until S1_ledger_FIXED.json is ingested.
 */
export const allUniversityUnits: UniversityUnitCardDef[] = filterL1S1Items(legacyUniversityUnits);

