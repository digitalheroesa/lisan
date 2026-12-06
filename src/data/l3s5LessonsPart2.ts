import { CardItem, Lesson } from '../types';
import { L3_S5_SCOPE } from '../utils/l1s1ScopeGuard';

function createCards(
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
    ...L3_S5_SCOPE
  }));
  cards.push({
    id: `${prefix}_c7`,
    num: '[7]',
    introSentence: p1Lead,
    en: p1Text,
    paragraph: p1Text,
    context: `C7-LEAD: ${p1Lead}`,
    academicRef: ref,
    ...L3_S5_SCOPE
  });
  cards.push({
    id: `${prefix}_c8`,
    num: '[8]',
    introSentence: p2Lead,
    en: p2Text,
    paragraph: p2Text,
    context: `C8-LEAD: ${p2Lead}`,
    academicRef: ref,
    ...L3_S5_SCOPE
  });
  return cards;
}

/**
 * =========================================================================
 * L3 — SEMESTER 5 — LESSONS PART 2 (Lessons 16 to 30)
 * Official Source: Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5)
 * =========================================================================
 */

// Lesson 16: Research Methodology — Topic Selection (p.72)
export const l3s5Lesson16Cards = createCards(
  'l3s5_w6_l16',
  'University Research Methodology (S5) — Selecting a topic (Selection criteria) [OFFICIAL | p.72]',
  [
    'Selecting a viable academic research topic requires balancing personal scholarly curiosity with empirical feasibility.',
    'Essential selection criteria comprise originality, researchability, availability of literature, and ethical compliance.',
    'Researchers evaluate resource accessibility, ensuring that archival materials and field informants are legitimately reachable.',
    'Preliminary background reading across peer-reviewed databases reveals whether a topic is saturated or holds unanswered questions.',
    'Consulting with faculty academic advisors tests whether a proposed topic matches departmental supervision specializations.',
    'A well-chosen research topic sustains researcher motivation across months of rigorous data collection and manuscript drafting.'
  ],
  'Examine the university guidelines on topic selection criteria for third-year Licence dissertations.',
  'In the University Centre of Aflou Licence program, selecting a research topic for the end-of-year dissertation is a crucial intellectual milestone. Faculty supervisors evaluate student proposals against four rigorous criteria: intellectual relevance to applied linguistics or literature; empirical researchability within one academic semester; ethical feasibility regarding participant consent; and access to scholarly sources. Proposals that are excessively broad or conceptually vague are returned for revision, guiding undergraduates toward manageable, publishable investigations.',
  'Analyze the danger of topic saturation in academic research and how to carve out an original niche.',
  'Novice researchers often gravitate toward popular, heavily researched subjects such as general communicative language teaching or Shakespeare\'s tragedies. However, examining a saturated field without a novel angle results in derivative descriptive summaries rather than original contributions. Experienced researchers carve out a viable niche by introducing a fresh demographic variable, comparing two pedagogical frameworks, or applying contemporary discourse analysis tools to overlooked texts, thereby generating original scholarly insights.',
);

export const l3s5Lesson16: Lesson = {
  id: 'l3s5_w6_l16',
  name: 'الدرس 16 (S5 • الأسبوع 6 / الحصة 1): Research Methodology — معايير اختيار الموضوع البحثي Topic Selection Criteria',
  category: 'English Licence • L3 • S5',
  icon: '🔍',
  description: 'University Research Methodology (S5) — Selecting a topic (Selection criteria) [OFFICIAL | p.72] • معايير اختيار موضوع المذكرة (الأصالة، القابلية للتطبيق، وفرة المصادر)، واكتشاف زوايا بحثية مبتكرة.',
  academicModule: 'Research Methodology (S5) — Topic Selection',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Methodology p.72)',
  grammarNotes: 'معايير اختيار البحث: researchability, empirical feasibility, topic saturation, niche formulation.',
  practiceTip: 'HEAR: الاستماع لإرشادات اختيار الموضوع. SAY: الدفاع عن فكرة موضوع بحثي شفوياً. WRITE: فحص موضوع مقترح وفق المعايير الأربعة.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson16Cards,
  ...L3_S5_SCOPE
};

// Lesson 17: Linguistics — Code-Mixing & Code-Switching (p.67)
export const l3s5Lesson17Cards = createCards(
  'l3s5_w6_l17',
  'Linguistics (S5) — Code Mixing, Code Switching and borrowing Language Variation In Society [OFFICIAL | p.67]',
  [
    'Code-switching refers to the alternating use of two or more linguistic codes within a single conversational interaction.',
    'Code-mixing involves the intra-sentential integration of grammatical units from two distinct languages within a single clause.',
    'Lexical borrowing occurs when an item from one language is phonologically and morphologically assimilated into another permanently.',
    'Shana Poplack formulated the Free Morpheme Constraint and Equivalence Constraint governing syntactic code-switching boundaries.',
    'Sociolinguists distinguish situational switching triggered by setting shifts from metaphorical switching used for rhetorical effect.',
    'Far from signaling linguistic deficit, code-switching reflects advanced communicative competence across bilingual repertoires.'
  ],
  'Examine the sociolinguistic mechanics of code-switching in bilingual Algerian conversations.',
  'In Algerian sociolinguistic ecology, conversational code-switching between Algerian Arabic, French, and Tamazight is a sophisticated communicative practice. Far from representing linguistic deficiency or broken grammar, bilingual speakers adhere to intricate syntactic constraints. Poplack\'s Equivalence Constraint proves that code-switching occurs only at points where the surface structures of both languages map onto identical word orders. Through seamless switching, speakers signal dual cultural identity, establish conversational intimacy, or inject humorous irony into daily dialogues.',
  'Analyze Carol Myers-Scotton\'s Matrix Language Frame (MLF) model of intra-sentential code-mixing.',
  'Carol Myers-Scotton\'s Matrix Language Frame (MLF) model provides an influential theoretical framework for analyzing intra-sentential code-mixing. Under this model, one language functions as the dominant Matrix Language, supplying the morphosyntactic frame, word order rules, and system morphemes. The second language acts as the Embedded Language, contributing content morphemes and lexical items. This asymmetry demonstrates that code-mixed utterances are structurally disciplined rather than random linguistic hybridization.',
);

