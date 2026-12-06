import React from 'react';
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { PronunciationResult, WordDiffPair } from '../utils/pronunciation';

interface PronunciationDiffViewProps {
  result: PronunciationResult;
  expectedText: string;
  compact?: boolean;
}

export const PronunciationDiffView: React.FC<PronunciationDiffViewProps> = ({
  result,
  expectedText,
  compact = false,
}) => {
  const diffPairs: WordDiffPair[] =
    result.diffPairs && result.diffPairs.length > 0
      ? result.diffPairs
      : expectedText
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map((w) => ({ expectedWord: w, status: 'missing' as const }));

  const hasSubstitutionsWithChars = diffPairs.some(
    (p) => p.status === 'substituted' && p.charDiff
  );
  const hasAnyError = diffPairs.some((p) => p.status !== 'correct');

  const containerStyle = result.isPassed
    ? 'bg-emerald-950/35 border-emerald-500/45 text-emerald-200'
    : result.status === 'good'
    ? 'bg-amber-950/30 border-amber-500/45 text-amber-200'
    : 'bg-rose-950/35 border-rose-500/45 text-rose-200';

  const barColor = result.isPassed
    ? 'bg-emerald-400'
    : result.status === 'good'
    ? 'bg-[#c5a059]'
    : 'bg-rose-400';

  return (
    <div
      className={`w-full rounded-xl border text-right transition-all ${
        compact ? 'p-3 space-y-2.5' : 'p-4 space-y-3'
      } ${containerStyle}`}
    >
      {/* Score & Status Header */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 text-xs md:text-sm font-serif font-bold">
          {result.isPassed ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : result.status === 'good' ? (
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          ) : (
            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
          )}
          <span>{result.feedback}</span>
        </div>

        <span className="font-mono tabular-nums font-bold text-xs md:text-sm px-2.5 py-0.5 rounded-lg bg-black/45 border border-white/10 shrink-0">
          {result.score}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[#111] h-1.5 rounded-full overflow-hidden border border-[#262626]">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${result.score}%` }}
        />
      </div>

      {/* Direct Side-by-Side / Stacked Comparison: Student Mistake (Red) vs Correct Target (Green) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        {/* Student's Spoken Output (Mistakes Highlighted in Red) */}
        <div className="p-2.5 rounded-lg bg-[#0b0b0b]/90 border border-rose-500/30 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-serif font-bold text-rose-300">
            <span className="flex items-center gap-1">
              <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span>ما نطقته (مواضع الخطأ بالأحمر)</span>
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 text-sm font-sans text-left"
            dir="ltr"
          >
            {!result.recognizedText.trim() ? (
              <span className="text-xs text-rose-400 italic" dir="rtl">
                لم يُلتقط كلام واضح
              </span>
            ) : (
              diffPairs.map((pair, idx) => {
                if (pair.status === 'correct' && pair.spokenWord) {
                  return (
                    <span
                      key={idx}
                      className="px-1.5 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 font-medium"
                    >
                      {pair.spokenWord}
                    </span>
                  );
                }

                if (
                  (pair.status === 'substituted' || pair.status === 'extra') &&
                  pair.spokenWord
                ) {
                  return (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-rose-950/75 border border-rose-500/60 text-rose-300 font-bold"
                      title="كلمة أو حرف غير صحيح"
                    >
                      {pair.spokenWord}
                    </span>
                  );
                }

                if (pair.status === 'missing') {
                  return (
                    <span
                      key={idx}
                      className="px-1.5 py-0.5 rounded bg-rose-950/50 border border-dashed border-rose-500/50 text-rose-400 text-xs"
                      title="كلمة مفقودة لم تُنطق"
                    >
                      [—]
                    </span>
                  );
                }

                return null;
              })
            )}
          </div>
        </div>

        {/* Correct Expected Target (Targets Highlighted in Green) */}
        <div className="p-2.5 rounded-lg bg-[#0b0b0b]/90 border border-emerald-500/30 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-serif font-bold text-emerald-300">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>النطق الصحيح المطلوب (بالأخضر)</span>
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 text-sm font-sans text-left"
            dir="ltr"
          >
            {diffPairs.map((pair, idx) => {
              if (!pair.expectedWord) return null;

              const needsFix = pair.status !== 'correct';
              return (
                <span
                  key={idx}
                  className={`px-2 py-0.5 rounded font-bold border ${
                    needsFix
                      ? 'bg-emerald-950/75 border-emerald-500/60 text-emerald-300'
                      : 'bg-emerald-950/30 border-emerald-500/25 text-emerald-200/90'
                  }`}
                  title={needsFix ? 'الكلمة الصحيحة المطلوبة' : 'نطق صحيح'}
                >
                  {pair.expectedWord}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Letter-by-Letter Breakdown for Mispronounced Words or Letters */}
      {hasAnyError && hasSubstitutionsWithChars && (
        <div className="p-2.5 rounded-lg bg-[#090909] border border-[#262626] space-y-2">
          <div className="text-[11px] font-serif font-bold text-[#c5a059]">
            تفصيل أخطاء الحروف (الأحمر = خطؤك، الأخضر = الحرف الصحيح):
          </div>

          <div className="space-y-1.5">
            {diffPairs
              .filter((p) => p.status === 'substituted' && p.charDiff)
              .map((pair, idx) => (
                <div
                  key={idx}
                  className="flex flex-wrap items-center justify-between gap-2 p-2 rounded bg-[#121212] border border-[#1f1f1f] text-xs"
                >
                  <div className="flex items-center gap-2" dir="ltr">
                    <span className="text-[11px] text-rose-300 font-serif" dir="rtl">
                      نطقك:
                    </span>
                    <span className="inline-flex items-center font-mono text-sm tracking-wider">
                      {pair.charDiff!.spokenChars.map((c, ci) => (
                        <span
                          key={ci}
                          className={
                            c.status === 'correct'
                              ? 'text-[#ccc]'
                              : 'text-rose-300 bg-rose-950/80 border border-rose-500/50 px-0.5 rounded font-bold mx-[1px]'
                          }
                        >
                          {c.char}
                        </span>
                      ))}
                    </span>
                  </div>

                  <div className="flex items-center gap-2" dir="ltr">
                    <span className="text-[11px] text-emerald-300 font-serif" dir="rtl">
                      الصحيح:
                    </span>
                    <span className="inline-flex items-center font-mono text-sm tracking-wider">
                      {pair.charDiff!.expectedChars.map((c, ci) => (
                        <span
                          key={ci}
                          className={
                            c.status === 'correct'
                              ? 'text-emerald-200/80'
                              : 'text-emerald-300 bg-emerald-950/80 border border-emerald-500/50 px-0.5 rounded font-bold mx-[1px]'
                          }
                        >
                          {c.char}
                        </span>
                      ))}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};
