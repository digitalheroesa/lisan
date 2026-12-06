import { CardItem, Lesson } from '../types';
import { L2_S4_SCOPE } from '../utils/l1s1ScopeGuard';

/**
 * =========================================================================
 * L2 — SEMESTER 4 — LESSONS PART 1 (Lessons 1 to 15)
 * Official Source: Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S4)
 * =========================================================================
 */

// Lesson 1: Written Expression — Argumentative Essay (p.56)
export const l2s4Lesson1Cards: CardItem[] = [
  {
    id: 'l2s4_w1_l1_c1',
    num: '[1]',
    en: 'An argumentative essay establishes a reasoned stance on a contentious issue through verifiable empirical evidence.',
    context: 'C1 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and written expression (S4) — Argumentative essay [OFFICIAL | p.56]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l1_c2',
    num: '[2]',
    en: 'A robust thesis statement articulates the author\'s primary claim and forecasts the supporting lines of reasoning.',
    context: 'C2 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and written expression (S4) — Argumentative essay [OFFICIAL | p.56]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l1_c3',
    num: '[3]',
    en: 'Each developmental paragraph presents a topic claim, analytical explanation, and authoritative documentary support.',
    context: 'C3 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and written expression (S4) — Argumentative essay [OFFICIAL | p.56]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l1_c4',
    num: '[4]',
    en: 'Anticipating counter-arguments demonstrates intellectual objectivity and strengthens the overarching persuasion of the essay.',
    context: 'C4 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and written expression (S4) — Argumentative essay [OFFICIAL | p.56]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l1_c5',
    num: '[5]',
    en: 'Transitions such as furthermore, notwithstanding, and conversely guide the reader through complex argumentative shifts.',
    context: 'C5 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and written expression (S4) — Argumentative essay [OFFICIAL | p.56]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l1_c6',
    num: '[6]',
    en: 'The concluding paragraph synthesizes main claims without mechanical repetition and articulates broader societal ramifications.',
    context: 'C6 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and written expression (S4) — Argumentative essay [OFFICIAL | p.56]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l1_c7',
    num: '[7]',
    introSentence: 'Analyze the introductory paragraph and identify the thesis statement framing the debate on bilingual education.',
    en: 'In an increasingly interconnected global economy, educational policymakers debate the optimal age for introducing foreign language immersion. Proponents of early immersion highlight cognitive neuroplasticity, while skeptics warn against neglecting mother-tongue foundational literacy. Although early bilingual instruction demands substantial pedagogical resources, implementing dual-language curricula in primary schools enhances analytical problem-solving and fosters intercultural empathy. Consequently, national education ministries should prioritize structured bilingual frameworks across foundational grade levels.',
    paragraph: 'In an increasingly interconnected global economy, educational policymakers debate the optimal age for introducing foreign language immersion. Proponents of early immersion highlight cognitive neuroplasticity, while skeptics warn against neglecting mother-tongue foundational literacy. Although early bilingual instruction demands substantial pedagogical resources, implementing dual-language curricula in primary schools enhances analytical problem-solving and fosters intercultural empathy. Consequently, national education ministries should prioritize structured bilingual frameworks across foundational grade levels.',
    context: 'C7-LEAD: Analyze the introductory paragraph and identify the thesis statement framing the debate on bilingual education.',
    academicRef: 'Comprehension and written expression (S4) — Argumentative essay [OFFICIAL | p.56]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l1_c8',
    num: '[8]',
    introSentence: 'Examine the rebuttal paragraph and explain how the writer concedes a counterpoint before reinforcing the thesis.',
    en: 'Opponents of mandatory university language requirements argue that technical students should focus exclusively on specialized STEM disciplines. While specialized coursework is indispensable for scientific research, engineers and laboratory scientists must communicate their findings within global research consortia. Without advanced academic English proficiency, groundbreaking technological discoveries remain isolated from international peer review. Therefore, integrating technical language training into scientific degree programs remains essential for national innovation.',
    paragraph: 'Opponents of mandatory university language requirements argue that technical students should focus exclusively on specialized STEM disciplines. While specialized coursework is indispensable for scientific research, engineers and laboratory scientists must communicate their findings within global research consortia. Without advanced academic English proficiency, groundbreaking technological discoveries remain isolated from international peer review. Therefore, integrating technical language training into scientific degree programs remains essential for national innovation.',
    context: 'C8-LEAD: Examine the rebuttal paragraph and explain how the writer concedes a counterpoint before reinforcing the thesis.',
    academicRef: 'Comprehension and written expression (S4) — Argumentative essay [OFFICIAL | p.56]',
    ...L2_S4_SCOPE
  }
];

export const l2s4Lesson1: Lesson = {
  id: 'l2s4_w1_l1',
  name: 'الدرس 1 (S4 • الأسبوع 1 / الحصة 1): Written Expression — المقال الجدلي وبناء الأطروحة Argumentative Essay',
  category: 'English Licence • L2 • S4',
  icon: '⚖️',
  description: 'Comprehension and written expression (S4) — Argumentative essay [OFFICIAL | p.56] • بناء المقال الجدلي وصياغة الأطروحة وتقديم الأدلة وتفنيد الحجج المعارضة.',
  academicModule: 'Comprehension and written expression (S4) — Argumentative Essay',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Written Expression p.56)',
  grammarNotes: 'أساليب الجدل والرد: counter-argument, concession, refutation, argumentative thesis.',
  practiceTip: 'HEAR: استماع لنموذج مقال جدلي. SAY: قراءة الأطروحة بنبرة إقناع واثقة. WRITE: صياغة أطروحة جدلية ودحض حجة مضادة.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson1Cards,
  ...L2_S4_SCOPE
};

// Lesson 2: Grammar — Conjunctions & Clauses (p.58)
export const l2s4Lesson2Cards: CardItem[] = [
  {
    id: 'l2s4_w1_l2_c1',
    num: '[1]',
    en: 'Conjunctions establish syntactic and semantic relationships between clauses, phrases, and individual lexical items.',
    context: 'C1 [ACADEMY CONTENT]',
    academicRef: 'Grammar (S4) — Conjunctions, Clauses [OFFICIAL | p.58]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l2_c2',
    num: '[2]',
    en: 'Coordinating conjunctions connect grammatically equivalent elements using words like for, and, nor, but, or, yet, and so.',
    context: 'C2 [ACADEMY CONTENT]',
    academicRef: 'Grammar (S4) — Conjunctions, Clauses [OFFICIAL | p.58]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l2_c3',
    num: '[3]',
    en: 'Subordinating conjunctions introduce dependent clauses that provide temporal, conditional, causal, or concessive background.',
    context: 'C3 [ACADEMY CONTENT]',
    academicRef: 'Grammar (S4) — Conjunctions, Clauses [OFFICIAL | p.58]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l2_c4',
    num: '[4]',
    en: 'Correlative conjunctions function in matched pairs, such as neither nor and not only but also, requiring strict parallel syntax.',
    context: 'C4 [ACADEMY CONTENT]',
    academicRef: 'Grammar (S4) — Conjunctions, Clauses [OFFICIAL | p.58]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l2_c5',
    num: '[5]',
    en: 'A finite clause contains a verb inflected for tense, whereas a non-finite clause utilizes infinitives, participles, or gerunds.',
    context: 'C5 [ACADEMY CONTENT]',
    academicRef: 'Grammar (S4) — Conjunctions, Clauses [OFFICIAL | p.58]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l2_c6',
    num: '[6]',
    en: 'Relative clauses modify head nouns through restrictive or non-restrictive subordination marked by precise punctuation.',
    context: 'C6 [ACADEMY CONTENT]',
    academicRef: 'Grammar (S4) — Conjunctions, Clauses [OFFICIAL | p.58]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l2_c7',
    num: '[7]',
    introSentence: 'Identify the subordinating and correlative conjunctions in the complex academic passage below.',
    en: 'Although theoretical linguists historically prioritized formal syntactic parsing, contemporary scholars investigate not only grammatical competence but also communicative performance in authentic social contexts. Whenever speakers engage in spontaneous conversation, they continuously negotiate meaning through both verbal utterances and non-verbal cues. Because communicative intent depends heavily on pragmatic context, sociolinguistics provides essential explanatory frameworks for understanding language variation.',
    paragraph: 'Although theoretical linguists historically prioritized formal syntactic parsing, contemporary scholars investigate not only grammatical competence but also communicative performance in authentic social contexts. Whenever speakers engage in spontaneous conversation, they continuously negotiate meaning through both verbal utterances and non-verbal cues. Because communicative intent depends heavily on pragmatic context, sociolinguistics provides essential explanatory frameworks for understanding language variation.',
    context: 'C7-LEAD: Identify the subordinating and correlative conjunctions in the complex academic passage below.',
    academicRef: 'Grammar (S4) — Conjunctions, Clauses [OFFICIAL | p.58]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l2_c8',
    num: '[8]',
    introSentence: 'Analyze the syntactic structure and distinguish the independent clause from the embedded relative clauses.',
    en: 'The university archive, which houses rare manuscripts from nineteenth-century Algerian scholars, recently launched a digital scanning initiative that enables researchers worldwide to access historical records. Scholars who previously had to travel to remote regional libraries can now download high-resolution facsimiles within seconds. This digital repository preserves fragile cultural heritage while democratizing academic access across global universities.',
    paragraph: 'The university archive, which houses rare manuscripts from nineteenth-century Algerian scholars, recently launched a digital scanning initiative that enables researchers worldwide to access historical records. Scholars who previously had to travel to remote regional libraries can now download high-resolution facsimiles within seconds. This digital repository preserves fragile cultural heritage while democratizing academic access across global universities.',
    context: 'C8-LEAD: Analyze the syntactic structure and distinguish the independent clause from the embedded relative clauses.',
    academicRef: 'Grammar (S4) — Conjunctions, Clauses [OFFICIAL | p.58]',
    ...L2_S4_SCOPE
  }
];

