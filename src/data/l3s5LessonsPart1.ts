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
 * L3 — SEMESTER 5 — LESSONS PART 1 (Lessons 1 to 15)
 * Official Source: Centre universitaire d'Aflou (Offre LMD 2023-2024, Langue anglaise, S5)
 * =========================================================================
 */

// Lesson 1: Linguistics — What is Sociolinguistics & Speech Communities (p.67)
export const l3s5Lesson1Cards = createCards(
  'l3s5_w1_l1',
  'Linguistics (S5) — Introduction to Sociolinguistics: What is Sociolinguistics, Speech Communities [OFFICIAL | p.67]',
  [
    'Sociolinguistics investigates the dynamic relationship between language structure and social organization across human societies.',
    'A speech community is defined as a group of people who share linguistic norms, communicative repertoires, and social evaluations.',
    'William Labov pioneered quantitative sociolinguistic methodology by demonstrating that linguistic variation correlates with social stratification.',
    'Micro-sociolinguistics focuses on interpersonal interaction, while macro-sociolinguistics examines large-scale language contact and policy.',
    'Sociolinguists reject prescriptivist prejudices, treating all natural linguistic varieties as grammatically systematic and functionally complete.',
    'Social variables such as socioeconomic class, age cohort, gender, and regional geography systematically pattern language use.'
  ],
  'Examine the foundational principles of sociolinguistics and explain how Labovian methodology revolutionized linguistics.',
  'Prior to the emergence of modern sociolinguistics in the 1960s, theoretical linguistics analyzed language as an idealized, homogeneous system isolated from social reality. William Labov challenged this abstraction by conducting empirical field studies in New York City, demonstrating that free variation is actually orderly heterogeneity. By recording authentic speech across diverse social classes and formal registers, Labov proved that phonetic variation correlates systematically with socioeconomic status. Sociolinguistics thereby established that language cannot be understood without analyzing its social matrix.',
  'Analyze the concept of speech community within multilingual North African contexts.',
  'In sociolinguistic scholarship, defining a speech community requires moving beyond simplistic geographic borders. In Algeria, a speech community shares complex communicative competence encompassing Algerian Arabic, Tamazight, standard Arabic, and French. Speakers navigate this rich linguistic ecology through shared communicative conventions, knowing precisely when to switch codes according to social setting, conversational topic, and participant intimacy. Understanding speech communities illuminates how multilingual repertoires function as dynamic social resources.',
);

export const l3s5Lesson1: Lesson = {
  id: 'l3s5_w1_l1',
  name: 'الدرس 1 (S5 • الأسبوع 1 / الحصة 1): Linguistics — علم اللغة الاجتماعي والجماعات اللغوية Sociolinguistics',
  category: 'English Licence • L3 • S5',
  icon: '👥',
  description: 'Linguistics (S5) — Introduction to Sociolinguistics: What is Sociolinguistics, Speech Communities [OFFICIAL | p.67] • نشأة علم اللغة الاجتماعي، مفهوم الجماعة اللغوية (Speech Community)، والتباين اللغوي المنظم لدى لابوف.',
  academicModule: 'Linguistics (S5) — Sociolinguistics',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Linguistics p.67)',
  grammarNotes: 'مفاهيم علم اللغة الاجتماعي: speech community, orderly heterogeneity, micro vs macro sociolinguistics.',
  practiceTip: 'HEAR: الاستماع لمحاضرة تعريفية بعلم اللغة الاجتماعي. SAY: نطق المصطلحات بدقة لسانية. WRITE: تلخيص مفهوم الجماعة اللغوية.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson1Cards,
  ...L3_S5_SCOPE
};

// Lesson 2: Literature — Modernism & 20th Century Revolution (p.68)
export const l3s5Lesson2Cards = createCards(
  'l3s5_w1_l2',
  'Literature: Theory and Practice (S5) — Modernism [OFFICIAL | p.68]',
  [
    'Literary Modernism emerged in the early twentieth century, shattering nineteenth-century realist conventions in response to global crisis.',
    'Ezra Pound\'s famous modernist imperative make it new demanded revolutionary transformations in poetic form and narrative perspective.',
    'Modernist fiction rejected linear chronological plot structures in favour of fragmented interior monologue and stream of consciousness.',
    'The psychological trauma of World War I shattered faith in linear historical progress, Victorian morality, and rational positivism.',
    'Modernist writers deployed high allusiveness, mythic parallels, and linguistic experimentation to evoke modern spiritual alienation.',
    'Analyzing modernist texts requires interrogating unreliable narrators, multiple shifting viewpoints, and unresolved open endings.'
  ],
  'Examine the historical and philosophical origins of literary Modernism in the aftermath of the Great War.',
  'The cataclysm of World War I annihilated the confident Victorian assumption that Western civilization was progressing toward moral and scientific perfection. Facing mechanized slaughter and the collapse of traditional empires, writers like T.S. Eliot, Virginia Woolf, and James Joyce found Victorian narrative realism inadequate to represent their fractured reality. Modernism responded by fracturing syntax, abandoning omniscient narration, and plunging into the subjective depths of human consciousness. The resulting literature captured the anxiety, dislocation, and profound alienation of the modern metropolis.',
  'Analyze the stream-of-consciousness narrative technique as an aesthetic breakthrough in modernist prose.',
  'In the modernist quest to depict subjective psychological truth, the stream-of-consciousness technique represents a transformative aesthetic achievement. Influenced by William James\'s psychology and Henri Bergson\'s theories of internal duration, novelists ceased organizing fiction according to external clock time. Instead, prose simulated the erratic, associative flow of thoughts, memories, sensory perceptions, and subconscious anxieties flowing through an individual mind, revolutionizing characterization in twentieth-century literature.',
);

