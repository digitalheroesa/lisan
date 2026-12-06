import { CardItem, LegacyScopeMetadata } from '../types';
import { LEGACY_PROTECTION_METADATA, filterL1S1Items } from '../utils/l1s1ScopeGuard';

export interface AlphabetItem {
  letter: string;
  letterCase: string;
  sound: string;
  arSound: string;
  exampleWord: string;
  exampleTranslation: string;
  exampleSentence: string;
  exampleSentenceAr: string;
  nhqra: string;
}

export interface NumberItem {
  digit: number;
  word: string;
  arWord: string;
  sound: string;
  nhqra: string;
  sentence: string;
  sentenceAr: string;
}

export interface RhetoricVocabularyItem {
  id: string;
  word: string;
  category: string;
  nhqra: string;
  ar: string;
  example: string;
  exampleAr: string;
  exampleNhqra: string;
}

export interface RhetoricSentenceItem extends LegacyScopeMetadata {
  id: string;
  en: string;
  ar: string;
  nhqra: string;
  situation: string;
  levelCategory: 'middle' | 'secondary' | 'university' | 'daily';
  subCategory?: string; // e.g. 'science', 'lettres', 'english', 'cs', 'law', 'econ', 'general'
}

// 1. All 26 English Letters (A to Z)
export const englishAlphabetList: AlphabetItem[] = [
  {
    letter: 'A',
    letterCase: 'A a',
    sound: '/eɪ/',
    arSound: 'إِي',
    exampleWord: 'Ambition',
    exampleTranslation: 'طموح',
    exampleSentence: 'Ambition is the first step to success.',
    exampleSentenceAr: 'الطموح هو الخطوة الأولى نحو النجاح.',
    nhqra: 'أَمْبِيشَنْ إِزْ ذَا فِيرْسْتْ سْتِيبْ تُو سَكْسِيسْ'
  },
  {
    letter: 'B',
    letterCase: 'B b',
    sound: '/biː/',
    arSound: 'بِي',
    exampleWord: 'Believe',
    exampleTranslation: 'يؤمن / يثق',
    exampleSentence: 'Believe in your own potential.',
    exampleSentenceAr: 'آمِن بقدراتك وإمكاناتك.',
    nhqra: 'بِلِيڤْ إِنْ يُورْ أُونْ پُوتِنْشَلْ'
  },
  {
    letter: 'C',
    letterCase: 'C c',
    sound: '/siː/',
    arSound: 'سِي',
    exampleWord: 'Courage',
    exampleTranslation: 'شجاعة',
    exampleSentence: 'Courage speaks louder than words.',
    exampleSentenceAr: 'الشجاعة أبلغ في التعبير من الكلمات.',
    nhqra: 'كَارِيدْجْ سْپِيكْسْ لَاوْدَرْ ذَانْ وِيرْدْز'
  },
  {
    letter: 'D',
    letterCase: 'D d',
    sound: '/diː/',
    arSound: 'دِي',
    exampleWord: 'Determination',
    exampleTranslation: 'عزيمة وإصرار',
    exampleSentence: 'Determination leads to great achievements.',
    exampleSentenceAr: 'العزيمة تقود إلى إنجازات عظيمة.',
    nhqra: 'دِيتِيرْمِينَايْشَنْ لِيدْزْ تُو غْرِيتْ أَشِيڤْمِنْتْس'
  },
  {
    letter: 'E',
    letterCase: 'E e',
    sound: '/iː/',
    arSound: 'إِي',
    exampleWord: 'Eloquence',
    exampleTranslation: 'فصاحة وبلاغة',
    exampleSentence: 'Eloquence is the art of persuasive speech.',
    exampleSentenceAr: 'البلاغة هي فن الخطاب المقنع.',
    nhqra: 'إِيلُوكـوِنْسْ إِزْ ذِي آرتْ أُوفْ پِيرْسْوِيسِيڤْ سْپِيتشْ'
  },
  {
    letter: 'F',
    letterCase: 'F f',
    sound: '/ef/',
    arSound: 'إِفْ',
    exampleWord: 'Fluency',
    exampleTranslation: 'طلاقة لغوية',
    exampleSentence: 'Practice creates natural fluency.',
    exampleSentenceAr: 'الممارسة تصنع الطلاقة الطبيعية.',
    nhqra: 'پـرَاكْتِيسْ كـرِييِيتْسْ نَاتْشُرَالْ فـلُووِنْسِي'
  },
  {
    letter: 'G',
    letterCase: 'G g',
    sound: '/dʒiː/',
    arSound: 'جِي',
    exampleWord: 'Growth',
    exampleTranslation: 'نمو وتطور',
    exampleSentence: 'Continuous learning ensures continuous growth.',
    exampleSentenceAr: 'التعلم المستمر يضمن التطور المستمر.',
    nhqra: 'كُونْتِينْيُووَسْ لِيرْنِينغ إِنْشُورْز كُونْتِينْيُووَسْ غْرُوثْ'
  },
  {
    letter: 'H',
    letterCase: 'H h',
    sound: '/eɪtʃ/',
    arSound: 'إِيتْش',
    exampleWord: 'Honesty',
    exampleTranslation: 'صدق ونزاهة',
    exampleSentence: 'Honesty builds lasting trust.',
    exampleSentenceAr: 'الصدق يبني ثقة دائمة.',
    nhqra: 'أُونِيسْتِي بِلْدْزْ لَاسْتِينغ تْرَاسْتْ'
  },
  {
    letter: 'I',
    letterCase: 'I i',
    sound: '/aɪ/',
    arSound: 'آي',
    exampleWord: 'Insight',
    exampleTranslation: 'رؤية ثاقبة / بصيرة',
    exampleSentence: 'Reading provides deep intellectual insight.',
    exampleSentenceAr: 'القراءة تمنح بصيرة فكرية عميقة.',
    nhqra: 'رِيدِينغ پـرُوڤَايْدْز دِيپْ إِنْتِلِيكْتْشُوَالْ إِنْسَايْتْ'
  },
  {
    letter: 'J',
    letterCase: 'J j',
    sound: '/dʒeɪ/',
    arSound: 'جِي',
    exampleWord: 'Justice',
    exampleTranslation: 'عدالة وإنصاف',
    exampleSentence: 'Justice is the foundation of peaceful societies.',
    exampleSentenceAr: 'العدل هو أساس المجتمعات السلمية.',
    nhqra: 'جَاسْتِيسْ إِزْ ذَا فَاونْدِيشَنْ أُوفْ پِيسْفُلْ سُوسَايِتِيز'
  },
  {
    letter: 'K',
    letterCase: 'K k',
    sound: '/keɪ/',
    arSound: 'كِي',
    exampleWord: 'Knowledge',
    exampleTranslation: 'معرفة وعلم',
    exampleSentence: 'Knowledge is the greatest power.',
    exampleSentenceAr: 'المعرفة هي أعظم قوة.',
    nhqra: 'نُولِيدْجْ إِزْ ذَا غْرِيتِسْتْ پَاوَرْ'
  },
  {
    letter: 'L',
    letterCase: 'L l',
    sound: '/el/',
    arSound: 'إِلْ',
    exampleWord: 'Leadership',
    exampleTranslation: 'قيادة وتأثير',
    exampleSentence: 'True leadership inspires positive action.',
    exampleSentenceAr: 'القيادة الحقيقية تلهم العمل الإيجابي.',
    nhqra: 'تْرُو لِيدَرْشِيپْ إِنْسْپَايَرْز پُوزِيتِيڤْ آكْشَنْ'
  },
  {
    letter: 'M',
    letterCase: 'M m',
    sound: '/em/',
    arSound: 'إِمْ',
    exampleWord: 'Mastery',
    exampleTranslation: 'إتقان وبراعة',
    exampleSentence: 'Mastery requires patience and discipline.',
    exampleSentenceAr: 'الإتقان يتطلب الصبر والانضباط.',
    nhqra: 'مَاسْتِرِي رِيكـوَايرْز پِيشِنْسْ آند دِيسِيپْـلِينْ'
  },
  {
    letter: 'N',
    letterCase: 'N n',
    sound: '/en/',
    arSound: 'إِنْ',
    exampleWord: 'Noble',
    exampleTranslation: 'نبيل / سامٍ',
    exampleSentence: 'Education is the most noble pursuit.',
    exampleSentenceAr: 'التعليم هو أسمى المساعي الإنسانية.',
    nhqra: 'إِديُوكِيشَنْ إِزْ ذَا مُوسْتْ نُوبِلْ پِيرْسُوتْ'
  },
  {
    letter: 'O',
    letterCase: 'O o',
    sound: '/oʊ/',
    arSound: 'أُو',
    exampleWord: 'Oratory',
    exampleTranslation: 'فن الخطابة',
    exampleSentence: 'Mastering oratory moves hearts and minds.',
    exampleSentenceAr: 'إتقان فن الخطابة يحرّك القلوب والعقول.',
    nhqra: 'مَاسْتَرِينغ أُورَاتُورِي مُوڤْزْ هَارْتْسْ آند مَايْنْدْز'
  },
  {
    letter: 'P',
    letterCase: 'P p',
    sound: '/piː/',
    arSound: 'پِي',
    exampleWord: 'Persuasion',
    exampleTranslation: 'إقناع وتأثير',
    exampleSentence: 'Persuasion relies on clear evidence and empathy.',
    exampleSentenceAr: 'الإقناع يعتمد على الأدلة الواضحة والتعاطف.',
    nhqra: 'پِيرْسْوِيجَنْ رِلَايْز أُنْ كـلِيرْ إِڤِيدِنْسْ آند إِمْپَاثِي'
  },
  {
    letter: 'Q',
    letterCase: 'Q q',
    sound: '/kjuː/',
    arSound: 'كِيو',
    exampleWord: 'Quality',
    exampleTranslation: 'جودة وتميز',
    exampleSentence: 'Focus on quality rather than speed.',
    exampleSentenceAr: 'ركّز على الجودة بدلاً من السرعة.',
    nhqra: 'فُوكَسْ أُنْ كـوُولِيتِي رَاذَرْ ذَانْ سْپِيدْ'
  },
  {
    letter: 'R',
    letterCase: 'R r',
    sound: '/ɑːr/',
    arSound: 'آر',
    exampleWord: 'Rhetoric',
    exampleTranslation: 'البلاغة وفن الكلام',
    exampleSentence: 'Rhetoric gives power to noble ideas.',
    exampleSentenceAr: 'البلاغة تمنح القوة للأفكار النبيلة.',
    nhqra: 'رِيتُورِيكْ غِيڤْزْ پَاوَرْ تُو نُوبِلْ آيْدِيَاز'
  },
  {
    letter: 'S',
    letterCase: 'S s',
    sound: '/es/',
    arSound: 'إِسْ',
    exampleWord: 'Success',
    exampleTranslation: 'نجاح وتفوق',
    exampleSentence: 'Success belongs to those who prepare today.',
    exampleSentenceAr: 'النجاح ملك لمن يستعد اليوم.',
    nhqra: 'سَكْسِيسْ بِلُونغْز تُو ذُوز هُو پـرِيپِير تُودِي'
  },
  {
    letter: 'T',
    letterCase: 'T t',
    sound: '/tiː/',
    arSound: 'تِي',
    exampleWord: 'Truth',
    exampleTranslation: 'الحقيقة والصدق',
    exampleSentence: 'Truth always resonates with conviction.',
    exampleSentenceAr: 'الحقيقة دائماً ترن بقوة ويقين.',
    nhqra: 'تْرُوثْ أُولْوِيز رِيزُونِيتْس وِذ كُونْڤِيكْشَنْ'
  },
  {
    letter: 'U',
    letterCase: 'U u',
    sound: '/juː/',
    arSound: 'يُو',
    exampleWord: 'Unity',
    exampleTranslation: 'وحدة وتماسك',
    exampleSentence: 'Unity creates unbreakable strength.',
    exampleSentenceAr: 'الوحدة تصنع قوة لا تنكسر.',
    nhqra: 'يُونِيتِي كـرِييِيتْس أَنـبـرِيكَابِلْ سْتْرِينغْثْ'
  },
  {
    letter: 'V',
    letterCase: 'V v',
    sound: '/viː/',
    arSound: 'ڤِي',
    exampleWord: 'Vision',
    exampleTranslation: 'رؤية واستشراف',
    exampleSentence: 'A clear vision guides purposeful efforts.',
    exampleSentenceAr: 'الرؤية الواضحة توجّه الجهود الهادفة.',
    nhqra: 'إِ كـلِير ڤِيجَنْ غَايْدْز پِيرْپُوسْفُلْ إِفُورْتْس'
  },
  {
    letter: 'W',
    letterCase: 'W w',
    sound: '/ˈdʌb.əl.juː/',
    arSound: 'دَبْل يُو',
    exampleWord: 'Wisdom',
    exampleTranslation: 'حكمة وبصيرة',
    exampleSentence: 'Wisdom begins with active listening.',
    exampleSentenceAr: 'الحكمة تبدأ بالإنصات الفعّال.',
    nhqra: 'وِيزْدُومْ بِغِينْز وِذ آكْتِيڤ لِيسِنِينغ'
  },
  {
    letter: 'X',
    letterCase: 'X x',
    sound: '/eks/',
    arSound: 'إِكْس',
    exampleWord: 'Excellence',
    exampleTranslation: 'تميز وتفرد',
    exampleSentence: 'Excellence is not an act, but a habit.',
    exampleSentenceAr: 'التميز ليس مجرد فعل، بل عادة مستمرة.',
    nhqra: 'إِكْسِلِنْسْ إِزْ نُوتْ أَنْ آكْتْ بَاتْ إِ هَابِيتْ'
  },
  {
    letter: 'Y',
    letterCase: 'Y y',
    sound: '/waɪ/',
    arSound: 'وَاي',
    exampleWord: 'Yield',
    exampleTranslation: 'يثمر / يعطي نتيجة',
    exampleSentence: 'Hard work will always yield fruitful results.',
    exampleSentenceAr: 'العمل الجاد سيثمر دائماً نتائج يانعة.',
    nhqra: 'هَارْدْ وِيرْكْ وِيلْ أُولْوِيز يِيلْدْ فـرُوتْفُلْ رِيزَالْتْس'
  },
  {
    letter: 'Z',
    letterCase: 'Z z',
    sound: '/zed/ or /ziː/',
    arSound: 'زِدْ / زِي',
    exampleWord: 'Zeal',
    exampleTranslation: 'حماس وشغف',
    exampleSentence: 'Pursue your academic goals with unwavering zeal.',
    exampleSentenceAr: 'امضِ نحو أهدافك الأكاديمية بحماس وشغف لا يلين.',
    nhqra: 'پِيرْسْيُو يُورْ أَكَادِيمِيكْ غُولْز وِذ أَنْوِيڤِرِينغ زِيلْ'
  }
];