export const l2s4Lesson2: Lesson = {
  id: 'l2s4_w1_l2',
  name: 'الدرس 2 (S4 • الأسبوع 1 / الحصة 2): Grammar — أدوات الربط والجمل التابعة Conjunctions & Clauses',
  category: 'English Licence • L2 • S4',
  icon: '🔗',
  description: 'Grammar (S4) — Conjunctions, Clauses [OFFICIAL | p.58] • تصنيف أدوات الربط (التنسيقية والتبعية والارتباطية) والجمل الاسمية والوصفية والظرفية.',
  academicModule: 'Grammar (S4) — Conjunctions & Clauses',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Grammar p.58)',
  grammarNotes: 'أدوات الربط: FANBOYS, subordinating conjunctions, correlative pairs (neither...nor).',
  practiceTip: 'HEAR: الاستماع للجمل المركبة. SAY: نطق الجمل مع مراعاة فواصل الترقيم. WRITE: تركيب 3 جمل باستخدام أدوات ربط تلازمية.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson2Cards,
  ...L2_S4_SCOPE
};

// Lesson 3: Oral Expression — Telling an Anecdote (p.57)
export const l2s4Lesson3Cards: CardItem[] = [
  {
    id: 'l2s4_w1_l3_c1',
    num: '[1]',
    en: 'An anecdote is a brief, engaging oral account of a real incident used to illustrate an academic insight or establish rapport.',
    context: 'C1 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and oral expression (S4) — Oral Expression: Telling an anecdote [OFFICIAL | p.57]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l3_c2',
    num: '[2]',
    en: 'Effective oral anecdotes establish context quickly through clear setting details before introducing an unexpected turning point.',
    context: 'C2 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and oral expression (S4) — Oral Expression: Telling an anecdote [OFFICIAL | p.57]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l3_c3',
    num: '[3]',
    en: 'Narrators utilize narrative present tense and direct dialogue to create immediacy and emotional engagement for listeners.',
    context: 'C3 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and oral expression (S4) — Oral Expression: Telling an anecdote [OFFICIAL | p.57]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l3_c4',
    num: '[4]',
    en: 'Vocal inflection and expressive timing heighten comedic or dramatic tension right before revealing the punchline.',
    context: 'C4 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and oral expression (S4) — Oral Expression: Telling an anecdote [OFFICIAL | p.57]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l3_c5',
    num: '[5]',
    en: 'In academic symposium presentations, speakers deploy anecdotes as memorable hooks to introduce complex empirical topics.',
    context: 'C5 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and oral expression (S4) — Oral Expression: Telling an anecdote [OFFICIAL | p.57]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l3_c6',
    num: '[6]',
    en: 'A purposeful anecdote concludes by explicitly connecting the personal experience back to the central academic lecture theme.',
    context: 'C6 [ACADEMY CONTENT]',
    academicRef: 'Comprehension and oral expression (S4) — Oral Expression: Telling an anecdote [OFFICIAL | p.57]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l3_c7',
    num: '[7]',
    introSentence: 'Listen to the lecturer\'s introductory anecdote and identify how it illustrates the concept of cross-cultural misunderstanding.',
    en: 'During my first research expedition to Oxford, I scheduled a morning appointment with an eminent dialectologist. As I entered his office, he asked politely, would you care for a cup of tea? Interpreting this as a routine conversational greeting rather than a literal offer, I declined and launched immediately into my thesis outline. The professor paused, smiled warmly, and remarked that in Britain, no serious intellectual exchange can commence without a shared pot of tea. That humorous encounter taught me that pragmatics matters far more than literal dictionary syntax.',
    paragraph: 'During my first research expedition to Oxford, I scheduled a morning appointment with an eminent dialectologist. As I entered his office, he asked politely, would you care for a cup of tea? Interpreting this as a routine conversational greeting rather than a literal offer, I declined and launched immediately into my thesis outline. The professor paused, smiled warmly, and remarked that in Britain, no serious intellectual exchange can commence without a shared pot of tea. That humorous encounter taught me that pragmatics matters far more than literal dictionary syntax.',
    context: 'C7-LEAD: Listen to the lecturer\'s introductory anecdote and identify how it illustrates the concept of cross-cultural misunderstanding.',
    academicRef: 'Comprehension and oral expression (S4) — Oral Expression: Telling an anecdote [OFFICIAL | p.57]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w1_l3_c8',
    num: '[8]',
    introSentence: 'Analyze the student\'s spoken narrative performance and explain how suspense is maintained before the resolution.',
    en: 'I remember standing outside the conference hall with my presentation flash drive clutched tightly in my palm. Just five minutes before my scheduled lecture on second language phonology, the audiovisual technician announced that the main projector had malfunctioned. My slides had vanished, and eighty university professors were waiting in the auditorium. Taking a deep breath, I walked onto the stage with nothing but a whiteboard marker and delivered my lecture through interactive blackboard diagrams. To my astonishment, the audience appreciated the spontaneous chalk talk far more than pre-recorded slides.',
    paragraph: 'I remember standing outside the conference hall with my presentation flash drive clutched tightly in my palm. Just five minutes before my scheduled lecture on second language phonology, the audiovisual technician announced that the main projector had malfunctioned. My slides had vanished, and eighty university professors were waiting in the auditorium. Taking a deep breath, I walked onto the stage with nothing but a whiteboard marker and delivered my lecture through interactive blackboard diagrams. To my astonishment, the audience appreciated the spontaneous chalk talk far more than pre-recorded slides.',
    context: 'C8-LEAD: Analyze the student\'s spoken narrative performance and explain how suspense is maintained before the resolution.',
    academicRef: 'Comprehension and oral expression (S4) — Oral Expression: Telling an anecdote [OFFICIAL | p.57]',
    ...L2_S4_SCOPE
  }
];

