import React, { useState, useEffect } from 'react';
import { Volume2, Turtle, ChevronDown, ChevronUp, Repeat } from 'lucide-react';
import { audioMicGuard } from '../utils/audioMicGuard';
import { composeRhetoricWithAI } from '../utils/aiSpeechClient';
import { sounds } from '../utils/audioEffects';

interface CompactRhetoricRepeaterProps {
  sentence: string;
  arabicMeaning?: string;
  externalSelection?: { id: number; text: string } | null;
  isOpen: boolean;
  onToggleOpen: () => void;
  onStopParentMic?: () => void;
  selectedVoice?: SpeechSynthesisVoice | null;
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
}) => {
  const activeTarget = externalSelection?.text?.trim() || sentence;
  const [meaning, setMeaning] = useState<MeaningCacheEntry | null>(null);
  const [isLoadingMeaning, setIsLoadingMeaning] = useState(false);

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

      {/* Auto-Speak Selection Explanation + Two Listen Options (0.5x Very Slow | Normal) */}
      {isOpen && (
        <div className="mt-3 p-4 rounded-xl bg-[#0b0b0b] border border-[#242424] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex-1 w-full text-center sm:text-left space-y-1">
            <div
              className="text-xl md:text-2xl font-serif font-bold text-white select-text break-words"
              dir="ltr"
            >
              {activeTarget}
            </div>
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
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => playSelected(0.5)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[40px] rounded-xl bg-[#151515] hover:bg-[#1f1f1f] text-[#e0e0e0] hover:text-[#c5a059] border border-[#2c2c2c] hover:border-[#c5a059] text-xs font-serif font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Turtle className="w-4 h-4 text-[#c5a059] shrink-0" />
              <span>0.5x بطيء جداً</span>
            </button>

            <button
              type="button"
              onClick={() => playSelected(0.95)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black text-xs font-serif font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Volume2 className="w-4 h-4 shrink-0" />
              <span>عادي</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
