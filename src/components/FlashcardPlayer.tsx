import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Lesson, CardItem, Level, StudentProfile } from '../types';
import {
  evaluatePronunciation,
  alignLiveInterimWords,
  PronunciationResult,
  PRONUNCIATION_SYSTEM_TITLE_AR
} from '../utils/pronunciation';
import { audioMicGuard } from '../utils/audioMicGuard';
import { useSafeSpeechPractice } from '../utils/useSafeSpeechPractice';
import { PronunciationDiffView } from './PronunciationDiffView';
import { getTheme } from '../utils/themeStyles';
import { sounds } from '../utils/audioEffects';
import { fireCardMasteredBurst, fireConfettiFireworks } from '../utils/confettiEffects';
import { LessonCelebrationModal } from './LessonCelebrationModal';
import {
  ChevronRight,
  ChevronLeft,
  Volume2,
  Turtle,
  Mic,
  MicOff,
  Star,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  Award,
  Layers,
  Eye,
  EyeOff
} from 'lucide-react';

interface FlashcardPlayerProps {
  level: Level;
  lesson: Lesson;
  favorites: string[];
  masteredCardIds: string[];
  activeProfile?: StudentProfile | null;
  onBack: () => void;
  onToggleFavorite: (cardId: string) => void;
  onCardMastered: (cardId: string) => void;
  onLessonComplete: () => void;
}

type LearningTab = 'cards' | 'grammar' | 'quiz';