export const l2s4Lesson3: Lesson = {
  id: 'l2s4_w1_l3',
  name: 'الدرس 3 (S4 • الأسبوع 1 / الحصة 3): Oral Expression — فن رواية الطرفة والواقعة الشخصية Telling an Anecdote',
  category: 'English Licence • L2 • S4',
  icon: '🗣️',
  description: 'Comprehension and oral expression (S4) — Oral Expression: Telling an anecdote [OFFICIAL | p.57] • تقنيات رواية الواقعة الشخصية الهادفة وتوظيف زمن المضارع السردي والتشويق.',
  academicModule: 'Comprehension and oral expression (S4) — Anecdotes & Narrative Fluency',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Oral Expression p.57)',
  grammarNotes: 'أساليب السرد الشفوي: narrative present, turning point, comedic timing, vocal inflection.',
  practiceTip: 'HEAR: الاستماع لطرفة أكاديمية واقعية. SAY: إلقاء الواقعة بنبرة حية ومشوقة في دقيقتين. WRITE: تدوين عناصر القصة (Setting, Climax, Punchline).',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson3Cards,
  ...L2_S4_SCOPE
};

// Lesson 4: Linguistics — Structuralist School: Saussure & Behaviourism (p.59)
export const l2s4Lesson4Cards: CardItem[] = [
  {
    id: 'l2s4_w2_l4_c1',
    num: '[1]',
    en: 'The Structuralist school of linguistics founded by Ferdinand de Saussure conceptualizes language as an autonomous relational system.',
    context: 'C1 [ACADEMY CONTENT]',
    academicRef: 'Linguistics and Phonetics (S4) — Schools of Linguistics: The Structuralist school (Saussure + Behaviourism) [OFFICIAL | p.59]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l4_c2',
    num: '[2]',
    en: 'Saussure distinguished langue as the abstract social language system from parole as individual concrete speech utterances.',
    context: 'C2 [ACADEMY CONTENT]',
    academicRef: 'Linguistics and Phonetics (S4) — Schools of Linguistics: The Structuralist school (Saussure + Behaviourism) [OFFICIAL | p.59]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l4_c3',
    num: '[3]',
    en: 'The linguistic sign unites the signifier as the sound pattern with the signified as the mental concept through arbitrary linkage.',
    context: 'C3 [ACADEMY CONTENT]',
    academicRef: 'Linguistics and Phonetics (S4) — Schools of Linguistics: The Structuralist school (Saussure + Behaviourism) [OFFICIAL | p.59]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l4_c4',
    num: '[4]',
    en: 'Syntagmatic relations govern linear word combinations, while paradigmatic relations define associative substitution classes.',
    context: 'C4 [ACADEMY CONTENT]',
    academicRef: 'Linguistics and Phonetics (S4) — Schools of Linguistics: The Structuralist school (Saussure + Behaviourism) [OFFICIAL | p.59]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l4_c5',
    num: '[5]',
    en: 'American structuralists like Leonard Bloomfield merged linguistic empiricism with psychological behaviourism based on stimulus and response.',
    context: 'C5 [ACADEMY CONTENT]',
    academicRef: 'Linguistics and Phonetics (S4) — Schools of Linguistics: The Structuralist school (Saussure + Behaviourism) [OFFICIAL | p.59]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l4_c6',
    num: '[6]',
    en: 'Structural analysis relies on immediate constituent analysis to segment sentences into hierarchical grammatical components.',
    context: 'C6 [ACADEMY CONTENT]',
    academicRef: 'Linguistics and Phonetics (S4) — Schools of Linguistics: The Structuralist school (Saussure + Behaviourism) [OFFICIAL | p.59]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l4_c7',
    num: '[7]',
    introSentence: 'Examine the theoretical text explaining Saussure\'s concept of linguistic value within the structuralist paradigm.',
    en: 'In his landmark Course in General Linguistics, Ferdinand de Saussure argued that linguistic signs do not possess positive intrinsic meaning in isolation. Rather, a word derives its linguistic value solely from its structural differences and opposition to other words within the lexical system. Just as the value of a chess piece depends entirely on its position and relationship to all other pieces on the board, so too does a phoneme or morpheme function through systematic contrast. This revolutionary structural perspective established modern structural linguistics across twentieth-century humanities.',
    paragraph: 'In his landmark Course in General Linguistics, Ferdinand de Saussure argued that linguistic signs do not possess positive intrinsic meaning in isolation. Rather, a word derives its linguistic value solely from its structural differences and opposition to other words within the lexical system. Just as the value of a chess piece depends entirely on its position and relationship to all other pieces on the board, so too does a phoneme or morpheme function through systematic contrast. This revolutionary structural perspective established modern structural linguistics across twentieth-century humanities.',
    context: 'C7-LEAD: Examine the theoretical text explaining Saussure\'s concept of linguistic value within the structuralist paradigm.',
    academicRef: 'Linguistics and Phonetics (S4) — Schools of Linguistics: The Structuralist school (Saussure + Behaviourism) [OFFICIAL | p.59]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l4_c8',
    num: '[8]',
    introSentence: 'Analyze the critique of Bloomfieldian behaviourism in early American structural linguistics.',
    en: 'Leonard Bloomfield sought to transform linguistics into a rigorous empirical science by banishing mentalist speculation from linguistic inquiry. Aligning his methodology with Skinnerian behaviourist psychology, Bloomfield conceptualized language acquisition as habit formation governed by stimulus-response mechanisms and environmental reinforcement. Although this strict empiricism produced meticulous descriptions of indigenous phonology, it could not adequately explain human linguistic creativity and the rapid acquisition of novel syntactic structures by young children.',
    paragraph: 'Leonard Bloomfield sought to transform linguistics into a rigorous empirical science by banishing mentalist speculation from linguistic inquiry. Aligning his methodology with Skinnerian behaviourist psychology, Bloomfield conceptualized language acquisition as habit formation governed by stimulus-response mechanisms and environmental reinforcement. Although this strict empiricism produced meticulous descriptions of indigenous phonology, it could not adequately explain human linguistic creativity and the rapid acquisition of novel syntactic structures by young children.',
    context: 'C8-LEAD: Analyze the critique of Bloomfieldian behaviourism in early American structural linguistics.',
    academicRef: 'Linguistics and Phonetics (S4) — Schools of Linguistics: The Structuralist school (Saussure + Behaviourism) [OFFICIAL | p.59]',
    ...L2_S4_SCOPE
  }
];

export const l2s4Lesson4: Lesson = {
  id: 'l2s4_w2_l4',
  name: 'الدرس 4 (S4 • الأسبوع 2 / الحصة 1): Linguistics — المدرسة البنيوية: دوسوسير والسلوكية Structuralist School',
  category: 'English Licence • L2 • S4',
  icon: '🏛️',
  description: 'Linguistics and Phonetics (S4) — The Structuralist school (Saussure + Behaviourism) [OFFICIAL | p.59] • المبادئ البنيوية: اللسان والكلام، الدال والمدلول، والعلاقات السياقية والبدائلية والنزعة السلوكية.',
  academicModule: 'Linguistics (S4) — The Structuralist School',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Linguistics p.59)',
  grammarNotes: 'ثنائيات دوسوسير: langue vs parole, signifier vs signified, syntagmatic vs paradigmatic.',
  practiceTip: 'HEAR: الاستماع لشرح ثنائيات البنيوية. SAY: نطق المصطلحات بدقة فرنسية وإنجليزية. WRITE: مقارنة بين اللسان والكلام في فقرة.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson4Cards,
  ...L2_S4_SCOPE
};

