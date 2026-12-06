import React, { useState } from 'react';
import { l1s1CurriculumData, getWeekSessions, L1S1Card, MODULE_NAMES } from '../data/l1s1Curriculum';
import { l1s2CurriculumData } from '../data/l1s2Curriculum';
import { l2s3CurriculumData } from '../data/l2s3Curriculum';
import { l2s4CurriculumData } from '../data/l2s4Curriculum';
import { l3s5CurriculumData } from '../data/l3s5Curriculum';
import { l3s6CurriculumData } from '../data/l3s6Curriculum';
import { UniversityYear } from '../types';
import { L1S1CardPlayer } from './L1S1CardPlayer';
import { getWeekSummary, getCardProgress } from '../utils/l1s1Storage';
import {
  Layers,
  Lock,
  CheckCircle,
  Clock,
  Sparkles,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Award,
  Eye,
  FileText
} from 'lucide-react';

interface L1S1CurriculumViewProps {
  profileId?: string;
  year?: UniversityYear;
  semester?: string;
  onOpenAcademicGuide: () => void;
  onRewardStudent?: (points: number, stars: number) => void;
}

export const L1S1CurriculumView: React.FC<L1S1CurriculumViewProps> = ({
  profileId,
  year = 'L1',
  semester = 'S2',
  onOpenAcademicGuide,
  onRewardStudent
}) => {
  // Year and Semester state
  const [currentYear, setCurrentYear] = useState<UniversityYear>(year);
  const [currentSemester, setCurrentSemester] = useState<string>(semester);
  // Navigation states
  const [selectedWeekNum, setSelectedWeekNum] = useState<number>(1);
  const [teacherMode, setTeacherMode] = useState<boolean>(false);
  const [activeSessionInfo, setActiveSessionInfo] = useState<{
    sessionNumber: number;
    cards: L1S1Card[];
    initialCardIndex: number;
  } | null>(null);

  const activeCurriculum =
    currentYear === 'L3' && currentSemester === 'S6'
      ? (l3s6CurriculumData as any)
      : currentYear === 'L3' && currentSemester === 'S5'
      ? (l3s5CurriculumData as any)
      : currentYear === 'L2' && currentSemester === 'S4'
      ? (l2s4CurriculumData as any)
      : currentYear === 'L2' && currentSemester === 'S3'
      ? (l2s3CurriculumData as any)
      : currentSemester === 'S2'
      ? l1s2CurriculumData
      : l1s1CurriculumData;

  // Active week data
  const currentWeek =
    activeCurriculum.weeks.find((w) => w.week === selectedWeekNum) ||
    activeCurriculum.weeks[0];

  const weekCardIds = currentWeek ? currentWeek.cards.map((c) => c.id) : [];
  const weekSummary = currentWeek
    ? getWeekSummary(profileId, weekCardIds)
    : { masteredCount: 0, completedCount: 0, totalCards: 0, averagePronunciation: 0 };
  const sessions = currentWeek ? getWeekSessions(currentWeek) : [];

  // If a session / card player is open, render L1S1CardPlayer
  if (activeSessionInfo) {
    return (
      <L1S1CardPlayer
        cards={activeSessionInfo.cards}
        initialCardIndex={activeSessionInfo.initialCardIndex}
        weekNumber={selectedWeekNum}
        sessionNumber={activeSessionInfo.sessionNumber}
        profileId={profileId}
        onBack={() => setActiveSessionInfo(null)}
        onRewardStudent={onRewardStudent}
      />
    );
  }

  if (!currentWeek || activeCurriculum.weeks.length === 0) {
    return (
      <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-b from-[#0e0e0e] to-[#070707] border border-[#222] text-center space-y-4 shadow-xl font-sans">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#141414] border border-[#2a2a2a] flex items-center justify-center text-3xl shadow-inner text-[#c5a059]">
          🎓
        </div>
        <div className="space-y-2 max-w-xl mx-auto">
          <h3 className="text-lg md:text-xl font-serif font-bold text-white">
            المخطط الزمني للسنة الأولى ليسانس (L1 / {currentSemester}) فارغ
          </h3>
          <p className="text-sm text-[#888] leading-relaxed">
            تم تفريغ كافة بطاقات وجداول هذا السداسي بالكامل. لا توجد أي بطاقات أو أسابيع دراسية حالياً.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
          <span className="px-3 py-1 rounded-full bg-[#181818] border border-[#2e2e2e] text-[#aaa] font-mono">
            Scope: English Licence • L1 • {currentSemester}
          </span>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono">
            0 أسابيع • 0 بطاقات
          </span>
        </div>
      </div>
    );
  }

  const totalLoadedCards = activeCurriculum.weeks.reduce((acc, w) => acc + w.cards.length, 0);

  return (
    <div className="space-y-6 text-right font-sans">
      {/* Official Scope Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-[#14110b] via-[#0d0d0d] to-[#120f09] border border-[#c5a059]/40 text-xs leading-relaxed space-y-3 shadow-xl relative overflow-hidden">
        <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#c5a059]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#1a1710] border border-[#c5a059]/40 flex items-center justify-center text-2xl shrink-0 shadow-inner">
              🎓
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-serif font-bold text-[#c5a059] text-sm">
                  منهاج قسم اللغة الإنجليزية الجامعي — L1 · {currentSemester === 'S2' ? 'Semester 2' : 'Semester 1'}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                  Active Weeks: {activeCurriculum.weeks.map(w => `W0${w.week}`).join(', ')}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#161616] text-[#c5a059] border border-[#2a2a2a] text-[10px] font-mono font-bold">
                  {totalLoadedCards} Cards Loaded
                </span>
              </div>
              <p className="text-[#999] text-xs leading-relaxed max-w-2xl">
                المسار الرسمي المعتمد لطلبة السنة الأولى ليسانس (قسم اللغة الإنجليزية — {currentSemester === 'S2' ? 'السداسي الثاني S2' : 'السداسي الأول S1'}). {activeCurriculum.weeks.length} أسابيع دراسية مفعلة بنظام الجلسات والبطاقات التدريبية والتطبيقية.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenAcademicGuide}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1a1710] hover:bg-[#c5a059] text-[#c5a059] hover:text-black border border-[#c5a059]/40 text-xs font-serif font-bold transition-all w-fit shrink-0 cursor-pointer shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>عرض التوثيق الأكاديمي</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* HIERARCHY: LEVEL (L1 & L2 ACTIVE) → SEMESTER */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f]">
        {/* Levels */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-serif">
          <span className="text-[#777] font-bold ml-1 shrink-0">المستوى:</span>
          <button
            onClick={() => {
              setCurrentYear('L1');
              setCurrentSemester('S2');
              setSelectedWeekNum(1);
            }}
            className={`px-3.5 py-1.5 rounded-xl font-bold shadow-md cursor-pointer whitespace-nowrap transition-all ${
              currentYear === 'L1' ? 'bg-[#c5a059] text-black' : 'bg-[#141414] text-[#aaa] border border-[#222]'
            }`}
          >
            السنة الأولى L1
          </button>

          <button
            onClick={() => {
              setCurrentYear('L2');
              setCurrentSemester('S3');
              setSelectedWeekNum(1);
            }}
            className={`px-3.5 py-1.5 rounded-xl font-bold shadow-md cursor-pointer whitespace-nowrap transition-all ${
              currentYear === 'L2' ? 'bg-[#c5a059] text-black' : 'bg-[#141414] text-[#aaa] border border-[#222]'
            }`}
          >
            السنة الثانية L2 ⚡
          </button>

          {['L3', 'Master 1', 'Master 2'].map((lvl) => (
            <div
              key={lvl}
              className="px-3 py-1.5 rounded-xl bg-[#141414] border border-[#222] text-[#666] flex items-center gap-1.5 cursor-not-allowed whitespace-nowrap"
              title="هذا المستوى قيد الإعداد (قريباً)"
            >
              <span>{lvl}</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-black/40 text-amber-500/80 font-bold border border-amber-500/20">
                قريباً 🔒
              </span>
            </div>
          ))}
        </div>

        {/* Semesters */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-serif">
          <span className="text-[#777] font-bold ml-1 shrink-0">السداسي:</span>
          {currentYear === 'L1' && (
            <>
              <button
                onClick={() => {
                  if (currentSemester !== 'S2') {
                    setCurrentSemester('S2');
                    setSelectedWeekNum(1);
                  }
                }}
                className={`px-3.5 py-1.5 rounded-xl font-bold shadow-md cursor-pointer whitespace-nowrap transition-all ${
                  currentSemester === 'S2'
                    ? 'bg-emerald-500 text-black'
                    : 'bg-[#141414] text-[#aaa] border border-[#222] hover:text-white'
                }`}
              >
                السداسي الثاني S2
              </button>
              <button
                onClick={() => {
                  if (currentSemester !== 'S1') {
                    setCurrentSemester('S1');
                    setSelectedWeekNum(1);
                  }
                }}
                className={`px-3.5 py-1.5 rounded-xl font-bold shadow-md cursor-pointer whitespace-nowrap transition-all ${
                  currentSemester === 'S1'
                    ? 'bg-emerald-500 text-black'
                    : 'bg-[#141414] text-[#aaa] border border-[#222] hover:text-white'
                }`}
              >
                السداسي الأول S1
              </button>
            </>
          )}

          {currentYear === 'L2' && (
            <>
              <button
                onClick={() => {
                  if (currentSemester !== 'S3') {
                    setCurrentSemester('S3');
                    setSelectedWeekNum(1);
                  }
                }}
                className={`px-3.5 py-1.5 rounded-xl font-bold shadow-md cursor-pointer whitespace-nowrap transition-all ${
                  currentSemester === 'S3'
                    ? 'bg-emerald-500 text-black'
                    : 'bg-[#141414] text-[#aaa] border border-[#222] hover:text-white'
                }`}
              >
                السداسي الثالث S3 (الدروس 1–5)
              </button>
              <button
                onClick={() => {
                  if (currentSemester !== 'S4') {
                    setCurrentSemester('S4');
                    setSelectedWeekNum(1);
                  }
                }}
                className={`px-3.5 py-1.5 rounded-xl font-bold shadow-md cursor-pointer whitespace-nowrap transition-all ${
                  currentSemester === 'S4'
                    ? 'bg-emerald-500 text-black'
                    : 'bg-[#141414] text-[#aaa] border border-[#222] hover:text-white'
                }`}
              >
                السداسي الرابع S4
              </button>
            </>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* HORIZONTAL WEEKS BAR */}
      {/* ========================================================================= */}
      <div className="p-2 rounded-2xl bg-[#090909] border border-[#1f1f1f] space-y-1.5 shadow-inner">
        <div className="flex items-center justify-between px-2 pt-1">
          <div className="text-[11px] font-mono text-[#888]">
            توزيع الأسابيع الدراسية (Weeks Navigation):
          </div>
          {/* Global Teacher Mode Toggle */}
          <label className="flex items-center gap-2 text-xs font-serif font-bold text-[#ccc] cursor-pointer">
            <span className={teacherMode ? 'text-[#c5a059]' : 'text-[#888]'}>
              وضع الأستاذ (Teacher Mode)
            </span>
            <input
              type="checkbox"
              checked={teacherMode}
              onChange={(e) => setTeacherMode(e.target.checked)}
              className="sr-only"
            />
            <div
              onClick={() => setTeacherMode(!teacherMode)}
              className={`w-9 h-4.5 flex items-center rounded-full p-0.5 cursor-pointer transition-colors ${
                teacherMode ? 'bg-[#c5a059]' : 'bg-[#2a2a2a]'
              }`}
            >
              <div
                className={`bg-black w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${
                  teacherMode ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </div>
          </label>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto py-1">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((wNum) => {
            const isAvailable = wNum <= activeCurriculum.weeks.length;
            const isSelected = selectedWeekNum === wNum;
            const weekStr = wNum < 10 ? `W0${wNum}` : `W${wNum}`;

            if (isAvailable) {
              return (
                <button
                  key={wNum}
                  onClick={() => setSelectedWeekNum(wNum)}
                  className={`px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 shadow-md ${
                    isSelected
                      ? 'bg-[#c5a059] text-black scale-105'
                      : 'bg-[#141414] hover:bg-[#1f1f1f] text-white border border-[#282828]'
                  }`}
                >
                  <span>{weekStr}</span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />}
                </button>
              );
            }

            return (
              <div
                key={wNum}
                className="px-3.5 py-2.5 rounded-xl font-mono text-xs text-[#555] bg-[#101010] border border-[#1a1a1a] shrink-0 flex items-center gap-1 cursor-not-allowed select-none"
                title="الأسبوع قيد الإعداد (قريباً)"
              >
                <span>{weekStr}</span>
                <span className="text-[9px] text-amber-500/70 font-sans">قريباً 🔒</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* ACTIVE WEEK HEADER & CAN-DO STATEMENTS & SUMMARY */}
      {/* ========================================================================= */}
      <div className="p-6 rounded-2xl bg-[#0e0e0e] border border-[#222] space-y-5 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1c1c1c]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold text-[#c5a059] px-2.5 py-0.5 rounded-md bg-[#181818] border border-[#262626]">
                الأسبوع {currentWeek.week} (W0{currentWeek.week})
              </span>
              <span className="text-xs font-bold text-white font-serif">
                {currentWeek.cards.length} بطاقة تعليمية • 3 حصص تدريبية
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-serif font-bold text-white">
              {currentWeek.title}
            </h3>
          </div>

          {/* Weekly Summary (Completed cards out of total & average pronunciation) */}
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-[#141414] border border-[#262626] text-center font-mono">
              <div className="text-base font-bold text-[#c5a059]">
                {weekSummary.completedCount} / {currentWeek.cards.length}
              </div>
              <div className="text-[10px] text-[#888] font-sans">بطاقات مكتملة</div>
            </div>

            <div className="px-4 py-2 rounded-xl bg-[#141414] border border-[#262626] text-center font-mono">
              <div className="text-base font-bold text-emerald-400">
                {weekSummary.averagePronunciation}%
              </div>
              <div className="text-[10px] text-[#888] font-sans">متوسط النطق</div>
            </div>
          </div>
        </div>

        {/* Can-do Statements */}
        <div className="p-4 rounded-xl bg-[#121212] border border-[#202020] space-y-2.5">
          <div className="text-xs font-serif font-bold text-[#c5a059] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>مخرجات التعلم والكفاءات المستهدفة للأسبوع (Can-do statements):</span>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-[#bbb] dir-ltr text-left font-serif" dir="ltr">
            {currentWeek.can_do.map((statement, idx) => (
              <li key={idx} className="flex items-start gap-2 bg-[#0c0c0c] p-2 rounded-lg border border-[#1a1a1a]">
                <span className="text-[#c5a059] font-bold">✓</span>
                <span>{statement}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3 SESSIONS (EACH WITH 4 CARDS - STRICT ORDER) */}
      {/* ========================================================================= */}
      <div className="space-y-6">
        {sessions.map((sess) => (
          <div
            key={sess.sessionNumber}
            className="p-5 md:p-6 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] shadow-lg space-y-4"
          >
            {/* Session Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#1c1c1c]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#c5a059]/40 flex items-center justify-center font-serif font-bold text-[#c5a059] text-base shadow-inner">
                  {sess.sessionNumber}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-white text-base">
                    {sess.title}
                  </h4>
                  <div className="text-xs text-[#888] font-mono flex items-center gap-1.5 mt-0.5">
                    <Clock className="w-3 h-3 text-[#c5a059]" />
                    <span>{sess.duration} على المنصة • {sess.cards.length} بطاقات تعليمية</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveSessionInfo({
                    sessionNumber: sess.sessionNumber,
                    cards: sess.cards,
                    initialCardIndex: 0
                  })
                }
                className="px-4 py-2 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>بدء دراسة الحصة {sess.sessionNumber}</span>
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>

            {/* Cards in this Session */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {sess.cards.map((card, cIdx) => {
                const prog = getCardProgress(profileId, card.id);
                const mod = MODULE_NAMES[card.module] || { ar: card.module, en: card.module };
                const sentenceText = card.sentence || card.s1;

                return (
                  <div
                    key={card.id}
                    onClick={() =>
                      setActiveSessionInfo({
                        sessionNumber: sess.sessionNumber,
                        cards: sess.cards,
                        initialCardIndex: cIdx
                      })
                    }
                    className="p-4 rounded-xl bg-[#121212] hover:bg-[#161616] border border-[#222] hover:border-[#c5a059]/50 transition-all cursor-pointer space-y-3 group shadow-md"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#1a1710] border border-[#c5a059]/40 text-[#c5a059] font-mono font-bold text-xs">
                          {card.module}
                        </span>
                        <span className="text-xs font-serif font-bold text-[#ccc] group-hover:text-white transition-colors">
                          {mod.ar}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {prog.completed ? (
                          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" />
                            <span>مكتمل</span>
                          </span>
                        ) : (
                          <span className="text-[10px] text-[#777] font-mono">
                            {prog.listened && '🎧 '}
                            {prog.read && '📖 '}
                            {prog.pronScores.s1 !== undefined && '🗣️ '}
                            {!prog.listened && !prog.read && 'قيد البدء'}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card preview text (ALWAYS VISIBLE) */}
                    <div className="space-y-1.5 text-left dir-ltr text-xs font-serif" dir="ltr">
                      <div className="text-white font-bold truncate">
                        • {sentenceText}
                      </div>
                      {card.arabic && (
                        <div className="text-[#c5a059] text-[11px] font-sans text-right dir-rtl truncate" dir="rtl">
                          {card.arabic}
                        </div>
                      )}
                      {card.s2 && (
                        <div className="text-white font-bold truncate">
                          • {card.s2}
                        </div>
                      )}
                      <div className="text-[#aaa] line-clamp-2 text-[11px] leading-relaxed">
                        {card.p}
                      </div>
                    </div>

                    {/* Teacher mode extra details */}
                    {teacherMode && (
                      <div className="pt-2 border-t border-[#1c1c1c] text-[11px] space-y-1 text-right">
                        <div className="text-[#c5a059] font-mono truncate">🏛️ {card.ref}</div>
                        <div className="text-[#888] line-clamp-1">👩‍🏫 {card.teacher}</div>
                      </div>
                    )}

                    {/* Card Footer */}
                    <div className="flex items-center justify-between pt-2 border-t border-[#1a1a1a] text-[11px]">
                      <span className="text-[#666] font-mono">{card.id}</span>
                      <span className="text-[#c5a059] font-serif font-bold group-hover:translate-x-[-2px] transition-transform flex items-center gap-1">
                        <span>فتح البطاقة</span>
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
