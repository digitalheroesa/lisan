import { CardItem, Lesson } from '../types';
import { L3_S6_SCOPE } from '../utils/l1s1ScopeGuard';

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
    ...L3_S6_SCOPE
  }));
  cards.push({
    id: `${prefix}_c7`,
    num: '[7]',
    introSentence: p1Lead,
    en: p1Text,
    paragraph: p1Text,
    context: `C7-LEAD: ${p1Lead}`,
    academicRef: ref,
    ...L3_S6_SCOPE
  });
  cards.push({
    id: `${prefix}_c8`,
    num: '[8]',
    introSentence: p2Lead,
    en: p2Text,
    paragraph: p2Text,
    context: `C8-LEAD: ${p2Lead}`,
    academicRef: ref,
    ...L3_S6_SCOPE
  });
  return cards;
}

/**
 * =========================================================================
 * L3 — SEMESTER 6 — LESSONS PART 1 (Lessons 1 to 15)
 * Official Source: Centre universitaire d'Aflou / Canevas National LMD (Langue anglaise, S6)
 * =========================================================================
 */

// Lesson 1: Linguistics — Applied Linguistics & Second Language Acquisition (Krashen & Interlanguage)
export const l3s6Lesson1Cards = createCards(
  'l3s6_w1_l1',
  'Applied Linguistics (S6) — Second Language Acquisition Theories: Krashen & Selinker\'s Interlanguage [OFFICIAL | S6]',
  [
    'Second Language Acquisition investigates the cognitive, linguistic, and social mechanisms governing non-native language learning.',
    'Stephen Krashen formulated the Monitor Model comprising five foundational hypotheses: Acquisition-Learning, Natural Order, Monitor, Input, and Affective Filter.',
    'The Input Hypothesis posits that learners acquire language when exposed to comprehensible input that is slightly beyond their current level, formalized as i+1.',
    'Larry Selinker introduced the concept of Interlanguage, describing a dynamic, rule-governed linguistic system constructed by the second language learner.',
    'Interlanguage exhibits fossilization when target language forms cease to develop despite continued exposure and communicative practice.',
    'Universal Grammar theorists argue that innate cognitive principles constrain the hypotheses second language learners form about target syntax.'
  ],
  'Examine Stephen Krashen\'s Monitor Model and its distinction between implicit acquisition and explicit learning.',
  'In Second Language Acquisition theory, Stephen Krashen\'s Monitor Model represents one of the most widely debated paradigms in applied linguistics. Krashen drew a sharp boundary between language acquisition, which he defined as a subconscious, natural process identical to child native language development occurring through meaningful interaction, and language learning, which represents conscious, explicit knowledge of grammatical rules acquired through formal instruction. According to the Monitor Hypothesis, consciously learned grammar functions only as an internal editor or monitor under specific conditions: when the speaker has sufficient time, focuses on form, and knows the target rule. Krashen claimed that learning cannot convert into acquisition, a controversial claim challenged by subsequent cognitive interactionist researchers.',
  'Analyze Larry Selinker\'s construct of Interlanguage and the psychological mechanisms of fossilization.',
  'Larry Selinker coined the term Interlanguage in 1972 to characterize the separate linguistic system produced by adult second language learners, distinct from both their native language and the target language. Selinker identified five central psycholinguistic processes driving interlanguage development: language transfer from the native tongue, transfer of training, strategies of second language learning, strategies of communication, and overgeneralization of target language rules. Furthermore, Selinker formulated the concept of fossilization: the phenomenon whereby non-target linguistic items, rules, and subsystems become permanently fixed in a speaker\'s interlanguage, resisting eradication regardless of the learner\'s age or amount of communicative input.'
);

export const l3s6Lesson1: Lesson = {
  id: 'l3s6_w1_l1',
  name: 'الدرس 1 (S6 • الأسبوع 1 / الحصة 1): Linguistics — اللسانيات التطبيقية واكتساب اللغة الثانية (Krashen & Interlanguage)',
  category: 'English Licence • L3 • S6',
  icon: '🧠',
  description: 'Applied Linguistics (S6) — Second Language Acquisition Theories: Krashen & Selinker\'s Interlanguage [OFFICIAL | S6] • فرضيات كراشن الخمس (i+1)، مفهوم اللغة المرحلية (Interlanguage) لسيلينكر، وظاهرة التحجر اللغوي (Fossilization).',
  academicModule: 'Applied Linguistics (S6) — Second Language Acquisition',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Linguistics)',
  grammarNotes: 'اللسانيات التطبيقية: Krashen Monitor Model, comprehensible input i+1, affective filter, Selinker interlanguage, fossilization.',
  practiceTip: 'HEAR: استمع لشرح فرضيات كراشن الخمس. SAY: انطق الفروق الاصطلاحية بين Acquisition و Learning. WRITE: حلل أسباب التحجر اللغوي لدى متعلمي الإنجليزية بالجزائر.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson1Cards,
  ...L3_S6_SCOPE
};

// Lesson 2: Literature — Postmodern Fiction: Metafiction, Intertextuality & Fragmentation
export const l3s6Lesson2Cards = createCards(
  'l3s6_w1_l2',
  'Literature: 20th Century & Contemporary (S6) — Postmodern Fiction: Metafiction, Intertextuality & Fragmentation [OFFICIAL | S6]',
  [
    'Postmodern fiction emerged in the late twentieth century, characterized by profound skepticism toward grand narratives and absolute truths.',
    'Jean-François Lyotard famously defined the postmodern condition as an incredulity toward metanarratives of universal progress and rationality.',
    'Metafiction is fiction that self-consciously draws attention to its own status as an artificial construct, breaking the fourth wall of realism.',
    'Intertextuality, conceptualized by Julia Kristeva, posits that every literary text is an absorption and transformation of multiple prior texts.',
    'Pastiche operates as a blank parody, celebrating stylistic imitation and genre hybridity without satirical malice.',
    'Historiographic metafiction blends historical records with fictional invention, questioning the objective veracity of historical narratives.'
  ],
  'Examine the defining aesthetic techniques of postmodern literature and its rejection of Enlightenment rationalism.',
  'Postmodern literature arose in the aftermath of mid-twentieth-century geopolitical crises, challenging the Enlightenment assumption that human reason and scientific empiricism can construct an objective, coherent representation of reality. Postmodern novelists such as John Fowles, Kurt Vonnegut, and Salman Rushdie abandoned linear chronologies, omniscient narrators, and unified plots. Instead, they deployed radical narrative fragmentation, temporal distortions, and ontological uncertainty. By highlighting the fabricated nature of texts through metafictional authorial intrusions and contradictory narrative endings, postmodern fiction forces readers to confront the premise that reality itself is a linguistically constructed artifact.',
  'Analyze Linda Hutcheon\'s concept of historiographic metafiction and its interrogation of historical truth.',
  'Literary theorist Linda Hutcheon formulated the term historiographic metafiction to describe novels that are intensely self-reflexive yet paradoxically lay claim to historical events and personages. Works such as Fowles\'s The French Lieutenant\'s Woman or Rushdie\'s Midnight\'s Children do not deny that history happened, but they insist that our access to the past is always mediated by textual archives, ideological discourses, and subjective narrative interpretations. By juxtaposing documented historical facts with blatant fiction, historiographic metafiction questions who possesses the institutional power to write official history and foregrounds marginalized perspectives excluded from canonical records.'
);

