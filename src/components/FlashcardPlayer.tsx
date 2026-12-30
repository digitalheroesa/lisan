import React, { useState, useEffect, useMemo } from 'react';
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
import { PronunciationGateBanner } from './PronunciationGateBanner';
import { MicPermissionBanner } from './MicPermissionBanner';
import { usePronunciationGate } from '../hooks/usePronunciationGate';
import { CompactRhetoricRepeater } from './CompactRhetoricRepeater';
import { getTheme } from '../utils/themeStyles';
import { sounds } from '../utils/audioEffects';
import { fireCardMasteredBurst } from '../utils/confettiEffects';
import { LessonCelebrationModal } from './LessonCelebrationModal';
import {
  ChevronRight,
  ChevronLeft,
  Volume2,
  Turtle,
  Mic,
  MicOff,
  Star,
  CheckCircle2,
  AlertCircle,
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
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<PronunciationResult | null>(null);
  const [showTransliteration, setShowTransliteration] = useState(true);
  const [isolatedWord, setIsolatedWord] = useState<string | null>(null);
  const [externalSelection, setExternalSelection] = useState<{ id: number; text: string } | null>(null);
  const [isMiniRhetoricOpen, setIsMiniRhetoricOpen] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const theme = getTheme(activeProfile?.educationLevel || (level.id as any));

  const validItems = useMemo(() => (lesson.items || []).filter(Boolean), [lesson.items]);
  const currentCard: CardItem | undefined =
    validItems.length > 0
      ? (validItems[currentIndex] || validItems[0])
      : undefined;
  const isFavorite = currentCard ? favorites.includes(currentCard.id) : false;
  const isMastered = currentCard ? masteredCardIds.includes(currentCard.id) : false;
  const gateItemKey = currentCard
    ? `${activeProfile?.id || 'guest'}_${lesson.id}_${currentCard.id}`
    : '';
  const gate = usePronunciationGate(gateItemKey);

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
    const gateRes = gate.recordAttempt(res.score);

    if (gateRes.passed || res.isPassed) {
      sounds.playSuccess();
      if (gateRes.passed) {
        fireCardMasteredBurst();
        onCardMastered(currentCard.id);
      }
    }
  };

  const {
    isRecording,
    isTranscribing,
    liveTranscript,
    isSystemSpeaking,
    isEchoCooldown,
    isMicLocked,
    permissionState,
    micError,
    micSupported: browserSupportsSTT,
    startRecording,
    stopRecording,
    requestMicPermission,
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
      if (showCelebration) return;
      const targetTag = (e.target as HTMLElement | null)?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT') {
        return;
      }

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
  }, [currentIndex, isRecording, isMicLocked, showCelebration, gate.canProceed, gate.isPassed, validItems.length]);

  // Auto speak on card change
  useEffect(() => {
    setFeedback(null);
    setIsolatedWord(null);
    setExternalSelection(null);
    setIsMiniRhetoricOpen(false);
    clearLiveTranscript();
    const timer = setTimeout(() => {
      speak(false);
    }, 300);
    return () => {
      clearTimeout(timer);
      audioMicGuard.stopAllSystemAudio();
    };
  }, [currentIndex, clearLiveTranscript]);

  const speak = (slow = false, customText?: string) => {
    if (!currentCard) return;
    audioMicGuard.speakWithBrowserTTS(customText || currentCard.en, {
      lang: 'en-US',
      rate: slow ? 0.6 : 0.9,
      pitch: 1.0,
      voice: selectedVoice,
    });
  };

  const sendToCompactRhetoric = (text: string, highlightSingleWord: string | null) => {
    const normalized = text.replace(/\s+/g, ' ').trim();
    if (!normalized) return;
    if (isRecording) stopRecording();
    sounds.playClick();
    setIsolatedWord(highlightSingleWord);
    setExternalSelection({ id: Date.now(), text: normalized });
    setIsMiniRhetoricOpen(true);

    const speakable = /^[A-Za-z]$/.test(normalized)
      ? normalized.toUpperCase()
      : normalized;
    audioMicGuard.speakWithBrowserTTS(speakable, {
      lang: selectedVoice?.lang || 'en-US',
      rate: 0.92,
      pitch: 1.0,
      voice: selectedVoice,
    });
  };

  const handleWordClick = (rawWord: string) => {
    const cleaned = rawWord
      .replace(/^[.,!?;:'"()«»“”\-]+|[.,!?;:'"()«»“”\-]+$/g, '')
      .trim();
    if (!cleaned) return;
    sendToCompactRhetoric(cleaned, cleaned);
  };

  const captureSentenceSelection = () => {
    if (typeof window === 'undefined' || isRecording) return;
    const rawSel = window.getSelection()?.toString() || '';
    const normalized = rawSel.replace(/\s+/g, ' ').trim();
    if (normalized.length >= 1) {
      const singleWordHighlight = normalized.includes(' ') ? null : normalized;
      sendToCompactRhetoric(normalized, singleWordHighlight);
    }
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
    if (!gate.canProceed) return;

    if (currentCard && gate.isPassed) {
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

  // If lesson has no training cards yet
  if (!currentCard || !lesson.items || lesson.items.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-8 text-right font-sans">
        <div className="p-8 md:p-10 rounded-2xl bg-gradient-to-b from-[#141414] to-[#0c0c0c] border border-[#262626] text-center space-y-4 shadow-xl">
          <div className="flex justify-start">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] text-white border border-[#2a2a2a] text-xs font-serif font-bold transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-[#c5a059]" />
              <span>رجوع</span>
            </button>
          </div>
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#1a1710] border border-[#c5a059]/40 flex items-center justify-center text-3xl shadow-inner text-[#c5a059]">
            {lesson.icon || '📘'}
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-lg md:text-xl font-serif font-bold text-white">
              {lesson.name}
            </h3>
            <p className="text-xs text-[#aaa] leading-relaxed">
              {lesson.description || 'هذا الدرس مجهز وبانتظار إضافة البطاقات التعليمية.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-4 text-right">
      {/* Isolated Centered Learning Card */}
      <div
        className={`relative rounded-2xl ${theme.cardBg} border ${theme.cardBorder} px-5 pt-3.5 pb-6 md:px-7 md:pt-4 md:pb-7 shadow-2xl overflow-hidden transition-all duration-300`}
      >
        {/* 1. Top Header Corner: Small Back Button, Favorite Star & Category Label */}
        <div className="flex items-center justify-between gap-3 pb-2.5 -mt-0.5 border-b border-[#1f1f1f]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                audioMicGuard.stopAllSystemAudio();
                onBack();
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#111111] hover:bg-[#1a1a1a] text-[#aaa] hover:text-white border border-[#1f1f1f] text-[11px] font-serif font-bold transition-all cursor-pointer whitespace-nowrap shrink-0"
              title="العودة لقائمة الدروس"
            >
              <ChevronRight className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>رجوع</span>
            </button>

            <button
              type="button"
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
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-serif font-bold text-[#c5a059]">
              {lesson.category || 'مفردات الدرس'}
            </span>
            <span className="text-[#444]" aria-hidden="true">·</span>
            <span className="text-[11px] font-mono text-[#888] tabular-nums">
              {currentIndex + 1} / {validItems.length}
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

        {/* Central Content: Strict Top-to-Bottom Vocabulary & Pronunciation Flow */}
        <div className="text-center pt-4 pb-3 space-y-4">
          {!browserSupportsSTT && (
            <div className="p-3 rounded-xl bg-[#141414] border border-[#262626] text-xs text-[#c5a059] flex items-center gap-2 text-right">
              <AlertCircle className="w-4 h-4 text-[#c5a059] shrink-0" />
              <span>
                خاصية التعرّف الصوتي غير مدعومة في هذا المتصفح، ويمكنك الاستماع لجميع الدروس بشكل طبيعي.
              </span>
            </div>
          )}

          <MicPermissionBanner
            permissionState={permissionState}
            micError={micError}
            onRetryPermission={requestMicPermission}
          />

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
              {/* Target Sentence (Drag-select any letter/phrase/sentence OR tap any word -> auto-sends to Compact Rhetoric) */}
              <div
                className="flex-1 w-full text-2xl md:text-3xl font-serif font-bold tracking-tight leading-snug select-text text-center sm:text-left"
                dir="ltr"
                onMouseUp={captureSentenceSelection}
                onTouchEnd={() => setTimeout(captureSentenceSelection, 20)}
                onKeyUp={captureSentenceSelection}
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
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1.5 select-text">
                    {feedback.diffPairs
                      .filter((pair) => Boolean(pair.expectedWord))
                      .map((pair, pIdx) => {
                        const cleaned = (pair.expectedWord || '')
                          .replace(/^[.,!?;:'"()«»“”\-]+|[.,!?;:'"()«»“”\-]+$/g, '')
                          .toLowerCase();
                        const isIsolated =
                          Boolean(isolatedWord) &&
                          cleaned === isolatedWord?.toLowerCase();
                        return (
                          <span
                            key={pIdx}
                            role="button"
                            tabIndex={0}
                            onClick={() => {
                              const sel = window.getSelection()?.toString().trim() || '';
                              if (sel.length > 0) return;
                              handleWordClick(pair.expectedWord || '');
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleWordClick(pair.expectedWord || '');
                              }
                            }}
                            title="اضغط على الكلمة أو ظلّل أي حرف أو جزء لإرساله تلقائياً لمختصر فن الخطابة"
                            className={`inline-flex items-center px-1.5 py-0.5 rounded-md cursor-pointer transition-colors select-text ${
                              pair.status === 'correct'
                                ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-500/40 hover:border-[#c5a059]'
                                : 'bg-rose-950/65 text-rose-300 border border-rose-500/55 underline decoration-rose-400 hover:border-[#c5a059]'
                            } ${isIsolated ? 'ring-2 ring-[#c5a059]' : ''}`}
                          >
                            {pair.expectedWord}
                          </span>
                        );
                      })}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 select-text">
                    {(currentCard?.en || '')
                      .trim()
                      .split(/\s+/)
                      .filter(Boolean)
                      .map((wordToken, wIdx) => {
                        const cleaned = wordToken
                          .replace(/^[.,!?;:'"()«»“”\-]+|[.,!?;:'"()«»“”\-]+$/g, '')
                          .toLowerCase();
                        const isIsolated =
                          Boolean(isolatedWord) &&
                          cleaned === isolatedWord?.toLowerCase();
                        return (
                          <span
                            key={wIdx}
                            role="button"
                            tabIndex={0}
                            onClick={() => {
                              const sel = window.getSelection()?.toString().trim() || '';
                              if (sel.length > 0) return;
                              handleWordClick(wordToken);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleWordClick(wordToken);
                              }
                            }}
                            title="اضغط على الكلمة أو ظلّل أي حرف أو جزء لإرساله تلقائياً لمختصر فن الخطابة"
                            className={`rounded-md px-1 py-0.5 transition-colors cursor-pointer select-text hover:text-[#c5a059] hover:bg-[#c5a059]/10 ${
                              isIsolated
                                ? 'text-[#c5a059] bg-[#c5a059]/15 ring-1 ring-[#c5a059]/60'
                                : 'text-white'
                            }`}
                          >
                            {wordToken}
                          </span>
                        );
                      })}
                  </div>
                )}
              </div>

              {/* Integrated Microphone Trigger + Listen Normal Directly Underneath */}
              <div className="flex flex-col items-stretch gap-2 shrink-0">
                {browserSupportsSTT ? (
                  <button
                    type="button"
                    onClick={toggleRecording}
                    disabled={isMicLocked || isTranscribing}
                    className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-serif font-bold text-xs transition-all whitespace-nowrap ${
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

                <button
                  type="button"
                  onClick={() => speak(false)}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-xl ${theme.buttonPrimary} text-xs font-serif font-bold transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer whitespace-nowrap`}
                >
                  <Volume2 className="w-4 h-4 shrink-0" />
                  <span>استمع عادي</span>
                </button>
              </div>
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
                      اضغط أي كلمة أو ظلّل جزءاً لنطقه ومعرفة معناه وتكراره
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
          {(currentCard?.nhqra) && (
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

          {/* 5. Audio Control Bar: Listen Slow & Voice Selector Preserved in Place */}
          <div className="pt-2 flex flex-nowrap items-center justify-center gap-2 overflow-x-auto pb-1">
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

          {/* Compact In-Card Repetition Strip (Auto-speaks and explains clicked/highlighted selection) */}
          {currentCard?.en && (
            <CompactRhetoricRepeater
              sentence={currentCard.en}
              arabicMeaning={currentCard.ar}
              externalSelection={externalSelection}
              isOpen={isMiniRhetoricOpen}
              onToggleOpen={() => setIsMiniRhetoricOpen((prev) => !prev)}
              onStopParentMic={() => {
                if (isRecording) stopRecording();
              }}
              selectedVoice={selectedVoice}
              educationLevel={
                activeProfile?.educationLevel === 'middle' ||
                activeProfile?.educationLevel === 'secondary' ||
                activeProfile?.educationLevel === 'university' ||
                activeProfile?.educationLevel === 'primary'
                  ? activeProfile.educationLevel
                  : level.id === 'middle' ||
                    level.id === 'secondary' ||
                    level.id === 'university'
                  ? level.id
                  : 'primary'
              }
            />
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

        {/* Pronunciation Gate Status & 7-Attempt Safety Net Banner */}
        <div className="pt-3 border-t border-[#1f1f1f]">
          <PronunciationGateBanner gate={gate} />
        </div>

        {/* Bottom Card Controls */}
        <div className="flex items-center justify-between pt-3">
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
            disabled={!gate.canProceed}
            aria-disabled={!gate.canProceed}
            className={`flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-serif font-bold transition-all ${
              gate.canProceed
                ? `${theme.buttonPrimary} cursor-pointer`
                : 'opacity-45 cursor-not-allowed bg-[#1a1a1a] text-[#666] border border-[#2a2a2a]'
            }`}
          >
            <span>{currentIndex === lesson.items.length - 1 ? 'إنهاء الدرس 🏆' : 'التالي'}</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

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
