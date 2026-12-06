import { CardItem, Lesson } from '../types';
import { L2_S4_SCOPE } from '../utils/l1s1ScopeGuard';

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

// Lesson 31: Literature — Henry James's Daisy Miller (p.60)
export const l2s4Lesson31Cards = createCards(
  'l2s4_w11_l31',
  'Study of Literary Texts (S4) — Genteel Tradition : Daisy Miller [OFFICIAL | p.60]',
  [
    'Henry James\'s 1878 novella Daisy Miller dramatizes the cultural collision between innocent American spontaneity and rigid European aristocratic decorum.',
    'The genteel tradition refers to the conservative, moralistic literary ethos prevailing among nineteenth-century upper-class American elites.',
    'Daisy Miller embodies new-world independence and refusal to conform to hypocritical European social etiquette.',
    'Winterbourne serves as the ambivalent, emotionally detached narrator whose Europeanized perspective misinterprets Daisy\'s innocent frankness.',
    'The Roman Colosseum at midnight functions as a fatal gothic space where Daisy contracts malaria, symbolizing European moral corruption.',
    'James\'s psychological realism examines subtle nuances of social ostracism, snobbery, and tragic cross-cultural misunderstanding.'
  ],
  'Examine the scene in Rome where Winterbourne encounters Daisy in the Colosseum at night and analyze the symbolic setting.',
  'When Winterbourne discovers Daisy Miller walking in the moonlit ruins of the Roman Colosseum with the Italian gentleman Giovanelli, he experiences a wave of cynical disillusionment. Believing that no respectable young lady would risk her reputation and health in the malarial night air of Rome, Winterbourne decides that Daisy is entirely devoid of moral refinement. Yet, upon her untimely death from Roman fever days later, Giovanelli confesses that Daisy was the most innocent young woman he had ever met, forcing Winterbourne to confront his own cowardly conformity to aristocratic prejudice.',
  'Analyze Henry James\'s mastery of the international theme in nineteenth-century American literature.',
  'Literary historians identify Henry James as the quintessential master of the international theme. In novellas like Daisy Miller and The Portrait of a Lady, James places fresh, naive American protagonists within the ancient, sophisticated, and morally treacherous societies of Western Europe. By contrasting American democratic candor with European aristocratic subtlety, James explores whether individual moral integrity can survive the suffocating weight of inherited social conventions.',
);

export const l2s4Lesson31: Lesson = {
  id: 'l2s4_w11_l31',
  name: 'الدرس 31 (S4 • الأسبوع 11 / الحصة 1): Literature — التقاليد الأرستقراطية: ديزي ميلر لهنري جيمس Daisy Miller',
  category: 'English Licence • L2 • S4',
  icon: '🌸',
  description: 'Study of Literary Texts (S4) — Genteel Tradition : Daisy Miller [OFFICIAL | p.60] • التقاليد الأدبية الأرستقراطية (Genteel Tradition)، الصدام الحضاري بين أمريكا وأوروبا، والواقعية النفسية لهنري جيمس.',
  academicModule: 'Study of Literary Texts (S4) — Genteel Tradition & Henry James',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Literature p.60)',
  grammarNotes: 'مفاهيم جيمس: international theme, psychological realism, genteel tradition, moral innocence.',
  practiceTip: 'HEAR: الاستماع لمقتطف من حوار ديزي ووينتربورن. SAY: نطق المونولوج التحليلي بنبرة نقدية. WRITE: تلخيص رمزية الكولوسيوم الروماني.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson31Cards,
  ...L2_S4_SCOPE
};

// Lesson 32: Civilisation — The Reconstruction Era (p.64)
export const l2s4Lesson32Cards = createCards(
  'l2s4_w11_l32',
  'Civilisations of the Target Language (S4) — The Reconstruction Era [OFFICIAL | p.64]',
  [
    'The Reconstruction Era (1865–1877) attempted to rebuild the devastated South and integrate four million freed Black Americans into civic life.',
    'The Fourteenth Amendment granted birthright citizenship and guaranteed equal protection of the laws to all Americans.',
    'The Fifteenth Amendment prohibited denying voting franchise on account of race, colour, or previous condition of servitude.',
    'The Freedmen\'s Bureau provided emergency food, established public schools, and negotiated labour contracts for newly liberated families.',
    'White supremacist resistance groups like the Ku Klux Klan unleashed violent terror to undermine Black political and economic empowerment.',
    'The Compromise of 1877 withdrew federal troops from the South, precipitating the rise of racially segregationist Jim Crow state statutes.'
  ],
  'Examine the constitutional significance of the Reconstruction Amendments in transforming American citizenship.',
  'Known collectively as the Reconstruction Amendments, the Thirteenth, Fourteenth, and Fifteenth Amendments enacted a second American constitutional founding. The Thirteenth abolished slavery; the Fourteenth established equal protection and national birthright citizenship; and the Fifteenth protected voting rights. By declaring that states could not abridge the fundamental privileges of American citizens, these constitutional revisions transferred the protection of individual civil rights from individual state legislatures to the federal government, establishing the legal foundation for modern civil rights jurisprudence.',
  'Analyze how the withdrawal of federal troops in 1877 led to the entrenchment of the Jim Crow system.',
  'The contested presidential election of 1876 concluded with the fateful Compromise of 1877, in which Republican Rutherford B. Hayes secured the presidency in exchange for withdrawing federal enforcement troops from Southern states. Without military protection, biracial state governments collapsed immediately. Southern conservative elites disenfranchised Black citizens through poll taxes and literacy tests, institutionalizing decades of racial segregation known as the Jim Crow era.',
);

