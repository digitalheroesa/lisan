import React, { useState, useEffect, useMemo } from 'react';
import {
  Turtle,
  Mic,
  MicOff,
  ChevronDown,
  ChevronUp,
  Repeat,
} from 'lucide-react';
import { audioMicGuard } from '../utils/audioMicGuard';
import { composeRhetoricWithAI } from '../utils/aiSpeechClient';
import { useSafeSpeechPractice } from '../utils/useSafeSpeechPractice';
import {
  evaluatePronunciation,
  alignLiveInterimWords,
  PronunciationResult,
} from '../utils/pronunciation';
import { PronunciationDiffView } from './PronunciationDiffView';
import { MicPermissionBanner } from './MicPermissionBanner';
import { sounds } from '../utils/audioEffects';

interface CompactRhetoricRepeaterProps {
  sentence: string;
  arabicMeaning?: string;
  externalSelection?: { id: number; text: string } | null;
  isOpen: boolean;
  onToggleOpen: () => void;
  onStopParentMic?: () => void;
  selectedVoice?: SpeechSynthesisVoice | null;
  educationLevel?: 'primary' | 'middle' | 'secondary' | 'university';
}

interface MeaningCacheEntry {
  ar: string;
  nhqra?: string;
}

const wordMeaningCache = new Map<string, MeaningCacheEntry>();