export const l3s5Lesson2: Lesson = {
  id: 'l3s5_w1_l2',
  name: 'الدرس 2 (S5 • الأسبوع 1 / الحصة 2): Literature — الحداثة الأدبية وثورة القرن العشرين Literary Modernism',
  category: 'English Licence • L3 • S5',
  icon: '🏛️',
  description: 'Literature: Theory and Practice (S5) — Modernism [OFFICIAL | p.68] • نشأة الحداثة، تيار الوعي (Stream of Consciousness)، تشظي السرد، وأزمة الحضارة الغربية بعد الحرب العالمية الأولى.',
  academicModule: 'Literature (S5) — Modernism',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Literature p.68)',
  grammarNotes: 'مصطلحات الحداثة: stream of consciousness, fragmentation, aesthetic alienation, mythic method.',
  practiceTip: 'HEAR: الاستماع لشرح خصائص النص الحداثي. SAY: نطق المصطلحات النقدية بطلاقة. WRITE: تحليل مقتطف سردي حداثي في 4 أسطر.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson2Cards,
  ...L3_S5_SCOPE
};

// Lesson 3: Civilisation — The Edwardian Era (p.69)
export const l3s5Lesson3Cards = createCards(
  'l3s5_w1_l3',
  'Civilisation, Culture and Interculturality1 (S5) — The Edwardian Era [OFFICIAL | p.69]',
  [
    'The Edwardian Era (1901–1910) encompassed the reign of King Edward VII, marked by superficial luxury and deep underlying social tensions.',
    'Behind the glamorous façade of high-society country house parties, Britain faced intense imperial competition and industrial stagnation.',
    'The suffragette movement led by Emmeline Pankhurst mobilized militant civil disobedience to demand parliamentary voting rights for women.',
    'The People\'s Budget of 1909 introduced progressive taxation on wealth to fund social pensions and challenged aristocratic power.',
    'The Parliament Act of 1911 permanently curtailed the legislative veto of the unelected House of Lords, cementing democratic supremacy.',
    'Edwardian social investigators like Seebohm Rowntree documented widespread urban poverty, prompting the birth of state welfare legislation.'
  ],
  'Examine the social contradictions characterizing Edwardian Britain before the outbreak of World War I.',
  'Popular memory often portrays Edwardian Britain as a golden afternoon of leisurely aristocratic privilege and garden parties. Historical scholarship, however, exposes an era convulsed by unprecedented structural crises. Industrial supremacy was eclipsed by rising American and German manufacturing power; militant trade unions organized national coal and railway strikes; and the women\'s suffrage movement shattered public peace through window-smashing campaigns. Beneath the opulent exterior of Edwardian elegance, the Victorian social order was unraveling rapidly.',
  'Analyze the constitutional crisis of 1909-1911 and the historic passage of the Parliament Act.',
  'When Chancellor David Lloyd George introduced the revolutionary People\'s Budget of 1909 to fund old-age pensions through land taxes, the hereditary House of Lords broke constitutional convention by vetoing the finance bill. The ensuing constitutional crisis triggered two general elections and royal intervention. The resulting Parliament Act of 1911 stripped the House of Lords of its absolute veto over legislation, reducing its authority to a two-year delay. This historic statute ensured that the elected House of Commons remained the supreme constitutional sovereign in Britain.',
);

export const l3s5Lesson3: Lesson = {
  id: 'l3s5_w1_l3',
  name: 'الدرس 3 (S5 • الأسبوع 1 / الحصة 3): Civilisation — العصر الإدواردي والتحولات الاجتماعية The Edwardian Era',
  category: 'English Licence • L3 • S5',
  icon: '👑',
  description: 'Civilisation, Culture and Interculturality1 (S5) — The Edwardian Era [OFFICIAL | p.69] • العصر الإدواردي، حركة المطالبة بحق المرأة في التصويت (Suffragettes)، وأزمة قانون البرلمان 1911.',
  academicModule: 'Civilisation (S5) — The Edwardian Era',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Civilisation p.69)',
  grammarNotes: 'مصطلحات العصر الإدواردي: suffragette movement, People\'s Budget, Parliament Act 1911, House of Lords.',
  practiceTip: 'HEAR: الاستماع لمحاضرة عن العصر الإدواردي. SAY: نطق المبادئ الدستورية البريطانية. WRITE: تلخيص أثر قانون 1911 على الديمقراطية.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson3Cards,
  ...L3_S5_SCOPE
};

// Lesson 4: Didactics — Introduction to Didactics (p.70)
export const l3s5Lesson4Cards = createCards(
  'l3s5_w2_l4',
  'Didactics (S5) — An Introduction to Didactics: the learner and teacher [OFFICIAL | p.70]',
  [
    'Didactics is the pedagogical science and art of teaching that analyzes the systematic triangle connecting teacher, learner, and subject matter.',
    'Contemporary didactics shifts instructional focus from teacher-centered transmission toward learner-centered communicative autonomy.',
    'Effective language educators diagnose learner variables including cognitive styles, motivation levels, age, and language anxiety.',
    'The teacher acts as a facilitator, communicative monitor, resource provider, and assessor rather than an authoritarian lecturer.',
    'Vygotsky\'s Zone of Proximal Development demonstrates that learners achieve higher linguistic competence through structured pedagogical scaffolding.',
    'Reflective teachers continually audit their classroom practices through action research and systematic feedback collection.'
  ],
  'Examine the didactic triangle and explain the transition toward learner-centered language pedagogy.',
  'In language didactics, the pedagogical relationship is traditionally represented as a triad consisting of the teacher, the learner, and the target linguistic knowledge. For decades, traditional grammar-translation methods positioned the teacher at the authoritarian apex, lecturing on rules while passive students memorized declensions. Modern communicative didactics radically decentralizes this hierarchy. The classroom becomes a dynamic communicative workshop where the instructor designs meaningful tasks, scaffolds collaborative group work, and empowers learners to take autonomous ownership of their language acquisition process.',
  'Analyze the role of affective factors and language anxiety in foreign language classroom performance.',
  'Didactic research in EFL demonstrates that cognitive aptitude alone does not guarantee second language acquisition. Affective variables—especially foreign language classroom anxiety, self-esteem, and integrative motivation—profoundly mediate learning outcomes. When learners experience acute fear of negative evaluation, their affective filter rises, blocking linguistic input from reaching cognitive processing centers. Competent didactic practitioners create supportive, low-anxiety classroom environments where communicative errors are treated as natural milestones of interlanguage development.',
);