// 2. Numbers from 1 to 9
export const englishNumbersList: NumberItem[] = [
  {
    digit: 1,
    word: 'One',
    arWord: 'واحد (١)',
    sound: '/wʌn/',
    nhqra: 'وَانْ',
    sentence: 'One positive thought in the morning can change your entire day.',
    sentenceAr: 'فكرة إيجابية واحدة في الصباح يمكن أن تغير يومك بأكمله.'
  },
  {
    digit: 2,
    word: 'Two',
    arWord: 'اثنان (٢)',
    sound: '/tuː/',
    nhqra: 'تُو',
    sentence: 'It takes two attentive minds to conduct a fruitful dialogue.',
    sentenceAr: 'يتطلب الحوار المثمر عقلين منتبهين ومستمعين.'
  },
  {
    digit: 3,
    word: 'Three',
    arWord: 'ثلاثة (٣)',
    sound: '/θriː/',
    nhqra: 'ثْرِي',
    sentence: 'The three pillars of rhetoric are ethos, pathos, and logos.',
    sentenceAr: 'الأركان الثلاثة لفن البلاغة هي: المصداقية، العاطفة، والمنطق.'
  },
  {
    digit: 4,
    word: 'Four',
    arWord: 'أربعة (٤)',
    sound: '/fɔːr/',
    nhqra: 'فُور',
    sentence: 'The four essential language skills are listening, speaking, reading, and writing.',
    sentenceAr: 'المهارات اللغوية الأساسية الأربع هي: الاستماع، والتحدث، والقراءة، والكتابة.'
  },
  {
    digit: 5,
    word: 'Five',
    arWord: 'خمسة (٥)',
    sound: '/faɪv/',
    nhqra: 'فَايْڤ',
    sentence: 'Give yourself five focused minutes of pronunciation training every day.',
    sentenceAr: 'امنح نفسك خمس دقائق مركزة من التدريب على النطق يومياً.'
  },
  {
    digit: 6,
    word: 'Six',
    arWord: 'ستة (٦)',
    sound: '/sɪks/',
    nhqra: 'سِيكْس',
    sentence: 'The project was successfully completed within six productive weeks.',
    sentenceAr: 'تم إنجاز المشروع بنجاح خلال ستة أسابيع مثمرة.'
  },
  {
    digit: 7,
    word: 'Seven',
    arWord: 'سبعة (٧)',
    sound: '/ˈsev.ən/',
    nhqra: 'سِيڤِن',
    sentence: 'There are seven days in a week to build new communicative habits.',
    sentenceAr: 'هناك سبعة أيام في الأسبوع لبناء عادات تواصل جديدة ومثمرة.'
  },
  {
    digit: 8,
    word: 'Eight',
    arWord: 'ثمانية (٨)',
    sound: '/eɪt/',
    nhqra: 'إِيت',
    sentence: 'Eight hours of good rest empowers clear and confident public speaking.',
    sentenceAr: 'ثماني ساعات من الراحة الجيدة تعزز التحدث الواثق والفصيح أمام الجمهور.'
  },
  {
    digit: 9,
    word: 'Nine',
    arWord: 'تسعة (٩)',
    sound: '/naɪn/',
    nhqra: 'نَايْن',
    sentence: 'Nine out of ten listeners respond positively to well-organized arguments.',
    sentenceAr: 'تسعة من كل عشرة مستمعين يتفاعلون إيجابياً مع الحجج المرتبة والمنطقية.'
  }
];

