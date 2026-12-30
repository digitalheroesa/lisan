import React, { useState, useEffect, useMemo } from 'react';
import {
  Volume2,
  Mic,
  CheckCircle2,
  Star,
  Loader2,
  Sparkles,
  Play,
} from 'lucide-react';
import {
  evaluatePronunciation,
  alignLiveInterimWords,
  PronunciationResult,
} from '../utils/pronunciation';
import { audioMicGuard } from '../utils/audioMicGuard';
import { useSafeSpeechPractice } from '../utils/useSafeSpeechPractice';
import {
  ACCENT_VOICE_OPTIONS,
  AccentVoiceId,
  speakWithAccentAI,
} from '../utils/aiSpeechClient';
import { PronunciationDiffView } from './PronunciationDiffView';
import { PronunciationGateBanner } from './PronunciationGateBanner';
import { MicPermissionBanner } from './MicPermissionBanner';
import { usePronunciationGate } from '../hooks/usePronunciationGate';
import { sounds } from '../utils/audioEffects';
import { fireCardMasteredBurst } from '../utils/confettiEffects';

export interface PracticeModeOption {
  label: string;
  text: string;
}

export interface InteractiveRhetoricCardProps {
  id: string;
  en: string;
  ar: string;
  nhqra?: string;
  ipa?: string;
  rhetoricalTip?: string;
  subTitle?: string;
  badge?: string;
  badgeColor?: string;
  isMastered?: boolean;
  onMastered?: (id: string, score: number) => void;
  educationLevel?: 'primary' | 'middle' | 'secondary' | 'university';
  voiceId?: AccentVoiceId;
  onVoiceChange?: (voiceId: AccentVoiceId) => void;
  practiceModes?: PracticeModeOption[];
}