export const l3s5Lesson17: Lesson = {
  id: 'l3s5_w6_l17',
  name: 'الدرس 17 (S5 • الأسبوع 6 / الحصة 2): Linguistics — التناوب اللغوي والخلط والاقتراض Code-Switching & Borrowing',
  category: 'English Licence • L3 • S5',
  icon: '🔄',
  description: 'Linguistics (S5) — Code Mixing, Code Switching and borrowing Language Variation In Society [OFFICIAL | p.67] • التناوب والخلط اللغوي (Code-Switching vs Code-Mixing)، قيود بوبلاك النحوية، ونموذج المصفوفة اللغوية لمايرز-سكوتون.',
  academicModule: 'Linguistics (S5) — Bilingual Contact & Code-Switching',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Linguistics p.67)',
  grammarNotes: 'مفاهيم التناوب اللغوي: code-switching, code-mixing, lexical borrowing, Matrix Language Frame.',
  practiceTip: 'HEAR: الاستماع لحوار ثنائي اللغة. SAY: تحليل نقطة التناوب اللغوي شفوياً. WRITE: التمييز بين الاقتراض المعجمي والتناوب في 3 أمثلة.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson17Cards,
  ...L3_S5_SCOPE
};

// Lesson 18: Oral Communication — Argumentation & Evidence (p.74)
export const l3s5Lesson18Cards = createCards(
  'l3s5_w6_l18',
  'Oral communication practices (S5) — Argumentation (reasoning, analysis, evidence and refutation) [OFFICIAL | p.74]',
  [
    'Oral argumentation involves defending contested propositions through logical claims, empirical proofs, and systematic refutations.',
    'Stephen Toulmin\'s argumentation model structures oral debate through Claim, Data, Warrant, Backing, Qualifier, and Rebuttal.',
    'Presenters deploy empirical statistics, expert testimony, and verified case studies as authoritative evidence in oral presentations.',
    'Refutation requires active listening, pinpointing logical flaws in opposing arguments, and providing superior counter-evidence.',
    'Debaters avoid inflammatory ad hominem attacks, maintaining disciplined academic collegiality during heated seminar exchanges.',
    'A persuasive oral argument concludes with a decisive synthesis affirming why the proposed position is intellectually superior.'
  ],
  'Examine the Toulmin argumentation framework as deployed in a live academic debate on language policy.',
  'During a university symposium on educational language planning, a researcher defended the early introduction of English in primary schools using the Toulmin model. Claim: Algeria should introduce foundational English in primary grade three. Data: cognitive neuroimaging studies demonstrating heightened phonetic flexibility in young learners. Warrant: early language acquisition yields superior accent-neutral pronunciation and cognitive empathy. Counter-argument addressed: concern over mother-tongue displacement. Rebuttal: empirical data from bilingual regions proves dual-language immersion strengthens Arabic reading skills. This structured rigor won consensus.',
  'Analyze oral refutation techniques used to dismantle fallacious arguments during academic seminars.',
  'In academic seminar debates, effective refutation requires surgical intellectual precision. Rather than contradicting an opponent emotionally, a skilled debater employs the four-step refutation method: First, summarize the opponent\'s claim courteously: my colleague argues that online lectures completely replace face-to-face seminars. Second, state your counter-claim: however, empirical research proves the opposite. Third, provide evidentiary backing: UNESCO field data indicates that collaborative problem-solving declines by forty percent without classroom presence. Fourth, conclude the impact: therefore, hybrid models must be retained.',
);

export const l3s5Lesson18: Lesson = {
  id: 'l3s5_w6_l18',
  name: 'الدرس 18 (S5 • الأسبوع 6 / الحصة 3): Oral Communication — الحجاج الشفوي: الأدلة والتفنيد Oral Argumentation',
  category: 'English Licence • L3 • S5',
  icon: '⚖️',
  description: 'Oral communication practices (S5) — Argumentation (reasoning, analysis, evidence and refutation) [OFFICIAL | p.74] • نموذج تولمين في الحجاج الشفوي، تقديم الأدلة والبراهين، وتقنيات التفنيد والمناظرة الأكاديمية.',
  academicModule: 'Oral communication practices (S5) — Oral Argumentation & Refutation',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Oral Communication p.74)',
  grammarNotes: 'أساليب الحجاج الشفوي: Toulmin model, claim, data, warrant, counter-evidence, four-step refutation.',
  practiceTip: 'HEAR: الاستماع لمناظرة أكاديمية شفوية. SAY: إلقاء حجة وتفنيد رأي معارض في دقيقتين. WRITE: رسم مخطط تولمين لحجة شفوية.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson18Cards,
  ...L3_S5_SCOPE
};

// Lesson 19: Translation — Direct & Indirect Techniques (p.75)
export const l3s5Lesson19Cards = createCards(
  'l3s5_w7_l19',
  'Translation / National Language1 (S5) — Techniques directes et indirectes de la traduction, La notion de l\'équivalence [OFFICIAL | p.75]',
  [
    'Jean-Paul Vinay and Jean Darbelnet classified translation procedures into direct (literal) and oblique (indirect) techniques.',
    'Direct translation techniques comprise borrowing, calque, and literal word-for-word translation between closely related languages.',
    'Oblique translation procedures are required when structural or cultural divergences prevent literal word-for-word transfer.',
    'Transposition replaces one grammatical word class with another without altering the underlying semantic proposition of the clause.',
    'Modulation introduces a shift in point of view or cognitive perspective, translating it is not difficult as it is easy.',
    'Equivalence reproduces an identical situation using entirely different stylistic and structural resources, typical of idioms and proverbs.'
  ],
  'Examine Vinay and Darbelnet\'s oblique translation techniques with examples from English and Arabic.',
  'In comparative stylistics, Vinay and Darbelnet established that literal translation frequently yields awkward or ungrammatical target texts when languages belong to divergent families. In translating between English and Arabic, oblique techniques become essential. Transposition occurs when translating the English nominal phrase after his departure into the Arabic verbal clause ba\'da an ghadara. Modulation appears when translating the English negative assertion he didn\'t hesitate into the positive Arabic affirmative bi-kulli jur\'atin. Mastering these techniques prevents unnatural translationese.',
  'Analyze the concept of cultural adaptation and dynamic equivalence in translating specialized texts.',
  'Eugene Nida revolutionized modern translation studies by distinguishing formal equivalence from dynamic equivalence. Formal equivalence focuses on fidelity to the source surface structure and grammatical word order. Dynamic equivalence, in contrast, aims for equivalent effect, ensuring that the target language reader experiences the same comprehension and emotional response as the original audience. In cross-cultural translation between Arabic and English, dynamic equivalence prevents bizarre literalisms, ensuring authentic communication.',
);