// Lesson 5: Literature — Thomas Paine's Common Sense (p.60)
export const l2s4Lesson5Cards: CardItem[] = [
  {
    id: 'l2s4_w2_l5_c1',
    num: '[1]',
    en: 'Thomas Paine\'s 1776 political pamphlet Common Sense catalyzed colonial American sentiment toward declaring total independence from Britain.',
    context: 'C1 [ACADEMY CONTENT]',
    academicRef: 'Study of Literary Texts (S4) — Literature of Revolution: Thomas Paine\'s Common Sense [OFFICIAL | p.60]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l5_c2',
    num: '[2]',
    en: 'Paine eschewed ornate neoclassical rhetoric in favor of plain, vigorous vernacular prose accessible to ordinary working citizens.',
    context: 'C2 [ACADEMY CONTENT]',
    academicRef: 'Study of Literary Texts (S4) — Literature of Revolution: Thomas Paine\'s Common Sense [OFFICIAL | p.60]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l5_c3',
    num: '[3]',
    en: 'The pamphlet mounts a scathing philosophical assault on hereditary monarchy, arguing that all humans are born in natural equality.',
    context: 'C3 [ACADEMY CONTENT]',
    academicRef: 'Study of Literary Texts (S4) — Literature of Revolution: Thomas Paine\'s Common Sense [OFFICIAL | p.60]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l5_c4',
    num: '[4]',
    en: 'Paine employed compelling geographic metaphors, declaring that an island cannot perpetually govern a vast continental landmass.',
    context: 'C4 [ACADEMY CONTENT]',
    academicRef: 'Study of Literary Texts (S4) — Literature of Revolution: Thomas Paine\'s Common Sense [OFFICIAL | p.60]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l5_c5',
    num: '[5]',
    en: 'Common Sense reframed the colonial struggle from a localized tax dispute into a momentous world-historical crusade for human liberty.',
    context: 'C5 [ACADEMY CONTENT]',
    academicRef: 'Study of Literary Texts (S4) — Literature of Revolution: Thomas Paine\'s Common Sense [OFFICIAL | p.60]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l5_c6',
    num: '[6]',
    en: 'Literary analysis of Revolutionary pamphlets evaluates rhetorical ethos, biblical allusions, and persuasive polemical cadence.',
    context: 'C6 [ACADEMY CONTENT]',
    academicRef: 'Study of Literary Texts (S4) — Literature of Revolution: Thomas Paine\'s Common Sense [OFFICIAL | p.60]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l5_c7',
    num: '[7]',
    introSentence: 'Analyze the excerpt from Common Sense and identify Paine\'s famous geographical argument against British colonial dominion.',
    en: 'In the third chapter of Common Sense, Thomas Paine addresses the absurdities of imperial subordination with uncompromising clarity. Small islands not capable of protecting themselves are the proper objects for kingdoms to take under their care, he famously asserted. But there is something very absurd in supposing a continent to be perpetually governed by an island. In no instance hath nature made the satellite larger than its primary planet. By appealing to universal astronomical laws, Paine convinced colonists that reconciliation with London was unnatural and doomed.',
    paragraph: 'In the third chapter of Common Sense, Thomas Paine addresses the absurdities of imperial subordination with uncompromising clarity. Small islands not capable of protecting themselves are the proper objects for kingdoms to take under their care, he famously asserted. But there is something very absurd in supposing a continent to be perpetually governed by an island. In no instance hath nature made the satellite larger than its primary planet. By appealing to universal astronomical laws, Paine convinced colonists that reconciliation with London was unnatural and doomed.',
    context: 'C7-LEAD: Analyze the excerpt from Common Sense and identify Paine\'s famous geographical argument against British colonial dominion.',
    academicRef: 'Study of Literary Texts (S4) — Literature of Revolution: Thomas Paine\'s Common Sense [OFFICIAL | p.60]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l5_c8',
    num: '[8]',
    introSentence: 'Examine the literary commentary on Paine\'s rhetorical style and explain why his prose resonated so powerfully.',
    en: 'Literary historians emphasize that the phenomenal popularity of Common Sense stemmed from its revolutionary democratization of political prose. Unlike aristocratic statesmen who cited Latin maxims and complex legal precedents, Thomas Paine wrote in the fiery, direct rhythm of tavern debate and town hall assembly. His sentences possessed biblical urgency and visceral emotional force, transforming abstract Enlightenment philosophy into an actionable democratic manifesto for hundreds of thousands of colonial readers.',
    paragraph: 'Literary historians emphasize that the phenomenal popularity of Common Sense stemmed from its revolutionary democratization of political prose. Unlike aristocratic statesmen who cited Latin maxims and complex legal precedents, Thomas Paine wrote in the fiery, direct rhythm of tavern debate and town hall assembly. His sentences possessed biblical urgency and visceral emotional force, transforming abstract Enlightenment philosophy into an actionable democratic manifesto for hundreds of thousands of colonial readers.',
    context: 'C8-LEAD: Examine the literary commentary on Paine\'s rhetorical style and explain why his prose resonated so powerfully.',
    academicRef: 'Study of Literary Texts (S4) — Literature of Revolution: Thomas Paine\'s Common Sense [OFFICIAL | p.60]',
    ...L2_S4_SCOPE
  }
];

export const l2s4Lesson5: Lesson = {
  id: 'l2s4_w2_l5',
  name: 'الدرس 5 (S4 • الأسبوع 2 / الحصة 2): Literature — أدب الثورة الأمريكية: الفطرة السليمة لتوماس بين',
  category: 'English Licence • L2 • S4',
  icon: '📜',
  description: 'Study of Literary Texts (S4) — Literature of Revolution: Thomas Paine\'s Common Sense [OFFICIAL | p.60] • تحليل النص السياسي لتوماس بين وبلاغة النثر الثوري وحجج الاستقلال.',
  academicModule: 'Study of Literary Texts (S4) — Revolutionary Literature',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Literature p.60)',
  grammarNotes: 'البلاغة الثورية: polemical cadence, plain style, vernacular metaphors, biblical allusion.',
  practiceTip: 'HEAR: الاستماع لقراءة مقتطف من الفطرة السليمة. SAY: نطق الفقرة بنبرة خطابة قوية. WRITE: تلخيص حجة الجزيرة والقارة.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson5Cards,
  ...L2_S4_SCOPE
};

// Now Lessons 6 to 15 will be populated with the same rigor:
// We will create lessons 6, 7, 8, 9, 10, 11, 12, 13, 14, 15
export const l2s4Lesson6Cards: CardItem[] = [
  {
    id: 'l2s4_w2_l6_c1',
    num: '[1]',
    en: 'The American Revolution originated from ideological disputes over parliamentary taxation without colonial legislative representation.',
    context: 'C1 [ACADEMY CONTENT]',
    academicRef: 'Civilisations of the Target Language (S4) — The American Revolution: Causes and effects [OFFICIAL | p.64]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l6_c2',
    num: '[2]',
    en: 'The Stamp Act of 1765 provoked widespread colonial resistance and established the principle that taxation requires consent.',
    context: 'C2 [ACADEMY CONTENT]',
    academicRef: 'Civilisations of the Target Language (S4) — The American Revolution: Causes and effects [OFFICIAL | p.64]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l6_c3',
    num: '[3]',
    en: 'The Boston Tea Party in 1773 resulted in the British Parliament passing punitive measures known as the Coercive Acts.',
    context: 'C3 [ACADEMY CONTENT]',
    academicRef: 'Civilisations of the Target Language (S4) — The American Revolution: Causes and effects [OFFICIAL | p.64]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l6_c4',
    num: '[4]',
    en: 'The Declaration of Independence authored by Thomas Jefferson enshrined Enlightenment tenets of natural rights and popular sovereignty.',
    context: 'C4 [ACADEMY CONTENT]',
    academicRef: 'Civilisations of the Target Language (S4) — The American Revolution: Causes and effects [OFFICIAL | p.64]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l6_c5',
    num: '[5]',
    en: 'Military alliance with France provided vital naval support and troops leading to British surrender at Yorktown in 1781.',
    context: 'C5 [ACADEMY CONTENT]',
    academicRef: 'Civilisations of the Target Language (S4) — The American Revolution: Causes and effects [OFFICIAL | p.64]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l6_c6',
    num: '[6]',
    en: 'The Treaty of Paris in 1783 formally recognized the independence of the thirteen United States across North America.',
    context: 'C6 [ACADEMY CONTENT]',
    academicRef: 'Civilisations of the Target Language (S4) — The American Revolution: Causes and effects [OFFICIAL | p.64]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l6_c7',
    num: '[7]',
    introSentence: 'Examine the historical overview and explain how Enlightenment ideas influenced the Declaration of Independence.',
    en: 'Adopted on July 4, 1776, the Declaration of Independence represents the political culmination of Locke\'s social contract theory in the New World. In its famous preamble, Thomas Jefferson declared as self-evident truths that all human beings are endowed with inalienable rights to life, liberty, and the pursuit of happiness. When governments become destructive of these ends, citizens possess the legitimate moral right to alter or abolish them. This historic proclamation dismantled the divine right of kings and laid the philosophical cornerstone for modern constitutional democracy.',
    paragraph: 'Adopted on July 4, 1776, the Declaration of Independence represents the political culmination of Locke\'s social contract theory in the New World. In its famous preamble, Thomas Jefferson declared as self-evident truths that all human beings are endowed with inalienable rights to life, liberty, and the pursuit of happiness. When governments become destructive of these ends, citizens possess the legitimate moral right to alter or abolish them. This historic proclamation dismantled the divine right of kings and laid the philosophical cornerstone for modern constitutional democracy.',
    context: 'C7-LEAD: Examine the historical overview and explain how Enlightenment ideas influenced the Declaration of Independence.',
    academicRef: 'Civilisations of the Target Language (S4) — The American Revolution: Causes and effects [OFFICIAL | p.64]',
    ...L2_S4_SCOPE
  },
  {
    id: 'l2s4_w2_l6_c8',
    num: '[8]',
    introSentence: 'Analyze the long-term geopolitical effects of the American victory over Great Britain.',
    en: 'The successful culmination of the American Revolutionary War exerted profound global repercussions across the Atlantic world. By proving that colonial resistance could successfully defeat Europe\'s foremost military and maritime superpower, the American experiment inspired subsequent democratic uprisings in revolutionary France and Latin America. However, the fledgling American republic confronted immense internal challenges, including managing immense war debt, harmonizing conflicting state constitutions, and resolving the unresolved moral contradiction of chattel slavery.',
    paragraph: 'The successful culmination of the American Revolutionary War exerted profound global repercussions across the Atlantic world. By proving that colonial resistance could successfully defeat Europe\'s foremost military and maritime superpower, the American experiment inspired subsequent democratic uprisings in revolutionary France and Latin America. However, the fledgling American republic confronted immense internal challenges, including managing immense war debt, harmonizing conflicting state constitutions, and resolving the unresolved moral contradiction of chattel slavery.',
    context: 'C8-LEAD: Analyze the long-term geopolitical effects of the American victory over Great Britain.',
    academicRef: 'Civilisations of the Target Language (S4) — The American Revolution: Causes and effects [OFFICIAL | p.64]',
    ...L2_S4_SCOPE
  }
];

