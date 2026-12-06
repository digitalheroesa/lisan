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
 * L3 — SEMESTER 6 — LESSONS PART 2 (Lessons 16 to 30)
 * Official Source: Centre universitaire d'Aflou / Canevas National LMD (Langue anglaise, S6)
 * =========================================================================
 */

// Lesson 16: Research Methodology — Sampling Strategies, Piloting & Methodological Triangulation
export const l3s6Lesson16Cards = createCards(
  'l3s6_w6_l16',
  'Research Methodology & Final Dissertation Project (S6) — Sampling Strategies, Piloting & Methodological Triangulation [OFFICIAL | S6]',
  [
    'Sampling is the procedural selection of a representative subset of individuals from a broader target population to infer research conclusions.',
    'Probability sampling methods include simple random, stratified, and cluster sampling, guaranteeing every subject an equal selection probability.',
    'Non-probability sampling includes convenience, purposive, and snowball sampling, frequently utilized in applied linguistics and qualitative case studies.',
    'A pilot study is a small-scale trial run designed to test the feasibility, clarity, and psychometric reliability of data collection instruments.',
    'Methodological triangulation integrates multiple empirical methods, such as questionnaires, semi-structured interviews, and classroom observations.',
    'Triangulation neutralizes the inherent vulnerabilities of individual research techniques, significantly enhancing internal and construct validity.'
  ],
  'Examine the rationale and procedures of sampling strategies in educational linguistics research.',
  'In university research methodology, the validity of scientific generalizations hinges upon sound sampling architecture. When investigating foreign language learning phenomena—such as the impact of anxiety on oral fluency—researchers must define their target population with precision. While quantitative purists advocate probability sampling to eliminate selection bias and allow inferential statistical projection, practical institutional realities often require non-probability designs. In undergraduate dissertations, purposive sampling is widely employed to select participants who possess rich experiential insights into the phenomenon under investigation, while convenience sampling draws upon accessible classrooms.',
  'Analyze the function of pilot studies and methodological triangulation in eliminating research bias.',
  'Conducting a pilot study is an indispensable safeguard prior to full-scale empirical data collection. By administering a preliminary draft of a survey or interview protocol to a small cohort of non-sample peers, the researcher uncovers ambiguous questions, cultural sensitivities, and technical formatting flaws. Furthermore, methodological triangulation serves as a cornerstone of rigorous research design. Norman Denzin categorized triangulation into four types: data source, investigator, theoretical, and methodological triangulation. Combining quantitative statistical surveys with in-depth qualitative interview testimonies ensures comprehensive, mutually corroborating findings.',
);

export const l3s6Lesson16: Lesson = {
  id: 'l3s6_w6_l16',
  name: 'الدرس 16 (S6 • الأسبوع 6 / الحصة 1): Research Methodology — استراتيجيات العينات، الدراسة الاستطلاعية والتثليث Sampling & Triangulation',
  category: 'English Licence • L3 • S6',
  icon: '🔍',
  description: 'Research Methodology & Final Dissertation Project (S6) — Sampling Strategies, Piloting & Methodological Triangulation [OFFICIAL | S6] • العينات الاحتمالية والقصدية (Probability vs Purposive sampling)، أهمية الدراسة الاستطلاعية (Pilot study)، وأنواع التثليث المنهجي لدينزن (Triangulation).',
  academicModule: 'Methodology (S6) — Sampling, Piloting & Triangulation',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Methodology)',
  grammarNotes: 'منهجية البحث: sampling techniques, purposive sampling, pilot testing, Denzin fourfold triangulation, construct validity.',
  practiceTip: 'HEAR: استمع لشرح أهمية التجربة الاستطلاعية (Piloting). SAY: انطق مصطلحات Triangulation و Purposive Sampling بدقة. WRITE: حدد استراتيجية المعاينة والتثليث لدراسة صفية في تعليمية الإنجليزية.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson16Cards,
  ...L3_S6_SCOPE
};

// Lesson 17: Reading & Writing Workshop — Crafting the Discussion Chapter: Interpreting Results
export const l3s6Lesson17Cards = createCards(
  'l3s6_w6_l17',
  'Reading and Writing Workshop (S6) — Crafting the Discussion Chapter: Interpreting Results & Theoretical Alignment [OFFICIAL | S6]',
  [
    'The Discussion chapter represents the intellectual climax of a dissertation, where researchers interpret empirical results in light of the literature.',
    'Unlike the Results chapter which describes what was found, the Discussion chapter explains why findings occurred and what they mean.',
    'Researchers must systematically link each empirical finding back to their original research questions, hypotheses, and theoretical frameworks.',
    'Academic writers highlight areas where their findings corroborate, contradict, or extend prior published empirical literature.',
    'Conceding research limitations—such as modest sample sizes or subjective self-reporting—is a demonstration of academic integrity.',
    'The chapter culminates in articulating concrete pedagogical implications, practical recommendations, and avenues for future inquiry.'
  ],
  'Examine the structural moves and rhetorical conventions of the academic Discussion chapter.',
  'Writing the Discussion chapter requires transitioning from descriptive reporting to advanced critical synthesis and scholarly argumentation. John Swales identified several essential rhetorical moves governing effective discussion writing. The author opens by summarizing key empirical discoveries, directly answering the primary research questions. Next, the researcher contextualizes each result within established theoretical frameworks, citing previous scholars to demonstrate whether current findings corroborate or challenge prevailing literature. When unexpected findings emerge, the researcher offers thoughtful explanations based on contextual factors, showing deep academic maturity.',
  'Analyze the strategic role of hedging and expressing epistemic stance in academic discussion prose.',
  'In scholarly prose, researchers rarely make dogmatic, absolute assertions. Instead, they deploy nuanced hedging devices—epistemic modals, lexical verbs, and probability adverbs—to temper claims and match the strength of evidence. Rather than asserting "These findings prove that communicative tasks cause fluency improvements," seasoned academic writers state: "The data strongly suggest that structured communicative tasks may facilitate significant oral fluency gains, consistent with Krashen\'s input hypothesis." Hedging protects the scholar against intellectual overreach while inviting ongoing academic dialogue.',
);

export const l3s6Lesson17: Lesson = {
  id: 'l3s6_w6_l17',
  name: 'الدرس 17 (S6 • الأسبوع 6 / الحصة 2): Reading & Writing — كتابة فصل المناقشة وتفسير النتائج Discussion Chapter Writing',
  category: 'English Licence • L3 • S6',
  icon: '✍️',
  description: 'Reading and Writing Workshop (S6) — Crafting the Discussion Chapter: Interpreting Results & Theoretical Alignment [OFFICIAL | S6] • بنية وحركات فصل المناقشة (Discussion Chapter)، تفسير النتائج وربطها بالنظريات، وتوظيف أدوات التحوط الأكاديمي (Academic Hedging).',
  academicModule: 'Workshop (S6) — Crafting the Discussion Chapter',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Workshop)',
  grammarNotes: 'الكتابة الأكاديمية: Swales discussion moves, theoretical alignment, epistemic stance, academic hedging devices, pedagogical implications.',
  practiceTip: 'HEAR: استمع لنموذج فقرة مناقشة محكمة تقارن النتائج بالدراسات السابقة. SAY: انطق عبارات التحوط (The data suggest that..., This may be attributed to...). WRITE: اكتب فقرة مناقشة لنتيجة استبيان غير متوقعة.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson17Cards,
  ...L3_S6_SCOPE
};