export const l3s6Lesson2: Lesson = {
  id: 'l3s6_w1_l2',
  name: 'الدرس 2 (S6 • الأسبوع 1 / الحصة 2): Literature — أدب ما بعد الحداثة: الميتاسرد، التناص، والتفكك السردي Postmodern Fiction',
  category: 'English Licence • L3 • S6',
  icon: '📖',
  description: 'Literature: 20th Century & Contemporary (S6) — Postmodern Fiction: Metafiction, Intertextuality & Fragmentation [OFFICIAL | S6] • تفكيك السرديات الكبرى لليوتار، تقنيات الميتاسرد (Metafiction)، التناص لكريستيفا (Intertextuality)، والميتاسرد التأريخي لـ Linda Hutcheon.',
  academicModule: 'Literature (S6) — Postmodern Fiction & Critical Theory',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Literature)',
  grammarNotes: 'النقد الأدبي المعاصر: metanarratives, metafiction, Julia Kristeva intertextuality, Linda Hutcheon historiographic metafiction, pastiche.',
  practiceTip: 'HEAR: استمع لنقد Lyotard للسرديات الكبرى. SAY: انطق مصطلحات Metafiction و Historiographic Metafiction بدقة. WRITE: لخص كيف يكسر الميتاسرد الإيهام الواقعي.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson2Cards,
  ...L3_S6_SCOPE
};

// Lesson 3: Civilisation — The Cold War: Origins, Iron Curtain, Marshall Plan & Containment
export const l3s6Lesson3Cards = createCards(
  'l3s6_w1_l3',
  'Civilisation (S6) — The Cold War: Origins, Iron Curtain, Marshall Plan & US Foreign Policy of Containment [OFFICIAL | S6]',
  [
    'The Cold War was an ideological, geopolitical, and military confrontation between the Western capitalist bloc and the Soviet communist bloc.',
    'Winston Churchill\'s 1946 Sinews of Peace address famously warned that an Iron Curtain had descended across the European continent.',
    'The Truman Doctrine of 1947 pledged American financial and military assistance to nations resisting subjugation by armed communist minorities.',
    'George Kennan\'s Long Telegram established the strategic doctrine of Containment, urging patient counter-pressure against Soviet expansionism.',
    'The 1948 Marshall Plan invested billions of dollars in European economic reconstruction to stabilize democracies and prevent communist revolutions.',
    'The establishment of NATO in 1949 institutionalized collective Western defense under the principle that an attack on one is an attack on all.'
  ],
  'Examine the ideological origins of the Cold War and the declaration of the Truman Doctrine.',
  'Following the collapse of the Nazi regime, the wartime alliance between the United States and the Soviet Union dissolved rapidly into ideological hostility. The United States championing liberal democracy and free-market capitalism viewed Soviet territorial expansion in Eastern Europe as an existential threat to freedom. In March 1947, President Harry Truman announced the Truman Doctrine before a joint session of Congress, requesting military aid for Greece and Turkey. This declaration established Containment as the guiding principle of American foreign policy for over four decades, dividing the international system into two irreconcilable geopolitical camps and committing the US to global military engagement.',
  'Analyze the economic and political significance of the Marshall Plan and the creation of NATO.',
  'Conceived by US Secretary of State George Marshall in 1947, the European Recovery Program, known universally as the Marshall Plan, provided over thirteen billion dollars in economic assistance to rebuild Western Europe\'s devastated infrastructure. The initiative achieved twin objectives: revitalizing European industrial productivity and insulating fragile democracies against communist electoral triumphs. Simultaneously, the Berlin Blockade of 1948 demonstrated that economic aid alone was insufficient. In April 1949, twelve Western nations signed the North Atlantic Treaty, creating NATO and cementing collective defense under Article 5, which established an integrated military umbrella across the Atlantic alliance.'
);

export const l3s6Lesson3: Lesson = {
  id: 'l3s6_w1_l3',
  name: 'الدرس 3 (S6 • الأسبوع 1 / الحصة 3): Civilisation — الحرب الباردة: الستار الحديدي، خطة مارشال، وسياسة الاحتواء The Cold War',
  category: 'English Licence • L3 • S6',
  icon: '🌐',
  description: 'Civilisation (S6) — The Cold War: Origins, Iron Curtain, Marshall Plan & US Foreign Policy of Containment [OFFICIAL | S6] • خطاب تشرشل والستار الحديدي 1946، مبدأ ترومان، برقية جورج كينان وسياسة الاحتواء (Containment)، مشروع مارشال، وتأسيس حلف الناتو 1949.',
  academicModule: 'Civilisation (S6) — The Cold War & Global Geopolitics',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Civilisation)',
  grammarNotes: 'الحضارة الأنجلوأمريكية: Churchill Iron Curtain, Truman Doctrine, Kennan containment, Marshall Plan, NATO collective security Article 5.',
  practiceTip: 'HEAR: استمع لمقتطف من خطاب Churchill "Iron Curtain". SAY: انطق مصطلح Containment Doctrine بوضوح. WRITE: حلل دور مشروع مارشال في ترسيخ المعسكر الغربي.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson3Cards,
  ...L3_S6_SCOPE
};

// Lesson 4: Didactics — Language Testing & Assessment: Validity, Reliability & Practicality
export const l3s6Lesson4Cards = createCards(
  'l3s6_w2_l4',
  'Didactics & TEFL (S6) — Language Testing & Assessment: Principles of Validity, Reliability & Practicality [OFFICIAL | S6]',
  [
    'Language testing is the systematic evaluation of a learner\'s language competence and communicative performance under standardized conditions.',
    'Validity is the paramount testing criterion, assessing whether a test actually measures what it purports to measure and nothing else.',
    'Construct validity evaluates whether a test reflects the underlying theoretical construct of language proficiency, such as communicative competence.',
    'Reliability refers to the statistical consistency, stability, and dependability of test scores across different testing occasions and raters.',
    'Practicality balances the pedagogical value of an assessment against institutional constraints such as financial costs, time, and administrative logistics.',
    'Washback or backwash denotes the direct positive or negative impact that a high-stakes examination exerts on curriculum design and classroom teaching.'
  ],
  'Examine the multifaceted nature of test validity in foreign language assessment.',
  'In educational measurement and language testing, validity represents the most foundational quality of any assessment instrument. Testing theorists emphasize that validity is not a static property of the test itself, but an ongoing evaluative judgment regarding the adequacy of interpretations and actions based on test scores. Content validity ensures that the exam items representatively sample the syllabus domain. Criterion-related validity correlates test scores with external benchmarks, either concurrently or predictively. Most importantly, construct validity examines whether the testing tasks accurately operationalize the theoretical construct of communicative competence, ensuring that irrelevant factors such as test anxiety do not corrupt test scores.',
  'Analyze the tension between test reliability, practicality, and the phenomenon of washback.',
  'Language test developers operate in constant negotiation between reliability, practicality, and pedagogical washback. While objective multiple-choice tests maximize inter-rater reliability and administrative practicality, they often fail to capture authentic spoken and written communicative performance. Conversely, direct performance assessments such as open-ended interviews and essay portfolios possess high authenticity and generate beneficial washback—encouraging teachers to engage students in authentic communicative tasks. However, performance assessments demand intensive scoring rubrics, rater calibration to maintain reliability, and substantial time resources, requiring balanced assessment design.'
);