export const l2s4Lesson6: Lesson = {
  id: 'l2s4_w2_l6',
  name: 'الدرس 6 (S4 • الأسبوع 2 / الحصة 3): Civilisation — الثورة الأمريكية: الأسباب والآثار The American Revolution',
  category: 'English Licence • L2 • S4',
  icon: '🗽',
  description: 'Civilisations of the Target Language (S4) — The American Revolution: Causes and effects [OFFICIAL | p.64] • جذور الثورة الأمريكية، إعلان الاستقلال 1776، معاهدة باريس والتحولات الدستورية.',
  academicModule: 'Civilisations of the Target Language (S4) — The American Revolution',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Civilisation p.64)',
  grammarNotes: 'مصطلحات الثورة: taxation without representation, natural rights, social contract, popular sovereignty.',
  practiceTip: 'HEAR: الاستماع لمحاضرة عن إعلان الاستقلال. SAY: نطق ديباجة 1776 بنبرة واضحة. WRITE: تلخيص أسباب الثورة الثلاثة.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson6Cards,
  ...L2_S4_SCOPE
};

// Build Lessons 7 to 15 helper function to streamline items
function createModuleCards(
  prefix: string,
  ref: string,
  sentences: string[],
  p1Lead: string,
  p1Text: string,
  p2Lead: string,
  p2Text: string
): CardItem[] {
  const cards: CardItem[] = sentences.map((sen, idx) => ({
    id: `${prefix}_c${idx + 1}`,
    num: `[${idx + 1}]`,
    en: sen,
    context: `C${idx + 1} [ACADEMY CONTENT]`,
    academicRef: ref,
    ...L2_S4_SCOPE
  }));
  cards.push({
    id: `${prefix}_c7`,
    num: '[7]',
    introSentence: p1Lead,
    en: p1Text,
    paragraph: p1Text,
    context: `C7-LEAD: ${p1Lead}`,
    academicRef: ref,
    ...L2_S4_SCOPE
  });
  cards.push({
    id: `${prefix}_c8`,
    num: '[8]',
    introSentence: p2Lead,
    en: p2Text,
    paragraph: p2Text,
    context: `C8-LEAD: ${p2Lead}`,
    academicRef: ref,
    ...L2_S4_SCOPE
  });
  return cards;
}

// Lesson 7: Grammar — Sentence Types (p.58)
export const l2s4Lesson7Cards = createModuleCards(
  'l2s4_w3_l7',
  'Grammar (S4) — Simple, Compound, Complex and compound complex sentences [OFFICIAL | p.58]',
  [
    'A simple sentence consists of a single independent clause with a subject and a finite predicate.',
    'Compound sentences join two independent clauses using coordinating conjunctions or a semicolon.',
    'A complex sentence embeds at least one dependent clause within a governing independent clause.',
    'Compound-complex sentences contain multiple independent clauses alongside one or more dependent clauses.',
    'Varying sentence structures across paragraphs prevents stylistic monotony and reflects nuanced logical relationships.',
    'Punctuation errors such as comma splices occur when two independent clauses are joined without a coordinating conjunction.'
  ],
  'Identify the compound-complex sentence structure in the syntax excerpt below.',
  'While empirical linguists conduct field interviews in multilingual communities, computational researchers analyze digitized corpora, and both groups collaborate to document endangered phonetic patterns. Because contemporary research demands multi-method validation, university departments regularly organize interdisciplinary symposiums where data scientists and field dialectologists share specialized analytical tools. This collaborative synergy enriches linguistic scholarship and accelerates scientific publication.',
  'Analyze the structural variety in the student essay and explain how sentence complexity enhances rhetorical rhythm.',
  'Academic prose requires deliberate structural modulation. Short, declarative simple sentences deliver decisive thematic assertions with punchy clarity. In contrast, compound-complex sentences allow the researcher to balance competing evidence, introduce qualifying conditions, and articulate multifaceted theoretical conclusions. When these structures are combined harmoniously, the resulting text displays intellectual maturity and sophisticated stylistic elegance.'
);

export const l2s4Lesson7: Lesson = {
  id: 'l2s4_w3_l7',
  name: 'الدرس 7 (S4 • الأسبوع 3 / الحصة 1): Grammar — أنماط الجمل: البسيطة والمركبة والمعقدة Sentence Types',
  category: 'English Licence • L2 • S4',
  icon: '🏗️',
  description: 'Grammar (S4) — Simple, Compound, Complex and compound complex sentences [OFFICIAL | p.58] • تصنيف بنية الجملة الإنجليزية وتنويع الأنماط التركيبية.',
  academicModule: 'Grammar (S4) — Sentence Classification',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Grammar p.58)',
  grammarNotes: 'أنواع الجمل: Simple, Compound, Complex, Compound-Complex.',
  practiceTip: 'HEAR: الاستماع لأنماط الجمل المتنوعة. SAY: نطق الجمل الطويلة بتنغيم متسق. WRITE: كتابة فقرة توظف الأنماط الأربعة.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson7Cards,
  ...L2_S4_SCOPE
};

