import React, { useState, useEffect } from 'react';
import { StudentProfile } from '../types';
import {
  englishAlphabetList,
  englishNumbersList,
  mostUsedVocabularyList,
  mostUsedDailySentences,
  middleMustSaySentences,
  secondaryScientificMustSaySentences,
  secondaryLiteraryMustSaySentences,
  universityEnglishSentences,
} from '../data/rhetoricData';
import {
  ACCENT_VOICE_OPTIONS,
  AccentVoiceId,
  composeRhetoricWithAI,
  speakWithAccentAI,
} from '../utils/aiSpeechClient';
import { InteractiveRhetoricCard } from './InteractiveRhetoricCard';
import { useFennec } from '../hooks/useFennec';
import {
  Mic,
  Volume2,
  Sparkles,
  ChevronRight,
  Trash2,
  Send,
  Loader2,
  RotateCcw,
  Eraser,
  Languages,
  AlertCircle,
} from 'lucide-react';

interface ComposedSentence {
  id: string;
  en: string;
  ar: string;
  nhqra?: string;
  ipa?: string;
  rhetoricalTip?: string;
  createdAt: string;
  isMastered: boolean;
  score?: number;
}

interface RhetoricSectionProps {
  activeProfile?: StudentProfile | null;
  onBack: () => void;
  onAwardPoints?: (points: number, stars: number) => void;
}

type RhetoricTab = 'compose' | 'alphabet_numbers' | 'common' | 'must_say';
type BuilderPaletteMode = 'letters' | 'words' | 'connectors';

const LETTERS_TILES = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const PHONICS_CLUSTERS = ['th', 'sh', 'ch', 'ph', 'wh', 'tion', 'ing', 'ment', 'able'];
const CORE_WORDS_TILES = [
  'I',
  'we',
  'you',
  'believe',
  'think',
  'know',
  'speak',
  'learn',
  'education',
  'knowledge',
  'success',
  'future',
  'clearly',
  'confidence',
  'respect',
  'because',
  'therefore',
  'together',
  'important',
  'achieve',
];
const CONNECTOR_TILES = [
  'Ladies and gentlemen,',
  'In my opinion,',
  'First of all,',
  'Furthermore,',
  'For example,',
  'On the other hand,',
  'I strongly believe that',
  'In conclusion,',
];

function containsArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

