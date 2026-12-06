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
 * L3 — SEMESTER 6 — LESSONS PART 3 (Lessons 31 to 45)
 * Official Source: Centre universitaire d'Aflou / Canevas National LMD (Langue anglaise, S6)
 * =========================================================================
 */

// Lesson 31: Linguistics — Grice's Cooperative Principle & Conversational Implicature
export const l3s6Lesson31Cards = createCards(
  'l3s6_w11_l31',
  'Applied Linguistics (S6) — Grice\'s Cooperative Principle & Conversational Implicature [OFFICIAL | S6]',
  [
    'Paul Grice proposed the Cooperative Principle: make your conversational contribution such as is required by the accepted purpose of the talk exchange.',
    'Grice formulated four conversational maxims: Quantity (be informative), Quality (be truthful), Relation (be relevant), and Manner (be clear).',
    'Conversational implicature arises when a speaker deliberately flouts a conversational maxim to communicate an unstated, pragmatic meaning.',
    'Flouting the Maxim of Quality occurs through rhetorical figures: irony, metaphor, hyperbole, and meiosis (understatement).',
    'Flouting the Maxim of Quantity involves providing blatantly too much or too little information, prompting the listener to deduce hidden intent.',
    'Generalized conversational implicatures occur by default without special contextual scaffolding, whereas particularized implicatures depend on context.'
  ],
  'Examine H.P. Grice\'s Cooperative Principle and the four conversational maxims.',
  'In pragmatic philosophy, H.P. Grice transformed the understanding of human communication by proving that conversation is not an erratic exchange, but a cooperative rational enterprise. Grice postulated that interlocutors operate under an overarching tacit agreement—the Cooperative Principle—which subdivides into four maxims. The Maxim of Quantity demands providing as much information as needed and no more. The Maxim of Quality demands veracity, forbidding assertions believed to be false or lacking adequate evidence. The Maxim of Relation requires conversational relevance. Finally, the Maxim of Manner dictates clarity, brevity, and the avoidance of obscurity and ambiguity.',
  'Analyze the mechanics of flouting maxims and the generation of conversational implicatures.',
  'The true explanatory power of Gricean pragmatics lies in explaining what happens when speakers openly violate conversational maxims. Grice distinguished between covertly violating a maxim (as in lying) and overtly flouting a maxim. When a speaker blatantly flouts a maxim in full view of the listener, the listener assumes the speaker is still obeying the broader Cooperative Principle at a deeper level. To reconcile the apparent breach, the listener infers a conversational implicature. For example, if a professor writing a recommendation letter states only that a student has neat handwriting and arrives on time, the professor flouts Quantity, deliberately implicating that the candidate lacks academic brilliance.',
);

export const l3s6Lesson31: Lesson = {
  id: 'l3s6_w11_l31',
  name: 'الدرس 31 (S6 • الأسبوع 11 / الحصة 1): Linguistics — مبدأ التعاون لغرايس والاستلزام الحواري Grice\'s Maxims & Implicature',
  category: 'English Licence • L3 • S6',
  icon: '🗣️',
  description: 'Applied Linguistics (S6) — Grice\'s Cooperative Principle & Conversational Implicature [OFFICIAL | S6] • مبدأ التعاون لبول غرايس، قواعد المحادثة الأربع (Quantity, Quality, Relation, Manner)، خرق القواعد (Flouting Maxims)، وتوليد الاستلزام الحواري (Implicature).',
  academicModule: 'Applied Linguistics (S6) — Pragmatics & Gricean Principles',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Linguistics)',
  grammarNotes: 'التداولية: Grice Cooperative Principle, four conversational maxims, flouting vs violating, particularized conversational implicature.',
  practiceTip: 'HEAR: استمع لأمثلة خرق قواعد غرايس في الحوارات اليومية. SAY: انطق القواعد الأربع بالإنجليزية بطلاقة. WRITE: حلل الاستلزام الحواري لـ 3 محادثات تتضمن سخرية ومبالغة.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson31Cards,
  ...L3_S6_SCOPE
};

// Lesson 32: Didactics — Washback Effect & Formative Assessment vs Summative Examination
export const l3s6Lesson32Cards = createCards(
  'l3s6_w11_l32',
  'Didactics & TEFL (S6) — Washback Effect & Formative Assessment vs Summative Examination [OFFICIAL | S6]',
  [
    'Assessment in language education serves dual purposes: diagnosing ongoing developmental progress and certifying terminal achievement.',
    'Formative assessment is assessment for learning, providing continuous qualitative feedback to adjust instructional pacing and learner strategies.',
    'Summative assessment is assessment of learning, administering formal examinations at the end of a term to assign grades and certificates.',
    'Negative washback occurs when high-stakes summative exams force teachers to teach to the test, narrowing curricula to rote memorization.',
    'Positive washback is fostered when tests incorporate authentic communicative tasks, compelling classrooms to practice real-world communication.',
    'Alternative assessment tools—such as learning portfolios, peer assessment, and self-evaluation logs—foster reflective learner autonomy.'
  ],
  'Contrast formative and summative assessment paradigms in communicative foreign language education.',
  'In contemporary language didactics, educators distinguish sharply between formative and summative evaluation functions. Summative assessments—such as Algerian Baccalaureate or university semester final exams—occur at the conclusion of an instructional cycle. They are evaluative, standardized, and high-stakes, designed primarily to certify competence and rank student achievement. Formative assessment, by contrast, is an ongoing pedagogical intervention seamlessly embedded within everyday classroom instruction. It is low-stakes and developmental, utilizing informal observations, exit tickets, and diagnostic quizzes to provide timely, actionable feedback that empowers learners to identify and bridge gaps in their interlanguage.',
  'Analyze the mechanisms of washback (backwash) and strategies for fostering positive curricular washback.',
  'The washback effect describes the powerful influence that testing exerts on teaching methodologies, textbook selection, and student learning behaviors. Because high-stakes examinations determine academic promotion and career prospects, teachers and students naturally align their classroom efforts with examination formats. When national exams test only decontextualized grammar drills and translation, negative washback results: communicative speaking and listening are abandoned. To generate beneficial or positive washback, test designers must align assessment formats with communicative curriculum goals, incorporating authentic listening tasks and oral interviews that encourage genuine communicative practice in the classroom.',
);

export const l3s6Lesson32: Lesson = {
  id: 'l3s6_w11_l32',
  name: 'الدرس 32 (S6 • الأسبوع 11 / الحصة 2): Didactics — الأثر الرجعي للاختبار (Washback) والتقويم التكويني والتحصيلي Assessment',
  category: 'English Licence • L3 • S6',
  icon: '📊',
  description: 'Didactics & TEFL (S6) — Washback Effect & Formative Assessment vs Summative Examination [OFFICIAL | S6] • التمييز بين التقويم التكويني والتحصيلي (Assessment for vs of Learning)، الأثر الرجعي الإيجابي والسلبي للامتحانات (Washback)، وأدوات التقويم البديل (Portfolios).',
  academicModule: 'Didactics (S6) — Language Assessment & Washback',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Didactics)',
  grammarNotes: 'ديداكتيك الإنجليزية: formative vs summative assessment, positive/negative washback, teaching to the test, alternative assessment.',
  practiceTip: 'HEAR: استمع لشرح دور التقويم التكويني في معالجة التعثر الدراسي. SAY: انطق مصطلحات Formative و Summative Assessment بوضوح. WRITE: اقترح استراتيجية لتحويل الأثر السلبي لامتحان البكالوريا إلى أثر إيجابي.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson32Cards,
  ...L3_S6_SCOPE
};

