import React, { useState } from 'react';
import { EnglishProficiencyLevel } from '../types';
import { evaluatePronunciation, PronunciationResult } from '../utils/pronunciation';
import { audioMicGuard } from '../utils/audioMicGuard';
import { useSafeSpeechPractice } from '../utils/useSafeSpeechPractice';
import { PronunciationDiffView } from './PronunciationDiffView';
import { PronunciationGateBanner } from './PronunciationGateBanner';
import { MicPermissionBanner } from './MicPermissionBanner';
import { usePronunciationGate } from '../hooks/usePronunciationGate';
import { sounds } from '../utils/audioEffects';
import {
  Volume2,
  Mic,
  MicOff,
  CheckCircle,
  XCircle,
  Award,
  ChevronRight,
  RotateCcw,
  Sparkles,
  BookOpen
} from 'lucide-react';

interface PlacementTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (recommendedLevel: EnglishProficiencyLevel, score: number) => void;
}

interface Question {
  id: number;
  skill: 'Vocabulary' | 'Grammar' | 'Reading' | 'Listening' | 'Speaking';
  skillAr: string;
  prompt: string;
  subPrompt?: string;
  options?: string[];
  correctIndex?: number;
  // For listening:
  audioText?: string;
  // For speaking:
  targetPhrase?: string;
}

const testQuestions: Question[] = [
  {
    id: 1,
    skill: 'Vocabulary',
    skillAr: 'المفردات والكلمات',
    prompt: 'Choose the word that means the opposite of "generous":',
    options: ['Stingy', 'Friendly', 'Wealthy', 'Honest'],
    correctIndex: 0
  },
  {
    id: 2,
    skill: 'Vocabulary',
    skillAr: 'المفردات والكلمات',
    prompt: 'Which word best describes someone who conducts scientific experiments?',
    options: ['Researcher', 'Customer', 'Passenger', 'Audience'],
    correctIndex: 0
  },
  {
    id: 3,
    skill: 'Grammar',
    skillAr: 'القواعد والتراكيب',
    prompt: 'Complete the sentence: "If she _______ more time, she would travel around the world."',
    options: ['has', 'had', 'will have', 'have'],
    correctIndex: 1
  },
  {
    id: 4,
    skill: 'Grammar',
    skillAr: 'القواعد والتراكيب',
    prompt: 'Choose the correct sentence:',
    options: [
      'He have been living in Algiers since 2018.',
      'He has been living in Algiers since 2018.',
      'He living in Algiers for 2018.',
      'He lived in Algiers since five years.'
    ],
    correctIndex: 1
  },
  {
    id: 5,
    skill: 'Reading',
    skillAr: 'القراءة والفهم',
    subPrompt: 'Text: "Autonomous learning enables university students to develop critical thinking skills and take full ownership of their academic progress through digital platforms."',
    prompt: 'According to the text, what does autonomous learning help students achieve?',
    options: [
      'Critical thinking and academic ownership',
      'Memorizing without comprehension',
      'Avoiding university examinations',
      'Replacing teachers completely'
    ],
    correctIndex: 0
  },
  {
    id: 6,
    skill: 'Listening',
    skillAr: 'الاستماع والفهم الصوتي',
    prompt: 'Listen to the spoken sentence by pressing the button, then choose the word mentioned:',
    audioText: 'Scientific research requires patience, rigorous methodology, and accurate evidence.',
    options: ['Rigorous methodology', 'Casual conversation', 'Random guessing', 'Fiction story'],
    correctIndex: 0
  },
  {
    id: 7,
    skill: 'Speaking',
    skillAr: 'النطق والتعبير الصوتي (الميكروفون)',
    prompt: 'Press the microphone and pronounce the following sentence clearly:',
    targetPhrase: 'Knowledge is power'
  }
];

