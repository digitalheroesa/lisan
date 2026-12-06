import React, { useState } from 'react';
import { Lesson, StoredData, StudentProfile, UniversityYear } from '../types';
import { l1s1WeekLessons } from '../data/l1s1Adapter';
import { l1s2WeekLessons } from '../data/l1s2Adapter';
import { l2s3WeekLessons } from '../data/l2s3Adapter';
import { l2s4WeekLessons } from '../data/l2s4Adapter';
import { l3s5WeekLessons } from '../data/l3s5Adapter';
import { l3s6WeekLessons } from '../data/l3s6Adapter';
import { L1S1CurriculumView } from './L1S1CurriculumView';
import {
  GraduationCap,
  BookOpen,
  CheckCircle2,
  RotateCw,
  Play,
  FileText,
  ChevronLeft,
  Clock,
  Inbox,
  Lock,
  Sparkles
} from 'lucide-react';

interface UniversityUnitsSectionProps {
  data: StoredData;
  activeProfile?: StudentProfile | null;
  onSelectLesson: (lesson: Lesson) => void;
  onOpenAcademicGuide: () => void;
  onRewardStudent?: (points: number, stars: number) => void;
}

export const UniversityUnitsSection: React.FC<UniversityUnitsSectionProps> = ({
  data,
  activeProfile,
  onSelectLesson,
  onOpenAcademicGuide,
  onRewardStudent
}) => {
  const [selectedYear, setSelectedYear] = useState<UniversityYear>('L2');
  const [selectedSemester, setSelectedSemester] = useState<string>('S3');
  const [viewMode, setViewMode] = useState<'cards' | 'timeline'>('cards');

  // Determine weekLessons based on Year and Semester
  const weekLessons: Lesson[] =
    selectedYear === 'L3' && selectedSemester === 'S6'
      ? l3s6WeekLessons
      : selectedYear === 'L3' && selectedSemester === 'S5'
      ? l3s5WeekLessons
      : selectedYear === 'L2' && selectedSemester === 'S3'
      ? l2s3WeekLessons
      : selectedYear === 'L2' && selectedSemester === 'S4'
      ? l2s4WeekLessons
      : selectedYear === 'L1' && selectedSemester === 'S1'
      ? l1s1WeekLessons
      : selectedYear === 'L1' && selectedSemester === 'S2'
      ? l1s2WeekLessons
      : [];

  const totalLoadedSentences = weekLessons.reduce(
    (sum, l) => sum + l.items.length,
    0
  );

  // If user selected the detailed academic timetable view, render L1S1CurriculumView
  if (viewMode === 'timeline') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#0e0e0e] border border-[#222]">
          <button
            onClick={() => setViewMode('cards')}
            className="px-3.5 py-1.5 rounded-xl bg-[#c5a059] text-black font-serif font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            <span>العودة لعرض قائمة الدروس</span>
          </button>
          <span className="text-xs text-[#888] font-mono">
            عرض المخطط الزمني للحصص ({selectedYear} · {selectedSemester})
          </span>
        </div>
        <L1S1CurriculumView
          profileId={activeProfile?.id}
          year={selectedYear}
          semester={selectedSemester as any}
          onOpenAcademicGuide={onOpenAcademicGuide}
          onRewardStudent={onRewardStudent}
        />
      </div>
    );
  }

  return (
    <div className="space-y-5 text-right font-sans">
      {/* ========================================================================= */}
      {/* 1. OFFICIAL UNIVERSITY HEADER (L1 SYLLABUS HIGHLIGHT) */}
      {/* ========================================================================= */}
      <div className="p-5 md:p-6 rounded-2xl bg-gradient-to-r from-[#14110b] via-[#0d0d0d] to-[#120f09] border border-[#c5a059]/40 text-xs text-[#ddd] leading-relaxed space-y-3.5 shadow-xl relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#c5a059]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#1a1710] border border-[#c5a059]/40 flex items-center justify-center text-2xl shrink-0 shadow-inner">
              🎓
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-serif font-bold text-[#c5a059] text-sm md:text-base">
                  منهاج لسان المكيّف — قسم اللغة الإنجليزية ({selectedYear} — Semester {selectedSemester.replace('S', '')}):
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold font-mono">
                  {selectedYear === 'L3'
                    ? `Licence Year 3 • ${selectedSemester} (المعتمد رسمياً)`
                    : selectedYear === 'L2'
                    ? `Licence Year 2 • ${selectedSemester} (المعتمد رسمياً)`
                    : 'النسخة المقفلة المعتمدة'}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#161616] text-[#c5a059] border border-[#2a2a2a] text-[10px] font-mono font-bold">
                  {weekLessons.length} درساً معتمداً ({totalLoadedSentences} بطاقة نشطة)
                </span>
              </div>
              <p className="text-[#999] text-xs leading-relaxed max-w-2xl">
                الهرم الأكاديمي المعتمد: التعليم العالي ← الليسانس والماستر ← قسم اللغة الإنجليزية. كل درس مهيكل بصورة نظامية ومصنف بـ Scope أكاديمي مستقل.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-center shrink-0">
            <button
              type="button"
              onClick={onOpenAcademicGuide}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1a1710] hover:bg-[#c5a059] text-[#c5a059] hover:text-black border border-[#c5a059]/40 text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>التوثيق الأكاديمي</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('timeline')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] text-[#aaa] hover:text-white border border-[#2a2a2a] text-xs font-serif transition-all cursor-pointer"
              title="عرض المخطط الزمني للحصص"
            >
              <Clock className="w-3.5 h-3.5 text-[#c5a059]" />
              <span className="hidden sm:inline">المخطط الزمني</span>
            </button>
          </div>
        </div>

        {/* Year and Semester Hierarchy Switcher */}
        <div className="pt-2.5 border-t border-[#c5a059]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] font-mono">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[#888]">المرحلة والسنة:</span>
            <div className="inline-flex items-center gap-1 bg-[#161616] p-0.5 rounded-lg border border-[#2a2a2a]">
              {[
                { id: 'L1' as UniversityYear, label: 'L1 (سنة 1)' },
                { id: 'L2' as UniversityYear, label: 'L2 (سنة 2)' },
                { id: 'L3' as UniversityYear, label: 'L3 (سنة 3)' },
                { id: 'M1' as UniversityYear, label: 'M1 (ماستر 1)' },
                { id: 'M2' as UniversityYear, label: 'M2 (ماستر 2)' }
              ].map((yr) => (
                <button
                  key={yr.id}
                  type="button"
                  onClick={() => {
                    setSelectedYear(yr.id);
                    if (yr.id === 'L1') setSelectedSemester('S2');
                    else if (yr.id === 'L2') setSelectedSemester('S3');
                    else if (yr.id === 'L3') setSelectedSemester('S5');
                    else if (yr.id === 'M1') setSelectedSemester('S1');
                    else if (yr.id === 'M2') setSelectedSemester('S3');
                  }}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                    selectedYear === yr.id
                      ? 'bg-[#c5a059] text-black shadow-sm'
                      : 'text-[#888] hover:text-white'
                  }`}
                >
                  {yr.label}
                </button>
              ))}
            </div>

            <span className="text-[#888] mr-2">السداسي:</span>
            <div className="inline-flex items-center gap-1 bg-[#161616] p-0.5 rounded-lg border border-[#2a2a2a]">
              {selectedYear === 'L1' && (
                <>
                  <button
                    type="button"
                    onClick={() => setSelectedSemester('S2')}
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                      selectedSemester === 'S2'
                        ? 'bg-emerald-500 text-black shadow-sm'
                        : 'text-[#888] hover:text-white'
                    }`}
                  >
                    السداسي 2 (S2)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSemester('S1')}
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                      selectedSemester === 'S1'
                        ? 'bg-emerald-500 text-black shadow-sm'
                        : 'text-[#888] hover:text-white'
                    }`}
                  >
                    السداسي 1 (S1)
                  </button>
                </>
              )}

              {selectedYear === 'L2' && (
                <>
                  <button
                    type="button"
                    onClick={() => setSelectedSemester('S3')}
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                      selectedSemester === 'S3'
                        ? 'bg-emerald-500 text-black shadow-sm'
                        : 'text-[#888] hover:text-white'
                    }`}
                  >
                    السداسي 3 (S3 • {l2s3WeekLessons.length} درساً)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSemester('S4')}
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                      selectedSemester === 'S4'
                        ? 'bg-emerald-500 text-black shadow-sm'
                        : 'text-[#888] hover:text-white'
                    }`}
                  >
                    السداسي 4 (S4 • {l2s4WeekLessons.length} درساً)
                  </button>
                </>
              )}

              {selectedYear === 'L3' && (
                <>
                  <button
                    type="button"
                    onClick={() => setSelectedSemester('S5')}
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                      selectedSemester === 'S5' ? 'bg-emerald-500 text-black shadow-sm' : 'text-[#888] hover:text-white'
                    }`}
                  >
                    السداسي 5 (S5 • {l3s5WeekLessons.length} درساً)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedSemester('S6')}
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                      selectedSemester === 'S6' ? 'bg-emerald-500 text-black shadow-sm' : 'text-[#888] hover:text-white'
                    }`}
                  >
                    السداسي 6 (S6 • {l3s6WeekLessons.length} درساً)
                  </button>
                </>
              )}

              {(selectedYear === 'M1' || selectedYear === 'M2') && (
                <div className="text-[10px] text-[#777] px-2 py-0.5 font-sans">
                  قيد التطوير والتكامل الأكاديمي (Master Phase)
                </div>
              )}
            </div>
          </div>

          <div className="text-[#888] font-sans">
            المستوى الأكاديمي النشط:{' '}
            <span className="text-[#c5a059] font-bold font-mono">
              {selectedYear === 'L2' ? 'Licence Y2 • S3' : selectedYear === 'L1' ? `Licence Y1 • ${selectedSemester}` : selectedYear}
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. THE UNIVERSITY LESSON CARDS GRID */}
      {/* ========================================================================= */}
      {weekLessons.length === 0 ? (
        <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-b from-[#0e0e0e] to-[#070707] border border-[#222] text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#141414] border border-[#2a2a2a] flex items-center justify-center text-3xl shadow-inner text-[#c5a059]">
            <Inbox className="w-8 h-8 text-[#c5a059]" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <h3 className="text-lg md:text-xl font-serif font-bold text-white">
              مسار السنة الأولى ليسانس (L1 / S1) فارغ تماماً
            </h3>
            <p className="text-sm text-[#888] leading-relaxed">
              تم حذف كافة دروس وبطاقات ووحدات السداسي الأول السابقة بالكامل ونهائياً. المنصة جاهزة الآن لاستقبال وبناء المنهاج من الصفر وفق النسخة المعتمدة الجديدة لمشروع «لسان».
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {weekLessons.map((lesson, idx) => {
            const key = `university_${lesson.id}`;
            const progress = data.progress[key] || {
              completed: false,
              masteredCardIds: []
            };
            const masteredCount = progress.masteredCardIds?.length || 0;
            const totalCards = lesson.items.length;
            const isDone = progress.completed;
            const pct = totalCards > 0 ? Math.round((masteredCount / totalCards) * 100) : 0;

            const lessonBadge = `الدرس ${idx + 1}`;
            const sessionBadge = idx === 0 ? 'W01 • الحصة 1' : idx === 1 ? 'W01 • الحصة 2' : `W0${Math.floor(idx / 3) + 1} • الحصة ${(idx % 3) + 1}`;

            return (
              <div
                key={lesson.id}
                onClick={() => onSelectLesson(lesson)}
                className="group relative overflow-hidden rounded-2xl p-5 md:p-6 transition-all duration-200 border cursor-pointer bg-[#0d0d0d]/90 border-[#c5a059]/30 hover:border-[#c5a059] hover:-translate-y-0.5 shadow-xl hover:shadow-[0_0_20px_rgba(197,160,89,0.15)] space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#262626] flex items-center justify-center text-2xl shrink-0 group-hover:border-[#c5a059]/50 transition-colors shadow-inner">
                      {lesson.icon || '🎓'}
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
                        <span className="text-[10px] font-serif font-bold px-2.5 py-0.5 rounded-lg bg-[#c5a059]/15 text-[#c5a059] border border-[#c5a059]/40">
                          {lessonBadge}
                        </span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-[#161616] text-[#aaa] border border-[#262626]">
                          {sessionBadge}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${
                          totalCards > 0
                            ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/30'
                            : 'bg-amber-950/40 text-amber-400 border-amber-500/30'
                        }`}>
                          {totalCards > 0 ? `${totalCards} بطاقات (6 جمل + فقرتان)` : 'قيد انتظار دفعة البطاقات'}
                        </span>
                      </div>

                      <h3 className="text-base md:text-lg font-serif font-bold text-white group-hover:text-[#c5a059] transition-colors leading-snug">
                        {lesson.name}
                      </h3>
                    </div>
                  </div>

                  <div className="shrink-0 pt-1">
                    {isDone ? (
                      <div className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-sm">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                    ) : masteredCount > 0 ? (
                      <div className="w-9 h-9 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059]">
                        <RotateCw className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-[#161616] border border-[#2a2a2a] flex items-center justify-center text-[#777] group-hover:text-black group-hover:bg-[#c5a059] group-hover:border-[#c5a059] transition-all shadow-md">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-xs text-[#888] leading-relaxed line-clamp-2">
                  {lesson.description}
                </p>

                {lesson.academicModule && (
                  <div className="text-[10px] text-[#c5a059] font-mono flex items-center gap-1.5 bg-[#080808] px-3 py-1 rounded-lg border border-[#1f1f1f] w-fit">
                    <BookOpen className="w-3 h-3 text-[#c5a059]" />
                    <span className="truncate max-w-[280px]">{lesson.academicModule}</span>
                  </div>
                )}

                <div className="pt-3 border-t border-[#1a1a1a] flex items-center justify-between text-xs text-[#777]">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-white font-bold">{masteredCount}</span>
                    <span>من أصل</span>
                    <span className="font-mono text-white font-bold">{totalCards} بطاقة</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-24 bg-[#141414] h-1.5 rounded-full overflow-hidden border border-[#222]">
                      <div
                        className="h-full rounded-full transition-all duration-300 bg-[#c5a059]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="font-mono text-[11px] text-[#c5a059] font-bold">
                      {pct}%
                    </span>
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between">
                  <span className="text-[11px] text-[#666] font-serif">
                    انقر لبدء دراسة ونطق بطاقات وفقرات الدرس
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-serif font-bold text-[#c5a059] group-hover:translate-x-[-4px] transition-transform">
                    <span>دخول الدرس</span>
                    <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                  </span>
                </div>
              </div>
            );
          })}

          {/* Semester Fully Injected Badge */}
          {weekLessons.length === 45 && (
            <div className="p-5 md:p-6 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-2xl shrink-0">
                  ✅
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-serif font-bold text-emerald-400">
                    تم إتمام وحقن كامل خطة السداسي ({selectedYear} · {selectedSemester})
                  </h3>
                  <p className="text-xs text-[#888] mt-0.5 leading-relaxed font-serif">
                    45 درساً رسمياً • 15 أسبوعاً كاملاً • 360 بطاقة تدريبية نشطة وفق الوثيقة الرسمية لجامعة أفلو بنسبة 100%.
                  </p>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold shrink-0 self-start sm:self-auto">
                100% مكتمل ومتاح
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
