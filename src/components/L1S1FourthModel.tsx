import React, { useState, useMemo, useRef } from 'react';
import { M4Model } from '../data/l1s1Curriculum';
import { Volume2, Mic, CheckCircle, XCircle, PenTool, Check } from 'lucide-react';
import { evaluatePronunciation, PronunciationResult } from '../utils/pronunciation';
import { audioMicGuard, useAudioMicState } from '../utils/audioMicGuard';
import { useSafeSpeechPractice } from '../utils/useSafeSpeechPractice';
import { PronunciationDiffView } from './PronunciationDiffView';
import { MicPermissionBanner } from './MicPermissionBanner';

interface L1S1FourthModelProps {
  m4: M4Model;
  pText: string;
  s1Text: string;
  s2Text: string;
  onComplete: (score?: number) => void;
  isCompleted?: boolean;
  onSpeak: (text: string, slow?: boolean) => void;
  browserSupportsSTT: boolean;
}

export const L1S1FourthModel: React.FC<L1S1FourthModelProps> = ({
  m4,
  pText,
  onComplete,
  isCompleted = false,
  onSpeak,
  browserSupportsSTT
}) => {
  // Shadowing state
  const [shadowScore, setShadowScore] = useState<number | null>(null);
  const [shadowResult, setShadowResult] = useState<PronunciationResult | null>(null);

  // Tap words state
  const [selectedWords, setSelectedWords] = useState<Record<number, string[]>>({});
  const [tapChecked, setTapChecked] = useState(false);
  const [tapCorrect, setTapCorrect] = useState(false);

  // Fill blank state
  const [fillAnswers, setFillAnswers] = useState<Record<number, string>>({});
  const [fillChecked, setFillChecked] = useState(false);
  const [fillCorrect, setFillCorrect] = useState(false);

  // Notebook copy state
  const [notebookCopied, setNotebookCopied] = useState(isCompleted);

  // Stress terms state
  const [practicedTerms, setPracticedTerms] = useState<Record<string, number>>({});
  const [termResults, setTermResults] = useState<Record<string, PronunciationResult>>({});
  const [recordingTerm, setRecordingTerm] = useState<string | null>(null);
  const activeTargetRef = useRef<{ mode: 'shadow' | 'term'; term?: string } | null>(null);

  const { isSystemSpeaking, isEchoCooldown, isMicLocked } = useAudioMicState();

  // Match and question state
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
  const [selectedEnglishWord, setSelectedEnglishWord] = useState<string | null>(null);
  const [selectedQuestionAnswer, setSelectedQuestionAnswer] = useState<string | null>(null);
  const [questionChecked, setQuestionChecked] = useState(false);
  const [questionCorrect, setQuestionCorrect] = useState(false);

  // Shuffled options for multiple choice
  const shuffledQuestionOptions = useMemo(() => {
    if (m4.type === 'question') {
      return [...m4.question.options].sort(() => Math.random() - 0.5);
    }
    if (m4.type === 'match_and_question') {
      return [...m4.question.options].sort(() => Math.random() - 0.5);
    }
    return [];
  }, [m4]);

  const shuffledFillBlankOptions = useMemo(() => {
    if (m4.type === 'fill_blank') {
      return m4.items.map((it) => [...it.options].sort(() => Math.random() - 0.5));
    }
    return [];
  }, [m4]);

  const shuffledArabicPairs = useMemo(() => {
    if (m4.type === 'match_and_question') {
      return [...m4.pairs].sort(() => Math.random() - 0.5);
    }
    return [];
  }, [m4]);

  const {
    isRecording,
    isTranscribing,
    permissionState,
    micError,
    startRecording,
    stopRecording,
    requestMicPermission,
  } = useSafeSpeechPractice({
    lang: 'en-US',
    onTranscript: (transcript) => {
      const target = activeTargetRef.current;
      activeTargetRef.current = null;
      setRecordingTerm(null);

      if (!target) return;

      if (target.mode === 'shadow') {
        const res = evaluatePronunciation(transcript, pText, 'university');
        setShadowScore(res.score);
        setShadowResult(res);
        if (res.isPassed) {
          onComplete(res.score);
        }
      } else if (target.mode === 'term' && target.term) {
        const term = target.term;
        const res = evaluatePronunciation(transcript, term, 'university');
        setTermResults((prev) => ({ ...prev, [term]: res }));
        setPracticedTerms((prev) => {
          const next = { ...prev, [term]: Math.max(prev[term] || 0, res.score) };
          if (m4.type === 'stress_terms' && Object.keys(next).length >= m4.terms.length) {
            onComplete(res.score);
          }
          return next;
        });
      }
    },
    onError: (msg) => {
      const target = activeTargetRef.current;
      activeTargetRef.current = null;
      setRecordingTerm(null);
      if (target?.mode === 'shadow') {
        setShadowResult({
          score: 0,
          recognizedText: '',
          isPassed: false,
          status: 'retry',
          feedback: msg,
        });
      } else if (target?.mode === 'term' && target.term) {
        const term = target.term;
        setTermResults((prev) => ({
          ...prev,
          [term]: {
            score: 0,
            recognizedText: '',
            isPassed: false,
            status: 'retry',
            feedback: msg,
          },
        }));
      }
    },
  });

  // Strict Listen-First -> Then-Speak shadowing (never opens mic while TTS plays)
  const handleStartShadowing = () => {
    const check = audioMicGuard.canStartMicrophone();
    if (!check.allowed) return;

    if (isRecording && activeTargetRef.current?.mode === 'shadow') {
      stopRecording();
      activeTargetRef.current = null;
      return;
    }

    setShadowResult(null);
    activeTargetRef.current = { mode: 'shadow' };
    startRecording();
  };

  // Word tap logic
  const handleToggleWord = (sentenceIdx: number, word: string) => {
    const clean = word.replace(/[.,?!":;]/g, '');
    const current = selectedWords[sentenceIdx] || [];
    const exists = current.includes(clean);
    const updated = exists ? current.filter((w) => w !== clean) : [...current, clean];

    setSelectedWords((prev) => ({ ...prev, [sentenceIdx]: updated }));
    setTapChecked(false);
  };

  const handleCheckTapWords = () => {
    if (m4.type !== 'tap_words') return;
    let allCorrect = true;

    m4.items.forEach((item, idx) => {
      const selected = selectedWords[idx] || [];
      const answers = item.answers.map((a) => a.toLowerCase().trim());
      const selectedLower = selected.map((s) => s.toLowerCase().trim());

      if (
        selectedLower.length !== answers.length ||
        !answers.every((a) => selectedLower.includes(a))
      ) {
        allCorrect = false;
      }
    });

    setTapChecked(true);
    setTapCorrect(allCorrect);
    if (allCorrect) {
      onComplete(100);
    }
  };

  // Fill blank logic
  const handleCheckFillBlank = () => {
    if (m4.type !== 'fill_blank') return;
    const allCorrect = m4.items.every((it, idx) => fillAnswers[idx] === it.answer);
    setFillChecked(true);
    setFillCorrect(allCorrect);
    if (allCorrect) {
      onComplete(100);
    }
  };

  // Stress term pronunciation (listen-first locked during system speech)
  const handleRecordTerm = (term: string) => {
    const check = audioMicGuard.canStartMicrophone();
    if (!check.allowed) return;

    if (isRecording && recordingTerm === term) {
      stopRecording();
      setRecordingTerm(null);
      activeTargetRef.current = null;
      return;
    }

    setRecordingTerm(term);
    activeTargetRef.current = { mode: 'term', term };
    startRecording();
  };

  // Match logic
  const handleSelectEnglish = (en: string) => {
    setSelectedEnglishWord(en);
  };

  const handleSelectArabic = (ar: string) => {
    if (!selectedEnglishWord || m4.type !== 'match_and_question') return;
    const targetPair = m4.pairs.find((p) => p.en === selectedEnglishWord);
    if (targetPair && targetPair.ar === ar) {
      setMatchedPairs((prev) => ({ ...prev, [selectedEnglishWord]: ar }));
      setSelectedEnglishWord(null);
    } else {
      // Wrong match
      setSelectedEnglishWord(null);
    }
  };

  // Check Question
  const handleCheckQuestion = (answer: string, correctAns: string) => {
    const isCorrect = answer === correctAns;
    setSelectedQuestionAnswer(answer);
    setQuestionChecked(true);
    setQuestionCorrect(isCorrect);
    if (isCorrect) {
      onComplete(100);
    }
  };

  return (
    <div className="rounded-2xl p-5 bg-[#121212] border border-[#2a2a2a] space-y-4 text-right">
      <div className="flex items-center justify-between pb-3 border-b border-[#222]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#c5a059] animate-pulse" />
          <h4 className="font-serif font-bold text-white text-sm">
            النموذج التطبيقي الرابع (Fourth Model):{' '}
            <span className="text-[#c5a059] font-mono">{m4.type}</span>
          </h4>
        </div>
        {isCompleted && (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
            <CheckCircle className="w-3.5 h-3.5" />
            <span>مكتمل</span>
          </span>
        )}
      </div>

      <MicPermissionBanner
        permissionState={permissionState}
        micError={micError}
        onRetryPermission={requestMicPermission}
      />

      {/* 1. SHADOWING (Listen First -> Then Speak) */}
      {m4.type === 'shadowing' && (
        <div className="space-y-4">
          <p className="text-xs text-[#aaa] leading-relaxed">
            استمع أولاً للصوت النموذجي كاملاً، وعند انتهائه اضغط على زر الميكروفون لتنطق الفقرة (الميكروفون محظور أثناء نطق النظام):
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onSpeak(pText, false)}
              className="px-4 py-2.5 rounded-xl bg-[#1c1c1c] hover:bg-[#252525] border border-[#c5a059]/50 text-xs font-serif font-bold text-[#c5a059] flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-[#c5a059]" />
              <span>١. استمع أولاً للصوت النموذجي</span>
            </button>

            <button
              onClick={handleStartShadowing}
              disabled={isMicLocked || isTranscribing || !browserSupportsSTT}
              className={`px-4 py-2.5 rounded-xl font-serif font-bold text-xs flex items-center gap-2 transition-all shadow-md ${
                isMicLocked || isTranscribing || !browserSupportsSTT
                  ? 'bg-[#1c1c1c] text-[#666] border border-[#2a2a2a] cursor-not-allowed'
                  : isRecording && activeTargetRef.current?.mode === 'shadow'
                  ? 'bg-red-500 text-white animate-pulse cursor-pointer'
                  : 'bg-[#c5a059] hover:bg-[#d4af37] text-black cursor-pointer'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>
                {isSystemSpeaking
                  ? '🔊 النظام ينطق الآن — انتظر دورك'
                  : isEchoCooldown
                  ? '⏳ عزل الصدى...'
                  : isTranscribing
                  ? '⏳ جاري التحليل...'
                  : isRecording && activeTargetRef.current?.mode === 'shadow'
                  ? 'جارٍ الاستماع إليك... اضغط للإيقاف'
                  : '٢. دورك الآن: انطق وسجّل'}
              </span>
            </button>
          </div>

          {shadowResult ? (
            <PronunciationDiffView result={shadowResult} expectedText={pText} compact />
          ) : (
            shadowScore !== null && (
              <div className="p-3 rounded-xl bg-[#181818] border border-[#333] flex items-center justify-between text-xs">
                <span className="text-[#aaa]">نسبة التطابق الصوتي:</span>
                <span className="text-[#c5a059] font-mono font-bold text-sm tabular-nums">
                  {shadowScore}%
                </span>
              </div>
            )
          )}
        </div>
      )}

      {/* 2. TAP WORDS */}
      {m4.type === 'tap_words' && (
        <div className="space-y-4">
          <p className="text-xs text-[#aaa] leading-relaxed">
            انقر على جميع الكلمات التي تنتمي إلى صنف ({m4.target}):
          </p>

          <div className="space-y-3">
            {m4.items.map((item, idx) => {
              const words = item.sentence.split(/\s+/);
              const selected = selectedWords[idx] || [];

              return (
                <div key={idx} className="p-3.5 rounded-xl bg-[#181818] border border-[#262626] space-y-2">
                  <div className="flex flex-wrap gap-2 justify-end dir-ltr" dir="ltr">
                    {words.map((w, wIdx) => {
                      const clean = w.replace(/[.,?!":;]/g, '');
                      const isSelected = selected.includes(clean);

                      return (
                        <button
                          key={wIdx}
                          type="button"
                          onClick={() => handleToggleWord(idx, w)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#c5a059] text-black font-bold shadow-md scale-105'
                              : 'bg-[#222] hover:bg-[#2c2c2c] text-white border border-[#333]'
                          }`}
                        >
                          {w}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCheckTapWords}
              className="px-5 py-2.5 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              تحقق من الإجابة
            </button>

            {tapChecked && (
              <span
                className={`text-xs font-serif font-bold flex items-center gap-1.5 ${
                  tapCorrect ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {tapCorrect ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                <span>{tapCorrect ? 'صحيح! أحسنت ✨' : 'حاول مرة أخرى ↺'}</span>
              </span>
            )}
          </div>
        </div>
      )}

      {/* 3. FILL BLANK */}
      {m4.type === 'fill_blank' && (
        <div className="space-y-4">
          <p className="text-xs text-[#aaa] leading-relaxed">
            اختر الكلمة المناسبة لملء الفراغ:
          </p>

          <div className="space-y-3">
            {m4.items.map((item, idx) => {
              const options = shuffledFillBlankOptions[idx] || item.options;
              const chosen = fillAnswers[idx];

              return (
                <div key={idx} className="p-3.5 rounded-xl bg-[#181818] border border-[#262626] space-y-3">
                  <div className="text-sm font-serif font-bold text-white text-left dir-ltr" dir="ltr">
                    {item.prompt}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setFillAnswers((prev) => ({ ...prev, [idx]: opt }));
                          setFillChecked(false);
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer ${
                          chosen === opt
                            ? 'bg-[#c5a059] text-black shadow-md'
                            : 'bg-[#222] text-[#ccc] hover:bg-[#2c2c2c] hover:text-white border border-[#333]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCheckFillBlank}
              disabled={Object.keys(fillAnswers).length < m4.items.length}
              className="px-5 py-2.5 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] disabled:bg-[#222] disabled:text-[#666] text-black font-serif font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              تحقق من الإجابة
            </button>

            {fillChecked && (
              <span
                className={`text-xs font-serif font-bold flex items-center gap-1.5 ${
                  fillCorrect ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {fillCorrect ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                <span>{fillCorrect ? 'إجابة صحيحة وممتازة! 🎉' : 'حاول مرة أخرى ↺'}</span>
              </span>
            )}
          </div>
        </div>
      )}

      {/* 4. NOTEBOOK COPY */}
      {m4.type === 'notebook_copy' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-[#181818] border border-[#262626] space-y-2">
            <div className="flex items-center gap-2 text-[#c5a059] font-serif font-bold text-xs">
              <PenTool className="w-4 h-4" />
              <span>مهمة كتابية في الكراس الورقي:</span>
            </div>
            <p className="text-xs text-[#bbb] leading-relaxed">
              انقل الفقرة الإنجليزية أعلاه كاملة بخط يدك في كراسك الورقي الخاص بالإنجليزية الجامعية مع مراعاة الحروف الكبيرة وعلامات الوقف.
            </p>
          </div>

          <button
            onClick={() => {
              setNotebookCopied(true);
              onComplete(100);
            }}
            className={`px-5 py-2.5 rounded-xl font-serif font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-md ${
              notebookCopied
                ? 'bg-emerald-500 text-black'
                : 'bg-[#c5a059] hover:bg-[#d4af37] text-black'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{notebookCopied ? 'تم التأكيد: نُقلت في الكراس ✓' : 'نقلتها في الكراس ✍️'}</span>
          </button>
        </div>
      )}

      {/* 5. STRESS TERMS */}
      {m4.type === 'stress_terms' && (
        <div className="space-y-4">
          <p className="text-xs text-[#aaa] leading-relaxed">
            استمع لموضع النبر الصوتي (الأحرف الكبيرة تمثل المقطع المنبور) وتدرب على النطق الصحيح:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {m4.terms.map((termItem) => {
              const isRecorded = practicedTerms[termItem.word] !== undefined;
              const isCurrentRecording = isRecording && recordingTerm === termItem.word;
              const termRes = termResults[termItem.word];

              return (
                <div
                  key={termItem.word}
                  className="p-3.5 rounded-xl bg-[#181818] border border-[#262626] space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-serif font-bold text-white text-sm">{termItem.word}</div>
                      {termItem.stress && (
                        <div className="text-xs font-mono font-bold text-[#c5a059] mt-0.5">
                          {termItem.stress}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => onSpeak(termItem.word, false)}
                        className="p-2 rounded-lg bg-[#222] hover:bg-[#2c2c2c] text-[#ccc] hover:text-[#c5a059] cursor-pointer"
                        title="استماع"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleRecordTerm(termItem.word)}
                        disabled={isMicLocked || isTranscribing}
                        className={`p-2 rounded-lg transition-colors ${
                          isMicLocked || isTranscribing
                            ? 'bg-[#181818] text-[#555] cursor-not-allowed'
                            : isCurrentRecording
                            ? 'bg-red-500 text-white animate-pulse cursor-pointer'
                            : isRecorded
                            ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/40 cursor-pointer'
                            : 'bg-[#222] hover:bg-[#2c2c2c] text-[#ccc] cursor-pointer'
                        }`}
                        title={isMicLocked ? 'انتظر انتهاء الصوت' : 'نطق وتسجيل'}
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {termRes && (
                    <PronunciationDiffView result={termRes} expectedText={termItem.word} compact />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 6. MATCH AND QUESTION */}
      {m4.type === 'match_and_question' && (
        <div className="space-y-5">
          {/* Matching section */}
          <div className="space-y-3">
            <p className="text-xs text-[#aaa] leading-relaxed">
              أولاً: صل كل كلمة إنجليزية بمعناها العربي المناسب:
            </p>

            <div className="grid grid-cols-2 gap-3">
              {/* English words */}
              <div className="space-y-2">
                <div className="text-[11px] text-[#777] font-mono">English:</div>
                {m4.pairs.map((p) => {
                  const isMatched = matchedPairs[p.en] !== undefined;
                  const isSelected = selectedEnglishWord === p.en;

                  return (
                    <button
                      key={p.en}
                      type="button"
                      disabled={isMatched}
                      onClick={() => handleSelectEnglish(p.en)}
                      className={`w-full p-2.5 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer text-left ${
                        isMatched
                          ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-500/30'
                          : isSelected
                          ? 'bg-[#c5a059] text-black shadow-md'
                          : 'bg-[#181818] border border-[#2a2a2a] text-white hover:border-[#444]'
                      }`}
                      dir="ltr"
                    >
                      {p.en} {isMatched && '✓'}
                    </button>
                  );
                })}
              </div>

              {/* Arabic words */}
              <div className="space-y-2">
                <div className="text-[11px] text-[#777] font-mono">المعنى العربي:</div>
                {shuffledArabicPairs.map((p) => {
                  const isMatched = Object.values(matchedPairs).includes(p.ar);

                  return (
                    <button
                      key={p.ar}
                      type="button"
                      disabled={isMatched || !selectedEnglishWord}
                      onClick={() => handleSelectArabic(p.ar)}
                      className={`w-full p-2.5 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer ${
                        isMatched
                          ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-500/30'
                          : 'bg-[#181818] border border-[#2a2a2a] text-white hover:border-[#444]'
                      }`}
                    >
                      {p.ar} {isMatched && '✓'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Question section */}
          <div className="pt-3 border-t border-[#222] space-y-3">
            <p className="text-xs text-[#aaa] leading-relaxed">
              ثانياً: أجب عن السؤال المتعلق بالفقرة:
            </p>

            <div className="p-3.5 rounded-xl bg-[#181818] border border-[#262626] space-y-3">
              <div className="text-xs font-serif font-bold text-white text-left dir-ltr" dir="ltr">
                {m4.question.q}
              </div>

              <div className="flex flex-col gap-2">
                {shuffledQuestionOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleCheckQuestion(opt, m4.question.answer)}
                    className={`w-full p-2.5 rounded-xl text-xs font-serif transition-all cursor-pointer text-left ${
                      selectedQuestionAnswer === opt
                        ? questionCorrect
                          ? 'bg-emerald-500 text-black font-bold'
                          : 'bg-rose-500 text-white font-bold'
                        : 'bg-[#222] text-[#ccc] hover:bg-[#2a2a2a] hover:text-white border border-[#333]'
                    }`}
                    dir="ltr"
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {questionChecked && (
                <div
                  className={`text-xs font-serif font-bold flex items-center gap-1.5 pt-1 ${
                    questionCorrect ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {questionCorrect ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  <span>{questionCorrect ? 'إجابة صحيحة! أحسنت 🎉' : 'إجابة غير صحيحة، حاول مجدداً ↺'}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 7. QUESTION */}
      {m4.type === 'question' && (
        <div className="space-y-4">
          <p className="text-xs text-[#aaa] leading-relaxed">
            أجب عن السؤال المتعلق بالفقرة:
          </p>

          <div className="p-4 rounded-xl bg-[#181818] border border-[#262626] space-y-3">
            <div className="text-sm font-serif font-bold text-white text-left dir-ltr" dir="ltr">
              {m4.question.q}
            </div>

            <div className="flex flex-col gap-2">
              {shuffledQuestionOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleCheckQuestion(opt, m4.question.answer)}
                  className={`w-full p-3 rounded-xl text-xs font-serif transition-all cursor-pointer text-left ${
                    selectedQuestionAnswer === opt
                      ? questionCorrect
                        ? 'bg-emerald-500 text-black font-bold'
                        : 'bg-rose-500 text-white font-bold'
                      : 'bg-[#222] text-[#ccc] hover:bg-[#2a2a2a] hover:text-white border border-[#333]'
                  }`}
                  dir="ltr"
                >
                  {opt}
                </button>
              ))}
            </div>

            {questionChecked && (
              <div
                className={`text-xs font-serif font-bold flex items-center gap-1.5 pt-1 ${
                  questionCorrect ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {questionCorrect ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                <span>{questionCorrect ? 'إجابة صحيحة! أحسنت 🎉' : 'إجابة غير صحيحة، حاول مجدداً ↺'}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
