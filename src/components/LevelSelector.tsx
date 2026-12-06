import React from 'react';
import { Level, LevelId, StoredData, StudentProfile } from '../types';
import { getTheme } from '../utils/themeStyles';
import {
  ChevronLeft,
  GraduationCap,
  CheckCircle,
  Sparkles,
  ArrowLeft,
  BarChart3,
  SlidersHorizontal,
  Play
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
  data,
  onSelectLevel,
  onOpenAcademicGuide,
  activeProfile,
  onChangeLevel,
  onOpenProgressDashboard
}) => {
  // The current active scope covers the official Algerian English Licence (L1, L2, L3 — S1 through S6)
  const recommendedLevelId: LevelId = 'university';
  const recommendedNameAr = 'المستوى الجامعي (English Licence • L1 / L2 / L3 — السداسيات 1 إلى 6 كاملة)';

  // Calculate percentage of university level completed
  const targetLevel = levels.find((l) => l.id === 'university') || levels[0];
  const targetLessons = targetLevel ? targetLevel.lessons : [];
  let userCompletedInTarget = 0;
  targetLessons.forEach((l) => {
    const key = `university_${l.id}`;
    if (data.progress[key]?.completed) userCompletedInTarget++;
  });
  const pathPct = Math.round((userCompletedInTarget / Math.max(targetLessons.length, 1)) * 100);

  const activeTheme = getTheme('university');
  const [lockedNotice, setLockedNotice] = React.useState<string | null>(null);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 space-y-5 text-right">
      {/* Personalized Welcome Banner for Returning/Active Student (Section 23) */}
      {activeProfile && (
        <div
          className={`p-5 rounded-3xl ${activeTheme.cardBg} border ${activeTheme.cardBorder} shadow-2xl relative overflow-hidden transition-all`}
        >
          {/* Subtle glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#141414] border border-[#262626] flex items-center justify-center text-3xl shadow-inner shrink-0">
                {activeProfile.avatar || '🎓'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base md:text-lg font-serif font-bold text-white">
                    أهلاً بك مجدداً يا {activeProfile.name}! 👋
                  </h2>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${activeTheme.badgeStyle}`}>
                    {activeTheme.badgeLabel}
                  </span>
                </div>

                <p className="text-xs text-[#aaa] mt-1">
                  لقد أنجزت{' '}
                  <span className="text-[#c5a059] font-bold">{pathPct}%</span> من مسارك التعليمي المخصص{' '}
                  ({userCompletedInTarget} من {targetLessons.length} درس متقن).
                </p>
                <div className="text-[11px] text-[#777] mt-0.5 font-medium">
                  المسار النشط: <span className="text-white font-serif">{recommendedNameAr}</span>
                </div>
              </div>
            </div>

            {/* Three Primary Actions: [ Continue Learning ] [ Progress Dashboard ] [ Change Level ] */}
            <div className="flex flex-wrap items-center gap-2 pt-2 md:pt-0">
              <button
                onClick={() => onSelectLevel(recommendedLevelId)}
                className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl ${activeTheme.buttonPrimary} text-xs font-serif font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md`}
              >
                <span>متابعة التعلم 🚀</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              {onOpenProgressDashboard && (
                <button
                  onClick={onOpenProgressDashboard}
                  className="px-3 py-2.5 rounded-xl bg-[#141414] hover:bg-[#1c1c1c] border border-[#2a2a2a] text-xs text-[#ccc] hover:text-white font-serif transition-all cursor-pointer flex items-center gap-1"
                  title="عرض لوحة تقدمي وإحصائياتي"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-[#c5a059]" />
                  <span>لوحة تقدمي</span>
                </button>
              )}

              {onChangeLevel && (
                <button
                  onClick={onChangeLevel}
                  className="px-3 py-2.5 rounded-xl bg-[#141414] hover:bg-[#1c1c1c] border border-[#2a2a2a] text-xs text-[#888] hover:text-white transition-all cursor-pointer flex items-center gap-1"
                  title="تغيير المرحلة أو السنة الدراسية"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>تغيير المستوى</span>
                </button>
              )}
            </div>
          </div>

          {/* Mini progress track */}
          <div className="w-full bg-[#121212] h-1.5 rounded-full mt-4 overflow-hidden border border-[#222]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#c5a059] to-emerald-400 transition-all duration-700"
              style={{ width: `${pathPct}%` }}
            />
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
          const totalLessons = level.lessons.length;
          const totalCards = level.lessons.reduce((acc, l) => acc + l.items.length, 0);

          let completedCount = 0;
          level.lessons.forEach((lesson) => {
            const key = `${level.id}_${lesson.id}`;
            const prog = data.progress[key];
            if (prog?.completed) completedCount++;
          });

          const pct = Math.round((completedCount / (totalLessons || 1)) * 100);
          const isAdvanced = level.id === 'university';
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
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center justify-center shrink-0">
                    <span className="font-serif text-sm font-bold text-[#c5a059] mb-1">
                      {arabicNumeral}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#222] flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform">
                      {level.icon}
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg md:text-xl font-serif font-bold text-white group-hover:text-[#c5a059] transition-colors">
                        {level.name}
                      </h3>

                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg ${levelTheme.badgeStyle}`}>
                        {level.arabicName}
                      </span>

                      {isAdvanced && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#161616] border border-[#c5a059]/40 text-[10px] font-medium text-[#c5a059]">
                          <GraduationCap className="w-3 h-3 text-[#c5a059]" />
                          <span>English Licence • L1 • S1 (L1-ENG-S1)</span>
                        </span>
                      )}

                      {pct === 100 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-[10px] font-bold text-emerald-400">
                          <CheckCircle className="w-3 h-3" />
                          <span>مكتمل 100%</span>
                        </span>
                      )}
                    </div>

                    <p className="text-xs md:text-sm text-[#888] leading-relaxed max-w-2xl">
                      {level.desc}
                    </p>

                    {level.academicReference && (
                      <div className="mt-2 text-[11px] text-[#c5a059] font-medium flex items-center gap-1.5 bg-[#080808] px-2.5 py-1 rounded-lg border border-[#1f1f1f] w-fit font-mono">
                        <span>🏛️ {level.academicReference}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Progress bar and Entry CTA */}
                <div className="flex md:flex-col items-center md:items-start justify-between md:justify-center gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#1f1f1f]">
                  <div className="text-left">
                    <div className="text-xs text-[#888] font-medium">
                      {completedCount} من {totalLessons} درس مكتمل ({totalCards} كلمة وجملة)
                    </div>
                    <div className="w-32 md:w-36 h-1.5 bg-[#1a1a1a] rounded-full mt-1.5 overflow-hidden border border-[#222]">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: levelTheme.accentColor
                        }}
                      />
                    </div>
                  </div>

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

      {/* University Accreditation & MESRS Reference Banner */}
      <div className="mt-6 p-5 rounded-2xl bg-[#0d0d0d] border border-[#1f1f1f] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#141414] border border-[#262626] flex items-center justify-center text-[#c5a059] shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-serif font-bold text-white">
              هل أنت طالب أو أستاذ في المركز الجامعي شريف بوشوشة — أفلو أو الجامعات الجزائرية؟
            </div>
            <div className="text-[11px] text-[#888] mt-0.5">
              تصفح التوثيق الشامل لمقررات قسم اللغة الإنجليزية والمعاهد الخمسة، مصادر MESRS، ومناقشات مذكرات التخرج LMD
            </div>
          </div>
        </div>

        <button
          onClick={onOpenAcademicGuide}
          className="px-4 py-2 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black text-xs font-serif font-bold transition-all shrink-0 cursor-pointer shadow-sm"
        >
          عرض الدليل الأكاديمي
        </button>
      </div>
    </div>
  );
};