export const l3s6Lesson4: Lesson = {
  id: 'l3s6_w2_l4',
  name: 'الدرس 4 (S6 • الأسبوع 2 / الحصة 1): Didactics — تقويم واختبارات اللغة: الصدق، الثبات، وأثر الاختبار (Washback)',
  category: 'English Licence • L3 • S6',
  icon: '📋',
  description: 'Didactics & TEFL (S6) — Language Testing & Assessment: Principles of Validity, Reliability & Practicality [OFFICIAL | S6] • معايير القياس اللغوي: الصدق (Validity)، الثبات الإحصائي (Reliability)، القابلية للتطبيق (Practicality)، والأثر الرجعي للامتحان (Washback effect).',
  academicModule: 'Didactics (S6) — Language Testing & Assessment',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Didactics)',
  grammarNotes: 'ديداكتيك الإنجليزية: construct/content validity, inter-rater reliability, test practicality, washback/backwash effect.',
  practiceTip: 'HEAR: استمع لشرح مفهوم Washback في الامتحانات الوطنية. SAY: انطق مصطلحات Validity و Reliability بطلاقة. WRITE: صمم جدول مواصفات لاختبار مهارة الكتابة يوازن بين الصدق والثبات.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson4Cards,
  ...L3_S6_SCOPE
};

// Lesson 5: ESP — The Roles of the ESP Practitioner: Teacher, Designer, Researcher & Evaluator
export const l3s6Lesson5Cards = createCards(
  'l3s6_w2_l5',
  'English for Specific Purposes (S6) — The Multiple Roles of the ESP Practitioner [OFFICIAL | S6]',
  [
    'In specialized English teaching, Dudley-Evans and St John prefer the comprehensive term ESP practitioner over the traditional title of teacher.',
    'The ESP practitioner performs five distinct professional roles: teacher, course designer and materials provider, collaborator, researcher, and evaluator.',
    'As a course designer, the practitioner translates raw needs analysis data into specialized instructional syllabi and authentic tasks.',
    'As a collaborator, the practitioner works closely with subject-matter specialists in engineering, medicine, law, or business.',
    'As a researcher, the practitioner conducts genre analysis and corpus-based investigations into domain-specific discourse communities.',
    'As an evaluator, the practitioner conducts continuous diagnostic assessment of student progress and ongoing evaluation of course effectiveness.'
  ],
  'Examine Dudley-Evans and St John\'s fivefold definition of the ESP practitioner.',
  'In English for Specific Purposes pedagogy, Tony Dudley-Evans and Maggie Jo St John established that the responsibilities of the ESP instructor extend far beyond classroom language delivery. Because published commercial textbooks rarely match the exact linguistic requirements of specialized workplace cohorts, the instructor must operate as a versatile practitioner. The practitioner functions as an autonomous course designer selecting and adapting authentic domain texts, as a collaborator liaising with subject experts to understand technical processes, as a researcher analyzing specialized rhetorical genres, and as an evaluator monitoring whether training targets are achieved. This multifaceted identity demands high intellectual flexibility and interdisciplinary curiosity.',
  'Analyze the dynamics of collaboration between the ESP practitioner and subject-matter specialists.',
  'One of the most complex challenges facing the ESP practitioner is navigating communication with content specialists in disciplines such as petroleum engineering, pharmacology, or commercial law. Because the ESP instructor is not a subject expert, successful course design depends on effective professional collaboration. Dudley-Evans and St John distinguish three levels of collaboration: cooperation, where the language teacher simply gathers information about the subject curriculum; collaboration, where the language teacher and subject specialist plan coordinated tasks; and team-teaching, where both instructors teach simultaneously in the same lecture hall. Such partnership bridges the gap between disciplinary knowledge and linguistic performance.'
);

export const l3s6Lesson5: Lesson = {
  id: 'l3s6_w2_l5',
  name: 'الدرس 5 (S6 • الأسبوع 2 / الحصة 2): ESP — أدوار ممارس الإنجليزية لأغراض خاصة The ESP Practitioner',
  category: 'English Licence • L3 • S6',
  icon: '👔',
  description: 'English for Specific Purposes (S6) — The Multiple Roles of the ESP Practitioner [OFFICIAL | S6] • الأدوار الخمسة لدودلي-إيفانز وسانت جون: المعلم، مصمم المناهج، الباحث، المتعاون مع أساتذة التخصص، والمقيم، وتحديات التدريس المشترك (Team-teaching).',
  academicModule: 'ESP (S6) — The ESP Practitioner & Professional Roles',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 ESP)',
  grammarNotes: 'مقررات ESP: Dudley-Evans & St John practitioner roles, subject-specialist collaboration, interdisciplinary team-teaching, course evaluation.',
  practiceTip: 'HEAR: استمع لشرح مستويات التعاون الثلاثة في ESP. SAY: انطق أدوار الممارس الخمسة بالإنجليزية. WRITE: لخص كيف يتعاون أستاذ الإنجليزية مع مهندس النفط في ورشة تقنية.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson5Cards,
  ...L3_S6_SCOPE
};

// Lesson 6: Research Methodology — Dissertation Architecture: Chapters, Questions & Hypotheses
export const l3s6Lesson6Cards = createCards(
  'l3s6_w2_l6',
  'Research Methodology & Final Dissertation Project (S6) — Undergraduate Dissertation Architecture [OFFICIAL | S6]',
  [
    'The undergraduate graduation dissertation (Mémoire de fin d\'études) constitutes the culminating scholarly monograph of the English Licence.',
    'A standard academic dissertation comprises five core chapters: Introduction, Literature Review, Methodology, Results and Discussion, and Conclusion.',
    'The General Introduction formulates the research problem, statement of significance, research questions, and tentative hypotheses.',
    'The Literature Review critically synthesizes theoretical frameworks and empirical studies, identifying the precise niche investigated.',
    'The Methodology chapter documents research design, participants, sampling techniques, data collection instruments, and ethical protocols.',
    'Clear alignment between research questions, data collection tools, and data analysis procedures ensures scholarly rigor.'
  ],
  'Examine the structural architecture and scholarly coherence of an undergraduate English Licence dissertation.',
  'The undergraduate dissertation represents the highest academic demonstration of research independence and critical inquiry within the Algerian university system. A successful monograph is governed by internal structural coherence, where each chapter flows logically into the next. The General Introduction establishes the academic rationale, presenting clearly defined research questions that directly address an unresolved pedagogical or linguistic gap. The Literature Review establishes the theoretical baseline, while the Methodology chapter provides an exhaustive, replicable blueprint of empirical procedures. The Results and Discussion chapter analyzes findings against initial hypotheses, culminating in pedagogical implications and recommendations for future academic research.',
  'Analyze the formulation of researchable questions and testable hypotheses in empirical investigations.',
  'A common pitfall in student dissertations is proposing overly broad or unanswerable research inquiries. High-caliber methodology demands operationalizing broad topics into specific, researchable questions that can be investigated through empirical instruments. For descriptive inquiries, researchers formulate questions exploring perceptions or frequencies; for comparative or quasi-experimental studies, they articulate directional hypotheses predicting statistically significant differences between experimental and control cohorts. The null hypothesis (H0) assumes no difference, while the alternative hypothesis (H1) posits a significant relationship. Ensuring that instruments directly measure variables specified in hypotheses is the hallmark of sound scientific method.'
);