export const l2s4Lesson32: Lesson = {
  id: 'l2s4_w11_l32',
  name: 'الدرس 32 (S4 • الأسبوع 11 / الحصة 2): Civilisation — مرحلة إعادة البناء (1865-1877) The Reconstruction Era',
  category: 'English Licence • L2 • S4',
  icon: '🏛️',
  description: 'Civilisations of the Target Language (S4) — The Reconstruction Era [OFFICIAL | p.64] • التعديلات الدستورية (13 و14 و15)، مكتب المحررين، تسوية 1877 ونشأة قوانين جيم كرو.',
  academicModule: 'Civilisations of the Target Language (S4) — The Reconstruction Era',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Civilisation p.64)',
  grammarNotes: 'مصطلحات إعادة البناء: 14th Amendment, equal protection, Freedmen\'s Bureau, Jim Crow, Compromise of 1877.',
  practiceTip: 'HEAR: الاستماع لتحليل وثائقي عن إعادة البناء. SAY: نطق نص التعديل الـ 14 بدقة لغوية. WRITE: تلخيص أسباب فشل الحماية الفيدرالية.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson32Cards,
  ...L2_S4_SCOPE
};

// Lesson 33: Oral Expression — Formal Speeches & Presentations (p.57)
export const l2s4Lesson33Cards = createCards(
  'l2s4_w11_l33',
  'Comprehension and oral expression (S4) — Oral Expression: Speeches and formal presentations [OFFICIAL | p.57]',
  [
    'Delivering a formal academic presentation requires clear macro-structural signaling: introduction, methodology, findings, and conclusion.',
    'Speakers command audience engagement through steady eye contact, confident posture, and open hand gestures.',
    'Signposting language like turning now to our empirical results indicates transitions between conceptual sections.',
    'Slide design must avoid text clutter, prioritizing high-impact charts, key terms, and visual schematics.',
    'Vocal rate should remain measured at roughly one hundred and thirty words per minute during formal presentations.',
    'Handling question-and-answer sessions effectively involves active listening, paraphrasing inquiries politely, and providing concise responses.'
  ],
  'Listen to the postgraduate presentation opening and note how the speaker establishes relevance and previews the talk.',
  'Good morning, distinguished members of the examination committee and colleagues. Today, I have the honor of presenting the findings of our two-year research project on corpus-based syntactic parsing in Algerian bilingual classrooms. In this presentation, I will address three core areas: first, the sociolinguistic profile of our participant sample; second, the frequency of code-switching markers; and finally, the pedagogical implications for textbook design. Turning now to our first slide, let us examine the demographic distribution of our research schools.',
  'Analyze how an academic presenter addresses a challenging question from an audience member with professional poise.',
  'When an audience member questioned the reliability of her statistical sample, the presenter responded calmly. Thank you for that perceptive question, professor. You are entirely correct that our sample was drawn primarily from urban secondary schools. In our methodology chapter, we explicitly acknowledge this demographic limitation. In our upcoming grant phase, we are expanding our data collection to include four rural districts to test whether our findings replicate in less densely populated areas. The examiner nodded approvingly at her poised, evidence-based response.',
);

export const l2s4Lesson33: Lesson = {
  id: 'l2s4_w11_l33',
  name: 'الدرس 33 (S4 • الأسبوع 11 / الحصة 3): Oral Expression — الخطب والعروض الأكاديمية الرسمية Speeches & Presentations',
  category: 'English Licence • L2 • S4',
  icon: '🎙️',
  description: 'Comprehension and oral expression (S4) — Oral Expression: Speeches and formal presentations [OFFICIAL | p.57] • بنية العرض الأكاديمي، إشارات الانتقال (Signposts)، وإدارة جلسات الأسئلة والأجوبة (Q&A).',
  academicModule: 'Comprehension and oral expression (S4) — Formal Presentations & Speeches',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Oral Expression p.57)',
  grammarNotes: 'عبارات التقديم الرسمي: signposting phrases, pacing, eye contact, handling Q&A.',
  practiceTip: 'HEAR: الاستماع لعرض علمي رسمي. SAY: إلقاء مقدمة بحثية في دقيقتين مع لغة الجسد. WRITE: إعداد مخطط شرائح عرض لعشر دقائق.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson33Cards,
  ...L2_S4_SCOPE
};

// Lesson 34: Reading — Rhetorical & Visual Argument Analysis (p.62)
export const l2s4Lesson34Cards = createCards(
  'l2s4_w12_l34',
  'Reading and Text Analysis (S4) — Analysing arguments rhetorically, Analysing visual arguments [OFFICIAL | p.62]',
  [
    'Rhetorical analysis examines how an author deploys language to achieve specific persuasive outcomes on a target audience.',
    'Visual argument analysis investigates how layout, iconography, perspective, and color palettes reinforce conceptual claims.',
    'Critical readers identify the rhetorical situation: author, purpose, audience, genre, and socio-historical context.',
    'Juxtaposition in visual arguments places contrasting elements side by side to stimulate intellectual or emotional tension.',
    'Analyzing visual graphs requires scrutinizing scale baselines, truncated axes, and selective data clustering designed to mislead.',
    'A comprehensive rhetorical essay evaluates whether the chosen stylistic strategies align harmoniously with the author\'s declared objective.'
  ],
  'Examine the rhetorical analysis of an environmental public campaign poster in the media analysis text below.',
  'In their critique of a global clean energy campaign, the analysts explored the visual argument embedded in a minimalist poster. The graphic featured an hourglass where the upper chamber contained melting glaciers and the lower bulb held encroaching sea waters flooding a coastal metropolis. The accompanying caption read every second counts towards tomorrow. By synthesizing the ancient metaphor of time running out with dramatic climate imagery, the visual argument exerted immediate visceral persuasion, compelling the viewer to support renewable energy policies.',
  'Analyze how an author\'s rhetorical choices in a scholarly journal article construct an authoritative scientific persona.',
  'In the introduction of her sociolinguistic monograph, the author carefully crafts an authoritative academic ethos. She avoids dogmatic assertions, favoring epistemic modal verbs like suggests, indicates, and appears to corroborate. By framing her conclusions cautiously within statistical confidence intervals, she conveys scientific modesty and intellectual rigor. This rhetorical restraint enhances her credibility among peer reviewers far more effectively than aggressive polemical language.',
);