export const l3s5Lesson4: Lesson = {
  id: 'l3s5_w2_l4',
  name: 'الدرس 4 (S5 • الأسبوع 2 / الحصة 1): Didactics — مدخل إلى تعليمية اللغات وأدوار المعلم والمتعلم Introduction to Didactics',
  category: 'English Licence • L3 • S5',
  icon: '🎓',
  description: 'Didactics (S5) — An Introduction to Didactics: the learner and teacher [OFFICIAL | p.70] • المثلث التعليمي (المعلم والمتعلم والمعرفة)، التدريس المتمركز حول المتعلم، ومنطقة النمو القريب لفيغوتسكي.',
  academicModule: 'Didactics (S5) — Introduction to Language Didactics',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Didactics p.70)',
  grammarNotes: 'مفاهيم الديداكتيك: didactic triangle, learner-centered pedagogy, scaffolding, affective filter.',
  practiceTip: 'HEAR: الاستماع لنقاش ديداكتيكي تربوي. SAY: شرح أدوار المعلم الحديث شفوياً. WRITE: تحليل أثر خفض قلق اللغة في الصف.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson4Cards,
  ...L3_S5_SCOPE
};

// Lesson 5: ESP — Origins & Evolution (p.71)
export const l3s5Lesson5Cards = createCards(
  'l3s5_w2_l5',
  'English for specific purposes (S5) — The origins of ESP Development of ESP [OFFICIAL | p.71]',
  [
    'English for Specific Purposes (ESP) emerged in the post-WWII era driven by global scientific expansion and economic commerce.',
    'The 1973 oil crisis and international trade boom generated urgent demands for targeted occupational and technical English courses.',
    'Linguists realized that language use varies systematically across professional registers like maritime, aviation, medicine, and engineering.',
    'ESP shifted instructional priority from teaching English as an academic subject to teaching English as a functional vocational tool.',
    'Hutchinson and Waters identify three key historical catalysts: the demands of a Brave New World, a revolution in linguistics, and focus on the learner.',
    'Modern ESP curricula design customized syllabi based entirely on learners\' documented professional operational needs.'
  ],
  'Examine the historical catalysts that produced English for Specific Purposes (ESP) according to Hutchinson and Waters.',
  'In their seminal 1987 work, Tom Hutchinson and Alan Waters identified three converging forces that catalyzed the emergence of ESP. First, the post-war global economic boom and the 1973 oil crisis established English as the undisputed international medium of commerce and technology. Second, linguistics underwent a revolution, moving from formal syntactic analysis to examining authentic register variation in medicine, commerce, and aviation. Finally, educational psychology shifted focus to adult learners seeking specific functional utility rather than general cultural enrichment. These forces established ESP as an indispensable branch of applied linguistics.',
  'Analyze how register analysis and genre theory transformed specialized language teaching materials.',
  'Early ESP pedagogy in the 1960s began with basic register analysis, quantifying grammatical features typical of scientific textbooks, such as passive voice and technical vocabulary. However, researchers quickly recognized that professional communication involves more than specialized vocabulary lists. The advent of genre analysis led by John Swales revealed that professional discourse communities follow standardized communicative moves to achieve specific institutional goals. Modern ESP textbooks therefore teach the communicative rhetoric of medical case reports, business proposals, and engineering specifications.',
);

export const l3s5Lesson5: Lesson = {
  id: 'l3s5_w2_l5',
  name: 'الدرس 5 (S5 • الأسبوع 2 / الحصة 2): ESP — نشأة وتطور الإنجليزية لأغراض خاصة Origins & Development of ESP',
  category: 'English Licence • L3 • S5',
  icon: '⚙️',
  description: 'English for specific purposes (S5) — The origins of ESP Development of ESP [OFFICIAL | p.71] • العوامل التاريخية الثلاثة لنشأة ESP، تحليل السجل اللغوي، وتحول الإنجليزية إلى أداة مهنية تخصصية.',
  academicModule: 'ESP (S5) — Origins & Evolution of ESP',
  academicSource: 'Aflou 2023-2024, Langue anglaise (ESP p.71)',
  grammarNotes: 'مفاهيم ESP: register analysis, genre analysis, vocational utility, discourse communities.',
  practiceTip: 'HEAR: الاستماع لمحاضرة عن نشأة ESP. SAY: نطق المصطلحات التخصصية بدقة. WRITE: تلخيص العوامل التاريخية الثلاثة لنشأة ESP.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson5Cards,
  ...L3_S5_SCOPE
};

// Lesson 6: Research Methodology — Defining Project & Objectives (p.72)
export const l3s5Lesson6Cards = createCards(
  'l3s5_w2_l6',
  'University Research Methodology (S5) — Define the research project and its content, Research objectives [OFFICIAL | p.72]',
  [
    'Defining an academic research project requires formulating a clear problem statement, specific objectives, and measurable research questions.',
    'Research objectives specify exactly what the investigation aims to achieve, using precise action verbs like examine, evaluate, or compare.',
    'The SMART criteria mandate that scholarly research objectives must be Specific, Measurable, Achievable, Relevant, and Time-bound.',
    'A conceptual framework delineates the primary theoretical paradigms and empirical variables governing the scientific study.',
    'Distinguishing between general aims and specific operational objectives prevents methodological wandering during data collection.',
    'A well-defined research proposal establishes the scope, delimitations, and anticipated scholarly contribution to academic knowledge.'
  ],
  'Examine the methodological criteria for formulating SMART research objectives in undergraduate Licence dissertations.',
  'In university research methodology, formulating ambiguous research objectives is the primary cause of thesis stagnation. Undergraduates must apply the SMART framework with rigorous discipline. An objective must be Specific by targeting a concrete linguistic phenomenon; Measurable through verifiable qualitative or quantitative metrics; Achievable within available library resources; Relevant to current disciplinary debates in applied linguistics; and Time-bound within the academic semester. Establishing SMART objectives guarantees that subsequent field instruments yield meaningful, publishable empirical findings.',
  'Analyze the structural anatomy of an academic problem statement in applied linguistics research.',
  'A rigorous problem statement serves as the intellectual engine of an academic research project. It begins by establishing the ideal state: effective communicative competence in secondary classrooms. It then identifies the reality: secondary learners demonstrate high grammatical test scores but acute oral communicative hesitation. Finally, it articulates the consequence and empirical gap: traditional audio-lingual methods fail to develop pragmatic fluency, necessitating an investigation into task-based instructional alternatives. This structural clarity immediately validates the study\'s scholarly significance.',
);