export const CompactRhetoricRepeater: React.FC<CompactRhetoricRepeaterProps> = ({
  sentence,
  arabicMeaning,
  externalSelection,
  isOpen,
  onToggleOpen,
  onStopParentMic,
  selectedVoice = null,
  educationLevel = 'primary',
}) => {
  const activeTarget = externalSelection?.text?.trim() || sentence;
  const [meaning, setMeaning] = useState<MeaningCacheEntry | null>(null);
  const [isLoadingMeaning, setIsLoadingMeaning] = useState(false);
  const [wordFeedback, setWordFeedback] = useState<PronunciationResult | null>(null);

  const speechLang: 'en-US' | 'en-GB' = selectedVoice?.lang?.startsWith('en-GB')
    ? 'en-GB'
    : 'en-US';

  const {
    isRecording,
    isTranscribing,
    liveTranscript,
    isSystemSpeaking,
    isEchoCooldown,
    isMicLocked,
    permissionState,
    micError,
    micSupported,
    startRecording,
    stopRecording,
    requestMicPermission,
    clearLiveTranscript,
  } = useSafeSpeechPractice({
    lang: speechLang,
    onTranscript: (transcript) => {
      const target = activeTarget.trim();
      if (!target) return;
      const safeLevel: 'primary' | 'middle' | 'secondary' | 'university' =
        educationLevel === 'middle' ||
        educationLevel === 'secondary' ||
        educationLevel === 'university'
          ? educationLevel
          : 'primary';
      const result = evaluatePronunciation(transcript, target, safeLevel);
      setWordFeedback(result);
      if (result.isPassed) {
        sounds.playSuccess();
      } else {
        sounds.playClick();
      }
    },
    onError: (msg) => {
      setWordFeedback({
        score: 0,
        recognizedText: '',
        isPassed: false,
        status: 'retry',
        feedback: msg,
      });
    },
  });

  const livePreview = useMemo(
    () => alignLiveInterimWords(liveTranscript, activeTarget),
    [liveTranscript, activeTarget]
  );

  // Reset isolated-word feedback & transcript whenever target word changes
  useEffect(() => {
    setWordFeedback(null);
    clearLiveTranscript();
  }, [activeTarget, clearLiveTranscript]);

  useEffect(() => {
    const trimmed = activeTarget.trim();
    if (!trimmed) {
      setMeaning(null);
      return;
    }

    // If the student highlighted the full card sentence, show its Arabic translation immediately
    if (
      arabicMeaning &&
      trimmed.toLowerCase().replace(/[.!?]+$/, '') ===
        sentence.trim().toLowerCase().replace(/[.!?]+$/, '')
    ) {
      setMeaning({ ar: arabicMeaning });
      setIsLoadingMeaning(false);
      return;
    }

    // Handle single English letter directly
    if (/^[A-Za-z]$/.test(trimmed)) {
      setMeaning({ ar: `الحرف الإنجليزي (${trimmed.toUpperCase()})` });
      setIsLoadingMeaning(false);
      return;
    }

    const cacheKey = `${trimmed.toLowerCase()}::${arabicMeaning || ''}`;
    const cached = wordMeaningCache.get(cacheKey);
    if (cached) {
      setMeaning(cached);
      setIsLoadingMeaning(false);
      return;
    }

    let cancelled = false;
    setIsLoadingMeaning(true);
    setMeaning(null);

    composeRhetoricWithAI(trimmed, arabicMeaning)
      .then((res) => {
        if (cancelled) return;
        const entry: MeaningCacheEntry = {
          ar: res.ar || '',
          nhqra: res.nhqra || '',
        };
        if (entry.ar) {
          wordMeaningCache.set(cacheKey, entry);
        }
        setMeaning(entry.ar ? entry : null);
      })
      .catch(() => {
        if (!cancelled) setMeaning(null);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingMeaning(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeTarget, sentence, arabicMeaning]);

  const playSelected = (rate: number) => {
    if (!activeTarget.trim()) return;
    onStopParentMic?.();
    if (isRecording) stopRecording();
    sounds.playClick();
    const speakable = /^[A-Za-z]$/.test(activeTarget)
      ? activeTarget.toUpperCase()
      : activeTarget;
    audioMicGuard.speakWithBrowserTTS(speakable, {
      lang: selectedVoice?.lang || 'en-US',
      rate,
      pitch: 1.0,
      voice: selectedVoice,
    });
  };

  const toggleWordRecording = () => {
    if (!micSupported || isMicLocked || isTranscribing) return;
    if (isRecording) {
      stopRecording();
    } else {
      onStopParentMic?.();
      setWordFeedback(null);
      clearLiveTranscript();
      startRecording();
    }
  };

  return (
    <div className="mt-4 pt-3.5 border-t border-[#1f1f1f] text-right">
      {/* Compact Collapsible Strip Header */}
      <button
        type="button"
        onClick={() => {
          sounds.playClick();
          onToggleOpen();
        }}
        className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#101010] hover:bg-[#161616] border border-[#c5a059]/35 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2 text-xs font-serif font-bold text-[#c5a059] whitespace-nowrap">
          <Repeat className="w-3.5 h-3.5 shrink-0" />
          <span>تكرار الكلمة أو الجملة</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-serif text-[#888] shrink-0">
          <span className="hidden sm:inline whitespace-nowrap">
            {isOpen ? 'إخفاء' : 'فتح'}
          </span>
          {isOpen ? (
            <ChevronUp className="w-4 h-4 text-[#c5a059]" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#c5a059]" />
          )}
        </div>
      </button>

      {/* Isolated Word / Selection Panel with Inline Listen (Very Slow + Normal) & Speak-Now Self-Correction */}
      {isOpen && (
        <div className="mt-3 p-4 rounded-xl bg-[#0b0b0b] border border-[#242424] space-y-3">
          {/* Top Row: Isolated Word directly adjacent to Very Slow, Normal Listen & Word-Only Speak Now */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-1 text-center sm:text-left" dir="ltr">
              {isRecording ? (
                <div className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-1.5 text-xl md:text-2xl font-serif font-bold">
                  {livePreview.tokens.map((tok, tIdx) => (
                    <span
                      key={tIdx}
                      className={`px-1.5 py-0.5 rounded-md transition-colors duration-150 ${
                        tok.status === 'correct'
                          ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/50'
                          : tok.status === 'wrong'
                          ? 'bg-rose-950/70 text-rose-300 border border-rose-500/60 underline decoration-rose-400'
                          : 'text-white'
                      }`}
                    >
                      {tok.expectedWord}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="text-xl md:text-2xl font-serif font-bold text-white select-text break-words">
                  {activeTarget}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => playSelected(0.5)}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl bg-[#151515] hover:bg-[#1f1f1f] text-[#e0e0e0] hover:text-[#c5a059] border border-[#2c2c2c] hover:border-[#c5a059] text-xs font-serif font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                title="استماع بطيء جداً للكلمة"
              >
                <Turtle className="w-4 h-4 text-[#c5a059] shrink-0" />
                <span>0.5x بطيء جداً</span>
              </button>

              {micSupported && (
                <button
                  type="button"
                  onClick={toggleWordRecording}
                  disabled={isMicLocked || isTranscribing}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-serif font-bold transition-all whitespace-nowrap shrink-0 ${
                    isMicLocked || isTranscribing
                      ? 'bg-[#181818] text-[#666] border border-[#2a2a2a] cursor-not-allowed'
                      : isRecording
                      ? 'bg-rose-950/85 text-rose-200 border border-rose-500 ring-2 ring-rose-500/25 animate-pulse cursor-pointer'
                      : 'bg-[#181818] hover:bg-[#202020] text-[#c5a059] border border-[#c5a059]/70 hover:border-[#c5a059] cursor-pointer'
                  }`}
                  title="انطق هذه الكلمة فقط لتصحيح نطقك ذاتياً"
                  aria-label={isRecording ? 'إيقاف تسجيل الكلمة' : 'انطق الكلمة الآن'}
                >
                  {isMicLocked ? (
                    <MicOff className="w-4 h-4 text-[#666] shrink-0" />
                  ) : (
                    <Mic
                      className={`w-4 h-4 shrink-0 ${
                        isRecording ? 'text-rose-300' : 'text-[#c5a059]'
                      }`}
                    />
                  )}
                  <span>
                    {isSystemSpeaking
                      ? 'استمع أولاً'
                      : isEchoCooldown
                      ? 'تجهيز...'
                      : isTranscribing
                      ? 'تحليل...'
                      : isRecording
                      ? 'إيقاف'
                      : 'انطق الآن'}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Meaning & Phonetic Hint */}
          {isLoadingMeaning ? (
            <div className="text-xs font-serif text-[#888] text-center sm:text-right">
              جاري توضيح المعنى...
            </div>
          ) : meaning?.ar ? (
            <div className="text-sm font-serif font-semibold text-[#c5a059] text-center sm:text-right">
              {meaning.ar}
              {meaning.nhqra && (
                <span className="text-xs text-[#999] font-normal mr-2">
                  ({meaning.nhqra})
                </span>
              )}
            </div>
          ) : null}

          {/* Live Transcript While Practicing Isolated Word */}
          {isRecording && (
            <div className="p-2.5 rounded-lg bg-[#090909] border border-[#262626] text-right space-y-1">
              <div className="text-[11px] font-serif text-[#aaa]">
                نطقك المباشر للكلمة (أخضر = صحيح، أحمر = يحتاج تصحيح):
              </div>
              <div
                className="text-sm font-sans text-left min-h-[1.25rem] flex flex-wrap gap-1.5"
                dir="ltr"
              >
                {liveTranscript.trim() ? (
                  <span className="text-[#ddd] font-semibold">{liveTranscript}</span>
                ) : (
                  <span className="text-xs text-[#666] font-serif" dir="rtl">
                    تحدث الآن بنطق الكلمة...
                  </span>
                )}
              </div>
            </div>
          )}

          <MicPermissionBanner
            permissionState={permissionState}
            micError={micError}
            onRetryPermission={requestMicPermission}
          />

          {/* Self-Correction Pronunciation Diff for Isolated Word Only */}
          {!isRecording && wordFeedback && (
            <PronunciationDiffView
              result={wordFeedback}
              expectedText={activeTarget}
              compact
            />
          )}
        </div>
      )}
    </div>
  );
};