export const l2s4Lesson34: Lesson = {
  id: 'l2s4_w12_l34',
  name: 'الدرس 34 (S4 • الأسبوع 12 / الحصة 1): Reading & Text Analysis — التحليل البلاغي والحجاج البصري Rhetorical & Visual Analysis',
  category: 'English Licence • L2 • S4',
  icon: '👁️',
  description: 'Reading and Text Analysis (S4) — Analysing arguments rhetorically, Analysing visual arguments [OFFICIAL | p.62] • تفكيك الموقف البلاغي والحجاج البصري، تحليل الملصقات والرسوم البيانية.',
  academicModule: 'Reading and Text Analysis (S4) — Rhetorical & Visual Analysis',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Reading p.62)',
  grammarNotes: 'مفاهيم التحليل البلاغي: rhetorical situation, visual argument, epistemic modals, juxtaposition.',
  practiceTip: 'HEAR: الاستماع لتحليل بلاغي لملصق توعوي. SAY: شرح الصورة البلاغية شفوياً. WRITE: تحليل ملصق علمي في فقرة من 5 أسطر.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson34Cards,
  ...L2_S4_SCOPE
};

// Lesson 35: Phonetics — American vs British Pronunciation (p.59)
export const l2s4Lesson35Cards = createCards(
  'l2s4_w12_l35',
  'Linguistics and Phonetics (S4) — Phonetics: American vs English pronunciation [OFFICIAL | p.59]',
  [
    'General American and British Received Pronunciation exhibit systematic divergences across segmental phonology and prosody.',
    'Rhoticity represents the most prominent distinction: General American pronounces post-vocalic r, whereas RP is non-rhotic.',
    'Flapping or tapping in American English converts intervocalic alveolar plosives /t/ and /d/ into an alveolar tap [ɾ], as in butter.',
    'The broad A vowel shift in RP pronounces words like bath and fast with /ɑː/, whereas General American utilizes the front vowel /æ/.',
    'RP retains the open back rounded vowel /ɒ/ in pot and lot, which unrounds to /ɑː/ in General American via the lot-cloth split.',
    'Yod-dropping occurs in General American after alveolar consonants, pronouncing tune as /tuːn/ rather than British /tjuːn/.'
  ],
  'Examine the phonetic comparison table contrasting General American (GA) and Received Pronunciation (RP) transcriptions.',
  'When transcribing cross-dialectal English utterances, phoneticians document predictable phonological divergences between British and American standards. In RP, the word water is transcribed as /ˈwɔːtə/, featuring an open back vowel, an unvoiced alveolar plosive, and a non-rhotic schwa coda. In General American, the same lexical item is transcribed as /ˈwɑːt̬ər/ or /ˈwɔːt̬ər/, characterized by an alveolar tap and an r-colored vowel. Recognizing these systematic shifts allows university students to comprehend diverse international English media.',
  'Analyze how stress placement diverges between British and American varieties in words borrowed from French.',
  'A fascinating prosodic divergence between British and American English manifests in loanwords borrowed from French. British Received Pronunciation typically places primary stress on the initial syllable, as in ballet /ˈbæleɪ/, garage /ˈɡærɑːʒ/, and address /ˈædres/. Conversely, General American tends to retain end-stress on the final syllable: ballet /bæˈleɪ/, garage /ɡəˈrɑːʒ/, and address /əˈdres/. These systematic stress rules reflect differing historical assimilation patterns across the Atlantic.',
);

export const l2s4Lesson35: Lesson = {
  id: 'l2s4_w12_l35',
  name: 'الدرس 35 (S4 • الأسبوع 12 / الحصة 2): Phonetics — المقارنة الصوتية بين الإنجليزية الأمريكية والبريطانية American vs British',
  category: 'English Licence • L2 • S4',
  icon: '🗣️',
  description: 'Linguistics and Phonetics (S4) — Phonetics: American vs English pronunciation [OFFICIAL | p.59] • مقارنة الصواتة: الراء اللاحقة (Rhoticity)، نقر التاء (Flapping)، صائت (Bath) وحذف الياء (Yod-dropping).',
  academicModule: 'Phonetics (S4) — American vs British Pronunciation',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Phonetics p.59)',
  grammarNotes: 'الفروق الصوتية: rhotic vs non-rhotic, alveolar tap [ɾ], yod-dropping, lot-cloth split.',
  practiceTip: 'HEAR: الاستماع لمقارنة صوتية بين اللهجتين. SAY: نطق (water, car, bath, tune) باللكنتين. WRITE: نسخ صوتيمي لكلمتين باللكنتين.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson35Cards,
  ...L2_S4_SCOPE
};

// Lesson 36: Study Skills — Theme Selection & Narrowing Down (p.61)
export const l2s4Lesson36Cards = createCards(
  'l2s4_w12_l36',
  'Study skills (S4) — Theme selection & narrowing down through classroom discussion [OFFICIAL | p.61]',
  [
    'Selecting an authentic academic research theme requires balancing intellectual curiosity with the availability of scholarly resources.',
    'Broad topics like English language education must be systematically narrowed down to manageable research questions.',
    'Techniques for narrowing a topic include applying geographic boundaries, demographic parameters, time intervals, and specific theories.',
    'Classroom peer discussion tests whether a proposed research topic possesses sufficient analytical depth and methodological viability.',
    'A focused research question should be clear, complex, concise, and capable of generating verifiable empirical answers.',
    'Formulating a viable research proposal early prevents thesis abandonment and cognitive disorientation in later terms.'
  ],
  'Examine the student\'s topic narrowing exercise from a general domain to a viable Licence thesis question.',
  'During the departmental research methodology workshop, the student began with the broad domain of bilingualism in Algeria. Through structured peer feedback, she applied the funnel technique to narrow her focus. Step one: narrowed by demographic group to secondary school students in Aflou. Step two: narrowed by linguistic skill to spoken communicative fluency. Step three: narrowed by theoretical framework to task-based language teaching. Her final research question emerged as: To what extent does task-based instruction enhance oral communicative willingness among secondary learners in Aflou? This precise question formed a viable empirical project.',
  'Analyze how brainstorming and mind-mapping techniques identify unexamined gaps in published academic literature.',
  'When preparing research paper proposals, undergraduate researchers utilize conceptual mind maps to chart existing literature. By clustering published studies around major theoretical nodes, students visualize which areas are heavily saturated with research and which remain under-investigated. Identifying an empirical gap—such as a lack of qualitative interview data from rural schools—provides the student with a compelling rationale for their proposed study, ensuring originality and scholarly contribution.',
);

