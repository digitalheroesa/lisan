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

// Lesson 16: Reading — Ethos, Pathos, Logos (p.62)
export const l2s4Lesson16Cards = createCards(
  'l2s4_w6_l16',
  'Reading and Text Analysis (S4) — Recognizing ethos, pathos and logos [OFFICIAL | p.62]',
  [
    'Aristotelian rhetoric categorizes persuasive appeals into ethos, pathos, and logos.',
    'Ethos establishes authorial credibility, moral character, and institutional authority.',
    'Logos persuades through rigorous logical deduction, empirical evidence, and syllogistic reasoning.',
    'Pathos engages audience emotions, values, and imaginative sympathies through evocative language.',
    'Scholarly academic discourse relies primarily on logos supported by transparent scholarly ethos.',
    'Critical readers detect when an emotional appeal masquerades as factual proof to distract from missing evidence.'
  ],
  'Identify the three rhetorical appeals in Martin Luther King\'s Letter from Birmingham Jail excerpt.',
  'When Dr. Martin Luther King Jr. drafted his famous Letter from Birmingham Jail, he orchestrated a masterclass in classical rhetoric. He established ethos by addressing his fellow clergymen with profound theological respect and shared moral values. He mobilized logos through precise historical analogies and legal distinctions between just and unjust statutory laws. Finally, he invoked poignant pathos by describing the agonizing emotional pain inflicted on African American children denied basic human dignity. This harmonized triadic appeal transformed his epistle into a timeless manifesto for civil rights.',
  'Analyze how contemporary academic science communication balances logos and ethos to overcome public skepticism.',
  'In communicating climate research to the general public, climatologists cannot rely solely on dry statistical graphs. While rigorous empirical datasets constitute the core logos of their argument, researchers must also cultivate transparent ethos by disclosing experimental methodologies and acknowledging scientific uncertainties openly. Furthermore, incorporating human-scale narratives of communities adapting to environmental changes supplies ethical pathos, motivating civic action without compromising scientific objectivity.'
);

export const l2s4Lesson16: Lesson = {
  id: 'l2s4_w6_l16',
  name: 'الدرس 16 (S4 • الأسبوع 6 / الحصة 1): Reading & Text Analysis — ثلاثية الإقناع الكلاسيكية: Ethos, Pathos & Logos',
  category: 'English Licence • L2 • S4',
  icon: '🏛️',
  description: 'Reading and Text Analysis (S4) — Recognizing ethos, pathos and logos [OFFICIAL | p.62] • تفكيك أساليب الإقناع الأرسطية: المصداقية الأخلاقية، الشحنة العاطفية، والبرهان المنطقي.',
  academicModule: 'Reading and Text Analysis (S4) — Classical Rhetoric (Ethos, Pathos, Logos)',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Reading p.62)',
  grammarNotes: 'ثلاثية أرسطو: ethos (credibility), pathos (emotion), logos (reason/logic).',
  practiceTip: 'HEAR: استماع لخطاب إقناعي كلاسيكي. SAY: نطق الحجج المنطقية بنبرة رصينة. WRITE: استخراج الحجج الثلاث من نص تاريخي.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson16Cards,
  ...L2_S4_SCOPE
};

// Lesson 17: Civilisation — Westward Expansion (p.64)
export const l2s4Lesson17Cards = createCards(
  'l2s4_w6_l17',
  'Civilisations of the Target Language (S4) — Westward Expansion [OFFICIAL | p.64]',
  [
    'Westward Expansion during the nineteenth century dramatically enlarged United States territorial borders to the Pacific coast.',
    'The 1803 Louisiana Purchase doubled the national territory and stimulated rapid continental exploration.',
    'The ideology of Manifest Destiny proclaimed that American continental expansion was divinely ordained and historically inevitable.',
    'The construction of the transcontinental railroad accelerated commerce and integrated frontier settlements into industrial markets.',
    'Expansion resulted in tragic displacement, forced migration, and military subjugation of Indigenous Native American nations.',
    'The frontier thesis articulated by Frederick Jackson Turner posited that the Western frontier forged American democratic character.'
  ],
  'Examine the historical passage on Manifest Destiny and explain how ideological rhetoric justified territorial expansion.',
  'Coined by journalist John O\'Sullivan in 1845, the phrase Manifest Destiny captured the expansionist fervor of nineteenth-century America. O\'Sullivan argued that it was the nation\'s divine mission to overspread the continent allotted by Providence for the free development of multiplying millions. This religious and nationalistic rhetoric rationalized the annexation of Texas, the Oregon boundary settlement, and the Mexican-American War. However, this aggressive expansion deepened sectional hostilities between northern and southern states over the westward spread of slavery.',
  'Analyze the devastating consequences of continental expansion on Indigenous Native American societies.',
  'The relentless westward advance of homesteaders, gold prospectors, and railroad companies exerted catastrophic pressure on Native American nations across the Great Plains. Treaties guaranteeing tribal sovereignty were repeatedly violated as federal authorities confined Indigenous peoples to increasingly constricted reservations. The systematic extermination of vast bison herds disrupted traditional nomadic livelihoods, culminating in military clashes like the Battle of the Little Bighorn and the tragic massacre at Wounded Knee.',
);

export const l2s4Lesson17: Lesson = {
  id: 'l2s4_w6_l17',
  name: 'الدرس 17 (S4 • الأسبوع 6 / الحصة 2): Civilisation — التوسع نحو الغرب وعقيدة القدر المتجلي Westward Expansion',
  category: 'English Licence • L2 • S4',
  icon: '🚂',
  description: 'Civilisations of the Target Language (S4) — Westward Expansion [OFFICIAL | p.64] • صفقة لويزيانا 1803، أيديولوجيا القدر المحتوم (Manifest Destiny)، وتهجير الشعوب الأصلية.',
  academicModule: 'Civilisations of the Target Language (S4) — Westward Expansion',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Civilisation p.64)',
  grammarNotes: 'مصطلحات التوسع: Manifest Destiny, Louisiana Purchase, frontier thesis, reservation system.',
  practiceTip: 'HEAR: الاستماع لمحاضرة عن التوسع الأمريكي. SAY: نطق المصطلحات التاريخية بطلاقة. WRITE: تلخيص أثر التوسع على التوازن السياسي الداخلي.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson17Cards,
  ...L2_S4_SCOPE
};

