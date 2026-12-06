import React from 'react';
import { X, Heart, Volume2, Trash2, ArrowLeft } from 'lucide-react';
import { Level, CardItem, Lesson } from '../types';
import {
  isValidL1S1Scope,
  isLegacyUniversityLessonId,
  isLegacyUniversityCardId
} from '../utils/l1s1ScopeGuard';
import { audioMicGuard } from '../utils/audioMicGuard';

interface FavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: string[];
  levels: Level[];
  onRemoveFavorite: (cardId: string) => void;
  onOpenLessonWithCard: (level: Level, lesson: Lesson, cardIndex: number) => void;
}

export const FavoritesModal: React.FC<FavoritesModalProps> = ({
  isOpen,
  onClose,
  favorites,
  levels,
  onRemoveFavorite,
  onOpenLessonWithCard,
}) => {
  if (!isOpen) return null;

  // Lookup favorite cards
  const favCards: {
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

        if (favorites.includes(card.id)) {
          favCards.push({ card, lesson, level, cardIndex: idx });
        }
      });
    });
  });

  const speak = (text: string) => {
    audioMicGuard.speakWithBrowserTTS(text, { lang: 'en-US', rate: 0.85 });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0d0d0d] border border-[#1f1f1f] rounded-2xl p-6 shadow-2xl text-[#e0e0e0] max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#1f1f1f]">
          <div className="flex items-center gap-2 text-[#c5a059] font-serif font-bold text-base">
            <Heart className="w-5 h-5 fill-[#c5a059]/20 text-[#c5a059]" />
            <span>البطاقات والجمل المفضلة ({favCards.length})</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#141414] hover:bg-[#1a1a1a] text-[#888] hover:text-white border border-[#222] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto space-y-2.5 my-4 pr-1">
          {favCards.length === 0 ? (
            <div className="text-center py-16 text-[#666] text-xs font-serif leading-relaxed">
              لم تقم بإضافة أي بطاقة إلى المفضلة بعد. اضغط على رمز النجمة ⭐ في أي بطاقة لحفظها هنا لمراجعتها في أي وقت!
            </div>
          ) : (
            favCards.map(({ card, lesson, level, cardIndex }) => (
              <div
                key={card.id}
                className="p-3.5 rounded-xl bg-[#080808] border border-[#1f1f1f] hover:border-[#333] transition-all flex items-start justify-between gap-3"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-serif font-bold px-2 py-0.5 rounded bg-[#161616] text-[#c5a059] border border-[#222]">
                      {level.arabicName}
                    </span>
                    <span className="text-[10px] text-[#888] font-medium">{lesson.name}</span>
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

                  <button
                    onClick={() => onRemoveFavorite(card.id)}
                    className="p-2 rounded-lg bg-[#141414] hover:bg-rose-950/40 text-[#666] hover:text-rose-400 border border-[#222] hover:border-rose-900/50 transition-colors cursor-pointer"
                    title="إزالة من المفضلة"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
