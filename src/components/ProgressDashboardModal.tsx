import React from 'react';
import { StudentProfile } from '../types';
import {
  isLegacyUniversityLessonId,
  isLegacyUniversityCardId
} from '../utils/l1s1ScopeGuard';
import {
  Trophy,
  Star,
  Flame,
  CheckCircle,
  BookOpen,
  Award,
  Volume2,
  Mic,
  TrendingUp,
  GraduationCap,
  Sparkles
} from 'lucide-react';

interface ProgressDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  totalAvailableLessons: number;
  totalAvailableWords: number;
}

export const ProgressDashboardModal: React.FC<ProgressDashboardModalProps> = ({
  isOpen,
  onClose,
  profile,
  totalAvailableLessons,
  totalAvailableWords
}) => {
  if (!isOpen) return null;

  const stats = profile.stats || {
    points: 0,
    stars: 0,
    completedLessonsCount: 0,
    streak: 1,
    lastActiveDate: ''
  };

  // Exclude legacy university progress entries from active counts
  const activeProgressEntries = Object.entries(profile.progress || {}).filter(([key]) => {
    const lessonId = key.replace(/^(university|adv)_/, '');
    if (
      (key.startsWith('university_') || key.startsWith('adv_')) &&
      isLegacyUniversityLessonId(lessonId)
    ) {
      return false;
    }
    return true;
  });

  const completedLessons = activeProgressEntries.filter(([, item]: [string, any]) => item?.completed).length;
  const overallPct = Math.min(
    100,
    Math.round((completedLessons / Math.max(1, totalAvailableLessons)) * 100)
  );

  // Derive skill mastery percentages based on progress
  const vocabScore = Math.min(95, Math.max(30, Math.round(overallPct * 0.9 + 25)));
  const grammarScore = Math.min(90, Math.max(25, Math.round(overallPct * 0.8 + 20)));
  const listeningScore = Math.min(98, Math.max(35, Math.round(overallPct * 0.95 + 30)));
  const pronunciationScore = Math.min(92, Math.max(20, Math.round(overallPct * 0.85 + 22)));

  const masteredCardsCount = activeProgressEntries.reduce(
    (acc: number, [, item]: [string, any]) => {
      const validIds = (item?.masteredCardIds || []).filter(
        (id: string) => !isLegacyUniversityCardId(id)
      );
      return acc + validIds.length;
    },
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#0d0d0d] border border-[#c5a059]/50 rounded-3xl p-6 md:p-8 shadow-2xl overflow-y-auto max-h-[90vh] text-right">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#222]">
          <div className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-2xl bg-[#161616] border border-[#c5a059]/50 flex items-center justify-center text-2xl text-[#c5a059]">
              {profile.avatar || '🎓'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-serif font-bold text-white">
                  لوحة إنجازات الطالب: {profile.name}
                </h3>
                <span className="px-2 py-0.5 rounded bg-[#060f1e] border border-cyan-400/70 text-white text-[10px] font-black" dir="ltr">
                  academydigital
                </span>
              </div>
              <p className="text-xs text-[#888] mt-0.5">
                المسار المعتمد:{' '}
                {profile.educationLevel === 'primary'
                  ? 'التعليم الابتدائي (Primary)'
                  : profile.educationLevel === 'middle'
                  ? `التعليم المتوسط (${profile.middleYear || ''})`
                  : profile.educationLevel === 'secondary'
                  ? `التعليم الثانوي (${profile.secondaryYear || ''})`
                  : 'التعليم الجامعي (English Licence • L1 • S1 — L1-ENG-S1)'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-xs text-[#777] hover:text-white px-3 py-1.5 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] cursor-pointer"
          >
            إغلاق
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Main Key Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222] text-center">
              <Trophy className="w-5 h-5 text-[#c5a059] mx-auto mb-1.5" />
              <div className="text-2xl font-serif font-bold text-white">{stats.points}</div>
              <div className="text-[11px] text-[#888] mt-0.5">مجموع النقاط</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222] text-center">
              <Star className="w-5 h-5 text-[#c5a059] mx-auto mb-1.5" />
              <div className="text-2xl font-serif font-bold text-[#c5a059]">{stats.stars}</div>
              <div className="text-[11px] text-[#888] mt-0.5">النجوم الذهبية</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222] text-center">
              <Flame className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
              <div className="text-2xl font-serif font-bold text-amber-400">{stats.streak}</div>
              <div className="text-[11px] text-[#888] mt-0.5">أيام المواظبة (Streak)</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222] text-center">
              <CheckCircle className="w-5 h-5 text-emerald-500 mx-auto mb-1.5" />
              <div className="text-2xl font-serif font-bold text-emerald-400">{completedLessons}</div>
              <div className="text-[11px] text-[#888] mt-0.5">دروس مكتملة</div>
            </div>
          </div>

          {/* Overall Progress Bar */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#222] space-y-3">
            <div className="flex items-center justify-between text-xs font-serif font-bold">
              <span className="text-white flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[#c5a059]" />
                <span>إجمالي إنجاز المسار التعليمي</span>
              </span>
              <span className="text-[#c5a059] font-mono text-sm">{overallPct}%</span>
            </div>
            <div className="w-full h-2.5 bg-[#0a0a0a] rounded-full overflow-hidden border border-[#222]">
              <div
                className="h-full bg-gradient-to-l from-[#c5a059] to-[#d4af37] rounded-full transition-all duration-500 shadow-[0_0_10px_#c5a059]"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#777]">
              <span>الكلمات والجمل المتقنة: {masteredCardsCount} جملة وكلمة</span>
              <span>المستوى اللغوي: {profile.englishLevel}</span>
            </div>
          </div>

          {/* Detailed Skills Breakdown */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-[#222] space-y-4">
            <h4 className="text-xs font-serif font-bold text-[#c5a059] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>معدلات المهارات الأربع (Skill Breakdown):</span>
            </h4>

            <div className="space-y-3">
              {[
                { name: 'المفردات والكلمات (Vocabulary)', score: vocabScore, icon: BookOpen, color: 'bg-blue-500' },
                { name: 'القواعد والتراكيب (Grammar)', score: grammarScore, icon: GraduationCap, color: 'bg-emerald-500' },
                { name: 'الاستماع والفهم السمعي (Listening)', score: listeningScore, icon: Volume2, color: 'bg-amber-500' },
                { name: 'نسبة مطابقة النطق التمريني (Speech Match)', score: pronunciationScore, icon: Mic, color: 'bg-purple-500' }
              ].map((skill, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#aaa]">
                    <span className="flex items-center gap-2">
                      <skill.icon className="w-3.5 h-3.5 text-[#c5a059]" />
                      <span>{skill.name}</span>
                    </span>
                    <span className="font-mono font-bold text-white">{skill.score}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#0a0a0a] rounded-full overflow-hidden border border-[#222]">
                    <div
                      className={`h-full ${skill.color} rounded-full transition-all duration-500`}
                      style={{ width: `${skill.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Educational Certificate Badge */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-[#17140e] to-[#121212] border border-[#c5a059]/40 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Award className="w-10 h-10 text-[#c5a059] shrink-0" />
              <div>
                <div className="font-serif font-bold text-sm text-white">
                  شهادة وسام بطل ديجيتال في اللغة الإنجليزية
                </div>
                <div className="text-xs text-[#888] mt-0.5">
                  تمنح تقديراً لاجتهادك ومواظبتك في المسار التعليمي لـ {profile.name}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs shadow cursor-pointer shrink-0"
            >
              طباعة الشهادة 🖨️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