// Lesson 18: Oral Communication — Defending Against Jury Critique & Answering Examiner Challenges
export const l3s6Lesson18Cards = createCards(
  'l3s6_w6_l18',
  'Oral Communication Practices (S6) — Defending Against Jury Critique & Answering Examiner Challenges [OFFICIAL | S6]',
  [
    'Handling examiner critiques during the dissertation viva requires active listening, intellectual poise, and evidence-based argumentation.',
    'Candidates should pause, take notes, and thank the committee member for insightful feedback before attempting an immediate answer.',
    'Clarification questions, such as "Could you please elaborate on that aspect?", purchase valuable cognitive processing time.',
    'When addressing valid methodological critique, acknowledge the observation gracefully while defending the practical rationale behind choices.',
    'Never interrupt an examiner, argue aggressively, or blame supervisor guidance when confronted with conceptual discrepancies.',
    'Demonstrating reflective self-awareness and articulating how future research would resolve limitations earns high committee respect.'
  ],
  'Examine the psychological and rhetorical dynamics of responding to viva examination committee critiques.',
  'The post-presentation question-and-answer period of the undergraduate dissertation defense tests both academic knowledge and professional composure under pressure. Jury members deliberately interrogate theoretical choices, data instruments, and statistical interpretations to determine whether the candidate authored the monograph independently. When an examiner identifies an analytical oversight, candidates should resist instinctive defensive denial. A composed, courteous response—such as "Thank you, Professor, for raising this crucial theoretical nuance; we acknowledge that our framework leaned heavily on cognitive models, and incorporating sociocultural perspectives in future work would provide valuable balance"—demonstrates intellectual maturity.',
  'Analyze linguistic discourse markers and polite rebuttal strategies during formal academic defenses.',
  'Mastering formal academic spoken register empowers candidates to engage in constructive dialogue with jury members. Effective discourse markers include framing openers ("That is an intriguing question that touches upon the heart of our inquiry"), transitional hedges ("While our empirical findings primarily reflect urban secondary school contexts, we recognize that..."), and grounded defenses ("Our justification for selecting a 5-point Likert scale was grounded in Dörnyei\'s psychometric guidelines"). Structuring responses with clear topic sentences and evidentiary references projects scholarly competence.',
);

export const l3s6Lesson18: Lesson = {
  id: 'l3s6_w6_l18',
  name: 'الدرس 18 (S6 • الأسبوع 6 / الحصة 3): Oral Communication — مهارات الرد على ملاحظات لجنة التحكيم والمناقشة الشفوية Answering Jury Challenges',
  category: 'English Licence • L3 • S6',
  icon: '🎙️',
  description: 'Oral Communication Practices (S6) — Defending Against Jury Critique & Answering Examiner Challenges [OFFICIAL | S6] • استراتيجيات الإنصات والرد الهادئ، لغة التخاطب الأكاديمي مع الأساتذة الممتحنين، فن الاعتراف الرصين بنقاط القصور، والدفاع المنهجي المدعم بالأدلة.',
  academicModule: 'Oral Communication (S6) — Handling Viva Jury Challenges',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Oral Communication)',
  grammarNotes: 'التواصل الشفوي: jury cross-examination rhetoric, active listening, polite academic rebuttal, framing openers, composure under pressure.',
  practiceTip: 'HEAR: استمع لرد طالب متمكن على سؤال إشكالي حول حجم العينة. SAY: تدرب على جمل التأطير (Thank you Professor for this insightful question...). WRITE: اكتب 3 ردود نموذجية على أسئلة شائعة في مناقشة المذكرة.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson18Cards,
  ...L3_S6_SCOPE
};

// Lesson 19: Translation — Technical & Scientific Translation: Terminology Extraction & CAT Tools
export const l3s6Lesson19Cards = createCards(
  'l3s6_w7_l19',
  'Translation / National Language 2 (S6) — Technical & Scientific Translation: Terminology Extraction & CAT Tools [OFFICIAL | S6]',
  [
    'Technical and scientific translation demands absolute factual precision, objective register, and rigorous terminological consistency.',
    'Technical texts include user manuals, patents, laboratory reports, technical specifications, and industrial standards.',
    'Terminology extraction is the process of identifying, cataloging, and standardizing specialized terms and multi-word units in a corpus.',
    'Computer-Assisted Translation (CAT) tools utilize translation memories (TM) and termbases (TB) to accelerate workflow and guarantee consistency.',
    'Translation Memory software stores translated segments, matching new source sentences against historical archives for fuzzy and exact matches.',
    'The translator remains the ultimate cognitive editor, ensuring syntactic fluidity and verifying that automated matches fit context perfectly.'
  ],
  'Examine the challenges of technical and scientific translation between English and Arabic.',
  'Scientific and technical translation presents distinct lexical and conceptual hurdles stemming from the rapid pace of technological innovation. English, as the international lingua franca of science, continuously generates neologisms, acronyms, and compound technical terms. When translating into Arabic, the translator must decide between borrowing (ta\'rib), semantic derivation (ishtiqaq), coinage (wad\'), and descriptive paraphrase. Standardizing terminology using international glossaries (such as the Arab League\'s ALECSO Bureau of Arabization) is essential to prevent confusing terminology where a single English scientific concept is rendered into multiple discordant Arabic equivalents.',
  'Analyze the operational architecture of CAT tools: Translation Memories and Terminology Management.',
  'Modern professional technical translation is heavily reliant on Computer-Assisted Translation (CAT) environments such as SDL Trados, MemoQ, or open-source OmegaT. Crucially distinct from raw machine translation, CAT tools operate as productivity amplifiers that preserve human translators\' intellectual authority. At their core is the Translation Memory (TM)—a database storing aligned pairs of source and target segments. When translating repetitive documentation like software manuals or engineering updates, the software instantly suggests exact (100%) or fuzzy matches, while integrated Termbases enforce standardized terminology across projects.',
);

export const l3s6Lesson19: Lesson = {
  id: 'l3s6_w7_l19',
  name: 'الدرس 19 (S6 • الأسبوع 7 / الحصة 1): Translation — الترجمة العلمية والتقنية، استخراج المصطلحات وأدوات CAT Tools',
  category: 'English Licence • L3 • S6',
  icon: '💻',
  description: 'Translation / National Language 2 (S6) — Technical & Scientific Translation: Terminology Extraction & CAT Tools [OFFICIAL | S6] • الترجمة التقنية والعلمية، استخراج المصطلحات وتوحيدها، برمجيات الترجمة بمساعدة الحاسوب (CAT Tools: Trados)، وذاكرات الترجمة (Translation Memories).',
  academicModule: 'Translation (S6) — Technical Translation & CAT Tools',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Translation)',
  grammarNotes: 'الترجمة التقنية: scientific terminology extraction, CAT tools, Translation Memory (TM), Termbases, fuzzy/exact match, Arabization methods.',
  practiceTip: 'HEAR: استمع لشرح دور ذاكرة الترجمة (Translation Memory) في ترادوس. SAY: انطق مصطلحات CAT Tools و Terminology Extraction. WRITE: أنشئ مسرداً مصطلحياً مصغراً لـ 10 مصطلحات في هندسة الطاقات المتجددة.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson19Cards,
  ...L3_S6_SCOPE
};

