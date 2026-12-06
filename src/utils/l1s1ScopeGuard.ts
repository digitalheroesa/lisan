import { LegacyScopeMetadata, Lesson, CardItem } from '../types';

/**
 * CENTRAL SCOPE GUARD FOR UNIVERSITY L1-S1
 * Only content explicitly matching this exact scope is permitted into the University L1-S1 path.
 * Guessing, using old filenames, or relying on a generic "university" label is strictly forbidden.
 */
export const L1_S1_SCOPE = {
  degree: "licence",
  program: "English Licence",
  level: "L1",
  semester: "S1",
  scopeId: "L1-ENG-S1"
} as const;

export const L1_S2_SCOPE = {
  degree: "licence",
  program: "English Licence",
  level: "L1",
  semester: "S2",
  scopeId: "L1-ENG-S2"
} as const;

export const L2_S3_SCOPE = {
  degree: "licence",
  program: "English Licence",
  level: "L2",
  semester: "S3",
  scopeId: "L2-ENG-S3"
} as const;

export const L2_S4_SCOPE = {
  degree: "licence",
  program: "English Licence",
  level: "L2",
  semester: "S4",
  scopeId: "L2-ENG-S4"
} as const;

export const L3_S5_SCOPE = {
  degree: "licence",
  program: "English Licence",
  level: "L3",
  semester: "S5",
  scopeId: "L3-ENG-S5"
} as const;

export const L3_S6_SCOPE = {
  degree: "licence",
  program: "English Licence",
  level: "L3",
  semester: "S6",
  scopeId: "L3-ENG-S6"
} as const;

export const M1_S1_SCOPE = {
  degree: "master",
  program: "English Master",
  level: "M1",
  semester: "S1",
  scopeId: "M1-ENG-S1"
} as const;

export const M1_S2_SCOPE = {
  degree: "master",
  program: "English Master",
  level: "M1",
  semester: "S2",
  scopeId: "M1-ENG-S2"
} as const;

export const M2_S3_SCOPE = {
  degree: "master",
  program: "English Master",
  level: "M2",
  semester: "S3",
  scopeId: "M2-ENG-S3"
} as const;

export const M2_S4_SCOPE = {
  degree: "master",
  program: "English Master",
  level: "M2",
  semester: "S4",
  scopeId: "M2-ENG-S4"
} as const;

export const LEGACY_PROTECTION_METADATA = {
  legacy: true,
  visible: false,
  excludedFromL1S1: true
} as const;

/**
 * Legacy University Lesson IDs and Card ID prefixes isolated during Phase 0.
 */
export const LEGACY_UNIVERSITY_LESSON_IDS = new Set<string>([
  'adv_research_methodology',
  'adv_linguistics_phonetics',
  'adv_thesis_defense',
  'adv_critical_literary',
  'adv_didactics_tefl',
  'adv_translation_studies',
  'adv_academic_debate',
  'esp_cs_ai',
  'esp_econ_banking',
  'esp_law_legal',
  'lesson-4-1',
  'lesson-4-2',
  'lesson-4-3',
  'lesson-4-4',
  'lesson-4-5',
  'lesson-4-6',
  'lesson-4-7',
  'lesson-4-8'
]);

export const LEGACY_UNIVERSITY_UNIT_IDS = new Set<string>([
  'univ_l1_english_phonetics',
  'univ_l1_cs_foundations',
  'univ_l1_econ_banking_intro',
  'univ_l1_law_intro',
  'univ_l2_english_translation',
  'univ_l2_cs_oop_db',
  'univ_l2_econ_ifrs',
  'univ_l2_law_contracts',
  'univ_l3_english_critical_theory',
  'univ_l3_english_didactics',
  'univ_l3_english_research_methodology',
  'univ_l3_cs_ml_optimization',
  'univ_l3_econ_macro_policy',
  'univ_l3_law_international',
  'univ_m1_english_debate_hedging',
  'univ_m1_english_adv_methodology',
  'univ_m1_cs_deep_learning_ethics',
  'univ_m1_econ_econometrics_risk',
  'univ_m1_law_sovereignty_arbitration',
  'univ_m2_english_thesis_defense',
  'univ_m2_cs_capstone_defense',
  'univ_m2_econ_banking_defense',
  'univ_m2_law_arbitration_defense',
  'uni-unit-1',
  'uni-unit-2',
  'uni-unit-3',
  'uni-unit-4',
  'uni-unit-5'
]);