export const l3s5Lesson19: Lesson = {
  id: 'l3s5_w7_l19',
  name: 'الدرس 19 (S5 • الأسبوع 7 / الحصة 1): Translation — تقنيات الترجمة المباشرة وغير المباشرة ونظرية التكافؤ Equivalence Techniques',
  category: 'English Licence • L3 • S5',
  icon: '🔤',
  description: 'Translation / National Language1 (S5) — Techniques directes et indirectes de la traduction, La notion de l\'équivalence [OFFICIAL | p.75] • تصنيف فينيه وداربلنيه (Direct vs Oblique)، الإبدال (Transposition)، التكييف والتطويع (Modulation)، والتكافؤ الديناميكي لنايدا.',
  academicModule: 'Translation (S5) — Translation Procedures & Equivalence',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Translation p.75)',
  grammarNotes: 'تقنيات فينيه وداربلنيه: borrowing, calque, transposition, modulation, dynamic equivalence.',
  practiceTip: 'HEAR: الاستماع لشرح تقنيات الترجمة. SAY: نطق الأمثلة المترجمة باللغتين. WRITE: تطبيق تقنية الإبدال والتطويع على 3 جمل.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson19Cards,
  ...L3_S5_SCOPE
};

// Lesson 20: Literature — Joseph Conrad's Heart of Darkness (p.68)
export const l3s5Lesson20Cards = createCards(
  'l3s5_w7_l20',
  'Literature: Theory and Practice (S5) — Joseph Conrad\'s Heart of Darkness [OFFICIAL | p.68]',
  [
    'Joseph Conrad\'s 1899 novella Heart of Darkness explores European colonial rapacity, moral hypocrisy, and psychological breakdown in the Congo.',
    'Conrad employs a framed narrative: an anonymous listener aboard the Nellie recounts Marlow\'s voyage up the Congo River.',
    'Kurtz embodies the ultimate tragedy of European imperial pretension: an enlightened philosopher transformed into a brutal megalomaniac.',
    'Kurtz\'s dying words, the horror! the horror! signify his agonizing final realization of moral depravity and human savagery.',
    'Chinua Achebe\'s famous 1975 postcolonial critique charged that Conrad dehumanized Africa into a mere foil for European psychological neurosis.',
    'Stylistic analysis examines Conrad\'s impressionistic prose, pervasive delayed decoding, and dense symbolic chiaroscuro imagery.'
  ],
  'Examine the framed narrative structure in Joseph Conrad\'s Heart of Darkness and its thematic function.',
  'In Heart of Darkness, Joseph Conrad designs an intricate framed narrative that problematizes the transmission of truth. The novella opens aboard the cruising yawl Nellie on the River Thames as dusk falls over London. An anonymous primary narrator records the oral storytelling of Charlie Marlow. By setting the tale within a framed storytelling circle, Conrad establishes a parallel between modern imperial London and ancient Roman Britain, reminding readers that civilization is merely a fragile veneer precariously erected over primeval darkness.',
  'Analyze Chinua Achebe\'s landmark postcolonial critique of Joseph Conrad\'s representation of Africa.',
  'In his celebrated 1975 lecture An Image of Africa: Racism in Conrad\'s Heart of Darkness, Nigerian novelist Chinua Achebe challenged the Western literary canon by indicting Conrad as a thoroughgoing racist. Achebe argued that Conrad reduced the African continent to an antithetical metaphysical backdrop devoid of human language and civilization, against which European psychological unraveling is dramatized. Achebe\'s critique transformed Conradian scholarship, prompting postcolonial re-evaluations of imperialist literature worldwide.',
);

export const l3s5Lesson20: Lesson = {
  id: 'l3s5_w7_l20',
  name: 'الدرس 20 (S5 • الأسبوع 7 / الحصة 2): Literature — قلب الظلام لجوزيف كونراد ونقد الإمبريالية Heart of Darkness',
  category: 'English Licence • L3 • S5',
  icon: '🚢',
  description: 'Literature: Theory and Practice (S5) — Joseph Conrad\'s Heart of Darkness [OFFICIAL | p.68] • السرد المؤطر، إمبريالية كورتز وصرخته الختامية (The horror!)، والنقد ما بعد الاستعماري لتشينوا أتشيبي.',
  academicModule: 'Literature (S5) — Joseph Conrad\'s Heart of Darkness',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Literature p.68)',
  grammarNotes: 'المصطلحات الأدبية: framed narrative, delayed decoding, postcolonial critique, moral darkness.',
  practiceTip: 'HEAR: الاستماع لمقتطف من وصف نهر الكونغو. SAY: نطق صرخة كورتز وتفسيرها الأدبي. WRITE: تلخيص أطروحة تشينوا أتشيبي النقدية.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson20Cards,
  ...L3_S5_SCOPE
};

// Lesson 21: Entreprenariat — Project Planning & Feasibility (p.76)
export const l3s5Lesson21Cards = createCards(
  'l3s5_w7_l21',
  'Entreprenariat (S5) — Description des types de projets, Faisabilité, planification et phases [OFFICIAL | p.76]',
  [
    'Project planning is the disciplined methodology of defining project parameters, allocating resources, and setting milestones.',
    'The project life cycle encompasses four chronological phases: Initiation, Planning, Execution, and Monitoring & Closure.',
    'A feasibility study conducts technical, financial, legal, and market analysis to determine whether a business venture is viable.',
    'Financial planning models forecast startup costs, cash-flow projections, operational overhead, and break-even revenue points.',
    'Gantt charts and Critical Path Method (CPM) identify interdependencies between project deliverables and prevent costly operational delays.',
    'A Posteriori evaluation compares final project deliverables against baseline performance metrics to document institutional learning.'
  ],
  'Examine the components of a comprehensive business feasibility study for a new educational venture.',
  'Before committing financial capital to a new educational technology or language center, an entrepreneur must conduct a multi-dimensional feasibility study. Market feasibility investigates whether customer demand exists within the targeted region. Technical feasibility evaluates infrastructure requirements, such as software hosting servers and multimedia classrooms. Financial feasibility models cash-flow horizons and calculates the break-even point where revenue surpasses initial operational costs. Finally, legal feasibility ensures compliance with commercial registration codes and educational licensing standards.',
  'Analyze project scheduling and risk mitigation using Gantt charts and Milestone tracking in business management.',
  'In entrepreneurial project management, translating a vision into execution requires rigorous chronological scheduling. Project leaders construct Gantt charts that map tasks, durations, and resource dependencies along a visual timeline. By identifying the critical path—the sequence of dependent tasks that directly dictates overall project completion—managers pinpoint potential operational bottlenecks. Effective risk management plans anticipate contingencies, establishing alternative supplier protocols and cash reserves before unexpected market disruptions occur.',
);