// Lesson 20: Literature — Contemporary African Literature: Postcolonial Agency & Feminism in Adichie
export const l3s6Lesson20Cards = createCards(
  'l3s6_w7_l20',
  'Literature: 20th Century & Contemporary (S6) — Contemporary African Literature: Postcolonial Agency & Feminism in Adichie [OFFICIAL | S6]',
  [
    'Contemporary African literature builds upon the postcolonial foundation, addressing modern themes: globalization, migration, gender, and hybridity.',
    'Chimamanda Ngozi Adichie has emerged as a preeminent voice in third-generation Nigerian literature and global feminist discourse.',
    'In Purple Hibiscus (2003), Adichie explores religious fundamentalism, domestic tyranny, and postcolonial trauma through young Kambili\'s voice.',
    'Half of a Yellow Sun (2006) recreates the Nigerian-Biafran Civil War of the late 1960s, interrogating ethnic violence and historical memory.',
    'Adichie\'s celebrated TED Talk The Danger of a Single Story warns against flattening diverse, complex cultures into reductive stereotypes.',
    'Her African feminism challenges patriarchal traditions while refusing Western universalist imperialist assumptions about African women.'
  ],
  'Examine Chimamanda Ngozi Adichie\'s "The Danger of a Single Story" and cultural representation.',
  'In her celebrated 2009 lecture "The Danger of a Single Story," Chimamanda Ngozi Adichie delivered an essential contribution to postcolonial cultural critique. She illustrated how Western literature and media historically constructed a singular, flattening narrative of the African continent as a monolithic place of catastrophe, poverty, and incomprehensible violence. Adichie argues that the single story robs people of dignity, emphasizing how we are different rather than how we are similar. By insisting upon a multiplicity of stories, contemporary African writers reclaim their power to define themselves, portraying nuanced characters navigating everyday joys, family dynamics, and political complexities.',
  'Analyze the intersection of postcolonial politics and patriarchal resistance in Adichie\'s Purple Hibiscus.',
  'Adichie\'s debut novel Purple Hibiscus dramatizes the claustrophobic domestic tyranny of Eugene Achike, a wealthy, devout Catholic patriarch who physically abuses his family in the name of religious piety. Set against the backdrop of a military coup in postcolonial Nigeria, the household serves as a microcosm of state authoritarianism. Eugene\'s violent rejection of traditional Igbo religious customs reflects internalized colonial shame. It is through the blooming of Aunt Ifeoma\'s rare purple hibiscuses—a vibrant botanical symbol of freedom and defiance—that Kambili and her brother Jaja discover the possibility of spiritual liberation and feminist autonomy.',
);

export const l3s6Lesson20: Lesson = {
  id: 'l3s6_w7_l20',
  name: 'الدرس 20 (S6 • الأسبوع 7 / الحصة 2): Literature — الأدب الإفريقي المعاصر، الهوية والنسوية لدى تشيماماندا أديتشي Chimamanda Adichie',
  category: 'English Licence • L3 • S6',
  icon: '🌍',
  description: 'Literature: 20th Century & Contemporary (S6) — Contemporary African Literature: Postcolonial Agency & Feminism in Adichie [OFFICIAL | S6] • محاضرة "خطر القصة الأحادية" لتشيماماندا أديتشي، تفكيك الصور النمطية، رواية زهرة الكركديه الأرجوانية (Purple Hibiscus)، والنسوية الإفريقية المعاصرة.',
  academicModule: 'Literature (S6) — Contemporary African Literature & Adichie',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Literature)',
  grammarNotes: 'الأدب الإفريقي المعاصر: single story critique, African feminism, postcolonial hybridity, domestic authoritarianism allegory.',
  practiceTip: 'HEAR: استمع لمقتطف من محاضرة Adichie "The Danger of a Single Story". SAY: انطق عنوان الرواية Purple Hibiscus بتنغيم مؤثر. WRITE: حلل كيف تمثل رواية Purple Hibiscus نقداً للسلطوية الدينية والسياسية.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson20Cards,
  ...L3_S6_SCOPE
};

// Lesson 21: Projet Professionnel — CV, Cover Letter & Job Interview Techniques in International English
export const l3s6Lesson21Cards = createCards(
  'l3s6_w7_l21',
  'Projet Professionnel & Entrepreneuriat (S6) — Professional CV, Cover Letter & Interview Techniques [OFFICIAL | S6]',
  [
    'A professional curriculum vitae (CV) in English must be concision-driven, visually clean, and rigorously tailored to target job specifications.',
    'Action verbs—such as spearheaded, coordinated, implemented, and analyzed—anchor accomplishment-oriented bullet points.',
    'The cover letter complements the CV, weaving a persuasive narrative explaining motivation, organizational fit, and specific value added.',
    'Job interviews in English assess both domain competence and professional spoken fluency, requiring active listening and structured answers.',
    'The STAR technique (Situation, Task, Action, Result) is the standard behavioral interview framework for answering competency-based questions.',
    'Sending a thoughtful thank-you email within twenty-four hours after an interview reinforces professional enthusiasm and courtesy.'
  ],
  'Examine the architecture of a high-impact professional CV and cover letter for English graduates.',
  'As English Licence graduates transition into professional job markets—whether in international corporations, private schools, or diplomatic agencies—mastering international application conventions is critical. Modern English CVs reject passive job descriptions in favor of quantifiable achievement statements. Using active verbs and metrics (for example: "Designed and delivered specialized business English curriculum for 45 corporate learners, improving proficiency ratings by 25%"), candidates demonstrate tangible impact. The cover letter follows a four-part structure: grabbing attention in the opening, detailing relevant skills, aligning personal values with organizational mission, and issuing a courteous call to action.',
  'Analyze behavioral interview mastery through the STAR framework.',
  'In competitive professional job interviews conducted in English, recruiters routinely deploy behavioral questions such as: "Describe a situation where you had to resolve a conflict within a project team." Rather than rambling aimlessly, successful candidates utilize the STAR method: Situation (briefly setting the scene), Task (explaining the specific challenge faced), Action (detailing the exact steps the candidate took), and Result (highlighting the quantifiable positive outcome). This structured narrative format ensures answers remain focused, concise, and compelling under high-stakes evaluative conditions.',
);

