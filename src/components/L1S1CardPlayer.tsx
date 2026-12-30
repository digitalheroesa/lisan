import React, { useState, useEffect, useRef, useMemo } from 'react';
import { L1S1Card, MODULE_NAMES } from '../data/l1s1Curriculum';
import { L1S1FourthModel } from './L1S1FourthModel';
import { getCardProgress, saveCardProgress, CardPracticeProgress } from '../utils/l1s1Storage';
import {
  evaluatePronunciation,
  alignLiveInterimWords,
  PronunciationResult
} from '../utils/pronunciation';
import { audioMicGuard, useAudioMicState } from '../utils/audioMicGuard';
import { useSafeSpeechPractice } from '../utils/useSafeSpeechPractice';
import { PronunciationDiffView } from './PronunciationDiffView';
import { PronunciationGateBanner } from './PronunciationGateBanner';
import { MicPermissionBanner } from './MicPermissionBanner';
import { usePronunciationGate } from '../hooks/usePronunciationGate';
import { sounds } from '../utils/audioEffects';
import { fireCardMasteredBurst } from '../utils/confettiEffects';
import {
  Volume2,
  Mic,
  Turtle,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  GraduationCap,
  Sparkles,
  BookOpen,
  Eye,
  Check,
  Award,
  Layers,
  HelpCircle,
  UserCheck
} from 'lucide-react';

interface L1S1CardPlayerProps {
  cards: L1S1Card[];
  initialCardIndex?: number;
  weekNumber: number;
  sessionNumber: number;
  profileId?: string;
  onBack: () => void;
  onRewardStudent?: (points: number, stars: number) => void;
}