export const l2s4Lesson36: Lesson = {
  id: 'l2s4_w12_l36',
  name: 'الدرس 36 (S4 • الأسبوع 12 / الحصة 3): Study Skills — اختيار الموضوع البحثي وحصره Theme Selection & Narrowing',
  category: 'English Licence • L2 • S4',
  icon: '🎯',
  description: 'Study skills (S4) — Theme selection & narrowing down through classroom discussion [OFFICIAL | p.61] • تقنيات حصر الموضوع البحثي (Funnel Technique)، صياغة السؤال الإشكالي واكتشاف الفجوات العلمية.',
  academicModule: 'Study skills (S4) — Research Topic Selection & Narrowing',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Study Skills p.61)',
  grammarNotes: 'مهارات حصر البحث: funnel technique, empirical gap, research question criteria, feasibility test.',
  practiceTip: 'HEAR: الاستماع لجلسة عصف ذهني لحصر موضوع. SAY: نطق سؤال إشكالي محكم. WRITE: حصر موضوع عام في 3 خطوات وصولاً لسؤال بحثي.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson36Cards,
  ...L2_S4_SCOPE
};

// Lesson 37: Civilisation — The U.S. Government (p.64)
export const l2s4Lesson37Cards = createCards(
  'l2s4_w13_l37',
  'Civilisations of the Target Language (S4) — The U.S Government [OFFICIAL | p.64]',
  [
    'The United States government is structured as a constitutional federal republic based on the separation of three powers.',
    'The legislative branch (Congress) consists of the Senate and House of Representatives and enacts federal statutory laws.',
    'The executive branch, led by the President, enforces statutory laws, directs foreign policy, and commands the armed forces.',
    'The judicial branch, headed by the Supreme Court, exercises judicial review to interpret laws and ensure constitutional compliance.',
    'The system of checks and balances prevents any single governmental branch from accumulating tyrannical or unchecked authority.',
    'Federalism allocates distinct sovereign jurisdictions between the national federal government and individual state authorities.'
  ],
  'Examine the constitutional mechanism of checks and balances operating among the three federal branches of government.',
  'The architects of the United States Constitution designed an intricate system of checks and balances to forestall authoritarian consolidation. While Congress possesses the constitutional power to draft and pass federal legislation, the President holds the authority to veto congressional bills. However, Congress can override a presidential veto with a two-thirds supermajority in both chambers. Concurrently, the independent Supreme Court holds the power of judicial review to invalidate both executive orders and congressional statutes deemed unconstitutional. This dynamic equilibrium preserves republican liberty.',
  'Analyze the principle of federalism and the division of powers between Washington and the fifty individual states.',
  'Federalism forms a cornerstone of American governance, dividing sovereignty between the central national government in Washington and individual state governments. Under the Tenth Amendment, all powers not explicitly delegated to the federal government by the Constitution are reserved to the states or to the people. Consequently, individual states oversee local police powers, public education curricula, election administration, and public health codes, creating a decentralized constitutional laboratory across fifty states.',
);

export const l2s4Lesson37: Lesson = {
  id: 'l2s4_w13_l37',
  name: 'الدرس 37 (S4 • الأسبوع 13 / الحصة 1): Civilisation — نظام الحكم الأمريكي وفصل السلطات The U.S. Government',
  category: 'English Licence • L2 • S4',
  icon: '🏛️',
  description: 'Civilisations of the Target Language (S4) — The U.S Government [OFFICIAL | p.64] • السلطات الثلاث (التشريعية والتنفيذية والقضائية)، نظام الضوابط والتوازنات (Checks and Balances) والفيدرالية.',
  academicModule: 'Civilisations of the Target Language (S4) — The U.S. Government',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Civilisation p.64)',
  grammarNotes: 'مصطلحات نظام الحكم: separation of powers, checks and balances, judicial review, federalism, bicameral.',
  practiceTip: 'HEAR: الاستماع لشرح هيكل الحكومة الفيدرالية. SAY: نطق اختصاصات الفروع الثلاثة. WRITE: تلخيص آلية الفيتو ونقضه.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson37Cards,
  ...L2_S4_SCOPE
};

// Lesson 38: Digital Literacy — Digital Identity and Well-Being (p.63)
export const l2s4Lesson38Cards = createCards(
  'l2s4_w13_l38',
  'Digital Literacy (S4) — Digital identity and well being [OFFICIAL | p.63]',
  [
    'Digital identity encompasses the cumulative online footprint, behavioral metrics, and reputational profile generated by user activities.',
    'Maintaining digital well-being requires managing screen time intentionally to prevent cognitive fatigue and social isolation.',
    'Undergraduates protect their academic reputation by curating professional scholarly personas on networks like ResearchGate and LinkedIn.',
    'Algorithmic feedback loops and constant notifications can trigger cognitive stress, diminishing deep analytical concentration.',
    'Cybersecurity literacy mandates deploying strong passphrases, recognizing phishing scams, and managing privacy permission settings.',
    'Ethical digital citizens cultivate constructive online empathy while avoiding toxic polarization across social media platforms.'
  ],
  'Examine the university guidelines on digital well-being and managing cognitive load in online learning environments.',
  'Higher education institutions increasingly recognize the psychological impact of constant digital connectivity on student well-being. Excessive screen exposure without structured offline breaks induces cognitive fatigue and sleep disruption, directly impairing long-term memory consolidation. Universities recommend deliberate digital hygiene routines, including thirty-minute screen-free intervals during revision, configuring notification filters, and balancing digital research with physical textbook reading to sustain optimal academic productivity.',
  'Analyze how professional digital identity management enhances postgraduate academic and employment prospects.',
  'In the contemporary academic job market, an applicant\'s digital footprint serves as an informal portfolio of competence. Scholars who maintain updated institutional profiles, share open-access conference preprints, and engage courteously in scholarly discussions project high professional credibility. Conversely, indiscreet personal postings on public platforms can permanently compromise employment prospects. Students must understand that digital identity is an enduring permanent archive.',
);