// Lesson 33: Literature — Critical Theory: Deconstruction, Poststructuralism & Barthes's Death of the Author
export const l3s6Lesson33Cards = createCards(
  'l3s6_w11_l33',
  'Literature: 20th Century & Contemporary (S6) — Critical Theory: Deconstruction, Poststructuralism & Barthes [OFFICIAL | S6]',
  [
    'Poststructuralism emerged in the late 1960s, rejecting structuralist beliefs in stable, universal linguistic structures and unified signifieds.',
    'Jacques Derrida founded Deconstruction, arguing that language is inherently unstable and that binary oppositions are hierarchically biased.',
    'Derrida coined différance, combining the concepts of differing and deferring to show that meaning is never fully present in the sign.',
    'Roland Barthes proclaimed "The Death of the Author" in 1967, asserting that text meaning is produced by the reader rather than the author.',
    'A text is an interwoven tissue of quotations drawn from innumerable cultural centers, refusing a singular theological authorial meaning.',
    'Deconstructive reading seeks out the aporia: internal contradictions and moments of linguistic impasse where a text undermines its own logic.'
  ],
  'Examine Jacques Derrida\'s Deconstruction and the critique of Western logocentrism.',
  'In his revolutionary 1967 works Of Grammatology and Writing and Difference, French philosopher Jacques Derrida mounted a historic critique against the Western philosophical tradition of logocentrism—the belief in an ultimate, transcendent center of meaning (such as truth, reason, or presence) existing outside language. Derrida demonstrated that language operates through difference, formulating the neographism différance: meaning is simultaneously differed (spatial distinction between signs) and deferred (temporally postponed across an endless chain of signifiers). Deconstructive literary reading dismantles traditional binary oppositions (speech/writing, nature/culture) by proving that the privileged term secretly depends upon the marginalized term.',
  'Analyze Roland Barthes\'s "The Death of the Author" and the birth of the active reader.',
  'In his seminal 1967 essay "The Death of the Author," literary theorist Roland Barthes declared the liberation of the reader from biographical tyranny. Traditional literary criticism treated a text as the private property of an author whose personal intentions, psychological traumas, and historical biography dictated the single true interpretation. Barthes argued that once writing begins, the author enters into their own death. A text is not a solitary voice, but a multidimensional space where a variety of writings, none of them original, blend and clash. To give writing its future, Barthes concluded, the myth of the author must be overthrown: the birth of the reader must be ransomed by the death of the Author.',
);

export const l3s6Lesson33: Lesson = {
  id: 'l3s6_w11_l33',
  name: 'الدرس 33 (S6 • الأسبوع 11 / الحصة 3): Literature — النظرية النقدية: التفكيكية لدريدا وموت المؤلف لرولان بارت Deconstruction',
  category: 'English Licence • L3 • S6',
  icon: '🔍',
  description: 'Literature: 20th Century & Contemporary (S6) — Critical Theory: Deconstruction, Poststructuralism & Barthes [OFFICIAL | S6] • التفكيكية لجاك دريدا ومفهوم الاختلاف والإرجاء (Différance)، تفكيك الثنائيات، مقال "موت المؤلف" لرولان بارت 1967، وولادة القارئ كمنتج للدلالة.',
  academicModule: 'Literature (S6) — Critical Theory & Poststructuralism',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Literature)',
  grammarNotes: 'النظرية النقدية: Derrida deconstruction, différance, logocentrism, aporia, Barthes Death of the Author, poststructuralism.',
  practiceTip: 'HEAR: استمع لنقد دريدا لثنائية المنطوق والمكتوب. SAY: انطق مصطلح Différance و Logocentrism بدقة. WRITE: فسر مقولة بارت "ولادة القارئ رهينة بموت المؤلف" في فقرة نقدية.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson33Cards,
  ...L3_S6_SCOPE
};

// Lesson 34: Civilisation — Contemporary Multicultural Britain, Devolution & The Good Friday Agreement
export const l3s6Lesson34Cards = createCards(
  'l3s6_w12_l34',
  'Civilisation (S6) — Contemporary Britain: Multiculturalism, Devolution & The Good Friday Agreement [OFFICIAL | S6]',
  [
    'Contemporary British civilization is characterized by institutional devolution, evolving multicultural demographics, and constitutional modernization.',
    'In 1997, Tony Blair\'s New Labour government initiated historic constitutional reforms, devolving legislative powers to Scotland and Wales.',
    'The Scottish Parliament at Holyrood and the Welsh National Assembly were established in 1999, altering Britain\'s centralized unitary state.',
    'The 1998 Good Friday (Belfast) Agreement brought an end to thirty years of ethno-political violence known as The Troubles in Northern Ireland.',
    'Post-war immigration transformed Britain into a culturally pluralistic society, sparking ongoing debates over integration and Britishness.',
    'The 2016 Brexit referendum highlighted deep constitutional, generational, and territorial fractures between the constituent nations of the UK.'
  ],
  'Examine the constitutional significance of devolution in Scotland and Wales under New Labour.',
  'The landslide election of Tony Blair\'s New Labour administration in 1997 catalyzed the most radical constitutional restructuring of the United Kingdom since the Act of Union. Departing from centuries of rigid Westminster parliamentary sovereignty, the government held successful referendums in Scotland and Wales granting devolved democratic powers. The 1998 Scotland Act established a Scottish Parliament with primary legislative authority over education, health, and law, as well as tax-varying powers. Devolution accommodated burgeoning national identities within a decentralized union, transforming the UK from a unitary state into a quasi-federal constitutional arrangement.',
  'Analyze the historic achievement of the 1998 Good Friday Agreement in Northern Ireland.',
  'Signed on April 10, 1998, the Good Friday Agreement represented a historic diplomatic breakthrough resolving the protracted bloody conflict known as The Troubles, which claimed over three thousand lives. Brokered through painstaking negotiations between British, Irish, and Northern Irish political parties, the accord rested on four pillars: a power-sharing Northern Ireland Assembly guaranteeing cross-community consensus between Unionists and Nationalists, the principle of consent regarding any future constitutional status, cross-border North-South ministerial councils, and British-Irish intergovernmental cooperation. The agreement established enduring peace across the island.',
);