export const L1S1CardPlayer: React.FC<L1S1CardPlayerProps> = ({
  cards,
  initialCardIndex = 0,
  weekNumber,
  sessionNumber,
  profileId,
  onBack,
  onRewardStudent
}) => {
  const [currentIdx, setCurrentIdx] = useState(initialCardIndex);
  const [teacherMode, setTeacherMode] = useState(false);

  // Speech synthesis state
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);

  // Card progress state
  const currentCard = cards[currentIdx] || cards[0];
  const isSingleSentenceCard = Boolean(currentCard.sentence || !currentCard.s2);
  const targetSentence = currentCard.sentence || currentCard.s1;

  const [progress, setProgress] = useState<CardPracticeProgress>(() =>
    getCardProgress(profileId, currentCard.id)
  );
  const gate = usePronunciationGate(`${profileId || 'guest'}_l1s1_${currentCard.id}_s1`);

  // Recording state for pronounce step
  const [activeRecordingKey, setActiveRecordingKey] = useState<'s1' | 's2' | 'p' | null>(null);
  const pendingKeyRef = useRef<'s1' | 's2' | 'p' | null>(null);
  const [pronResults, setPronResults] = useState<{
    s1?: PronunciationResult;
    s2?: PronunciationResult;
    p?: PronunciationResult;
  }>({});

  const { isSystemSpeaking, isEchoCooldown, isMicLocked } = useAudioMicState();

  // Sync progress on card change
  useEffect(() => {
    const prog = getCardProgress(profileId, currentCard.id);
    setProgress(prog);
    setPronResults({});
    setActiveRecordingKey(null);
  }, [currentCard.id, profileId]);

  // Load voices for SpeechSynthesis (preserving existing voices and natural defaults)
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

  // Text to speech function (guarded by audioMicGuard)
  const speakText = (text: string, slow = false) => {
    audioMicGuard.speakWithBrowserTTS(text, {
      lang: 'en-US',
      rate: slow ? 0.65 : 0.88,
      pitch: 1.0,
      voice: selectedVoice,
      onEnd: () => {
        if (!progress.listened) {
          const updated = saveCardProgress(profileId, currentCard.id, { listened: true });
          setProgress(updated);
          checkIfCardNewlyCompleted(updated);
        }
      },
    });
  };

  // Play entire card
  const speakAll = (slow = false) => {
    const combined = isSingleSentenceCard
      ? `${targetSentence}. ${currentCard.p}`
      : `${currentCard.s1} ${currentCard.s2 || ''} ${currentCard.p}`;
    speakText(combined, slow);
  };

  const handleRecordingResult = (key: 's1' | 's2' | 'p', res: PronunciationResult) => {
    setPronResults((prev) => ({ ...prev, [key]: res }));
    if (key === 's1') {
      gate.recordAttempt(res.score);
    }
    if (res.isPassed) {
      sounds.playSuccess();
    } else {
      sounds.playClick();
    }

    const currentScores = progress.pronScores || {};
    const bestForThis = Math.max(currentScores[key] || 0, res.score);

    const updated = saveCardProgress(profileId, currentCard.id, {
      pronScores: {
        ...currentScores,
        [key]: bestForThis,
      },
    });

    setProgress(updated);
    checkIfCardNewlyCompleted(updated);
  };

  const {
    isRecording: isSafeRecording,
    isTranscribing,
    liveTranscript,
    permissionState,
    micError,
    micSupported: browserSupportsSTT,
    startRecording: startSafeRec,
    stopRecording: stopSafeRec,
    requestMicPermission,
    clearLiveTranscript,
  } = useSafeSpeechPractice({
    lang: 'en-US',
    onTranscript: (transcript) => {
      const key = pendingKeyRef.current || 's1';
      const targetText =
        key === 's1'
          ? currentCard.sentence || currentCard.s1
          : key === 's2'
          ? currentCard.s2 || ''
          : currentCard.p;
      // Fixed argument order: (spoken, expected)
      const res = evaluatePronunciation(transcript, targetText, 'university');
      handleRecordingResult(key, res);
      setActiveRecordingKey(null);
      pendingKeyRef.current = null;
    },
    onError: (msg) => {
      const key = pendingKeyRef.current || 's1';
      setPronResults((prev) => ({
        ...prev,
        [key]: {
          score: 0,
          recognizedText: '',
          isPassed: false,
          status: 'retry',
          feedback: msg,
        },
      }));
      setActiveRecordingKey(null);
      pendingKeyRef.current = null;
    },
  });

  const liveS1Preview = useMemo(
    () => alignLiveInterimWords(liveTranscript, targetSentence),
    [liveTranscript, targetSentence]
  );

  // Pronounce microphone recording (listen-first locked during system speech)
  const startRecording = (key: 's1' | 's2' | 'p') => {
    const check = audioMicGuard.canStartMicrophone();
    if (!check.allowed) return;

    if (isSafeRecording) {
      stopSafeRec();
      setActiveRecordingKey(null);
      pendingKeyRef.current = null;
      return;
    }

    clearLiveTranscript();
    pendingKeyRef.current = key;
    setActiveRecordingKey(key);
    startSafeRec();
  };

  // Step 2: Mark read
  const handleMarkRead = () => {
    sounds.playClick();
    const updated = saveCardProgress(profileId, currentCard.id, { read: true });
    setProgress(updated);
    checkIfCardNewlyCompleted(updated);
  };

  // Step 4: Fourth model complete
  const handleM4Complete = (score = 100) => {
    sounds.playSuccess();
    const updated = saveCardProgress(profileId, currentCard.id, {
      m4Completed: true,
      m4Score: score
    });
    setProgress(updated);
    checkIfCardNewlyCompleted(updated);
  };

  // Completion check
  const checkIfCardNewlyCompleted = (newProg: CardPracticeProgress) => {
    if (newProg.completed && !progress.completed) {
      sounds.playComplete();
      fireCardMasteredBurst();
      if (onRewardStudent) {
        onRewardStudent(10, 1);
      }
    }
  };

  const modInfo = MODULE_NAMES[currentCard.module] || { ar: currentCard.module, en: currentCard.module };

  // Render text highlighting missed words
  const renderWordHighlight = (targetText: string, result?: PronunciationResult) => {
    if (!result || !result.wordDetails || result.wordDetails.length === 0) {
      return <span className="text-white font-serif">{targetText}</span>;
    }

    return (
      <span className="font-serif">
        {result.wordDetails.map((wd, wIdx) => {
          let colorClass = 'text-white';
          if (wd.status === 'correct') colorClass = 'text-emerald-400 font-bold';
          else if (wd.status === 'mispronounced') colorClass = 'text-amber-400 bg-amber-950/40 px-1 rounded';
          else if (wd.status === 'missing') colorClass = 'text-rose-400 underline decoration-rose-500';

          return (
            <span key={wIdx} className={`${colorClass} ml-1`}>
              {wd.word}{' '}
            </span>
          );
        })}
      </span>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 space-y-5 text-right font-sans">
      {/* Top Bar Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#0d0d0d] border border-[#222] shadow-md">
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] text-[#aaa] hover:text-white border border-[#262626] text-xs font-serif font-bold transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 text-[#c5a059]" />
            <span>العودة لجدول الأسابيع (L1 · S1)</span>
          </button>

          <span className="text-xs font-mono font-bold text-[#c5a059] px-2.5 py-1 rounded-lg bg-[#141414] border border-[#262626]">
            W{weekNumber} · Session {sessionNumber}
          </span>
        </div>

        {/* Teacher Mode Toggle */}
        <div className="flex items-center gap-2.5">
          <label className="flex items-center gap-2 text-xs font-serif font-bold text-[#ccc] cursor-pointer">
            <span className={teacherMode ? 'text-[#c5a059]' : 'text-[#888]'}>
              وضع الأستاذ (Teacher Mode)
            </span>
            <input
              type="checkbox"
              checked={teacherMode}
              onChange={(e) => setTeacherMode(e.target.checked)}
              className="sr-only"
            />
            <div
              onClick={() => setTeacherMode(!teacherMode)}
              className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                teacherMode ? 'bg-[#c5a059]' : 'bg-[#2a2a2a]'
              }`}
            >
              <div
                className={`bg-black w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${
                  teacherMode ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </div>
          </label>
        </div>
      </div>

      {/* Session Cards Selector Tabs (Cards in this session: 4 cards) */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#0a0a0a] border border-[#1f1f1f] overflow-x-auto shadow-inner">
        {cards.map((c, i) => {
          const isCurrent = i === currentIdx;
          const prog = getCardProgress(profileId, c.id);

          return (
            <button
              key={c.id}
              onClick={() => setCurrentIdx(i)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-serif font-bold transition-all whitespace-nowrap cursor-pointer ${
                isCurrent
                  ? 'bg-[#c5a059] text-black shadow-md'
                  : 'bg-[#121212] text-[#888] hover:text-white border border-[#1e1e1e]'
              }`}
            >
              <span>البطاقة {i + 1}</span>
              <span className="font-mono text-[10px] opacity-80">({c.module})</span>
              {prog.completed && (
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              )}
            </button>
          );
        })}
      </div>

      {/* Card Header & Module Info */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#141414] to-[#17140e] border border-[#c5a059]/40 shadow-lg space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-xl bg-[#c5a059] text-black font-mono font-bold text-xs shadow-sm">
              {currentCard.module}
            </span>
            <div>
              <h3 className="font-serif font-bold text-white text-base">
                {modInfo.ar} ({modInfo.en})
              </h3>
              <div className="text-[11px] font-mono text-[#888]">{currentCard.id}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {progress.completed ? (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-950/40 px-3 py-1 rounded-xl border border-emerald-500/30 shadow-sm">
                <CheckCircle className="w-4 h-4" />
                <span>البطاقة مكتملة 100% (+10 نقاط)</span>
              </span>
            ) : (
              <span className="text-xs text-[#888] font-mono">
                {isSingleSentenceCard
                  ? `خطوات الإكمال: ${[progress.listened, progress.read, progress.pronScores.s1 !== undefined].filter(Boolean).length}/3`
                  : `خطوات الإكمال: ${[progress.listened, progress.read, (progress.pronScores.s1 && progress.pronScores.s2 && progress.pronScores.p), progress.m4Completed].filter(Boolean).length}/4`}
              </span>
            )}
          </div>
        </div>

        {/* TEACHER MODE INFO (When ON) */}
        {teacherMode && (
          <div className="mt-3 p-4 rounded-xl bg-[#0b0b0b] border border-[#c5a059]/30 space-y-2 text-xs text-[#ccc] animate-in fade-in">
            <div className="flex items-start gap-2">
              <span className="font-serif font-bold text-[#c5a059] shrink-0">🏛️ موضوع المنهاج (Syllabus Ref):</span>
              <span className="text-white font-mono">{currentCard.ref}</span>
            </div>
            {currentCard.teacher && (
              <div className="flex items-start gap-2">
                <span className="font-serif font-bold text-emerald-400 shrink-0">👩‍🏫 نشاط الأستاذ الحضوري:</span>
                <span className="text-[#ddd]">{currentCard.teacher}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* CARD TEXT DISPLAY (ALWAYS VISIBLE RULE - NEVER HIDDEN, BLURRED OR HIDDEN ON TAP) */}
      {/* ========================================================================= */}
      <div className="p-6 rounded-2xl bg-[#0c0c0c] border border-[#222] shadow-xl space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-[#1c1c1c]">
          <span className="text-xs font-serif font-bold text-[#c5a059] flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            <span>نصوص البطاقة التعليمية (The Card Text — Always Visible):</span>
          </span>

          {/* Voice selector */}
          {voices.length > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-[#777] hidden sm:inline">الصوت:</span>
              <select
                value={selectedVoice?.name || ''}
                onChange={(e) => {
                  const v = voices.find((vox) => vox.name === e.target.value);
                  if (v) setSelectedVoice(v);
                }}
                className="text-[11px] bg-[#161616] text-[#ccc] border border-[#2a2a2a] rounded-lg px-2 py-1 max-w-[170px] truncate focus:outline-none"
              >
                {voices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {isSingleSentenceCard ? (
          /* Single Sentence Card Layout */
          <div className="space-y-4">
            {/* The Sentence */}
            <div className="p-5 rounded-xl bg-[#141414] border border-[#262626] space-y-3 shadow-inner">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-[#c5a059] font-bold px-2 py-0.5 rounded bg-[#1f1a10] border border-[#c5a059]/30">
                    الجملة (Sentence):
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => speakText(targetSentence, false)}
                    className="p-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#252525] text-[#ddd] hover:text-[#c5a059] transition-colors cursor-pointer"
                    title="استماع عادي"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => speakText(targetSentence, true)}
                    className="p-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#252525] text-[#ddd] hover:text-[#c5a059] transition-colors cursor-pointer"
                    title="استماع بطيء"
                  >
                    <Turtle className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* English Sentence Text (with Live Green/Red Highlighting While Speaking) */}
              <div className="text-lg md:text-xl font-serif font-bold text-white text-left leading-relaxed" dir="ltr">
                {activeRecordingKey === 's1' && isSafeRecording ? (
                  <span className="inline-flex flex-wrap gap-1.5">
                    {liveS1Preview.tokens.map((tok, tIdx) => (
                      <span
                        key={tIdx}
                        className={`px-1.5 py-0.5 rounded ${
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
                  </span>
                ) : (
                  renderWordHighlight(targetSentence, pronResults.s1)
                )}
              </div>

              {/* Arabic Translation and Meaning */}
              {(currentCard.arabic || currentCard.meaning) && (
                <div className="pt-2.5 border-t border-[#202020] space-y-1 text-right">
                  {currentCard.arabic && (
                    <div className="text-sm font-serif font-bold text-[#e0cfab]">
                      {currentCard.arabic}
                    </div>
                  )}
                  {currentCard.meaning && (
                    <div className="text-xs text-[#888] font-sans">
                      <span className="text-[#666]">المعنى / السياق:</span> {currentCard.meaning}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* The Paragraph (P) that the sentence belongs to */}
            <div className="p-4 rounded-xl bg-[#101010] border border-[#222] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#888] font-bold flex items-center gap-1.5">
                  <span>الفقرة التابعة لها (Paragraph P):</span>
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => speakText(currentCard.p, false)}
                    className="p-1.5 rounded-lg bg-[#181818] hover:bg-[#222] text-[#bbb] hover:text-[#c5a059] transition-colors cursor-pointer"
                    title="استماع للفقرة"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => speakText(currentCard.p, true)}
                    className="p-1.5 rounded-lg bg-[#181818] hover:bg-[#222] text-[#bbb] hover:text-[#c5a059] transition-colors cursor-pointer"
                    title="استماع بطيء للفقرة"
                  >
                    <Turtle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="text-xs md:text-sm font-serif text-[#bbb] text-left dir-ltr leading-relaxed bg-[#0a0a0a] p-3 rounded-lg border border-[#1a1a1a]" dir="ltr">
                {currentCard.p}
              </div>
            </div>
          </div>
        ) : (
          /* Multi-sentence fallback */
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#141414] border border-[#222] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#c5a059] font-bold">Sentence 1 (s1):</span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => speakText(currentCard.s1, false)}
                    className="p-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#252525] text-[#ddd] hover:text-[#c5a059] cursor-pointer"
                    title="استماع عادي"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => speakText(currentCard.s1, true)}
                    className="p-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#252525] text-[#ddd] hover:text-[#c5a059] cursor-pointer"
                    title="استماع بطيء"
                  >
                    <Turtle className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="text-base md:text-lg font-serif font-bold text-white text-left dir-ltr" dir="ltr">
                {renderWordHighlight(currentCard.s1, pronResults.s1)}
              </div>
            </div>

            {currentCard.s2 && (
              <div className="p-4 rounded-xl bg-[#141414] border border-[#222] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#c5a059] font-bold">Sentence 2 (s2):</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => speakText(currentCard.s2, false)}
                      className="p-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#252525] text-[#ddd] hover:text-[#c5a059] cursor-pointer"
                      title="استماع عادي"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => speakText(currentCard.s2, true)}
                      className="p-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#252525] text-[#ddd] hover:text-[#c5a059] cursor-pointer"
                      title="استماع بطيء"
                    >
                      <Turtle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="text-base md:text-lg font-serif font-bold text-white text-left dir-ltr" dir="ltr">
                  {renderWordHighlight(currentCard.s2, pronResults.s2)}
                </div>
              </div>
            )}

            <div className="p-4 rounded-xl bg-[#141414] border border-[#222] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#c5a059] font-bold">Paragraph (p):</span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => speakText(currentCard.p, false)}
                    className="p-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#252525] text-[#ddd] hover:text-[#c5a059] cursor-pointer"
                    title="استماع عادي"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => speakText(currentCard.p, true)}
                    className="p-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#252525] text-[#ddd] hover:text-[#c5a059] cursor-pointer"
                    title="استماع بطيء"
                  >
                    <Turtle className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="text-sm md:text-base font-serif text-white text-left dir-ltr leading-relaxed" dir="ltr">
                {renderWordHighlight(currentCard.p, pronResults.p)}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* PRACTICE FLOW: 1. LISTEN → 2. READ → 3. PRONOUNCE (Simple & Light Model) */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        {/* STEP 1: LISTEN */}
        <div className="p-5 rounded-2xl bg-[#0e0e0e] border border-[#222] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#1c1c1c] border border-[#c5a059]/40 flex items-center justify-center font-mono font-bold text-xs text-[#c5a059]">
                1
              </span>
              <h4 className="font-serif font-bold text-white text-sm">
                الخطوة 1: الاستماع (Listen)
              </h4>
            </div>
            {progress.listened && (
              <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                <span>تم الاستماع</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              onClick={() => speakText(targetSentence, false)}
              className="px-4 py-2.5 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs transition-all flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Volume2 className="w-4 h-4" />
              <span>استماع للجملة (سرعة طبيعية)</span>
            </button>

            <button
              onClick={() => speakText(targetSentence, true)}
              className="px-4 py-2.5 rounded-xl bg-[#1c1c1c] hover:bg-[#252525] border border-[#333] text-[#ddd] font-serif font-bold text-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Turtle className="w-4 h-4 text-[#c5a059]" />
              <span>استماع للجملة (سرعة بطيئة)</span>
            </button>

            <button
              onClick={() => speakText(currentCard.p, false)}
              className="px-4 py-2.5 rounded-xl bg-[#141414] hover:bg-[#1e1e1e] border border-[#282828] text-[#aaa] hover:text-white font-serif font-bold text-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-[#888]" />
              <span>استماع للفقرة الكاملة</span>
            </button>
          </div>
        </div>

        {/* STEP 2: READ */}
        <div className="p-5 rounded-2xl bg-[#0e0e0e] border border-[#222] space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#1c1c1c] border border-[#c5a059]/40 flex items-center justify-center font-mono font-bold text-xs text-[#c5a059]">
                2
              </span>
              <h4 className="font-serif font-bold text-white text-sm">
                الخطوة 2: القراءة (Read)
              </h4>
            </div>
            {progress.read && (
              <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                <span>تمت القراءة</span>
              </span>
            )}
          </div>

          <p className="text-xs text-[#aaa] leading-relaxed">
            اقرأ الجملة بتمعن وفهم، ثم اضغط على زر التأكيد:
          </p>

          <button
            onClick={handleMarkRead}
            className={`px-5 py-2.5 rounded-xl font-serif font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-md ${
              progress.read
                ? 'bg-emerald-500 text-black'
                : 'bg-[#c5a059] hover:bg-[#d4af37] text-black'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{progress.read ? 'تمت القراءة بنجاح ✓' : 'قرأت'}</span>
          </button>
        </div>

        {/* STEP 3: PRONOUNCE */}
        <div className="p-5 rounded-2xl bg-[#0e0e0e] border border-[#222] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#1c1c1c] border border-[#c5a059]/40 flex items-center justify-center font-mono font-bold text-xs text-[#c5a059]">
                3
              </span>
              <h4 className="font-serif font-bold text-white text-sm">
                الخطوة 3: النطق والتسجيل (Pronounce)
              </h4>
            </div>
            {progress.pronScores.s1 !== undefined && (
              <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                <span>تم التمرن على النطق</span>
              </span>
            )}
          </div>

          <p className="text-xs text-[#aaa] leading-relaxed">
            اضغط على زر الميكروفون وانطق الجملة. ستحصل على تقييم فوري وتلوين للكلمات ومحاولات غير محدودة:
          </p>

          <div className="p-4 rounded-xl bg-[#141414] border border-[#262626] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => startRecording('s1')}
                disabled={isMicLocked || isTranscribing || !browserSupportsSTT}
                className={`px-5 py-3 rounded-xl font-serif font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md ${
                  isMicLocked || isTranscribing || !browserSupportsSTT
                    ? 'bg-[#1a1a1a] text-[#666] border border-[#2a2a2a] cursor-not-allowed'
                    : activeRecordingKey === 's1'
                    ? 'bg-red-500 text-white animate-pulse cursor-pointer'
                    : 'bg-[#222] hover:bg-[#2a2a2a] text-white border border-[#3a3a3a] cursor-pointer'
                }`}
              >
                <Mic className="w-4 h-4 text-[#c5a059]" />
                <span>
                  {isSystemSpeaking
                    ? '🔊 النظام ينطق الآن — انتظر دورك'
                    : isEchoCooldown
                    ? '⏳ لحظة لعزل الصدى...'
                    : isTranscribing
                    ? '⏳ جاري تحليل النطق...'
                    : activeRecordingKey === 's1'
                    ? 'جارٍ الاستماع إليك... اضغط للإيقاف'
                    : 'انطق الجملة (تسجيل بالمايكروفون)'}
                </span>
              </button>

              {progress.pronScores.s1 !== undefined && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#888]">أفضل نتيجة:</span>
                  <span className="px-3 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 font-mono font-bold text-sm tabular-nums">
                    {progress.pronScores.s1}%
                  </span>
                </div>
              )}
            </div>

            {activeRecordingKey === 's1' && isSafeRecording && (
              <div className="p-2.5 rounded-lg bg-[#090909] border border-[#262626] text-right space-y-1">
                <div className="text-[11px] font-serif text-[#aaa]">
                  البث المباشر لنطقك (أخضر = صحيح، أحمر = خطأ):
                </div>
                <div className="text-sm font-sans text-left flex flex-wrap gap-1.5" dir="ltr">
                  {liveTranscript.trim() ? (
                    liveS1Preview.tokens.some((t) => t.status !== 'pending') ? (
                      liveS1Preview.tokens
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
                      في انتظار صوتك...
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

            {!isSafeRecording && pronResults.s1 && (
              <PronunciationDiffView
                result={pronResults.s1}
                expectedText={targetSentence}
                compact
              />
            )}
          </div>
        </div>

        {/* STEP 4: FOURTH MODEL (Rendered ONLY if m4 is present on card) */}
        {currentCard.m4 && (
          <L1S1FourthModel
            m4={currentCard.m4}
            pText={currentCard.p}
            s1Text={currentCard.s1}
            s2Text={currentCard.s2 || ''}
            onComplete={handleM4Complete}
            isCompleted={progress.m4Completed}
            onSpeak={speakText}
            browserSupportsSTT={browserSupportsSTT}
          />
        )}
      </div>

      {/* Pronunciation Gate Status & 7-Attempt Safety Net Banner */}
      <div className="pt-3 border-t border-[#1f1f1f]">
        <PronunciationGateBanner gate={gate} />
      </div>

      {/* Bottom Session Navigation (Previous / Next) */}
      <div className="flex items-center justify-between pt-3">
        <button
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          disabled={currentIdx === 0}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] disabled:opacity-40 text-xs font-serif font-bold text-[#ccc] border border-[#282828] cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
          <span>البطاقة السابقة</span>
        </button>

        <span className="text-xs text-[#888] font-mono">
          البطاقة {currentIdx + 1} من {cards.length} في الحصة {sessionNumber}
        </span>

        {currentIdx < cards.length - 1 ? (
          <button
            onClick={() => {
              if (!gate.canProceed) return;
              setCurrentIdx((i) => i + 1);
            }}
            disabled={!gate.canProceed}
            aria-disabled={!gate.canProceed}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-serif font-bold transition-all ${
              gate.canProceed
                ? 'bg-[#c5a059] hover:bg-[#d4af37] text-black shadow-md cursor-pointer'
                : 'opacity-45 cursor-not-allowed bg-[#1a1a1a] text-[#666] border border-[#2a2a2a]'
            }`}
          >
            <span>البطاقة التالية</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => {
              if (!gate.canProceed) return;
              onBack();
            }}
            disabled={!gate.canProceed}
            aria-disabled={!gate.canProceed}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-serif font-bold transition-all ${
              gate.canProceed
                ? 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-md cursor-pointer'
                : 'opacity-45 cursor-not-allowed bg-[#1a1a1a] text-[#666] border border-[#2a2a2a]'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>إنهاء الحصة</span>
          </button>
        )}
      </div>
    </div>
  );
};