export const l2s4Lesson38: Lesson = {
  id: 'l2s4_w13_l38',
  name: 'الدرس 38 (S4 • الأسبوع 13 / الحصة 2): Digital Literacy — الهوية الرقمية والصحة النفسية في الفضاء الإلكتروني Digital Identity',
  category: 'English Licence • L2 • S4',
  icon: '🛡️',
  description: 'Digital Literacy (S4) — Digital identity and well being [OFFICIAL | p.63] • إدارة البصمة الرقمية، التوازن الصحي مع الشاشات، الأمن السيبراني وبناء الملف المهني الأكاديمي.',
  academicModule: 'Digital Literacy (S4) — Digital Identity & Well-Being',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Digital Literacy p.63)',
  grammarNotes: 'مصطلحات السلامة الرقمية: digital footprint, digital well-being, cognitive load, cyber hygiene.',
  practiceTip: 'HEAR: الاستماع لإرشادات العافية الرقمية. SAY: نطق نصائح الأمان الإلكتروني. WRITE: كتابة خطة إدارة البصمة الرقمية الأكاديمية.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson38Cards,
  ...L2_S4_SCOPE
};

// Lesson 39: Written Expression — Exam Essay: Evaluate & To What Extent (p.56)
export const l2s4Lesson39Cards = createCards(
  'l2s4_w13_l39',
  'Comprehension and written expression (S4) — Answering essay and exam questions with: evaluate, to what extent [OFFICIAL | p.56]',
  [
    'Exam prompts using evaluate demand weighing the relative merits and flaws of a theoretical model against defined academic criteria.',
    'Prompts asking to what extent command measuring the degree of validity or limitation of a claim rather than giving a simple yes or no.',
    'A nuanced thesis statement in response to to what extent establishes a qualified stance, such as while largely valid, significant limits remain.',
    'Evaluating requires supporting positive appraisal with empirical evidence while methodically analyzing known shortcomings.',
    'The body paragraphs should balance affirmative proofs with critical counter-evidence in a structured dialectical progression.',
    'The conclusion delivers an authoritative final judgment that synthesizes the competing evaluations into an overarching assessment.'
  ],
  'Examine the model examination answer responding to the prompt: To what extent is behaviourism applicable to foreign language teaching?',
  'Prompt: To what extent does Skinnerian behaviourism provide a viable model for modern foreign language instruction? In his examination essay, the student constructs a balanced evaluation. He acknowledges that behaviourist stimulus-response drilling remains partially effective for foundational pronunciation drills and memorizing irregular verb paradigms. However, he demonstrates that behaviourism fails completely to explain creative sentence production and authentic pragmatic communication. His essay concludes that while behaviorist techniques retain localized utility for mechanical repetition, cognitive communicative approaches must govern communicative syllabus design.',
  'Analyze how an advanced candidate structures a paragraph evaluating the explanatory adequacy of a linguistic theory.',
  'When evaluating Chomsky\'s Standard Theory of syntax, the candidate adopts a disciplined evaluative framework. She first outlines the immense descriptive power of phrase structure rules in generating grammatical surface forms. She then introduces empirical limitations, citing psycholinguistic studies showing that human sentence processing is influenced by semantic context and word frequency, which pure syntactic models cannot accommodate. By juxtaposing theoretical elegance against empirical cognitive data, the student delivers a mature scholarly evaluation.',
);

export const l2s4Lesson39: Lesson = {
  id: 'l2s4_w13_l39',
  name: 'الدرس 39 (S4 • الأسبوع 13 / الحصة 3): Written Expression — صياغة إجابة التقييم: Evaluate & To What Extent',
  category: 'English Licence • L2 • S4',
  icon: '📊',
  description: 'Comprehension and written expression (S4) — Answering essay and exam questions with: evaluate, to what extent [OFFICIAL | p.56] • الإجابة عن أسئلة التقييم وبيان المدى، الموازنة الجدلية بين المزايا والمآخذ.',
  academicModule: 'Comprehension and written expression (S4) — Evaluative Exam Essay Writing',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Written Expression p.56)',
  grammarNotes: 'صيغ التقييم والتحفظ: to what extent, evaluate the merits, qualified thesis, dialectical synthesis.',
  practiceTip: 'HEAR: الاستماع لتحليل إجابة امتحانية تقييمية. SAY: نطق الأطروحة المتحفظة بطلاقة. WRITE: صياغة إجابة لسؤال (To what extent).',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson39Cards,
  ...L2_S4_SCOPE
};

// Lesson 40: Literature — Comparative Literary Commentary (p.60)
export const l2s4Lesson40Cards = createCards(
  'l2s4_w14_l40',
  'Study of Literary Texts (S4) — To write a simple literary commentary on the studied texts [OFFICIAL | p.60]',
  [
    'A literary commentary performs a close textual analysis of an excerpt, examining how literary form generates thematic meaning.',
    'Commentary begins with situational context: identifying the author, historical movement, speaker, and narrative position.',
    'Close reading scrutinizes word choice, figurative tropes, sentence syntax, and sonic devices within the designated passage.',
    'The commentary explores how specific stylistic choices reflect overarching aesthetic shifts from Romanticism toward Realism.',
    'Claims about character motivation or thematic motifs must be substantiated by direct line citations from the literary text.',
    'The synthesis evaluates how the excerpt illuminates the broader philosophical vision of nineteenth-century American literature.'
  ],
  'Examine the model literary commentary comparing a romantic passage by Washington Irving with a realist excerpt by Mark Twain.',
  'In juxtaposing Irving\'s descriptive prose with Mark Twain\'s Mississippi river narrative, the literary commentary illuminates a seismic aesthetic revolution. Irving bathes the Catskill wilderness in an atmospheric haze of sublime romantic enchantment, utilizing elevated Latinate vocabulary and flowing periodic sentences. Twain, in contrast, anchors Huck\'s river experience in precise sensory realism: the smell of river mud, the sound of steam whistles, and the unvarnished cadence of southern dialect. Through close stylistic comparison, the student traces the maturation of American letters from romantic European emulation to vibrant indigenous realism.',
  'Analyze how a literary commentary deconstructs Edgar Allan Poe\'s use of auditory imagery in gothic fiction.',
  'In analyzing the climax of The Fall of the House of Usher, the commentary focuses on Poe\'s escalating acoustic orchestration. The narrator reads an ancient chivalric romance aloud while Roderick Usher whispers in terror that he has buried his sister alive. Poe synchronizes the fictional sounds of the romance—cracking wood, screeching metal—with real subterranean noises echoing from the vault. The commentary demonstrates how Poe uses acoustic counterpoint to fuse psychological guilt with supernatural horror.',
);