export const LEGACY_UNIVERSITY_CARD_IDS = new Set<string>([
  'rm_1', 'rm_2', 'rm_3', 'rm_4', 'rm_5', 'rm_6',
  'lp_1', 'lp_2', 'lp_3', 'lp_4', 'lp_5',
  'td_1', 'td_2', 'td_3', 'td_4', 'td_5',
  'cl_1', 'cl_2', 'cl_3', 'cl_4',
  'dt_1', 'dt_2', 'dt_3', 'dt_4',
  'tr_1', 'tr_2', 'tr_3',
  'ad_1', 'ad_2', 'ad_3',
  'cs_1', 'cs_2', 'cs_3',
  'ec_1', 'ec_2',
  'law_1', 'law_2',
  'must_uni_eng_1', 'must_uni_eng_2', 'must_uni_eng_3',
  'must_uni_cs_1', 'must_uni_cs_2', 'must_uni_cs_3',
  'must_uni_law_1', 'must_uni_law_2', 'must_uni_law_3',
  'must_uni_econ_1', 'must_uni_econ_2', 'must_uni_econ_3',
  'must_uni_gen_1', 'must_uni_gen_2', 'must_uni_gen_3'
]);

/**
 * Strictly validates whether an item (lesson, unit, card, or sentence) belongs to L1-ENG-S1.
 * Rejects any legacy, hidden, or excluded item, and requires explicit match on all 4 L1_S1_SCOPE fields.
 */
export function isValidL1S1Scope(item: unknown): boolean {
  if (!item || typeof item !== 'object') {
    return false;
  }

  const candidate = item as LegacyScopeMetadata & { id?: string };

  // 1. Reject explicitly marked legacy or excluded items
  if (
    candidate.legacy === true ||
    candidate.visible === false ||
    candidate.excludedFromL1S1 === true
  ) {
    return false;
  }

  // 2. Reject known legacy university IDs
  if (candidate.id) {
    if (
      LEGACY_UNIVERSITY_LESSON_IDS.has(candidate.id) ||
      LEGACY_UNIVERSITY_UNIT_IDS.has(candidate.id) ||
      LEGACY_UNIVERSITY_CARD_IDS.has(candidate.id)
    ) {
      return false;
    }
  }

  // 3. Require explicit, exact match on every L1_S1_SCOPE property (no guessing or fallbacks)
  return (
    candidate.program === L1_S1_SCOPE.program &&
    candidate.level === L1_S1_SCOPE.level &&
    candidate.semester === L1_S1_SCOPE.semester &&
    candidate.scopeId === L1_S1_SCOPE.scopeId
  );
}

/**
 * Validates whether an item belongs to official L1 curriculum (either S1 or S2).
 */
export function isValidL1Scope(item: unknown): boolean {
  if (!item || typeof item !== 'object') {
    return false;
  }

  const candidate = item as LegacyScopeMetadata & { id?: string };

  if (
    candidate.legacy === true ||
    candidate.visible === false ||
    candidate.excludedFromL1S1 === true
  ) {
    return false;
  }

  if (candidate.id) {
    if (
      LEGACY_UNIVERSITY_LESSON_IDS.has(candidate.id) ||
      LEGACY_UNIVERSITY_UNIT_IDS.has(candidate.id) ||
      LEGACY_UNIVERSITY_CARD_IDS.has(candidate.id)
    ) {
      return false;
    }
  }

  const isS1 =
    candidate.program === L1_S1_SCOPE.program &&
    candidate.level === L1_S1_SCOPE.level &&
    candidate.semester === L1_S1_SCOPE.semester &&
    candidate.scopeId === L1_S1_SCOPE.scopeId;

  const isS2 =
    candidate.program === L1_S2_SCOPE.program &&
    candidate.level === L1_S2_SCOPE.level &&
    candidate.semester === L1_S2_SCOPE.semester &&
    candidate.scopeId === L1_S2_SCOPE.scopeId;

  return isS1 || isS2;
}

/**
 * Validates whether an item belongs to any officially approved University curriculum scope.
 * Supports Licence (L1, L2, L3) and Master (M1, M2).
 */