export const l3s5Lesson21: Lesson = {
  id: 'l3s5_w7_l21',
  name: 'الدرس 21 (S5 • الأسبوع 7 / الحصة 3): Entreprenariat — تخطيط المشاريع ودراسة الجدوى والمراحل Project Planning & Feasibility',
  category: 'English Licence • L3 • S5',
  icon: '📊',
  description: 'Entreprenariat (S5) — Description des types de projets, Faisabilité, planification, réalisation et évaluation a posteriori [OFFICIAL | p.76] • دورة حياة المشروع، دراسة الجدوى المالية والتقنية والتسويقية، ومخططات غانت وإدارة المخاطر.',
  academicModule: 'Entreprenariat (S5) — Project Planning & Feasibility',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Entreprenariat p.76)',
  grammarNotes: 'إدارة المشاريع: feasibility study, project life cycle, Gantt chart, break-even point, risk mitigation.',
  practiceTip: 'HEAR: الاستماع لعرض دراسة جدوى. SAY: نطق مصطلحات التخطيط بدقة. WRITE: رسم مراحل دورة حياة مشروع مركز لغات.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson21Cards,
  ...L3_S5_SCOPE
};

// Lesson 22: Civilisation — The Inter-War Period in Britain (p.69)
export const l3s5Lesson22Cards = createCards(
  'l3s5_w8_l22',
  'Civilisation, Culture and Interculturality1 (S5) — The Inter-war period [OFFICIAL | p.69]',
  [
    'The Inter-war period (1918–1939) in Britain was marked by economic turbulence, mass unemployment, and shifting geopolitical realities.',
    'Heavy traditional industries like coal mining, shipbuilding, and textiles suffered structural decline due to international competition.',
    'The 1926 General Strike witnessed over one million workers strike in solidarity with miners, representing peak British labor unrest.',
    'The Great Depression triggered by the 1929 Wall Street collapse plunged northern industrial towns into catastrophic poverty.',
    'The Jarrow March of 1936 symbolized working-class dignity as unemployed shipyard laborers marched three hundred miles to London.',
    'The rise of European fascism prompted contentious British debates over appeasement policies under Prime Minister Neville Chamberlain.'
  ],
  'Examine the causes and consequences of the 1926 General Strike in British labour history.',
  'In May 1926, the Trades Union Congress called Britain\'s only national General Strike in solidarity with coal miners facing devastating wage cuts and longer hours. For nine historic days, transport, printing, and heavy industrial production ground to a complete halt across the country. The Conservative government mobilized middle-class volunteers and armed troops to maintain food supplies and radio broadcasting. Fearing revolutionary violence, union leaders abruptly called off the strike without securing wage guarantees, leading Parliament to pass restrictive trade union legislation in 1927.',
  'Analyze the Jarrow Crusade of 1936 as a tragic symbol of regional economic inequality during the Great Depression.',
  'During the depths of the 1930s economic depression, the northern shipbuilding town of Jarrow suffered devastating unemployment approaching eighty percent following the closure of its central shipyard. In October 1936, two hundred unemployed workers marched three hundred miles from Jarrow to the Parliament building in London, carrying an enormous petition signed by thousands of citizens demanding regional industrial relief. Although Prime Minister Stanley Baldwin refused to meet them, the dignified Jarrow Crusade galvanized national moral conscience and catalyzed post-war commitments to regional economic planning.',
);

export const l3s5Lesson22: Lesson = {
  id: 'l3s5_w8_l22',
  name: 'الدرس 22 (S5 • الأسبوع 8 / الحصة 1): Civilisation — بريطانيا بين الحربين والإضراب العام 1926 The Inter-War Period',
  category: 'English Licence • L3 • S5',
  icon: '🏭',
  description: 'Civilisation, Culture and Interculturality1 (S5) — The Inter-war period [OFFICIAL | p.69] • بريطانيا بين الحربين، الإضراب العام 1926، الكساد الكبير، مسيرة جارو 1936 وسياسة التهدئة (Appeasement).',
  academicModule: 'Civilisation (S5) — The Inter-War Period',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Civilisation p.69)',
  grammarNotes: 'مصطلحات ما بين الحربين: General Strike 1926, Great Depression, Jarrow Crusade, appeasement policy.',
  practiceTip: 'HEAR: الاستماع لوثائقي عن الكساد في بريطانيا. SAY: نطق الوقائع التاريخية بطلاقة. WRITE: تلخيص أسباب الإضراب العام 1926.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson22Cards,
  ...L3_S5_SCOPE
};

// Lesson 23: Didactics — Curriculum & Syllabus Design (p.70)
export const l3s5Lesson23Cards = createCards(
  'l3s5_w8_l23',
  'Didactics (S5) — Curriculum and Syllabus, Aims/ Goal and Objectives [OFFICIAL | p.70]',
  [
    'A curriculum represents the comprehensive philosophical, administrative, and evaluative policy governing an educational program.',
    'A syllabus is a specific operational document specifying linguistic content, ordering, and instructional timetable for a course.',
    'Educational aims and goals articulate broad, long-term educational visions, while instructional objectives define measurable student behaviors.',
    'Bloom\'s Revised Taxonomy categorizes cognitive objectives hierarchically from remembering and understanding to creating.',
    'Syllabus types include structural (grammar-based), notional-functional, situational, task-based, and content-based designs.',
    'Syllabus grading and sequencing organize linguistic items according to communicative frequency, linguistic complexity, and learner readiness.'
  ],
  'Examine the conceptual distinction between educational curriculum and instructional syllabus in language pedagogy.',
  'In curriculum theory and didactics, educators must never conflate curriculum with syllabus. A curriculum is a macro-level institutional blueprint that articulates educational philosophy, sociopolitical goals, resource allocations, and national evaluation frameworks across multi-year cycles. A syllabus, conversely, is a localized micro-document that translates the curriculum into actionable classroom practice for a specific term. It details the precise inventory of linguistic items, communicative functions, and task sequences that instructors will implement week by week.',
  'Analyze the shift from structural grammar syllabi to task-based language teaching (TBLT) syllabi.',
  'For generations, foreign language curricula relied upon synthetic structural syllabi that fragmented language into discrete grammatical units taught in a rigid linear progression: present simple, present continuous, past simple. In contrast, modern Task-Based Language Teaching (TBLT) designs analytic syllabi organized around authentic real-world communicative tasks—such as booking a hotel, debating a policy, or compiling an oral report. In TBLT, language is acquired holistically as learners mobilize linguistic resources to achieve authentic communicative goals.',
);