// Lesson 18: Phonetics — Sentence Stress & Rhythm (p.59)
export const l2s4Lesson18Cards = createCards(
  'l2s4_w6_l18',
  'Linguistics and Phonetics (S4) — Phonetics: The sentence stress, Rhythm [OFFICIAL | p.59]',
  [
    'Sentence stress assigns acoustic prominence to key words that carry the primary informative focus of an utterance.',
    'English is an isochronous, stress-timed language where intervals between stressed beats remain relatively constant.',
    'Tonic stress refers to the most prominent pitch movement and loudness occurring on the nuclear syllable in an intonation unit.',
    'Contrastive stress shifts normal sentence stress to highlight a specific lexical item in opposition to an alternative.',
    'Unstressed syllables between rhythmic beats are compressed and shortened through vowel reduction to maintain timing.',
    'Accurate mastery of English rhythm is crucial for intelligibility and natural spoken discourse cadence.'
  ],
  'Analyze how shifting the nuclear tonic stress across the sentence changes the speaker\'s pragmatic meaning.',
  'In spoken English pragmatics, moving the location of sentence stress radically alters conversational implicature without changing a single word. In the utterance I didn\'t take your book, stressing the pronoun I implies that someone else committed the act. Shifting stress to the negative contraction didn\'t asserts a vigorous denial of the accusation. Placing tonic prominence on your indicates that the speaker took a book belonging to another person. Students must master this expressive flexibility for oral dialogues.',
  'Examine the stress-timed rhythm of English verse compared to syllable-timed languages.',
  'Phonologists classify English as a stress-timed language, distinguishing it from syllable-timed languages like French and Spanish where each syllable receives roughly equal duration. In English sentences, the duration between stressed syllables remains strikingly uniform regardless of how many unstressed grammatical syllables intervene. Speakers instinctively compress function words to maintain the metrical tempo, creating the distinctive syncopated music of spoken English.',
);

export const l2s4Lesson18: Lesson = {
  id: 'l2s4_w6_l18',
  name: 'الدرس 18 (S4 • الأسبوع 6 / الحصة 3): Phonetics — نبر الجملة والإيقاع الصوتي Sentence Stress & Rhythm',
  category: 'English Licence • L2 • S4',
  icon: '🎵',
  description: 'Linguistics and Phonetics (S4) — Phonetics: The sentence stress, Rhythm [OFFICIAL | p.59] • نبر الجملة (Sentence Stress)، النبر التناقضي (Contrastive Stress)، والإيقاع المتزامن نبرياً (Stress-Timed Rhythm).',
  academicModule: 'Phonetics (S4) — Sentence Stress & Rhythm',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Phonetics p.59)',
  grammarNotes: 'الإيقاع الصوتي: stress-timed rhythm, isochrony, tonic syllable, contrastive stress.',
  practiceTip: 'HEAR: الاستماع لإيقاع الجملة الإنجليزية. SAY: نطق الجملة 4 مرات مع تحريك النبر التناقضي في كل مرة. WRITE: تحديد المقطع النغمي (Tonic Syllable).',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson18Cards,
  ...L2_S4_SCOPE
};

// Lesson 19: Literature — Edgar Allan Poe's The Fall of the House of Usher (p.60)
export const l2s4Lesson19Cards = createCards(
  'l2s4_w7_l19',
  'Study of Literary Texts (S4) — Gothic Short Story: Edgar Allan Poe\'s The Fall of the House of Usher [OFFICIAL | p.60]',
  [
    'The American Gothic short story explores psychological terror, hereditary decay, guilt, and supernatural ambiguity.',
    'Edgar Allan Poe formulated the theory of unity of effect, demanding that every word in a tale evoke a single pre-established emotional tone.',
    'In The Fall of the House of Usher, the decaying mansion serves as an objective correlative for Roderick Usher\'s deteriorating psyche.',
    'Poe employs doubling mechanisms through the physical house, the aristocratic lineage, and the fraternal bond between Roderick and Madeline.',
    'Atmospheric sensory imagery of bleak tarn waters, vaporous fungi, and vacant eye-like windows induces immediate dread.',
    'The apocalyptic collapse of the mansion into the black tarn symbolizes the terminal dissolution of an isolated, incestuous dynasty.'
  ],
  'Examine the opening paragraph of Poe\'s The Fall of the House of Usher and analyze how Poe establishes unity of effect.',
  'During the whole of a dull, dark, and soundless day in the autumn of the year, when the clouds hung oppressively low in the heavens, I had been passing alone, on horseback, through a singularly dreary tract of country. In these opening lines, Edgar Allan Poe achieves immediate gothic unity of effect through alliterative cadence and oppressive sensory descriptions. The vacant eye-like windows of the mansion gaze upon the narrator like a decomposing skull, creating an overwhelming feeling of insufferable gloom that foreshadows the psychic horror awaiting inside.',
  'Analyze the symbolic doubling between the physical mansion and the psychological state of Roderick Usher.',
  'Literary scholars emphasize that the title The Fall of the House of Usher carries a deliberate double meaning. The house denotes both the crumbling stone edifice and the ancient family bloodline. Roderick Usher suffers from hyperesthesia, a morbid acuteness of the senses that mirrors the hyper-sensitive physical structure of the mansion, which is covered in minute web-like cracks. When the premature burial of his twin sister Madeline culminates in her terrifying resurrection, Roderick\'s psychic collapse triggers the simultaneous structural disintegration of the ancestral mansion.',
);