export const l3s5Lesson6: Lesson = {
  id: 'l3s5_w2_l6',
  name: 'الدرس 6 (S5 • الأسبوع 2 / الحصة 3): Research Methodology — تحديد المشروع البحثي والأهداف العلمية Research Objectives',
  category: 'English Licence • L3 • S5',
  icon: '🎯',
  description: 'University Research Methodology (S5) — Define the research project and its content, Research objectives [OFFICIAL | p.72] • صياغة الإشكالية العلمية، معايير SMART للأهداف البحثية، وتحديد الإطار النظري للمذكرة.',
  academicModule: 'Research Methodology (S5) — Project Definition & Objectives',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Methodology p.72)',
  grammarNotes: 'منهجية البحث: problem statement, SMART objectives, operational scope, conceptual framework.',
  practiceTip: 'HEAR: استماع لنصيحة توجيهية لصياغة الأهداف. SAY: نطق أهداف بحثية مصوغة بدقة. WRITE: صياغة إشكالية وثلاثة أهداف SMART.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson6Cards,
  ...L3_S5_SCOPE
};

// Lesson 7: Reading & Writing Workshop — Creative Writing & Analysis (p.73)
export const l3s5Lesson7Cards = createCards(
  'l3s5_w3_l7',
  'Reading and Writing Workshop (S5) — Develop creative writing [OFFICIAL | p.73]',
  [
    'Creative writing workshops cultivate original authorial voice, sensory descriptive imagery, and innovative narrative structures.',
    'Writers experiment with show, don\'t tell techniques, dramatizing emotional states through concrete physical actions and visceral details.',
    'Characterization involves creating multidimensional psychological profiles endowed with distinct motivations, flaws, and spoken idioms.',
    'World-building establishes immersive fictional settings that reflect internal thematic tensions and mood atmospheres.',
    'Workshopping sessions deploy peer critique protocols, offering constructive qualitative feedback on draft story revisions.',
    'Analyzing master literary models provides aspiring writers with technical insights into pacing, point of view, and poetic rhythm.'
  ],
  'Examine the creative writing excerpt and analyze how the author applies the show, don\'t tell principle to evoke grief.',
  'Instead of bluntly telling the reader that the protagonist was heartbroken over her father\'s passing, the author crafts an evocative sensory tableau. She sat in the silent study, tracing the worn leather armrest of his favorite reading armchair where the indent of his shoulders still lingered in the velvet cushion. She lifted his reading spectacles to the lamplight, noticing a single dried ink smudge on the amber horn rim, and gently placed them back into the open dictionary. This tactile restraint conveys profound grief far more poignantly than abstract melodrama.',
  'Analyze the peer-critique protocol used in university creative writing workshops to refine draft fiction.',
  'In an academic creative writing workshop, peer critique is governed by disciplined collaborative protocols. Before offering suggestions, workshop participants summarize what the draft accomplishes, identifying vivid images and narrative strengths. When discussing weaknesses, reviewers focus on craft elements: Is the dialogue authentic? Does the narrative perspective waver? Are sensory descriptions fresh or clichéd? This analytical rigor empowers writers to revise drafts without feeling personally attacked, cultivating professional editorial self-awareness.',
);

export const l3s5Lesson7: Lesson = {
  id: 'l3s5_w3_l7',
  name: 'الدرس 7 (S5 • الأسبوع 3 / الحصة 1): Reading & Writing Workshop — ورشة الكتابة الإبداعية والتحليل Creative Writing',
  category: 'English Licence • L3 • S5',
  icon: '✍️',
  description: 'Reading and Writing Workshop (S5) — Develop creative writing [OFFICIAL | p.73] • مبدأ العرض بدل الإخبار (Show, Don\'t Tell)، رسم الشخصيات، وتقنيات المراجعة النقدية الجماعية للنصوص.',
  academicModule: 'Reading and Writing Workshop (S5) — Creative Writing',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Workshop p.73)',
  grammarNotes: 'أساليب الكتابة الإبداعية: show don\'t tell, characterization, sensory imagery, workshop critique.',
  practiceTip: 'HEAR: الاستماع لقصة إبداعية نموذجية. SAY: نطق الوصف الحسي بنبرة مؤثرة. WRITE: كتابة مشهد يجسد مشاعر التوتر دون تسميتها صراحة.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson7Cards,
  ...L3_S5_SCOPE
};

// Lesson 8: Oral Communication — Public Speaking Foundations (p.74)
export const l3s5Lesson8Cards = createCards(
  'l3s5_w3_l8',
  'Oral communication practices (S5) — Public speaking [OFFICIAL | p.74]',
  [
    'Public speaking is the art and science of delivering structured oral discourse to inform, persuade, or inspire an audience.',
    'Effective orators perform thorough audience analysis, adapting lexical register, examples, and vocal pace to listener demographics.',
    'Speech organization demands an unforgettable opening hook, clear preview of central points, and an inspiring concluding call.',
    'Vocal delivery integrates pitch modulation, dynamic volume, strategic silence, and articulate phonological projection.',
    'Managing speech anxiety requires cognitive reappraisal, transforming physiological nervous arousal into focused communicative energy.',
    'Ethical public speakers substantiate all factual claims with verified sources and respect the intellectual autonomy of listeners.'
  ],
  'Examine the oratory techniques deployed in an academic keynote address and evaluate the use of strategic pauses.',
  'When delivering a keynote lecture to an international linguistics symposium, experienced orators utilize vocal silence as a potent rhetorical device. Rather than fearing pauses or filling gaps with verbal crutches like um and ah, the speaker deliberately pauses for two full seconds after presenting a groundbreaking empirical finding. This strategic silence allows complex information to settle within the listeners\' working memory while signaling the supreme self-possession of the scholar. Combined with steady eye contact, silence commands undivided audience attention.',
  'Analyze how cognitive reappraisal techniques mitigate public speaking anxiety among university undergraduates.',
  'Speech anxiety, or glossophobia, is a common physiological reaction triggered by the human fight-or-flight response before public performance. Clinical and communication research proves that trying to suppress anxiety often exacerbates heart rate and tremors. Successful public speaking pedagogy trains students in cognitive reappraisal: reframing physiological arousal from debilitating terror into enthusiastic excitement. When speakers interpret adrenaline as a bodily preparation for peak communication, their vocal projection gains warmth and dynamic presence.',
);