export const l3s5Lesson23: Lesson = {
  id: 'l3s5_w8_l23',
  name: 'الدرس 23 (S5 • الأسبوع 8 / الحصة 2): Didactics — تصميم المناهج والبرامج والأهداف التعليمية Curriculum & Syllabus Design',
  category: 'English Licence • L3 • S5',
  icon: '📋',
  description: 'Didactics (S5) — Curriculum and Syllabus, Aims/ Goal and Objectives [OFFICIAL | p.70] • التمييز بين المنهاج والمقرر (Curriculum vs Syllabus)، تصنيف بلوم للأهداف، والمقرر المبني على المهام (TBLT).',
  academicModule: 'Didactics (S5) — Curriculum & Syllabus Design',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Didactics p.70)',
  grammarNotes: 'تصميم المناهج: curriculum vs syllabus, Bloom\'s taxonomy, TBLT syllabus, notional-functional.',
  practiceTip: 'HEAR: الاستماع لشرح أنواع المقررات الدراسية. SAY: نطق الأهداف السلوكية بصيغ بلوم. WRITE: صياغة 3 أهداف تعلم لمقرر مهارات.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson23Cards,
  ...L3_S5_SCOPE
};

// Lesson 24: ESP — Needs Analysis (p.71)
export const l3s5Lesson24Cards = createCards(
  'l3s5_w8_l24',
  'English for specific purposes (S5) — Needs analysis in ESP: Types of needs, Needs analysis procedure [OFFICIAL | p.71]',
  [
    'Needs analysis is the foundational cornerstone of ESP course design, diagnosing the precise linguistic demands of learners.',
    'Hutchinson and Waters divide needs into Target Needs (what the learner must do in the target situation) and Learning Needs.',
    'Target needs are sub-categorized into Necessities (demanded by target situations), Lacks (current deficits), and Wants (learner desires).',
    'Needs analysis procedures deploy multi-method data collection: diagnostic tests, structured questionnaires, interviews, and observations.',
    'Triangulating data from learners, domain subject specialists, and employers ensures comprehensive and objective course design.',
    'Needs analysis is an ongoing cyclical process that continues throughout instruction to adapt syllabus content dynamically.'
  ],
  'Examine Hutchinson and Waters\'s tripartite framework of Necessities, Lacks, and Wants in ESP needs analysis.',
  'In the definitive methodology of ESP course design, needs analysis cannot treat learner requirements as a single uniform metric. Tom Hutchinson and Alan Waters introduce a sophisticated tripartite distinction within Target Needs. Necessities represent the academic or occupational linguistic competencies demanded by the professional situation—such as a doctor needing to write medical case histories in English. Lacks represent the gap between what the learner already knows and the required target mastery. Finally, Wants represent the subjective aspirations and perceived priorities of the learners themselves. A successful ESP syllabus harmonizes all three dimensions.',
  'Analyze the multi-method procedure for executing a rigorous needs analysis for Algerian petroleum engineering students.',
  'Designing an ESP syllabus for petroleum engineers in Hassi Messaoud demonstrates professional needs analysis methodology. The ESP practitioner cannot rely solely on student intuition. The researcher conducts structured interviews with senior field engineers, observes authentic safety briefing meetings, and collects authentic operational manuals to determine authentic register demands. Simultaneously, diagnostic linguistic assessments measure baseline technical vocabulary and reading comprehension among incoming trainees. This triangulated data directly informs the design of targeted instructional modules.',
);

export const l3s5Lesson24: Lesson = {
  id: 'l3s5_w8_l24',
  name: 'الدرس 24 (S5 • الأسبوع 8 / الحصة 3): ESP — تحليل الاحتياجات وتصميم المساقات التخصصية Needs Analysis in ESP',
  category: 'English Licence • L3 • S5',
  icon: '🎯',
  description: 'English for specific purposes (S5) — Needs analysis in ESP: Types of needs, Needs analysis procedure [OFFICIAL | p.71] • تحليل الاحتياجات لهتشينسون ووترز (Necessities, Lacks, Wants)، وأدوات جمع البيانات الميدانية لتصميم مساق ESP.',
  academicModule: 'ESP (S5) — Needs Analysis',
  academicSource: 'Aflou 2023-2024, Langue anglaise (ESP p.71)',
  grammarNotes: 'تحليل الاحتياجات: necessities, lacks, wants, triangulation, target-situation analysis.',
  practiceTip: 'HEAR: الاستماع لتحليل احتياجات مساق لغوي. SAY: شرح الفروق بين الحاجات والنواقص. WRITE: إعداد استبانة تحليل احتياجات لمهندسين.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson24Cards,
  ...L3_S5_SCOPE
};