export const l2s4Lesson19: Lesson = {
  id: 'l2s4_w7_l19',
  name: 'الدرس 19 (S4 • الأسبوع 7 / الحصة 1): Literature — القصة القوطية الأمريكية: سقوط بيت آشر لإدغار ألان بو',
  category: 'English Licence • L2 • S4',
  icon: '🏰',
  description: 'Study of Literary Texts (S4) — Gothic Short Story: Edgar Allan Poe\'s The Fall of the House of Usher [OFFICIAL | p.60] • خصائص الأدب القوطي الأمريكي، نظرية وحدة الأثر (Unity of Effect) والرمزية النفسية للبيت المتصدع.',
  academicModule: 'Study of Literary Texts (S4) — Gothic Short Story (Poe)',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Literature p.60)',
  grammarNotes: 'المصطلحات القوطية: unity of effect, gothic doubling, psychic disintegration, objective correlative.',
  practiceTip: 'HEAR: الاستماع لقراءة افتتاحية قصة بو القوطية. SAY: نطق الوصف القوطي بنبرة رهبة درامية. WRITE: تحليل الرمز المزدوج لكلمة (House).',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson19Cards,
  ...L2_S4_SCOPE
};

// Lesson 20: Linguistics — The Functionalist School: Halliday (p.59)
export const l2s4Lesson20Cards = createCards(
  'l2s4_w7_l20',
  'Linguistics and Phonetics (S4) — Schools of Linguistics: The Functionalist school, (Halliday) [OFFICIAL | p.59]',
  [
    'Michael Halliday\'s Systemic Functional Linguistics conceptualizes language as a social semiotic system shaped by communicative function.',
    'Functionalism rejects Chomsky\'s abstract formal autonomy, insisting that grammatical form is intrinsically determined by social meaning.',
    'Language serves three simultaneous metafunctions: ideational (representing reality), interpersonal (enacting relationships), and textual (organizing discourse).',
    'Register theory models how contextual variables of field (topic), tenor (participants), and mode (channel) determine lexical and syntactic selections.',
    'Lexicogrammar treats vocabulary and grammar not as separate modules, but as a unified continuum of linguistic choices.',
    'Critical and educational linguists utilize Hallidayan functional grammar to analyze power, pedagogy, and genre structures.'
  ],
  'Examine the theoretical text explaining Halliday\'s three language metafunctions within Systemic Functional Linguistics.',
  'In contrast to formalist models that analyze sentences as decontextualized logical formulas, M.A.K. Halliday asserts that every clause executes three simultaneous metafunctions. The ideational metafunction represents our experience of the outer and inner world through transitivity systems of processes, participants, and circumstances. The interpersonal metafunction negotiates social roles and speaker attitudes through mood and modality choices. Finally, the textual metafunction weaves clauses into coherent information units through theme-rheme progression. This holistic functional model illuminates how language functions in society.',
  'Analyze Halliday\'s concept of register and explain how field, tenor, and mode govern language variation in academic seminars.',
  'Hallidayan register theory provides an analytical framework for explaining situational language variation. In a university linguistics seminar, the field consists of theoretical semantic models; the tenor involves the academic relationship between an expert professor and inquiring undergraduate apprentices; and the mode is interactive spoken dialogue supported by visual slides. As any of these variables shifts, the lexicogrammatical choices of the participants adapt dynamically, proving that grammar is inherently functional.',
);

export const l2s4Lesson20: Lesson = {
  id: 'l2s4_w7_l20',
  name: 'الدرس 20 (S4 • الأسبوع 7 / الحصة 2): Linguistics — المدرسة الوظيفية: هاليداي واللسانيات النظامية The Functionalist School',
  category: 'English Licence • L2 • S4',
  icon: '🌐',
  description: 'Linguistics and Phonetics (S4) — Schools of Linguistics: The Functionalist school, (Halliday) [OFFICIAL | p.59] • اللسانيات النظامية الوظيفية (SFL)، الوظائف الكبرى الثلاث (Ideational, Interpersonal, Textual) ونظرية المقام (Register).',
  academicModule: 'Linguistics (S4) — The Functionalist School (Halliday)',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Linguistics p.59)',
  grammarNotes: 'مفاهيم هاليداي: ideational, interpersonal, textual metafunctions, field, tenor, mode, lexicogrammar.',
  practiceTip: 'HEAR: استماع لمحاضرة عن اللسانيات الوظيفية. SAY: نطق الوظائف الكبرى الثلاث بدقة. WRITE: تحليل جملة وفق الوظائف الثلاث.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson20Cards,
  ...L2_S4_SCOPE
};

// Lesson 21: Oral Expression — Interviewing (p.57)
export const l2s4Lesson21Cards = createCards(
  'l2s4_w7_l21',
  'Comprehension and oral expression (S4) — Oral Expression: Interviewing [OFFICIAL | p.57]',
  [
    'Conducting professional interviews requires formulating targeted open-ended questions that elicit detailed informative disclosures.',
    'Effective interviewers establish a respectful interpersonal climate through active listening, affirming nods, and courteous eye contact.',
    'Follow-up probes clarify ambiguous interviewee responses and encourage deeper analytical reflection on pivotal topics.',
    'Interviewees project confidence by structuring spoken answers using the STAR method: Situation, Task, Action, and Result.',
    'Audio recording protocols in research interviews mandate obtaining explicit informed consent before commencing dialogue.',
    'Transcribing spoken interviews requires balancing faithful verbatim capture with readable orthographic punctuation.'
  ],
  'Listen to the broadcast interview excerpt between the academic researcher and the environmental policy analyst.',
  'Interviewer: Welcome to our academic symposium broadcast. In your recent monograph on Mediterranean climate resilience, you emphasize regional agricultural adaptation. Could you elaborate on what specific irrigation innovations have proven most viable in arid plateaus? Analyst: Thank you. Over five years of empirical field trials across Algerian agricultural cooperatives, we discovered that subsurface drip systems combined with traditional fog-harvesting techniques reduced water consumption by forty percent while increasing crop yields. This evidence proves that modern technology must harmonize with indigenous ecological knowledge.',
  'Analyze how an effective job candidate employs the STAR method during a university administrative interview.',
  'When the interview committee asked how she handled organizational deadlines under pressure, the candidate delivered a structured response. She outlined the Situation: managing conference registration for three hundred international scholars. The Task: processing multilingual paper submissions within two weeks. The Action: designing a collaborative digital portal and organizing student peer-review cohorts. The Result: finalizing the program two days ahead of schedule with zero administrative errors. This structured conciseness demonstrated exemplary professional competence.',
);