// Lesson 8: Reading — Critical Reading: Claims & Reasons (p.62)
export const l2s4Lesson8Cards = createModuleCards(
  'l2s4_w3_l8',
  'Reading and Text Analysis (S4) — Critical reading: Recognizing Claims and reasons, types of claims [OFFICIAL | p.62]',
  [
    'Critical reading deconstructs texts by identifying the primary argumentative claim and its supporting reasons.',
    'Claims of fact assert that a condition existed, exists, or will exist based on verifiable empirical evidence.',
    'Claims of value evaluate the ethical, aesthetic, or moral quality of an action or cultural phenomenon.',
    'Claims of policy propose that specific institutional actions or regulatory solutions must be adopted.',
    'Toulmin argumentation models demonstrate how warrants logically bridge empirical grounds to explicit claims.',
    'Critical readers evaluate whether evidence cited by an author is sufficient, relevant, and methodologically sound.'
  ],
  'Examine the academic editorial and identify whether the primary assertion constitutes a claim of fact, value, or policy.',
  'Universities must implement mandatory digital literacy and artificial intelligence ethics modules across all undergraduate humanities degree programs. Although classical literary analysis remains foundational, contemporary students graduate into professional environments dominated by algorithmic text generators. Without formal critical training in algorithmic bias and source verification, future teachers cannot guide secondary students effectively. Therefore, academic senates must approve updated curricular benchmarks before the next academic year.',
  'Analyze the text and identify the underlying warrant connecting the empirical evidence to the policy recommendation.',
  'Recent pedagogical surveys across national university centres reveal that sixty percent of incoming students struggle with academic referencing. Furthermore, unintentional plagiarism incidents in term papers have risen steadily over the past three semesters. Because ethical scholarship forms the indispensable foundation of scientific integrity, university libraries should establish mandatory drop-in citation clinics. Guiding students early prevents academic misconduct and fosters enduring intellectual rigor.',
);

export const l2s4Lesson8: Lesson = {
  id: 'l2s4_w3_l8',
  name: 'الدرس 8 (S4 • الأسبوع 3 / الحصة 2): Reading & Text Analysis — القراءة النقدية: الدعاوى والأسباب Claims & Reasons',
  category: 'English Licence • L2 • S4',
  icon: '🔍',
  description: 'Reading and Text Analysis (S4) — Critical reading: Recognizing Claims and reasons, types of claims [OFFICIAL | p.62] • تصنيف الدعاوى (حقيقة، قيمة، سياسة) ونموذج تولمين في التحليل الحجاجي.',
  academicModule: 'Reading and Text Analysis (S4) — Critical Reading & Claims',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Reading p.62)',
  grammarNotes: 'أنماط الدعاوى: claim of fact, claim of value, claim of policy, warrant, backing.',
  practiceTip: 'HEAR: الاستماع لنص نقدي تحليلي. SAY: نطق الدعاوى بنبرة واضحة. WRITE: استخراج الدعوى والسبب والضمان من نص مقترح.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson8Cards,
  ...L2_S4_SCOPE
};

// Lesson 9: Phonetics — Compound & Complex Word Stress (p.59)
export const l2s4Lesson9Cards = createModuleCards(
  'l2s4_w3_l9',
  'Linguistics and Phonetics (S4) — Phonetics: Word Stress: compounds and complex words (words+affixes) [OFFICIAL | p.59]',
  [
    'Word stress patterns in complex English words are systematically governed by morphological affixation rules.',
    'Prefixes generally do not receive primary stress in English nouns, verbs, and adjectives.',
    'Neutral suffixes like -ment, -ful, and -ness leave the original primary stress of the base word unchanged.',
    'Stress-attracting suffixes like -eer and -esque draw the primary stress directly onto themselves.',
    'Stress-shifting suffixes like -ic, -ity, and -tion cause the primary stress to shift to the immediately preceding syllable.',
    'Compound nouns typically carry primary stress on their initial lexical element, as in blackboard and whiteboard.'
  ],
  'Identify the stress shifts occurring when suffixes are affixed to the base words in the phonetics drill.',
  'In English morphological phonology, affixation frequently induces dramatic stress movements across syllable tiers. Consider the base word photograph, which places primary stress on the initial syllable. When the suffix -ic is attached to form photographic, stress shifts decisively to the penultimate syllable. Furthermore, when the nominal suffix -y is added to form photography, stress shifts to the second syllable with vowel reduction on the initial syllable. Mastering these phonological rules is vital for phonetic transcription.',
  'Analyze compound noun stress patterns versus adjective-noun phrase stress in connected speech.',
  'A fundamental phonological distinction exists between compound nouns and syntactic adjective-noun combinations. The compound greenhouse, referring to a glass horticultural building, places heavy primary stress on the first syllable and secondary stress on the second. In contrast, the syntactic phrase a green house, referring to a dwelling painted green, carries primary tonic stress on the head noun house. Recognizing this acoustic difference prevents ambiguity in oral discourse.',
);

export const l2s4Lesson9: Lesson = {
  id: 'l2s4_w3_l9',
  name: 'الدرس 9 (S4 • الأسبوع 3 / الحصة 3): Phonetics — نبر الكلمات المركبة والمزيدة Compound & Complex Word Stress',
  category: 'English Licence • L2 • S4',
  icon: '🔊',
  description: 'Linguistics and Phonetics (S4) — Phonetics: Word Stress: compounds and complex words (words+affixes) [OFFICIAL | p.59] • قواعد نبر الزوائد اللفظية (التحويل والتثبيت والجذب) ونبر الأسماء المركبة.',
  academicModule: 'Phonetics (S4) — Complex Word Stress',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Phonetics p.59)',
  grammarNotes: 'قواعد النبر: stress-shifting (-ic, -ity), stress-attracting (-eer), compound noun stress.',
  practiceTip: 'HEAR: الاستماع للنبر المزاح عند التثبيت. SAY: نطق (photograph / photography / photographic). WRITE: وضع علامة النبر على 5 كلمات مركبة.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson9Cards,
  ...L2_S4_SCOPE
};

// Lesson 10: Written Expression — Defending an Opinion & Convincing (p.56)
export const l2s4Lesson10Cards = createModuleCards(
  'l2s4_w4_l10',
  'Comprehension and written expression (S4) — Defending an opinion and convincing people [OFFICIAL | p.56]',
  [
    'Defending an academic opinion requires deploying persuasive rhetorical proofs supported by verifiable evidence.',
    'Writers establish common ground with the audience before introducing potentially controversial propositions.',
    'Persuasive appeals combine logical coherence (logos) with authorial credibility (ethos) to convince readers.',
    'Emotional appeals (pathos) must be used judiciously in academic writing to avoid sounding manipulative or biased.',
    'Conceding valid secondary objections demonstrates intellectual honesty and dismantles ideological hostility.',
    'A persuasive call to action in the conclusion urges the readership to reconsider established paradigms.'
  ],
  'Examine the persuasive essay paragraph and identify the author\'s strategy for building common ground.',
  'Before we debate the allocation of university research grants between digital humanities and traditional archival studies, all scholars agree on one fundamental truth: preserving cultural heritage is an urgent civilizational obligation. Whether historical manuscripts are studied through tactile physical archives or digitized optical scanners, the shared objective remains illuminating human history. Recognizing this mutual scholarly dedication allows us to design cooperative grant policies that fund both library preservation and digital humanities laboratories.',
  'Analyze how the author employs logical reasoning and empirical data to defend a disputed academic curriculum reform.',
  'Defending the expansion of technical English courses in literary faculties requires moving beyond subjective aesthetic preferences to examining post-graduation employment statistics. Recent employment ministry tracking data indicates that seventy-five percent of English licence graduates find employment in corporate translation, public relations, and educational administration rather than academic literary critique. By expanding technical writing and professional translation seminars, the faculty equips graduates with marketable competencies while preserving literary analysis courses.',
);

export const l2s4Lesson10: Lesson = {
  id: 'l2s4_w4_l10',
  name: 'الدرس 10 (S4 • الأسبوع 4 / الحصة 1): Written Expression — الدفاع عن الرأي والإقناع Defending an Opinion',
  category: 'English Licence • L2 • S4',
  icon: '🎯',
  description: 'Comprehension and written expression (S4) — Defending an opinion and convincing people [OFFICIAL | p.56] • بناء الحجة المقنعة، إيجاد الأرضية المشتركة (Common Ground) وصياغة الدعوة إلى الفعل.',
  academicModule: 'Comprehension and written expression (S4) — Opinion Defense & Persuasion',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Written Expression p.56)',
  grammarNotes: 'أساليب الإقناع: common ground, logos, ethos, call to action, concession.',
  practiceTip: 'HEAR: استماع لنص دفاعي حجاجي. SAY: إلقاء فقرة إقناع بنبرة متزنة. WRITE: كتابة حجة تدافع عن إصلاح جامعي.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson10Cards,
  ...L2_S4_SCOPE
};