export const l3s6Lesson21: Lesson = {
  id: 'l3s6_w7_l21',
  name: 'الدرس 21 (S6 • الأسبوع 7 / الحصة 3): Projet Professionnel — السيرة الذاتية ورسالة التحفيز وتقنيات المقابلة المهنية CV & STAR Interview',
  category: 'English Licence • L3 • S6',
  icon: '📄',
  description: 'Projet Professionnel & Entrepreneuriat (S6) — Professional CV, Cover Letter & Interview Techniques [OFFICIAL | S6] • كتابة السيرة الذاتية المهنية (CV) بالإنجليزية، رسالة التحفيز (Cover Letter)، وتقنية STAR (Situation, Task, Action, Result) للمقابلات السلوكية.',
  academicModule: 'Projet Professionnel (S6) — Professional CV & Interview Skills',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Projet Professionnel)',
  grammarNotes: 'التواصل المهني: action verbs, achievement metrics, STAR interview method, professional email follow-up.',
  practiceTip: 'HEAR: استمع لإجابة نموذجية على سؤال مقابلة باستخدام STAR. SAY: تدرب على إجابة STAR في 90 ثانية. WRITE: صغ 3 أسطر إنجاز في سيرتك الذاتية تبدأ بأفعال قوية (spearheaded, designed, achieved).',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson21Cards,
  ...L3_S6_SCOPE
};

// Lesson 22: Civilisation — The US Civil Rights Movement: Civil Rights Act 1964 & Voting Rights Act 1965
export const l3s6Lesson22Cards = createCards(
  'l3s6_w8_l22',
  'Civilisation (S6) — The US Civil Rights Movement: Civil Rights Act 1964 & Voting Rights Act 1965 [OFFICIAL | S6]',
  [
    'The American Civil Rights Movement was a mass social movement aimed at abolishing racial segregation and disenfranchisement in the South.',
    'Jim Crow laws enforced racial apartheid across Southern states following the Reconstruction era, sustained by white supremacist violence.',
    'The 1954 Supreme Court ruling Brown v. Board of Education declared that racial segregation in public schools was inherently unequal.',
    'Dr. Martin Luther King Jr. championed non-violent civil disobedience, leading the Montgomery Bus Boycott and the 1963 March on Washington.',
    'The landmark Civil Rights Act of 1964 outlawed racial discrimination in public accommodations, employment, and federally funded programs.',
    'The Voting Rights Act of 1965 banned discriminatory voting practices, such as literacy tests, transforming Southern political democracy.'
  ],
  'Examine the legal and social struggle against Jim Crow segregation culminating in Brown v. Board of Education.',
  'Following the end of Reconstruction in 1877, Southern states enacted comprehensive Jim Crow legislation institutionalizing racial apartheid and disenfranchising African Americans through poll taxes, literacy tests, and terror. In the 1896 Plessy v. Ferguson decision, the Supreme Court legitimized segregation under the doctrine of "separate but equal." However, through decades of patient litigation spearheaded by Thurgood Marshall and the NAACP, the legal foundation of segregation was shattered in 1954. In Brown v. Board of Education, Chief Justice Earl Warren declared that separate educational facilities are inherently unequal, igniting the modern Civil Rights Movement.',
  'Analyze Dr. Martin Luther King Jr.\'s philosophy of non-violence and the legislative triumph of 1964–1965.',
  'Influenced by Mahatma Gandhi\'s satyagraha and Christian theological ethics, Dr. Martin Luther King Jr. articulated the doctrine of non-violent direct action as a moral force to confront institutional injustice. Through strategic boycotts, sit-ins, and freedom marches, civil rights activists exposed Southern brutality to national and international television cameras. The historic March on Washington in August 1963 and the brutal suppression of marchers in Selma, Alabama, generated overwhelming moral pressure. In response, President Lyndon B. Johnson signed the Civil Rights Act of 1964 and the Voting Rights Act of 1965, dismantling legal apartheid and securing constitutional equality.',
);

export const l3s6Lesson22: Lesson = {
  id: 'l3s6_w8_l22',
  name: 'الدرس 22 (S6 • الأسبوع 8 / الحصة 1): Civilisation — حركة الحقوق المدنية الأمريكية وقوانين 1964 و1965 Civil Rights Movement',
  category: 'English Licence • L3 • S6',
  icon: '✊',
  description: 'Civilisation (S6) — The US Civil Rights Movement: Civil Rights Act 1964 & Voting Rights Act 1965 [OFFICIAL | S6] • قوانين جيم كرو العنصرية، قرار المحكمة العليا براون 1954، استراتيجية اللاعنف لمارتن لوثر كينغ، قانون الحقوق المدنية 1964، وقانون حق التصويت 1965.',
  academicModule: 'Civilisation (S6) — US Civil Rights Movement & Legislation',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Civilisation)',
  grammarNotes: 'الحضارة الأمريكية: Jim Crow segregation, Brown v. Board of Education, non-violent civil disobedience, Civil Rights Act 1964, Voting Rights Act 1965.',
  practiceTip: 'HEAR: استمع لمقطع من خطاب مارتن لوثر كينغ "I Have a Dream". SAY: انطق مصطلحات Desegregation و Civil Disobedience بوضوح. WRITE: حلل كيف حولت كاميرات التلفزيون مسيرة سلمى إلى انتصار تشريعي.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson22Cards,
  ...L3_S6_SCOPE
};

// Lesson 23: Didactics — Classroom Management: Teacher Talk Time (TTT), Student Talk Time (STT) & Feedback
export const l3s6Lesson23Cards = createCards(
  'l3s6_w8_l23',
  'Didactics & TEFL (S6) — Classroom Management: Teacher Talk Time (TTT), Student Talk Time (STT) & Feedback [OFFICIAL | S6]',
  [
    'Classroom management encompasses the organizational strategies and pedagogical behaviors teachers deploy to cultivate optimal learning environments.',
    'A central objective in communicative classrooms is reducing excessive Teacher Talk Time (TTT) to maximize active Student Talk Time (STT).',
    'Excessive TTT reduces opportunities for learner language production and often leads to student passivity and loss of communicative attention.',
    'Pair work and small group configurations dramatically increase individual student speaking opportunities and lower affective barriers.',
    'Error correction strategies must distinguish between accuracy-focused activities (immediate correction) and fluency tasks (delayed feedback).',
    'Constructive feedback balances praise for task achievement with targeted linguistic remediation on recurrent interlanguage errors.'
  ],
  'Examine the pedagogical balance between Teacher Talk Time (TTT) and Student Talk Time (STT) in communicative EFL.',
  'In language teaching methodology, the distribution of talking time inside the classroom is a primary indicator of pedagogical orientation. In traditional teacher-centered classrooms, Teacher Talk Time (TTT) dominates up to seventy percent of class duration, reducing students to passive listeners. Communicative Language Teaching, by contrast, demands that the teacher maximize Student Talk Time (STT). Teachers achieve this by formulating concise instructions, utilizing non-verbal elicitation cues, avoiding unnecessary self-repetition, and orchestrating cooperative pair and group tasks where every learner must produce language.',
  'Analyze error correction taxonomies and delayed feedback protocols during communicative fluency tasks.',
  'A common pedagogical dilemma for EFL instructors is knowing when and how to correct student spoken errors. Correcting every grammatical slip immediately during a communicative role-play interrupts conversational flow and spikes learner anxiety. Didacticians recommend delayed feedback for fluency-oriented activities. During the speaking activity, the teacher acts as a non-intrusive monitor, discreetly noting down significant phonological, grammatical, or lexical errors on a clipboard. After the activity concludes, the teacher writes anonymized sentences on the whiteboard, inviting the entire class to identify and correct the errors collaboratively.',
);