export const l3s5Lesson8: Lesson = {
  id: 'l3s5_w3_l8',
  name: 'الدرس 8 (S5 • الأسبوع 3 / الحصة 2): Oral Communication — فن الخطابة والإلقاء الجماهيري Public Speaking',
  category: 'English Licence • L3 • S5',
  icon: '🎙️',
  description: 'Oral communication practices (S5) — Public speaking [OFFICIAL | p.74] • أسس الخطابة الأكاديمية، تحليل الجمهور، التحكم بنبرة الصوت والتوقفات البلاغية وإدارة قلق الإلقاء.',
  academicModule: 'Oral communication practices (S5) — Public Speaking Foundations',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Oral Communication p.74)',
  grammarNotes: 'مهارات الخطابة: audience analysis, vocal modulation, strategic pause, cognitive reappraisal.',
  practiceTip: 'HEAR: الاستماع لخطاب أكاديمي مفوه. SAY: إلقاء مقدمة خطاب في دقيقتين مع التنغيم. WRITE: كتابة مخطط خطاب من 3 محاور.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson8Cards,
  ...L3_S5_SCOPE
};

// Lesson 9: Translation — Concept & Functional Typology (p.75)
export const l3s5Lesson9Cards = createCards(
  'l3s5_w3_l9',
  'Translation / National Language1 (S5) — Le concept de la traduction, Typologie textuelle (Théorie fonctionnelle) [OFFICIAL | p.75]',
  [
    'Translation is an interlingual communicative act transferring semantic, pragmatic, and cultural meaning from a source to a target language.',
    'Katharina Reiss\'s functional translation theory classifies texts into informative, expressive, and operative communicative types.',
    'Informative texts convey factual content and require translation prioritizing plain semantic accuracy and logical clarity.',
    'Expressive texts emphasize creative aesthetic form and demand preservation of authorial stylistic voice and poetic metaphors.',
    'Operative texts seek to persuade or provoke behavioral action, requiring translations that replicate persuasive psychological impact.',
    'The translator acts as a cultural mediator, balancing fidelity to source text structure with natural target language idiomaticity.'
  ],
  'Examine Katharina Reiss\'s text typology and explain how text function determines translation strategies.',
  'In modern translation studies, Katharina Reiss established that translation methodology must be governed by the communicative function of the source text. When translating an informative legal contract or scientific abstract, the translator strives for referential semantic precision and conventional technical terminology. When rendering an expressive literary poem or stream-of-consciousness novel, the translator must preserve the aesthetic form, acoustic rhythm, and metaphoric nuance. In operative advertising texts, the overriding objective is producing persuasive appeal in the target audience, proving that function dictates fidelity.',
  'Analyze the translator\'s role as an intercultural mediator between Arabic and English academic traditions.',
  'Translating academic prose between Arabic and English transcends mechanical dictionary substitution. Arabic scholarly discourse traditionally values rhetorical elegance, coordination, and elaborate stylistic cadence. English academic prose, conversely, prioritizes syntactic subordination, conciseness, and linear progression. A competent translator must execute dynamic modulation, reorganizing clause structures so that complex philosophical ideas resonate naturally with target academic readers while preserving the profound intellectual integrity of the original text.',
);

export const l3s5Lesson9: Lesson = {
  id: 'l3s5_w3_l9',
  name: 'الدرس 9 (S5 • الأسبوع 3 / الحصة 3): Translation — مفهوم الترجمة والنمذجة الوظيفية للنصوص Text Typology',
  category: 'English Licence • L3 • S5',
  icon: '🌐',
  description: 'Translation / National Language1 (S5) — Le concept de la traduction, Typologie textuelle en relation avec la traduction (Théorie fonctionnelle) [OFFICIAL | p.75] • نظرية كاثرينا رايس الوظيفية وتصنيف النصوص (الإخبارية والتعبيرية والإجرائية) واستراتيجيات النقل.',
  academicModule: 'Translation (S5) — Translation Theory & Text Typology',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Translation p.75)',
  grammarNotes: 'نظريات الترجمة: functional typology, informative vs expressive vs operative texts, cultural mediation.',
  practiceTip: 'HEAR: الاستماع لنص مترجم وظيفياً. SAY: نطق المصطلحات الترجمية بطلاقة. WRITE: تصنيف 3 نصوص حسب نموذج رايس الوظيفي.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson9Cards,
  ...L3_S5_SCOPE
};

// Lesson 10: Entreprenariat — Fundamental Concepts (p.76)
export const l3s5Lesson10Cards = createCards(
  'l3s5_w4_l10',
  'Entreprenariat (S5) — Concepts fondamentaux de l\'entreprise, Acteurs économiques [OFFICIAL | p.76]',
  [
    'An enterprise is an organized economic entity that combines human, financial, and material resources to produce market goods or services.',
    'Entrepreneurship involves identifying innovative opportunities, managing calculated financial risks, and mobilizing capital to create value.',
    'Economic actors in business creation include entrepreneurs, investors, suppliers, regulatory state bodies, and consumer markets.',
    'Enterprises fulfill vital societal functions: generating employment, fostering technological innovation, and distributing regional wealth.',
    'Language graduates create high-value entrepreneurial ventures in educational technology, specialized translation agencies, and publishing houses.',
    'A viable entrepreneurial venture begins with identifying an unmet market need and formulating a sustainable business model.'
  ],
  'Examine the fundamental economic functions of an enterprise and its role in modern regional development.',
  'In economic theory and management sciences, an enterprise is far more than a mechanism for generating private financial profit. It operates as a complex socioeconomic system that integrates labour, capital, and technology to satisfy collective human needs. Through regular payroll distribution, tax contributions, and procurement from local suppliers, enterprises fuel regional economic vitality. In developing knowledge economies, language-oriented start-ups bridge communication divides, export cultural products, and catalyze educational modernization across regional university hubs.',
  'Analyze the entrepreneurial opportunities available to English licence graduates in digital education and translation.',
  'Graduates of university English programs possess distinctive linguistic, analytical, and cross-cultural competencies that lend themselves naturally to entrepreneurial initiative. Rather than seeking public administration employment exclusively, enterprising graduates can establish boutique translation bureaus specializing in legal and medical ESP. Furthermore, the explosion of digital learning platforms offers opportunities to develop localized digital language curricula, online tutoring academies, and specialized corporate communication consultancies.',
);

