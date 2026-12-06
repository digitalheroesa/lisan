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
 * L3 — SEMESTER 5 — LESSONS PART 3 (Lessons 31 to 45)
 * Official Source: Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5)
 * =========================================================================
 */

// Lesson 31: Linguistics — Diglossia, Bilingualism & Code-Switching (p.67)
export const l3s5Lesson31Cards = createCards(
  'l3s5_w11_l31',
  'Linguistics (S5) — Diglossia, Bilingualism, Code-switching and Code-mixing [OFFICIAL | p.67]',
  [
    'Ferguson defined diglossia as a sociolinguistic situation where two varieties of a language exist side by side with complementary social functions.',
    'In a classic diglossic speech community, the High variety is formally acquired through education, while the Low variety is natively acquired in home environments.',
    'Bilingualism refers to an individual\'s psychological ability to use two languages, whereas diglossia characterizes the societal division of linguistic functions.',
    'Code-switching involves alternating between two languages within a single conversation, fulfilling communicative, affective, and identity functions.',
    'Poplack formulated structural constraints on code-switching, notably the equivalence constraint and the free morpheme constraint.',
    'Code-mixing occurs when lexical items or grammatical morphemes from two languages are integrated within a single clausal boundary.'
  ],
  'Differentiate between Ferguson\'s classical diglossia and Fishman\'s extended societal diglossia.',
  'In sociolinguistic theory, Charles Ferguson introduced the concept of diglossia in 1959 to describe speech communities where two genetically related varieties of the same language coexist: a prestigious High (H) variety used for literature, education, and formal religion, and a colloquial Low (L) variety reserved for domestic intimacy and folk humor. Joshua Fishman subsequently expanded this framework to include unrelated languages functioning in functional complementarity, such as Guarani and Spanish in Paraguay. While Ferguson restricted diglossia to varieties of a single linguistic system, Fishman\'s broader definition emphasizes societal multilingual compartmentalization without requiring genetic kinship between the varieties.',
  'Analyze the structural and social motivations governing conversational code-switching in multilingual societies.',
  'Far from being a sign of linguistic deficiency, code-switching represents a sophisticated communicative strategy deployed by fluent bilinguals. Carol Myers-Scotton\'s Matrix Language Frame model illustrates that speakers maintain a dominant matrix language providing the morphosyntactic frame while inserting content words from the embedded language. Socially, Peter Auer distinguishes between discourse-related code-switching, which serves rhetorical functions like emphasis, quotation, or topic change, and participant-related code-switching, which negotiates social distance and group solidarity. Consequently, code-switching operates as an active verbal resource for projecting multifaceted cultural identities.'
);

export const l3s5Lesson31: Lesson = {
  id: 'l3s5_w11_l31',
  name: 'الدرس 31 (S5 • الأسبوع 11 / الحصة 1): Linguistics — الازدواجية اللغوية والتبديل الرمزي Diglossia & Code-Switching',
  category: 'English Licence • L3 • S5',
  icon: '🗣️',
  description: 'Linguistics (S5) — Diglossia, Bilingualism, Code-switching and Code-mixing [OFFICIAL | p.67] • الازدواجية اللغوية (Diglossia) لفرغسون وفيشمان، التبديل اللغوي (Code-switching)، والتداخل اللفظي (Code-mixing) ووظائفهما الاجتماعية والنحوية.',
  academicModule: 'Linguistics (S5) — Diglossia, Bilingualism & Code-Switching',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.67)",
  grammarNotes: 'علم اللغة الاجتماعي: High vs Low variety, functional complementarity, Poplack constraints, Matrix Language Frame.',
  practiceTip: 'HEAR: استمع لأمثلة التبديل الرمزي بين الإنجليزية والعربية. SAY: انطق الفروق الاصطلاحية بين Diglossia و Bilingualism. WRITE: لخص نموذجي فرغسون وفيشمان في فقرة مقارنة.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson31Cards,
  ...L3_S5_SCOPE
};

// Lesson 32: Didactics — Communicative Language Teaching (CLT) & Communicative Competence (p.70)
export const l3s5Lesson32Cards = createCards(
  'l3s5_w11_l32',
  'Didactics (S5) — Communicative Language Teaching (CLT) and Communicative Competence [OFFICIAL | p.70]',
  [
    'Communicative Language Teaching shifted pedagogical focus from grammatical mastery of linguistic forms to functional communicative competence.',
    'Dell Hymes coined communicative competence in response to Chomsky\'s linguistic competence, emphasizing knowledge of sociolinguistic appropriateness.',
    'Canale and Swain\'s communicative competence framework integrates grammatical, sociolinguistic, discourse, and strategic competencies.',
    'In CLT classrooms, learners engage in authentic communicative activities such as information-gap tasks, role-plays, and problem-solving simulations.',
    'The teacher\'s role in CLT shifts decisively from authoritative transmitter of knowledge to facilitator, guide, and independent participant.',
    'Errors in CLT are viewed as natural, developmental evidence of the learner\'s emerging interlanguage rather than catastrophic failures.'
  ],
  'Examine Dell Hymes\'s critique of Chomsky and the formulation of communicative competence.',
  'In the late 1960s, anthropological linguist Dell Hymes mounted a historic critique against Noam Chomsky\'s idealized notion of linguistic competence. Chomsky defined competence purely as an idealized native speaker\'s tacit knowledge of abstract grammatical rules in a completely homogeneous speech community. Hymes argued that a person who possessed only grammatical knowledge would be a social monster, producing grammatically flawless sentences that are socially bizarre or inappropriate. Hymes introduced communicative competence, famously insisting that there are rules of use without which the rules of grammar are useless. This paradigm shift gave birth to Communicative Language Teaching worldwide.',
  'Analyze the four sub-competencies of Canale and Swain\'s pedagogical communicative model.',
  'Michael Canale and Merrill Swain synthesized Hymes\'s insights into an operational four-part model that transformed EFL curriculum design. Grammatical competence encompasses mastery of phonology, morphology, syntax, and vocabulary. Sociolinguistic competence requires understanding social conventions, politeness registers, and cultural appropriateness across varied settings. Discourse competence involves the ability to combine ideas into coherent and cohesive spoken or written texts. Finally, strategic competence consists of verbal and non-verbal compensatory strategies used to repair breakdowns in communication, such as paraphrasing unfamiliar vocabulary or requesting clarification.'
);