export const l2s4Lesson40: Lesson = {
  id: 'l2s4_w14_l40',
  name: 'الدرس 40 (S4 • الأسبوع 14 / الحصة 1): Literature — التعليق الأدبي المنهجي: من الرومانسية إلى الواقعية Literary Commentary',
  category: 'English Licence • L2 • S4',
  icon: '📜',
  description: 'Study of Literary Texts (S4) — To write a simple literary commentary on the studied texts [OFFICIAL | p.60] • منهجية التعليق الأدبي، القراءة الدقيقة (Close Reading)، وتطور الأدب الأمريكي من الرومانسية إلى الواقعية.',
  academicModule: 'Study of Literary Texts (S4) — Literary Commentary Methodology',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Literature p.60)',
  grammarNotes: 'أساليب التعليق الأدبي: close reading, textual evidence, thematic synthesis, aesthetic evolution.',
  practiceTip: 'HEAR: الاستماع لتعليق أدبي مقارن. SAY: نطق الملاحظات النقدية بأسلوب أدبي رفيع. WRITE: كتابة تعليق أدبي على مقتطف من 6 أسطر.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson40Cards,
  ...L2_S4_SCOPE
};

// Lesson 41: Linguistics — Comparative Paradigm Review (p.59)
export const l2s4Lesson41Cards = createCards(
  'l2s4_w14_l41',
  'Linguistics and Phonetics (S4) — Schools of Linguistics: Saussure, Chomsky, Halliday [OFFICIAL | p.59]',
  [
    'Comparing the three major schools of linguistics illuminates the intellectual evolution of modern language sciences.',
    'Saussurean Structuralism defines language as an autonomous social semiotic system governed by relational differences.',
    'Chomskyan Mentalism redefines language as an innate biological faculty residing within individual human cognitive architecture.',
    'Hallidayan Functionalism conceptualizes language as a dynamic communicative resource shaped by social context and purpose.',
    'While Chomsky prioritizes idealized competence, Halliday emphasizes contextualized sociolinguistic performance and register.',
    'Understanding all three paradigms equips linguists to apply structural, cognitive, or functional methodologies to research questions.'
  ],
  'Examine the comparative epistemological matrix contrasting Saussure, Chomsky, and Halliday in the linguistics handbook.',
  'The evolution of twentieth-century linguistics represents a profound epistemological dialogue among three intellectual giants. Ferdinand de Saussure liberated linguistics from historical philology by establishing synchronic structural analysis. Decades later, Noam Chomsky launched the cognitive revolution, demonstrating that language cannot be understood without modeling innate human mental architecture. Finally, M.A.K. Halliday bridged the divide by insisting that grammatical form is inseparable from social function and communicative register. Together, these three paradigms form the indispensable foundation for all modern language research.',
  'Analyze how each of the three linguistic schools conceptualizes the relationship between the sentence and society.',
  'In analyzing the relationship between language and society, each school offers distinct insights. For early structuralists, society is the collective depository of langue, providing an objective system beyond any individual speaker. For generative mentalists, society is secondary to the universal biological endowment of Universal Grammar shared across the species. For systemic functionalists, language and social structure are co-constitutive; the sentence exists precisely to enact interpersonal relationships and represent social experience.',
);

export const l2s4Lesson41: Lesson = {
  id: 'l2s4_w14_l41',
  name: 'الدرس 41 (S4 • الأسبوع 14 / الحصة 2): Linguistics — مقارنة المدارس اللسانية الكبرى: دوسوسير، تشومسكي، وهاليداي',
  category: 'English Licence • L2 • S4',
  icon: '🌐',
  description: 'Linguistics and Phonetics (S4) — Schools of Linguistics: Saussure, Chomsky, Halliday [OFFICIAL | p.59] • الموازنة الإبستمولوجية بين المدارس اللسانية الثلاث (البنيوية والعقلية والوظيفية).',
  academicModule: 'Linguistics (S4) — Comparative Linguistic Paradigms',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Linguistics p.59)',
  grammarNotes: 'مقارنة المدارس: structuralism vs mentalism vs functionalism, epistemology of language.',
  practiceTip: 'HEAR: الاستماع لمحاضرة مقارنة بين تشومسكي وهاليداي. SAY: تلخيص الفروق الجوهرية شفوياً. WRITE: إعداد جدول مقارنة بين النظريات الثلاث.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson41Cards,
  ...L2_S4_SCOPE
};