export const l3s5Lesson10: Lesson = {
  id: 'l3s5_w4_l10',
  name: 'الدرس 10 (S5 • الأسبوع 4 / الحصة 1): Entreprenariat — المفاهيم الأساسية للمقاولة والفاعلون الاقتصاديون',
  category: 'English Licence • L3 • S5',
  icon: '💼',
  description: 'Entreprenariat (S5) — Concepts fondamentaux de l\'entreprise, Acteurs économiques de la constitution [OFFICIAL | p.76] • مفهوم المقاولة والوظائف الاقتصادية، المخاطرة المحسوبة، وفرص ريادة الأعمال لخريجي اللغة الإنجليزية.',
  academicModule: 'Entreprenariat (S5) — Business Fundamentals',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Entreprenariat p.76)',
  grammarNotes: 'مصطلحات ريادة الأعمال: entrepreneurship, economic actors, business model, value creation.',
  practiceTip: 'HEAR: الاستماع لعرض مشروع ريادي. SAY: نطق المفاهيم الاقتصادية بدقة. WRITE: فكرة مشروع ريادي في مجال تعليم الإنجليزية.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson10Cards,
  ...L3_S5_SCOPE
};

// Lesson 11: Linguistics — Language Varieties & Dialects (p.67)
export const l3s5Lesson11Cards = createCards(
  'l3s5_w4_l11',
  'Linguistics (S5) — Language varieties, Language and Class [OFFICIAL | p.67]',
  [
    'A language variety is any distinct form of human speech defined by regional geography, social class, ethnic identity, or situational context.',
    'A dialect is a variety characterized by systematic differences in phonology, vocabulary, and syntax associated with a regional or social group.',
    'An accent refers strictly to pronunciation patterns and phonetic features, distinguishing it from broader grammatical dialectal systems.',
    'Sociolects are language varieties spoken by distinct socioeconomic classes, reflecting social stratification and educational prestige.',
    'Standard varieties represent politically codified dialects selected by institutions as the medium for law, government, and education.',
    'Linguists famously affirm Max Weinreich\'s maxim that a language is simply a dialect with an army and a navy.'
  ],
  'Examine the sociolinguistic distinction between regional dialects and social class sociolects.',
  'In sociolinguistic analysis, language variation is mapped across two intersecting dimensions: geographic space and social hierarchy. Regional dialects evolve when geographical barriers or distance isolate speech communities over centuries, generating distinct vocabulary and phonetic shifts. In contrast, sociolects reflect internal social stratification within a single urban center. Working-class and middle-class speakers often utilize contrasting grammatical constructions and phonological variables, which sociolinguists analyze as markers of social identity and class belonging.',
  'Analyze how standard languages achieve political dominance and the ideological myth of linguistic superiority.',
  'From a purely descriptive linguistic standpoint, all natural dialects possess equivalent grammatical complexity, systematic phonology, and expressive adequacy. No dialect is inherently more logical or refined than another. The emergence of a standard language is fundamentally a sociopolitical achievement rather than a linguistic triumph. Powerful social elites codify their own regional dialect through dictionaries, state bureaucracies, and school curricula, transforming an arbitrary variety into the prestigious national standard while stigmatizing non-standard dialects as deficient.',
);

export const l3s5Lesson11: Lesson = {
  id: 'l3s5_w4_l11',
  name: 'الدرس 11 (S5 • الأسبوع 4 / الحصة 2): Linguistics — التنوعات اللغوية واللهجات والطبقات الاجتماعية Language Varieties',
  category: 'English Licence • L3 • S5',
  icon: '🗣️',
  description: 'Linguistics (S5) — Language varieties, Language and Class [OFFICIAL | p.67] • التنوع اللغوي، الفروق بين اللهجة واللكنة (Dialect vs Accent)، اللهجات الاجتماعية (Sociolects) وأسطورة تفوق اللغة المعيارية.',
  academicModule: 'Linguistics (S5) — Language Varieties & Social Class',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Linguistics p.67)',
  grammarNotes: 'مفاهيم التنوع: dialect vs accent, sociolect, standard language ideology, linguistic equality.',
  practiceTip: 'HEAR: الاستماع لنماذج لهجات مختلفة. SAY: شرح الفرق بين اللهجة واللكنة شفوياً. WRITE: مقارنة بين لغة معيارية ولهجة غير معيارية.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson11Cards,
  ...L3_S5_SCOPE
};