export const l3s5Lesson32: Lesson = {
  id: 'l3s5_w11_l32',
  name: 'الدرس 32 (S5 • الأسبوع 11 / الحصة 2): Didactics — المقاربة التواصلية والكفاءة التواصلية CLT & Competence',
  category: 'English Licence • L3 • S5',
  icon: '💡',
  description: 'Didactics (S5) — Communicative Language Teaching (CLT) and Communicative Competence [OFFICIAL | p.70] • التحول نحو التدريس التواصلي، نقد هايمز لتشومسكي، نموذج كنال وسوين الرباعي، والأنشطة التفاعلية المبنية على فجوة المعلومات.',
  academicModule: 'Didactics (S5) — CLT & Communicative Competence',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.70)",
  grammarNotes: 'ديداكتيك الإنجليزية: grammatical, sociolinguistic, discourse, and strategic competence; information-gap pedagogy.',
  practiceTip: 'HEAR: استمع لشرح أبعاد نموذج Canale & Swain. SAY: انطق تعريف Hymes للكفاءة التواصلية. WRITE: صمم نشاط information-gap يطبق مبادئ CLT.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson32Cards,
  ...L3_S5_SCOPE
};

// Lesson 33: Literature — Modernist Poetry: T.S. Eliot & The Waste Land (p.68)
export const l3s5Lesson33Cards = createCards(
  'l3s5_w11_l33',
  'Literature: Theory and Practice (S5) — Modernist Poetry: T.S. Eliot\'s The Waste Land [OFFICIAL | p.68]',
  [
    'High Modernist poetry responded to the psychological trauma, cultural disintegration, and spiritual bankruptcy caused by World War I.',
    'T.S. Eliot\'s 1922 landmark poem The Waste Land exemplifies modernism through fragmentation, polyphony, collage, and allusive density.',
    'Eliot introduced the objective correlative: a set of objects, a situation, or chain of events serving as the formula for a particular emotion.',
    'The poem opens with the famous inversion April is the cruellest month, subverting Chaucerian spring regeneration into agonizing memory.',
    'The mythical method, championed by Eliot in his review of Joyce\'s Ulysses, manipulates a continuous parallel between contemporaneity and antiquity.',
    'Eliot integrates diverse voices, multiple languages, and eastern philosophy, culminating in the Sanskrit benediction Shantih shantih shantih.'
  ],
  'Examine the function of the mythical method and collage technique in T.S. Eliot\'s The Waste Land.',
  'In his critical essay on James Joyce, T.S. Eliot defined the mythical method as manipulating a continuous parallel between contemporaneity and antiquity to give shape and significance to the immense panorama of futility and anarchy that is contemporary history. In The Waste Land, Eliot draws extensively upon Jessie Weston\'s study of the Holy Grail legend and James Frazer\'s The Golden Bough. The barren, infertile landscape of modern London reflects the wounded Fisher King\'s spiritual paralysis. By juxtaposing classical myth with gritty urban vignettes, Eliot creates an allusive collage that laments the loss of transcendental coherence in post-war European civilization.',
  'Analyze Eliot\'s theory of the objective correlative and its application to literary modernism.',
  'In his essay Hamlet and His Problems, T.S. Eliot formulated one of modernism\'s most influential aesthetic doctrines: the objective correlative. Eliot asserted that the only way of expressing emotion in the form of art is by finding an objective correlative; in other words, a set of objects, a situation, a chain of events which shall be the formula of that particular emotion, such that when the external facts are given, the emotion is immediately evoked. Rather than indulging in romantic subjective confessionalism, modernist poets demand depersonalized craftsmanship where imagery and structural rhythm carry the full weight of philosophical despair.'
);

export const l3s5Lesson33: Lesson = {
  id: 'l3s5_w11_l33',
  name: 'الدرس 33 (S5 • الأسبوع 11 / الحصة 3): Literature — شعر الحداثة وت.س. إليوت Modernist Poetry & T.S. Eliot',
  category: 'English Licence • L3 • S5',
  icon: '📜',
  description: 'Literature: Theory and Practice (S5) — Modernist Poetry: T.S. Eliot\'s The Waste Land [OFFICIAL | p.68] • شعر الحداثة بعد الحرب العالمية الأولى، قصيدة الأرض الخراب (The Waste Land)، المعادل الموضوعي (Objective Correlative)، والمنهج الأسطوري.',
  academicModule: 'Literature (S5) — Modernist Poetry & T.S. Eliot',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.68)",
  grammarNotes: 'النقد الأدبي الحداثي: objective correlative, mythical method, collage technique, allusive polyphony.',
  practiceTip: 'HEAR: استمع لإلقاء T.S. Eliot لمقطع افتتاحية الأرض الخراب. SAY: أتقن نطق مصطلح Objective Correlative بدقة. WRITE: حلل دلالة تفكك السرد في الشعر الحداثي.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson33Cards,
  ...L3_S5_SCOPE
};

// Lesson 34: Civilisation — Post-War Britain & The Welfare State (p.69)
export const l3s5Lesson34Cards = createCards(
  'l3s5_w12_l34',
  'Civilisation, Culture and Interculturality1 (S5) — Post-War Britain, The Beveridge Report & The Welfare State [OFFICIAL | p.69]',
  [
    'The 1942 Beveridge Report laid the philosophical foundation for the post-war British welfare state by targeting five Giant Evils.',
    'Sir William Beveridge identified the Five Giants as Want, Disease, Ignorance, Squalor, and Idleness, proposing universal social security.',
    'The landslide election of Clement Attlee\'s Labour government in 1945 initiated a transformative programme of democratic socialist reform.',
    'Aneurin Bevan spearheaded the creation of the National Health Service in 1948, providing healthcare free at the point of delivery.',
    'The post-war consensus represented a broad cross-party agreement supporting Keynesian economics, full employment, and state-funded welfare.',
    'Major strategic industries including coal, railways, gas, and electricity were nationalised to rebuild Britain\'s war-damaged infrastructure.'
  ],
  'Examine the radical socio-political vision of the 1942 Beveridge Report and its battle against the Five Giants.',
  'Published in the darkest days of the Second World War, Sir William Beveridge\'s 1942 report on Social Insurance and Allied Services captured the British public\'s collective yearning for a more equitable post-war society. Beveridge famously conceptualized poverty and social distress as Five Giant Evils stalking the nation: Want, Disease, Ignorance, Squalor, and Idleness. To conquer them, he proposed a revolutionary compulsory national insurance scheme based on flat-rate contributions guaranteeing flat-rate subsistence benefits from the cradle to the grave. The report became an instant publishing sensation, transforming social security from a stigmatized charitable relief into an inalienable democratic citizenship right.',
  'Analyze Aneurin Bevan\'s founding of the National Health Service (NHS) and the post-war consensus.',
  'Under Clement Attlee\'s post-war Labour administration, Health Minister Aneurin Bevan overcame fierce opposition from the British Medical Association to establish the National Health Service on July 5, 1948. Built upon three core socialist principles—that services should be comprehensive, universal, and free at the point of delivery—the NHS democratized medical treatment overnight. Combined with the nationalization of basic industries and Keynesian demand management, this policy created the post-war consensus, an enduring thirty-year political settlement between Labour and Conservatives that prioritised social security and full employment until the rise of Thatcherism in 1979.'
);

