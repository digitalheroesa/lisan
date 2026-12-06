import { Level } from '../types';
import { beginnerLessons } from './beginnerData';
import { intermediateLessons } from './intermediateData';
import { middle1AMLessons } from './middle1AMCurriculum';
import { middle2AMLessons } from './middle2AMCurriculum';
import { middle3AMLessons } from './middle3AMCurriculum';
import { middle4AMLessons } from './middle4AMCurriculum';
import { secondaryLessons } from './secondaryData';
import { secondary1ASLessons } from './secondary1ASCurriculum';
import { secondary2ASUnit1Lessons } from './secondary2ASCurriculum';
import { secondary2ASUnit1LettresLessons } from './secondary2ASUnit1LettresCurriculum';
import { secondary2ASUnit2Lessons } from './secondary2ASUnit2Curriculum';
import { secondary2ASUnit2LettresLessons } from './secondary2ASUnit2LettresCurriculum';
import { secondary2ASUnit3Lessons } from './secondary2ASUnit3Curriculum';
import { secondary2ASUnit3LettresLessons } from './secondary2ASUnit3LettresCurriculum';
import { secondary2ASUnit4LettresLessons } from './secondary2ASUnit4LettresCurriculum';
import { secondary3ASUnit1SciLessons } from './secondary3ASUnit1Curriculum';
import { secondary3ASUnit2SciLessons } from './secondary3ASUnit2Curriculum';
import { secondary3ASUnit3SciLessons } from './secondary3ASUnit3Curriculum';
import { secondary3ASUnit1LettresLessons } from './secondary3ASUnit1LettresCurriculum';
import { secondary3ASUnit2LettresLessons } from './secondary3ASUnit2LettresCurriculum';
import { secondary3ASUnit3LettresLessons } from './secondary3ASUnit3LettresCurriculum';
import { secondary3ASUnit4LettresLessons } from './secondary3ASUnit4LettresCurriculum';
import { advancedLessons } from './advancedData';
import { specializedLessons } from './curriculumData';
import { filterL1Lessons, L1_S1_SCOPE, L1_S2_SCOPE, L2_S3_SCOPE, L2_S4_SCOPE, L3_S5_SCOPE, L3_S6_SCOPE } from '../utils/l1s1ScopeGuard';
import { l1s1Lessons } from './l1s1Adapter';
import { l1s2Lessons } from './l1s2Adapter';
import { l2s3Lessons } from './l2s3Adapter';
import { l2s4Lessons } from './l2s4Adapter';
import { l3s5Lessons } from './l3s5Adapter';
import { l3s6Lessons } from './l3s6Adapter';

// Middle lessons combine the official 1AM, 2AM, 3AM, and 4AM curricula with general intermediate communicative lessons
const allMiddleLessons = [
  ...middle1AMLessons,
  ...middle2AMLessons,
  ...middle3AMLessons,
  ...middle4AMLessons,
  ...intermediateLessons
];

// Secondary lessons combine Algerian 1AS (At the Crossroads), 2AS (Getting Through), and 3AS BAC curriculum
// With complete and strict isolation between Scientific and Literary streams
const allSecondaryLessons = [
  // 1AS: Common Trunk (جذع مشترك)
  ...secondary1ASLessons,

  // 2AS: Scientific Stream (شعب علمية: علوم تجريبية، رياضيات، تقني رياضي)
  ...secondary2ASUnit1Lessons,
  ...secondary2ASUnit2Lessons,
  ...secondary2ASUnit3Lessons,

  // 2AS: Literary & Languages Stream (شعب أدبية ولغات: آداب وفلسفة، لغات أجنبية)
  ...secondary2ASUnit1LettresLessons,
  ...secondary2ASUnit2LettresLessons,
  ...secondary2ASUnit3LettresLessons,
  ...secondary2ASUnit4LettresLessons,

  // 3AS: Scientific Stream (شعب علمية: علوم تجريبية، رياضيات، تقني رياضي، تسيير واقتصاد)
  ...secondary3ASUnit1SciLessons,
  ...secondary3ASUnit2SciLessons,
  ...secondary3ASUnit3SciLessons,

  // 3AS: Literary & Languages Stream (شعب أدبية ولغات: آداب وفلسفة، لغات أجنبية)
  ...secondary3ASUnit1LettresLessons,
  ...secondary3ASUnit2LettresLessons,
  ...secondary3ASUnit3LettresLessons,
  ...secondary3ASUnit4LettresLessons,

  // 3AS: Stream-specific units and BAC Methodologies (excluding replaced stubs)
  ...secondaryLessons.filter((l) => l.id !== 's3as_sci_astronomy_solar' && l.id !== 's3as_lit_ancient_civilizations')
];