export const l3s6Lesson6: Lesson = {
  id: 'l3s6_w2_l6',
  name: 'الدرس 6 (S6 • الأسبوع 2 / الحصة 3): Research Methodology — هيكل مذكرة التخرج وصياغة الأسئلة والفرضيات Dissertation Architecture',
  category: 'English Licence • L3 • S6',
  icon: '🎓',
  description: 'Research Methodology & Final Dissertation Project (S6) — Undergraduate Dissertation Architecture [OFFICIAL | S6] • فصول مذكرة التخرج الخمسة (Introduction, Literature Review, Methodology, Results & Discussion, Conclusion)، وصياغة الأسئلة والفرضيات (H0 & H1).',
  academicModule: 'Methodology (S6) — Dissertation Architecture & Research Design',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Methodology)',
  grammarNotes: 'منهجية البحث: five-chapter monograph structure, operationalized research questions, null and alternative hypotheses H0/H1, empirical coherence.',
  practiceTip: 'HEAR: استمع لشرح معايير تحكيم مذكرة الليسانس. SAY: انطق أسماء الفصول الخمسة وترتيبها الأكاديمي. WRITE: اكتب صياغة محكمة لإشكالية وفرضيتين لمذكرة تخرج مقترحة.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson6Cards,
  ...L3_S6_SCOPE
};

// Lesson 7: Reading & Writing Workshop — Writing Empirical Results & Synthesizing Findings
export const l3s6Lesson7Cards = createCards(
  'l3s6_w3_l7',
  'Reading and Writing Workshop (S6) — Writing Empirical Results & Synthesizing Findings [OFFICIAL | S6]',
  [
    'The Results chapter presents empirical data objectively without speculative interpretation, utilizing text, tables, and figures.',
    'Researchers must guide the reader through graphical data by highlighting statistical trends, frequencies, and significant discrepancies.',
    'Synthesis involves integrating quantitative percentage tables with qualitative interview excerpts to illustrate overarching research themes.',
    'Academic prose in reporting results requires formal past tense: the survey revealed, participants reported, and data indicated.',
    'Redundant presentation—repeating every single numeral from a table within the accompanying paragraph—must be strictly avoided.',
    'Reporting negative or unexpected results honestly demonstrates academic integrity and rigorous scholarly objectivity.'
  ],
  'Examine best practices for presenting quantitative and qualitative findings in dissertation research.',
  'Writing the Results section demands precise academic register and visual discipline. When presenting quantitative data, researchers must not merely dump raw frequency tables into the text. Instead, every visual aid—whether a bar chart, pie chart, or correlation matrix—must be introduced, described, and synthesized. The accompanying commentary should highlight salient trends, maximum and minimum values, and statistically significant patterns. In mixed-methods inquiries, the quantitative findings are enriched by verbatim qualitative quotes from interviews or classroom observations, providing contextual nuance that explains why participants responded in particular ways.',
  'Analyze strategies for synthesizing multi-source empirical data into thematic coherence.',
  'Data synthesis represents the intellectual bridge between raw empirical observations and academic knowledge claims. Rather than organizing findings mechanically question by question, proficient academic writers organize the chapter around core research themes corresponding to their conceptual framework. By constructing synthesis matrices, the researcher triangulates survey statistics, classroom observation tallies, and interview testimonies under common thematic headings. This multi-layered presentation demonstrates that the findings are robust, mutually corroborating, and free from single-instrument measurement bias, preparing a solid foundation for the ensuing Discussion chapter.'
);

export const l3s6Lesson7: Lesson = {
  id: 'l3s6_w3_l7',
  name: 'الدرس 7 (S6 • الأسبوع 3 / الحصة 1): Reading & Writing — كتابة فصل النتائج وتركيب البيانات Empirical Results Synthesis',
  category: 'English Licence • L3 • S6',
  icon: '📊',
  description: 'Reading and Writing Workshop (S6) — Writing Empirical Results & Synthesizing Findings [OFFICIAL | S6] • كتابة فصل النتائج (Results Chapter)، قراءة الجداول والرسوم البيانية وتجنب الحشو، وتركيب البيانات الكمية والنوعية في محاور موضوعاتية متماسكة.',
  academicModule: 'Workshop (S6) — Writing Results & Data Synthesis',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Workshop)',
  grammarNotes: 'الكتابة الأكاديمية: reporting verbs, data commentary, synthesis matrices, multi-source triangulation, non-redundant description.',
  practiceTip: 'HEAR: استمع لتعليق أكاديمي على جدول إحصائي. SAY: انطق عبارات الربط الوصفية (As shown in Table 3, the data indicate...). WRITE: اكتب فقرة وصفية لجدول استبيان يقيس قلق التحدث لدى الطلبة.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson7Cards,
  ...L3_S6_SCOPE
};

// Lesson 8: Oral Communication — The Undergraduate Dissertation Viva: Defense Protocols & Rehearsal
export const l3s6Lesson8Cards = createCards(
  'l3s6_w3_l8',
  'Oral Communication Practices (S6) — Undergraduate Dissertation Viva Defense Protocols & Rehearsal [OFFICIAL | S6]',
  [
    'The dissertation viva (soutenance de mémoire) is a formal oral defense where candidates present and defend their research before an academic jury.',
    'A typical oral defense presentation lasts between fifteen and twenty minutes, structured around core research contributions.',
    'Candidates must introduce the research problem, justify the methodological design, highlight key results, and discuss limitations.',
    'Anticipating potential examiner questions during rehearsal significantly reduces performance anxiety and enhances fluency.',
    'When addressing critical feedback, candidates should demonstrate intellectual composure, acknowledging limitations without defensive hostility.',
    'Professional dress, assertive eye contact, and articulate vocal projection project academic authority and scholarly readiness.'
  ],
  'Examine the formal protocols and rhetorical timing of the undergraduate dissertation defense.',
  'The undergraduate dissertation defense represents a milestone assessment marking the student\'s transition from learner to certified researcher. Given the strict fifteen to twenty-minute presentation limit imposed by university defense committees, timing is critical. Candidates must avoid wasting precious minutes reciting basic textbook definitions. Instead, the oral exposition must focus directly on what the candidate investigated, why the methodology was appropriate, what empirical insights were discovered, and what practical pedagogical solutions are recommended. Rehearsing with a digital timer ensures that all slides are covered smoothly without the committee chairperson intervening to truncate the presentation.',
  'Analyze strategies for handling difficult examiner challenges and jury cross-examination.',
  'The cross-examination phase of the defense frequently induces the greatest anxiety among undergraduate students. However, examiners challenge methodology, sample sizes, or theoretical frameworks not to disqualify the candidate, but to assess the candidate\'s depth of scholarly understanding. When questioned about a methodological limitation—such as the absence of a control group—the candidate should respond professionally: That is a valid observation; while resource constraints limited our design to a single intact class, we utilized triangulation to strengthen internal validity. Conceding legitimate boundaries while defending core evidence demonstrates genuine academic maturity.',
  );