export function isValidUniversityScope(item: unknown): boolean {
  if (!item || typeof item !== 'object') {
    return false;
  }

  const candidate = item as LegacyScopeMetadata & { id?: string };

  if (
    candidate.legacy === true ||
    candidate.visible === false ||
    candidate.excludedFromL1S1 === true
  ) {
    return false;
  }

  if (candidate.id) {
    if (
      LEGACY_UNIVERSITY_LESSON_IDS.has(candidate.id) ||
      LEGACY_UNIVERSITY_UNIT_IDS.has(candidate.id) ||
      LEGACY_UNIVERSITY_CARD_IDS.has(candidate.id)
    ) {
      return false;
    }
  }

  const scopes = [
    L1_S1_SCOPE,
    L1_S2_SCOPE,
    L2_S3_SCOPE,
    L2_S4_SCOPE,
    L3_S5_SCOPE,
    L3_S6_SCOPE,
    M1_S1_SCOPE,
    M1_S2_SCOPE,
    M2_S3_SCOPE,
    M2_S4_SCOPE
  ];

  return scopes.some(
    (s) =>
      candidate.program === s.program &&
      candidate.level === s.level &&
      candidate.semester === s.semester &&
      candidate.scopeId === s.scopeId
  );
}

/**
 * Filters a list of University lessons for all official university scopes.
 */
export function filterUniversityLessons(lessons: Lesson[]): Lesson[] {
  if (!Array.isArray(lessons)) return [];
  return lessons
    .filter((lesson) => isValidUniversityScope(lesson))
    .map((lesson) => ({
      ...lesson,
      items: Array.isArray(lesson.items)
        ? lesson.items.filter((card) => isValidUniversityScope(card))
        : []
    }));
}

/**
 * Filters a list of University lessons for all official L1 semesters (S1 and S2).
 */
export function filterL1Lessons(lessons: Lesson[]): Lesson[] {
  if (!Array.isArray(lessons)) return [];
  return lessons
    .filter((lesson) => isValidL1Scope(lesson))
    .map((lesson) => ({
      ...lesson,
      items: Array.isArray(lesson.items)
        ? lesson.items.filter((card) => isValidL1Scope(card))
        : []
    }))
    .filter((lesson) => lesson.items.length > 0);
}

/**
 * Filters a list of items (lessons, units, cards, sentences) through the strict L1_S1_SCOPE guard.
 */
export function filterL1S1Items<T>(items: T[]): T[] {
  if (!Array.isArray(items)) return [];
  return items.filter((item) => isValidL1S1Scope(item));
}

/**
 * Filters a list of University lessons and also filters each lesson's items through the L1_S1_SCOPE guard.
 */
export function filterL1S1Lessons(lessons: Lesson[]): Lesson[] {
  if (!Array.isArray(lessons)) return [];
  return lessons
    .filter((lesson) => isValidL1S1Scope(lesson))
    .map((lesson) => ({
      ...lesson,
      items: Array.isArray(lesson.items)
        ? lesson.items.filter((card) => isValidL1S1Scope(card))
        : []
    }))
    .filter((lesson) => lesson.items.length > 0);
}

/**
 * Attaches legacy protection metadata to a legacy lesson and all of its cards.
 */
export function markLessonAsLegacy(lesson: Lesson): Lesson {
  return {
    ...lesson,
    ...LEGACY_PROTECTION_METADATA,
    items: (lesson.items || []).map((item: CardItem) => ({
      ...item,
      ...LEGACY_PROTECTION_METADATA
    }))
  };
}

/**
 * Checks if a lesson or unit ID belongs to isolated legacy university content.
 */
export function isLegacyUniversityLessonId(id: string): boolean {
  if (!id) return false;
  return LEGACY_UNIVERSITY_LESSON_IDS.has(id) || LEGACY_UNIVERSITY_UNIT_IDS.has(id);
}

/**
 * Checks if a card or sentence ID belongs to isolated legacy university content.
 */
export function isLegacyUniversityCardId(id: string): boolean {
  if (!id) return false;
  return LEGACY_UNIVERSITY_CARD_IDS.has(id);
}

/**
 * Checks if a progress key or card ID belongs to legacy university content so it is excluded from active stats/favorites.
 */
export function isLegacyUniversityKeyOrId(keyOrId: string): boolean {
  if (!keyOrId) return false;
  if (
    LEGACY_UNIVERSITY_LESSON_IDS.has(keyOrId) ||
    LEGACY_UNIVERSITY_UNIT_IDS.has(keyOrId) ||
    LEGACY_UNIVERSITY_CARD_IDS.has(keyOrId)
  ) {
    return true;
  }
  for (const lessonId of LEGACY_UNIVERSITY_LESSON_IDS) {
    if (keyOrId === `university_${lessonId}` || keyOrId === `adv_${lessonId}`) {
      return true;
    }
  }
  for (const unitId of LEGACY_UNIVERSITY_UNIT_IDS) {
    if (keyOrId === `university_${unitId}` || keyOrId === `adv_${unitId}`) {
      return true;
    }
  }
  return false;
}
