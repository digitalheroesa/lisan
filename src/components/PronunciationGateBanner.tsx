import React from 'react';
import { CheckCircle2, Lock, AlertTriangle } from 'lucide-react';
import type { PronunciationGateState } from '../hooks/usePronunciationGate';

interface PronunciationGateBannerProps {
  gate: PronunciationGateState;
  className?: string;
  compact?: boolean;
}

export const PronunciationGateBanner: React.FC<PronunciationGateBannerProps> = ({
  gate,
  className = '',
  compact = false,
}) => {
  const padding = compact ? 'px-3 py-2 text-xs' : 'px-3.5 py-2.5 text-xs sm:text-sm';

  if (gate.isPassed) {
    return (
      <div
        role="status"
        className={`flex items-center justify-between gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 text-emerald-200 ${padding} ${className}`}
        dir="rtl"
      >
        <div className="flex items-center gap-2 min-w-0">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-semibold">
            تم فتح زر التالي — حققت دقة {gate.bestScore}% (المطلوب {gate.requiredAccuracy}% فأعلى)
          </span>
        </div>
      </div>
    );
  }

  if (gate.isFallbackUnlocked) {
    return (
      <div
        role="status"
        className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-200 ${padding} ${className}`}
        dir="rtl"
      >
        <div className="flex items-center gap-2 min-w-0">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="font-semibold">{gate.fallbackMessage}</span>
        </div>
        {gate.bestScore > 0 && (
          <span className="text-[11px] text-amber-300/90 font-mono shrink-0" dir="ltr">
            Best: {gate.bestScore}%
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      role="status"
      className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#2a2a2a] bg-[#141414] text-[#b8b8b8] ${padding} ${className}`}
      dir="rtl"
    >
      <div className="flex items-center gap-2 min-w-0">
        <Lock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
        <span>
          المطلوب لفتح زر التالي:{' '}
          <strong className="text-[#F5F5F5]">{gate.requiredAccuracy}% فأعلى</strong>
          {gate.bestScore > 0 && (
            <span className="text-[#888888] mr-1.5">(أعلى نتيجة: {gate.bestScore}%)</span>
          )}
        </span>
      </div>
      <span className="font-mono text-[11px] sm:text-xs text-[#D4AF37] shrink-0">
        المحاولات: {gate.attempts} / {gate.maxAttempts}
      </span>
    </div>
  );
};
