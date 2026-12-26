import React from 'react';
import {
  Sparkles,
  Trophy,
  Star,
  BookOpen,
  Flame,
  Search,
  GraduationCap,
  Heart,
  RotateCcw,
  User,
  Layers,
  BarChart3,
  Languages,
  ChevronDown,
  Mic
} from 'lucide-react';
import { UserStats, StudentProfile, LanguageMode } from '../types';

interface HeaderProps {
  stats: UserStats;
  onOpenAcademicGuide: () => void;
  onOpenFavorites: () => void;
  onOpenSearch: () => void;
  onOpenStreak: () => void;
  onReset: () => void;
  favoritesCount: number;
  activeProfile?: StudentProfile | null;
  onOpenProfileManager?: () => void;
  onChangeLevel?: () => void;
  onOpenProgressDashboard?: () => void;
  onOpenRhetoric?: () => void;
  languageMode?: LanguageMode;
  onToggleLanguage?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  stats,
  onOpenAcademicGuide,
  onOpenFavorites,
  onOpenSearch,
  onOpenStreak,
  onReset,
  favoritesCount,
  activeProfile,
  onOpenProfileManager,
  onChangeLevel,
  onOpenProgressDashboard,
  onOpenRhetoric,
  languageMode = 'ar',
  onToggleLanguage
}) => {
  const isArabic = languageMode === 'ar';

  const formatProfilePath = (p: StudentProfile) => {
    if (p.educationLevel === 'primary') return 'ابتدائي (Primary)';
    if (p.educationLevel === 'middle') return `متوسط (${p.middleYear || '1AM'})`;
    if (p.educationLevel === 'secondary') {
      const streamName =
        p.secondaryStream === 'exp_sciences'
          ? 'علوم تجريبية'
          : p.secondaryStream === 'math'
          ? 'رياضيات'
          : p.secondaryStream === 'tech_math'
          ? 'تقني رياضي'
          : p.secondaryStream === 'arts_philosophy'
          ? 'آداب وفلسفة'
          : p.secondaryStream === 'foreign_languages'
          ? 'لغات أجنبية'
          : '';
      return `ثانوي (${p.secondaryYear || '1AS'}${streamName ? ` • ${streamName}` : ''})`;
    }
    if (p.educationLevel === 'university') {
      return `جامعي (${p.universityYear || 'L1'})`;
    }
    return '';
  };

  return (
    <header className="relative z-10 w-full max-w-5xl mx-auto px-4 pt-6 pb-4">
      {/* Top Banner & Academy Brand */}
      <div className="flex flex-col items-center text-center">
        <div dir="ltr" className="inline-flex items-center justify-center gap-3 mb-4">
          <img
            src={`${import.meta.env.BASE_URL}assets/academydigital-logo.png`}
            alt="academydigital logo"
            className="w-14 h-14 md:w-16 md:h-16 object-contain drop-shadow-[0_0_14px_rgba(34,211,238,0.5)] shrink-0"
          />
          <div className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-[#060f1e] border-2 border-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.75),0_0_6px_rgba(56,189,248,0.9),inset_0_0_10px_rgba(34,211,238,0.2)]">
            <span className="text-xl md:text-2xl font-black tracking-wide text-white drop-shadow-[0_0_10px_rgba(56,189,248,0.6)]">
              academydigital
            </span>
          </div>
        </div>

        <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white drop-shadow-sm">
          لِـسَـان — LISAN
        </h1>

        {/* Motivational Wisdom Quote */}
        <div className="mt-2.5 max-w-xl text-center">
          <p className="text-xs md:text-sm font-serif font-semibold text-white/90 leading-relaxed">
            "A journey of a thousand miles begins with a single step, and mastering a language begins with a single word."
          </p>
          <p className="text-[11px] text-[#c5a059] font-serif mt-0.5">
            "رحلة الألف ميل تبدأ بخطوة، وإتقان لغة يبدأ بكلمة."
          </p>
        </div>

        <p className="text-xs text-[#777] mt-1.5 max-w-xl leading-relaxed">
          {isArabic
            ? 'متخصصة حصرياً في تعليم وتدريب اللغة الإنجليزية وفق منهجية تفاعلية بمرجعية المناهج الوطنية'
            : 'Exclusively specialized in English language training with interactive AI audio methodology'}
        </p>
      </div>

      {/* Active Student Profile Card Strip */}
      {activeProfile && (
        <div className="mt-5 p-3.5 rounded-2xl bg-[#0f0f0f] border border-[#c5a059]/40 flex flex-wrap items-center justify-between gap-3 shadow-md">
          {/* Student Info */}
          <div className="flex items-center gap-3">
            <span className="text-2xl p-1.5 rounded-xl bg-[#161616] border border-[#262626]">
              {activeProfile.avatar || '🎓'}
            </span>
            <div className="text-right">
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-sm text-white">{activeProfile.name}</span>
                <span className="px-2 py-0.5 rounded bg-[#c5a059]/20 text-[#c5a059] text-[10px] font-bold">
                  {formatProfilePath(activeProfile)}
                </span>
              </div>
              <div className="text-[11px] text-[#888]">
                مستوى الإنجليزية: <span className="text-[#c5a059]">{activeProfile.englishLevel}</span>
              </div>
            </div>
          </div>

          {/* Quick Profile Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {onOpenProgressDashboard && (
              <button
                onClick={onOpenProgressDashboard}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-[#c5a059] text-xs font-serif font-bold text-[#c5a059] hover:text-white transition-all cursor-pointer"
              >
                <BarChart3 className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>لوحة تقدمي 📊</span>
              </button>
            )}

            {onChangeLevel && (
              <button
                onClick={onChangeLevel}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-[#c5a059] text-xs font-serif font-bold text-white hover:text-[#c5a059] transition-all cursor-pointer"
                title="تغيير المستوى أو السنة أو الشعبة الدراسية"
              >
                <Layers className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>تغيير المستوى الدراسي</span>
              </button>
            )}

            {onOpenProfileManager && (
              <button
                onClick={onOpenProfileManager}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-[#333] text-xs text-[#aaa] hover:text-white transition-all cursor-pointer"
                title="إدارة وتبديل حسابات الطلاب"
              >
                <User className="w-3.5 h-3.5" />
                <span>تبديل الطالب</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Control Actions & Navigation Badges */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
        {onOpenRhetoric && (
          <button
            onClick={onOpenRhetoric}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-[#211707] via-[#1a1205] to-[#120e05] border border-[#c5a059] text-[#c5a059] hover:text-white hover:bg-[#c5a059]/20 text-xs font-serif font-bold transition-all shadow-md transform hover:-translate-y-0.5 cursor-pointer ring-1 ring-[#c5a059]/30"
            title="قسم فن الخطابة والإقناع — ركّب جملتك، الأحرف، الأكثر استعمالاً، وجمل التخصص"
          >
            <Mic className="w-4 h-4 text-[#c5a059]" />
            <span>فن الخطابة والإقناع 🎙️</span>
          </button>
        )}

        {onToggleLanguage && (
          <button
            onClick={onToggleLanguage}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-[#c5a059] text-[#c5a059] text-xs font-serif font-bold transition-all cursor-pointer"
            title="تبديل لغة الواجهة"
          >
            <Languages className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>{isArabic ? 'English' : 'عربي'}</span>
          </button>
        )}

        <button
          onClick={onOpenAcademicGuide}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-[#c5a059] text-[#c5a059] hover:text-white text-xs font-serif font-bold transition-all shadow-sm transform hover:-translate-y-0.5 cursor-pointer"
        >
          <GraduationCap className="w-4 h-4 text-[#c5a059]" />
          <span>المرجعية الأكاديمية والجامعية</span>
        </button>

        <button
          onClick={onOpenSearch}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0d0d0d] border border-[#1f1f1f] hover:border-[#333] text-[#aaa] hover:text-white text-xs font-medium transition-all cursor-pointer"
        >
          <Search className="w-3.5 h-3.5 text-[#888]" />
          <span>البحث السريع في الدروس والجمل</span>
        </button>

        <button
          onClick={onOpenFavorites}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0d0d0d] border border-[#1f1f1f] hover:border-[#c5a059]/40 text-[#c5a059] hover:text-[#d4af37] text-xs font-medium transition-all cursor-pointer"
        >
          <Heart className="w-3.5 h-3.5 text-[#c5a059] fill-[#c5a059]/20" />
          <span>المفضلة ({favoritesCount})</span>
        </button>

        <button
          onClick={onReset}
          className="flex items-center gap-1 px-3 py-2 rounded-lg bg-[#0d0d0d] border border-[#1f1f1f] text-[#555] hover:text-rose-400 hover:border-rose-500/30 text-xs transition-colors cursor-pointer"
          title="إعادة تعيين التقدم"
        >
          <RotateCcw className="w-3 h-3" />
          <span>تصفير</span>
        </button>
      </div>

      {/* Gamification Live Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mt-6">
        <div className="flex items-center justify-center gap-3 p-3 rounded-xl bg-[#0d0d0d] border border-[#1f1f1f] shadow-sm">
          <div className="w-9 h-9 rounded-lg bg-[#141414] border border-[#222] flex items-center justify-center text-[#c5a059]">
            <Trophy className="w-4 h-4" />
          </div>
          <div className="text-right">
            <div className="text-base font-serif font-bold text-[#c5a059] leading-tight">{stats.points}</div>
            <div className="text-[10px] text-[#666] uppercase tracking-wider">النقاط المكتسبة</div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 p-3 rounded-xl bg-[#0d0d0d] border border-[#1f1f1f] shadow-sm">
          <div className="w-9 h-9 rounded-lg bg-[#141414] border border-[#222] flex items-center justify-center text-[#c5a059]">
            <Star className="w-4 h-4 fill-[#c5a059]/30" />
          </div>
          <div className="text-right">
            <div className="text-base font-serif font-bold text-white leading-tight">{stats.stars}</div>
            <div className="text-[10px] text-[#666] uppercase tracking-wider">النجوم الذهبية</div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 p-3 rounded-xl bg-[#0d0d0d] border border-[#1f1f1f] shadow-sm">
          <div className="w-9 h-9 rounded-lg bg-[#141414] border border-[#222] flex items-center justify-center text-[#c5a059]">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="text-right">
            <div className="text-base font-serif font-bold text-[#c5a059] leading-tight">{stats.completedLessonsCount}</div>
            <div className="text-[10px] text-[#666] uppercase tracking-wider">الدروس المتقنة</div>
          </div>
        </div>

        <button
          id="header-streak-card"
          onClick={onOpenStreak}
          className="group relative flex items-center justify-center gap-3 p-3 rounded-xl bg-gradient-to-b from-[#140a02] to-[#0a0502] border border-[#ff8c00]/50 hover:border-[#ff8c00] shadow-[0_0_15px_rgba(255,140,0,0.15)] hover:shadow-[0_0_20px_rgba(255,140,0,0.3)] transition-all cursor-pointer transform hover:-translate-y-0.5 text-right"
          title="اضغط لعرض تفاصيل السلسلة والمكافآت 🔥"
        >
          <div className="relative w-9 h-9 rounded-lg bg-orange-950/60 border border-orange-500/50 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform">
            <Flame className="w-5 h-5 text-orange-400 fill-orange-500/40 animate-pulse" />
          </div>
          <div className="text-right">
            <div className="text-base font-serif font-bold text-orange-300 leading-tight flex items-center gap-1">
              <span>{stats.streak}</span>
              <span className="text-[10px] text-orange-400 font-sans font-normal">يوم 🔥</span>
            </div>
            <div className="text-[10px] text-neutral-400 uppercase tracking-wider group-hover:text-orange-300 transition-colors">
              حماس التتابع (عرض)
            </div>
          </div>
        </button>
      </div>
    </header>
  );
};