export const l3s6Lesson34: Lesson = {
  id: 'l3s6_w12_l34',
  name: 'الدرس 34 (S6 • الأسبوع 12 / الحصة 1): Civilisation — بريطانيا المعاصرة: اللامركزية، التعددية الثقافية واتفاق الجمعة العظيمة Devolution',
  category: 'English Licence • L3 • S6',
  icon: '🇬🇧',
  description: 'Civilisation (S6) — Contemporary Britain: Multiculturalism, Devolution & The Good Friday Agreement [OFFICIAL | S6] • اللامركزية الدستورية (Devolution 1997) في اسكتلندا وويلز، اتفاق الجمعة العظيمة 1998 لإنهاء نزاع أيرلندا الشمالية، والتعددية الثقافية وتداعيات بريكست.',
  academicModule: 'Civilisation (S6) — Contemporary British Civilisation & Devolution',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Civilisation)',
  grammarNotes: 'الحضارة البريطانية: devolution to Scotland/Wales, Westminster sovereignty, Good Friday Agreement 1998, power-sharing executive, Brexit fractures.',
  practiceTip: 'HEAR: استمع لإعلان توقيع اتفاق الجمعة العظيمة 1998. SAY: انطق مصطلحات Devolution و Power-sharing بطلاقة. WRITE: حلل كيف أثرت اللامركزية في إعادة تعريف الهوية البريطانية.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson34Cards,
  ...L3_S6_SCOPE
};

// Lesson 35: ESP — Testing & Performance-Based Assessment in ESP Environments
export const l3s6Lesson35Cards = createCards(
  'l3s6_w12_l35',
  'English for Specific Purposes (S6) — Testing & Performance-Based Assessment in ESP [OFFICIAL | S6]',
  [
    'Assessment in ESP diverges from general English testing by assessing the learner\'s ability to perform specific tasks within target vocational domains.',
    'ESP testing evaluates performance in authentic or simulated target situations: simulating a medical consultation or drafting an engineering audit.',
    'Criterion-referenced testing is fundamental in ESP, measuring student performance against predefined professional competency benchmarks.',
    'Test authenticity in ESP requires using genuine domain carrier content and assessing communication under realistic professional constraints.',
    'Direct performance tests assess integrated communicative skills: conducting negotiations, delivering presentations, or writing case notes.',
    'Scoring rubrics in ESP balance general language accuracy with communicative effectiveness and disciplinary conventions.'
  ],
  'Examine the defining characteristics of performance-based assessment in specialized ESP courses.',
  'Unlike standardized general English proficiency tests (such as TOEFL or IELTS Academic) that evaluate broad grammatical and communicative skills, ESP testing is inherently domain-specific. As Douglas emphasizes in Assessing Language for Specific Purposes (ALSP), ESP assessment requires a precise match between the test task and the target situation task identified during needs analysis. Assessment is direct and performance-based: candidates are evaluated on their capacity to process authentic domain-specific discourse, mobilize appropriate technical register, and accomplish communicative objectives within authentic professional scenarios.',
  'Analyze the construction of criterion-referenced rubrics for specialized workplace assessments.',
  'To maintain scoring reliability in performance-based ESP testing, practitioners develop criterion-referenced assessment rubrics. Rather than comparing students against each other on a bell curve, performance is judged against explicit professional benchmarks. For example, in an English for Medical Purposes oral examination, the rubric evaluates four distinct analytical dimensions: clinical communication skills (empathy and active listening), medical register accuracy, elicitation and history-taking clarity, and professional interactive competence. This targeted evaluation provides transparent diagnostic feedback relevant to the student\'s professional certification.',
);

export const l3s6Lesson35: Lesson = {
  id: 'l3s6_w12_l35',
  name: 'الدرس 35 (S6 • الأسبوع 12 / الحصة 2): ESP — تقويم الأداء والاختبارات في الإنجليزية التخصصية Performance Assessment in ESP',
  category: 'English Licence • L3 • S6',
  icon: '📋',
  description: 'English for Specific Purposes (S6) — Testing & Performance-Based Assessment in ESP [OFFICIAL | S6] • خصوصيات التقويم في ESP (Douglas)، الاختبارات المبنية على الأداء والمهام الواقعية، شبكات التقويم المعيارية للمجالات المهنية (الطب، الهندسة، إدارة الأعمال).',
  academicModule: 'ESP (S6) — Performance-Based Testing & Assessment',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 ESP)',
  grammarNotes: 'تقويم ESP: performance-based assessment, criterion-referenced testing, task authenticity, Douglas ALSP framework, professional rubrics.',
  practiceTip: 'HEAR: استمع لتقييم محاكاة استشارة طبية بالإنجليزية. SAY: انطق مصطلح Criterion-Referenced Testing بوضوح. WRITE: صمم شبكة تقييم لمهارة تقديم عرض هندسي متخصص.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson35Cards,
  ...L3_S6_SCOPE
};

// Lesson 36: Research Methodology — Qualitative Thematic Analysis: Coding, Categorization & Trustworthiness
export const l3s6Lesson36Cards = createCards(
  'l3s6_w12_l36',
  'Research Methodology & Final Dissertation Project (S6) — Qualitative Thematic Analysis: Coding & Trustworthiness [OFFICIAL | S6]',
  [
    'Thematic analysis is a foundational qualitative method for identifying, analyzing, and reporting recurring patterns or themes across a dataset.',
    'Virginia Braun and Victoria Clarke formulated the definitive six-phase framework for rigorous thematic analysis in qualitative research.',
    'Phase one involves familiarizing oneself with data through verbatim transcription, active reading, and noting initial intuitive impressions.',
    'Phase two generates initial codes—meaningful labels attached to segments of interview text representing interesting features.',
    'Codes are subsequently clustered into broader candidate themes, reviewed against the entire dataset, and defined with conceptual precision.',
    'Lincoln and Guba established criteria for qualitative trustworthiness: credibility, transferability, dependability, and confirmability.'
  ],
  'Examine Braun and Clarke\'s six-phase framework for thematic analysis in applied linguistics.',
  'In qualitative research methodology, Virginia Braun and Victoria Clarke provided the most widely cited operational framework for conducting thematic analysis. The methodology comprises six iterative phases: data familiarization through verbatim transcription, systematic generation of initial codes across the entire corpus, collating codes into potential overarching themes, reviewing candidate themes against individual text extracts and the overall dataset, defining and naming themes with conceptual precision, and finally producing the scholarly report with compelling extract exemplars. This transparent procedure shields qualitative research against accusations of arbitrary anecdotalism.',
  'Analyze Lincoln and Guba\'s criteria of qualitative trustworthiness (rigor) versus quantitative validity.',
  'Because qualitative research does not operate with statistical samples or experimental controls, traditional quantitative concepts of validity and reliability cannot apply directly. To establish scholarly rigor, Yvonna Lincoln and Egon Guba formulated four criteria of trustworthiness. Credibility (internal validity) is secured through prolonged engagement, member-checking (returning transcripts to participants for verification), and triangulation. Transferability (external validity) is enabled by providing thick descriptions of context. Dependability (reliability) requires clear inquiry audits, while Confirmability (objectivity) ensures findings emerge from participant voices through transparent researcher reflexivity.',
);