// Lesson 25: Research Methodology — Identifying Problem & Hypotheses (p.72)
export const l3s5Lesson25Cards = createCards(
  'l3s5_w9_l25',
  'University Research Methodology (S5) — Identifying a problem: Asking researchable questions, Formulating testable hypotheses [OFFICIAL | p.72]',
  [
    'Identifying a scientific research problem involves diagnosing a gap between existing theoretical knowledge and observed empirical reality.',
    'A researchable question must avoid broad philosophical speculation, focusing on measurable relationships between variables.',
    'A hypothesis is a formal, testable tentative prediction regarding the expected relationship between independent and dependent variables.',
    'The null hypothesis asserts that no significant statistical relationship or effect exists between investigated variables.',
    'The alternative hypothesis predicts a directional or non-directional empirical effect confirmed through data collection.',
    'Selecting appropriate target participants requires establishing defined sampling criteria, sample size, and demographic boundaries.'
  ],
  'Examine the procedure for converting an empirical problem into testable null and alternative hypotheses.',
  'In scientific research methodology, researchers translate general hunches into rigorous, falsifiable hypotheses. Consider an empirical study investigating whether explicit phonetic instruction improves English vowel production among Algerian undergraduates. The researcher formulates the Null Hypothesis (H0): Explicit phonetic instruction produces no statistically significant difference in student vowel accuracy scores. The Alternative Hypothesis (H1): Students receiving explicit phonetic instruction achieve significantly higher accuracy scores on acoustic post-tests than control groups. This formalization enables statistical testing.',
  'Analyze sampling methodology and criteria for selecting representative target participants in applied linguistics.',
  'When planning an empirical field study, selecting an appropriate participant sample dictates the validity and generalizability of findings. Researchers must choose between probability sampling—such as stratified random sampling that mirrors demographic proportions—and non-probability purposive sampling that selects participants with specific linguistic profiles. The researcher must define explicit inclusion and exclusion criteria, obtain informed ethical consent, and justify sample size adequacy to ensure findings withstand academic peer review.',
);

export const l3s5Lesson25: Lesson = {
  id: 'l3s5_w9_l25',
  name: 'الدرس 25 (S5 • الأسبوع 9 / الحصة 1): Research Methodology — تحديد المشكلة وصياغة الفرضيات العلمية Hypotheses Formulation',
  category: 'English Licence • L3 • S5',
  icon: '🧪',
  description: 'University Research Methodology (S5) — Identifying a problem: Asking researchable questions, Formulating testable hypotheses, Selecting target participants [OFFICIAL | p.72] • صياغة الأسئلة البحثية، الفرضية الصفرية والبديلة (H0 & H1)، وطرق اختيار عينات البحث.',
  academicModule: 'Research Methodology (S5) — Problem & Hypotheses Formulation',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Methodology p.72)',
  grammarNotes: 'منهجية الفرضيات: null hypothesis (H0), alternative hypothesis (H1), sampling criteria, variable operationalization.',
  practiceTip: 'HEAR: استماع لنقاش فرضيات بحثية. SAY: نطق الفرضية الصفرية والبديلة بدقة إحصائية. WRITE: صياغة فرضيتين لدراسة ميدانية في ديداكتيك اللغة.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson25Cards,
  ...L3_S5_SCOPE
};

// Lesson 26: Linguistics — Pidgins & Creoles (p.67)
export const l3s5Lesson26Cards = createCards(
  'l3s5_w9_l26',
  'Linguistics (S5) — Pidgins and Pidginisation, Creoles and Creolization [OFFICIAL | p.67]',
  [
    'A pidgin is a simplified contact language developed for essential trade between groups lacking a shared mother tongue.',
    'Pidgins possess reduced vocabulary, simplified inflectional morphology, and no native speakers.',
    'Pidginisation involves morphological simplification, loss of grammatical inflections, and heavy reliance on word order.',
    'A creole emerges when a pidgin is acquired by children as a native language, undergoing rapid grammatical expansion and complexification.',
    'Creolization introduces rich syntactic subordination, expanded lexical systems, and stylistic registers to meet all societal needs.',
    'The post-creole continuum describes the sociolinguistic spectrum ranging from the basilect through mesolect to the standard acrolect.'
  ],
  'Examine the evolutionary trajectory connecting contact pidgins to fully expanded creole languages.',
  'In contact sociolinguistics, the transition from a pidgin to a creole is one of the most remarkable phenomena in human language evolution. A pidgin emerges out of urgent commercial or colonial necessity—such as plantation trade—combining the superstrate European vocabulary with substrate grammatical influences. Lacking native speakers, a pidgin possesses rudimentary grammar and restricted functional utility. However, when a generation of children is born into this multilingual environment, human innate linguistic capacity expands the contact code, inventing sophisticated tense-mood-aspect systems and transforming the pidgin into a full-fledged creole.',
  'Analyze Derek Bickerton\'s Language Bioprogram Hypothesis in explaining structural parallels across world creoles.',
  'Linguist Derek Bickerton proposed the revolutionary Language Bioprogram Hypothesis to explain striking structural similarities among unrelated creole languages worldwide. Whether originating in the Caribbean, West Africa, or the Pacific, creoles share identical syntactic traits: pre-verbal tense-mood-aspect markers, identical negation placement, and zero copula structures. Bickerton argued that when children acquire an impoverished pidgin, their innate biological language faculty supplies the universal grammatical architecture, demonstrating that creolization provides a window into human genetic language programming.',
);

export const l3s5Lesson26: Lesson = {
  id: 'l3s5_w9_l26',
  name: 'الدرس 26 (S5 • الأسبوع 9 / الحصة 2): Linguistics — لغات البيجن والكريول ونظريات النشأة Pidgins & Creoles',
  category: 'English Licence • L3 • S5',
  icon: '🌴',
  description: 'Linguistics (S5) — Pidgins and Pidginisation, Creoles and Creolization [OFFICIAL | p.67] • لغات الاتصال المبسطة (Pidgins)، تحولها إلى لغات أم (Creolization)، ونظرية البرنامج الحيوي اللغوي لبكيرتون.',
  academicModule: 'Linguistics (S5) — Pidgins & Creoles',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Linguistics p.67)',
  grammarNotes: 'مصطلحات الاتصال اللغوي: pidginisation, creolization, superstrate vs substrate, basilect, bioprogram.',
  practiceTip: 'HEAR: الاستماع لتحليل مقارن بين البيجن والكريول. SAY: شرح الفروق بينهما شفوياً. WRITE: تلخيص نظرية بيكرتون في 4 أسطر.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson26Cards,
  ...L3_S5_SCOPE
};

