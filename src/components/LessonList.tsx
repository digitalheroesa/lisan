import React, { useState } from 'react';
import { Level, Lesson, StoredData, StudentProfile, MiddleSchoolYear, SecondarySchoolYear } from '../types';
import { getTheme } from '../utils/themeStyles';
import { Middle1AMCurriculumModal } from './Middle1AMCurriculumModal';
import { Middle2AMCurriculumModal } from './Middle2AMCurriculumModal';
import { Middle3AMCurriculumModal } from './Middle3AMCurriculumModal';
import { Middle4AMCurriculumModal } from './Middle4AMCurriculumModal';
import { Secondary1ASCurriculumModal } from './Secondary1ASCurriculumModal';
import { Secondary2ASCurriculumModal } from './Secondary2ASCurriculumModal';
import { Secondary3ASCurriculumModal } from './Secondary3ASCurriculumModal';
import { UniversityUnitsSection } from './UniversityUnitsSection';
import {
  ChevronRight,
  Play,
  CheckCircle2,
  RotateCw,
  GraduationCap,
  BookMarked,
  Sparkles,
  Award,
  BookOpen,
  FileText,
  Filter,
  Layers
} from 'lucide-react';

interface LessonListProps {
  level: Level;
  data: StoredData;
  activeProfile?: StudentProfile | null;
  onBack: () => void;
  onSelectLesson: (lesson: Lesson) => void;
  onOpenAcademicGuide: () => void;
  middleYear?: MiddleSchoolYear | null;
  secondaryYear?: SecondarySchoolYear | null;
  secondaryStream?: 'science' | 'lettres' | null;
  onSelectSecondaryStream?: (stream: 'science' | 'lettres') => void;
  secondaryUnit?: string | null;
  onSelectSecondaryUnit?: (unitId: string | null) => void;
  onRewardStudent?: (points: number, stars: number) => void;
}