// 3. Most Common Vocabulary in English (الأكثر استعمالاً)
export const mostUsedVocabularyList: RhetoricVocabularyItem[] = [
  {
    id: 'vocab_1',
    word: 'Opportunity',
    category: 'الفرص والتطور',
    nhqra: 'أُوپُورْتْيُونِيتِي',
    ar: 'فرصة ثمينة',
    example: 'Every challenge brings a new opportunity to learn.',
    exampleAr: 'كل تحدٍ يحمل في طياته فرصة جديدة للتعلم.',
    exampleNhqra: 'إِيڤْرِي تْشَالِينْدْج بْرِينغْز إِ نْيُو أُوپُورْتْيُونِيتِي تُو لِيرْن'
  },
  {
    id: 'vocab_2',
    word: 'Confidence',
    category: 'الشخصية والخطابة',
    nhqra: 'كُونْفِيدِنْس',
    ar: 'ثقة بالنفس',
    example: 'Confidence grows through repeated practice and preparation.',
    exampleAr: 'الثقة بالنفس تنمو عبر الممارسة المتكررة والتحضير الجيد.',
    exampleNhqra: 'كُونْفِيدِنْس غْرُوز ثـرُو رِيپِيتِد پـرَاكْتِيس آند پـرِيپَارِيشَنْ'
  },
  {
    id: 'vocab_3',
    word: 'Perspective',
    category: 'الرأي والحوار',
    nhqra: 'پِيرْسْپِيكْتِيڤ',
    ar: 'وجهة نظر / منظور',
    example: 'From an academic perspective, constructive dialogue is essential.',
    exampleAr: 'من منظور أكاديمي، الحوار البنّاء أمر جوهري وأساسي.',
    exampleNhqra: 'فْرُومْ أَنْ أَكَادِيمِيكْ پِيرْسْپِيكْتِيڤ كُونْسْتْرَاكْتِيڤ دَايَالُوغ إِزْ إِسِينْشَل'
  },
  {
    id: 'vocab_4',
    word: 'Argument',
    category: 'الحجاج والإقناع',
    nhqra: 'آرْغْيُومِنْت',
    ar: 'حجة برهانية',
    example: 'A sound argument is always supported by verifiable facts.',
    exampleAr: 'الحجة السليمة تدعمها دائماً حقائق يمكن التحقق منها.',
    exampleNhqra: 'إِ سَاوْنْد آرْغْيُومِنْت إِزْ أُولْوِيز سَاپُورْتِد بَاي ڤِرِيفَايَابِل فَاكْتْس'
  },
  {
    id: 'vocab_5',
    word: 'Effective',
    category: 'الأداء والنتائج',
    nhqra: 'إِفِيكْتِيڤ',
    ar: 'فعّال ومؤثر',
    example: 'Effective communication requires both clear speech and empathy.',
    exampleAr: 'التواصل الفعّال يتطلب وضوحاً في الكلام وتعاطفاً مع المستمع.',
    exampleNhqra: 'إِفِيكْتِيڤ كُومْيُونِيكِيشَنْ رِيكـوَايرْز بُوث كـلِير سْپِيتش آند إِمْپَاثِي'
  },
  {
    id: 'vocab_6',
    word: 'Evidence',
    category: 'الأدلة والبرهان',
    nhqra: 'إِڤِيدِنْس',
    ar: 'دليل / بينة',
    example: 'We must present empirical evidence before drawing conclusions.',
    exampleAr: 'علينا تقديم أدلة تجريبية قبل استخلاص النتائج النهائية.',
    exampleNhqra: 'وِي مَاسْت پـرِيزِنْت إِمْپِيرِيكَل إِڤِيدِنْس بِيفُور دْرَاوِينغ كُونْكـلُوجَنز'
  },
  {
    id: 'vocab_7',
    word: 'Improve',
    category: 'التعلم المستمر',
    nhqra: 'إِمْپـرُوڤ',
    ar: 'يحسّن / يطوّر',
    example: 'Consistent effort will substantially improve your accent.',
    exampleAr: 'الجهد المتواصل سيحسن نطقك ولهجتك بشكل ملموس.',
    exampleNhqra: 'كُونْسِيسْتِنْت إِفُورْت وِيل سَابْسْتَانْشَلِي إِمْپـرُوڤ يُور آكْسِينْت'
  },
  {
    id: 'vocab_8',
    word: 'Dialogue',
    category: 'التواصل والنقاش',
    nhqra: 'دَايَالُوغ',
    ar: 'حوار هادف',
    example: 'Open dialogue bridges misunderstandings between cultures.',
    exampleAr: 'الحوار المنفتح يردم سوء الفهم ويبني الجسور بين الثقافات.',
    exampleNhqra: 'أُوپن دَايَالُوغ بْرِيدْجِيز مِيسْأَنْدِرْسْتَانْدِينغز بِيتْوِين كَالْتْشُورْز'
  },
  {
    id: 'vocab_9',
    word: 'Respectful',
    category: 'الأخلاق والسلوك',
    nhqra: 'رِيسْپِيكْتْفُل',
    ar: 'محترم ومؤدب',
    example: 'Always maintain a respectful tone during formal debates.',
    exampleAr: 'حافظ دائماً على نبرة محترمة أثناء المناظرات الرسمية.',
    exampleNhqra: 'أُولْوِيز مِينْتِين إِ رِيسْپِيكْتْفُل تُون دْيُورِينغ فُورْمَال دِيبِيتْس'
  },
  {
    id: 'vocab_10',
    word: 'Express',
    category: 'التعبير والإبانة',
    nhqra: 'إِكْسْپـرِيس',
    ar: 'يعبّر عن',
    example: 'Learn how to express your thoughts with precision.',
    exampleAr: 'تعلم كيف تعبّر عن أفكارك بدقة وبلاغة.',
    exampleNhqra: 'لِيرْن هَاو تُو إِكْسْپـرِيس يُور ثُوتْس وِذ پـرِسِيجَن'
  }
];