// Lesson 27: Reading & Writing Workshop — Portfolios & E-Portfolios (p.73)
export const l3s5Lesson27Cards = createCards(
  'l3s5_w9_l27',
  'Reading and Writing Workshop (S5) — Portfolios- E-Portfolios [OFFICIAL | p.73]',
  [
    'An academic portfolio is a purposeful, curated collection of student work exhibiting intellectual growth and writing mastery over time.',
    'E-portfolios leverage digital platforms to showcase multimedia artifacts, reflective self-evaluations, and peer critique histories.',
    'A learning portfolio documents the drafting process, highlighting progressive revisions, preliminary outlines, and feedback annotations.',
    'A showcase portfolio exhibits polished capstone products for academic program evaluation or prospective employment applications.',
    'Reflective cover statements accompanying each portfolio artifact articulate what specific competencies were acquired during drafting.',
    'E-portfolios empower students to become autonomous, self-evaluating learners who take pride in their cumulative intellectual evolution.'
  ],
  'Examine the pedagogical function of reflective cover statements in academic e-portfolios.',
  'In contemporary writing workshops, submitting a collection of essays is insufficient without metacognitive reflective commentary. In a well-structured e-portfolio, every submitted artifact is preceded by a reflective cover memo. The student explicitly addresses three inquiries: What was the primary communicative challenge in drafting this paper? How did peer review feedback alter the revision trajectory? What specific rhetorical or grammatical competency was mastered? This reflective habit transforms portfolio construction from mechanical filing into profound intellectual self-assessment.',
  'Analyze how digital e-portfolios bridge undergraduate scholarship and professional career readiness.',
  'Digital e-portfolios serve as transformative digital bridges between university lecture halls and global professional career opportunities. An English licence student\'s e-portfolio can integrate research seminar papers, specialized translation projects, multimedia oral presentation recordings, and CV resumes. When shared via secure web links on professional platforms like LinkedIn, the e-portfolio provides concrete empirical evidence of bilingual competence, critical analytical writing, and digital literacy far more compelling than raw transcript grades.',
);

export const l3s5Lesson27: Lesson = {
  id: 'l3s5_w9_l27',
  name: 'الدرس 27 (S5 • الأسبوع 9 / الحصة 3): Reading & Writing Workshop — ملفات الإنجاز الورقية والإلكترونية Portfolios & E-Portfolios',
  category: 'English Licence • L3 • S5',
  icon: '📁',
  description: 'Reading and Writing Workshop (S5) — Portfolios- E-Portfolios [OFFICIAL | p.73] • تصميم ملفات الإنجاز الأكاديمية (Portfolios)، مذكرات التأمل الذاتي (Reflective Memos)، والتوثيق الرقمي للنمو اللغوي.',
  academicModule: 'Reading and Writing Workshop (S5) — Academic Portfolios & E-Portfolios',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Workshop p.73)',
  grammarNotes: 'ملفات الإنجاز: e-portfolio, reflective cover memo, formative assessment, showcase artifacts.',
  practiceTip: 'HEAR: الاستماع لتقييم ملف إنجاز طالب. SAY: نطق المذكرة التأملية بثقة أكاديمية. WRITE: صياغة مذكرة تأملية لمقال جامعي سابق.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson27Cards,
  ...L3_S5_SCOPE
};

// Lesson 28: Oral Communication — Oral Documentary (p.74)
export const l3s5Lesson28Cards = createCards(
  'l3s5_w10_l28',
  'Oral communication practices (S5) — Oral documentary [OFFICIAL | p.74]',
  [
    'An oral documentary is an investigative spoken presentation synthesizing eyewitness testimonies, historical archives, and expert commentary.',
    'Presenters construct a compelling narrative arc that weaves primary source interviews into overarching expository narration.',
    'Acoustic sound design, recorded audio clips, and evocative pacing simulate professional broadcast documentary production.',
    'Documentary narrators maintain ethical objectivity by presenting multiple perspectives on controversial social and historical questions.',
    'Seamless transition scripts connect disparate audio clips into a unified, intellectually compelling auditory journey.',
    'An effective oral documentary concludes by challenging the audience to reflect upon unexamined ethical dimensions of the documented subject.'
  ],
  'Listen to the script excerpt of an oral documentary investigating regional Saharan architectural heritage.',
  'Narrator voice-over: The desert wind whispers through the ancient earthen ramparts of Ksar Aflou, carrying the echoes of seven centuries of Saharan civilization. Archival clip: In this recorded testimony, master mason El-Hadj Brahim describes how mudbrick walls regulate indoor temperatures during blistering summer heatwaves. Narrator: As modern concrete architecture rapidly displaces sustainable ancestral building techniques, university researchers race against time to document this endangered architectural wisdom before the adobe towers surrender completely to desert erosion.',
  'Analyze how oral documentary techniques weave multiple acoustic voices into a coherent scholarly narrative.',
  'Delivering an oral documentary requires students to orchestrate complex polyphony. Unlike a conventional linear speech where one speaker dominates the lectern, the documentary presenter acts as a curator of multiple voices. The speaker alternates between objective third-person historical narration, playing brief recorded audio soundbites from field informants, and providing analytical commentary on socioeconomic context. This layered acoustic texture enhances dramatic engagement and models professional broadcast communication.',
);

export const l3s5Lesson28: Lesson = {
  id: 'l3s5_w10_l28',
  name: 'الدرس 28 (S5 • الأسبوع 10 / الحصة 1): Oral Communication — الوثائقي الشفوي والتحقيق الاستقصائي Oral Documentary',
  category: 'English Licence • L3 • S5',
  icon: '🎙️',
  description: 'Oral communication practices (S5) — Oral documentary [OFFICIAL | p.74] • فن الوثائقي الشفوي، دمج المقابلات الصوتية والأرشيفات، والسرد الاستقصائي متعدد الأصوات.',
  academicModule: 'Oral communication practices (S5) — Oral Documentary',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Oral Communication p.74)',
  grammarNotes: 'أساليب الوثائقي: voice-over narration, soundbite integration, narrative arc, polyphony.',
  practiceTip: 'HEAR: الاستماع لوثائقي إذاعي استقصائي. SAY: إلقاء نص سردي وثائقي بنبرة رصينة. WRITE: كتابة مخطط لسيناريو وثائقي شفوي قصير.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson28Cards,
  ...L3_S5_SCOPE
};