export const l3s5Lesson34: Lesson = {
  id: 'l3s5_w12_l34',
  name: 'الدرس 34 (S5 • الأسبوع 12 / الحصة 1): Civilisation — بريطانيا بعد الحرب ودولة الرفاه Post-War Welfare State',
  category: 'English Licence • L3 • S5',
  icon: '🏛️',
  description: 'Civilisation, Culture and Interculturality1 (S5) — Post-War Britain, The Beveridge Report & The Welfare State [OFFICIAL | p.69] • تقرير بيفريدج والعمالقة الخمسة، حكومة كليمنت أتلي 1945، تأسيس خدمة الصحة الوطنية (NHS)، والإجماع السياسي بعد الحرب.',
  academicModule: 'Civilisation (S5) — Post-War Britain & The Welfare State',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.69)",
  grammarNotes: 'الحضارة البريطانية: Beveridge report, the Five Giants, cradle-to-grave welfare, NHS, post-war consensus.',
  practiceTip: 'HEAR: استمع لخطاب أتلي وبيفان عند إطلاق الـ NHS. SAY: انطق أسماء العمالقة الخمسة بالإنجليزية (Want, Disease, Ignorance, Squalor, Idleness). WRITE: لخص أثر دولة الرفاه على الطبقة العاملة.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson34Cards,
  ...L3_S5_SCOPE
};

// Lesson 35: ESP — Course Design & Syllabus Approaches in ESP (p.71)
export const l3s5Lesson35Cards = createCards(
  'l3s5_w12_l35',
  'English for specific purposes (S5) — Course Design & Syllabus Approaches in ESP [OFFICIAL | p.71]',
  [
    'Course design in ESP is the process of interpreting raw needs analysis data into a structured system of pedagogical learning experiences.',
    'Hutchinson and Waters identify three main approaches to course design: language-centred, skills-centred, and learning-centred.',
    'A language-centred approach draws a direct line between the linguistic performance in the target situation and the syllabus content.',
    'A skills-centred approach focuses on underlying cognitive and communicative abilities that enable learners to process domain-specific discourse.',
    'A learning-centred approach views the learner as an active problem-solver whose cognitive journey determines effective curriculum progression.',
    'Genre-based syllabi organize learning around the conventional communicative moves of professional communities, such as medical case reports.'
  ],
  'Contrast Hutchinson and Waters\'s language-centred and learning-centred approaches to ESP course design.',
  'In English for Specific Purposes curriculum theory, Tom Hutchinson and Alan Waters establish a crucial dichotomy between language-centred and learning-centred designs. A language-centred approach begins with target situation analysis, extracts linguistic structures or lexical items commonly used by professionals, and presents them sequentially to learners. Although straightforward, it treats learners as passive receptacles and confuses target competence with the process of language learning. Conversely, a learning-centred approach recognizes that learning is an active cognitive process. It takes into account learner motivation, background knowledge, and evolving communicative strategies, acknowledging that the path from novice to expert is rarely linear.',
  'Examine the integration of genre analysis and rhetorical moves in professional ESP syllabi.',
  'Modern ESP course design heavily incorporates John Swales\'s genre analysis framework. Rather than teaching isolated grammatical patterns or technical vocabulary lists, genre-based syllabi analyze how professional discourse communities structure communication to achieve communicative goals. For instance, an English for Academic Purposes course guides postgraduate students through the CARS model (Create a Research Space) to master writing scholarly introductions. Learners deconstruct the conventional moves: establishing a research territory, creating a niche by identifying gaps, and occupying the niche. This rhetorical training empowers students to participate successfully in their target academic discourse communities.'
);

export const l3s5Lesson35: Lesson = {
  id: 'l3s5_w12_l35',
  name: 'الدرس 35 (S5 • الأسبوع 12 / الحصة 2): ESP — تصميم المساقات والمقررات لأغراض خاصة ESP Course Design',
  category: 'English Licence • L3 • S5',
  icon: '⚙️',
  description: 'English for specific purposes (S5) — Course Design & Syllabus Approaches in ESP [OFFICIAL | p.71] • تصميم المقررات لأغراض خاصة لهتشينسون ووترز، المناهج المتمحورة حول المهارة والمتعلم، وتحليل الأجناس الخطابية لسويلز (Swales CARS model).',
  academicModule: 'ESP (S5) — Course Design & Syllabus Approaches',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.71)",
  grammarNotes: 'مقررات ESP: language-centred vs learning-centred, Swales CARS model, target communicative moves, discourse communities.',
  practiceTip: 'HEAR: استمع لشرح حركات نموذج CARS الأكاديمي. SAY: انطق خطوات Create a Research Space بالترتيب. WRITE: صمم هيكل مساق مصغر لطلبة العلوم الطبية.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson35Cards,
  ...L3_S5_SCOPE
};

// Lesson 36: Research Methodology — Research Designs: Quantitative, Qualitative & Mixed Methods (p.72)
export const l3s5Lesson36Cards = createCards(
  'l3s5_w12_l36',
  'University Research Methodology (S5) — Research Designs: Quantitative, Qualitative and Mixed-Methods [OFFICIAL | p.72]',
  [
    'A research design is the overarching strategic blueprint that guides empirical data collection, measurement, and statistical or thematic analysis.',
    'Quantitative research is grounded in positivist epistemology, utilizing numerical data, operationalized variables, and inferential statistics.',
    'Qualitative research operates within constructivist paradigms, investigating naturalistic human experience, meanings, and contextual depth.',
    'Experimental quantitative designs establish causality through random assignment, independent variable manipulation, and control groups.',
    'Qualitative designs include ethnography, case studies, phenomenology, and grounded theory, prioritizing participant voice over generalizability.',
    'Mixed-methods research integrates quantitative and qualitative methodologies to achieve complementary triangulation and profound analytical validity.'
  ],
  'Examine the epistemological and methodological divide between quantitative and qualitative research paradigms.',
  'In university research methodology, the choice of research design reflects competing philosophical worldviews. Quantitative research, originating in the natural sciences, is anchored in positivism and post-positivism. It posits an objective reality that can be objectively measured through empirical observation, hypotheses testing, structured questionnaires, and statistical regression, striving for universal generalizability and replicability. Conversely, qualitative research is rooted in interpretivism and social constructivism. It assumes that social reality is socially constructed and subjective. Rather than seeking statistical averages, qualitative researchers deploy semi-structured interviews and thematic analysis to capture rich, nuanced lived experiences.',
  'Analyze Creswell\'s typology of mixed-methods designs and the role of methodological triangulation.',
  'To overcome the limitations of purist paradigms, John Creswell formulated a comprehensive typology of mixed-methods research designs: convergent parallel, explanatory sequential, and exploratory sequential. In an explanatory sequential design, the researcher collects and analyzes quantitative data first, followed by qualitative inquiry to explain unexpected survey patterns or outlier results in greater depth. Methodological triangulation combines multiple methods, investigator perspectives, and data sources to study the same phenomenon. This dialectical synthesis compensates for the inherent biases of single methods, enhancing construct validity and yielding robust academic findings.'
);