// 4. Most Common Daily Sentences (الجمل الأكثر استعمالاً في الحياة اليومية)
export const mostUsedDailySentences: RhetoricSentenceItem[] = [
  {
    id: 'daily_1',
    en: 'It is a great honor to address you all today.',
    ar: 'شرف عظيم لي أن أتحدث إليكم جميعاً اليوم.',
    nhqra: 'إِتْ إِزْ إِ غْرِيتْ أُونُورْ تُو أَدْرِيسْ يُو أُولْ تُودِي',
    situation: 'افتتاحية خطاب أو كلمة أمام الجمهور',
    levelCategory: 'daily'
  },
  {
    id: 'daily_2',
    en: 'Could you please elaborate on that point?',
    ar: 'هل يمكنك من فضلك التوسع والتوضيح أكثر في هذه النقطة؟',
    nhqra: 'كُودْ يُو پـلِيز إِيلَابُورِيت أُنْ ذَاتْ پُويْنْت؟',
    situation: 'طلب توضيح بأدب في أي نقاش أو محاضرة',
    levelCategory: 'daily'
  },
  {
    id: 'daily_3',
    en: 'I completely understand your perspective, yet allow me to present another view.',
    ar: 'أتفهم وجهة نظرك تماماً، ومع ذلك اسمح لي بعرض وجهة نظر أخرى.',
    nhqra: 'آي كُومْپـلِيتْلِي أَنْدِرْسْتَانْد يُورْ پِيرْسْپِيكْتِيڤْ يَتْ أَلَاوْ مِي تُو پـرِيزِنْت أَنَاذَرْ ڤـيُو',
    situation: 'إبداء اختلاف في الرأي بأدب واحترافية',
    levelCategory: 'daily'
  },
  {
    id: 'daily_4',
    en: 'To sum up my main argument, education remains the cornerstone of progress.',
    ar: 'تلخيصاً لمحور كلامي الرئيسي، يبقى التعليم حجر الزاوية لكل تقدم.',
    nhqra: 'تُو سَامْ أَاپْ مَايْ مِينْ آرْغْيُومِنْتْ إِديُوكِيشَنْ رِيمِينْز ذَا كُورْنِرْسْتُونْ أُوفْ پـرُوغْرِسْ',
    situation: 'خاتمة فكرة أو عرض تقديمي',
    levelCategory: 'daily'
  },
  {
    id: 'daily_5',
    en: 'I truly appreciate your time and constructive feedback.',
    ar: 'أقدّر حقاً وقتكم وملاحظاتكم البناءة والمفيدة.',
    nhqra: 'آي تْرُولِي أَاپْرِيشِييِيتْ يُورْ تَايْمْ آند كُونْسْتْرَاكْتِيڤْ فِيدْبَاكْ',
    situation: 'شكر الحضور أو الأستاذ بعد انتهاء الحديث',
    levelCategory: 'daily'
  },
  {
    id: 'daily_6',
    en: 'Let us examine the evidence with objectivity and critical thinking.',
    ar: 'دعونا نفحص الأدلة بموضوعية وتفكير نقدي سليم.',
    nhqra: 'لِتْ أَسْ إِغْزَامِينْ ذِي إِڤِيدِنْسْ وِذ أُوبْجِيكْتِيڤِيتِي آند كـرِيتِيكَلْ ثِينْكِينغ',
    situation: 'توجيه النقاش نحو التحليل الهادئ والمنطقي',
    levelCategory: 'daily'
  }
];