export const l2s4Lesson21: Lesson = {
  id: 'l2s4_w7_l21',
  name: 'الدرس 21 (S4 • الأسبوع 7 / الحصة 3): Oral Expression — مهارات إجراء المقابلة والحوار المهني Interviewing Skills',
  category: 'English Licence • L2 • S4',
  icon: '🎙️',
  description: 'Comprehension and oral expression (S4) — Oral Expression: Interviewing [OFFICIAL | p.57] • تقنيات طرح الأسئلة المفتوحة، الحوار المهني، استراتيجية STAR في الإجابة، وأخلاقيات المقابلة البحثية.',
  academicModule: 'Comprehension and oral expression (S4) — Interviewing Skills',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Oral Expression p.57)',
  grammarNotes: 'أساليب المقابلة: open-ended inquiries, follow-up probes, STAR response method, informed consent.',
  practiceTip: 'HEAR: استماع لمقابلة علمية مسجلة. SAY: إجراء دور المحاور والمستجوب في مقابلة عمل. WRITE: إعداد 5 أسئلة لمقابلة بحثية.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson21Cards,
  ...L2_S4_SCOPE
};

// Lesson 22: Study Skills — Referencing & Quotation Cards (p.61)
export const l2s4Lesson22Cards = createCards(
  'l2s4_w8_l22',
  'Study skills (S4) — Referencing (quotation cards) & bibliography [OFFICIAL | p.61]',
  [
    'Quotation cards systematically record verbatim textual excerpts, author surnames, publication dates, and exact page numbers.',
    'Maintaining organized quotation index cards during literature reviews prevents accidental plagiarism and streamlines drafting.',
    'Bibliographic entries follow rigorous formatting conventions specified by academic style manuals like APA and MLA.',
    'Direct quotations exceeding forty words are formatted as freestanding indented block quotations without quotation marks.',
    'Ellipses indicate deliberate omissions of irrelevant text, while square brackets enclose grammatical modifications made by the researcher.',
    'A bibliography lists all consulted background sources, whereas a works cited page includes only sources directly cited in the text.'
  ],
  'Examine the academic quotation card and verify its essential bibliographic components for APA citation.',
  'Quotation Card Entry: Subject: Generative Grammar and Innateness. Author: Chomsky, Noam (1965). Source: Aspects of the Theory of Syntax. Publisher: MIT Press. Page: p. 25. Verbatim Quotation: Linguistic theory is concerned primarily with an ideal speaker-listener, in a completely homogeneous speech-community, who knows its language perfectly. Analysis / Note: Foundational definition of linguistic competence; useful for chapter two literature review on mentalism. This disciplined recording ensures effortless citation in the final thesis draft.',
  'Analyze the difference between APA and MLA bibliographic entries for an academic journal article.',
  'Scholarly disciplines require strict adherence to designated bibliographic style guides. In APA style, the author\'s given name is abbreviated, the publication year follows immediately in parentheses, and only the first word of the article title is capitalized. In contrast, MLA style provides the author\'s full surname and given name, places the publication year at the end of the citation, and capitalizes all principal words in the article title. Researchers must master these stylistic distinctions to meet international publication standards.',
);

export const l2s4Lesson22: Lesson = {
  id: 'l2s4_w8_l22',
  name: 'الدرس 22 (S4 • الأسبوع 8 / الحصة 1): Study Skills — بطاقات الاقتباس وتوثيق المراجع Referencing & Bibliography',
  category: 'English Licence • L2 • S4',
  icon: '📑',
  description: 'Study skills (S4) — Referencing (quotation cards) & bibliography [OFFICIAL | p.61] • تصميم بطاقات الاقتباس (Quotation Cards)، التوثيق الأكاديمي، وقواعد أسلوبي APA وMLA.',
  academicModule: 'Study skills (S4) — Referencing & Citation Cards',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Study Skills p.61)',
  grammarNotes: 'قواعد التوثيق: quotation cards, in-text citation, block quotations, APA vs MLA formatting.',
  practiceTip: 'HEAR: استماع لإرشادات التوثيق العلمي. SAY: قراءة اقتباس موثق بنطق أكاديمي. WRITE: إعداد بطاقة اقتباس لمرجع لساني معتمد.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson22Cards,
  ...L2_S4_SCOPE
};

// Lesson 23: Reading — Fallacies & Reasoning Patterns (p.62)
export const l2s4Lesson23Cards = createCards(
  'l2s4_w8_l23',
  'Reading and Text Analysis (S4) — Recognizing fallacies, Reasoning patterns (induction and deduction) [OFFICIAL | p.62]',
  [
    'Deductive reasoning moves from universal general premises to reach logically certain specific conclusions.',
    'Inductive reasoning synthesizes individual empirical observations to construct probable generalized theories.',
    'Logical fallacies represent deceptive flaws in reasoning that invalidate argumentative claims despite superficial persuasiveness.',
    'The ad hominem fallacy attacks an opponent\'s personal character rather than engaging the substance of their intellectual argument.',
    'The straw man fallacy misrepresents an opposing position in an exaggerated form to make it easier to refute.',
    'Critical readers interrogate false dichotomies that present complex multi-dimensional issues as simplistic either-or choices.'
  ],
  'Examine the editorial and identify the logical fallacy committed by the author in dismissing educational technology.',
  'In his opinion piece on university digital libraries, the commentator committed a glaring ad hominem fallacy. Instead of refuting the statistical evidence showing that electronic journal access lowered research costs across regional universities, he dismissed the proposal by claiming that its advocates were merely technocratic bureaucrats disconnected from true scholarship. By attacking the advocates personally rather than engaging their financial data, the writer forfeited rational credibility and failed to construct a valid counter-argument.',
  'Analyze how inductive reasoning from corpus data forms the foundation of modern sociolinguistic research.',
  'Sociolinguistic methodology relies heavily on inductive empirical reasoning. Researchers record thousands of natural conversational tokens across diverse demographic strata in Algiers and Oran. By systematically cataloguing acoustic variations, age cohorts, and socio-economic variables, linguists detect recurring phonological patterns. From these specific empirical observations, they inductively formulate general sociolinguistic principles governing vowel shifting in bilingual speech communities.',
);

