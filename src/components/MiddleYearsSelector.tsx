import React, { useState } from 'react';
import { StoredData, StudentProfile, MiddleSchoolYear } from '../types';
import { middle1AMLessons } from '../data/middle1AMCurriculum';
import { middle2AMLessons } from '../data/middle2AMCurriculum';
import { middle3AMLessons } from '../data/middle3AMCurriculum';
import { middle4AMLessons } from '../data/middle4AMCurriculum';
import { Middle1AMCurriculumModal } from './Middle1AMCurriculumModal';
import { Middle2AMCurriculumModal } from './Middle2AMCurriculumModal';
import { Middle3AMCurriculumModal } from './Middle3AMCurriculumModal';
import { Middle4AMCurriculumModal } from './Middle4AMCurriculumModal';
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  FileText,
  CheckCircle,
  Clock,
  Sparkles,
  Layers,
  GraduationCap
} from 'lucide-react';

interface MiddleYearsSelectorProps {
  data: StoredData;
  activeProfile?: StudentProfile | null;
  onSelectYear: (year: MiddleSchoolYear) => void;
  onBack: () => void;
  onOpenAcademicGuide?: () => void;
}

interface YearCardDef {
  id: MiddleSchoolYear;
  numeral: string;
  name: string;
  badge: string;
  badgeColor: string;
  accentColor: string;
  icon: string;
  academicRef: string;
  desc: string;
  lessonsCount: number;
  totalCards: number;
  completedCount: number;
  isReady: boolean;
}