// 5. Must-Say Sentences by Educational Phase (جمل لازم يقولها الطالب حسب المستوى)

// A) Middle School (قسم المتوسط)
export const middleMustSaySentences: RhetoricSentenceItem[] = [
  {
    id: 'must_mid_1',
    en: 'May I participate and read the next paragraph, teacher?',
    ar: 'هل يمكنني المشاركة وقراءة الفقرة التالية يا أستاذ؟',
    nhqra: 'مِي آي پَارْتِيسِيپِيت آند رِيد ذَا نِيكْسْت پَارَاغْرَاف تِيتْشَر؟',
    situation: 'المشاركة الفعالة داخل القسم (Classroom Participation)',
    levelCategory: 'middle',
    subCategory: 'classroom'
  },
  {
    id: 'must_mid_2',
    en: 'Could you please repeat the explanation? I want to make sure I got it right.',
    ar: 'هل يمكنك إعادة الشرح من فضلك؟ أود التأكد من فهمي الصحيح.',
    nhqra: 'كُود يُو پـلِيز رِيپِيت ذِي إِكْسْپـلَانِيشَن؟ آي وُونْت تُو مِيك شُور آي غُوت إِت رَايْت',
    situation: 'طلب إعادة الشرح بكل أدب وثقة',
    levelCategory: 'middle',
    subCategory: 'classroom'
  },
  {
    id: 'must_mid_3',
    en: 'In my opinion, protecting our school environment is everyone’s duty.',
    ar: 'في رأيي، حماية بيئتنا المدرسية هي واجب ومسؤولية تقع على عاتق الجميع.',
    nhqra: 'إِن مَاي أُوڤِينْيَن پـرُوتِيكْتِينغ آوَر سْكُول إِنْڤَايْرُونْمِنْت إِز إِيڤْرِيوَانز دْيُوتِي',
    situation: 'إبداء الرأي في مواضيع البيئة والمواطنة (Sequences)',
    levelCategory: 'middle',
    subCategory: 'opinion'
  },
  {
    id: 'must_mid_4',
    en: 'Excuse me, how do you pronounce this word correctly in English?',
    ar: 'عفواً، كيف تلفظ هذه الكلمة بشكل صحيح باللغة الإنجليزية؟',
    nhqra: 'إِكْسْكـيُوز مِي هَاو دُو يُو پـرُونَاونْس ذِيس وِيرْد كُورِيكْتْلِي إِن إِنْغـلِيش؟',
    situation: 'السؤال عن النطق الصحيح (Pronunciation Inquiry)',
    levelCategory: 'middle',
    subCategory: 'classroom'
  },
  {
    id: 'must_mid_5',
    en: 'I agree with my classmate because his argument is backed up by facts.',
    ar: 'أنا متفق مع زميلي لأن حجته مدعومة بالحقائق والأمثلة.',
    nhqra: 'آي أَاغْرِي وِذ مَاي كـلَاسْمِيت بِيكُوز هِيز آرْغْيُومِنْت إِز بَاكْد أَاپ بَاي فَاكْتْس',
    situation: 'العمل الجماعي والنقاش التفاعلي مع الزملاء',
    levelCategory: 'middle',
    subCategory: 'debate'
  }
];

