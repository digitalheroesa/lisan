import React, { useState, useMemo } from 'react';
import { X, Search, Volume2, ArrowLeft, GraduationCap } from 'lucide-react';
import { Level, CardItem, Lesson } from '../types';
import {
  isValidL1S1Scope,
  isLegacyUniversityLessonId,
  isLegacyUniversityCardId
} from '../utils/l1s1ScopeGuard';
import { audioMicGuard } from '../utils/audioMicGuard';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  levels: Level[];
  onOpenLessonWithCard: (level: Level, lesson: Lesson, cardIndex: number) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  levels,
  onOpenLessonWithCard,
}) => {
  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const results: {
      card: CardItem;
      lesson: Lesson;
      level: Level;
      cardIndex: number;
    }[] = [];

    levels.forEach((level) => {
      const isUni = level.id === 'university' || level.id === 'adv';
      level.lessons.forEach((lesson) => {
        if (lesson.legacy || lesson.excludedFromL1S1 || lesson.visible === false) return;
        if (isUni && (!isValidL1S1Scope(lesson) || isLegacyUniversityLessonId(lesson.id))) return;

        lesson.items.forEach((card, idx) => {
          if (card.legacy || card.excludedFromL1S1 || card.visible === false) return;
          if (isUni && (!isValidL1S1Scope(card) || isLegacyUniversityCardId(card.id))) return;

          const matchEn = card.en.toLowerCase().includes(q);
          const matchAr = card.ar.toLowerCase().includes(q);
          const matchNhqra = card.nhqra.toLowerCase().includes(q);
          const matchRef = card.academicRef?.toLowerCase().includes(q);
          const matchContext = card.context?.toLowerCase().includes(q);

          if (matchEn || matchAr || matchNhqra || matchRef || matchContext) {
            results.push({
              card,
              lesson,
              level,
              cardIndex: idx,
            });
          }
        });
      });
    });

    return results;
  }, [query, levels]);

  const speak = (text: string) => {
    audioMicGuard.speakWithBrowserTTS(text, { lang: 'en-US', rate: 0.85 });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0d0d0d] border border-[#1f1f1f] rounded-2xl p-6 shadow-2xl text-[#e0e0e0] max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#1f1f1f]">
          <div className="flex items-center gap-2 text-[#c5a059] font-serif font-bold text-base">
            <Search className="w-5 h-5 text-[#c5a059]" />
            <span>البحث السريع في جميع الدروس والجمل</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#141414] hover:bg-[#1a1a1a] text-[#888] hover:text-white border border-[#222] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search input */}
        <div className="my-4 relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث بالإنجليزية أو العربية أو النطق الصوتي (مثال: apple, research, تفاحة)..."
            className="w-full px-4 py-3 pl-10 rounded-xl bg-[#080808] border border-[#262626] focus:border-[#c5a059] text-xs md:text-sm text-[#e0e0e0] placeholder-[#666] focus:outline-none transition-colors"
            autoFocus
          />
          <Search className="w-4 h-4 text-[#666] absolute left-3.5 top-3.5" />
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
          {query.trim() === '' ? (
            <div className="text-center py-12 text-[#666] text-xs font-serif">
              اكتب كلمة أو مصطلحاً للبحث الفوري عبر المئات من الجمل والكلمات الأكاديمية
            </div>
          ) : searchResults.length === 0 ? (
            <div className="text-center py-12 text-[#666] text-xs font-serif">
              لم نعثر على نتائج مطابقة لـ "{query}". جرب كلمة أخرى.
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-[11px] text-[#888] pb-1">
                تم العثور على <span className="text-[#c5a059] font-serif font-bold">{searchResults.length}</span> نتيجة:
              </div>

              {searchResults.map(({ card, lesson, level, cardIndex }) => (
                <div
                  key={card.id}
                  className="p-3.5 rounded-xl bg-[#080808] border border-[#1f1f1f] hover:border-[#333] transition-all flex items-start justify-between gap-3"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-serif font-bold px-2 py-0.5 rounded bg-[#161616] text-[#888] border border-[#222]">
                        {level.arabicName}
                      </span>
                      <span className="text-[10px] text-[#c5a059] font-medium">{lesson.name}</span>
                      {card.academicRef && (
                        <span className="inline-flex items-center gap-0.5 text-[9px] text-[#c5a059] bg-[#141414] px-1.5 py-0.5 rounded border border-[#262626] font-mono">
                          <GraduationCap className="w-2.5 h-2.5 text-[#c5a059]" />
                          <span>مرجع جامعي</span>
                        </span>
                      )}
                    </div>

                    <div className="text-sm font-serif font-bold text-white">{card.en}</div>
                    <div className="text-xs text-[#c5a059] font-medium mt-0.5 font-serif">النطق: {card.nhqra}</div>
                    <div className="text-xs text-[#aaa] mt-1">{card.ar}</div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 pt-1">
                    <button
                      onClick={() => speak(card.en)}
                      className="p-2 rounded-lg bg-[#141414] hover:bg-[#1a1a1a] text-[#aaa] hover:text-[#c5a059] border border-[#222] transition-colors cursor-pointer"
                      title="استماع للنطق"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        onClose();
                        onOpenLessonWithCard(level, lesson, cardIndex);
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#c5a059] hover:bg-[#d4af37] text-black text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
                      title="فتح الدرس"
                    >
                      <span>فتح</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