export const l3s5Lesson36: Lesson = {
  id: 'l3s5_w12_l36',
  name: 'الدرس 36 (S5 • الأسبوع 12 / الحصة 3): Research Methodology — تصاميم البحث: الكمية والنوعية والمختلطة Research Designs',
  category: 'English Licence • L3 • S5',
  icon: '📊',
  description: 'University Research Methodology (S5) — Research Designs: Quantitative, Qualitative and Mixed-Methods [OFFICIAL | p.72] • التصاميم التجريبية والكمية، النماذج النوعية والتأويلية، التصاميم المختلطة لكريسويل (Mixed Methods)، والتثليث المنهجي (Triangulation).',
  academicModule: 'Methodology (S5) — Quantitative, Qualitative & Mixed Methods',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.72)",
  grammarNotes: 'منهجية البحث: positivism vs interpretivism, experimental control, Creswell sequential designs, triangulation, construct validity.',
  practiceTip: 'HEAR: استمع لشرح تصميم Explanatory Sequential لكريسويل. SAY: انطق الفرق بين Quantitative و Qualitative بطلاقة. WRITE: حدد تصميم البحث المناسب لدراسة أثر القلق اللغوي على التحدث.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson36Cards,
  ...L3_S5_SCOPE
};

// Lesson 37: Reading & Writing Workshop — Writing Research Proposals & Abstracts (p.73)
export const l3s5Lesson37Cards = createCards(
  'l3s5_w13_l37',
  'Reading and Writing Workshop (S5) — Research Proposals and Academic Abstracts [OFFICIAL | p.73]',
  [
    'A university research proposal is a formal scholarly document justifying the necessity, feasibility, and methodological rigor of an inquiry.',
    'The core components of a research proposal include the problem statement, research questions, literature review, methodology, and timeline.',
    'The statement of the problem must clearly identify a documented empirical or theoretical gap within the existing academic literature.',
    'An academic abstract is a concise, self-contained summary of an entire study, typically ranging between 150 and 250 words.',
    'Structured abstracts systematically outline background context, research purpose, methodology, key findings, and academic implications.',
    'Precise scholarly register, discipline-specific terminology, and hedging language characterize high-impact research proposals.'
  ],
  'Examine the structural architecture and persuasive function of an academic research proposal.',
  'An academic research proposal serves as an intellectual contract and persuasive pitch evaluated by university supervisory committees. Its primary purpose is not merely to describe a fascinating topic, but to demonstrate that a significant problem exists and that the researcher possesses the methodological competence to investigate it within temporal and institutional constraints. The proposal opens with a razor-sharp background leading directly into the statement of the problem. It formulates clear, researchable questions, establishes the study\'s theoretical significance, and outlines the data collection instruments, target population, and ethical considerations. Precision and clarity inspire supervisory confidence.',
  'Analyze the conventions and rhetorical moves of writing high-impact academic abstracts.',
  'Despite its brevity, the academic abstract is frequently the most widely read section of any published paper or dissertation. Effective abstract writing adheres to five essential rhetorical moves: establishing the research territory and motivation, stating the precise objective or research question, describing the methodological design and data sources, highlighting the major empirical findings, and synthesizing the pedagogical or theoretical implications. Due to strict journal word limits, the abstract demands rigorous concision, avoiding vague generalizations, acronyms without expansion, or ungrounded speculations, serving as an autonomous gateway to the scholar\'s broader work.'
);

export const l3s5Lesson37: Lesson = {
  id: 'l3s5_w13_l37',
  name: 'الدرس 37 (S5 • الأسبوع 13 / الحصة 1): Reading & Writing — صياغة مقترح البحث والملخص الأكاديمي Proposals & Abstracts',
  category: 'English Licence • L3 • S5',
  icon: '📝',
  description: 'Reading and Writing Workshop (S5) — Research Proposals and Academic Abstracts [OFFICIAL | p.73] • هيكل مقترح البحث الأكاديمي (Research Proposal)، صياغة الإشكالية وسؤال البحث، وحركات كتابة الملخص المحكم (Abstract) بين 150 و250 كلمة.',
  academicModule: 'Workshop (S5) — Proposals & Abstracts',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.73)",
  grammarNotes: 'الكتابة الأكاديمية: research proposal structure, problem statement, rhetorical moves of abstracts, hedging devices.',
  practiceTip: 'HEAR: استمع لقراءة ملخص بحثي منشور. SAY: انطق الحركات الخمس للملخص الأكاديمي. WRITE: اكتب ملخصاً من 150 كلمة لمقترح مذكرة التخرج.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson37Cards,
  ...L3_S5_SCOPE
};

// Lesson 38: Oral Communication — Academic Defence & Viva Presentation Techniques (p.74)
export const l3s5Lesson38Cards = createCards(
  'l3s5_w13_l38',
  'Oral communication practices (S5) — Academic Defence (Viva Voce) & Committee Presentation [OFFICIAL | p.74]',
  [
    'The academic defence or viva voce is an oral examination where degree candidates defend their research before an expert jury.',
    'Effective defence preparation requires structuring a timed presentation emphasizing research originality, methodology, and key findings.',
    'Visual slides must remain clear and uncluttered, avoiding cognitive overload by utilizing bullet points, figures, and readable fonts.',
    'Handling examiner critiques professionally requires active listening, intellectual composure, and non-defensive evidence-based argumentation.',
    'Signposting language guides the jury through transitions, such as turning to our methodology or as shown in table two.',
    'Conceding methodological limitations gracefully demonstrates academic maturity and scholarly integrity during the oral defence.'
  ],
  'Examine the rhetorical and psychological dynamics of the academic viva voce defence.',
  'The academic dissertation defence represents the culminating ritual of university scholarly training. Rather than an interrogation designed to humiliate the candidate, a successful viva is an intellectual dialogue among professional peers. Candidates must articulate their central thesis with confidence while demonstrating exhaustive command over their methodology and analytical framework. Crucially, when jury members challenge sample sizes or question theoretical assumptions, the candidate must avoid emotional defensiveness. A mature response acknowledges the legitimate critique, explains the practical rationale behind the decision, and points to prospective future research directions.',
  'Analyze best practices for slide design and signposting rhetoric during formal committee presentations.',
  'Delivering a high-level academic presentation requires strict adherence to cognitive multimedia principles. Slides must serve as visual anchors rather than verbatim teleprompters. Text should follow the rule of six: no more than six lines per slide and six words per line, supplemented by high-resolution charts representing empirical data. Verbally, the speaker must deploy polished discourse markers: having examined the literature, let us turn to our methodology; to illustrate this empirical discrepancy, consider figure three; and in conclusion, these findings invite reconsiderations of current pedagogical policy.'
);