export const l2s4Lesson23: Lesson = {
  id: 'l2s4_w8_l23',
  name: 'الدرس 23 (S4 • الأسبوع 8 / الحصة 2): Reading & Text Analysis — أنماط الاستدلال والمغالطات المنطقية Fallacies & Reasoning',
  category: 'English Licence • L2 • S4',
  icon: '🧩',
  description: 'Reading and Text Analysis (S4) — Recognizing fallacies, Reasoning patterns (induction and deduction) [OFFICIAL | p.62] • الاستدلال الاستنباطي والاستقرائي وكشف المغالطات المنطقية الشائعة.',
  academicModule: 'Reading and Text Analysis (S4) — Logical Fallacies & Reasoning',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Reading p.62)',
  grammarNotes: 'مفاهيم الاستدلال: deduction vs induction, ad hominem, straw man, false dichotomy, post hoc.',
  practiceTip: 'HEAR: الاستماع لحوار يتضمن مغالطة منطقية. SAY: كشف المغالطة وشرحها شفوياً. WRITE: كتابة حجة استنباطية صحيحة بمقدمتين ونتيجة.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson23Cards,
  ...L2_S4_SCOPE
};

// Lesson 24: Civilisation — The American Civil War (p.64)
export const l2s4Lesson24Cards = createCards(
  'l2s4_w8_l24',
  'Civilisations of the Target Language (S4) — The American Civil War [OFFICIAL | p.64]',
  [
    'The American Civil War (1861–1865) was fought over the preservation of the Union and the abolition of chattel slavery.',
    'Economic divergence between the industrial capitalist North and the agrarian slaveholding South exacerbated sectional tensions.',
    'The election of Abraham Lincoln in 1860 triggered the secession of eleven southern states into the Confederate States of America.',
    'Lincoln\'s Emancipation Proclamation in 1863 transformed the war into a moral crusade against slavery and permitted Black military enlistment.',
    'Decisive battles at Gettysburg and Vicksburg marked the military turning points leading to Confederate surrender at Appomattox.',
    'The Civil War preserved national constitutional unity and resulted in the adoption of the Thirteenth Amendment abolishing slavery.'
  ],
  'Examine Abraham Lincoln\'s Gettysburg Address and analyze how Lincoln redefined the Civil War as a test of democratic self-government.',
  'Delivered in November 1863 upon the consecration of the soldiers\' national cemetery, Lincoln\'s Gettysburg Address comprises only two hundred and seventy-two immortal words. Lincoln framed the devastating conflict not merely as a localized struggle for constitutional union, but as a profound existential test of whether any nation conceived in liberty and dedicated to human equality could long endure. By honoring the fallen soldiers who gave the last full measure of devotion, he called upon the living to ensure that government of the people, by the people, for the people, shall not perish from the earth.',
  'Analyze the socio-economic causes that made conflict between the Northern and Southern states irreconcilable by 1860.',
  'Historical analysis of the antebellum United States reveals profound structural economic divergence between the two regions. The Northern economy had developed into a diversified industrial hub powered by immigrant wage labour, extensive railway networks, and protective tariffs. The Southern economy, conversely, remained entirely dependent on plantation cotton exports generated through the brutal exploitation of enslaved human beings. As territorial expansion forced recurring political confrontations over the expansion of slavery into new western states, compromise became impossible.',
);

export const l2s4Lesson24: Lesson = {
  id: 'l2s4_w8_l24',
  name: 'الدرس 24 (S4 • الأسبوع 8 / الحصة 3): Civilisation — الحرب الأهلية الأمريكية (1861-1865) The American Civil War',
  category: 'English Licence • L2 • S4',
  icon: '⚔️',
  description: 'Civilisations of the Target Language (S4) — The American Civil War [OFFICIAL | p.64] • أسباب النزاع، الانفصال الجنوبي، خطاب غيتسبرغ، إعلان تحرير العبيد ونتائج الحرب الدستورية.',
  academicModule: 'Civilisations of the Target Language (S4) — The American Civil War',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Civilisation p.64)',
  grammarNotes: 'مصطلحات الحرب الأهلية: secession, Confederacy, Union, Emancipation Proclamation, 13th Amendment.',
  practiceTip: 'HEAR: الاستماع لقراءة خطاب غيتسبرغ التاريخي. SAY: إلقاء خاتمة الخطاب بنبرة مهيبة. WRITE: تلخيص أثر إعلان التحرير على مجريات الحرب.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson24Cards,
  ...L2_S4_SCOPE
};

// Lesson 25: Written Expression — Exam Essay Verbs (p.56)
export const l2s4Lesson25Cards = createCards(
  'l2s4_w9_l25',
  'Comprehension and written expression (S4) — Answering essay and exam questions with: analyse, discuss, justify [OFFICIAL | p.56]',
  [
    'Mastering directive exam verbs is critical for producing precisely targeted academic essay responses in university examinations.',
    'Analyse requires breaking a complex concept into constituent elements and examining their functional interrelationships.',
    'Discuss commands presenting multiple contrasting perspectives on a contentious issue before reaching a balanced conclusion.',
    'Justify demands defending a specific analytical proposition with authoritative theoretical arguments and empirical evidence.',
    'Evaluate requires judging the merits and limitations of a theory against objective academic criteria.',
    'Misinterpreting an analytical directive verb as a descriptive summary results in substantial loss of examination marks.'
  ],
  'Examine the examination prompt response and evaluate how the candidate fulfills the directive instruction discuss.',
  'Prompt: Discuss the pedagogical advantages and challenges of integrating literature in EFL secondary classrooms. In his introductory paragraph, the candidate defines the instructional scope and outlines contrasting views. In body paragraph one, he analyzes the benefits: rich authentic linguistic input and cultural awareness. In body paragraph two, he explores the challenges: archaic vocabulary and learner cognitive overload. In body paragraph three, he proposes pedagogical scaffolding solutions. By presenting balanced perspectives and evaluating evidence systematically, the candidate fulfills the instruction discuss with exemplary rigor.',
  'Analyze the structural difference between answering an exam prompt that says summarize versus one that says justify.',
  'University examiners establish distinct evaluative standards depending on directive verbs. A prompt instructing students to summarize Chomsky\'s theory of Universal Grammar demands a concise, neutral restatement of central tenets without authorial editorializing. Conversely, a prompt commanding students to justify the continued relevance of generative syntax against cognitive linguistics requires constructing an assertive thesis, marshaling evidentiary proofs, and systematically dismantling counter-arguments. Discerning this distinction is vital for academic success.',
);