// Lesson 29: Translation — Idiomatic Expressions & Proverbs (p.75)
export const l3s5Lesson29Cards = createCards(
  'l3s5_w10_l29',
  'Translation / National Language1 (S5) — Traduire des expressions idiomatiques, Traduire des proverbes [OFFICIAL | p.75]',
  [
    'Idiomatic expressions and proverbs represent culturally bound metaphorical units whose meanings cannot be derived from individual words.',
    'Translating idioms literally produces bizarre, incomprehensible translations, known in translation studies as translationese.',
    'Strategies for translating idioms include using an idiom of similar meaning and form, similar meaning but dissimilar form, or paraphrasing.',
    'Proverbs encapsulate collective cultural wisdom, often requiring dynamic equivalence that matches cultural situations rather than literal words.',
    'When no cultural equivalent exists in the target language, the translator must deploy explanatory glossing or descriptive paraphrasing.',
    'Mastering idiomatic translation demonstrates profound bilingual competence and deep sensitivity to national cultural worldviews.'
  ],
  'Examine the translation strategies deployed for cultural proverbs between Arabic and English.',
  'In comparative translation studies, proverbs present formidable cultural hurdles. Translating the Arabic proverb al-sabr miftah al-faraj literally as patience is the key to relief communicates basic meaning but lacks idiomatic resonance. Translating it using the functional English cultural equivalent everything comes to him who waits captures identical folk wisdom with authentic target cadence. Conversely, when translating a culturally specific idiom like like a fish out of water into Arabic, the translator uses ka-samakatin kharija al-ma\', preserving both metaphorical image and psychological meaning.',
  'Analyze the danger of false friends and literalism when translating colloquial idiomatic metaphors.',
  'Inexperienced translators frequently stumble into literalism when confronted with opaque idioms. In English, the expression to kick the bucket is a colloquial euphemism for dying. Translating this literally into Arabic as rakala al-dalwa generates utter bewilderment. The professional translator must recognize the non-compositional nature of the idiom and substitute an appropriate Arabic cultural equivalent, such as fada rahmah or tawaffahu Allah. This cultural transposition distinguishes professional translation from automated dictionary lookup.',
);

export const l3s5Lesson29: Lesson = {
  id: 'l3s5_w10_l29',
  name: 'الدرس 29 (S5 • الأسبوع 10 / الحصة 2): Translation — ترجمة التعابير الاصطلاحية والأمثال الشعبية Idioms & Proverbs',
  category: 'English Licence • L3 • S5',
  icon: '💬',
  description: 'Translation / National Language1 (S5) — Traduire des expressions idiomatiques, Traduire des proverbes [OFFICIAL | p.75] • استراتيجيات ترجمة الأمثال والتعابير الاصطلاحية (Idioms & Proverbs)، التكافؤ الثقافي، وتجنب الترجمة الحرفية المشوهة.',
  academicModule: 'Translation (S5) — Idiomatic & Proverbial Translation',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Translation p.75)',
  grammarNotes: 'ترجمة الأمثال: cultural equivalence, non-compositional idioms, translationese, cultural transposition.',
  practiceTip: 'HEAR: الاستماع لأمثال مترجمة ثقافياً. SAY: نطق المثل الإنجليزي ومقابله العربي بطلاقة. WRITE: ترجمة 4 أمثال شعبية باعتماد التكافؤ الوظيفي.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson29Cards,
  ...L3_S5_SCOPE
};

// Lesson 30: Literature — Frederick Douglass: Slave Narratives (p.68)
export const l3s5Lesson30Cards = createCards(
  'l3s5_w10_l30',
  'Literature: Theory and Practice (S5) — Slave Narratives: Narrative of the Life of Frederick Douglass [OFFICIAL | p.68]',
  [
    'The antebellum slave narrative served as an autobiographical testament exposing the brutality of chattel slavery and arguing for abolition.',
    'Frederick Douglass\'s 1845 Narrative articulates his heroic journey from enslaved dehumanization to intellectual literacy and physical freedom.',
    'Douglass famously proclaimed that literacy is the direct pathway to freedom, recognizing education as incompatible with human bondage.',
    'His physical confrontation with the slave-breaker Edward Covey marks a pivotal psychological resurrection from a brute into a man.',
    'Douglass deploy sophisticated rhetorical tropes: chiasmus, biblical allusions, and irony to dismantle Southern Christian proslavery defenses.',
    'The Narrative established the foundational canon of African American literature, asserting Black humanity and constitutional rights.'
  ],
  'Examine the transformative connection between literacy and human liberation in Frederick Douglass\'s Narrative.',
  'In chapter six of his 1845 Narrative, Frederick Douglass documents the definitive intellectual epiphany of his existence. When his master Hugh Auld furiously forbids his mistress from teaching young Frederick the alphabet, declaring that learning will forever unfit him to be a slave, Douglass experiences profound illumination. From that moment, he understood that the master\'s power lay in enforcing intellectual ignorance. Douglass resolved to master reading and writing at all costs, recognizing literacy as the indispensable moral gateway through which enslaved human beings reclaim their stolen humanity.',
  'Analyze the rhetorical mastery and use of chiasmus in Frederick Douglass\'s description of his battle with Covey.',
  'Literary scholars revere Frederick Douglass\'s autobiography for its consummate rhetorical brilliance. Describing his decisive physical battle against the brutal slave-breaker Edward Covey, Douglass deploys an unforgettable chiasmus: You have seen how a man was made a slave; you shall see how a slave was made a man. By inverting the grammatical clauses, Douglass reflects the philosophical reversal of his destiny. His physical resistance broke Covey\'s psychological tyranny forever, reigniting his spirit of liberty and propelling his historic escape north to freedom.',
);

export const l3s5Lesson30: Lesson = {
  id: 'l3s5_w10_l30',
  name: 'الدرس 30 (S5 • الأسبوع 10 / الحصة 3): Literature — سير العبيد وسيرة فريدريك دوغلاس Frederick Douglass',
  category: 'English Licence • L3 • S5',
  icon: '⛓️',
  description: 'Literature: Theory and Practice (S5) — Slave Narratives: Narrative of the Life of Frederick Douglass An American Slave [OFFICIAL | p.68] • أدب سير العبيد، التحرر عبر محو الأمية، المواجهة الفاصلة مع كوفي والبلاغة الحجاجية لدوغلاس.',
  academicModule: 'Literature (S5) — Frederick Douglass & Slave Narratives',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Literature p.68)',
  grammarNotes: 'بلاغة دوغلاس: slave narrative genre, chiasmus, literacy as liberation, proslavery critique.',
  practiceTip: 'HEAR: الاستماع لقراءة معركة دوغلاس مع كوفي. SAY: نطق عبارة التوازي البلاغي (Chiasmus) بقوة. WRITE: تلخيص أثر القراءة في تحرر دوغلاس.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson30Cards,
  ...L3_S5_SCOPE
};
