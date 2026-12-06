import React, { useEffect, useState, useRef } from 'react';
import { Flame, Sparkles, Trophy, Calendar, Clock, X, ChevronLeft, Award } from 'lucide-react';
import { fireStreakConfetti } from '../utils/confettiEffects';
import { sounds } from '../utils/audioEffects';

interface StreakCelebrationModalProps {
  isOpen: boolean;
  streak: number;
  bonusPoints?: number;
  onClose: () => void;
  onSimulateIncrement?: () => void;
}

export const StreakCelebrationModal: React.FC<StreakCelebrationModalProps> = ({
  isOpen,
  streak,
  bonusPoints = 30,
  onClose,
  onSimulateIncrement,
}) => {
  const [animatedStreak, setAnimatedStreak] = useState(Math.max(1, streak - 1));
  const [countdownSeconds, setCountdownSeconds] = useState(8);
  const [timeUntilMidnight, setTimeUntilMidnight] = useState('');
  const timerRef = useRef<any>(null);

  // Trigger confetti and audio when modal opens
  useEffect(() => {
    if (isOpen) {
      fireStreakConfetti();
      sounds.playStreakTriumph();

      // Animate the counter up to current streak
      setAnimatedStreak(Math.max(1, streak - 1));
      const startCount = Math.max(1, streak - 1);
      const diff = streak - startCount;
      if (diff > 0) {
        setTimeout(() => {
          setAnimatedStreak(streak);
          sounds.playSuccess();
        }, 500);
      } else {
        setAnimatedStreak(streak);
      }

      // 8-second countdown timer with progress
      setCountdownSeconds(8);
      timerRef.current = setInterval(() => {
        setCountdownSeconds((prev) => {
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
  }, [isOpen, streak]);

  // Midnight countdown calculation for keeping streak alive
  useEffect(() => {
    const updateMidnightTimer = () => {
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      const diffMs = midnight.getTime() - now.getTime();

      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

      setTimeUntilMidnight(
        `${hours.toString().padStart(2, '0')}:${minutes
          .toString()
          .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      );
    };

    updateMidnightTimer();
    const interval = setInterval(updateMidnightTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!isOpen) return null;

  // Days of week representation
  const daysOfWeek = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  const todayDayIdx = (new Date().getDay() + 1) % 7; // Saturday as start

  return (
    <div
      id="streak-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="streak-modal-container"
        className="relative w-full max-w-md bg-gradient-to-b from-[#180d05] via-[#0f0a05] to-[#080503] border-2 border-[#ff8c00]/60 rounded-3xl p-6 sm:p-8 text-center shadow-[0_0_50px_rgba(255,140,0,0.3)] overflow-hidden"
      >
        {/* Glow ambient background aura */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-gradient-to-b from-orange-500/20 to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          id="streak-modal-close-btn"
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-xl bg-black/40 text-neutral-400 hover:text-white border border-neutral-800 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Animated Dancing Flame Emblem */}
        <div className="relative mx-auto mb-4 w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-500/30 via-orange-600/40 to-rose-600/30 blur-xl animate-pulse" />
          <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2a1306] to-[#120701] border border-[#ff8c00]/80 flex items-center justify-center shadow-[0_0_30px_rgba(255,140,0,0.5)]">
            <Flame className="w-12 h-12 text-[#ff7700] fill-[#ff9900] animate-bounce" />
            <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
          </div>
        </div>

        {/* Header Title */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-950/60 border border-orange-500/40 text-orange-300 text-xs font-serif font-bold mb-2">
          <Award className="w-3.5 h-3.5 text-amber-400" />
          <span>سلسلة حماس مستمرة • Streak Milestone</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-serif font-black text-white tracking-tight">
          سلسلة {animatedStreak} {animatedStreak === 1 ? 'يوم' : animatedStreak === 2 ? 'يومان' : 'أيام'} متتالية! 🔥
        </h2>

        <p className="text-xs sm:text-sm text-neutral-300 mt-2 font-sans leading-relaxed">
          أنت تصنع الفارق بالمواظبة اليومية! استمرارك كل يوم يرسخ الإنجليزية في ذاكرتك اللغوية طويلة المدى.
        </p>

        {/* Bonus Points Badge */}
        <div className="mt-5 p-3.5 rounded-2xl bg-gradient-to-r from-amber-950/50 via-[#261205] to-amber-950/50 border border-amber-500/40 flex items-center justify-between shadow-inner">
          <div className="flex items-center gap-2 text-right">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-serif font-bold text-amber-300">مكافأة الحماس اليومي</div>
              <div className="text-[10px] text-neutral-400">تضاعف نقاطك وتسرّع ترقيتك الأكاديمية</div>
            </div>
          </div>
          <span className="text-base font-serif font-black text-amber-300 bg-black/40 px-2.5 py-1 rounded-lg border border-amber-500/30">
            +{bonusPoints} نقطة
          </span>
        </div>

        {/* Weekly Activity Row */}
        <div className="mt-4 p-3 rounded-2xl bg-black/40 border border-neutral-800">
          <div className="flex items-center justify-between text-[11px] text-neutral-400 mb-2 px-1">
            <span className="flex items-center gap-1 font-serif">
              <Calendar className="w-3 h-3 text-orange-400" />
              <span>مخطط المواظبة الأسبوعي:</span>
            </span>
            <span className="text-amber-400 font-bold">اليوم مكتمل ✓</span>
          </div>

          <div className="grid grid-cols-7 gap-1">
            {daysOfWeek.map((day, idx) => {
              const isToday = idx === todayDayIdx;
              const isPassed = idx <= todayDayIdx;
              return (
                <div
                  key={day}
                  className={`flex flex-col items-center py-2 px-1 rounded-xl border text-[10px] transition-all ${
                    isToday
                      ? 'bg-gradient-to-b from-orange-500/30 to-amber-600/20 border-orange-500 text-white font-bold ring-1 ring-orange-500/50 shadow-[0_0_10px_rgba(255,140,0,0.3)]'
                      : isPassed
                      ? 'bg-neutral-900 border-neutral-700 text-amber-300'
                      : 'bg-neutral-950/60 border-neutral-900 text-neutral-600'
                  }`}
                >
                  <span className="text-[9px] mb-1">{day.slice(0, 3)}</span>
                  {isPassed ? (
                    <Flame className={`w-3.5 h-3.5 ${isToday ? 'text-amber-300 animate-bounce' : 'text-orange-500'}`} />
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full border border-neutral-800" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Midnight Countdown Bar */}
        <div className="mt-4 flex items-center justify-between px-3 py-2 rounded-xl bg-orange-950/30 border border-orange-900/40 text-[11px] text-neutral-300">
          <span className="flex items-center gap-1.5 text-neutral-400">
            <Clock className="w-3.5 h-3.5 text-orange-400" />
            <span>الوقت المتبقي للحفاظ على السلسلة:</span>
          </span>
          <span className="font-mono font-bold text-orange-300 tracking-wider">
            {timeUntilMidnight || '23:59:59'}
          </span>
        </div>

        {/* Interactive Actions & Countdown Bar */}
        <div className="mt-5 space-y-2.5">
          <button
            id="streak-modal-confirm-btn"
            onClick={onClose}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#ff7700] via-[#ffa500] to-[#ffbb00] hover:from-[#ff8800] hover:to-[#ffd000] text-black font-serif font-black text-sm shadow-[0_0_20px_rgba(255,140,0,0.4)] transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>متابعة التعلم وحفظ السلسلة 🔥</span>
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Auto-countdown progress bar */}
          <div className="flex items-center justify-between text-[10px] text-neutral-400 px-1">
            <span>إغلاق تلقائي بعد {countdownSeconds} ثوانٍ</span>
            <div className="w-28 bg-neutral-900 h-1.5 rounded-full overflow-hidden border border-neutral-800">
              <div
                className="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-1000 rounded-full"
                style={{ width: `${(countdownSeconds / 8) * 100}%` }}
              />
            </div>
          </div>

          {/* Optional: Dev/User Quick Simulation button to test next streak */}
          {onSimulateIncrement && (
            <button
              id="streak-test-simulate-btn"
              onClick={onSimulateIncrement}
              className="text-[11px] text-orange-400/80 hover:text-orange-300 underline font-serif cursor-pointer pt-1"
            >
              (اختبار بصري: تجربة إضافة يوم جديد للسلسلة ⚡)
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