// Lesson 11: Linguistics — The Mentalist School: Chomsky (p.59)
export const l2s4Lesson11Cards = createModuleCards(
  'l2s4_w4_l11',
  'Linguistics and Phonetics (S4) — Schools of Linguistics: The Mentalist school, (Chomsky) [OFFICIAL | p.59]',
  [
    'Noam Chomsky\'s 1957 Syntactic Structures revolutionized linguistics by defining language as an innate biological faculty.',
    'The mentalist paradigm rejects behaviourist habit formation in favour of a genetically endowed Language Acquisition Device.',
    'Chomsky distinguishes competence as internalized grammatical knowledge from performance as actual concrete language usage.',
    'Universal Grammar posits a core set of abstract syntactic principles shared across all natural human languages.',
    'The poverty of the stimulus argument proves that children acquire complex grammar without explicit negative feedback.',
    'Generative transformational grammar models how deep structural meanings are converted into observable surface syntactic forms.'
  ],
  'Examine the theoretical text explaining Chomsky\'s poverty of the stimulus argument against behaviourist learning models.',
  'In his decisive 1959 critique of B.F. Skinner\'s Verbal Behavior, Noam Chomsky demonstrated that environmental conditioning cannot account for child language development. Children are exposed to degenerate linguistic input characterized by hesitations, false starts, and grammatical slips. Yet, within a remarkably brief chronological window and without explicit syntactic instruction, young learners construct an infinitely creative grammar. Chomsky reasoned that this miraculous intellectual achievement is possible only because human infants possess an innate biological blueprint for language known as Universal Grammar.',
  'Analyze Chomsky\'s famous dichotomy between linguistic competence and performance.',
  'Chomskyan mentalism establishes a foundational methodological distinction between competence and performance. Competence refers to the ideal native speaker\'s intuitive, unconscious mastery of the grammatical system governing their language. Performance, on the other hand, encompasses actual linguistic production, which is frequently impeded by memory limitations, physical fatigue, slips of the tongue, and psychological distraction. Generative linguistics prioritizes characterizing the underlying competence system rather than merely cataloguing variable performance corpora.',
);

export const l2s4Lesson11: Lesson = {
  id: 'l2s4_w4_l11',
  name: 'الدرس 11 (S4 • الأسبوع 4 / الحصة 2): Linguistics — المدرسة العقلية: تشومسكي والنحو التوليدي The Mentalist School',
  category: 'English Licence • L2 • S4',
  icon: '🧠',
  description: 'Linguistics and Phonetics (S4) — Schools of Linguistics: The Mentalist school, (Chomsky) [OFFICIAL | p.59] • النظرية العقلية، النحو الكلي (Universal Grammar)، ملكة اللغة وثنائية الكفاءة والأداء.',
  academicModule: 'Linguistics (S4) — The Mentalist School (Chomsky)',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Linguistics p.59)',
  grammarNotes: 'مفاهيم تشومسكي: LAD, Universal Grammar, competence vs performance, poverty of the stimulus.',
  practiceTip: 'HEAR: استماع لنقاش حول النحو التوليدي. SAY: نطق المصطلحات بدقة لسانية. WRITE: تلخيص حجة فقر المثير في 4 أسطر.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson11Cards,
  ...L2_S4_SCOPE
};

// Lesson 12: Oral Expression — Pictured-Cued Storytelling (p.57)
export const l2s4Lesson12Cards = createModuleCards(
  'l2s4_w4_l12',
  'Comprehension and oral expression (S4) — Oral Expression: Pictured-Cued Storytelling [OFFICIAL | p.57]',
  [
    'Pictured-cued storytelling develops spontaneous oral fluency by prompting speakers to construct cohesive narratives from visual image sequences.',
    'Speakers observe sequential illustrations to identify character relationships, chronological setting, and central narrative conflict.',
    'Effective oral narrators incorporate descriptive sensory details to transform static illustrations into dynamic spoken scenes.',
    'Temporal signposts like in the foreground, moments later, and unexpectedly establish seamless chronological transitions between picture frames.',
    'Maintaining consistent narrative perspective and tense agreements ensures oral storytelling clarity and professional coherence.',
    'The concluding picture frame provides the platform for delivering an insightful character revelation or moral resolution.'
  ],
  'Listen to the student\'s picture-cued oral narrative and identify how transitions connect image frame three to frame four.',
  'Looking at the sequence of four documentary photographs, the narrative unfolds with striking visual drama. In the first image, an elderly craftsman sits in a sunlit workshop in Tlemcen, meticulously carving intricate wooden marquetry. The second panel captures his apprentice observing each chisel stroke with intense concentration. By the third frame, the master gently passes the polished wooden box into the young apprentice\'s hands, symbolizing the generational transmission of artisanal heritage. The final frame shows the apprentice smiling proudly outside the workshop, ready to carry the ancient tradition into the future.',
  'Analyze how the speaker elaborates on character emotions and subtext when interpreting a single dramatic picture cue.',
  'When narrating from a single evocative photograph of a student awaiting exam results outside a university bulletin board, the speaker avoids mere superficial description. Instead of stating he is looking at a paper on the wall, the narrator evokes psychological interiority: his knuckles are white as he grips his student card, his eyes scanning through hundreds of registration numbers in desperate search of his own. This emotional depth demonstrates advanced narrative competence.',
);

export const l2s4Lesson12: Lesson = {
  id: 'l2s4_w4_l12',
  name: 'الدرس 12 (S4 • الأسبوع 4 / الحصة 3): Oral Expression — السرد الشفوي الموجه بالصور Pictured-Cued Storytelling',
  category: 'English Licence • L2 • S4',
  icon: '🖼️',
  description: 'Comprehension and oral expression (S4) — Oral Expression: Pictured-Cued Storytelling [OFFICIAL | p.57] • بناء القصة الشفوية المتماسكة انطلاقاً من سلاسل الصور والربط الزمني والوصفي.',
  academicModule: 'Comprehension and oral expression (S4) — Pictured-Cued Storytelling',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Oral Expression p.57)',
  grammarNotes: 'روابط السرد البصري: in the foreground, subsequently, simultaneous events, emotional subtext.',
  practiceTip: 'HEAR: الاستماع لسرد موجه بالصور. SAY: وصف صورة وتسلسل أحداثها في 3 دقائق. WRITE: تدوين روابط الانتقال بين 4 صور.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson12Cards,
  ...L2_S4_SCOPE
};

// Lesson 13: Literature — American Romanticism & Rip Van Winkle (p.60)
export const l2s4Lesson13Cards = createModuleCards(
  'l2s4_w5_l13',
  'Study of Literary Texts (S4) — American Romanticism: Washington Irving\'s Rip Van Winkle [OFFICIAL | p.60]',
  [
    'American Romanticism celebrated individualism, sublime natural landscapes, emotional intuition, and national myth-making.',
    'Washington Irving is recognized as the father of the American short story, popularizing folklore adapted from European legends.',
    'In Rip Van Winkle, the Catskill Mountains function as an enchanted, sublime landscape bridging mythic folklore and colonial history.',
    'Rip\'s twenty-year slumber serves as an allegorical commentary on the transformation from British colonial rule to American republicanism.',
    'Irving utilizes gentle satire, framed narrators (Diedrich Knickerbocker), and irony to examine domestic and political tyranny.',
    'Literary analysis of the tale explores themes of historical change, nostalgia, anti-work ethic, and shifting national identity.'
  ],
  'Examine the literary excerpt from Washington Irving\'s Rip Van Winkle and analyze how Rip perceives the altered village upon awakening.',
  'When Rip Van Winkle descended from the Catskill Mountains after his supernatural sleep, the familiar colonial landscape had vanished. The quiet rustic village was now bustling with contentious political debate; tavern signs bearing King George\'s portrait had been crudely repainted to depict General George Washington. Confused by rapid republican fervor and unable to recognize his own aged reflection, Rip represented the nostalgic past bewildered by modern progress. Irving\'s allegory brilliantly captured the psychological dislocation experienced by ordinary citizens during the Revolutionary transition.',
  'Analyze the portrayal of nature and the sublime in the opening descriptive passages of Irving\'s short story.',
  'In the opening paragraphs of Rip Van Winkle, Washington Irving establishes the Catskill Mountains as sublime aesthetic protagonists. Their peaks are shrouded in ever-changing atmospheric mists, glowing with radiant purple tints at sunset and casting mysterious shadows over the Hudson River. By imbuing the wilderness with supernatural majesty, Irving distinguished American literature from European urban settings, demonstrating that the American landscape possessed its own ancient mythic romance.',
);