export const l2s4Lesson25: Lesson = {
  id: 'l2s4_w9_l25',
  name: 'الدرس 25 (S4 • الأسبوع 9 / الحصة 1): Written Expression — تفكيك أفعال الأسئلة الامتحانية: Analyse, Discuss & Justify',
  category: 'English Licence • L2 • S4',
  icon: '📝',
  description: 'Comprehension and written expression (S4) — Answering essay and exam questions with: analyse, discuss, justify [OFFICIAL | p.56] • منهجية التعامل مع أفعال التوجيه الامتحاني وهيكلة الإجابة الأكاديمية.',
  academicModule: 'Comprehension and written expression (S4) — Exam Question Directives',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Written Expression p.56)',
  grammarNotes: 'أفعال التوجيه: analyse (decompose), discuss (balance views), justify (defend with evidence).',
  practiceTip: 'HEAR: الاستماع لتحليل نماذج امتحانية. SAY: شرح الفروق بين أفعال التوجيه شفوياً. WRITE: تفكيك وتخطيط إجابة سؤال امتحاني مركب.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson25Cards,
  ...L2_S4_SCOPE
};

// Lesson 26: Literature — Mark Twain's Huckleberry Finn (p.60)
export const l2s4Lesson26Cards = createCards(
  'l2s4_w9_l26',
  'Study of Literary Texts (S4) — American Realism, Local Colour: The Adventures of Huckleberry Finn [OFFICIAL | p.60]',
  [
    'American Realism rejected romantic idealization in favour of truthful, objective depiction of ordinary vernacular life.',
    'Local colour writing captured distinct regional dialects, folk customs, landscape topographies, and societal idiosyncrasies.',
    'Mark Twain\'s The Adventures of Huckleberry Finn revolutionized American literature by employing authentic colloquial vernacular as narrative voice.',
    'The Mississippi River functions as a mythic space of freedom and natural morality in contrast to corrupt civilization on shore.',
    'Huck\'s moral crisis regarding helping the runaway slave Jim symbolizes the triumph of human empathy over institutionalized societal bigotry.',
    'Satirical episodes along the river expose hypocrisy, racial prejudice, mob violence, and romantic illusions in the antebellum South.'
  ],
  'Examine the famous moral climax in Huckleberry Finn where Huck decides to tear up the letter betraying Jim.',
  'In chapter thirty-one of The Adventures of Huckleberry Finn, Mark Twain delivers the moral heart of the novel. Huck writes a letter to Miss Watson revealing Jim\'s whereabouts, believing that society\'s religious codes mandate returning runaway property. Holding the paper in his trembling hands, Huck recalls Jim\'s boundless kindness, loyalty, and deep love for him on the raft. In a moment of supreme moral rebellion against a corrupted civilization, Huck declares, all right, then, I\'ll go to hell! and tears the paper into shreds. This decisive choice establishes true individual moral conscience over collective societal evil.',
  'Analyze Mark Twain\'s groundbreaking use of African American and regional southern vernacular dialects in realistic fiction.',
  'In his explanatory note preceding the novel, Mark Twain emphasized that he meticulously employed several distinct dialects: the Missouri Negro dialect, the ordinary Pike County dialect, and four varieties of regional southern vernacular. Rather than using phonetic dialect merely for comic caricature, Twain elevated vernacular speech into a serious medium for profound philosophical observation. This linguistic realism broke decisively with European literary pretension and gave American literature its authentic independent voice.',
);

export const l2s4Lesson26: Lesson = {
  id: 'l2s4_w9_l26',
  name: 'الدرس 26 (S4 • الأسبوع 9 / الحصة 2): Literature — الواقعية الأمريكية والأدب المناطقي: مغامرات هكلبيري فين لمارك توين',
  category: 'English Licence • L2 • S4',
  icon: '📖',
  description: 'Study of Literary Texts (S4) — American Realism, Local Colour: The Adventures of Huckleberry Finn [OFFICIAL | p.60] • الواقعية والأدب المناطقي، النثر العامي الأصيل، ونهر المسيسيبي كفضاء للحرية والأخلاق الطبيعية.',
  academicModule: 'Study of Literary Texts (S4) — American Realism & Local Colour',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Literature p.60)',
  grammarNotes: 'المصطلحات الأدبية: American Realism, Local Colour, vernacular narrative, moral crisis.',
  practiceTip: 'HEAR: الاستماع لمقتطف من حوار هك وجيم. SAY: نطق المونولوج الداخلي لهك بتأثر. WRITE: تحليل دلالة تمزيق الرسالة في 4 أسطر.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson26Cards,
  ...L2_S4_SCOPE
};