export const FlashcardPlayer: React.FC<FlashcardPlayerProps> = ({
  level,
  lesson,
  favorites,
  masteredCardIds,
  activeProfile,
  onBack,
  onToggleFavorite,
  onCardMastered,
  onLessonComplete
}) => {
  const [activeTab, setActiveTab] = useState<LearningTab>('cards');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<PronunciationResult | null>(null);
  const [showTransliteration, setShowTransliteration] = useState(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  // Quiz State
  const [quizQuestionIndex, setQuizQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);

  const theme = getTheme(activeProfile?.educationLevel || (level.id as any));

  const validItems = useMemo(() => (lesson.items || []).filter(Boolean), [lesson.items]);
  const currentCard: CardItem | undefined =
    validItems.length > 0
      ? (validItems[currentIndex] || validItems[0])
      : undefined;
  const isFavorite = currentCard ? favorites.includes(currentCard.id) : false;
  const isMastered = currentCard ? masteredCardIds.includes(currentCard.id) : false;

  // Load voices for SpeechSynthesis
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const loadVoices = () => {
      const allVoices = window.speechSynthesis.getVoices();
      const englishVoices = allVoices.filter((v) => v.lang.startsWith('en'));
      setVoices(englishVoices);

      if (englishVoices.length > 0 && !selectedVoice) {
        const preferred =
          englishVoices.find(
            (v) =>
              v.name.includes('Google') ||
              v.name.includes('Natural') ||
              v.name.includes('US')
          ) || englishVoices[0];
        setSelectedVoice(preferred);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, [selectedVoice]);

  const handleSpeechResult = (transcript: string) => {
    if (!currentCard) return;
    const ageCategory = activeProfile?.educationLevel || 'primary';
    const res = evaluatePronunciation(transcript, currentCard.en, ageCategory);
    setFeedback(res);

    if (res.isPassed) {
      sounds.playSuccess();
      fireCardMasteredBurst();
      onCardMastered(currentCard.id);
    }
  };

  const {
    isRecording,
    isTranscribing,
    liveTranscript,
    isSystemSpeaking,
    isEchoCooldown,
    isMicLocked,
    micSupported: browserSupportsSTT,
    startRecording,
    stopRecording,
    clearLiveTranscript,
  } = useSafeSpeechPractice({
    lang: 'en-US',
    onTranscript: handleSpeechResult,
    onError: (msg) => {
      setFeedback({
        score: 0,
        recognizedText: '',
        isPassed: false,
        status: 'retry',
        feedback: msg,
      });
    },
  });

  const livePreview = useMemo(
    () => alignLiveInterimWords(liveTranscript, currentCard?.en || ''),
    [liveTranscript, currentCard?.en]
  );

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showCelebration || activeTab !== 'cards') return;

      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === ' ' && !isRecording) {
        e.preventDefault();
        speak(false);
      } else if (e.key === 'l' || e.key === 'L') {
        speak(false);
      } else if (e.key === 's' || e.key === 'S') {
        speak(true);
      } else if (e.key === 'm' || e.key === 'M') {
        toggleRecording();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, isRecording, isMicLocked, showCelebration, activeTab]);

  // Auto speak on card change
  useEffect(() => {
    if (activeTab === 'cards') {
      setFeedback(null);
      clearLiveTranscript();
      const timer = setTimeout(() => {
        speak(false);
      }, 300);
      return () => {
        clearTimeout(timer);
        audioMicGuard.stopAllSystemAudio();
      };
    }
  }, [currentIndex, activeTab, clearLiveTranscript]);

  const speak = (slow = false, customText?: string) => {
    if (!currentCard) return;
    audioMicGuard.speakWithBrowserTTS(customText || currentCard.en, {
      lang: 'en-US',
      rate: slow ? 0.6 : 0.9,
      pitch: 1.0,
      voice: selectedVoice,
    });
  };

  const toggleRecording = () => {
    if (!browserSupportsSTT || isMicLocked) return;

    if (isRecording) {
      stopRecording();
    } else {
      setFeedback(null);
      clearLiveTranscript();
      startRecording();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      sounds.playClick();
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentCard) {
      onCardMastered(currentCard.id);
    }

    if (currentIndex < validItems.length - 1) {
      sounds.playClick();
      setCurrentIndex((prev) => prev + 1);
    } else {
      sounds.playFanfare();
      setShowCelebration(true);
      onLessonComplete();
    }
  };

  // Generate interactive quiz questions from lesson items
  const quizQuestions = useMemo(() => {
    if (!lesson.items || lesson.items.length === 0) return [];
    return lesson.items.slice(0, 5).map((item, qIdx) => {
      // Pick 2 wrong choices from other items
      const otherItems = lesson.items.filter((i) => i.id !== item.id);
      const wrong1 = otherItems[0]?.ar || otherItems[0]?.en || 'عبارة تجريبية';
      const wrong2 = otherItems[1]?.ar || otherItems[1]?.en || 'معنى بديل';
      const ans = item.ar || item.en;
      const options = [ans, wrong1, wrong2].sort(() => 0.5 - Math.random());
      const correctIndex = options.indexOf(ans);

      return {
        id: `q_${item.id}_${qIdx}`,
        englishText: item.en,
        nhqra: item.nhqra,
        options,
        correctIndex
      };
    });
  }, [lesson]);

  const currentQuizQ = quizQuestions[quizQuestionIndex];

  const handleQuizSelect = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(idx);
  };

  const handleQuizSubmit = () => {
    if (selectedAnswer === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);

    if (selectedAnswer === currentQuizQ.correctIndex) {
      sounds.playSuccess();
      setQuizScore((prev) => prev + 1);
    } else {
      sounds.playClick();
    }
  };

  const handleQuizNext = () => {
    if (quizQuestionIndex < quizQuestions.length - 1) {
      setQuizQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
      sounds.playClick();
    } else {
      setIsQuizCompleted(true);
      sounds.playFanfare();
      fireConfettiFireworks();
    }
  };

  const resetQuiz = () => {
    setQuizQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setQuizScore(0);
    setIsQuizCompleted(false);
  };

  // If lesson has no training cards yet (e.g. pending batch injection)
  if (!currentCard || !lesson.items || lesson.items.length === 0) {
    return (
      <div className="w-full max-w-3xl mx-auto px-4 py-8 space-y-6 text-right font-sans">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] text-white border border-[#2a2a2a] text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
          >
            <ChevronRight className="w-4 h-4 text-[#c5a059]" />
            <span>العودة لقائمة الدروس</span>
          </button>
          <span className="text-xs text-[#888] font-mono">
            {lesson.category || 'English Licence'}
          </span>
        </div>

        <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-b from-[#141414] to-[#0c0c0c] border border-[#262626] text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#1a1710] border border-[#c5a059]/40 flex items-center justify-center text-3xl shadow-inner text-[#c5a059]">
            {lesson.icon || '📘'}
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-lg md:text-xl font-serif font-bold text-white">
              {lesson.name}
            </h3>
            <p className="text-xs text-[#aaa] leading-relaxed">
              {lesson.description || 'هذا الدرس مجهز في الهيكل الأكاديمي وبانتظار حقن بطاقات المحتوى التعليمي والتطبيقي.'}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] text-[11px] text-[#c5a059] font-mono">
            <span>الحالة: قيد انتظار دفعة البطاقات (Batch Ingestion)</span>
          </div>
          <div className="pt-2">
            <button
              onClick={onBack}
              className="px-5 py-2.5 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs transition-all cursor-pointer shadow-md inline-flex items-center gap-2"
            >
              <span>العودة لقائمة الدروس النشطة</span>
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-4 space-y-4 text-right">
      {/* Top Header & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0d0d0d] hover:bg-[#141414] text-[#888] hover:text-white border border-[#1f1f1f] text-xs font-serif font-semibold transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 text-[#c5a059]" />
          <span>العودة لقائمة الدروس</span>
        </button>

        {/* Pedagogical Step Tabs (Unit -> Vocabulary/Pronunciation -> Grammar -> Quiz) */}
        <div className="flex items-center p-1 bg-[#101010] border border-[#222] rounded-xl text-xs">
          <button
            onClick={() => setActiveTab('cards')}
            className={`px-3 py-1.5 rounded-lg font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'cards'
                ? `${theme.buttonPrimary} text-xs`
                : 'text-[#888] hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>١. المفردات والنطق</span>
          </button>

          <button
            onClick={() => setActiveTab('grammar')}
            className={`px-3 py-1.5 rounded-lg font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'grammar'
                ? `${theme.buttonPrimary} text-xs`
                : 'text-[#888] hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>٢. القواعد والتراكيب</span>
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-1.5 rounded-lg font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'quiz'
                ? `${theme.buttonPrimary} text-xs`
                : 'text-[#888] hover:text-white'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>٣. الاختبار السريع</span>
          </button>
        </div>
      </div>

      {/* Browser STT Alert if not supported */}
      {!browserSupportsSTT && (
        <div className="p-3.5 rounded-xl bg-[#141414] border border-[#262626] text-xs text-[#c5a059] flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 text-[#c5a059] shrink-0" />
          <span>
            خاصية التعرّف الصوتي غير مفعلة أو غير مدعومة في هذا المتصفح، لكن يمكنك الاستماع لكافة الدروس والتدرّب على القواعد والاختبارات بنجاح.
          </span>
        </div>
      )}

      {/* TAB 1: FLASHCARDS, LISTENING & PRONUNCIATION */}
      {activeTab === 'cards' && (
        <div className="space-y-4">
          {/* Interactive Stepper */}
          <div className="flex items-center justify-between px-2">
            <div className="text-xs text-[#888]">
              البطاقة <span className="text-[#c5a059] font-bold">{currentIndex + 1}</span> من{' '}
              {lesson.items.length}
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {lesson.items.map((item, i) => {
                const isDone = masteredCardIds.includes(item.id);
                const isCurrent = i === currentIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      sounds.playClick();
                      setCurrentIndex(i);
                    }}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      isCurrent
                        ? 'w-6 bg-[#c5a059] shadow-sm shadow-[#c5a059]/50 ring-1 ring-[#c5a059]'
                        : isDone
                        ? 'w-2 bg-emerald-500'
                        : 'w-2 bg-[#1f1f1f] hover:bg-[#333]'
                    }`}
                    title={`البطاقة ${i + 1}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Card Container */}
          <div
            className={`relative rounded-2xl ${theme.cardBg} border ${theme.cardBorder} px-5 pt-3.5 pb-6 md:px-7 md:pt-4 md:pb-7 shadow-2xl overflow-hidden transition-all duration-300`}
          >
            {/* 1. Raised Top Header: Star Favorite & Category Label */}
            <div className="flex items-center justify-between gap-3 pb-2.5 -mt-0.5 border-b border-[#1f1f1f]">
              <button
                onClick={() => {
                  if (!currentCard) return;
                  sounds.playClick();
                  onToggleFavorite(currentCard.id);
                }}
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  isFavorite
                    ? 'bg-[#161616] text-[#c5a059] border border-[#c5a059]'
                    : 'bg-[#111111] text-[#777] hover:text-[#c5a059] border border-[#1f1f1f]'
                }`}
                title={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
                aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
              >
                <Star className={`w-4 h-4 ${isFavorite ? 'fill-[#c5a059]' : ''}`} />
              </button>

              <div className="flex items-center gap-2 text-xs">
                <span className="font-serif font-bold text-[#c5a059]">
                  {lesson.category || 'مفردات الدرس'}
                </span>
                {isMastered && (
                  <>
                    <span className="text-[#444]" aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-emerald-400 text-[11px] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>متقن</span>
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Central Content: Strict Top-to-Bottom Pedagogical Order */}
            <div className="text-center pt-4 pb-3 space-y-4">
              {currentCard?.num && (
                <div className="text-4xl md:text-5xl font-black text-[#c5a059] font-mono tabular-nums">
                  {currentCard.num}
                </div>
              )}

              {/* Optional Introductory Sentence */}
              {currentCard?.introSentence && (
                <div className="max-w-xl mx-auto p-3 rounded-xl bg-[#121212] border border-[#c5a059]/30 text-right text-xs">
                  <div className="flex items-center justify-between text-[#c5a059] text-[11px] mb-1 border-b border-[#222] pb-1">
                    <span className="font-serif font-bold">الجملة التمهيدية</span>
                    <button
                      type="button"
                      onClick={() => speak(false, currentCard?.introSentence)}
                      className="px-2 py-0.5 rounded bg-[#1c1c1c] hover:bg-[#282828] text-[#c5a059] hover:text-white border border-[#333] transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>استماع</span>
                    </button>
                  </div>
                  <div className="font-serif text-[#e5e5e5] text-sm text-left leading-relaxed select-text" dir="ltr">
                    {currentCard.introSentence}
                  </div>
                </div>
              )}

              {/* 2. Target Foreign Sentence + Integrated Microphone & Live Speech-to-Text Workspace */}
              <div className="p-4 md:p-5 rounded-xl bg-[#111111] border border-[#242424] space-y-3">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  {/* Live Word-by-Word Colored Target Sentence */}
                  <div
                    className="flex-1 w-full text-2xl md:text-3xl font-serif font-bold tracking-tight leading-snug select-text text-center sm:text-left"
                    dir="ltr"
                  >
                    {isRecording ? (
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1.5">
                        {livePreview.tokens.map((tok, tIdx) => (
                          <span
                            key={tIdx}
                            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md transition-colors duration-150 ${
                              tok.status === 'correct'
                                ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/50'
                                : tok.status === 'wrong'
                                ? 'bg-rose-950/70 text-rose-300 border border-rose-500/60 underline decoration-rose-400'
                                : 'text-white'
                            }`}
                          >
                            <span>{tok.expectedWord}</span>
                          </span>
                        ))}
                      </div>
                    ) : feedback && feedback.diffPairs && feedback.diffPairs.length > 0 ? (
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1.5">
                        {feedback.diffPairs
                          .filter((pair) => Boolean(pair.expectedWord))
                          .map((pair, pIdx) => (
                            <span
                              key={pIdx}
                              className={`inline-flex items-center px-1.5 py-0.5 rounded-md ${
                                pair.status === 'correct'
                                  ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-500/40'
                                  : 'bg-rose-950/65 text-rose-300 border border-rose-500/55 underline decoration-rose-400'
                              }`}
                            >
                              {pair.expectedWord}
                            </span>
                          ))}
                      </div>
                    ) : (
                      <span className="text-white">{currentCard?.en || ''}</span>
                    )}
                  </div>

                  {/* Integrated Microphone Trigger Directly Alongside the Text */}
                  {browserSupportsSTT ? (
                    <button
                      type="button"
                      onClick={toggleRecording}
                      disabled={isMicLocked || isTranscribing}
                      className={`shrink-0 inline-flex items-center gap-2 px-4 py-3 rounded-xl font-serif font-bold text-xs transition-all whitespace-nowrap ${
                        isMicLocked || isTranscribing
                          ? 'bg-[#181818] text-[#666] border border-[#2a2a2a] cursor-not-allowed'
                          : isRecording
                          ? 'bg-rose-950/85 text-rose-200 border-2 border-rose-500 ring-4 ring-rose-500/20 animate-pulse cursor-pointer'
                          : 'bg-[#181818] hover:bg-[#202020] text-[#c5a059] border border-[#c5a059]/70 hover:border-[#c5a059] shadow-sm cursor-pointer'
                      }`}
                      title={
                        isMicLocked
                          ? 'استمع أولاً حتى ينتهي الصوت'
                          : isRecording
                          ? 'إيقاف التسجيل'
                          : 'اضغط وانطق الجملة الآن'
                      }
                      aria-label={isRecording ? 'إيقاف الميكروفون' : 'تفعيل الميكروفون للنطق'}
                    >
                      {isMicLocked ? (
                        <MicOff className="w-4 h-4 text-[#666]" />
                      ) : (
                        <Mic className={`w-4 h-4 ${isRecording ? 'text-rose-300' : 'text-[#c5a059]'}`} />
                      )}
                      <span>
                        {isSystemSpeaking
                          ? 'استمع أولاً'
                          : isEchoCooldown
                          ? 'تجهيز...'
                          : isTranscribing
                          ? 'جاري التحليل...'
                          : isRecording
                          ? 'إيقاف النطق'
                          : 'انطق الآن'}
                      </span>
                    </button>
                  ) : null}
                </div>

                {/* Real-Time Live Speech-to-Text Transcript Line & Status */}
                <div className="pt-2.5 border-t border-[#1e1e1e] text-xs space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-serif text-[#888]">
                      {PRONUNCIATION_SYSTEM_TITLE_AR}
                    </span>
                    <span className="text-[11px] font-serif">
                      {isSystemSpeaking ? (
                        <span className="text-[#c5a059] font-bold">
                          استمع للنطق أولاً — الميكروفون مقفل أثناء الصوت
                        </span>
                      ) : isEchoCooldown ? (
                        <span className="text-amber-300">
                          لحظة لعزل الصدى قبل تفعيل الميكروفون...
                        </span>
                      ) : isTranscribing ? (
                        <span className="text-sky-300 font-bold">
                          جاري تحليل نطقك بدقة...
                        </span>
                      ) : isRecording ? (
                        <span className="text-rose-400 font-bold">
                          جاري الالتقاط المباشر — تحدث الآن
                        </span>
                      ) : (
                        <span className="text-[#777]">
                          اضغط على زر الميكروفون بجانب النص وانطق بصوت واضح
                        </span>
                      )}
                    </span>
                  </div>

                  {/* Live Streaming Transcript Box While Speaking */}
                  {isRecording && (
                    <div className="p-2.5 rounded-lg bg-[#090909] border border-[#262626] text-right space-y-1">
                      <div className="text-[11px] font-serif text-[#aaa]">
                        النص المنطوق مباشرة (أخضر = صحيح، أحمر = يحتاج تصحيح):
                      </div>
                      <div className="text-sm font-sans text-left min-h-[1.5rem] flex flex-wrap gap-1.5" dir="ltr">
                        {liveTranscript.trim() ? (
                          livePreview.tokens.some((t) => t.status !== 'pending') ? (
                            livePreview.tokens
                              .filter((t) => t.status !== 'pending' && t.spokenWord)
                              .map((t, idx) => (
                                <span
                                  key={idx}
                                  className={`px-2 py-0.5 rounded font-bold border ${
                                    t.status === 'correct'
                                      ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                                      : 'bg-rose-950/70 border-rose-500/60 text-rose-300'
                                  }`}
                                >
                                  {t.spokenWord}
                                </span>
                              ))
                          ) : (
                            <span className="text-[#ddd]">{liveTranscript}</span>
                          )
                        ) : (
                          <span className="text-xs text-[#666] font-serif" dir="rtl">
                            في انتظار صوتك... ستظهر كلماتك هنا فور نطقها
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Final Red/Green Comparison & Character Errors After Speaking */}
                  {!isRecording && feedback && currentCard && (
                    <PronunciationDiffView
                      result={feedback}
                      expectedText={currentCard.en}
                      compact
                    />
                  )}
                </div>
              </div>

              {/* 3. Phonetic Transliteration (النحكرة) with Show/Hide Self-Test Toggle */}
              {(currentCard?.nhqra || currentCard?.ipa) && (
                <div className="max-w-2xl mx-auto p-3 rounded-xl bg-[#121212] border border-[#222] space-y-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-serif text-[#888]">
                      النطق المكتوب (النحكرة)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playClick();
                        setShowTransliteration((prev) => !prev);
                      }}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#191919] hover:bg-[#222] border border-[#2c2c2c] text-[11px] font-serif font-bold text-[#c5a059] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {showTransliteration ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>إخفاء للاختبار</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>إظهار النطق</span>
                        </>
                      )}
                    </button>
                  </div>

                  {showTransliteration ? (
                    <div className="space-y-1 pt-0.5">
                      {currentCard?.nhqra && (
                        <div className="text-[#c5a059] text-base md:text-lg font-serif font-bold">
                          {currentCard.nhqra}
                        </div>
                      )}
                      {currentCard?.ipa && (
                        <div className="text-xs text-[#888] font-mono tracking-wider">
                          IPA: {currentCard.ipa}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-xs text-[#666] font-serif py-1">
                      النطق المكتوب مخفي — اقرأ الجملة الأجنبية بنفسك أو اضغط «إظهار النطق» للتحقق
                    </div>
                  )}
                </div>
              )}

              {/* 4. Arabic Translation */}
              {currentCard?.ar && (
                <div className="text-lg md:text-xl font-serif font-semibold text-[#e0e0e0] leading-relaxed max-w-xl mx-auto pt-0.5">
                  {currentCard.ar}
                </div>
              )}

              {/* 5. Single-Row Audio Control Bar: Listen Normal | Listen Slow | Voice Selector (No Repeat Button) */}
              <div className="pt-2 flex flex-nowrap items-center justify-center gap-2 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => speak(false)}
                  className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 min-h-[40px] rounded-xl ${theme.buttonPrimary} text-xs font-serif font-bold transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer whitespace-nowrap shrink-0`}
                >
                  <Volume2 className="w-4 h-4 shrink-0" />
                  <span>استمع عادي</span>
                </button>

                <button
                  type="button"
                  onClick={() => speak(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 min-h-[40px] rounded-xl bg-[#141414] hover:bg-[#1a1a1a] text-[#e0e0e0] font-serif font-medium text-xs border border-[#2a2a2a] hover:border-[#c5a059] transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Turtle className="w-4 h-4 text-[#c5a059] shrink-0" />
                  <span>نطق ببطء</span>
                </button>

                <div className="inline-flex items-center gap-1.5 px-2.5 py-2 min-h-[40px] rounded-xl bg-[#141414] border border-[#2a2a2a] text-xs shrink-0">
                  <span className="text-[11px] font-serif text-[#888] whitespace-nowrap hidden sm:inline">
                    اختيار الصوت:
                  </span>
                  <select
                    aria-label="اختيار الصوت"
                    className="bg-transparent text-[#e0e0e0] text-xs font-serif focus:outline-none max-w-[125px] sm:max-w-[165px] truncate cursor-pointer"
                    value={selectedVoice?.name || ''}
                    disabled={voices.length === 0}
                    onChange={(e) => {
                      const v = voices.find((item) => item.name === e.target.value);
                      if (v) setSelectedVoice(v);
                    }}
                  >
                    {voices.length > 0 ? (
                      voices.slice(0, 6).map((v) => (
                        <option key={v.name} value={v.name} className="bg-[#121212] text-[#e0e0e0]">
                          {v.name.replace(/Microsoft |Google |\(Natural\)| Online| Desktop/g, '').trim()} ({v.lang})
                        </option>
                      ))
                    ) : (
                      <option value="" className="bg-[#121212] text-[#e0e0e0]">
                        اختيار الصوت (الافتراضي)
                      </option>
                    )}
                  </select>
                </div>
              </div>

              {/* Optional Context / Academic Reference / Paragraph */}
              {(currentCard?.context || currentCard?.academicRef) && (
                <div className="p-3.5 rounded-xl bg-[#080808] border border-[#1f1f1f] text-right text-xs leading-relaxed max-w-xl mx-auto space-y-1.5">
                  {currentCard?.context && (
                    <div className="text-[#aaa] flex items-start gap-2">
                      <BookOpen className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-serif font-semibold text-[#c5a059]">سياق الاستعمال: </span>
                        <span>{currentCard.context}</span>
                      </div>
                    </div>
                  )}
                  {currentCard?.academicRef && (
                    <div className="text-[#888] text-[11px] flex items-start gap-2 font-mono">
                      <GraduationCap className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-serif font-semibold text-[#c5a059]">المرجع الأكاديمي: </span>
                        <span>{currentCard.academicRef}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {currentCard?.paragraph && (
                <div className="p-4 rounded-xl bg-[#080808] border border-[#222] text-left text-xs leading-relaxed max-w-xl mx-auto space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#c5a059] border-b border-[#1c1c1c] pb-1.5">
                    <span className="font-serif font-bold">الفقرة التابعة لها (Paragraph P):</span>
                    <button
                      onClick={() => speak(false, currentCard?.paragraph)}
                      className="px-2 py-0.5 rounded bg-[#161616] hover:bg-[#202020] text-[#c5a059] hover:text-white border border-[#2a2a2a] transition-all flex items-center gap-1 cursor-pointer"
                      title="استماع للفقرة"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span className="text-[10px]">استماع للفقرة</span>
                    </button>
                  </div>
                  <div className="font-serif text-[#bbb] leading-relaxed select-text" dir="ltr">
                    {currentCard.paragraph}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Card Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-[#1f1f1f]">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-serif font-bold transition-all ${
                  currentIndex === 0
                    ? 'opacity-40 cursor-not-allowed text-[#666]'
                    : 'bg-[#141414] hover:bg-[#1a1a1a] text-white border border-[#262626] cursor-pointer'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
                <span>السابق</span>
              </button>

              <button
                onClick={handleNext}
                className={`flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-serif font-bold ${theme.buttonPrimary} transition-all cursor-pointer`}
              >
                <span>{currentIndex === lesson.items.length - 1 ? 'إنهاء الدرس 🏆' : 'التالي'}</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GRAMMAR & SENTENCES */}
      {activeTab === 'grammar' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className={`p-6 rounded-2xl ${theme.cardBg} border ${theme.cardBorder} space-y-4`}>
            <div className="flex items-center gap-2 pb-3 border-b border-[#222]">
              <BookOpen className="w-5 h-5 text-[#c5a059]" />
              <h3 className="text-base font-serif font-bold text-white">
                القواعد والتراكيب اللغوية للدرس: {lesson.name}
              </h3>
            </div>

            <div className="text-xs text-[#ccc] leading-relaxed space-y-3">
              <p>
                {lesson.grammarNotes ||
                  'تعتمد هذه الوحدة على بناء الجمل البسيطة باستخدام الأفعال المساعدة (Verb to be / to do) وحروف الجر المناسبة للسياق.'}
              </p>
              {lesson.practiceTip && (
                <div className="p-3 rounded-xl bg-[#141414] border border-[#222] text-[#c5a059]">
                  💡 <strong>نصيحة التدريب:</strong> {lesson.practiceTip}
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-[#222]">
              <h4 className="text-xs font-serif font-bold text-[#c5a059] mb-3">
                نماذج الجمل والتراكيب في هذه الوحدة:
              </h4>
              <div className="space-y-2">
                {lesson.items.slice(0, 4).map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-[#111] border border-[#1f1f1f] flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-bold text-white">{item.en}</div>
                      <div className="text-[11px] text-[#888] mt-0.5">{item.ar}</div>
                    </div>
                    <button
                      onClick={() => {
                        audioMicGuard.speakWithBrowserTTS(item.en, {
                          lang: 'en-US',
                          rate: 0.9,
                          voice: selectedVoice,
                        });
                      }}
                      className="p-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#252525] text-[#c5a059] shrink-0 cursor-pointer"
                      title="استمع للجملة"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: INTERACTIVE QUIZ */}
      {activeTab === 'quiz' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className={`p-6 rounded-2xl ${theme.cardBg} border ${theme.cardBorder}`}>
            {!isQuizCompleted ? (
              <div className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-[#222]">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#c5a059]" />
                    <h3 className="text-base font-serif font-bold text-white">
                      اختبار التقييم السريع للوحدة
                    </h3>
                  </div>
                  <div className="text-xs text-[#888]">
                    السؤال <span className="text-[#c5a059] font-bold">{quizQuestionIndex + 1}</span>{' '}
                    من {quizQuestions.length}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#141414] border border-[#262626] text-center space-y-2">
                  <div className="text-xs text-[#888]">ما هو المعنى الصحيح للعبارة التالية:</div>
                  <div className="text-lg font-serif font-bold text-white">
                    "{currentQuizQ.englishText}"
                  </div>
                  <div className="text-xs text-[#c5a059] font-mono">
                    النطق: {currentQuizQ.nhqra}
                  </div>
                </div>

                {/* Multiple choice options */}
                <div className="space-y-2">
                  {currentQuizQ.options.map((option, optIdx) => {
                    const isSelected = selectedAnswer === optIdx;
                    const isCorrect = optIdx === currentQuizQ.correctIndex;
                    let style = 'bg-[#141414] border-[#222] text-[#ccc] hover:bg-[#1a1a1a]';

                    if (isAnswerSubmitted) {
                      if (isCorrect) {
                        style = 'bg-emerald-950/50 border-emerald-500 text-emerald-300 font-bold';
                      } else if (isSelected) {
                        style = 'bg-rose-950/50 border-rose-500 text-rose-300';
                      }
                    } else if (isSelected) {
                      style = 'bg-[#c5a059]/20 border-[#c5a059] text-white font-bold';
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleQuizSelect(optIdx)}
                        className={`w-full p-3.5 rounded-xl border text-xs font-serif text-right transition-all cursor-pointer flex items-center justify-between ${style}`}
                      >
                        <span>{option}</span>
                        {isAnswerSubmitted && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Quiz submit & next buttons */}
                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#222]">
                  {!isAnswerSubmitted ? (
                    <button
                      onClick={handleQuizSubmit}
                      disabled={selectedAnswer === null}
                      className={`px-5 py-2 rounded-xl text-xs font-serif font-bold ${
                        selectedAnswer === null
                          ? 'opacity-40 cursor-not-allowed bg-[#222] text-[#666]'
                          : `${theme.buttonPrimary} cursor-pointer`
                      }`}
                    >
                      تأكيد الإجابة
                    </button>
                  ) : (
                    <button
                      onClick={handleQuizNext}
                      className={`px-5 py-2 rounded-xl text-xs font-serif font-bold ${theme.buttonPrimary} cursor-pointer flex items-center gap-1`}
                    >
                      <span>
                        {quizQuestionIndex === quizQuestions.length - 1
                          ? 'عرض النتيجة النهائية 🏆'
                          : 'السؤال التالي'}
                      </span>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Quiz completion summary */
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center text-2xl shadow-lg">
                  🏆
                </div>
                <h3 className="text-lg font-serif font-bold text-white">
                  أحسنت! أتممت اختبار الوحدة بنجاح
                </h3>
                <p className="text-xs text-[#aaa]">
                  نتيجتك في هذا الاختبار:{' '}
                  <span className="text-[#c5a059] font-bold text-sm">
                    {quizScore} من {quizQuestions.length}
                  </span>
                </p>
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={resetQuiz}
                    className="px-4 py-2 rounded-xl bg-[#141414] border border-[#2a2a2a] hover:border-[#c5a059] text-xs font-bold text-[#c5a059] cursor-pointer"
                  >
                    إعادة الاختبار 🔄
                  </button>
                  <button
                    onClick={() => setActiveTab('cards')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold ${theme.buttonPrimary} cursor-pointer`}
                  >
                    العودة للبطاقات 📖
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Lesson Celebration Modal */}
      <LessonCelebrationModal
        isOpen={showCelebration}
        lesson={lesson}
        lessonName={lesson?.name}
        masteredCount={masteredCardIds.length}
        totalCards={lesson.items.length}
        onContinue={() => {
          setShowCelebration(false);
          onBack();
        }}
        onReplay={() => {
          setShowCelebration(false);
          setCurrentIndex(0);
        }}
        onClose={() => setShowCelebration(false)}
      />
    </div>
  );
};
