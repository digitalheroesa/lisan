import React from 'react';
import { Level, LevelId, StoredData, StudentProfile } from '../types';
import { getTheme } from '../utils/themeStyles';
import {
  ChevronLeft,
  BarChart3,
  SlidersHorizontal
} from 'lucide-react';

interface LevelSelectorProps {
  levels: Level[];
  data: StoredData;
  onSelectLevel: (levelId: LevelId) => void;
  onOpenAcademicGuide: () => void;
  activeProfile?: StudentProfile | null;
  onChangeLevel?: () => void;
  onOpenProgressDashboard?: () => void;
}

export const LevelSelector: React.FC<LevelSelectorProps> = ({
  levels,
  onSelectLevel,
  activeProfile,
  onChangeLevel,
  onOpenProgressDashboard
}) => {

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 space-y-5 text-right">
      {/* Personalized Welcome Banner for Returning/Active Student (Section 23) */}
      {activeProfile && (
        <div
          className="p-5 rounded-3xl bg-[#0d0d0d] border border-[#c5a059]/30 shadow-2xl relative overflow-hidden transition-all"
        >
          {/* Subtle glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#c5a059]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#141414] border border-[#262626] flex items-center justify-center text-3xl shadow-inner shrink-0">
                {activeProfile.avatar || '🎓'}
              </div>
              <div>
                <h2 className="text-base md:text-lg font-serif font-bold text-white">
                  أهلاً بك مجدداً يا {activeProfile.name}! 👋
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 md:pt-0">
              {onOpenProgressDashboard && (
                <button
                  onClick={onOpenProgressDashboard}
                  className="px-3.5 py-2.5 rounded-xl bg-[#141414] hover:bg-[#1c1c1c] border border-[#2a2a2a] text-xs text-[#ccc] hover:text-white font-serif transition-all cursor-pointer flex items-center gap-1.5"
                  title="عرض لوحة تقدمي وإحصائياتي"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>لوحة تقدمي</span>
                </button>
              )}

              {onChangeLevel && (
                <button
                  onClick={onChangeLevel}
                  className="px-3.5 py-2.5 rounded-xl bg-[#141414] hover:bg-[#1c1c1c] border border-[#2a2a2a] text-xs text-[#888] hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
                  title="تغيير المرحلة أو السنة الدراسية"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>تغيير المستوى</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Title Section */}
      <div className="flex items-center justify-between pb-3 border-b border-[#1f1f1f]">
        <div>
          <div className="text-[#c5a059] text-[10px] uppercase tracking-widest font-bold mb-1">
            المسارات التعليمية الأربعة المستقلة
          </div>
          <h2 className="text-xl font-serif font-bold text-white flex items-center gap-2">
            <span>اختر المرحلة التعليمية للبدء</span>
          </h2>
          <p className="text-xs text-[#888] mt-0.5">
            أربعة مستويات مستقلة تماماً: الابتدائي، المتوسط، الثانوي، والجامعي — لكل مستوى منهاجه وهويته البصرية المستقلة
          </p>
        </div>
      </div>

      {/* The 4 Independent Level Cards */}
      <div className="grid grid-cols-1 gap-4">
        {levels.map((level, index) => {
          const arabicNumeral =
            index === 0 ? '٠١' : index === 1 ? '٠٢' : index === 2 ? '٠٣' : '٠٤';

          const levelTheme = getTheme(level.id as any);

          return (
            <div
              key={level.id}
              onClick={() => onSelectLevel(level.id)}
              className={`group relative overflow-hidden rounded-2xl p-5 md:p-6 transition-all duration-300 cursor-pointer border ${levelTheme.cardBg} ${levelTheme.cardBorder} ${levelTheme.cardHoverBorder} hover:-translate-y-0.5 shadow-lg`}
            >
              {/* Level Accent Bar */}
              <div
                className="absolute top-0 right-0 w-1.5 h-full transition-all duration-300"
                style={{ backgroundColor: levelTheme.accentColor }}
              />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pl-1">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center justify-center shrink-0">
                    <span className="font-serif text-sm font-bold text-[#c5a059] mb-1">
                      {arabicNumeral}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#222] flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform">
                      {level.icon}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg md:text-xl font-serif font-bold text-white group-hover:text-[#c5a059] transition-colors">
                      {level.name}
                    </h3>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${levelTheme.badgeStyle}`}>
                      {level.arabicName}
                    </span>
                  </div>
                </div>

                {/* Entry CTA */}
                <div className="flex items-center justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#1f1f1f]">
                  <div className="flex items-center gap-1 text-xs font-serif font-bold text-[#c5a059] group-hover:text-white transition-colors">
                    <span>دخول المسار</span>
                    <ChevronLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