export const l3s6Lesson36: Lesson = {
  id: 'l3s6_w12_l36',
  name: 'الدرس 36 (S6 • الأسبوع 12 / الحصة 3): Research Methodology — التحليل الموضوعاتي النوعي: الترميز ومعايير الموثوقية Thematic Analysis',
  category: 'English Licence • L3 • S6',
  icon: '🏷️',
  description: 'Research Methodology & Final Dissertation Project (S6) — Qualitative Thematic Analysis: Coding & Trustworthiness [OFFICIAL | S6] • مراحل التحليل الموضوعاتي الست لـ Braun & Clarke، الترميز النوعي للمقابلات (Coding)، ومعايير الموثوقية لـ Lincoln & Guba (Credibility, Transferability).',
  academicModule: 'Methodology (S6) — Qualitative Thematic Analysis & Trustworthiness',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Methodology)',
  grammarNotes: 'التحليل النوعي: Braun & Clarke six phases, initial coding, thematic categorization, Lincoln & Guba trustworthiness criteria, member-checking.',
  practiceTip: 'HEAR: استمع لشرح خطوات الترميز النوعي لمقابلة بحثية. SAY: انطق معايير الموثوقية الأربعة (Credibility, Transferability, Dependability, Confirmability). WRITE: استخرج 3 رموز (Codes) ومحوراً موضوعاتياً من مقطع مقابلة حول صعوبات القراءة.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson36Cards,
  ...L3_S6_SCOPE
};

// Lesson 37: Reading & Writing Workshop — Formulating Policy Briefs, Executive Summaries & Conference Abstracts
export const l3s6Lesson37Cards = createCards(
  'l3s6_w13_l37',
  'Reading and Writing Workshop (S6) — Policy Briefs, Executive Summaries & Conference Abstracts [OFFICIAL | S6]',
  [
    'Scholarly communication encompasses diverse professional genres: peer-reviewed research papers, policy briefs, and conference abstracts.',
    'An executive summary provides a high-level distillation of an entire research report, enabling busy decision-makers to grasp core takeaways.',
    'A policy brief translates complex empirical research into actionable, evidence-based recommendations for educational policy stakeholders.',
    'A conference abstract is a competitive proposal submitted to academic committees to secure a presentation slot at an academic symposium.',
    'Strict word count constraints—typically between two hundred and three hundred words—demand rigorous editorial economy and precise syntax.',
    'Every word must contribute directly to establishing the problem, methodology, findings, and the academic significance of the paper.'
  ],
  'Examine the communicative function and rhetorical moves of writing competitive conference abstracts.',
  'Submitting a successful conference abstract is an indispensable milestone for graduate researchers seeking to disseminate their research at national and international colloquia. Because scientific review committees evaluate hundreds of anonymous submissions, the abstract must capture attention instantly. Following John Swales\'s rhetorical moves, the abstract opens with an engaging research context, states the targeted problem, describes the empirical methodology and sample, summarizes the key statistical or qualitative findings, and highlights the original pedagogical contribution of the presentation within strict word counts.',
  'Analyze the structural composition and persuasive advocacy of an educational policy brief.',
  'Unlike traditional academic monographs written for fellow academic specialists, policy briefs are targeted at ministry officials, curriculum developers, and school inspectors. Consequently, academic jargon must be translated into clear, persuasive prose. A standard policy brief comprises an executive summary, a compelling statement of the educational issue (such as declining English writing proficiency), a critique of current policy shortcomings, a summary of empirical evidence, and concrete, budgeted policy recommendations. This demonstrates how academic inquiry achieves real-world socio-educational impact.',
);

export const l3s6Lesson37: Lesson = {
  id: 'l3s6_w13_l37',
  name: 'الدرس 37 (S6 • الأسبوع 13 / الحصة 1): Reading & Writing — صياغة ملخصات المؤتمرات وأوراق السياسات Abstracts & Policy Briefs',
  category: 'English Licence • L3 • S6',
  icon: '📄',
  description: 'Reading and Writing Workshop (S6) — Policy Briefs, Executive Summaries & Conference Abstracts [OFFICIAL | S6] • كتابة الملخصات المحكمة للملتقيات العلمية (Conference Abstracts)، صياغة أوراق السياسات التعليمية (Policy Briefs)، وتلخيص الأبحاث الأكاديمية لصناع القرار.',
  academicModule: 'Workshop (S6) — Abstracts, Summaries & Policy Briefs',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Workshop)',
  grammarNotes: 'الكتابة التخصصية: conference abstract moves, executive summary concision, policy brief advocacy, jargon-free translation of empirical data.',
  practiceTip: 'HEAR: استمع لقراءة ملخص مؤتمر دولي مقبول للتقديم الشفوي. SAY: انطق مصطلحات Executive Summary و Policy Brief. WRITE: اكتب ملخص مؤتمر من 250 كلمة لمشروع بحثك الليسانس.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson37Cards,
  ...L3_S6_SCOPE
};

// Lesson 38: Oral Communication — Non-Verbal Rhetoric, Voice Modulation & Podium Presence
export const l3s6Lesson38Cards = createCards(
  'l3s6_w13_l38',
  'Oral Communication Practices (S6) — Non-Verbal Rhetoric, Voice Modulation & Podium Presence [OFFICIAL | S6]',
  [
    'Public speaking effectiveness depends on the synergistic alignment between verbal content, vocal acoustics, and non-verbal body language.',
    'Vocal modulation encompasses deliberate control over vocal pitch, speaking pace, volume, and the strategic deployment of silence.',
    'Strategic pauses punctuate critical points, grant listeners time to absorb complex ideas, and eliminate nervous filler words (um, ah).',
    'Eye contact establishes communicative rapport with the jury, projecting intellectual honesty, composure, and authoritative command.',
    'Open, purposeful hand gestures reinforce verbal concepts, whereas closed body language (crossed arms, fidgeting) signals insecurity.',
    'Grounding one\'s posture—standing tall with balanced weight distribution—projects physical presence and steady academic authority.'
  ],
  'Examine the acoustic dimensions of voice modulation and the rhetorical power of strategic pausing.',
  'In oral academic delivery, monotone vocalization quickly induces cognitive fatigue in jury members. Proficient public speakers utilize dynamic voice modulation to maintain listener engagement. By lowering vocal pitch slightly at the end of statements, speakers convey finality and confidence; by varying volume, they draw attention to critical findings. The strategic pause represents one of the most underutilized rhetorical tools in student presentations. Inserting a deliberate two-second pause before announcing a major result primes the jury\'s curiosity, while pausing after a claim allows the audience to digest its intellectual weight.',
  'Analyze non-verbal kinesics, eye contact distribution, and podium presence during formal defenses.',
  'Kinesics—the study of body motion communication—plays a profound role in how oral presentations are evaluated. During a dissertation defense or conference keynote, the speaker\'s physical presence communicates competence before words are spoken. Establishing distributed eye contact across the entire jury prevents isolating individual committee members. Open hand gestures that illustrate concepts (such as moving hands apart to indicate divergence) reinforce verbal arguments. Maintaining an upright, balanced posture projects confidence, ensuring that vocal resonance flows naturally without physical tension.',
);