// Lesson 42: Study Skills — Oral Defense & Slide Design (p.61)
export const l2s4Lesson42Cards = createCards(
  'l2s4_w14_l42',
  'Study skills (S4) — Oral presentation [OFFICIAL | p.61]',
  [
    'Defending an academic research proposal requires presenting complex empirical hypotheses concisely before an expert committee.',
    'Effective slide design adheres to the 6x6 rule: maximum six bullet lines with no more than six words per line.',
    'Speakers maintain confident composure when responding to rigorous critiques by acknowledging insights and citing supporting data.',
    'Rehearsing with digital timers ensures that presentations conclude punctually within allotted conference time limits.',
    'Non-verbal communication like upright posture, purposeful movement, and vocal modulation reinforces intellectual presence.',
    'Concluding an oral defense involves thanking the committee courteously and expressing readiness for subsequent discussion.'
  ],
  'Examine the university guidelines for defending undergraduate research proposals before faculty juries.',
  'In the University Centre of Aflou Licence program, defending a final-year research proposal is a pivotal academic milestone. Candidates are allocated fifteen minutes to present their literature review, methodological framework, and data collection timeline. Successful candidates avoid reading verbatim from projection screens, engaging the jury with direct eye contact and clear signposts. When addressing jury inquiries, candidates demonstrate scientific humility, defending their theoretical assumptions with peer-reviewed references while welcoming constructive pedagogical feedback.',
  'Analyze the principles of visual slide design that eliminate cognitive overload during scientific presentations.',
  'Cognitive load theory provides essential guidelines for designing academic presentation slides. Cluttered slides filled with dense paragraphs force audience members to read text while simultaneously trying to listen to the speaker, resulting in cognitive interference and poor retention. By deploying minimalist slides featuring high-resolution conceptual diagrams, single bold keywords, and contrasting clean typographies, the presenter directs auditory focus where it belongs: on the spoken scholarly argument.',
);

export const l2s4Lesson42: Lesson = {
  id: 'l2s4_w14_l42',
  name: 'الدرس 42 (S4 • الأسبوع 14 / الحصة 3): Study Skills — الدفاع الشفوي وتصميم العروض التقديمية Oral Defense',
  category: 'English Licence • L2 • S4',
  icon: '📊',
  description: 'Study skills (S4) — Oral presentation [OFFICIAL | p.61] • مهارات الدفاع الشفوي أمام لجنة التحكيم، تصميم الشرائح الأكاديمية وإدارة الوقت والتواصل غير اللفظي.',
  academicModule: 'Study skills (S4) — Academic Oral Defense',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Study Skills p.61)',
  grammarNotes: 'أساليب الدفاع: cognitive load reduction, 6x6 slide rule, jury interaction, non-verbal presence.',
  practiceTip: 'HEAR: الاستماع لنموذج دفاع عن مذكرة. SAY: إلقاء خاتمة الدفاع أمام اللجنة. WRITE: تصميم مخطط لـ 5 شرائح عرض.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson42Cards,
  ...L2_S4_SCOPE
};

// Lesson 43: Grammar — Comprehensive Syntax & Sentence Mastery (p.58)
export const l2s4Lesson43Cards = createCards(
  'l2s4_w15_l43',
  'Grammar (S4) — Conjunctions, Clauses, Sentences, Parallelism, Punctuation [OFFICIAL | p.58]',
  [
    'Advanced syntactic mastery synthesizes clauses, parallel constructions, and accurate punctuation into sophisticated prose.',
    'Subordinate adverbial clauses positioned initially must be set off with commas to delineate dependent background information.',
    'Non-restrictive relative clauses require enclosing commas because they supply supplementary parenthetical commentary.',
    'Correlative conjunctions like not only but also demand absolute syntactic balance across both coordinated elements.',
    'Eliminating dangling modifiers ensures that descriptive participial phrases attach unambiguously to the intended grammatical subject.',
    'Rigorous sentence editing enhances clarity, eliminates wordiness, and ensures compliance with academic publishing standards.'
  ],
  'Examine the syntax editing passage and identify how eliminating dangling modifiers restores grammatical precision.',
  'During her final manuscript proofreading, the researcher scrutinized her draft for syntactic ambiguities. In one instance, she had written: Having completed the survey, the data was analyzed using statistical software. This formulation created a dangling modifier, suggesting absurdly that the data itself completed the survey. She promptly corrected the sentence to read: Having completed the survey, the researchers analyzed the data using statistical software, ensuring that the participial modifier correctly attached to the human agent.',
  'Analyze how combining varied clause structures creates an authoritative and compelling scholarly conclusion.',
  'In the concluding paragraph of an academic journal submission, syntactic architecture directly mirrors intellectual authority. By deploying a balanced combination of compound-complex sentences that articulate nuanced theoretical qualifications, followed by a resolute simple sentence that delivers a definitive factual finding, the author demonstrates both scholarly sophistication and communicative clarity. This syntactic mastery distinguishes novice writing from mature academic prose.',
);

export const l2s4Lesson43: Lesson = {
  id: 'l2s4_w15_l43',
  name: 'الدرس 43 (S4 • الأسبوع 15 / الحصة 1): Grammar — الإتقان التركيبي الشامل وبناء الجملة الأكاديمية Syntax Mastery',
  category: 'English Licence • L2 • S4',
  icon: '🏗️',
  description: 'Grammar (S4) — Conjunctions, Clauses, Sentences, Parallelism, Punctuation [OFFICIAL | p.58] • المراجعة التركيبية الشاملة: ضبط الجمل المعقدة، التخلص من الزوائد والشوائب، ودقة الترقيم الأكاديمي.',
  academicModule: 'Grammar (S4) — Advanced Syntactic Mastery',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Grammar p.58)',
  grammarNotes: 'الإتقان التركيبي: dangling modifiers, non-restrictive relative clauses, correlative symmetry, syntactic editing.',
  practiceTip: 'HEAR: الاستماع لنص أكاديمي محكم الصياغة. SAY: نطق الجمل الطويلة بتنغيم متسق. WRITE: تصحيح فقرة تتضمن 4 أخطاء تركيبية.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson43Cards,
  ...L2_S4_SCOPE
};