export const l3s6Lesson23: Lesson = {
  id: 'l3s6_w8_l23',
  name: 'الدرس 23 (S6 • الأسبوع 8 / الحصة 2): Didactics — إدارة القسم: وقت حديث الأستاذ والمتعلم (TTT vs STT) والتغذية الراجعة Classroom Management',
  category: 'English Licence • L3 • S6',
  icon: '👨‍🏫',
  description: 'Didactics & TEFL (S6) — Classroom Management: Teacher Talk Time (TTT), Student Talk Time (STT) & Feedback [OFFICIAL | S6] • تقليص وقت حديث الأستاذ (TTT) لصالح وقت تحدث المتعلمين (STT)، تنظيم العمل الثنائي والجماعي، وتصنيف التغذية الراجعة الفورية والمؤجلة (Delayed Feedback).',
  academicModule: 'Didactics (S6) — Classroom Management & Feedback Strategies',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Didactics)',
  grammarNotes: 'ديداكتيك الإنجليزية: Teacher Talk Time (TTT), Student Talk Time (STT), delayed feedback, accuracy vs fluency correction, elicitation.',
  practiceTip: 'HEAR: استمع لشرح تقنية التغذية الراجعة المؤجلة (Delayed Feedback). SAY: انطق مصطلحات TTT و STT بطلاقة. WRITE: صمم خطة تدريسية مدتها 45 دقيقة تضمن تحقيق 70% كنسبة STT.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson23Cards,
  ...L3_S6_SCOPE
};

// Lesson 24: ESP — Genre Analysis in Academic Discourse: The IMRAD Structure
export const l3s6Lesson24Cards = createCards(
  'l3s6_w8_l24',
  'English for Specific Purposes (S6) — Genre Analysis in Academic Discourse: The IMRAD Structure [OFFICIAL | S6]',
  [
    'The IMRAD format (Introduction, Methods, Results, and Discussion) represents the standard structural genre of international empirical research papers.',
    'John Swales pioneered genre analysis in ESP, defining a genre as a class of communicative events sharing common communicative purposes.',
    'In the Introduction, the CARS model (Create a Research Space) guides writers through establishing territory, creating a niche, and occupying it.',
    'The Methods section provides an operational, replicable description of experimental design, materials, participants, and analytical procedures.',
    'The Results section reports empirical data with objective neutrality, utilizing data commentary to highlight salient statistical patterns.',
    'The Discussion section interprets findings, acknowledges methodological boundaries, and evaluates broader theoretical implications.'
  ],
  'Examine John Swales\'s genre analysis framework and communicative moves in academic research articles.',
  'In English for Academic Purposes (EAP), John Swales fundamentally revolutionized research writing pedagogy by formulating genre analysis. Rather than viewing research papers as arbitrary collections of formal grammar rules, Swales demonstrated that academic discourse communities follow highly conventionalized rhetorical moves to achieve social and epistemic goals. A move represents a functional discourse segment that performs a specific communicative role. Understanding these conventional moves empowers non-native scholarly researchers to deconstruct international journal articles and compose competitive manuscripts conforming to global publishing standards.',
  'Analyze the structural anatomy of the IMRAD model and Swales\'s CARS framework.',
  'The IMRAD model serves as the standard template for empirical sciences and social sciences worldwide. The Introduction opens broadly, funneling down through Swales\'s three CARS moves: Move 1 (claiming centrality and reviewing literature), Move 2 (establishing a research niche by indicating a gap or counter-claiming), and Move 3 (announcing present research and stating principal findings). The Methods section details sample size and procedures with precision. Results provides empirical data with visual commentary, while Discussion broadens outward again, contextualizing specific findings within universal disciplinary theory.',
);

export const l3s6Lesson24: Lesson = {
  id: 'l3s6_w8_l24',
  name: 'الدرس 24 (S6 • الأسبوع 8 / الحصة 3): ESP — تحليل الأجناس الخطابية وهيكل المقال الأكاديمي (IMRAD Structure & CARS)',
  category: 'English Licence • L3 • S6',
  icon: '📑',
  description: 'English for Specific Purposes (S6) — Genre Analysis in Academic Discourse: The IMRAD Structure [OFFICIAL | S6] • نموذج سويلز لتحليل الأجناس الخطابية (Genre Analysis)، بنية المقال البحثي العالمي (IMRAD: Introduction, Methods, Results, and Discussion)، وحركات نموذج CARS.',
  academicModule: 'ESP (S6) — Genre Analysis & The IMRAD Structure',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 ESP)',
  grammarNotes: 'أجناس ESP الأكاديمية: IMRAD architecture, John Swales communicative moves, CARS model, research niche, discourse communities.',
  practiceTip: 'HEAR: استمع لشرح حركات نموذج CARS الثلاث. SAY: انطق مصطلحات IMRAD و Swales Moves بدقة. WRITE: اكتب مقدمة من 100 كلمة لمقال بحثي تطبق فيها الحركات الثلاث لنموذج CARS.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson24Cards,
  ...L3_S6_SCOPE
};

// Lesson 25: Research Methodology — Quantitative Data Analysis: Descriptive & Inferential Statistics with SPSS
export const l3s6Lesson25Cards = createCards(
  'l3s6_w9_l25',
  'Research Methodology & Final Dissertation Project (S6) — Quantitative Data Analysis: Descriptive & Inferential Statistics with SPSS [OFFICIAL | S6]',
  [
    'Quantitative data analysis transforms raw numerical survey and test responses into meaningful, verifiable statistical insights.',
    'Descriptive statistics summarize data distributions through measures of central tendency (mean, median, mode) and dispersion (standard deviation).',
    'Inferential statistics test hypotheses and determine whether observed experimental differences are statistically significant or due to chance.',
    'A t-test compares the means of two cohorts: independent-samples t-test for distinct groups, and paired-samples t-test for pre/post-test designs.',
    'The p-value measures statistical significance, with p < 0.05 generally accepted as the threshold rejecting the null hypothesis.',
    'Statistical software packages like SPSS and R enable researchers to compute complex analyses, correlations, and regression models accurately.'
  ],
  'Examine the fundamental distinction between descriptive and inferential statistics in educational linguistics.',
  'In quantitative research methodology, data analysis proceeds in two distinct yet interdependent stages. Descriptive statistics describe what the data look like within the immediate sample, providing fundamental summaries including frequency distributions, percentages, the arithmetic mean, and the standard deviation (which measures how spread out data points are around the mean). However, descriptive statistics cannot prove whether observed score differences represent real trends. Inferential statistics step in to allow researchers to draw mathematical inferences about the wider population from sample data, calculating whether experimental outcomes reflect genuine pedagogical efficacy or random statistical noise.',
  'Analyze the application of t-tests, ANOVA, and p-value significance thresholds in empirical dissertations.',
  'When undergraduate dissertations evaluate the effectiveness of a pedagogical intervention—such as using digital podcasts to improve listening comprehension—inferential statistical tests are essential. In a pre-test/post-test experimental design, researchers run a paired-samples t-test to assess whether score improvements inside the group are significant. When comparing three or more groups, Analysis of Variance (ANOVA) is deployed to prevent cumulative type I errors. In all parametric tests, researchers examine the p-value: if p is less than 0.05, the researcher rejects the null hypothesis with 95% confidence, demonstrating scholarly statistical competence.',
);