// Lesson 27: Oral Expression — News Reporting (p.57)
export const l2s4Lesson27Cards = createCards(
  'l2s4_w9_l27',
  'Comprehension and oral expression (S4) — Oral Expression: News reporting [OFFICIAL | p.57]',
  [
    'Broadcast news reporting requires clear vocal diction, authoritative pacing, and adherence to objective journalistic neutrality.',
    'News stories follow the inverted pyramid structure, delivering the crucial who, what, when, where, and why in the opening anchor lead.',
    'Field correspondents utilize sign-off conventions to conclude live remote broadcasts with professional attribution.',
    'Modulating vocal pitch and volume emphasizes dramatic facts without sliding into inappropriate personal emotionalism.',
    'Live reporting demands rapid thinking and smooth improvisation when unexpected technical anomalies interrupt news telecasts.',
    'Attributing claims to verified official agencies protects journalistic credibility and complies with legal broadcasting codes.'
  ],
  'Listen to the broadcast news lead and evaluate how the anchor answers the five core journalistic inquiries.',
  'Anchor: Good evening. In a historic academic announcement this morning, the Algerian Ministry of Higher Education launched its national digital learning portal connecting all sixty university centres across the country. Speaking live from Algiers, the minister emphasized that this multi-million dollar infrastructure project will provide two million undergraduate students with free high-speed access to peer-reviewed scientific databases and multilingual digital lectures. Our education correspondent Amine Chaami reports live from the University Centre of Aflou with student reactions.',
  'Analyze the live remote broadcast delivery by the field correspondent concluding with a professional sign-off.',
  'Correspondent: Thank you. Here on the campus of the University Centre of Aflou, undergraduates have gathered in the central multimedia library to explore the newly inaugurated portal. Student representatives described the platform as a revolutionary development that bridges geographical distances, enabling scholars in the interior provinces to consult identical archival materials as their peers in the capital. Whether this ambitious platform can maintain consistent server uptime during peak examination periods remains to be seen. Amine Chaami, Campus News, Aflou.',
);

export const l2s4Lesson27: Lesson = {
  id: 'l2s4_w9_l27',
  name: 'الدرس 27 (S4 • الأسبوع 9 / الحصة 3): Oral Expression — التقديم الإخباري والخطاب التلفزيوني News Reporting',
  category: 'English Licence • L2 • S4',
  icon: '📺',
  description: 'Comprehension and oral expression (S4) — Oral Expression: News reporting [OFFICIAL | p.57] • تقنيات المذيع الإخباري، بنية الهرم المقلوب، الإلقاء التلفزيوني الرصين والإشارة الميدانية.',
  academicModule: 'Comprehension and oral expression (S4) — Broadcast News Reporting',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Oral Expression p.57)',
  grammarNotes: 'أساليب البث الإخباري: inverted pyramid, anchor lead, 5 Ws, sign-off formula.',
  practiceTip: 'HEAR: الاستماع لنشرة إخبارية تلفزيونية. SAY: إلقاء مقدمة نشرة إخبارية في دقيقة ونصف. WRITE: كتابة نص تقرير ميداني موجز.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson27Cards,
  ...L2_S4_SCOPE
};

// Lesson 28: Phonetics — Intonation and Tone (p.59)
export const l2s4Lesson28Cards = createCards(
  'l2s4_w10_l28',
  'Linguistics and Phonetics (S4) — Phonetics: Intonation and tone [OFFICIAL | p.59]',
  [
    'Intonation refers to the systematic pitch contours and musical melody of speech operating over entire tone units.',
    'The five core English tone contours comprise falling, rising, fall-rise, rise-fall, and level tones.',
    'A falling tone conveys finality, certainty, and assertive completion in declarative statements and wh-questions.',
    'A rising tone signals questioning, non-finality, polite request, and incomplete information in yes-no questions.',
    'Fall-rise intonation expresses uncertainty, polite reservation, warning, and pragmatic conversational implicature.',
    'Intonation units are bounded by pause intervals and contain a single prominent nuclear pitch movement.'
  ],
  'Identify the intonation contours across the complex conversational exchange and explain their pragmatic function.',
  'In authentic spoken English interactions, intonation functions as an indispensable grammatical and attitudinal marker. Consider the utterance you passed the exam with flying colours. Delivered with a definitive falling tone, it communicates joyful congratulations and factual affirmation. However, when articulated with a rising tone, the exact same syntactic sequence transforms into incredulous disbelief, inviting immediate clarification from the listener. Understanding these pitch variations is essential for accurate phonetic transcription.',
  'Analyze how fall-rise intonation conveys diplomatic reservation in academic peer review dialogue.',
  'During a postgraduate thesis defense, an examiner remarked: The methodology section is comprehensive, using a distinctive fall-rise pitch glide on comprehensive. This subtle melodic contour indicated that while the methodology was ostensibly thorough, the examiner harbored unspoken reservations regarding the empirical sample size. The candidate astutely perceived the polite critique and immediately addressed the limitation of the data set, demonstrating high acoustic and pragmatic competence.',
);

export const l2s4Lesson28: Lesson = {
  id: 'l2s4_w10_l28',
  name: 'الدرس 28 (S4 • الأسبوع 10 / الحصة 1): Phonetics — التنغيم والنبر النغمي Intonation & Tone Contours',
  category: 'English Licence • L2 • S4',
  icon: '📈',
  description: 'Linguistics and Phonetics (S4) — Phonetics: Intonation and tone [OFFICIAL | p.59] • نغمات الصوت الخمس (الهابطة، الصاعدة، الهابطة-الصاعدة...) والوظائف النحوية والمعنوية للتنغيم.',
  academicModule: 'Phonetics (S4) — Intonation & Tone Contours',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Phonetics p.59)',
  grammarNotes: 'أنماط التنغيم: falling tone (\), rising tone (/), fall-rise (v), rise-fall (^), level (=).',
  practiceTip: 'HEAR: الاستماع للنغمات الخمس. SAY: نطق جملة واحدة بـ 3 نغمات مختلفة لتغيير المعنى. WRITE: وسم التنغيم الصوتي على 4 جمل.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson28Cards,
  ...L2_S4_SCOPE
};