// B) Secondary School - Scientific Stream (قسم الثانوي - الشعبة العلمية)
export const secondaryScientificMustSaySentences: RhetoricSentenceItem[] = [
  {
    id: 'must_sec_sci_1',
    en: 'The experimental results validate our initial hypothesis with high precision.',
    ar: 'النتائج التجريبية تؤكد صحة فرضيتنا الأولية بدقة عالية.',
    nhqra: 'ذِي إِكْسْپِيرِيمِينْتَال رِيزَالْتْس ڤَالِيدِيت آوَر إِنِيشَل هَايْپُوثِيسِيس وِذ هَاي پـرِسِيجَن',
    situation: 'تفسير نتائج التجارب العلمية والمخبرية (Unit: Budding Scientist)',
    levelCategory: 'secondary',
    subCategory: 'science'
  },
  {
    id: 'must_sec_sci_2',
    en: 'Renewable energy sources such as solar power are vital to combating global warming.',
    ar: 'مصادر الطاقة المتجددة مثل الطاقة الشمسية أمر حيوي لمكافحة الاحتباس الحراري.',
    nhqra: 'رِينْيُووَابِل إِنِيرْجِي سُورْسِيز سَاتش آز سُولَار پَاوَر آر ڤَايْتَال تُو كُومْبَاتِينغ غـلُوبَال وُورْمِينغ',
    situation: 'مواضيع البيئة والطاقة في البكالوريا (Waste Not Want Not)',
    levelCategory: 'secondary',
    subCategory: 'science'
  },
  {
    id: 'must_sec_sci_3',
    en: 'Astronomical discoveries expand our understanding of the cosmic laws governing the universe.',
    ar: 'الاكتشافات الفلكية توسع فهمنا للقوانين الكونية التي تحكم هذا الكون.',
    nhqra: 'أَسْتْرُونُومِيكَل دِيسْكَڤَرِيز إِكْسْپَانْد آوَر أَنْدِرْسْتَانْدِينغ أُوف ذَا كُوزْمِيك لُوز غَاڤِرْنِينغ ذَا يِونِيڤِيرْس',
    situation: 'وحدة الفلك والنظام الشمسي للبكالوريا (Astronomy & Solar System)',
    levelCategory: 'secondary',
    subCategory: 'science'
  },
  {
    id: 'must_sec_sci_4',
    en: 'Ethical standards must be strictly enforced in scientific research and commerce.',
    ar: 'يجب تطبيق المعايير الأخلاقية بصرامة في مجالات البحث العلمي والتجارة.',
    nhqra: 'إِثِيكَل سْتَانْدَارْدز مَاسْت بِي سْتْرِيكْتْلِي إِنْفُورْسْد إِن سَايِنْتِيفِيك رِيسِيرْتْش آند كُومِيرْس',
    situation: 'وحدة الأخلاقيات المشتركة في البكالوريا (Ethics in Business)',
    levelCategory: 'secondary',
    subCategory: 'science'
  }
];

// C) Secondary School - Literary & Languages Stream (قسم الثانوي - شعبة الآداب واللغات)
export const secondaryLiteraryMustSaySentences: RhetoricSentenceItem[] = [
  {
    id: 'must_sec_lit_1',
    en: 'Ancient civilizations thrived through technological innovation, agriculture, and cross-cultural trade.',
    ar: 'ازدهرت الحضارات القديمة بفضل الابتكار التكنولوجي والزراعة والتجارة بين الثقافات.',
    nhqra: 'إِينْشِينْت سِيڤِيلَايْزِيشَنز ثـرَايْڤْد ثـرُو تِكْنُولُوجِيكَل إِنُووِيشَنْ أَاغْرِيكَالْتْشُر آند كـرُوس كَالْتْشُرَال تْرِيد',
    situation: 'وحدة الحضارات القديمة للغات والآداب (Ancient Civilizations)',
    levelCategory: 'secondary',
    subCategory: 'lettres'
  },
  {
    id: 'must_sec_lit_2',
    en: 'The author employs rhetorical devices and metaphors to persuade the reader of his thesis.',
    ar: 'يوظف الكاتب الأساليب البلاغية والاستعارات لإقناع القارئ بأطروحته الفكرية.',
    nhqra: 'ذِي أُوثَر إِمْپـلُويْز رِيتُورِيكَل دِيڤَايْسِيز آند مِيتَافُورْز تُو پِيرْسْوِيد ذَا رِيدَرْ أُوف هِيز ثِيسِيس',
    situation: 'التحليل الأدبي والنقدي للنصوص (Critical Reading & Essay)',
    levelCategory: 'secondary',
    subCategory: 'lettres'
  },
  {
    id: 'must_sec_lit_3',
    en: 'Empathy and emotional intelligence are the true foundations of intercultural solidarity.',
    ar: 'التعاطف والذكاء العاطفي هما الأساس الحقيقي للتضامن الإنساني والتفاهم بين الثقافات.',
    nhqra: 'إِمْپَاثِي آند إِيمُوشَنَال إِنْتِلِيجِنْس آر ذَا تْرُو فَاونْدِيشَنز أُوف إِنْتِيرْكَالْتْشُرَال سُولِيدَارِيتِي',
    situation: 'وحدة We Are a Family (المشاعر، التضامن، والفكاهة)',
    levelCategory: 'secondary',
    subCategory: 'lettres'
  },
  {
    id: 'must_sec_lit_4',
    en: 'Education systems across the globe differ in methodology, yet share the goal of cultivating wisdom.',
    ar: 'تختلف النظم التعليمية حول العالم في المناهج، ولكنها تشترك في غاية غرس الحكمة والفضيلة.',
    nhqra: 'إِديُوكِيشَنْ سِيسْتِمز أَكـرُوس ذَا غـلُوب دِيفَرْ إِن مِيثُودُولُوجِي يَت شِير ذَا غُول أُوف كَالْتِيڤِيتِينغ وِيزْدُوم',
    situation: 'وحدة التعليم المقارن في العالم (Schools: Different and Alike)',
    levelCategory: 'secondary',
    subCategory: 'lettres'
  }
];

// D) University Level - Legacy Isolated Sentences (Marked with legacy protection metadata)