export const l3s6Lesson8: Lesson = {
  id: 'l3s6_w3_l8',
  name: 'الدرس 8 (S6 • الأسبوع 3 / الحصة 2): Oral Communication — بروتوكول مناقشة مذكرة التخرج والتدريب الشفوي Viva Defense Protocols',
  category: 'English Licence • L3 • S6',
  icon: '🎙️',
  description: 'Oral Communication Practices (S6) — Undergraduate Dissertation Viva Defense Protocols & Rehearsal [OFFICIAL | S6] • التوقيت الرسمي لعرض المناقشة (15-20 دقيقة)، هندسة الشرائح، إدارة التوتر، والرد الرصين على تساؤلات وملاحظات لجنة المناقشة.',
  academicModule: 'Oral Communication (S6) — Dissertation Viva Defense',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Oral Communication)',
  grammarNotes: 'التواصل الشفوي: timed academic defense, jury cross-examination rhetoric, graceful concessions, non-defensive justification.',
  practiceTip: 'HEAR: استمع لرد طالب متميز على ملاحظة نقدية من رئيس اللجنة. SAY: تدرب على جملة الشكر والرد الأكاديمي الرصين. WRITE: أعد خطة عرض مدتها 15 دقيقة موزعة على 10 شرائح.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson8Cards,
  ...L3_S6_SCOPE
};

// Lesson 9: Translation — Literary Translation: Figurative Language, Metaphors & Cultural Symbolism
export const l3s6Lesson9Cards = createCards(
  'l3s6_w3_l9',
  'Translation / National Language 2 (S6) — Literary Translation: Figurative Language, Metaphors & Cultural Symbolism [OFFICIAL | S6]',
  [
    'Literary translation transcends literal semantic accuracy, striving to recreate the aesthetic rhythm, emotional resonance, and voice of the original.',
    'Metaphor translation poses formidable challenges because metaphorical imagery is deeply rooted in target culture worldviews.',
    'Peter Newmark proposed seven strategies for translating metaphors, ranging from reproducing the same image to converting metaphor to sense.',
    'Translating Arabic figurative devices such as majaz, isti\'ara, and kinaya into English requires functional poetic equivalence.',
    'Cultural symbolism often carries antithetical connotations across languages: an owl symbolizes wisdom in English but ill omen in classical Arabic.',
    'Domestication adapts the text to target cultural norms, whereas foreignization deliberately preserves the source text\'s cultural alterity.'
  ],
  'Examine Peter Newmark\'s taxonomy of metaphor translation and cultural transposition.',
  'In translation studies, Peter Newmark identified metaphor as the central test of a translator\'s creative competence and cultural sensitivity. When confronting dead or standard metaphors, finding direct equivalents is straightforward. However, creative or original metaphors crafted by literary authors require sophisticated choices. Newmark outlined seven potential procedures: reproducing the same image in the target language, replacing the source image with a recognized target cultural image, translating metaphor by simile, translating metaphor by simile plus sense, converting metaphor to sense (paraphrase), deleting redundant metaphors, or translating metaphor by the same image combined with explanatory glossing.',
  'Analyze Lawrence Venuti\'s dichotomy of Domestication and Foreignization in literary translation.',
  'Translation theorist Lawrence Venuti sparked an ongoing debate regarding the ethics of literary translation by formulating the concepts of Domestication and Foreignization. Domestication entails an ethnocentric reduction of the foreign text to target cultural values, producing a translation that reads with deceptive, transparent fluency while erasing the cultural otherness of the source literature. Conversely, Foreignization actively resists target linguistic hegemony by registering the linguistic and cultural differences of the foreign text, sending the reader abroad rather than bringing the author home. In translating Arabic literary masterpieces into English, foreignizing choices preserve authentic cultural integrity.',
  );

export const l3s6Lesson9: Lesson = {
  id: 'l3s6_w3_l9',
  name: 'الدرس 9 (S6 • الأسبوع 3 / الحصة 3): Translation — الترجمة الأدبية: الصور البيانية، الاستعارة، والرمزية الثقافية Literary Translation',
  category: 'English Licence • L3 • S6',
  icon: '🎭',
  description: 'Translation / National Language 2 (S6) — Literary Translation: Figurative Language, Metaphors & Cultural Symbolism [OFFICIAL | S6] • استراتيجيات بيتر نيومارك السبع لترجمة الاستعارة، ثنائية التوطين والتغريب لـ Venuti (Domestication vs Foreignization)، وترجمة الكناية والمجاز.',
  academicModule: 'Translation (S6) — Literary Translation & Cultural Poetics',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Translation)',
  grammarNotes: 'الترجمة الأدبية: Newmark metaphor strategies, Venuti domestication/foreignization, cultural symbolism, isti\'ara translation.',
  practiceTip: 'HEAR: استمع لمقارنة بين ترجمتين مختلفتين لقصيدة شعرية. SAY: انطق مصطلحات Domestication و Foreignization بوضوح. WRITE: ترجم بيتين شعريين بتطبيق استراتيجية التغريب الواعي.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson9Cards,
  ...L3_S6_SCOPE
};

// Lesson 10: Projet Professionnel — Career Pathways for English Graduates & Ministerial Decree 1275
export const l3s6Lesson10Cards = createCards(
  'l3s6_w4_l10',
  'Projet Professionnel & Entrepreneuriat (S6) — Career Pathways & Algerian Ministerial Decree 1275 [OFFICIAL | S6]',
  [
    'The English Licence degree opens diverse professional pathways in secondary education, certified translation, diplomacy, and digital industries.',
    'Algerian Ministerial Decree 1275 establishes the framework "A Degree – A Startup / A Degree – A Patent" across Algerian universities.',
    'Under Decree 1275, undergraduate and master\'s students can prepare an innovative startup business plan as their graduation project.',
    'The Algerian National Auto-Entrepreneur Status (Decree 22-386) enables freelance translators and content specialists to operate legally.',
    'Graduates can launch specialized knowledge ventures in digital translation services, language testing centers, and educational technology.',
    'Building a professional LinkedIn presence and continuous professional development (CPD) are vital for modern career mobility.'
  ],
  'Examine Algerian Ministerial Decree 1275 and the transformation of graduation projects into startup ventures.',
  'In a historic reform of higher education in Algeria, the Ministry of Higher Education and Scientific Research enacted Ministerial Decree 1275 (Arrêté 1275) under the slogan "Un diplôme – une startup / Un diplôme – un brevet d\'invention". This framework revolutionized the traditional academic dissertation model by granting students the legal and institutional opportunity to replace conventional theoretical monographs with concrete entrepreneurial projects. Supported by university business incubators, English Licence graduates are empowered to develop innovative startups in language technology, speech annotation, digital localization, automated translation software, and online tutoring platforms, fostering direct economic diversification.',
  'Analyze the legal framework of the Algerian Auto-Entrepreneur status for language professionals.',
  'Enacted under Executive Decree 22-386 and Law 22-23, the Algerian National Auto-Entrepreneur Agency (ANAE) provides freelance professionals with formal legal recognition, preferential taxation (5% flat tax), and national social security coverage. For English graduates specializing in freelance translation, academic copywriting, cross-cultural consulting, or digital content editing, this regulatory framework eliminates administrative hurdles that previously pushed freelancers into the informal sector. By registering as certified auto-entrepreneurs, graduates can invoice domestic and international clients legally, opening dynamic entrepreneurial avenues in the burgeoning global knowledge economy.',
  );