export const l3s5Lesson38: Lesson = {
  id: 'l3s5_w13_l38',
  name: 'الدرس 38 (S5 • الأسبوع 13 / الحصة 2): Oral Communication — مهارات مناقشة المذكرة وعرض اللجنة Academic Defence & Viva',
  category: 'English Licence • L3 • S5',
  icon: '🎙️',
  description: 'Oral communication practices (S5) — Academic Defence (Viva Voce) & Committee Presentation [OFFICIAL | p.74] • بروتوكول مناقشة مذكرة التخرج (Viva Voce)، الرد على ملاحظات لجنة التحكيم، لغة الربط والإشارة (Signposting)، وهندسة الشرائح البصرية.',
  academicModule: 'Oral Communication (S5) — Academic Defence & Viva',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.74)",
  grammarNotes: 'التواصل الشفوي: viva voce strategies, handling committee critique, academic signposting, cognitive slide design.',
  practiceTip: 'HEAR: استمع لمناقشة أكاديمية نموذجية. SAY: تدرب على عبارات Signposting بالصوت العالي (Having established our premise...). WRITE: لخص استراتيجيتك للرد على أسئلة لجنة المناقشة.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson38Cards,
  ...L3_S5_SCOPE
};

// Lesson 39: Translation — Translating Legal, Official & Administrative Documents (p.75)
export const l3s5Lesson39Cards = createCards(
  'l3s5_w13_l39',
  'Translation / National Language1 (S5) — Translating Legal, Administrative and Official Documents [OFFICIAL | p.75]',
  [
    'Legal and administrative translation demands strict lexical precision, terminological consistency, and adherence to rigid statutory formulas.',
    'Official documents include birth certificates, court judgments, commercial contracts, academic diplomas, and ministerial decrees.',
    'Legal discourse is characterized by archaic vocabulary, Latinisms, modal auxiliaries like shall, and complex syntactic passives.',
    'Translating Arabic legal performatives requires understanding formal functional equivalence rather than casual colloquial rendering.',
    'Systemic incongruence between legal traditions (Common Law vs Civil Law) presents profound terminological hurdles for translators.',
    'Certified translators bear ethical and legal responsibility for accuracy, maintaining fidelity to original seal, stamps, and layout.'
  ],
  'Examine the challenges of legal translation arising from system-bound terminology between Common Law and Civil Law.',
  'Translating legal texts between English and Arabic is complicated by the fundamental divergence between legal systems. The Anglo-American Common Law tradition relies on judicial precedent and adversarial procedures, generating terminology with no direct equivalent in Civil Law or Islamic jurisprudence systems prevalent in the Arab world. For example, concepts such as bailment, estoppel, or tort cannot be translated through simple bilingual dictionary lookups. The legal translator must employ functional equivalents, descriptive circumlocutions, or borrowing accompanied by explanatory footnotes, ensuring that legal rights and liabilities remain strictly preserved in the target legal jurisdiction.',
  'Analyze the syntactic and stylistic idiosyncrasies of legal English and their translation into formal Arabic.',
  'Legal English possesses distinctive stylistic markers designed to eliminate ambiguity, yet frequently resulting in impenetrable syntactic complexity. Key characteristics include doublets and triplets (such as terms and conditions or null and void), archaic adverbs (herein, whereof, aforesaid), and the performative modal auxiliary shall to denote mandatory legal obligation rather than future tense. When rendering a sentence like The Lessee shall indemnify the Lessor against all claims into Arabic, the translator uses formal modal structures like yaltazimu al-musta\'jir bi-ta\'wid al-mu\'ajjir, preserving contractual force and solemnity.'
);

export const l3s5Lesson39: Lesson = {
  id: 'l3s5_w13_l39',
  name: 'الدرس 39 (S5 • الأسبوع 13 / الحصة 3): Translation — ترجمة الوثائق القانونية والإدارية الرسمية Legal Translation',
  category: 'English Licence • L3 • S5',
  icon: '⚖️',
  description: 'Translation / National Language1 (S5) — Translating Legal, Administrative and Official Documents [OFFICIAL | p.75] • خصوصيات الخطاب القانوني والإداري، التكافؤ الاصطلاحي بين الشريعة والقانون المدني والقانون العام (Common Law)، وترجمة صيغ الإلزام والعقود.',
  academicModule: 'Translation (S5) — Legal & Official Translation',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.75)",
  grammarNotes: 'الترجمة القانونية: legal performative shall, doublets/triplets, archaic adverbs, civil law vs common law systemic divergence.',
  practiceTip: 'HEAR: استمع لنطق البنود القانونية الرسمية. SAY: انطق مصطلحات العقود (indemnify, null and void, jurisdiction). WRITE: ترجم بند عقد إيجار من الإنجليزية إلى العربية.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson39Cards,
  ...L3_S5_SCOPE
};

// Lesson 40: Entreprenariat — The Business Model Canvas (BMC) & Venture Creation (p.76)
export const l3s5Lesson40Cards = createCards(
  'l3s5_w14_l40',
  'Entreprenariat (S5) — The Business Model Canvas (BMC) & Launching a Startup Venture [OFFICIAL | p.76]',
  [
    'The Business Model Canvas (BMC) is a strategic management template for documenting existing and developing new business models.',
    'Developed by Alexander Osterwalder, the BMC consists of nine core building blocks covering value, customers, infrastructure, and finance.',
    'The Value Proposition articulates the unique bundle of products and services that solve a customer problem or satisfy a market need.',
    'Customer Segments, Channels, and Customer Relationships define how the venture acquires, reaches, and retains its target audience.',
    'Key Activities, Key Resources, and Key Partnerships represent the operational engine required to deliver the proposed value.',
    'Cost Structure and Revenue Streams provide the financial viability framework, balancing operational expenses against income streams.'
  ],
  'Examine Alexander Osterwalder\'s Business Model Canvas (BMC) and its nine building blocks.',
  'In modern entrepreneurial strategy, Alexander Osterwalder and Yves Pigneur revolutionized startup venture planning with the Business Model Canvas. Unlike traditional fifty-page business plans that quickly become obsolete, the BMC provides a visual, one-page blueprint divided into nine interconnected components: Value Propositions, Customer Segments, Channels, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, and Cost Structure. The canvas enables entrepreneurial teams to map out hypotheses rapidly, test assumptions through lean startup methodologies, and iterate their business model in response to direct customer feedback.',
  'Analyze how language and humanities graduates apply the BMC to launch innovative knowledge ventures.',
  'Graduates in English and applied linguistics possess unique communicative assets ideally suited for modern entrepreneurial ventures. By deploying the Business Model Canvas, language professionals can architect viable startups in fields such as specialized legal translation agencies, corporate cross-cultural communication consultancy, digital content localization, or AI prompt engineering and speech data annotation. Identifying a distinct value proposition—such as guaranteed certified accuracy in fintech translation—enables them to target corporate customer segments via digital channels, constructing sustainable revenue streams through subscription-based language services.'
);