// Lesson 12: Literature — James Joyce's The Dead (p.68)
export const l3s5Lesson12Cards = createCards(
  'l3s5_w4_l12',
  'Literature: Theory and Practice (S5) — The Dead By James Joyce [OFFICIAL | p.68]',
  [
    'James Joyce\'s masterpiece The Dead, the concluding story of Dubliners (1914), explores paralysis, nationalism, and spiritual epiphany.',
    'Gabriel Conroy embodies intellectual arrogance, anglicized pretension, and emotional alienation from his authentic Irish heritage.',
    'A Joycean epiphany represents a sudden spiritual revelation where an ordinary object or gesture illuminates a character\'s true inner condition.',
    'Gretta\'s tearful memory of her youthful lover Michael Furey shatters Gabriel\'s egotistical illusion of marital mastery.',
    'The falling snow in the lyrical closing paragraph blankets all of Ireland, symbolically unifying the living and the dead in shared mortality.',
    'The Dead captures the cultural paralysis of early twentieth-century Dublin caught between British colonialism and provincial stagnation.'
  ],
  'Examine the famous closing epiphany of James Joyce\'s The Dead and analyze the symbolism of the falling snow.',
  'In the haunting closing lines of The Dead, Gabriel Conroy gazes out the hotel window as snow falls across Dublin. His egotistical pride humbled by learning that his wife Gretta secretly mourns her dead teenage love Michael Furey, Gabriel experiences a profound spiritual epiphany. He realizes that his own existence has been a shallow, passionless shade, while the deceased young man truly lived. As the snow falls faintly through the universe, blanketing the living and the dead across the hills of Ireland, Gabriel\'s ego dissolves into universal human empathy and cosmic mortality.',
  'Analyze Gabriel Conroy\'s cultural ambivalence toward Irish nationalism during the Misses Morkan\'s annual party.',
  'Throughout the annual Epiphany feast in The Dead, Joyce exposes Gabriel Conroy\'s complex cultural alienation. When Miss Ivors playfully challenges him as a West Briton for writing literary reviews for a conservative unionist newspaper and holidaying in Europe rather than the Aran Islands, Gabriel bristles with defensive indignation. He declares that he is sick of his own country, revealing the deep ideological fractures within the Dublin bourgeois intelligentsia who struggled to reconcile cosmopolitan European ambitions with rising Irish cultural nationalism.',
);

export const l3s5Lesson12: Lesson = {
  id: 'l3s5_w4_l12',
  name: 'الدرس 12 (S5 • الأسبوع 4 / الحصة 3): Literature — قصة الموتى لجيمس جويس والتجلي الروحي The Dead by James Joyce',
  category: 'English Licence • L3 • S5',
  icon: '❄️',
  description: 'Literature: Theory and Practice (S5) — The Dead By James Joyce [OFFICIAL | p.68] • التحليل الأدبي لقصة "الموتى"، التجلي الروحي (Epiphany)، الشلل الثقافي ورمزية تساقط الثلوج.',
  academicModule: 'Literature (S5) — James Joyce\'s The Dead',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Literature p.68)',
  grammarNotes: 'مفاهيم جويس: Joycean epiphany, cultural paralysis, West Briton, universal snow symbolism.',
  practiceTip: 'HEAR: الاستماع لقراءة خاتمة قصة جويس الشهيرة. SAY: نطق المونولوج الختامي بإحساس شاعري. WRITE: تحليل رمزية الثلج في 4 أسطر.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson12Cards,
  ...L3_S5_SCOPE
};

// Lesson 13: Civilisation — Britain during WWI (p.69)
export const l3s5Lesson13Cards = createCards(
  'l3s5_w5_l13',
  'Civilisation, Culture and Interculturality1 (S5) — Britain during WWI [OFFICIAL | p.69]',
  [
    'Britain entered World War I in August 1914, transforming from a liberal laissez-faire state into a centralized total war machine.',
    'Trench warfare along the Western Front produced catastrophic casualty rates, shattering an entire generation of British youth.',
    'The Defence of the Realm Act (DORA) granted unprecedented emergency powers to censor the press, requisition factories, and ration food.',
    'The mobilization of female labor in munitions factories, public transport, and nursing fundamentally accelerated women\'s political enfranchisement.',
    'The Representation of the People Act in 1918 granted voting rights to women over thirty and all men, establishing universal franchise.',
    'Post-war Britain faced immense imperial debt, psychological bereavement, industrial strikes, and economic dislocation.'
  ],
  'Examine the transformation of British state governance under the Defence of the Realm Act (DORA) during World War I.',
  'Enacted within days of the outbreak of hostilities in August 1914, the Defence of the Realm Act (DORA) instituted a historic expansion of executive state power. The British government took direct control of coal mines, railways, and merchant shipping; imposed strict press censorship; interned suspicious foreign nationals without trial; and regulated pub opening hours and beer strength to maximize munitions productivity. This unprecedented intrusion into private civic life permanently dismantled nineteenth-century liberal orthodoxies, proving that total warfare requires total state mobilization.',
  'Analyze how the mobilization of female munitions workers catalyzed the passage of the 1918 voting reform.',
  'The staggering casualty rates of trench warfare on the Western Front forced the British government to recruit over one million women into heavy industrial war production. Working in dangerous explosive munitions factories under harsh toxic conditions, these women workers kept the allied armies supplied with artillery shells. Their indispensable contribution to national survival dismantled traditional patriarchal arguments that women were unfit for civic responsibility. In 1918, Parliament enacted the Representation of the People Act, extending the parliamentary franchise to millions of women.',
);

export const l3s5Lesson13: Lesson = {
  id: 'l3s5_w5_l13',
  name: 'الدرس 13 (S5 • الأسبوع 5 / الحصة 1): Civilisation — بريطانيا في الحرب العالمية الأولى والجبهة الداخلية Britain during WWI',
  category: 'English Licence • L3 • S5',
  icon: '🪖',
  description: 'Civilisation, Culture and Interculturality1 (S5) — Britain during WWI [OFFICIAL | p.69] • بريطانيا في الحرب العالمية الأولى، قانون الدفاع عن المملكة (DORA)، حرب الخنادق، ودور المرأة وقانون الانتخاب 1918.',
  academicModule: 'Civilisation (S5) — Britain during WWI',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Civilisation p.69)',
  grammarNotes: 'مصطلحات الحرب الأولى: total war, Western Front, DORA, Representation of the People Act 1918.',
  practiceTip: 'HEAR: الاستماع لوثائقي عن الجبهة الداخلية في بريطانيا. SAY: نطق المصطلحات التاريخية بوضوح. WRITE: تلخيص أثر الحرب على حقوق المرأة.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson13Cards,
  ...L3_S5_SCOPE
};