export const l3s6Lesson25: Lesson = {
  id: 'l3s6_w9_l25',
  name: 'الدرس 25 (S6 • الأسبوع 9 / الحصة 1): Research Methodology — التحليل الإحصائي الكمي: الإحصاء الوصفي والاستدلالي وبرنامج SPSS',
  category: 'English Licence • L3 • S6',
  icon: '📈',
  description: 'Research Methodology & Final Dissertation Project (S6) — Quantitative Data Analysis: Descriptive & Inferential Statistics with SPSS [OFFICIAL | S6] • الإحصاء الوصفي (المتوسط والانحراف المعياري)، الإحصاء الاستدلالي واختبارات t-test و ANOVA، دلالة p-value < 0.05، والتحليل بـ SPSS.',
  academicModule: 'Methodology (S6) — Quantitative Statistics & SPSS Analysis',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Methodology)',
  grammarNotes: 'التحليل الإحصائي: descriptive vs inferential statistics, mean/standard deviation, independent/paired t-test, ANOVA, p-value < 0.05, SPSS.',
  practiceTip: 'HEAR: استمع لشرح دلالة قيمة p-value الإحصائية. SAY: انطق مصطلحات Standard Deviation و Inferential Statistics بطلاقة. WRITE: فسر مخرجات جدول SPSS لاختبار t-test يوضح فعالية طريقة تدريسية.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson25Cards,
  ...L3_S6_SCOPE
};

// Lesson 26: Linguistics — Pragmatics & Speech Act Theory: Austin, Searle, Locutionary & Illocutionary Acts
export const l3s6Lesson26Cards = createCards(
  'l3s6_w9_l26',
  'Applied Linguistics (S6) — Pragmatics & Speech Act Theory: Austin & Searle [OFFICIAL | S6]',
  [
    'Pragmatics investigates the meaning of language in context, focusing on how listeners infer meaning beyond literal semantic composition.',
    'J.L. Austin challenged logical positivism by demonstrating that sentences do not merely state facts, but perform real-world actions.',
    'Austin formulated Speech Act Theory, distinguishing three simultaneous levels: locutionary, illocutionary, and perlocutionary acts.',
    'The locutionary act is the literal linguistic utterance; the illocutionary act is the intended social force; the perlocutionary act is the resulting effect.',
    'John Searle refined Austin\'s model into five speech act categories: representatives, directives, commissives, expressives, and declarations.',
    'Indirect speech acts occur when an utterance performs an illocutionary function distinct from its literal syntactic form (Can you pass the salt?).'
  ],
  'Examine J.L. Austin\'s formulation of Speech Act Theory and the tripartite division of speech acts.',
  'In his landmark 1955 Harvard lectures published as How to Do Things with Words, Oxford philosopher J.L. Austin dismantled the philosophical assumption that language serves solely to make descriptive, true-or-false statements (which he termed the descriptive fallacy). Austin illustrated that many utterances perform actions: saying "I do" during a wedding or "I apologize" changes social reality. Austin conceptualized every communicative utterance as a three-layered act: the locutionary act (producing meaningful sounds with syntactic sense), the illocutionary act (the speaker\'s communicative intention and illocutionary force), and the perlocutionary act (the psychological or behavioral effect produced on the listener).',
  'Analyze John Searle\'s taxonomy of illocutionary acts and the pragmatics of indirect speech acts.',
  'Philosopher John Searle systematized Austin\'s insights by categorizing illocutionary acts into five operational categories based on their direction of fit: Assertives/Representatives (committing the speaker to the truth of a proposition), Directives (attempting to get the hearer to do something, such as orders or requests), Commissives (committing the speaker to future action, like promises), Expressives (stating psychological states, like thanking), and Declarations (altering institutional reality, like declaring war). Searle also unpacked indirect speech acts: when a speaker says "It is chilly in here," the literal representative functions indirectly as a polite directive requesting someone to close the window.',
);

export const l3s6Lesson26: Lesson = {
  id: 'l3s6_w9_l26',
  name: 'الدرس 26 (S6 • الأسبوع 9 / الحصة 2): Linguistics — التداولية ونظرية أفعال الكلام لأوستن وسيرل Speech Act Theory',
  category: 'English Licence • L3 • S6',
  icon: '💬',
  description: 'Applied Linguistics (S6) — Pragmatics & Speech Act Theory: Austin & Searle [OFFICIAL | S6] • التداولية (Pragmatics)، نظرية أفعال الكلام لأوستن (Locutionary, Illocutionary, Perlocutionary)، تصنيف سيرل الخماسي، وأفعال الكلام غير المباشرة (Indirect speech acts).',
  academicModule: 'Applied Linguistics (S6) — Pragmatics & Speech Act Theory',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Linguistics)',
  grammarNotes: 'التداولية: Austin speech act tripartite, illocutionary force, Searle fivefold taxonomy, indirect speech acts, direction of fit.',
  practiceTip: 'HEAR: استمع لأمثلة أفعال الكلام المباشرة وغير المباشرة. SAY: انطق المستويات الثلاثة (Locutionary, Illocutionary, Perlocutionary). WRITE: حلل القوة الإنجازية (Illocutionary force) لـ 3 عبارات مستعملة في التواصل اليومي.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson26Cards,
  ...L3_S6_SCOPE
};