// Lesson 44: Civilisation — Constitutional Governance & Modern Institutions (p.64)
export const l2s4Lesson44Cards = createCards(
  'l2s4_w15_l44',
  'Civilisations of the Target Language (S4) — The U.S Government: Institutions & Constitutional Evolution [OFFICIAL | p.64]',
  [
    'The evolution of the United States government reflects continuous constitutional adaptations to economic and social transformations.',
    'The Bill of Rights guarantees fundamental civil liberties including freedom of speech, the press, assembly, and due process.',
    'Supreme Court jurisprudence continually interprets constitutional principles to address contemporary digital privacy and civic rights.',
    'The Electoral College system balances popular voting outcomes with state-level federal representation in presidential elections.',
    'Congressional committee structures exercise vital legislative oversight over executive branch regulatory departments.',
    'Studying American institutional governance illuminates the enduring global dialogue regarding democratic representation and the rule of law.'
  ],
  'Examine the landmark Supreme Court decision in Marbury v. Madison and its establishment of judicial review.',
  'Decided in 1803 under Chief Justice John Marshall, Marbury v. Madison established the foundational doctrine of judicial review in American constitutional law. Marshall ruled that the Constitution is the supreme law of the land, and that it is emphatically the province and duty of the judicial department to declare what the law is. By asserting the Supreme Court\'s authority to strike down acts of Congress that conflict with constitutional principles, Marshall elevated the judiciary into a truly co-equal branch of national governance.',
  'Analyze how the Bill of Rights protects fundamental civil liberties against executive and legislative encroachment.',
  'Ratified in 1791 to assuage Anti-Federalist fears of centralized tyranny, the first ten amendments to the United States Constitution constitute the Bill of Rights. These provisions erect formidable legal barriers against state overreach, enshrining religious freedom, freedom of speech and the press, protection against unreasonable searches, and the guarantee of a fair and public trial. Studying these constitutional safeguards provides students with essential comparative insights into modern international human rights frameworks.',
);

export const l2s4Lesson44: Lesson = {
  id: 'l2s4_w15_l44',
  name: 'الدرس 44 (S4 • الأسبوع 15 / الحصة 2): Civilisation — التطور الدستوري والمؤسسات الأمريكية الحديثة Constitutional Governance',
  category: 'English Licence • L2 • S4',
  icon: '⚖️',
  description: 'Civilisations of the Target Language (S4) — The U.S Government [OFFICIAL | p.64] • وثيقة الحقوق (Bill of Rights)، المراجعة القضائية في ماربوري ضد ماديسون، وتطور المؤسسات الديمقراطية.',
  academicModule: 'Civilisations of the Target Language (S4) — Constitutional Institutions',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Civilisation p.64)',
  grammarNotes: 'المصطلحات الدستورية: Bill of Rights, judicial review, Marbury v. Madison, due process, civil liberties.',
  practiceTip: 'HEAR: الاستماع لشرح قضية ماربوري ضد ماديسون. SAY: نطق المبادئ الدستورية بوضوح. WRITE: تلخيص أثر الرقابة القضائية على توازن السلطات.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson44Cards,
  ...L2_S4_SCOPE
};

// Lesson 45: Written Expression — S4 Capstone Exam Essay (p.56)
export const l2s4Lesson45Cards = createCards(
  'l2s4_w15_l45',
  'Comprehension and written expression (S4) — Answering essay and exam questions: 5-paragraph essay, synthesize [OFFICIAL | p.56]',
  [
    'The capstone 5-paragraph argumentative examination essay demonstrates mastery over thesis design, evidence integration, and academic style.',
    'The introductory paragraph hooks the reader, defines essential terms, and culminates in a clear, arguable 3-point thesis statement.',
    'Each developmental body paragraph opens with a focused topic claim directly linked to a specific thesis variable.',
    'Evidence is introduced with appropriate academic attributions, followed by thorough analytical explanation rather than passive summary.',
    'The counter-argument paragraph anticipates opposing objections, concedes valid points, and delivers a rigorous, evidence-based refutation.',
    'The concluding paragraph synthesizes primary claims in fresh language, confirms the thesis, and outlines broader theoretical horizons.'
  ],
  'Examine the complete model 5-paragraph argumentative essay produced in the Semester 4 final examination.',
  'Prompt: Defend a position on whether generative artificial intelligence should be integrated into higher education writing curricula. In this exemplary examination essay, the student constructs a rigorous 5-paragraph defense. Introduction: establishes the rapid rise of AI and frames a balanced thesis arguing that guided integration enhances critical thinking while unchecked reliance degrades foundational writing skills. Body Paragraph 1: demonstrates how AI tools assist brainstorming and grammatical feedback. Body Paragraph 2: analyzes the cognitive necessity of independent drafting to cultivate neural writing pathways. Body Paragraph 3: refutes the counter-argument that AI makes human writing obsolete by proving that creative and critical judgment remains uniquely human. Conclusion: synthesizes findings and issues an inspiring pedagogical call for ethical digital integration.',
  'Analyze the final advice issued by the pedagogical committee of the University Centre of Aflou for Semester 4 candidates.',
  'As students complete Semester 4 of the English Licence program at the University Centre of Aflou, the pedagogical committee commends their academic dedication. Across fourteen weeks, you have analyzed Revolutionary American literature, mastered syntactic sentence mechanics, explored structuralist, mentalist, and functionalist linguistics, and practiced rigorous argumentative writing. Entering Year 3 (L3), you carry the critical, analytical, and communicative competencies required for specialized literature, linguistics, and methodology seminars. We wish every candidate resounding success in their examinations.',
);

export const l2s4Lesson45: Lesson = {
  id: 'l2s4_w15_l45',
  name: 'الدرس 45 (S4 • الأسبوع 15 / الحصة 3): Written Expression — ختام السداسي 4: المقال الجدلي التوليفي المتقدم S4 Capstone Essay',
  category: 'English Licence • L2 • S4',
  icon: '🎓',
  description: 'Comprehension and written expression (S4) — 5-paragraph essay, answering exam questions (analyse, discuss, justify, evaluate) [OFFICIAL | p.56] • مسك ختام السنة الثانية ليسانس (السداسي الرابع): المقال الجدلي التوليفي الخماسي الشامل.',
  academicModule: 'Comprehension and written expression (S4) — Capstone Argumentative Exam Essay',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Written Expression p.56)',
  grammarNotes: 'أساليب المقال الختامي: 5-paragraph argumentative architecture, thesis restatement, dialectical synthesis.',
  practiceTip: 'HEAR: الاستماع للكلمة الختامية للجنة البيداغوجية. SAY: نطق الأطروحة الختامية بثقة واعتزاز. WRITE: كتابة مقال جدلي متكامل من 5 فقرات.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson45Cards,
  ...L2_S4_SCOPE
};