export const l3s6Lesson10: Lesson = {
  id: 'l3s6_w4_l10',
  name: 'الدرس 10 (S6 • الأسبوع 4 / الحصة 1): Projet Professionnel — الآفاق المهنية لخريجي الإنجليزية والقرار الوزاري 1275 Decree 1275',
  category: 'English Licence • L3 • S6',
  icon: '🚀',
  description: 'Projet Professionnel & Entrepreneuriat (S6) — Career Pathways & Algerian Ministerial Decree 1275 [OFFICIAL | S6] • القرار الوزاري 1275 (شهادة - مؤسسة ناشئة)، قانون المقاول الذاتي بالجزائر (المرسوم 22-386)، ومشاريع التخرج الريادية في الترجمة والرقمنة.',
  academicModule: 'Projet Professionnel (S6) — Career Pathways & Decree 1275',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Projet Professionnel)',
  grammarNotes: 'ريادة الأعمال الجامعية: Decree 1275, university incubator, auto-entrepreneur status (ANAE), language startups, digital localization.',
  practiceTip: 'HEAR: استمع لشرح آليات تمويل المشاريع الناشئة وفق القرار 1275. SAY: انطق مصطلحات Auto-Entrepreneur و Business Incubator. WRITE: صمم فكرة مشروع ناشئ مبني على شهادة الليسانس في الإنجليزية.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson10Cards,
  ...L3_S6_SCOPE
};

// Lesson 11: Linguistics — Psycholinguistics: Language Processing, Mental Lexicon & Cognitive Aptitude
export const l3s6Lesson11Cards = createCards(
  'l3s6_w4_l11',
  'Applied Linguistics (S6) — Psycholinguistics: Language Processing, Mental Lexicon & Cognitive Aptitude [OFFICIAL | S6]',
  [
    'Psycholinguistics investigates the mental mechanisms and neurocognitive architectures underlying language comprehension, production, and storage.',
    'The mental lexicon is the organized cognitive dictionary stored in long-term memory, structuring lexical access via phonological and semantic networks.',
    'Spreading activation models explain how activating one word (doctor) semantically primes related lexical nodes (hospital, nurse) in milliseconds.',
    'Sentence parsing models, such as the Garden-Path model, illustrate how the human brain resolves temporary syntactic ambiguities in real time.',
    'Working memory capacity, measured through reading span tests, directly correlates with reading comprehension and second language aptitude.',
    'Language aptitude consists of distinct cognitive abilities: phonemic coding, grammatical sensitivity, and inductive language learning capacity.'
  ],
  'Examine the cognitive architecture of the mental lexicon and semantic priming effects.',
  'In psycholinguistic research, the mental lexicon is conceptualized not as an alphabetical list, but as an intricately interconnected, multidimensional network of phonological, morphological, and semantic representations. Lexical access—the speed with which speakers retrieve words from memory—is remarkably rapid, occurring within approximately two hundred milliseconds. Through semantic priming experiments, cognitive psychologists demonstrated the spreading activation model: when a speaker perceives a target word, activation automatically spreads along associative pathways, lowering the recognition threshold for semantically related concepts. Studying bilingual mental lexicons reveals how proficient bilinguals navigate two distinct lexical systems simultaneously.',
  'Analyze the garden-path model and syntactic parsing in human sentence comprehension.',
  'When processing spoken or written language, the human sentence parsing mechanism must make instantaneous syntactic decisions as words arrive sequentially. The Garden-Path model posits that the parser initially builds a single syntactic tree guided by universal cognitive heuristics: Minimal Attachment, which builds the simplest structure with fewest nodes, and Late Closure, which attaches incoming items to the current phrase. When incoming words contradict this initial parse—as in the famous sentence "The horse raced past the barn fell"—the parser experiences a processing breakdown, requiring cognitive reanalysis. Understanding parsing sheds light on how non-native learners navigate complex syntax.',
  );

export const l3s6Lesson11: Lesson = {
  id: 'l3s6_w4_l11',
  name: 'الدرس 11 (S6 • الأسبوع 4 / الحصة 2): Linguistics — اللسانيات النفسية: المعجم الذهني ومعالجة الجمل Psycholinguistics & Processing',
  category: 'English Licence • L3 • S6',
  icon: '🔬',
  description: 'Applied Linguistics (S6) — Psycholinguistics: Language Processing, Mental Lexicon & Cognitive Aptitude [OFFICIAL | S6] • بنية المعجم الذهني (Mental Lexicon)، نموذج التنشيط الانتشاري (Spreading activation)، الإعراب الذهني ونموذج مسار الحديقة (Garden-Path).',
  academicModule: 'Applied Linguistics (S6) — Psycholinguistics & Cognitive Processing',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Linguistics)',
  grammarNotes: 'اللسانيات النفسية: mental lexicon, semantic priming, spreading activation, garden-path parsing, minimal attachment, working memory.',
  practiceTip: 'HEAR: استمع لشرح جملة مسار الحديقة (Garden-path sentence). SAY: انطق مصطلح Psycholinguistics ومعنى Mental Lexicon. WRITE: حلل كيف يعالج الدماغ الغموض النحوي المؤقت.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson11Cards,
  ...L3_S6_SCOPE
};

