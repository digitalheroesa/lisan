import { Lesson, CardItem } from '../types';
import { L1_S1_SCOPE } from '../utils/l1s1ScopeGuard';

/**
 * =========================================================================
 * منهاج لسان المكيّف — L1/S1 | الدروس المعتمدة
 * نسخة معدلة وفق مراجعة الفريق (5 تصحيحات معتمدة) | بطاقتان أخيرتان فقرة (18–33 كلمة)
 * =========================================================================
 */

/**
 * الدرس 1 (الأسبوع 1 / الحصة 1): انطلاقة المشروع + تشخيص + مهارات الدراسة ونظام LMD
 * هدف الدرس: تعريف الطالب بالمنصة والأستاذ، تقديم ذاته بجمل بسيطة، فهم مفهوم مهارات الدراسة ونظام LMD، وجرعة لغويات 1: ما هي اللغة.
 * الـModules المستهدفة: Study Skills + Oral Expression + Linguistics (جرعة 1)
 */
const lesson1Cards: CardItem[] = [
  {
    id: 'l1s1_w1_l1_c1',
    num: '[1]',
    en: 'Hello, my name is Amine, and I am a first-year student in the English department at the local university this academic year.',
    ar: 'مرحبًا، اسمي أمين وأنا طالب في السنة الأولى في قسم اللغة الإنجليزية بالجامعة المحلية هذا العام الدراسي.',
    nhqra: 'هَلُو، مَاي نِيم إِز أَمِين، آنْد آي آم إِ فِيرْسْت-يِير سْتْيُودَنْت إِن ذِي إِنْغْلِيش دِيپـَارْتْمِنْت آت ذَا لُوكَال يُونِيڤِيرْسِيتِي ذِيس أَكَادِيمِيك يِير.',
    ipa: '/həˈloʊ, maɪ neɪm ɪz æˈmiːn, ænd aɪ æm ə ˈfɜːrst jɪər ˈstjuːdənt ɪn ðiː ˈɪŋɡlɪʃ dɪˈpɑːrtmənt æt ðə ˈloʊkl ˌjuːnɪˈvɜːrsɪti ðɪs ˌækəˈdɛmɪk jɪər/',
    context: 'الهدف التعليمي: التقديم بالاسم والصفة بالجملة الاسمية (verb to be) | يخدم: Oral Expression / Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 1 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l1_c2',
    num: '[2]',
    en: 'Welcome to our English academy. We learn English together through daily speaking practice, listening activities, and cooperative group work in every session.',
    ar: 'مرحبًا بكم في أكاديميتنا للإنجليزية. نتعلم الإنجليزية معًا عبر التدرب اليومي على التحدث وأنشطة الاستماع والعمل الجماعي التعاوني في كل حصة.',
    nhqra: 'وِيلْكَام تُو أُور إِنْغْلِيش أَكَادِيمِي. وِي لِيرْن إِنْغْلِيش تُوغِيذَر ثْرُو دِيلِي سْبِيكِينغ پْرَاكْتِيس، لِيسْنِينغ آكْتِيڤِيتِيز، آنْد كُوئُوپـَرَتِيڤ غْرُوڤ وُورْك إِن إِيڤْرِي سِيشَن.',
    ipa: '/ˈwɛlkəm tuː ˈaʊər ˈɪŋɡlɪʃ əˈkædəmi. wiː lɜːrn ˈɪŋɡlɪʃ təˈɡɛðər θruː ˈdeɪli ˈspiːkɪŋ ˈpræktɪs, ˈlɪsnɪŋ ækˈtɪvətiz, ænd koʊˈɒpərətɪv ɡruːp wɜːrk ɪn ˈɛvri ˈsɛʃən/',
    context: 'الهدف التعليمي: عبارات الترحيب + ضمير الجمع we | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 1 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l1_c3',
    num: '[3]',
    en: 'I study English because I want to speak with people around the world and read academic books in my field.',
    ar: 'أدرس الإنجليزية لأنني أريد التحدث مع الناس حول العالم وقراءة الكتب الأكاديمية في تخصصي.',
    nhqra: 'آي سْتَادِي إِنْغْلِيش بِيكُوز آي وُونْت تُو سْبِيك وِيذ پـيپُول أَرَاوْنْد ذَا وُورْلْد آنْد رِيد أَكَادِيمِيك بُوكْس إِن مَاي فِيلْد.',
    ipa: '/aɪ ˈstʌdi ˈɪŋɡlɪʃ bɪˈkɒz aɪ wɒnt tuː spiːk wɪð ˈpiːpəl əˈraʊnd ðə wɜːrld ænd riːd ˌækəˈdɛmɪk bʊks ɪn maɪ fiːld/',
    context: 'الهدف التعليمي: الجملة الفعلية البسيطة + التعبير عن الهدف (because / want to) | يخدم: Written Expression / Oral',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 1 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l1_c4',
    num: '[4]',
    en: 'Good students read, listen, speak, and write every day so they build strong academic habits during their first year of university studies.',
    ar: 'الطلبة المجتهدون يقرؤون ويستمعون ويتحدثون ويكتبون كل يوم حتى يبنوا عادات أكاديمية قوية خلال سنتهم الأولى من الدراسة الجامعية.',
    nhqra: 'غُود سْتْيُودَنْتس رِيد، لِيسْن، سْبِيك، آنْد رَايْت إِيڤْرِي دِي سُو ذِي بِيلْد سْتْرُونغ أَكَادِيمِيك هَابِيتس دْيُورِينغ ذِير فِيرْسْت يِير أُوف يُونِيڤِيرْسِيتِي سْتَادِيز.',
    ipa: '/ɡʊd ˈstjuːdənts riːd, ˈlɪsən, spiːk, ænd raɪt ˈɛvri deɪ soʊ ðeɪ bɪld strɒŋ ˌækəˈdɛmɪk ˈhæbɪts ˈdjʊərɪŋ ðɛər fɜːrst jɪər əv ˌjuːnɪˈvɜːrsɪti ˈstʌdiz/',
    context: 'الهدف التعليمي: المهارات اللغوية الأربع كعادة يومية | يخدم: Study Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 1 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l1_c5',
    num: '[5]',
    en: 'The LMD system helps students work independently at university through organized semesters, clear academic credits, and continuous evaluation in every class.',
    ar: 'نظام LMD يساعد الطلبة على العمل باستقلالية في الجامعة من خلال سداسيات منظمة وأرصدة أكاديمية واضحة وتقييم مستمر في كل حصة.',
    nhqra: 'ذِي إِل إِم دِي سِيسْتِم هِيلْپْس سْتْيُودَنْتس وُورْك إِنْدِيپِينْدَنْتْلِي آت يُونِيڤِيرْسِيتِي ثْرُو أُورْغَانَايْزْد سِيمِيسْتَرْز، كْلِير أَكَادِيمِيك كْرِيدِيتس، آنْد كُونْتِينْيُوَس إِيڤَالْيُوِيشَن إِن إِيڤْرِي كْلَاس.',
    ipa: '/ðiː ɛl ɛm diː ˈsɪstəm hɛlps ˈstjuːdənts wɜːrk ˌɪndɪˈpɛndəntli æt ˌjuːnɪˈvɜːrsɪti θruː ˈɔːrɡənaɪzd sɪˈmɛstərz, klɪər ˌækəˈdɛmɪk ˈkrɛdɪts, ænd kənˈtɪnjuəs ɪˌvæljuˈeɪʃn ɪn ˈɛvri klɑːs/',
    context: 'الهدف التعليمي: فهم نظام LMD ومبدأ الاستقلالية | يخدم: Study Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 1 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l1_c6',
    num: '[6]',
    en: 'Language is a system of sounds and words that people use to communicate ideas, feelings, and knowledge in human society.',
    ar: 'اللغة نظام من الأصوات والكلمات يستخدمه الناس للتواصل ونقل الأفكار والمشاعر والمعرفة داخل المجتمع البشري.',
    nhqra: 'لَانْغْوِيدْج إِز إِ سِيسْتِم أُوف سَاوْنْدز آنْد وُورْدز ذَات پـيپُول يُوز تُو كُومْيُونِيكِيت آيْدِياز، فِيلِينغْز، آنْد نُولِيدْج إِن هْيُومَان سُوسَايَتِي.',
    ipa: '/ˈlæŋɡwɪdʒ ɪz ə ˈsɪstəm əv saʊndz ænd wɜːrdz ðæt ˈpiːpəl juːz tuː kəˈmjuːnɪkeɪt aɪˈdɪəz, ˈfiːlɪŋz, ænd ˈnɒlɪdʒ ɪn ˈhjuːmən səˈsaɪəti/',
    context: 'الهدف التعليمي: جرعة لغويات 1: مدخل مبسط لتعريف اللغة | يخدم: Linguistics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 1 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l1_c7',
    num: '[7]',
    en: 'My name is Sara, and I am nineteen years old. I study English at the university because I love languages. I want to become a teacher in the future.',
    ar: 'اسمي سارة وعمري 19 سنة. أدرس الإنجليزية في الجامعة لأنني أحب اللغات. أريد أن أصبح أستاذة في المستقبل.',
    nhqra: 'مَاي نِيم إِز سَارَا، آنْد آي آم نَايْنْتِين يِيرْز أُولْد. آي سْتَادِي إِنْغْلِيش آت ذَا يُونِيڤِيرْسِيتِي بِيكُوز آي لَاڤ لَانْغْوِيدْجِيز. آي وُونْت تُو بِيكَام إِ تِيتْشَر إِن ذَا فْيُوتْشَر.',
    ipa: '/maɪ neɪm ɪz ˈsɛərə, ænd aɪ æm ˌnaɪnˈtiːn jɪərz oʊld. aɪ ˈstʌdi ˈɪŋɡlɪʃ æt ðə ˌjuːnɪˈvɜːrsɪti bɪˈkɒz aɪ lʌv ˈlæŋɡwɪdʒɪz. aɪ wɒnt tuː bɪˈkʌm ə ˈtiːtʃər ɪn ðə ˈfjuːtʃər/',
    paragraph: 'My name is Sara, and I am nineteen years old. I study English at the university because I love languages. I want to become a teacher in the future.',
    context: 'الهدف التعليمي: فقرة تقديم ذات متكاملة — تطبيق عملي لبطاقات 1–3 (29 كلمة) | يخدم: Oral + Written + Study Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 1 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l1_c8',
    num: '[8]',
    en: 'English is an international language, and many people speak it everywhere. It helps us study, find good jobs, and learn about other cultures and countries.',
    ar: 'الإنجليزية لغة دولية ويتحدثها الكثير من الناس في كل مكان. تساعدنا على الدراسة وإيجاد وظائف جيدة والتعرف على ثقافات وبلدان أخرى.',
    nhqra: 'إِنْغْلِيش إِز آن إِنْتِرْنَاشُونَال لَانْغْوِيدْج، آنْد مَانِي پـيپُول سْبِيك إِت إِيڤْرِي وِير. إِت هِيلْپْس أَس سْتَادِي، فَايْنْد غُود جُوبْز، آنْد لِيرْن أَبَاوْت أَذَر كَالْتْشَرْز آنْد كَانْتْرِيز.',
    ipa: '/ˈɪŋɡlɪʃ ɪz ən ˌɪntərˈnæʃənl ˈlæŋɡwɪdʒ, ænd ˈmɛni ˈpiːpəl spiːk ɪt ˈɛvriwɛər. ɪt hɛlps ʌs ˈstʌdi, faɪnd ɡʊd dʒɒbz, ænd lɜːrn əˈbaʊt ˈʌðər ˈkʌltʃərz ænd ˈkʌntriz/',
    paragraph: 'English is an international language, and many people speak it everywhere. It helps us study, find good jobs, and learn about other cultures and countries.',
    context: 'الهدف التعليمي: فقرة تحفيزية: لماذا نتعلم الإنجليزية؟ أغراض أكاديمية ومهنية (25 كلمة) | يخدم: Study Skills + Oral',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 1 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson1: Lesson = {
  id: 'l1s1_w1_l1',
  name: 'الدرس 1 (الأسبوع 1 / الحصة 1): انطلاقة المشروع + تشخيص + مهارات الدراسة ونظام LMD',
  category: 'English Licence • L1 • S1',
  icon: '🚀',
  description: 'تعريف الطالب بالمنصة والأستاذ، تقديم ذاته بجمل بسيطة، فهم مفهوم مهارات الدراسة ونظام LMD، وجرعة لغويات 1: ما هي اللغة.',
  academicModule: 'Study Skills + Oral Expression + Linguistics (جرعة 1)',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة',
  grammarNotes: 'التقديم بالاسم والصفة (verb to be)، ضمير الجمع we، الجملة الفعلية البسيطة (because / want to)، ونظام LMD.',
  practiceTip: 'استمع لنطق النموذج بوضوح، اقرأ الجملة ثم أعد نطقها بالمايكروفون، وفي الفقرتين انطقهما جملة جملة ثم كاملاً.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson1Cards,
  ...L1_S1_SCOPE
};

/**
 * الدرس 2 (الأسبوع 1 / الحصة 2): Grammar — الجملة، العبارة، الجملة الفعلية
 * هدف الدرس: أن يميز الطالب بين الجملة الكاملة والعبارة، وأن يبني جملة فعلية بسيطة (فاعل + فعل).
 * الـModules المستهدفة: Grammar + Written Expression
 */
const lesson2Cards: CardItem[] = [
  {
    id: 'l1s1_w1_l2_c1',
    num: '[1]',
    en: 'The students study English in the classroom with their teacher every morning to practise grammar rules and clear sentence structure.',
    ar: 'الطلبة يدرسون الإنجليزية في القسم مع أستاذتهم كل صباح للتدرب على قواعد النحو وبنية الجملة الواضحة.',
    nhqra: 'ذَا سْتْيُودَنْتس سْتَادِي إِنْغْلِيش إِن ذَا كْلَاسْرُوم وِيذ ذِير تِيتْشَر إِيڤْرِي مُورْنِينغ تُو پْرَاكْتِيس غْرَامَر رُولْز آنْد كْلِير سِينْتِينس سْتْرَاكْتْشَر.',
    ipa: '/ðə ˈstjuːdənts ˈstʌdi ˈɪŋɡlɪʃ ɪn ðə ˈklɑːsruːm wɪð ðɛər ˈtiːtʃər ˈɛvri ˈmɔːrnɪŋ tuː ˈpræktɪs ˈɡræmər ruːlz ænd klɪər ˈsɛntəns ˈstrʌktʃər/',
    context: 'الهدف التعليمي: نموذج الجملة الكاملة: فاعل + فعل + مفعول | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 2 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l2_c2',
    num: '[2]',
    en: 'My friend speaks three languages fluently because she practises reading and conversation with her classmates at the university every day.',
    ar: 'صديقي يتحدث ثلاث لغات بطلاقة لأنه يتدرب على القراءة والمحادثة مع زملائه في الجامعة كل يوم.',
    nhqra: 'مَاي فْرِينْد سْبِيكْس ثْرِي لَانْغْوِيدْجِيز فْلُوِينْتْلِي بِيكُوز شِي پْرَاكْتِيسِيز رِيدِينغ آنْد كُونْڤِرْسِيشَن وِيذ هِير كْلَاسْمِيتس آت ذَا يُونِيڤِيرْسِيتِي إِيڤْرِي دِي.',
    ipa: '/maɪ frɛnd spiːks θriː ˈlæŋɡwɪdʒɪz ˈfluːəntli bɪˈkɒz ʃiː ˈpræktɪsɪz ˈriːdɪŋ ænd ˌkɒnvərˈseɪʃn wɪð hɜːr ˈklɑːsmeɪts æt ðə ˌjuːnɪˈvɜːrsɪti ˈɛvri deɪ/',
    context: 'الهدف التعليمي: جملة فعلية بسيطة مع مفعول مباشر | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 2 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l2_c3',
    num: '[3]',
    en: 'In the morning. | The students read in the morning before their first English grammar lecture begins in the main university hall.',
    ar: 'في الصباح. | الطلبة يقرؤون في الصباح قبل أن تبدأ محاضرة قواعد الإنجليزية الأولى في القاعة الجامعية الرئيسية.',
    nhqra: 'إِن ذَا مُورْنِينغ. | ذَا سْتْيُودَنْتس رِيد إِن ذَا مُورْنِينغ بِيفُور ذِير فِيرْسْت إِنْغْلِيش غْرَامَر لِيكْتْشَر بِیغِينْز إِن ذَا مِين يُونِيڤِيرْسِيتِي هُول.',
    ipa: '/ɪn ðə ˈmɔːrnɪŋ. | ðə ˈstjuːdənts riːd ɪn ðə ˈmɔːrnɪŋ bɪˈfɔːr ðɛər fɜːrst ˈɪŋɡlɪʃ ˈɡræmər ˈlɛktʃər bɪˈɡɪnz ɪn ðə meɪn ˌjuːnɪˈvɜːrsɪti hɔːl/',
    context: 'الهدف التعليمي: مقارنة صريحة: العبارة (Phrase) ليست جملة وحدها، والجملة (Sentence) تحتاج فاعلًا وفعلًا | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 2 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l2_c4',
    num: '[4]',
    en: 'The teacher is happy because her students work hard, complete their written exercises on time, and participate actively in class.',
    ar: 'الأستاذة سعيدة لأن طلبتها يعملون بجد، وينجزون تمارينهم الكتابية في وقتها، ويشاركون بنشاط في القسم.',
    nhqra: 'ذَا تِيتْشَر إِز هَاپِي بِيكُوز هِير سْتْيُودَنْتس وُورْك هَارْد، كُومْپْلِيت ذِير رِيتْن إِكْسِرْسَايْزِيز أُن تَايْم، آنْد پـَارْتِيسِيپِيت آكْتِيڤْلِي إِن كْلَاس.',
    ipa: '/ðə ˈtiːtʃər ɪz ˈhæpi bɪˈkɒz hɜːr ˈstjuːdənts wɜːrk hɑːrd, kəmˈpliːt ðɛər ˈrɪtn ˈɛksərsaɪzɪz ɒn taɪm, ænd pɑːrˈtɪsɪpeɪt ˈæktɪvli ɪn klɑːs/',
    context: 'الهدف التعليمي: الجملة الرئيسية + الجملة التابعة (clause) — تمهيد لمفهوم clause | يخدم: Grammar / Written',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 2 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l2_c5',
    num: '[5]',
    en: 'They are ready for the English exam because they reviewed complete sentences, main clauses, and verb agreement throughout the week.',
    ar: 'هم مستعدون لامتحان الإنجليزية لأنهم راجعوا الجمل الكاملة والجمل الرئيسية ومطابقة الأفعال طوال الأسبوع.',
    nhqra: 'ذِي آر رِيدِي فُور ذِي إِنْغْلِيش إِغْزَام بِيكُوز ذِي رِيڤْيُود كُومْپْلِيت سِينْتِينسِيز، مِين كْلُوزِيز، آنْد ڤِيرْب أَغْرِيمِينْت ثْرُوآوْت ذَا وِيك.',
    ipa: '/ðeɪ ɑːr ˈrɛdi fɔːr ðiː ˈɪŋɡlɪʃ ɪɡˈzæm bɪˈkɒz ðeɪ rɪˈvjuːd kəmˈpliːt ˈsɛntənsɪz, meɪn ˈklɔːzɪz, ænd vɜːrb əˈɡriːmənt θruːˈaʊt ðə wiːk/',
    context: 'الهدف التعليمي: الجملة الاسمية بفعل الكينونة are + صفة | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 2 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l2_c6',
    num: '[6]',
    en: 'Reading books every day improves your vocabulary and helps you write clear, complete English sentences with stronger grammar and confidence.',
    ar: 'قراءة الكتب يوميًا تحسّن مفرداتك وتساعدك على كتابة جمل إنجليزية واضحة ومكتملة بقواعد أقوى وثقة أكبر.',
    nhqra: 'رِيدِينغ بُوكْس إِيڤْرِي دِي إِمْپْرُوڤْز يُور ڤُوكَابْيُولَارِي آنْد هِيلْپْس يُو رَايْت كْلِير، كُومْپْلِيت إِنْغْلِيش سِينْتِينسِيز وِيذ سْتْرُونْغَر غْرَامَر آنْد كُونْفِيدَنس.',
    ipa: '/ˈriːdɪŋ bʊks ˈɛvri deɪ ɪmˈpruːvz jɔːr voʊˈkæbjəlɛri ænd hɛlps juː raɪt klɪər, kəmˈpliːt ˈɪŋɡlɪʃ ˈsɛntənsɪz wɪð ˈstrɒŋɡər ˈɡræmər ænd ˈkɒnfɪdəns/',
    context: 'الهدف التعليمي: إثبات أن الجملة قد يكون فاعلها مصدرًا فعليًا (gerund as subject) | يخدم: Grammar / Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 2 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l2_c7',
    num: '[7]',
    en: 'A sentence is a group of words that expresses a complete thought. It has a subject and a verb. Every English sentence begins with a capital letter and ends with appropriate punctuation.',
    ar: 'الجملة مجموعة كلمات تعبر عن فكرة كاملة. لها فاعل وفعل. كل جملة إنجليزية تبدأ بحرف كبير وتنتهي بعلامة ترقيم مناسبة.',
    nhqra: 'إِ سِينْتِينس إِز إِ غْرُوڤ أُوف وُورْدز ذَات إِكْسْبْرِيسِيز إِ كُومْبْلِيت ثُوت. إِت هَاز إِ سَابْجِيكْت آنْد إِ ڤِيرْب. إِيڤْرِي إِنْغْلِيش سِينْتِينس بِیغِينْز وِيذ إِ كَاپِيتَال لِيتَر آنْد إِنْدز وِيذ أَپْرُوپرِيِيت پَانْكْتْشُوِيشَن.',
    ipa: '/ə ˈsɛntəns ɪz ə ɡruːp əv wɜːrdz ðæt ɪkˈsprɛsɪz ə kəmˈpliːt θɔːt. ɪt hæz ə ˈsʌbdʒɪkt ænd ə vɜːrb. ˈɛvri ˈɪŋɡlɪʃ ˈsɛntəns bɪˈɡɪnz wɪð ə ˈkæpɪtl ˈlɛtər ænd ɛndz wɪð əˈproʊpriət ˌpʌŋktʃuˈeɪʃən/',
    paragraph: 'A sentence is a group of words that expresses a complete thought. It has a subject and a verb. Every English sentence begins with a capital letter and ends with appropriate punctuation.',
    context: 'الهدف التعليمي: فقرة تعريفية تلخص قاعدة الدرس — تُقرأ وتُنطق وتُكتب (32 كلمة) | يخدم: Grammar + Written',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 2 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l2_c8',
    num: '[8]',
    en: 'My classmates and I study English together every day. Our teacher explains the lessons clearly, and she gives us exercises to practise at home.',
    ar: 'زملائي وأنا ندرس الإنجليزية معًا كل يوم. أستاذتنا تشرح الدروس بوضوح وتعطينا تمارين للتدريب في البيت.',
    nhqra: 'مَاي كْلَاسْمِيتس آنْد آي سْتَادِي إِنْغْلِيش تُوغِيذَر إِيڤْرِي دِي. أُور تِيتْشَر إِكْسْبْلِينز ذَا لِيسْنْز كْلِيرْلِي، آنْد شِي غِيڤْز أَس إِكْسِرْسَايْزِيز تُو پْرَاكْتِيس آت هُوم.',
    ipa: '/maɪ ˈklɑːsmeɪts ænd aɪ ˈstʌdi ˈɪŋɡlɪʃ təˈɡɛðər ˈɛvri deɪ. ˈaʊər ˈtiːtʃər ɪkˈspleɪnz ðə ˈlɛsnz ˈklɪərli, ænd ʃiː ɡɪvz ʌs ˈɛksərsaɪzɪz tuː ˈpræktɪs æt hoʊm/',
    paragraph: 'My classmates and I study English together every day. Our teacher explains the lessons clearly, and she gives us exercises to practise at home.',
    context: 'الهدف التعليمي: فقرة تطبيقية على الجملة الفعلية البسيطة والمركبة في سياق دراسي (24 كلمة) | يخدم: Grammar + Written',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 2 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson2: Lesson = {
  id: 'l1s1_w1_l2',
  name: 'الدرس 2 (الأسبوع 1 / الحصة 2): Grammar — الجملة، العبارة، الجملة الفعلية',
  category: 'English Licence • L1 • S1',
  icon: '✍️',
  description: 'أن يميز الطالب بين الجملة الكاملة والعبارة، وأن يبني جملة فعلية بسيطة (فاعل + فعل).',
  academicModule: 'Grammar + Written Expression',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة',
  grammarNotes: 'نموذج الجملة الكاملة (فاعل + فعل + مفعول)، التمييز بين phrase وsentence، والتمهيد لمفهوم clause.',
  practiceTip: 'انطق كل بطاقة ثلاث مرات، والفقرتين جملة جملة ثم كاملاً، وميز بين العبارة والجملة في النطق والترتيب.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson2Cards,
  ...L1_S1_SCOPE
};

/**
 * الدرس 3 (الأسبوع 1 / الحصة 3): Phonetics — الفرق بين Phonetics وPhonology + أعضاء النطق
 * هدف الدرس: أن يتعرف الطالب على أعضاء النطق، ويميز بين الصوت المجهور والمهموس، ويفهم الفرق بين phonetics وphonology.
 * الـModules المستهدفة: Linguistics&Phonetics (منصة غالبة)
 */
const lesson3Cards: CardItem[] = [
  {
    id: 'l1s1_w1_l3_c1',
    num: '[1]',
    en: 'We use our lips, our tongue, and our teeth to make English sounds accurately inside the mouth during clear speech.',
    ar: 'نستعمل الشفاه واللسان والأسنان لإنتاج الأصوات الإنجليزية بدقة داخل الفم أثناء الكلام الواضح.',
    nhqra: 'وِي يُوز أُور لِيپْس، أُور تَانْغ، آنْد أُور تِيث تُو مِيك إِنْغْلِيش سَاوْنْدز آكْيُورِيتْلِي إِنْسَايْد ذَا مَاوْث دْيُورِينغ كْلِير سْبِيتش.',
    ipa: '/wiː juːz ˈaʊər lɪps, ˈaʊər tʌŋ, ænd ˈaʊər tiːθ tuː meɪk ˈɪŋɡlɪʃ saʊndz ˈækjərətli ɪnˈsaɪd ðə maʊθ ˈdjʊərɪŋ klɪər spiːtʃ/',
    context: 'الهدف التعليمي: تعريف أعضاء النطق الرئيسية | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 3 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l3_c2',
    num: '[2]',
    en: 'Some sounds are voiced, and other sounds are voiceless depending on whether the vocal cords vibrate inside the human throat.',
    ar: 'بعض الأصوات مجهورة وبعضها مهموس وذلك بحسب اهتزاز الأحبال الصوتية أو عدمه داخل الحلق البشري.',
    nhqra: 'سَام سَاوْنْدز آر ڤُويْسْد، آنْد أَذَر سَاوْنْدز آر ڤُويْسْلِس دِيپِينْدِينغ أُن وِيذَر ذَا ڤُوكَال كُورْدز ڤَايْبْرِيت إِنْسَايْد ذَا هْيُومَان ثْرُوت.',
    ipa: '/sʌm saʊndz ɑːr vɔɪst, ænd ˈʌðər saʊndz ɑːr ˈvɔɪslɪs dɪˈpɛndɪŋ ɒn ˈwɛðər ðə ˈvoʊkl kɔːrdz vaɪˈbreɪt ɪnˈsaɪd ðə ˈhjuːmən θroʊt/',
    context: 'الهدف التعليمي: المفهوم الأساسي: voiced / voiceless | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 3 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l3_c3',
    num: '[3]',
    en: 'Put your hand on your throat and say "ssss", then say "zzzz" so you can clearly feel the vocal cord vibration.',
    ar: 'ضع يدك على حلقك وقل «ssss» ثم قل «zzzz» لتشعر بوضوح باهتزاز الأحبال الصوتية.',
    nhqra: 'پُوت يُور هَانْد أُن يُور ثْرُوت آنْد سِي سْسْسْس، ذِين سِي زْزْزْز سُو يُو كَان كْلِيرْلِي فِيل ذَا ڤُوكَال كُورْد ڤَايْبْرِيشَن.',
    ipa: '/pʊt jɔːr hænd ɒn jɔːr θroʊt ænd seɪ ssss, ðɛn seɪ zzzz soʊ juː kæn ˈklɪərli fiːl ðə ˈvoʊkl kɔːrd vaɪˈbreɪʃn/',
    context: 'الهدف التعليمي: تجربة حسية لاكتشاف اهتزاز الحبال الصوتية | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 3 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l3_c4',
    num: '[4]',
    en: 'Phonetics studies speech sounds, but phonology studies how sounds work in a language system to organize meaning and sound patterns.',
    ar: 'الصوتيات تدرس الأصوات الكلامية، أما علم الأصوات فيدرس كيف تعمل الأصوات داخل نظام لغوي لتنظيم المعاني والأنماط الصوتية.',
    nhqra: 'فُونِيتِيكْس سْتَادِيز سْبِيتش سَاوْنْدز، بَات فُونُولُوجِي سْتَادِيز هَاو سَاوْنْدز وُورْك إِن إِ لَانْغْوِيدْج سِيسْتِم تُو أُورْغَانَايْز مِينِينغ آنْد سَاوْنْد پـَاتَرْنْز.',
    ipa: '/fəˈnɛtɪks ˈstʌdiz spiːtʃ saʊndz, bʌt fəˈnɒlədʒi ˈstʌdiz haʊ saʊndz wɜːrk ɪn ə ˈlæŋɡwɪdʒ ˈsɪstəm tuː ˈɔːrɡənaɪz ˈmiːnɪŋ ænd saʊnd ˈpætərnz/',
    context: 'الهدف التعليمي: الفرق بين phonetics وphonology | يخدم: Linguistics&Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 3 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l3_c5',
    num: '[5]',
    en: 'The sound /p/ is voiceless, but the sound /b/ is voiced even though both sounds are formed by the two lips during English speech.',
    ar: 'الصوت /p/ مهموس والصوت /b/ مجهور على الرغم من أن كلا الصوتين يُنتجان بواسطة الشفتين معًا أثناء الكلام بالإنجليزية.',
    nhqra: 'ذَا سَاوْنْد پِي إِز ڤُويْسْلِس، بَات ذَا سَاوْنْد بِي إِز ڤُويْسْد إِيڤِن ذُو بُوث سَاوْنْدز آر فُورْمْد بَاي ذَا تُو لِيپْس دْيُورِينغ إِنْغْلِيش سْبِيتش.',
    ipa: '/ðə saʊnd piː ɪz ˈvɔɪslɪs, bʌt ðə saʊnd biː ɪz vɔɪst ˈiːvn ðoʊ boʊθ saʊndz ɑːr fɔːrmd baɪ ðə tuː lɪps ˈdjʊərɪŋ ˈɪŋɡlɪʃ spiːtʃ/',
    context: 'الهدف التعليمي: زوج صوتي عملي لتثبيت المفهوم | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 3 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l3_c6',
    num: '[6]',
    en: 'Good pronunciation helps people understand you clearly when you speak English in university lectures, oral presentations, and everyday conversations with real confidence.',
    ar: 'النطق الجيد يساعد الناس على فهمك بوضوح عندما تتحدث الإنجليزية في المحاضرات الجامعية والعروض الشفوية والمحادثات اليومية بثقة حقيقية.',
    nhqra: 'غُود پْرُونَنْسِيِيشَن هِيلْپْس پـيپُول أَنْدَرْسْتَانْد يُو كْلِيرْلِي وِين يُو سْبِيك إِنْغْلِيش إِن يُونِيڤِيرْسِيتِي لِيكْتْشَرْز، أُورَال پْرِيزِنْتِيشَنز، آنْد إِيڤْرِي دِي كُونْڤِرْسِيشَنز وِيذ رِيل كُونْفِيدَنس.',
    ipa: '/ɡʊd prəˌnʌnsiˈeɪʃən hɛlps ˈpiːpəl ˌʌndərˈstænd juː ˈklɪərli wɛn juː spiːk ˈɪŋɡlɪʃ ɪn ˌjuːnɪˈvɜːrsɪti ˈlɛktʃərz, ˈɔːrəl ˌprɛzənˈteɪʃnz, ænd ˈɛvrideɪ ˌkɒnvərˈseɪʃnz wɪð riːəl ˈkɒnfɪdəns/',
    context: 'الهدف التعليمي: الغاية العملية من درس الصوتيات | يخدم: Phonetics / Oral',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 3 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l3_c7',
    num: '[7]',
    introSentence: 'Now read this short text carefully and pay attention to every sound you make.',
    en: 'When we speak English, we use many parts of our mouth. The lips, the tongue, and the teeth work together to produce clear sounds every day.',
    ar: 'عندما نتحدث الإنجليزية نستعمل أجزاء كثيرة من فمنا. تعمل الشفاه واللسان والأسنان معًا لإنتاج أصوات واضحة كل يوم.',
    nhqra: 'وِين وِي سْبِيك إِنْغْلِيش، وِي يُوز مَانِي پـَارْتس أُوف أُور مَاوْث. ذَا لِيپْس، ذَا تَانْغ، آنْد ذَا تِيث وُورْك تُوغِيذَر تُو پْرُودْيُوس كْلِير سَاوْنْدز إِيڤْرِي دِي.',
    ipa: '/wɛn wiː spiːk ˈɪŋɡlɪʃ, wiː juːz ˈmɛni pɑːrts əv ˈaʊər maʊθ. ðə lɪps, ðə tʌŋ, ænd ðə tiːθ wɜːrk təˈɡɛðər tuː prəˈdjuːs klɪər saʊndz ˈɛvri deɪ/',
    paragraph: 'When we speak English, we use many parts of our mouth. The lips, the tongue, and the teeth work together to produce clear sounds every day.',
    context: 'الجملة التمهيدية: Now read this short text carefully and pay attention to every sound you make. • الهدف التعليمي: فقرة تثبّت أعضاء النطق وتُنطق ببطء مع تتبع صوتي (26 كلمة) | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 3 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w1_l3_c8',
    num: '[8]',
    introSentence: 'Listen to the model, then read the paragraph aloud at your normal speed.',
    en: 'Phonetics is the study of human speech sounds in all languages. Phonology looks at how these sounds function inside one particular language system.',
    ar: 'الصوتيات دراسة أصوات الكلام البشرية في كل اللغات. أما علم الأصوات فينظر كيف تعمل هذه الأصوات داخل نظام لغوي واحد محدد.',
    nhqra: 'فُونِيتِيكْس إِز ذَا سْتَادِي أُوف هْيُومَان سْبِيتش سَاوْنْدز إِن أُول لَانْغْوِيدْجِيز. فُونُولُوجِي لُوكْس آت هَاو ذِيز سَاوْنْدز فَانْكْشَن إِنْسَايْد وَان پـَارْتِيكْيُولَار لَانْغْوِيدْج سِيسْتِم.',
    ipa: '/fəˈnɛtɪks ɪz ðə ˈstʌdi əv ˈhjuːmən spiːtʃ saʊndz ɪn ɔːl ˈlæŋɡwɪdʒɪz. fəˈnɒlədʒi lʊks æt haʊ ðiːz saʊndz ˈfʌŋkʃən ɪnˈsaɪd wʌn pərˈtɪkjələr ˈlæŋɡwɪdʒ ˈsɪstəm/',
    paragraph: 'Phonetics is the study of human speech sounds in all languages. Phonology looks at how these sounds function inside one particular language system.',
    context: 'الجملة التمهيدية: Listen to the model, then read the paragraph aloud at your normal speed. • الهدف التعليمي: فقرة تعريفية تفصل بين المفهومين علميًا (23 كلمة) | يخدم: Linguistics&Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 1 • الحصة 3 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson3: Lesson = {
  id: 'l1s1_w1_l3',
  name: 'الدرس 3 (الأسبوع 1 / الحصة 3): Phonetics — الفرق بين Phonetics وPhonology + أعضاء النطق',
  category: 'English Licence • L1 • S1',
  icon: '🎙️',
  description: 'أن يتعرف الطالب على أعضاء النطق، ويميز بين الصوت المجهور والمهموس، ويفهم الفرق بين phonetics وphonology.',
  academicModule: 'Linguistics & Phonetics (منصة غالبة)',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة',
  grammarNotes: 'التركيز الصوتي: التمييز بين الصوت المجهور (voiced) والمهموس (voiceless)، وزوج /p/ و /b/، والفرق بين phonetics و phonology.',
  practiceTip: 'استمع لنطق النموذج الصحيح ومفردات الأعضاء، انطق كل بطاقة ثلاث مرات، جرب تجربة الحلق (ssss/zzzz)، ثم اقرأ الفقرتين بعد الجملة التمهيدية.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson3Cards,
  ...L1_S1_SCOPE
};

/**
 * الدرس 4 (الأسبوع 2 / الحصة 1): Grammar — الأسماء والضمائر + جرعة لغويات 2
 * هدف الدرس: أن يميز الطالب بين الأسماء العامة والخاصة والمجرّدة، وأن يستعمل الضمائر بدل الأسماء، مع جرعة لغويات 2: اللسانيات كعلم + Sapir.
 * الـModules المستهدفة: Grammar + Linguistics (جرعة 2)
 */
const lesson4Cards: CardItem[] = [
  {
    id: 'l1s1_w2_l4_c1',
    num: '[1]',
    en: 'A noun names a person, a place, a thing, or an idea, and it often works as the subject in sentences.',
    ar: 'الاسم يدل على شخص أو مكان أو شيء أو فكرة، وغالبًا ما يؤدي دور الفاعل في الجمل.',
    nhqra: 'إِ نَاوْن نِيمْز إِ پِيرْسْن، إِ پْلِيس، إِ ثِينْغ، أُور آن آيْدِيا، آنْد إِت أُوفْن وُورْكْس آز ذَا سَابْجِيكْت إِن سِينْتِينسِيز.',
    ipa: '/ə naʊn neɪmz ə ˈpɜːrsn, ə pleɪs, ə θɪŋ, ɔːr ən aɪˈdɪə, ænd ɪt ˈɒfn wɜːrks æz ðə ˈsʌbdʒɪkt ɪn ˈsɛntənsɪz/',
    context: 'الهدف التعليمي: تعريف الاسم بأنواعه الأربعة | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 1 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l4_c2',
    num: '[2]',
    en: 'Ahmed is my friend, and he lives in Laghouat where he studies English linguistics and grammar at the local university.',
    ar: 'أحمد صديقي وهو يسكن في الأغواط حيث يدرس اللسانيات وقواعد الإنجليزية في الجامعة المحلية.',
    nhqra: 'أَحْمَد إِز مَاي فْرِينْد، آنْد هِي لِيڤْز إِن لَاغْوَاط وِير هِي سْتَادِيز إِنْغْلِيش لِينْغْوِيْسْتِيكْس آنْد غْرَامَر آت ذَا لُوكَال يُونِيڤِيرْسِيتِي.',
    ipa: '/ˈæxməd ɪz maɪ frɛnd, ænd hiː lɪvz ɪn ləˈɡwɑːt wɛər hiː ˈstʌdiz ˈɪŋɡlɪʃ lɪŋˈɡwɪstɪks ænd ˈɡræmər æt ðə ˈloʊkl ˌjuːnɪˈvɜːrsɪti/',
    context: 'الهدف التعليمي: اسم علم + ضمير يحل محله (he) | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 1 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l4_c3',
    num: '[3]',
    en: 'The books are on the table, and students open them carefully every morning before their first grammar session begins together.',
    ar: 'الكتب على الطاولة، ويفتحها الطلبة بعناية كل صباح قبل أن تبدأ حصة القواعد الأولى معًا.',
    nhqra: 'ذَا بُوكْس آر أُن ذَا تِيبل، آنْد سْتْيُودَنْتس أُوپن ذِيم كِيرْفُولِي إِيڤْرِي مُورْنِينغ بِيفُور ذِير فِيرْسْت غْرَامَر سِيشَن بِیغِينْز تُوغِيذَر.',
    ipa: '/ðə bʊks ɑːr ɒn ðə ˈteɪbl, ænd ˈstjuːdənts ˈoʊpən ðɛm ˈkɛərfəli ˈɛvri ˈmɔːrnɪŋ bɪˈfɔːr ðɛər fɜːrst ˈɡræmər ˈsɛʃn bɪˈɡɪnz təˈɡɛðər/',
    context: 'الهدف التعليمي: اسم عام جمع + أدوات التعريف | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 1 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l4_c4',
    num: '[4]',
    en: 'She reads the lesson, and they write the exercises neatly in their notebooks using clear nouns and accurate subject pronouns.',
    ar: 'هي تقرأ الدرس وهم يكتبون التمارين بانتظام في كراساتهم باستعمال أسماء واضحة وضمائر فاعل دقيقة.',
    nhqra: 'شِي رِيدْز ذَا لِيسْن، آنْد ذِي رَايْت ذِي إِكْسِرْسَايْزِيز نِيتْلِي إِن ذِير نُوتْبُوكْس يُوزِينغ كْلِير نَاوْنْز آنْد آكْيُورِيت سَابْجِيكْت پْرُونَاوْنْز.',
    ipa: '/ʃiː riːdz ðə ˈlɛsn, ænd ðeɪ raɪt ðiː ˈɛksərsaɪzɪz ˈniːtli ɪn ðɛər ˈnoʊtbʊks ˈjuːzɪŋ klɪər naʊnz ænd ˈækjərət ˈsʌbdʒɪkt ˈproʊnaʊnz/',
    context: 'الهدف التعليمي: ضمائر الفاعل she/they مع الفعل المضارع | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 1 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l4_c5',
    num: '[5]',
    en: 'Honesty is an important value for every student because academic integrity builds real trust inside the classroom and the library.',
    ar: 'الصدق قيمة مهمة لكل طالب لأن النزاهة الأكاديمية تبني ثقة حقيقية داخل قاعة الدرس والمكتبة.',
    nhqra: 'أُونِسْتِي إِز آن إِمْپُورْتَنْت ڤَالْيُو فُور إِيڤْرِي سْتْيُودَنْت بِيكُوز أَكَادِيمِيك إِنْتِيغْرِيتِي بِيلْدْز رِيل تْرَاسْت إِنْسَايْد ذَا كْلَاسْرُوم آنْد ذَا لَايْبْرَرِي.',
    ipa: '/ˈɒnɪsti ɪz ən ɪmˈpɔːrtnt ˈvæljuː fɔːr ˈɛvri ˈstjuːdənt bɪˈkɒz ˌækəˈdɛmɪk ɪnˈtɛɡrəti bɪldz riːl trʌst ɪnˈsaɪd ðə ˈklɑːsruːm ænd ðə ˈlaɪbrəri/',
    context: 'الهدف التعليمي: اسم مجرّد (abstract noun) | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 1 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l4_c6',
    num: '[6]',
    en: 'Edward Sapir was an American linguist who studied language and culture together as a unified human system in modern linguistics.',
    ar: 'إدوارد سابير لغوي أمريكي درس اللغة والثقافة معًا بوصفهما نظامًا إنسانيًا متكاملاً في اللسانيات الحديثة.',
    nhqra: 'إِدْوَارْد سَاپِير وَاز آن أَمِيرِيكَان لِينْغْوِيست هُو سْتَادِيد لَانْغْوِيدْج آنْد كَالْتْشَر تُوغِيذَر آز إِ يُونِيفَايْد هْيُومَان سِيسْتِم إِن مُودِرْن لِينْغْوِيْسْتِيكْس.',
    ipa: '/ˈɛdwərd səˈpɪər wɒz ən əˈmɛrɪkən ˈlɪŋɡwɪst huː ˈstʌdid ˈlæŋɡwɪdʒ ænd ˈkʌltʃər təˈɡɛðər æz ə ˈjuːnɪfaɪd ˈhjuːmən ˈsɪstəm ɪn ˈmɒdərn lɪŋˈɡwɪstɪks/',
    context: 'الهدف التعليمي: جرعة لغويات 2: تعرّف بأحد آباء اللسانيات الحديثة | يخدم: Linguistics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 1 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l4_c7',
    num: '[7]',
    introSentence: 'Read the following paragraph and underline every noun you can find.',
    en: 'My teacher gives us homework after every lesson. We open our books, read the pages, and write the answers in our notebooks with great care.',
    ar: 'أستاذتي تعطينا واجبًا بعد كل درس. نفتح كتبنا ونقرأ الصفحات ونكتب الأجوبة في كراساتنا بعناية كبيرة.',
    nhqra: 'مَاي تِيتْشَر غِيڤْز أَس هُومْوُورْك أَفْتَر إِيڤْرِي لِيسْن. وِي أُوپن أُور بُوكْس، رِيد ذَا پِيدْجِيز، آنْد رَايْت ذِي أَنْسَرْز إِن أُور نُوتْبُوكْس وِيذ غْرِيت كِير.',
    ipa: '/maɪ ˈtiːtʃər ɡɪvz ʌs ˈhoʊmwɜːrk ˈæftər ˈɛvri ˈlɛsn. wiː ˈoʊpən ˈaʊər bʊks, riːd ðə ˈpeɪdʒɪz, ænd raɪt ðiː ˈænsərz ɪn ˈaʊər ˈnoʊtbʊks wɪð ɡreɪt kɛər/',
    paragraph: 'My teacher gives us homework after every lesson. We open our books, read the pages, and write the answers in our notebooks with great care.',
    context: 'الجملة التمهيدية: Read the following paragraph and underline every noun you can find. • الهدف التعليمي: فقرة صيد الأسماء — مهمة تحليلية قبل النطق والكتابة (25 كلمة) | يخدم: Grammar + Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 1 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l4_c8',
    num: '[8]',
    introSentence: 'Listen first, then repeat the paragraph and notice how pronouns replace the names.',
    en: 'Sara has a new dictionary, and she uses it every day. Her brother asks her difficult questions, and she always answers him with a smile.',
    ar: 'سارة لديها قاموس جديد وتستعمله كل يوم. أخوها يسألها أسئلة صعبة وهي دائمًا تجيبه بابتسامة.',
    nhqra: 'سَارَا هَاز إِ نْيُو دِيكْشَنَرِي، آنْد شِي يُوزِيز إِت إِيڤْرِي دِي. هِير بْرَاذَر أَسْكْس هِير دِيفِيكَالْت كْوِيسْتْشَنز، آنْد شِي أُولْوِيز أَنْسَرْز هِيم وِيذ إِ سْمَايْل.',
    ipa: '/ˈsɛərə hæz ə njuː ˈdɪkʃənɛri, ænd ʃiː ˈjuːzɪz ɪt ˈɛvri deɪ. hɜːr ˈbrʌðər æsks hɜːr ˈdɪfɪkəlt ˈkwɛstʃənz, ænd ʃiː ˈɔːlweɪz ˈænsərz hɪm wɪð ə smaɪl/',
    paragraph: 'Sara has a new dictionary, and she uses it every day. Her brother asks her difficult questions, and she always answers him with a smile.',
    context: 'الجملة التمهيدية: Listen first, then repeat the paragraph and notice how pronouns replace the names. • الهدف التعليمي: فقرة تُظهر قدرة الضمائر على حلول محل الأسماء دون تكرار (25 كلمة) | يخدم: Grammar + Written',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 1 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson4: Lesson = {
  id: 'l1s1_w2_l4',
  name: 'الدرس 4 (الأسبوع 2 / الحصة 1): Grammar — الأسماء والضمائر + جرعة لغويات 2',
  category: 'English Licence • L1 • S1',
  icon: '📚',
  description: 'أن يميز الطالب بين الأسماء العامة والخاصة والمجرّدة، وأن يستعمل الضمائر بدل الأسماء، مع جرعة لغويات 2: اللسانيات كعلم + Sapir.',
  academicModule: 'Grammar + Linguistics (جرعة 2)',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة',
  grammarNotes: 'أنواع الأسماء (علم / عام / مجرد)، استبدال الأسماء بضمائر الفاعل المناسبة (he/she/it/they)، وإدوارد سابير وعلاقة اللغة بالثقافة.',
  practiceTip: 'استمع للنموذج مع التشديد على نهاية الجمع (books, exercises)، حدد الأسماء والضمائر صوتياً، ثم اقرأ الفقرتين بعد الجملة التمهيدية.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson4Cards,
  ...L1_S1_SCOPE
};

/**
 * الدرس 5 (الأسبوع 2 / الحصة 2): Written Expression — أقسام الكلام: من الكلمة إلى الجملة
 * هدف الدرس: أن يعرف الطالب أقسام الكلام الرئيسية (اسم، فعل، صفة، حال)، وأن يرى كيف تتدرج الكلمة إلى جملة مكتملة.
 * الـModules المستهدفة: Written Expression + Grammar
 */
const lesson5Cards: CardItem[] = [
  {
    id: 'l1s1_w2_l5_c1',
    num: '[1]',
    en: 'Words are the building blocks of English sentences, and each word plays a clear grammatical role when we express ideas.',
    ar: 'الكلمات هي لبنات بناء الجمل الإنجليزية، وتؤدي كل كلمة دورًا نحويًا واضحًا عندما نعبّر عن الأفكار.',
    nhqra: 'وُورْدز آر ذَا بِيلْدِينغ بْلُوكس أُوف إِنْغْلِيش سِينْتِينسِيز، آنْد إِيتْش وُورْد پْلِيز إِ كْلِير غْرَامَاتِيكَال رُول وِين وِي إِكْسْپْرِيس آيْدِياز.',
    ipa: '/wɜːrdz ɑːr ðə ˈbɪldɪŋ blɒks əv ˈɪŋɡlɪʃ ˈsɛntənsɪz, ænd iːtʃ wɜːrd pleɪz ə klɪər ɡrəˈmætɪkl roʊl wɛn wiː ɪkˈsprɛs aɪˈdɪəz/',
    context: 'الهدف التعليمي: فكرة الدرس المركزية: من الكلمة إلى الجملة | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 2 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l5_c2',
    num: '[2]',
    en: 'A verb shows an action, like write, read, and speak, and every complete English sentence requires at least one verb.',
    ar: 'الفعل يدل على حدث مثل write وread وspeak، وكل جملة إنجليزية مكتملة تتطلب فعلاً واحدًا على الأقل.',
    nhqra: 'إِ ڤِيرْب شُوز آن آكْشَن، لَايْك رَايْت، رِيد، آنْد سْبِيك، آنْد إِيڤْرِي كُومْپْلِيت إِنْغْلِيش سِينْتِينس رِيكْوَايَرْز آت لِيسْت وَان ڤِيرْب.',
    ipa: '/ə vɜːrb ʃoʊz ən ˈækʃən, laɪk raɪt, riːd, ænd spiːk, ænd ˈɛvri kəmˈpliːt ˈɪŋɡlɪʃ ˈsɛntəns rɪˈkwaɪərz æt liːst wʌn vɜːrb/',
    context: 'الهدف التعليمي: تعريف الفعل بأمثلة محسوسة | يخدم: Grammar / Written',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 2 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l5_c3',
    num: '[3]',
    en: 'An adjective describes a noun: a good student, a big book, and it gives clear details before the noun appears.',
    ar: 'الصفة توصف الاسم: a good student، a big book، وتقدم تفاصيل واضحة قبل ظهور الاسم في الجملة.',
    nhqra: 'آن آدْجِيكْتِيڤ دِيسْكْرَايْبز إِ نَاوْن: إِ غُود سْتْيُودَنْت، إِ بِيع بُوك، آنْد إِت غِيڤْز كْلِير دِيتِيلْز بِيفُور ذَا نَاوْن أَپِيرْز.',
    ipa: '/ən ˈædʒɪktɪv dɪˈskraɪbz ə naʊn: ə ɡʊd ˈstjuːdənt, ə bɪɡ bʊk, ænd ɪt ɡɪvz klɪər ˈdiːteɪlz bɪˈfɔːr ðə naʊn əˈpɪərz/',
    context: 'الهدف التعليمي: الصفة وموقعها قبل الاسم | يخدم: Grammar / Written',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 2 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l5_c4',
    num: '[4]',
    en: 'An adverb describes a verb: she speaks slowly, and it explains how, when, or where the action happens in speech.',
    ar: 'الحال توصف الفعل: she speaks slowly، وتوضح كيف أو متى أو أين يقع الحدث في الكلام.',
    nhqra: 'آن آدْڤِيرْب دِيسْكْرَايْبز إِ ڤِيرْب: شِي سْبِيكْس سْلُولِي، آنْد إِت إِكْسْپْلِينْز هَاو، وِين، أُور وِير ذِي آكْشَن هَاپِنْز إِن سْبِيتش.',
    ipa: '/ən ˈædvɜːrb dɪˈskraɪbz ə vɜːrb: ʃiː spiːks ˈsloʊli, ænd ɪt ɪkˈspleɪnz haʊ, wɛn, ɔːr wɛər ðiː ˈækʃn ˈhæpənz ɪn spiːtʃ/',
    context: 'الهدف التعليمي: الحال وموقعها بعد الفعل | يخدم: Grammar / Written',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 2 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l5_c5',
    num: '[5]',
    en: 'In the sentence "The small child reads quickly", every word has a job as an article, adjective, noun, verb, or adverb.',
    ar: 'في جملة «The small child reads quickly» كل كلمة لها وظيفة كأداة تعريف أو صفة أو اسم أو فعل أو حال.',
    nhqra: 'إِن ذَا سِينْتِينس "ذَا سْمُول تْشَايْلْد رِيدْز كْوِيكْلِي"، إِيڤْرِي وُورْد هَاز إِ جُوب آز آن آرْتِيكْل، آدْجِيكْتِيڤ، نَاوْن، ڤِيرْب، أُور آدْڤِيرْب.',
    ipa: '/ɪn ðə ˈsɛntəns ðə smɔːl tʃaɪld riːdz ˈkwɪkli, ˈɛvri wɜːrd hæz ə dʒɒb æz ən ˈɑːrtɪkl, ˈædʒɪktɪv, naʊn, vɜːrb, ɔːr ˈædvɜːrb/',
    context: 'الهدف التعليمي: تحليل جملة كاملة أقسامًا | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 2 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l5_c6',
    num: '[6]',
    en: 'When we put words together in the right order, we build a correct sentence with a clear subject and predicate.',
    ar: 'عندما نضع الكلمات في الترتيب الصحيح نبني جملة سليمة تحتوي على فاعل واضح وخبر مكتمل المعنى.',
    nhqra: 'وِين وِي پُوت وُورْدز تُوغِيذَر إِن ذَا رَايْت أُورْدَر، وِي بِيلْد إِ كُورِيكْت سِينْتِينس وِيذ إِ كْلِير سَابْجِيكْت آنْد پْرِيدِيكِيت.',
    ipa: '/wɛn wiː pʊt wɜːrdz təˈɡɛðər ɪn ðə raɪt ˈɔːrdər, wiː bɪld ə kəˈrɛkt ˈsɛntəns wɪð ə klɪər ˈsʌbdʒɪkt ænd ˈprɛdɪkət/',
    context: 'الهدف التعليمي: قاعدة ترتيب الكلمات في الإنجليزية | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 2 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l5_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and think: how are words like building materials?',
    en: 'Words are like small bricks, and sentences are like strong walls. When we choose every word carefully, we can build clear and beautiful sentences together.',
    ar: 'الكلمات مثل الطوب الصغير والجمل مثل الجدران المتينة. عندما نختار كل كلمة بعناية نستطيع بناء جمل واضحة وجميلة معًا.',
    nhqra: 'وُورْدز آر لَايْك سْمُول بْرِيكْس، آنْد سِينْتِينسِيز آر لَايْك سْتْرُونغ وُولْز. وِين وِي تْشُوز إِيڤْرِي وُورْد كِيرْفُولِي، وِي كَان بِيلْد كْلِير آنْد بْيُوتِيفُول سِينْتِينسِيز تُوغِيذَر.',
    ipa: '/wɜːrdz ɑːr laɪk smɔːl brɪks, ænd ˈsɛntənsɪz ɑːr laɪk strɒŋ wɔːlz. wɛn wiː tʃuːz ˈɛvri wɜːrd ˈkɛərfəli, wiː kæn bɪld klɪər ænd ˈbjuːtɪfl ˈsɛntənsɪz təˈɡɛðər/',
    paragraph: 'Words are like small bricks, and sentences are like strong walls. When we choose every word carefully, we can build clear and beautiful sentences together.',
    context: 'الجملة التمهيدية: Read the paragraph and think: how are words like building materials? • الهدف التعليمي: فقرة استعارية تثبت مفهوم «من الكلمة إلى الجملة» (25 كلمة) | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 2 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l5_c8',
    num: '[8]',
    introSentence: 'Listen to the model, then read and find the noun, the verb, and the adjective.',
    en: 'The young teacher opens the classroom door every morning. Her friendly voice welcomes all the students and makes them feel happy and ready.',
    ar: 'الأستاذة الشابة تفتح باب القسم كل صباح. صوتها الودود يرحب بكل الطلبة ويجعلهم يشعرون بالسعادة والاستعداد.',
    nhqra: 'ذَا يَانْغ تِيتْشَر أُوپنْز ذَا كْلَاسْرُوم دُور إِيڤْرِي مُورْنِينغ. هِير فْرِينْدْلِي ڤُويْس وِيلْكَامْز أُول ذَا سْتْيُودَنْتس آنْد مِيكْس ذِيم فِيل هَاپِي آنْد رِيدِي.',
    ipa: '/ðə jʌŋ ˈtiːtʃər ˈoʊpənz ðə ˈklɑːsruːm dɔːr ˈɛvri ˈmɔːrnɪŋ. hɜːr ˈfrɛndli vɔɪs ˈwɛlkəmz ɔːl ðə ˈstjuːdənts ænd meɪks ðɛm fiːl ˈhæpi ænd ˈrɛdi/',
    paragraph: 'The young teacher opens the classroom door every morning. Her friendly voice welcomes all the students and makes them feel happy and ready.',
    context: 'الجملة التمهيدية: Listen to the model, then read and find the noun, the verb, and the adjective. • الهدف التعليمي: فقرة تحليلية: استخراج أقسام الكلام من نص متصل (23 كلمة) | يخدم: Written Expression + Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 2 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson5: Lesson = {
  id: 'l1s1_w2_l5',
  name: 'الدرس 5 (الأسبوع 2 / الحصة 2): Written Expression — أقسام الكلام: من الكلمة إلى الجملة',
  category: 'English Licence • L1 • S1',
  icon: '🧱',
  description: 'أن يعرف الطالب أقسام الكلام الرئيسية (اسم، فعل، صفة، حال)، وأن يرى كيف تتدرج الكلمة إلى جملة مكتملة.',
  academicModule: 'Written Expression + Grammar',
  academicSource: 'Compréhension and Written Expression — Parts of speech (introduction) + From word to sentence (جامعة أفلو 2023–2024)',
  grammarNotes: 'أقسام الكلام الرئيسية (اسم، فعل، صفة، حال)، ترتيب الكلمات (S+V+O)، واستعارة البناء: الكلمات طوب والجمل جدران.',
  practiceTip: 'استمع للنموذج مع التشديد على صفة + اسم وفعل + حال، انطق كل بطاقة ثلاث مرات، واقرأ الفقرتين بإيقاع طبيعي.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson5Cards,
  ...L1_S1_SCOPE
};

/**
 * الدرس 6 (الأسبوع 2 / الحصة 3): Phonetics — الأصوات الساكنة: مكان وطريقة النطق (مدخل للمحور)
 * هدف الدرس: أن يصنف الطالب الأصوات الساكنة حسب مكان النطق (place) وطريقة النطق (manner)، ويميز الأصوات الأنفية وزوج /s/–/z/.
 * الـModules المستهدفة: Linguistics&Phonetics (منصة غالبة)
 */
const lesson6Cards: CardItem[] = [
  {
    id: 'l1s1_w2_l6_c1',
    num: '[1]',
    en: 'English has twenty-four consonant sounds that speakers produce by blocking or narrowing the airflow inside the mouth during natural human speech.',
    ar: 'الإنجليزية تحوي أربعة وعشرين صوتًا ساكنًا ينتجها المتحدثون عبر حبس مجرى الهواء أو تضييقه داخل الفم أثناء الكلام البشري الطبيعي.',
    nhqra: 'إِنْغْلِيش هَاز تْوِينْتِي-فُور كُونْسُونَنْت سَاوْنْدز ذَات سْبِيكَرْز پْرُودْيُوس بَاي بْلُوكِينغ أُور نَارُوِينغ ذِي إِيرْفْلُو إِنْسَايْد ذَا مَاوْث دْيُورِينغ نَاتْشُرَال هْيُومَان سْبِيتش.',
    ipa: '/ˈɪŋɡlɪʃ hæz ˈtwɛnti fɔːr ˈkɒnsənənt saʊndz ðæt ˈspiːkərz prəˈdjuːs baɪ ˈblɒkɪŋ ɔːr ˈnæroʊɪŋ ðiː ˈɛərfloʊ ɪnˈsaɪd ðə maʊθ ˈdjʊərɪŋ ˈnætʃrəl ˈhjuːmən spiːtʃ/',
    context: 'الهدف التعليمي: معلومة تمهيدية للإحماء الصوتي — ليست هدفًا تعليميًا ولا معيار تقييم | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 3 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l6_c2',
    num: '[2]',
    en: 'We classify consonants by their place of articulation, such as the lips, the upper teeth, or the alveolar ridge behind them.',
    ar: 'نصنف السواكن حسب مكان النطق، مثل الشفتين أو الأسنان العليا أو اللثة العليا الواقعة خلفها.',
    nhqra: 'وِي كْلَاسِيفَاي كُونْسُونَنْتس بَاي ذِير پْلِيس أُوف آرْتِيكْيُولِيشَن، سَاتْش آز ذَا لِيپْس، ذِي أَاپـَر تِيث، أُور ذِي آلْڤِيُولَار رِيدْج بِيهَايْنْد ذِيم.',
    ipa: '/wiː ˈklæsɪfaɪ ˈkɒnsənənts baɪ ðɛər pleɪs əv ɑːrˌtɪkjuˈleɪʃən, sʌtʃ æz ðə lɪps, ðiː ˈʌpər tiːθ, ɔːr ðiː ælˈviːələr rɪdʒ bɪˈhaɪnd ðɛm/',
    context: 'الهدف التعليمي: معيار التصنيف الأول: المكان (lips, teeth, alveolar) | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 3 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l6_c3',
    num: '[3]',
    en: 'We also classify consonants by their manner of articulation, including stops, fricatives, and nasal sounds produced with changing oral or nasal airflow.',
    ar: 'نصنف السواكن أيضًا حسب طريقة النطق، بما يشمل الأصوات الوقفية والاحتكاكية والأنفية الناتجة عن تغير مجرى الهواء الفموي أو الأنفي.',
    nhqra: 'وِي أُولْسُو كْلَاسِيفَاي كُونْسُونَنْتس بَاي ذِير مَانَر أُوف آرْتِيكْيُولِيشَن، إِنْكْلُودِينغ سْتُوپْس، فْرِيكَاتِيڤْز، آنْد نِيزَال سَاوْنْدز پْرُودْيُوسْت وِيذ تْشِينْجِينغ أُورَال أُور نِيزَال إِيرْفْلُو.',
    ipa: '/wiː ˈɔːlsoʊ ˈklæsɪfaɪ ˈkɒnsənənts baɪ ðɛər ˈmænər əv ɑːrˌtɪkjuˈleɪʃən, ɪnˈkluːdɪŋ stɒps, ˈfrɪkətɪvz, ænd ˈneɪzl saʊndz prəˈdjuːst wɪð ˈtʃeɪndʒɪŋ ˈɔːrəl ɔːr ˈneɪzl ˈɛərfloʊ/',
    context: 'الهدف التعليمي: معيار التصنيف الثاني: الطريقة (stop, fricative, nasal) | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 3 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l6_c4',
    num: '[4]',
    en: 'The sounds /t/ and /d/ are made with the tongue behind the upper teeth on the alveolar ridge inside the mouth during speech.',
    ar: 'الصوتان /t/ و/d/ يُنتجان باللسان خلف الأسنان العليا فوق اللثة الأمامية داخل الفم أثناء الكلام.',
    nhqra: 'ذَا سَاوْنْدز تِي آنْد دِي آر مِيد وِيذ ذَا تَانْغ بِيهَايْنْد ذِي أَاپـَر تِيث أُن ذِي آلْڤِيُولَار رِيدْج إِنْسَايْد ذَا مَاوْث دْيُورِينغ سْبِيتش.',
    ipa: '/ðə saʊndz tiː ænd diː ɑːr meɪd wɪð ðə tʌŋ bɪˈhaɪnd ðiː ˈʌpər tiːθ ɒn ðiː ælˈviːələr rɪdʒ ɪnˈsaɪd ðə maʊθ ˈdjʊərɪŋ spiːtʃ/',
    context: 'الهدف التعليمي: مثال عملي على المكان (alveolar) | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 3 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l6_c5',
    num: '[5]',
    en: 'The sounds /m/, /n/, and /ŋ/ are nasal sounds because the air passes smoothly through the nose when we speak clear English words aloud.',
    ar: 'الأصوات /m/ و/n/ و/ŋ/ أصوات أنفية لأن الهواء يمر بسلاسة عبر الأنف عندما ننطق كلمات إنجليزية واضحة بصوت مسموع.',
    nhqra: 'ذَا سَاوْنْدز إِم، إِن، آنْد إِنْغ آر نِيزَال سَاوْنْدز بِيكُوز ذِي إِير پـَاسِيز سْمُوذْلِي ثْرُو ذَا نُوز وِين وِي سْبِيك كْلِير إِنْغْلِيش وُورْدز أَلَاوْد.',
    ipa: '/ðə saʊndz ɛm, ɛn, ænd ɛŋ ɑːr ˈneɪzl saʊndz bɪˈkɒz ðiː ɛər ˈpɑːsɪz ˈsmuːðli θruː ðə noʊz wɛn wiː spiːk klɪər ˈɪŋɡlɪʃ wɜːrdz əˈlaʊd/',
    context: 'الهدف التعليمي: مثال عملي على الطريقة (nasal) | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 3 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l6_c6',
    num: '[6]',
    en: 'A consonant can be voiced or voiceless, like /s/ and /z/, even when both sounds share the same tongue position inside the mouth.',
    ar: 'قد يكون الساكن مجهورًا أو مهموسًا مثل /s/ و/z/ حتى عندما يتشارك الصوتان في وضعية اللسان نفسها داخل الفم.',
    nhqra: 'إِ كُونْسُونَنْت كَان بِي ڤُويْسْد أُور ڤُويْسْلِس، لَايْك إِس آنْد زِد، إِيڤِن وِين بُوث سَاوْنْدز شِير ذَا سِيم تَانْغ پُوزِيشَن إِنْسَايْد ذَا مَاوْث.',
    ipa: '/ə ˈkɒnsənənt kæn biː vɔɪst ɔːr ˈvɔɪslɪs, laɪk ɛs ænd zɛd, ˈiːvn wɛn boʊθ saʊndz ʃɛər ðə seɪm tʌŋ pəˈzɪʃn ɪnˈsaɪd ðə maʊθ/',
    context: 'الهدف التعليمي: ربط الدرس بالدرس 3 (voiced/voiceless) | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 3 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l6_c7',
    num: '[7]',
    introSentence: 'Read slowly, and touch the place of articulation as you speak.',
    en: 'English consonants are made in different places in the mouth. Some sounds use the lips, some use the teeth, and others use the tongue in the middle of the mouth.',
    ar: 'تُنتج السواكن الإنجليزية في أماكن مختلفة من الفم. بعض الأصوات يستعمل الشفاه وبعضها الأسنان وأخرى اللسان في وسط الفم.',
    nhqra: 'إِنْغْلِيش كُونْسُونَنْتس آر مِيد إِن دِيفْرَنْت پْلِيسِيز إِن ذَا مَاوْث. سَام سَاوْنْدز يُوز ذَا لِيپْس، سَام يُوز ذَا تِيث، آنْد أَذَرْز يُوز ذَا تَانْغ إِن ذَا مِيدْل أُوف ذَا مَاوْث.',
    ipa: '/ˈɪŋɡlɪʃ ˈkɒnsənənts ɑːr meɪd ɪn ˈdɪfrənt ˈpleɪsɪz ɪn ðə maʊθ. sʌm saʊndz juːz ðə lɪps, sʌm juːz ðə tiːθ, ænd ˈʌðərz juːz ðə tʌŋ ɪn ðə ˈmɪdl əv ðə maʊθ/',
    paragraph: 'English consonants are made in different places in the mouth. Some sounds use the lips, some use the teeth, and others use the tongue in the middle of the mouth.',
    context: 'الجملة التمهيدية: Read slowly, and touch the place of articulation as you speak. • الهدف التعليمي: فقرة تثبت تصنيف المكان بحسّ حركي (30 كلمة) | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 3 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w2_l6_c8',
    num: '[8]',
    introSentence: 'Listen carefully, then repeat and compare the two sounds in each pair.',
    en: 'The sounds /s/ and /z/ are made in the same place, but one is voiceless and the other is voiced. Your tongue stays in the same position for both sounds.',
    ar: 'الصوتان /s/ و/z/ يُنتجان في المكان نفسه، لكن أحدهما مهموس والآخر مجهور. يبقى لسانك في الوضعية نفسها للصوتين.',
    nhqra: 'ذَا سَاوْنْدز إِس آنْد زِد آر مِيد إِن ذَا سِيم پْلِيس، بَات وَان إِز ڤُويْسْلِس آنْد ذِي أَذَر إِز ڤُويْسْد. يُور تَانْغ سْتِيز إِن ذَا سِيم پُوزِيشن فُور بُوث سَاوْنْدز.',
    ipa: '/ðə saʊndz ɛs ænd zɛd ɑːr meɪd ɪn ðə seɪm pleɪs, bʌt wʌn ɪz ˈvɔɪslɪs ænd ðiː ˈʌðər ɪz vɔɪst. jɔːr tʌŋ steɪz ɪn ðə seɪm pəˈzɪʃn fɔːr boʊθ saʊndz/',
    paragraph: 'The sounds /s/ and /z/ are made in the same place, but one is voiceless and the other is voiced. Your tongue stays in the same position for both sounds.',
    context: 'الجملة التمهيدية: Listen carefully, then repeat and compare the two sounds in each pair. • الهدف التعليمي: فقرة مقارنة تدريبية على الزوج الصوتي /s/–/z/ (30 كلمة) | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 2 • الحصة 3 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson6: Lesson = {
  id: 'l1s1_w2_l6',
  name: 'الدرس 6 (الأسبوع 2 / الحصة 3): Phonetics — الأصوات الساكنة: مكان وطريقة النطق (مدخل للمحور)',
  category: 'English Licence • L1 • S1',
  icon: '🗣️',
  description: 'أن يصنف الطالب الأصوات الساكنة حسب مكان النطق (place) وطريقة النطق (manner)، ويميز الأصوات الأنفية وزوج /s/–/z/.',
  academicModule: 'Linguistics & Phonetics (منصة غالبة)',
  academicSource: 'Linguistics and Phonetics 1 — English consonants (classification by place and manner of articulation) (جامعة أفلو 2023–2024)',
  grammarNotes: 'تصنيف السواكن الـ24 حسب مكان النطق (Place) وطريقة النطق (Manner)، الأصوات الأنفية (m, n, ŋ)، والزوج الصوتي /s/ و /z/.',
  practiceTip: 'استمع للنموذج مع إظهار مكان كل صوت في الفم، انطق كل بطاقة ثلاث مرات مع تجريب وضعيات اللسان، واقرأ الفقرتين بعد الجملة التمهيدية.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson6Cards,
  ...L1_S1_SCOPE
};

/**
 * الدرس 7 (الأسبوع 3 / الحصة 1): Grammar — Adjectives and Adverbs + جرعة Linguistics: Saussure
 */
const lesson7Cards: CardItem[] = [
  {
    id: 'l1s1_w3_l7_c1',
    num: '[1]',
    en: 'An adjective tells us more about a noun: a tall boy, an old book, describing size, age, quality, or shape.',
    ar: 'الصفة تخبرنا المزيد عن الاسم: ولد طويل، كتاب قديم، فتصف الحجم أو العمر أو النوعية أو الشكل.',
    nhqra: 'آن آدْجِيكْتِيڤ تِيلْز أَس مُور أَبَاوْت إِ نَاوْن: إِ تُول بُوي، آن أُولْد بُوك، دِيسْكْرَايْبِينغ سَايْز، إِيدْج، كْوَالِيتِي، أُور شِيپ.',
    ipa: '/ən ˈædʒɪktɪv tɛlz ʌs mɔːr əˈbaʊt ə naʊn: ə tɔːl bɔɪ, ən oʊld bʊk, dɪˈskraɪbɪŋ saɪz, eɪdʒ, ˈkwɒləti, ɔːr ʃeɪp/',
    context: 'الهدف التعليمي: تعريف الصفة وموقعها | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 1 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l7_c2',
    num: '[2]',
    en: 'An adverb tells us more about a verb: she runs quickly, showing clearly how an action takes place in speech.',
    ar: 'الظرف يخبرنا المزيد عن الفعل: هي تجري بسرعة، فيُظهر بوضوح كيفية حدوث الفعل في الكلام.',
    nhqra: 'آن آدْڤِيرْب تِيلْز أَس مُور أَبَاوْت إِ ڤِيرْب: شِي رَانْز كْوِيكْلِي، شُوِينغ كْلِيرْلِي هَاو آن آكْشَن تِيكْس پْلِيس إِن سْبِيتش.',
    ipa: '/ən ˈædvɜːrb tɛlz ʌs mɔːr əˈbaʊt ə vɜːrb: ʃiː rʌnz ˈkwɪkli, ˈʃoʊɪŋ ˈklɪərli haʊ ən ˈækʃn teɪks pleɪs ɪn spiːtʃ/',
    context: 'الهدف التعليمي: تعريف الظرف ووظيفته مع الفعل | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 1 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l7_c3',
    num: '[3]',
    en: 'The adjective usually comes before the noun in English, whereas in some languages descriptive adjectives often appear directly after the main noun.',
    ar: 'تأتي الصفة عادة قبل الاسم في اللغة الإنجليزية، بينما تظهر الصفات الوصفية في بعض اللغات غالبًا مباشرة بعد الاسم الرئيسي.',
    nhqra: 'ذِي آدْجِيكْتِيڤ يُوجُوَلِي كَامْز بِيفُور ذَا نَاوْن إِن إِنْغْلِيش، وِيرَاز إِن سَام لَانْغْوِيدْجِيز دِيسْكْرِيپْتِيڤ آدْجِيكْتِيڤْز أُوفْن أَپِير دَايْرِكْتْلِي أَفْتَر ذَا مِين نَاوْن.',
    ipa: '/ðiː ˈædʒɪktɪv ˈjuːʒuəli kʌmz bɪˈfɔːr ðə naʊn ɪn ˈɪŋɡlɪʃ, wɛərˈæz ɪn sʌm ˈlæŋɡwɪdʒɪz dɪˈskrɪptɪv ˈædʒɪktɪvz ˈɒfn əˈpɪər dəˈrɛktli ˈɑːftər ðə meɪn naʊn/',
    context: 'الهدف التعليمي: موقع الصفة في التركيب الإنجليزي | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 1 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l7_c4',
    num: '[4]',
    en: 'Most adverbs are made by adding -ly to adjectives, such as changing careful into carefully and polite into politely in daily English writing.',
    ar: 'معظم الظروف تُصاغ بإضافة -ly إلى الصفات، مثل تحويل careful إلى carefully وpolite إلى politely في الكتابة الإنجليزية اليومية.',
    nhqra: 'مُوسْت آدْڤِيرْبز آر مِيد بَاي آدِينغ إِل-وَاي تُو آدْجِيكْتِيڤز، سَاتْش آز تْشِينْجِينغ كِيرْفُول إِنْتُو كِيرْفُولِي آنْد پُولَايْت إِنْتُو پُولَايْتْلِي إِن دِيلِي إِنْغْلِيش رَايْتِينغ.',
    ipa: '/moʊst ˈædvɜːrbz ɑːr meɪd baɪ ˈædɪŋ liː tuː ˈædʒɪktɪvz, sʌtʃ æz ˈtʃeɪndʒɪŋ ˈkɛərfʊl ˈɪntuː ˈkɛərfəli ænd pəˈlaɪt ˈɪntuː pəˈlaɪtli ɪn ˈdeɪli ˈɪŋɡlɪʃ ˈraɪtɪŋ/',
    context: 'الهدف التعليمي: قاعدة الاشتقاق: صفة + ly = ظرف | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 1 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l7_c5',
    num: '[5]',
    en: 'My friend is very kind, and she speaks very politely to everyone during classroom discussions and group presentations at university.',
    ar: 'صديقتي لطيفة جدًا، وهي تتحدث بأدب شديد مع الجميع أثناء النقاشات الصفية والعروض الجماعية في الجامعة.',
    nhqra: 'مَاي فْرِينْد إِز ڤِيرِي كَايْنْد، آنْد شِي سْبِيكْس ڤِيرِي پُولَايْتْلِي تُو إِيڤْرِي وَان دْيُورِينغ كْلَاسْرُوم دِيسْكَاشَنز آنْد غْرُوڤ پْرِيزِنْتِيشَنز آت يُونِيڤِيرْسِيتِي.',
    ipa: '/maɪ frɛnd ɪz ˈvɛri kaɪnd, ænd ʃiː spiːks ˈvɛri pəˈlaɪtli tuː ˈɛvriwʌn ˈdjʊərɪŋ ˈklɑːsruːm dɪˈskʌʃnz ænd ɡruːp ˌprɛzənˈteɪʃnz æt ˌjuːnɪˈvɜːrsɪti/',
    context: 'الهدف التعليمي: مقارنة تطبيقية: صفة (kind) وظرف (politely) في جملة واحدة | يخدم: Grammar / Oral',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 1 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l7_c6',
    num: '[6]',
    en: 'Ferdinand de Saussure was a Swiss linguist who saw language as a system of signs uniting sound patterns and concepts.',
    ar: 'فرديناند دي سوسير كان لغويًا سويسريًا رأى اللغة كنظام من العلامات التي تربط بين الأنماط الصوتية والمفاهيم.',
    nhqra: 'فِيرْدِينَانْد دِي سُوسِير وَاز إِ سْوِيس لِينْغْوِيست هُو سُو لَانْغْوِيدْج آز إِ سِيسْتِم أُوف سَايْنْز يُونَايْتِينغ سَاوْنْد پـَاتَرْنْز آنْد كُونْسِيپْتس.',
    ipa: '/ˈfɜːrdɪnænd də soʊˈsjʊər wɒz ə swɪs ˈlɪŋɡwɪst huː sɔː ˈlæŋɡwɪdʒ æz ə ˈsɪstəm əv saɪnz juːˈnaɪtɪŋ saʊnd ˈpætərnz ænd ˈkɒnsɛpts/',
    context: 'الهدف التعليمي: جرعة لغويات: سوسير ومفهوم العلامة اللغوية | يخدم: Linguistics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 1 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l7_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and underline the adjectives first, then the adverbs.',
    en: 'Our new classroom is bright and quiet. The students listen carefully, write neatly, and ask their teacher questions when the lesson is difficult.',
    ar: 'قسمنا الجديد مشرق وهادئ. يستمع الطلبة بعناية، ويكتبون بانتظام، ويسألون أستاذهم أسئلة عندما يكون الدرس صعبًا.',
    nhqra: 'أُور نْيُو كْلَاسْرُوم إِز بْرَايْت آنْد كْوَايَت. ذَا سْتْيُودَنْتس لِيسْن كِيرْفُولِي، رَايْت نِيتْلِي، آنْد آسْك ذِير تِيتْشَر كْوِيسْتْشَنز وِين ذَا لِيسْن إِز دِيفِيكَالْت.',
    ipa: '/ˈaʊər njuː ˈklɑːsruːm ɪz braɪt ænd ˈkwaɪət. ðə ˈstjuːdənts ˈlɪsən ˈkɛərfəli, raɪt ˈniːtli, ænd ɑːsk ðɛər ˈtiːtʃər ˈkwɛstʃənz wɛn ðə ˈlɛsn ɪz ˈdɪfɪkəlt/',
    paragraph: 'Our new classroom is bright and quiet. The students listen carefully, write neatly, and ask their teacher questions when the lesson is difficult.',
    context: 'الجملة التمهيدية: Read the paragraph and underline the adjectives first, then the adverbs. • الهدف التعليمي: فقرة تطبيقية لتحديد الصفات والظروف (24 كلمة) | يخدم: Grammar + Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 1 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l7_c8',
    num: '[8]',
    introSentence: 'Listen to the model, then read and notice how -ly changes the adjective into an adverb.',
    en: 'The young singer sang beautifully on the stage. Her soft voice filled the hall, and the happy audience clapped loudly for a long time.',
    ar: 'غنت المغنية الشابة بجمال على المسرح. ملأ صوتها العذب القاعة، وصفق الجمهور السعيد بصوت عالٍ لوقت طويل.',
    nhqra: 'ذَا يَانْغ سِينْغَر سَانغ بْيُوتِيفُولِي أُن ذَا سْتِيدْج. هِير سُوفت ڤُويْس فِيلْد ذَا هُول، آنْد ذَا هَاپِي أُودِيَنس كْلَاپْد لَاوْدْلِي فُور إِ لُونغ تَايْم.',
    ipa: '/ðə jʌŋ ˈsɪŋər sæŋ ˈbjuːtɪfəli ɒn ðə steɪdʒ. hɜːr sɒft vɔɪs fɪld ðə hɔːl, ænd ðə ˈhæpi ˈɔːdiəns klæpt ˈlaʊdli fɔːr ə lɒŋ taɪm/',
    paragraph: 'The young singer sang beautifully on the stage. Her soft voice filled the hall, and the happy audience clapped loudly for a long time.',
    context: 'الجملة التمهيدية: Listen to the model, then read and notice how -ly changes the adjective into an adverb. • الهدف التعليمي: فقرة تطبيقية لاشتقاق ونطق الظروف بـ -ly (25 كلمة) | يخدم: Grammar + Pronunciation',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 1 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson7: Lesson = {
  id: 'l1s1_w3_l7',
  name: 'الدرس 7 (الأسبوع 3 / الحصة 1): Grammar — Adjectives and Adverbs + جرعة Linguistics: Saussure',
  category: 'English Licence • L1 • S1',
  icon: '✨',
  description: 'التمييز بين الصفات والظروف، موقع الصفة قبل الاسم، إضافة -ly لتكوين الظرف، ومدخل إلى سوسير (اللغة كنظام علامات).',
  academicModule: 'Grammar + Linguistics',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة (جامعة أفلو 2023–2024)',
  grammarNotes: 'الصفات تصف الأسماء، الظروف تصف الأفعال، قاعدة -ly، وجرعة Saussure: اللغة كنظام من العلامات (Signifier / Signified).',
  practiceTip: 'استمع للنموذج مع التمييز بين adjective و adverb، انطق كل بطاقة ثلاث مرات، ثم اقرأ الفقرتين بوضوح.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson7Cards,
  ...L1_S1_SCOPE
};

/**
 * الدرس 8 (الأسبوع 3 / الحصة 2): Oral Expression — Introducing Yourself and Others + Listening for Main Ideas
 */
const lesson8Cards: CardItem[] = [
  {
    id: 'l1s1_w3_l8_c1',
    num: '[1]',
    en: 'Let me introduce myself. My name is Karim, and I am twenty years old, studying English in my first year at the university.',
    ar: 'دعني أقدم نفسي. اسمي كريم، وعمري عشرون عامًا، وأدرس الإنجليزية في سنتي الأولى بالجامعة.',
    nhqra: 'لِيت مِي إِنْتْرُودْيُوس مَايْسِيلْف. مَاي نِيم إِز كَرِيم، آنْد آي آم تْوِينْتِي يِيرْز أُولْد، سْتَادِيِينغ إِنْغْلِيش إِن مَاي فِيرْسْت يِير آت ذَا يُونِيڤِيرْسِيتِي.',
    ipa: '/lɛt miː ˌɪntrəˈdjuːs maɪˈsɛlf. maɪ neɪm ɪz kæˈriːm, ænd aɪ æm ˈtwɛnti jɪərz oʊld, ˈstʌdiɪŋ ˈɪŋɡlɪʃ ɪn maɪ fɜːrst jɪər æt ðə ˌjuːnɪˈvɜːrsɪti/',
    context: 'الهدف التعليمي: صيغة تقديم النفس مع العمر | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 2 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l8_c2',
    num: '[2]',
    en: 'This is my friend Leila. She studies medicine at the university, and she enjoys reading new scientific articles with us every weekend.',
    ar: 'هذه صديقتي ليلى. هي تدرس الطب في الجامعة، وتستمتع بقراءة المقالات العلمية الجديدة معنا في نهاية كل أسبوع.',
    nhqra: 'ذِيس إِز مَاي فْرِينْد لَيْلَى. شِي سْتَادِيز مِيدِيسِين آت ذَا يُونِيڤِيرْسِيتِي، آنْد شِي إِنْجُويْز رِيدِينغ نْيُو سَايَنْتِيفِيك آرْتِيكْلْز وِيذ أَس إِيڤْرِي وِيكْإِنْد.',
    ipa: '/ðɪs ɪz maɪ frɛnd ˈleɪlə. ʃiː ˈstʌdiz ˈmɛdsn æt ðə ˌjuːnɪˈvɜːrsɪti, ænd ʃiː ɪnˈdʒɔɪz ˈriːdɪŋ njuː ˌsaɪənˈtɪfɪk ˈɑːrtɪklz wɪð ʌs ˈɛvri ˈwiːkɛnd/',
    context: 'الهدف التعليمي: تقديم شخص آخر والتخصص الدراسي | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 2 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l8_c3',
    num: '[3]',
    en: 'Nice to meet you. Welcome to our study group, where we practise speaking English together and share our helpful class notes daily.',
    ar: 'سعدت بلقائك. مرحبًا بك في مجموعة دراستنا، حيث نتدرب على التحدث بالإنجليزية معًا ونتبادل ملاحظات الدروس المفيدة يوميًا.',
    nhqra: 'نَايْس تُو مِيت يُو. وِيلْكَام تُو أُور سْتَادِي غْرُوڤ، وِير وِي پْرَاكْتِيس سْبِيكِينغ إِنْغْلِيش تُوغِيذَر آنْد شِير أُور هِيلْپْفُول كْلَاس نُوتس دِيلِي.',
    ipa: '/naɪs tuː miːt juː. ˈwɛlkəm tuː ˈaʊər ˈstʌdi ɡruːp, wɛər wiː ˈpræktɪs ˈspiːkɪŋ ˈɪŋɡlɪʃ təˈɡɛðər ænd ʃɛər ˈaʊər ˈhɛlpfl klɑːs noʊts ˈdeɪli/',
    context: 'الهدف التعليمي: عبارات الترحيب في بيئة دراسية جماعية | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 2 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l8_c4',
    num: '[4]',
    en: 'He is from Oran, but he lives in Algiers now so he can attend his university English lectures regularly throughout the entire semester.',
    ar: 'هو من وهران، لكنه يعيش في الجزائر العاصمة الآن حتى يتمكن من حضور محاضرات الإنجليزية الجامعية بانتظام طوال السداسي بأكمله.',
    nhqra: 'هِي إِز فْرُوم أُورَان، بَات هِي لِيڤْز إِن آلْجِيرْز نَاو سُو هِي كَان أَتِينْد هِيز يُونِيڤِيرْسِيتِي إِنْغْلِيش لِيكْتْشَرْز رِيغْيُولَارْلِي ثْرُوآوْت ذِي إِنْتَايَر سِيمِيسْتَر.',
    ipa: '/hiː ɪz frɒm ɔːˈræn, bʌt hiː lɪvz ɪn ælˈdʒɪərz naʊ soʊ hiː kæn əˈtɛnd hɪz ˌjuːnɪˈvɜːrsɪti ˈɪŋɡlɪʃ ˈlɛktʃərz ˈrɛɡjələrli θruːˈaʊt ðiː ɪnˈtaɪər sɪˈmɛstər/',
    context: 'الهدف التعليمي: التعبير عن المنشأ ومكان الإقامة الحالي | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 2 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l8_c5',
    num: '[5]',
    en: 'She likes reading, and he prefers sports, yet both friends always find time to practise spoken English conversation together after every class.',
    ar: 'هي تحب القراءة، وهو يفضل الرياضة، ومع ذلك يجد الصديقان دائمًا وقتًا للتدرب على المحادثة الإنجليزية المنطوقة معًا بعد كل حصة.',
    nhqra: 'شِي لَايْكْس رِيدِينغ، آنْد هِي پْرِيفِيرْز سْپُورْتس، يِيت بُوث فْرِينْدز أُولْوِيز فَايْنْد تَايْم تُو پْرَاكْتِيس سْپُوكِن إِنْغْلِيش كُونْڤِرْسِيشَن تُوغِيذَر آفْتَر إِيڤْرِي كْلَاس.',
    ipa: '/ʃiː laɪks ˈriːdɪŋ, ænd hiː prɪˈfɜːrz spɔːrts, jɛt boʊθ frɛndz ˈɔːlweɪz faɪnd taɪm tuː ˈpræktɪs ˈspoʊkən ˈɪŋɡlɪʃ ˌkɒnvərˈseɪʃn təˈɡɛðər ˈɑːftər ˈɛvri klɑːs/',
    context: 'الهدف التعليمي: التعبير عن الهوايات والتفضيلات الشخصية | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 2 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l8_c6',
    num: '[6]',
    en: 'The main idea is the most important thing the speaker wants to say, and good listeners focus on it first.',
    ar: 'الفكرة الرئيسية هي أهم شيء يريد المتحدث قوله، والمستمعون الجيدون يركزون عليها أولاً.',
    nhqra: 'ذَا مِين آيْدِيا إِز ذَا مُوسْت إِمْپُورْتَنْت ثِينْغ ذَا سْبِيكَر وُونْتس تُو سِي، آنْد غُود لِيسْنَرْز فُوكَس أُن إِت فِيرْسْت.',
    ipa: '/ðə meɪn aɪˈdɪə ɪz ðə moʊst ɪmˈpɔːrtnt θɪŋ ðə ˈspiːkər wɒnts tuː seɪ, ænd ɡʊd ˈlɪsnərz ˈfoʊkəs ɒn ɪt fɜːrst/',
    context: 'الهدف التعليمي: تعريف الفكرة الرئيسية في مهارات الاستماع | يخدم: Study Skills / Listening',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 2 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l8_c7',
    num: '[7]',
    introSentence: 'Read the text and find the main idea.',
    en: 'Hello, I am Nadia, a new student in the English class. I come from Constantine, and I want to improve my speaking. This is my colleague Yacine; he helps me practise every week.',
    ar: 'مرحبًا، أنا نادية، طالبة جديدة في قسم الإنجليزية. أتيت من قسنطينة، وأريد تحسين تحدثي. هذا زميلي ياسين؛ يساعدني على التدرب كل أسبوع.',
    nhqra: 'هَلُو، آي آم نَادْيَا، إِ نْيُو سْتْيُودَنْت إِن ذِي إِنْغْلِيش كْلَاس. آي كَام فْرُوم قُسَنْطِينَة، آنْد آي وُونْت تُو إِمْپْرُوڤ مَاي سْبِيكِينغ. ذِيس إِز مَاي كُولِيغ يَاسِين؛ هِي هِيلْپْس مِي پْرَاكْتِيس إِيڤْرِي وِيك.',
    ipa: '/həˈloʊ, aɪ æm ˈnædjə, ə njuː ˈstjuːdənt ɪn ðiː ˈɪŋɡlɪʃ klɑːs. aɪ kʌm frɒm ˌkɒnstənˈtiːn, ænd aɪ wɒnt tuː ɪmˈpruːv maɪ ˈspiːkɪŋ. ðɪs ɪz maɪ ˈkɒliːɡ jæˈsiːn; hiː hɛlps miː ˈpræktɪs ˈɛvri wiːk/',
    paragraph: 'Hello, I am Nadia, a new student in the English class. I come from Constantine, and I want to improve my speaking. This is my colleague Yacine; he helps me practise every week.',
    context: 'الجملة التمهيدية: Read the text and find the main idea. • الهدف التعليمي: فقرة تقديم ذات وزميل واستخراج الفكرة الرئيسية (32 كلمة) | يخدم: Oral Expression + Study Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 2 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l8_c8',
    num: '[8]',
    introSentence: 'Listen first, then repeat the paragraph and introduce your partner to the class.',
    en: 'My partner is Amina. She is twenty-one years old, and she studies physics. She speaks three languages, and she wants to become an engineer after graduation.',
    ar: 'شريكتي هي أمينة. عمرها إحدى وعشرون سنة، وهي تدرس الفيزياء. تتحدث ثلاث لغات، وتريد أن تصبح مهندسة بعد التخرج.',
    nhqra: 'مَاي پـَارْتْنَر إِز أَمِينَة. شِي إِز تْوِينْتِي-وَان يِيرْز أُولْد، آنْد شِي سْتَادِيز فِيزِيكْس. شِي سْبِيكْس ثْرِي لَانْغْوِيدْجِيز، آنْد شِي وُونْتس تُو بِيكَام آن إِنْجِينِير أَفْتَر غْرَادْجُوِيشَن.',
    ipa: '/maɪ ˈpɑːrtnər ɪz əˈmiːnə. ʃiː ɪz ˈtwɛnti wʌn jɪərz oʊld, ænd ʃiː ˈstʌdiz ˈfɪzɪks. ʃiː spiːks θriː ˈlæŋɡwɪdʒɪz, ænd ʃiː wɒnts tuː bɪˈkʌm ən ˌɛndʒɪˈnɪər ˈæftər ˌɡrædʒuˈeɪʃən/',
    paragraph: 'My partner is Amina. She is twenty-one years old, and she studies physics. She speaks three languages, and she wants to become an engineer after graduation.',
    context: 'الجملة التمهيدية: Listen first, then repeat the paragraph and introduce your partner to the class. • الهدف التعليمي: فقرة تدريبية لتقديم شريك الدراسة أمام الزملاء (26 كلمة) | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 2 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson8: Lesson = {
  id: 'l1s1_w3_l8',
  name: 'الدرس 8 (الأسبوع 3 / الحصة 2): Oral Expression — Introducing Yourself and Others + Listening for Main Ideas',
  category: 'English Licence • L1 • S1',
  icon: '🤝',
  description: 'تقديم النفس والآخرين بطلاقة، التعبير عن التفضيلات، وفهم واستخراج الفكرة الرئيسية عند الاستماع.',
  academicModule: 'Oral Expression + Study Skills',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة (جامعة أفلو 2023–2024)',
  grammarNotes: 'صيغ التقديم الرسمي وغير الرسمي (Let me introduce, This is, Nice to meet you)، ضمائر الفاعل، والبحث عن الفكرة الرئيسية.',
  practiceTip: 'استمع لنموذج النطق، انطق كل بطاقة ثلاث مرات بثقة وإيقاع طبيعي، ثم قدم زميلك أمام القسم.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson8Cards,
  ...L1_S1_SCOPE
};

/**
 * الدرس 9 (الأسبوع 3 / الحصة 3): Reading — Skimming and Scanning
 */
const lesson9Cards: CardItem[] = [
  {
    id: 'l1s1_w3_l9_c1',
    num: '[1]',
    en: 'Skimming means reading quickly to get the general idea of a text before deciding which important sections need deeper and careful study.',
    ar: 'التصفح (Skimming) يعني القراءة السريعة للحصول على الفكرة العامة للنص قبل تحديد الأقسام المهمة التي تحتاج دراسة أعمق وأكثر عناية.',
    nhqra: 'سْكِيمِينغ مِينْز رِيدِينغ كْوِيكْلِي تُو غِيت ذَا جِينِرَال آيْدِيا أُوف إِ تِيكْسْت بِيفُور دِيسَايْدِينغ وِيتْش إِمْپُورْتَنْت سِيكْشَنز نِيد دِيپـَر آنْد كِيرْفُول سْتَادِي.',
    ipa: '/ˈskɪmɪŋ miːnz ˈriːdɪŋ ˈkwɪkli tuː ɡɛt ðə ˈdʒɛnrəl aɪˈdɪə əv ə tɛkst bɪˈfɔːr dɪˈsaɪdɪŋ wɪtʃ ɪmˈpɔːrtnt ˈsɛkʃnz niːd ˈdiːpər ænd ˈkɛərfʊl ˈstʌdi/',
    context: 'الهدف التعليمي: تعريف استراتيجية Skimming | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 3 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l9_c2',
    num: '[2]',
    en: 'Scanning means looking quickly for one specific piece of information, such as a key date, name, or number inside texts.',
    ar: 'المسح (Scanning) يعني البحث السريع عن معلومة محددة بعينها، مثل تاريخ مهم أو اسم أو رقم داخل النصوص.',
    nhqra: 'سْكَانِينغ مِينْز لُوكِينغ كْوِيكْلِي فُور وَان سْپِيسِيفِيك پِيس أُوف إِنْفُورْمِيشَن، سَاتْش آز إِ كِي دِيت، نِيم، أُور نَامْبَر إِنْسَايْد تِيكْسْتس.',
    ipa: '/ˈskænɪŋ miːnz ˈlʊkɪŋ ˈkwɪkli fɔːr wʌn spəˈsɪfɪk piːs əv ˌɪnfərˈmeɪʃən, sʌtʃ æz ə kiː deɪt, neɪm, ɔːr ˈnʌmbər ɪnˈsaɪd tɛksts/',
    context: 'الهدف التعليمي: تعريف استراتيجية Scanning | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 3 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l9_c3',
    num: '[3]',
    en: 'When we skim, we read the title and the first sentence of each paragraph to understand the main topic rapidly.',
    ar: 'عندما نتصفح، نقرأ العنوان والجملة الأولى من كل فقرة لنفهم الموضوع الرئيسي بسرعة.',
    nhqra: 'وِين وِي سْكِيم، وِي رِيد ذَا تَايْتل آنْد ذَا فِيرْسْت سِينْتِينس أُوف إِيتش پـَارَاغْرَاف تُو أَنْدَرْسْتَانْد ذَا مِين تُوپِيك رَاپِيدْلِي.',
    ipa: '/wɛn wiː skɪm, wiː riːd ðə ˈtaɪtl ænd ðə fɜːrst ˈsɛntəns əv iːtʃ ˈpærəɡrɑːf tuː ˌʌndərˈstænd ðə meɪn ˈtɒpɪk ˈræpɪdli/',
    context: 'الهدف التعليمي: كيفية تطبيق Skimming عمليًا | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 3 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l9_c4',
    num: '[4]',
    en: 'When we scan, we look for names, numbers, and dates instead of reading every single word in the whole article.',
    ar: 'عندما نمسح، نبحث عن الأسماء والأرقام والتواريخ بدلاً من قراءة كل كلمة منفردة في المقال بأكمله.',
    nhqra: 'وِين وِي سْكَان، وِي لُوك فُور نِيمْز، نَامْبَرْز، آنْد دِيتس إِنْسْتِيد أُوف رِيدِينغ إِيڤْرِي سِينْغْل وُورْد إِن ذَا هُول آرْتِيكْل.',
    ipa: '/wɛn wiː skæn, wiː lʊk fɔːr neɪmz, ˈnʌmbərz, ænd deɪts ɪnˈstɛd əv ˈriːdɪŋ ˈɛvri ˈsɪŋɡl wɜːrd ɪn ðə hoʊl ˈɑːrtɪkl/',
    context: 'الهدف التعليمي: كيفية تطبيق Scanning للبحث عن أهداف محددة | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 3 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l9_c5',
    num: '[5]',
    en: 'Skimming saves time before careful reading because it lets university students preview long chapters and locate the key ideas and topics quickly.',
    ar: 'التصفح السريع يوفر الوقت قبل القراءة المتأنية لأنه يتيح لطلبة الجامعة معاينة الفصول الطويلة وتحديد الأفكار والموضوعات المفتاحية بسرعة.',
    nhqra: 'سْكِيمِينغ سِيڤْز تَايْم بِيفُور كِيرْفُول رِيدِينغ بِيكُوز إِت لِيتس يُونِيڤِيرْسِيتِي سْتْيُودَنْتس پْرِيڤْيُو لُونغ تْشَاپْتَرْز آنْد لُوكِيت ذَا كِي آيْدِياز آنْد تُوپِيكْس كْوِيكْلِي.',
    ipa: '/ˈskɪmɪŋ seɪvz taɪm bɪˈfɔːr ˈkɛərfəl ˈriːdɪŋ bɪˈkɒz ɪt lɛts ˌjuːnɪˈvɜːrsɪti ˈstjuːdənts ˈpriːvjuː lɒŋ ˈtʃæptərz ænd loʊˈkeɪt ðə kiː aɪˈdɪəz ænd ˈtɒpɪks ˈkwɪkli/',
    context: 'الهدف التعليمي: فائدة Skimming في إدارة وقت القراءة | يخدم: Reading / Study Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 3 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l9_c6',
    num: '[6]',
    en: 'Scanning helps us find specific information without reading everything, which is very useful when students are answering timed university reading comprehension questions.',
    ar: 'المسح يساعدنا على إيجاد معلومات محددة دون قراءة كل شيء، وهو أمر مفيد جدًا عندما يجيب الطلبة عن أسئلة الفهم القرائي المحددة بوقت في الجامعة.',
    nhqra: 'سْكَانِينغ هِيلْپْس أَس فَايْنْد سْپِيسِيفِيك إِنْفُورْمِيشَن وِيذَاوْت رِيدِينغ إِيڤْرِيثِينغ، وِيتْش إِز ڤِيرِي يُوسْفُول وِين سْتْيُودَنْتس آر آنْسَرِينغ تَايْمْد يُونِيڤِيرْسِيتِي رِيدِينغ كُومْپْرِيهِينْشَن كْوِيسْتْشَنز.',
    ipa: '/ˈskænɪŋ hɛlps ʌs faɪnd spəˈsɪfɪk ˌɪnfərˈmeɪʃən wɪˈðaʊt ˈriːdɪŋ ˈɛvriθɪŋ, wɪtʃ ɪz ˈvɛri ˈjuːsfʊl wɛn ˈstjuːdənts ɑːr ˈɑːnsərɪŋ taɪmd ˌjuːnɪˈvɜːrsɪti ˈriːdɪŋ ˌkɒmprɪˈhɛnʃn ˈkwɛstʃənz/',
    context: 'الهدف التعليمي: فائدة Scanning في البحث المركز | يخدم: Reading / Study Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 3 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l9_c7',
    num: '[7]',
    introSentence: 'Skim this paragraph in fifteen seconds, then tell me the general idea.',
    en: 'The university library opens at eight o\'clock every morning. Students borrow books, read newspapers, and study quietly together. It closes at six in the evening.',
    ar: 'تفتح مكتبة الجامعة في الساعة الثامنة صباح كل يوم. يستعير الطلبة الكتب ويقرؤون الجرائد ويدرسون بهدوء معًا. وتغلق في السادسة مساءً.',
    nhqra: 'ذَا يُونِيڤِيرْسِيتِي لَايْبْرَرِي أُوپنْز آت إِيت أُو كْلُوك إِيڤْرِي مُورْنِينغ. سْتْيُودَنْتس بُورُو بُوكْس، رِيد نْيُوزپِـيپـَرْز، آنْد سْتَادِي كْوَايَتْلِي تُوغِيذَر. إِت كْلُوزِيز آت سِيكْس إِن ذِي إِيڤْنِينغ.',
    ipa: '/ðə ˌjuːnɪˈvɜːrsɪti ˈlaɪbrəri ˈoʊpənz æt eɪt əˈklɒk ˈɛvri ˈmɔːrnɪŋ. ˈstjuːdənts ˈbɒroʊ bʊks, riːd ˈnjuːzpeɪpərz, ænd ˈstʌdi ˈkwaɪətli təˈɡɛðər. ɪt ˈkloʊzɪz æt sɪks ɪn ðiː ˈiːvnɪŋ/',
    paragraph: 'The university library opens at eight o\'clock every morning. Students borrow books, read newspapers, and study quietly together. It closes at six in the evening.',
    context: 'الجملة التمهيدية: Skim this paragraph in fifteen seconds, then tell me the general idea. • الهدف التعليمي: فقرة تدريبية سريعة على استخراج الفكرة العامة بـ Skimming (24 كلمة) | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 3 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w3_l9_c8',
    num: '[8]',
    introSentence: 'Scan the paragraph quickly and find: the time, the place, and the number.',
    en: 'On Saturday at ten o\'clock, thirty students visited the British Council in Algiers. They met three teachers and borrowed forty books for their English course.',
    ar: 'يوم السبت في الساعة العاشرة، زار ثلاثون طالبًا المركز الثقافي البريطاني في الجزائر العاصمة. التقوا بثلاثة أساتذة واستعاروا أربعين كتابًا لدورتهم في الإنجليزية.',
    nhqra: 'أُن سَاتَرْدِي آت تِين أُو كْلُوك، ثِيرْتِي سْتْيُودَنْتس ڤِيزِيتِد ذَا بْرِيتِيش كَاوْنْسِل إِن آلْجِيرْز. ذِي مِيت ثْرِي تِيتْشَرْز آنْد بُورُود فُورْتِي بُوكْس فُور ذِير إِنْغْلِيش كُورْس.',
    ipa: '/ɒn ˈsætərdeɪ æt tɛn əˈklɒk, ˈθɜːrti ˈstjuːdənts ˈvɪzɪtɪd ðə ˈbrɪtɪʃ ˈkaʊnsl ɪn ælˈdʒɪərz. ðeɪ mɛt θriː ˈtiːtʃərz ænd ˈbɒroʊd ˈfɔːrti bʊks fɔːr ðɛər ˈɪŋɡlɪʃ kɔːrs/',
    paragraph: 'On Saturday at ten o\'clock, thirty students visited the British Council in Algiers. They met three teachers and borrowed forty books for their English course.',
    context: 'الجملة التمهيدية: Scan the paragraph quickly and find: the time, the place, and the number. • الهدف التعليمي: فقرة تدريبية سريعة على المسح واستخراج أرقام وأماكن وأوقات بـ Scanning (26 كلمة) | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 3 • الحصة 3 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson9: Lesson = {
  id: 'l1s1_w3_l9',
  name: 'الدرس 9 (الأسبوع 3 / الحصة 3): Reading — Skimming and Scanning',
  category: 'English Licence • L1 • S1',
  icon: '📖',
  description: 'استراتيجيات القراءة الأكاديمية: القراءة السريعة للفكرة العامة (Skimming)، والمسح السريع للمعلومات المحددة (Scanning).',
  academicModule: 'Reading & Text Analysis',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة (جامعة أفلو 2023–2024)',
  grammarNotes: 'استراتيجيات القراءة: Skimming (العناوين وأوائل الفقرات للفكرة العامة)، Scanning (البحث عن أرقام وتواريخ وأسماء محددة).',
  practiceTip: 'اقرأ كل بطاقة ثلاث مرات وطبق التوقيت الزمني: 15 ثانية للفكرة العامة و 20 ثانية للمعلومة المحددة.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson9Cards,
  ...L1_S1_SCOPE
};

/**
 * الدرس 10 (الأسبوع 4 / الحصة 1): Grammar — Quantifiers and Prepositions + جرعة Linguistics: Saussure
 */
const lesson10Cards: CardItem[] = [
  {
    id: 'l1s1_w4_l10_c1',
    num: '[1]',
    en: 'A quantifier tells us how much or how many, helping university students distinguish countable nouns from uncountable nouns in sentences.',
    ar: 'أداة الكمية تخبرنا عن المقدار أو العدد، مما يساعد طلبة الجامعة على التمييز بين الأسماء المعدودة وغير المعدودة في الجمل.',
    nhqra: 'إِ كْوَانْتِيفَايَر تِيلْز أَس هَاو مَاتش أُور هَاو مَانِي، هِيلْپِينغ يُونِيڤِيرْسِيتِي سْتْيُودَنْتس دِيسْتِينْغْوِيش كَاوْنْتَبِل نَاوْنْز فْرُوم آنْكَاوْنْتَبِل نَاوْنْز إِن سِينْتِينسِيز.',
    ipa: '/ə ˈkwɒntɪfaɪər tɛlz ʌs haʊ mʌtʃ ɔːr haʊ ˈmɛni, ˈhɛlpɪŋ ˌjuːnɪˈvɜːrsɪti ˈstjuːdənts dɪˈstɪŋɡwɪʃ ˈkaʊntəbl naʊnz frəm ʌnˈkaʊntəbl naʊnz ɪn ˈsɛntənsɪz/',
    context: 'الهدف التعليمي: تعريف أداة الكمية (quantifier) | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 4 • الحصة 1 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w4_l10_c2',
    num: '[2]',
    en: 'There are many students and much noise in the corridor before our morning grammar lecture begins in the main hall.',
    ar: 'يوجد الكثير من الطلبة والكثير من الضجيج في الرواق قبل أن تبدأ محاضرة القواعد الصباحية في القاعة الرئيسية.',
    nhqra: 'ذِير آر مَانِي سْتْيُودَنْتس آنْد مَاتش نُويْز إِن ذَا كُورِيدُور بِيفُور آوَر مُورْنِينغ غْرَامَر لِيكْتْشَر بِیغِينْز إِن ذَا مِين هُول.',
    ipa: '/ðɛər ɑːr ˈmɛni ˈstjuːdənts ænd mʌtʃ nɔɪz ɪn ðə ˈkɒrɪdɔːr bɪˈfɔːr ˈaʊər ˈmɔːrnɪŋ ˈɡræmər ˈlɛktʃər bɪˈɡɪnz ɪn ðə meɪn hɔːl/',
    context: 'الهدف التعليمي: التمييز بين many (للمعدود) و much (لغير المعدود) | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 4 • الحصة 1 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w4_l10_c3',
    num: '[3]',
    en: 'We have some water, a few books, and a little time to review our grammar exercises together in the library.',
    ar: 'لدينا بعض الماء، وبضعة كتب، وقليل من الوقت لمراجعة تمارين القواعد معًا في المكتبة.',
    nhqra: 'وِي هَاڤ سَام وُوتَر، إِ فْيُو بُوكْس، آنْد إِ لِيتْل تَايْم تُو رِيڤْيُو آوَر غْرَامَر إِكْسِرْسَايْزِيز تُوغِيذَر إِن ذَا لَايْبْرَرِي.',
    ipa: '/wiː hæv sʌm ˈwɔːtər, ə fjuː bʊks, ænd ə ˈlɪtl taɪm tuː rɪˈvjuː ˈaʊər ˈɡræmər ˈɛksərsaɪzɪz təˈɡɛðər ɪn ðə ˈlaɪbrəri/',
    context: 'الهدف التعليمي: استعمال some و a few (معدود) و a little (غير معدود) | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 4 • الحصة 1 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w4_l10_c4',
    num: '[4]',
    en: 'The exam is on Monday, and the lesson is at nine o\'clock in room five according to our weekly timetable.',
    ar: 'الامتحان يوم الإثنين، والدرس في الساعة التاسعة في القاعة الخامسة وفقًا لجدولنا الأسبوعي.',
    nhqra: 'ذِي إِغْزَام إِز أُن مَانْدِي، آنْد ذَا لِيسْن إِز آت نَايْن أُو كْلُوك إِن رُوم فَايْڤ أَكُورْدِينغ تُو آوَر وِيكْلِي تَايْمْتِيبِل.',
    ipa: '/ðiː ɪɡˈzæm ɪz ɒn ˈmʌndeɪ, ænd ðə ˈlɛsn ɪz æt naɪn əˈklɒk ɪn ruːm faɪv əˈkɔːrdɪŋ tuː ˈaʊər ˈwiːkli ˈtaɪmteɪbl/',
    context: 'الهدف التعليمي: حروف جر الزمان: on مع الأيام و at مع الساعات | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 4 • الحصة 1 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w4_l10_c5',
    num: '[5]',
    en: 'My notebook is on the desk, and my bag is under the chair while I copy the grammar examples carefully.',
    ar: 'كراستي على المكتب، وحقيبتي تحت الكرسي بينما أنقل أمثلة القواعد بعناية.',
    nhqra: 'مَاي نُوتْبُوك إِز أُن ذَا دِيسْك، آنْد مَاي بَاغ إِز أَنْدَر ذَا تْشِير وَايْل آي كُوپِي ذَا غْرَامَر إِغْزَامْپِلْز كِيرْفُولِي.',
    ipa: '/maɪ ˈnoʊtbʊk ɪz ɒn ðə dɛsk, ænd maɪ bæɡ ɪz ˈʌndər ðə tʃɛər waɪl aɪ ˈkɒpi ðə ˈɡræmər ɪɡˈzɑːmplz ˈkɛərfəli/',
    context: 'الهدف التعليمي: حروف جر المكان: on (فوق/على) و under (تحت) | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 4 • الحصة 1 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w4_l10_c6',
    num: '[6]',
    en: 'Saussure explained that words relate to each other in sequences and through choices within every meaningful sentence of human language.',
    ar: 'شرح سوسير أن الكلمات ترتبط ببعضها في متواليات ومن خلال خيارات داخل كل جملة ذات معنى في اللغة البشرية.',
    nhqra: 'سُوسِير إِكْسْپْلِينْد ذَات وُورْدز رِيلِيت تُو إِيتش أَذَر إِن سِيكْوِينْسِيز آنْد ثْرُو تْشُويْسِيز وِيذِين إِيڤْرِي مِينِينغْفُول سِينْتِينس أُوف هْيُومَن لَانْغْوِيدْج.',
    ipa: '/soʊˈsjʊər ɪkˈspleɪnd ðæt wɜːrdz rɪˈleɪt tuː iːtʃ ˈʌðər ɪn ˈsiːkwənsɪz ænd θruː ˈtʃɔɪsɪz wɪˈðɪn ˈɛvri ˈmiːnɪŋfl ˈsɛntəns əv ˈhjuːmən ˈlæŋɡwɪdʒ/',
    context: 'الهدف التعليمي: جرعة لغويات: سوسير والعلاقات التركيبية والاستبدالية | يخدم: Linguistics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 4 • الحصة 1 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w4_l10_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and find all the quantifiers.',
    en: 'Every morning, many students come early to the library. Some read quietly, a few work on computers, and others borrow many books before the first lecture begins.',
    ar: 'كل صباح، يأتي الكثير من الطلبة باكرًا إلى المكتبة. البعض يقرأ بهدوء، وقليل منهم يعمل على الحواسيب، والآخرون يستعيرون كتبًا كثيرة قبل بدء المحاضرة الأولى.',
    nhqra: 'إِيڤْرِي مُورْنِينغ، مَانِي سْتْيُودَنْتس كَام إِيرْلِي تُو ذَا لَايْبْرَرِي. سَام رِيد كْوَايَتْلِي، إِ فْيُو وُورْك أُن كُومْپْيُوتَرْز، آنْد أَذَرْز بُورُو مَانِي بُوكْس بِيفُور ذَا فِيرْسْت لِيكْتْشَر بِیغِينْز.',
    ipa: '/ˈɛvri ˈmɔːrnɪŋ, ˈmɛni ˈstjuːdənts kʌm ˈɜːrli tuː ðə ˈlaɪbrəri. sʌm riːd ˈkwaɪətli, ə fjuː wɜːrk ɒn kəmˈpjuːtərz, ænd ˈʌðərz ˈbɒroʊ ˈmɛni bʊks bɪˈfɔːr ðə فɜːrst ˈlɛktʃər bɪˈɡɪnz/',
    paragraph: 'Every morning, many students come early to the library. Some read quietly, a few work on computers, and others borrow many books before the first lecture begins.',
    context: 'الجملة التمهيدية: Read the paragraph and find all the quantifiers. • الهدف التعليمي: فقرة تطبيقية لاستخراج وتثبيت أدوات الكمية (26 كلمة) | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 4 • الحصة 1 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w4_l10_c8',
    num: '[8]',
    introSentence: 'Listen, then read and notice how prepositions of time and place organise the text.',
    en: 'The English club meets on Thursday at four o\'clock in room twelve. Every week, students from different groups gather there and speak English together for one hour.',
    ar: 'يلتقي نادي اللغة الإنجليزية يوم الخميس في الساعة الرابعة في القاعة رقم 12. كل أسبوع، يجتمع الطلبة من أفواج مختلفة هناك ويتحدثون الإنجليزية معًا لمدة ساعة.',
    nhqra: 'ذِي إِنْغْلِيش كْلَاب مِيتس أُن ثِيرْزْدِي آت فُور أُو كْلُوك إِن رُوم تْوِيلْڤ. إِيڤْرِي وِيك، سْتْيُودَنْتس فْرُوم دِيفْرَنْت غْرُوپس غَاذَر ذِير آنْد سْبِيك إِنْغْلِيش تُوغِيذَر فُور وَان آوَر.',
    ipa: '/ðiː ˈɪŋɡlɪʃ klʌb miːts ɒn ˈθɜːrzdeɪ æt fɔːr əˈklɒk ɪn ruːm twɛlv. ˈɛvri wiːk, ˈstjuːdənts frɒm ˈdɪfrənt ɡruːps ˈɡæðər ðɛər ænd spiːk ˈɪŋɡlɪʃ təˈɡɛðər fɔːr wʌn ˈaʊər/',
    paragraph: 'The English club meets on Thursday at four o\'clock in room twelve. Every week, students from different groups gather there and speak English together for one hour.',
    context: 'الجملة التمهيدية: Listen, then read and notice how prepositions of time and place organise the text. • الهدف التعليمي: فقرة تطبيقية لتوظيف حروف جر الزمان والمكان (26 كلمة) | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 4 • الحصة 1 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson10: Lesson = {
  id: 'l1s1_w4_l10',
  name: 'الدرس 10 (الأسبوع 4 / الحصة 1): Grammar — Quantifiers and Prepositions + جرعة Linguistics: Saussure',
  category: 'English Licence • L1 • S1',
  icon: '📐',
  description: 'أدوات الكمية (many/much, some, a few, a little)، حروف الجر للزمان والمكان (on, at, under)، ومفهوم سوسير حول المتواليات والاختيارات.',
  academicModule: 'Grammar + Linguistics',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة (جامعة أفلو 2023–2024)',
  grammarNotes: 'التمييز بين المعدود وغير المعدود (many/much, few/little)، حروف الجر (on/at/under)، وجرعة Saussure: العلاقات التتابعية (sequences/syntagmatic) والاختيارية (choices/paradigmatic).',
  practiceTip: 'استمع للنموذج مع إبراز أدوات الكمية وحروف الجر، انطق كل بطاقة ثلاث مرات، واستخرج العناصر المطلوبة من الفقرتين.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson10Cards,
  ...L1_S1_SCOPE
};

/**
 * =========================================================================
 * الدرس 11 (الأسبوع 5 / الحصة 2): Oral Expression — Reasons for Choosing English + Expressing Opinions
 * المرجع الرسمي: Compréhension and Oral Expression 1
 * قاعدة المستوى: 6 بطاقات تدريبية (10-16 كلمة) + بطاقتان تطبيقيتان (55-80 كلمة)
 * =========================================================================
 */
const lesson11Cards: CardItem[] = [
  {
    id: 'l1s1_w5_l11_c1',
    num: '[1]',
    en: 'I chose English because it allows me to communicate with people from different countries and understand their diverse cultures clearly.',
    ar: 'اخترت الإنجليزية لأنها تتيح لي التواصل مع أشخاص من بلدان مختلفة وفهم ثقافاتهم المتنوعة بوضوح.',
    nhqra: 'آي تْشُوز إِنْغْلِيش بِيكُوز إِت أَلَاوْز مِي تُو كُومْيُونِيكِيت وِيذ پِـيپْل فْرُوم دِيفْرَنْت كَانْتْرِيز آنْد أَنْدَرْسْتَانْد ذِير دَايْڤِيرْس كَالْتْشَرْز كْلِيرْلِي.',
    ipa: '/aɪ tʃoʊz ˈɪŋɡlɪʃ bɪˈkəz ɪt əˈlaʊz miː tuː kəˈmjuːnɪkeɪt wɪð ˈpiːpl frɒm ˈdɪfrənt ˈkʌntriz ænd ˌʌndərˈstænd ðɛər daɪˈvɜːrs ˈkʌltʃərz ˈklɪərli/',
    context: 'الهدف التعليمي: التعبير عن سبب اختيار التخصص باستعمال because | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 2 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l11_c2',
    num: '[2]',
    en: 'I am studying English because I want to improve my communication skills and become more confident during university oral discussions.',
    ar: 'أنا أدرس الإنجليزية لأنني أريد تحسين مهارات التواصل لدي وأن أصبح أكثر ثقة أثناء المناقشات الشفوية الجامعية.',
    nhqra: 'آي آم سْتَادِيِينغ إِنْغْلِيش بِيكُوز آي وُونْت تُو إِمْپْرُوڤ مَاي كُومْيُونِيكِيشَن سْكِيلْز آنْد بِيكَام مُور كُونْفِيدَنْت دْيُورِينغ يُونِيڤِيرْسِيتِي أُورَال دِيسْكَاشَنْز.',
    ipa: '/aɪ æm ˈstʌdiɪŋ ˈɪŋɡlɪʃ bɪˈkəz aɪ wɒnt tuː ɪmˈpruːv maɪ kəˌmjuːnɪˈkeɪʃn skɪlz ænd bɪˈkʌm mɔːr ˈkɒnfɪdənt ˈdjʊərɪŋ ˌjuːnɪˈvɜːrsɪti ˈɔːrəl dɪˈskʌʃnz/',
    context: 'الهدف التعليمي: صياغة أهداف التعلم وتطوير الثقة بالنفس | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 2 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l11_c3',
    num: '[3]',
    en: 'In my opinion, learning a foreign language requires regular practice, patience, and motivation inside the classroom and beyond every day.',
    ar: 'في رأيي، يتطلب تعلم لغة أجنبية ممارسة منتظمة وصبرًا وحافزًا داخل القسم وخارجه كل يوم.',
    nhqra: 'إِن مَاي أُو‌پِينْيَن، لِيرْنِينغ إِ فُورِين لَانْغْوِيدْج رِيكْوَايَرْز رِيغْيُولَار پْرَاكْتِيس، پِيشَنَس، آنْد مُوتِيڤِيشَن إِنْسَايْد ذَا كْلَاسْرُوم آنْد بِيُونْد إِيڤْرِي دِي.',
    ipa: '/ɪn maɪ əˈpɪnjən, ˈlɜːrnɪŋ ə ˈfɒrən ˈlæŋɡwɪdʒ rɪˈkwaɪərz ˈrɛɡjələr ˈpræktɪs, ˈpeɪʃns, ænd ˌmoʊtɪˈveɪʃn ˌɪnˈsaɪd ðə ˈklɑːsruːm ænd bɪˈjɒnd ˈɛvri deɪ/',
    context: 'الهدف التعليمي: إبداء الرأي باستعمال In my opinion وتعداد المتطلبات | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 2 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l11_c4',
    num: '[4]',
    en: 'I believe English is important for university students because many academic resources are written in it across modern research fields.',
    ar: 'أعتقد أن الإنجليزية مهمة لطلبة الجامعة لأن العديد من المراجع الأكاديمية مكتوبة بها في مختلف مجالات البحث الحديثة.',
    nhqra: 'آي بِيلِيڤ إِنْغْلِيش إِز إِمْپُورْتَنْت فُور يُونِيڤِيرْسِيتِي سْتْيُودَنْتس بِيكُوز مَانِي أَكَادِيمِيك رِيسُورْسِيز آر رِيتْن إِن إِت أَكْرُوس مُودَرْن رِيسِيرْتْش فِيلْدز.',
    ipa: '/aɪ bɪˈliːv ˈɪŋɡlɪʃ ɪz ɪmˈpɔːrtnt fɔːr ˌjuːnɪˈvɜːrsɪti ˈstjuːdənts bɪˈkəz ˈmɛni ˌækəˈdɛmɪk rɪˈsɔːrsɪz ɑːr ˈrɪtn ɪn ɪt əˈkrɒs ˈmɒdərn rɪˈsɜːrtʃ fiːldz/',
    context: 'الهدف التعليمي: إبداء الرأي باستعمال I believe مع تبرير أكاديمي | يخدم: Oral Expression + Study Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 2 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l11_c5',
    num: '[5]',
    en: 'One reason I enjoy English is that it gives me access to different cultures and ideas through books and discussions.',
    ar: 'أحد الأسباب التي تجعلني أستمتع بالإنجليزية هو أنها تتيح لي الاطلاع على ثقافات وأفكار مختلفة عبر الكتب والمناقشات.',
    nhqra: 'وَان رِيزِن آي إِنْجُوي إِنْغْلِيش إِز ذَات إِت غِيڤْز مِي أَكْسِيس تُو دِيفْرَنْت كَالْتْشَرْز آنْد آيْدِياز ثْرُو بُوكْس آنْد دِيسْكَاشَنْز.',
    ipa: '/wʌn ˈriːzn aɪ ɪnˈdʒɔɪ ˈɪŋɡlɪʃ ɪz ðæt ɪt ɡɪvz miː ˈæksɛs tuː ˈdɪfrənt ˈkʌltʃərz ænd aɪˈdɪəz θruː bʊks ænd dɪˈskʌʃnz/',
    context: 'الهدف التعليمي: التعبير عن الدوافع الثقافية باستعمال One reason is that | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 2 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l11_c6',
    num: '[6]',
    en: 'I agree that speaking practice is essential, but students also need to develop their listening, reading, and writing skills every week.',
    ar: 'أوافق على أن ممارسة التحدث أمر أساسي، لكن الطلبة يحتاجون أيضًا إلى تطوير مهارات الاستماع والقراءة والكتابة لديهم كل أسبوع.',
    nhqra: 'آي أَغْرِي ذَات سْبِيكِينغ پْرَاكْتِيس إِز إِسِينْشَل، بَات سْتْيُودَنْتس أُولْسُو نِيد تُو دِيڤِيلُوڤ ذِير لِيسْنِينغ، رِيدِينغ، آنْد رَايْتِينغ سْكِيلْز إِيڤْرِي وِيك.',
    ipa: '/aɪ əˈɡriː ðæt ˈspiːkɪŋ ˈpræktɪs ɪz ɪˈsɛnʃl, bʌt ˈstjuːdənts ˈɔːlsoʊ niːd tuː dɪˈvɛləp ðɛər ˈlɪsnɪŋ, ˈriːdɪŋ, ænd ˈraɪtɪŋ skɪlz ˈɛvri wiːk/',
    context: 'الهدف التعليمي: الاتفاق مع الاستدراك (I agree... but) والتكامل بين المهارات اللغوية | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 2 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l11_c7',
    num: '[7]',
    introSentence: 'Read the paragraph, identify the student’s reasons for learning English, and explain them in your own words.',
    en: 'Many university students choose English because it can support their academic and professional development. Some students want to communicate more confidently, while others need English to understand articles, books, and online resources. For me, learning English is also an opportunity to discover new cultures and exchange ideas with people from different backgrounds. These reasons show that English connects study, work, and personal growth.',
    ar: 'يختار العديد من طلبة الجامعة دراسة الإنجليزية لأنها يمكن أن تدعم تطورهم الأكاديمي والمهني. يرغب بعض الطلبة في التواصل بثقة أكبر، بينما يحتاجها آخرون لفهم المقالات والكتب والمراجع الرقمية. وبالنسبة لي، يعد تعلم الإنجليزية أيضًا فرصة لاكتشاف ثقافات جديدة وتبادل الأفكار مع أشخاص من خلفيات مختلفة. تُظهر هذه الأسباب أن الإنجليزية تربط بين الدراسة والعمل والنمو الشخصي.',
    nhqra: 'مَانِي يُونِيڤِيرْسِيتِي سْتْيُودَنْتس تْشُوز إِنْغْلِيش بِيكُوز إِت كَان سَاپُورْت ذِير أَكَادِيمِيك آنْد پْرُوفِيشَنَال دِيڤِيلُوڤْمِينْت...',
    ipa: '/ˈmɛni ˌjuːnɪˈvɜːrsɪti ˈstjuːdənts tʃuːz ˈɪŋɡlɪʃ bɪˈkəz ɪt kæn səˈpɔːrt ðɛər ˌækəˈdɛmɪk ænd prəˈfɛʃənl dɪˈvɛləpmənt.../',
    paragraph: 'Many university students choose English because it can support their academic and professional development. Some students want to communicate more confidently, while others need English to understand articles, books, and online resources. For me, learning English is also an opportunity to discover new cultures and exchange ideas with people from different backgrounds. These reasons show that English connects study, work, and personal growth.',
    context: 'الجملة التمهيدية: Read the paragraph, identify the student’s reasons for learning English, and explain them in your own words. • الهدف التعليمي: فقرة تطبيقية لاستخراج أسباب تعلم الإنجليزية وإعادة صياغتها (63 كلمة) | يخدم: Oral Expression + Listening',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 2 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l11_c8',
    num: '[8]',
    introSentence: 'Listen to the model, repeat the paragraph, then give your own opinion about learning English.',
    en: 'I believe that learning English is more than memorizing vocabulary and grammar rules. Students need regular opportunities to listen, speak, read, and write in meaningful situations. Although improving a foreign language can sometimes be difficult, consistent practice can gradually increase both accuracy and confidence. For this reason, teachers should create activities that encourage real communication in every lesson.',
    ar: 'أعتقد أن تعلم الإنجليزية هو أكثر من مجرد حفظ المفردات وقواعد النحو. يحتاج الطلبة إلى فرص منتظمة للاستماع والتحدث والقراءة والكتابة في مواقف ذات معنى. وعلى الرغم من أن تحسين لغة أجنبية قد يكون صعبًا في بعض الأحيان، إلا أن الممارسة المستمرة تزيد تدريجيًا من الدقة والثقة معًا. ولهذا السبب، ينبغي للأساتذة إنشاء أنشطة تشجع على التواصل الحقيقي في كل حصة.',
    nhqra: 'آي بِيلِيڤ ذَات لِيرْنِينغ إِنْغْلِيش إِز مُور ذَان مِيمُورَايْزِينغ ڤُوكَابْيُولَرِي آنْد غْرَامَار رُولْز...',
    ipa: '/aɪ bɪˈliːv ðæt ˈlɜːrnɪŋ ˈɪŋɡlɪʃ ɪz mɔːr ðæn ˈmɛməraɪzɪŋ vəʊˈkæbjəleri ænd ˈɡræmər ruːlz.../',
    paragraph: 'I believe that learning English is more than memorizing vocabulary and grammar rules. Students need regular opportunities to listen, speak, read, and write in meaningful situations. Although improving a foreign language can sometimes be difficult, consistent practice can gradually increase both accuracy and confidence. For this reason, teachers should create activities that encourage real communication in every lesson.',
    context: 'الجملة التمهيدية: Listen to the model, repeat the paragraph, then give your own opinion about learning English. • الهدف التعليمي: فقرة تطبيقية لإبداء الرأي في تعلم اللغة (58 كلمة) | يخدم: Oral Expression + Listening',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 2 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson11: Lesson = {
  id: 'l1s1_w5_l11',
  name: 'الدرس 11 (الأسبوع 5 / الحصة 2): Oral Expression — Reasons for Choosing English + Expressing Opinions',
  category: 'English Licence • L1 • S1',
  icon: '🗣️',
  description: 'مناقشة أسباب اختيار دراسة اللغة الإنجليزية والتعبير عن الآراء بوضوح ومفردات أكاديمية مترابطة.',
  academicModule: 'Oral Expression + Listening',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة (جامعة أفلو 2023–2024)',
  grammarNotes: 'صيغ التعبير عن الرأي والتعليل: because, although, in my opinion, I believe, one reason، وترابط الجملة وترتيبها.',
  practiceTip: 'استمع للنموذج، ردد كل بطاقة 3 مرات، ثم قدم 4-5 جمل متصلة تشرح فيها سبب اختيارك للغة الإنجليزية.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson11Cards,
  ...L1_S1_SCOPE
};

/**
 * =========================================================================
 * الدرس 12 (الأسبوع 5 / الحصة 3): Reading — Previewing, Predicting + Making Inferences
 * المرجع الرسمي: Reading and Text Analysis 1
 * قاعدة المستوى: 6 بطاقات تدريبية (10-16 كلمة) + بطاقتان تطبيقيتان (55-80 كلمة)
 * =========================================================================
 */
const lesson12Cards: CardItem[] = [
  {
    id: 'l1s1_w5_l12_c1',
    num: '[1]',
    en: 'Previewing means looking at the title, headings, and key words before reading the whole text to build an initial overview.',
    ar: 'المعاينة الاستكشافية تعني النظر في العنوان والعناوين الفرعية والكلمات المفتاحية قبل قراءة النص بأكمله لبناء نظرة عامة أولية.',
    nhqra: 'پْرِيڤْيُوِينغ مِينْز لُوكِينغ آت ذَا تَايْتل، هِيدِينغز، آنْد كِي وُورْدز بِيفُور رِيدِينغ ذَا هُول تِيكْسْت تُو بِيلْد آن إِنِيشَال أُوڤَرڤْيُو.',
    ipa: '/ˈpriːvjuːɪŋ miːnz ˈlʊkɪŋ æt ðə ˈtaɪtl, ˈhɛdɪŋz, ænd kiː wɜːrdz bɪˈfɔːr ˈriːdɪŋ ðə hoʊl tɛkst tuː bɪld ən ɪˈnɪʃl ˈoʊvərvjuː/',
    context: 'الهدف التعليمي: تعريف استراتيجية المعاينة الاستكشافية Previewing | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 3 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l12_c2',
    num: '[2]',
    en: 'Before reading, we can predict the topic by examining the title and first few lines carefully with our reading partner.',
    ar: 'قبل القراءة، يمكننا التنبؤ بالموضوع من خلال فحص العنوان والأسطر القليلة الأولى بعناية مع شريكنا في القراءة.',
    nhqra: 'بِيفُور رِيدِينغ، وِي كَان پْرِيدِيكْت ذَا تُوپِيك بَاي إِغْزَامِينِينغ ذَا تَايْتل آنْد فِيرْسْت فْيُو لَايْنْز كِيرْفُولِي وِيذ آوَر رِيدِينغ پَارْتْنَر.',
    ipa: '/bɪˈfɔːr ˈriːdɪŋ, wiː kæn prɪˈdɪkt ðə ˈtɒpɪk baɪ ɪɡˈzæmɪnɪŋ ðə ˈtaɪtl ænd fɜːrst fjuː laɪnz ˈkɛərfəli wɪð ˈaʊər ˈriːdɪŋ ˈpɑːrtnər/',
    context: 'الهدف التعليمي: التنبؤ بموضوع النص اعتماداً على المقدمة والعنوان | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 3 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l12_c3',
    num: '[3]',
    en: 'A good prediction is based on clues from the text rather than on personal guesses when analysing academic reading passages.',
    ar: 'التنبؤ الجيد يستند إلى أدلة وقرائن من النص بدلاً من التخمينات الشخصية عند تحليل نصوص القراءة الأكاديمية.',
    nhqra: 'إِ غُود پْرِيدِيكْشَن إِز بِيسْت أُن كْلُوز فْرُوم ذَا تِيكْسْت رَاذَر ذَان أُن پِيرْسُونَال غِيسِيز وِين أَنَالَايْزِينغ أَكَادِيمِيك رِيدِينغ پَاسِيدْجِيز.',
    ipa: '/ə ɡʊd prɪˈdɪkʃn ɪz beɪst ɒn kluːz frɒm ðə tɛkst ˈrɑːðər ðæn ɒn ˈpɜːrsənl ˈɡɛsɪz wɛn ˈænəlaɪzɪŋ ˌækəˈdɛmɪk ˈriːdɪŋ ˈpæsɪdʒɪz/',
    context: 'الهدف التعليمي: بناء التوقع الأكاديمي على القرائن النصية لا التخمين العشوائي | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 3 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l12_c4',
    num: '[4]',
    en: 'An inference combines information from the text with what we already know to reach logical conclusions about the implied meaning.',
    ar: 'الاستنتاج يجمع بين المعلومات الواردة في النص وما نعرفه بالفعل مسبقًا للوصول إلى استنتاجات منطقية حول المعنى الضمني.',
    nhqra: 'آن إِنْفِرِينس كُومْبَايْنْز إِنْفُورْمِيشَن فْرُوم ذَا تِيكْسْت وِيذ وُوت وِي أُولْرِيدِي نُو تُو رِيتْش لُوجِيكَال كُونْكْلُوجَنْز أَبَاوْت ذِي إِمْپْلَايْد مِينِينغ.',
    ipa: '/ən ˈɪnfərəns kəmˈbaɪnz ˌɪnfərˈmeɪʃn frɒm ðə tɛkst wɪð wɒt wiː ɔːlˈrɛdi noʊ tuː riːtʃ ˈlɒdʒɪkl kənˈkluːʒnz əˈbaʊt ðiː ɪmˈplaɪd ˈmiːnɪŋ/',
    context: 'الهدف التعليمي: تعريف الاستنتاج (Inference) كدمج بين معطيات النص والمعرفة السابقة | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 3 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l12_c5',
    num: '[5]',
    en: 'Readers often need to infer information when the writer does not state the meaning directly inside the printed academic paragraph.',
    ar: 'يحتاج القراء غالبًا إلى استنتاج المعلومات عندما لا يصرّح الكاتب بالمعنى بشكل مباشر داخل الفقرة الأكاديمية المطبوعة.',
    nhqra: 'رِيدَرْز أُوفْن نِيد تُو إِنْفِير إِنْفُورْمِيشَن وِين ذَا رَايْتَر دَاز نُوت سْتِيت ذَا مِينِينغ دَايْرِكْتْلِي إِنْسَايْد ذَا پْرِينْتِد أَكَادِيمِيك پـَارَاغْرَاف.',
    ipa: '/ˈriːdərz ˈɒfn niːd tuː ɪnˈfɜːr ˌɪnfərˈmeɪʃn wɛn ðə ˈraɪtər dʌz nɒt steɪt ðə ˈmiːnɪŋ dəˈrɛktli ˌɪnˈsaɪd ðə ˈprɪntɪd ˌækəˈdɛmɪk ˈpærəɡrɑːf/',
    context: 'الهدف التعليمي: وظيفة الاستنتاج عند التعامل مع المعاني الضمنية | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 3 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l12_c6',
    num: '[6]',
    en: 'Previewing and predicting prepare the reader to understand the text more efficiently and identify its main ideas during careful reading.',
    ar: 'المعاينة والتنبؤ يُعدّان القارئ لفهم النص بكفاءة وفاعلية أكبر وتحديد أفكاره الرئيسية أثناء القراءة المتأنية.',
    nhqra: 'پْرِيڤْيُوِينغ آنْد پْرِيدِيكْتِينغ پْرِيپِير ذَا رِيدَر تُو أَنْدَرْسْتَانْد ذَا تِيكْسْت مُور إِفِيشَنْتْلِي آنْد آيْدِينْتِيفَاي إِتس مِين آيْدِياز دْيُورِينغ كِيرْفُول رِيدِينغ.',
    ipa: '/ˈpriːvjuːɪŋ ænd prɪˈdɪktɪŋ prɪˈpɛər ðə ˈriːdər tuː ˌʌndərˈstænd ðə tɛkst mɔːr ɪˈfɪʃntli ænd aɪˈdɛntɪfaɪ ɪts meɪn aɪˈdɪəz ˈdjʊərɪŋ ˈkɛərfʊl ˈriːdɪŋ/',
    context: 'الهدف التعليمي: فائدة المعاينة والتنبؤ في تسريع الفهم الاستيعابي | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 3 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l12_c7',
    num: '[7]',
    introSentence: 'Preview the paragraph for twenty seconds. Predict its topic before reading it carefully.',
    en: 'University libraries are changing as students increasingly use digital resources. Many libraries now provide electronic books, online journals, research databases, and quiet spaces for individual study. However, printed books and face-to-face academic support remain useful for many students. Librarians now help students search digital catalogues and evaluate online sources carefully. This new role makes the library a centre for both traditional and modern learning.',
    ar: 'تتغير مكتبات الجامعات مع تزايد استخدام الطلبة للمراجع الرقمية. توفر العديد من المكتبات الآن كتبًا إلكترونية ودوريات علمية عبر الإنترنت وقواعد بيانات بحثية ومساحات هادئة للدراسة الفردية. ومع ذلك، تظل الكتب المطبوعة والدعم الأكاديمي المباشر مفيدة للعديد من الطلبة. يساعد أمناء المكتبات الآن الطلبة في البحث في الفهارس الرقمية وتقييم المصادر عبر الإنترنت بعناية. هذا الدور الجديد يجعل المكتبة مركزًا للتعلم التقليدي والحديث معًا.',
    nhqra: 'يُونِيڤِيرْسِيتِي لَايْبْرَرِيز آر تْشِينْجِينغ آز سْتْيُودَنْتس إِنْكْرِيسِينغْلِي يُوز دِيجِيتَال رِيسُورْسِيز...',
    ipa: '/ˌjuːnɪˈvɜːrsɪti ˈlaɪbrəriz ɑːr ˈtʃeɪndʒɪŋ æz ˈstjuːdənts ɪnˈkriːsɪŋli juːz ˈdɪdʒɪtl rɪˈsɔːrsɪz.../',
    paragraph: 'University libraries are changing as students increasingly use digital resources. Many libraries now provide electronic books, online journals, research databases, and quiet spaces for individual study. However, printed books and face-to-face academic support remain useful for many students. Librarians now help students search digital catalogues and evaluate online sources carefully. This new role makes the library a centre for both traditional and modern learning.',
    context: 'الجملة التمهيدية: Preview the paragraph for twenty seconds. Predict its topic before reading it carefully. • الهدف التعليمي: فقرة تطبيقية للمعاينة والتنبؤ بموضوع المكتبات الرقمية (64 كلمة) | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 3 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w5_l12_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and answer the inference question: Why do libraries continue to provide printed books?',
    en: 'Although many students use online materials, some still prefer printed books when they need to concentrate for a long period. Printed texts can also be easier to annotate, compare, and review during intensive study. For this reason, university libraries continue to combine traditional resources with digital services, and librarians encourage students to choose the format that supports their learning goals best.',
    ar: 'على الرغم من أن العديد من الطلبة يستخدمون المواد الرقمية، إلا أن البعض لا يزال يفضل الكتب المطبوعة عندما يحتاجون إلى التركيز لفترة طويلة. كما يمكن أن تكون النصوص المطبوعة أسهل في تدوين الملاحظات والمقارنة والمراجعة أثناء الدراسة المكثفة. ولهذا السبب، تواصل مكتبات الجامعات الجمع بين المراجع التقليدية والخدمات الرقمية، ويشجع أمناء المكتبات الطلبة على اختيار الشكل الذي يدعم أهداف تعلمهم على أفضل وجه.',
    nhqra: 'أُولْذُو مَانِي سْتْيُودَنْتس يُوز أُونْلَايْن مَاتِيرِيَالْز، سَام سْتِيل پْرِيفِير پْرِينْتِد بُوكْس...',
    ipa: '/ɔːlˈðoʊ ˈmɛni ˈstjuːdənts juːz ˈɒnlaɪn məˈtɪəriəlz, sʌm stɪl prɪˈfɜːr ˈprɪntɪd bʊks.../',
    paragraph: 'Although many students use online materials, some still prefer printed books when they need to concentrate for a long period. Printed texts can also be easier to annotate, compare, and review during intensive study. For this reason, university libraries continue to combine traditional resources with digital services, and librarians encourage students to choose the format that supports their learning goals best.',
    context: 'الجملة التمهيدية: Read the paragraph and answer the inference question: Why do libraries continue to provide printed books? • الهدف التعليمي: فقرة تطبيقية لاستخلاص الاستنتاج حول الكتب الورقية والرقمية (61 كلمة) | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 5 • الحصة 3 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson12: Lesson = {
  id: 'l1s1_w5_l12',
  name: 'الدرس 12 (الأسبوع 5 / الحصة 3): Reading — Previewing, Predicting + Making Inferences',
  category: 'English Licence • L1 • S1',
  icon: '🔍',
  description: 'استراتيجيات القراءة المتقدمة: المعاينة الاستكشافية (Previewing)، التنبؤ بالمحتوى (Predicting)، وبناء الاستنتاجات المنطقية (Inferences).',
  academicModule: 'Reading & Text Analysis',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة (جامعة أفلو 2023–2024)',
  grammarNotes: 'استراتيجيات القراءة الأكاديمية: المعاينة عبر العناوين والكلمات المفتاحية، بناء التنبؤ على أدلة النص، والربط بين معلومات النص والمعرفة المسبقة لصياغة الاستنتاج.',
  practiceTip: 'استمع للقراءة النموذجية، قدّم توقعك للموضوع قبل قراءة الفقرة بـ 20 ثانية، ثم استخرج الاستنتاج مع الأدلة النصية.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson12Cards,
  ...L1_S1_SCOPE
};

/**
 * =========================================================================
 * الدرس 13 (الأسبوع 6 / الحصة 1): Study Skills + Digital Academic Skills — Time Management, Priorities + Academic Email
 * المرجع الرسمي: Study Skills + ICT and E-Learning 1
 * قاعدة المستوى: 6 بطاقات تدريبية (10-16 كلمة) + بطاقتان تطبيقيتان (55-80 كلمة)
 * =========================================================================
 */
const lesson13Cards: CardItem[] = [
  {
    id: 'l1s1_w6_l13_c1',
    num: '[1]',
    en: 'Good time management helps students finish their work before the deadlines and reduce academic stress throughout the entire university semester.',
    ar: 'الإدارة الجيدة للوقت تساعد الطلبة على إنهاء أعمالهم قبل المواعيد النهائية وتقليل التوتر الأكاديمي طوال السداسي الجامعي بأكمله.',
    nhqra: 'غُود تَايْم مَانِيجْمِينْت هِيلْپْس سْتْيُودَنْتس فِينِيش ذِير وُورْك بِيفُور ذَا دِيدْلَايْنْز آنْد رِيدْيُوس أَكَادِيمِيك سْتْرِيس ثْرُوآوْت ذِي إِنْتَايَر يُونِيڤِيرْسِيتِي سِيمِيسْتَر.',
    ipa: '/ɡʊd taɪm ˈmænɪdʒmənt hɛlps ˈstjuːdənts ˈfɪnɪʃ ðɛər wɜːrk bɪˈfɔːr ðə ˈdɛdlaɪnz ænd rɪˈdjuːs ˌækəˈdɛmɪk strɛs θruːˈaʊt ðiː ɪnˈtaɪər ˌjuːnɪˈvɜːrsɪti sɪˈmɛstər/',
    context: 'الهدف التعليمي: أهمية إدارة الوقت والالتزام بالمواعيد النهائية | يخدم: Study Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 1 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l13_c2',
    num: '[2]',
    en: 'We should give priority to important tasks and complete them first before spending our limited study hours on minor activities.',
    ar: 'ينبغي أن نمنح الأولوية للمهام المهمة وننجزها أولاً قبل إنفاق ساعات دراستنا المحدودة على أنشطة ثانوية.',
    nhqra: 'وِي شُود غِيڤ پْرَايُورِيتِي تُو إِمْپُورْتَنْت تَاْسْكْس آنْد كُومْپْلِيت ذِيم فِيرْسْت بِيفُور سْبِينْدِينغ آوَر لِيمِيتِد سْتَادِي آوَرْز أُن مَايْنَر آكْتِيڤِيتِيز.',
    ipa: '/wiː ʃʊd ɡɪv praɪˈɒrəti tuː ɪmˈpɔːrtnt tɑːsks ænd kəmˈpliːt ðɛm fɜːrst bɪˈfɔːr ˈspɛndɪŋ ˈaʊər ˈlɪmɪtɪd ˈstʌdi ˈaʊərz ɒn ˈmaɪnər ækˈtɪvətiz/',
    context: 'الهدف التعليمي: تحديد وترتيب الأولويات الأكاديمية | يخدم: Study Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 1 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l13_c3',
    num: '[3]',
    en: 'A weekly plan helps us balance study, rest, and free time so that every assignment receives enough attention without exhaustion.',
    ar: 'تساعدنا الخطة الأسبوعية على الموازنة بين الدراسة والراحة وأوقات الفراغ بحيث ينال كل واجب اهتمامًا كافيًا دون إرهاق.',
    nhqra: 'إِ وِيكْلِي پْلَان هِيلْپْس أَس بَالَانْس سْتَادِي، رِيْسْت، آنْد فْرِي تَايْم سُو ذَات إِيڤْرِي أَسَايْنْمِينْت رِيسِيڤْز إِينَاف أَتِينْشَن وِيذَاوْت إِغْزُوسْتْشَن.',
    ipa: '/ə ˈwiːkli plæn hɛlps ʌs ˈbæləns ˈstʌdi, rɛst, ænd friː taɪm soʊ ðæt ˈɛvri əˈsaɪnmənt rɪˈsiːvz ɪˈnʌf əˈtɛnʃn wɪˈðaʊt ɪɡˈzɔːstʃən/',
    context: 'الهدف التعليمي: التخطيط الأسبوعي المتوازن بين الدراسة والراحة | يخدم: Study Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 1 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l13_c4',
    num: '[4]',
    en: 'An academic email should have a clear subject and a polite greeting so your teacher immediately understands the main purpose.',
    ar: 'يجب أن يتضمن البريد الإلكتروني الأكاديمي موضوعًا واضحًا وتحية مهذبة حتى يفهم أستاذك الغرض الرئيسي فورًا.',
    nhqra: 'آن أَكَادِيمِيك إِيمِيل شُود هَاڤ إِ كْلِير سَابْجِيكْت آنْد إِ پُولَايْت غْرِيتِينغ سُو يُور تِيتْشَر إِمِيدْيَاتْلِي أَنْدَرْسْتَانْدز ذَا مِين پِيرْپَس.',
    ipa: '/ən ˌækəˈdɛmɪk ˈiːmeɪl ʃʊd hæv ə klɪər ˈsʌbdʒɪkt ænd ə pəˈlaɪt ˈɡriːtɪŋ soʊ jʊər ˈtiːtʃər ɪˈmiːdiətli ˌʌndərˈstændz ðə meɪn ˈpɜːrpəs/',
    context: 'الهدف التعليمي: المعايير المهنية لافتتاح البريد الأكاديمي | يخدم: Digital Academic Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 1 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l13_c5',
    num: '[5]',
    en: 'We write our message in short paragraphs and close with a polite phrase followed by our full name and group.',
    ar: 'نكتب رسالتنا في فقرات قصيرة ونختمها بعبارة مهذبة متبوعة باسمنا الكامل ورقم الفوج.',
    nhqra: 'وِي رَايْت آوَر مِيسِيدْج إِن شُورْت پـَارَاغْرَافْس آنْد كْلُوز وِيذ إِ پُولَايْت فْرِيز فُولُود بَاي آوَر فُول نِيم آنْد غْرُوپ.',
    ipa: '/wiː raɪt ˈaʊər ˈmɛsɪdʒ ɪn ʃɔːrt ˈpærəɡrɑːfs ænd kloʊz wɪð ə pəˈlaɪt freɪz ˈfɒloʊd baɪ ˈaʊər fʊl neɪm ænd ɡruːp/',
    context: 'الهدف التعليمي: هيكلة نص الرسالة الأكاديمية والختام المهذب | يخدم: Digital Academic Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 1 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l13_c6',
    num: '[6]',
    en: 'Before sending, we check the address, the attachment, and the spelling carefully to ensure clear and respectful academic digital communication.',
    ar: 'قبل الإرسال، نتحقق من عنوان البريد والمرفق وصحة الإملاء بعناية لضمان تواصل رقمي أكاديمي واضح ومحترم.',
    nhqra: 'بِيفُور سِينْدِينغ، وِي تْشِيك ذِي أَدْرِيس، ذِي أَتَاتْشْمِينْت، آنْد ذَا سْپِيلِينغ كِيرْفُولِي تُو إِنْشُور كْلِير آنْد رِيسْپِيكْتْفُول أَكَادِيمِيك دِيجِيتَال كُومْيُونِيكِيشَن.',
    ipa: '/bɪˈfɔːr ˈsɛndɪŋ, wiː tʃɛk ðiː əˈdrɛs, ðiː əˈtætʃmənt, ænd ðə ˈspɛlɪŋ ˈkɛərfəli tuː ɪnˈʃʊər klɪər ænd rɪˈspɛktfl ˌækəˈdɛmɪk ˈdɪdʒɪtl kəˌmjuːnɪˈkeɪʃn/',
    context: 'الهدف التعليمي: المراجعة النهائية قبل إرسال البريد الإلكتروني | يخدم: Digital Academic Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 1 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l13_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and list the three strategies the writer uses to manage time.',
    en: 'Many successful students manage their time by planning their week in advance. Every Sunday evening, they write a list of important tasks and give each one a clear deadline. They also divide large assignments into small daily steps, which makes difficult work feel easier and reduces stress before examinations. Finally, they leave short breaks between study sessions to keep their minds fresh and active.',
    ar: 'يدير العديد من الطلبة الناجحين أوقاتهم من خلال التخطيط لأسبوعهم مسبقًا. في مساء كل أحد، يكتبون قائمة بالمهام المهمة ويحددون موعدًا نهائيًا واضحًا لكل منها. كما يقسمون الواجبات الكبيرة إلى خطوات يومية صغيرة، مما يجعل العمل الصعب يبدو أسهل ويقلل التوتر قبل الامتحانات. وأخيرًا، يتركون فترات استراحة قصيرة بين حصص المذاكرة للحفاظ على صفاء أذهانهم ونشاطها.',
    nhqra: 'مَانِي سَاكْسِيسْفُول سْتْيُودَنْتس مَانِيج ذِير تَايْم بَاي پْلَانِينغ ذِير وِيك إِن أَدْڤَانْس...',
    ipa: '/ˈmɛni səkˈsɛsfʊl ˈstjuːdənts ˈmænɪdʒ ðɛər taɪm baɪ ˈplænɪŋ ðɛər wiːk ɪn ədˈvɑːns.../',
    paragraph: 'Many successful students manage their time by planning their week in advance. Every Sunday evening, they write a list of important tasks and give each one a clear deadline. They also divide large assignments into small daily steps, which makes difficult work feel easier and reduces stress before examinations. Finally, they leave short breaks between study sessions to keep their minds fresh and active.',
    context: 'الجملة التمهيدية: Read the paragraph and list the three strategies the writer uses to manage time. • الهدف التعليمي: فقرة تطبيقية لاستخراج استراتيجيات إدارة الوقت الثلاث (64 كلمة) | يخدم: Study Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 1 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l13_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and put the email steps in the correct order: subject, greeting, message, closing, checking.',
    en: 'When we write an academic email, we begin with a clear subject line that describes our request. Then we open with a polite greeting, write our message in short and simple paragraphs, and close with a respectful phrase. Before pressing send, we check the address, the attachment, and the spelling. This careful habit shows respect and makes communication clear.',
    ar: 'عندما نكتب بريدًا إلكترونيًا أكاديميًا، نبدأ بسطر موضوع واضح يصف طلبنا. ثم نفتتح بتحية مهذبة، ونكتب رسالتنا في فقرات قصيرة وبسيطة، ونختمها بعبارة احترام. وقبل الضغط على زر الإرسال، نتحقق من العنوان والمرفق وصحة الإملاء. تُظهر هذه العادة الدقيقة الاحترام وتجعل التواصل واضحًا.',
    nhqra: 'وِين وِي رَايْت آن أَكَادِيمِيك إِيمِيل، وِي بِیغِين وِيذ إِ كْلِير سَابْجِيكْت لَايْن ذَات دِيسْكْرَايْبْس أُور رِيكْوِيسْت...',
    ipa: '/wɛn wiː raɪt ən ˌækəˈdɛmɪk ˈiːmeɪl, wiː bɪˈɡɪn wɪð ə klɪər ˈsʌbdʒɪkt laɪn ðæt dɪˈskraɪbz ˈaʊər rɪˈkwɛst.../',
    paragraph: 'When we write an academic email, we begin with a clear subject line that describes our request. Then we open with a polite greeting, write our message in short and simple paragraphs, and close with a respectful phrase. Before pressing send, we check the address, the attachment, and the spelling. This careful habit shows respect and makes communication clear.',
    context: 'الجملة التمهيدية: Read the paragraph and put the email steps in the correct order: subject, greeting, message, closing, checking. • الهدف التعليمي: فقرة تطبيقية لترتيب خطوات كتابة البريد الأكاديمي (59 كلمة) | يخدم: Digital Academic Skills',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 1 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson13: Lesson = {
  id: 'l1s1_w6_l13',
  name: 'الدرس 13 (الأسبوع 6 / الحصة 1): Study Skills + Digital Academic Skills — Time Management, Priorities + Academic Email',
  category: 'English Licence • L1 • S1',
  icon: '✉️',
  description: 'تنظيم الوقت وتحديد الأولويات الأكاديمية، وكتابة ومراجعة البريد الإلكتروني الجامعي الرسمي عمليًا.',
  academicModule: 'Study Skills + ICT & E-learning',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة (جامعة أفلو 2023–2024)',
  grammarNotes: 'بناء الجمل الصحيحة للتخطيط الزمني، وأجزاء البريد الأكاديمي الخمسة: Subject, Greeting, Message paragraphs, Closing, Checking.',
  practiceTip: 'انطق كل بطاقة ثلاث مرات، ثم اقرأ الفقرتين جهرًا ورتّب خطوات البريد الإلكتروني واكتب خطة أسبوعية واقعية.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson13Cards,
  ...L1_S1_SCOPE
};

/**
 * =========================================================================
 * الدرس 14 (الأسبوع 6 / الحصة 2): Written Expression — Sentence Problems 1: Fragments and Run-ons + Linguistics Dose 5
 * المرجع الرسمي: Comprehension and Written Expression 1 + Linguistics and Phonetics
 * قاعدة المستوى: 6 بطاقات تدريبية (10-16 كلمة) + بطاقتان تطبيقيتان (55-80 كلمة)
 * =========================================================================
 */
const lesson14Cards: CardItem[] = [
  {
    id: 'l1s1_w6_l14_c1',
    num: '[1]',
    en: 'A sentence fragment is a group of words that does not express a complete idea because a key element is missing.',
    ar: 'الجملة الناقصة (Fragment) هي مجموعة من الكلمات التي لا تعبّر عن فكرة مكتملة لأن عنصرًا أساسيًا مفقود منها.',
    nhqra: 'إِ سِينْتِينس فْرَاغْمِينْت إِز إِ غْرُوڤ أُوف وُورْدز ذَات دَاز نُوت إِكْسْپْرِيس إِ كُومْپْلِيت آيْدِيا بِيكُوز إِ كِي إِلِيمِينْت إِز مِيسِينغ.',
    ipa: '/ə ˈsɛntəns ˈfræɡmənt ɪz ə ɡruːp əv wɜːrdz ðæt dʌz nɒt ɪkˈsprɛs ə kəmˈpliːt aɪˈdɪə bɪˈkɒz ə kiː ˈɛlɪmənt ɪz ˈmɪsɪŋ/',
    context: 'الهدف التعليمي: تعريف الجملة الناقصة Sentence Fragment | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 2 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l14_c2',
    num: '[2]',
    en: '“Because he was tired” is a fragment; it needs a main clause to become complete and convey a clear meaning.',
    ar: 'عبارة "Because he was tired" هي جملة ناقصة؛ تحتاج إلى جملة رئيسية لتصبح مكتملة وتنقل معنى واضحًا.',
    nhqra: 'بِيكُوز هِي وُوز تَايَرْد إِز إِ فْرَاغْمِينْت؛ إِت نِيدز إِ مِين كْلُوز تُو بِيكَام كُومْپْلِيت آنْد كُونْڤِي إِ كْلِير مِينِينغ.',
    ipa: '/bɪˈkəz hiː wɒz ˈtaɪərd ɪz ə ˈfræɡmənt; ɪt niːdz ə meɪn klɔːz tuː bɪˈkʌm kəmˈpliːt ænd kənˈveɪ ə klɪər ˈmiːnɪŋ/',
    context: 'الهدف التعليمي: تمييز الجملة الفرعية الناقصة وحاجتها لجملة رئيسية | يخدم: Written Expression + Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 2 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l14_c3',
    num: '[3]',
    en: 'A run-on sentence joins two complete ideas without correct punctuation, which makes written academic paragraphs confusing and hard to follow.',
    ar: 'الجملة المتصلة بلا ربط (Run-on) تجمع بين فكرتين مكتملتين دون علامات ترقيم صحيحة، مما يجعل الفقرات الأكاديمية المكتوبة مربكة وصعبة المتابعة.',
    nhqra: 'إِ رَان-أُن سِينْتِينس جُويْنْز تُو كُومْپْلِيت آيْدِياز وِيذَاوْت كُورِيكْت پَانْكْتْشُوِيشَن، وِيتْش مِيكْس رِيتْن أَكَادِيمِيك پـَارَاغْرَافْس كُونْفْيُوزِينغ آنْد هَارْد تُو فُولُو.',
    ipa: '/ə ˈrʌn ɒn ˈsɛntəns dʒɔɪnz tuː kəmˈpliːt aɪˈdɪəz wɪˈðaʊt kəˈrɛkt ˌpʌŋktʃuˈeɪʃn, wɪtʃ meɪks ˈrɪtn ˌækəˈdɛmɪk ˈpærəɡrɑːfs kənˈfjuːzɪŋ ænd hɑːrd tuː ˈfɒloʊ/',
    context: 'الهدف التعليمي: تعريف الجملة المتصلة بلا ترقيم مناسب Run-on | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 2 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l14_c4',
    num: '[4]',
    en: 'We can correct a run-on with a full stop or with a comma and a conjunction in clear academic writing.',
    ar: 'يمكننا تصحيح الجملة المتصلة بلا ربط بنقطة أو بفاصلة وحرف عطف في الكتابة الأكاديمية الواضحة.',
    nhqra: 'وِي كَان كُورِيكْت إِ رَان-أُن وِيذ إِ فُول سْتُوپ أُور وِيذ إِ كُومَا آنْد إِ كُونْجَانْكْشَن إِن كْلِير أَكَادِيمِيك رَايْتِينغ.',
    ipa: '/wiː kæn kəˈrɛkt ə ˈrʌn ɒn wɪð ə fʊl stɒp ɔːr wɪð ə ˈkɒmə ænd ə kənˈdʒʌŋkʃn ɪn klɪər ˌækəˈdɛmɪk ˈraɪtɪŋ/',
    context: 'الهدف التعليمي: طرق معالجة الـ Run-on بنقطة أو فاصلة وحرف عطف | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 2 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l14_c5',
    num: '[5]',
    en: 'We correct the run-on “She loves English she reads every day” with a conjunction such as so after a comma.',
    ar: 'نصحح الجملة المتصلة “She loves English she reads every day” باستعمال أداة ربط مناسبة مثل so بعد فاصلة.',
    nhqra: 'وِي كُورِيكْت ذَا رَان-أُن شِي لَاڤْز إِنْغْلِيش شِي رِيدز إِيڤْرِي دِي وِيذ إِ كُونْجَانْكْشَن سَاتْش آز سُو آفْتَر إِ كُومَا.',
    ipa: '/wiː kəˈrɛkt ðə ˈrʌn ɒn ʃiː lʌvz ˈɪŋɡlɪʃ ʃiː riːdz ˈɛvri deɪ wɪð ə kənˈdʒʌŋkʃn sʌtʃ æz soʊ ˈɑːftər ə ˈkɒmə/',
    context: 'الهدف التعليمي: تطبيق عملي لتصحيح جملة run-on محددة | يخدم: Written Expression + Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 2 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l14_c6',
    num: '[6]',
    en: 'Linguists can study language at one moment in time or across long historical periods using both synchronic and diachronic approaches.',
    ar: 'يمكن لعلماء اللغة دراسة اللغة في لحظة زمنية محددة (تزامنيًا) أو عبر فترات تاريخية طويلة (تعاقبيًا) باستخدام المنهجين التزامني والتعاقبي معًا.',
    nhqra: 'لِينْغْوِيْسْتس كَان سْتَادِي لَانْغْوِيدْج آت وَان مُومِينْت إِن تَايْم أُور أَكْرُوس لُونغ هِيْسْتُورِيكَال پِيرِيُودز يُوزِينغ بُوث سِينْكْرُونِيك آنْد دَايَاكْرُونِيك أَپْرُوتْشِيز.',
    ipa: '/ˈlɪŋɡwɪsts kæn ˈstʌdi ˈlæŋɡwɪdʒ æt wʌn ˈmoʊmənt ɪn taɪm ɔːr əˈkrɒs lɒŋ hɪˈstɒrɪkl ˈpɪəriədz ˈjuːzɪŋ boʊθ sɪŋˈkrɒnɪk ænd ˌdaɪəˈkrɒnɪk əˈproʊtʃɪz/',
    context: 'الهدف التعليمي: جرعة لغويات 5: اللسانيات التزامنية (Synchronic) والتعاقبية (Diachronic) | يخدم: Linguistics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 2 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l14_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and find the two fragments; then say how you would complete them.',
    en: 'During the first semester, many students feel excited about their new life. Because they have many new subjects to study. They work hard every day. After classes finish in the afternoon. They usually meet their friends in the library to review the lessons together and prepare for the next day’s classes with confidence. This daily routine helps them build strong study habits from the very beginning.',
    ar: 'خلال السداسي الأول، يشعر العديد من الطلبة بالحماس تجاه حياتهم الجديدة. لأن لديهم العديد من المواد الجديدة لدراستها. يعملون بجد كل يوم. بعد انتهاء الدروس بعد الظهر. يلتقون عادةً بأصدقائهم في المكتبة لمراجعة الدروس معًا والتحضير لحصص اليوم التالي بثقة. يساعدهم هذا الروتين اليومي على بناء عادات دراسية قوية منذ البداية.',
    nhqra: 'دْيُورِينغ ذَا فِيرْسْت سِيمِيسْتَر، مَانِي سْتْيُودَنْتس فِيل إِكْسَايْتِد أَبَاوْت ذِير نْيُو لَايْف...',
    ipa: '/ˈdjʊərɪŋ ðə fɜːrst sɪˈmɛstər, ˈmɛni ˈstjuːdənts fiːl ɪkˈsaɪtɪd əˈbaʊt ðɛər njuː laɪf.../',
    paragraph: 'During the first semester, many students feel excited about their new life. Because they have many new subjects to study. They work hard every day. After classes finish in the afternoon. They usually meet their friends in the library to review the lessons together and prepare for the next day’s classes with confidence. This daily routine helps them build strong study habits from the very beginning.',
    context: 'الجملة التمهيدية: Read the paragraph and find the two fragments; then say how you would complete them. • الهدف التعليمي: فقرة تطبيقية لاكتشاف وتصحيح جملتين ناقصتين fragments (66 كلمة) | يخدم: Written Expression + Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 2 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w6_l14_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and find the run-on sentence; correct it aloud.',
    en: 'My brother wants to learn English he downloads many podcasts. Every morning, he listens to one episode on the bus, and he repeats the difficult sentences aloud. At first, he found listening very hard, but now he understands the main ideas without subtitles. His vocabulary grows every week, and his pronunciation becomes clearer and more natural day after day.',
    ar: 'يريد أخي تعلم الإنجليزية يقوم بتحميل العديد من البودكاست. في كل صباح، يستمع إلى حلقة واحدة في الحافلة، ويردد الجمل الصعبة بصوت عالٍ. في البداية، وجد الاستماع صعبًا للغاية، لكنه الآن يفهم الأفكار الرئيسية بدون ترجمة. تنمو مفرداته كل أسبوع، ويصبح نطقه أوضح وأكثر طبيعية يومًا بعد يوم.',
    nhqra: 'مَاي بْرَاذَر وُونْتس تُو لِيرْن إِنْغْلِيش هِي دَاوْنْلُودز مَانِي پُودْكَاسْتس...',
    ipa: '/maɪ ˈbrʌðər wɒnts tuː lɜːrn ˈɪŋɡlɪʃ hiː ˌdaʊnˈloʊdz ˈmɛni ˈpɒdkɑːsts.../',
    paragraph: 'My brother wants to learn English he downloads many podcasts. Every morning, he listens to one episode on the bus, and he repeats the difficult sentences aloud. At first, he found listening very hard, but now he understands the main ideas without subtitles. His vocabulary grows every week, and his pronunciation becomes clearer and more natural day after day.',
    context: 'الجملة التمهيدية: Read the paragraph and find the run-on sentence; correct it aloud. • الهدف التعليمي: فقرة تطبيقية لاكتشاف وتصحيح جملة run-on (59 كلمة) | يخدم: Written Expression + Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 6 • الحصة 2 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson14: Lesson = {
  id: 'l1s1_w6_l14',
  name: 'الدرس 14 (الأسبوع 6 / الحصة 2): Written Expression — Sentence Problems 1: Fragments and Run-ons + Linguistics Dose 5',
  category: 'English Licence • L1 • S1',
  icon: '✍️',
  description: 'مشكلات الجملة في التعبير الكتابي: الجمل الناقصة (Fragments) والمتصلة بلا ربط (Run-ons)، وتصحيحها، مع مدخل لسانيات (Synchronic vs Diachronic).',
  academicModule: 'Written Expression + Grammar + Linguistics',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة (جامعة أفلو 2023–2024)',
  grammarNotes: 'الفرق بين Fragment و Run-on، طرق التصحيح (النقطة، الفاصلة وأداة الربط)، وجرعة اللسانيات: دراسة اللغة في لحظة زمنية (Synchronic) أو عبر التاريخ (Diachronic).',
  practiceTip: 'استمع للنموذج مع مراعاة الوقف الصحيح عند نهايات الجمل، واكتشف الـ fragments والـ run-ons وصححها كتابة وشفهياً.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson14Cards,
  ...L1_S1_SCOPE
};

/**
 * =========================================================================
 * الدرس 15 (الأسبوع 7 / الحصة 1): Written Expression — Sentence Combining: Coordination, Subordination & Paragraph Structure
 * المرجع الرسمي: Comprehension and Written Expression 1
 * قاعدة المستوى: 6 بطاقات تدريبية (10-16 كلمة) + بطاقتان تطبيقيتان (55-80 كلمة)
 * =========================================================================
 */
const lesson15Cards: CardItem[] = [
  {
    id: 'l1s1_w7_l15_c1',
    num: '[1]',
    en: 'Coordination joins two equal ideas with a conjunction such as and, but, or or to form clear, balanced compound sentences.',
    ar: 'يربط التنسيق (Coordination) بين فكرتين متساويتين باستخدام أداة ربط مثل and، أو but، أو or لتكوين جمل مركبة واضحة ومتوازنة.',
    nhqra: 'كُوئُورْدِينِيشَن جُويْنْز تُو إِيكْوَل آيْدِياز وِيذ إِ كُونْجَانْكْشَن سَاتْش آز آنْد، بَات، أُور أُور تُو فُورْم كْلِير، بَالَانْسْت كُومْپَاوْنْد سِينْتِينسِيز.',
    ipa: '/koʊˌɔːrdɪˈneɪʃn dʒɔɪnz tuː ˈiːkwəl aɪˈdɪəz wɪð ə kənˈdʒʌŋkʃn sʌtʃ æz ænd, bʌt, ɔːr ɔːr tuː fɔːrm klɪər, ˈbælənst ˈkɒmpaʊnd ˈsɛntənsɪz/',
    context: 'الهدف التعليمي: مفهوم التنسيق والربط بين فكرتين متكافئتين (Coordination) | يخدم: Written Expression + Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 7 • الحصة 1 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w7_l15_c2',
    num: '[2]',
    en: 'Subordination joins a main clause with a dependent clause using words like because or although to form effective complex sentences.',
    ar: 'يربط التبعية (Subordination) بين جملة رئيسية وجملة تابعة باستخدام كلمات مثل because أو although لتكوين جمل معقدة فعّالة.',
    nhqra: 'سَابُورْدِينِيشَن جُويْنْز إِ مِين كْلُوز وِيذ إِ دِيپِينْدِينْت كْلُوز يُوزِينغ وُورْدز لَايْك بِيكُوز أُور أُولْذُو تُو فُورْم إِفِيكْتِيڤ كُومْپْلِيكْس سِينْتِينسِيز.',
    ipa: '/səˌbɔːrdɪˈneɪʃn dʒɔɪnz ə meɪn klɔːz wɪð ə dɪˈpɛndənt klɔːz ˈjuːzɪŋ wɜːrdz laɪk bɪˈkɒz ɔːr ɔːlˈðoʊ tuː fɔːrm ɪˈfɛktɪv ˈkɒmplɛks ˈsɛntənsɪz/',
    context: 'الهدف التعليمي: مفهوم التبعية والربط بين جملة رئيسية وتابعة (Subordination) | يخدم: Written Expression + Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 7 • الحصة 1 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w7_l15_c3',
    num: '[3]',
    en: 'We use a comma before the conjunction when it joins two independent clauses into a single grammatically correct compound sentence.',
    ar: 'نضع فاصلة قبل أداة الربط عندما تجمع بين جملتين مستقلتين في جملة مركبة واحدة صحيحة نحويًا.',
    nhqra: 'وِي يُوز إِ كُومَا بِيفُور ذَا كُونْجَانْكْشَن وِين إِت جُويْنْز تُو إِنْدِيپِينْدِينْت كْلُوزِيز إِنْتُو إِ سِينْغِل غْرَامَاتِيكَالِي كُورِيكْت كُومْپَاوْنْد سِينْتِينس.',
    ipa: '/wiː juːz ə ˈkɒmə bɪˈfɔːr ðə kənˈdʒʌŋkʃn wɛn ɪt dʒɔɪnz tuː ˌɪndɪˈpɛndənt ˈklɔːzɪz ˈɪntuː ə ˈsɪŋɡl ɡrəˈmætɪkli kəˈrɛkt ˈkɒmpaʊnd ˈsɛntəns/',
    context: 'الهدف التعليمي: قاعدة علامات الترقيم (الفاصلة قبل أداة الربط في الجمل المركبة) | يخدم: Written Expression + Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 7 • الحصة 1 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w7_l15_c4',
    num: '[4]',
    en: 'When the dependent clause comes first, we put a comma after it before writing the main clause of the sentence.',
    ar: 'عندما تأتي الجملة التابعة في البداية، نضع فاصلة بعدها قبل كتابة الجملة الرئيسية من الجملة.',
    nhqra: 'وِين ذَا دِيپِينْدِينْت كْلُوز كَامْز فِيرْسْت، وِي پُوت إِ كُومَا آفْتَر إِت بِيفُور رَايْتِينغ ذَا مِين كْلُوز أُوف ذَا سِينْتِينس.',
    ipa: '/wɛn ðə dɪˈpɛndənt klɔːz kʌmz fɜːrst, wiː pʊt ə ˈkɒmə ˈɑːftər ɪt bɪˈfɔːr ˈraɪtɪŋ ðə meɪn klɔːz əv ðə ˈsɛntəns/',
    context: 'الهدف التعليمي: قاعدة علامات الترقيم مع الجمل التابعة المتقدمة | يخدم: Written Expression + Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 7 • الحصة 1 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w7_l15_c5',
    num: '[5]',
    en: 'A group of related sentences about one idea forms a paragraph that develops and supports a single clear central point.',
    ar: 'تشكّل مجموعة من الجمل المترابطة حول فكرة واحدة فقرة متكاملة تطوّر وتدعم نقطة مركزية واحدة واضحة.',
    nhqra: 'إِ غْرُوڤ أُوف رِيلِيتِد سِينْتِينسِيز أَبَاوْت وَان آيْدِيا فُورْمْز إِ پـَارَاغْرَاف ذَات دِيڤِيلُوپْس آنْد سَاپُورْتس إِ سِينْغِل كْلِير سِينْتْرَال پُويْنْت.',
    ipa: '/ə ɡruːp əv rɪˈleɪtɪd ˈsɛntənsɪz əˈbaʊt wʌn aɪˈdɪə fɔːrmz ə ˈpærəɡrɑːf ðæt dɪˈvɛləps ænd səˈpɔːrts ə ˈsɪŋɡl klɪər ˈsɛntrəl pɔɪnt/',
    context: 'الهدف التعليمي: تعريف الفقرة الأكاديمية وبنيتها الأساسية | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 7 • الحصة 1 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w7_l15_c6',
    num: '[6]',
    en: 'The topic sentence tells the reader the main idea of the paragraph and guides all the supporting details that follow.',
    ar: 'تخبر جملة الموضوع (Topic Sentence) القارئ بالفكرة الرئيسية للفقرة وتوجّه جميع التفاصيل الداعمة التي تليها.',
    nhqra: 'ذَا تُوپِيك سِينْتِينس تِيلْز ذَا رِيدَر ذَا مِين آيْدِيا أُوف ذَا پـَارَاغْرَاف آنْد غَايْدز أُول ذَا سَاپُورْتِينغ دِيتِيلْز ذَات فُولُو.',
    ipa: '/ðə ˈtɒpɪk ˈsɛntəns tɛlz ðə ˈriːdər ðə meɪn aɪˈdɪə əv ðə ˈpærəɡrɑːf ænd ɡaɪdz ɔːl ðə səˈpɔːrtɪŋ ˈdiːteɪlz ðæt ˈfɒloʊ/',
    context: 'الهدف التعليمي: تحديد وظيفة وموقع جملة الموضوع في الفقرة | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 7 • الحصة 1 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w7_l15_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and underline the coordinating and subordinating conjunctions. Then identify the compound and complex sentences.',
    en: 'Students enjoy group work because it helps them learn from each other, and they can compare their answers with their classmates. When a task is difficult, the teacher explains it again slowly, so everyone understands the lesson. The students work together, and they ask questions when they need help. This cooperative atmosphere makes the classroom a friendly place where questions are welcome and learning becomes a shared responsibility.',
    ar: 'يستمتع الطلبة بالعمل الجماعي لأنه يساعدهم على التعلم من بعضهم البعض، ويمكنهم مقارنة إجاباتهم مع زملائهم في الصف. عندما تكون المهمة صعبة، يشرحها الأستاذ مرة أخرى ببطء ليفهم الجميع الدرس. يعمل الطلبة معًا، ويطرحون الأسئلة عندما يحتاجون للمساعدة. تجعل هذه الأجواء التعاونية من قاعة الدرس مكانًا وديًا تُرَحَّب فيه الأسئلة ويصبح التعلم مسؤولية مشتركة.',
    nhqra: 'سْتْيُودَنْتس إِنْجُوي غْرُوڤ وِيرْك بِيكُوز إِت هِيلْپْس ذِيم لِيرْن فْرُوم إِيتْش أَدَر...',
    ipa: '/ˈstjuːdənts ɪnˈdʒɔɪ ɡruːp wɜːrk bɪˈkɒz ɪt hɛlps ðɛm lɜːrn frəm iːtʃ ˈʌðər.../',
    paragraph: 'Students enjoy group work because it helps them learn from each other, and they can compare their answers with their classmates. When a task is difficult, the teacher explains it again slowly, so everyone understands the lesson. The students work together, and they ask questions when they need help. This cooperative atmosphere makes the classroom a friendly place where questions are welcome and learning becomes a shared responsibility.',
    context: 'الجملة التمهيدية: Read the paragraph and underline the coordinating and subordinating conjunctions. Then identify the compound and complex sentences. • الهدف التعليمي: فقرة تطبيقية لتحديد أدوات الربط والجمل المركبة والمعقدة (66 كلمة) | يخدم: Written Expression + Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 7 • الحصة 1 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w7_l15_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and find the topic sentence; then list the supporting ideas.',
    en: 'Reading English newspapers every week brings many benefits to university students. First, it introduces new vocabulary in a real context, which makes memorization easier and more natural. Second, it shows how writers organize their ideas clearly. Finally, regular reading builds the confidence that students need before their first academic presentations. For these reasons, many teachers ask their classes to follow at least one article every week and discuss it together in small groups.',
    ar: 'تحقق قراءة الصحف الإنجليزية كل أسبوع فوائد عديدة لطلبة الجامعة. أولاً، تُقدّم مفردات جديدة في سياق حقيقي، مما يجعل الحفظ أسهل وأكثر طبيعية. ثانياً، تُبيّن كيف ينظّم الكتّاب أفكارهم بوضوح. وأخيراً، تبني القراءة المنتظمة الثقة التي يحتاجها الطلبة قبل عروضهم الأكاديمية الأولى. ولهذه الأسباب، يطلب العديد من الأساتذة من صفوفهم متابعة مقال واحد على الأقل أسبوعياً ومناقشته معاً في مجموعات صغيرة.',
    nhqra: 'رِيدِينغ إِنْغْلِيش نْيُوزپِيپَارْز إِيڤْرِي وِيك بْرِينغْز مَانِي بِينِيفِيتس تُو يُونِيڤِيرْسِيتِي سْتْيُودَنْتس...',
    ipa: '/ˈriːdɪŋ ˈɪŋɡlɪʃ ˈnjuːzpeɪpərz ˈɛvri wiːk brɪŋz ˈmɛni ˈbɛnɪfɪts tuː ˌjuːnɪˈvɜːrsəti ˈstjuːdənts.../',
    paragraph: 'Reading English newspapers every week brings many benefits to university students. First, it introduces new vocabulary in a real context, which makes memorization easier and more natural. Second, it shows how writers organize their ideas clearly. Finally, regular reading builds the confidence that students need before their first academic presentations. For these reasons, many teachers ask their classes to follow at least one article every week and discuss it together in small groups.',
    context: 'الجملة التمهيدية: Read the paragraph and find the topic sentence; then list the supporting ideas. • الهدف التعليمي: فقرة تطبيقية لاستخراج جملة الموضوع والأفكار الداعمة (67 كلمة) | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 7 • الحصة 1 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson15: Lesson = {
  id: 'l1s1_w7_l15',
  name: 'الدرس 15 (الأسبوع 7 / الحصة 1): Written Expression — Sentence Combining: Coordination, Subordination & Paragraph Structure',
  category: 'English Licence • L1 • S1',
  icon: '🔗',
  description: 'دمج وربط الجمل بالتنسيق (Coordination) والتبعية (Subordination)، وقواعد الترقيم، وبنية الفقرة وجملة الموضوع (Topic Sentence).',
  academicModule: 'Written Expression + Grammar',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة (جامعة أفلو 2023–2024)',
  grammarNotes: 'الربط التنسيقي (and, but, or) والتبعي (because, although)، مواضع الفاصلة في الجمل المركبة والمعقدة، وبناء الفقرة الأكاديمية.',
  practiceTip: 'انطق الجمل التدريبية مراعيًا النبر والوقف الصحيح، ثم اقرأ الفقرتين جهرًا وحدد أدوات الربط وجملة الموضوع.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson15Cards,
  ...L1_S1_SCOPE
};

/**
 * =========================================================================
 * الدرس 21 (الأسبوع 8 / الحصة 1): مراجعة شاملة 1 — النواة القواعدية والكتابية (Grammar + Writing)
 * المرجع المعتمد: Grammar 1 + Compréhension and Written Expression 1 (جامعة أفلو 2023–2024)
 * قاعدة المستوى: 6 بطاقات تدريبية (10-16 كلمة) + بطاقتان تطبيقيتان (55-80 كلمة)
 * =========================================================================
 */
const lesson21Cards: CardItem[] = [
  {
    id: 'l1s1_w8_l21_c1',
    num: '[1]',
    en: 'A noun names a person, a place, a thing, or an idea and often serves as the subject in sentences.',
    ar: 'الاسم يدل على شخص أو مكان أو شيء أو فكرة، وغالبًا ما يؤدي دور الفاعل في الجمل.',
    nhqra: 'إِ نَاوْن نِيمْز إِ پِيرْسَن، إِ پْلِيس، إِ ثِينغ، أُور آن آيْدِيا آنْد أُوفْن سِيرْڤْز آز ذَا سَابْجِيكْت إِن سِينْتِينسِيز.',
    ipa: '/ə naʊn neɪmz ə ˈpɜːrsn, ə pleɪs, ə θɪŋ, ɔːr ən aɪˈdɪə ænd ˈɒfn sɜːrvz æz ðə ˈsʌbdʒɪkt ɪn ˈsɛntənsɪz/',
    context: 'المعنى: الاسم يدل على شخص أو مكان أو شيء أو فكرة. | الهدف: مراجعة الاسم | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 1 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l21_c2',
    num: '[2]',
    en: 'A verb shows an action or a state, like run, read, and be, forming the core of every complete sentence.',
    ar: 'الفعل يدل على حدث أو حالة، مثل run وread وbe، ويشكّل نواة كل جملة مكتملة.',
    nhqra: 'إِ ڤِيرْب شُوز آن آكْشَن أُور إِ سْتِيت، لَايْك رَان، رِيد، آنْد بِي، فُورْمِينغ ذَا كُور أُوف إِيڤْرِي كُومْپْلِيت سِينْتِينس.',
    ipa: '/ə vɜːrb ʃoʊz ən ˈækʃn ɔːr ə steɪt, laɪk rʌn, riːd, ænd biː, ˈfɔːrmɪŋ ðə kɔːr əv ˈɛvri kəmˈpliːt ˈsɛntəns/',
    context: 'المعنى: الفعل يدل على حدث أو حالة مثل run وread وbe. | الهدف: مراجعة الفعل | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 1 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l21_c3',
    num: '[3]',
    en: 'An adjective describes a noun, and an adverb describes a verb, helping students add accurate detail to their academic writing.',
    ar: 'الصفة تصف الاسم، والحال يصف الفعل، مما يساعد الطلبة على إضافة تفاصيل دقيقة إلى كتاباتهم الأكاديمية.',
    nhqra: 'آن آدْجِيكْتِيڤ دِيسْكْرَايْبْس إِ نَاوْن، آنْد آن آدْڤِيرْب دِيسْكْرَايْبْس إِ ڤِيرْب، هِيلْپِينغ سْتْيُودَنْتس آد آكْيُورِيت دِيتِيل تُو ذِير أَكَادِيمِيك رَايْتِينغ.',
    ipa: '/ən ˈædʒɪktɪv dɪˈskraɪbz ə naʊn, ænd ən ˈædvɜːrb dɪˈskraɪbz ə vɜːrb, ˈhɛlpɪŋ ˈstjuːdənts æd ˈækjərət ˈdiːteɪl tuː ðɛər ˌækəˈdɛmɪk ˈraɪtɪŋ/',
    context: 'المعنى: الصفة توصف الاسم والحال توصف الفعل. | الهدف: مراجعة الصفة والحال | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 1 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l21_c4',
    num: '[4]',
    en: 'A complete sentence has a subject, a verb, and a complete idea that stands clearly on its own in writing.',
    ar: 'الجملة الكاملة تحتوي على فاعل وفعل وفكرة مكتملة تقوم بوضوح بذاتها في الكتابة.',
    nhqra: 'إِ كُومْپْلِيت سِينْتِينس هَاز إِ سَابْجِيكْت، إِ ڤِيرْب، آنْد إِ كُومْپْلِيت آيْدِيا ذَات سْتَانْدز كْلِيرْلِي أُن إِتس أُوْن إِن رَايْتِينغ.',
    ipa: '/ə kəmˈpliːt ˈsɛntəns hæz ə ˈsʌbdʒɪkt, ə vɜːrb, ænd ə kəmˈpliːt aɪˈdɪə ðæt stændz ˈklɪərli ɒn ɪts oʊn ɪn ˈraɪtɪŋ/',
    context: 'المعنى: الجملة الكاملة لها فاعل وفعل وفكرة مكتملة. | الهدف: مراجعة اكتمال الجملة | يخدم: Grammar / Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 1 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l21_c5',
    num: '[5]',
    en: 'A fragment is incomplete, while a run-on joins two sentences without correct punctuation, so both errors need careful written correction.',
    ar: 'الجملة الناقصة (Fragment) غير مكتملة، بينما الجملة المتصلة (Run-on) تربط جملتين دون ترقيم صحيح، لذا يحتاج كلا الخطأين إلى تصحيح كتابي دقيق.',
    nhqra: 'إِ فْرَاغْمِينْت إِز إِنْكُومْپْلِيت، وَايْل إِ رَان-أُن جُويْنْز تُو سِينْتِينسِيز وِيذَاوْت كُورِيكْت پَانْكْتْشُوِيشَن، سُو بُوث إِيرَرْز نِيد كِيرْفُول رِيتْن كُورِيكْشَن.',
    ipa: '/ə ˈfræɡmənt ɪz ˌɪnkəmˈpliːt, waɪl ə ˈrʌn ɒn dʒɔɪnz tuː ˈsɛntənsɪz wɪˈðaʊt kəˈrɛkt ˌpʌŋktʃuˈeɪʃn, soʊ boʊθ ˈɛrərz niːd ˈkɛərfʊl ˈrɪtn kəˈrɛkʃn/',
    context: 'المعنى: الشظية ناقصة، بينما الجملة المنفصلة تربط جملتين دون ترقيم صحيح. | الهدف: مراجعة مشاكل الجملة (بمقابلة while) | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 1 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l21_c6',
    num: '[6]',
    en: 'Coordination and subordination connect ideas in clear and correct ways so students can write smooth, cohesive compound and complex sentences.',
    ar: 'التنسيق والتبعية يربطان الأفكار بطرق واضحة وصحيحة حتى يتمكن الطلبة من كتابة جمل مركبة ومعقدة سلسة ومتماسكة.',
    nhqra: 'كُوئُورْدِينِيشَن آنْد سَابُورْدِينِيشَن كُونِيكْت آيْدِياز إِن كْلِير آنْد كُورِيكْت وِيز سُو سْتْيُودَنْتس كَان رَايْت سْمُوذ، كُوهِيسِيڤ كُومْپَاوْنْد آنْد كُومْپْلِيكْس سِينْتِينسِيز.',
    ipa: '/koʊˌɔːrdɪˈneɪʃn ænd səˌbɔːrdɪˈneɪʃn kəˈnɛkt aɪˈdɪəz ɪn klɪər ænd kəˈrɛkt weɪz soʊ ˈstjuːdənts kæn raɪt smuːð, koʊˈhiːsɪv ˈkɒmpaʊnd ænd ˈkɒmplɛks ˈsɛntənsɪz/',
    context: 'المعنى: التنسيق والتبعي يربطان الأفكار بطرق واضحة وصحيحة. | الهدف: مراجعة الربط | يخدم: Grammar / Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 1 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l21_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and find one noun, one verb, one adjective, and one adverb.',
    en: 'During the review week, our teacher prepares short exercises that cover every grammar point we studied this semester. We answer quickly, compare our results with our partners, and correct our mistakes together before the examination day arrives. This quiet and organized routine helps us remember the rules, feel less nervous, and enter the examination room with calm minds and confident smiles on our faces.',
    ar: 'خلال أسبوع المراجعة، يجهز أستاذنا تمارين قصيرة تغطي كل نقطة قواعدية درسناها هذا السداسي. نجيب بسرعة ونقارن نتائجنا مع شركائنا ونصحح أخطاءنا معًا قبل يوم الامتحان. وهذا الروتين الهادئ والمنظم يساعدنا على تذكر القواعد والشعور بتوتر أقل ودخول قاعة الامتحان بأذهان هادئة وابتسامات واثقة على وجوهنا.',
    nhqra: 'دْيُورِينغ ذَا رِيڤْيُو وِيك، أُور تِيتْشَر پْرِيپِيرْز شُورْت إِكْسِرْسَايْزِيز ذَات كَاڤَر إِيڤْرِي غْرَامَر پُويْنْت...',
    ipa: '/ˈdjʊərɪŋ ðə rɪˈvjuː wiːk, ˈaʊər ˈtiːtʃər prɪˈpeərz ʃɔːrt ˈɛksərsaɪzɪz ðæt ˈkʌvər ˈɛvri ˈɡræmər pɔɪnt.../',
    paragraph: 'During the review week, our teacher prepares short exercises that cover every grammar point we studied this semester. We answer quickly, compare our results with our partners, and correct our mistakes together before the examination day arrives. This quiet and organized routine helps us remember the rules, feel less nervous, and enter the examination room with calm minds and confident smiles on our faces.',
    context: 'الجملة التمهيدية: Read the paragraph and find one noun, one verb, one adjective, and one adverb. • المعنى: خلال أسبوع المراجعة، يجهز أستاذنا تمارين قصيرة... (64 كلمة) | الهدف: فقرة مراجعة صيد الأقسام الأربعة | يخدم: Grammar + Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 1 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l21_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and find the fragment; then correct it aloud.',
    en: 'Many students study hard every day. Because they want to pass the examination. They review their lessons with their friends, and they ask their teacher about the difficult points. When the big day finally comes, they feel ready and relaxed. Their careful preparation during the whole semester gives them the confidence they need to succeed and achieve their goals.',
    ar: 'يدرس كثير من الطلبة بجد كل يوم. لأنهم يريدون النجاح في الامتحان. يراجعون دروسهم مع أصدقائهم ويسألون أستاذهم عن النقاط الصعبة. وعندما يحين اليوم الكبير أخيرًا، يشعرون بالاستعداد والارتياح. وإن تحضيرهم المتأني طوال السداسي يمنحهم الثقة التي يحتاجونها للنجاح وتحقيق أهدافهم.',
    nhqra: 'مَانِي سْتْيُودَنْتس سْتَادِي هَارْد إِيڤْرِي دِي. بِيكُوز ذِي وُونْت تُو پَاس ذِي إِغْزَامِينِيشَن...',
    ipa: '/ˈmɛni ˈstjuːdənts ˈstʌdi hɑːrd ˈɛvri deɪ. bɪˈkɒz ðeɪ wɒnt tuː pɑːs ðiː ɪɡˌzæmɪˈneɪʃn.../',
    paragraph: 'Many students study hard every day. Because they want to pass the examination. They review their lessons with their friends, and they ask their teacher about the difficult points. When the big day finally comes, they feel ready and relaxed. Their careful preparation during the whole semester gives them the confidence they need to succeed and achieve their goals.',
    context: 'الجملة التمهيدية: Read the paragraph and find the fragment; then correct it aloud. • المعنى: يدرس كثير من الطلبة بجد كل يوم... (59 كلمة) | الهدف: فقرة مراجعة اكتشاف الشظية وتصحيحها | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 1 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson21: Lesson = {
  id: 'l1s1_w8_l21',
  name: 'الدرس 21 (الأسبوع 8 / الحصة 1): مراجعة شاملة 1 — النواة القواعدية والكتابية (Grammar + Writing)',
  category: 'English Licence • L1 • S1',
  icon: '📝',
  description: 'مراجعة شاملة للنواة القواعدية والكتابية: أقسام الكلام الأربعة، اكتمال الجملة، مشكلات الجمل (Fragments & Run-ons)، وأدوات الربط (Coordination & Subordination).',
  academicModule: 'Grammar + Written Expression',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة (جامعة أفلو 2023–2024)',
  grammarNotes: 'أقسام الكلام (Noun, Verb, Adjective, Adverb)، عناصر الجملة التامة (Subject + Verb + Complete thought)، الفرق بين Fragment و Run-on، والربط التنسيقي والتبعي.',
  practiceTip: 'انطق البطاقات التدريبية جهرًا، ثم اقرأ الفقرتين وصنف أقسام الكلام الأربعة واكتشف الجملة الناقصة (Fragment) وصححها شفهيًا.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson21Cards,
  ...L1_S1_SCOPE
};

/**
 * =========================================================================
 * الدرس 22 (الأسبوع 8 / الحصة 2): مراجعة شاملة 2 — النواة الصوتية والقرائية والشفوية (Phonetics + Reading + Oral)
 * المرجع المعتمد: Linguistics and Phonetics 1 + Reading and Text Analysis 1 + CEO 1 (جامعة أفلو 2023–2024)
 * قاعدة المستوى: 6 بطاقات تدريبية (10-16 كلمة) + بطاقتان تطبيقيتان (55-80 كلمة)
 * =========================================================================
 */
const lesson22Cards: CardItem[] = [
  {
    id: 'l1s1_w8_l22_c1',
    num: '[1]',
    en: 'A diphthong glides from one vowel sound to another, like /aɪ/ in my, within the same spoken syllable during natural English pronunciation.',
    ar: 'الازدواج الصوتي (Diphthong) ينزلق من صوت متحرك إلى آخر، مثل /aɪ/ في my، ضمن المقطع المنطوق نفسه أثناء التلفظ الطبيعي بالإنجليزية.',
    nhqra: 'إِ دِيفْثُونغ غْلَايْدز فْرُوم وَان ڤَاوِل سَاوْنْد تُو أَنَاذَر، لَايْك /aɪ/ إِن مَاي، وِيذِين ذَا سِيم سْپُوكِن سِيلَبِل دْيُورِينغ نَاتْشُرَال إِنْغْلِيش پْرُونَنْسِيِيشَن.',
    ipa: '/ə ˈdɪfθɒŋ ɡlaɪdz frəm wʌn ˈvaʊəl saʊnd tuː əˈnʌðər, laɪk /aɪ/ ɪn maɪ, wɪˈðɪn ðə seɪm ˈspoʊkən ˈsɪləbl ˈdjʊərɪŋ ˈnætʃrəl ˈɪŋɡlɪʃ prəˌnʌnsiˈeɪʃn/',
    context: 'المعنى: الازدواج ينزلق من صوت متحرك إلى آخر، مثل /aɪ/ في my. | الهدف: مراجعة الازدواجات الصوتية | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 2 • بطاقة 1',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l22_c2',
    num: '[2]',
    en: 'Voiced sounds vibrate in the throat, but voiceless sounds do not when air passes through our vocal folds during speech.',
    ar: 'الأصوات المجهورة (Voiced) تهتز في الحلق، لكن الأصوات المهموسة (Voiceless) لا تهتز عندما يمر الهواء عبر الحبال الصوتية أثناء الكلام.',
    nhqra: 'ڤُويْسْد سَاوْنْدز ڤَايْبْرِيت إِن ذَا ثْرُوت، بَات ڤُويْسْلِيس سَاوْنْدز دُو نُوت وِين إِير پَاسِيز ثْرُو آوَر ڤُوكَال فُولْدز دْيُورِينغ سْپِيتْش.',
    ipa: '/vɔɪst saʊndz vaɪˈbreɪt ɪn ðə θroʊt, bʌt ˈvɔɪslɪs saʊndz duː nɒt wɛn ɛər ˈpɑːsɪz θruː ˈaʊər ˈvoʊkl foʊldz ˈdjʊərɪŋ spiːtʃ/',
    context: 'المعنى: الأصوات المجهورة ترتجف في الحلق والمهموسة لا ترتجف. | الهدف: مراجعة voiced/voiceless | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 2 • بطاقة 2',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l22_c3',
    num: '[3]',
    en: 'Skimming gives the general idea, while scanning finds specific information quickly when university students read long academic texts in class.',
    ar: 'القراءة السريعة (Skimming) تعطي الفكرة العامة، بينما القراءة المسحية (Scanning) تجد معلومات محددة بسرعة عندما يقرأ طلبة الجامعة نصوصًا أكاديمية طويلة في القسم.',
    nhqra: 'سْكِيمِينغ غِيڤْز ذَا جِينِرَال آيْدِيا، وَايْل سْكَانِينغ فَاينْدز سْبِسِيفِيك إِنْفُورْمِيشَن كْوِيكْلِي وِين يُونِيڤِيرْسِيتِي سْتْيُودَنْتس رِيد لُونغ أَكَادِيمِيك تِيكْسْتس إِن كْلَاس.',
    ipa: '/ˈskɪmɪŋ ɡɪvz ðə ˈdʒɛnrəl aɪˈdɪə, waɪl ˈskænɪŋ faɪndz spəˈsɪfɪk ˌɪnfərˈmeɪʃn ˈkwɪkli wɛn ˌjuːnɪˈvɜːrsɪti ˈstjuːdənts riːd lɒŋ ˌækəˈdɛmɪk tɛksts ɪn klɑːs/',
    context: 'المعنى: Skimming يعطي الفكرة العامة وScanning يجد معلومة محددة. | الهدف: مراجعة استراتيجيتي القراءة | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 2 • بطاقة 3',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l22_c4',
    num: '[4]',
    en: 'The topic sentence carries the main idea of the paragraph and helps the reader follow every supporting detail with ease.',
    ar: 'تحمل جملة الموضوع الفكرة الرئيسية للفقرة وتساعد القارئ على متابعة كل تفصيل داعم بسهولة.',
    nhqra: 'ذَا تُوپِيك سِينْتِينس كَارِيز ذَا مِين آيْدِيا أُوف ذَا پـَارَاغْرَاف آنْد هِيلْپْس ذَا رِيدَر فُولُو إِيڤْرِي سَاپُورْتِينغ دِيتِيل وِيذ إِيز.',
    ipa: '/ðə ˈtɒpɪk ˈsɛntəns ˈkæriz ðə meɪn aɪˈdɪə əv ðə ˈpærəɡrɑːf ænd hɛlps ðə ˈriːdər ˈfɒloʊ ˈɛvri səˈpɔːrtɪŋ ˈdiːteɪl wɪð iːz/',
    context: 'المعنى: جملة الموضوع تحمل الفكرة الرئيسية للفقرة. | الهدف: مراجعة الجملة الموضوعية | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 2 • بطاقة 4',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l22_c5',
    num: '[5]',
    en: 'We use expressions such as in my opinion and I believe to express our ideas politely during classroom oral debates.',
    ar: 'نستعمل عبارات مثل in my opinion وI believe للتعبير عن أفكارنا بتهذيب أثناء المناقشات الشفوية داخل القسم.',
    nhqra: 'وِي يُوز إِكْسْپْرِيشَنْز سَاتْش آز إِن مَاي أُوڤِينْيَن آنْد آي بِيلِيڤ تُو إِكْسْپْرِيس آوَر آيْدِياز پُولَايْتْلِي دْيُورِينغ كْلَاسْرُوم أُورَال دِيبِيتْس.',
    ipa: '/wiː juːz ɪkˈsprɛʃnz sʌtʃ æz ɪn maɪ əˈpɪnjən ænd aɪ bɪˈliːv tuː ɪkˈsprɛs ˈaʊər aɪˈdɪəz pəˈlaɪtli ˈdjʊərɪŋ ˈklɑːsruːm ˈɔːrəl dɪˈbeɪts/',
    context: 'المعنى: نستعمل عبارات مثل in my opinion وI believe للتعبير عن أفكارنا بتهذيب. | الهدف: مراجعة التعبير عن الرأي (وظيفة تواصلية) | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 2 • بطاقة 5',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l22_c6',
    num: '[6]',
    en: 'We introduce ourselves and our friends with simple, clear sentences when we meet new classmates during our first university week.',
    ar: 'نقدم أنفسنا وأصدقاءنا بجمل بسيطة وواضحة عندما نلتقي بزملاء دراسة جدد خلال أسبوعنا الجامعي الأول.',
    nhqra: 'وِي إِنْتْرُودْيُوس آوَرْسِلْڤْز آنْد آوَر فْرِينْدز وِيذ سِيمْپِل، كْلِير سِينْتِينسِيز وِين وِي مِيت نْيُو كْلَاسْمِيتس دْيُورِينغ آوَر فِيرْسْت يُونِيڤِيرْسِيتِي وِيك.',
    ipa: '/wiː ˌɪntrəˈdjuːs ˌaʊərˈsɛlvz ænd ˈaʊər frɛndz wɪð ˈsɪmpl, klɪər ˈsɛntənsɪz wɛn wiː miːt njuː ˈklɑːsmeɪts ˈdjʊərɪŋ ˈaʊər fɜːrst ˌjuːnɪˈvɜːrsɪti wiːk/',
    context: 'المعنى: نقدم أنفسنا وأصدقاءنا بجمل بسيطة وواضحة. | الهدف: مراجعة التقديم | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 2 • بطاقة 6',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l22_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and find the topic sentence and one word with a diphthong.',
    en: 'My classmates and I decided to improve our English pronunciation this semester. We listen to short podcasts every evening, and we repeat the difficult words slowly after the speaker. This simple daily habit helps us speak more clearly and understand our teachers better during the lectures. After two months, our pronunciation became clearer, and we felt more confident when we spoke in front of the whole class.',
    ar: 'قررت أنا وزملائي تحسين نطقنا للإنجليزية هذا السداسي. نستمع إلى بودكاست قصيرة كل مساء ونكرر الكلمات الصعبة ببطء بعد المتحدث. وهذه العادة اليومية البسيطة تساعدنا على التحدث بوضوح أكبر وفهم أساتذتنا بشكل أفضل أثناء المحاضرات. وبعد شهرين، أصبح نطقنا أوضح وشعرنا بثقة أكبر حين تحدثنا أمام القسم كله.',
    nhqra: 'مَاي كْلَاسْمِيتس آنْد آي دِيسَايْدِد تُو إِمْپْرُوڤ أُور إِنْغْلِيش پْرُونَنْسِيِيشَن ذِيس سِيمِيسْتَر...',
    ipa: '/maɪ ˈklɑːsmeɪts ænd aɪ dɪˈsaɪdɪd tuː ɪmˈpruːv ˈaʊər ˈɪŋɡlɪʃ prəˌnʌnsiˈeɪʃn ðɪs sɪˈmɛstər.../',
    paragraph: 'My classmates and I decided to improve our English pronunciation this semester. We listen to short podcasts every evening, and we repeat the difficult words slowly after the speaker. This simple daily habit helps us speak more clearly and understand our teachers better during the lectures. After two months, our pronunciation became clearer, and we felt more confident when we spoke in front of the whole class.',
    context: 'الجملة التمهيدية: Read the paragraph and find the topic sentence and one word with a diphthong. • المعنى: قررت أنا وزملائي تحسين نطقنا... (67 كلمة) | الهدف: فقرة مراجعة صوتية قرائية مركبة | يخدم: Phonetics + Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 2 • فقرة 7',
    ...L1_S1_SCOPE
  },
  {
    id: 'l1s1_w8_l22_c8',
    num: '[8]',
    introSentence: 'Read the paragraph in ten seconds and tell your partner the general idea.',
    en: 'The university English club organizes many activities during the year, such as debates, short plays, and reading circles. Every student can join one of these groups and practise the language in a friendly atmosphere outside the classroom walls. These meetings take place twice a month, and they give the members real opportunities to communicate, make new friends, and enjoy learning together without any pressure or fear of making mistakes.',
    ar: 'ينظم نادي الإنجليزية بالجامعة أنشطة كثيرة خلال السنة، مثل المناظرات والمسرحيات القصيرة وحلقات القراءة. يستطيع كل طالب الانضمام إلى إحدى هذه المجموعات وممارسة اللغة في أجواء ودية خارج جدران القسم. وتُعقد هذه اللقاءات مرتين في الشهر، وتمنح الأعضاء فرصًا حقيقية للتواصل وتكوين صداقات جديدة والاستمتاع بالتعلم معًا دون ضغط أو خوف من ارتكاب الأخطاء.',
    nhqra: 'ذَا يُونِيڤِيرْسِيتِي إِنْغْلِيش كْلَاب أُورْغَانَايْزِيز مَانِي آكْتِيڤِيتِيز دْيُورِينغ ذَا يِير...',
    ipa: '/ðə ˌjuːnɪˈvɜːrsəti ˈɪŋɡlɪʃ klʌb ˈɔːrɡənaɪzɪz ˈmɛni ækˈtɪvətiz ˈdjʊərɪŋ ðə jɪər.../',
    paragraph: 'The university English club organizes many activities during the year, such as debates, short plays, and reading circles. Every student can join one of these groups and practise the language in a friendly atmosphere outside the classroom walls. These meetings take place twice a month, and they give the members real opportunities to communicate, make new friends, and enjoy learning together without any pressure or fear of making mistakes.',
    context: 'الجملة التمهيدية: Read the paragraph in ten seconds and tell your partner the general idea. • المعنى: ينظم نادي الإنجليزية بالجامعة أنشطة كثيرة... (69 كلمة) | الهدف: فقرة مراجعة Skimming تحت ضغط زمني قصير | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S1 • الأسبوع 8 • الحصة 2 • فقرة 8',
    ...L1_S1_SCOPE
  }
];

export const l1s1Lesson22: Lesson = {
  id: 'l1s1_w8_l22',
  name: 'الدرس 22 (الأسبوع 8 / الحصة 2): مراجعة شاملة 2 — النواة الصوتية والقرائية والشفوية (Phonetics + Reading + Oral)',
  category: 'English Licence • L1 • S1',
  icon: '🗣️',
  description: 'مراجعة شاملة للنواة الصوتية والقرائية والشفوية: الأصوات المزدوجة (Diphthongs)، الأصوات المجهورة والمهموسة (Voiced/Voiceless)، استراتيجيات القراءة (Skimming & Scanning)، وجملة الموضوع، والتعبير عن الرأي والتقديم.',
  academicModule: 'Linguistics and Phonetics + Reading + Oral Expression',
  academicSource: 'منهاج لسان المكيّف — L1/S1 • النسخة النهائية المعتمدة (جامعة أفلو 2023–2024)',
  grammarNotes: 'الازدواجات الصوتية وانزلاق الصوت (/aɪ/)، اهتزاز الحبال الصوتية في الأصوات المجهورة، الفرق بين القراءة الاستكشافية السريعة والمسحية، وظيفة جملة الموضوع، وعبارات إبداء الرأي المهذب.',
  practiceTip: 'انطق البطاقات بنبر واضح، وميز الأصوات المجهورة والمهموسة بوضع اليد على الحنجرة، ثم اقرأ الفقرة 8 خلال 10 ثوانٍ ولخص الفكرة العامة.',
  stageTag: 'L1-S1',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson22Cards,
  ...L1_S1_SCOPE
};

/**
 * All Active Approved Lessons for L1/S1
 * Each lesson is an independent entity with its own cards and paragraphs.
 */
export const l1s1WeekLessons: Lesson[] = [
  l1s1Lesson1,
  l1s1Lesson2,
  l1s1Lesson3,
  l1s1Lesson4,
  l1s1Lesson5,
  l1s1Lesson6,
  l1s1Lesson7,
  l1s1Lesson8,
  l1s1Lesson9,
  l1s1Lesson10,
  l1s1Lesson11,
  l1s1Lesson12,
  l1s1Lesson13,
  l1s1Lesson14,
  l1s1Lesson15,
  l1s1Lesson21,
  l1s1Lesson22
];

export const l1s1Lessons: Lesson[] = l1s1WeekLessons;