// University lessons strictly guarded by official scopes (English Licence -> L1 S1/S2, L2 S3/S4, L3 S5/S6)
const allUniversityLessons = [
  ...filterL1Lessons([
    ...l1s1Lessons,
    ...l1s2Lessons,
    ...advancedLessons,
    ...(specializedLessons.computer_science || []),
    ...(specializedLessons.monetary_banking || []),
    ...(specializedLessons.public_law || [])
  ]),
  ...l2s3Lessons,
  ...l2s4Lessons,
  ...l3s5Lessons,
  ...l3s6Lessons
];

export const allLevels: Level[] = [
  {
    id: 'primary',
    name: 'المستوى الابتدائي (Primary Path)',
    arabicName: 'ابتدائي وتأسيسي',
    icon: '🌱',
    desc: 'الحروف الأبجدية، الأرقام، الألوان، الأدوات المدرسية، تعليمات القسم، العائلة، الحيوانات، الأطعمة، والأفعال اليومية البسيطة (مسار موحد متدرج دون تقسيم سنوات)',
    lessons: beginnerLessons
  },
  {
    id: 'middle',
    name: 'المستوى المتوسط (Middle School — 1AM - 4AM)',
    arabicName: 'متوسط ومواقف يومية',
    icon: '🏫',
    academicReference: 'مناهج اللغة الإنجليزية الرسمية للتعليم المتوسط (My Book of English 1AM, 2AM, 3AM & 4AM) — وزارة التربية الوطنية',
    desc: 'مناهج السنوات الأولى (1AM)، الثانية (2AM)، الثالثة (3AM)، والرابعة (4AM) متوسط المعتمدة رسمياً للفصول الثلاثة، إلى جانب مواقف التواصل والتحضير الشامل لشهادة التعليم المتوسط (BEM)',
    lessons: allMiddleLessons
  },
  {
    id: 'secondary',
    name: 'المستوى الثانوي (Secondary School — 1AS - 3AS)',
    arabicName: 'ثانوي وتحضير البكالوريا BAC',
    icon: '🎯',
    academicReference: 'مناهج اللغة الإنجليزية الرسمية للتعليم الثانوي (At the Crossroads 1AS & New Prospects 3AS) — وزارة التربية الوطنية',
    desc: 'منهاج السنة الأولى ثانوي (1AS) الرسمي للفصول الثلاثة كاملاً، وجمل المنهاج الوزاري الـ 200 كاملة (جذع مشترك آداب وعلوم)، إلى جانب وحدات شهادة البكالوريا (BAC — 3AS) والأخلاقيات والفلك وتاريخ الحضارات',
    lessons: allSecondaryLessons
  },
  {
    id: 'university',
    name: 'المستوى الجامعي (University — English Licence & Master)',
    arabicName: `ليسانس إنجليزية (${L1_S1_SCOPE.scopeId} · ${L1_S2_SCOPE.scopeId} · ${L2_S3_SCOPE.scopeId} · ${L2_S4_SCOPE.scopeId} · ${L3_S5_SCOPE.scopeId} · ${L3_S6_SCOPE.scopeId})`,
    icon: '🎓',
    academicReference: 'English Licence & Master (Scopes: L1-ENG-S1, L1-ENG-S2, L2-ENG-S3, L2-ENG-S4, L3-ENG-S5, L3-ENG-S6)',
    desc: 'منهاج لسان المكيّف المعتمد رسمياً لليسانس وماستر اللغة الإنجليزية: السنة الأولى (L1 — S1/S2)، السنة الثانية (L2 — S3/S4)، والسنة الثالثة (L3 — S5/S6)، وفق الهرم الأكاديمي الموحد.',
    lessons: allUniversityLessons
  }
];