export const LessonList: React.FC<LessonListProps> = ({
  level,
  data,
  activeProfile,
  onBack,
  onSelectLesson,
  onOpenAcademicGuide,
  middleYear,
  secondaryYear,
  secondaryStream,
  onSelectSecondaryStream,
  secondaryUnit,
  onSelectSecondaryUnit,
  onRewardStudent
}) => {
  const [is1AMModalOpen, setIs1AMModalOpen] = useState(false);
  const [is2AMModalOpen, setIs2AMModalOpen] = useState(false);
  const [is3AMModalOpen, setIs3AMModalOpen] = useState(false);
  const [is4AMModalOpen, setIs4AMModalOpen] = useState(false);
  const [is1ASModalOpen, setIs1ASModalOpen] = useState(false);
  const [is2ASModalOpen, setIs2ASModalOpen] = useState(false);
  const [is3ASModalOpen, setIs3ASModalOpen] = useState(false);
  const [middleFilter, setMiddleFilter] = useState<'all' | '1am' | '2am' | '3am' | '4am' | 'term1' | 'term2' | 'term3' | 'bem'>('all');
  const [secondaryFilter, setSecondaryFilter] = useState<'all' | '1as' | '2as' | '3as' | 'term1' | 'term2' | 'term3'>('all');
  const [activeSecondaryUnit, setActiveSecondaryUnit] = useState<string | null>(secondaryUnit || null);

  // Sync when secondaryUnit prop changes
  React.useEffect(() => {
    setActiveSecondaryUnit(secondaryUnit || null);
  }, [secondaryUnit]);

  // Active secondary stream with auto-inheritance from profile and props
  const [currentSecondaryStream, setCurrentSecondaryStream] = useState<'science' | 'lettres'>(() => {
    if (secondaryStream) return secondaryStream;
    if (activeProfile?.secondaryStream) {
      if (['exp_sciences', 'math', 'tech_math'].includes(activeProfile.secondaryStream)) return 'science';
      if (['arts_philosophy', 'foreign_languages'].includes(activeProfile.secondaryStream)) return 'lettres';
    }
    return 'science';
  });

  // Sync when secondaryStream prop changes
  React.useEffect(() => {
    if (secondaryStream) {
      setCurrentSecondaryStream(secondaryStream);
    }
  }, [secondaryStream]);

  const handleStreamChange = (newStream: 'science' | 'lettres') => {
    setCurrentSecondaryStream(newStream);
    setActiveSecondaryUnit(null);
    if (onSelectSecondaryStream) {
      onSelectSecondaryStream(newStream);
    }
    if (onSelectSecondaryUnit) {
      onSelectSecondaryUnit(null);
    }
  };

  const handleUnitChange = (unitId: string | null) => {
    const newUnit = unitId === 'all' ? null : unitId;
    setActiveSecondaryUnit(newUnit);
    if (onSelectSecondaryUnit) {
      onSelectSecondaryUnit(newUnit);
    }
  };

  // Helper to match a lesson with a secondary unit ID
  const doesLessonMatchUnit = (lesson: Lesson, unitId: string | null): boolean => {
    if (!unitId || unitId === 'all') return true;

    // 1AS Units
    if (unitId === 's1as_unit1') return lesson.id.startsWith('s1as_u1_');
    if (unitId === 's1as_unit2') return lesson.id.startsWith('s1as_u2_');
    if (unitId === 's1as_unit3') return lesson.id.startsWith('s1as_u3_');
    if (unitId === 's1as_unit4') return lesson.id.startsWith('s1as_u4_');
    if (unitId === 's1as_unit5') return lesson.id.startsWith('s1as_u5_');

    // 2AS Science Units
    if (unitId === 's2as_sci_u1') {
      return (lesson.id.startsWith('s2as_u1_') || lesson.id.startsWith('s2as_sci_u1')) && !lesson.id.includes('lettres') && !lesson.id.startsWith('s2as_lit_');
    }
    if (unitId === 's2as_sci_u2') {
      return (lesson.id.startsWith('s2as_u2_') || lesson.id.startsWith('s2as_sci_u2')) && !lesson.id.includes('lettres') && !lesson.id.startsWith('s2as_lit_');
    }
    if (unitId === 's2as_sci_u3') {
      return (lesson.id.startsWith('s2as_u3_') || lesson.id.startsWith('s2as_sci_u3')) && !lesson.id.includes('lettres') && !lesson.id.startsWith('s2as_lit_');
    }

    // 2AS Lettres Units
    if (unitId === 's2as_lit_u1') return lesson.id.startsWith('s2as_u1_lettres_') || lesson.id.startsWith('s2as_lit_u1');
    if (unitId === 's2as_lit_u2') return lesson.id.startsWith('s2as_u2_lettres_') || lesson.id.startsWith('s2as_lit_u2');
    if (unitId === 's2as_lit_u3') return lesson.id.startsWith('s2as_u3_lettres_') || lesson.id.startsWith('s2as_lit_u3');
    if (unitId === 's2as_lit_u4') return lesson.id.startsWith('s2as_u4_lettres_') || lesson.id.startsWith('s2as_lit_u4');

    // 3AS Science Units
    if (unitId === 's3as_sci_u1') return lesson.id.startsWith('s3as_u1_') || lesson.id.startsWith('s3as_sci_u1');
    if (unitId === 's3as_sci_u2') return lesson.id.startsWith('s3as_u2_') || lesson.id.startsWith('s3as_sci_u2');
    if (unitId === 's3as_sci_u3') return lesson.id.startsWith('s3as_u3_') || lesson.id.startsWith('s3as_sci_u3');
    if (unitId === 's3as_sci_u4') return lesson.id === 's3as_sci_writing_bac_essay' || lesson.id === 's3as_sci_bac_exam_prep' || lesson.id.startsWith('s3as_sci_u4');

    // 3AS Lettres Units
    if (unitId === 's3as_lit_u1') return lesson.id.startsWith('s3as_lit_u1_');
    if (unitId === 's3as_lit_u2') return lesson.id.startsWith('s3as_lit_u2_');
    if (unitId === 's3as_lit_u3') return lesson.id.startsWith('s3as_lit_u3_');
    if (unitId === 's3as_lit_u4') return lesson.id.startsWith('s3as_lit_u4_');
    if (unitId === 's3as_lit_u5') return lesson.id === 's3as_lit_writing_bac_essay' || lesson.id.startsWith('s3as_lit_u5');

    return lesson.id.startsWith(unitId);
  };

  const getSecondaryUnitName = (unitId: string): string => {
    const map: Record<string, string> = {
      s1as_unit1: 'Unit 1: Getting Through (التواصل والإعلام)',
      s1as_unit2: 'Unit 2: Our Findings Show (الصحافة والاستطلاعات)',
      s1as_unit3: 'Unit 3: Back to Nature (البيئة والمناخ)',
      s1as_unit4: 'Unit 4: Eureka! (العلوم والاختراعات)',
      s1as_unit5: 'Unit 5: Business is Business (التجارة والاقتصاد)',
      s2as_sci_u1: 'Unit 1: Signs of the Times (علامات العصر والأنماط)',
      s2as_sci_u2: 'Unit 2: A World of Discovery (عالم الاكتشافات)',
      s2as_sci_u3: 'Unit 3: Education Matters (قضايا التربية والتعليم)',
      s2as_lit_u1: 'Unit 1: Signs of the Time (علامات العصر وأنماط العيش)',
      s2as_lit_u2: 'Unit 2: Make Peace (صنع السلام ونبذ العنف)',
      s2as_lit_u3: 'Unit 3: Waste Not Want Not (حماية البيئة والترشيد)',
      s2as_lit_u4: 'Unit 4: Budding Scientist (المنهج العلمي والتجارب)',
      s3as_sci_u1: 'Unit 1: Ethics in Business (الأخلاقيات في المعاملات)',
      s3as_sci_u2: 'Unit 2: Safety First (سلامة المستهلك والإشهار)',
      s3as_sci_u3: 'Unit 3: Astronomy & Solar System (علم الفلك والكون)',
      s3as_sci_u4: 'Unit 4: BAC Scientific Writing & Prep (منهجية المقال العلمي)',
      s3as_lit_u1: 'Unit 1: Exploring the Past — Ancient Civilizations (الحضارات القديمة)',
      s3as_lit_u2: 'Unit 2: Ill-Gotten Gains Never Prosper — Ethics in Business (أخلاقيات الأعمال)',
      s3as_lit_u3: 'Unit 3: Schools: Different and Alike — Education in the World (التعليم)',
      s3as_lit_u4: 'Unit 4: We Are a Family — Feelings, Emotions & Humour (المشاعر والعواطف)',
      s3as_lit_u5: 'Unit 5: BAC Literary Essay & Methodology (منهجية المقال الأدبي)'
    };
    return map[unitId] || unitId;
  };

  const isUniversity = level.id === 'university' || level.id === 'adv';
  const isSecondary = level.id === 'secondary';
  const isMiddle = level.id === 'middle';
  const isPrimary = level.id === 'primary' || level.id === 'beg';

  const levelTheme = getTheme(level.id as any);

  // Filter lessons if in Middle or Secondary level
  const displayedLessons = level.lessons.filter((lesson) => {
    if (isSecondary) {
      if (secondaryYear === '1AS') {
        const is1as = lesson.id.startsWith('s1as_') || lesson.targetYear === '1AS';
        if (!is1as) return false;
        if (activeSecondaryUnit && !doesLessonMatchUnit(lesson, activeSecondaryUnit)) return false;
        if (secondaryFilter === 'term1') return lesson.category?.includes('الفصل الأول');
        if (secondaryFilter === 'term2') return lesson.category?.includes('الفصل الثاني');
        if (secondaryFilter === 'term3') return lesson.category?.includes('الفصل الثالث') || lesson.category?.includes('نهاية السنة');
        return true;
      }

      if (secondaryYear === '2AS') {
        const is2as = lesson.id.startsWith('s2as_') || lesson.targetYear === '2AS';
        if (!is2as) return false;

        // Strict stream isolation rule
        if (currentSecondaryStream === 'science') {
          const isSci = lesson.targetStream === 'science' || (!lesson.id.includes('lettres') && !lesson.category?.includes('آداب'));
          if (!isSci) return false;
        } else {
          const isLit = lesson.targetStream === 'lettres' || lesson.id.includes('lettres') || lesson.category?.includes('آداب');
          if (!isLit) return false;
        }

        if (activeSecondaryUnit && !doesLessonMatchUnit(lesson, activeSecondaryUnit)) return false;

        if (secondaryFilter === 'term1') return lesson.category?.includes('السداسي الأول') || lesson.category?.includes('الفصل الأول');
        if (secondaryFilter === 'term2') return lesson.category?.includes('السداسي الثاني') || lesson.category?.includes('الفصل الثاني');
        return true;
      }

      if (secondaryYear === '3AS') {
        const is3as = lesson.targetYear === '3AS' || (!lesson.id.startsWith('s1as_') && !lesson.id.startsWith('s2as_'));
        if (!is3as) return false;

        // Strict stream isolation rule
        if (currentSecondaryStream === 'science') {
          const isSci = (lesson.targetStream === 'science' || lesson.id.startsWith('s3as_sci_') || lesson.id.startsWith('s3as_u')) && lesson.targetStream !== 'lettres' && !lesson.id.startsWith('s3as_lit_');
          if (!isSci) return false;
        } else {
          const isLit = lesson.targetStream === 'lettres' || lesson.id.startsWith('s3as_lit_') || lesson.category?.includes('آداب');
          if (!isLit) return false;
        }

        if (activeSecondaryUnit && !doesLessonMatchUnit(lesson, activeSecondaryUnit)) return false;

        if (secondaryFilter === 'term1') return lesson.category?.includes('السداسي الأول') || lesson.category?.includes('الفصل الأول');
        if (secondaryFilter === 'term2') return lesson.category?.includes('السداسي الثاني') || lesson.category?.includes('الفصل الثاني');
        return true;
      }

      if (activeSecondaryUnit && !doesLessonMatchUnit(lesson, activeSecondaryUnit)) return false;
      if (secondaryFilter === '1as') return lesson.id.startsWith('s1as_') || lesson.targetYear === '1AS';
      if (secondaryFilter === '2as') return lesson.id.startsWith('s2as_') || lesson.targetYear === '2AS';
      if (secondaryFilter === '3as') return !lesson.id.startsWith('s1as_') && !lesson.id.startsWith('s2as_');
      if (secondaryFilter === 'term1') return lesson.category?.includes('الفصل الأول') || lesson.category?.includes('السداسي الأول');
      if (secondaryFilter === 'term2') return lesson.category?.includes('الفصل الثاني') || lesson.category?.includes('السداسي الثاني');
      if (secondaryFilter === 'term3') return lesson.category?.includes('الفصل الثالث') || lesson.category?.includes('نهاية السنة');
      return true;
    }

    if (!isMiddle) return true;

    if (middleYear === '1AM') {
      const is1am = lesson.id.startsWith('m1am_') || lesson.targetYear === '1AM';
      if (!is1am) return false;
      if (middleFilter === 'term1') return lesson.category?.includes('الفصل الأول');
      if (middleFilter === 'term2') return lesson.category?.includes('الفصل الثاني');
      if (middleFilter === 'term3') return lesson.category?.includes('الفصل الثالث');
      return true;
    }

    if (middleYear === '2AM') {
      const is2am = lesson.id.startsWith('m2am_') || lesson.targetYear === '2AM';
      if (!is2am) return false;
      if (middleFilter === 'term1') return lesson.category?.includes('الفصل الأول');
      if (middleFilter === 'term2') return lesson.category?.includes('الفصل الثاني');
      if (middleFilter === 'term3') return lesson.category?.includes('الفصل الثالث');
      return true;
    }

    if (middleYear === '3AM') {
      const is3am = lesson.id.startsWith('m3am_') || lesson.targetYear === '3AM';
      if (!is3am) return false;
      if (middleFilter === 'term1') return lesson.category?.includes('الفصل الأول');
      if (middleFilter === 'term2') return lesson.category?.includes('الفصل الثاني');
      if (middleFilter === 'term3') return lesson.category?.includes('الفصل الثالث');
      return true;
    }

    if (middleYear === '4AM') {
      const is4am = lesson.id.startsWith('m4am_') || lesson.targetYear === '4AM';
      if (!is4am) return false;
      if (middleFilter === 'term1') return lesson.category?.includes('الفصل الأول');
      if (middleFilter === 'term2') return lesson.category?.includes('الفصل الثاني');
      if (middleFilter === 'term3') return lesson.category?.includes('الفصل الثالث');
      if (middleFilter === 'bem') return lesson.category?.includes('BEM') || lesson.title.includes('BEM');
      return true;
    }

    if (middleFilter === 'all') return true;
    if (middleFilter === '1am') return lesson.id.startsWith('m1am_') || lesson.targetYear === '1AM';
    if (middleFilter === '2am') return lesson.id.startsWith('m2am_') || lesson.targetYear === '2AM';
    if (middleFilter === '3am') return lesson.id.startsWith('m3am_') || lesson.targetYear === '3AM';
    if (middleFilter === '4am') return lesson.id.startsWith('m4am_') || lesson.targetYear === '4AM';
    if (middleFilter === 'term1') return lesson.category?.includes('الفصل الأول');
    if (middleFilter === 'term2') return lesson.category?.includes('الفصل الثاني');
    if (middleFilter === 'term3') return lesson.category?.includes('الفصل الثالث');
    if (middleFilter === 'bem') return lesson.category?.includes('BEM') || lesson.title.includes('BEM') || (!lesson.id.startsWith('m1am_') && !lesson.id.startsWith('m2am_') && !lesson.id.startsWith('m3am_') && !lesson.id.startsWith('m4am_'));
    return true;
  });

  const yearLessonsCount = isMiddle && middleYear === '1AM'
    ? level.lessons.filter((l) => l.id.startsWith('m1am_') || l.targetYear === '1AM').length
    : isMiddle && middleYear === '2AM'
    ? level.lessons.filter((l) => l.id.startsWith('m2am_') || l.targetYear === '2AM').length
    : isMiddle && middleYear === '3AM'
    ? level.lessons.filter((l) => l.id.startsWith('m3am_') || l.targetYear === '3AM').length
    : isMiddle && middleYear === '4AM'
    ? level.lessons.filter((l) => l.id.startsWith('m4am_') || l.targetYear === '4AM').length
    : isSecondary && secondaryYear === '1AS'
    ? level.lessons.filter((l) => l.id.startsWith('s1as_') || l.targetYear === '1AS').length
    : isSecondary && secondaryYear === '2AS'
    ? level.lessons.filter((l) => (l.id.startsWith('s2as_') || l.targetYear === '2AS') && (currentSecondaryStream === 'science' ? (l.targetStream === 'science' || (!l.id.includes('lettres') && !l.category?.includes('آداب'))) : (l.targetStream === 'lettres' || l.id.includes('lettres') || l.category?.includes('آداب')))).length
    : isSecondary && secondaryYear === '3AS'
    ? level.lessons.filter((l) => (l.targetYear === '3AS' || (!l.id.startsWith('s1as_') && !l.id.startsWith('s2as_'))) && (currentSecondaryStream === 'science' ? (l.targetStream === 'science' || l.id.startsWith('s3as_sci_')) : (l.targetStream === 'lettres' || l.id.startsWith('s3as_lit_')))).length
    : level.lessons.length;

  const headerTitle = isMiddle && middleYear === '1AM'
    ? 'السنة الأولى متوسط (1AM) — My Book of English'
    : isMiddle && middleYear === '2AM'
    ? 'السنة الثانية متوسط (2AM) — My Book of English'
    : isMiddle && middleYear === '3AM'
    ? 'السنة الثالثة متوسط (3AM) — My Book of English'
    : isMiddle && middleYear === '4AM'
    ? 'السنة الرابعة متوسط (4AM) — My Book of English & BEM'
    : isSecondary && secondaryYear === '1AS'
    ? 'السنة الأولى ثانوي (1AS) — At the Crossroads'
    : isSecondary && secondaryYear === '2AS'
    ? (currentSecondaryStream === 'science' ? 'السنة 2 ثانوي — الشعبة العلمية (2AS Science)' : 'السنة 2 ثانوي — الشعبة الأدبية ولغات (2AS Lettres)')
    : isSecondary && secondaryYear === '3AS'
    ? (currentSecondaryStream === 'science' ? 'السنة 3 ثانوي — بكالوريا الشعب العلمية (3AS Science)' : 'السنة 3 ثانوي — بكالوريا الشعب الأدبية ولغات (3AS Lettres)')
    : level.name;

  const headerIcon = isMiddle && middleYear === '1AM'
    ? '🎒'
    : isMiddle && middleYear === '2AM'
    ? '📗'
    : isMiddle && middleYear === '3AM'
    ? '📙'
    : isMiddle && middleYear === '4AM'
    ? '📜'
    : isSecondary && secondaryYear === '1AS'
    ? '📘'
    : isSecondary && secondaryYear === '2AS'
    ? (currentSecondaryStream === 'science' ? '🔬' : '📚')
    : isSecondary && secondaryYear === '3AS'
    ? (currentSecondaryStream === 'science' ? '🔬' : '🏛️')
    : level.icon;

  const headerBadge = isMiddle && middleYear === '1AM'
    ? 'منهاج 1AM المعتمد'
    : isMiddle && middleYear === '2AM'
    ? 'منهاج 2AM المعتمد (2026-2027)'
    : isMiddle && middleYear === '3AM'
    ? 'منهاج 3AM المعتمد (2025-2026)'
    : isMiddle && middleYear === '4AM'
    ? 'منهاج 4AM المعتمد (2025-2026)'
    : isSecondary && secondaryYear === '1AS'
    ? 'منهاج 1AS المعتمد وزارياً'
    : isSecondary && secondaryYear === '2AS'
    ? (currentSecondaryStream === 'science' ? '2AS شعب علمية وتقنية' : '2AS شعب آداب ولغات')
    : isSecondary && secondaryYear === '3AS'
    ? (currentSecondaryStream === 'science' ? '3AS بكالوريا علمية' : '3AS بكالوريا آداب ولغات')
    : levelTheme.badgeLabel;

  const headerDesc = isMiddle && middleYear === '1AM'
    ? 'منهاج السنة الأولى متوسط المعتمد رسمياً للفصول الثلاثة (Files 1-5) من وزارة التربية الوطنية'
    : isMiddle && middleYear === '2AM'
    ? 'منهاج السنة الثانية متوسط المعتمد رسمياً للفصول الثلاثة (Sequences 1-4) من وزارة التربية الوطنية'
    : isMiddle && middleYear === '3AM'
    ? 'منهاج السنة الثالثة متوسط المعتمد رسمياً للفصول الثلاثة (Sequences 1-4) من وزارة التربية الوطنية'
    : isMiddle && middleYear === '4AM'
    ? 'منهاج السنة الرابعة متوسط المعتمد رسمياً للفصول الثلاثة (المقاطع الثلاثة الرسمية والمراجعة النهائية BEM) من وزارة التربية الوطنية'
    : isSecondary && secondaryYear === '1AS'
    ? 'المنهاج السنوي الكامل للسنة 1 ثانوي (الفصول 1، 2، 3) وفق الكتاب الرسمي At the Crossroads وجمل المنهاج الوزاري الـ 67 حرفياً'
    : isSecondary && secondaryYear === '2AS'
    ? (currentSecondaryStream === 'science'
        ? 'المنهاج الرسمي للسنة 2 ثانوي للشعب العلمية (علوم تجريبية، رياضيات، تقني رياضي) — 14 حصة تعليمية عبر 3 وحدات (Signs of the Times, A World of Discovery, Education Matters)'
        : 'المنهاج الرسمي للسنة 2 ثانوي لشعبة الآداب واللغات الأجنبية — 28 حصة تعليمية متخصصة عبر 4 وحدات (Signs of the Time, Make Peace, Waste Not Want Not, Budding Scientist)')
    : isSecondary && secondaryYear === '3AS'
    ? (currentSecondaryStream === 'science'
        ? 'المنهاج الرسمي للسنة 3 ثانوي لبكالوريا الشعب العلمية والتقنية — 9 حصص تعليمية عبر وحدات: الأخلاقيات في المعاملات (Ethics in Business)، علم الفلك (Astronomy)، ومنهجية المقال العلمي وتحضير BAC'
        : 'المنهاج الرسمي للسنة 3 ثانوي لبكالوريا آداب وفلسفة ولغات أجنبية — 8 حصص تعليمية عبر وحدات: الحضارات القديمة (Ancient Civilizations)، الأخلاقيات في المعاملات (Ethics in Business)، ومنهجية المقال الأدبي')
    : level.desc;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 space-y-4 text-right">
      {/* Top Breadcrumb navigation */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0d0d0d] hover:bg-[#141414] text-[#888] hover:text-white border border-[#1f1f1f] text-xs font-serif font-semibold transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 text-[#c5a059]" />
          <span>
            {isMiddle
              ? 'العودة لسنوات التعليم المتوسط (1AM - 4AM)'
              : isSecondary
              ? 'العودة لسنوات التعليم الثانوي (1AS - 3AS)'
              : 'العودة لجميع المراحل الدراسية'}
          </span>
        </button>

        <div className="flex items-center gap-2 flex-wrap">
          {isSecondary && (!secondaryYear || secondaryYear === '1AS') && (
            <button
              onClick={() => setIs1ASModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-emerald-500 text-emerald-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              <span>وثيقة منهاج 1AS الرسمي (وزارة التربية)</span>
            </button>
          )}

          {isSecondary && (!secondaryYear || secondaryYear === '2AS') && (
            <button
              onClick={() => setIs2ASModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-sky-500 text-sky-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-sky-400" />
              <span>وثيقة منهاج 2AS الرسمي (وزارة التربية)</span>
            </button>
          )}

          {isSecondary && (!secondaryYear || secondaryYear === '3AS') && (
            <button
              onClick={() => setIs3ASModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-amber-500 text-amber-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>وثيقة منهاج 3AS الرسمي (New Prospects)</span>
            </button>
          )}

          {isMiddle && (
            <>
              {(!middleYear || middleYear === '1AM') && (
                <button
                  onClick={() => setIs1AMModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-sky-500 text-sky-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5 text-sky-400" />
                  <span>وثيقة منهاج 1AM (وزارة التربية الوطنية)</span>
                </button>
              )}
              {(!middleYear || middleYear === '2AM') && (
                <button
                  onClick={() => setIs2AMModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-emerald-500 text-emerald-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5 text-emerald-400" />
                  <span>وثيقة منهاج 2AM (وزارة التربية الوطنية)</span>
                </button>
              )}
              {(!middleYear || middleYear === '3AM') && (
                <button
                  onClick={() => setIs3AMModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-amber-500 text-amber-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                  <span>وثيقة منهاج 3AM (وزارة التربية الوطنية)</span>
                </button>
              )}
              {(!middleYear || middleYear === '4AM') && (
                <button
                  onClick={() => setIs4AMModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-purple-500 text-purple-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5 text-purple-400" />
                  <span>وثيقة منهاج 4AM (وزارة التربية الوطنية)</span>
                </button>
              )}
            </>
          )}

          {isUniversity && (
            <button
              onClick={onOpenAcademicGuide}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-[#c5a059] text-[#c5a059] hover:text-white text-xs font-serif font-bold transition-all cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>توثيق المنهج الجامعي (CU-Aflou MESRS)</span>
            </button>
          )}
        </div>
      </div>

      {/* Header for the Level */}
      <div
        className={`p-6 rounded-2xl ${levelTheme.cardBg} border ${levelTheme.cardBorder} flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg`}
      >
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-[#141414] border border-[#222] flex items-center justify-center text-3xl shadow-inner shrink-0">
            {headerIcon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-serif font-bold text-white">{headerTitle}</h2>
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg ${levelTheme.badgeStyle}`}>
                {headerBadge}
              </span>
            </div>
            <p className="text-xs text-[#888] mt-1 leading-relaxed max-w-xl">{headerDesc}</p>
          </div>
        </div>

        <div className="text-xs text-[#888] bg-[#080808] px-3.5 py-2 rounded-xl border border-[#1f1f1f] w-fit shrink-0">
          إجمالي الدروس: <span className="text-white font-serif font-bold">{displayedLessons.length}</span> من أصل <span className="text-white font-serif font-bold">{yearLessonsCount}</span>
        </div>
      </div>

      {/* Secondary 1AS Official Syllabus Highlight */}
      {isSecondary && (!secondaryYear || secondaryYear === '1AS') && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/25 to-[#0b1b15]/40 border border-emerald-500/35 text-xs text-emerald-100 leading-relaxed space-y-3 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-serif font-bold text-emerald-300 text-sm">
                    منهاج السنة الأولى من التعليم الثانوي (1AS) — وزارة التربية الوطنية:
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                    جذع مشترك آداب / علوم
                  </span>
                </div>
                <p className="text-emerald-200/80 text-xs leading-relaxed">
                  معد وفق الكتاب المدرسي المعتمد «At the Crossroads» والتوزيع الوزاري الرسمي — يغطي الوحدات الخمس عبر الفصول الثلاثة (Getting Through, Once Upon a Time, Our Findings Show, Eureka, Back to Nature)، ومجموع 67 جملة مرجعية رسمية مدرجة حرفياً مع الترجمة والنطق الصوتي.
                </p>
              </div>
            </div>

            <button
              onClick={() => setIs1ASModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 text-xs font-serif font-bold transition-all w-fit shrink-0 cursor-pointer shadow-sm"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>عرض وثيقة منهاج 1AS الرسمية</span>
            </button>
          </div>

          <div className="pt-2 border-t border-emerald-500/20 flex items-center gap-1.5 overflow-x-auto text-[11px] font-serif font-bold">
            <span className="text-[#888] flex items-center gap-1 ml-1 shrink-0">
              <Filter className="w-3 h-3 text-[#888]" />
              <span>تصفية الفصول:</span>
            </span>
            <button
              onClick={() => {
                setSecondaryFilter('all');
                handleUnitChange(null);
              }}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                secondaryFilter === 'all' && !activeSecondaryUnit
                  ? 'bg-emerald-500 text-black shadow font-bold'
                  : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
              }`}
            >
              جميع الحصص (20 حصة مرجعية)
            </button>
            <button
              onClick={() => {
                setSecondaryFilter('term1');
                handleUnitChange(null);
              }}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                secondaryFilter === 'term1'
                  ? 'bg-emerald-500 text-black shadow font-bold'
                  : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
              }`}
            >
              الفصل الأول (Unit 1 & 2)
            </button>
            <button
              onClick={() => {
                setSecondaryFilter('term2');
                handleUnitChange(null);
              }}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                secondaryFilter === 'term2'
                  ? 'bg-emerald-500 text-black shadow font-bold'
                  : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
              }`}
            >
              الفصل الثاني (Unit 3 & 4)
            </button>
            <button
              onClick={() => {
                setSecondaryFilter('term3');
                handleUnitChange(null);
              }}
              className={`px-3 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                secondaryFilter === 'term3'
                  ? 'bg-emerald-500 text-black shadow font-bold'
                  : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
              }`}
            >
              الفصل الثالث (Unit 5 & المراجعة)
            </button>
          </div>

          {/* 1AS Unit Navigation Bar */}
          <div className="pt-2 border-t border-emerald-500/20 flex items-center gap-1.5 overflow-x-auto text-[11px] font-serif font-bold">
            <span className="text-[#888] flex items-center gap-1 ml-1 shrink-0">
              <Layers className="w-3 h-3 text-[#888]" />
              <span>وحدات 1AS:</span>
            </span>
            <button
              onClick={() => handleUnitChange(null)}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                !activeSecondaryUnit
                  ? 'bg-emerald-500 text-black shadow font-bold'
                  : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
              }`}
            >
              الكل (20)
            </button>
            <button
              onClick={() => handleUnitChange('s1as_unit1')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                activeSecondaryUnit === 's1as_unit1'
                  ? 'bg-emerald-500 text-black shadow font-bold'
                  : 'bg-[#141414] text-emerald-400 hover:text-white border border-emerald-500/30'
              }`}
            >
              Unit 1: Getting Through (4 دروس)
            </button>
            <button
              onClick={() => handleUnitChange('s1as_unit2')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                activeSecondaryUnit === 's1as_unit2'
                  ? 'bg-emerald-500 text-black shadow font-bold'
                  : 'bg-[#141414] text-emerald-400 hover:text-white border border-emerald-500/30'
              }`}
            >
              U2: Our Findings Show (4 دروس)
            </button>
            <button
              onClick={() => handleUnitChange('s1as_unit3')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                activeSecondaryUnit === 's1as_unit3'
                  ? 'bg-emerald-500 text-black shadow font-bold'
                  : 'bg-[#141414] text-emerald-400 hover:text-white border border-emerald-500/30'
              }`}
            >
              U3: Back to Nature (4 دروس)
            </button>
            <button
              onClick={() => handleUnitChange('s1as_unit4')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                activeSecondaryUnit === 's1as_unit4'
                  ? 'bg-emerald-500 text-black shadow font-bold'
                  : 'bg-[#141414] text-emerald-400 hover:text-white border border-emerald-500/30'
              }`}
            >
              U4: Eureka! (4 دروس)
            </button>
            <button
              onClick={() => handleUnitChange('s1as_unit5')}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0 ${
                activeSecondaryUnit === 's1as_unit5'
                  ? 'bg-emerald-500 text-black shadow font-bold'
                  : 'bg-[#141414] text-emerald-400 hover:text-white border border-emerald-500/30'
              }`}
            >
              U5: Business is Business (4 دروس)
            </button>
          </div>
        </div>
      )}

      {/* Secondary 2AS Official Curriculum Highlight & Stream Switcher */}
      {isSecondary && secondaryYear === '2AS' && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-sky-950/30 via-[#0b1622]/50 to-[#080808] border border-sky-500/35 text-xs text-sky-100 leading-relaxed space-y-4 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-serif font-bold text-sky-300 text-sm">
                    منهاج السنة الثانية ثانوي (2AS) — الكتاب المعتمد «Getting Through»:
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-bold ${
                    currentSecondaryStream === 'science'
                      ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}>
                    {currentSecondaryStream === 'science' ? '🔬 شعبة علمية (2AS Science)' : '📚 شعبة أدبية ولغات (2AS Lettres)'}
                  </span>
                </div>
                <p className="text-sky-200/80 text-xs leading-relaxed">
                  {currentSecondaryStream === 'science'
                    ? 'منهاج الشعب العلمية والتقنية المعتمد رسمياً: 14 حصة تعليمية عبر 3 وحدات (Signs of the Times, A World of Discovery, Education Matters) دون أي تداخل مع دروس الشعب الأدبية.'
                    : 'منهاج شعبة الآداب واللغات الأجنبية المعتمد رسمياً: 28 حصة تعليمية كاملة عبر 4 وحدات (Signs of the Time, Make Peace, Waste Not Want Not, Budding Scientist) بـ 400 بطاقة منهجية كاملة.'}
                </p>
              </div>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
              <button
                onClick={() => handleStreamChange(currentSecondaryStream === 'science' ? 'lettres' : 'science')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] text-white border border-[#333] hover:border-sky-400 text-xs font-serif font-bold transition-all cursor-pointer shadow-sm shrink-0"
              >
                <span>{currentSecondaryStream === 'science' ? 'التحويل إلى الشعبة الأدبية (2AS Lettres) 📚' : 'التحويل إلى الشعبة العلمية (2AS Science) 🔬'}</span>
              </button>
              <button
                onClick={() => setIs2ASModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border border-sky-400/40 text-xs font-serif font-bold transition-all cursor-pointer shadow-sm shrink-0"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>عرض وثيقة منهاج 2AS الرسمية</span>
              </button>
            </div>
          </div>

          {/* Unit interactive buttons for 2AS */}
          <div className="pt-2 border-t border-sky-500/20 flex items-center gap-2 overflow-x-auto text-[11px] font-serif">
            <span className="text-[#888] shrink-0 font-bold flex items-center gap-1">
              <Filter className="w-3 h-3 text-[#888]" />
              <span>تصفية الوحدات:</span>
            </span>
            <button
              onClick={() => handleUnitChange(null)}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0 font-bold ${
                !activeSecondaryUnit
                  ? (currentSecondaryStream === 'science' ? 'bg-sky-500 text-black shadow' : 'bg-amber-500 text-black shadow')
                  : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
              }`}
            >
              جميع الوحدات ({currentSecondaryStream === 'science' ? '14 درساً' : '28 درساً'})
            </button>
            {currentSecondaryStream === 'science' ? (
              <>
                <button
                  onClick={() => handleUnitChange('s2as_sci_u1')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's2as_sci_u1'
                      ? 'bg-sky-500 text-black border-sky-500 shadow'
                      : 'bg-sky-950/60 border-sky-500/30 text-sky-300 hover:text-white'
                  }`}
                >
                  Unit 1: Signs of the Times (4 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s2as_sci_u2')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's2as_sci_u2'
                      ? 'bg-sky-500 text-black border-sky-500 shadow'
                      : 'bg-sky-950/60 border-sky-500/30 text-sky-300 hover:text-white'
                  }`}
                >
                  Unit 2: A World of Discovery (5 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s2as_sci_u3')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's2as_sci_u3'
                      ? 'bg-sky-500 text-black border-sky-500 shadow'
                      : 'bg-sky-950/60 border-sky-500/30 text-sky-300 hover:text-white'
                  }`}
                >
                  Unit 3: Education Matters (5 دروس)
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleUnitChange('s2as_lit_u1')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's2as_lit_u1'
                      ? 'bg-amber-500 text-black border-amber-500 shadow'
                      : 'bg-amber-950/60 border-amber-500/30 text-amber-300 hover:text-white'
                  }`}
                >
                  Unit 1: Signs of the Time (7 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s2as_lit_u2')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's2as_lit_u2'
                      ? 'bg-amber-500 text-black border-amber-500 shadow'
                      : 'bg-amber-950/60 border-amber-500/30 text-amber-300 hover:text-white'
                  }`}
                >
                  Unit 2: Make Peace (7 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s2as_lit_u3')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's2as_lit_u3'
                      ? 'bg-amber-500 text-black border-amber-500 shadow'
                      : 'bg-amber-950/60 border-amber-500/30 text-amber-300 hover:text-white'
                  }`}
                >
                  Unit 3: Waste Not, Want Not (7 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s2as_lit_u4')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's2as_lit_u4'
                      ? 'bg-amber-500 text-black border-amber-500 shadow'
                      : 'bg-amber-950/60 border-amber-500/30 text-amber-300 hover:text-white'
                  }`}
                >
                  Unit 4: Budding Scientist (7 دروس)
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Secondary BAC Syllabus Highlight & Stream Switcher */}
      {isSecondary && (!secondaryYear || secondaryYear === '3AS') && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/30 via-[#141414] to-[#080808] border border-amber-500/35 text-xs text-amber-100 leading-relaxed space-y-4 shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-serif font-bold text-amber-300 text-sm">
                    منهاج السنة الثالثة ثانوي (3AS) — الكتاب المعتمد «New Prospects»:
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-bold ${
                    currentSecondaryStream === 'science'
                      ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}>
                    {currentSecondaryStream === 'science' ? '🔬 مسار الشعبة العلمية (علوم تجريبية · رياضيات · تقني رياضي)' : '🏛️ مسار الشعبة الأدبية ولغات (آداب وفلسفة · لغات أجنبية)'}
                  </span>
                </div>
                <p className="text-amber-200/80 text-xs leading-relaxed">
                  {currentSecondaryStream === 'science'
                    ? 'منهاج بكالوريا الشعب العلمية والتقنية: حصص تعليمية متكاملة عبر وحدات: الأخلاقيات في المعاملات (Ethics in Business)، الإشهار وسلامة المستهلك (Safety First)، علم الفلك (Astronomy)، ومنهجية المقال العلمي وتحضير BAC.'
                    : 'منهاج بكالوريا شعبتي الآداب والفلسفة واللغات الأجنبية: حصص أدبية وحضارية عبر وحدات: الحضارات القديمة (Ancient Civilizations)، ومنهجية المقال الأدبي والتحليلي للبكالوريا (BAC Literary Essay).'}
                </p>
              </div>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
              <button
                onClick={() => handleStreamChange(currentSecondaryStream === 'science' ? 'lettres' : 'science')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] text-white border border-[#333] hover:border-amber-400 text-xs font-serif font-bold transition-all cursor-pointer shadow-sm shrink-0"
              >
                <span>{currentSecondaryStream === 'science' ? 'التحويل إلى الشعبة الأدبية ولغات (3AS Lettres) 📚' : 'التحويل إلى الشعبة العلمية (3AS Science) 🔬'}</span>
              </button>
              <button
                onClick={() => setIs3ASModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40 text-xs font-serif font-bold transition-all cursor-pointer shadow-sm shrink-0"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>عرض وثيقة منهاج 3AS الرسمية</span>
              </button>
            </div>
          </div>

          {/* Unit interactive buttons for 3AS */}
          <div className="pt-2 border-t border-amber-500/20 flex items-center gap-2 overflow-x-auto text-[11px] font-serif">
            <span className="text-[#888] shrink-0 font-bold flex items-center gap-1">
              <Filter className="w-3 h-3 text-[#888]" />
              <span>تصفية الوحدات:</span>
            </span>
            <button
              onClick={() => handleUnitChange(null)}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0 font-bold ${
                !activeSecondaryUnit
                  ? 'bg-amber-500 text-black shadow'
                  : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
              }`}
            >
              جميع الوحدات ({currentSecondaryStream === 'science' ? '14 درساً' : '17 درساً'})
            </button>
            {currentSecondaryStream === 'science' ? (
              <>
                <button
                  onClick={() => handleUnitChange('s3as_sci_u1')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's3as_sci_u1'
                      ? 'bg-amber-500 text-black border-amber-500 shadow'
                      : 'bg-amber-950/60 border-amber-500/30 text-amber-300 hover:text-white'
                  }`}
                >
                  Unit 1: Ethics in Business (4 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s3as_sci_u2')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's3as_sci_u2'
                      ? 'bg-teal-500 text-black border-teal-500 shadow'
                      : 'bg-teal-950/60 border-teal-500/30 text-teal-300 hover:text-white'
                  }`}
                >
                  Unit 2: Safety First (4 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s3as_sci_u3')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's3as_sci_u3'
                      ? 'bg-sky-500 text-black border-sky-500 shadow'
                      : 'bg-sky-950/60 border-sky-500/30 text-sky-300 hover:text-white'
                  }`}
                >
                  Unit 3: Astronomy & Solar System (4 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s3as_sci_u4')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's3as_sci_u4'
                      ? 'bg-emerald-500 text-black border-emerald-500 shadow'
                      : 'bg-emerald-950/60 border-emerald-500/30 text-emerald-300 hover:text-white'
                  }`}
                >
                  Unit 4: BAC Scientific Writing (درسان)
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleUnitChange('s3as_lit_u1')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's3as_lit_u1'
                      ? 'bg-orange-500 text-black border-orange-500 shadow'
                      : 'bg-orange-950/60 border-orange-500/30 text-orange-300 hover:text-white'
                  }`}
                >
                  Unit 1: Ancient Civilizations (4 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s3as_lit_u2')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's3as_lit_u2'
                      ? 'bg-amber-500 text-black border-amber-500 shadow'
                      : 'bg-amber-950/60 border-amber-500/30 text-amber-300 hover:text-white'
                  }`}
                >
                  Unit 2: Ethics in Business (4 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s3as_lit_u3')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's3as_lit_u3'
                      ? 'bg-emerald-500 text-black border-emerald-500 shadow'
                      : 'bg-emerald-950/60 border-emerald-500/30 text-emerald-300 hover:text-white'
                  }`}
                >
                  Unit 3: Education in the World (4 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s3as_lit_u4')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's3as_lit_u4'
                      ? 'bg-rose-500 text-black border-rose-500 shadow'
                      : 'bg-rose-950/60 border-rose-500/30 text-rose-300 hover:text-white'
                  }`}
                >
                  Unit 4: Feelings & Emotions (4 دروس)
                </button>
                <button
                  onClick={() => handleUnitChange('s3as_lit_u5')}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer shrink-0 font-bold ${
                    activeSecondaryUnit === 's3as_lit_u5'
                      ? 'bg-purple-500 text-black border-purple-500 shadow'
                      : 'bg-purple-950/60 border-purple-500/30 text-purple-300 hover:text-white'
                  }`}
                >
                  Unit 5: BAC Literary Essay (درس واحد)
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Middle School Official Syllabi Callouts */}
      {isMiddle && (
        <div className="space-y-3">
          {/* 2AM Official Syllabus Highlight Card (shown when in 2AM or no specific year selected) */}
          {(!middleYear || middleYear === '2AM') && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/25 to-[#0b1b15]/40 border border-emerald-500/35 text-xs text-emerald-100 leading-relaxed space-y-3 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-serif font-bold text-emerald-300 text-sm">
                        منهاج السنة الثانية من التعليم المتوسط (2AM) — وزارة التربية الوطنية:
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                        2026 – 2027
                      </span>
                    </div>
                    <p className="text-emerald-200/80 text-xs leading-relaxed">
                      معد وفق الكتاب المدرسي الرسمي للجيل الثالث «My Book of English – Middle School Year Two»، مقسم إلى 04 وحدات (Sequences) عبر الفصول الثلاثة بالمراحل العشر الثابتة وملحقي الأفعال الشاذة والمعجم الثلاثي.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIs2AMModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 text-xs font-serif font-bold transition-all w-fit shrink-0 cursor-pointer shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>عرض وثيقة منهاج 2AM الرسمية</span>
                </button>
              </div>

              {middleYear === '2AM' && (
                <div className="pt-2 border-t border-emerald-500/20 flex items-center gap-1.5 overflow-x-auto text-[11px] font-serif font-bold">
                  <span className="text-[#888] flex items-center gap-1 ml-1">
                    <Filter className="w-3 h-3 text-[#888]" />
                    <span>تصفية الفصول:</span>
                  </span>
                  <button
                    onClick={() => setMiddleFilter('all')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'all'
                        ? 'bg-emerald-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    جميع الوحدات (4 Sequences)
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term1')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term1'
                        ? 'bg-emerald-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الأول
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term2')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term2'
                        ? 'bg-emerald-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الثاني
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term3')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term3'
                        ? 'bg-emerald-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الثالث
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 4AM Official Syllabus Highlight Card (shown when in 4AM or no specific year selected) */}
          {(!middleYear || middleYear === '4AM') && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-950/25 to-[#160b1e]/40 border border-purple-500/35 text-xs text-purple-100 leading-relaxed space-y-3 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-serif font-bold text-purple-300 text-sm">
                        منهاج السنة الرابعة من التعليم المتوسط (4AM) وتحضير BEM — وزارة التربية الوطنية:
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/40 text-[10px] font-bold">
                        2025 – 2026
                      </span>
                    </div>
                    <p className="text-purple-200/80 text-xs leading-relaxed">
                      معد وفق الكتاب المدرسي الرسمي «My Book of English – Middle School Year Four» (الديوان الوطني للمطبوعات المدرسية ONPS)، مقسم إلى 03 مقاطع (Sequences) ومراجعة ختامية لشهادة التعليم المتوسط (BEM) موزعة على 47 حصة تعلمية ومحطات تقويمية.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIs4AMModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 border border-purple-400/40 text-xs font-serif font-bold transition-all w-fit shrink-0 cursor-pointer shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>عرض وثيقة منهاج 4AM الرسمية</span>
                </button>
              </div>

              {middleYear === '4AM' && (
                <div className="pt-2 border-t border-purple-500/20 flex items-center gap-1.5 overflow-x-auto text-[11px] font-serif font-bold">
                  <span className="text-[#888] flex items-center gap-1 ml-1">
                    <Filter className="w-3 h-3 text-[#888]" />
                    <span>تصفية الفصول:</span>
                  </span>
                  <button
                    onClick={() => setMiddleFilter('all')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'all'
                        ? 'bg-purple-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    جميع الحصص (47 حصة)
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term1')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term1'
                        ? 'bg-purple-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الأول (المقطع 1)
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term2')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term2'
                        ? 'bg-purple-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الثاني (المقطع 2)
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term3')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term3'
                        ? 'bg-purple-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الثالث (المقطع 3)
                  </button>
                  <button
                    onClick={() => setMiddleFilter('bem')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'bem'
                        ? 'bg-amber-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-amber-300 hover:text-white border border-amber-500/30'
                    }`}
                  >
                    مراجعة BEM الختامية
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 3AM Official Syllabus Highlight Card (shown when in 3AM or no specific year selected) */}
          {(!middleYear || middleYear === '3AM') && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/25 to-[#1b150b]/40 border border-amber-500/35 text-xs text-amber-100 leading-relaxed space-y-3 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-serif font-bold text-amber-300 text-sm">
                        منهاج السنة الثالثة من التعليم المتوسط (3AM) — وزارة التربية الوطنية:
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold">
                        2025 – 2026
                      </span>
                    </div>
                    <p className="text-amber-200/80 text-xs leading-relaxed">
                      معد وفق الكتاب المدرسي الرسمي «My Book of English – Middle School Year Three» (طبعة ENAG)، مقسم إلى 04 مقاطع (Sequences) عبر الفصول الثلاثة بالمحطات الثماني للدرس ومشاريع الإدماج والتقويم.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIs3AMModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40 text-xs font-serif font-bold transition-all w-fit shrink-0 cursor-pointer shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>عرض وثيقة منهاج 3AM الرسمية</span>
                </button>
              </div>

              {middleYear === '3AM' && (
                <div className="pt-2 border-t border-amber-500/20 flex items-center gap-1.5 overflow-x-auto text-[11px] font-serif font-bold">
                  <span className="text-[#888] flex items-center gap-1 ml-1">
                    <Filter className="w-3 h-3 text-[#888]" />
                    <span>تصفية الفصول:</span>
                  </span>
                  <button
                    onClick={() => setMiddleFilter('all')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'all'
                        ? 'bg-amber-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    جميع المقاطع (4 Sequences)
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term1')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term1'
                        ? 'bg-amber-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الأول
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term2')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term2'
                        ? 'bg-amber-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الثاني
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term3')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term3'
                        ? 'bg-amber-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الثالث
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 1AM Official Syllabus Highlight (shown when in 1AM or no specific year selected) */}
          {(!middleYear || middleYear === '1AM') && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-sky-950/25 to-[#0b131e]/40 border border-sky-500/30 text-xs text-sky-100 leading-relaxed space-y-3 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-serif font-bold text-sky-300 text-sm block mb-0.5">
                      منهاج السنة الأولى من التعليم المتوسط (1AM) — وزارة التربية الوطنية:
                    </span>
                    <p className="text-sky-200/80 text-xs leading-relaxed">
                      مبني على الكتاب المدرسي المعتمد «My Book of English – AM1 (الجيل الثاني)»، مقسم إلى 05 ملفات تعليمية تغطي الفصول الثلاثة بكفاءاتها الأساسية وتسلسلاتها وطرائق تقويمها الرسمية.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIs1AMModalOpen(true)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border border-sky-400/40 text-xs font-serif font-bold transition-all w-fit shrink-0 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>عرض نص المنهاج الرسمي (1AM)</span>
                </button>
              </div>

              {middleYear === '1AM' && (
                <div className="pt-2 border-t border-sky-500/20 flex items-center gap-1.5 overflow-x-auto text-[11px] font-serif font-bold">
                  <span className="text-[#888] flex items-center gap-1 ml-1">
                    <Filter className="w-3 h-3 text-[#888]" />
                    <span>تصفية الفصول:</span>
                  </span>
                  <button
                    onClick={() => setMiddleFilter('all')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'all'
                        ? 'bg-sky-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    جميع الملفات (5 Files)
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term1')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term1'
                        ? 'bg-sky-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الأول
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term2')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term2'
                        ? 'bg-sky-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الثاني
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term3')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term3'
                        ? 'bg-sky-500 text-black shadow font-bold'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الثالث
                  </button>
                </div>
              )}

              {/* General Middle School Filter Tabs (only when no specific year is selected) */}
              {!middleYear && (
                <div className="pt-2 border-t border-sky-500/20 flex items-center gap-1.5 overflow-x-auto text-[11px] font-serif font-bold">
                  <span className="text-[#888] flex items-center gap-1 ml-1">
                    <Filter className="w-3 h-3 text-[#888]" />
                    <span>تصفية:</span>
                  </span>
                  <button
                    onClick={() => setMiddleFilter('all')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'all'
                        ? 'bg-sky-500 text-black shadow'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الكل ({level.lessons.length})
                  </button>
                  <button
                    onClick={() => setMiddleFilter('4am')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === '4am'
                        ? 'bg-purple-500 text-black shadow'
                        : 'bg-[#141414] text-purple-400 hover:text-white border border-purple-500/30'
                    }`}
                  >
                    السنة الرابعة متوسط (4AM) — BEM
                  </button>
                  <button
                    onClick={() => setMiddleFilter('3am')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === '3am'
                        ? 'bg-amber-500 text-black shadow'
                        : 'bg-[#141414] text-amber-400 hover:text-white border border-amber-500/30'
                    }`}
                  >
                    السنة الثالثة متوسط (3AM) — 04 مقاطع
                  </button>
                  <button
                    onClick={() => setMiddleFilter('2am')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === '2am'
                        ? 'bg-emerald-500 text-black shadow'
                        : 'bg-[#141414] text-emerald-400 hover:text-white border border-emerald-500/30'
                    }`}
                  >
                    السنة الثانية متوسط (2AM) — 04 وحدات
                  </button>
                  <button
                    onClick={() => setMiddleFilter('1am')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === '1am'
                        ? 'bg-[#c5a059] text-black shadow'
                        : 'bg-[#141414] text-[#c5a059] hover:text-white border border-[#c5a059]/30'
                    }`}
                  >
                    السنة الأولى متوسط (1AM) — 05 ملفات
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term1')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term1'
                        ? 'bg-sky-500 text-black shadow'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الأول
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term2')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term2'
                        ? 'bg-sky-500 text-black shadow'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الثاني
                  </button>
                  <button
                    onClick={() => setMiddleFilter('term3')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'term3'
                        ? 'bg-sky-500 text-black shadow'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    الفصل الثالث
                  </button>
                  <button
                    onClick={() => setMiddleFilter('bem')}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      middleFilter === 'bem'
                        ? 'bg-sky-500 text-black shadow'
                        : 'bg-[#141414] text-[#aaa] hover:text-white border border-[#222]'
                    }`}
                  >
                    مواقف التواصل العام و BEM
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Primary Highlight */}
      {isPrimary && (
        <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200 leading-relaxed flex items-start gap-3">
          <span className="text-lg shrink-0">🌱</span>
          <div>
            <span className="font-serif font-bold text-amber-300 block mb-0.5">
              الطور الابتدائي والتأسيسي:
            </span>
            مسار ممتع ومتدرج يركز على الحروف والأرقام والألوان وأدوات المدرسة والعائلة والحيوانات، مع صور وأصوات وأزرار واضحة مناسبة للطفل.
          </div>
        </div>
      )}

      {/* University Units Section with Requested Filter Bar and Specialization Separation */}
      {isUniversity ? (
        <UniversityUnitsSection
          data={data}
          activeProfile={activeProfile}
          onSelectLesson={onSelectLesson}
          onOpenAcademicGuide={onOpenAcademicGuide}
          onRewardStudent={onRewardStudent}
        />
      ) : (
        <div className="space-y-4">
          {/* Active Secondary Unit Filter Indicator Banner */}
          {isSecondary && activeSecondaryUnit && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-gradient-to-r from-[#141414] to-[#1a1612] border border-[#c5a059]/30 text-xs shadow-md">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#c5a059] animate-pulse shrink-0" />
                <span className="text-[#888]">تصفية نشطة للوحدة:</span>
                <span className="font-serif font-bold text-white text-xs sm:text-sm">
                  {getSecondaryUnitName(activeSecondaryUnit)}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#c5a059]/20 text-[#c5a059] font-bold text-[11px]">
                  {displayedLessons.length} حصة
                </span>
              </div>
              <button
                onClick={() => handleUnitChange(null)}
                className="text-xs text-[#c5a059] hover:text-white font-bold px-3 py-1 rounded-lg bg-[#222] hover:bg-[#333] border border-[#444] transition-all cursor-pointer flex items-center gap-1"
              >
                <span>عرض جميع وحدات الشعبة</span>
                <span className="text-sm">✕</span>
              </button>
            </div>
          )}

          {/* Empty State */}
          {displayedLessons.length === 0 ? (
            <div className="text-center py-12 p-6 rounded-2xl bg-[#0d0d0d] border border-[#222]">
              <span className="text-4xl mb-3 block">🔍</span>
              <h3 className="font-serif font-bold text-white text-base mb-1.5">
                لا توجد دروس مطابقة للتصفية الحالية
              </h3>
              <p className="text-xs text-[#888] mb-4 max-w-md mx-auto">
                يرجى تجربة اختيار وحدة أخرى أو إلغاء التصفية لعرض جميع دروس هذا المستوى والشعبة.
              </p>
              <button
                onClick={() => {
                  handleUnitChange(null);
                  setSecondaryFilter('all');
                }}
                className="px-4 py-2 rounded-xl bg-[#c5a059] hover:bg-[#d5b069] text-black font-serif font-bold text-xs transition-all cursor-pointer shadow-md"
              >
                إظهار جميع دروس هذه المرحلة
              </button>
            </div>
          ) : (
            /* Lesson Grid for Middle, Secondary, and other levels */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {displayedLessons.map((lesson, idx) => {
            const key = `${level.id}_${lesson.id}`;
            const progress = data.progress[key] || { completed: false, masteredCardIds: [] };
            const masteredCount = progress.masteredCardIds?.length || 0;
            const totalCards = lesson.items.length;
            const isDone = progress.completed;
            const pct = Math.round((masteredCount / totalCards) * 100);

            return (
              <div
                key={lesson.id}
                onClick={() => onSelectLesson(lesson)}
                className={`group relative overflow-hidden rounded-2xl p-5 transition-all duration-200 border cursor-pointer ${levelTheme.cardBg} ${levelTheme.cardBorder} ${levelTheme.cardHoverBorder} hover:-translate-y-0.5 shadow-md`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#141414] border border-[#222] flex items-center justify-center text-xl shrink-0 group-hover:border-[#c5a059]/40 transition-colors shadow-inner">
                      {lesson.icon || '📖'}
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                        <span className="text-[10px] font-serif font-bold px-2 py-0.5 rounded bg-[#161616] text-[#888] border border-[#222]">
                          الدرس {idx + 1}
                        </span>
                        {lesson.category && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${levelTheme.badgeStyle}`}>
                            {lesson.category}
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm md:text-base font-serif font-bold text-white group-hover:text-[#c5a059] transition-colors line-clamp-1">
                        {lesson.name}
                      </h3>

                      <p className="text-xs text-[#888] mt-1 line-clamp-2 leading-relaxed">
                        {lesson.description}
                      </p>

                      {lesson.academicModule && (
                        <div className="mt-2 text-[10px] text-[#c5a059] font-medium flex items-center gap-1 bg-[#080808] px-2.5 py-1 rounded-lg border border-[#1f1f1f] w-fit font-mono">
                          <BookMarked className="w-3 h-3 text-[#c5a059]" />
                          <span className="truncate max-w-[220px]">{lesson.academicModule}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 pt-1">
                    {isDone ? (
                      <div
                        className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-sm"
                        title="مكتمل"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    ) : masteredCount > 0 ? (
                      <div
                        className="w-8 h-8 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/30 flex items-center justify-center text-[#c5a059]"
                        title="قيد التعلم"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-[#141414] border border-[#222] flex items-center justify-center text-[#666] group-hover:text-black group-hover:bg-[#c5a059] group-hover:border-[#c5a059] transition-all">
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4 pt-3 border-t border-[#1a1a1a] flex items-center justify-between text-[11px] text-[#666]">
                  <span>{totalCards} بطاقة تعليمية</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 bg-[#141414] rounded-full overflow-hidden border border-[#222]">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: levelTheme.accentColor
                        }}
                      />
                    </div>
                    <span className="font-serif font-bold text-[#c5a059]">{pct}%</span>
                  </div>
                </div>
              </div>
            );
          })}
            </div>
          )}
        </div>
      )}

      {/* Official 1AM Curriculum Modal */}
      <Middle1AMCurriculumModal
        isOpen={is1AMModalOpen}
        onClose={() => setIs1AMModalOpen(false)}
      />

      {/* Official 2AM Curriculum Modal */}
      <Middle2AMCurriculumModal
        isOpen={is2AMModalOpen}
        onClose={() => setIs2AMModalOpen(false)}
      />

      {/* Official 3AM Curriculum Modal */}
      <Middle3AMCurriculumModal
        isOpen={is3AMModalOpen}
        onClose={() => setIs3AMModalOpen(false)}
      />

      {/* Official 4AM Curriculum Modal */}
      <Middle4AMCurriculumModal
        isOpen={is4AMModalOpen}
        onClose={() => setIs4AMModalOpen(false)}
      />

      {/* Official 1AS Curriculum Modal */}
      <Secondary1ASCurriculumModal
        isOpen={is1ASModalOpen}
        onClose={() => setIs1ASModalOpen(false)}
      />

      {/* Official 2AS Curriculum Modal */}
      <Secondary2ASCurriculumModal
        isOpen={is2ASModalOpen}
        onClose={() => setIs2ASModalOpen(false)}
      />

      {/* Official 3AS Curriculum Modal */}
      <Secondary3ASCurriculumModal
        isOpen={is3ASModalOpen}
        onClose={() => setIs3ASModalOpen(false)}
      />
    </div>
  );
};