export const l3s5Lesson40: Lesson = {
  id: 'l3s5_w14_l40',
  name: 'الدرس 40 (S5 • الأسبوع 14 / الحصة 1): Entreprenariat — مخطط نموذج العمل التجاري BMC وتأسيس المشاريع Business Model Canvas',
  category: 'English Licence • L3 • S5',
  icon: '🚀',
  description: 'Entreprenariat (S5) — The Business Model Canvas (BMC) & Launching a Startup Venture [OFFICIAL | p.76] • اللبنات التسع لمخطط نموذج العمل (BMC) لأوسترفالدر، عرض القيمة (Value Proposition)، هيكل التكاليف والإيرادات، وتطبيقاته لخريجي اللغات والترجمة.',
  academicModule: 'Entreprenariat (S5) — Business Model Canvas (BMC)',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.76)",
  grammarNotes: 'ريادة الأعمال: Osterwalder BMC, 9 building blocks, value proposition, revenue streams, lean startup iterations.',
  practiceTip: 'HEAR: استمع لشرح اللبنات التسع للـ BMC. SAY: انطق مصطلحات نموذج العمل (Value Proposition, Customer Segments). WRITE: املأ مخطط BMC لمشروع وكالة ترجمة رقمية.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson40Cards,
  ...L3_S5_SCOPE
};

// Lesson 41: Civilisation — Decolonisation of the British Empire & The Commonwealth (p.69)
export const l3s5Lesson41Cards = createCards(
  'l3s5_w14_l41',
  'Civilisation, Culture and Interculturality1 (S5) — Decolonisation of the British Empire & Rise of the Commonwealth [OFFICIAL | p.69]',
  [
    'Following World War II, economic exhaustion and surging anti-colonial nationalism catalyzed the rapid dissolution of the British Empire.',
    'The 1947 Partition of British India into India and Pakistan marked the historic turning point in imperial disengagement.',
    'The 1956 Suez Crisis humiliated British imperial pretensions, demonstrating that Britain could no longer act globally without US approval.',
    'In 1960, Prime Minister Harold Macmillan delivered his famous Wind of Change speech in South Africa, acknowledging African nationalism.',
    'The modern Commonwealth evolved into a voluntary association of 56 independent sovereign nations committed to democracy and development.',
    'The legacy of decolonisation reshaped post-war British demographics through post-colonial migration, beginning with the Empire Windrush in 1948.'
  ],
  'Examine the geopolitical causes and consequences of the 1956 Suez Crisis on Britain\'s global imperial standing.',
  'The Suez Crisis of 1956 represents the definitive psychological and geopolitical watershed marking the end of the British Empire as a premier world power. When Egyptian President Gamal Abdel Nasser nationalized the Suez Canal Company, British Prime Minister Anthony Eden conspired with France and Israel to launch a secret military invasion. The operation provoked furious international condemnation from the United Nations and decisive economic threats from the United States under President Eisenhower. Humiliated, Britain was forced into an immediate ceasefire and military withdrawal. The crisis shattered Britain\'s imperial illusions, proving that it could no longer maintain global hegemony independently of Washington.',
  'Analyze Harold Macmillan\'s 1960 Wind of Change speech and the dissolution of British colonies in Africa.',
  'Delivered to the Parliament of South Africa in Cape Town in February 1960, British Prime Minister Harold Macmillan\'s Wind of Change speech signaled an irreversible shift in imperial policy. Macmillan declared: The wind of change is blowing through this continent, and whether we like it or not, this growth of national consciousness is a political fact. Rejecting the violent suppression of nationalist movements, Britain accelerated the transition toward full independence across Ghana, Nigeria, Kenya, Uganda, and Zambia. This transformation replaced formal colonial subjugation with the voluntary multilateral framework of the modern Commonwealth of Nations.'
);

export const l3s5Lesson41: Lesson = {
  id: 'l3s5_w14_l41',
  name: 'الدرس 41 (S5 • الأسبوع 14 / الحصة 2): Civilisation — تصفية الاستعمار وتفكك الإمبراطورية البريطانية Decolonisation & Commonwealth',
  category: 'English Licence • L3 • S5',
  icon: '🌍',
  description: 'Civilisation, Culture and Interculturality1 (S5) — Decolonisation of the British Empire & Rise of the Commonwealth [OFFICIAL | p.69] • تصفية الاستعمار، تقسيم الهند 1947، أزمة السويس 1956 ونهاية الهيمنة، خطاب رياح التغيير لماكميلان 1960، ونشأة الكومنولث.',
  academicModule: 'Civilisation (S5) — Decolonisation & The Commonwealth',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.69)",
  grammarNotes: 'الحضارة البريطانية: decolonisation, Suez crisis watershed, Wind of Change speech, voluntary Commonwealth, post-colonial migration.',
  practiceTip: 'HEAR: استمع لتسجيل صوتي لخطاب Wind of Change. SAY: انطق مصطلحات Decolonisation و Sovereign Commonwealth. WRITE: حلل أثر أزمة السويس في إعادة صياغة مكانة بريطانيا الدولية.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson41Cards,
  ...L3_S5_SCOPE
};

// Lesson 42: Didactics — Task-Based Language Teaching (TBLT) & Task Pedagogical Cycles (p.70)
export const l3s5Lesson42Cards = createCards(
  'l3s5_w14_l42',
  'Didactics (S5) — Task-Based Language Teaching (TBLT) and Task Pedagogical Cycles [OFFICIAL | p.70]',
  [
    'Task-Based Language Teaching (TBLT) is an evolution of CLT where communicative tasks constitute the central unit of syllabus planning.',
    'David Nunan defines a task as a piece of classroom work involving learners in comprehending, manipulating, producing, or interacting.',
    'Jane Willis formulated the seminal three-phase TBLT framework: the pre-task phase, the task cycle, and the language focus phase.',
    'In the task cycle, learners perform the task in pairs or small groups, plan their report, and present findings to the whole class.',
    'The language focus phase provides explicit examination and practice of specific grammatical features arising naturally from task execution.',
    'Tasks are classified into target/real-world tasks (booking a hotel) and pedagogical tasks designed for classroom cognitive engagement.'
  ],
  'Examine Jane Willis\'s three-phase pedagogical task cycle in Task-Based Language Teaching.',
  'Jane Willis provided the classic methodological architecture that operationalized Task-Based Language Teaching for foreign language instructors worldwide. Her framework divides instruction into three tightly integrated stages: Pre-task, Task Cycle, and Language Focus. During the Pre-task, the teacher introduces the topic, activates background schemata, and provides exposure through audio or text models. In the Task Cycle, students work in pairs to accomplish the communicative goal (such as designing an itinerary), prepare a spoken or written report, and share results. Finally, the Language Focus stage shifts attention to form, allowing the class to analyze and practice the linguistic structures that emerged organically during communication.',
  'Differentiate between real-world target tasks and pedagogical tasks in TBLT curriculum design.',
  'In TBLT syllabus design, curriculum planners distinguish carefully between target tasks and pedagogical tasks. Target tasks represent authentic communicative activities that language users must perform in real-world professional or everyday settings, such as writing an email of complaint or presenting a project update. Pedagogical tasks, by contrast, are specially designed classroom activities grounded in Second Language Acquisition theory. As Michael Long argues, pedagogical tasks promote interactional modifications—such as clarification requests and confirmation checks—that prompt learners to notice the gap between their interlanguage and target norms, driving subconscious grammatical acquisition.'
);