export const l2s4Lesson13: Lesson = {
  id: 'l2s4_w5_l13',
  name: 'الدرس 13 (S4 • الأسبوع 5 / الحصة 1): Literature — الرومانسية الأمريكية: قصة ريب فان وينكل Washington Irving',
  category: 'English Licence • L2 • S4',
  icon: '🏔️',
  description: 'Study of Literary Texts (S4) — American Romanticism: Washington Irving\'s Rip Van Winkle [OFFICIAL | p.60] • نشأة القصة القصيرة الأمريكية، الرومانسية، الطبيعة الجليلة والرمزية السياسية للسبات الطويل.',
  academicModule: 'Study of Literary Texts (S4) — American Romanticism & Short Story',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Literature p.60)',
  grammarNotes: 'المصطلحات الأدبية: American Romanticism, the sublime, allegory of revolution, framed narrative.',
  practiceTip: 'HEAR: الاستماع لقراءة وصف جبال كاتسكيل. SAY: نطق المقتطف الأدبي بنبرة سردية رومانسية. WRITE: تلخيص الرمز السياسي لنوم ريب.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson13Cards,
  ...L2_S4_SCOPE
};

// Lesson 14: Grammar — Parallelism, Fragments & Run-ons (p.58)
export const l2s4Lesson14Cards = createModuleCards(
  'l2s4_w5_l14',
  'Grammar (S4) — Parallelism, sentence fragments, run-ons [OFFICIAL | p.58]',
  [
    'Parallelism requires that grammatically coordinate elements in a series share identical syntactic forms.',
    'Faulty parallelism disrupts reading rhythm, as in saying she loves reading, writing, and to paint instead of and painting.',
    'Sentence fragments occur when dependent clauses or phrases lack an independent subject-verb core and are punctuated as complete sentences.',
    'Correcting a fragment involves attaching it to an adjacent main clause or supplying the missing syntactic head.',
    'Run-on sentences improperly fuse two or more independent clauses together without appropriate coordinating conjunctions or semicolons.',
    'Mastering syntactic symmetry elevates academic writing by creating aesthetic balance, rhythm, and clarity across complex claims.'
  ],
  'Identify and rectify the errors of faulty parallelism and sentence fragments in the drafting excerpt below.',
  'During her comprehensive thesis revision, the postgraduate researcher focused on eliminating sentence mechanics errors. In her draft, she had written: The project investigates second language acquisition, sociolinguistic variation, and analyzing discourse structures. She immediately corrected the final nominal element to discourse analysis to restore parallel syntax. In the subsequent paragraph, she identified a sentence fragment beginning with Although the experimental data was collected meticulously. She attached this dependent clause to the main clause to restore grammatical completeness.',
  'Examine how parallel syntactic structures reinforce the rhetorical power of famous presidential speeches.',
  'Great political and academic orators rely extensively on syntactic parallelism to craft enduring prose. In his Gettysburg Address, Abraham Lincoln immortalized democratic governance through parallel prepositional phrases: government of the people, by the people, for the people. The triple repetition of identical syntactic architecture creates unforgettable cadence and reinforces democratic equality. Students should consciously practice parallel phrasing to enhance the rhetorical impact of academic conclusions.',
);

export const l2s4Lesson14: Lesson = {
  id: 'l2s4_w5_l14',
  name: 'الدرس 14 (S4 • الأسبوع 5 / الحصة 2): Grammar — التوازي النحوي وتصحيح أخطاء الجمل Parallelism & Sentence Errors',
  category: 'English Licence • L2 • S4',
  icon: '⚖️',
  description: 'Grammar (S4) — Parallelism, sentence fragments, run-ons [OFFICIAL | p.58] • ضبط التوازي النحوي وتصحيح الجمل الناقصة (Fragments) والجمل المدمجة خطأ (Run-ons).',
  academicModule: 'Grammar (S4) — Parallelism & Sentence Mechanics',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Grammar p.58)',
  grammarNotes: 'قواعد التوازي والأخطاء: parallel structure, sentence fragment, run-on, comma splice.',
  practiceTip: 'HEAR: الاستماع للجمل المتوازية مقابل المعيبة. SAY: نطق العبارات المتوازية برنين إيقاعي سليم. WRITE: تصحيح 3 جمل معيبة.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson14Cards,
  ...L2_S4_SCOPE
};

// Lesson 15: Study Skills — Synthesis & Paraphrasing Techniques (p.61)
export const l2s4Lesson15Cards = createModuleCards(
  'l2s4_w5_l15',
  'Study skills (S4) — Synthesis and paraphrasing techniques [OFFICIAL | p.61]',
  [
    'Paraphrasing translates a source passage into the researcher\'s own vocabulary and syntactic structure while preserving original meaning.',
    'Effective paraphrasing avoids mere synonym substitution by completely restructuring the clause architecture and grammatical voice.',
    'Academic synthesis combines findings and perspectives from multiple scholarly sources to support a central research argument.',
    'A synthesis matrix organizes literature thematically by comparing author viewpoints across specific analytical variables.',
    'Unattributed paraphrasing constitutes academic plagiarism; every borrowed idea must include formal in-text citation.',
    'Synthesizing literature highlights consensus, divergence, and uninvestigated empirical gaps across published research.'
  ],
  'Examine the original excerpt and compare it with the student\'s successful paraphrase below.',
  'Original text: The rapid proliferation of digital learning tools has fundamentally transformed traditional pedagogical interaction in secondary classrooms. Student paraphrase: Recent educational technology expansion has radically altered how instructors and learners engage within secondary schools. The student successfully replaced key vocabulary and restructured clause relationships without distorting the author\'s original proposition, concluding with a precise in-text parenthetical citation.',
  'Analyze how the literature review paragraph synthesizes multiple scholar perspectives into a unified narrative.',
  'Scholars remain divided on the long-term cognitive impact of screen-based reading comprehension. While researchers like Wolf (2018) caution that digital scrolling promotes superficial skimming and diminishes deep analytical reflection, empirical studies conducted by Singer and Alexander (2017) demonstrate that reading comprehension differences between print and digital formats disappear when students receive structured metacognitive training. By synthesizing these contrasting findings, the author demonstrates that digital literacy instruction is the decisive factor mediating comprehension outcomes.',
);

export const l2s4Lesson15: Lesson = {
  id: 'l2s4_w5_l15',
  name: 'الدرس 15 (S4 • الأسبوع 5 / الحصة 3): Study Skills — تقنيات إعادة الصياغة والتركيب التوليفي Synthesis & Paraphrasing',
  category: 'English Licence • L2 • S4',
  icon: '📝',
  description: 'Study skills (S4) — Synthesis and paraphrasing techniques [OFFICIAL | p.61] • مهارات إعادة الصياغة الأكاديمية السليمة، والتركيب التوليفي للمصادر وتجنب الانتحال العلمي.',
  academicModule: 'Study skills (S4) — Synthesis & Paraphrasing',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Study Skills p.61)',
  grammarNotes: 'أساليب الصياغة الأكاديمية: syntactic restructuring, voice shifting, synthesis matrix, in-text citation.',
  practiceTip: 'HEAR: استماع لإعادة صياغة نموذجية. SAY: نطق التلخيص التوليفي بطلاقة. WRITE: إعادة صياغة فقرة أكاديمية من 3 أسطر.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson15Cards,
  ...L2_S4_SCOPE
};
