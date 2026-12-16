import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Volume2, Turtle, Sparkles, X } from 'lucide-react';
import { FennecActiveDisplay } from '../../data/fennec/phraseTypes';
import { FennecActionCallbacks } from '../../hooks/useFennec';

interface FennecBubbleProps {
  display: FennecActiveDisplay;
  actionCallbacks: FennecActionCallbacks;
  onReplayPhrase?: () => void;
  onDismiss: () => void;
}

const STATE_BADGE_MAP: Record<
  string,
  { label: string; colorClass: string }
> = {
  first_try_success: {
    label: 'إتقان سريع',
    colorClass: 'text-emerald-300 border-emerald-500/40 bg-emerald-950/50',
  },
  retry_success: {
    label: 'إصرار ناجح',
    colorClass: 'text-amber-300 border-amber-400/50 bg-amber-950/50',
  },
  first_error: {
    label: 'محاولة قريبة',
    colorClass: 'text-[#e5d2a7] border-[#c5a059]/40 bg-[#1a150b]',
  },
  second_error: {
    label: 'تلميح الفنك',
    colorClass: 'text-sky-300 border-sky-500/40 bg-sky-950/50',
  },
  third_error: {
    label: 'معاً خطوة بخطوة',
    colorClass: 'text-amber-200 border-amber-500/45 bg-[#1b1408]',
  },
};

export const FennecBubble: React.FC<FennecBubbleProps> = ({
  display,
  actionCallbacks,
  onReplayPhrase,
  onDismiss,
}) => {
  const reducedMotion = useReducedMotion();
  const isVisible =
    display.interactionState !== 'idle' &&
    display.interactionState !== 'listening' &&
    Boolean(display.phrase);

  const badge = STATE_BADGE_MAP[display.interactionState] || STATE_BADGE_MAP.first_error;
  const action = display.help?.action;

  const handleActionClick = () => {
    if (!action) return;
    if (action.type === 'slow') {
      actionCallbacks.onListenSlow?.();
    } else {
      actionCallbacks.onListenNormal?.();
    }
  };

  const canTriggerAction =
    action &&
    (action.type === 'slow'
      ? Boolean(actionCallbacks.onListenSlow)
      : Boolean(actionCallbacks.onListenNormal));

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={`${display.interactionState}_${display.phrase}`}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          dir="rtl"
          className="pointer-events-auto w-[min(295px,calc(100vw-1.5rem))] rounded-2xl bg-[#11100d] border border-[#c5a059]/55 shadow-2xl p-3 text-right space-y-2 relative"
        >
          {/* Header Row */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-serif font-bold ${badge.colorClass}`}
            >
              <Sparkles className="w-3 h-3 shrink-0" />
              <span>{badge.label}</span>
            </span>

            <div className="flex items-center gap-1">
              {onReplayPhrase && (
                <button
                  type="button"
                  onClick={onReplayPhrase}
                  aria-label="إعادة سماع صوت الفنك"
                  title="سماع عبارة الفنك بالصوت الجزائري"
                  className="p-1 rounded-lg text-[#c5a059] hover:text-white hover:bg-[#1e1e1e] transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={onDismiss}
                aria-label="إغلاق رسالة الفنك"
                title="إغلاق"
                className="p-1 rounded-lg text-[#888] hover:text-white hover:bg-[#1e1e1e] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Primary Encouragement / Guidance Phrase */}
          <p className="text-xs sm:text-[13px] font-serif font-bold text-[#f7f1e3] leading-relaxed">
            {display.phrase}
          </p>

          {/* Progressive Assistance (Error States 1, 2, 3) */}
          {display.help && (
            <div className="space-y-2 pt-1.5 border-t border-[#262218]">
              {display.help.hintText && (
                <p className="text-[11px] font-serif text-[#d3c7ae] leading-relaxed">
                  {display.help.hintText}
                </p>
              )}

              {display.help.segmentedWords && display.help.segmentedWords.length > 0 && (
                <div
                  dir="ltr"
                  className="flex flex-wrap items-center gap-1 p-1.5 rounded-lg bg-[#090909] border border-[#242016]"
                >
                  {display.help.segmentedWords.map((chunk, idx) => (
                    <React.Fragment key={`${chunk}_${idx}`}>
                      <span className="px-1.5 py-0.5 rounded bg-[#1a1710] border border-[#c5a059]/35 text-[11px] font-mono font-bold text-[#e5d2a7]">
                        {chunk}
                      </span>
                      {idx < display.help!.segmentedWords!.length - 1 && (
                        <span className="text-[#666] text-xs font-bold">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}

              {canTriggerAction && action && (
                <button
                  type="button"
                  onClick={handleActionClick}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black text-[11px] font-serif font-bold transition-colors cursor-pointer"
                >
                  {action.type === 'slow' ? (
                    <Turtle className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{action.label}</span>
                </button>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