export const l3s6Lesson38: Lesson = {
  id: 'l3s6_w13_l38',
  name: 'الدرس 38 (S6 • الأسبوع 13 / الحصة 2): Oral Communication — البلاغة غير اللفظية، التنغيم الصوتي والحضور على المنصة Podium Presence',
  category: 'English Licence • L3 • S6',
  icon: '🎙️',
  description: 'Oral Communication Practices (S6) — Non-Verbal Rhetoric, Voice Modulation & Podium Presence [OFFICIAL | S6] • التناغم بين الصوت والجسد، التنغيم الصوتي والوقفات البلاغية (Strategic Pauses)، لغة الجسد (Kinesics)، وتوزيع التواصل البصري على أعضاء اللجنة.',
  academicModule: 'Oral Communication (S6) — Non-Verbal Rhetoric & Podium Presence',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Oral Communication)',
  grammarNotes: 'التواصل الشفوي: voice modulation acoustics, strategic rhetorical pauses, kinesics, open gesture alignment, distributed eye contact.',
  practiceTip: 'HEAR: استمع لخطيب أكاديمي يوظف الوقفات الاستراتيجية ببراعة. SAY: تدرب على إلقاء شريحة افتتاحية بتنويع النبر والسرعة. WRITE: حدد 3 مواضع للوقفات البلاغية في نص عرضك الشفوي.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson38Cards,
  ...L3_S6_SCOPE
};

// Lesson 39: Translation — Subtitling, Audiovisual Translation & Cultural Transposition
export const l3s6Lesson39Cards = createCards(
  'l3s6_w13_l39',
  'Translation / National Language 2 (S6) — Subtitling, Audiovisual Translation & Cultural Transposition [OFFICIAL | S6]',
  [
    'Audiovisual translation (AVT) is a dynamic, rapidly expanding translation modality combining verbal dialogue with acoustic and visual codes.',
    'The two primary modes of audiovisual translation are subtitling (visual on-screen text) and dubbing (re-voicing with lip synchronization).',
    'Subtitling operates under severe spatial and temporal constraints: typically two lines maximum with thirty-five to forty characters per line.',
    'The six-second rule dictates that a standard two-line subtitle should remain visible on-screen for six seconds to allow comfortable reading.',
    'Text condensation and linguistic trimming are essential to fit rapid spoken dialogue into readable on-screen subtitles without semantic loss.',
    'Cultural transposition resolves humor, wordplay, and culturally specific references that lack direct visual or linguistic equivalents.'
  ],
  'Examine the spatial, temporal, and semiotic constraints governing professional audiovisual subtitling.',
  'Audiovisual translation represents a constrained translation genre where the translator must simultaneously navigate multiple semiotic channels: auditory verbal (speech), auditory non-verbal (music and sound effects), visual non-verbal (cinematography and facial expressions), and visual verbal (on-screen text). In subtitling, spatial constraints restrict subtitles to a maximum of two lines centered at the bottom of the screen, with strict character limits (typically thirty-five to forty characters per line depending on font and language). Temporally, the reading speed of viewers requires condensing rapid conversational speech into readable text while synchronizing subtitle appearance exactly with dialogue onset and camera shot cuts.',
  'Analyze strategies for translating cultural humor, idioms, and dialectal slang in multimedia subtitles.',
  'Humor and colloquial idioms in cinematic dialogue represent some of the most intricate hurdles in audiovisual translation. When translating an English comedy into Arabic subtitles, literal word-for-word translation inevitably falls flat because humor depends on shared cultural schemata, phonological puns, or culture-bound references. Subtitlers must deploy cultural adaptation, substitution, or pragmatic compensation. If an English joke references a localized celebrity unknown to Arab audiences, the subtitler substitutes a functional cultural counterpart or reframes the joke around universal humor, preserving entertainment value within character limits.',
);

export const l3s6Lesson39: Lesson = {
  id: 'l3s6_w13_l39',
  name: 'الدرس 39 (S6 • الأسبوع 13 / الحصة 3): Translation — الترجمة السمعية البصرية ودبلجة وترجمة الشاشة Subtitling & Audiovisual Translation',
  category: 'English Licence • L3 • S6',
  icon: '🎬',
  description: 'Translation / National Language 2 (S6) — Subtitling, Audiovisual Translation & Cultural Transposition [OFFICIAL | S6] • الترجمة السمعية البصرية (AVT)، قيود الترجمة النصية للشاشة (قاعدة الـ 6 ثوانٍ، 35-40 حرفاً للسطر)، استراتيجيات تكثيف النص وترجمة النكات والفكاهة الثقافية.',
  academicModule: 'Translation (S6) — Audiovisual Translation & Subtitling',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Translation)',
  grammarNotes: 'الترجمة السمعية البصرية: AVT semiotic channels, subtitling constraints, six-second rule, character per line limits, condensation, cultural humor.',
  practiceTip: 'HEAR: استمع لمقارنة بين حوار سينمائي وترجمته على الشاشة. SAY: انطق مصطلحات Subtitling و Dubbing بوضوح. WRITE: قصر جملة حوارية إنجليزية سريعة إلى سطرين عربيين مطابقين لحدود الشاشة.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson39Cards,
  ...L3_S6_SCOPE
};

// Lesson 40: Projet Professionnel — Establishing Private Language Schools & Translation Agencies
export const l3s6Lesson40Cards = createCards(
  'l3s6_w14_l40',
  'Projet Professionnel & Entrepreneuriat (S6) — Establishing Private Language Schools & Translation Agencies [OFFICIAL | S6]',
  [
    'English graduates possess core linguistic capital suited for establishing private education institutions and certified translation practices.',
    'Under Algerian commercial law, launching a private language training school requires accreditation from the Ministry of Vocational Training.',
    'Sworn translator certification in Algeria requires passing the official Ministry of Justice competitive examination and fulfilling residency rules.',
    'Designing a comprehensive marketing plan involves identifying target student segments: BAC candidates, university scholars, and corporate cohorts.',
    'Digital infrastructure—including Learning Management Systems (LMS), interactive whiteboards, and digital placement tests—enhances competitiveness.',
    'Quality management involves continuous teacher pedagogical evaluation, student satisfaction surveys, and recognized benchmark certifications.'
  ],
  'Examine the regulatory, administrative, and curricular requirements for establishing a private language school in Algeria.',
  'Creating a private language training center represents an entrepreneurially rewarding avenue for ambitious English Licence and Master\'s graduates in Algeria. The establishment process requires securing regulatory licensing from the Ministry of Vocational Training and Professional Education (MFEP) in accordance with the national cahier des charges. Beyond legal compliance, the entrepreneurial team must architect a distinctive curricular identity: selecting accredited textbook series, defining placement testing protocols (aligned with CEFR levels), and establishing transparent fee schedules. Investing in modern digital infrastructure—such as online scheduling and interactive smart boards—positions the school as a premier local learning institution.',
  'Analyze the professional status and statutory duties of the sworn translator (Traducteur Assermenté) under Algerian law.',
  'In the Algerian judicial and administrative landscape, the sworn translator and interpreter (Traducteur-Interprète Assermenté) holds a protected, highly prestigious statutory status regulated under Executive Decree 95-438. To obtain official certification, candidates must hold a recognized university translation degree and successfully pass the competitive examination administered by the Ministry of Justice. Sworn translators bear criminal and civil liability for the accuracy of official documents translated—including court verdicts, commercial contracts, and vital statistics records. Adhering to professional ethics, confidentiality, and exact terminological fidelity forms the cornerstone of sworn practice.',
);