// Lesson 12: Literature — Theatre of the Absurd: Samuel Beckett's Waiting for Godot
export const l3s6Lesson12Cards = createCards(
  'l3s6_w4_l12',
  'Literature: 20th Century & Contemporary (S6) — Theatre of the Absurd: Samuel Beckett\'s Waiting for Godot [OFFICIAL | S6]',
  [
    'The Theatre of the Absurd emerged in post-war Europe, dramatizing the meaningless, irrational condition of human existence.',
    'Martin Esslin coined the term Theatre of the Absurd, drawing philosophical inspiration from Albert Camus\'s Myth of Sisyphus.',
    'Samuel Beckett\'s 1953 masterpiece Waiting for Godot subverts traditional dramatic conventions: nothing happens, nobody comes, nobody goes.',
    'Vladimir and Estragon pass time in repetitive, circular dialogue, waiting beside a barren tree for an enigmatic figure who never arrives.',
    'The play dismantles traditional theatrical realism: plot, psychological character development, and linear temporality are annihilated.',
    'Beckett explores profound existential themes: metaphysical alienation, linguistic inadequacy, waiting as existence, and human resilience.'
  ],
  'Examine the philosophical foundations of Martin Esslin\'s Theatre of the Absurd and its existential context.',
  'Following the catastrophic horrors of World War II and the atomic devastation of Hiroshima, traditional humanist assumptions regarding rational progress collapsed. In The Myth of Sisyphus, Albert Camus diagnosed the human condition as fundamentally absurd: a permanent, agonizing divorce between human longing for meaning and the cold, silent indifference of the universe. Critic Martin Esslin identified a cadre of avant-garde playwrights—chief among them Samuel Beckett, Eugène Ionesco, and Harold Pinter—who did not merely debate the absurd in philosophical treatises, but enacted absurdity directly through theatrical form, dismantling conventional causality, stage realism, and linear dialogue.',
  'Analyze the subversion of plot and circular dramatic structure in Beckett\'s Waiting for Godot.',
  'Samuel Beckett\'s Waiting for Godot famously prompted the legendary review by Vivian Mercier: "a play in which nothing happens, twice." Divided into two symmetrical acts that mirror each other almost verbatim, the play rejects Aristotle\'s requirements for exposition, rising action, climax, and resolution. Vladimir and Estragon engage in comic cross-talk, vaudevillian routines, philosophical musings, and suicidal contemplation, yet remain perpetually paralyzed by their futile expectation of Godot. The barren tree, which miraculously sprouts four or five leaves in Act Two, offers an ironic glimmer of organic time in an otherwise frozen, metaphysical void.',
  );

export const l3s6Lesson12: Lesson = {
  id: 'l3s6_w4_l12',
  name: 'الدرس 12 (S6 • الأسبوع 4 / الحصة 3): Literature — مسرح العبث وصامويل بيكيت: في انتظار غودو Waiting for Godot',
  category: 'English Licence • L3 • S6',
  icon: '🎭',
  description: 'Literature: 20th Century & Contemporary (S6) — Theatre of the Absurd: Samuel Beckett\'s Waiting for Godot [OFFICIAL | S6] • مسرح العبث لمارتن إسلين، فلسفة كامو والعبثية، تحطيم السرد والزمن في مسرحية "في انتظار غودو"، والدائرية الوجودية لفلاديمير وإستراغون.',
  academicModule: 'Literature (S6) — Theatre of the Absurd & Samuel Beckett',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Literature)',
  grammarNotes: 'المسرح المعاصر: Theatre of the Absurd, Martin Esslin, Camus Myth of Sisyphus, circular dramatic structure, Godot allegory.',
  practiceTip: 'HEAR: استمع للحوار الدائري الشهير بين Vladimir و Estragon. SAY: انطق مصطلح Theatre of the Absurd بفصاحة. WRITE: حلل رمزية شجرة بيكيت في الفصلين الأول والثاني.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson12Cards,
  ...L3_S6_SCOPE
};

// Lesson 13: Civilisation — Thatcherism & Neoliberal Britain: Privatisation, Miners' Strike & Deregulation
export const l3s6Lesson13Cards = createCards(
  'l3s6_w5_l13',
  'Civilisation (S6) — Thatcherism & Neoliberal Britain: Privatisation, Miners\' Strike & Deregulation [OFFICIAL | S6]',
  [
    'Margaret Thatcher served as British Prime Minister from 1979 to 1990, radically transforming Britain\'s socio-economic landscape.',
    'Thatcherism dismantled the post-war consensus, championing free-market monetarism, deregulation, and the reduction of state intervention.',
    'Major state-owned utilities were privatised, including British Telecom, British Gas, British Airways, and British Steel.',
    'The 1984–1985 Miners\' Strike represented a historic industrial battle, culminating in the decisive defeat of the National Union of Mineworkers.',
    'The 1986 Big Bang deregulated financial markets in the City of London, transforming it into a global banking powerhouse.',
    'Thatcher promoted popular capitalism through the Right to Buy scheme, allowing council housing tenants to purchase their homes.'
  ],
  'Examine the core ideological tenets of Thatcherism and the dismantling of the post-war Keynesian consensus.',
  'Taking office following the Winter of Discontent in 1979, Margaret Thatcher launched an ideological counter-revolution against thirty years of post-war social democratic consensus. Strongly influenced by neoliberal economists Friedrich Hayek and Milton Friedman, Thatcherism rejected Keynesian demand management and state-guaranteed full employment. Instead, Thatcher prioritized conquering inflation through monetary restraint, curtailing government spending, curbing trade union immunities, and promoting radical individualism—epitomized in her controversial remark that "there is no such thing as society, there are individual men and women, and there are families."',
  'Analyze the socio-economic impact of privatisation and the 1984–1985 Miners\' Strike in Britain.',
  'Thatcher\'s economic restructuring rested upon aggressive privatisation and the confrontation with militant trade unions. By privatizing colossal state monopolies such as British Telecom and British Airways, the government generated billions for the Treasury and expanded share ownership to the middle classes. However, the closure of unprofitable coal pits triggered the brutal year-long Miners\' Strike of 1984–1985 led by Arthur Scargill. The ultimate defeat of the miners broke the political power of organized labor, accelerating the deindustrialization of Northern England and widening deep regional socio-economic divides between the industrial North and the affluent financial South.',
  );

export const l3s6Lesson13: Lesson = {
  id: 'l3s6_w5_l13',
  name: 'الدرس 13 (S6 • الأسبوع 5 / الحصة 1): Civilisation — التاتشرية وبريطانيا النيوليبرالية: الخصخصة وإضراب عمال المناجم Thatcherism',
  category: 'English Licence • L3 • S6',
  icon: '🏛️',
  description: 'Civilisation (S6) — Thatcherism & Neoliberal Britain: Privatisation, Miners\' Strike & Deregulation [OFFICIAL | S6] • مارغريت تاتشر والنيوليبرالية، تفكيك إجماع ما بعد الحرب، الخصخصة الشاملة، إضراب عمال المناجم 1984-1985، والانفجار المالي في لندن 1986.',
  academicModule: 'Civilisation (S6) — Contemporary British Civilisation & Thatcherism',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Civilisation)',
  grammarNotes: 'الحضارة البريطانية: Thatcherism, neoliberal monetarism, privatization of utilities, 1984 miners strike, deregulation Big Bang 1986.',
  practiceTip: 'HEAR: استمع لتصريح تاتشر حول الاقتصاد والمجتمع. SAY: انطق مصطلحات Privatisation و Monetarism بطلاقة. WRITE: قارن بين دولة الرفاه سنة 1945 وسياسات تاتشر سنة 1979.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson13Cards,
  ...L3_S6_SCOPE
};