const rawLegacyUniversityEnglishSentences: RhetoricSentenceItem[] = [
  {
    id: 'must_uni_eng_1',
    en: 'This dissertation investigates phonological variation and phonetic shift in academic speech.',
    ar: 'تتقصى هذه المذكرة التباين الصوتي والتحول الصوتي في الخطاب الأكاديمي الشفوي.',
    nhqra: 'ذِيس دِيسِيرْتِيشَنْ إِنْڤِسْتِيغِيتْس فُونُولُوجِيكَل ڤَارِييِيشَنْ آند فُونِيتِيك شِيفْت إِن أَكَادِيمِيك سْپِيتش',
    situation: 'مناقشة مذكرات الليسانس والماستر (Viva Voce Defense)',
    levelCategory: 'university',
    subCategory: 'english',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'must_uni_eng_2',
    en: 'Chomsky’s Universal Grammar posits that innate linguistic faculties govern syntax acquisition.',
    ar: 'يفترض النحو الكلي عند تشومسكي أن ملكات لغوية فطرية تحكم اكتساب التراكيب النحوية.',
    nhqra: 'تْشُومْسْكِيز يِونِيڤِيرْسَال غـرَامَار پُوزِيتْس ذَات إِنِيت لِينْغـوِيسْتِيك فَاكَالْتِيز غَاڤِرْن سِينْتَاكْس أَاكـوِيزِيشَن',
    situation: 'محاضرات اللسانيات العامة والتوليدية (Generative Linguistics)',
    levelCategory: 'university',
    subCategory: 'english',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'must_uni_eng_3',
    en: 'The pedagogical intervention revealed statistically significant gains in communicative competence.',
    ar: 'أظهر التدخل البيداغوجي الميداني مكاسب ذات دلالة إحصائية في الكفاءة التواصلية للطلبة.',
    nhqra: 'ذَا پِيدَاغُوجِيكَل إِنْتِيرْڤِينْشَنْ رِيڤِيلْد سْتَاتِيسْتِيكَالِي سِيغْنِيفِيكَانْت غِينْز إِن كُومْيُونِيكَاتِيڤ كُومْپِيتِنس',
    situation: 'تحليل نتائج البحث الأكاديمي (Research Methodology)',
    levelCategory: 'university',
    subCategory: 'english',
    ...LEGACY_PROTECTION_METADATA
  }
];

const rawLegacyUniversityCSSentences: RhetoricSentenceItem[] = [
  {
    id: 'must_uni_cs_1',
    en: 'We designed a transformer-based neural network architecture optimized for parallel computing.',
    ar: 'قمنا بتصميم معمارية شبكة عصبية مبنية على المحولات مهيأة ومحسنة للحوسبة المتوازية.',
    nhqra: 'وِي دِيزَايْنْد إِ تْرَانْسْفُورْمَر بِيـسْد نْيُورَال نِتْوِيرْك آرْكِيتِكْتْشُر أُوپْتِيمَايْزْد فُور پَارَالِل كُومْپـيُوتِينغ',
    situation: 'عروض مشاريع التخرج التقنية (CS Final Project Presentation)',
    levelCategory: 'university',
    subCategory: 'cs',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'must_uni_cs_2',
    en: 'The algorithm achieves logarithmic time complexity while minimizing memory consumption.',
    ar: 'تحقق الخوارزمية تعقيداً زمنياً لوغاريتمياً مع تقليل استهلاك الذاكرة إلى الحد الأدنى.',
    nhqra: 'ذِي أَلْغُورِيذِم أَشِيڤْز لُوغَارِيذْمِيك تَايْم كُومْپـلِيكْسِيتِي وَايْل مِينِيمَايْزِينغ مِيمُورِي كُونْسَامْپـشَنْ',
    situation: 'مناقشة خوارزميات وهياكل البيانات (Algorithms Defense)',
    levelCategory: 'university',
    subCategory: 'cs',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'must_uni_cs_3',
    en: 'Continuous integration and deployment pipelines ensure software reliability across microservices.',
    ar: 'تضمن خطوط التكامل والنشر المستمر موثوقية البرمجيات عبر بنية الخدمات المصغرة.',
    nhqra: 'كُونْتِينْيُووَس إِنْتِيغـرِيشَنْ آند دِيپـلُويْمِنْت پَايْپـلَايْنْز إِنْشُور سُوفْتْوِير رِلَايَابِيلِيتِي',
    situation: 'هندسة البرمجيات وبيئات التطوير الحديثة (DevOps & Software Engineering)',
    levelCategory: 'university',
    subCategory: 'cs',
    ...LEGACY_PROTECTION_METADATA
  }
];

const rawLegacyUniversityLawSentences: RhetoricSentenceItem[] = [
  {
    id: 'must_uni_law_1',
    en: 'The principle of legality stipulates that no crime or punishment exists without explicit statutory text.',
    ar: 'ينص مبدأ الشرعية على أنه لا جريمة ولا عقوبة إلا بنص تشريعي صريح.',
    nhqra: 'ذَا پـرِينْسِيپِل أُوف لِيغَالِيتِي سْتِيپـيُولِيتْس ذَات نُو كـرَايْم أُور پَانِيشْمِنْت إِغْزِيسْتْس وِذَاوْت إِكْسْپـلِيسِيت سْتَاتْشُوتُورِي تِيكْسْت',
    situation: 'المرافعات والمذكرات الجنائية (Criminal Law & Jurisprudence)',
    levelCategory: 'university',
    subCategory: 'law',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'must_uni_law_2',
    en: 'International humanitarian conventions guarantee civilian immunity during armed conflicts.',
    ar: 'تضمن المواثيق الإنسانية الدولية حصانة المدنيين وحمايتهم أثناء النزاعات المسلحة.',
    nhqra: 'إِنْتَرنَاشُونَال هْيُومَانِيتِيرِيَان كُونْڤِينْشَنز غَارَانْتِي سِيڤِيلْيَان إِمْيُونِيتِي دْيُورِينغ آرْمْد كُونْفـلِيكْتْس',
    situation: 'القانون الدولي العام وحقوق الإنسان (International Law)',
    levelCategory: 'university',
    subCategory: 'law',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'must_uni_law_3',
    en: 'The claimant argues that the breach of contract incurred substantial commercial damages.',
    ar: 'يدفع المدعي بأن الإخلال ببنود العقد رتب أضراراً تجارية جسيمة تستوجب التعويض.',
    nhqra: 'ذَا كـلِيمَانْت آرْغـيُوز ذَات ذَا بـرِيتش أُوف كُونْتْرَاكْت إِنْكِيرْد سَابْسْتَانْشَل كُومِيرْشَال دَامَاجِيز',
    situation: 'القانون المدني والتجاري والتحكيم (Commercial Law & Arbitration)',
    levelCategory: 'university',
    subCategory: 'law',
    ...LEGACY_PROTECTION_METADATA
  }
];