export const l3s6Lesson40: Lesson = {
  id: 'l3s6_w14_l40',
  name: 'الدرس 40 (S6 • الأسبوع 14 / الحصة 1): Projet Professionnel — تأسيس مدارس اللغات ومكاتب الترجمة المعتمدة Language Schools & Sworn Translation',
  category: 'English Licence • L3 • S6',
  icon: '🏢',
  description: 'Projet Professionnel & Entrepreneuriat (S6) — Establishing Private Language Schools & Translation Agencies [OFFICIAL | S6] • الإجراءات الإدارية والقانونية لفتح مدرسة لغات خاصة بالجزائر (دفتر شروط MFEP)، شروط مسابقة المترجم الرسمي المحلف (وزارة العدل)، وإدارة الجودة والتسويق.',
  academicModule: 'Projet Professionnel (S6) — Language Schools & Legal Practice',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Projet Professionnel)',
  grammarNotes: 'ريادة الأعمال القانونية: MFEP cahier des charges, CEFR placement testing, Traducteur Assermenté decree 95-438, legal liability, quality management.',
  practiceTip: 'HEAR: استمع لشرح مسار اعتماد مترجم محلف لدى وزارة العدل. SAY: انطق مصطلح Sworn Translator & Interpreter. WRITE: اكتب خطة تسويقية مبسطة من 5 نقاط لإطلاق مدرسة لغات صيفية.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson40Cards,
  ...L3_S6_SCOPE
};

// Lesson 41: Civilisation — Post-Cold War Geopolitics: Fall of the Berlin Wall, Hegemony & Post-9/11
export const l3s6Lesson41Cards = createCards(
  'l3s6_w14_l41',
  'Civilisation (S6) — Post-Cold War Geopolitics: Fall of the Berlin Wall, Hegemony & Post-9/11 [OFFICIAL | S6]',
  [
    'The fall of the Berlin Wall in November 1989 and the dissolution of the Soviet Union in 1991 marked the historic conclusion of the Cold War.',
    'Francis Fukuyama proclaimed "The End of History", theorizing the universal triumph of Western liberal democracy as the final form of government.',
    'The 1990s witnessed the United States emerge as an uncontested global hyperpower, leading international coalitions in the 1991 Gulf War.',
    'The terrorist attacks of September 11, 2001, fundamentally restructured American foreign and domestic policy under the Global War on Terror.',
    'The Bush Doctrine articulated controversial foreign policy doctrines: unilateral preemptive military strikes and democratic transformation.',
    'The invasions of Afghanistan (2001) and Iraq (2003) strained traditional transatlantic alliances and reshaped Middle Eastern geopolitics.'
  ],
  'Examine the collapse of the Soviet Union, Francis Fukuyama\'s "End of History", and the unipolar moment.',
  'The peaceful demolition of the Berlin Wall in 1989 and the subsequent formal dissolution of the Soviet Union in December 1991 shattered the bipolar international order that had governed international affairs for nearly half a century. Political scientist Francis Fukuyama published his celebrated thesis "The End of History and the Last Man," asserting that the ideological evolution of humanity had reached its endpoint in the universalization of Western liberal democracy and market capitalism. During the ensuing 1990s—often labeled the unipolar moment—the United States exercised unprecedented geopolitical, economic, and cultural dominance, championing globalization through international institutions like the WTO.',
  'Analyze the profound geopolitical transformations sparked by September 11 and the Bush Doctrine.',
  'The catastrophic attacks on the World Trade Center and the Pentagon on September 11, 2001, violently disproved notions of peaceful historical culmination. In response, President George W. Bush formulated the Bush Doctrine, declaring that the United States would make no distinction between terrorists and the nations that harbor them. Moving away from traditional Cold War deterrence and containment, the doctrine championed preemptive warfare—launching military strikes against emerging threats before they materialize. The subsequent controversial 2003 invasion of Iraq alienated key NATO allies like France and Germany, destabilized regional balances, and triggered prolonged global debates over international law.',
);

export const l3s6Lesson41: Lesson = {
  id: 'l3s6_w14_l41',
  name: 'الدرس 41 (S6 • الأسبوع 14 / الحصة 2): Civilisation — جيوسياسة ما بعد الحرب الباردة: سقوط جدار برلين وأحداث 11 سبتمبر Post-Cold War World',
  category: 'English Licence • L3 • S6',
  icon: '🌐',
  description: 'Civilisation (S6) — Post-Cold War Geopolitics: Fall of the Berlin Wall, Hegemony & Post-9/11 [OFFICIAL | S6] • سقوط جدار برلين 1989 وتفكك الاتحاد السوفياتي، أطروحة فوكوياما "نهاية التاريخ"، القطبية الأحادية الأمريكية، أحداث 11 سبتمبر 2001، وعقيدة بوش للحرب الاستباقية.',
  academicModule: 'Civilisation (S6) — Post-Cold War Geopolitics & Foreign Policy',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Civilisation)',
  grammarNotes: 'الحضارة المعاصرة: fall of Berlin Wall, Fukuyama End of History, unipolar hyperpower, September 11 attacks, Bush Doctrine preemptive strike.',
  practiceTip: 'HEAR: استمع لتحليل أطروحة فوكوياما ونقدها المعاصر. SAY: انطق مصطلحات Preemptive Warfare و Unipolarity بطلاقة. WRITE: قارن بين سياسة الاحتواء أثناء الحرب الباردة والعقيدة الاستباقية بعد 11 سبتمبر.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson41Cards,
  ...L3_S6_SCOPE
};

// Lesson 42: Didactics — Error Analysis, Interlanguage Fossilization & Remedial Teaching Strategies
export const l3s6Lesson42Cards = createCards(
  'l3s6_w14_l42',
  'Didactics & TEFL (S6) — Error Analysis, Interlanguage Fossilization & Remedial Strategies [OFFICIAL | S6]',
  [
    'Error Analysis, pioneered by S.P. Corder, shifted pedagogical perspective from viewing errors as sins to treating them as evidence of learning.',
    'Corder established a crucial distinction between errors (systematic gaps in learner competence) and mistakes (random performance slips).',
    'Errors are classified into interlingual errors (negative transfer or interference from native language) and intralingual developmental errors.',
    'Intralingual errors include overgeneralization (applying -ed to irregular verbs), ignorance of rule restrictions, and incomplete rule application.',
    'Fossilization describes the persistent stabilization of non-target linguistic structures that resist eradication despite pedagogical correction.',
    'Remedial teaching deploys consciousness-raising tasks, input flooding, and targeted communicative drills to destabilize fossilized habits.'
  ],
  'Examine S.P. Corder\'s seminal contributions to Error Analysis and the taxonomy of learner errors.',
  'In his landmark 1967 essay "The Significance of Learners\' Errors," S.P. Corder revolutionized second language acquisition and didactics. Prior behaviorist pedagogy viewed errors as dangerous pedagogical failures that must be instantly stamped out through repetitive drill. Corder argued that errors are vital windows into the learner\'s internal syllabus and active hypothesis-testing. He established a fundamental diagnostic distinction between mistakes—occasional performance slips in speech caused by fatigue or carelessness that the learner can self-correct—and errors—systematic manifestations of the learner\'s current interlanguage competence that the learner cannot correct independently.',
  'Analyze the mechanisms of interlingual interference and intralingual overgeneralization in EFL classrooms.',
  'To formulate effective pedagogical remedies, teachers must conduct systematic error analysis identifying underlying psycholinguistic causes. Interlingual errors result from native language interference (for example, Algerian learners omitting the copula "is" or creating literal Arabic calques like "open the light"). Intralingual errors, by contrast, occur universally as learners navigate the target language system independently of their native tongue. Overgeneralization (producing "she goed" or "womans") demonstrates that the learner has mastered the regular morphological rule but has not yet internalized lexical exceptions. Targeted remedial instruction utilizes noticing the gap techniques to guide students toward target forms.',
);