// Lesson 29: Digital Literacy — Digital Collaboration & Innovation (p.63)
export const l2s4Lesson29Cards = createCards(
  'l2s4_w10_l29',
  'Digital Literacy (S4) — Digital communication, collaboration and participation, innovation [OFFICIAL | p.63]',
  [
    'Digital collaboration harnesses networked cloud technologies to facilitate concurrent multidisciplinary research across international institutions.',
    'Collaborative document editors enable synchronized peer co-authoring, version history auditing, and structured editorial commentary.',
    'Digital project management platforms deploy Kanban boards and agile workflows to coordinate academic milestone deadlines.',
    'Digital innovation in educational technologies personalizes language learning through interactive intelligent tutoring systems.',
    'Online participation requires cultivating digital etiquette, professional netiquette, and inclusive asynchronous discourse standards.',
    'Effective collaborative scholars establish transparent communication protocols to prevent version conflicts in shared research datasets.'
  ],
  'Examine the university guidelines for collaborative online research projects among postgraduate students.',
  'Modern higher education institutions increasingly promote collaborative digital learning through integrated cloud workspaces. When undertaking joint linguistic research papers, student teams must maintain strict digital hygiene. They establish shared cloud folders with clear version-numbering conventions, utilize asynchronous comment threads for substantive debate, and track individual contributions through automated revision histories. This transparent collaborative workflow mirrors international scholarly research teams and prepares students for cross-border scientific consortia.',
  'Analyze how digital innovation and automated corpora repositories accelerate lexicographical research.',
  'The digital revolution has transformed traditional lexicography from slow manual indexing into rapid algorithmic discovery. Researchers utilize open-access digital corpora containing billions of words to analyze lexical frequency, grammatical collocations, and dialectal evolution in real time. By collaborating across distributed cloud networks, international linguists annotate rare dialectal corpora cooperatively, creating open educational resources that benefit scholars globally.',
);

export const l2s4Lesson29: Lesson = {
  id: 'l2s4_w10_l29',
  name: 'الدرس 29 (S4 • الأسبوع 10 / الحصة 2): Digital Literacy — التعاون الرقمي والابتكار في بيئات التعلم المشتركة',
  category: 'English Licence • L2 • S4',
  icon: '💻',
  description: 'Digital Literacy (S4) — Digital communication, collaboration and participation Digital creation, problem solving and innovation [OFFICIAL | p.63] • العمل الجماعي الرقمي، التحرير المتزامن، ومنصات الابتكار البحثي.',
  academicModule: 'Digital Literacy (S4) — Digital Collaboration & Innovation',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Digital Literacy p.63)',
  grammarNotes: 'المصطلحات الرقمية: digital collaboration, asynchronous workflow, cloud versioning, netiquette.',
  practiceTip: 'HEAR: الاستماع لشرح أدوات العمل السحابي المشترك. SAY: نطق مصطلحات التشارك الرقمي. WRITE: إعداد بروتوكول تعاون رقمي لمشروع بحثي.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson29Cards,
  ...L2_S4_SCOPE
};

// Lesson 30: Grammar — Collocations & Punctuation (p.58)
export const l2s4Lesson30Cards = createCards(
  'l2s4_w10_l30',
  'Grammar (S4) — Punctuation, Collocation [OFFICIAL | p.58]',
  [
    'Collocations represent natural, habitual co-occurrences of words that native speakers instinctively pair together.',
    'Common collocation categories include verb-noun pairs like conduct research, and adjective-noun pairs like rigorous analysis.',
    'Unnatural word combinations, such as saying make an experiment instead of do an experiment, violate idiomatic collocations.',
    'Precise punctuation clarifies syntactic boundaries and regulates intellectual pacing across dense academic prose.',
    'Semicolons connect closely related independent clauses, while colons introduce formal lists, elaborations, or block quotations.',
    'Mastering collocations and punctuation elevates foreign learner prose from grammatically correct translation to authentic scholarly fluency.'
  ],
  'Identify the academic collocations and correct the erroneous preposition pairings in the student draft below.',
  'In reviewing her research methodology chapter, the student audited her lexical choices against the Oxford Collocations Dictionary. She replaced make a survey with the idiomatic pairing conduct a comprehensive survey. She also corrected the awkward phrase heavy focus to sharp focus on empirical data. In terms of punctuation, she inserted semicolons to separate dense clauses containing internal commas, ensuring that examiners could navigate her syntactic structure effortlessly. These refinements transformed her writing into polished academic discourse.',
  'Examine the stylistic functions of the dash, parentheses, and colon in advanced scholarly writing.',
  'Punctuation marks serve nuanced rhetorical functions in academic publications. Parentheses de-emphasize non-essential supplementary details, allowing the reader to skip secondary citations without losing the primary syntactic thread. Conversely, em dashes inject dramatic authorial commentary and emphasize striking conclusions. Finally, colons command cognitive attention, signaling that what follows will directly explain or substantiate the preceding independent clause.',
);

export const l2s4Lesson30: Lesson = {
  id: 'l2s4_w10_l30',
  name: 'الدرس 30 (S4 • الأسبوع 10 / الحصة 3): Grammar — التلازمات اللفظية وعلامات الترقيم Collocations & Punctuation',
  category: 'English Licence • L2 • S4',
  icon: '🔤',
  description: 'Grammar (S4) — Punctuation, Collocation [OFFICIAL | p.58] • المتلازمات اللفظية الأكاديمية (Collocations)، الاستعمال الدقيق للفاصلة المنقوطة والنقطتين والشرطات.',
  academicModule: 'Grammar (S4) — Collocations & Stylistic Punctuation',
  academicSource: 'Aflou 2023-2024, Langue anglaise (Grammar p.58)',
  grammarNotes: 'التلازمات وعلامات الترقيم: verb-noun collocations, semicolon (;), colon (:), em dash (—).',
  practiceTip: 'HEAR: الاستماع للجمل ذات التلازمات الأصيلة. SAY: نطق العبارات المتلازمة بسلاسة. WRITE: كتابة 4 جمل توظف الترقيم والتلازمات الأكاديمية.',
  stageTag: 'L2-S4',
  targetLevel: 'university',
  targetYear: 'L2',
  items: l2s4Lesson30Cards,
  ...L2_S4_SCOPE
};