const rawLegacyUniversityEconSentences: RhetoricSentenceItem[] = [
  {
    id: 'must_uni_econ_1',
    en: 'Monetary policy interventions directly affect interest rates, credit volume, and inflation expectations.',
    ar: 'تؤثر تدخلات السياسة النقدية مباشرة على أسعار الفائدة وحجم الائتمان وتوقعات التضخم.',
    nhqra: 'مُونِيتَارِي پُولِيسِي إِنْتِيرْڤِينْشَنز دَايْرِكْتْلِي أَفِيكْت إِنْتْرِسْت رِيتْس كـرِيدِيت ڤُولْيُوم آند إِنْفـلِيشَنْ إِكْسْپِيكْتِيشَنز',
    situation: 'التحليل الاقتصادي والمالي الكلي (Macroeconomics & Banking)',
    levelCategory: 'university',
    subCategory: 'econ',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'must_uni_econ_2',
    en: 'Diversifying export portfolios safeguards emerging economies against commodity price volatility.',
    ar: 'تنويع سلة الصادرات يحمي الاقتصادات الناشئة من تقلبات أسعار السلع الأولية في الأسواق العالمية.',
    nhqra: 'دَايڤِيرْسِيفَايِينغ إِكْسْپُورْت پُورْتْفُولِيُوز سِيفْغَارْدز إِيمِيرْجِينغ إِيكُونُومِيز أَاغِينْسْت كُومُودِيتِي پـرَايْس ڤُولَاتِيلِيتِي',
    situation: 'التجارة الدولية وميزان المدفوعات (International Trade)',
    levelCategory: 'university',
    subCategory: 'econ',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'must_uni_econ_3',
    en: 'Financial governance requires transparent auditing to maintain shareholder value and investor confidence.',
    ar: 'تتطلب الحوكمة المالية تدقيقاً شفافاً للحفاظ على قيمة حقوق المساهمين وثقة المستثمرين.',
    nhqra: 'فَايْنَانْشَل غَاڤِرْنَانْس رِيكـوَايرْز تْرَانْسْپَارِنْت أُودِيتِينغ تُو مِينْتِين شِيرْهُولْدَر ڤَالْيُو',
    situation: 'حوكمة الشركات والأسواق المالية (Corporate Governance)',
    levelCategory: 'university',
    subCategory: 'econ',
    ...LEGACY_PROTECTION_METADATA
  }
];

const rawLegacyUniversityGeneralAcademicSentences: RhetoricSentenceItem[] = [
  {
    id: 'must_uni_gen_1',
    en: 'Dear Professor, I am writing to formally request feedback on my research proposal draft.',
    ar: 'أستاذي الفاضل، أكتب إليك لأطلب توجيهاتكم وملاحظاتكم الكريمة حول مسودة مشروع بحثي.',
    nhqra: 'دِير پـرُوفِيسُور آي آم رَايْتِينغ تُو فُورْمَالِي رِيكـوِسْت فِيدْبَاك أُن مَاي رِيسِيرْتْش پـرُوڤُوزَال دْرَافْت',
    situation: 'صياغة المراسلات الأكاديمية الرسمية (Academic Email Etiquette)',
    levelCategory: 'university',
    subCategory: 'general',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'must_uni_gen_2',
    en: 'Thank you for your pertinent question. To address your concern regarding sample validity...',
    ar: 'شكراً جزيلاً على سؤالكم الوجيه. وإجابةً على استفساركم بخصوص صلاحية العينة الميدانية...',
    nhqra: 'ثَانْك يُو فُور يُور پِيرْتِينِينت كـوِسْتْشَنْ تُو أَدْرِيس يُور كُونْسِيرْن رِيغَارْدِينغ سَامْپـل ڤَالِيدِيتِي...',
    situation: 'الرد على أسئلة لجنة المناقشة أو الحضور في المؤتمر (Q&A Session)',
    levelCategory: 'university',
    subCategory: 'general',
    ...LEGACY_PROTECTION_METADATA
  },
  {
    id: 'must_uni_gen_3',
    en: 'This comparative study synthesizes qualitative interviews with quantitative survey metrics.',
    ar: 'تجمع هذه الدراسة المقارنة بين المقابلات النوعية ومؤشرات الاستبيان الكمي الميداني.',
    nhqra: 'ذِيس كُومْپَارَاتِيڤ سْتَادِي سِينْثِسَايْزِيز كـوُولِيتَاتِيڤ إِنْتِيرْڤـيُوز وِذ كـوَانْتِيتَاتِيڤ سِيرْڤِي مِيتْرِيكْس',
    situation: 'شرح المنهجية المتكاملة للبحث (Mixed Methods Research)',
    levelCategory: 'university',
    subCategory: 'general',
    ...LEGACY_PROTECTION_METADATA
  }
];

export const legacyUniversityRhetoricSentences = {
  english: rawLegacyUniversityEnglishSentences,
  cs: rawLegacyUniversityCSSentences,
  law: rawLegacyUniversityLawSentences,
  econ: rawLegacyUniversityEconSentences,
  general: rawLegacyUniversityGeneralAcademicSentences
};

// Filtered through L1_S1_SCOPE guard -> returns [] so no legacy sentences appear in L1-S1
export const universityEnglishSentences: RhetoricSentenceItem[] = filterL1S1Items(rawLegacyUniversityEnglishSentences);
export const universityCSSentences: RhetoricSentenceItem[] = filterL1S1Items(rawLegacyUniversityCSSentences);
export const universityLawSentences: RhetoricSentenceItem[] = filterL1S1Items(rawLegacyUniversityLawSentences);
export const universityEconSentences: RhetoricSentenceItem[] = filterL1S1Items(rawLegacyUniversityEconSentences);
export const universityGeneralAcademicSentences: RhetoricSentenceItem[] = filterL1S1Items(rawLegacyUniversityGeneralAcademicSentences);