export const l3s6Lesson42: Lesson = {
  id: 'l3s6_w14_l42',
  name: 'الدرس 42 (S6 • الأسبوع 14 / الحصة 3): Didactics — تحليل الأخطاء (Error Analysis)، التحجر اللغوي واستراتيجيات المعالجة Remedial Teaching',
  category: 'English Licence • L3 • S6',
  icon: '🛠️',
  description: 'Didactics & TEFL (S6) — Error Analysis, Interlanguage Fossilization & Remedial Strategies [OFFICIAL | S6] • نظرية كوردير لتحليل الأخطاء (Corder)، التمييز بين الخطأ والزلة (Errors vs Mistakes)، الأخطاء اللغوية الداخلية والخارجية (Interlingual vs Intralingual)، واستراتيجيات المعالجة البيداغوجية.',
  academicModule: 'Didactics (S6) — Error Analysis & Remedial Didactics',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Didactics)',
  grammarNotes: 'ديداكتيك الإنجليزية: Corder error analysis, errors vs mistakes, interlingual transfer vs intralingual overgeneralization, remedial noticing tasks.',
  practiceTip: 'HEAR: استمع لشرح الفارق الدقيق بين Error و Mistake. SAY: انطق مصطلحات Interlingual و Intralingual Errors بوضوح. WRITE: صنف 4 أخطاء شائعة لتلاميذ الثانوي إلى أخطاء تداخل لغوي أو تعميم مفرط.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson42Cards,
  ...L3_S6_SCOPE
};

// Lesson 43: ESP — Developing In-House Teaching Materials & Digital Courseware for Algerian Universities
export const l3s6Lesson43Cards = createCards(
  'l3s6_w15_l43',
  'English for Specific Purposes (S6) — Developing In-House Materials & Digital Courseware [OFFICIAL | S6]',
  [
    'Developing in-house instructional materials is a hallmark of autonomous ESP teaching when commercial textbooks fail to address local needs.',
    'Materials design in Algerian universities must align with specialized faculty profiles: medicine, hydrocarbons, civil engineering, and economics.',
    'Authentic materials selection requires vetting domain texts for linguistic accessibility, conceptual relevance, and cognitive engagement.',
    'Scaffolding domain-specific discourse involves designing pre-reading glossaries, graphic organizers, and structured communicative tasks.',
    'Digital courseware integration—utilizing Moodle platforms, interactive quizzes, and podcasts—enhances hybrid learning flexibility.',
    'Formative materials evaluation entails gathering student feedback and conducting post-use reviews to iterate and refine course units.'
  ],
  'Examine the pedagogical rationale and criteria for designing in-house ESP materials in Algerian universities.',
  'In Algerian higher education institutions, faculties of science, medicine, and engineering routinely require tailored ESP instruction to support students reading international research journals and attending specialized conferences. Commercial international textbooks often fail to match the specific curriculum pacing, local cultural context, or specialized vocabulary of Algerian undergraduate cohorts. Consequently, ESP instructors must develop in-house instructional materials. Following Tomlinson\'s principles of materials development, practitioners ensure that texts achieve communicative impact, stimulate intellectual curiosity, provide authentic disciplinary models, and scaffold learner production from controlled exercises to autonomous task performance.',
  'Analyze the integration of digital Moodle platforms and open educational resources (OER) in university ESP.',
  'The digital modernization of Algerian universities has positioned Learning Management Systems—specifically open-source Moodle platforms—as essential vehicles for blended ESP delivery. Rather than relying on photocopied paper handouts, instructors build digital courseware integrating authentic multimedia: recorded scientific webinars, interactive terminology glossaries, automated diagnostic quizzes with instant feedback, and collaborative discussion forums. Incorporating Creative Commons Open Educational Resources (OER) allows instructors to curate high-quality laboratory manuals and scholarly articles, creating dynamic, accessible repositories tailored to specific faculties.',
);

export const l3s6Lesson43: Lesson = {
  id: 'l3s6_w15_l43',
  name: 'الدرس 43 (S6 • الأسبوع 15 / الحصة 1): ESP — تصميم المواد التعليمية والمقررات الرقمية بالجامعات الجزائرية In-House Materials & Moodle',
  category: 'English Licence • L3 • S6',
  icon: '💻',
  description: 'English for Specific Purposes (S6) — Developing In-House Materials & Digital Courseware [OFFICIAL | S6] • تصميم المواد التعليمية المتخصصة (Tomlinson)، تكييف النصوص العلمية لكليات الطب والهندسة بالجزائر، منصات التعليم الرقمي (Moodle)، والمصادر التعليمية المفتوحة (OER).',
  academicModule: 'ESP (S6) — In-House Materials & Digital Courseware',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 ESP)',
  grammarNotes: 'تصميم مواد ESP: Tomlinson materials development, authentic text scaffolding, Moodle digital courseware, OER curation, post-use evaluation.',
  practiceTip: 'HEAR: استمع لشرح معايير توملينسون لتصميم المواد التعليمية. SAY: انطق مصطلح Open Educational Resources بطلاقة. WRITE: صمم نشاطاً تفاعلياً مبنياً على نص علمي أصيل موجه لطلبة المحروقات.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson43Cards,
  ...L3_S6_SCOPE
};