// Lesson 27: Reading & Writing Workshop — Nominalization, Academic Flow & Theme-Rheme Progression
export const l3s6Lesson27Cards = createCards(
  'l3s6_w9_l27',
  'Reading and Writing Workshop (S6) — Nominalization, Academic Flow & Theme-Rheme Progression [OFFICIAL | S6]',
  [
    'Nominalization converts verbs and adjectives into abstract nouns, compressing information and elevating prose to mature academic register.',
    'Transforming "The government intervened quickly and stabilized the currency" into "Rapid government intervention stabilized the currency" increases density.',
    'Systemic Functional Linguistics analyzes academic flow through Theme-Rheme progression: Theme is the starting point; Rheme is the new information.',
    'In linear thematic progression, the Rheme of one sentence becomes the Theme of the succeeding sentence, establishing seamless textual cohesion.',
    'Constant thematic progression maintains the same Theme across successive clauses while introducing varied Rhemes to build complex descriptions.',
    'Mastering cohesive devices, logical transitions, and lexical chains prevents fragmented, disjointed paragraph construction.'
  ],
  'Examine the grammatical and stylistic functions of nominalization in scholarly scientific English.',
  'In academic writing pedagogy, nominalization represents one of the most powerful grammatical tools for constructing scholarly discourse. As linguist M.A.K. Halliday demonstrated in Systemic Functional Linguistics, nominalization serves as grammatical metaphor: it converts dynamic processes (verbs) and qualities (adjectives) into concrete conceptual objects (nouns). This transformation enables academic authors to pack complex events into noun phrases that can then function as subjects of new clauses. Furthermore, nominalization facilitates impersonal, objective framing by removing unnecessary personal agents, allowing researchers to foreground scientific phenomena rather than individual human actors.',
  'Analyze Theme-Rheme progression and information packaging for paragraph flow.',
  'A frequent defect in undergraduate dissertation writing is choppy, disjointed prose lacking cohesive flow. Applying Prague School and Hallidayan information packaging resolves this. Every English clause divides into Theme (the initial element serving as the point of departure, typically conveying familiar or given information) and Rheme (the remainder of the clause conveying new, salient information). Skilled writers deploy zig-zag (linear) thematic progression: introducing a new concept in the Rheme of sentence one and picking it up as the Theme of sentence two. This structural continuity guides the reader smoothly through complex arguments.',
);

export const l3s6Lesson27: Lesson = {
  id: 'l3s6_w9_l27',
  name: 'الدرس 27 (S6 • الأسبوع 9 / الحصة 3): Reading & Writing — الاسمنة (Nominalization) وانسيابية النص والترابط الموضوعاتي Theme-Rheme',
  category: 'English Licence • L3 • S6',
  icon: '✒️',
  description: 'Reading and Writing Workshop (S6) — Nominalization, Academic Flow & Theme-Rheme Progression [OFFICIAL | S6] • الاسمنة (Nominalization) وضغط المعلومات الأكاديمية، والترابط النصي وفق اللسانيات الوظيفية لهاليداي (Theme-Rheme Progression) لضمان انسيابية الفقرات.',
  academicModule: 'Workshop (S6) — Nominalization & Thematic Progression',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Workshop)',
  grammarNotes: 'الأسلوب الأكاديمي: grammatical metaphor, nominalization, Halliday Theme-Rheme architecture, linear/constant thematic progression, lexical chains.',
  practiceTip: 'HEAR: استمع لمقارنة بين نص سردي بسيط ونص أكاديمي مطور بالاسمنة. SAY: انطق مصطلحات Nominalization و Theme-Rheme. WRITE: أعد كتابة 3 جمل شفوية بتحويلها إلى جمل أكاديمية مكثفة بالاسمنة.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson27Cards,
  ...L3_S6_SCOPE
};

// Lesson 28: Oral Communication — Academic Elevator Pitch & Research Dissemination
export const l3s6Lesson28Cards = createCards(
  'l3s6_w10_l28',
  'Oral Communication Practices (S6) — Academic Elevator Pitch & Research Dissemination [OFFICIAL | S6]',
  [
    'An academic elevator pitch is a concise, compelling oral summary explaining the significance of one\'s research in under two minutes.',
    'Scholars must master communicating complex research findings to interdisciplinary audiences and the public without jargon.',
    'The structure of an effective elevator pitch answers three core questions: What is the problem? What did you do? Why does it matter?',
    'The hook is the opening sentence designed to seize listener attention through a provocative question, startling statistic, or human story.',
    'Research dissemination extends beyond traditional journal publications to academic conferences, podcasts, and digital research repositories.',
    'The Three Minute Thesis (3MT) global competition exemplifies rigorous concision, requiring candidates to present their dissertation with a single slide.'
  ],
  'Examine the rhetorical architecture and communicative purpose of an academic elevator pitch.',
  'In modern scholarly communication, the ability to distill months of empirical investigation into a razor-sharp ninety-second oral presentation is an invaluable skill. Whether networking with international professors at academic symposia or interviewing for doctoral scholarships, researchers must articulate their research value quickly. The elevator pitch eliminates impenetrable disciplinary jargon and overly granular methodology. Instead, it follows a high-impact narrative arc: opening with an arresting hook that establishes why the problem matters to society, explaining the novel approach deployed, and concluding with a memorable summary of the transformative implications.',
  'Analyze the Three Minute Thesis (3MT) format and principles of effective public research dissemination.',
  'Developed by the University of Queensland and adopted worldwide, the Three Minute Thesis (3MT) challenges graduate researchers to explain their dissertation to a non-specialist audience in three minutes using only a single static visual slide. This exercise cultivates vital communicative competencies: synthesizing complex ideas, designing visual slides that reinforce rather than distract from the spoken message, maintaining steady vocal pacing, and deploying metaphorical analogies that render abstract findings instantly relatable. Mastering this format prepares students for high-stakes professional defenses and public academic engagement.',
);

export const l3s6Lesson28: Lesson = {
  id: 'l3s6_w10_l28',
  name: 'الدرس 28 (S6 • الأسبوع 10 / الحصة 1): Oral Communication — العرض الأكاديمي السريع ونشر البحوث Academic Elevator Pitch & 3MT',
  category: 'English Licence • L3 • S6',
  icon: '⏱️',
  description: 'Oral Communication Practices (S6) — Academic Elevator Pitch & Research Dissemination [OFFICIAL | S6] • العرض السريع (Elevator Pitch) في 90 ثانية، هيكل الإلقاء (المشكلة، الحل، الأثر)، وتجربة مسابقة الأطروحة في 3 دقائق (3MT) ونشر الأبحاث لجمهور متعدد التخصصات.',
  academicModule: 'Oral Communication (S6) — Elevator Pitch & 3MT',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Oral Communication)',
  grammarNotes: 'التواصل الشفوي: 90-second elevator pitch, 3MT presentation format, rhetorical hook, jargon-free synthesis, public dissemination.',
  practiceTip: 'HEAR: استمع لعرض فائز في مسابقة 3MT العالمية. SAY: تدرب على إلقاء ملخص مذكرتك في 90 ثانية بالضبط مع ضبط التوقيت. WRITE: صمم جملة افتتاحية جذابة (Hook) لعرضك الشفوي.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson28Cards,
  ...L3_S6_SCOPE
};