export const l3s5Lesson42: Lesson = {
  id: 'l3s5_w14_l42',
  name: 'الدرس 42 (S5 • الأسبوع 14 / الحصة 3): Didactics — التدريس القائم على المهام TBLT والدورة التعليمية Task Cycles',
  category: 'English Licence • L3 • S5',
  icon: '🧩',
  description: 'Didactics (S5) — Task-Based Language Teaching (TBLT) and Task Pedagogical Cycles [OFFICIAL | p.70] • منهجية التدريس المبني على المهام (TBLT)، إطار جين ويليس ثلاثي المراحل (Pre-task, Task cycle, Language focus)، والتمييز بين المهام الواقعية والديداكتيكية.',
  academicModule: 'Didactics (S5) — Task-Based Language Teaching (TBLT)',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.70)",
  grammarNotes: 'ديداكتيك الإنجليزية: Willis three-phase cycle, pedagogical vs target tasks, interaction hypothesis, noticing the gap.',
  practiceTip: 'HEAR: استمع لشرح دورة Willis للمهام. SAY: انطق المراحل الثلاث (Pre-task, Task cycle, Language focus). WRITE: صمم مهمة TBLT مصغرة لطلبة سنة أولى جامعي.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson42Cards,
  ...L3_S5_SCOPE
};

// Lesson 43: ESP — Materials Evaluation, Adaptation & Selection in ESP (p.71)
export const l3s5Lesson43Cards = createCards(
  'l3s5_w15_l43',
  'English for specific purposes (S5) — Materials Evaluation, Adaptation and Authenticity [OFFICIAL | p.71]',
  [
    'Materials evaluation in ESP is a systematic matching process assessing whether instructional resources satisfy specific learner needs.',
    'Hutchinson and Waters distinguish between matching evaluation against course objectives and predictive vs retrospective evaluation.',
    'Authentic materials are written or spoken texts produced for real-world communication rather than artificial language teaching purposes.',
    'Materials adaptation techniques include modifying, adding, deleting, reordering, and replacing activities to fit learner proficiency.',
    'ESP practitioners must strike a delicate balance between authentic carrier content and pedagogical accessibility for novice learners.',
    'Effective ESP materials stimulate cognitive engagement, model genre conventions, and scaffold disciplinary discourse.'
  ],
  'Examine the criteria and stages for evaluating published and authentic materials in ESP programs.',
  'In ESP methodology, materials evaluation is an essential professional competence because commercial textbooks rarely align perfectly with the specialized requirements of specific student cohorts. Hutchinson and Waters formulate a rigorous four-stage evaluation model: defining criteria, subjective analysis of the course needs, objective analysis of the materials, and matching the two profiles. Evaluators assess linguistic suitability, cultural appropriacy, task authenticity, and methodological flexibility. Rather than seeking an impossible perfect textbook, the ESP instructor determines which materials provide suitable carrier content that can be adapted to foster learners\' communicative growth.',
  'Analyze strategies for adapting authentic domain-specific texts for EFL learners in ESP.',
  'Authentic texts from target professional fields—such as engineering manuals, financial audits, or medical research papers—present invaluable genre models but can overwhelm learners with excessive lexical density and syntactic complexity. To make these resources pedagogically viable without sacrificing their authentic communicative value, ESP practitioners employ targeted adaptation strategies. These include glossing specialized jargon, breaking monolithic texts into modular segments, designing pre-reading graphic organizers, and formulating communicative comprehension tasks that guide students to deconstruct rhetorical moves rather than get bogged down in every unknown lexical item.'
);

export const l3s5Lesson43: Lesson = {
  id: 'l3s5_w15_l43',
  name: 'الدرس 43 (S5 • الأسبوع 15 / الحصة 1): ESP — تقييم ومواءمة واختيار المواد التعليمية Materials Evaluation & Adaptation',
  category: 'English Licence • L3 • S5',
  icon: '📚',
  description: 'English for specific purposes (S5) — Materials Evaluation, Adaptation and Authenticity [OFFICIAL | p.71] • تقييم المناهج والمواد لأغراض خاصة (Hutchinson & Waters)، النصوص الأصيلة (Authentic materials)، واستراتيجيات التكييف والتبسيط الديداكتيكي.',
  academicModule: 'ESP (S5) — Materials Evaluation & Adaptation',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.71)",
  grammarNotes: 'مناهج ESP: matching evaluation, authentic carrier content, text adaptation strategies, scaffolding disciplinary discourse.',
  practiceTip: 'HEAR: استمع لشرح تقييم المواد الأصيلة في ESP. SAY: انطق مصطلحات Evaluation و Carrier Content. WRITE: اكتب خطة تكييف لنص أكاديمي متخصص.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson43Cards,
  ...L3_S5_SCOPE
};