// Lesson 14: Didactics — Approaches, Methods & Techniques (p.70)
export const l3s5Lesson14Cards = createCards(
  'l3s5_w5_l14',
  'Didactics (S5) — Approaches, Methods and Techniques [OFFICIAL | p.70]',
  [
    'Edward Anthony\'s seminal 1963 hierarchy classifies language pedagogy into three hierarchical levels: Approach, Method, and Technique.',
    'An Approach represents theoretical assumptions regarding the nature of language and the psychology of language learning.',
    'A Method constitutes an orderly procedural plan for language teaching based systematically upon a chosen philosophical approach.',
    'A Technique encompasses the immediate classroom activities, behavioral drills, and specific instructional exercises implemented by the teacher.',
    'Jack Richards and Theodore Rodgers revised this framework into Approach, Design, and Procedure for comprehensive curriculum evaluation.',
    'Distinguishing between philosophical theories and classroom procedures enables educators to design principled, eclectic language lessons.'
  ],
  'Examine Edward Anthony\'s hierarchical tripartite model of language teaching pedagogy.',
  'In language teaching didactics, Edward Anthony clarified pedagogical terminology by establishing a rigorous three-tiered hierarchy. At the highest level sits the Approach, which encompasses axiomatic theoretical beliefs about the nature of language—such as viewing language as structural grammar versus communicative action. Below this lies the Method, which is the overall organizational plan governing syllabus design and teacher-learner roles. At the ground level are Techniques, which comprise the specific classroom tactics: role-plays, pattern drills, and information-gap exercises. Understanding this hierarchy ensures principled instructional design.',
  'Analyze the Richards and Rodgers framework of Approach, Design, and Procedure in evaluating language teaching methods.',
  'Building upon Anthony\'s work, Jack Richards and Theodore Rodgers expanded the conceptual model to facilitate rigorous evaluation of language teaching methods. Under their framework, Approach specifies the linguistic and psycholinguistic theory; Design outlines the objectives, syllabus model, learning activities, learner roles, and instructional materials; and Procedure describes the actual classroom behaviors, techniques, and practices observed during instruction. This comprehensive matrix allows teacher educators to audit methods like Audio-Lingualism and Task-Based Language Teaching objectively.',
);

export const l3s5Lesson14: Lesson = {
  id: 'l3s5_w5_l14',
  name: 'الدرس 14 (S5 • الأسبوع 5 / الحصة 2): Didactics — المقاربات والطرائق والتقنيات التدريسية Approaches, Methods & Techniques',
  category: 'English Licence • L3 • S5',
  icon: '📚',
  description: 'Didactics (S5) — Approaches, Methods and Techniques [OFFICIAL | p.70] • التسلسل الهرمي لإدوارد أنتوني، نموذج ريتشاردز ورودجرز (Approach, Design, Procedure)، وبناء الدروس المنهجية.',
  academicModule: 'Didactics (S5) — Pedagogical Frameworks',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Didactics p.70)',
  grammarNotes: 'المصطلحات البيداغوجية: Anthony\'s hierarchy, approach, method, technique, Richards & Rodgers design.',
  practiceTip: 'HEAR: الاستماع لتحليل مقارنة بين المقاربة والطريقة. SAY: شرح المستويات الثلاثة شفوياً. WRITE: تصنيف نشاط صفي ضمن الهرم.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson14Cards,
  ...L3_S5_SCOPE
};

// Lesson 15: ESP — Difference between ESP & EGP (p.71)
export const l3s5Lesson15Cards = createCards(
  'l3s5_w5_l15',
  'English for specific purposes (S5) — Difference between ESP and EGP Types of ESP [OFFICIAL | p.71]',
  [
    'English for General Purposes (EGP) provides broad communicative competence, whereas ESP addresses defined vocational and academic objectives.',
    'ESP is divided into two primary branches: English for Academic Purposes (EAP) and English for Occupational Purposes (EOP).',
    'EAP prepares students for academic study in universities through lecture comprehension, academic writing, and research seminars.',
    'EOP trains working professionals in targeted workplace communication, such as English for Aviation or English for Tourism.',
    'Unlike general English courses, ESP instruction is time-restricted, adult-oriented, and based strictly upon initial needs analysis.',
    'ESP educators function not merely as language teachers, but as curriculum designers, materials providers, and collaborative researchers.'
  ],
  'Examine the fundamental differences between English for General Purposes (EGP) and English for Specific Purposes (ESP).',
  'In applied language teaching, contrasting EGP and ESP clarifies instructional intent. English for General Purposes (EGP) is foundational and open-ended; it prepares children and adolescents for general communicative competence across daily social contexts without a predetermined endpoint. English for Specific Purposes (ESP), on the other hand, is an adult-focused, goal-directed enterprise. An ESP course is designed for learners with existing basic competence who need English to execute specific professional tasks—such as airline pilots communicating with air traffic control or petroleum engineers drafting safety specifications.',
  'Analyze the two branches of ESP: English for Academic Purposes (EAP) versus English for Occupational Purposes (EOP).',
  'The global landscape of ESP is structurally bifurcated into English for Academic Purposes (EAP) and English for Occupational Purposes (EOP). EAP operates within higher education, training undergraduate and postgraduate scholars in general academic skills like academic essay structure and referencing, as well as discipline-specific academic writing for medical or engineering students. EOP operates within corporate and vocational sectors, training professionals in specialized industry registers, including English for banking, maritime safety, and diplomatic correspondence.',
);

export const l3s5Lesson15: Lesson = {
  id: 'l3s5_w5_l15',
  name: 'الدرس 15 (S5 • الأسبوع 5 / الحصة 3): ESP — الفروق بين الإنجليزية العامة والتخصصية وفروع ESP (EAP & EOP)',
  category: 'English Licence • L3 • S5',
  icon: '🎯',
  description: 'English for specific purposes (S5) — Difference between ESP and EGP Types of ESP [OFFICIAL | p.71] • التمييز بين EGP وESP، فروع ESP الكبرى: الأكاديمية (EAP) والمهنية (EOP) وأدوار أستاذ ESP.',
  academicModule: 'ESP (S5) — ESP vs EGP & Typology',
  academicSource: 'Aflou 2023-2024, Langue anglaise (ESP p.71)',
  grammarNotes: 'فروع ESP: EGP vs ESP, EAP (Academic), EOP (Occupational), target-situation analysis.',
  practiceTip: 'HEAR: الاستماع لمقارنة بين مقررات EAP وEOP. SAY: نطق الفروق التخصصية بطلاقة. WRITE: تصميم أهداف مساق EAP لطلبة الطب.',
  stageTag: 'L3-S5',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s5Lesson15Cards,
  ...L3_S5_SCOPE
};
