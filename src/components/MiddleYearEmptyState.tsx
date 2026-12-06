import React, { useState } from 'react';
import { MiddleSchoolYear, Lesson } from '../types';
import { intermediateLessons } from '../data/intermediateData';
import {
  ChevronRight,
  Clock,
  Sparkles,
  BookOpen,
  ArrowLeft,
  ChevronLeft,
  GraduationCap
} from 'lucide-react';

interface MiddleYearEmptyStateProps {
  year: MiddleSchoolYear;
  onBack: () => void;
  onSelectLesson?: (lesson: Lesson) => void;
}

export const MiddleYearEmptyState: React.FC<MiddleYearEmptyStateProps> = ({
  year,
  onBack,
  onSelectLesson
}) => {
  const is3AM = year === '3AM';
  const yearTitle = is3AM
    ? 'السنة الثالثة من التعليم المتوسط (3AM)'
    : 'السنة الرابعة من التعليم المتوسط (4AM — BEM)';
  const yearIcon = is3AM ? '📙' : '📜';

  const [showBEMLessons, setShowBEMLessons] = useState(false);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 space-y-6 text-right">
      {/* Top Breadcrumb navigation */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0d0d0d] hover:bg-[#141414] text-[#888] hover:text-white border border-[#1f1f1f] text-xs font-serif font-semibold transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 text-[#c5a059]" />
          <span>العودة لقائمة سنوات المتوسط</span>
        </button>

        <span className="text-xs text-[#666] font-mono">
          الطور المتوسط • {year}
        </span>
      </div>

      {/* Main Friendly Empty Card */}
      <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-b from-[#11161d] to-[#0a0d12] border border-[#222] shadow-2xl text-center flex flex-col items-center justify-center space-y-5">
        <div className="w-20 h-20 rounded-3xl bg-[#161f2c] border border-sky-500/30 flex items-center justify-center text-4xl shadow-inner animate-pulse">
          {yearIcon}
        </div>

        <div className="space-y-2 max-w-lg">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-serif font-bold text-amber-400">
            <Clock className="w-3.5 h-3.5" />
            <span>المنهاج الوزاري</span>
          </div>

          <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
            {yearTitle}
          </h2>

          <div className="text-lg md:text-xl font-serif font-bold text-sky-400 pt-1">
            الدروس قيد الإعداد — قريبًا
          </div>

          <p className="text-xs md:text-sm text-[#888] leading-relaxed pt-2">
            يجري حالياً إعداد وإدراج دروس ومشاريع هذا المستوى وفق المنهاج الوزاري المعتمد لوزارة التربية الوطنية. ستكون متوفرة لجميع التلاميذ والأساتذة قريباً في التحديث القادم بإذن الله.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
          <button
            onClick={onBack}
            className="px-5 py-2.5 rounded-xl bg-sky-500 text-black font-serif font-bold text-xs hover:bg-sky-400 transition-all cursor-pointer shadow-lg shadow-sky-500/20"
          >
            العودة لسنوات الطور المتوسط
          </button>

          {!is3AM && (
            <button
              onClick={() => setShowBEMLessons(!showBEMLessons)}
              className="px-4 py-2.5 rounded-xl bg-[#181818] border border-[#333] text-[#aaa] hover:text-white font-serif font-bold text-xs transition-all cursor-pointer"
            >
              {showBEMLessons
                ? 'إخفاء مواقف التواصل العام والتحضير لـ BEM'
                : 'تصفح مواقف التواصل العام والتحضير لـ BEM'}
            </button>
          )}
        </div>
      </div>

      {/* Optional communicative lessons section for 4AM students */}
      {!is3AM && showBEMLessons && (
        <div className="p-6 rounded-2xl bg-[#0e0e0e] border border-[#222] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#c5a059]" />
              <h3 className="font-serif font-bold text-white text-base">
                مواقف التواصل اليومي والتحضير العام لشهادة التعليم المتوسط (BEM)
              </h3>
            </div>
            <span className="text-xs text-[#777] font-mono">
              {intermediateLessons.length} دروس تواصلية
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {intermediateLessons.map((lesson) => (
              <div
                key={lesson.id}
                onClick={() => onSelectLesson?.(lesson)}
                className="p-4 rounded-xl bg-[#141414] border border-[#262626] hover:border-sky-500/50 transition-all cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{lesson.icon}</span>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-white">
                      {lesson.name}
                    </h4>
                    <p className="text-[11px] text-[#777] line-clamp-1">
                      {lesson.description}
                    </p>
                  </div>
                </div>
                <ChevronLeft className="w-4 h-4 text-[#888]" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
