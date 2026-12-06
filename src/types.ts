export type LevelId = 'primary' | 'middle' | 'secondary' | 'university' | 'beg' | 'int' | 'adv';

export type EducationLevelCategory = 'primary' | 'middle' | 'secondary' | 'university';

export type MiddleSchoolYear = '1AM' | '2AM' | '3AM' | '4AM';

export type SecondarySchoolYear = '1AS' | '2AS' | '3AS';

export type SecondaryStream =
  // Scientific Stream:
  | 'exp_sciences' // علوم تجريبية
  | 'math' // رياضيات
  | 'tech_math' // تقني رياضي
  // Literary Stream:
  | 'arts_philosophy' // آداب وفلسفة
  | 'foreign_languages'; // لغات أجنبية

export type UniversityYear = 'L1' | 'L2' | 'L3' | 'M1' | 'M2';

export type AcademicDegree = 'licence' | 'master';

export type EnglishProficiencyLevel = 'beginner' | 'elementary' | 'intermediate' | 'upper_intermediate';

export type AppTheme = 'primary' | 'middle' | 'secondary' | 'university';

export type LanguageMode = 'ar' | 'en';

export interface UniversitySpecializationOption {
  id: string;
  nameAr: string;
  nameEn: string;
  instituteId: string;
  isEnglishDept?: boolean;
  recommendedEsp?: string;
}

export interface UniversityInstitute {
  id: string;
  nameAr: string;
  nameEn: string;
  icon: string;
  specializations: UniversitySpecializationOption[];
}

export interface StudentProfile {
  id: string;
  name: string;
  secretCode: string; // birthdate DDMMYYYY e.g. "12052010"
  avatar: string;
  educationLevel: EducationLevelCategory;
  middleYear?: MiddleSchoolYear;
  secondaryYear?: SecondarySchoolYear;
  secondaryStream?: SecondaryStream;
  universityYear?: UniversityYear;
  universityInstituteId?: string;
  universitySpecializationId?: string;
  customSpecializationName?: string;
  englishLevel: EnglishProficiencyLevel;
  createdAt: string;
  lastLoginAt: string;
  stats: UserStats;
  progress: Record<string, LessonProgress>;
  favorites: string[];
  placementTestScore?: number;
  placementTestDate?: string;
  preferredLanguage?: LanguageMode;
}

export interface LegacyScopeMetadata {
  degree?: AcademicDegree;
  program?: string;
  level?: string;
  semester?: string;
  scopeId?: string;
  legacy?: boolean;
  visible?: boolean;
  excludedFromL1S1?: boolean;
}

export interface CardItem extends LegacyScopeMetadata {
  id: string;
  en: string;
  nhqra?: string;
  ar?: string;
  ipa?: string;
  introSentence?: string;
  context?: string;
  paragraph?: string;
  academicRef?: string;
  num?: string;
  audioSlow?: boolean;
}

export interface Lesson extends LegacyScopeMetadata {
  id: string;
  name: string;
  category?: string;
  icon: string;
  description: string;
  academicModule?: string;
  academicSource?: string;
  items: CardItem[];
  // Educational phase tags
  grammarNotes?: string;
  practiceTip?: string;
  stageTag?: string;
  targetLevel?: EducationLevelCategory;
  targetYear?: string;
  targetStream?: string;
  targetSpecialization?: string;
}

export interface Level {
  id: LevelId;
  name: string;
  arabicName: string;
  icon: string;
  desc: string;
  academicReference?: string;
  lessons: Lesson[];
}

export interface UserStats {
  points: number;
  stars: number;
  completedLessonsCount: number;
  streak: number;
  lastActiveDate: string;
}

export interface LessonProgress {
  completed: boolean;
  masteredCardIds: string[];
  bestScore?: number;
}

export interface StoredData {
  stats: UserStats;
  progress: Record<string, LessonProgress>;
  favorites: string[];
}