// Lesson 14: Didactics — The Competency-Based Approach (CBA / المقاربة بالكفاءات) in Algerian Education
export const l3s6Lesson14Cards = createCards(
  'l3s6_w5_l14',
  'Didactics & TEFL (S6) — The Competency-Based Approach (CBA / المقاربة بالكفاءات) in Algerian Education [OFFICIAL | S6]',
  [
    'The Competency-Based Approach (CBA / المقاربة بالكفاءات) represents the official national pedagogical framework in Algerian secondary and middle schools.',
    'A competency is defined as the capacity to mobilize an integrated set of cognitive, linguistic, and socio-affective resources to solve real-world problems.',
    'CBA shifts educational practice from passive accumulation of isolated knowledge to active performance in authentic target situations.',
    'The project work cycle serves as the integrating pedagogical framework across Algerian national English curricula (1AM to 3AS).',
    'Formative assessment in CBA utilizes criterion-referenced evaluation grids, assessing criteria such as relevance, coherence, and linguistic accuracy.',
    'The teacher acts as a learning facilitator and mediator, scaffolding learners toward autonomous self-regulation and critical thinking.'
  ],
  'Examine the foundational principles of the Competency-Based Approach in the Algerian educational reform.',
  'Introduced as part of the comprehensive national educational reform in the early 2000s, the Competency-Based Approach (CBA / المقاربة بالكفاءات) aligned Algerian foreign language pedagogy with international constructivist learning theories. Drawing upon the work of Philippe Perrenoud and Xavier Roegiers, CBA defines learning not as memorizing grammatical rules or isolated vocabulary lists, but as developing the competence to act. A competency represents the internalized capability to mobilize and orchestrate a complex constellation of knowledge (savoir), skills (savoir-faire), and social attitudes (savoir-être) to resolve complex communicative situations in authentic real-life contexts.',
  'Analyze the structure of integration situations (situations d\'intégration) and criterion-referenced assessment in CBA.',
  'At the pedagogical core of CBA in Algerian English classrooms is the situation of integration (situation d\'intégration). At the end of each instructional sequence, learners are presented with a complex communicative problem that requires combining previously taught linguistic items, discourse markers, and cultural knowledge. To assess learner production objectively, teachers deploy criterion-referenced assessment rubrics based on explicit criteria: pertinence (task achievement), coherence (logical flow and paragraph structure), correct linguistic usage (grammar and vocabulary accuracy), and perfectionnement (creative originality). This formative evaluation provides targeted diagnostic feedback that drives learner autonomy.',
  );

export const l3s6Lesson14: Lesson = {
  id: 'l3s6_w5_l14',
  name: 'الدرس 14 (S6 • الأسبوع 5 / الحصة 2): Didactics — المقاربة بالكفاءات في المنظومة التربوية الجزائرية Competency-Based Approach (CBA)',
  category: 'English Licence • L3 • S6',
  icon: '🎯',
  description: 'Didactics & TEFL (S6) — The Competency-Based Approach (CBA / المقاربة بالكفاءات) in Algerian Education [OFFICIAL | S6] • المقاربة بالكفاءات الرسمية بالجزائر (بيرنو وروبيرت)، وضعيات الإدماج (Situations d\'intégration)، بيداغوجيا المشروع، وشبكات التقويم المعياري.',
  academicModule: 'Didactics (S6) — Competency-Based Approach in Algeria',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Didactics)',
  grammarNotes: 'ديداكتيك الجزائر: Competency-Based Approach (CBA), mobilization of resources, situation d\'intégration, criterion-referenced evaluation.',
  practiceTip: 'HEAR: استمع لشرح مفهوم وضعية الإدماج في منهاج التعليم الثانوي. SAY: انطق تعريف Competency بدقة ديداكتيكية. WRITE: صمم شبكة تقويم معياري (Rubric) لتقييم مقال إدماجي لتلاميذ 3AS.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson14Cards,
  ...L3_S6_SCOPE
};

// Lesson 15: ESP — English for Science & Technology (EST) vs English for Business & Economics (EBE)
export const l3s6Lesson15Cards = createCards(
  'l3s6_w5_l15',
  'English for Specific Purposes (S6) — English for Science & Technology (EST) vs Business & Economics (EBE) [OFFICIAL | S6]',
  [
    'English for Science and Technology (EST) and English for Business and Economics (EBE) represent the two largest sub-branches of ESP.',
    'EST discourse is characterized by objective reporting, passive constructions, nominalizations, mathematical formulations, and Greek/Latin affixes.',
    'EBE discourse blends technical financial terminology with persuasive marketing rhetoric, strategic negotiation, and intercultural politeness.',
    'The grammatical profile of scientific English prioritizes agentless passives to foreground empirical processes rather than personal agency.',
    'Business English emphasizes transactional and relational competencies: drafting executive summaries, managing board meetings, and resolving disputes.',
    'Corpus linguistics enables ESP practitioners to extract specialized frequency lists and concordances tailored to each disciplinary genre.'
  ],
  'Contrast the linguistic, syntactic, and rhetorical features of EST and EBE discourse.',
  'Within specialized English pedagogy, English for Science and Technology (EST) and English for Business and Economics (EBE) diverge markedly in rhetorical purpose and syntactic choices. EST texts—such as chemical engineering papers or medical laboratory reports—strive for absolute referential objectivity and replicability. They exhibit heavy nominalization (converting verbs into abstract nouns), dense noun pre-modification, and passive voice to emphasize scientific phenomena over human actors. In contrast, EBE discourse is inherently pragmatic, persuasive, and communicative. It requires mastery of modal nuances for polite diplomacy, strategic framing for boardroom presentations, and persuasive rhetoric for international contract negotiation.',
  'Analyze the role of specialized corpora and concordance tools in designing EST and EBE materials.',
  'Modern ESP course design has been transformed by computer-assisted corpus linguistics. Rather than relying on intuition or obsolete general dictionaries, instructors analyze multimillion-word corpora representing authentic disciplinary discourse—such as the Michigan Corpus of Academic Spoken English (MICASE) or specialized financial journalism corpora. By extracting keyword lists, lexical bundles (frequent four-word strings like "as a result of"), and concordances, practitioners identify the exact collocations and rhetorical moves essential for target students, developing empirically validated vocabulary exercises and authentic reading materials.',
  );

export const l3s6Lesson15: Lesson = {
  id: 'l3s6_w5_l15',
  name: 'الدرس 15 (S6 • الأسبوع 5 / الحصة 3): ESP — الإنجليزية للعلوم والتكنولوجيا (EST) مقابل الإنجليزية للأعمال والاقتصاد (EBE)',
  category: 'English Licence • L3 • S6',
  icon: '🔬',
  description: 'English for Specific Purposes (S6) — English for Science & Technology (EST) vs Business & Economics (EBE) [OFFICIAL | S6] • الخصائص النحوية والتركيبية للخطاب العلمي (EST: المبني للمجهول، الاسمنة)، وخطاب الأعمال (EBE: التفاوض، الإقناع)، ودور لغويات المدونات (Corpora).',
  academicModule: 'ESP (S6) — EST vs EBE Discourse Analysis',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 ESP)',
  grammarNotes: 'تحليل خطاب ESP: scientific nominalization, agentless passives, lexical bundles, business persuasion, corpus concordances.',
  practiceTip: 'HEAR: استمع لمقارنة بين فقرة بحث طبي وفقرة تفاوض مالي. SAY: انطق مصطلحات Nominalization و Agentless Passive. WRITE: حول فقرة علمية سردية إلى صياغة EST محكمة مبنية للمجهول.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson15Cards,
  ...L3_S6_SCOPE
};
