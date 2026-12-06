import React, { useEffect, useState, useRef } from 'react';
import { Trophy, Star, CheckCircle2, RotateCcw, ArrowLeft, Clock, Sparkles, Award } from 'lucide-react';
import { fireLessonCompleteConfetti } from '../utils/confettiEffects';
import { sounds } from '../utils/audioEffects';
import { Lesson } from '../types';

interface LessonCelebrationModalProps {
  isOpen: boolean;
  lesson?: Lesson;
  lessonName?: string;
  masteredCount?: number;
  totalCards?: number;
  cardCount?: number;
  earnedPoints?: number;
  onContinue?: () => void;
  onClose?: () => void;
  onReplay?: () => void;
}

export const LessonCelebrationModal: React.FC<LessonCelebrationModalProps> = ({
  isOpen,
  lesson,
  lessonName,
  masteredCount,
  totalCards,
  cardCount,
  earnedPoints = 50,
  onContinue,
  onClose,
  onReplay
}) => {
  const resolvedLessonName = lesson?.name || lessonName || 'الدرس الأكاديمي';
  const resolvedTotalCards = totalCards ?? cardCount ?? lesson?.items?.length ?? 0;
  const resolvedMasteredCount = masteredCount ?? resolvedTotalCards;
  const handleContinue = onContinue || onClose || (() => {});
  const [countdown, setCountdown] = useState(10);
  const [starsRevealed, setStarsRevealed] = useState(0);
  const [displayedPoints, setDisplayedPoints] = useState(0);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen) {
      // 1. Trigger Confetti
      fireLessonCompleteConfetti();
      sounds.playFanfare();

      // 2. Sequential Stars Animation
      setStarsRevealed(0);
      setTimeout(() => {
        setStarsRevealed(1);
        sounds.playClick();
      }, 400);
      setTimeout(() => {
        setStarsRevealed(2);
        sounds.playClick();
      }, 800);
      setTimeout(() => {
        setStarsRevealed(3);
        sounds.playSuccess();
      }, 1200);

      // 3. Points counter animation
      setDisplayedPoints(0);
      let p = 0;
      const step = Math.ceil(earnedPoints / 10);
      const pointsInterval = setInterval(() => {
        p += step;
        if (p >= earnedPoints) {
          setDisplayedPoints(earnedPoints);
          clearInterval(pointsInterval);
        } else {
          setDisplayedPoints(p);
        }
      }, 60);

      // 4. 10-second countdown timer
      setCountdown(10);
      timerRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            return 0;
          }
          sounds.playCountdownTick();
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isOpen, earnedPoints]);

  if (!isOpen) return null;

  return (
    <div
      id="lesson-celebration-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-300"
    >
      <div
        id="lesson-celebration-container"
        className="relative w-full max-w-md bg-gradient-to-b from-[#0c1830] via-[#070e1c] to-[#040810] border-2 border-[#c5a059] rounded-3xl p-6 sm:p-8 text-center shadow-[0_0_60px_rgba(197,160,89,0.35)] overflow-hidden ring-1 ring-[#c5a059]/40"
      >
        {/* Top Gold Horizon Beam */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent shadow-[0_0_15px_#c5a059]" />

        {/* Ambient radial lighting */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#c5a059]/15 rounded-full blur-3xl pointer-events-none" />

        {/* Celebration Trophy Badge */}
        <div className="relative mx-auto mb-3 w-20 h-20 flex items-center justify-center">
          <div className="absolute inset-0 rounded-2xl bg-[#c5a059]/20 blur-lg animate-pulse" />
          <div className="relative w-16 h-16 rounded-2xl bg-[#091426] border border-[#c5a059] flex items-center justify-center shadow-[0_0_25px_rgba(197,160,89,0.4)]">
            <Trophy className="w-9 h-9 text-[#c5a059]" />
            <Sparkles className="absolute -top-1.5 -right-1.5 w-5 h-5 text-[#ffd700] animate-spin" style={{ animationDuration: '6s' }} />
          </div>
        </div>

        {/* Header Tag */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10203d] border border-[#c5a059]/50 text-[#c5a059] text-xs font-serif font-bold mb-2">
          <Award className="w-3.5 h-3.5 text-[#c5a059]" />
          <span>تم إكمال الدرس الأكاديمي بنجاح!</span>
        </div>

        {/* Main Title & Lesson Name */}
        <h2 className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight leading-snug">
          أحسنت الإتقان والتميز!
        </h2>
        <div className="text-xs sm:text-sm text-[#cbd5e1] mt-1 font-serif">
          درس: <span className="font-bold text-[#c5a059]">"{resolvedLessonName}"</span>
        </div>

        {/* Three Animated Stars */}
        <div className="flex items-center justify-center gap-3 my-4">
          {[1, 2, 3].map((starIdx) => {
            const isRevealed = starsRevealed >= starIdx;
            return (
              <div
                key={starIdx}
                className={`transition-all duration-500 transform ${
                  isRevealed
                    ? 'scale-110 opacity-100 rotate-0'
                    : 'scale-50 opacity-20 rotate-12'
                }`}
              >
                <div className={`p-2 rounded-2xl border ${
                  isRevealed
                    ? 'bg-gradient-to-b from-[#241d08] to-[#120f04] border-[#c5a059] shadow-[0_0_15px_rgba(197,160,89,0.5)]'
                    : 'bg-[#091120] border-[#1e2e4a]'
                }`}>
                  <Star className={`w-6 h-6 sm:w-7 sm:h-7 ${
                    isRevealed ? 'text-[#ffd700] fill-[#ffd700]' : 'text-[#475569]'
                  }`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Lesson Statistics Grid */}
        <div className="grid grid-cols-2 gap-2.5 my-4">
          <div className="p-3 rounded-xl bg-[#081020] border border-[#1e2e4a] text-right">
            <div className="text-[10px] text-[#94a3b8] font-serif">النقاط المكتسبة</div>
            <div className="text-xl font-serif font-bold text-[#c5a059] flex items-center gap-1 mt-0.5">
              <span>+{displayedPoints}</span>
              <span className="text-[10px] text-[#94a3b8]">نقطة</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#081020] border border-[#1e2e4a] text-right">
            <div className="text-[10px] text-[#94a3b8] font-serif">البطاقات المتقنة</div>
            <div className="text-xl font-serif font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{resolvedMasteredCount} من {resolvedTotalCards}</span>
            </div>
          </div>
        </div>

        {/* Circular / Bar Countdown Progress */}
        <div className="my-3 px-3 py-2.5 rounded-xl bg-[#091326] border border-[#1e3052] flex items-center justify-between text-xs text-[#cbd5e1]">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#c5a059] animate-spin" style={{ animationDuration: '8s' }} />
            <span className="font-serif">الانتقال التلقائي خلال:</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-base text-[#c5a059]">
              {countdown}s
            </span>
            <div className="w-20 bg-[#050b16] h-2 rounded-full overflow-hidden border border-[#1e2e4a]">
              <div
                className="h-full bg-gradient-to-r from-[#c5a059] to-[#ffd700] transition-all duration-1000 rounded-full shadow-[0_0_8px_#c5a059]"
                style={{ width: `${(countdown / 10) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 space-y-2">
          <button
            id="lesson-celebration-continue-btn"
            onClick={handleContinue}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#c5a059] to-[#d4af37] hover:from-[#d4af37] hover:to-[#e5c158] text-black font-serif font-black text-xs sm:text-sm shadow-[0_0_20px_rgba(197,160,89,0.35)] transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>متابعة الدروس والتخصصات الأكاديمية</span>
            <ArrowLeft className="w-4 h-4" />
          </button>

          {onReplay && (
            <button
              id="lesson-celebration-replay-btn"
              onClick={onReplay}
              className="w-full py-2 px-3 rounded-xl bg-[#091222] hover:bg-[#0f1d38] text-[#94a3b8] hover:text-white border border-[#1e2e4a] text-xs font-serif transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>إعادة مراجعة ونطق هذا الدرس</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