// Lesson 44: Literature — Dystopian Fiction: George Orwell's Nineteen Eighty-Four & Totalitarian Surveillance
export const l3s6Lesson44Cards = createCards(
  'l3s6_w15_l44',
  'Literature: 20th Century & Contemporary (S6) — Dystopian Fiction: George Orwell\'s Nineteen Eighty-Four [OFFICIAL | S6]',
  [
    'Dystopian literature projects terrifying nightmare societies to warn contemporary readers against authoritarian political trajectories.',
    'George Orwell\'s 1949 masterpiece Nineteen Eighty-Four depicts a totalitarian superstate, Oceania, ruled by the omnipresent Party and Big Brother.',
    'Newspeak is the totalitarian language engineered to eliminate political dissidence by systematically diminishing the range of thought.',
    'Doublethink is the cognitive ability to hold two contradictory beliefs in one\'s mind simultaneously, and accept both of them.',
    'The Telescreen and the Thought Police enforce absolute surveillance, annihilating the concepts of private space and psychological privacy.',
    'Winston Smith\'s tragic psychological destruction in Room 101 demonstrates the horrifying capacity of totalitarian regimes to crush the human spirit.'
  ],
  'Examine George Orwell\'s critique of totalitarianism and the psychological machinery of Nineteen Eighty-Four.',
  'Written in the shadow of World War II against the dual totalitarian horrors of Stalinism and Fascism, George Orwell\'s Nineteen Eighty-Four stands as literature\'s most enduring warning against state tyranny. Oceania is governed by the mysterious Party through psychological terror and continuous surveillance. Big Brother is watching you is emblazoned on every wall, while Telescreens record every movement and vocal inflection. Winston Smith\'s illicit rebellion begins through the private act of keeping a personal diary, representing an assertion of individual memory and historical truth against the Party\'s ceaseless falsification of the past.',
  'Analyze the linguistic theory of Newspeak and the weaponization of language to control thought.',
  'Orwell recognized that language is the indispensable vehicle of conceptual thought, freedom, and democratic resistance. In Nineteen Eighty-Four, the Party devises Newspeak to replace Oldspeak (Standard English). Syme, the Newspeak philologist, explains: "Don\'t you see that the whole aim of Newspeak is to narrow the range of thought? In the end we shall make thoughtcrime literally impossible, because there will be no words in which to express it." By destroying nuances, synonyms, and words expressing freedom, the state aims to eliminate subversive consciousness. Orwell\'s linguistic nightmare remains a timeless critique of ideological propaganda and political censorship.',
);

export const l3s6Lesson44: Lesson = {
  id: 'l3s6_w15_l44',
  name: 'الدرس 44 (S6 • الأسبوع 15 / الحصة 2): Literature — الأدب الديستوبي وجورج أورويل: رواية 1984 والشمولية ورقابة الفكر George Orwell',
  category: 'English Licence • L3 • S6',
  icon: '👁️',
  description: 'Literature: 20th Century & Contemporary (S6) — Dystopian Fiction: George Orwell\'s Nineteen Eighty-Four [OFFICIAL | S6] • أدب المدينة الفاسدة (Dystopia)، رواية 1984 لجورج أورويل، لغة الأخ الأكبر (Newspeak)، التفكير المزدوج (Doublethink)، وأجهزة المراقبة وشرطة الفكر.',
  academicModule: 'Literature (S6) — Dystopian Literature & George Orwell',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Literature)',
  grammarNotes: 'الأدب الديستوبي: Orwellian dystopia, Newspeak linguistic reduction, Doublethink cognition, Big Brother totalitarian surveillance, Room 101.',
  practiceTip: 'HEAR: استمع لشرح أورويل لأهداف لغة Newspeak في تقليص التفكير. SAY: انطق مصطلحات Doublethink و Thoughtcrime بتنغيم قوي. WRITE: حلل كيف تمثل لغة Newspeak أداة للتحكم في الوعي البشري.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson44Cards,
  ...L3_S6_SCOPE
};

// Lesson 45: Research Methodology — Dissertation Defense, Plagiarism Detection (Turnitin) & Research Ethics
export const l3s6Lesson45Cards = createCards(
  'l3s6_w15_l45',
  'Research Methodology & Final Dissertation Project (S6) — Dissertation Defense, Plagiarism & Research Ethics [OFFICIAL | S6]',
  [
    'The formal submission and defense of the undergraduate dissertation represents the culminating academic milestone of the English Licence.',
    'Academic integrity demands rigorous adherence to scientific ethics: voluntary informed consent, participant anonymity, and data accuracy.',
    'Plagiarism constitutes severe academic misconduct, encompassing verbatim copying without quotation, paraphrasing without citation, and self-plagiarism.',
    'Anti-plagiarism software platforms like Turnitin and Urkund generate similarity reports, calculating percentage overlap against global academic databases.',
    'Algerian ministerial regulations enforce strict similarity thresholds, requiring students to revise or face formal disciplinary committees if breached.',
    'Mastering proper citation mechanics (APA 7th edition), transparent attribution, and scholarly reflexivity ensures a triumphant graduation defense.'
  ],
  'Examine plagiarism prevention, similarity indexing, and Turnitin protocols in university dissertations.',
  'In higher education institutions, academic integrity is the bedrock upon which scientific credibility rests. Plagiarism—whether intentional copy-pasting, disguised patchwriting, or unacknowledged paraphrasing of intellectual property—violates scholarly ethics. Modern universities deploy advanced anti-plagiarism platforms such as Turnitin to scan student dissertations against billions of web pages, commercial journals, and global student archives. A similarity index is generated, highlighting matching strings. Crucially, supervisors analyze this index qualitatively to distinguish between properly cited quotes and illicit plagiarism, enforcing zero tolerance for academic dishonesty.',
  'Analyze research ethics protocols and the concluding ceremony of the undergraduate graduation defense.',
  'The completion of an undergraduate English Licence culminates in the final dissertation defense (soutenance de licence). Throughout the inquiry, researchers must uphold core ethical mandates: securing voluntary informed consent from all human participants, guaranteeing confidentiality and anonymity through pseudonyms, storing data securely, and reporting negative results truthfully without fabrication. When the defense committee confers the final degree grade and academic honors, it recognizes not only linguistic fluency, but the candidate\'s demonstrated competence as an ethical, independent, and critical scholarly researcher.',
);

export const l3s6Lesson45: Lesson = {
  id: 'l3s6_w15_l45',
  name: 'الدرس 45 (S6 • الأسبوع 15 / الحصة 3): Research Methodology — مناقشة التخرج، كشف الانتحال (Turnitin) وأخلاقيات البحث Graduation Defense',
  category: 'English Licence • L3 • S6',
  icon: '🎓',
  description: 'Research Methodology & Final Dissertation Project (S6) — Dissertation Defense, Plagiarism & Research Ethics [OFFICIAL | S6] • بروتوكول مناقشة التخرج النهائية، فحص الانتحال الأكاديمي عبر برمجيات Turnitin و Urkund، نسب التشابه المسموحة وزارياً، وأخلاقيات النزاهة العلمية.',
  academicModule: 'Methodology (S6) — Final Dissertation Defense & Ethics',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Methodology)',
  grammarNotes: 'أخلاقيات البحث العلمي: Turnitin similarity index, plagiarism avoidance, APA 7th attribution, informed consent, degree conferral.',
  practiceTip: 'HEAR: استمع لتوجيهات المشرف الأكاديمي حول تقرير فحص Turnitin. SAY: انطق مصطلحات Academic Integrity و Similarity Index بطلاقة. WRITE: وثق 3 مراجع متنوعة مع صياغة فقرة شكر رصينة للجنة المناقشة.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson45Cards,
  ...L3_S6_SCOPE
};