// Lesson 29: Translation — Economic & Financial Translation: Banking Reports, Balance Sheets & Trade Agreements
export const l3s6Lesson29Cards = createCards(
  'l3s6_w10_l29',
  'Translation / National Language 2 (S6) — Economic & Financial Translation: Banking Reports, Balance Sheets & Trade Agreements [OFFICIAL | S6]',
  [
    'Economic and financial translation requires exhaustive knowledge of macroeconomics, corporate accounting standards, and banking terminology.',
    'Financial discourse balances rigid accounting precision with standardized terminology dictated by international bodies like IFRS and IAS.',
    'A balance sheet comprises three fundamental components: Assets (al-usul), Liabilities (al-khusum), and Shareholder Equity (huquq al-mulkiyya).',
    'Translating economic policy documents demands understanding monetary policy instruments: interest rates, quantitative easing, and inflation control.',
    'Trade agreements feature complex legal-economic stipulations, such as tariffs, most-favored-nation clauses, and dispute settlement procedures.',
    'Ambiguity in financial translation can cause catastrophic monetary liabilities, demanding zero tolerance for terminological approximation.'
  ],
  'Examine the terminological rigor and international accounting standards in financial translation.',
  'Translating corporate financial statements between English and Arabic demands familiarity with standardized accounting frameworks, particularly International Financial Reporting Standards (IFRS). Financial terminology is non-negotiable and strictly codified. Translating concepts such as amortization (istihlak al-usul ghayr al-malmusa), liquidity ratios (nisab al-suyula), and fiscal deficit (al-\'ajz al-mali) requires exact technical mastery. A casual substitution—such as confusing revenue (al-iradat) with net profit (safi al-ribh)—destroys the financial veracity of annual corporate reports, illustrating why specialized translation commands premium professional standing.',
  'Analyze the translation of multilateral trade agreements and international macroeconomic treatises.',
  'Multilateral commercial treaties—such as World Trade Organization (WTO) accords or the African Continental Free Trade Area (AfCFTA)—combine economic doctrine with contractual legal prose. These texts are laden with standardized bilateral clauses: rules of origin (qawa\'id al-mansha\'), anti-dumping duties (rusum mukafahat al-ighraq), and tariff schedules. When translating these texts into formal Arabic, the translator must preserve both economic precision and binding legal force, ensuring that sovereign rights and commercial commitments remain accurately communicated.',
);

export const l3s6Lesson29: Lesson = {
  id: 'l3s6_w10_l29',
  name: 'الدرس 29 (S6 • الأسبوع 10 / الحصة 2): Translation — الترجمة الاقتصادية والمالية: التقارير البنكية، الميزانيات، والاتفاقيات التجارية Financial Translation',
  category: 'English Licence • L3 • S6',
  icon: '💹',
  description: 'Translation / National Language 2 (S6) — Economic & Financial Translation: Banking Reports, Balance Sheets & Trade Agreements [OFFICIAL | S6] • مصطلحات المحاسبة الدولية (IFRS)، ترجمة الميزانية العمومية (Assets, Liabilities, Equity)، التقارير البنكية، واتفاقيات التجارة الحرة الدولية.',
  academicModule: 'Translation (S6) — Economic & Financial Translation',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Translation)',
  grammarNotes: 'الترجمة المالية: IFRS terminology, balance sheet accounting, monetary policy instruments, WTO trade treaty formulas.',
  practiceTip: 'HEAR: استمع لنطق البنود المحاسبية بالإنجليزية. SAY: انطق مصطلحات Assets, Liabilities, Shareholder Equity. WRITE: ترجم فقرة من تقرير البنك المركزي حول معدلات التضخم وأسعار الفائدة.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson29Cards,
  ...L3_S6_SCOPE
};

// Lesson 30: Literature — Postcolonial Theory: Edward Said's Orientalism & Discursive Hegemony
export const l3s6Lesson30Cards = createCards(
  'l3s6_w10_l30',
  'Literature: 20th Century & Contemporary (S6) — Postcolonial Theory: Edward Said\'s Orientalism & Discursive Hegemony [OFFICIAL | S6]',
  [
    'Postcolonial theory emerged in the late twentieth century to interrogate the cultural, political, and psychological legacies of European imperialism.',
    'Edward Said\'s foundational 1978 text Orientalism demonstrated how Western knowledge production was inextricably intertwined with colonial power.',
    'Said defined Orientalism as a Western style for dominating, restructuring, and having authority over the Orient through textual representation.',
    'Drawing upon Michel Foucault\'s discourse and power nexus, Said showed that scholarship, literature, and art actively constructed the Orient as an inferior Other.',
    'The Orient was consistently depicted as exotic, irrational, depraved, and stagnant, contrasting with an enlightened, rational, and progressive West.',
    'Orientalism laid the intellectual foundation for postcolonial studies, inspiring generations of scholars to deconstruct imperialist representations.'
  ],
  'Examine Edward Said\'s Orientalism and the Foucault-inspired nexus of discourse, knowledge, and imperial power.',
  'Published in 1978, Edward Said\'s Orientalism transformed literary criticism and cultural studies across the globe. Blending Antonio Gramsci\'s concept of cultural hegemony with Michel Foucault\'s theory of discourse, Said argued that academic Orientalism was not merely an innocent collection of myths or lies, but a formidable system of knowledge deployed to justify and manage colonial domination. Western scholars, novelists, and colonial administrators created a discursive archive that represented the Orient not as it actually was, but as an invented imaginative geography. In this discursive construction, the Orient was systematically depicted as feminine, despotic, and static, providing the ideological rationale for European imperial governance.',
  'Analyze the binary oppositions of Orientalist discourse and their ongoing impact on contemporary cultural critique.',
  'At the structural core of Orientalist discourse is the maintenance of rigid binary oppositions that elevate the Occident while subjugating the Orient. In colonial travelogues, paintings, and canonical English fiction, the European male is constructed as rational, disciplined, scientific, and morally upright; conversely, the native subject is characterized as emotional, mystical, deceitful, and uncivilized. Said demonstrated that this imaginative geography was essential for European self-definition: the West defined itself positively against the negative mirror of the East. Deconstructing these persistent discursive stereotypes remains a vital task in contemporary postcolonial literary theory.',
);

export const l3s6Lesson30: Lesson = {
  id: 'l3s6_w10_l30',
  name: 'الدرس 30 (S6 • الأسبوع 10 / الحصة 3): Literature — النظرية ما بعد الاستعمارية: الاستشراق لإدوارد سعيد والهيمنة الخطابية Orientalism',
  category: 'English Licence • L3 • S6',
  icon: '📚',
  description: 'Literature: 20th Century & Contemporary (S6) — Postcolonial Theory: Edward Said\'s Orientalism & Discursive Hegemony [OFFICIAL | S6] • كتاب الاستشراق لإدوارد سعيد 1978، تداخل المعرفة والسلطة لفوكو وغرامشي، تفكيك الثنائيات الاستعمارية (الشرق مقابل الغرب)، وتأسيس الدراسات ما بعد الاستعمارية.',
  academicModule: 'Literature (S6) — Postcolonial Theory & Edward Said',
  academicSource: 'Centre universitaire d\'Aflou / Canevas National LMD (S6 Literature)',
  grammarNotes: 'النظرية ما بعد الاستعمارية: Edward Said Orientalism, Foucault discourse/power, Gramscian cultural hegemony, binary oppositions, imaginative geography.',
  practiceTip: 'HEAR: استمع لشرح إدوارد سعيد لمفهوم "الاستشراق" في محاضرته المصورة. SAY: انطق مصطلح Discursive Hegemony بفصاحة نقدية. WRITE: حلل كيف وظف الاستعمار إنتاج المعرفة لتبرير الهيمنة السياسية.',
  stageTag: 'L3-S6',
  targetLevel: 'university',
  targetYear: 'L3',
  items: l3s6Lesson30Cards,
  ...L3_S6_SCOPE
};