// Lesson 44: Literature — Postcolonial African Literature: Chinua Achebe's Things Fall Apart (p.68)
export const l3s5Lesson44Cards = createCards(
  'l3s5_w15_l44',
  'Literature: Theory and Practice (S5) — Postcolonial African Literature: Chinua Achebe\'s Things Fall Apart [OFFICIAL | p.68]',
  [
    'Postcolonial African literature emerged to reclaim African agency, dismantle colonial stereotypes, and articulate anti-imperial resistance.',
    'Chinua Achebe\'s 1958 masterpiece Things Fall Apart directly refuted Joseph Conrad\'s dehumanizing depiction of Africa in Heart of Darkness.',
    'The protagonist Okonkwo embodies the tragic clash between traditional Igbo cultural values and invading British colonial hegemony.',
    'The novel takes its title from W.B. Yeats\'s poem The Second Coming, symbolizing cultural catastrophe and systemic breakdown.',
    'Achebe skillfully Africanises the English language, infusing it with authentic Igbo proverbs, idioms, and oral storytelling traditions.',
    'Things Fall Apart demonstrates that African societies possessed complex religions, legal systems, and philosophy long before European arrival.'
  ],
  'Examine Chinua Achebe\'s literary counter-discourse against European colonial representations of Africa.',
  'In his seminal 1977 lecture An Image of Africa: Racism in Conrad\'s Heart of Darkness, Chinua Achebe criticized Western literary canons for reducing the African continent to an antithetical foil to European civilization. In his groundbreaking 1958 novel Things Fall Apart, Achebe deployed literature as a profound counter-discursive act of cultural restoration. Set in pre-colonial Umuofia, the narrative meticulously portrays the sophisticated democratic assemblies, legal jurisprudence, and oral moral philosophy of the Igbo people. By narrating the arrival of British missionaries and colonial district commissioners from an African perspective, Achebe exposed the devastating violence of imperial imposition.',
  'Analyze Achebe\'s linguistic strategy of infusing English with Igbo proverbs and oral rhetoric.',
  'A central aesthetic debate in postcolonial literature centers on language. Rejecting Ngugi wa Thiong\'o\'s insistence on writing exclusively in indigenous languages, Chinua Achebe resolved to write in English, but to fashion an English that is at once universal and able to carry the peculiar weight of African experience. Achebe accomplishes this through the pervasive deployment of Igbo proverbs, famously declaring that among the Igbo the art of conversation is regarded very highly, and proverbs are the palm-oil with which words are eaten. This linguistic appropriation subverts the colonizer\'s tongue, establishing a distinct, proud African literary canon.'
);

export const l3s5Lesson44: Lesson = {
  id: 'l3s5_w15_l44',
  name: 'الدرس 44 (S5 • الأسبوع 15 / الحصة 2): Literature — الأدب الأفريقي ما بعد الاستعماري وتشينوا أتشيبي Chinua Achebe',
  category: 'English Licence • L3 • S5',
  icon: '🌍',
  description: 'Literature: Theory and Practice (S5) — Postcolonial African Literature: Chinua Achebe\'s Things Fall Apart [OFFICIAL | p.68] • الأدب ما بعد الاستعماري، الرد على جوزيف كونراد واستعادة الصوت الإفريقي، رواية الأشياء تتداعى، وتوطين اللغة الإنجليزية بالأمثال الإيغبو.',
  academicModule: 'Literature (S5) — Postcolonial African Literature & Chinua Achebe',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.68)",
  grammarNotes: 'النقد ما بعد الاستعماري: counter-discursive resistance, Achebe\'s linguistic indigenisation, Igbo proverb rhetoric, tragic collision.',
  practiceTip: 'HEAR: استمع لتحليل أتشيبي لمقولة "الأمثال هي زيت النخيل". SAY: انطق عنوان الرواية Things Fall Apart بتنغيم حزين. WRITE: اشرح كيف رد أتشيبي على تشويه كونراد للأفارقة.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson44Cards,
  ...L3_S5_SCOPE
};

// Lesson 45: Research Methodology — Data Collection Instruments, Academic Referencing (APA) & Ethics (p.72)
export const l3s5Lesson45Cards = createCards(
  'l3s5_w15_l45',
  'University Research Methodology (S5) — Data Collection Instruments, Referencing Styles (APA 7th) & Academic Integrity [OFFICIAL | p.72]',
  [
    'Data collection instruments must be rigorously piloted to ensure measurement validity, internal reliability, and freedom from bias.',
    'Questionnaires utilize Likert scales for quantifiable attitudes, while semi-structured interviews yield qualitative thematic depth.',
    'Classroom observation schemes document authentic instructional interactions, pedagogical pacing, and learner engagement patterns.',
    'The American Psychological Association (APA 7th edition) style dictates standards for in-text parenthetical citations and reference lists.',
    'Research ethics requires obtaining informed consent, guaranteeing participant anonymity, and maintaining absolute academic integrity.',
    'Plagiarism, data falsification, and fabrication represent severe academic misconduct undermining the collective scientific enterprise.'
  ],
  'Examine the methodological design, piloting, and validation of research questionnaires in applied linguistics.',
  'In university research methodology, constructing a dependable survey questionnaire demands rigorous psychometric design. Researchers must avoid double-barreled questions, leading inquiries, and ambiguous phrasing that corrupt participant responses. Employing standardized Likert scales enables researchers to measure attitudes, beliefs, and motivation quantitatively. Prior to full-scale administration, the questionnaire must undergo pilot testing with a representative sub-sample to calculate internal consistency reliability (such as Cronbach\'s alpha) and establish content validity. This procedural rigor ensures that the resulting dataset provides a credible foundation for inferential statistical analysis and scholarly dissertation defense.',
  'Analyze the conventions of APA 7th edition referencing and the ethical imperatives of academic integrity.',
  'Scholarly credibility depends upon rigorous adherence to standardized citation conventions and ethical transparency. Under the American Psychological Association (APA 7th edition) guidelines, in-text citations follow the author-date format for paraphrasing and require specific page numbers for verbatim quotations. The comprehensive reference list at the end of the manuscript must provide full bibliographic details, including Digital Object Identifiers (DOIs). Beyond formatting, research ethics enforces the moral imperatives of voluntary informed consent, institutional review board compliance, participant confidentiality, and rigorous avoidance of plagiarism, ensuring that scientific progress remains fundamentally trustworthy.'
);

export const l3s5Lesson45: Lesson = {
  id: 'l3s5_w15_l45',
  name: 'الدرس 45 (S5 • الأسبوع 15 / الحصة 3): Research Methodology — أدوات جمع البيانات، التوثيق (APA 7th) وأخلاقيات البحث Data & Ethics',
  category: 'English Licence • L3 • S5',
  icon: '🎓',
  description: 'University Research Methodology (S5) — Data Collection Instruments, Referencing Styles (APA 7th) & Academic Integrity [OFFICIAL | p.72] • تصميم واستبيانات البحث (Likert scales)، المقابلات والملاحظة، التوثيق وفق نظام الجمعية الأمريكية لعلم النفس (APA 7th)، وأخلاقيات البحث العلمي والنزاهة الأكاديمية.',
  academicModule: 'Methodology (S5) — Data Collection Instruments & APA Referencing',
  academicSource: "Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5, p.72)",
  grammarNotes: 'منهجية البحث: Likert scales, Cronbach\'s alpha, APA 7th author-date citation, informed consent, academic integrity.',
  practiceTip: 'HEAR: استمع لقواعد التوثيق بنظام APA 7th. SAY: انطق مصطلحات Validity, Reliability, Informed Consent بوضوح. WRITE: وثق مرجعين أكاديميين (كتاب ومقال محكم) بنظام APA 7th بدقة.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson45Cards,
  ...L3_S5_SCOPE
};