export const MiddleYearsSelector: React.FC<MiddleYearsSelectorProps> = ({
  data,
  activeProfile,
  onSelectYear,
  onBack,
  onOpenAcademicGuide
}) => {
  const [is1AMModalOpen, setIs1AMModalOpen] = useState(false);
  const [is2AMModalOpen, setIs2AMModalOpen] = useState(false);
  const [is3AMModalOpen, setIs3AMModalOpen] = useState(false);
  const [is4AMModalOpen, setIs4AMModalOpen] = useState(false);

  // Calculate 1AM statistics
  const total1AMLessons = middle1AMLessons.length;
  const total1AMCards = middle1AMLessons.reduce((acc, l) => acc + l.items.length, 0);
  let completed1AM = 0;
  middle1AMLessons.forEach((l) => {
    if (data.progress[`middle_${l.id}`]?.completed) completed1AM++;
  });

  // Calculate 2AM statistics
  const total2AMLessons = middle2AMLessons.length;
  const total2AMCards = middle2AMLessons.reduce((acc, l) => acc + l.items.length, 0);
  let completed2AM = 0;
  middle2AMLessons.forEach((l) => {
    if (data.progress[`middle_${l.id}`]?.completed) completed2AM++;
  });

  // Calculate 3AM statistics
  const total3AMLessons = middle3AMLessons.length;
  const total3AMCards = middle3AMLessons.reduce((acc, l) => acc + l.items.length, 0);
  let completed3AM = 0;
  middle3AMLessons.forEach((l) => {
    if (data.progress[`middle_${l.id}`]?.completed) completed3AM++;
  });

  // Calculate 4AM statistics
  const total4AMLessons = middle4AMLessons.length;
  const total4AMCards = middle4AMLessons.reduce((acc, l) => acc + l.items.length, 0);
  let completed4AM = 0;
  middle4AMLessons.forEach((l) => {
    if (data.progress[`middle_${l.id}`]?.completed) completed4AM++;
  });

  const yearCards: YearCardDef[] = [
    {
      id: '1AM',
      numeral: '٠١',
      name: 'السنة الأولى متوسط (1AM)',
      badge: 'منهاج 1AM المعتمد',
      badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      accentColor: '#0ea5e9',
      icon: '🎒',
      academicRef: 'الكتاب المدرسي My Book of English – AM1 (وزارة التربية الوطنية)',
      desc: 'منهاج السنة الأولى متوسط وفق وزارة التربية الوطنية — جميع الملفات والدروس (Files 1 - 5) وقواعد اللغة والتواصل',
      lessonsCount: total1AMLessons,
      totalCards: total1AMCards,
      completedCount: completed1AM,
      isReady: true
    },
    {
      id: '2AM',
      numeral: '٠٢',
      name: 'السنة الثانية متوسط (2AM)',
      badge: 'منهاج 2AM المعتمد (2026-2027)',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#10b981',
      icon: '📗',
      academicRef: 'الكتاب المدرسي My Book of English – 2AM (الجيل الثالث — وزارة التربية الوطنية)',
      desc: 'منهاج السنة الثانية متوسط وفق وزارة التربية الوطنية — جميع الوحدات والدروس (Sequences 1 - 4) والمشاريع والملاحق',
      lessonsCount: total2AMLessons,
      totalCards: total2AMCards,
      completedCount: completed2AM,
      isReady: true
    },
    {
      id: '3AM',
      numeral: '٠٣',
      name: 'السنة الثالثة متوسط (3AM)',
      badge: 'منهاج 3AM المعتمد (2025-2026)',
      badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      accentColor: '#f59e0b',
      icon: '📙',
      academicRef: 'الكتاب المدرسي My Book of English – 3AM (وزارة التربية الوطنية – ENAG)',
      desc: 'منهاج السنة الثالثة متوسط الرسمي — المقاطع الأربعة (Sequences 1 - 4) وقواعد المقارنة، الأفعال الناقصة، used to، who/which، والبيئة والعلم',
      lessonsCount: total3AMLessons,
      totalCards: total3AMCards,
      completedCount: completed3AM,
      isReady: true
    },
    {
      id: '4AM',
      numeral: '٠٤',
      name: 'السنة الرابعة متوسط (4AM — BEM)',
      badge: 'منهاج 4AM المعتمد (2025-2026)',
      badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
      accentColor: '#a855f7',
      icon: '📜',
      academicRef: 'الكتاب المدرسي My Book of English – 4AM (الديوان الوطني ONPS)',
      desc: 'منهاج السنة الرابعة متوسط وتحضير شهادة التعليم المتوسط BEM — المقاطع الثلاثة الرسمية، المعالم، الشخصيات، المواطنة، والمراجعة الشاملة لـ BEM',
      lessonsCount: total4AMLessons,
      totalCards: total4AMCards,
      completedCount: completed4AM,
      isReady: true
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 space-y-6 text-right">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0d0d0d] hover:bg-[#141414] text-[#888] hover:text-white border border-[#1f1f1f] text-xs font-serif font-semibold transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 text-[#c5a059]" />
          <span>العودة لجميع المراحل الدراسية</span>
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setIs1AMModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-sky-500 text-sky-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
          >
            <FileText className="w-3.5 h-3.5 text-sky-400" />
            <span>وثيقة منهاج 1AM</span>
          </button>
          <button
            onClick={() => setIs2AMModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-emerald-500 text-emerald-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-400" />
            <span>وثيقة منهاج 2AM</span>
          </button>
          <button
            onClick={() => setIs3AMModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-amber-500 text-amber-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
          >
            <FileText className="w-3.5 h-3.5 text-amber-400" />
            <span>وثيقة منهاج 3AM</span>
          </button>
          <button
            onClick={() => setIs4AMModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-purple-500 text-purple-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
          >
            <FileText className="w-3.5 h-3.5 text-purple-400" />
            <span>وثيقة منهاج 4AM</span>
          </button>
        </div>
      </div>

      {/* Section Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0d1620] via-[#091017] to-[#0d0d0d] border border-sky-500/30 shadow-xl relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#121f2d] border border-sky-500/40 flex items-center justify-center text-3xl shadow-inner shrink-0">
              🏫
            </div>
            <div>
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/30 text-[11px] font-bold text-sky-300 mb-1">
                <span>مرحلة التعليم المتوسط — وزارة التربية الوطنية</span>
              </div>
              <h2 className="text-xl md:text-2xl font-serif font-bold text-white">
                المستوى المتوسط (Middle School — 1AM - 4AM)
              </h2>
              <p className="text-xs md:text-sm text-[#999] mt-1 max-w-2xl leading-relaxed">
                اختر السنة الدراسية للوصول إلى منهاجها المعتمد، ودروسها، وبطاقات المراجعة الذكية، والوثائق البيداغوجية الرسمية.
              </p>
            </div>
          </div>

          {activeProfile?.middleYear && (
            <div className="p-3 rounded-xl bg-[#141414]/90 border border-sky-500/30 text-center sm:text-left shrink-0">
              <div className="text-[10px] text-[#888] font-medium">سنتك الدراسية الحالية</div>
              <div className="text-sm font-serif font-bold text-sky-300">
                السنة {activeProfile.middleYear === '1AM' ? 'الأولى' : activeProfile.middleYear === '2AM' ? 'الثانية' : activeProfile.middleYear === '3AM' ? 'الثالثة' : 'الرابعة'} متوسط ({activeProfile.middleYear})
              </div>
            </div>
          )}
        </div>
      </div>

      {/* The 4 Year Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-serif font-bold text-[#c5a059] flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-[#c5a059]" />
            <span>سنوات الطور المتوسط (اختر السنة للمتابعة):</span>
          </h3>
          <span className="text-xs text-[#777]">4 مستويات دراسية</span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {yearCards.map((card) => {
            const pct = card.lessonsCount > 0
              ? Math.round((card.completedCount / card.lessonsCount) * 100)
              : 0;

            return (
              <div
                key={card.id}
                onClick={() => onSelectYear(card.id)}
                className="group relative overflow-hidden rounded-2xl p-5 md:p-6 transition-all duration-300 cursor-pointer border bg-[#0d0d0d] border-[#1f1f1f] hover:border-sky-500/50 hover:-translate-y-0.5 shadow-lg"
              >
                {/* Level Accent Bar */}
                <div
                  className="absolute top-0 right-0 w-1.5 h-full transition-all duration-300"
                  style={{ backgroundColor: card.accentColor }}
                />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pl-1">
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center justify-center shrink-0">
                      <span className="font-serif text-sm font-bold text-[#c5a059] mb-1">
                        {card.numeral}
                      </span>
                      <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#222] flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform">
                        {card.icon}
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4 className="text-lg md:text-xl font-serif font-bold text-white group-hover:text-sky-300 transition-colors">
                          {card.name}
                        </h4>

                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${card.badgeColor}`}
                        >
                          {card.badge}
                        </span>

                        {card.isReady && pct === 100 && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-[10px] font-bold text-emerald-400">
                            <CheckCircle className="w-3 h-3" />
                            <span>مكتمل 100%</span>
                          </span>
                        )}

                        {!card.isReady && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[10px] font-bold text-amber-300">
                            <Clock className="w-3 h-3" />
                            <span>قريباً</span>
                          </span>
                        )}
                      </div>

                      <p className="text-xs md:text-sm text-[#888] leading-relaxed max-w-2xl">
                        {card.desc}
                      </p>

                      {card.academicRef && (
                        <div className="mt-2 text-[11px] text-[#c5a059] font-medium flex items-center gap-1.5 bg-[#080808] px-2.5 py-1 rounded-lg border border-[#1f1f1f] w-fit font-mono">
                          <span>🏛️ {card.academicRef}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Progress bar and Entry CTA */}
                  <div className="flex md:flex-col items-center md:items-start justify-between md:justify-center gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#1f1f1f]">
                    {card.isReady ? (
                      <div className="text-left">
                        <div className="text-xs text-[#888] font-medium">
                          {card.completedCount} من {card.lessonsCount} درس مكتمل ({card.totalCards} كلمة وجملة)
                        </div>
                        <div className="w-32 md:w-36 h-1.5 bg-[#1a1a1a] rounded-full mt-1.5 overflow-hidden border border-[#222]">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${pct}%`,
                              backgroundColor: card.accentColor
                            }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="text-left">
                        <div className="text-xs text-amber-400/90 font-serif font-bold">
                          الدروس قيد الإعداد — قريبًا
                        </div>
                        <div className="text-[11px] text-[#666] mt-0.5">
                          وفق منهاج وزارة التربية الوطنية
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-1 text-xs font-serif font-bold text-sky-400 group-hover:text-white transition-colors">
                      <span>{card.isReady ? 'دخول السنة الدراسية' : 'عرض التفاصيل'}</span>
                      <ChevronLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Official 1AM, 2AM, and 3AM Document Modals */}
      <Middle1AMCurriculumModal
        isOpen={is1AMModalOpen}
        onClose={() => setIs1AMModalOpen(false)}
      />
      <Middle2AMCurriculumModal
        isOpen={is2AMModalOpen}
        onClose={() => setIs2AMModalOpen(false)}
      />
      <Middle3AMCurriculumModal
        isOpen={is3AMModalOpen}
        onClose={() => setIs3AMModalOpen(false)}
      />
      <Middle4AMCurriculumModal
        isOpen={is4AMModalOpen}
        onClose={() => setIs4AMModalOpen(false)}
      />
    </div>
  );
};