export const RhetoricSection: React.FC<RhetoricSectionProps> = ({
  activeProfile,
  onBack,
  onAwardPoints,
}) => {
  const { registerPracticeHost, resetTargetState } = useFennec();
  useEffect(() => {
    const unreg = registerPracticeHost();
    return () => {
      unreg();
      resetTargetState();
    };
  }, [registerPracticeHost, resetTargetState]);

  const [activeTab, setActiveTab] = useState<RhetoricTab>('compose');
  const [selectedVoiceId, setSelectedVoiceId] = useState<AccentVoiceId>('uk_female');

  const profileId = activeProfile?.id || 'guest_student';
  const STORAGE_COMPOSED_KEY = `lisan_composed_sentences_${profileId}`;

  const [builderPalette, setBuilderPalette] = useState<BuilderPaletteMode>('words');
  const [composedInput, setComposedInput] = useState<string>('');
  const [composedTranslation, setComposedTranslation] = useState<string>('');
  const [isComposingAI, setIsComposingAI] = useState<boolean>(false);
  const [composeError, setComposeError] = useState<string | null>(null);
  const [isPreviewSpeaking, setIsPreviewSpeaking] = useState<boolean>(false);

  const [currentActiveComposedCard, setCurrentActiveComposedCard] =
    useState<ComposedSentence | null>(null);
  const [savedComposedSentences, setSavedComposedSentences] = useState<ComposedSentence[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_COMPOSED_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [
      {
        id: 'comp_default_1',
        en: 'I speak English clearly with great confidence and eloquence.',
        ar: 'أنا أتحدث اللغة الإنجليزية بوضوح وثقة وبلاغة عالية.',
        nhqra: 'آي سْپِيكْ إِنْغـلِيش كـلِيرْلِي وِذ غْرِيت كُونْفِيدِنْس آند إِيلُوكـوِنْس',
        ipa: '/aɪ spiːk ˈɪŋɡlɪʃ ˈklɪəli wɪð ɡreɪt ˈkɒnfɪdəns ænd ˈeləkwəns/',
        rhetoricalTip: 'شدد على كلمتي clearly و confidence مع وقفة قصيرة قبل and eloquence.',
        createdAt: new Date().toISOString(),
        isMastered: false,
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPOSED_KEY, JSON.stringify(savedComposedSentences));
    } catch {
      // ignore
    }
  }, [savedComposedSentences, STORAGE_COMPOSED_KEY]);

  const inputHasArabic = containsArabic(composedInput);

  // Append a letter, cluster, word, or rhetorical connector from the builder palette
  const handleInsertToken = (token: string, asLetter = false) => {
    setComposeError(null);
    setComposedInput((prev) => {
      if (asLetter) {
        return prev + token;
      }
      const trimmed = prev.trimEnd();
      if (!trimmed) return token;
      return `${trimmed} ${token}`;
    });
  };

  const handleInsertSpace = () => {
    setComposedInput((prev) => (prev.endsWith(' ') || prev.length === 0 ? prev : `${prev} `));
  };

  const handleUndoToken = () => {
    setComposedInput((prev) => {
      if (!prev) return '';
      if (builderPalette === 'letters') {
        return prev.slice(0, -1);
      }
      const parts = prev.trimEnd().split(/\s+/);
      parts.pop();
      return parts.join(' ');
    });
  };

  const handleClearComposer = () => {
    setComposedInput('');
    setComposedTranslation('');
    setComposeError(null);
  };

  // Compose & auto-translate (Arabic -> English or English -> Arabic + phonetics) via AI
  const handleExecuteCompose = async () => {
    const raw = composedInput.trim();
    if (!raw || isComposingAI) return;

    setComposeError(null);
    setIsComposingAI(true);

    try {
      const aiResult = await composeRhetoricWithAI(raw, composedTranslation.trim() || undefined);

      const newSentence: ComposedSentence = {
        id: `comp_${Date.now()}`,
        en: aiResult.en || raw,
        ar: aiResult.ar || composedTranslation.trim() || raw,
        nhqra: aiResult.nhqra,
        ipa: aiResult.ipa,
        rhetoricalTip: aiResult.rhetoricalTip,
        createdAt: new Date().toISOString(),
        isMastered: false,
      };

      setCurrentActiveComposedCard(newSentence);
      setSavedComposedSentences((prev) => [
        newSentence,
        ...prev.filter((item) => item.en.toLowerCase() !== newSentence.en.toLowerCase()),
      ]);
      setComposedInput('');
      setComposedTranslation('');
    } catch (err: unknown) {
      if (inputHasArabic) {
        setComposeError(
          err instanceof Error
            ? err.message
            : 'تعذر ترجمة النص العربي حالياً، يرجى المحاولة مرة أخرى.'
        );
      } else {
        // If input is already English/letters and server AI failed, still allow immediate practice
        const fallbackSentence: ComposedSentence = {
          id: `comp_${Date.now()}`,
          en: raw,
          ar: composedTranslation.trim() || 'جملة أو كلمة مركّبة للتدرب على النطق والخطابة',
          createdAt: new Date().toISOString(),
          isMastered: false,
        };
        setCurrentActiveComposedCard(fallbackSentence);
        setSavedComposedSentences((prev) => [
          fallbackSentence,
          ...prev.filter((item) => item.en.toLowerCase() !== fallbackSentence.en.toLowerCase()),
        ]);
        setComposedInput('');
        setComposedTranslation('');
      }
    } finally {
      setIsComposingAI(false);
    }
  };

  const handleQuickPreviewListen = async () => {
    const raw = composedInput.trim();
    if (!raw) return;

    if (inputHasArabic) {
      // Translate Arabic first, then pronounce in English with selected UK/US voice
      setComposeError(null);
      setIsComposingAI(true);
      try {
        const aiResult = await composeRhetoricWithAI(raw);
        setComposedInput(aiResult.en);
        setComposedTranslation(aiResult.ar);
        speakWithAccentAI(aiResult.en, selectedVoiceId, 1.0, {
          onLoadingChange: setIsPreviewSpeaking,
        });
      } catch (err: unknown) {
        setComposeError(
          err instanceof Error ? err.message : 'تعذر ترجمة النص العربي للنطق.'
        );
      } finally {
        setIsComposingAI(false);
      }
    } else {
      speakWithAccentAI(raw, selectedVoiceId, 1.0, {
        onLoadingChange: setIsPreviewSpeaking,
      });
    }
  };

  const handleDeleteComposed = (id: string) => {
    setSavedComposedSentences((prev) => prev.filter((s) => s.id !== id));
    if (currentActiveComposedCard?.id === id) {
      setCurrentActiveComposedCard(null);
    }
  };

  // Mastered tracking
  const STORAGE_MASTERED_KEY = `lisan_rhetoric_mastered_${profileId}`;
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_MASTERED_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  const handleCardMastered = (cardId: string, score: number) => {
    if (!masteredIds.includes(cardId)) {
      const nextMastered = [...masteredIds, cardId];
      setMasteredIds(nextMastered);
      try {
        localStorage.setItem(STORAGE_MASTERED_KEY, JSON.stringify(nextMastered));
      } catch {
        // ignore
      }

      setSavedComposedSentences((prev) =>
        prev.map((s) => (s.id === cardId ? { ...s, isMastered: true, score } : s))
      );
      if (currentActiveComposedCard?.id === cardId) {
        setCurrentActiveComposedCard((prev) =>
          prev ? { ...prev, isMastered: true, score } : null
        );
      }

      if (onAwardPoints) {
        onAwardPoints(15, 1);
      }
    }
  };

  const [alphNumSubTab, setAlphNumSubTab] = useState<'alphabet' | 'numbers'>('alphabet');
  const [commonSubTab, setCommonSubTab] = useState<'vocab' | 'sentences'>('vocab');

  const studentLevel = activeProfile?.educationLevel || 'secondary';
  const studentSecondaryStream = activeProfile?.secondaryStream || 'exp_sciences';
  const isScientificStream =
    studentSecondaryStream === 'exp_sciences' ||
    studentSecondaryStream === 'math' ||
    studentSecondaryStream === 'tech_math';

  const [mustSayLevel, setMustSayLevel] = useState<'middle' | 'secondary' | 'university'>(
    studentLevel === 'middle' ? 'middle' : studentLevel === 'university' ? 'university' : 'secondary'
  );
  const [mustSaySecStream, setMustSaySecStream] = useState<'science' | 'lettres'>(
    isScientificStream ? 'science' : 'lettres'
  );

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-4 space-y-6 text-right">
      {/* Top Breadcrumb & Return to Curriculum */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0d0d0d] hover:bg-[#141414] text-[#888] hover:text-white border border-[#1f1f1f] text-xs font-serif font-semibold transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 text-[#c5a059]" />
          <span>العودة للمنهاج الدراسي الرسمي</span>
        </button>

        {activeProfile && (
          <div className="flex items-center gap-2 text-xs font-serif text-[#aaa]">
            <span className="text-white font-bold">{activeProfile.name}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#c5a059]">
              {activeProfile.educationLevel === 'middle'
                ? `متوسط (${activeProfile.middleYear || '1AM'})`
                : activeProfile.educationLevel === 'secondary'
                ? `ثانوي (${activeProfile.secondaryYear || '1AS'})`
                : 'جامعي (LMD)'}
            </span>
          </div>
        )}
      </div>

      {/* Hero Header: فن الخطابة والإقناع */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-[#181106] via-[#100d07] to-[#0d0d0d] border border-[#c5a059]/40 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#1d160a] border border-[#c5a059]/40 flex items-center justify-center shrink-0 text-[#c5a059]">
              <Mic className="w-8 h-8" />
            </div>
            <div>
              <div className="text-[#c5a059] text-xs font-serif font-bold mb-1">
                استوديو النطق الذكي بـ 4 أصوات ولكنتين (بريطانية وأمريكية)
              </div>
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">
                فن الخطابة والإقناع (Oratory & Persuasion)
              </h1>
              <p className="text-xs md:text-sm text-[#bbb] mt-2 leading-relaxed max-w-2xl font-serif">
                ركّب الحروف والكلمات والجمل، أو اكتب بالعربية لتُترجم فوراً إلى الإنجليزية، واستمع إليها بأربعة أصوات احترافية ثم انطق وتلقَّ تصحيحاً فورياً يبيّن خطأك بالأحمر والصحيح بالأخضر.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 p-3.5 rounded-2xl bg-[#121212]/90 border border-[#262626] text-center md:text-left shrink-0">
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="text-[#888] font-serif">البطاقات المتقنة:</span>
              <span className="font-mono tabular-nums font-bold text-emerald-400 text-sm">
                {masteredIds.length}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="text-[#888] font-serif">معيار الإتقان:</span>
              <span className="font-mono tabular-nums font-bold text-[#c5a059]">90%+</span>
            </div>
          </div>
        </div>

        {/* Studio-Wide 4-Voice Accent Selector */}
        <div className="mt-5 pt-4 border-t border-[#c5a059]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs font-serif font-bold text-[#e5d2a7] flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-[#c5a059]" />
            <span>اختر اللكنة والصوت (4 أصوات بالذكاء الاصطناعي):</span>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
            {ACCENT_VOICE_OPTIONS.map((v) => {
              const isSelected = selectedVoiceId === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVoiceId(v.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#c5a059] text-black shadow-md'
                      : 'bg-[#141414] text-[#bbb] hover:text-white border border-[#2a2a2a]'
                  }`}
                >
                  {v.titleAr}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main 4 Navigation Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 p-1.5 rounded-2xl bg-[#0d0d0d] border border-[#222]">
        <button
          onClick={() => setActiveTab('compose')}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs md:text-sm font-serif font-bold transition-all cursor-pointer ${
            activeTab === 'compose'
              ? 'bg-[#c5a059] text-black shadow-lg'
              : 'bg-transparent text-[#aaa] hover:text-white hover:bg-[#161616]'
          }`}
        >
          <span>ركّب جملتك والترجمة</span>
        </button>

        <button
          onClick={() => setActiveTab('alphabet_numbers')}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs md:text-sm font-serif font-bold transition-all cursor-pointer ${
            activeTab === 'alphabet_numbers'
              ? 'bg-[#c5a059] text-black shadow-lg'
              : 'bg-transparent text-[#aaa] hover:text-white hover:bg-[#161616]'
          }`}
        >
          <span>الأحرف والأرقام</span>
        </button>

        <button
          onClick={() => setActiveTab('common')}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs md:text-sm font-serif font-bold transition-all cursor-pointer ${
            activeTab === 'common'
              ? 'bg-[#c5a059] text-black shadow-lg'
              : 'bg-transparent text-[#aaa] hover:text-white hover:bg-[#161616]'
          }`}
        >
          <span>الأكثر استعمالاً</span>
        </button>

        <button
          onClick={() => setActiveTab('must_say')}
          className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs md:text-sm font-serif font-bold transition-all cursor-pointer ${
            activeTab === 'must_say'
              ? 'bg-[#c5a059] text-black shadow-lg'
              : 'bg-transparent text-[#aaa] hover:text-white hover:bg-[#161616]'
          }`}
        >
          <span>جمل لازم تقولها</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* PART A: «ركّب جملتك» + لوحة تجميع الحروف والكلمات + الترجمة العربية الآلية */}
      {/* ========================================================================= */}
      {activeTab === 'compose' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-[#0f0f0f] border border-[#2a2a2a] shadow-xl space-y-5">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div>
                <h3 className="text-lg font-serif font-bold text-white">
                  ركّب الحروف والكلمات والجمل أو اكتب بالعربية للترجمة والنطق الذكي
                </h3>
                <p className="text-xs text-[#888] mt-1 font-serif">
                  استعمل لوحة التجميع أدناه لتكوين حرف أو كلمة أو خطاب، أو اكتب جملتك بالعربية أو الإنجليزية مباشرة.
                </p>
              </div>
              <div className="text-xs font-serif text-[#c5a059] flex items-center gap-1.5">
                <Languages className="w-4 h-4" />
                <span>ترجمة آلية عربي ← إنجليزي</span>
              </div>
            </div>

            {/* Interactive Letter / Word / Rhetoric Connector Assembly Board */}
            <div className="p-4 rounded-2xl bg-[#090909] border border-[#222] space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#141414] border border-[#262626]">
                  <button
                    type="button"
                    onClick={() => setBuilderPalette('letters')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-serif font-bold cursor-pointer transition-colors ${
                      builderPalette === 'letters'
                        ? 'bg-[#c5a059] text-black'
                        : 'text-[#aaa] hover:text-white'
                    }`}
                  >
                    حروف ومقاطع (A–Z)
                  </button>
                  <button
                    type="button"
                    onClick={() => setBuilderPalette('words')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-serif font-bold cursor-pointer transition-colors ${
                      builderPalette === 'words'
                        ? 'bg-[#c5a059] text-black'
                        : 'text-[#aaa] hover:text-white'
                    }`}
                  >
                    كلمات أساسية
                  </button>
                  <button
                    type="button"
                    onClick={() => setBuilderPalette('connectors')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-serif font-bold cursor-pointer transition-colors ${
                      builderPalette === 'connectors'
                        ? 'bg-[#c5a059] text-black'
                        : 'text-[#aaa] hover:text-white'
                    }`}
                  >
                    روابط الخطابة والإقناع
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {builderPalette === 'letters' && (
                    <button
                      type="button"
                      onClick={handleInsertSpace}
                      className="px-2.5 py-1 rounded-lg bg-[#161616] hover:bg-[#222] border border-[#2a2a2a] text-xs text-[#ccc] cursor-pointer font-serif"
                    >
                      مسافة
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleUndoToken}
                    disabled={!composedInput}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#161616] hover:bg-[#222] disabled:opacity-40 border border-[#2a2a2a] text-xs text-[#ccc] cursor-pointer font-serif"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>تراجع</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleClearComposer}
                    disabled={!composedInput && !composedTranslation}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#161616] hover:bg-rose-950/40 disabled:opacity-40 border border-[#2a2a2a] text-xs text-[#ccc] hover:text-rose-300 cursor-pointer font-serif"
                  >
                    <Eraser className="w-3 h-3" />
                    <span>مسح</span>
                  </button>
                </div>
              </div>

              {builderPalette === 'letters' && (
                <div className="space-y-2" dir="ltr">
                  <div className="flex flex-wrap gap-1.5">
                    {LETTERS_TILES.map((ltr) => (
                      <button
                        key={ltr}
                        type="button"
                        onClick={() => handleInsertToken(ltr, true)}
                        className="w-8 h-8 rounded-lg bg-[#161616] hover:bg-[#c5a059] text-white hover:text-black border border-[#2a2a2a] font-mono font-bold text-xs transition-colors cursor-pointer"
                      >
                        {ltr}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#1b1b1b]">
                    <span className="text-[11px] text-[#777] font-serif mr-1" dir="rtl">
                      مقاطع صوتية:
                    </span>
                    {PHONICS_CLUSTERS.map((cl) => (
                      <button
                        key={cl}
                        type="button"
                        onClick={() => handleInsertToken(cl, true)}
                        className="px-2.5 py-1 rounded-lg bg-[#141414] hover:bg-[#c5a059] text-[#c5a059] hover:text-black border border-[#2a2a2a] font-mono font-bold text-xs transition-colors cursor-pointer"
                      >
                        {cl}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {builderPalette === 'words' && (
                <div className="flex flex-wrap gap-1.5" dir="ltr">
                  {CORE_WORDS_TILES.map((word) => (
                    <button
                      key={word}
                      type="button"
                      onClick={() => handleInsertToken(word, false)}
                      className="px-3 py-1.5 rounded-lg bg-[#161616] hover:bg-[#c5a059] text-white hover:text-black border border-[#2a2a2a] font-sans text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              )}

              {builderPalette === 'connectors' && (
                <div className="flex flex-wrap gap-1.5" dir="ltr">
                  {CONNECTOR_TILES.map((phrase) => (
                    <button
                      key={phrase}
                      type="button"
                      onClick={() => handleInsertToken(phrase, false)}
                      className="px-3 py-1.5 rounded-lg bg-[#18140c] hover:bg-[#c5a059] text-[#e5d2a7] hover:text-black border border-[#c5a059]/30 font-serif text-xs font-bold transition-colors cursor-pointer"
                    >
                      {phrase}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Main Bilingual Text Area */}
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                  <label className="text-xs font-serif text-[#ccc] font-bold">
                    اكتب بالعربية (لتُترجم وتُنطق بالإنجليزية) أو بالإنجليزية أو ركّب من اللوحة أعلاه:
                  </label>
                  {composedInput.trim() && (
                    <span
                      className={`text-[11px] font-serif font-bold ${
                        inputHasArabic ? 'text-amber-300' : 'text-emerald-400'
                      }`}
                    >
                      {inputHasArabic
                        ? 'نص عربي — سيُترجم تلقائياً إلى الإنجليزية بالذكاء الاصطناعي'
                        : 'نص إنجليزي — جاهز للنطق الذكي والتدقيق'}
                    </span>
                  )}
                </div>

                <textarea
                  value={composedInput}
                  onChange={(e) => {
                    setComposedInput(e.target.value);
                    setComposeError(null);
                  }}
                  placeholder="مثال بالعربية: أؤمن أن المعرفة والعزيمة تصنعان المستقبل — أو اكتب بالإنجليزية: Knowledge builds our future."
                  dir="auto"
                  rows={3}
                  className="w-full p-3.5 rounded-2xl bg-[#080808] border border-[#2e2e2e] focus:border-[#c5a059] text-white text-base font-sans outline-none transition-colors leading-relaxed placeholder-[#555]"
                />
              </div>

              {!inputHasArabic && (
                <div>
                  <label className="block text-xs font-serif text-[#888] mb-1.5">
                    المعنى بالعربية (اختياري — يُولّد تلقائياً بالذكاء الاصطناعي إذا تُرك فارغاً):
                  </label>
                  <input
                    type="text"
                    value={composedTranslation}
                    onChange={(e) => setComposedTranslation(e.target.value)}
                    placeholder="اكتب ترجمة عربية مخصصة إن رغبت..."
                    className="w-full p-3 rounded-xl bg-[#080808] border border-[#2e2e2e] focus:border-[#c5a059] text-white text-sm font-serif outline-none transition-colors placeholder-[#444]"
                  />
                </div>
              )}
            </div>

            {composeError && (
              <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-200 flex items-center gap-2 font-serif">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{composeError}</span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={handleQuickPreviewListen}
                disabled={!composedInput.trim() || isComposingAI || isPreviewSpeaking}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#161616] hover:bg-[#222] disabled:opacity-40 text-[#c5a059] border border-[#2e2e2e] text-xs font-serif font-bold transition-all cursor-pointer"
              >
                {isPreviewSpeaking ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
                <span>
                  {inputHasArabic
                    ? 'ترجمة واستماع فوري بالصوت المختار'
                    : 'استماع فوري بالصوت المختار'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleExecuteCompose}
                disabled={!composedInput.trim() || isComposingAI}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-serif font-bold text-sm transition-all shadow-lg ${
                  composedInput.trim() && !isComposingAI
                    ? 'bg-[#c5a059] hover:bg-[#d4af37] text-black cursor-pointer'
                    : 'bg-[#222] text-[#666] cursor-not-allowed'
                }`}
              >
                {isComposingAI ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4 rotate-180" />
                )}
                <span>
                  {isComposingAI
                    ? 'جاري الترجمة والتحليل الصوتي...'
                    : inputHasArabic
                    ? 'ترجمة للإنجليزية وبناء بطاقة التدريب'
                    : 'تحويل لبطاقة تدريب وتصحيح نطق'}
                </span>
              </button>
            </div>
          </div>

          {/* Current Active Composed Interactive Card */}
          {currentActiveComposedCard && (
            <div className="space-y-2">
              <h4 className="text-sm font-serif font-bold text-[#c5a059] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#c5a059]" />
                <span>البطاقة التفاعلية النشطة لجملتك الحالية:</span>
              </h4>

              <InteractiveRhetoricCard
                id={currentActiveComposedCard.id}
                en={currentActiveComposedCard.en}
                ar={currentActiveComposedCard.ar}
                nhqra={currentActiveComposedCard.nhqra}
                ipa={currentActiveComposedCard.ipa}
                rhetoricalTip={currentActiveComposedCard.rhetoricalTip}
                badge="جملتك المركّبة الحالية"
                badgeColor="bg-[#c5a059]/20 text-[#c5a059] border-[#c5a059]/40"
                isMastered={masteredIds.includes(currentActiveComposedCard.id)}
                onMastered={handleCardMastered}
                educationLevel={activeProfile?.educationLevel || 'secondary'}
                voiceId={selectedVoiceId}
                onVoiceChange={setSelectedVoiceId}
              />
            </div>
          )}

          {/* Saved Composed Sentences */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between gap-2 border-b border-[#222] pb-2">
              <h4 className="text-base font-serif font-bold text-white">
                جملي المركّبة والمحفوظة ({savedComposedSentences.length})
              </h4>
              <span className="text-xs text-[#888] font-serif">
                محفوظة في حسابك للتدرب في أي وقت
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {savedComposedSentences.map((sentence) => (
                <div key={sentence.id} className="relative">
                  <div className="absolute top-4 left-4 z-20">
                    <button
                      onClick={() => handleDeleteComposed(sentence.id)}
                      className="p-1.5 rounded-lg bg-[#141414] hover:bg-rose-950/40 text-[#666] hover:text-rose-400 border border-[#2a2a2a] hover:border-rose-500/40 transition-colors cursor-pointer"
                      title="حذف الجملة"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <InteractiveRhetoricCard
                    id={sentence.id}
                    en={sentence.en}
                    ar={sentence.ar}
                    nhqra={sentence.nhqra}
                    ipa={sentence.ipa}
                    rhetoricalTip={sentence.rhetoricalTip}
                    subTitle={`أضيفت بتاريخ: ${new Date(sentence.createdAt).toLocaleDateString('ar-DZ')}`}
                    badge="جملي المركّبة"
                    badgeColor="bg-sky-500/15 text-sky-400 border-sky-500/30"
                    isMastered={masteredIds.includes(sentence.id)}
                    onMastered={handleCardMastered}
                    educationLevel={activeProfile?.educationLevel || 'secondary'}
                    voiceId={selectedVoiceId}
                    onVoiceChange={setSelectedVoiceId}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* PART B: الأحرف والأرقام */}
      {/* ========================================================================= */}
      {activeTab === 'alphabet_numbers' && (
        <div className="space-y-6">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              onClick={() => setAlphNumSubTab('alphabet')}
              className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-serif font-bold transition-all cursor-pointer ${
                alphNumSubTab === 'alphabet'
                  ? 'bg-sky-500 text-black shadow-md'
                  : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
              }`}
            >
              بطاقات الأحرف الإنجليزية الـ 26 (A - Z)
            </button>

            <button
              onClick={() => setAlphNumSubTab('numbers')}
              className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-serif font-bold transition-all cursor-pointer ${
                alphNumSubTab === 'numbers'
                  ? 'bg-emerald-500 text-black shadow-md'
                  : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
              }`}
            >
              بطاقات الأرقام من 1 إلى 9 (One - Nine)
            </button>
          </div>

          {alphNumSubTab === 'alphabet' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#121212] border border-[#222] flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <h4 className="font-serif font-bold text-white text-sm">
                    الحروف الإنجليزية الـ 26: تدرّب على نطق الحرف مفرداً أو في كلمة أو جملة
                  </h4>
                  <p className="text-xs text-[#888] mt-0.5">
                    بدّل بين «الحرف»، «الكلمة»، و«الجملة» في كل بطاقة وتلقَّ تصحيحاً دقيقاً باللونين الأحمر والأخضر.
                  </p>
                </div>
                <span className="text-xs font-mono text-sky-400 font-bold">26 Letters</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {englishAlphabetList.map((item) => (
                  <InteractiveRhetoricCard
                    key={item.letter}
                    id={`alpha_${item.letter}`}
                    en={item.exampleSentence}
                    ar={`${item.letterCase} (${item.arSound}) · ${item.exampleWord}: ${item.exampleTranslation} — ${item.exampleSentenceAr}`}
                    nhqra={`لفظ الحرف: [${item.arSound}] · ${item.nhqra}`}
                    ipa={item.sound}
                    badge={`الحرف ${item.letter}`}
                    badgeColor="bg-sky-500/15 text-sky-300 border-sky-500/30"
                    isMastered={masteredIds.includes(`alpha_${item.letter}`)}
                    onMastered={handleCardMastered}
                    educationLevel={activeProfile?.educationLevel || 'secondary'}
                    voiceId={selectedVoiceId}
                    onVoiceChange={setSelectedVoiceId}
                    practiceModes={[
                      { label: 'الجملة', text: item.exampleSentence },
                      { label: 'الكلمة', text: item.exampleWord },
                      { label: 'الحرف فقط', text: item.letter },
                    ]}
                  />
                ))}
              </div>
            </div>
          )}

          {alphNumSubTab === 'numbers' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#121212] border border-[#222] flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <h4 className="font-serif font-bold text-white text-sm">
                    الأرقام الإنجليزية من 1 إلى 9 مع اللفظ وجملة تطبيقية
                  </h4>
                  <p className="text-xs text-[#888] mt-0.5">
                    تدرّب على نطق الرقم مفرداً أو ضمن جملة خطابية.
                  </p>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-bold">Digits 1 - 9</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {englishNumbersList.map((num) => (
                  <InteractiveRhetoricCard
                    key={num.digit}
                    id={`num_${num.digit}`}
                    en={num.sentence}
                    ar={`${num.word} (${num.arWord}) · ${num.sentenceAr}`}
                    nhqra={`النطق الصوتي: [${num.nhqra}]`}
                    ipa={num.sound}
                    badge={`الرقم ${num.digit}`}
                    badgeColor="bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                    isMastered={masteredIds.includes(`num_${num.digit}`)}
                    onMastered={handleCardMastered}
                    educationLevel={activeProfile?.educationLevel || 'secondary'}
                    voiceId={selectedVoiceId}
                    onVoiceChange={setSelectedVoiceId}
                    practiceModes={[
                      { label: 'الجملة', text: num.sentence },
                      { label: 'الرقم', text: num.word },
                    ]}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* PART C: الأكثر استعمالاً في الإنجليزية */}
      {/* ========================================================================= */}
      {activeTab === 'common' && (
        <div className="space-y-6">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              onClick={() => setCommonSubTab('vocab')}
              className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-serif font-bold transition-all cursor-pointer ${
                commonSubTab === 'vocab'
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
              }`}
            >
              المفردات الأكثر شيوعاً واستعمالاً
            </button>

            <button
              onClick={() => setCommonSubTab('sentences')}
              className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-serif font-bold transition-all cursor-pointer ${
                commonSubTab === 'sentences'
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
              }`}
            >
              الجمل الأكثر استعمالاً في الخطاب اليومي
            </button>
          </div>

          {commonSubTab === 'vocab' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mostUsedVocabularyList.map((vocab) => (
                <InteractiveRhetoricCard
                  key={vocab.id}
                  id={vocab.id}
                  en={vocab.example}
                  ar={`${vocab.word}: ${vocab.ar} · ${vocab.exampleAr}`}
                  nhqra={`نطق الكلمة: [${vocab.nhqra}] · المثال: ${vocab.exampleNhqra}`}
                  badge={vocab.category}
                  badgeColor="bg-amber-500/15 text-amber-300 border-amber-500/30"
                  isMastered={masteredIds.includes(vocab.id)}
                  onMastered={handleCardMastered}
                  educationLevel={activeProfile?.educationLevel || 'secondary'}
                  voiceId={selectedVoiceId}
                  onVoiceChange={setSelectedVoiceId}
                  practiceModes={[
                    { label: 'المثال', text: vocab.example },
                    { label: 'الكلمة', text: vocab.word },
                  ]}
                />
              ))}
            </div>
          )}

          {commonSubTab === 'sentences' && (
            <div className="grid grid-cols-1 gap-4">
              {mostUsedDailySentences.map((sent) => (
                <InteractiveRhetoricCard
                  key={sent.id}
                  id={sent.id}
                  en={sent.en}
                  ar={sent.ar}
                  nhqra={sent.nhqra}
                  subTitle={sent.situation}
                  badge="جملة يومية شائعة"
                  badgeColor="bg-amber-500/15 text-amber-300 border-amber-500/30"
                  isMastered={masteredIds.includes(sent.id)}
                  onMastered={handleCardMastered}
                  educationLevel={activeProfile?.educationLevel || 'secondary'}
                  voiceId={selectedVoiceId}
                  onVoiceChange={setSelectedVoiceId}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* PART D: جمل لازم تقولها */}
      {/* ========================================================================= */}
      {activeTab === 'must_say' && (
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-2.5 p-1 rounded-2xl bg-[#121212] border border-[#242424]">
            <button
              onClick={() => setMustSayLevel('middle')}
              className={`py-2.5 px-3 rounded-xl text-xs md:text-sm font-serif font-bold transition-all cursor-pointer ${
                mustSayLevel === 'middle'
                  ? 'bg-sky-500 text-black shadow-md'
                  : 'bg-transparent text-[#888] hover:text-white'
              }`}
            >
              قسم المتوسط (Middle)
            </button>

            <button
              onClick={() => setMustSayLevel('secondary')}
              className={`py-2.5 px-3 rounded-xl text-xs md:text-sm font-serif font-bold transition-all cursor-pointer ${
                mustSayLevel === 'secondary'
                  ? 'bg-emerald-500 text-black shadow-md'
                  : 'bg-transparent text-[#888] hover:text-white'
              }`}
            >
              قسم الثانوي (Secondary)
            </button>

            <button
              onClick={() => setMustSayLevel('university')}
              className={`py-2.5 px-3 rounded-xl text-xs md:text-sm font-serif font-bold transition-all cursor-pointer ${
                mustSayLevel === 'university'
                  ? 'bg-[#c5a059] text-black shadow-md'
                  : 'bg-transparent text-[#888] hover:text-white'
              }`}
            >
              قسم الجامعي (University)
            </button>
          </div>

          {mustSayLevel === 'middle' && (
            <div className="grid grid-cols-1 gap-4">
              {middleMustSaySentences.map((sent) => (
                <InteractiveRhetoricCard
                  key={sent.id}
                  id={sent.id}
                  en={sent.en}
                  ar={sent.ar}
                  nhqra={sent.nhqra}
                  subTitle={sent.situation}
                  badge="متوسط · تواصل دراسي"
                  badgeColor="bg-sky-500/15 text-sky-300 border-sky-500/30"
                  isMastered={masteredIds.includes(sent.id)}
                  onMastered={handleCardMastered}
                  educationLevel="middle"
                  voiceId={selectedVoiceId}
                  onVoiceChange={setSelectedVoiceId}
                />
              ))}
            </div>
          )}

          {mustSayLevel === 'secondary' && (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <button
                  onClick={() => setMustSaySecStream('science')}
                  className={`px-5 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer ${
                    mustSaySecStream === 'science'
                      ? 'bg-emerald-500 text-black shadow-md'
                      : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
                  }`}
                >
                  الشعبة العلمية
                </button>

                <button
                  onClick={() => setMustSaySecStream('lettres')}
                  className={`px-5 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer ${
                    mustSaySecStream === 'lettres'
                      ? 'bg-teal-500 text-black shadow-md'
                      : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
                  }`}
                >
                  شعبة الآداب واللغات
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {(mustSaySecStream === 'science'
                  ? secondaryScientificMustSaySentences
                  : secondaryLiteraryMustSaySentences
                ).map((sent) => (
                  <InteractiveRhetoricCard
                    key={sent.id}
                    id={sent.id}
                    en={sent.en}
                    ar={sent.ar}
                    nhqra={sent.nhqra}
                    subTitle={sent.situation}
                    badge={
                      mustSaySecStream === 'science'
                        ? 'ثانوي · شعبة علمية'
                        : 'ثانوي · شعبة أدبية ولغات'
                    }
                    badgeColor="bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                    isMastered={masteredIds.includes(sent.id)}
                    onMastered={handleCardMastered}
                    educationLevel="secondary"
                    voiceId={selectedVoiceId}
                    onVoiceChange={setSelectedVoiceId}
                  />
                ))}
              </div>
            </div>
          )}

          {mustSayLevel === 'university' && (
            <div className="space-y-4">
              {universityEnglishSentences.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#0d0d0d] border border-[#222] text-center space-y-2">
                  <div className="text-xs font-serif font-bold text-white">
                    استخدم تبويب «ركّب جملتك والترجمة» أعلاه لبناء جملك الأكاديمية الخاصة والتدرب عليها بـ 4 أصوات ولكنتين.
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {universityEnglishSentences.map((sent) => (
                    <InteractiveRhetoricCard
                      key={sent.id}
                      id={sent.id}
                      en={sent.en}
                      ar={sent.ar}
                      nhqra={sent.nhqra}
                      subTitle={sent.situation}
                      badge="جامعي · L1-ENG-S1"
                      badgeColor="bg-[#c5a059]/15 text-[#c5a059] border-[#c5a059]/30"
                      isMastered={masteredIds.includes(sent.id)}
                      onMastered={handleCardMastered}
                      educationLevel="university"
                      voiceId={selectedVoiceId}
                      onVoiceChange={setSelectedVoiceId}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
