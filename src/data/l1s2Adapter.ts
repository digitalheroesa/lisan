/**
 * =========================================================================
 * منهاج لسان المكيّف — السنة الأولى ليسانس (L1) — السداسي الثاني (S2)
 * قسم اللغة الإنجليزية — جامعة أفلو (2023–2024)
 * النسخة المعتمدة المقفلة للمولد
 * قاعدة المستوى: 8 بطاقات لكل درس (6 تدريبية + بطاقتان تطبيقيتان)
 * =========================================================================
 */

import { Lesson, CardItem } from '../types';
import { L1_S2_SCOPE } from '../utils/l1s1ScopeGuard';

/**
 * =========================================================================
 * S2 — الدرس 1 (الأسبوع 1 / الحصة 1): انطلاقة السداسي الثاني + Grammar
 * الأفعال والأفعال الناقصة + المضارع البسيط والمستمر + جرعة لسانيات S2-1
 * المرجع المعتمد: Grammar (S2) — Verbs and auxiliaries; Tenses | Linguistics (S2) — Bloomfield
 * =========================================================================
 */
const lesson1Cards: CardItem[] = [
  {
    id: 'l1s2_w1_l1_c1',
    num: '[1]',
    en: 'Every English sentence needs a verb, and some verbs need auxiliaries like do, be, and have to express clear tense and grammar.',
    ar: 'كل جملة إنجليزية تحتاج فعلًا، وبعض الأفعال تحتاج أفعالًا ناقصة مثل do وbe وhave للتعبير عن الزمن والنحو بوضوح.',
    nhqra: 'إِيڤْرِي إِنْغْلِيش سِينْتِينس نِيدز إِ ڤِيرْب، آنْد سَام ڤِيرْبز نِيد أُوگْزِيلْيَرِيز لَايْك دُو، بِي، آنْد هَاڤ تُو إِكْسْپْرِيس كْلِير تِينْس آنْد غْرَامَر.',
    ipa: '/ˈɛvri ˈɪŋɡlɪʃ ˈsɛntəns niːdz ə vɜːrb, ænd sʌm vɜːrbz niːd ɔːɡˈzɪljəriz laɪk duː, biː, ænd hæv tuː ɪkˈsprɛs klɪər tɛns ænd ˈɡræmər/',
    context: 'المعنى: كل جملة إنجليزية تحتاج فعلًا، وبعض الأفعال تحتاج أفعالًا ناقصة... | الهدف: الفعل والأفعال الناقصة | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 1 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l1_c2',
    num: '[2]',
    en: 'The present simple describes habits and facts, like water boils at one hundred degrees, which students use for daily routines and general truths.',
    ar: 'المضارع البسيط يصف العادات والحقائق، مثل غليان الماء عند مئة درجة، وهو ما يستعمله الطلبة للروتين اليومي والحقائق العامة.',
    nhqra: 'ذَا پْرِيزِينْت سِيمْپِل دِيسْكْرَايْبْس هَابِيتس آنْد فَاكْتس، لَايْك وُوتَر بُويْلز آت وَان هَانْدْرِد دِيغْرِيز، وِيتْش سْتْيُودَنْتس يُوز فُور دِيلِي رُوتِينْز آنْد جِينِرَال تْرُوثْس.',
    ipa: '/ðə ˈprɛznt ˈsɪmpl dɪˈskraɪbz ˈhæbɪts ænd fækts, laɪk ˈwɔːtər bɔɪlz æt wʌn ˈhʌndrəd dɪˈɡriːz, wɪtʃ ˈstjuːdənts juːz fɔːr ˈdeɪli ruːˈtiːnz ænd ˈdʒɛnrəl truːθs/',
    context: 'المعنى: المضارع البسيط يصف العادات والحقائق. | الهدف: تعريف المضارع البسيط | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 1 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l1_c3',
    num: '[3]',
    en: 'The present continuous describes actions happening now, with the verb be and -ing, showing temporary activities in progress at the moment of speaking.',
    ar: 'المضارع المستمر يصف أحداثًا جارية الآن، باستخدام فعل be واللاحقة -ing، مبينًا أنشطة مؤقتة مستمرة لحظة الكلام.',
    nhqra: 'ذَا پْرِيزِينْت كُونْتِينْيُوِس دِيسْكْرَايْبْس آكْشَنْز هَاپِينِينغ نَاو، وِيذ ذَا ڤِيرْب بِي آنْد -آي إِن جِي، شُوئِينغ تِيمْپُورَرِي آكْتِيڤِيتِيز إِن پْرُوغْرِيس آت ذَا مُومِينْت أُوف سْپِيكِينغ.',
    ipa: '/ðə ˈprɛznt kənˈtɪnjuəs dɪˈskraɪbz ˈækʃnz ˈhæpənɪŋ naʊ, wɪð ðə vɜːrb biː ænd -ɪŋ, ˈʃoʊɪŋ ˈtɛmpəreri ækˈtɪvətiz ɪn ˈprɒɡrɛs æt ðə ˈmoʊmənt əv ˈspiːkɪŋ/',
    context: 'المعنى: المضارع المستمر يصف أحداثًا جارية الآن بفعل be و-ing. | الهدف: تعريف المضارع المستمر | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 1 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l1_c4',
    num: '[4]',
    en: 'We form questions and negatives with the auxiliary do or does when the main verb is in the present simple tense without be.',
    ar: 'نصوغ الأسئلة والنفي باستخدام الفعل المساعد do أو does عندما يكون الفعل الرئيسي في زمن المضارع البسيط دون فعل be.',
    nhqra: 'وِي فُورْم كْوِيسْتْشَنْز آنْد نِيغَاتِيڤْز وِيذ ذِي أُوگْزِيلْيَرِي دُو أُور دَاز وِين ذَا مِين ڤِيرْب إِز إِن ذَا پْرِيزِينْت سِيمْپِل تِينْس وِيذَاوْت بِي.',
    ipa: '/wiː fɔːrm ˈkwɛstʃənz ænd ˈnɛɡətɪvz wɪð ðiː ɔːɡˈzɪljəri duː ɔːr dʌz wɛn ðə meɪn vɜːrb ɪz ɪn ðə ˈprɛznt ˈsɪmpl tɛns wɪˈðaʊt biː/',
    context: 'المعنى: نصوغ السؤال والنفي بالفعل الناقص do أو does. | الهدف: do/does في السؤال والنفي | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 1 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l1_c5',
    num: '[5]',
    en: 'She is studying grammar now uses the present continuous tense because the action is taking place right now at this very moment.',
    ar: 'جملة She is studying grammar now تستخدم صيغة زمن المضارع المستمر لأن الحدث يقع الآن في هذه اللحظة بالذات.',
    nhqra: 'شِي إِز سْتَادِيِينغ غْرَامَر نَاو يُوزِيز ذَا پْرِيزِينْت كُونْتِينْيُوِس تِينْس بِيكُوز ذِي آكْشَن إِز تِيكِينغ پْلِيس رَايْت نَاو آت ذِيس ڤِيرِي مُومِينْت.',
    ipa: '/ʃiː ɪz ˈstʌdiiŋ ˈɡræmər naʊ ˈjuːzɪz ðə ˈprɛznt kənˈtɪnjuəs tɛns bɪˈkɒz ðiː ˈækʃn ɪz ˈteɪkɪŋ pleɪs raɪt naʊ æt ðɪs ˈvɛri ˈmoʊmənt/',
    context: 'المعنى: جملة She is studying grammar now في المضارع المستمر. | الهدف: مثال تطبيقي على المستمر | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 1 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l1_c6',
    num: '[6]',
    en: 'Bloomfield saw language as a practical means of communication between people, emphasizing how spoken forms connect speakers and listeners in daily social interaction.',
    ar: 'رأى بلومفيلد اللغة كوسيلة عملية للتواصل بين الناس، مؤكدًا كيف تربط الصيغ المنطوقة المتحدثين والمستمعين في التفاعل الاجتماعي اليومي.',
    nhqra: 'بْلُومْفِيلْد سُو لَانْغْوِيدْج آز إِ پْرَاكْتِيكَال مِينْز أُوف كُومْيُونِيكِيشَن بِيْتْوِين پِيرْسَنْز، إِيمْفَاسَايْزِينغ هَاو سْپُوكِن فُورْمْز كُونِيكْت سْپِيكَرْز آنْد لِيسِنَرْز إِن دِيلِي سُوشَال إِنْتَرَاكْشَن.',
    ipa: '/ˈbluːmfiːld sɔː ˈlæŋɡwɪdʒ æz ə ˈpræktɪkl miːnz əv kəˌmjuːnɪˈkeɪʃn bɪˈtwiːn ˈpiːpl, ˈɛmfəsaɪzɪŋ haʊ ˈspoʊkən fɔːrmz kəˈnɛkt ˈspiːkərz ænd ˈlɪsnərz ɪn ˈdeɪli ˈsoʊʃl ˌɪntərˈækʃn/',
    context: 'المعنى: رأى بلومفيلد اللغة وسيلة عملية للتواصل بين الناس. | الهدف: جرعة S2-1: بلومفيلد | يخدم: Linguistics',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 1 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l1_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and underline the verbs; say which are present simple and which are present continuous.',
    en: 'Every morning, my roommate drinks coffee, reads the news on his phone, and leaves the dormitory at seven. Right now, he is sitting in the library and preparing for his grammar examination, because he wants to pass all his subjects this semester. His daily habits are simple, but his current efforts show how serious he is about his studies this year.',
    ar: 'كل صباح يشرب زميلي قهوته ويقرأ الأخبار على هاتفه ويغادر السكن في السابعة. الآن هو جالس في المكتبة ويستعد لامتحان القواعد لأنه يريد النجاح في كل مواده هذا السداسي. عاداته اليومية بسيطة، لكن جهوده الحالية تُظهر مدى جديته في دراسته هذه السنة.',
    nhqra: 'إِيڤْرِي مُورْنِينغ، مَاي رُومِّيت دْرِينْكْس كُوفِي، رِيدز ذَا نْيُوز أُن هِيز فُون، آنْد لِيڤْز ذَا دُورْمِيتُورِي آت سِيڤِين...',
    ipa: '/ˈɛvri ˈmɔːrnɪŋ, maɪ ˈruːmmeɪt drɪŋks ˈkɒfi, riːdz ðə njuːz ɒn hɪz foʊn, ænd liːvz ðə ˈdɔːrmətɔːri æt ˈsɛvn.../',
    paragraph: 'Every morning, my roommate drinks coffee, reads the news on his phone, and leaves the dormitory at seven. Right now, he is sitting in the library and preparing for his grammar examination, because he wants to pass all his subjects this semester. His daily habits are simple, but his current efforts show how serious he is about his studies this year.',
    context: 'الجملة التمهيدية: Read the paragraph and underline the verbs; say which are present simple and which are present continuous. • المعنى: كل صباح يشرب زميلي قهوته... (61 كلمة) | الهدف: فقرة صيد الأفعال والتمييز بين الزمنين | يخدم: Grammar + Reading',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 1 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l1_c8',
    num: '[8]',
    introSentence: 'Listen to the model, then read the paragraph and find the auxiliary verbs.',
    en: 'When we do not understand a grammar rule, we ask our teacher for help, and she does not refuse. Our classmates are working together this week because the examination is approaching, and everybody is trying to revise the lessons carefully. This cooperative spirit makes difficult lessons easier and helps everyone feel confident before the big day.',
    ar: 'عندما لا نفهم قاعدة نحوية نطلب المساعدة من أستاذتنا وهي لا ترفض. زملاؤنا يعملون معًا هذا الأسبوع لأن الامتحان يقترب، والجميع يحاول مراجعة الدروس بعناية. وهذه الروح التعاونية تجعل الدروس الصعبة أسهل وتساعد الجميع على الثقة قبل اليوم الكبير.',
    nhqra: 'وِين وِي دُو نُوت آنْدَرْسْتَانْد إِ غْرَامَر رُول، وِي آسْك أُور تِيتْشَر فُور هِيلْپ، آنْد شِي دَاز نُوت رِيفْيُوز...',
    ipa: '/wɛn wiː duː nɒt ˌʌndərˈstænd ə ˈɡræmər ruːl, wiː ɑːsk ˈaʊər ˈtiːtʃər fɔːr hɛlp, ænd ʃiː dʌz nɒt rɪˈfjuːz.../',
    paragraph: 'When we do not understand a grammar rule, we ask our teacher for help, and she does not refuse. Our classmates are working together this week because the examination is approaching, and everybody is trying to revise the lessons carefully. This cooperative spirit makes difficult lessons easier and helps everyone feel confident before the big day.',
    context: 'الجملة التمهيدية: Listen to the model, then read the paragraph and find the auxiliary verbs. • المعنى: عندما لا نفهم قاعدة نحوية نطلب المساعدة... (56 كلمة) | الهدف: فقرة صيد الأفعال الناقصة | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 1 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson1: Lesson = {
  id: 'l1s2_w1_l1',
  name: 'الدرس 1 (الأسبوع 1 / الحصة 1): انطلاقة السداسي الثاني + Grammar — الأفعال والأفعال الناقصة + المضارع البسيط والمستمر + جرعة لسانيات S2-1',
  category: 'English Licence • L1 • S2',
  icon: '⚡',
  description: 'انطلاقة السداسي الثاني: تمييز الفعل والفعل الناقص (do/be/have)، والمضارع البسيط مقابل المستمر، مع جرعة لسانيات S2-1: بلومفيلد واللغة وسيلة تواصل.',
  academicModule: 'Grammar + Linguistics',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'الأفعال المساعدة (do/be/have)، المضارع البسيط للحقائق والعادات، والمضارع المستمر للأحداث الراهنة، وصياغة السؤال والنفي بـ do/does.',
  practiceTip: 'انطق البطاقات ثلاث مرات مع التمييز الصوتي بين do وdoes، ثم اقرأ الفقرتين واستخرج الأفعال وحدد زمن كل منها.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson1Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 2 (الأسبوع 1 / الحصة 2): Written Expression — تنظيم الفقرة: جملة الموضوع والدعم والخاتمة
 * المرجع المعتمد: CWE (S2) — Paragraph organization: topic, supportive, concluding sentences; Mechanics of writing
 * =========================================================================
 */
const lesson2Cards: CardItem[] = [
  {
    id: 'l1s2_w1_l2_c1',
    num: '[1]',
    en: 'A well-organized paragraph has three parts: a topic, supporting details, and a conclusion that work together smoothly to present one clear central idea.',
    ar: 'الفقرة المنظمة لها ثلاثة أجزاء: موضوع وتفاصيل داعمة وخاتمة تعمل معًا بسلاسة لتقديم فكرة مركزية واحدة واضحة.',
    nhqra: 'إِ وِيل-أُورْغَانَايْزْد پـَارَاغْرَاف هَاز ثْرِي پـَارْتس: إِ تُوپِيك، سَاپُورْتِينغ دِيتِيلْز، آنْد إِ كُونْكْلُوجَن ذَات وِيرْك تُوغِيذَر سْمُوذْلِي تُو پْرِيزِينْت وَان كْلِير سِينْتْرَال آيْدِيا.',
    ipa: '/ə wɛl ˈɔːrɡənaɪzd ˈpærəɡrɑːf hæz θriː pɑːrts: ə ˈtɒpɪk, səˈpɔːrtɪŋ ˈdiːteɪlz, ænd ə kənˈkluːʒn ðæt wɜːrk təˈɡɛðər ˈsmuːðli tuː prɪˈzɛnt wʌn klɪər ˈsɛntrəl aɪˈdɪə/',
    context: 'المعنى: الفقرة المنظمة لها ثلاثة أجزاء: موضوع وتفاصيل داعمة وخاتمة. | الهدف: أجزاء الفقرة الثلاثة | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 2 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l2_c2',
    num: '[2]',
    en: 'The topic sentence introduces the main idea at the beginning of the paragraph and guides the reader through every supporting point that follows.',
    ar: 'جملة الموضوع تقدم الفكرة الرئيسية في بداية الفقرة وتوجّه القارئ عبر كل نقطة داعمة تليها.',
    nhqra: 'ذَا تُوپِيك سِينْتِينس إِنْتْرُودْيُوسِيز ذَا مِين آيْدِيا آت ذَا بِیغِينِينغ أُوف ذَا پـَارَاغْرَاف آنْد غَايْدز ذَا رِيدَر ثْرُو إِيڤْرِي سَاپُورْتِينغ پُويْنْت ذَات فُولُوز.',
    ipa: '/ðə ˈtɒpɪk ˈsɛntəns ˌɪntrəˈdjuːsɪz ðə meɪn aɪˈdɪə æt ðə bɪˈɡɪnɪŋ əv ðə ˈpærəɡrɑːf ænd ɡaɪdz ðə ˈriːdər θruː ˈɛvri səˈpɔːrtɪŋ pɔɪnt ðæt ˈfɒloʊz/',
    context: 'المعنى: جملة الموضوع تقدم الفكرة الرئيسية في بداية الفقرة. | الهدف: جملة الموضوع | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 2 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l2_c3',
    num: '[3]',
    en: 'Supporting sentences explain, exemplify, or give reasons for the main idea so that readers clearly understand why the topic sentence is true and meaningful.',
    ar: 'الجمل الداعمة تشرح أو تُمثل أو تُعلل الفكرة الرئيسية حتى يفهم القراء بوضوح لماذا تُعد جملة الموضوع صحيحة وذات معنى.',
    nhqra: 'سَاپُورْتِينغ سِينْتِينسِيز إِكْسْپْلِين، إِغْزِيمْپْلِيفَاي، أُور غِيڤ رِيزَنْز فُور ذَا مِين آيْدِيا سُو ذَات رِيدَرْز كْلِيرْلِي آنْدَرْسْتَانْد وَاي ذَا تُوپِيك سِينْتِينس إِز تْرُو آنْد مِينِينغْفُول.',
    ipa: '/səˈpɔːrtɪŋ ˈsɛntənsɪz ɪkˈspleɪn, ɪɡˈzɛmplɪfaɪ, ɔːr ɡɪv ˈriːznz fɔːr ðə meɪn aɪˈdɪə soʊ ðæt ˈriːdərz ˈklɪərli ˌʌndərˈstænd waɪ ðə ˈtɒpɪk ˈsɛntəns ɪz truː ænd ˈmiːnɪŋfl/',
    context: 'المعنى: الجمل الداعمة تشرح أو تُمثل أو تُعلل الفكرة الرئيسية. | الهدف: الجمل الداعمة | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 2 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l2_c4',
    num: '[4]',
    en: 'The concluding sentence summarizes the idea or gives a final comment to leave the reader with a clear sense of closure at the end.',
    ar: 'جملة الخاتمة تلخص الفكرة أو تعطي تعليقًا أخيرًا لتترك لدى القارئ إحساسًا واضحًا باكتمال الفقرة في النهاية.',
    nhqra: 'ذَا كُونْكْلُودِينغ سِينْتِينس سَامَرَايْزِيز ذِي آيْدِيا أُور غِيڤْز إِ فَاينَال كُومِينْت تُو لِيڤ ذَا رِيدَر وِيذ إِ كْلِير سِينْس أُوف كْلُوجَر آت ذِي إِنْد.',
    ipa: '/ðə kənˈkluːdɪŋ ˈsɛntəns ˈsʌməraɪzɪz ðiː aɪˈdɪə ɔːr ɡɪvz ə ˈfaɪnl ˈkɒmɛnt tuː liːv ðə ˈriːdər wɪð ə klɪər sɛns əv ˈkloʊʒər æt ðiː ɛnd/',
    context: 'المعنى: جملة الخاتمة تلخص الفكرة أو تعطي تعليقًا أخيرًا. | الهدف: جملة الخاتمة | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 2 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l2_c5',
    num: '[5]',
    en: 'Good writers use capital letters and punctuation marks correctly in every paragraph because proper writing mechanics make academic ideas clear and easy to read.',
    ar: 'الكتّاب الجيدون يستعملون الأحرف الكبيرة وعلامات الترقيم بصواب في كل فقرة لأن قواعد الكتابة السليمة تجعل الأفكار الأكاديمية واضحة وسهلة القراءة.',
    nhqra: 'غُود رَايْتَرْز يُوز كَاپِيتَال لِيتَرْز آنْد پَانْكْتْشُوِيشَن مَارْكْس كُورِيكْتْلِي إِن إِيڤْرِي پـَارَاغْرَاف بِيكُوز پْرُوپَر رَايْتِينغ مِيكَانِيكْس مِيك أَكَادِيمِيك آيْدِياز كْلِير آنْد إِيزِي تُو رِيد.',
    ipa: '/ɡʊd ˈraɪtərz juːz ˈkæpɪtl ˈlɛtərz ænd ˌpʌŋktʃuˈeɪʃn mɑːrks kəˈrɛktli ɪn ˈɛvri ˈpærəɡrɑːf bɪˈkɒz ˈprɒpər ˈraɪtɪŋ məˈkænɪks meɪk ˌækəˈdɛmɪk aɪˈdɪəz klɪər ænd ˈiːzi tuː riːd/',
    context: 'المعنى: الكتّاب الجيدون يستعملون الأحرف الكبيرة وعلامات الترقيم... | الهدف: آداب الترقيم | يخدم: Mechanics of Writing',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 2 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l2_c6',
    num: '[6]',
    en: 'An expository paragraph explains or informs the reader about one clear topic by presenting accurate facts, helpful examples, and logical explanations in simple order.',
    ar: 'الفقرة التفسيرية تشرح أو تُعلم القارئ بموضوع واحد واضح من خلال تقديم حقائق دقيقة وأمثلة مفيدة وتفسيرات منطقية بترتيب بسيط.',
    nhqra: 'آن إِكْسْپُوزِيتُورِي پـَارَاغْرَاف إِكْسْپْلِينْز أُور إِنْفُورْمْز ذَا رِيدَر أَبَاوْت وَان كْلِير تُوپِيك بَاي پْرِيزِينْتِينغ آكْيُورِيت فَاكْتس، هِيلْپْفُول إِغْزَامْپِلْز، آنْد لُوجِيكَال إِكْسْپْلَانِيشَنْز إِن سِيمْپِل أُورْدَر.',
    ipa: '/ən ɪkˈspɒzɪtəri ˈpærəɡrɑːf ɪkˈspleɪnz ɔːr ɪnˈfɔːrmz ðə ˈriːdər əˈbaʊt wʌn klɪər ˈtɒpɪk baɪ prɪˈzɛntɪŋ ˈækjərət fækts, ˈhɛlpfl ɪɡˈzɑːmplz, ænd ˈlɒdʒɪkl ˌɛkspləˈneɪʃnz ɪn ˈsɪmpl ˈɔːrdər/',
    context: 'المعنى: الفقرة التفسيرية تشرح أو تُعلم القارئ بموضوع واحد واضح. | الهدف: نوع الفقرة: تفسيرية (expository) | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 2 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l2_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and label the three parts: topic, supporting, concluding.',
    en: 'Learning to take good notes is an important skill for every university student. Good notes help us review the lessons quickly before examinations and save us from reading everything again. Therefore, every serious student should develop a clear and personal note-taking system. This small habit makes a big difference in our results and reduces our stress during the whole semester.',
    ar: 'إن تعلم تدوين الملاحظات الجيدة مهارة مهمة لكل طالب جامعي. تساعدنا الملاحظات الجيدة على مراجعة الدروس بسرعة قبل الامتحانات وتُنقذنا من إعادة قراءة كل شيء. ولذلك ينبغي لكل طالب جاد أن يطور نظامًا واضحًا وشخصيًا للتدوين. وهذه العادة الصغيرة تصنع فرقًا كبيرًا في نتائجنا وتقلل توترنا طوال السداسي.',
    nhqra: 'لِيرْنِينغ تُو تِيك غُود نُوتس إِز آن إِيمْپُورْتَانْت سْكِيل فُور إِيڤْرِي يُونِيڤِيرْسِيتِي سْتْيُودَنْت...',
    ipa: '/ˈlɜːrnɪŋ tuː teɪk ɡʊd noʊts ɪz ən ɪmˈpɔːrtnt skɪl fɔːr ˈɛvri ˌjuːnɪˈvɜːrsəti ˈstjuːdənt.../',
    paragraph: 'Learning to take good notes is an important skill for every university student. Good notes help us review the lessons quickly before examinations and save us from reading everything again. Therefore, every serious student should develop a clear and personal note-taking system. This small habit makes a big difference in our results and reduces our stress during the whole semester.',
    context: 'الجملة التمهيدية: Read the paragraph and label the three parts: topic, supporting, concluding. • المعنى: إن تعلم تدوين الملاحظات الجيدة... (60 كلمة) | الهدف: فقرة تدريب على تصنيف الأجزاء الثلاثة | يخدم: Written Expression + Reading',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 2 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l2_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and find the concluding sentence; then say what type of paragraph it is.',
    en: 'My hometown lies between two green hills, and a small river crosses it quietly in the morning. The streets are narrow but clean, and the market smells of fresh bread every Friday. Although it is not a famous city, its calm atmosphere makes visitors feel at home. The people are friendly and welcoming, and they always greet strangers with warm smiles and open hearts.',
    ar: 'تقع مدينتي بين تلتين أخضرتين، ويعبرها نهر صغير بهدوء في الصباح. الشوارع ضيقة لكنها نظيفة، ويفوح من السوق رائحة الخبز الطازج كل جمعة. وعلى الرغم من أنها ليست مدينة مشهورة، فإن أجواءها الهادئة تجعل الزوار يشعرون كأنهم في بيتهم. والسكان ودودون ومضيفون، ويحيون الغرباء دائمًا بابتسامات دافئة وقلوب مفتوحة.',
    nhqra: 'مَاي هُومْتَاوْن لَايْز بِيْتْوِين تُو غْرِين هِيلْز، آنْد إِ سْمُول رِيڤَر كْرُوسِيز إِت كْوَايَتْلِي إِن ذَا مُورْنِينغ...',
    ipa: '/maɪ ˈhoʊmtaʊn laɪz bɪˈtwiːn tuː ɡriːn hɪlz, ænd ə smɔːl ˈrɪvər ˈkrɒsɪz ɪt ˈkwaɪətli ɪn ðə ˈmɔːrnɪŋ.../',
    paragraph: 'My hometown lies between two green hills, and a small river crosses it quietly in the morning. The streets are narrow but clean, and the market smells of fresh bread every Friday. Although it is not a famous city, its calm atmosphere makes visitors feel at home. The people are friendly and welcoming, and they always greet strangers with warm smiles and open hearts.',
    context: 'الجملة التمهيدية: Read the paragraph and find the concluding sentence; then say what type of paragraph it is. • المعنى: تقع مدينتي بين تلتين... (64 كلمة) | الهدف: فقرة وصفية: اكتشاف الخاتمة وتحديد النوع | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 2 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson2: Lesson = {
  id: 'l1s2_w1_l2',
  name: 'الدرس 2 (الأسبوع 1 / الحصة 2): Written Expression — تنظيم الفقرة: جملة الموضوع والدعم والخاتمة',
  category: 'English Licence • L1 • S2',
  icon: '📑',
  description: 'بناء الفقرة الأكاديمية المنظمة: أجزاء الفقرة الثلاثة (Topic sentence, Supporting sentences, Concluding sentence)، وقواعد علامات الترقيم والأحرف الكبيرة والفقرة التفسيرية (Expository).',
  academicModule: 'Written Expression',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'بنية الفقرة الثلاثية، علامات الترقيم (Mechanics of writing)، جملة الموضوع وتفاصيل الدعم والخاتمة.',
  practiceTip: 'استمع إلى النموذج مع الوقف عند نهايات الجمل، ثم اقرأ الفقرتين وصنف أجزاء كل فقرة.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson2Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 3 (الأسبوع 1 / الحصة 3): Phonetics — المقطع الصوتي والنبرة (Syllable and Stress)
 * المرجع المعتمد: Linguistics and Phonetics (S2) — Syllable structure & word stress
 * =========================================================================
 */
const lesson3Cards: CardItem[] = [
  {
    id: 'l1s2_w1_l3_c1',
    num: '[1]',
    en: 'A syllable is a beat of sound, usually built around one vowel, which forms the basic rhythmic unit when we pronounce English words clearly.',
    ar: 'المقطع الصوتي هو نبضة صوتية، تُبنى عادةً حول صوت متحرك واحد، وتشكل الوحدة الإيقاعية الأساسية عندما ننطق الكلمات الإنجليزية بوضوح.',
    nhqra: 'إِ سِيلَابِل إِز إِ بِيت أُوف سَاوْنْد، يُوجُوالِي بِيْلْت أَرَاونْد وَان ڤَاوِل، وِيتْش فُورْمْز ذَا بِيسِيك رِيثْمِيك يُونِيت وِين وِي پْرُونَاوْنْس إِنْغْلِيش وُورْدز كْلِيرْلِي.',
    ipa: '/ə ˈsɪləbl ɪz ə biːt əv saʊnd, ˈjuːʒuəli bɪlt əˈraʊnd wʌn ˈvaʊəl, wɪtʃ fɔːrmz ðə ˈbeɪsɪk ˈrɪðmɪk ˈjuːnɪt wɛn wiː prəˈnaʊns ˈɪŋɡlɪʃ wɜːrdz ˈklɪərli/',
    context: 'المعنى: المقطع الصوتي هو نبضة صوتية، تُبنى عادةً حول صوت متحرك واحد. | الهدف: تعريف المقطع الصوتي | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 3 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l3_c2',
    num: '[2]',
    en: 'The word banana has three syllables, and we say ba-na-na when clapping slowly to hear each separate beat of the word.',
    ar: 'تحتوي كلمة banana على ثلاثة مقاطع صوتية، ونقول ba-na-na عند التصفيق ببطء لسماع كل نبضة منفصلة في الكلمة.',
    nhqra: 'ذَا وُورْد بَانَانَا هَاز ثْرِي سِيلَابِلْز، آنْد وِي سِي بَا-نَا-نَا وِين كْلَاپِينغ سْلُولِي تُو هِير إِيتْش سِيپَرِيت بِيت أُوف ذَا وُورْد.',
    ipa: '/ðə wɜːrd bəˈnænə hæz θriː ˈsɪləblz, ænd wiː seɪ bə-næ-nə wɛn ˈklæpɪŋ ˈsloʊli tuː hɪər iːtʃ ˈsɛprət biːt əv ðə wɜːrd/',
    context: 'المعنى: كلمة banana تحتوي على ثلاثة مقاطع ba-na-na. | الهدف: مثال تطبيقي على تقطيع الكلمة | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 3 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l3_c3',
    num: '[3]',
    en: 'In most English words, one syllable is stressed more strongly than the others, receiving greater loudness, clearer vowel quality, and slightly longer duration.',
    ar: 'في معظم الكلمات الإنجليزية، يُنبر مقطع صوتي واحد بقوة أكبر من المقاطع الأخرى، فينال صوتًا أعلى وجودة حركة أوضح ومدة أطول قليلًا.',
    nhqra: 'إِن مُوسْت إِنْغْلِيش وُورْدز، وَان سِيلَابِل إِز سْتْرِيسْد مُور سْتْرُونغْلِي ذَان ذِي أَدَرْز، رِيسِيڤِينغ غْرِيتَر لَاوْدْنِيس، كْلِيرَر ڤَاوِل كْوَالِيتِي، آنْد سْلَايْتْلِي لُونغَر دْيُورِيشَن.',
    ipa: '/ɪn moʊst ˈɪŋɡlɪʃ wɜːrdz, wʌn ˈsɪləbl ɪz strɛst mɔːr ˈstrɒŋli ðæn ðiː ˈʌðərz, rɪˈsiːvɪŋ ˈɡreɪtər ˈlaʊdnəs, ˈklɪərər ˈvaʊəl ˈkwɒləti, ænd ˈslaɪtli ˈlɒŋɡər djʊəˈreɪʃn/',
    context: 'المعنى: في معظم الكلمات مقطع واحد ينبر بقوة أكبر من غيره. | الهدف: تعريف نبرة الكلمة (Stress) | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 3 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l3_c4',
    num: '[4]',
    en: 'In banana, we stress the second syllable: ba-NA-na, making the middle vowel stronger and clearer while keeping the surrounding syllables softer and shorter.',
    ar: 'في كلمة banana، ننبر المقطع الثاني: ba-NA-na، مما يجعل الحركة الوسطى أقوى وأوضح مع إبقاء المقاطع المحيطة أخف وأقصر.',
    nhqra: 'إِن بَانَانَا، وِي سْتْرِيس ذَا سِيكَانْد سِيلَابِل: بَا-نَا-نَا، مِيكِينغ ذَا مِيدِل ڤَاوِل سْتْرُونغَر آنْد كْلِيرَر وَايْل كِيپِينغ ذَا سَرَاونْدِينغ سِيلَابِلْز سُوفْتَر آنْد شُورْتَر.',
    ipa: '/ɪn bəˈnænə, wiː strɛs ðə ˈsɛkənd ˈsɪləbl: bə-ˈnæ-nə, ˈmeɪkɪŋ ðə ˈmɪdl ˈvaʊəl ˈstrɒŋɡər ænd ˈklɪərər waɪl ˈkiːpɪŋ ðə səˈraʊndɪŋ ˈsɪləblz ˈsɒftər ænd ˈʃɔːrtər/',
    context: 'المعنى: في كلمة banana ننبر المقطع الثاني. | الهدف: مثال على النبر المقطعي الثاني | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 3 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l3_c5',
    num: '[5]',
    en: 'Correct stress helps listeners understand us when we speak English because natural word rhythm prevents confusion and makes every spoken message clear.',
    ar: 'يساعد النبر الصحيح المستمعين على فهمنا عندما نتحدث الإنجليزية لأن الإيقاع الطبيعي للكلمات يمنع الالتباس ويجعل كل رسالة منطوقة واضحة.',
    nhqra: 'كُورِيكْت سْتْرِيس هِيلْپْس لِيسِنَرْز آنْدَرْسْتَانْد آس وِين وِي سْپِيك إِنْغْلِيش بِيكُوز نَاتْشُورَال وُورْد رِيثِم پْرِيڤِينْتس كُونْفْيُوجَن آنْد مِيكْس إِيڤْرِي سْپُوكِن مِيسِيدْج كْلِير.',
    ipa: '/kəˈrɛkt strɛs hɛlps ˈlɪsnərz ˌʌndərˈstænd ʌs wɛn wiː spiːk ˈɪŋɡlɪʃ bɪˈkɒz ˈnætʃrəl wɜːrd ˈrɪðəm prɪˈvɛnts kənˈfjuːʒn ænd meɪks ˈɛvri ˈspoʊkən ˈmɛsɪdʒ klɪər/',
    context: 'المعنى: النبر الصحيح يساعد المستمعين على الفهم أثناء التحدث. | الهدف: الأثر التواصلي للنبر | يخدم: Phonetics + Speech',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 3 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l3_c6',
    num: '[6]',
    en: 'Long words can have a primary stress and a secondary stress so that speakers balance the strongest beat with a lighter supporting beat.',
    ar: 'يمكن أن تحتوي الكلمات الطويلة على نبر رئيسي ونبر ثانوي بحيث يوازن المتحدثون بين النبضة الأقوى ونبضة داعمة أخف.',
    nhqra: 'لُونغ وُورْدز كَان هَاڤ إِ پْرَايْمَرِي سْتْرِيس آنْد إِ سِيكَانْدَرِي سْتْرِيس سُو ذَات سْپِيكَرْز بَالَانْس ذَا سْتْرُونغِيسْت بِيت وِيذ إِ لَايْتَر سَاپُورْتِينغ بِيت.',
    ipa: '/lɒŋ wɜːrdz kæn hæv ə ˈpraɪməri strɛs ænd ə ˈsɛkəndəri strɛs soʊ ðæt ˈspiːkərz ˈbæləns ðə ˈstrɒŋɡɪst biːt wɪð ə ˈlaɪtər səˈpɔːrtɪŋ biːt/',
    context: 'المعنى: الكلمات الطويلة يمكن أن تتضمن نبراً أولياً وثانوياً. | الهدف: النبر الأولي والثانوي | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 3 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l3_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and count the syllables of the long words.',
    en: 'During the pronunciation lesson, our teacher writes difficult words on the board and asks us to divide them into syllables. We clap our hands as we say each syllable, and this simple activity helps us feel the rhythm of English words. After a few weeks, counting syllables becomes an automatic habit that improves our pronunciation and our listening skills at the same time.',
    ar: 'خلال درس النطق، يكتب أستاذنا كلمات صعبة على السبورة ويطلب منا تقسيمها إلى مقاطع صوتية. نصفق بأيدينا ونحن ننطق كل مقطع، وهذا النشاط البسيط يساعدنا على الإحساس بإيقاع الكلمات الإنجليزية. وبعد بضعة أسابيع، يصبح عد المقاطع عادة تلقائية تحسن نطقنا ومهارات الاستماع لدينا في الوقت ذاته.',
    nhqra: 'دْيُورِينغ ذَا پْرُونَنْسِيِيشَن لِيسِن، أُور تِيتْشَر رَايْتس دِيفِيكَالْت وُورْدز أُن ذَا بُورْد...',
    ipa: '/ˈdjʊərɪŋ ðə prəˌnʌnsiˈeɪʃn ˈlɛsn, ˈaʊər ˈtiːtʃər raɪts ˈdɪfɪkəlt wɜːrdz ɒn ðə bɔːrd.../',
    paragraph: 'During the pronunciation lesson, our teacher writes difficult words on the board and asks us to divide them into syllables. We clap our hands as we say each syllable, and this simple activity helps us feel the rhythm of English words. After a few weeks, counting syllables becomes an automatic habit that improves our pronunciation and our listening skills at the same time.',
    context: 'الجملة التمهيدية: Read the paragraph and count the syllables of the long words. • المعنى: خلال درس النطق يكتب أستاذنا... (65 كلمة) | الهدف: فقرة تدريب على تقسيم وعد المقاطع الصوتية | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 3 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w1_l3_c8',
    num: '[8]',
    introSentence: 'Listen to the model, then read the paragraph and mark the stressed syllable in each long word.',
    en: 'Photography is my favourite hobby because it allows me to capture beautiful moments. I bought my first camera in secondary school, and since then I have taken thousands of pictures of nature, people, and old buildings in my city. Last month, I organized a small exhibition at the cultural centre, and many visitors admired the photographs and encouraged me to continue.',
    ar: 'التصوير الفوتوغرافي هو هوايتي المفضلة لأنه يتيح لي التقاط اللحظات الجميلة. اشتريت كاميرتي الأولى في مرحلة التعليم الثانوي، ومنذ ذلك الحين التقطت آلاف الصور للطبيعة والناس والمباني القديمة في مدينتي. وفي الشهر الماضي، نظمت معرضًا صغيرًا في المركز الثقافي، وأعجب العديد من الزوار بالصور وشجعوني على الاستمرار.',
    nhqra: 'فُوتُوغرَافِي إِز مَاي فِيفُرِيت هُوبِي بِيكُوز إِت أَلَاوْز مِي تُو كَاپْتْشَر بْيُوتِيفُول مُومِينْتس...',
    ipa: '/fəˈtɒɡrəfi ɪz maɪ ˈfeɪvərɪt ˈhɒbi bɪˈkɒz ɪt əˈlaʊz miː tuː ˈkæptʃər ˈbjuːtɪfl ˈmoʊmənts.../',
    paragraph: 'Photography is my favourite hobby because it allows me to capture beautiful moments. I bought my first camera in secondary school, and since then I have taken thousands of pictures of nature, people, and old buildings in my city. Last month, I organized a small exhibition at the cultural centre, and many visitors admired the photographs and encouraged me to continue.',
    context: 'الجملة التمهيدية: Listen to the model, then read the paragraph and mark the stressed syllable in each long word. • المعنى: التصوير الفوتوغرافي هوايتي المفضلة... (64 كلمة) | الهدف: فقرة تدريب على تحديد المقطع المنبور | يخدم: Phonetics',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 1 • الحصة 3 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson3: Lesson = {
  id: 'l1s2_w1_l3',
  name: 'الدرس 3 (الأسبوع 1 / الحصة 3): Phonetics — المقطع الصوتي والنبرة (Syllable and Stress)',
  category: 'English Licence • L1 • S2',
  icon: '🎙️',
  description: 'المقطع الصوتي (Syllable)، نبرة الكلمة (Word Stress)، النبر الابتدائي والثانوي (Primary & Secondary Stress)، وإيقاع الكلمات الإنجليزية.',
  academicModule: 'Linguistics and Phonetics',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'بنية المقطع الصوتي حول الحركة، قاعدة النبر في الكلمات متعددة المقاطع، ونبرة مثل ba-NA-na.',
  practiceTip: 'صفق بيديك مع كل مقطع صوتي لتشعر بإيقاع الكلمات، وميز المقطع المنبور بالنبر الأقوى.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson3Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 4 (الأسبوع 2 / الحصة 1): Grammar — Past Simple vs Present Perfect + Modals
 * المرجع المعتمد: Grammar (S2) — Tenses: past simple and present perfect; Modal auxiliaries
 * =========================================================================
 */
const lesson4Cards: CardItem[] = [
  {
    id: 'l1s2_w2_l4_c1',
    num: '[1]',
    en: 'The past simple describes finished actions with a definite time in the past, often marked by clear expressions such as yesterday or last Friday.',
    ar: 'يصف الماضي البسيط أحداثًا منتهية مع وقت محدد في الماضي، وغالبًا ما يُشار إليه بتعبيرات واضحة مثل yesterday أو last Friday.',
    nhqra: 'ذَا پَاسْت سِيمْپِل دِيسْكْرَايْبْس فِينِيشْد آكْشَنْز وِيذ إِ دِيفِينِيت تَايْم إِن ذَا پَاسْت، أُوفِن مَارْكْد بَاي كْلِير إِكْسْپْرِيشَنْز سَاتْش آز يِسْتَرْدِي أُور لَاسْت فْرَايْدِي.',
    ipa: '/ðə pɑːst ˈsɪmpl dɪˈskraɪbz ˈfɪnɪʃt ˈækʃnz wɪð ə ˈdɛfɪnət taɪm ɪn ðə pɑːst, ˈɒfn mɑːrkt baɪ klɪər ɪkˈsprɛʃnz sʌtʃ æz ˈjɛstərdeɪ ɔːr lɑːst ˈfraɪdeɪ/',
    context: 'المعنى: الماضي البسيط يصف أحداثًا منتهية بوقت محدد. | الهدف: تعريف الماضي البسيط | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 1 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l4_c2',
    num: '[2]',
    en: 'The present perfect connects the past to the present without a definite time, showing how earlier actions still matter in our current situation.',
    ar: 'يربط المضارع التام الماضي بالحاضر دون تحديد وقت معين، موضحًا كيف لا تزال الأفعال السابقة مهمة في وضعنا الحالي.',
    nhqra: 'ذَا پْرِيزِينْت پِيرْفِيكْت كُونِيكْتس ذَا پَاسْت تُو ذَا پْرِيزِينْت وِيذَاوْت إِ دِيفِينِيت تَايْم، شُوئِينغ هَاو إِيرْلِيَر آكْشَنْز سْتِيل مَاتَر إِن أُور كَارِينْت سِيتْشُوِيشَن.',
    ipa: '/ðə ˈprɛznt ˈpɜːrfɪkt kəˈnɛkts ðə pɑːst tuː ðə ˈprɛznt wɪˈðaʊt ə ˈdɛfɪnət taɪm, ˈʃoʊɪŋ haʊ ˈɜːrliər ˈækʃnz stɪl ˈmætər ɪn ˈaʊər ˈkʌrənt ˌsɪtʃuˈeɪʃn/',
    context: 'المعنى: المضارع التام يربط الماضي بالحاضر دون وقت محدد. | الهدف: تعريف المضارع التام | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 1 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l4_c3',
    num: '[3]',
    en: 'We form the present perfect with have or has and the past participle, using regular endings or irregular verb forms depending on the verb.',
    ar: 'نصوغ المضارع التام باستخدام have أو has واسم المفعول، باستعمال نهايات منتظمة أو صيغ أفعال شاذة حسب الفعل.',
    nhqra: 'وِي فُورْم ذَا پْرِيزِينْت پِيرْفِيكْت وِيذ هَاڤ أُور هَاز آنْد ذَا پَاسْت پـَارْتِيسِيپِل، يُوزِينغ رِيغْيُولَر إِنْدِينغْز أُور إِرِيغْيُولَر ڤِيرْب فُورْمْز دِيپِينْدِينغ أُن ذَا ڤِيرْب.',
    ipa: '/wiː fɔːrm ðə ˈprɛznt ˈpɜːrfɪkt wɪð hæv ɔːr hæz ænd ðə pɑːst ˈpɑːrtɪsɪpl, ˈjuːzɪŋ ˈrɛɡjələr ˈɛndɪŋz ɔːr ɪˈrɛɡjələr vɜːrb fɔːrmz dɪˈpɛndɪŋ ɒn ðə vɜːrb/',
    context: 'المعنى: نصوغ المضارع التام بـ have/has واسم المفعول. | الهدف: صيغة المضارع التام | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 1 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l4_c4',
    num: '[4]',
    en: 'We visited our grandmother last Friday uses the past simple tense because the action ended completely at a specific and finished moment in time.',
    ar: 'جملة We visited our grandmother last Friday تستخدم زمن الماضي البسيط لأن الحدث انتهى تمامًا في لحظة زمنية محددة ومنقضية.',
    nhqra: 'وِي ڤِيزِيتِد أُور غْرَانْدْمَاذَر لَاسْت فْرَايْدِي يُوزِيز ذَا پَاسْت سِيمْپِل تِينْس بِيكُوز ذِي آكْشَن إِنْدِد كُومْپْلِيتْلِي آت إِ سْبِسِيفِيك آنْد فِينِيشْد مُومِينْت إِن تَايْم.',
    ipa: '/wiː ˈvɪzɪtɪd ˈaʊər ˈɡrænmʌðər lɑːst ˈfraɪdeɪ ˈjuːzɪz ðə pɑːst ˈsɪmpl tɛns bɪˈkɒz ðiː ˈækʃn ˈɛndɪd kəmˈpliːtli æt ə spəˈsɪfɪk ænd ˈfɪnɪʃt ˈmoʊmənt ɪn taɪm/',
    context: 'المعنى: جملة We visited... last Friday في الماضي البسيط. | الهدف: مثال تطبيقي على الماضي البسيط | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 1 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l4_c5',
    num: '[5]',
    en: 'Modals like can, must, and should express ability, obligation, or advice, and they always stand before the base form of the main verb.',
    ar: 'تعبّر الأفعال الناقصة مثل can وmust وshould عن القدرة، أو الإلزام، أو النصيحة، وتأتي دائمًا قبل الصيغة الأساسية للفعل الرئيسي.',
    nhqra: 'مُودَالْز لَايْك كَان، مَاسْت، آنْد شُود إِكْسْپْرِيس أَبِيلِيتِي، أُوبْلِيغِيشَن، أُور أَدْڤَايْس، آنْد ذِي أُولْوِيز سْتَانْد بِيفُور ذَا بِيس فُورْم أُوف ذَا مِين ڤِيرْب.',
    ipa: '/ˈmoʊdlz laɪk kæn, mʌst, ænd ʃʊd ɪkˈsprɛs əˈbɪləti, ˌɒblɪˈɡeɪʃn, ɔːr ədˈvaɪs, ænd ðeɪ ˈɔːlweɪz stænd bɪˈfɔːr ðə beɪs fɔːrm əv ðə meɪn vɜːrb/',
    context: 'المعنى: الأفعال الناقصة تعبر عن القدرة والإلزام والنصيحة. | الهدف: وظائف Modals | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 1 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l4_c6',
    num: '[6]',
    en: 'You should revise your lessons every week gives advice with the modal should to encourage good study habits before university examinations arrive.',
    ar: 'جملة You should revise your lessons every week تقدم نصيحة باستخدام الفعل should لتشجيع عادات المذاكرة الجيدة قبل حلول الامتحانات الجامعية.',
    nhqra: 'يُو شُود رِيڤَايْز يُور لِيسِنْز إِيڤْرِي وِيك غِيڤْز أَدْڤَايْس وِيذ ذَا مُودَال شُود تُو إِنْكَارِيج غُود سْتَادِي هَابِيتس بِيفُور يُونِيڤِيرْسِيتِي إِغْزَامِينِيشَنْز أَرَايف.',
    ipa: '/juː ʃʊd rɪˈvaɪz jɔːr ˈlɛsnz ˈɛvri wiːk ɡɪvz ədˈvaɪs wɪð ðə ˈmoʊdl ʃʊd tuː ɪnˈkʌrɪdʒ ɡʊd ˈstʌdi ˈhæbɪts bɪˈfɔːr ˌjuːnɪˈvɜːrsəti ɪɡˌzæmɪˈneɪʃnz əˈraɪv/',
    context: 'المعنى: جملة You should revise... تقدم نصيحة بـ should. | الهدف: مثال تطبيقي على النصيحة بـ should | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 1 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l4_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and underline the present perfect verbs; then say why there is no definite time.',
    en: 'Since the beginning of the year, our teacher has given us many interesting projects. We have read short stories, listened to podcasts, and written paragraphs about our daily lives. These activities have improved our English and made us more confident speakers. Now we can express our ideas more easily and participate actively in every discussion without fear or hesitation.',
    ar: 'منذ بداية العام، قدّم لنا أستاذنا العديد من المشاريع الشيقة. لقد قرأنا قصصًا قصيرة، واستمعنا إلى بودكاست، وكتبنا فقرات عن حياتنا اليومية. وقد طورت هذه الأنشطة لغتنا الإنجليزية وجعلتنا متحدثين أكثر ثقة. والآن أصبح بإمكاننا التعبير عن أفكارنا بسهولة أكبر والمشاركة بفاعلية في كل مناقشة دون خوف أو تردد.',
    nhqra: 'سِينْس ذَا بِیغِينِينغ أُوف ذَا يِير، أُور تِيتْشَر هَاز غِيڤِن آس مَانِي إِنْتْرِيسْتِينغ پْرُوجِيكْتس...',
    ipa: '/sɪns ðə bɪˈɡɪnɪŋ əv ðə jɪər, ˈaʊər ˈtiːtʃər hæz ˈɡɪvn ʌs ˈmɛni ˈɪntrəstɪŋ ˈprɒdʒɛkts.../',
    paragraph: 'Since the beginning of the year, our teacher has given us many interesting projects. We have read short stories, listened to podcasts, and written paragraphs about our daily lives. These activities have improved our English and made us more confident speakers. Now we can express our ideas more easily and participate actively in every discussion without fear or hesitation.',
    context: 'الجملة التمهيدية: Read the paragraph and underline the present perfect verbs... (64 كلمة) | الهدف: فقرة صيد المضارع التام وتبرير عدم تحديد الزمن | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 1 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l4_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and find the modal verbs; say what each one expresses: ability, obligation, or advice.',
    en: 'Students must arrive on time because punctuality is important at university. They can use the library every day, and they should ask the librarian when they cannot find a book. Good students must not copy their classmates’ answers during the examinations. These simple rules help everyone respect the academic environment and build honest habits for their future professional lives.',
    ar: 'يجب على الطلبة الوصول في الوقت المحدد لأن الالتزام بالمواعيد أمر بالغ الأهمية في الجامعة. ويمكنهم استخدام المكتبة يوميًا، وينبغي عليهم سؤال أمين المكتبة عندما لا يجدون كتابًا. ويجب على الطلبة النجباء عدم نقل إجابات زملائهم أثناء الامتحانات. تساعد هذه القواعد البسيطة الجميع على احترام البيئة الأكاديمية وبناء عادات نزيهة لحياتهم المهنية المستقبلية.',
    nhqra: 'سْتْيُودَنْتس مَاسْت أَرَايف أُن تَايْم بِيكُوز پَانْكْتْشُوالِيتِي إِز إِيمْپُورْتَانْت آت يُونِيڤِيرْسِيتِي...',
    ipa: '/ˈstjuːdənts mʌst əˈraɪv ɒn taɪm bɪˈkɒz ˌpʌŋktʃuˈæləti ɪz ɪmˈpɔːrtnt æt ˌjuːnɪˈvɜːrsəti.../',
    paragraph: 'Students must arrive on time because punctuality is important at university. They can use the library every day, and they should ask the librarian when they cannot find a book. Good students must not copy their classmates’ answers during the examinations. These simple rules help everyone respect the academic environment and build honest habits for their future professional lives.',
    context: 'الجملة التمهيدية: Read the paragraph and find the modal verbs; say what each one expresses... (63 كلمة) | الهدف: فقرة استخراج Modals وتحديد وظائفها | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 1 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson4: Lesson = {
  id: 'l1s2_w2_l4',
  name: 'الدرس 4 (الأسبوع 2 / الحصة 1): Grammar — Past Simple vs Present Perfect + Modals',
  category: 'English Licence • L1 • S2',
  icon: '⏳',
  description: 'المقارنة الدقيقة بين الماضي البسيط (Past Simple) والمضارع التام (Present Perfect)، والأفعال الناقصة الشرطية (Modals: can, must, should) للتعبير عن القدرة والالتزام والنصيحة.',
  academicModule: 'Grammar',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'الماضي البسيط مع زمن محدد منتهٍ، المضارع التام (have/has + past participle) لربط الماضي بالحاضر، ومعاني Modals: ability, obligation, advice.',
  practiceTip: 'انطق الجمل مع مراعاة تصريف الفعل التام، ثم اقرأ الفقرتين وحدد دلالة كل فعل ناقص.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson4Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 5 (الأسبوع 2 / الحصة 2): Oral Communication & Listening — Identifying Purpose + Personal Background
 * المرجع المعتمد: CEO (S2) — Listening for purpose and main idea; Conversational routines
 * =========================================================================
 */
const lesson5Cards: CardItem[] = [
  {
    id: 'l1s2_w2_l5_c1',
    num: '[1]',
    en: 'What do you study, and what do you do? is a polite opening question we ask classmates to learn about their major and work.',
    ar: 'سؤال "ماذا تدرس، وما هو عملك؟" هو سؤال افتتاحي مهذب نطرحه على الزملاء للتعرف على تخصصهم الدراسي وعملهم.',
    nhqra: 'وُوت دُو يُو سْتَادِي، آنْد وُوت دُو يُو دُو؟ إِز إِ پُولَايْت أُوپِنِينغ كْوِيسْتْشَن وِي آسْك كْلَاسْمِيتس تُو لِيرْن أَبَاوْت ذِير مِيجَر آنْد وِيرْك.',
    ipa: '/wɒt duː juː ˈstʌdi, ænd wɒt duː juː duː? ɪz ə pəˈlaɪt ˈoʊpənɪŋ ˈkwɛstʃən wiː ɑːsk ˈklɑːsmeɪts tuː lɜːrn əˈbaʊt ðɛər ˈmeɪdʒər ænd wɜːrk/',
    context: 'المعنى: ماذا تدرس، وما هو عملك؟ | الهدف: السؤال عن التخصص والمهنة | يخدم: Oral Communication',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 2 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l5_c2',
    num: '[2]',
    en: 'I am a first-year student, and I study English at the university to improve my speaking, listening, reading, and academic writing skills.',
    ar: 'أنا طالب في السنة الأولى، وأدرس اللغة الإنجليزية في الجامعة لتطوير مهاراتي في التحدث والاستماع والقراءة والكتابة الأكاديمية.',
    nhqra: 'آي آم إِ فِيرْسْت-يِير سْتْيُودَنْت، آنْد آي سْتَادِي إِنْغْلِيش آت ذَا يُونِيڤِيرْسِيتِي تُو إِمْپْرُوڤ مَاي سْپِيكِينغ، لِيسِنِينغ، رِيدِينغ، آنْد أَكَادِيمِيك رَايْتِينغ سْكِيلْز.',
    ipa: '/aɪ æm ə fɜːrst jɪər ˈstjuːdənt, ænd aɪ ˈstʌdi ˈɪŋɡlɪʃ æt ðə ˌjuːnɪˈvɜːrsəti tuː ɪmˈpruːv maɪ ˈspiːkɪŋ, ˈlɪsnɪŋ, ˈriːdɪŋ, ænd ˌækəˈdɛmɪk ˈraɪtɪŋ skɪlz/',
    context: 'المعنى: أنا طالب في السنة الأولى أدرس الإنجليزية. | الهدف: تقديم المستوى والتخصص | يخدم: Oral Communication',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 2 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l5_c3',
    num: '[3]',
    en: 'My father works as an engineer, and my mother teaches mathematics at school, which helped me appreciate careful study and daily hard work.',
    ar: 'يعمل والدي مهندسًا، وتدرّس والدتي مادة الرياضيات في المدرسة، وهو ما ساعدني على تقدير الدراسة الجادة والعمل الدؤوب يوميًا.',
    nhqra: 'مَاي فَاذَر وِيرْكْس آز آن إِنْجِينِير، آنْد مَاي مَاذَر تِيتْشِيز مَاتِيمَاتِيكْس آت سْكُول، وِيتْش هِيلْپْد مِي أَپْرِيشِيِيت كِيرْفُول سْتَادِي آنْد دِيلِي هَارْد وِيرْك.',
    ipa: '/maɪ ˈfɑːðər wɜːrks æz ən ˌɛndʒɪˈnɪər, ænd maɪ ˈmʌðər ˈtiːtʃɪz ˌmæθəˈmætɪks æt skuːl, wɪtʃ hɛlpt miː əˈpriːʃieɪt ˈkɛərfl ˈstʌdi ænd ˈdeɪli hɑːrd wɜːrk/',
    context: 'المعنى: والدي مهندس ووالدتي تدرس الرياضيات. | الهدف: الحديث عن مهن العائلة | يخدم: Oral Communication',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 2 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l5_c4',
    num: '[4]',
    en: 'When we listen, we identify the main idea and the speaker’s purpose so that we understand why the message is shared with us.',
    ar: 'عندما نستمع، نحدد الفكرة الرئيسية وغرض المتحدث لكي نفهم سبب مشاركة هذه الرسالة معنا.',
    nhqra: 'وِين وِي لِيسِن، وِي آيْدِينْتِيفَاي ذَا مِين آيْدِيا آنْد ذَا سْپِيكَرْز پِيرْپُوس سُو ذَات وِي آنْدَرْسْتَانْد وَاي ذَا مِيسِيدْج إِز شِيرْد وِيذ آس.',
    ipa: '/wɛn wiː ˈlɪsn, wiː aɪˈdɛntɪfaɪ ðə meɪn aɪˈdɪə ænd ðə ˈspiːkərz ˈpɜːrpəs soʊ ðæt wiː ˌʌndərˈstænd waɪ ðə ˈmɛsɪdʒ ɪz ʃɛərd wɪð ʌs/',
    context: 'المعنى: عند الاستماع نحدد الفكرة الرئيسية وغرض المتحدث. | الهدف: استراتيجية الاستماع للغرض | يخدم: Listening',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 2 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l5_c5',
    num: '[5]',
    en: 'The speaker’s purpose may be to inform, to invite, or to give advice, depending on the situation and the needs of the listener.',
    ar: 'قد يكون غرض المتحدث هو الإخبار، أو الدعوة، أو تقديم النصيحة، وذلك بحسب الموقف واحتياجات المستمع.',
    nhqra: 'ذَا سْپِيكَرْز پِيرْپُوس مِي بِي تُو إِنْفُورْم، تُو إِنْڤَايْت، أُور تُو غِيڤ أَدْڤَايْس، دِيپِينْدِينغ أُن ذَا سِيتْشُوِيشَن آنْد ذَا نِيدز أُوف ذَا لِيسِنَر.',
    ipa: '/ðə ˈspiːkərz ˈpɜːrpəs meɪ biː tuː ɪnˈfɔːrm, tuː ɪnˈvaɪt, ɔːr tuː ɡɪv ədˈvaɪs, dɪˈpɛndɪŋ ɒn ðə ˌsɪtʃuˈeɪʃn ænd ðə niːdz əv ðə ˈlɪsnər/',
    context: 'المعنى: غرض المتحدث: للإخبار أو الدعوة أو النصيحة. | الهدف: تصنيف أغراض الخطاب | يخدم: Listening + Communication',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 2 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l5_c6',
    num: '[6]',
    en: 'Polite questions help us keep a conversation alive with classmates and teachers because they show genuine interest and invite natural, respectful spoken responses.',
    ar: 'تساعدنا الأسئلة المهذبة على استمرار المحادثة ونشاطها مع الزملاء والأساتذة لأنها تُظهر اهتمامًا صادقًا وتشجع على ردود شفهية طبيعية ومحترمة.',
    nhqra: 'پُولَايْت كْوِيسْتْشَنْز هِيلْپ آس كِيب إِ كُونْڤِيرْسِيشَن أَلَايڤ وِيذ كْلَاسْمِيتس آنْد تِيتْشَرْز بِيكُوز ذِي شُو جِينْيُوئِين إِنْتْرِيسْت آنْد إِنْڤَايْت نَاتْشُورَال، رِيسْپِيكْتْفُول سْپُوكِن رِيسْپُونْسِيز.',
    ipa: '/pəˈlaɪt ˈkwɛstʃənz hɛlp ʌs kiːp ə ˌkɒnvərˈseɪʃn əˈlaɪv wɪð ˈklɑːsmeɪts ænd ˈtiːtʃərz bɪˈkɒz ðeɪ ʃoʊ ˈdʒɛnjuɪn ˈɪntrəst ænd ɪnˈvaɪt ˈnætʃrəl, rɪˈspɛktfl ˈspoʊkən rɪˈspɒnsɪz/',
    context: 'المعنى: الأسئلة المهذبة تحافظ على استمرار المحادثة. | الهدف: مهارة المحادثة التفاعلية | يخدم: Oral Communication',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 2 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l5_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and identify the speaker’s purpose: to inform, to invite, or to advise.',
    en: 'Hello, my name is Sami, and I study computer science in my second year. I am organizing a small study group this weekend to prepare for the physics examination, and I would like you to join us. We will meet at the library on Saturday morning, and we can revise the lessons together over coffee.',
    ar: 'مرحبًا، اسمي سامي، وأنا أدرس علوم الإعلام الآلي في سنتي الثانية. أنا أنظم مجموعة دراسة صغيرة في نهاية هذا الأسبوع للتحضير لامتحان الفيزياء، وأود أن تنضم إلينا. سنلتقي في المكتبة صباح يوم السبت، ويمكننا مراجعة الدروس معًا أثناء احتساء القهوة.',
    nhqra: 'هَالُو، مَاي نِيم إِز سَامِي، آنْد آي سْتَادِي كُومْپْيُوتَر سَايِينس إِن مَاي سِيكَانْد يِير...',
    ipa: '/həˈloʊ, maɪ neɪm ɪz ˈsɑːmi, ænd aɪ ˈstʌdi kəmˈpjuːtər ˈsaɪəns ɪn maɪ ˈsɛkənd jɪər.../',
    paragraph: 'Hello, my name is Sami, and I study computer science in my second year. I am organizing a small study group this weekend to prepare for the physics examination, and I would like you to join us. We will meet at the library on Saturday morning, and we can revise the lessons together over coffee.',
    context: 'الجملة التمهيدية: Read the paragraph and identify the speaker’s purpose... (53 كلمة) | الهدف: فقرة تحديد غرض المتحدث (دعوة To invite) | يخدم: Listening + Oral',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 2 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w2_l5_c8',
    num: '[8]',
    introSentence: 'Listen to the model, then read the paragraph and answer: What is the speaker’s occupation, and what advice does he give?',
    en: 'My uncle is a doctor in a public hospital, and he has worked there for twenty years. He often tells me that medicine requires patience and continuous study. He advises young students to read seriously and to choose a profession that matches their personalities and their real abilities. His experience taught me that success comes from passion and hard work, not from luck or family pressure alone.',
    ar: 'عمي طبيب في مستشفى عام، وقد عمل هناك لمدة عشرين عامًا. كثيرًا ما يخبرني أن الطب يتطلب الصبر والدراسة المستمرة. وهو ينصح الطلبة الشباب بالقراءة بجدية واختيار مهنة تتناسب مع شخصياتهم وقدراتهم الحقيقية. وقد علمتني تجربته أن النجاح ينبع من الشغف والعمل الجاد، وليس من الحظ أو الضغط العائلي وحده.',
    nhqra: 'مَاي أَنْكِل إِز إِ دُوكْتُور إِن إِ پَابْلِيك هُوسْپِيتَال، آنْد هِي هَاز وِيرْكْد ذِير فُور تْوِينْتِي يِيرْز...',
    ipa: '/maɪ ˈʌŋkl ɪz ə ˈdɒktər ɪn ə ˈpʌblɪk ˈhɒspɪtl, ænd hiː hæz wɜːrkt ðɛər fɔːr ˈtwɛnti jɪərz.../',
    paragraph: 'My uncle is a doctor in a public hospital, and he has worked there for twenty years. He often tells me that medicine requires patience and continuous study. He advises young students to read seriously and to choose a profession that matches their personalities and their real abilities. His experience taught me that success comes from passion and hard work, not from luck or family pressure alone.',
    context: 'الجملة التمهيدية: Listen to the model, then read the paragraph and answer... (66 كلمة) | الهدف: فقرة استخراج مهنة المتحدث ونصيحته (نصيحة To advise) | يخدم: Listening + Oral',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 2 • الحصة 2 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson5: Lesson = {
  id: 'l1s2_w2_l5',
  name: 'الدرس 5 (الأسبوع 2 / الحصة 2): Oral Communication & Listening — Identifying Purpose + Personal Background',
  category: 'English Licence • L1 • S2',
  icon: '💬',
  description: 'التواصل الشفوي والاستماع الأكاديمي: تحديد الفكرة المحورية والهدف التواصلي للمتحدث (To inform, invite, advise)، والحديث عن التخصص والمهن.',
  academicModule: 'Oral Expression + Listening',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'صياغة الأسئلة المهذبة، تقديم التخصص والعمل، واستراتيجيات الاستماع النشط لتحديد غرض المتحدث.',
  practiceTip: 'تدرب على السؤال والجواب حول التخصص بالتبادل مع زميل، ثم استمع للنموذج واستخرج غرض المتحدث.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson5Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 6 (الأسبوع 3 / الحصة 1): Grammar — Phrasal Verbs | الأفعال المركبة
 * المرجع المعتمد: Grammar (S2) — Phrasal verbs
 * =========================================================================
 */
const lesson6Cards: CardItem[] = [
  {
    id: 'l1s2_w3_l6_c1',
    num: '[1]',
    en: 'A phrasal verb combines a verb with a particle like up, on, or off to create a single expression with a special grammatical meaning.',
    ar: 'يجمع الفعل المركب بين فعل وأداة مثل up أو on أو off لتكوين تعبير واحد ذي معنى نحوي ودلالي خاص.',
    nhqra: 'إِ فْرِيزَال ڤِيرْب كُومْبَايْنْز إِ ڤِيرْب وِيذ إِ پـَارْتِيكِل لَايْك أَب، أُن، أُور أُوف تُو كْرِيِيت إِ سِينْغِل إِكْسْپْرِيشَن وِيذ إِ سْبِيشَال غْرَامَاتِيكَال مِينِينغ.',
    ipa: '/ə ˈfreɪzl vɜːrb kəmˈbaɪnz ə vɜːrb wɪð ə ˈpɑːrtɪkl laɪk ʌp, ɒn, ɔːr ɒf tuː kriˈeɪt ə ˈsɪŋɡl ɪkˈsprɛʃn wɪð ə ˈspɛʃl ɡrəˈmætɪkl ˈmiːnɪŋ/',
    context: 'المعنى: يجمع الفعل المركب بين فعل وأداة... | الهدف: تعريف الفعل المركب | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 1 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l6_c2',
    num: '[2]',
    en: 'The particle often changes the meaning of the main verb completely, so students cannot guess the phrase from the base verb alone without context.',
    ar: 'غالبًا ما يغيّر الحرف أو الأداة معنى الفعل الرئيسي تمامًا، ولذلك لا يستطيع الطلبة تخمين العبارة من الفعل الأساسي وحده دون سياق.',
    nhqra: 'ذَا پـَارْتِيكِل أُوفِن تْشِينْجِيز ذَا مِينِينغ أُوف ذَا مِين ڤِيرْب كُومْپْلِيتْلِي، سُو سْتْيُودَنْتس كَانُوت غِيس ذَا فْرِيز فْرُوم ذَا بِيس ڤِيرْب أَلُون وِيذَاوْت كُونْتِيكْسْت.',
    ipa: '/ðə ˈpɑːrtɪkl ˈɒfn ˈtʃeɪndʒɪz ðə ˈmiːnɪŋ əv ðə meɪn vɜːrb kəmˈpliːtli, soʊ ˈstjuːdənts ˈkænɒt ɡɛs ðə freɪz frəm ðə beɪs vɜːrb əˈloʊn wɪˈðaʊt ˈkɒntɛkst/',
    context: 'المعنى: الأداة تغير معنى الفعل تمامًا. | الهدف: وظيفة الـ particle | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 1 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l6_c3',
    num: '[3]',
    en: 'Look up means to search for information in a dictionary or a book whenever you meet an unfamiliar English word during reading practice.',
    ar: 'يعني الفعل Look up البحث عن معلومة في معجم أو كتاب كلما صادفت كلمة إنجليزية غير مألوفة أثناء التدرب على القراءة.',
    nhqra: 'لُوك أَب مِينْز تُو سِيرْتْش فُور إِنْفُورْمِيشَن إِن إِ دِيكْشَنَرِي أُور إِ بُوك وِينِيڤَر يُو مِيت آن أَنْفَامِيلْيَر إِنْغْلِيش وُورْد دْيُورِينغ رِيدِينغ پْرَاكْتِيس.',
    ipa: '/lʊk ʌp miːnz tuː sɜːrtʃ fɔːr ˌɪnfərˈmeɪʃn ɪn ə ˈdɪkʃənəri ɔːr ə bʊk wɛnˈɛvər juː miːt ən ˌʌnfəˈmɪliər ˈɪŋɡlɪʃ wɜːrd ˈdjʊərɪŋ ˈriːdɪŋ ˈpræktɪs/',
    context: 'المعنى: Look up يعني البحث عن معلومة في قاموس. | الهدف: معنى Look up | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 1 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l6_c4',
    num: '[4]',
    en: 'We turn off the lights before we leave the classroom, using a clear phrasal verb that expresses switching off electrical power after lessons end.',
    ar: 'نطفئ الأنوار (turn off) قبل أن نغادر قاعة الدرس، مستعملين فعلًا مركبًا واضحًا يعبر عن قطع الطاقة الكهربائية بعد انتهاء الدروس.',
    nhqra: 'وِي تِيرْن أُوف ذَا لَايْتس بِيفُور وِي لِيڤ ذَا كْلَاسْرُوم، يُوزِينغ إِ كْلِير فْرِيزَال ڤِيرْب ذَات إِكْسْپْرِيسِيز سْوِيتْشِينغ أُوف إِيلِيكْتْرِيكَال پـَاوَر آفْتَر لِيسِنْز إِنْد.',
    ipa: '/wiː tɜːrn ɒf ðə laɪts bɪˈfɔːr wiː liːv ðə ˈklɑːsruːm, ˈjuːzɪŋ ə klɪər ˈfreɪzl vɜːrb ðæt ɪkˈsprɛsɪz ˈswɪtʃɪŋ ɒf ɪˈlɛktrɪkl ˈpaʊər ˈɑːftər ˈlɛsnz ɛnd/',
    context: 'المعنى: نطفئ الأنوار قبل مغادرة القسم. | الهدف: مثال تطبيقي على turn off | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 1 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l6_c5',
    num: '[5]',
    en: 'Get on the bus and get off the bus are opposite phrasal verbs that describe entering and leaving public transport during daily student travel.',
    ar: 'يُعد الفعلان Get on the bus وget off the bus فعلين مركبين متضادين يصفان صعود وسائل النقل العمومي والنزول منها أثناء تنقل الطالب اليومي.',
    nhqra: 'غِيت أُن ذَا بَاس آنْد غِيت أُوف ذَا بَاس آر أُوپُوزِيت فْرِيزَال ڤِيرْبز ذَات دِيسْكْرَايْب إِنْتَرِينغ آنْد لِيڤِينغ پَابْلِيك تْرَانْسْپُورْت دْيُورِينغ دِيلِي سْتْيُودَنْت تْرَاڤِل.',
    ipa: '/ɡɛt ɒn ðə bʌs ænd ɡɛt ɒf ðə bʌs ɑːr ˈɒpəzɪt ˈfreɪzl vɜːrbz ðæt dɪˈskraɪb ˈɛntərɪŋ ænd ˈliːvɪŋ ˈpʌblɪk ˈtrænspɔːrt ˈdjʊərɪŋ ˈdeɪli ˈstjuːdənt ˈtrævl/',
    context: 'المعنى: Get on و get off فعلان مركبان متضادان. | الهدف: أفعال مركبة متضادة | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 1 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l6_c6',
    num: '[6]',
    en: 'Phrasal verbs are common in everyday English, so we should learn them in meaningful contexts rather than memorizing isolated lists without real sentences.',
    ar: 'الأفعال المركبة شائعة في الإنجليزية اليومية، لذا ينبغي تعلمها في سياقات ذات معنى بدلًا من حفظ قوائم معزولة دون جمل حقيقية.',
    nhqra: 'فْرِيزَال ڤِيرْبز آر كُومُون إِن إِيڤْرِيدِي إِنْغْلِيش، سُو وِي شُود لِيرْن ذِيم إِن مِينِينغْفُول كُونْتِيكْسْتس رَاذَر ذَان مِيمُورَايْزِينغ آيْسُولِيتِد لِيسْتس وِيذَاوْت رِيل سِينْتِينسِيز.',
    ipa: '/ˈfreɪzl vɜːrbz ɑːr ˈkɒmən ɪn ˈɛvrideɪ ˈɪŋɡlɪʃ, soʊ wiː ʃʊd lɜːrn ðɛm ɪn ˈmiːnɪŋfl ˈkɒntɛksts ˈrɑːðər ðæn ˈmɛməraɪzɪŋ ˈaɪsəleɪtɪd lɪsts wɪˈðaʊt rɪəl ˈsɛntənsɪz/',
    context: 'المعنى: الأفعال المركبة شائعة، وينبغي تعلمها في سياق. | الهدف: نصيحة تعلم الأفعال المركبة | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 1 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l6_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and underline the four phrasal verbs; say what each one means.',
    en: 'My little brother gets up at six every morning, puts on his uniform, and goes to school by bus. After his classes, he comes back home, takes off his shoes, and turns on the computer to do his homework before dinner. Sometimes he looks up new words in his online dictionary, and he never gives up when a sentence is difficult.',
    ar: 'يستيقظ أخي الصغير في السادسة صباح كل يوم، ويرتدي زيه المدرسي، ويذهب إلى المدرسة بالحافلة. وبعد دروسه، يعود إلى المنزل، ويخلع حذاءه، ويشغل الحاسوب لإنجاز واجباته قبل العشاء. وأحيانًا يبحث عن كلمات جديدة في معجمه الإلكتروني، وهو لا يستسلم أبدًا عندما تكون الجملة صعبة.',
    nhqra: 'مَاي لِيتِل بْرَاذَر غِيتس أَب آت سِيكْس إِيڤْرِي مُورْنِينغ...',
    ipa: '/maɪ ˈlɪtl ˈbrʌðər ɡɛts ʌp æt sɪks ˈɛvri ˈmɔːrnɪŋ.../',
    paragraph: 'My little brother gets up at six every morning, puts on his uniform, and goes to school by bus. After his classes, he comes back home, takes off his shoes, and turns on the computer to do his homework before dinner. Sometimes he looks up new words in his online dictionary, and he never gives up when a sentence is difficult.',
    context: 'الجملة التمهيدية: Read the paragraph and underline the four phrasal verbs; say what each one means. • (65 كلمة) | الهدف: فقرة صيد الأفعال المركبة الأربعة وتحديد معانيها | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 1 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l6_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and find the phrasal verb that means to continue; then use it in your own sentence.',
    en: 'Our English club puts on a small play every year, and all the students take part in it. We rehearse twice a week, and when a scene is hard, we carry on practising until we perform it well. At the end of the year, the audience applauds loudly, and we feel proud of our work together.',
    ar: 'يقدم نادي الإنجليزية لدينا مسرحية قصيرة كل عام، ويشارك فيها جميع الطلبة. نتدرب مرتين في الأسبوع، وعندما يكون المشهد صعبًا، نواصل التدريب حتى نؤديه بشكل جيد. وفي نهاية العام، يصفق الجمهور بحرارة، ونشعر بالفخر بعملنا الجماعي.',
    nhqra: 'أُور إِنْغْلِيش كْلَاب پُوتس أُن إِ سْمُول پْلِي إِيڤْرِي يِير...',
    ipa: '/ˈaʊər ˈɪŋɡlɪʃ klʌb pʊts ɒn ə smɔːl pleɪ ˈɛvri jɪər.../',
    paragraph: 'Our English club puts on a small play every year, and all the students take part in it. We rehearse twice a week, and when a scene is hard, we carry on practising until we perform it well. At the end of the year, the audience applauds loudly, and we feel proud of our work together.',
    context: 'الجملة التمهيدية: Read the paragraph and find the phrasal verb that means to continue... • (57 كلمة) | الهدف: فقرة استخراج الفعل المركب الدال على الاستمرار (carry on) | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 1 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson6: Lesson = {
  id: 'l1s2_w3_l6',
  name: 'الدرس 6 (الأسبوع 3 / الحصة 1): Grammar — Phrasal Verbs | الأفعال المركبة',
  category: 'English Licence • L1 • S2',
  icon: '🔄',
  description: 'بنية الفعل المركب (Verb + Particle)، وتأثير الـ particle على المعنى، وأشهر الأفعال المركبة في الاستعمال اليومي (look up, turn off, get on/off, give up, carry on).',
  academicModule: 'Grammar',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'تركيب الفعل المركب من فعل وحرف (up, on, off)، تغير المعنى الأصلي، والأفعال الشائعة مع get / put / turn / take.',
  practiceTip: 'انطق النموذج مع فصل الـ particle عن الفعل صوتيًا، واستعمل carry on في جملة من إنشائك.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson6Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 7 (الأسبوع 3 / الحصة 2): Oral — Conversation, Role-play & Listening for Details
 * المرجع المعتمد: CEO (S2) — Taking part in a conversation; Role playing; Listening for details
 * =========================================================================
 */
const lesson7Cards: CardItem[] = [
  {
    id: 'l1s2_w3_l7_c1',
    num: '[1]',
    en: 'A conversation is an exchange of ideas between two or more speakers who listen carefully, take turns speaking, and respond naturally to each other.',
    ar: 'المحادثة هي تبادل للأفكار بين متحدثين اثنين أو أكثر يستمعون باهتمام ويتبادلون الأدوار في الكلام ويستجيبون لبعضهم بشكل طبيعي.',
    nhqra: 'إِ كُونْڤِيرْسِيشَن إِز آن إِكْسْتْشِينْج أُوف آيْدِياز بِيْتْوِين تُو أُور مُور سْپِيكَرْز هُو لِيسِن كِيرْفُولِي، تِيك تِيرْنْز سْپِيكِينغ، آنْد رِيسْپُونْد نَاتْشُورَالِي تُو إِيتْش أَذَر.',
    ipa: '/ə ˌkɒnvərˈseɪʃn ɪz ən ɪksˈtʃeɪndʒ əv aɪˈdɪəz bɪˈtwiːn tuː ɔːr mɔːr ˈspiːkərz huː ˈlɪsn ˈkɛərfəli, teɪk tɜːrnz ˈspiːkɪŋ, ænd rɪˈspɒnd ˈnætʃrəli tuː iːtʃ ˈʌðər/',
    context: 'المعنى: المحادثة تبادل أفكار بين متحدثين. | الهدف: تعريف المحادثة | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 2 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l7_c2',
    num: '[2]',
    en: 'We keep a conversation alive with questions, answers, and short comments so that both speakers feel encouraged to continue sharing ideas in class.',
    ar: 'نحافظ على استمرار المحادثة من خلال الأسئلة والإجابات والتعليقات القصيرة حتى يشعر كلا المتحدثين بالتشجيع لمواصلة تبادل الأفكار في القسم.',
    nhqra: 'وِي كِيب إِ كُونْڤِيرْسِيشَن أَلَايڤ وِيذ كْوِيسْتْشَنْز، آنْسَرْز، آنْد شُورْت كُومِينْتس سُو ذَات بُوث سْپِيكَرْز فِيل إِنْكَارِيجْد تُو كُونْتِينْيُو شِيرِينغ آيْدِياز إِن كْلَاس.',
    ipa: '/wiː kiːp ə ˌkɒnvərˈseɪʃn əˈlaɪv wɪð ˈkwɛstʃənz, ˈɑːnsərz, ænd ʃɔːrt ˈkɒmɛnts soʊ ðæt boʊθ ˈspiːkərz fiːl ɪnˈkʌrɪdʒd tuː kənˈtɪnjuː ˈʃɛərɪŋ aɪˈdɪəz ɪn klɑːs/',
    context: 'المعنى: نحافظ على المحادثة بالأسئلة والتعليقات. | الهدف: مهارات إدامة الحوار | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 2 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l7_c3',
    num: '[3]',
    en: 'In a role-play, each student speaks as a character in a real-life situation to practise polite expressions and natural dialogue with a classmate.',
    ar: 'في لعب الأدوار (Role-play)، يتحدث كل طالب كشخصية في موقف من الحياة الواقعية للتدرب على التعبيرات المهذبة والحوار الطبيعي مع زميل.',
    nhqra: 'إِن إِ رُول-پْلِي، إِيتْش سْتْيُودَنْت سْپِيكْس آز إِ كَارَاكْتَر إِن إِ رِيل-لَايْف سِيتْشُوِيشَن تُو پْرَاكْتِيس پُولَايْت إِكْسْپْرِيشَنْز آنْد نَاتْشُورَال دَايَالُوغ وِيذ إِ كْلَاسْمِيت.',
    ipa: '/ɪn ə ˈroʊl pleɪ, iːtʃ ˈstjuːdənt spiːks æz ə ˈkærəktər ɪn ə ˈrɪəl laɪf ˌsɪtʃuˈeɪʃn tuː ˈpræktɪs pəˈlaɪt ɪkˈsprɛʃnz ænd ˈnætʃrəl ˈdaɪəlɒɡ wɪð ə ˈklɑːsmeɪt/',
    context: 'المعنى: في لعب الأدوار يتحدث الطالب كشخصية واقعية. | الهدف: تعريف Role-play | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 2 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l7_c4',
    num: '[4]',
    en: 'When we listen for details, we focus on specific facts like names, times, and places so we can answer exact questions accurately.',
    ar: 'عندما نستمع للتفاصيل، نركز على حقائق محددة مثل الأسماء والأوقات والأماكن حتى نتمكن من الإجابة عن الأسئلة الدقيقة بصورة صحيحة.',
    nhqra: 'وِين وِي لِيسِن فُور دِيتِيلْز، وِي فُوكَس أُن سْبِسِيفِيك فَاكْتس لَايْك نِيمْز، تَايْمْز، آنْد پْلِيسِيز سُو وِي كَان آنْسَر إِغْزَاكْت كْوِيسْتْشَنْز آكْيُورِيتْلِي.',
    ipa: '/wɛn wiː ˈlɪsn fɔːr ˈdiːteɪlz, wiː ˈfoʊkəs ɒn spəˈsɪfɪk fækts laɪk neɪmz, taɪmz, ænd ˈpleɪsɪz soʊ wiː kæn ˈɑːnsər ɪɡˈzækt ˈkwɛstʃənz ˈækjərətli/',
    context: 'المعنى: الاستماع للتفاصيل يركز على الأسماء والأوقات والأماكن. | الهدف: استراتيجية Listening for details | يخدم: Listening',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 2 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l7_c5',
    num: '[5]',
    en: 'Could you repeat that, please? is a polite way to ask for repetition whenever you miss a word or need clearer information in dialogue.',
    ar: 'تُعد عبارة "Could you repeat that, please?" أسلوبًا مهذبًا لطلب إعادة الكلام كلما فاتتك كلمة أو احتجت إلى معلومة أوضح في الحوار.',
    nhqra: 'كُود يُو رِيپِيت ذَات، پْلِيز؟ إِز إِ پُولَايْت وِي تُو آسْك فُور رِيپِيتِيشَن وِينِيڤَر يُو مِيس إِ وُورْد أُور نِيد كْلِيرَر إِنْفُورْمِيشَن إِن دَايَالُوغ.',
    ipa: '/kʊd juː rɪˈpiːt ðæt, pliːz? ɪz ə pəˈlaɪt weɪ tuː ɑːsk fɔːr ˌrɛpəˈtɪʃn wɛnˈɛvər juː mɪs ə wɜːrd ɔːr niːd ˈklɪərər ˌɪnfərˈmeɪʃn ɪn ˈdaɪəlɒɡ/',
    context: 'المعنى: Could you repeat that? طلب مهذب للإعادة. | الهدف: وظيفة تواصلية: طلب الإعادة | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 2 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l7_c6',
    num: '[6]',
    en: 'Would you like to join us? is a common invitation in English that speakers use warmly when inviting friends to attend an activity.',
    ar: 'تُعد عبارة "Would you like to join us?" صيغة دعوة شائعة في الإنجليزية يستعملها المتحدثون بلطف عند دعوة الأصدقاء لحضور نشاط ما.',
    nhqra: 'وُود يُو لَايْك تُو جُويْن آس؟ إِز إِ كُومُون إِنْڤِيتِيشَن إِن إِنْغْلِيش ذَات سْپِيكَرْز يُوز وُورْمْلِي وِين إِنْڤَايْتِينغ فْرِينْدز تُو أَتِينْد آن آكْتِيڤِيتِي.',
    ipa: '/wʊd juː laɪk tuː dʒɔɪn ʌs? ɪz ə ˈkɒmən ˌɪnvɪˈteɪʃn ɪn ˈɪŋɡlɪʃ ðæt ˈspiːkərz juːz ˈwɔːrmli wɛn ɪnˈvaɪtɪŋ frɛndz tuː əˈtɛnd ən ækˈtɪvəti/',
    context: 'المعنى: Would you like to join us? صيغة دعوة شائعة. | الهدف: وظيفة تواصلية: تقديم الدعوة | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 2 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l7_c7',
    num: '[7]',
    introSentence: 'Read the dialogue, identify the invitation and the acceptance, then practise the conversation with a partner.',
    en: 'Nadia: Would you like to come to my birthday party on Saturday evening? Karim: Yes, I would love to. What time should I arrive? Nadia: At seven o’clock, and you can bring your brother with you if you want. Karim: Thank you so much. I will bring a small gift, and I promise we will arrive before seven.',
    ar: 'نادية: هل تود المجيء إلى حفلة عيد ميلادي مساء يوم السبت؟ كريم: نعم، يسعدني ذلك كثيرًا. في أي وقت ينبغي أن أصل؟ نادية: في تمام السابعة، ويمكنك إحضار أخيك معك إن أردت. كريم: شكراً جزيلاً لكِ. سأحضر هدية صغيرة، وأعدك أننا سنصل قبل السابعة.',
    nhqra: 'نَادْيَا: وُود يُو لَايْك تُو كَام تُو مَاي بِيرْثْدِي پـَارْتِي... كَرِيم: يَس، آي وُود لَاڤ تُو...',
    ipa: '/ˈnɑːdiə: wʊd juː laɪk tuː kʌm tuː maɪ ˈbɜːrθdeɪ ˈpɑːrti...? kəˈriːm: jɛs, aɪ wʊd lʌv tuː.../',
    paragraph: 'Nadia: Would you like to come to my birthday party on Saturday evening? Karim: Yes, I would love to. What time should I arrive? Nadia: At seven o’clock, and you can bring your brother with you if you want. Karim: Thank you so much. I will bring a small gift, and I promise we will arrive before seven.',
    context: 'الجملة التمهيدية: Read the dialogue, identify the invitation and the acceptance... • (53 كلمة) | الهدف: حوار تطبيقي لصياغة الدعوة والقبول | يخدم: Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 2 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l7_c8',
    num: '[8]',
    introSentence: 'Listen to the model, then read the paragraph and answer three detail questions: who, when, and where.',
    en: 'The science teacher announced a visit to the natural history museum next Thursday morning. The students must meet at eight thirty in front of the school gate, and they should bring their notebooks and their lunch boxes with them. The bus will leave at exactly nine, and nobody should be late because the museum guide is waiting for the group at the main entrance.',
    ar: 'أعلن أستاذ العلوم عن زيارة إلى متحف التاريخ الطبيعي صباح يوم الخميس القادم. ويجب على الطلبة التجمع في الثامنة والنصف أمام بوابة المدرسة، وينبغي عليهم إحضار دفاترهم وعلب غدائهم معهم. ستنطلق الحافلة في تمام التاسعة، ولا ينبغي لأحد أن يتأخر لأن مرشد المتحف في انتظار المجموعة عند المدخل الرئيسي.',
    nhqra: 'ذَا سَايِينس تِيتْشَر أَنَاوْنْسْد إِ ڤِيزِيت تُو ذَا نَاتْشُورَال هِيْسْتُورِي مْيُوزِيَم...',
    ipa: '/ðə ˈsaɪəns ˈtiːtʃər əˈnaʊnst ə ˈvɪzɪt tuː ðə ˈnætʃrəl ˈhɪstəri mjuˈziːəm.../',
    paragraph: 'The science teacher announced a visit to the natural history museum next Thursday morning. The students must meet at eight thirty in front of the school gate, and they should bring their notebooks and their lunch boxes with them. The bus will leave at exactly nine, and nobody should be late because the museum guide is waiting for the group at the main entrance.',
    context: 'الجملة التمهيدية: Listen to the model, then read the paragraph and answer three detail questions... • (67 كلمة) | الهدف: فقرة الاستماع والتركيز على التفاصيل (من، متى، أين) | يخدم: Listening + Oral',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 2 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson7: Lesson = {
  id: 'l1s2_w3_l7',
  name: 'الدرس 7 (الأسبوع 3 / الحصة 2): Oral — Conversation, Role-play & Listening for Details',
  category: 'English Licence • L1 • S2',
  icon: '🎭',
  description: 'إدارة المحادثة التفاعلية وتبادل الأدوار (Role-play)، وعبارات الدعوة والقبول والاعتذار المهذب، واستراتيجية الاستماع للتفاصيل الدقيقة (who, when, where).',
  academicModule: 'Comprehension and Oral Expression',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'صيغة الدعوة (Would you like to...?) والقبول (Yes, I would love to)، والطلب المهذب (Could you repeat that, please?)، والاستماع للحقائق المحددة.',
  practiceTip: 'قم بتمثيل الحوار مع زميل أمام القسم بنبرة طبيعية، ثم استمع للنص وأجب عن أسئلة التفاصيل الثلاثة: من، متى، أين.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson7Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 8 (الأسبوع 3 / الحصة 3): Written Expression — Narrative Paragraph | الفقرة السردية
 * المرجع المعتمد: CWE (S2) — Narrative paragraphs; time connectors
 * =========================================================================
 */
const lesson8Cards: CardItem[] = [
  {
    id: 'l1s2_w3_l8_c1',
    num: '[1]',
    en: 'A narrative paragraph tells a story about events in time order so that the reader can follow every action clearly from beginning to end.',
    ar: 'تروي الفقرة السردية قصة حول أحداث مرتبة زمنيًا حتى يتمكن القارئ من متابعة كل حدث بوضوح من البداية إلى النهاية.',
    nhqra: 'إِ نَارَاتِيڤ پـَارَاغْرَاف تِيلْز إِ سْتُورِي أَبَاوْت إِيڤِينْتس إِن تَايْم أُورْدَر سُو ذَات ذَا رِيدَر كَان فُولُو إِيڤْرِي آكْشَن كْلِيرْلِي فْرُوم بِیغِينِينغ تُو إِنْد.',
    ipa: '/ə ˈnærətɪv ˈpærəɡrɑːf tɛlz ə ˈstɔːri əˈbaʊt ɪˈvɛnts ɪn taɪm ˈɔːrdər soʊ ðæt ðə ˈriːdər kæn ˈfɒloʊ ˈɛvri ˈækʃn ˈklɪərli frəm bɪˈɡɪnɪŋ tuː ɛnd/',
    context: 'المعنى: الفقرة السردية تروي قصة مرتبة زمنياً. | الهدف: تعريف الفقرة السردية | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 3 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l8_c2',
    num: '[2]',
    en: 'We usually use the past simple to narrate finished events because stories in narrative writing normally describe actions that already took place earlier.',
    ar: 'نستخدم عادةً زمن الماضي البسيط لسرد الأحداث المنتهية لأن القصص في الكتابة السردية تصف عادةً أفعالًا وقعت وانتهت مسبقًا.',
    nhqra: 'وِي يُوجُوالِي يُوز ذَا پَاسْت سِيمْپِل تُو نَارِيت فِينِيشْد إِيڤِينْتس بِيكُوز سْتُورِيز إِن نَارَاتِيڤ رَايْتِينغ نُورْمَالِي دِيسْكْرَايْب آكْشَنْز ذَات أُولْرِيدِي تُوك پْلِيس إِيرْلِيَر.',
    ipa: '/wiː ˈjuːʒuəli juːz ðə pɑːst ˈsɪmpl tuː nəˈreɪt ˈfɪnɪʃt ɪˈvɛnts bɪˈkɒz ˈstɔːriz ɪn ˈnærətɪv ˈraɪtɪŋ ˈnɔːrməli dɪˈskraɪb ˈækʃnz ðæt ɔːlˈrɛdi tʊk pleɪs ˈɜːrliər/',
    context: 'المعنى: نستعمل الماضي البسيط لسرد أحداث منتهية. | الهدف: زمن السرد | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 3 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l8_c3',
    num: '[3]',
    en: 'Time connectors like first, then, after that, and finally organize the story by guiding the reader smoothly from one completed event to the next.',
    ar: 'تنظم الروابط الزمنية مثل first وthen وafter that وfinally تسلسل القصة من خلال توجيه القارئ بسلاسة من حدث مكتمل إلى الحدث الذي يليه.',
    nhqra: 'تَايْم كُونِيكْتُورْز لَايْك فِيرْسْت، ذِين، آفْتَر ذَات، آنْد فَاينَالِي أُورْغَانَايْز ذَا سْتُورِي بَاي غَايْدِينغ ذَا رِيدَر سْمُوذْلِي فْرُوم وَان كُومْپْلِيتِد إِيڤِينْت تُو ذَا نِيكْسْت.',
    ipa: '/taɪm kəˈnɛktərz laɪk fɜːrst, ðɛn, ˈɑːftər ðæt, ænd ˈfaɪnəli ˈɔːrɡənaɪz ðə ˈstɔːri baɪ ˈɡaɪdɪŋ ðə ˈriːdər ˈsmuːðli frəm wʌn kəmˈpliːtɪd ɪˈvɛnt tuː ðə nɛkst/',
    context: 'المعنى: الروابط الزمنية تنظم أحداث القصة. | الهدف: أدوات الربط الزمني | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 3 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l8_c4',
    num: '[4]',
    en: 'A good narrative answers four questions: who, when, where, and what happened so that every key detail of the story is clear and complete.',
    ar: 'تجيب القصة السردية الجيدة عن أربعة أسئلة: من، متى، أين، وماذا حدث بحيث تكون كل تفصيلة رئيسية في القصة واضحة ومكتملة.',
    nhqra: 'إِ غُود نَارَاتِيڤ آنْسَرْز فُور كْوِيسْتْشَنْز: هُو، وِين، وِير، آنْد وُوت هَاپِينْد سُو ذَات إِيڤْرِي كِي دِيتِيل أُوف ذَا سْتُورِي إِز كْلِير آنْد كُومْپْلِيت.',
    ipa: '/ə ɡʊd ˈnærətɪv ˈɑːnsərz fɔːr ˈkwɛstʃənz: huː, wɛn, wɛər, ænd wɒt ˈhæpənd soʊ ðæt ˈɛvri kiː ˈdiːteɪl əv ðə ˈstɔːri ɪz klɪər ænd kəmˈpliːt/',
    context: 'المعنى: السرد الجيد يجيب عن من ومتى وأين وماذا حدث. | الهدف: الأسئلة السردية الأربعة | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 3 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l8_c5',
    num: '[5]',
    en: 'The concluding sentence can give a final comment, feeling, or lesson from the story, helping the writer leave a lasting impression on the reader.',
    ar: 'يمكن لجملة الخاتمة أن تقدم تعليقًا أخيرًا، أو شعورًا، أو درسًا مستفادًا من القصة، مما يساعد الكاتب على ترك انطباع دائم لدى القارئ.',
    nhqra: 'ذَا كُونْكْلُودِينغ سِينْتِينس كَان غِيڤ إِ فَاينَال كُومِينْت، فِيلِينغ، أُور لِيسِن فْرُوم ذَا سْتُورِي، هِيلْپِينغ ذَا رَايْتَر لِيڤ إِ لَاسْتِينغ إِيمْپْرِيشَن أُن ذَا رِيدَر.',
    ipa: '/ðə kənˈkluːdɪŋ ˈsɛntəns kæn ɡɪv ə ˈfaɪnl ˈkɒmɛnt, ˈfiːlɪŋ, ɔːr ˈlɛsn frəm ðə ˈstɔːri, ˈhɛlpɪŋ ðə ˈraɪtər liːv ə ˈlɑːstɪŋ ɪmˈprɛʃn ɒn ðə ˈriːdər/',
    context: 'المعنى: الخاتمة تعطي تعليقًا أو شعورًا أو عبرة. | الهدف: وظيفة خاتمة السرد | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 3 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l8_c6',
    num: '[6]',
    en: 'We choose narrative writing when we want to entertain or share an experience that happened in the past through clear, connected chronological events.',
    ar: 'نختار الكتابة السردية عندما نريد إمتاع القارئ أو مشاركة تجربة شخصية وقعت في الماضي عبر أحداث زمنية واضحة ومترابطة.',
    nhqra: 'وِي تْشُوز نَارَاتِيڤ رَايْتِينغ وِين وِي وُونْت تُو إِنْتَرْتِين أُور شِير آن إِكْسْپِيرِيِينس ذَات هَاپِينْد إِن ذَا پَاسْت ثْرُو كْلِير، كُونِيكْتِد كْرُونُولُوجِيكَال إِيڤِينْتس.',
    ipa: '/wiː tʃuːz ˈnærətɪv ˈraɪtɪŋ wɛn wiː wɒnt tuː ˌɛntərˈteɪn ɔːr ʃɛər ən ɪkˈspɪəriəns ðæt ˈhæpənd ɪn ðə pɑːst θruː klɪər, kəˈnɛktɪd ˌkrɒnəˈlɒdʒɪkl ɪˈvɛnts/',
    context: 'المعنى: نختار السرد للإمتاع أو مشاركة تجربة. | الهدف: الغرض من الكتابة السردية | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 3 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l8_c7',
    num: '[7]',
    introSentence: 'Read the narrative paragraph and underline the time connectors.',
    en: 'Last Friday, our class visited the old city of Constantine. First, we crossed the famous suspension bridge, and then we walked through the narrow streets. After that, we visited the palace of Ahmed Bey, and finally we ate lunch near the deep gorges. It was an unforgettable day, and everyone took many photographs to remember the beautiful views and the warm hospitality of the local people.',
    ar: 'في يوم الجمعة الماضي، زار قسمنا مدينة قسنطينة القديمة. أولاً، عبرنا الجسر المعلق الشهير، ثم سرنا عبر الشوارع الضيقة. وبعد ذلك، زرنا قصر أحمد باي، وأخيراً تناولنا الغداء بالقرب من المضائق العميقة. لقد كان يوماً لا ينسى، والتقط الجميع العديد من الصور لتخليد المناظر الجميلة وحفاوة كرم السكان المحليين.',
    nhqra: 'لَاسْت فْرَايْدِي، أُور كْلَاس ڤِيزِيتِد ذِي أُولْد سِيتِي أُوف كُونْسْتَانْتِين...',
    ipa: '/lɑːst ˈfraɪdeɪ, ˈaʊər klɑːs ˈvɪzɪtɪd ðiː oʊld ˈsɪti əv ˌkɒnstənˈtiːn.../',
    paragraph: 'Last Friday, our class visited the old city of Constantine. First, we crossed the famous suspension bridge, and then we walked through the narrow streets. After that, we visited the palace of Ahmed Bey, and finally we ate lunch near the deep gorges. It was an unforgettable day, and everyone took many photographs to remember the beautiful views and the warm hospitality of the local people.',
    context: 'الجملة التمهيدية: Read the narrative paragraph and underline the time connectors. • (69 كلمة) | الهدف: فقرة سردية لتحديد الروابط الزمنية | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 3 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w3_l8_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and answer the four narrative questions: who, when, where, and what happened.',
    en: 'Yesterday morning, I missed the bus because I woke up late, so I ran to the university with my heavy bag. When I arrived, the first lecture was already in progress, but the teacher smiled and let me enter quietly. I decided to sleep earlier that night, and I bought a loud alarm clock the very next day on my way back home.',
    ar: 'صباح يوم أمس، فاتتني الحافلة لأنني استيقظت متأخرًا، فركضت إلى الجامعة بحقيبتي الثقيلة. وعندما وصلت، كانت المحاضرة الأولى قد بدأت بالفعل، لكن الأستاذ ابتسم وسمح لي بالدخول بهدوء. قررت أن أنام باكرًا تلك الليلة، واشتريت منبهًا ذا صوت عالٍ في اليوم التالي مباشرة أثناء عودتي إلى المنزل.',
    nhqra: 'يِسْتَرْدِي مُورْنِينغ، آي مِيسْد ذَا بَاس بِيكُوز آي وُوك أَب لِيت...',
    ipa: '/ˈjɛstərdeɪ ˈmɔːrnɪŋ, aɪ mɪst ðə bʌs bɪˈkɒz aɪ woʊk ʌp leɪt.../',
    paragraph: 'Yesterday morning, I missed the bus because I woke up late, so I ran to the university with my heavy bag. When I arrived, the first lecture was already in progress, but the teacher smiled and let me enter quietly. I decided to sleep earlier that night, and I bought a loud alarm clock the very next day on my way back home.',
    context: 'الجملة التمهيدية: Read the paragraph and answer the four narrative questions... • (67 كلمة) | الهدف: فقرة سردية للإجابة عن الأسئلة السردية الأربعة | يخدم: Written Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 3 • الحصة 3 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson8: Lesson = {
  id: 'l1s2_w3_l8',
  name: 'الدرس 8 (الأسبوع 3 / الحصة 3): Written Expression — Narrative Paragraph | الفقرة السردية',
  category: 'English Licence • L1 • S2',
  icon: '📖',
  description: 'كتابة الفقرة السردية (Narrative Paragraph): الترتيب الزمني للأحداث، استخدام الماضي البسيط، وأدوات الربط الزمني (first, then, after that, finally)، والإجابة عن الأسئلة الأربعة.',
  academicModule: 'Comprehension and Written Expression',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'زمن الماضي البسيط في السرد، أدوات الربط الزمني، وجملة الخاتمة المعبرة عن العبرة أو الشعور النهائي.',
  practiceTip: 'اقرأ الفقرتين جهرًا مع إبراز أدوات الربط الزمني، وتدرب على الإجابة عن الأسئلة الأربعة: من، متى، أين، وماذا حدث.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson8Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 9 (الأسبوع 4 / الحصة 1): Grammar — Get / Do / Make + Linguistics Micro-dose (Chomsky)
 * المرجع المعتمد: Grammar (S2) — Special verbs: get, do, make | Linguistics (S2) — Chomsky
 * =========================================================================
 */
const lesson9Cards: CardItem[] = [
  {
    id: 'l1s2_w4_l9_c1',
    num: '[1]',
    en: 'The verb get has many meanings, such as receive, become, and arrive, so learners must read the surrounding words carefully to understand it.',
    ar: 'للفعل get معانٍ عديدة، مثل: يستلم، ويصبح، ويصل، لذلك يجب على المتعلمين قراءة الكلمات المحيطة بعناية لفهمه.',
    nhqra: 'ذَا ڤِيرْب غِيت هَاز مَانِي مِينِينغْز، سَاتْش آز رِيسِيڤ، بِيكَام، آنْد أَرَايف، سُو لِيرْنَرْز مَاسْت رِيد ذَا سَرَاونْدِينغ وُورْدز كِيرْفُولِي تُو آنْدَرْسْتَانْد إِت.',
    ipa: '/ðə vɜːrb ɡɛt hæz ˈmɛni ˈmiːnɪŋz, sʌtʃ æz rɪˈsiːv, bɪˈkʌm, ænd əˈraɪv, soʊ ˈlɜːrnərz mʌst riːd ðə səˈraʊndɪŋ wɜːrdz ˈkɛərfəli tuː ˌʌndərˈstænd ɪt/',
    context: 'المعنى: get له معانٍ متعددة: يستلم، يصبح، يصل. | الهدف: دلالات الفعل get | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 1 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l9_c2',
    num: '[2]',
    en: 'We use do for general activities and housework, like do homework, when we talk about daily tasks, duties, or regular study work.',
    ar: 'نستخدم do للأنشطة العامة والأعمال المنزلية، مثل do homework، عندما نتحدث عن المهام اليومية أو الواجبات أو العمل الدراسي المنتظم.',
    nhqra: 'وِي يُوز دُو فُور جِينِرَال آكْتِيڤِيتِيز آنْد هَاوْس‌وِيرْك، لَايْك دُو هُومْوِيرْك، وِين وِي تُوك أَبَاوْت دِيلِي تَاسْكْس، دْيُوتِيز، أُور رِيغْيُولَار سْتَادِي وِيرْك.',
    ipa: '/wiː juːz duː fɔːr ˈdʒɛnrəl ækˈtɪvətiz ænd ˈhaʊswɜːrk, laɪk duː ˈhoʊmwɜːrk, wɛn wiː tɔːk əˈbaʊt ˈdeɪli tɑːsks, ˈdjuːtiz, ɔːr ˈrɛɡjələr ˈstʌdi wɜːrk/',
    context: 'المعنى: نستخدم do للأنشطة والواجبات المنزلية. | الهدف: استخدام do | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 1 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l9_c3',
    num: '[3]',
    en: 'We use make for creating or producing something, like make a cake, whenever our actions result in a new object, meal, or plan.',
    ar: 'نستخدم make لإنشاء أو إنتاج شيء ما، مثل make a cake، كلما أثمرت أفعالنا عن شيء جديد أو وجبة أو خطة.',
    nhqra: 'وِي يُوز مِيك فُور كْرِيِيتِينغ أُور پْرُودْيُوسِينغ سَامْثِينغ، لَايْك مِيك إِ كِيك، وِينِيڤَر أُور آكْشَنْز رِيزَالْت إِن إِ نْيُو أُوبْجِيكْت، مِيل، أُور پْلَان.',
    ipa: '/wiː juːz meɪk fɔːr kriˈeɪtɪŋ ɔːr prəˈdjuːsɪŋ ˈsʌmθɪŋ, laɪk meɪk ə keɪk, wɛnˈɛvər ˈaʊər ˈækʃnz rɪˈzʌlt ɪn ə njuː ˈɒbdʒɪkt, miːl, ɔːr plæn/',
    context: 'المعنى: نستخدم make للصنع والإنتاج. | الهدف: استخدام make | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 1 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l9_c4',
    num: '[4]',
    en: 'I got a message from my friend this morning means I received it, showing how the common verb get often replaces receive in speech.',
    ar: 'تعني عبارة I got a message from my friend this morning أنني استلمتها، مما يوضح كيف يحل الفعل الشائع get محل receive في الكلام.',
    nhqra: 'آي غُوت إِ مِيسِيدْج فْرُوم مَاي فْرِينْد ذِيس مُورْنِينغ مِينْز آي رِيسِيڤْد إِت، شُوئِينغ هَاو ذَا كُومُون ڤِيرْب غِيت أُوفِن رِيپْلِيسِيز رِيسِيڤ إِن سْپِيتْش.',
    ipa: '/aɪ ɡɒt ə ˈmɛsɪdʒ frəm maɪ frɛnd ðɪs ˈmɔːrnɪŋ miːnz aɪ rɪˈsiːvd ɪt, ˈʃoʊɪŋ haʊ ðə ˈkɒmən vɜːrb ɡɛt ˈɒfn rɪˈpleɪsɪz rɪˈsiːv ɪn spiːtʃ/',
    context: 'المعنى: I got a message تعني استلمت رسالة. | الهدف: مثال تطبيقي على get = receive | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 1 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l9_c5',
    num: '[5]',
    en: 'We make our beds every morning and do the washing after lunch, which illustrates how English expressions pair specific nouns with make or do.',
    ar: 'نرتب أسرّتنا كل صباح، ونقوم بالغسيل بعد الغداء، وهو ما يوضح كيف تقترن التعبيرات الإنجليزية بأسماء محددة مع make أو do.',
    nhqra: 'وِي مِيك أُور بِيْدز إِيڤْرِي مُورْنِينغ آنْد دُو ذَا وُوشِينغ آفْتَر لَانْتش، وِيتْش إِيلَاسْتْرِيتس هَاو إِنْغْلِيش إِكْسْپْرِيشَنْز پِير سْبِسِيفِيك نَاوْنْز وِيذ مِيك أُور دُو.',
    ipa: '/wiː meɪk ˈaʊər bɛdz ˈɛvri ˈmɔːrnɪŋ ænd duː ðə ˈwɒʃɪŋ ˈɑːftər lʌntʃ, wɪtʃ ˈɪləstreɪts haʊ ˈɪŋɡlɪʃ ɪkˈsprɛʃnz pɛər spəˈsɪfɪk naʊnz wɪð meɪk ɔːr duː/',
    context: 'المعنى: نرتب الأسرّة (make) ونغسل (do). | الهدف: مقابلة بين do و make في أمثلة شائعة | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 1 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l9_c6',
    num: '[6]',
    en: 'Chomsky distinguished between competence, our inner knowledge, and performance, our actual use, explaining why speakers know language rules even when speech contains small errors.',
    ar: 'ميّز تشومسكي بين الكفاءة كمعرفة داخلية كامنة، والأداء كاستعمال فعلي، موضحًا لماذا يعرف المتحدثون قواعد اللغة حتى عندما يتضمن الكلام أخطاءً صغيرة.',
    nhqra: 'تْشُومْسْكِي دِيسْتِينْغْوِيشْد بِيْتْوِين كُومْپِيتِينس، أُور إِنَر نُولِيدْج، آنْد پِيرْفُورْمَانس، أُور آكْتْشُوال يُوز، إِكْسْپْلِينِينغ وَاي سْپِيكَرْز نُو لَانْغْوِيدْج رُولْز إِيڤِن وِين سْپِيتْش كُونْتِينْز سْمُول إِيرَرْز.',
    ipa: '/ˈtʃɒmski dɪˈstɪŋɡwɪʃt bɪˈtwiːn ˈkɒmpɪtəns, ˈaʊər ˈɪnər ˈnɒlɪdʒ, ænd pərˈfɔːrməns, ˈaʊər ˈæktʃuəl juːz, ɪkˈspleɪnɪŋ waɪ ˈspiːkərz noʊ ˈlæŋɡwɪdʒ ruːlz ˈiːvn wɛn spiːtʃ kənˈteɪnz smɔːl ˈɛrərz/',
    context: 'المعنى: تشومسكي ميّز بين الكفاءة الداخلية والأداء الفعلي. | الهدف: جرعة لسانيات: Chomsky competence vs performance | يخدم: Linguistics',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 1 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l9_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and underline get, do, and make; say what each one means.',
    en: 'Last weekend, I got up early and made a big breakfast for my family. After breakfast, I did the washing, and then I got ready to visit my grandmother. In the evening, we made a delicious cake together. Everyone was happy, and I felt proud because I did all the work without any help from my mother.',
    ar: 'في عطلة نهاية الأسبوع الماضي، استيقظت باكرًا وأعددت فطورًا كبيرًا لعائلتي. وبعد الإفطار، قمت بالغسيل، ثم تجهزت لزيارة جدتي. وفي المساء، صنعنا كعكة لذيذة معًا. كان الجميع سعداء، وشعرت بالفخر لأنني قمت بكل العمل دون أي مساعدة من والدتي.',
    nhqra: 'لَاسْت وِيكِينْد، آي غُوت أَب إِيرْلِي آنْد مِيد إِ بِیغ بْرِيكْفَاسْت فُور مَاي فَامِيلِي...',
    ipa: '/lɑːst ˈwiːkˌɛnd, aɪ ɡɒt ʌp ˈɜːrli ænd meɪd ə bɪɡ ˈbrɛkfəst fɔːr maɪ ˈfæməli.../',
    paragraph: 'Last weekend, I got up early and made a big breakfast for my family. After breakfast, I did the washing, and then I got ready to visit my grandmother. In the evening, we made a delicious cake together. Everyone was happy, and I felt proud because I did all the work without any help from my mother.',
    context: 'الجملة التمهيدية: Read the paragraph and underline get, do, and make; say what each one means. • (60 كلمة) | الهدف: فقرة صيد get و do و make وشرح معانيها | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 1 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l9_c8',
    num: '[8]',
    introSentence: 'Listen to the model, then read the paragraph and find where get means arrive and where it means receive.',
    en: 'When I got to the station, I received a message from my old friend Sami. He was waiting for me there, so we got on the train together. During the journey, we got very excited as we talked about our school memories. When we arrived at the capital, we got off the train and walked to the central square to take some photographs.',
    ar: 'عندما وصلت (got) إلى المحطة، استلمت رسالة من صديقي القديم سامي. كان ينتظرني هناك، لذا ركبنا القطار معًا. وخلال الرحلة، شعرنا بحماس شديد ونحن نتحدث عن ذكرياتنا المدرسية. وعندما وصلنا إلى العاصمة، نزلنا من القطار ومشينا إلى الساحة المركزية لالتقاط بعض الصور.',
    nhqra: 'وِين آي غُوت تُو ذَا سْتِيشَن، آي رِيسِيڤْد إِ مِيسِيدْج فْرُوم مَاي أُولْد فْرِينْد سَامِي...',
    ipa: '/wɛn aɪ ɡɒt tuː ðə ˈsteɪʃn, aɪ rɪˈsiːvd ə ˈmɛsɪdʒ frəm maɪ oʊld frɛnd ˈsɑːmi.../',
    paragraph: 'When I got to the station, I received a message from my old friend Sami. He was waiting for me there, so we got on the train together. During the journey, we got very excited as we talked about our school memories. When we arrived at the capital, we got off the train and walked to the central square to take some photographs.',
    context: 'الجملة التمهيدية: Listen to the model, then read the paragraph and find where get means arrive and where it means receive. • (69 كلمة) | الهدف: فقرة التمييز بين معاني get في السياق | يخدم: Grammar',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 1 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson9: Lesson = {
  id: 'l1s2_w4_l9',
  name: 'الدرس 9 (الأسبوع 4 / الحصة 1): Grammar — Get / Do / Make + Linguistics Micro-dose (Chomsky)',
  category: 'English Licence • L1 • S2',
  icon: '⚙️',
  description: 'الاستعمال الصحيح للأفعال الخاصة get و do و make، والتمييز اللساني بين الكفاءة اللغوية والأداء اللغوي (Competence vs Performance) عند تشومسكي.',
  academicModule: 'Grammar + Linguistics',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'معاني get المتعددة (receive, become, arrive)، استعمال do للأنشطة والواجبات، واستعمال make للصنع والإنتاج، وجرعة تشومسكي: competence و performance.',
  practiceTip: 'انطق البطاقات جهرًا، ثم اقرأ الفقرتين وحدد دلالة get في كل موضع (receive مقابل arrive).',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson9Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 10 (الأسبوع 4 / الحصة 2): Reading — Coherence and Cohesion | الاتساق والانسجام
 * المرجع المعتمد: Reading (S2) — Coherence and cohesion
 * =========================================================================
 */
const lesson10Cards: CardItem[] = [
  {
    id: 'l1s2_w4_l10_c1',
    num: '[1]',
    en: 'A coherent paragraph presents ideas in a clear and logical order so that every sentence connects smoothly around one unified central topic.',
    ar: 'تقدم الفقرة المنسجمة الأفكار بترتيب واضح ومنطقي بحيث تترابط كل جملة بسلاسة حول موضوع مركزي واحد موحد.',
    nhqra: 'إِ كُوهِيرِينْت پـَارَاغْرَاف پْرِيزِينْتس آيْدِياز إِن إِ كْلِير آنْد لُوجِيكَال أُورْدَر سُو ذَات إِيڤْرِي سِينْتِينس كُونِيكْتس سْمُوذْلِي أَرَاونْد وَان يُونِيفَايْد سِينْتْرَال تُوپِيك.',
    ipa: '/ə koʊˈhɪərənt ˈpærəɡrɑːf prɪˈzɛnts aɪˈdɪəz ɪn ə klɪər ænd ˈlɒdʒɪkl ˈɔːrdər soʊ ðæt ˈɛvri ˈsɛntəns kəˈnɛkts ˈsmuːðli əˈraʊnd wʌn ˈjuːnɪfaɪd ˈsɛntrəl ˈtɒpɪk/',
    context: 'المعنى: الفقرة المتماسكة تقدم أفكاراً واضحة ومنطقية. | الهدف: تعريف Coherence | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 2 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l10_c2',
    num: '[2]',
    en: 'Cohesion connects sentences with linking words like however, therefore, and for example to signal contrast, logical result, or clear illustration between ideas.',
    ar: 'يربط الاتساق بين الجمل باستخدام أدوات ربط مثل however وtherefore وfor example للإشارة إلى التباين أو النتيجة المنطقية أو التوضيح بين الأفكار.',
    nhqra: 'كُوهِيجَن كُونِيكْتس سِينْتِينسِيز وِيذ لِينْكِينغ وُورْدز لَايْك هَاوِيڤَر، ذِيرْفُور، آنْد فُور إِغْزَامْپِل تُو سِيغْنَال كُونْتْرَاسْت، لُوجِيكَال رِيزَالْت، أُور كْلِير إِيلَاسْتْرِيشَن بِيْتْوِين آيْدِياز.',
    ipa: '/koʊˈhiːʒn kəˈnɛkts ˈsɛntənsɪz wɪð ˈlɪŋkɪŋ wɜːrdz laɪk haʊˈɛvər, ˈðɛərfɔːr, ænd fɔːr ɪɡˈzɑːmpl tuː ˈsɪɡnəl ˈkɒntrɑːst, ˈlɒdʒɪkl rɪˈzʌlt, ɔːr klɪər ˌɪləˈstreɪʃn bɪˈtwiːn aɪˈdɪəz/',
    context: 'المعنى: يربط الاتساق الجمل بأدوات الربط. | الهدف: تعريف Cohesion وأدوات الربط | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 2 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l10_c3',
    num: '[3]',
    en: 'Pronouns such as he, it, and they can refer back to nouns in previous sentences, creating grammatical links and avoiding unnecessary repetition.',
    ar: 'يمكن للضمائر مثل he وit وthey أن تعود على أسماء ذُكرت في جمل سابقة، مما ينشئ روابط نحوية ويتجنب التكرار غير الضروري.',
    nhqra: 'پْرُونَاوْنْز سَاتْش آز هِي، إِت، آنْد ذِي كَان رِيفِير بَاك تُو نَاوْنْز إِن پْرِيڤْيُوس سِينْتِينسِيز، كْرِيِيتِينغ غْرَامَاتِيكَال لِينْكْس آنْد أَڤُويْدِينغ أَنِّيسِيسَرِي رِيپِيتِيشَن.',
    ipa: '/ˈproʊnaʊnz sʌtʃ æz hiː, ɪt, ænd ðeɪ kæn rɪˈfɜːr bæk tuː naʊnz ɪn ˈpriːviəs ˈsɛntənsɪz, kriˈeɪtɪŋ ɡrəˈmætɪkl lɪŋks ænd əˈvɔɪdɪŋ ʌnˈnɛsəsəri ˌrɛpəˈtɪʃn/',
    context: 'المعنى: الضمائر تحيل إلى أسماء سابقة لتحقيق الترابط. | الهدف: الإحالة الضميرية | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 2 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l10_c4',
    num: '[4]',
    en: 'Repetition of key words also connects the sentences of a paragraph because repeating central terms keeps the reader focused on the main subject.',
    ar: 'يساعد تكرار الكلمات المفتاحية أيضًا على ترابط جمل الفقرة لأن تكرار المصطلحات المحورية يُبقي القارئ مركزًا على الموضوع الرئيسي.',
    nhqra: 'رِيپِيتِيشَن أُوف كِي وُورْدز أُولْسُو كُونِيكْتس ذَا سِينْتِينسِيز أُوف إِ پـَارَاغْرَاف بِيكُوز رِيپِيتِينغ سِينْتْرَال تِيرْمْز كِيپْس ذَا رِيدَر فُوكَسْد أُن ذَا مِين سَابْجِيكْت.',
    ipa: '/ˌrɛpəˈtɪʃn əv kiː wɜːrdz ˈɔːlsoʊ kəˈnɛkts ðə ˈsɛntənsɪz əv ə ˈpærəɡrɑːf bɪˈkɒz rɪˈpiːtɪŋ ˈsɛntrəl tɜːrmz kiːps ðə ˈriːdər ˈfoʊkəst ɒn ðə meɪn ˈsʌbdʒɪkt/',
    context: 'المعنى: تكرار الكلمات المفتاحية يربط جمل الفقرة. | الهدف: التكرار المفتاحي | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 2 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l10_c5',
    num: '[5]',
    en: 'A paragraph without cohesion can confuse the reader and weaken its main idea when individual sentences appear disconnected without clear transitions or links.',
    ar: 'الفقرة التي تفتقر إلى الاتساق والترابط قد تُربك القارئ وتُضعف فكرتها الرئيسية عندما تبدو الجمل الفردية منفصلة دون انتقالات أو روابط واضحة.',
    nhqra: 'إِ پـَارَاغْرَاف وِيذَاوْت كُوهِيجَن كَان كُونْفْيُوز ذَا رِيدَر آنْد وِيكِن إِتْس مِين آيْدِيا وِين إِنْدِيڤِيدْجُوال سِينْتِينسِيز أَاپِير دِيسْكُونِيكْتِد وِيذَاوْت كْلِير تْرَانْزِيشَنْز أُور لِينْكْس.',
    ipa: '/ə ˈpærəɡrɑːf wɪˈðaʊt koʊˈhiːʒn kæn kənˈfjuːz ðə ˈriːdər ænd ˈwiːkən ɪts meɪn aɪˈdɪə wɛn ˌɪndɪˈvɪdʒuəl ˈsɛntənsɪz əˈpɪər ˌdɪskəˈnɛktɪd wɪˈðaʊt klɪər trænˈzɪʃnz ɔːr lɪŋks/',
    context: 'المعنى: غياب الترابط يربك القارئ ويضعف الفكرة. | الهدف: أهمية الاتساق في الكتابة | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 2 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l10_c6',
    num: '[6]',
    en: 'Good writers plan their paragraphs so that each sentence follows naturally from the previous point with logical flow and clear linking expressions.',
    ar: 'يخطط الكتّاب الجيدون فقراتهم بحيث تتدفق كل جملة بشكل طبيعي بعد النقطة السابقة بتسلسل منطقي وتعبير ربط واضح.',
    nhqra: 'غُود رَايْتَرْز پْلَان ذِير پـَارَاغْرَافْس سُو ذَات إِيتْش سِينْتِينس فُولُوز نَاتْشُورَالِي فْرُوم ذَا پْرِيڤْيُوس پُويْنْت وِيذ لُوجِيكَال فْلُو آنْد كْلِير لِينْكِينغ إِكْسْپْرِيشَنْز.',
    ipa: '/ɡʊd ˈraɪtərz plæn ðɛər ˈpærəɡrɑːfs soʊ ðæt iːtʃ ˈsɛntəns ˈfɒloʊz ˈnætʃrəli frəm ðə ˈpriːviəs pɔɪnt wɪð ˈlɒdʒɪkl floʊ ænd klɪər ˈlɪŋkɪŋ ɪkˈsprɛʃnz/',
    context: 'المعنى: التخطيط الجيد يجعل الجمل تتوالى طبيعياً. | الهدف: التدفق المنطقي للجمل | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 2 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l10_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and underline the linking words; then say what each one expresses.',
    en: 'Many students enjoy online exercises because they can repeat them many times. However, too much screen time makes their eyes tired. Therefore, teachers advise short study sessions with regular breaks. For example, after thirty minutes of work, we can stand up, drink some water, and look out of the window before we continue with the next exercise.',
    ar: 'يستمتع العديد من الطلبة بالتمارين عبر الإنترنت لأنهم يستطيعون تكرارها عدة مرات. ومع ذلك (However)، فإن قضاء وقت طويل أمام الشاشة يجهد أعينهم. ولهذا السبب (Therefore)، ينصح الأساتذة بجلسات دراسية قصيرة تتخللها فترات راحة منتظمة. على سبيل المثال (For example)، بعد ثلاثين دقيقة من العمل، يمكننا الوقوف، وشرب بعض الماء، والنظر من النافذة قبل مواصلة التمرين التالي.',
    nhqra: 'مَانِي سْتْيُودَنْتس إِنْجُوي أُونْلَايْن إِكْسِرْسَايْزِيز بِيكُوز ذِي كَان رِيپِيت ذِيم مَانِي تَايْمْز...',
    ipa: '/ˈmɛni ˈstjuːdənts ɪnˈdʒɔɪ ˈɒnˌlaɪn ˈɛksərsaɪzɪz bɪˈkɒz ðeɪ kæn rɪˈpiːt ðɛm ˈmɛni taɪmz.../',
    paragraph: 'Many students enjoy online exercises because they can repeat them many times. However, too much screen time makes their eyes tired. Therefore, teachers advise short study sessions with regular breaks. For example, after thirty minutes of work, we can stand up, drink some water, and look out of the window before we continue with the next exercise.',
    context: 'الجملة التمهيدية: Read the paragraph and underline the linking words; then say what each one expresses. • (60 كلمة) | الهدف: فقرة تحديد أدوات الربط وتفسير دلالاتها | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 2 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l10_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and find what the pronoun they refers to; then find the repeated key word.',
    en: 'Regular reading builds vocabulary, and it also improves our concentration. Students who read every day discover new ideas, and they usually write better paragraphs in their examinations. Reading is like exercise for the mind: the more we practise it, the stronger our language becomes in every skill. For this reason, our teacher asks us to read one short article every week and discuss its main ideas with our study group.',
    ar: 'تبني القراءة المنتظمة المفردات اللغوية، كما أنها تحسن تركيزنا. فالطلبة الذين يقرؤون كل يوم يكتشفون أفكارًا جديدة، وهم يكتبون عادةً فقرات أفضل في امتحاناتهم. إن القراءة بمثابة تمرين للعقل: فكلما مارسناها، أصبحت لغتنا أقوى في كل مهارة. ولهذا السبب، يطلب منا أستاذنا قراءة مقال قصير كل أسبوع ومناقشة أفكاره الرئيسية مع مجموعة دراستنا.',
    nhqra: 'رِيغْيُولَار رِيدِينغ بِيْلْدز ڤُوكَابْيُولَرِي، آنْد إِت أُولْسُو إِمْپْرُوڤز أُور كُونْسِنْتْرِيشَن...',
    ipa: '/ˈrɛɡjələr ˈriːdɪŋ bɪldz vəˈkæbjəleri, ænd ɪt ˈɔːlsoʊ ɪmˈpruːvz ˈaʊər ˌkɒnsnˈtreɪʃn.../',
    paragraph: 'Regular reading builds vocabulary, and it also improves our concentration. Students who read every day discover new ideas, and they usually write better paragraphs in their examinations. Reading is like exercise for the mind: the more we practise it, the stronger our language becomes in every skill. For this reason, our teacher asks us to read one short article every week and discuss its main ideas with our study group.',
    context: 'الجملة التمهيدية: Read the paragraph and find what the pronoun they refers to... • (71 كلمة) | الهدف: فقرة كشف الإحالة الضميرية والكلمة المفتاحية المكررة | يخدم: Reading',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 2 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson10: Lesson = {
  id: 'l1s2_w4_l10',
  name: 'الدرس 10 (الأسبوع 4 / الحصة 2): Reading — Coherence and Cohesion | الاتساق والانسجام',
  category: 'English Licence • L1 • S2',
  icon: '🧩',
  description: 'التماسك المنطقي للأفكار (Coherence) وترابط الجمل اللغوي (Cohesion)، وأدوات الربط (however, therefore, for example)، والإحالة الضميرية والتكرار الدلالي.',
  academicModule: 'Reading and Text Analysis',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'الفرق بين Coherence (ترتيب الأفكار المنطقي) و Cohesion (الروابط اللفظية والإحالات الضميرية)، ودلالات أدوات الربط (التباين، النتيجة، المثال).',
  practiceTip: 'استمع للقراءة النموذجية مع التركيز على أدوات الربط، ثم حدد مرجع الضمير والكلمة المفتاحية المكررة في الفقرة الثانية.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson10Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 11 (الأسبوع 4 / الحصة 3): Civilisation — The United States: Overview + Discovery of America
 * المرجع المعتمد: Civilisations of the Target Language (S2) — The United States; Discovery of America
 * =========================================================================
 */
const lesson11Cards: CardItem[] = [
  {
    id: 'l1s2_w4_l11_c1',
    num: '[1]',
    en: 'The United States of America is a large country in North America stretching across vast plains, mountains, and coasts between two great oceans.',
    ar: 'الولايات المتحدة الأمريكية دولة كبيرة في أمريكا الشمالية تمتد عبر سهول شاسعة وجبال وسواحل بين محيطين عظيمين.',
    nhqra: 'ذَا يُونَايْتِد سْتِيتس أُوف أَمِيرِيكَا إِز إِ لَارْدج كَانْتْرِي إِن نُورْث أَمِيرِيكَا سْتْرِيتْشِينغ أَكْرُوس ڤَاسْت پْلِينْز، مَاوْنْتِينْز، آنْد كُوسْتس بِيْتْوِين تُو غْرِيت أُوشَنْز.',
    ipa: '/ðə juˈnaɪtɪd steɪts əv əˈmɛrɪkə ɪz ə lɑːrdʒ ˈkʌntri ɪn nɔːrθ əˈmɛrɪkə ˈstrɛtʃɪŋ əˈkrɒs vɑːst pleɪnz, ˈmaʊntnz, ænd koʊsts bɪˈtwiːn tuː ɡreɪt ˈoʊʃnz/',
    context: 'المعنى: الولايات المتحدة دولة كبيرة في أمريكا الشمالية. | الهدف: موقع الولايات المتحدة الجغرافي | يخدم: Civilisation',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 3 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l11_c2',
    num: '[2]',
    en: 'Washington, DC is the capital of the United States of America, while New York is famous as its largest city and cultural centre.',
    ar: 'واشنطن العاصمة هي عاصمة الولايات المتحدة الأمريكية، بينما تشتهر نيويورك بوصفها أكبر مدنها ومركزها الثقافي.',
    nhqra: 'وُوشِينغْتُون، دِي سِي إِز ذَا كَاپِيتَال أُوف ذَا يُونَايْتِد سْتِيتس أُوف أَمِيرِيكَا، وَايْل نْيُو يُورْك إِز فِيمُوس آز إِتْس لَارْجِيسْت سِيتِي آنْد كَالْتْشُورَال سِينْتَر.',
    ipa: '/ˈwɒʃɪŋtən, diː siː ɪz ðə ˈkæpɪtl əv ðə juˈnaɪtɪd steɪts əv əˈmɛrɪkə, waɪl njuː jɔːrk ɪz ˈfeɪməs æz ɪts ˈlɑːrdʒɪst ˈsɪti ænd ˈkʌltʃrəl ˈsɛntər/',
    context: 'المعنى: واشنطن هي عاصمة الولايات المتحدة. | الهدف: عاصمة الولايات المتحدة | يخدم: Civilisation',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 3 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l11_c3',
    num: '[3]',
    en: 'Christopher Columbus crossed the Atlantic Ocean in the year fourteen ninety-two, sailing westward with three small ships until he reached the Caribbean islands.',
    ar: 'عبر كريستوفر كولومبوس المحيط الأطلسي في عام ألف وأربعمائة واثنين وتسعين، مبحرًا غربًا بثلاث سفن صغيرة حتى وصل إلى جزر الكاريبي.',
    nhqra: 'كْرِيسْتُوفَر كُولُومْبُوس كْرُوسْد ذِي أَتْلَانْتِيك أُوشَن إِن ذَا يِير فُورْتِين نَايْنْتِي-تُو، سِيلِينغ وِيسْتْوَارْد وِيذ ثْرِي سْمُول شِيپْس أَنْتِيل هِي رِيتْشْد ذَا كَارِيبِيَان آيْلَانْدز.',
    ipa: '/ˈkrɪstəfər kəˈlʌmbəs krɒst ðiː ətˈlæntɪk ˈoʊʃn ɪn ðə jɪər ˌfɔːrˈtiːn ˌnaɪnti ˈtuː, ˈseɪlɪŋ ˈwɛstwərd wɪð θriː smɔːl ʃɪps ənˈtɪl hiː riːtʃt ðə ˌkærɪˈbiːən ˈaɪləndz/',
    context: 'المعنى: كولومبوس عبر الأطلسي في 1492. | الهدف: رحلة كولومبوس وسنتها | يخدم: Civilisation',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 3 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l11_c4',
    num: '[4]',
    en: 'His voyage increased contact between Europe and the Americas, starting a new historical period studied carefully by historians from multiple perspectives today.',
    ar: 'زادت رحلته البحرية من وتيرة الاتصال بين أوروبا والقارتين الأمريكيتين، فبدأت حقبة تاريخية جديدة يدرسها المؤرخون اليوم بعناية من وجهات نظر متعددة.',
    nhqra: 'هِيز ڤُويِيدْج إِنْكْرِيسْد كُونْتَاكْت بِيْتْوِين يُورُوپ آنْد ذِي أَمِيرِيكَاز، سْتَارْتِينغ إِ نْيُو هِيْسْتُورِيكَال پِيرِيُود سْتَادِيد كِيرْفُولِي بَاي هِيْسْتُورِيَانْز فْرُوم مَالْتِيپِل پِيرْسْپِيكْتِيڤْز تُودِي.',
    ipa: '/hɪz ˈvɔɪɪdʒ ɪnˈkriːst ˈkɒntækt bɪˈtwiːn ˈjʊərəp ænd ðiː əˈmɛrɪkəz, ˈstɑːrtɪŋ ə njuː hɪˈstɒrɪkl ˈpɪəriəd ˈstʌdid ˈkɛərfəli baɪ hɪˈstɔːriənz frəm ˈmʌltɪpl pərˈspɛktɪvz təˈdeɪ/',
    context: 'المعنى: رحلته زادت الاتصال بين أوروبا والأمريكتين. | الهدف: الأثر التاريخي لرحلة كولومبوس | يخدم: Civilisation',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 3 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l11_c5',
    num: '[5]',
    en: 'The United States includes many different regions, landscapes, and communities across fifty states, bringing together diverse cultures, cities, deserts, and coastal areas.',
    ar: 'تضم الولايات المتحدة العديد من الأقاليم والتضاريس والمجتمعات عبر خمسين ولاية، جامعةً بين ثقافات ومدن وصحارٍ ومناطق ساحلية متنوعة.',
    nhqra: 'ذَا يُونَايْتِد سْتِيتس إِنْكْلُودز مَانِي دِيفِرِينْت رِيجَنْز، لَانْدْسْكِيپْس، آنْد كُومْيُونِيتِيز أَكْرُوس فِيفْتِي سْتِيتس، بْرِينْغِينغ تُوغِيذَر دَايْڤِيرْس كَالْتْشَرْز، سِيتِيز، دِيزَرْتس، آنْد كُوسْتَال إِيرِياز.',
    ipa: '/ðə juˈnaɪtɪd steɪts ɪnˈkluːdz ˈmɛni ˈdɪfrənt ˈriːdʒənz, ˈlændskeɪps, ænd kəˈmjuːnətiz əˈkrɒs ˈfɪfti steɪts, ˈbrɪŋɪŋ təˈɡɛðər daɪˈvɜːrs ˈkʌltʃərz, ˈsɪtiz, ˈdɛzərts, ænd ˈkoʊstl ˈeəriəz/',
    context: 'المعنى: أمريكا تضم أقاليم وتضاريس ومجتمعات متنوعة. | الهدف: التنوع الجغرافي والمجتمعي | يخدم: Civilisation',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 3 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l11_c6',
    num: '[6]',
    en: 'The history of the United States includes exploration, settlement, conflict, and major social changes that shaped the modern nation and its diverse society.',
    ar: 'يشمل تاريخ الولايات المتحدة الاستكشاف والاستيطان والصراع والتغيرات الاجتماعية الكبرى التي شكّلت الأمة الحديثة ومجتمعها المتنوع.',
    nhqra: 'ذَا هِيْسْتُورِي أُوف ذَا يُونَايْتِد سْتِيتس إِنْكْلُودز إِكْسْپْلُورِيشَن، سِيتِلْمِينْت، كُونْفْلِيكْت، آنْد مِيجَر سُوشَال تْشِينْجِيز ذَات شِيپْد ذَا مُودِرْن نِيشَن آنْد إِتْس دَايْڤِيرْس سُوسَايِتِي.',
    ipa: '/ðə ˈhɪstəri əv ðə juˈnaɪtɪd steɪts ɪnˈkluːdz ˌɛkspləˈreɪʃn, ˈsɛtlmənt, ˈkɒnflɪkt, ænd ˈmeɪdʒər ˈsoʊʃl ˈtʃeɪndʒɪz ðæt ʃeɪpt ðə ˈmɒdərn ˈneɪʃn ænd ɪts daɪˈvɜːrs səˈsaɪəti/',
    context: 'المعنى: تاريخ أمريكا يشمل الاستكشاف والاستيطان والنزاع والتغير الاجتماعي. | الهدف: محاور التاريخ الأمريكي | يخدم: Civilisation',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 3 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l11_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and answer: Where is the USA, and what is its capital?',
    en: 'The United States of America covers a very large area in North America, with fifty states and more than three hundred million people. Washington, DC is its capital, and New York is its largest city, famous for its skyscrapers, its museums, and its cultural diversity. The country stretches from the Atlantic Ocean in the east to the Pacific Ocean in the west, crossing deserts, mountains, and enormous plains.',
    ar: 'تغطي الولايات المتحدة الأمريكية مساحة شاسعة في أمريكا الشمالية، وتتكون من خمسين ولاية ويقطنها أكثر من ثلاثمائة مليون نسمة. واشنطن العاصمة هي عاصمتها، ومدينة نيويورك هي كبرى مدنها، المشهورة بناطحات سحابها ومتاحفها وتنوعها الثقافي. وتمتد البلاد من المحيط الأطلسي شرقاً إلى المحيط الهادئ غرباً، قاطعة الصحاري والجبال والسهول الهائلة.',
    nhqra: 'ذَا يُونَايْتِد سْتِيتس أُوف أَمِيرِيكَا كَاڤَرْز إِ ڤِيرِي لَارْدج إِيرِيَا إِن نُورْث أَمِيرِيكَا...',
    ipa: '/ðə juˈnaɪtɪd steɪts əv əˈmɛrɪkə ˈkʌvərz ə ˈvɛri lɑːrdʒ ˈeəriə ɪn nɔːrθ əˈmɛrɪkə.../',
    paragraph: 'The United States of America covers a very large area in North America, with fifty states and more than three hundred million people. Washington, DC is its capital, and New York is its largest city, famous for its skyscrapers, its museums, and its cultural diversity. The country stretches from the Atlantic Ocean in the east to the Pacific Ocean in the west, crossing deserts, mountains, and enormous plains.',
    context: 'الجملة التمهيدية: Read the paragraph and answer: Where is the USA, and what is its capital? • (70 كلمة) | الهدف: فقرة الاستيعاب الجغرافي للولايات المتحدة | يخدم: Civilisation',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 3 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w4_l11_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and answer: Who crossed the ocean, when, and what happened after his voyage?',
    en: 'In fourteen ninety-two, Christopher Columbus left Europe with three small ships and crossed the dangerous Atlantic Ocean. He reached the Caribbean islands, and his voyage began a new period of sustained contact between Europe and the Americas. Today, historians study the journey and its consequences for both Europeans and Indigenous peoples, comparing different views of this important historical period.',
    ar: 'في عام ألف وأربعمائة واثنين وتسعين، غادر كريستوفر كولومبوس أوروبا بثلاث سفن صغيرة وعبر المحيط الأطلسي المحفوف بالمخاطر. وصل إلى جزر البحر الكاريبي، وبدأت رحلته حقبة جديدة من الاتصال المستمر بين أوروبا والأمريكتين. واليوم، يدرس المؤرخون هذه الرحلة وعواقبها على كل من الأوروبيين والشعوب الأصلية، مقارنين بين وجهات النظر المختلفة حول هذه الفترة التاريخية المهمة.',
    nhqra: 'إِن فُورْتِين نَايْنْتِي-تُو، كْرِيسْتُوفَر كُولُومْبُوس لِيفْت يُورُوپ وِيذ ثْرِي سْمُول شِيپْس...',
    ipa: '/ɪn ˌfɔːrˈtiːn ˌnaɪnti ˈtuː, ˈkrɪstəfər kəˈlʌmbəs lɛft ˈjʊərəp wɪð θriː smɔːl ʃɪps.../',
    paragraph: 'In fourteen ninety-two, Christopher Columbus left Europe with three small ships and crossed the dangerous Atlantic Ocean. He reached the Caribbean islands, and his voyage began a new period of sustained contact between Europe and the Americas. Today, historians study the journey and its consequences for both Europeans and Indigenous peoples, comparing different views of this important historical period.',
    context: 'الجملة التمهيدية: Read the paragraph and answer: Who crossed the ocean, when, and what happened after his voyage? • (63 كلمة) | الهدف: فقرة الاستيعاب التاريخي لرحلة كولومبوس عام 1492 | يخدم: Civilisation',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 4 • الحصة 3 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson11: Lesson = {
  id: 'l1s2_w4_l11',
  name: 'الدرس 11 (الأسبوع 4 / الحصة 3): Civilisation — The United States: Overview + Discovery of America',
  category: 'English Licence • L1 • S2',
  icon: '🗺️',
  description: 'مدخل لحضارة الولايات المتحدة الأمريكية: الموقع الجغرافي، العاصمة واشنطن، والرحلة التاريخية لكريستوفر كولومبوس عام 1492 وتأثيرها على الاتصال بين أوروبا والأمريكتين.',
  academicModule: 'Civilisations of the Target Language',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'قراءة وفهم النصوص التاريخية والحضارية، النطق السليم لأسماء الأماكن الجغرافية والشخصيات التاريخية، والأرقام والتواريخ (fourteen ninety-two).',
  practiceTip: 'انطق أسماء الأماكن (Washington, DC / Atlantic Ocean / Caribbean) بنبر واضح، وأجب عن أسئلة الفهم الجغرافي والتاريخي.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson11Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 12 (الأسبوع 5 / الحصة 1): Listening — Summarizing and Paraphrasing
 * المرجع المعتمد: CEO (S2) — Listening: summarizing and paraphrasing
 * =========================================================================
 */
const lesson12Cards: CardItem[] = [
  {
    id: 'l1s2_w5_l12_c1',
    num: '[1]',
    en: 'A summary gives the main ideas of a text in fewer words, helping students capture the essential meaning after reading or listening carefully.',
    ar: 'الملخص يعطي الأفكار الرئيسية لنص في كلمات أقل، مما يساعد الطلبة على التقاط المعنى الأساسي بعد القراءة أو الاستماع بعناية.',
    nhqra: 'إِ سَامَرِي غِيڤْز ذَا مِين آيْدِياز أُوف إِ تِيكْسْت إِن فْيُوَر وُورْدز، هِيلْپِينغ سْتْيُودَنْتس كَاپْتْشَر ذِي إِيسِينْشَال مِينِينغ آفْتَر رِيدِينغ أُور لِيسِنِينغ كِيرْفُولِي.',
    ipa: '/ə ˈsʌməri ɡɪvz ðə meɪn aɪˈdɪəz əv ə tɛkst ɪn ˈfjuːər wɜːrdz, ˈhɛlpɪŋ ˈstjuːdənts ˈkæptʃər ðiː ɪˈsɛnʃl ˈmiːnɪŋ ˈɑːftər ˈriːdɪŋ ɔːr ˈlɪsnɪŋ ˈkɛərfəli/',
    context: 'المعنى: الملخص يعطي الأفكار الرئيسية لنص في كلمات أقل. | الهدف: تعريف الملخص | يخدم: Listening / CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 1 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l12_c2',
    num: '[2]',
    en: 'To paraphrase means to express the same idea with different words and fresh sentence structures without changing the original meaning of the passage.',
    ar: 'إعادة الصياغة تعني التعبير عن الفكرة نفسها بكلمات مختلفة وتراكيب جمل جديدة دون تغيير المعنى الأصلي للنص.',
    nhqra: 'تُو پـَارَافْرِيز مِينْز تُو إِكْسْپْرِيس ذَا سِيم آيْدِيا وِيذ دِيفِرِينْت وُورْدز آنْد فْرِيش سِينْتِينس سْتْرَاكْتْشَرْز وِيذَاوْت تْشِينْجِينغ ذِي أُورِيجِينَال مِينِينغ أُوف ذَا پَاسِيدْج.',
    ipa: '/tuː ˈpærəfreɪz miːnz tuː ɪkˈsprɛs ðə seɪm aɪˈdɪə wɪð ˈdɪfrənt wɜːrdz ænd frɛʃ ˈsɛntəns ˈstrʌktʃərz wɪˈðaʊt ˈtʃeɪndʒɪŋ ðiː əˈrɪdʒənl ˈmiːnɪŋ əv ðə ˈpæsɪdʒ/',
    context: 'المعنى: إعادة الصياغة تعني التعبير عن الفكرة نفسها بكلمات مختلفة. | الهدف: تعريف Paraphrase | يخدم: Listening / CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 1 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l12_c3',
    num: '[3]',
    en: 'A good summary keeps the main idea and removes small details so that the listener or reader focuses only on the core message.',
    ar: 'الملخص الجيد يحفظ الفكرة الرئيسية ويحذف التفاصيل الصغيرة حتى يركز المستمع أو القارئ فقط على الرسالة الجوهرية.',
    nhqra: 'إِ غُود سَامَرِي كِيپْس ذَا مِين آيْدِيا آنْد رِيمُوڤْز سْمُول دِيتِيلْز سُو ذَات ذَا لِيسِنَر أُور رِيدَر فُوكَسِيز أُونْلِي أُن ذَا كُور مِيسِيدْج.',
    ipa: '/ə ɡʊd ˈsʌməri kiːps ðə meɪn aɪˈdɪə ænd rɪˈmuːvz smɔːl ˈdiːteɪlz soʊ ðæt ðə ˈlɪsnər ɔːr ˈriːdər ˈfoʊkəsɪz ˈoʊnli ɒn ðə kɔːr ˈmɛsɪdʒ/',
    context: 'المعنى: الملخص الجيد يحفظ الفكرة الرئيسية ويحذف التفاصيل. | الهدف: قاعدة التلخيص | يخدم: Listening / CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 1 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l12_c4',
    num: '[4]',
    en: 'A good summary of a long article may be only one clear sentence that states the central point accurately in brief, simple language.',
    ar: 'ملخص المقال الطويل الجيد قد يكون جملة واحدة واضحة فقط تعرض النقطة المركزية بدقة وبأسلوب موجز وبسيط.',
    nhqra: 'إِ غُود سَامَرِي أُوف إِ لُونغ أَرْتِيكِل مِي بِي أُونْلِي وَان كْلِير سِينْتِينس ذَات سْتِيتس ذَا سِينْتْرَال پُويْنْت آكْيُورِيتْلِي إِن بْرِيف، سِيمْپِل لَانْغْوِيدْج.',
    ipa: '/ə ɡʊd ˈsʌməri əv ə lɒŋ ˈɑːrtɪkl meɪ biː ˈoʊnli wʌn klɪər ˈsɛntəns ðæt steɪts ðə ˈsɛntrəl pɔɪnt ˈækjərətli ɪn briːf, ˈsɪmpl ˈlæŋɡwɪdʒ/',
    context: 'المعنى: ملخص المقال الطويل الجيد قد يكون جملة واحدة واضحة فقط. | الهدف: طول الملخص | يخدم: Listening / CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 1 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l12_c5',
    num: '[5]',
    en: 'Paraphrasing helps us avoid copying sentences directly from books and articles, allowing university students to present source ideas honestly in their own words.',
    ar: 'إعادة الصياغة تساعدنا على تجنب نسخ الجمل حرفيًا من الكتب والمقالات، مما يتيح لطلبة الجامعة عرض أفكار المصادر بأمانة وبكلماتهم الخاصة.',
    nhqra: 'پـَارَافْرِيزِينغ هِيلْپْس آس أَڤُويْد كُوپِيِينغ سِينْتِينسِيز دَايْرِكْتْلِي فْرُوم بُوكْس آنْد أَرْتِيكِلْز، أَلَاوِينغ يُونِيڤِيرْسِيتِي سْتْيُودَنْتس تُو پْرِيزِينْت سُورْس آيْدِياز أُونِيسْتْلِي إِن ذِير أُون وُورْدز.',
    ipa: '/ˈpærəfreɪzɪŋ hɛlps ʌs əˈvɔɪd ˈkɒpiɪŋ ˈsɛntənsɪz dəˈrɛktli frəm bʊks ænd ˈɑːrtɪklz, əˈlaʊɪŋ ˌjuːnɪˈvɜːrsəti ˈstjuːdənts tuː prɪˈzɛnt sɔːrs aɪˈdɪəz ˈɒnɪstli ɪn ðɛər oʊn wɜːrdz/',
    context: 'المعنى: إعادة الصياغة تجنبنا النسخ الحرفي. | الهدف: الوظيفة الأكاديمية لإعادة الصياغة | يخدم: Academic Skills / Writing',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 1 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l12_c6',
    num: '[6]',
    en: 'Can you summarize this story in one sentence, please, focusing strictly on the main event and leaving out all minor supporting details?',
    ar: 'هل تستطيع تلخيص هذه القصة في جملة واحدة من فضلك، مع التركيز حصرًا على الحدث الرئيسي وإسقاط جميع التفاصيل الفرعية الداعمة؟',
    nhqra: 'كَان يُو سَامَرَايْز ذِيس سْتُورِي إِن وَان سِينْتِينس، پْلِيز، فُوكَسِينغ سْتْرِيكْتْلِي أُن ذَا مِين إِيڤِينْت آنْد لِيڤِينغ آوْت أُول مَايْنَر سَاپُورْتِينغ دِيتِيلْز؟',
    ipa: '/kæn juː ˈsʌməraɪz ðɪs ˈstɔːri ɪn wʌn ˈsɛntəns, pliːz, ˈfoʊkəsɪŋ ˈstrɪktli ɒn ðə meɪn ɪˈvɛnt ænd ˈliːvɪŋ aʊt ɔːl ˈmaɪnər səˈpɔːrtɪŋ ˈdiːteɪlz/',
    context: 'المعنى: هل تستطيع تلخيص هذه القصة في جملة واحدة؟ | الهدف: جملة تواصلية | يخدم: Communication / CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 1 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l12_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and write a summary of it in one sentence.',
    en: 'The city council announced a new plan to reduce traffic in the centre. From next month, private cars will enter the central zone only three days a week, while buses and bicycles will have free access. The council says the plan will make the air cleaner and the streets safer for children. Many shop owners support the decision, but some drivers are asking for more time to adapt to the new rules.',
    ar: 'أعلن مجلس المدينة خطة جديدة لتقليل الازدحام في المركز. ابتداءً من الشهر المقبل، ستدخل السيارات الخاصة إلى المنطقة المركزية ثلاثة أيام فقط في الأسبوع، بينما تدخل الحافلات والدراجات مجانًا. ويقول المجلس إن الخطة ستجعل الهواء أنظف والشوارع أكثر أمانًا للأطفال. يدعم كثير من أصحاب المحلات القرار، لكن بعض السائقين يطلبون مزيدًا من الوقت للتكيف مع القواعد الجديدة.',
    nhqra: 'ذَا سِيتِي كَاوْنْسِيل أَنَاوْنْسْد إِ نْيُو پْلَان تُو رِيدْيُوس تْرَافِيك إِن ذَا سِينْتَر...',
    ipa: '/ðə ˈsɪti ˈkaʊnsl əˈnaʊnst ə njuː plæn tuː rɪˈdjuːs ˈtræfɪk ɪn ðə ˈsɛntər.../',
    paragraph: 'The city council announced a new plan to reduce traffic in the centre. From next month, private cars will enter the central zone only three days a week, while buses and bicycles will have free access. The council says the plan will make the air cleaner and the streets safer for children. Many shop owners support the decision, but some drivers are asking for more time to adapt to the new rules.',
    context: 'الجملة التمهيدية: Read the paragraph and write a summary of it in one sentence. • (72 كلمة) | الهدف: فقرة التلخيص في جملة واحدة | يخدم: Listening & Summary',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 1 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l12_c8',
    num: '[8]',
    introSentence: 'Read the paragraph, then paraphrase its second sentence in your own words without changing its meaning.',
    en: 'Our university library opens every day at eight in the morning and closes at seven in the evening. Students can borrow up to five books at the same time, and they must return them within two weeks. Late returns cost a small fine, but renewing a book online is free and easy. The librarian says these simple rules help every student find the books he needs at the right time.',
    ar: 'تفتح مكتبة جامعتنا كل يوم في الثامنة صباحًا وتغلق في السابعة مساءً. يستطيع الطلبة استعارة خمسة كتب في آن واحد، وعليهم إرجاعها خلال أسبوعين. والإرجاع المتأخر يكلّف غرامة صغيرة، لكن تجديد الكتاب إلكترونيًا مجاني وسهل. ويقول أمين المكتبة إن هذه القواعد البسيطة تساعد كل طالب على إيجاد الكتب التي يحتاجها في الوقت المناسب.',
    nhqra: 'أُور يُونِيڤِيرْسِيتِي لَايْبْرَرِي أُوڤِينْز إِيڤْرِي دِي آت إِيت إِن ذَا مُورْنِينغ...',
    ipa: '/ˈaʊər ˌjuːnɪˈvɜːrsəti ˈlaɪbrəri ˈoʊpənz ˈɛvri deɪ æt eɪt ɪn ðə ˈmɔːrnɪŋ.../',
    paragraph: 'Our university library opens every day at eight in the morning and closes at seven in the evening. Students can borrow up to five books at the same time, and they must return them within two weeks. Late returns cost a small fine, but renewing a book online is free and easy. The librarian says these simple rules help every student find the books he needs at the right time.',
    context: 'الجملة التمهيدية: Read the paragraph, then paraphrase its second sentence in your own words without changing its meaning. • (70 كلمة) | الهدف: فقرة إعادة الصياغة دون تغيير المعنى | يخدم: Paraphrasing / Reading',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 1 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson12: Lesson = {
  id: 'l1s2_w5_l12',
  name: 'الدرس 12 (الأسبوع 5 / الحصة 1): Listening — Summarizing and Paraphrasing',
  category: 'English Licence • L1 • S2',
  icon: '✍️',
  description: 'مهارات الاستماع والتلخيص وإعادة الصياغة (Summarizing and Paraphrasing): تلخيص النص في جملة واحدة جامعة وحذف التفاصيل الثانوية، وإعادة صياغة الأفكار بكلمات بديلة لتجنب الانتحال والنسخ الحرفي.',
  academicModule: 'Compréhension and Oral Expression (CEO)',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'قواعد التلخيص (حفظ الفكرة المحورية وإسقاط الحشو والتفاصيل)، وصيغ إعادة الصياغة (Paraphrase) بتغيير التراكيب والمرادفات.',
  practiceTip: 'استمع للنص كاملاً دون توقف، ثم لخص الفكرة العامة شفهياً في جملة واحدة دقيقة وموجزة.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson12Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 13 (الأسبوع 5 / الحصة 2): Writing — Descriptive Narration (السرد الوصفي)
 * المرجع المعتمد: CWE (S2) — Descriptive narration; sensory details; adverbs
 * =========================================================================
 */
const lesson13Cards: CardItem[] = [
  {
    id: 'l1s2_w5_l13_c1',
    num: '[1]',
    en: 'Descriptive narration combines a story with vivid descriptions of people and places so that readers imagine every scene clearly while following the events.',
    ar: 'السرد الوصفي يجمع القصة مع أوصاف حية للأشخاص والأماكن حتى يتخيل القراء كل مشهد بوضوح أثناء متابعة الأحداث.',
    nhqra: 'دِيسْكْرِيپْتِيڤ نَارِيشَن كُومْبَايْنْز إِ سْتُورِي وِيذ ڤِيڤِيد دِيسْكْرِيپْشَنْز أُوف پِيرْسَنْز آنْد پْلِيسِيز سُو ذَات رِيدَرْز إِيمَاجِن إِيڤْرِي سِين كْلِيرْلِي وَايْل فُولُوئِينغ ذِي إِيڤِينْتس.',
    ipa: '/dɪˈskrɪptɪv næˈreɪʃn kəmˈbaɪnz ə ˈstɔːri wɪð ˈvɪvɪd dɪˈskrɪpʃnz əv ˈpiːpl ænd ˈpleɪsɪz soʊ ðæt ˈriːdərz ɪˈmædʒɪn ˈɛvri siːn ˈklɪərli waɪl ˈfɒloʊɪŋ ðiː ɪˈvɛnts/',
    context: 'المعنى: السرد الوصفي يجمع القصة مع أوصاف حية. | الهدف: تعريف السرد الوصفي | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 2 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l13_c2',
    num: '[2]',
    en: 'We use sensory details to describe what people see, hear, smell, and feel, turning an ordinary past event into a rich and memorable scene.',
    ar: 'نستعمل التفاصيل الحسية لوصف ما يراه الناس ويسمعونه ويشمونه ويشعرون به، محولين حدثًا ماضيًا عاديًا إلى مشهد غني لا يُنسى.',
    nhqra: 'وِي يُوز سِينْسُورِي دِيتِيلْز تُو دِيسْكْرَايْب وُوت پِيرْسَنْز سِي، هِير، سْمِيل، آنْد فِيل، تِيرْنِينغ آن أُورْدِينَرِي پَاسْت إِيڤِينْت إِنْتُو إِ رِيتْش آنْد مِيمُورَابِل سِين.',
    ipa: '/wiː juːz ˈsɛnsəri ˈdiːteɪlz tuː dɪˈskraɪb wɒt ˈpiːpl siː, hɪər, smɛl, ænd fiːl, ˈtɜːrnɪŋ ən ˈɔːrdnri pɑːst ɪˈvɛnt ˈɪntuː ə rɪtʃ ænd ˈmɛmərəbl siːn/',
    context: 'المعنى: نستعمل التفاصيل الحسية لوصف الحواس الخمس. | الهدف: التفاصيل الحسية | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 2 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l13_c3',
    num: '[3]',
    en: 'In descriptive narration, the past simple carries the events forward while carefully chosen adjectives and sensory images bring the setting to life.',
    ar: 'في السرد الوصفي يحمل الماضي البسيط الأحداث إلى الأمام بينما تضفي الصفات المختارة بعناية والصور الحسية الحياة على المكان والموقف.',
    nhqra: 'إِن دِيسْكْرِيپْتِيڤ نَارِيشَن، ذَا پَاسْت سِيمْپِل كَارِيز ذِي إِيڤِينْتس فُورْوَارْد وَايْل كِيرْفُولِي تْشُوزِن آدْجِيكْتِيڤْز آنْد سِينْسُورِي إِيمِيجِيز بْرِينغ ذَا سِيتِينغ تُو لَايْف.',
    ipa: '/ɪn dɪˈskrɪptɪv næˈreɪʃn, ðə pɑːst ˈsɪmpl ˈkæriz ðiː ɪˈvɛnts ˈfɔːrwərd waɪl ˈkɛərfəli ˈtʃoʊzn ˈædʒɪktɪvz ænd ˈsɛnsəri ˈɪmɪdʒɪz brɪŋ ðə ˈsɛtɪŋ tuː laɪf/',
    context: 'المعنى: في السرد الوصفي يحمل الماضي البسيط الأحداث. | الهدف: زمن السرد | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 2 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l13_c4',
    num: '[4]',
    en: 'Adverbs like slowly, suddenly, and quietly make the action more alive by showing exactly how characters move and react during each moment.',
    ar: 'الأحوال مثل slowly وsuddenly وquietly تجعل الحدث أكثر حيوية من خلال بيان كيف تتحرك الشخصيات وتتفاعل بدقة في كل لحظة.',
    nhqra: 'أَدْڤِيرْبز لَايْك سْلُولِي، سَادِنْلِي، آنْد كْوَايَتْلِي مِيك ذِي آكْشَن مُور أَلَايڤ بَاي شُوئِينغ إِغْزَاكْتْلِي هَاو كَارَاكْتَرْز مُوڤ آنْد رِيآكْت دْيُورِينغ إِيتْش مُومِينْت.',
    ipa: '/ˈædvɜːrbz laɪk ˈsloʊli, ˈsʌdənli, ænd ˈkwaɪətli meɪk ðiː ˈækʃn mɔːr əˈlaɪv baɪ ˈʃoʊɪŋ ɪɡˈzæktli haʊ ˈkærəktərz muːv ænd riˈækt ˈdjʊərɪŋ iːtʃ ˈmoʊmənt/',
    context: 'المعنى: الأحوال تجعل الحدث حيويًا. | الهدف: أحوال السرد | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 2 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l13_c5',
    num: '[5]',
    en: 'Instead of writing it was beautiful, we write golden light covered the quiet street to show the scene directly rather than merely telling it.',
    ar: 'بدلًا من كتابة كانت جميلة، نكتب ضوء ذهبي غطى الشارع الهادئ لنُظهر المشهد للقارئ مباشرة بدلًا من الاكتفاء بالإخبار المجرد.',
    nhqra: 'إِنْسْتِيد أُوف رَايْتِينغ إِت وُوز بْيُوتِيفُول، وِي رَايْت غُولْدِن لَايْت كَاڤَرْد ذَا كْوَايَت سْتْرِيت تُو شُو ذَا سِين دَايْرِكْتْلِي رَاذَر ذَان مِيرْلِي تِيلِينغ إِت.',
    ipa: '/ɪnˈstɛd əv ˈraɪtɪŋ ɪt wɒz ˈbjuːtɪfl, wiː raɪt ˈɡoʊldən laɪt ˈkʌvərd ðə ˈkwaɪət striːt tuː ʃoʊ ðə siːn dəˈrɛktli ˈrɑːðər ðæn ˈmɪərli ˈtɛlɪŋ ɪt/',
    context: 'المعنى: أظهر ولا تخبر (Show, don\'t tell). | الهدف: أسلوب التصوير الحسي | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 2 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l13_c6',
    num: '[6]',
    en: 'We choose descriptive narration to make the reader feel inside the story through clear past actions, lively adverbs, and accurate sensory details.',
    ar: 'نختار السرد الوصفي لنجعل القارئ يشعر أنه داخل القصة عبر أفعال ماضية واضحة وأحوال حية وتفاصيل حسية دقيقة.',
    nhqra: 'وِي تْشُوز دِيسْكْرِيپْتِيڤ نَارِيشَن تُو مِيك ذَا رِيدَر فِيل إِنْسَايْد ذَا سْتُورِي ثْرُو كْلِير پَاسْت آكْشَنْز، لَايْڤْلِي أَدْڤِيرْبز، آنْد آكْيُورِيت سِينْسُورِي دِيتِيلْز.',
    ipa: '/wiː tʃuːz dɪˈskrɪptɪv næˈreɪʃn tuː meɪk ðə ˈriːdər fiːl ɪnˈsaɪd ðə ˈstɔːri θruː klɪər pɑːst ˈækʃnz, ˈlaɪvli ˈædvɜːrbz, ænd ˈækjərət ˈsɛnsəri ˈdiːteɪlz/',
    context: 'المعنى: نختار السرد الوصفي لينغمس القارئ في القصة. | الهدف: الغاية من السرد الوصفي | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 2 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l13_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and underline the sensory details related to sight, sound, and smell.',
    en: 'The old market woke up slowly under the grey morning sky. The rich smell of fresh coffee mixed with the loud sound of sellers calling their prices, and the narrow alleys were full of colours, voices, and movement. An old man sat at the corner, quietly repairing shoes while the city began its long day. I stopped for a moment to watch him work, and the warm light of the sunrise painted everything in soft gold.',
    ar: 'استيقظ السوق القديم ببطء تحت سماء الصباح الرمادية. امتزجت الرائحة الغنية للقهوة الطازجة بالصوت العالي للبائعين ينادون بأسعارهم، وكانت الأزقة الضيقة مليئة بالألوان والأصوات والحركة. جلس رجل عجوز عند الزاوية يرقع الأحذية بهدوء بينما بدأت المدينة يومها الطويل. توقفت لحظة أشاهده يعمل، وضوء الشروق الدافئ لوّن كل شيء بذهبي ناعم.',
    nhqra: 'ذِي أُولْد مَارْكِيت وُوك أَاپ سْلُولِي أَنْدَر ذَا غْرِي مُورْنِينغ سْكَاي...',
    ipa: '/ðiː oʊld ˈmɑːrkɪt woʊk ʌp ˈsloʊli ˈʌndər ðə ɡreɪ ˈmɔːrnɪŋ skaɪ.../',
    paragraph: 'The old market woke up slowly under the grey morning sky. The rich smell of fresh coffee mixed with the loud sound of sellers calling their prices, and the narrow alleys were full of colours, voices, and movement. An old man sat at the corner, quietly repairing shoes while the city began its long day. I stopped for a moment to watch him work, and the warm light of the sunrise painted everything in soft gold.',
    context: 'الجملة التمهيدية: Read the paragraph and underline the sensory details related to sight, sound, and smell. • (79 كلمة) | الهدف: فقرة استخراج التفاصيل الحسية في السرد | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 2 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l13_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and find the adverbs that make the action alive; say what each one describes.',
    en: 'We were walking through the forest when it suddenly started to rain. We ran quickly toward an old wooden hut, and the wind blew strongly through the tall trees. Inside, we waited calmly until the storm passed and the sun returned. Then we continued our walk slowly, listening to the drops falling from the leaves and enjoying the fresh smell of the wet earth.',
    ar: 'كنّا نمشي عبر الغابة عندما بدأ المطر فجأة. ركضنا بسرعة نحو كوخ خشبي قديم، وكانت الريح تهب بقوة عبر الأشجار العالية. وفي الداخل انتظرنا بهدوء حتى مرّت العاصفة وعادت الشمس. ثم واصلنا سيرنا ببطء، نستمع إلى قطرات الماء تسقط من الأوراق ونستمتع برائحة الأرض الرطبة المنعشة.',
    nhqra: 'وِي وِير وُو كِينغ ثْرُو ذَا فُورِيسْت وِين إِت سَادِنْلِي سْتَارْتِد تُو رِين...',
    ipa: '/wiː wɜːr ˈwɔːkɪŋ θruː ðə ˈfɒrɪst wɛn ɪt ˈsʌdənli ˈstɑːrtɪd tuː reɪn.../',
    paragraph: 'We were walking through the forest when it suddenly started to rain. We ran quickly toward an old wooden hut, and the wind blew strongly through the tall trees. Inside, we waited calmly until the storm passed and the sun returned. Then we continued our walk slowly, listening to the drops falling from the leaves and enjoying the fresh smell of the wet earth.',
    context: 'الجملة التمهيدية: Read the paragraph and find the adverbs that make the action alive; say what each one describes. • (70 كلمة) | الهدف: فقرة استخراج وتفسير أحوال السرد (suddenly, quickly, strongly, calmly, slowly) | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 2 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson13: Lesson = {
  id: 'l1s2_w5_l13',
  name: 'الدرس 13 (الأسبوع 5 / الحصة 2): Writing — Descriptive Narration (السرد الوصفي)',
  category: 'English Licence • L1 • S2',
  icon: '📜',
  description: 'السرد الوصفي (Descriptive Narration): المزج بين تدفق أحداث القصة بزمن الماضي البسيط مع التفاصيل الحسية (بصرية، سمعية، شمية) وأحوال الحركة والتتابع (slowly, suddenly, calmly). مبدأ Show, Don\'t Tell.',
  academicModule: 'Comprehension & Written Expression (CWE)',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'الماضي البسيط للأحداث المتتابعة، أدوار أحوال الكيفية (Adverbs of manner) في تصوير الحركة، وتوظيف النعوت والأوصاف الحسية.',
  practiceTip: 'اقرأ الفقرتين بتعبيرية مع إبراز الأحوال والأوصاف، واكتب 6 جمل تصف موقفاً بتفاصيل حسية دقيقة.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson13Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 14 (الأسبوع 5 / الحصة 3): Literary 1 — بيوولف (الإنجليزية القديمة) + تشوسر (الإنجليزية الوسطى)
 * المرجع المعتمد: Study of Literary Texts (S2) — Old English: Beowulf; Middle English: Chaucer
 * =========================================================================
 */
const lesson14Cards: CardItem[] = [
  {
    id: 'l1s2_w5_l14_c1',
    num: '[1]',
    en: 'Old English literature began more than one thousand years ago in Britain, producing early heroic poetry that reflects ancient northern traditions and values.',
    ar: 'بدأ الأدب الإنجليزي القديم قبل أكثر من ألف سنة في بريطانيا، فأنتج شعرًا بطوليًا مبكرًا يعكس التقاليد والقيم الشمالية القديمة.',
    nhqra: 'أُولْد إِنْغْلِيش لِيتِرَاتْشَر بِیغَان مُور ذَان وَان ثَاوْزَانْد يِيرْز أَغُو إِن بْرِيتِين، پْرُودْيُوسِينغ إِيرْلِي هِيرُوئِيك پُوئِيتْرِي ذَات رِيفْلِيكْتس إِينْشِنْت نُورْذَرْن تْرَادِيشَنْز آنْد ڤَالْيُوز.',
    ipa: '/oʊld ˈɪŋɡlɪʃ ˈlɪtrətʃər bɪˈɡæn mɔːr ðæn wʌn ˈθaʊznd jɪərz əˈɡoʊ ɪn ˈbrɪtn, prəˈdjuːsɪŋ ˈɜːrli hɪˈroʊɪk ˈpoʊətri ðæt rɪˈflɛkts ˈeɪnʃənt ˈnɔːrðərn trəˈdɪʃnz ænd ˈvæljuːz/',
    context: 'المعنى: بدأ الأدب الإنجليزي القديم قبل أكثر من ألف سنة في بريطانيا. | الهدف: الإنجليزية القديمة وتاريخها | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 3 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l14_c2',
    num: '[2]',
    en: 'Beowulf is the most famous Old English epic poem about a hero and a monster, telling how a brave warrior fights Grendel in battle.',
    ar: 'بيوولف أشهر ملحمة في الإنجليزية القديمة عن بطل ووحش، تحكي كيف يقاتل محارب شجاع الوحش غريندل في معركة.',
    nhqra: 'بِيووُولْف إِز ذَا مُوسْت فِيمُوس أُولْد إِنْغْلِيش إِيپِيك پُوئِيم أَبَاوْت إِ هِيرُو آنْد إِ مُونْسْتَر، تِيلِينغ هَاو إِ بْرِيڤ وُورِيَر فَايْتس غْرِينْدِل إِن بَاتِل.',
    ipa: '/ˈbeɪəwʊlf ɪz ðə moʊst ˈfeɪməs oʊld ˈɪŋɡlɪʃ ˈɛpɪk ˈpoʊəm əˈbaʊt ə ˈhɪəroʊ ænd ə ˈmɒnstər, ˈtɛlɪŋ haʊ ə breɪv ˈwɒriər faɪts ˈɡrɛndl ɪn ˈbætl/',
    context: 'المعنى: بيوولف أشهر ملحمة في الإنجليزية القديمة. | الهدف: ملحمة بيوولف | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 3 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l14_c3',
    num: '[3]',
    en: 'Old English sounds and looks very different from modern English today because English pronunciation, spelling, and vocabulary changed deeply over many centuries.',
    ar: 'الإنجليزية القديمة تبدو وتُسمع مختلفة جدًا عن الإنجليزية الحديثة لأن النطق والإملاء والمفردات في الإنجليزية تغيرت بعمق عبر قرون طويلة.',
    nhqra: 'أُولْد إِنْغْلِيش سَاوْنْدز آنْد لُوكْس ڤِيرِي دِيفِرِينْت فْرُوم مُودِرْن إِنْغْلِيش تُودِي بِيكُوز إِنْغْلِيش پْرُونَنْسِيِيشَن، سْپِيلِينغ، آنْد ڤُوكَابْيُولَرِي تْشِينْجْد دِيپْلِي أُوڤَر مَانِي سِينْتْشُرِيز.',
    ipa: '/oʊld ˈɪŋɡlɪʃ saʊndz ænd lʊks ˈvɛri ˈdɪfrənt frəm ˈmɒdərn ˈɪŋɡlɪʃ təˈdeɪ bɪˈkɒz ˈɪŋɡlɪʃ prəˌnʌnsiˈeɪʃn, ˈspɛlɪŋ, ænd vəˈkæbjəleri tʃeɪndʒd ˈdiːpli ˈoʊvər ˈmɛni ˈsɛntʃəriz/',
    context: 'المعنى: الإنجليزية القديمة مختلفة جداً عن الحديثة. | الهدف: التباين بين القديمة والحديثة | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 3 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l14_c4',
    num: '[4]',
    en: 'Middle English came later, after the Norman conquest of Britain, bringing major changes in vocabulary, spelling, and literary style across medieval England.',
    ar: 'جاءت الإنجليزية الوسطى لاحقًا بعد الغزو النورماندي لبريطانيا، جالبةً تغيرات كبرى في المفردات والإملاء والأسلوب الأدبي في إنجلترا الوسيطة.',
    nhqra: 'مِيدِل إِنْغْلِيش كِيم لِيتَر، آفْتَر ذَا نُورْمَان كُونْكْوِيسْت أُوف بْرِيتِين، بْرِينْغِينغ مِيجَر تْشِينْجِيز إِن ڤُوكَابْيُولَرِي، سْپِيلِينغ، آنْد لِيتِرَرِي سْتَايْل أَكْرُوس مِيدِيِيفَال إِنْغْلَانْد.',
    ipa: '/ˈmɪdl ˈɪŋɡlɪʃ keɪm ˈleɪtər, ˈɑːftər ðə ˈnɔːrmən ˈkɒŋkwɛst əv ˈbrɪtn, ˈbrɪŋɪŋ ˈmeɪdʒər ˈtʃeɪndʒɪz ɪn vəˈkæbjəleri, ˈspɛlɪŋ, ænd ˈlɪtrəri staɪl əˈkrɒs ˌmɛdiˈiːvl ˈɪŋɡlənd/',
    context: 'المعنى: جاءت الإنجليزية الوسطى بعد الغزو النورماندي. | الهدف: الإنجليزية الوسطى وسياقها التاريخي | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 3 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l14_c5',
    num: '[5]',
    en: 'Geoffrey Chaucer wrote The Canterbury Tales in Middle English, presenting pilgrims who tell lively stories about medieval society on their journey together.',
    ar: 'كتب جيفري تشوسر حكايات كنتربري بالإنجليزية الوسطى، عارضًا حجاجًا يروون قصصًا حية عن المجتمع الوسيطي خلال رحلتهم معًا.',
    nhqra: 'جِيفْرِي تْشُوسَر رُوت ذَا كَانْتِرْبِرِي تِيلْز إِن مِيدِل إِنْغْلِيش، پْرِيزِينْتِينغ پِيلْغْرِيمْز هُو تِيل لَايْڤْلِي سْتُورِيز أَبَاوْت مِيدِيِيفَال سُوسَايِتِي أُن ذِير جِيرْنِي تُوغِيذَر.',
    ipa: '/ˈdʒɛfri ˈtʃɔːsər roʊt ðə ˈkæntərbəri teɪlz ɪn ˈmɪdl ˈɪŋɡlɪʃ, prɪˈzɛntɪŋ ˈpɪlɡrɪmz huː tɛl ˈlaɪvli ˈstɔːriz əˈbaʊt ˌmɛdiˈiːvl səˈsaɪəti ɒn ðɛər ˈdʒɜːrni təˈɡɛðər/',
    context: 'المعنى: كتب تشوسر حكايات كنتربري بالإنجليزية الوسطى. | الهدف: تشوسر وعمله الشهير | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 3 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l14_c6',
    num: '[6]',
    en: 'Old English and Middle English differ in sound, spelling, and vocabulary, helping literature students trace how the English language evolved through history.',
    ar: 'تختلف الإنجليزية القديمة عن الوسطى في الصوت والإملاء والمفردات، مما يساعد طلبة الأدب على تتبع تطور اللغة الإنجليزية عبر التاريخ.',
    nhqra: 'أُولْد إِنْغْلِيش آنْد مِيدِل إِنْغْلِيش دِيفَر إِن سَاوْنْد، سْپِيلِينغ، آنْد ڤُوكَابْيُولَرِي، هِيلْپِينغ لِيتِرَاتْشَر سْتْيُودَنْتس تْرِيس هَاو ذِي إِنْغْلِيش لَانْغْوِيدْج إِيڤُولْڤْد ثْرُو هِيْسْتُورِي.',
    ipa: '/oʊld ˈɪŋɡlɪʃ ænd ˈmɪdl ˈɪŋɡlɪʃ ˈdɪfər ɪn saʊnd, ˈspɛlɪŋ, ænd vəˈkæbjəleri, ˈhɛlpɪŋ ˈlɪtrətʃər ˈstjuːdənts treɪs haʊ ðiː ˈɪŋɡlɪʃ ˈlæŋɡwɪdʒ ɪˈvɒlvd θruː ˈhɪstəri/',
    context: 'المعنى: تختلف القديمة عن الوسطى في الصوت والإملاء والمفردات. | الهدف: تباين المرحلتين الأدبيتين | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 3 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l14_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and answer: What is Beowulf, and who fights in it?',
    en: 'Beowulf is a very old English epic poem that tells the story of a brave hero from the north. The hero Beowulf travels across the sea to help a king whose hall is attacked by a monster called Grendel. After a hard fight, Beowulf defeats the monster and becomes a wise king for his own people.',
    ar: 'بيوولف ملحمة إنجليزية قديمة جدًا تحكي قصة بطل شجاع من الشمال. يعبر البطل بيوولف البحر لمساعدة ملك يهاجم قصره وحش يدعى غريندل. وبعد قتال عنيف، يهزم بيوولف الوحش ويصبح ملكًا حكيمًا لشعبه.',
    nhqra: 'بِيووُولْف إِز إِ ڤِيرِي أُولْد إِنْغْلِيش إِيپِيك پُوئِيم ذَات تِيلْز ذَا سْتُورِي أُوف إِ بْرِيڤ هِيرُو فْرُوم ذَا نُورْث...',
    ipa: '/ˈbeɪəwʊlf ɪz ə ˈvɛri oʊld ˈɪŋɡlɪʃ ˈɛpɪk ˈpoʊəm ðæt tɛlz ðə ˈstɔːri əv ə breɪv ˈhɪəroʊ frəm ðə nɔːrθ.../',
    paragraph: 'Beowulf is a very old English epic poem that tells the story of a brave hero from the north. The hero Beowulf travels across the sea to help a king whose hall is attacked by a monster called Grendel. After a hard fight, Beowulf defeats the monster and becomes a wise king for his own people.',
    context: 'الجملة التمهيدية: Read the paragraph and answer: What is Beowulf, and who fights in it? • (56 كلمة) | الهدف: فقرة الفهم الأدبي لملحمة بيوولف | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 3 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w5_l14_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and answer: Who was Chaucer, and what do his pilgrims do?',
    en: 'Geoffrey Chaucer was an important Middle English poet. In his famous work The Canterbury Tales, a group of pilgrims travel together to Canterbury, and each pilgrim tells a story on the road. These stories describe different people of medieval England: knights, monks, merchants, and farmers. Through their tales, Chaucer paints a lively picture of English society in the fourteenth century.',
    ar: 'كان جيفري تشوسر شاعرًا مهمًا في الإنجليزية الوسطى. في عمله الشهير حكايات كنتربري، تسافر مجموعة من الحجاج معًا إلى كنتربري، ويروي كل حاج قصة في الطريق. وتصف هذه القصص أشخاصًا مختلفين من إنجلترا الوسيطة: فرسانًا ورهبانًا وتجارًا وفلاحين. ومن خلال حكاياتهم، يرسم تشوسر صورة حية للمجتمع الإنجليزي في القرن الرابع عشر.',
    nhqra: 'جِيفْرِي تْشُوسَر وُوز آن إِيمْپُورْتَانْت مِيدِل إِنْغْلِيش پُوئِيت...',
    ipa: '/ˈdʒɛfri ˈtʃɔːsər wɒz ən ɪmˈpɔːrtnt ˈmɪdl ˈɪŋɡlɪʃ ˈpoʊɪt.../',
    paragraph: 'Geoffrey Chaucer was an important Middle English poet. In his famous work The Canterbury Tales, a group of pilgrims travel together to Canterbury, and each pilgrim tells a story on the road. These stories describe different people of medieval England: knights, monks, merchants, and farmers. Through their tales, Chaucer paints a lively picture of English society in the fourteenth century.',
    context: 'الجملة التمهيدية: Read the paragraph and answer: Who was Chaucer, and what do his pilgrims do? • (60 كلمة) | الهدف: فقرة الفهم الأدبي لتشوسر وحكايات كنتربري | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 5 • الحصة 3 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson14: Lesson = {
  id: 'l1s2_w5_l14',
  name: 'الدرس 14 (الأسبوع 5 / الحصة 3): Literary 1 — بيوولف (الإنجليزية القديمة) + تشوسر (الإنجليزية الوسطى)',
  category: 'English Licence • L1 • S2',
  icon: '🛡️',
  description: 'مدخل للأدب الإنجليزي الكلاسيكي (Study of Literary Texts): ملحمة بيوولف (Beowulf) في مرحلة الإنجليزية القديمة (Old English)، وجيفري تشوسر وحكايات كنتربري (The Canterbury Tales) في مرحلة الإنجليزية الوسطى (Middle English) وتصوير المجتمع في القرن الرابع عشر.',
  academicModule: 'Study of Literary Texts',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'السياق التاريخي للأدب الإنجليزي القديم والوسيط، والفروق الصوتية والإملائية والمفرداتية مقارنة بالإنجليزية المعاصرة.',
  practiceTip: 'انطق الأسماء الأدبية والتاريخية (Beowulf, Chaucer, Canterbury) بنبر سليم، وأجب عن أسئلة الفهم الأدبي الموجهة.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson14Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 15 (الأسبوع 6 / الحصة 1): Phonetics/CEO — الطبقة الصوتية Pitch والنبرة اللحنية Intonation
 * المرجع المعتمد: Phonetics (S2) — Pitch | CEO (S2) — Listening for intonation
 * =========================================================================
 */
const lesson15Cards: CardItem[] = [
  {
    id: 'l1s2_w6_l15_c1',
    num: '[1]',
    en: 'Intonation is the rise and fall of the voice when we speak, helping listeners recognize questions, complete statements, and speaker attitudes accurately.',
    ar: 'النبرة اللحنية هي صعود وهبوط الصوت أثناء الكلام، مما يساعد المستمعين على تمييز الأسئلة والجمل التامة ومواقف المتحدث بدقة.',
    nhqra: 'إِنْتُونِيشَن إِز ذَا رَايز آنْد فُول أُوف ذَا ڤُويْس وِين وِي سْپِيك، هِيلْپِينغ لِيسِنَرْز رِيكُوغْنَايْز كْوِيسْتْشَنْز، كُومْپْلِيت سْتِيتْمِينْتس، آنْد سْپِيكَر آتِيتْيُودز آكْيُورِيتْلِي.',
    ipa: '/ˌɪntəˈneɪʃn ɪz ðə raɪz ænd fɔːl əv ðə vɔɪs wɛn wiː spiːk, ˈhɛlpɪŋ ˈlɪsnərz ˈrɛkəɡnaɪz ˈkwɛstʃənz, kəmˈpliːt ˈsteɪtmənts, ænd ˈspiːkər ˈætɪtjuːdz ˈækjərətli/',
    context: 'المعنى: النبرة اللحنية هي صعود وهبوط الصوت أثناء الكلام. | الهدف: تعريف Intonation | يخدم: Phonetics & CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 1 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l15_c2',
    num: '[2]',
    en: 'Yes-no questions usually have rising intonation at the end, signaling clearly to the listener that a direct answer is expected right away.',
    ar: 'أسئلة نعم/لا ترتفع نبرتها اللحنية عادةً في النهاية، مما يشير بوضوح إلى المستمع بأن إجابة مباشرة متوقعة على الفور.',
    nhqra: 'يِيس-نُو كْوِيسْتْشَنْز يُوجُوالِي هَاڤ رَايْزِينغ إِنْتُونِيشَن آت ذِي إِنْد، سِيغْنَالِينغ كْلِيرْلِي تُو ذَا لِيسِنَر ذَات إِ دَايْرِيكْت آنْسَر إِز إِكْسْپِيكْتِد رَايْت أَوِي.',
    ipa: '/jɛs noʊ ˈkwɛstʃənz ˈjuːʒuəli hæv ˈraɪzɪŋ ˌɪntəˈneɪʃn æt ðiː ɛnd, ˈsɪɡnəlɪŋ ˈklɪərli tuː ðə ˈlɪsnər ðæt ə dəˈrɛkt ˈɑːnsər ɪz ɪkˈspɛktɪd raɪt əˈweɪ/',
    context: 'المعنى: أسئلة نعم/لا ترتفع نبرتها في النهاية (Rising). | الهدف: قاعدة الصعود اللحني | يخدم: Phonetics & CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 1 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l15_c3',
    num: '[3]',
    en: 'Statements and wh-questions usually have falling intonation at the end because the voice drops naturally once the speaker finishes expressing complete information.',
    ar: 'الجمل الخبرية وأسئلة wh تنهبط نبرتها اللحنية عادةً في النهاية لأن الصوت ينخفض طبيعيًا بمجرد أن ينتهي المتحدث من تقديم معلومة كاملة.',
    nhqra: 'سْتِيتْمِينْتس آنْد دَبِلْيُو-إِيتْش كْوِيسْتْشَنْز يُوجُوالِي هَاڤ فُولِينغ إِنْتُونِيشَن آت ذِي إِنْد بِيكُوز ذَا ڤُويْس دْرُوپْس نَاتْشُورَالِي وَانْس ذَا سْپِيكَر فِينِيشِيز إِكْسْپْرِيسِينغ كُومْپْلِيت إِنْفُورْمِيشَن.',
    ipa: '/ˈsteɪtmənts ænd ˌdʌbljuː eɪtʃ ˈkwɛstʃənz ˈjuːʒuəli hæv ˈfɔːlɪŋ ˌɪntəˈneɪʃn æt ðiː ɛnd bɪˈkɒz ðə vɔɪs drɒps ˈnætʃrəli wʌns ðə ˈspiːkər ˈfɪnɪʃɪz ɪkˈsprɛsɪŋ kəmˈpliːt ˌɪnfərˈmeɪʃn/',
    context: 'المعنى: الخبرية وأسئلة wh تنهبط لحنتها في النهاية (Falling). | الهدف: قاعدة الهبوط اللحني | يخدم: Phonetics & CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 1 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l15_c4',
    num: '[4]',
    en: 'Are you ready? usually rises, while Where are you going? usually falls, showing the contrast between simple binary questions and open information questions.',
    ar: 'سؤال Are you ready? يرتفع عادةً، بينما Where are you going? ينهبط عادةً، مبينًا التباين بين الأسئلة الثنائية البسيطة وأسئلة طلب المعلومات المفتوحة.',
    nhqra: 'آر يُو رِيدِي؟ يُوجُوالِي رَايْزِيز، وَايْل وِير آر يُو غُوئِينغ؟ يُوجُوالِي فُولْز، شُوئِينغ ذَا كُونْتْرَاسْت بِيْتْوِين سِيمْپِل بَايْنَرِي كْوِيسْتْشَنْز آنْد أُوپِن إِنْفُورْمِيشَن كْوِيسْتْشَنْز.',
    ipa: '/ɑːr juː ˈrɛdi? ˈjuːʒuəli ˈraɪzɪz, waɪl wɛər ɑːr juː ˈɡoʊɪŋ? ˈjuːʒuəli fɔːlz, ˈʃoʊɪŋ ðə ˈkɒntrɑːst bɪˈtwiːn ˈsɪmpl ˈbaɪnəri ˈkwɛstʃənz ænd ˈoʊpən ˌɪnfərˈmeɪʃn ˈkwɛstʃənz/',
    context: 'المعنى: تباين اللحن بين سؤال نعم/لا وسؤال wh. | الهدف: مقارنة عملية لأنماط اللحن | يخدم: Phonetics & CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 1 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l15_c5',
    num: '[5]',
    en: 'Correct intonation makes spoken English sound natural and clear, allowing university learners to communicate questions, replies, and feelings smoothly in everyday dialogue.',
    ar: 'اللحن الصحيح يجعل الإنجليزية المنطوقة طبيعية وواضحة، مما يتيح لطلبة الجامعة إيصال الأسئلة والردود والمشاعر بسلاسة في الحوار اليومي.',
    nhqra: 'كُورِيكْت إِنْتُونِيشَن مِيكْس سْپُوكِن إِنْغْلِيش سَاوْنْد نَاتْشُورَال آنْد كْلِير، أَلَاوِينغ يُونِيڤِيرْسِيتِي لِيرْنَرْز تُو كُومْيُونِيكِيت كْوِيسْتْشَنْز، رِيپْلَايْز، آنْد فِيلِينغْز سْمُوذْلِي إِن إِيڤْرِيدِي دَايَالُوغ.',
    ipa: '/kəˈrɛkt ˌɪntəˈneɪʃn meɪks ˈspoʊkən ˈɪŋɡlɪʃ saʊnd ˈnætʃrəl ænd klɪər, əˈlaʊɪŋ ˌjuːnɪˈvɜːrsəti ˈlɜːrnərz tuː kəˈmjuːnɪkeɪt ˈkwɛstʃənz, rɪˈplaɪz, ænd ˈfiːlɪŋz ˈsmuːðli ɪn ˈɛvrideɪ ˈdaɪəlɒɡ/',
    context: 'المعنى: اللحن الصحيح يجعل الحديث طبيعياً وواضحاً. | الهدف: الأثر التواصلي للنبرة اللحنية | يخدم: Phonetics & Speech',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 1 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l15_c6',
    num: '[6]',
    en: 'Different intonation can change the feeling of the same sentence, expressing surprise, politeness, warmth, or certainty depending on how pitch moves.',
    ar: 'لحن مختلف يمكن أن يغير شعور الجملة نفسها، معبرًا عن الدهشة أو التهذيب أو الدفء أو اليقين بحسب كيفية حركة الطبقة الصوتية.',
    nhqra: 'دِيفِرِينْت إِنْتُونِيشَن كَان تْشِينْج ذَا فِيلِينغ أُوف ذَا سِيم سِينْتِينس، إِكْسْپْرِيسِينغ سَرْپْرَايْز، پُولَايْتْنِيس، وُورْمْث، أُور سِيرْتِنْتِي دِيپِينْدِينغ أُن هَاو پِيتْش مُوڤْز.',
    ipa: '/ˈdɪfrənt ˌɪntəˈneɪʃn kæn tʃeɪndʒ ðə ˈfiːlɪŋ əv ðə seɪm ˈsɛntəns, ɪkˈsprɛsɪŋ sərˈpraɪz, pəˈlaɪtnəs, wɔːrmθ, ɔːr ˈsɜːrtnti dɪˈpɛndɪŋ ɒn haʊ pɪtʃ muːvz/',
    context: 'المعنى: تغيير اللحن يغير الدلالة والشعور. | الهدف: أثر اللحن على النبرة العاطفية والدلالية | يخدم: Phonetics & CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 1 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l15_c7',
    num: '[7]',
    introSentence: 'Read the questions and say: does the voice rise or fall at the end of each one?',
    en: 'Are you coming to the library this afternoon? What time does the library close? Do you like reading English stories? Where did you buy this interesting book? Is the cafeteria open now? Why are you studying English this year? Can you help me with this exercise? How many pages did you read? Have you finished your homework yet?',
    ar: 'هل ستأتي إلى المكتبة هذا بعد الظهر؟ في أي وقت تغلق المكتبة؟ هل تحب قراءة القصص الإنجليزية؟ من أين اشتريت هذا الكتاب الممتع؟ هل الكافيتيريا مفتوحة الآن؟ لماذا تدرس الإنجليزية هذه السنة؟ هل تستطيع مساعدتي في هذا التمرين؟ كم صفحة قرأت؟ هل أنهيت واجبك بعد؟',
    nhqra: 'آر يُو كَامِينغ تُو ذَا لَايْبْرَرِي ذِيس آفْتَرْنُون؟ وُوت تَايْم دَاز ذَا لَايْبْرَرِي كْلُوز؟...',
    ipa: '/ɑːr juː ˈkʌmɪŋ tuː ðə ˈlaɪbrəri ðɪs ˌɑːftərˈnuːn? wɒt taɪm dʌz ðə ˈlaɪbrəri kloʊz?.../',
    paragraph: 'Are you coming to the library this afternoon? What time does the library close? Do you like reading English stories? Where did you buy this interesting book? Is the cafeteria open now? Why are you studying English this year? Can you help me with this exercise? How many pages did you read? Have you finished your homework yet?',
    context: 'الجملة التمهيدية: Read the questions and say: does the voice rise or fall at the end of each one? • (57 كلمة) | الهدف: فقرة التمييز بين الأسئلة الصاعدة والهابطة | يخدم: Phonetics & CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 1 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l15_c8',
    num: '[8]',
    introSentence: 'Listen to the model, then read the dialogue and mark each ending: rising ↗ or falling ↘.',
    en: 'Fatima: Would you like some tea? ↗ Omar: Yes, please. What kind do you have? ↘ Fatima: Green tea or mint tea. Which one do you prefer? ↘ Omar: Mint tea, please. How much is it? ↘ Fatima: It is free for students. Do you want a biscuit too? ↗ Omar: Wonderful! I will tell my classmates about this place. ↘ Fatima: You are welcome. Enjoy your tea and good luck with your studies. ↘',
    ar: 'فاطمة: أتود بعض الشاي؟ ↗ عمر: نعم من فضلك. أي نوع لديك؟ ↘ فاطمة: شاي أخضر أو شاي بالنعناع. أي واحد تفضل؟ ↘ عمر: شاي بالنعناع من فضلك. كم ثمنه؟ ↘ فاطمة: مجاني للطلبة. أتود بسكويت أيضًا؟ ↗ عمر: رائع! سأخبر زملائي بهذا المكان. ↘ فاطمة: على الرحب والسعة. استمتع بشايك وحظًا موفقًا في دراستك. ↘',
    nhqra: 'فَاطِمَة: وُود يُو لَايْك سَام تِي؟ عُمَر: يِيس، پْلِيز. وُوت كَايْنْد دُو يُو هَاڤ؟...',
    ipa: '/ˈfætɪmə: wʊd juː laɪk sʌm tiː? ˈoʊmɑːr: jɛs, pliːz. wɒt kaɪnd duː juː hæv?.../',
    paragraph: 'Fatima: Would you like some tea? ↗ Omar: Yes, please. What kind do you have? ↘ Fatima: Green tea or mint tea. Which one do you prefer? ↘ Omar: Mint tea, please. How much is it? ↘ Fatima: It is free for students. Do you want a biscuit too? ↗ Omar: Wonderful! I will tell my classmates about this place. ↘ Fatima: You are welcome. Enjoy your tea and good luck with your studies. ↘',
    context: 'الجملة التمهيدية: Listen to the model, then read the dialogue and mark each ending: rising ↗ or falling ↘. • (68 كلمة) | الهدف: حوار تطبيقي على تمييز وتطبيق نبرات الصعود والهبوط في المحادثة | يخدم: Phonetics & Oral Expression',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 1 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson15: Lesson = {
  id: 'l1s2_w6_l15',
  name: 'الدرس 15 (الأسبوع 6 / الحصة 1): Phonetics/CEO — الطبقة الصوتية Pitch والنبرة اللحنية Intonation',
  category: 'English Licence • L1 • S2',
  icon: '📈',
  description: 'الطبقة الصوتية والنبرة اللحنية (Pitch & Intonation): التمييز بين النغمة الصاعدة (Rising ↗) في أسئلة Yes/No والنغمة الهابطة (Falling ↘) في الجمل الخبرية وأسئلة Wh، وأثر ذلك على الإيصال الطبيعي والمعنى العاطفي.',
  academicModule: 'Linguistics & Phonetics + CEO',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'قواعد التنغيم اللحني (صعود نهايات أسئلة هل، وهبوط نهايات أسئلة الاستفهام التقريرية والجمل الإخبارية).',
  practiceTip: 'استمع للنموذج مع متابعة إشارات الصعود ↗ والهبوط ↘، ثم اقرأ الحوار بنبر لحني معبّر وواضح.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson15Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 16 (الأسبوع 6 / الحصة 2): Civilisation — المستوطنات في العالم الجديد + العبودية
 * المرجع المعتمد: Civilisations (S2) — Settlements in the New World; Slavery in the New World
 * =========================================================================
 */
const lesson16Cards: CardItem[] = [
  {
    id: 'l1s2_w6_l16_c1',
    num: '[1]',
    en: 'The first English settlements appeared on the east coast of North America, marking the beginning of permanent colonial communities along the Atlantic.',
    ar: 'أولى المستوطنات الإنجليزية ظهرت على الساحل الشرقي لأمريكا الشمالية، مؤذنةً ببداية المجتمعات الاستعمارية الدائمة على طول المحيط الأطلسي.',
    nhqra: 'ذَا فِيرْسْت إِنْغْلِيش سِيتِلْمِينْتس أَاپِيرْد أُن ذِي إِيست كُوست أُوف نُورْث أَمِيرِيكَا، مَارْكِينغ ذَا بِیغِينِينغ أُوف پِيرْمَانِينْت كُولُونْيَال كُومْيُونِيتِيز أَلُونغ ذِي أَتْلَانْتِيك.',
    ipa: '/ðə fɜːrst ˈɪŋɡlɪʃ ˈsɛtlmənts əˈpɪərd ɒn ðiː iːst koʊst əv nɔːrθ əˈmɛrɪkə, ˈmɑːrkɪŋ ðə bɪˈɡɪnɪŋ əv ˈpɜːrmənənt kəˈloʊniəl kəˈmjuːnətiz əˈlɒŋ ðiː ətˈlæntɪk/',
    context: 'المعنى: أولى المستوطنات الإنجليزية ظهرت على الساحل الشرقي. | الهدف: موضع المستوطنات | يخدم: Civilisations (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 2 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l16_c2',
    num: '[2]',
    en: 'Jamestown, founded in sixteen oh seven, was the first permanent English settlement in the colony of Virginia despite severe early hardship.',
    ar: 'جيمس تاون، المؤسسة سنة 1607، أول مستوطنة إنجليزية دائمة في مستعمرة فرجينيا رغم المشقات المبكرة الشديدة.',
    nhqra: 'جِيمْسْتَاوْن، فَاونْدِد إِن سِيكْسْتِين أُو سِيڤِين، وُوز ذَا فِيرْسْت پِيرْمَانِينْت إِنْغْلِيش سِيتِلْمِينْت إِن ذَا كُولُونِي أُوف ڤِيرْجِينْيَا دِيسْپَايْت سِيڤِير إِيرْلِي هَارْدْشِيپ.',
    ipa: '/ˈdʒeɪmstaʊn, ˈfaʊndɪd ɪn ˌsɪksˈtiːn oʊ ˈsɛvn, wɒz ðə fɜːrst ˈpɜːrmənənt ˈɪŋɡlɪʃ ˈsɛtlmənt ɪn ðə ˈkɒləni əv vərˈdʒɪniə dɪˈspaɪt sɪˈvɪər ˈɜːrli ˈhɑːrdʃɪp/',
    context: 'المعنى: جيمس تاون (1607) أول مستوطنة إنجليزية دائمة. | الهدف: تاريخ وتأسيس جيمس تاون | يخدم: Civilisations (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 2 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l16_c3',
    num: '[3]',
    en: 'The early settlers grew tobacco and traded it with Europe, bringing new income and attracting more colonists to the Virginia colony.',
    ar: 'استزرع المستوطنون الأوائل التبغ وتاجروا به مع أوروبا، مما جلب دخلًا جديدًا وجذب مزيدًا من المستعمرين إلى مستعمرة فرجينيا.',
    nhqra: 'ذِي إِيرْلِي سِيتْلَرْز غْرُو تُوبَاكُو آنْد تْرِيدِد إِت وِيذ يُورُوپ، بْرِينْغِينغ نْيُو إِنْكَام آنْد أَتْرَاكْتِينغ مُور كُولُونِيسْتس تُو ذَا ڤِيرْجِينْيَا كُولُونِي.',
    ipa: '/ðiː ˈɜːrli ˈsɛtlərz ɡruː təˈbækoʊ ænd ˈtreɪdɪd ɪt wɪð ˈjʊərəp, ˈbrɪŋɪŋ njuː ˈɪnkʌm ænd əˈtræktɪŋ mɔːr ˈkɒlənɪsts tuː ðə vərˈdʒɪniə ˈkɒləni/',
    context: 'المعنى: استزرع المستوطنون التبغ وتاجروا به مع أوروبا. | الهدف: تجارة التبغ في فرجينيا | يخدم: Civilisations (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 2 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l16_c4',
    num: '[4]',
    en: 'European traders also brought hundreds of thousands of enslaved Africans to the American colonies starting from the early sixteen hundreds onward.',
    ar: 'أحضر التجار الأوروبيون أيضًا مئات الآلاف من الأفارقة المستعبدين إلى المستعمرات الأمريكية ابتداءً من أوائل القرن السابع عشر فصاعدًا.',
    nhqra: 'يُورُوپِيَان تْرِيدَرْز أُولْسُو بْرُوت هَانْدْرِدز أُوف ثَاوْزَانْدز أُوف إِنْسْلِيڤْد أَفْرِيكَانز تُو ذِي أَمِيرِيكَان كُولُونِيز سْتَارْتِينغ فْرُوم ذِي إِيرْلِي سِيكْسْتِين هَانْدْرِدز أُونْوَارْد.',
    ipa: '/ˌjʊərəˈpiːən ˈtreɪdərz ˈɔːlsoʊ brɔːt ˈhʌndrədz əv ˈθaʊzndz əv ɪnˈsleɪvd ˈæfrɪkənz tuː ðiː əˈmɛrɪkən ˈkɒləniz ˈstɑːrtɪŋ frəm ðiː ˈɜːrli ˌsɪksˈtiːn ˈhʌndrədz ˈɒnwərd/',
    context: 'المعنى: أحضر التجار مئات الآلاف من الأفارقة المستعبدين. | الهدف: الأعداد والسياق التاريخي الموثق | يخدم: Civilisations (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 2 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l16_c5',
    num: '[5]',
    en: 'Enslaved Africans were forced to work on plantations under terrible conditions in the south, growing demanding crops like tobacco, rice, and cotton.',
    ar: 'أُجبر الأفارقة المستعبدون على العمل في المزارع في ظروف فظيعة في الجنوب، مستزرعين محاصيل شاقة مثل التبغ والأرز والقطن.',
    nhqra: 'إِنْسْلِيڤْد أَفْرِيكَانز وِير فُورْسْد تُو وِيرْك أُن پْلَانْتِيشَنْز أَنْدَر تِيرِيبِل كُونْدِيشَنْز إِن ذَا سَاوْث، غْرُوئِينغ دِيمَانْدِينغ كْرُوپْس لَايْك تُوبَاكُو، رَايْس، آنْد كُوتُون.',
    ipa: '/ɪnˈsleɪvd ˈæfrɪkənz wɜːr fɔːrst tuː wɜːrk ɒn plænˈteɪʃnz ˈʌndər ˈtɛrəbl kənˈdɪʃnz ɪn ðə saʊθ, ˈɡroʊɪŋ dɪˈmɑːndɪŋ krɒps laɪk təˈbækoʊ, raɪs, ænd ˈkɒtn/',
    context: 'المعنى: أُجبر الأفارقة على العمل في مزارع الجنوب تحت ظروف قاسية. | الهدف: ظروف العبودية | يخدم: Civilisations (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 2 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l16_c6',
    num: '[6]',
    en: 'Slavery had a deep and lasting impact on American society and history, leaving enduring cultural traces that historians still study carefully today.',
    ar: 'تركت العبودية أثرًا عميقًا ودائمًا على المجتمع والتاريخ الأمريكي، مخلفةً آثارًا ثقافية راسخة لا يزال المؤرخون يدرسونها بعناية اليوم.',
    nhqra: 'سْلِيڤَرِي هَاد إِ دِيپ آنْد لَاسْتِينغ إِيمْپَاكْت أُن أَمِيرِيكَان سُوسَايِتِي آنْد هِيْسْتُورِي، لِيڤِينغ إِنْدْيُورِينغ كَالْتْشُورَال تْرِيسِيز ذَات هِيْسْتُورِيَانْز سْتِيل سْتَادِي كِيرْفُولِي تُودِي.',
    ipa: '/ˈsleɪvəri hæd ə diːp ænd ˈlɑːstɪŋ ˈɪmpækt ɒn əˈmɛrɪkən səˈsaɪəti ænd ˈhɪstəri, ˈliːvɪŋ ɪnˈdjʊərɪŋ ˈkʌltʃrəl ˈtreɪsɪz ðæt hɪˈstɔːriənz stɪl ˈstʌdi ˈkɛərfəli təˈdeɪ/',
    context: 'المعنى: تركت العبودية أثراً عميقاً ودائماً في أمريكا. | الهدف: الأثر التاريخي والاجتماعي | يخدم: Civilisations (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 2 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l16_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and answer: Where was Jamestown, and what did the settlers grow?',
    en: 'The first successful English settlement was Jamestown, in the colony of Virginia, founded in sixteen oh seven. Life there was very hard at the beginning, and many settlers died from hunger and disease. Later, the colonists discovered that tobacco grew very well in the Virginia soil, and its trade brought money and new settlers to the colony.',
    ar: 'أول مستوطنة إنجليزية ناجحة كانت جيمس تاون في مستعمرة فرجينيا، المؤسسة سنة 1607. كانت الحياة هناك صعبة جدًا في البداية، ومات كثير من المستوطنين جوعًا ومرضًا. لاحقًا اكتشف المستعمرون أن التبغ ينمو جيدًا جدًا في تربة فرجينيا، وجلبت تجارته المال والمستوطنين الجدد إلى المستعمرة.',
    nhqra: 'ذَا فِيرْسْت سَاكْسِيسْفُول إِنْغْلِيش سِيتِلْمِينْت وُوز جِيمْسْتَاوْن، إِن ذَا كُولُونِي أُوف ڤِيرْجِينْيَا...',
    ipa: '/ðə fɜːrst səkˈsɛsfl ˈɪŋɡlɪʃ ˈsɛtlmənt wɒz ˈdʒeɪmstaʊn, ɪn ðə ˈkɒləni əv vərˈdʒɪniə.../',
    paragraph: 'The first successful English settlement was Jamestown, in the colony of Virginia, founded in sixteen oh seven. Life there was very hard at the beginning, and many settlers died from hunger and disease. Later, the colonists discovered that tobacco grew very well in the Virginia soil, and its trade brought money and new settlers to the colony.',
    context: 'الجملة التمهيدية: Read the paragraph and answer: Where was Jamestown, and what did the settlers grow? • (56 كلمة) | الهدف: فقرة الاستيعاب التاريخي لتأسيس جيمس تاون وتجارة التبغ | يخدم: Civilisations (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 2 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l16_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and answer: Who was brought to the colonies, and where did they work?',
    en: 'From the early sixteen hundreds, European traders brought hundreds of thousands of enslaved Africans to the American colonies. They were forced to work on large plantations in the south, growing tobacco, rice, and cotton. Their suffering lasted for centuries, and their culture and strength left a deep mark on American history. Today, historians study this period carefully to understand its consequences and to remember the lives of the victims.',
    ar: 'من أوائل القرن السابع عشر، أحضر التجار الأوروبيون مئات الآلاف من الأفارقة المستعبدين إلى المستعمرات الأمريكية. أُجبروا على العمل في مزارع كبيرة في الجنوب، يستزرعون التبغ والأرز والقطن. واستمرت معاناتهم قرونًا، وتركت ثقافتهم وقوتهم أثرًا عميقًا في التاريخ الأمريكي. ويدرس المؤرخون اليوم هذه الفترة بعناية لفهم عواقبها ولتذكر أرواح الضحايا.',
    nhqra: 'فْرُوم ذِي إِيرْلِي سِيكْسْتِين هَانْدْرِدز، يُورُوپِيَان تْرِيدَرْز بْرُوت هَانْدْرِدز أُوف ثَاوْزَانْدز...',
    ipa: '/frəm ðiː ˈɜːrli ˌsɪksˈtiːn ˈhʌndrədz, ˌjʊərəˈpiːən ˈtreɪdərz brɔːt ˈhʌndrədz əv ˈθaʊzndz.../',
    paragraph: 'From the early sixteen hundreds, European traders brought hundreds of thousands of enslaved Africans to the American colonies. They were forced to work on large plantations in the south, growing tobacco, rice, and cotton. Their suffering lasted for centuries, and their culture and strength left a deep mark on American history. Today, historians study this period carefully to understand its consequences and to remember the lives of the victims.',
    context: 'الجملة التمهيدية: Read the paragraph and answer: Who was brought to the colonies, and where did they work? • (67 كلمة) | الهدف: فقرة تاريخية رصينة عن استعباد الأفارقة في مزارع المستعمرات الأمريكية | يخدم: Civilisations (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 2 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson16: Lesson = {
  id: 'l1s2_w6_l16',
  name: 'الدرس 16 (الأسبوع 6 / الحصة 2): Civilisation — المستوطنات في العالم الجديد + العبودية',
  category: 'English Licence • L1 • S2',
  icon: '⚓',
  description: 'حضارة العالم الجديد (Civilisations of the Target Language): أول مستوطنة إنجليزية دائمة في جيمس تاون (1607) وتجارة التبغ، وتاريخ العبودية والعمل القسري للأفارقة في مزارع الجنوب (الأرز، التبغ، القطن) وأثر ذلك التاريخي والاجتماعي الموثق.',
  academicModule: 'Civilisations of the Target Language',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'السياق التوثيقي التاريخي المتوازن، والنطق السليم للأعوام (sixteen oh seven) والأماكن (Jamestown, Virginia).',
  practiceTip: 'اقرأ الفقرتين بجدية ووضوح، ولخص 4 حقائق تاريخية (اثنتان عن جيمس تاون واثنتان عن العبودية).',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson16Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 17 (الأسبوع 6 / الحصة 3): Literary 2 — شكسبير (العصر الإليزابيثي) + ديفو (صعود الرواية)
 * المرجع المعتمد: Study of Literary Texts (S2) — Elizabethan literature: Shakespeare; The rise of the novel: Defoe
 * =========================================================================
 */
const lesson17Cards: CardItem[] = [
  {
    id: 'l1s2_w6_l17_c1',
    num: '[1]',
    en: 'William Shakespeare was an important writer and playwright of Elizabethan England whose works remain widely studied and performed around the world today.',
    ar: 'كان وليم شكسبير كاتبًا وكاتبًا مسرحيًا مهمًا في إنجلترا الإليزابيثية ولا تزال أعماله تُدرس وتُعرض على نطاق واسع حول العالم اليوم.',
    nhqra: 'وِيلْيَام شِيكْسْپِير وُوز آن إِيمْپُورْتَانْت رَايْتَر آنْد پْلِيرَايْت أُوف إِيلِيزَابِيثَان إِنْغْلَانْد هُوز وِيرْكْس رِيمِين وَايْدْلِي سْتَادِيد آنْد پِيرْفُورْمْد أَرَاونْد ذَا وِيرْلْد تُودِي.',
    ipa: '/ˈwɪljəm ˈʃeɪkspɪər wɒz ən ɪmˈpɔːrtnt ˈraɪtər ænd ˈpleɪraɪt əv ɪˌlɪzəˈbiːθn ˈɪŋɡlənd huːz wɜːrks rɪˈmeɪn ˈwaɪdli ˈstʌdid ænd pərˈfɔːrmd əˈraʊnd ðə wɜːrld təˈdeɪ/',
    context: 'المعنى: كان شكسبير كاتباً مسرحياً مهماً في إنجلترا الإليزابيثية. | الهدف: شكسبير ومرحلته الأدبية | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 3 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l17_c2',
    num: '[2]',
    en: 'Shakespeare wrote famous plays like Hamlet and Romeo and Juliet, exploring deep human emotions, tragic choices, and rich poetic language on stage.',
    ar: 'كتب شكسبير مسرحيات شهيرة مثل هاملت وروميو وجولييت، مستكشفًا المشاعر الإنسانية العميقة والخيارات المأساوية واللغة الشعرية الغنية على خشبة المسرح.',
    nhqra: 'شِيكْسْپِير رُوت فِيمُوس پْلِيز لَايْك هَامْلِيت آنْد رُومِيُو آنْد جُولْيِيت، إِكْسْپْلُورِينغ دِيپ هْيُومَان إِيمُوشَنْز، تْرَاجِيك تْشُويْسِيز، آنْد رِيتْش پُوئِيتِيك لَانْغْوِيدْج أُن سْتِيدْج.',
    ipa: '/ˈʃeɪkspɪər roʊt ˈfeɪməs pleɪz laɪk ˈhæmlɪt ænd ˈroʊmioʊ ænd ˈdʒuːliət, ɪkˈsplɔːrɪŋ diːp ˈhjuːmən ɪˈmoʊʃnz, ˈtrædʒɪk ˈtʃɔɪsɪz, ænd rɪtʃ poʊˈɛtɪk ˈlæŋɡwɪdʒ ɒn steɪdʒ/',
    context: 'المعنى: كتب شكسبير مسرحيات شهيرة مثل هاملت وروميو وجولييت. | الهدف: مسرحيات شكسبير | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 3 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l17_c3',
    num: '[3]',
    en: 'The poet also wrote beautiful sonnets about love and time using musical language and careful poetic structure that readers still admire today.',
    ar: 'كتب الشاعر أيضًا سوناتات جميلة عن الحب والوقت مستعملًا لغة موسيقية وبنية شعرية متقنة لا يزال القراء يُعجبون بها اليوم.',
    nhqra: 'ذَا پُوئِيت أُولْسُو رُوت بْيُوتِيفُول سُونِيتس أَبَاوْت لَاڤ آنْد تَايْم يُوزِينغ مْيُوزِيكَال لَانْغْوِيدْج آنْد كِيرْفُول پُوئِيتِيك سْتْرَاكْتْشَر ذَات رِيدَرْز سْتِيل أَدْمَايَر تُودِي.',
    ipa: '/ðə ˈpoʊɪt ˈɔːlsoʊ roʊt ˈbjuːtɪfl ˈsɒnɪts əˈbaʊt lʌv ænd taɪm ˈjuːzɪŋ ˈmjuːzɪkl ˈlæŋɡwɪdʒ ænd ˈkɛərfl poʊˈɛtɪk ˈstrʌktʃər ðæt ˈriːdərz stɪl ədˈmaɪər təˈdeɪ/',
    context: 'المعنى: كتب الشاعر سوناتات عن الحب والوقت. | الهدف: سوناتات شكسبير | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 3 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l17_c4',
    num: '[4]',
    en: 'The Elizabethan theatre brought people of all social classes together inside venues like the Globe where both rich and poor watched plays.',
    ar: 'جمع المسرح الإليزابيثي الناس من كل الطبقات الاجتماعية داخل فضاءات مثل مسرح الغلوب حيث شاهد الأغنياء والفقراء المسرحيات معًا.',
    nhqra: 'ذِي إِيلِيزَابِيثَان ثِيَاتَر بْرُوت پِيرْسَنْز أُوف أُول سُوشَال كْلَاسِيز تُوغِيذَر إِنْسَايْد ڤِينْيُوز لَايْك ذَا غْلُوب وِير بُوث رِيتْش آنْد پُور وُوتْشْد پْلِيز.',
    ipa: '/ðiː ɪˌlɪzəˈbiːθn ˈθɪətər brɔːt ˈpiːpl əv ɔːl ˈsoʊʃl ˈklɑːsɪz təˈɡɛðər ɪnˈsaɪd ˈvɛnjuːz laɪk ðə ɡloʊb wɛər boʊθ rɪtʃ ænd pʊər wɒtʃt pleɪz/',
    context: 'المعنى: جمع المسرح الإليزابيثي كل طبقات المجتمع. | الهدف: المسرح الجماهيري الإليزابيثي | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 3 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l17_c5',
    num: '[5]',
    en: 'Later, Daniel Defoe wrote Robinson Crusoe, one of the first English novels, telling how an ordinary sailor survives alone on a desert island.',
    ar: 'لاحقًا كتب دانيال ديفو روبنسون كروزو، إحدى أولى الروايات الإنجليزية، راويًا كيف ينجو بحار عادي ويعيش وحده في جزيرة مهجورة.',
    nhqra: 'لِيتَر، دَانْيِل دِيفُو رُوت رُوبِينْسُون كْرُوزُو، وَان أُوف ذَا فِيرْسْت إِنْغْلِيش نُوڤِلْز، تِيلِينغ هَاو آن أُورْدِينَرِي سِيلَر سَرْڤَايْڤْز أَلُون أُن إِ دِيزَرْت آيْلَانْد.',
    ipa: '/ˈleɪtər, ˈdænjəl dɪˈfoʊ roʊt ˈrɒbɪnsn ˈkruːsoʊ, wʌn əv ðə fɜːrst ˈɪŋɡlɪʃ ˈnɒvlz, ˈtɛlɪŋ haʊ ən ˈɔːrdnri ˈseɪlər sərˈvaɪvz əˈloʊn ɒn ə ˈdɛzərt ˈaɪlənd/',
    context: 'المعنى: كتب ديفو رواية روبنسون كروزو. | الهدف: دانيال ديفو وبداية الرواية | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 3 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l17_c6',
    num: '[6]',
    en: 'The eighteenth century saw the rise of the modern novel in England, turning attention toward ordinary people and realistic details of daily life.',
    ar: 'شهد القرن الثامن عشر صعود الرواية الحديثة في إنجلترا، موجهًا الاهتمام نحو الناس العاديين والتفاصيل الواقعية للحياة اليومية.',
    nhqra: 'ذِي إِيتِينْث سِينْتْشُرِي سُو ذَا رَايز أُوف ذَا مُودِرْن نُوڤِل إِن إِنْغْلَانْد، تِيرْنِينغ أَتِينْشَن تُوَارْد أُورْدِينَرِي پِيرْسَنْز آنْد رِيَالِيسْتِيك دِيتِيلْز أُوف دِيلِي لَايْف.',
    ipa: '/ðiː eɪˈtiːnθ ˈsɛntʃəri sɔː ðə raɪz əv ðə ˈmɒdərn ˈnɒvl ɪn ˈɪŋɡlənd, ˈtɜːrnɪŋ əˈtɛnʃn təˈwɔːrd ˈɔːrdnri ˈpiːpl ænd ˌriːəˈlɪstɪk ˈdiːteɪlz əv ˈdeɪli laɪf/',
    context: 'المعنى: شهد القرن 18 صعود الرواية الحديثة في إنجلترا. | الهدف: صعود فن الرواية (The rise of the novel) | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 3 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l17_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and answer: Who was Shakespeare, and what did he write?',
    en: 'William Shakespeare was an important playwright of Elizabethan England. He wrote famous tragedies like Hamlet and Macbeth, romantic plays like Romeo and Juliet, and beautiful sonnets about love and time. His theatre, the Globe, welcomed rich and poor people, and his plays are still performed all over the world today. Students everywhere still study his language because it is rich, musical, and full of deep human feelings.',
    ar: 'كان وليم شكسبير كاتبًا مسرحيًا مهمًا في إنجلترا الإليزابيثية. كتب مآسٍ شهيرة مثل هاملت وماكبث، ومسرحيات رومانسية مثل روميو وجولييت، وسوناتات جميلة عن الحب والوقت. ومسرحه الغلوب رحب بالغني والفقير، ولا تزال مسرحياته تُمثل في كل أنحاء العالم اليوم. ولا يزال الطلبة في كل مكان يدرسون لغته لأنها غنية وموسيقية ومليئة بمشاعر إنسانية عميقة.',
    nhqra: 'وِيلْيَام شِيكْسْپِير وُوز آن إِيمْپُورْتَانْت پْلِيرَايْت أُوف إِيلِيزَابِيثَان إِنْغْلَانْد...',
    ipa: '/ˈwɪljəm ˈʃeɪkspɪər wɒz ən ɪmˈpɔːrtnt ˈpleɪraɪt əv ɪˌlɪzəˈbiːθn ˈɪŋɡlənd.../',
    paragraph: 'William Shakespeare was an important playwright of Elizabethan England. He wrote famous tragedies like Hamlet and Macbeth, romantic plays like Romeo and Juliet, and beautiful sonnets about love and time. His theatre, the Globe, welcomed rich and poor people, and his plays are still performed all over the world today. Students everywhere still study his language because it is rich, musical, and full of deep human feelings.',
    context: 'الجملة التمهيدية: Read the paragraph and answer: Who was Shakespeare, and what did he write? • (67 كلمة) | الهدف: فقرة الاستيعاب الأدبي لمسرح شكسبير وسوناتاته ومسرح الغلوب | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 3 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w6_l17_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and answer: What was new about Defoe’s novel, and who is its hero?',
    en: 'In the early eighteenth century, Daniel Defoe wrote Robinson Crusoe, one of the first great English novels. The book tells the adventures of Robinson Crusoe, a sailor who survives a shipwreck and lives alone on a desert island for many years. This new form, the novel, told the lives of ordinary people in realistic detail. Defoe’s success opened the way for many other writers of novels in England and beyond.',
    ar: 'في أوائل القرن الثامن عشر، كتب دانيال ديفو روبنسون كروزو، إحدى أولى الروايات الإنجليزية العظيمة. يحكي الكتاب مغامرات روبنسون كروزو، بحار ينجو من غرق سفينة ويعيش وحده في جزيرة مهجورة سنوات عديدة. وهذه الصيغة الجديدة، الرواية، حكت حياة الناس العاديين بتفاصيل واقعية. ونجاح ديفو فتح الطريق لكثير من الكتّاب الآخرين في إنجلترا وخارجها.',
    nhqra: 'إِن ذِي إِيرْلِي إِيتِينْث سِينْتْشُرِي، دَانْيِل دِيفُو رُوت رُوبِينْسُون كْرُوزُو...',
    ipa: '/ɪn ðiː ˈɜːrli eɪˈtiːnθ ˈsɛntʃəri, ˈdænjəl dɪˈfoʊ roʊt ˈrɒbɪnsn ˈkruːsoʊ.../',
    paragraph: 'In the early eighteenth century, Daniel Defoe wrote Robinson Crusoe, one of the first great English novels. The book tells the adventures of Robinson Crusoe, a sailor who survives a shipwreck and lives alone on a desert island for many years. This new form, the novel, told the lives of ordinary people in realistic detail. Defoe’s success opened the way for many other writers of novels in England and beyond.',
    context: 'الجملة التمهيدية: Read the paragraph and answer: What was new about Defoe’s novel, and who is its hero? • (70 كلمة) | الهدف: فقرة الاستيعاب الأدبي لصعود الرواية ورواية روبنسون كروزو | يخدم: Study of Literary Texts',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 6 • الحصة 3 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson17: Lesson = {
  id: 'l1s2_w6_l17',
  name: 'الدرس 17 (الأسبوع 6 / الحصة 3): Literary 2 — شكسبير (العصر الإليزابيثي) + ديفو (صعود الرواية)',
  category: 'English Licence • L1 • S2',
  icon: '🎭',
  description: 'الأدب الإنجليزي الحديث المبكر (Study of Literary Texts): وليم شكسبير والمسرح الإليزابيثي (العواطف، المسرحيات التراجيدية، السوناتات، ومسرح Globe)، ودانيال ديفو ورواية روبنسون كروزو كإحدى بواكير الرواية الإنجليزية الواقعية في القرن الثامن عشر.',
  academicModule: 'Study of Literary Texts',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'التطور الأدبي من المسرح الشعري الإليزابيثي إلى النثر الروائي الواقعي في القرن الثامن عشر، وأسماء الشخصيات والأعمال الأدبية.',
  practiceTip: 'انطق أسماء الشخصيات والأعمال بنبر صحيح (Hamlet, Romeo and Juliet, Robinson Crusoe)، واربط شكسبير بالمسرح الإليزابيثي وديفو بالرواية.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson17Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 18 (الأسبوع 7 / الحصة 1): Writing — بنية المقال Essay + جرعة لسانيات S2-3 (السيميوتيقا)
 * المرجع المعتمد: CWE (S2) — Basic essay structure | Linguistics (S2) — Introduction to semiotics
 * =========================================================================
 */
const lesson18Cards: CardItem[] = [
  {
    id: 'l1s2_w7_l18_c1',
    num: '[1]',
    en: 'An essay has three main parts: an introduction, a body, and a conclusion that organize complex academic arguments into a clear structure.',
    ar: 'للمقال ثلاثة أجزاء رئيسية: مقدمة وعرض وخاتمة تنظم الحجج الأكاديمية المركبة داخل بنية واضحة ومترابطة.',
    nhqra: 'آن إِيسِي هَاز ثْرِي مِين پـَارْتس: آن إِنْتْرُودَاكْشَن، إِ بُودِي، آنْد إِ كُونْكْلُوجَن ذَات أُورْغَانَايْز كُومْپْلِيكْس أَكَادِيمِيك آرْغْيُومِينْتس إِنْتُو إِ كْلِير سْتْرَاكْتْشَر.',
    ipa: '/ən ˈɛseɪ hæz θriː meɪn pɑːrts: ən ˌɪntrəˈdʌkʃn, ə ˈbɒdi, ænd ə kənˈkluːʒn ðæt ˈɔːrɡənaɪz ˈkɒmplɛks ˌækəˈdɛmɪk ˈɑːrɡjumənts ˈɪntuː ə klɪər ˈstrʌktʃər/',
    context: 'المعنى: للمقال ثلاثة أجزاء رئيسية: مقدمة وعرض وخاتمة. | الهدف: بنية المقال الثلاثية | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 1 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l18_c2',
    num: '[2]',
    en: 'The introduction presents the topic and gives the thesis statement so readers immediately understand the writer’s central opinion and main idea.',
    ar: 'المقدمة تعرض الموضوع وتقدم الأطروحة حتى يفهم القراء فورًا الرأي المركزي للكاتب وفكرته الرئيسية.',
    nhqra: 'ذِي إِنْتْرُودَاكْشَن پْرِيزِينْتس ذَا تُوپِيك آنْد غِيڤْز ذَا ثِيسِيس سْتِيتْمِينْت سُو رِيدَرْز إِيمِيدْيَتْلِي آنْدَرْسْتَانْد ذَا رَايْتَرْز سِينْتْرَال أُوپِينْيُون آنْد مِين آيْدِيا.',
    ipa: '/ðiː ˌɪntrəˈdʌkʃn prɪˈzɛnts ðə ˈtɒpɪk ænd ɡɪvz ðə ˈθiːsɪs ˈsteɪtmənt soʊ ˈriːdərz ɪˈmiːdiətli ˌʌndərˈstænd ðə ˈraɪtərz ˈsɛntrəl əˈpɪnjən ænd meɪn aɪˈdɪə/',
    context: 'المعنى: المقدمة تقدم الموضوع والأطروحة. | الهدف: المقدمة والأطروحة | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 1 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l18_c3',
    num: '[3]',
    en: 'Each body paragraph develops one main idea with supporting details, combining clear arguments and relevant examples to defend the central thesis statement.',
    ar: 'كل فقرة عرض تطور فكرة واحدة بتفاصيل داعمة، جامعةً بين الحجج الواضحة والأمثلة المناسبة للدفاع عن الأطروحة المركزية.',
    nhqra: 'إِيتْش بُودِي پـَارَاغْرَاف دِيڤِيلُوپْس وَان مِين آيْدِيا وِيذ سَاپُورْتِينغ دِيتِيلْز، كُومْبَايْنِينغ كْلِير آرْغْيُومِينْتس آنْد رِيلِيڤَانْت إِغْزَامْپِلْز تُو دِيفِينْد ذَا سِينْتْرَال ثِيسِيس سْتِيتْمِينْت.',
    ipa: '/iːtʃ ˈbɒdi ˈpærəɡrɑːf dɪˈvɛləps wʌn meɪn aɪˈdɪə wɪð səˈpɔːrtɪŋ ˈdiːteɪlz, kəmˈbaɪnɪŋ klɪər ˈɑːrɡjumənts ænd ˈrɛləvənt ɪɡˈzɑːmplz tuː dɪˈfɛnd ðə ˈsɛntrəl ˈθiːsɪs ˈsteɪtmənt/',
    context: 'المعنى: كل فقرة عرض تطور فكرة واحدة داعمة. | الهدف: فقرات العرض (Body paragraphs) | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 1 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l18_c4',
    num: '[4]',
    en: 'The conclusion restates the main idea and gives a final comment to remind the reader of the thesis and close the essay strongly.',
    ar: 'الخاتمة تعيد الفكرة الرئيسية وتعطي تعليقًا أخيرًا لتذكير القارئ بالأطروحة وإغلاق المقال بجملة ختامية قوية.',
    nhqra: 'ذَا كُونْكْلُوجَن رِيْسْتِيتس ذَا مِين آيْدِيا آنْد غِيڤْز إِ فَاينَال كُومِينْت تُو رِيمَايْنْد ذَا رِيدَر أُوف ذَا ثِيسِيس آنْد كْلُوز ذِي إِيسِي سْتْرُونغْلِي.',
    ipa: '/ðə kənˈkluːʒn ˌriːˈsteɪts ðə meɪn aɪˈdɪə ænd ɡɪvz ə ˈfaɪnl ˈkɒmɛnt tuː rɪˈmaɪnd ðə ˈriːdər əv ðə ˈθiːsɪs ænd kloʊz ðiː ˈɛseɪ ˈstrɒŋli/',
    context: 'المعنى: الخاتمة تعيد صياغة الأطروحة وتعطي خلاصة. | الهدف: خاتمة المقال | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 1 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l18_c5',
    num: '[5]',
    en: 'We connect paragraphs with linking words; for example, however shows contrast between opposing points so that the entire essay reads smoothly and logically.',
    ar: 'نربط الفقرات بأدوات ربط؛ فمثلًا however تُظهر التباين بين النقاط المتقابلة حتى يُقرأ المقال كله بسلاسة ومنطقية.',
    nhqra: 'وِي كُونِيكْت پـَارَاغْرَافْس وِيذ لِينْكِينغ وُورْدز؛ فُور إِغْزَامْپِل، هَاوْإِڤَر شُوز كُونْتْرَاسْت بِيْتْوِين أُوپُوزِينغ پُويْنْتس سُو ذَات ذِي إِنْتَايَر إِيسِي رِيدز سْمُوذْلِي آنْد لُوجِيكَالِي.',
    ipa: '/wiː kəˈnɛkt ˈpærəɡrɑːfs wɪð ˈlɪŋkɪŋ wɜːrdz; fɔːr ɪɡˈzɑːmpl, haʊˈɛvər ʃoʊz ˈkɒntrɑːst bɪˈtwiːn əˈpoʊzɪŋ pɔɪnts soʊ ðæt ðiː ɪnˈtaɪər ˈɛseɪ riːdz ˈsmuːðli ænd ˈlɒdʒɪkli/',
    context: 'المعنى: نربط الفقرات بأدوات ربط مثل however للتباين. | الهدف: الربط والاتساق بين الفقرات | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 1 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l18_c6',
    num: '[6]',
    en: 'In semiotics, a sign carries meaning, such as a red traffic light that tells drivers to stop without using any spoken or written words.',
    ar: 'في السيميوتيقا، العلامة تحمل معنى، مثل مصباح المرور الأحمر الذي يأمر السائقين بالتوقف دون استعمال أي كلمات منطوقة أو مكتوبة.',
    nhqra: 'إِن سِيمِيُوتِيكْس، إِ سَايْن كَارِيز مِينِينغ، سَاتْش آز إِ رِيد تْرَافِيك لَايْت ذَات تِيلْز دْرَايڤَرْز تُو سْتُوپ وِيذَاوْت يُوزِينغ إِنِي سْپُوكِن أُور رِيتِن وُورْدز.',
    ipa: '/ɪn ˌsiːmiˈɒtɪks, ə saɪn ˈkæriz ˈmiːnɪŋ, sʌtʃ æz ə rɛd ˈtræfɪk laɪt ðæt tɛlz ˈdraɪvərz tuː stɒp wɪˈðaʊt ˈjuːzɪŋ ˈɛni ˈspoʊkən ɔːr ˈrɪtn wɜːrdz/',
    context: 'المعنى: في السيميوتيقا العلامة تحمل معنى (جرعة S2-3). | الهدف: مدخل للسيميوتيقا والعلامة والدلالة | يخدم: Linguistics',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 1 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l18_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and label the three parts of the mini-essay: introduction, body, conclusion.',
    en: 'Mobile phones are useful tools for university students. First, they allow students to search for information quickly. Second, they help classmates share lessons and notes. However, students should use them wisely and avoid distractions during the lectures. In conclusion, the mobile phone is a powerful helper when we control it, but it becomes a problem when it controls us.',
    ar: 'الهواتف الذكية أدوات مفيدة لطلبة الجامعة. أولًا، تتيح للطلبة البحث عن المعلومات بسرعة. ثانيًا، تساعد الزملاء على تبادل الدروس والملاحظات. ومع ذلك، ينبغي أن يستعملها الطلبة بحكمة ويتجنبوا المشتتات أثناء المحاضرات. وخلاصة القول، الهاتف الذكي مساعد قوي حين نتحكم فيه، لكنه يصبح مشكلة حين يتحكم فينا.',
    nhqra: 'مُوبَايْل فُونْز آر يُوسْفُول تُولْز فُور يُونِيڤِيرْسِيتِي سْتْيُودَنْتس...',
    ipa: '/ˈmoʊbaɪl foʊnz ɑːr ˈjuːsfl tuːlz fɔːr ˌjuːnɪˈvɜːrsəti ˈstjuːdənts.../',
    paragraph: 'Mobile phones are useful tools for university students. First, they allow students to search for information quickly. Second, they help classmates share lessons and notes. However, students should use them wisely and avoid distractions during the lectures. In conclusion, the mobile phone is a powerful helper when we control it, but it becomes a problem when it controls us.',
    context: 'الجملة التمهيدية: Read the paragraph and label the three parts of the mini-essay: introduction, body, conclusion. • (59 كلمة) | الهدف: فقرة تصنيف أجزاء المقال المصغر (المقدمة، العرض، الخاتمة) | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 1 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l18_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and answer: What is a thesis statement, and where does it appear?',
    en: 'A good essay begins with a clear introduction that contains the thesis statement, which is the main opinion or idea of the writer. The body paragraphs then give arguments and examples that support this idea one by one. Finally, the conclusion reminds the reader of the thesis and closes the essay with a strong final sentence.',
    ar: 'يبدأ المقال الجيد بمقدمة واضحة تحوي الأطروحة، وهي رأي الكاتب أو فكرته الرئيسية. ثم تعطي فقرات العرض حججًا وأمثلة تدعم هذه الفكرة واحدة تلو الأخرى. وأخيرًا، تذكر الخاتمة القارئ بالأطروحة وتُغلق المقال بجملة ختامية قوية.',
    nhqra: 'إِ غُود إِيسِي بِیغِينْز وِيذ إِ كْلِير إِنْتْرُودَاكْشَن ذَات كُونْتِينْز ذَا ثِيسِيس سْتِيتْمِينْت...',
    ipa: '/ə ɡʊd ˈɛseɪ bɪˈɡɪnz wɪð ə klɪər ˌɪntrəˈdʌkʃn ðæt kənˈteɪnz ðə ˈθiːsɪs ˈsteɪtmənt.../',
    paragraph: 'A good essay begins with a clear introduction that contains the thesis statement, which is the main opinion or idea of the writer. The body paragraphs then give arguments and examples that support this idea one by one. Finally, the conclusion reminds the reader of the thesis and closes the essay with a strong final sentence.',
    context: 'الجملة التمهيدية: Read the paragraph and answer: What is a thesis statement, and where does it appear? • (56 كلمة) | الهدف: فقرة الاستيعاب الأكاديمي لمفهوم الأطروحة وموضعها في المقال | يخدم: Written Expression (CWE)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 1 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson18: Lesson = {
  id: 'l1s2_w7_l18',
  name: 'الدرس 18 (الأسبوع 7 / الحصة 1): Writing — بنية المقال Essay + جرعة لسانيات S2-3 (السيميوتيقا)',
  category: 'English Licence • L1 • S2',
  icon: '📝',
  description: 'بناء المقال الأكاديمي (Basic Essay Structure): الأجزاء الثلاثة للمقال (المقدمة مع Thesis statement، فقرات العرض مع الأدلة، الخاتمة وإعادة التأكيد والتعليق الختامي)، مع جرعة لسانيات S2-3: مدخل للسيميوتيقا ومفهوم العلامة والدلالة (Sign & Meaning).',
  academicModule: 'Comprehension & Written Expression + Linguistics',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'هيكل المقال الأكاديمي، صياغة الأطروحة (Thesis statement)، أدوات الربط بين الفقرات، ومفهوم العلامة السيميائية.',
  practiceTip: 'اقرأ الفقرتين وميز أجزاء المقال المصغر، واكتب مخططاً من 5 أسطر (أطروحة + 3 أفكار داعمة + خاتمة).',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson18Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 19 (الأسبوع 7 / الحصة 2): Listening — الاستنتاج والتنبؤ + Oral — قصص الحياة
 * المرجع المعتمد: CEO (S2) — Making inferences; Predictions; Life story
 * =========================================================================
 */
const lesson19Cards: CardItem[] = [
  {
    id: 'l1s2_w7_l19_c1',
    num: '[1]',
    en: 'An inference is a conclusion we reach from clues in the text when the speaker suggests an idea without stating it directly.',
    ar: 'الاستنتاج خلاصة نصل إليها من دلائل في النص عندما يلمح المتحدث إلى فكرة دون التصريح بها مباشرة.',
    nhqra: 'آن إِنْفِرِينس إِز إِ كُونْكْلُوجَن وِي رِيتش فْرُوم كْلُوز إِن ذَا تِيكْسْت وِين ذَا سْپِيكَر سَادْجِيسْتس آن آيْدِيا وِيذَاوْت سْتِيتِينغ إِت دَايْرِيكْتْلِي.',
    ipa: '/ən ˈɪnfərəns ɪz ə kənˈkluːʒn wiː riːtʃ frəm kluːz ɪn ðə tɛkst wɛn ðə ˈspiːkər səˈdʒɛsts ən aɪˈdɪə wɪˈðaʊt ˈsteɪtɪŋ ɪt dəˈrɛktli/',
    context: 'المعنى: الاستنتاج هو خلاصة نصل إليها من دلائل النص. | الهدف: تعريف Inference | يخدم: CEO (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 2 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l19_c2',
    num: '[2]',
    en: 'Before listening, we predict the content from the title and the context so that our minds prepare actively for key ideas and vocabulary.',
    ar: 'قبل الاستماع نتنبأ بالمحتوى من العنوان والسياق حتى تتهيأ أذهاننا بنشاط للأفكار الأساسية والمفردات المتوقعة.',
    nhqra: 'بِيفُور لِيسِنِينغ، وِي پْرِيدِيكْت ذَا كُونْتِينْت فْرُوم ذَا تَايْتِل آنْد ذَا كُونْتِيكْسْت سُو ذَات أُور مَايْنْدز پْرِيپِير آكْتِيڤْلِي فُور كِي آيْدِياز آنْد ڤُوكَابْيُولَرِي.',
    ipa: '/bɪˈfɔːr ˈlɪsnɪŋ, wiː prɪˈdɪkt ðə ˈkɒntɛnt frəm ðə ˈtaɪtl ænd ðə ˈkɒntɛkst soʊ ðæt ˈaʊər maɪndz prɪˈpɛər ˈæktɪvli fɔːr kiː aɪˈdɪəz ænd vəˈkæbjəleri/',
    context: 'المعنى: قبل الاستماع نتنبأ بالمحتوى من العنوان. | الهدف: استراتيجية التنبؤ | يخدم: CEO (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 2 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l19_c3',
    num: '[3]',
    en: 'Predictions may be right or wrong, and we check them while listening so we can confirm accurate guesses or adjust our understanding quickly.',
    ar: 'قد تكون تنبؤاتنا صحيحة أو خاطئة، ونتحقق منها أثناء الاستماع لنؤكد التخمينات الدقيقة أو نعدل فهمنا بسرعة.',
    nhqra: 'پْرِيدِيكْشَنْز مِي بِي رَايْت أُور رُونغ، آنْد وِي تْشِيك ذِيم وَايْل لِيسِنِينغ سُو وِي كَان كُونْفِيرْم آكْيُورِيت غِيسِيز أُور أَدْجَاسْت أُور آنْدَرْسْتَانْدِينغ كْوِيكْلِي.',
    ipa: '/prɪˈdɪkʃnz meɪ biː raɪt ɔːr rɒŋ, ænd wiː tʃɛk ðɛm waɪl ˈlɪsnɪŋ soʊ wiː kæn kənˈfɜːrm ˈækjərət ˈɡɛsɪz ɔːr əˈdʒʌst ˈaʊər ˌʌndərˈstændɪŋ ˈkwɪkli/',
    context: 'المعنى: التنبؤات قد تصيب أو تخطئ ونتحقق منها بالاستماع. | الهدف: طبيعة التنبؤ والتحقق | يخدم: CEO (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 2 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l19_c4',
    num: '[4]',
    en: 'A life story tells the important events of a person’s life in time order, helping listeners follow major memories from childhood to adulthood.',
    ar: 'قصة الحياة تحكي أهم أحداث حياة الشخص بترتيب زمني، مما يساعد المستمعين على متابعة الذكريات الكبرى من الطفولة إلى الرشد.',
    nhqra: 'إِ لَايْف سْتُورِي تِيلْز ذِي إِيمْپُورْتَانْت إِيڤِينْتس أُوف إِ پِيرْسَنْز لَايْف إِن تَايْم أُورْدَر، هِيلْپِينغ لِيسِنَرْز فُولُو مِيجَر مِيمُورِيز فْرُوم تْشَايْلْدْهُود تُو أَدَالْتْهُود.',
    ipa: '/ə laɪf ˈstɔːri tɛlz ðiː ɪmˈpɔːrtnt ɪˈvɛnts əv ə ˈpɜːrsnz laɪf ɪn taɪm ˈɔːrdər, ˈhɛlpɪŋ ˈlɪsnərz ˈfɒloʊ ˈmeɪdʒər ˈmɛməriz frəm ˈtʃaɪldhʊd tuː əˈdʌlthʊd/',
    context: 'المعنى: قصة الحياة تحكي الأحداث بترتيب زمني. | الهدف: تعريف قصة الحياة (Life story) | يخدم: CEO (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 2 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l19_c5',
    num: '[5]',
    en: 'We usually use the past simple to narrate events from the past when sharing personal memories, biographies, or key moments of life stories.',
    ar: 'نستعمل عادة الماضي البسيط لسرد أحداث الماضي عند مشاركة الذكريات الشخصية أو السير الذاتية أو المحطات المهمة في قصص الحياة.',
    nhqra: 'وِي يُوجُوالِي يُوز ذَا پَاسْت سِيمْپِل تُو نَارِيت إِيڤِينْتس فْرُوم ذَا پَاسْت وِين شِيرِينغ پِيرْسُونَال مِيمُورِيز، بَايُوغْرَافِيز، أُور كِي مُومِينْتس أُوف لَايْف سْتُورِيز.',
    ipa: '/wiː ˈjuːʒuəli juːz ðə pɑːst ˈsɪmpl tuː næˈreɪt ɪˈvɛnts frəm ðə pɑːst wɛn ˈʃɛərɪŋ ˈpɜːrsənl ˈmɛməriz, baɪˈɒɡrəfiz, ɔːr kiː ˈmoʊmənts əv laɪf ˈstɔːriz/',
    context: 'المعنى: نستعمل الماضي البسيط لسرد السيرة. | الهدف: الزمن المناسب للسيرة | يخدم: Grammar / Oral',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 2 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l19_c6',
    num: '[6]',
    en: 'What happened next? is a question that keeps a story moving forward and encourages speakers to continue telling their life events clearly.',
    ar: 'سؤال ماذا حدث بعد ذلك؟ يبقي القصة تتحرك إلى الأمام ويشجع المتحدثين على مواصلة سرد أحداث حياتهم بوضوح.',
    nhqra: 'وُوت هَاپِينْد نِيكْسْت؟ إِز إِ كْوِيسْتْشَن ذَات كِيپْس إِ سْتُورِي مُوڤِينغ فُورْوَارْد آنْد إِنْكَارِيجِيز سْپِيكَرْز تُو كُونْتِينْيُو تِيلِينغ ذِير لَايْف إِيڤِينْتس كْلِيرْلِي.',
    ipa: '/wɒt ˈhæpənd nɛkst? ɪz ə ˈkwɛstʃən ðæt kiːps ə ˈstɔːri ˈmuːvɪŋ ˈfɔːrwərd ænd ɪnˈkʌrɪdʒɪz ˈspiːkərz tuː kənˈtɪnjuː ˈtɛlɪŋ ðɛər laɪf ɪˈvɛnts ˈklɪərli/',
    context: 'المعنى: سؤال What happened next? يبقي التتابع السردي. | الهدف: جملة تواصلية سردية | يخدم: Oral Expression (CEO)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 2 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l19_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and infer: What kind of man was the grandfather? Give two clues from the text.',
    en: 'When my grandfather lost his farm because of the long drought, he decided to move his family to the capital. He hoped to find work there and to give his children a better education and a healthier life. His brother stayed in the village and continued to work the dry land, but the family never regretted their difficult decision.',
    ar: 'عندما فقد جدي مزرعته بسبب الجفاف الطويل، قرر أن ينقل عائلته إلى العاصمة. كان يأمل أن يجد عملًا هناك وأن يمنح أبناءه تعليمًا أفضل وحياة أنظف. وبقي أخوه في القرية وواصل عمله في الأرض اليابسة، لكن العائلة لم تندم أبدًا على قرارها الصعب.',
    nhqra: 'وِين مَاي غْرَانْدْفَاذَر لُوسْت هِيز فـَارْم بِيكُوز أُوف ذَا لُونغ دْرَاوْت...',
    ipa: '/wɛn maɪ ˈɡrænfɑːðər lɒst hɪz fɑːrm bɪˈkɒz əv ðə lɒŋ draʊt.../',
    paragraph: 'When my grandfather lost his farm because of the long drought, he decided to move his family to the capital. He hoped to find work there and to give his children a better education and a healthier life. His brother stayed in the village and continued to work the dry land, but the family never regretted their difficult decision.',
    context: 'الجملة التمهيدية: Read the paragraph and infer: What kind of man was the grandfather? Give two clues from the text. • (59 كلمة) | الهدف: استنتاج صفات الجد والشجاعة والحرص على العائلة من دلائل النص | يخدم: CEO (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 2 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l19_c8',
    num: '[8]',
    introSentence: 'Read the beginning of the life story and predict: What will happen next?',
    en: 'Leila was born in a small mountain village in nineteen eighty. As a child, she walked five kilometres every day to reach the nearest school. Her teachers quickly noticed that she was very intelligent, and one of them gave her extra books to read at home. Everyone in the village expected her to become a teacher, but her real dream was much bigger than that.',
    ar: 'وُلدت ليلى في قرية جبلية صغيرة سنة 1980. وفي طفولتها كانت تمشي خمسة كيلومترات كل يوم للوصول إلى أقرب مدرسة. ولاحظ أساتذتها بسرعة أنها ذكية جدًا، وأعطاها أحدهم كتبًا إضافية تقرؤها في البيت. وكان الجميع في القرية يتوقعون أن تصبح معلمة، لكن حلمها الحقيقي كان أكبر من ذلك بكثير.',
    nhqra: 'لَيْلَى وُوز بُورْن إِن إِ سْمُول مَاوْنْتِين ڤِيلِيج إِن نَايْنْتِين إِيتِي...',
    ipa: '/ˈleɪlə wɒz bɔːrn ɪn ə smɔːl ˈmaʊntn ˈvɪlɪdʒ ɪn ˌnaɪnˈtiːn ˈeɪti.../',
    paragraph: 'Leila was born in a small mountain village in nineteen eighty. As a child, she walked five kilometres every day to reach the nearest school. Her teachers quickly noticed that she was very intelligent, and one of them gave her extra books to read at home. Everyone in the village expected her to become a teacher, but her real dream was much bigger than that.',
    context: 'الجملة التمهيدية: Read the beginning of the life story and predict: What will happen next? • (65 كلمة) | الهدف: قراءة بداية قصة حياة والتنبؤ بما سيحدث لاحقاً | يخدم: CEO (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 2 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson19: Lesson = {
  id: 'l1s2_w7_l19',
  name: 'الدرس 19 (الأسبوع 7 / الحصة 2): Listening — الاستنتاج والتنبؤ + Oral — قصص الحياة',
  category: 'English Licence • L1 • S2',
  icon: '🔍',
  description: 'مهارات الاستماع الشفهي المتقدمة (Inference & Prediction) وسرد قصص الحياة (Life Stories): استنتاج الحقائق والمشاعر غير المصرح بها من دلائل وسياق النص، والتنبؤ بالأحداث والتحقق منها أثناء الاستماع، ورواية السيرة الشخصية بالترتيب الزمني والماضي البسيط.',
  academicModule: 'Compréhension and Oral Expression (CEO)',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'استخدام الماضي البسيط في سرد السيرة الذاتية والشخصية، وصيغ التنبؤ والاستنتاج (clues, infer, predict).',
  practiceTip: 'استمع للنص وتنبأ بنهايته قبل القراءة، واستنتج صفات الشخصية مدعومة بقرينتين من النص.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson19Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 20 (الأسبوع 7 / الحصة 3): Oral — النصيحة والتعليمات (Advice and Instructions)
 * المرجع المعتمد: CEO (S2) — Giving advice; Giving instructions
 * =========================================================================
 */
const lesson20Cards: CardItem[] = [
  {
    id: 'l1s2_w7_l20_c1',
    num: '[1]',
    en: 'We give advice to help someone solve a problem or make a decision when a friend faces stress, uncertainty, or a difficult choice.',
    ar: 'نقدم النصيحة لمساعدة أحد على حل مشكلة أو اتخاذ قرار عندما يواجه صديق توترًا أو حيرةً أو اختيارًا صعبًا.',
    nhqra: 'وِي غِيڤ أَدْڤَايْس تُو هِيلْپ سَامْوَان سُولْڤ إِ پْرُوبْلِيم أُور مِيك إِ دِيسِيجَن وِين إِ فْرِينْد فِيسِيز سْتْرِيس، أَنْسِيرْتِنْتِي، أُور إِ دِيفِيكَالْت تْشُويْس.',
    ipa: '/wiː ɡɪv ədˈvaɪs tuː hɛlp ˈsʌmwʌn sɒlv ə ˈprɒbləm ɔːr meɪk ə dɪˈsɪʒn wɛn ə frɛnd ˈfeɪsɪz strɛs, ʌnˈsɜːrtnti, ɔːr ə ˈdɪfɪkəlt tʃɔɪs/',
    context: 'المعنى: نقدم النصيحة لحل مشكلة أو اتخاذ قرار. | الهدف: وظيفة تقديم النصيحة | يخدم: CEO (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 3 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l20_c2',
    num: '[2]',
    en: 'You should see a doctor gives advice with the modal should in a polite, direct sentence that recommends helpful action for better health.',
    ar: 'جملة You should see a doctor تنصح باستعمال should في جملة مهذبة ومباشرة توصي بإجراء مفيد لصحة أفضل.',
    nhqra: 'يُو شُود سِي إِ دُو كْتُور غِيڤْز أَدْڤَايْس وِيذ ذَا مُودَال شُود إِن إِ پُولَايْت، دَايْرِيكْت سِينْتِينس ذَات رِيكُومِينْدز هِيلْپْفُول آكْشَن فُور بِيتَر هِيلْث.',
    ipa: '/juː ʃʊd siː ə ˈdɒktər ɡɪvz ədˈvaɪs wɪð ðə ˈmoʊdl ʃʊd ɪn ə pəˈlaɪt, dəˈrɛkt ˈsɛntəns ðæt ˌrɛkəˈmɛndz ˈhɛlpfl ˈækʃn fɔːr ˈbɛtər hɛlθ/',
    context: 'المعنى: You should see a doctor تقدم نصيحة بـ should. | الهدف: النصيحة بـ should | يخدم: Grammar / CEO',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 3 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l20_c3',
    num: '[3]',
    en: 'Why don’t you take a short break? gives friendly advice in a simple form to help a tired classmate relax and regain focus.',
    ar: 'جملة Why don’t you take a short break? تنصح بصيغة ودية بسيطة لمساعدة زميل متعب على الاسترخاء واستعادة التركيز.',
    nhqra: 'وَاي دُونْت يُو تِيك إِ شُورْت بْرِيك؟ غِيڤْز فْرِينْدْلِي أَدْڤَايْس إِن إِ سِيمْپِل فُورْم تُو هِيلْپ إِ تَايَرْد كْلَاسْمِيت رِيلَاكْس آنْد رِيغِين فُوكَس.',
    ipa: '/waɪ doʊnt juː teɪk ə ʃɔːrt breɪk? ɡɪvz ˈfrɛndli ədˈvaɪs ɪn ə ˈsɪmpl fɔːrm tuː hɛlp ə ˈtaɪərd ˈklɑːsmeɪt rɪˈlæks ænd rɪˈɡeɪn ˈfoʊkəs/',
    context: 'المعنى: Why don’t you... تنصح بصيغة ودية بسيطة. | الهدف: صيغة النصيحة الودية | يخدم: Oral Expression (CEO)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 3 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l20_c4',
    num: '[4]',
    en: 'Instructions tell us the steps to do something in the correct order so that anyone following the directions achieves the expected result safely.',
    ar: 'التعليمات تخبرنا بخطوات فعل شيء بترتيب صحيح حتى يحقق أي شخص يتبع التوجيهات النتيجة المتوقعة بأمان.',
    nhqra: 'إِنْسْتْرَاكْشَنْز تِيل آس ذَا سْتِيپْس تُو دُو سَامْثِينغ إِن ذَا كُورِيكْت أُورْدَر سُو ذَات إِنِيوَان فُولُوئِينغ ذَا دَايْرِيكْشَنْز أَتْشِيڤْز ذِي إِكْسْپِيكْتِد رِيزَالْت سِيفْلِي.',
    ipa: '/ɪnˈstrʌkʃnz tɛl ʌs ðə stɛps tuː duː ˈsʌmθɪŋ ɪn ðə kəˈrɛkt ˈɔːrdər soʊ ðæt ˈɛniwʌn ˈfɒloʊɪŋ ðə dəˈrɛkʃnz əˈtʃiːvz ðiː ɪkˈspɛktɪd rɪˈzʌlt ˈseɪfli/',
    context: 'المعنى: التعليمات تخبرنا بالخطوات بالترتيب الصحيح. | الهدف: وظيفة التعليمات | يخدم: CEO (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 3 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l20_c5',
    num: '[5]',
    en: 'Sequence words like first, then, and finally organize our instructions clearly so listeners know which action comes at the start, middle, and end.',
    ar: 'أدوات التسلسل مثل first وthen وfinally تنظم تعليماتنا بوضوح ليعرف المستمعون أي خطوة تأتي في البداية والوسط والنهاية.',
    nhqra: 'سِيكْوِينس وُورْدز لَايْك فِيرْسْت، ذِين، آنْد فَاينَالِي أُورْغَانَايْز أُور إِنْسْتْرَاكْشَنْز كْلِيرْلِي سُو لِيسِنَرْز نُو وِيتْش آكْشَن كَامْز آت ذَا سْتَارْت، مِيدِل، آنْد إِنْد.',
    ipa: '/ˈsiːkwəns wɜːrdz laɪk fɜːrst, ðɛn, ænd ˈfaɪnəli ˈɔːrɡənaɪz ˈaʊər ɪnˈstrʌkʃnz ˈklɪərli soʊ ˈlɪsnərz noʊ wɪtʃ ˈækʃn kʌmz æt ðə stɑːrt, ˈmɪdl, ænd ɛnd/',
    context: 'المعنى: أدوات التسلسل تنظم خطوات التعليمات. | الهدف: أدوات التسلسل والترتيب | يخدم: CEO (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 3 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l20_c6',
    num: '[6]',
    en: 'Could you show me how to do it, please? asks for instructions politely when we need clear step by step guidance from someone.',
    ar: 'جملة Could you show me how to do it, please? تطلب التعليمات بتهذيب عندما نحتاج إلى إرشاد واضح خطوة بخطوة من شخص ما.',
    nhqra: 'كُود يُو شُو مِي هَاو تُو دُو إِت، پْلِيز؟ آسْكْس فُور إِنْسْتْرَاكْشَنْز پُولَايْتْلِي وِين وِي نِيد كْلِير سْتِيپ بَاي سْتِيپ غَايْدَانْس فْرُوم سَامْوَان.',
    ipa: '/kʊd juː ʃoʊ miː haʊ tuː duː ɪt, pliːz? ɑːsks fɔːr ɪnˈstrʌkʃnz pəˈlaɪtli wɛn wiː niːd klɪər stɛp baɪ stɛp ˈɡaɪdəns frəm ˈsʌmwʌn/',
    context: 'المعنى: Could you show me... تطلب التعليمات بتهذيب. | الهدف: طلب التعليمات المهذب | يخدم: Oral Communication',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 3 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l20_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and find the three pieces of advice; say what problem each one solves.',
    en: 'My friend Omar feels very tired before his examinations. First, sleep at least eight hours every night. Second, take short breaks between study sessions. Third, drink more water and eat healthy food during the revision week. If he follows this simple plan, he will arrive at the examination hall relaxed and ready. His mother was happy to see him calm and confident again.',
    ar: 'يشعر صديقي عمر بتعب شديد قبل امتحاناته. أولًا: نم ثماني ساعات على الأقل كل ليلة. ثانيًا: خذ فترات راحة قصيرة بين حصص المذاكرة. ثالثًا: اشرب ماء أكثر وكل طعامًا صحيًا خلال أسبوع المراجعة. وإذا اتبع هذه الخطة البسيطة، سيصل إلى قاعة الامتحان مرتاحًا ومستعدًا. وكانت أمه سعيدة برؤيته هادئًا وواثقًا من جديد.',
    nhqra: 'مَاي فْرِينْد عُمَر فِيلْز ڤِيرِي تَايَرْد بِيفُور هِيز إِغْزَامِينِيشَنْز...',
    ipa: '/maɪ frɛnd ˈoʊmɑːr fiːlz ˈvɛri ˈtaɪərd bɪˈfɔːr hɪz ɪɡˌzæmɪˈneɪʃnz.../',
    paragraph: 'My friend Omar feels very tired before his examinations. First, sleep at least eight hours every night. Second, take short breaks between study sessions. Third, drink more water and eat healthy food during the revision week. If he follows this simple plan, he will arrive at the examination hall relaxed and ready. His mother was happy to see him calm and confident again.',
    context: 'الجملة التمهيدية: Read the paragraph and find the three pieces of advice; say what problem each one solves. • (64 كلمة) | الهدف: فقرة استخراج النصائح الثلاث وتحديد المشكلة التي تعالجها | يخدم: CEO (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 3 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w7_l20_c8',
    num: '[8]',
    introSentence: 'The steps below are in the wrong order. Number them from one to four, and add first, then, and finally.',
    en: 'Here are four sentences about cooking eggs, but they are not in the correct order. Boil the water for eight minutes. Peel the eggs carefully and serve them with a little salt. Place the eggs in a pot of cold water. Remove the eggs and put them in cold water. Write the correct order in your notebook, then read the full instructions aloud with a partner.',
    ar: 'إليك أربع جمل عن طبخ البيض، لكنها ليست بالترتيب الصحيح. اغلِ الماء ثماني دقائق. اقشر البيض بعناية وقدمه مع قليل من الملح. ضع البيض في قدر من الماء البارد. أخرج البيض وضعه في ماء بارد. اكتب الترتيب الصحيح في كراسك، ثم اقرأ التعليمات كاملة بصوت عالٍ مع شريكك.',
    nhqra: 'هِير آر فُور سِينْتِينسِيز أَبَاوْت كُوكِينغ إِيغْز، بَات ذِي آر نُوت إِن ذَا كُورِيكْت أُورْدَر...',
    ipa: '/hɪər ɑːr fɔːr ˈsɛntənsɪz əˈbaʊt ˈkʊkɪŋ ɛɡz, bʌt ðeɪ ɑːr nɒt ɪn ðə kəˈrɛkt ˈɔːrdər.../',
    paragraph: 'Here are four sentences about cooking eggs, but they are not in the correct order. Boil the water for eight minutes. Peel the eggs carefully and serve them with a little salt. Place the eggs in a pot of cold water. Remove the eggs and put them in cold water. Write the correct order in your notebook, then read the full instructions aloud with a partner.',
    context: 'الجملة التمهيدية: The steps below are in the wrong order. Number them from one to four, and add first, then, and finally. • (65 كلمة) | الهدف: فقرة ترتيب خطوات التعليمات وإضافة أدوات التسلسل | يخدم: CEO (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 7 • الحصة 3 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson20: Lesson = {
  id: 'l1s2_w7_l20',
  name: 'الدرس 20 (الأسبوع 7 / الحصة 3): Oral — النصيحة والتعليمات (Advice and Instructions)',
  category: 'English Licence • L1 • S2',
  icon: '💡',
  description: 'تقديم النصيحة والتعليمات الإرشادية (Advice & Instructions): توظيف صيغ النصح (should / Why don\'t you / If I were you) لحل المشكلات، وإعطاء تعليمات مرتبة وواضحة باستخدام أدوات التسلسل والربط الزمني (first, second, then, finally).',
  academicModule: 'Compréhension and Oral Expression (CEO)',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'صيغ إعطاء النصيحة المهذبة، وأفعال الأمر الإرشادية (Imperatives) مع أدوات التسلسل المنطقي.',
  practiceTip: 'قدّم نصائح لصديق يعاني من التوتر قبل الامتحان، ثم رتّب خطوات الوصفة وأعد قراءتها بصوت واضح.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson20Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 21 (الأسبوع 8 / الحصة 1): Writing — الفقرة التفسيرية والمقارنة + تثبيت آداب الكتابة
 * المرجع المعتمد: CWE (S2) — Expositive paragraph; Comparison paragraph; Mechanics of writing
 * =========================================================================
 */
const lesson21Cards: CardItem[] = [
  {
    id: 'l1s2_w8_l21_c1',
    num: '[1]',
    en: 'An expository paragraph explains or informs the reader about one topic using clear facts, helpful examples, and careful organization without unnecessary opinions.',
    ar: 'الفقرة التفسيرية تشرح أو تُعلم القارئ بموضوع واحد باستخدام حقائق واضحة وأمثلة مفيدة وتنظيم دقيق دون آراء غير ضرورية.',
    nhqra: 'آن إِكْسْپُوزِيتُورِي پـَارَاغْرَاف إِكْسْپْلِينْز أُور إِنْفُورْمْز ذَا رِيدَر أَبَاوْت وَان تُوپِيك يُوزِينغ كْلِير فَاكْتس، هِيلْپْفُول إِغْزَامْپِلْز، آنْد كِيرْفُول أُورْغَانَايْزِيشَن وِيذَاوْت أَنِّيسِيسَرِي أُوپِينْيُونْز.',
    ipa: '/ən ɪkˈspɒzɪtəri ˈpærəɡrɑːf ɪkˈspleɪnz ɔːr ɪnˈfɔːrmz ðə ˈriːdər əˈbaʊt wʌn ˈtɒpɪk ˈjuːzɪŋ klɪər fækts, ˈhɛlpfl ɪɡˈzɑːmplz, ænd ˈkɛərfl ˌɔːrɡənaɪˈzeɪʃn wɪˈðaʊt ʌnˈnɛsəsəri əˈpɪnjənz/',
    context: 'المعنى: الفقرة التفسيرية تشرح أو تُعلم بموضوع واحد. | الهدف: تعريف Expository paragraph | يخدم: CWE (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 1 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l21_c2',
    num: '[2]',
    en: 'A comparison paragraph shows the similarities and differences between two things so readers can evaluate both subjects fairly using clear signal words.',
    ar: 'فقرة المقارنة تُظهر أوجه الشبه والاختلاف بين شيئين حتى يتمكن القراء من تقييم كلا الموضوعين بإنصاف باستخدام كلمات إشارة واضحة.',
    nhqra: 'إِ كُومْپَارِيسُون پـَارَاغْرَاف شُوز ذَا سِيمِيلَارِيتِيز آنْد دِيفِرِينْسِيز بِيْتْوِين تُو ثِينْغْز سُو رِيدَرْز كَان إِيڤَالْيُوِيت بُوث سَابْجِيكْتس فِيرْلِي يُوزِينغ كْلِير سِيغْنَال وُورْدز.',
    ipa: '/ə kəmˈpærɪsn ˈpærəɡrɑːf ʃoʊz ðə ˌsɪməˈlærətiz ænd ˈdɪfrənsɪz bɪˈtwiːn tuː θɪŋz soʊ ˈriːdərz kæn ɪˈvæljueɪt boʊθ ˈsʌbdʒɪkts ˈfɛərli ˈjuːzɪŋ klɪər ˈsɪɡnəl wɜːrdz/',
    context: 'المعنى: فقرة المقارنة توضح أوجه الشبه والاختلاف. | الهدف: تعريف Comparison paragraph | يخدم: CWE (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 1 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l21_c3',
    num: '[3]',
    en: 'We use words like both, similar, and alike to show similarities clearly when two objects, habits, or study methods share common features.',
    ar: 'نستعمل both وsimilar وalike لإظهار أوجه الشبه بوضوح عندما يشترك شيئان أو عادتان أو طريقتا مذاكرة في سمات مشتركة.',
    nhqra: 'وِي يُوز وُورْدز لَايْك بُوث، سِيمِيلَار، آنْد أَلَايْك تُو شُو سِيمِيلَارِيتِيز كْلِيرْلِي وِين تُو أُوبْجِيكْتس، هَابِيتس، أُور سْتَادِي مِيثُودز شِير كُومُون فِيتْشَرْز.',
    ipa: '/wiː juːz wɜːrdz laɪk boʊθ, ˈsɪmələr, ænd əˈlaɪk tuː ʃoʊ ˌsɪməˈlærətiz ˈklɪərli wɛn tuː ˈɒbdʒɪkts, ˈhæbɪts, ɔːr ˈstʌdi ˈmɛθədz ʃɛər ˈkɒmən ˈfiːtʃərz/',
    context: 'المعنى: نستعمل both وsimilar وalike للتشابه. | الهدف: أدوات التشابه | يخدم: CWE (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 1 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l21_c4',
    num: '[4]',
    en: 'We use words like but, however, and unlike to show clear differences whenever we highlight distinct features between two ideas or things.',
    ar: 'نستعمل but وhowever وunlike لإظهار اختلافات واضحة كلما أبرزنا السمات المتمايزة بين فكرتين أو شيئين.',
    nhqra: 'وِي يُوز وُورْدز لَايْك بَات، هَاوْإِڤَر، آنْد أَنْلَايْك تُو شُو كْلِير دِيفِرِينْسِيز وِينِيڤَر وِي هَايْلَايْت دِيسْتِينْكْت فِيتْشَرْز بِيْتْوِين تُو آيْدِياز أُور ثِينْغْز.',
    ipa: '/wiː juːz wɜːrdz laɪk bʌt, haʊˈɛvər, ænd ʌnˈlaɪk tuː ʃoʊ klɪər ˈdɪfrənsɪz wɛnˈɛvər wiː ˈhaɪlaɪt dɪˈstɪŋkt ˈfiːtʃərz bɪˈtwiːn tuː aɪˈdɪəz ɔːr θɪŋz/',
    context: 'المعنى: نستعمل but وhowever وunlike للتباين. | الهدف: أدوات التباين | يخدم: CWE (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 1 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l21_c5',
    num: '[5]',
    en: 'Facts and examples make an expositive paragraph clear and convincing because real evidence supports the topic sentence and helps readers trust the explanation.',
    ar: 'الحقائق والأمثلة تجعل الفقرة التفسيرية واضحة ومقنعة لأن الأدلة الواقعية تدعم جملة الموضوع وتساعد القراء على الوثوق بالشرح.',
    nhqra: 'فَاكْتس آنْد إِغْزَامْپِلْز مِيك آن إِكْسْپُوزِيتِيڤ پـَارَاغْرَاف كْلِير آنْد كُونْڤِينْسِينغ بِيكُوز رِيل إِيڤِيدِينْس سَاپُورْتس ذَا تُوپِيك سِينْتِينس آنْد هِيلْپْس رِيدَرْز تْرَاسْت ذِي إِكْسْپْلَانِيشَن.',
    ipa: '/fækts ænd ɪɡˈzɑːmplz meɪk ən ɪkˈspɒzətɪv ˈpærəɡrɑːf klɪər ænd kənˈvɪnsɪŋ bɪˈkɒz rɪəl ˈɛvɪdəns səˈpɔːrts ðə ˈtɒpɪk ˈsɛntəns ænd hɛlps ˈriːdərz trʌst ðiː ˌɛkspləˈneɪʃn/',
    context: 'المعنى: الحقائق والأمثلة تدعم الفقرة التفسيرية. | الهدف: الدعم بالأدلة والحقائق | يخدم: CWE (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 1 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l21_c6',
    num: '[6]',
    en: 'A final sentence can summarize the explanation or give a short conclusion, reinforcing the main idea clearly as the paragraph comes to a close.',
    ar: 'الجملة الأخيرة يمكن أن تلخص الشرح أو تعطي خاتمة قصيرة، معززةً الفكرة الرئيسية بوضوح مع اقتراب الفقرة من نهايتها.',
    nhqra: 'إِ فَاينَال سِينْتِينس كَان سَامَرَايْز ذِي إِكْسْپْلَانِيشَن أُور غِيڤ إِ شُورْت كُونْكْلُوجَن، رِيئِينْفُورْسِينغ ذَا مِين آيْدِيا كْلِيرْلِي آز ذَا پـَارَاغْرَاف كَامْز تُو إِ كْلُوز.',
    ipa: '/ə ˈfaɪnl ˈsɛntəns kæn ˈsʌməraɪz ðiː ˌɛkspləˈneɪʃn ɔːr ɡɪv ə ʃɔːrt kənˈkluːʒn, ˌriːɪnˈfɔːrsɪŋ ðə meɪn aɪˈdɪə ˈklɪərli æz ðə ˈpærəɡrɑːf kʌmz tuː ə kloʊz/',
    context: 'المعنى: الجملة الختامية تلخص الشرح أو تعطي خلاصة. | الهدف: الخاتمة في الفقرة | يخدم: CWE (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 1 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l21_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and say: is it expository or comparison? Underline the signal words.',
    en: 'City buses and private cars both carry people to work, but they are very different. Buses are cheaper and carry many passengers, while private cars are faster and more comfortable. However, private cars pollute more and add to the traffic in the crowded city centre. For these reasons, many students prefer the bus for daily travel and keep the car for family trips.',
    ar: 'تنقل حافلات المدينة والسيارات الخاصة الناس إلى العمل معًا، لكنهما مختلفتان جدًا. الحافلات أرخص وتحمل ركابًا كثر في آن واحد، بينما السيارات الخاصة أسرع وأكثر راحة. ومع ذلك، تلوث السيارات الخاصة أكثر وتزيد الازدحام في وسط المدينة المزدحم. ولهذه الأسباب يفضل كثير من الطلبة الحافلة للتنقل اليومي ويبقون السيارة للرحلات العائلية.',
    nhqra: 'سِيتِي بَاسِيز آنْد پْرَايڤِيت كَارْز بُوث كَارِي پِيرْسَنْز تُو وِيرْك...',
    ipa: '/ˈsɪti ˈbʌsɪz ænd ˈpraɪvət kɑːrz boʊθ ˈkæri ˈpiːpl tuː wɜːrk.../',
    paragraph: 'City buses and private cars both carry people to work, but they are very different. Buses are cheaper and carry many passengers, while private cars are faster and more comfortable. However, private cars pollute more and add to the traffic in the crowded city centre. For these reasons, many students prefer the bus for daily travel and keep the car for family trips.',
    context: 'الجملة التمهيدية: Read the paragraph and say: is it expository or comparison? Underline the signal words. • (65 كلمة) | الهدف: فقرة المقارنة واستخراج أدوات الإشارة (both, but, while, however) | يخدم: CWE (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 1 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l21_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and find one fact and one example that support the main idea.',
    en: 'Learning a foreign language gives students many advantages. First, it improves memory and concentration in all school subjects. For example, our teacher asks us to learn ten new words every week and use them in short sentences. Second, it opens the door to international universities and better jobs in the future. For this reason, we practise English every day in class and at home.',
    ar: 'يمنح تعلم لغة أجنبية الطلبة مزايا كثيرة. أولًا، يحسن الذاكرة والتركيز في كل المواد الدراسية. فمثلًا، يطلب منا أستاذنا تعلم عشر كلمات جديدة كل أسبوع واستعمالها في جمل قصيرة. ثانيًا، يفتح الباب أمام الجامعات الدولية ووظائف أفضل في المستقبل. ولهذا نتدرب على الإنجليزية كل يوم في القسم وفي البيت.',
    nhqra: 'لِيرْنِينغ إِ فُورِين لَانْغْوِيدْج غِيڤْز سْتْيُودَنْتس مَانِي أَدْڤَانْتِيجِيز...',
    ipa: '/ˈlɜːrnɪŋ ə ˈfɒrən ˈlæŋɡwɪdʒ ɡɪvz ˈstjuːdənts ˈmɛni ədˈvɑːntɪdʒɪz.../',
    paragraph: 'Learning a foreign language gives students many advantages. First, it improves memory and concentration in all school subjects. For example, our teacher asks us to learn ten new words every week and use them in short sentences. Second, it opens the door to international universities and better jobs in the future. For this reason, we practise English every day in class and at home.',
    context: 'الجملة التمهيدية: Read the paragraph and find one fact and one example that support the main idea. • (67 كلمة) | الهدف: فقرة تفسيرية مع استخراج حقيقة ومثال داعم | يخدم: CWE (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 1 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson21: Lesson = {
  id: 'l1s2_w8_l21',
  name: 'الدرس 21 (الأسبوع 8 / الحصة 1): Writing — الفقرة التفسيرية والمقارنة + تثبيت آداب الكتابة',
  category: 'English Licence • L1 • S2',
  icon: '⚖️',
  description: 'كتابة الفقرة التفسيرية وفقرة المقارنة (Expository & Comparison Paragraphs): استخدام أدوات الشبه (both, similar, alike) وأدوات التباين (but, however, unlike)، مع دعم التفسير بالحقائق والأمثلة الدقيقة وتثبيت قواعد الترقيم والأحرف الكبيرة.',
  academicModule: 'Comprehension & Written Expression (CWE)',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'روابط التشابه والتباين (Signal words: both, while, however, unlike)، وبنية الفقرة التفسيرية المدعمة بالأمثلة.',
  practiceTip: 'اقرأ الفقرتين وحدد أدوات المقارنة، واكتب فقرة من 5 جمل تقارن فيها بين وسيلتين للمذاكرة.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson21Cards,
  ...L1_S2_SCOPE
};

/**
 * =========================================================================
 * S2 — الدرس 22 (الأسبوع 8 / الحصة 2): Phonetics — مجموعات السواكن والمقاطع الصامتة + مراجعة S2 الصوتية
 * المرجع المعتمد: Phonetics (S2) — Consonant clusters; Syllabic consonants; Review
 * =========================================================================
 */
const lesson22Cards: CardItem[] = [
  {
    id: 'l1s2_w8_l22_c1',
    num: '[1]',
    en: 'A consonant cluster is a group of two or more consonants together, like str in street, pronounced smoothly without inserting an extra vowel.',
    ar: 'مجموعة السواكن مجموعة من ساكنين أو أكثر معًا، مثل str في street، تُنطق بسلاسة دون إدخال صوت متحرك إضافي.',
    nhqra: 'إِ كُونْسُونَانْت كْلَاسْتَر إِز إِ غْرُوپ أُوف تُو أُور مُور كُونْسُونَانْتس تُوغِيذَر، لَايْك إِس-تِي-آر إِن سْتْرِيت، پْرُونَاوْنْسْد سْمُوذْلِي وِيذَاوْت إِنْسِيرْتِينغ آن إِكْسْتْرَا ڤَاوِل.',
    ipa: '/ə ˈkɒnsənənt ˈklʌstər ɪz ə ɡruːp əv tuː ɔːr mɔːr ˈkɒnsənənts təˈɡɛðər, laɪk ɛs tiː ɑːr ɪn striːt, prəˈnaʊnst ˈsmuːðli wɪˈðaʊt ɪnˈsɜːrtɪŋ ən ˈɛkstrə ˈvaʊəl/',
    context: 'المعنى: مجموعة السواكن تتكون من حرفين صامتين أو أكثر متجاورين. | الهدف: تعريف Consonant cluster | يخدم: Phonetics (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 2 • بطاقة 1',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l22_c2',
    num: '[2]',
    en: 'English allows clusters at the beginning and at the end of words, requiring careful tongue and lip movement so every consonant remains audible.',
    ar: 'تسمح الإنجليزية بالمجموعات في أول الكلمة وفي آخرها، مما يتطلب حركة دقيقة للسان والشفتين حتى يظل كل حرف ساكن مسموعًا.',
    nhqra: 'إِنْغْلِيش أَلَاوْز كْلَاسْتَرْز آت ذَا بِیغِينِينغ آنْد آت ذِي إِنْد أُوف وُورْدز، رِيكْوَايَرِينغ كِيرْفُول تَانْغ آنْد لِيپ مُوڤْمِينْت سُو إِيڤْرِي كُونْسُونَانْت رِيمِينْز أُودِيبِل.',
    ipa: '/ˈɪŋɡlɪʃ əˈlaʊz ˈklʌstərz æt ðə bɪˈɡɪnɪŋ ænd æt ðiː ɛnd əv wɜːrdz, rɪˈkwaɪərɪŋ ˈkɛərfl tʌŋ ænd lɪp ˈmuːvmənt soʊ ˈɛvri ˈkɒnsənənt rɪˈmeɪnz ˈɔːdəbl/',
    context: 'المعنى: تسمح الإنجليزية بالمجموعات الساكنة أول الكلمة وآخرها. | الهدف: مواضع المجموعات | يخدم: Phonetics (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 2 • بطاقة 2',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l22_c3',
    num: '[3]',
    en: 'The word street begins with str, and the word months ends with nths, giving students clear examples of initial and final consonant clusters.',
    ar: 'كلمة street تبدأ بـ str، وكلمة months تنتهي بـ nths، مما يمنح الطلبة أمثلة واضحة على المجموعات الساكنة الابتدائية والنهائية.',
    nhqra: 'ذَا وُورْد سْتْرِيت بِیغِينْز وِيذ إِس-تِي-آر، آنْد ذَا وُورْد مَانْثْس إِنْدز وِيذ إِن-تِي-إِيتْش-إِس، غِيڤِينغ سْتْيُودَنْتس كْلِير إِغْزَامْپِلْز أُوف إِينِيشَال آنْد فَاينَال كُونْسُونَانْت كْلَاسْتَرْز.',
    ipa: '/ðə wɜːrd striːt bɪˈɡɪnz wɪð ɛs tiː ɑːr, ænd ðə wɜːrd mʌnθs ɛndz wɪð ɛn tiː eɪtʃ ɛs, ˈɡɪvɪŋ ˈstjuːdənts klɪər ɪɡˈzɑːmplz əv ɪˈnɪʃl ænd ˈfaɪnl ˈkɒnsənənt ˈklʌstərz/',
    context: 'المعنى: أمثلة على المجموعات الساكنة في البداية والنهاية. | الهدف: أمثلة على المواضع | يخدم: Phonetics (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 2 • بطاقة 3',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l22_c4',
    num: '[4]',
    en: 'A syllabic consonant carries the syllable without a vowel, like the n in button, forming an unstressed beat smoothly in rapid spoken English.',
    ar: 'المقطع الصامت يحمل المقطع دون صوت متحرك، مثل n في button، مشكّلًا نبضة غير منبورة بسلاسة في الإنجليزية المنطوقة السريعة.',
    nhqra: 'إِ سِيلَابِيك كُونْسُونَانْت كَارِيز ذَا سِيلَابِل وِيذَاوْت إِ ڤَاوِل، لَايْك ذِي إِن إِن بَاتِن، فُورْمِينغ آن أَنْسْتْرِيسْد بِيت سْمُوذْلِي إِن رَاپِيد سْپُوكِن إِنْغْلِيش.',
    ipa: '/ə sɪˈlæbɪk ˈkɒnsənənt ˈkæriz ðə ˈsɪləbl wɪˈðaʊt ə ˈvaʊəl, laɪk ðiː ɛn ɪn ˈbʌtn, ˈfɔːrmɪŋ ən ʌnˈstrɛst biːt ˈsmuːðli ɪn ˈræpɪd ˈspoʊkən ˈɪŋɡlɪʃ/',
    context: 'المعنى: المقطع الصامت يشكل مقطعاً صوتياً دون حركة. | الهدف: تعريف Syllabic consonant | يخدم: Phonetics (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 2 • بطاقة 4',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l22_c5',
    num: '[5]',
    en: 'Clusters are difficult, so we practise them slowly and then faster until our pronunciation sounds natural, accurate, and effortless in everyday speech.',
    ar: 'المجموعات الساكنة صعبة، لذا نتدرب عليها ببطء ثم أسرع حتى يبدو نطقنا طبيعيًا ودقيقًا وسلسًا في الكلام اليومي.',
    nhqra: 'كْلَاسْتَرْز آر دِيفِيكَالْت، سُو وِي پْرَاكْتِيس ذِيم سْلُولِي آنْد ذِين فَاسْتَر أَنْتِيل أُور پْرُونَنْسِيِيشَن سَاوْنْدز نَاتْشُورَال، آكْيُورِيت، آنْد إِيفُورْتْلِيس إِن إِيڤْرِيدِي سْپِيتْش.',
    ipa: '/ˈklʌstərz ɑːr ˈdɪfɪkəlt, soʊ wiː ˈpræktɪs ðɛm ˈsloʊli ænd ðɛn ˈfɑːstər ənˈtɪl ˈaʊər prəˌnʌnsiˈeɪʃn saʊndz ˈnætʃrəl, ˈækjərət, ænd ˈɛfərtləs ɪn ˈɛvrideɪ spiːtʃ/',
    context: 'المعنى: نتدرب على المجموعات بتدرج من البطيء إلى السريع. | الهدف: استراتيجية النطق الصوتي | يخدم: Phonetics (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 2 • بطاقة 5',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l22_c6',
    num: '[6]',
    en: 'A cluster joins consonants together, but a syllabic consonant replaces a vowel as the peak of an unstressed syllable in natural speech.',
    ar: 'المجموعة تجمع السواكن معًا، أما المقطع الصامت فيحل محل صوت متحرك بوصفه نواة مقطع غير منبور في الكلام الطبيعي.',
    nhqra: 'إِ كْلَاسْتَر جُويْنْز كُونْسُونَانْتس تُوغِيذَر، بَات إِ سِيلَابِيك كُونْسُونَانْت رِيپْلِيسِيز إِ ڤَاوِل آز ذَا پِيك أُوف آن أَنْسْتْرِيسْد سِيلَابِل إِن نَاتْشُورَال سْپِيتْش.',
    ipa: '/ə ˈklʌstər dʒɔɪnz ˈkɒnsənənts təˈɡɛðər, bʌt ə sɪˈlæbɪk ˈkɒnsənənt rɪˈpleɪsɪz ə ˈvaʊəl æz ðə piːk əv ən ʌnˈstrɛst ˈsɪləbl ɪn ˈnætʃrəl spiːtʃ/',
    context: 'المعنى: المجموعة تجمع السواكن والمقطع الصامت يحل محل الحركة. | الهدف: المقارنة بين الظاهرتين الصوتيتين | يخدم: Phonetics (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 2 • بطاقة 6',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l22_c7',
    num: '[7]',
    introSentence: 'Read the paragraph and find the words that begin or end with consonant clusters.',
    en: 'My friend Frank plays in the street every spring morning. He likes sports like basketball and football, and last month he helped me fix the broken lock on my front door. When we finish playing, we sometimes buy fresh bread from the small bakery next to the old bridge on our way home. We walk together at the end of the day.',
    ar: 'صديقي فرانك يلعب في الشارع كل صباح ربيع. يحب الرياضات مثل كرة السلة وكرة القدم، وفي الشهر الماضي ساعدني في إصلاح القفل المكسور على بابي الأمامي. وعندما ننتهي من اللعب، نشتري أحيانًا خبزًا طازجًا من المخبز الصغير بجوار الجسر القديم في طريق عودتنا إلى البيت. ونمشي معًا في نهاية اليوم.',
    nhqra: 'مَاي فْرِينْد فْرَانْك پْلِيز إِن ذَا سْتْرِيت إِيڤْرِي سْپْرِينغ مُورْنِينغ...',
    ipa: '/maɪ frɛnd fræŋk pleɪz ɪn ðə striːt ˈɛvri sprɪŋ ˈmɔːrnɪŋ.../',
    paragraph: 'My friend Frank plays in the street every spring morning. He likes sports like basketball and football, and last month he helped me fix the broken lock on my front door. When we finish playing, we sometimes buy fresh bread from the small bakery next to the old bridge on our way home. We walk together at the end of the day.',
    context: 'الجملة التمهيدية: Read the paragraph and find the words that begin or end with consonant clusters. • (72 كلمة) | الهدف: فقرة صيد المجموعات الساكنة (friend, Frank, plays, street, spring, sports, etc.) | يخدم: Phonetics (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 2 • فقرة 7',
    ...L1_S2_SCOPE
  },
  {
    id: 'l1s2_w8_l22_c8',
    num: '[8]',
    introSentence: 'Read the paragraph and find the syllabic consonants; then name the two new topics in this lesson.',
    en: 'At the end of the semester, our phonetics teacher plays a listening game with us. She says words like button, garden, and bottle, and we clap when we hear the syllabic consonant. This semester we studied syllables, stress, pitch, and intonation. Now clusters and syllabic consonants help us recognize all the main sounds of English words.',
    ar: 'في نهاية السداسي، تلعب أستاذة الصوتيات معنا لعبة استماع. تنطق كلمات مثل button و garden و bottle، ونصفق حين نسمع المقطع الصامت. درسنا هذا السداسي المقاطع والنبرة والطبقة الصوتية واللحن. والآن تساعدنا المجموعات والمقاطع الصامتة على التعرف على كل الأصوات الرئيسية في الكلمات الإنجليزية.',
    nhqra: 'آت ذِي إِنْد أُوف ذَا سِيمِيْسْتَر، أُور فُونِيتِيكْس تِيتْشَر پْلِيز إِ لِيسِنِينغ غِيم وِيذ آس...',
    ipa: '/æt ðiː ɛnd əv ðə sɪˈmɛstər, ˈaʊər fəˈnɛtɪks ˈtiːtʃər pleɪz ə ˈlɪsnɪŋ ɡeɪm wɪð ʌs.../',
    paragraph: 'At the end of the semester, our phonetics teacher plays a listening game with us. She says words like button, garden, and bottle, and we clap when we hear the syllabic consonant. This semester we studied syllables, stress, pitch, and intonation. Now clusters and syllabic consonants help us recognize all the main sounds of English words.',
    context: 'الجملة التمهيدية: Read the paragraph and find the syllabic consonants; then name the two new topics in this lesson. • (65 كلمة) | الهدف: فقرة كشف المقاطع الصامتة ومراجعة شاملة لمحاور الصوتيات في S2 | يخدم: Phonetics (S2)',
    academicRef: 'منهاج لسان المكيّف L1/S2 • الأسبوع 8 • الحصة 2 • فقرة 8',
    ...L1_S2_SCOPE
  }
];

export const l1s2Lesson22: Lesson = {
  id: 'l1s2_w8_l22',
  name: 'الدرس 22 (الأسبوع 8 / الحصة 2): Phonetics — مجموعات السواكن والمقاطع الصامتة + مراجعة S2 الصوتية',
  category: 'English Licence • L1 • S2',
  icon: '🔤',
  description: 'الصوتيات المتقدمة وخاتمة السداسي الثاني (Consonant Clusters & Syllabic Consonants): نطق السواكن المتجاورة في بداية ونهاية الكلمة (str, nths)، والمقاطع الصامتة (button, garden, bottle)، مع مراجعة شاملة لمحاور الصوتيات في السداسي الثاني (Syllables, Stress, Pitch, Intonation, Clusters).',
  academicModule: 'Linguistics & Phonetics',
  academicSource: 'منهاج لسان المكيّف — L1/S2 • النسخة النهائية المقفلة (جامعة أفلو 2023–2024)',
  grammarNotes: 'مجموعات السواكن (Onset and Coda clusters)، المقاطع الصامتة [n̩, l̩]، والتدرج الصوتي من البطيء إلى السريع.',
  practiceTip: 'انطق كلمات المجموعات بتدرج متسارع، وصفق عند سماع المقطع الصامت في كلمات النموذج.',
  stageTag: 'L1-S2',
  targetLevel: 'university',
  targetYear: 'L1',
  items: lesson22Cards,
  ...L1_S2_SCOPE
};

/**
 * All Active Approved Lessons for L1/S2
 * (Note: Lessons 23 & 24 are dedicated Exam and Remedial/Transition sessions and do not have training cards)
 */
export const l1s2WeekLessons: Lesson[] = [
  l1s2Lesson1,
  l1s2Lesson2,
  l1s2Lesson3,
  l1s2Lesson4,
  l1s2Lesson5,
  l1s2Lesson6,
  l1s2Lesson7,
  l1s2Lesson8,
  l1s2Lesson9,
  l1s2Lesson10,
  l1s2Lesson11,
  l1s2Lesson12,
  l1s2Lesson13,
  l1s2Lesson14,
  l1s2Lesson15,
  l1s2Lesson16,
  l1s2Lesson17,
  l1s2Lesson18,
  l1s2Lesson19,
  l1s2Lesson20,
  l1s2Lesson21,
  l1s2Lesson22
];

export const l1s2Lessons: Lesson[] = l1s2WeekLessons;