export const PlacementTestModal: React.FC<PlacementTestModalProps> = ({
  isOpen,
  onClose,
  onComplete
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [speechResult, setSpeechResult] = useState<PronunciationResult | null>(null);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQ = testQuestions[currentIndex];
  const isSpeakingQuestion = !currentQ.options && Boolean(currentQ.targetPhrase);
  const speakingGate = usePronunciationGate(isSpeakingQuestion ? `placement_${currentQ.id}` : '');

  const {
    isRecording: isListeningSpeech,
    isTranscribing,
    isSystemSpeaking,
    isEchoCooldown,
    isMicLocked,
    permissionState,
    micError,
    startRecording,
    stopRecording,
    requestMicPermission,
  } = useSafeSpeechPractice({
    lang: 'en-US',
    onTranscript: (transcript) => {
      const evalRes = evaluatePronunciation(transcript, currentQ.targetPhrase || '');
      setSpeechResult(evalRes);
      setSpeechError(null);
      setAnswers((prev) => ({ ...prev, [currentQ.id]: evalRes.score >= 50 }));
      const gateRes = speakingGate.recordAttempt(evalRes.score);
      if (gateRes.passed || evalRes.isPassed) {
        sounds.playSuccess();
      } else {
        sounds.playClick();
      }
    },
    onError: (msg) => {
      setSpeechError(msg);
    },
  });

  if (!isOpen) return null;

  const handlePlayAudio = (text: string) => {
    audioMicGuard.speakWithBrowserTTS(text, {
      lang: 'en-US',
      rate: 0.85,
    });
    sounds.playClick();
  };

  const handleStartVoiceRecognition = () => {
    const check = audioMicGuard.canStartMicrophone();
    if (!check.allowed) {
      setSpeechError(check.reason || 'النظام ينطق الآن.');
      return;
    }
    if (isListeningSpeech) {
      stopRecording();
      return;
    }
    setSpeechError(null);
    setSpeechResult(null);
    startRecording();
  };

  const handleSelectOption = (idx: number) => {
    setSelectedOption(idx);
    sounds.playClick();
  };

  const handleNextQuestion = () => {
    if (isSpeakingQuestion && !speakingGate.canProceed) return;

    // Record answer for standard question
    if (currentQ.options && selectedOption !== null) {
      const isCorrect = selectedOption === currentQ.correctIndex;
      setAnswers((prev) => ({ ...prev, [currentQ.id]: isCorrect }));
    }

    if (currentIndex < testQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setSpeechResult(null);
      setSpeechError(null);
    } else {
      setIsCompleted(true);
    }
  };

  // Calculate final results
  const correctCount = Object.values(answers).filter(Boolean).length;
  const totalScore = Math.round((correctCount / testQuestions.length) * 100);

  let recommendedLevel: EnglishProficiencyLevel = 'beginner';
  let levelNameAr = 'مبتدئ (Beginner)';

  if (totalScore >= 80) {
    recommendedLevel = 'upper_intermediate';
    levelNameAr = 'متقدم وفوق المتوسط (Upper Intermediate)';
  } else if (totalScore >= 60) {
    recommendedLevel = 'intermediate';
    levelNameAr = 'متوسط (Intermediate)';
  } else if (totalScore >= 35) {
    recommendedLevel = 'elementary';
    levelNameAr = 'أساسي وابتدائي (Elementary)';
  } else {
    recommendedLevel = 'beginner';
    levelNameAr = 'مبتدئ (Beginner)';
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#0d0d0d] border border-[#c5a059]/50 rounded-2xl p-6 md:p-8 shadow-2xl overflow-hidden text-right">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#222]">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#141414] border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-white">
                اختبار تحديد المستوى الذكي (Placement Test)
              </h3>
              <p className="text-xs text-[#888]">
                تقييم مهارات المفردات، القواعد، القراءة، الاستماع والنطق لاختيار المسار الأمثل
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-xs text-[#777] hover:text-white px-2.5 py-1 rounded bg-[#1a1a1a] border border-[#2a2a2a] cursor-pointer"
          >
            إلغاء
          </button>
        </div>

        {!isCompleted ? (
          <div className="mt-6 space-y-6">
            {/* Progress Bar & Skill Tag */}
            <div className="flex items-center justify-between text-xs text-[#aaa]">
              <span className="font-serif text-[#c5a059] font-bold">
                السؤال {currentIndex + 1} من {testQuestions.length}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-[#161616] border border-[#2a2a2a] text-[#c5a059] font-medium">
                مجال التقييم: {currentQ.skillAr} ({currentQ.skill})
              </span>
            </div>

            <div className="w-full h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden border border-[#222]">
              <div
                className="h-full bg-[#c5a059] transition-all duration-300 shadow-[0_0_8px_#c5a059]"
                style={{ width: `${((currentIndex + 1) / testQuestions.length) * 100}%` }}
              />
            </div>

            {/* Subprompt (e.g. reading passage) */}
            {currentQ.subPrompt && (
              <div className="p-4 rounded-xl bg-[#141414] border border-[#222] text-xs text-[#ddd] leading-relaxed font-sans border-r-2 border-r-[#c5a059] text-left">
                {currentQ.subPrompt}
              </div>
            )}

            {/* Audio Button for Listening Skill */}
            {currentQ.audioText && (
              <div className="p-4 rounded-xl bg-[#141414] border border-[#222] flex items-center justify-between">
                <div>
                  <div className="text-xs text-[#aaa]">استمع للجملة الأكاديمية بنطق سليم:</div>
                  <div className="text-[11px] text-[#777] mt-0.5">اضغط على الزر لسماع الصوت بالإنجليزية</div>
                </div>
                <button
                  type="button"
                  onClick={() => handlePlayAudio(currentQ.audioText!)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#c5a059] hover:bg-[#d4af37] text-black font-bold text-xs transition-all shadow cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>استماع 🔊</span>
                </button>
              </div>
            )}

            {/* Speaking Skill (Voice Recognition) */}
            {currentQ.targetPhrase && (
              <div className="p-5 rounded-xl bg-[#141414] border border-[#222] space-y-4 text-center">
                <div className="text-xs text-[#aaa]">الجملة المطلوبة للنطق:</div>
                <div className="text-xl font-serif font-bold text-[#c5a059] tracking-wide" dir="ltr">
                  "{currentQ.targetPhrase}"
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => handlePlayAudio(currentQ.targetPhrase!)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1a] border border-[#333] hover:border-[#c5a059] text-xs text-[#aaa] hover:text-white"
                  >
                    <Volume2 className="w-4 h-4 text-[#c5a059]" />
                    <span>سماع النطق الصحيح</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleStartVoiceRecognition}
                    disabled={isMicLocked || isTranscribing}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xs transition-all shadow ${
                      isMicLocked || isTranscribing
                        ? 'bg-[#1a1a1a] text-[#666] border border-[#2a2a2a] cursor-not-allowed'
                        : isListeningSpeech
                        ? 'bg-rose-500 text-white animate-pulse cursor-pointer'
                        : 'bg-[#c5a059] hover:bg-[#d4af37] text-black cursor-pointer'
                    }`}
                  >
                    <Mic className="w-4 h-4" />
                    <span>
                      {isSystemSpeaking
                        ? 'النظام ينطق الآن...'
                        : isEchoCooldown
                        ? 'عزل الصدى...'
                        : isTranscribing
                        ? 'جاري التحليل...'
                        : isListeningSpeech
                        ? 'جاري الاستماع... اضغط للإيقاف'
                        : 'تحدث الآن 🎙️'}
                    </span>
                  </button>
                </div>

                {speechResult && currentQ.targetPhrase && (
                  <PronunciationDiffView
                    result={speechResult}
                    expectedText={currentQ.targetPhrase}
                    compact
                  />
                )}

                <MicPermissionBanner
                  permissionState={permissionState}
                  micError={micError}
                  onRetryPermission={requestMicPermission}
                />

                {speechError && !micError && (
                  <div className="text-xs text-amber-400 bg-amber-950/20 border border-amber-900/40 p-2.5 rounded-lg">
                    {speechError}
                  </div>
                )}

                <PronunciationGateBanner gate={speakingGate} compact />
              </div>
            )}

            {/* Prompt */}
            <div className="text-sm md:text-base font-serif font-bold text-white leading-relaxed text-left" dir="ltr">
              {currentQ.prompt}
            </div>

            {/* Options List */}
            {currentQ.options && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-left" dir="ltr">
                {currentQ.options.map((opt, idx) => {
                  const isSel = selectedOption === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(idx)}
                      className={`p-3.5 rounded-xl border text-xs font-medium transition-all text-left flex items-center justify-between cursor-pointer ${
                        isSel
                          ? 'bg-[#c5a059]/15 border-[#c5a059] text-white shadow-[0_0_10px_#c5a059/20]'
                          : 'bg-[#121212] border-[#222] text-[#bbb] hover:border-[#333] hover:text-white'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                        isSel ? 'border-[#c5a059] bg-[#c5a059] text-black font-bold' : 'border-[#444]'
                      }`}>
                        {isSel ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-4 border-t border-[#222]">
              <div className="text-xs text-[#777]">
                التقييم يعتمد على معايير CEFR للمستويات المعتمدة
              </div>
              <button
                type="button"
                onClick={handleNextQuestion}
                disabled={currentQ.options ? selectedOption === null : !speakingGate.canProceed}
                aria-disabled={currentQ.options ? selectedOption === null : !speakingGate.canProceed}
                className={`flex items-center gap-1.5 px-6 py-2.5 rounded-lg font-serif font-bold text-xs transition-all shadow ${
                  (currentQ.options ? selectedOption === null : !speakingGate.canProceed)
                    ? 'bg-[#1a1a1a] text-[#555] border border-[#2a2a2a] opacity-55 cursor-not-allowed'
                    : 'bg-[#c5a059] hover:bg-[#d4af37] text-black transform hover:scale-105 cursor-pointer'
                }`}
              >
                <span>{currentIndex === testQuestions.length - 1 ? 'عرض النتيجة النهائية 🎯' : 'السؤال التالي'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Results Screen */
          <div className="mt-6 space-y-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#141414] border border-[#c5a059]/50 flex items-center justify-center text-3xl mx-auto shadow-lg text-[#c5a059]">
              <Award className="w-8 h-8 text-[#c5a059]" />
            </div>

            <div>
              <h4 className="text-2xl font-serif font-bold text-white">
                اكتمل اختبار تحديد المستوى بنجاح!
              </h4>
              <p className="text-xs text-[#888] mt-1">
                حللت خوارزمية الأكاديمية إجاباتك عبر المهارات الخمس
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#141414] border border-[#c5a059]/40 max-w-md mx-auto space-y-3">
              <div className="text-xs text-[#aaa]">النتيجة الإجمالية المحققة:</div>
              <div className="text-3xl font-serif font-bold text-[#c5a059]">
                {totalScore}% ({correctCount} / {testQuestions.length})
              </div>

              <div className="pt-3 border-t border-[#222]">
                <div className="text-xs text-[#888] mb-1">المستوى المقترح لك بدقة:</div>
                <div className="text-base font-serif font-bold text-white bg-[#080808] py-2 px-4 rounded-xl border border-[#333] inline-block">
                  {levelNameAr}
                </div>
              </div>
            </div>

            <div className="text-xs text-[#888] max-w-md mx-auto leading-relaxed">
              المستوى المقترح هو نقطة انطلاق مخصصة لك، ويمكنك في أي وقت الانتقال وتغيير المستوى والمحتوى من إعدادات حسابك.
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onComplete(recommendedLevel, totalScore)}
                className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs shadow-lg transition-all transform hover:scale-105 cursor-pointer"
              >
                اعتماد المستوى المقترح وبدء التعلم 🚀
              </button>

              <button
                type="button"
                onClick={() => {
                  setCurrentIndex(0);
                  setSelectedOption(null);
                  setAnswers({});
                  setIsCompleted(false);
                }}
                className="w-full sm:w-auto px-4 py-3 rounded-xl bg-[#141414] border border-[#2a2a2a] hover:border-[#c5a059] text-xs text-[#aaa] hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة الاختبار</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