export const InteractiveRhetoricCard: React.FC<InteractiveRhetoricCardProps> = ({
  id,
  en,
  ar,
  nhqra,
  rhetoricalTip,
  subTitle,
  badge,
  badgeColor = 'bg-[#c5a059]/15 text-[#c5a059] border-[#c5a059]/30',
  isMastered = false,
  onMastered,
  educationLevel = 'secondary',
  voiceId: propVoiceId = 'uk_female',
  onVoiceChange,
  practiceModes,
}) => {
  const [localVoiceId, setLocalVoiceId] = useState<AccentVoiceId>(propVoiceId);
  const activeVoiceId = onVoiceChange ? propVoiceId : localVoiceId;

  useEffect(() => {
    setLocalVoiceId(propVoiceId);
  }, [propVoiceId]);

  const activeVoiceOption =
    ACCENT_VOICE_OPTIONS.find((v) => v.id === activeVoiceId) || ACCENT_VOICE_OPTIONS[0];

  const [activeModeIdx, setActiveModeIdx] = useState(0);
  const gate = usePronunciationGate(`rhet_${id}_${activeModeIdx}`);
  const targetText =
    practiceModes && practiceModes.length > 0
      ? practiceModes[activeModeIdx]?.text || en
      : en;

  const [selectedSpeed, setSelectedSpeed] = useState<number>(1.0);
  const [feedback, setFeedback] = useState<PronunciationResult | null>(null);
  const [localMastered, setLocalMastered] = useState<boolean>(isMastered);
  const [bestScore, setBestScore] = useState<number>(isMastered ? 95 : 0);
  const [isLoadingTTS, setIsLoadingTTS] = useState<boolean>(false);
  const [engineNotice, setEngineNotice] = useState<string | null>(null);
  const [awaitingTurnPrompt, setAwaitingTurnPrompt] = useState<boolean>(false);

  useEffect(() => {
    setLocalMastered(isMastered);
  }, [isMastered]);

  useEffect(() => {
    setFeedback(null);
  }, [activeModeIdx, targetText]);

  const handleVoiceSelect = (nextId: AccentVoiceId) => {
    if (onVoiceChange) {
      onVoiceChange(nextId);
    } else {
      setLocalVoiceId(nextId);
    }
  };

  const {
    isRecording,
    isTranscribing,
    liveTranscript,
    elapsedSeconds,
    remainingSeconds,
    maxDurationSeconds,
    elapsedProgress,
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
    lang: activeVoiceOption.lang,
    continuousMode: true,
    maxDurationMs: 60000,
    onTranscript: (transcript) => {
      setAwaitingTurnPrompt(false);
      const safeLevel: 'primary' | 'middle' | 'secondary' | 'university' =
        educationLevel === 'primary' ||
        educationLevel === 'middle' ||
        educationLevel === 'university'
          ? educationLevel
          : 'secondary';
      const result = evaluatePronunciation(transcript, targetText, safeLevel);
      setFeedback(result);
      gate.recordAttempt(result.score);

      if (result.score > bestScore) {
        setBestScore(result.score);
      }

      // 90%+ Mastery Rule (only triggered on genuine user speech)
      if (result.score >= 90) {
        if (!localMastered) {
          setLocalMastered(true);
          sounds.playSuccess();
          fireCardMasteredBurst();
          if (onMastered) {
            onMastered(id, result.score);
          }
        } else {
          sounds.playSuccess();
        }
      } else {
        sounds.playClick();
      }
    },
    onError: (msg) => {
      setAwaitingTurnPrompt(false);
      setFeedback({
        score: 0,
        recognizedText: '',
        isPassed: false,
        status: 'retry',
        feedback: msg,
      });
    },
  });

  const speakAI = (speedRate: number, promptAfterFinish = false) => {
    setAwaitingTurnPrompt(false);
    speakWithAccentAI(targetText, activeVoiceId, speedRate, {
      onLoadingChange: setIsLoadingTTS,
      onEngineNotice: setEngineNotice,
      onEnd: () => {
        if (promptAfterFinish) {
          setAwaitingTurnPrompt(true);
        }
      },
    });
  };

  const toggleRecording = () => {
    const check = audioMicGuard.canStartMicrophone();
    if (!check.allowed) {
      setFeedback({
        score: 0,
        recognizedText: '',
        isPassed: false,
        status: 'retry',
        feedback: check.reason || 'النظام ينطق الآن — انتظر انتهاء الصوت.',
      });
      return;
    }

    if (isRecording) {
      stopRecording();
    } else {
      setAwaitingTurnPrompt(false);
      setFeedback(null);
      clearLiveTranscript();
      startRecording();
    }
  };

  const livePreview = useMemo(
    () => alignLiveInterimWords(liveTranscript, targetText),
    [liveTranscript, targetText]
  );

  const speedOptions = [
    { label: '0.5x بطيء', value: 0.5 },
    { label: '0.75x متأنٍ', value: 0.75 },
    { label: '1.0x طبيعي', value: 1.0 },
    { label: '1.25x طلاقة', value: 1.25 },
  ];

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-5 md:p-6 transition-all duration-300 border bg-[#0d0d0d] shadow-lg ${
        localMastered
          ? 'border-emerald-500/60 bg-gradient-to-br from-[#0c1813] to-[#0d0d0d] ring-1 ring-emerald-500/40'
          : 'border-[#222] hover:border-[#c5a059]/50'
      }`}
    >
      {/* Top Header Metadata & Mastered Status */}
      <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap text-xs">
          {badge && (
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-lg border font-serif ${badgeColor}`}>
              {badge}
            </span>
          )}
          {subTitle && <span className="text-xs text-[#888] font-serif">{subTitle}</span>}
        </div>

        {localMastered ? (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 text-xs font-serif font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>متقنة بنجاح (90%+)</span>
            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          </div>
        ) : (
          <div className="text-[11px] text-[#777] font-serif">
            قفل الإتقان: يتطلب 90%+
          </div>
        )}
      </div>

      {/* Practice Mode Switcher (e.g., Letter vs Word vs Sentence) */}
      {practiceModes && practiceModes.length > 1 && (
        <div className="flex items-center gap-1.5 mb-3 flex-wrap">
          <span className="text-[11px] text-[#888] font-serif ml-1">نطاق التدريب:</span>
          {practiceModes.map((mode, idx) => (
            <button
              key={mode.label}
              type="button"
              onClick={() => setActiveModeIdx(idx)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-serif font-bold transition-colors cursor-pointer ${
                activeModeIdx === idx
                  ? 'bg-[#c5a059] text-black'
                  : 'bg-[#161616] text-[#aaa] hover:text-white border border-[#2a2a2a]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      )}

      {/* Main English Target Text (Live Real-Time Green/Red Highlighting While Speaking) */}
      <div className="my-3 text-left" dir="ltr">
        {isRecording ? (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xl md:text-2xl font-sans font-bold leading-snug tracking-tight select-text">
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
          <p className="text-xl md:text-2xl font-sans font-bold text-white leading-snug tracking-tight select-text">
            {targetText}
          </p>
        )}
      </div>

      {/* Phonetic Pronunciation & Arabic Meaning */}
      <div className="my-2 text-right space-y-1.5">
        {nhqra && (
          <div className="p-2.5 rounded-xl bg-[#141414] border border-[#242424] text-xs font-serif text-[#c5a059] flex items-center justify-between gap-2 flex-wrap">
            <span>النطق بالحروف العربية:</span>
            <span className="font-bold text-sm tracking-wide text-amber-300">{nhqra}</span>
          </div>
        )}
        <p className="text-sm md:text-base font-serif font-semibold text-white/90 leading-relaxed pt-1">
          {ar}
        </p>
        {rhetoricalTip && (
          <div className="p-2.5 rounded-xl bg-[#12100b] border border-[#c5a059]/30 text-xs text-[#e5d2a7] flex items-start gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#c5a059] shrink-0 mt-0.5" />
            <span>{rhetoricalTip}</span>
          </div>
        )}
      </div>

      {/* 4-Voice Accent Selector (UK Male/Female, US Male/Female) */}
      <div className="mt-3 pt-3 border-t border-[#1c1c1c] flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-[#999] font-serif">صوت الذكاء الاصطناعي واللكنة:</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {ACCENT_VOICE_OPTIONS.map((v) => {
            const isActive = activeVoiceId === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => handleVoiceSelect(v.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-serif font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#c5a059] text-black shadow-sm'
                    : 'bg-[#161616] text-[#aaa] hover:text-white border border-[#2a2a2a]'
                }`}
              >
                {v.shortLabelAr}
              </button>
            );
          })}
        </div>
      </div>

      {/* Audio Speeds & Listen-First-Then-Speak Controls */}
      <div className="mt-3 pt-3 border-t border-[#1e1e1e] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => speakAI(selectedSpeed, true)}
            disabled={isLoadingTTS}
            className="px-3 py-1.5 rounded-lg text-xs font-serif font-bold bg-[#1f180b] hover:bg-[#2b210f] text-[#c5a059] border border-[#c5a059]/50 transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0"
            title="استمع بالذكاء الاصطناعي ثم استعد للنطق"
          >
            {isLoadingTTS ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            <span>استمع ثم انطق</span>
          </button>

          {speedOptions.map((sp) => (
            <button
              key={sp.value}
              type="button"
              disabled={isLoadingTTS}
              onClick={() => {
                setSelectedSpeed(sp.value);
                speakAI(sp.value, false);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                selectedSpeed === sp.value
                  ? 'bg-[#c5a059] text-black shadow-md'
                  : 'bg-[#181818] hover:bg-[#252525] text-[#aaa] hover:text-white border border-[#2c2c2c]'
              }`}
              title={`استمع بسرعة ${sp.value}x`}
            >
              <span className="flex items-center gap-1">
                <Volume2 className="w-3 h-3" />
                <span>{sp.label}</span>
              </span>
            </button>
          ))}
        </div>

        {/* Microphone Button (Strictly Locked While System Audio Plays) */}
        <button
          type="button"
          onClick={toggleRecording}
          disabled={!browserSupportsSTT || isMicLocked || isTranscribing || isLoadingTTS}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-serif font-bold transition-all shadow-md shrink-0 whitespace-nowrap ${
            !browserSupportsSTT || isMicLocked || isTranscribing || isLoadingTTS
              ? 'bg-[#181818] text-[#666] border border-[#2a2a2a] cursor-not-allowed'
              : isRecording
              ? 'bg-rose-600 text-white animate-pulse ring-2 ring-rose-400 cursor-pointer'
              : localMastered
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer'
              : 'bg-sky-600 hover:bg-sky-500 text-white cursor-pointer'
          }`}
        >
          <Mic className={`w-4 h-4 ${isRecording ? 'animate-bounce' : ''}`} />
          <span>
            {isLoadingTTS
              ? 'جاري تجهيز الصوت...'
              : isSystemSpeaking
              ? 'النظام ينطق — استمع أولاً'
              : isEchoCooldown
              ? 'عزل الصدى...'
              : isTranscribing
              ? 'جاري تحليل نطقك...'
              : isRecording
              ? `إيقاف وتقييم · ${formatTimer(elapsedSeconds)} / ${formatTimer(maxDurationSeconds)}`
              : `انطق (${activeVoiceOption.accent === 'uk' ? 'UK' : 'US'})`}
          </span>
        </button>
      </div>

      {/* Turn-taking & Engine Notice */}
      {awaitingTurnPrompt && !isMicLocked && !isRecording && (
        <div className="mt-2.5 p-2.5 rounded-lg bg-sky-950/40 border border-sky-500/40 text-xs text-sky-200 font-serif font-bold">
          انتهى النطق النموذجي — دورك الآن! اضغط على زر الميكروفون وانطق الجملة لتصحيحها لك.
        </div>
      )}

      {engineNotice && (
        <div className="mt-2 text-[11px] text-[#888] font-serif">{engineNotice}</div>
      )}

      <MicPermissionBanner
        permissionState={permissionState}
        micError={micError}
        onRetryPermission={requestMicPermission}
        className="mt-3"
      />

      {/* Live Real-Time Continuous Speech-to-Text Transcript & 60s Timer */}
      {isRecording && (
        <div className="mt-3 p-3 rounded-lg bg-[#090909] border border-[#262626] text-right space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-serif">
            <span className="text-[#aaa]">
              التسجيل المتواصل المباشر (أخضر = مطابق، أحمر = يحتاج تصحيح):
            </span>
            <span
              className={`font-mono font-bold tabular-nums px-2 py-0.5 rounded border ${
                remainingSeconds <= 10
                  ? 'bg-rose-950/60 border-rose-500/50 text-rose-300'
                  : 'bg-[#141414] border-[#c5a059]/40 text-[#c5a059]'
              }`}
              dir="ltr"
            >
              {formatTimer(elapsedSeconds)} / {formatTimer(maxDurationSeconds)} · -{remainingSeconds}s
            </span>
          </div>

          {/* 60-Second Elapsed Progress Bar */}
          <div className="w-full h-1.5 rounded-full bg-[#1a1a1a] overflow-hidden border border-[#222]">
            <div
              className={`h-full transition-all duration-200 ${
                remainingSeconds <= 10 ? 'bg-rose-500' : 'bg-[#c5a059]'
              }`}
              style={{ width: `${elapsedProgress}%` }}
            />
          </div>

          <div
            className="text-sm font-sans text-left flex flex-wrap gap-1.5 max-h-40 overflow-y-auto pt-0.5"
            dir="ltr"
          >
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
                في انتظار صوتك... يمكنك التحدث بشكل متواصل حتى دقيقة كاملة دون انقطاع.
              </span>
            )}
          </div>
        </div>
      )}

      {/* Direct Red/Green Word & Letter Comparison */}
      {!isRecording && feedback && (
        <div className="mt-3">
          <PronunciationDiffView result={feedback} expectedText={targetText} compact />
        </div>
      )}

      {/* Centralized Pronunciation Gate Status & 7-Attempt Counter */}
      <PronunciationGateBanner gate={gate} compact className="mt-3" />
    </div>
  );
};
