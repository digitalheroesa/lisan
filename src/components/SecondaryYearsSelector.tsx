import React, { useState } from 'react';
import { StoredData, StudentProfile, SecondarySchoolYear } from '../types';
import { secondary1ASLessons } from '../data/secondary1ASCurriculum';
import { secondary2ASUnit1Lessons } from '../data/secondary2ASCurriculum';
import { secondary2ASUnit1LettresLessons } from '../data/secondary2ASUnit1LettresCurriculum';
import { secondary2ASUnit2Lessons } from '../data/secondary2ASUnit2Curriculum';
import { secondary2ASUnit2LettresLessons } from '../data/secondary2ASUnit2LettresCurriculum';
import { secondary2ASUnit3Lessons } from '../data/secondary2ASUnit3Curriculum';
import { secondary2ASUnit3LettresLessons } from '../data/secondary2ASUnit3LettresCurriculum';
import { secondary2ASUnit4LettresLessons } from '../data/secondary2ASUnit4LettresCurriculum';
import { secondary3ASUnit1Lessons, secondary3ASUnit1SciLessons } from '../data/secondary3ASUnit1Curriculum';
import { secondary3ASUnit2Lessons, secondary3ASUnit2SciLessons } from '../data/secondary3ASUnit2Curriculum';
import { secondary3ASUnit3Lessons, secondary3ASUnit3SciLessons } from '../data/secondary3ASUnit3Curriculum';
import { secondary3ASUnit1LettresLessons } from '../data/secondary3ASUnit1LettresCurriculum';
import { secondary3ASUnit2LettresLessons } from '../data/secondary3ASUnit2LettresCurriculum';
import { secondary3ASUnit3LettresLessons } from '../data/secondary3ASUnit3LettresCurriculum';
import { secondary3ASUnit4LettresLessons } from '../data/secondary3ASUnit4LettresCurriculum';
import { secondaryLessons } from '../data/secondaryData';
import { specializedLessons } from '../data/curriculumData';
import { Secondary1ASCurriculumModal } from './Secondary1ASCurriculumModal';
import { Secondary2ASCurriculumModal } from './Secondary2ASCurriculumModal';
import { Secondary3ASCurriculumModal } from './Secondary3ASCurriculumModal';
import { SecondaryUnitsSection } from './SecondaryUnitsSection';
import {
  ChevronRight,
  ChevronLeft,
  BookOpen,
  FileText,
  CheckCircle,
  Clock,
  Sparkles,
  Layers,
  GraduationCap,
  Award,
  FlaskConical,
  BookA
} from 'lucide-react';

interface SecondaryYearsSelectorProps {
  data: StoredData;
  activeProfile?: StudentProfile | null;
  initialStream?: 'science' | 'lettres' | null;
  onSelectYear: (year: SecondarySchoolYear, stream?: 'science' | 'lettres', unitFilter?: string) => void;
  onBack: () => void;
  onOpenAcademicGuide?: () => void;
}

interface SecondaryYearCardDef {
  id: SecondarySchoolYear;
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

interface SecondaryUnitCardDef {
  id: string;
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
}

interface SecondaryStreamCardDef {
  id: 'science' | 'lettres';
  numeral: string;
  name: string;
  badge: string;
  badgeColor: string;
  accentColor: string;
  icon: string;
  academicRef: string;
  desc: string;
}

type NavLayer = 'years' | 'streams' | 'subjects';

export const SecondaryYearsSelector: React.FC<SecondaryYearsSelectorProps> = ({
  data,
  activeProfile,
  initialStream,
  onSelectYear,
  onBack,
  onOpenAcademicGuide
}) => {
  const [navLayer, setNavLayer] = useState<NavLayer>('years');
  const [selectedYear, setSelectedYear] = useState<'1AS' | '2AS' | '3AS' | null>(null);
  const [selectedStream, setSelectedStream] = useState<'science' | 'lettres' | null>(() => {
    if (initialStream) return initialStream;
    if (activeProfile?.secondaryStream) {
      if (['exp_sciences', 'math', 'tech_math'].includes(activeProfile.secondaryStream)) return 'science';
      if (['arts_philosophy', 'foreign_languages'].includes(activeProfile.secondaryStream)) return 'lettres';
    }
    return null;
  });
  const [is1ASModalOpen, setIs1ASModalOpen] = useState(false);
  const [is2ASModalOpen, setIs2ASModalOpen] = useState(false);
  const [is3ASModalOpen, setIs3ASModalOpen] = useState(false);

  // 1AS stats
  const total1ASLessons = secondary1ASLessons.length;
  const total1ASCards = secondary1ASLessons.reduce((acc, l) => acc + l.items.length, 0);
  let completed1AS = 0;
  secondary1ASLessons.forEach((l) => {
    if (data.progress[`secondary_${l.id}`]?.completed) completed1AS++;
  });

  // 3AS stats (Official 3AS Units Science + Lettres)
  const bacSciLessons = [
    ...secondary3ASUnit1SciLessons,
    ...secondary3ASUnit2SciLessons,
    ...secondary3ASUnit3SciLessons,
    ...secondaryLessons.filter((l) => (l.targetStream === 'science' || l.id.startsWith('s3as_sci_')) && l.id !== 's3as_sci_astronomy_solar')
  ];
  const bacLettresLessons = [
    ...secondary3ASUnit1LettresLessons,
    ...secondary3ASUnit2LettresLessons,
    ...secondary3ASUnit3LettresLessons,
    ...secondary3ASUnit4LettresLessons,
    ...secondaryLessons.filter((l) => (l.targetStream === 'lettres' || l.id.startsWith('s3as_lit_')) && l.id !== 's3as_lit_ancient_civilizations')
  ];
  const all3ASLessons = [...bacSciLessons, ...bacLettresLessons];
  const total3ASLessons = all3ASLessons.length;
  const total3ASCards = all3ASLessons.reduce((acc, l) => acc + l.items.length, 0);
  let completed3AS = 0;
  all3ASLessons.forEach((l) => {
    if (data.progress[`secondary_${l.id}`]?.completed) completed3AS++;
  });

  // 3AS Stream-specific Units Definitions (Middle School Card Pattern)
  const units3ASSci: SecondaryUnitCardDef[] = [
    {
      id: 'u1_ethics',
      numeral: '٠١',
      name: 'الوحدة الأولى: Ill-Gotten Gains Never Prosper (Ethics in Business)',
      badge: 'السداسي الأول • 3AS شعب علمية • بكالوريا رسمية',
      badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      accentColor: '#f59e0b',
      icon: '⚖️',
      academicRef: 'الكتاب المدرسي New Prospects — Unit 1: Ethics in Business',
      desc: 'أخلاقيات المعاملات التجارية والمالية، مكافحة الرشوة والاحتيال المالي، مخاطر تزييف السلع والأدوية، القوانين والتشريعات، حماية المبلغين عن الفساد، وتحضير مواضيع البكالوريا الرسمية.',
      lessonsCount: secondary3ASUnit1SciLessons.length,
      totalCards: secondary3ASUnit1SciLessons.reduce((acc, l) => acc + l.items.length, 0),
      completedCount: secondary3ASUnit1SciLessons.filter((l) => data.progress[`secondary_${l.id}`]?.completed).length
    },
    {
      id: 'u2_safety',
      numeral: '٠٢',
      name: 'الوحدة الثانية: Safety First (Advertising, Consumers and Safety)',
      badge: 'السداسي الأول • 3AS شعب علمية • بكالوريا رسمية',
      badgeColor: 'bg-teal-500/15 text-teal-400 border-teal-500/30',
      accentColor: '#14b8a6',
      icon: '🛡️',
      academicRef: 'الكتاب المدرسي New Prospects — Unit 2: Safety First',
      desc: 'الإشهار وسلوك المستهلك وسلامة المنتجات الغذائية والدوائية، ملصقات المكونات والتحذيرات، مكافحة الغش والإعلانات المضللة، وحماية المستهلك.',
      lessonsCount: secondary3ASUnit2SciLessons.length,
      totalCards: secondary3ASUnit2SciLessons.reduce((acc, l) => acc + l.items.length, 0),
      completedCount: secondary3ASUnit2SciLessons.filter((l) => data.progress[`secondary_${l.id}`]?.completed).length
    },
    {
      id: 'u3_astronomy',
      numeral: '٠٣',
      name: 'الوحدة الثالثة: It\'s a Giant Leap for Mankind (Astronomy and the Solar System)',
      badge: 'السداسي الثاني • 3AS شعب علمية • بكالوريا رسمية',
      badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      accentColor: '#0ea5e9',
      icon: '🪐',
      academicRef: 'الكتاب المدرسي New Prospects — Unit 3: Astronomy and the Solar System',
      desc: 'المصطلحات الفلكية الأساسية (10 مصطلحات)، بنك الجمل الفلكية والفلسفية الشامل (35 جملة)، نصوص وأسئلة البكالوريا حول رحلة أبولو 11 ومقولة كارل ساغان، ومواضيع التعبير الكتابي المقررة.',
      lessonsCount: secondary3ASUnit3SciLessons.length,
      totalCards: secondary3ASUnit3SciLessons.reduce((acc, l) => acc + l.items.length, 0),
      completedCount: secondary3ASUnit3SciLessons.filter((l) => data.progress[`secondary_${l.id}`]?.completed).length
    },
    {
      id: 'u4_writing',
      numeral: '٠٤',
      name: 'الوحدة الرابعة: BAC Scientific Essay Writing & Exam Preparation',
      badge: '3AS شعب علمية • منهجية تحرير المقال العلمي',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#10b981',
      icon: '✍️',
      academicRef: 'دليل امتحان شهادة البكالوريا (الديوان الوطني للامتحانات والمسابقات ONEC)',
      desc: 'خطوات صياغة فقرة ومقال البكالوريا للشعب العلمية، الروابط المنطقية الحجاجية، تقنيات أسئلة الفهم، ونماذج التقييم الوزاري المعتمد.',
      lessonsCount: 2,
      totalCards: (secondaryLessons.find((l) => l.id === 's3as_sci_writing_bac_essay')?.items.length || 2) +
        (secondaryLessons.find((l) => l.id === 's3as_sci_bac_exam_prep')?.items.length || 2),
      completedCount: [
        data.progress['secondary_s3as_sci_writing_bac_essay']?.completed,
        data.progress['secondary_s3as_sci_bac_exam_prep']?.completed
      ].filter(Boolean).length
    }
  ];

  const units3ASLettres: SecondaryUnitCardDef[] = [
    {
      id: 'u1_civilizations',
      numeral: '٠١',
      name: 'الوحدة الأولى: Exploring the Past (Ancient Civilizations)',
      badge: 'السداسي الأول • 3AS شعبة آداب وفلسفة ولغات أجنبية • بكالوريا رسمية',
      badgeColor: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
      accentColor: '#f97316',
      icon: '🏛️',
      academicRef: 'الكتاب المدرسي New Prospects — Unit 1: Ancient Civilizations',
      desc: 'المصطلحات الحضارية والأثرية الأساسية (10 مصطلحات)، بنك الجمل التاريخية والتحليلية الشامل (35 جملة)، نصوص وأسئلة البكالوريا حول ملتقى الحضارات بالجزائر ومقولة ماركوس غارفي، ومواضيع التعبير المقررة.',
      lessonsCount: secondary3ASUnit1LettresLessons.length,
      totalCards: secondary3ASUnit1LettresLessons.reduce((acc, l) => acc + l.items.length, 0),
      completedCount: secondary3ASUnit1LettresLessons.filter((l) => data.progress[`secondary_${l.id}`]?.completed).length
    },
    {
      id: 'u2_ethics',
      numeral: '٠٢',
      name: 'الوحدة الثانية: Ill-Gotten Gains Never Prosper (Ethics in Business)',
      badge: 'السداسي الأول • 3AS شعبة آداب وفلسفة ولغات أجنبية • بكالوريا رسمية',
      badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      accentColor: '#f59e0b',
      icon: '⚖️',
      academicRef: 'الكتاب المدرسي New Prospects — Unit 2: Ethics in Business',
      desc: 'المصطلحات العشرة في أخلاقيات الأعمال ومكافحة التزييف، بنك الجمل التأسيسية والتحليلية (35 جملة)، نصوص وأسئلة البكالوريا الرسمية حول جريمة التزييف في القرن 21، تفكيك مقولة الصدق، ومواضيع التعبير المقررة.',
      lessonsCount: secondary3ASUnit2LettresLessons.length,
      totalCards: secondary3ASUnit2LettresLessons.reduce((acc, l) => acc + l.items.length, 0),
      completedCount: secondary3ASUnit2LettresLessons.filter((l) => data.progress[`secondary_${l.id}`]?.completed).length
    },
    {
      id: 'u3_schools',
      numeral: '٠٣',
      name: 'الوحدة الثالثة: Schools: Different and Alike (Education in the World)',
      badge: 'السداسي الثاني • 3AS شعبة آداب وفلسفة ولغات أجنبية • بكالوريا رسمية',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#10b981',
      icon: '🎓',
      academicRef: 'الكتاب المدرسي New Prospects — Unit 3: Education in the World',
      desc: 'المصطلحات العشرة في الأنظمة التعليمية والمناهج، بنك الجمل التأسيسية والتحليلية الشامل (35 جملة)، نصوص البكالوريا حول مقارنة التعليم الثانوي والجامعي ومقولة مالكوم إكس، ومواضيع التعبير المقررة.',
      lessonsCount: secondary3ASUnit3LettresLessons.length,
      totalCards: secondary3ASUnit3LettresLessons.reduce((acc, l) => acc + l.items.length, 0),
      completedCount: secondary3ASUnit3LettresLessons.filter((l) => data.progress[`secondary_${l.id}`]?.completed).length
    },
    {
      id: 'u4_family',
      numeral: '٠٤',
      name: 'الوحدة الرابعة: We Are a Family (Feelings, Emotions & Humour)',
      badge: 'السداسي الثاني • 3AS شعبة آداب وفلسفة ولغات أجنبية • بكالوريا رسمية',
      badgeColor: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
      accentColor: '#f43f5e',
      icon: '❤️',
      academicRef: 'الكتاب المدرسي New Prospects — Unit 4: Feelings, Emotions and Humour',
      desc: 'المصطلحات العشرة في العواطف والروابط الأسرية والفكاهة، بنك الجمل التأسيسية والتحليلية الشامل (35 جملة)، نصوص وأسئلة البكالوريا حول جوهر العائلة والعزلة المعاصرة، ومقولة جورج سانتايانا، ومواضيع التعبير المقررة.',
      lessonsCount: secondary3ASUnit4LettresLessons.length,
      totalCards: secondary3ASUnit4LettresLessons.reduce((acc, l) => acc + l.items.length, 0),
      completedCount: secondary3ASUnit4LettresLessons.filter((l) => data.progress[`secondary_${l.id}`]?.completed).length
    },
    {
      id: 'u5_writing',
      numeral: '٠٥',
      name: 'الوحدة الخامسة: BAC Literary Essay & Critical Analysis (منهجية المقال الأدبي)',
      badge: '3AS آداب ولغات • التعبير الكتابي الحجاجي المتقدم',
      badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
      accentColor: '#a855f7',
      icon: '🖋️',
      academicRef: 'دليل بكالوريا شعبتي الآداب والفلسفة واللغات الأجنبية (ONEC)',
      desc: 'تقنيات تحرير المقال الحجاجي والمقارن (Argumentative & Expository Essay)، صياغة الأطروحة (Thesis Statement)، واستخدام أدوات الربط البلاغية والأساليب الأدبية.',
      lessonsCount: 1,
      totalCards: secondaryLessons.find((l) => l.id === 's3as_lit_writing_bac_essay')?.items.length || 2,
      completedCount: data.progress['secondary_s3as_lit_writing_bac_essay']?.completed ? 1 : 0
    }
  ];

  // 2AS stats (Getting Through: 14 Science + 28 Lettres = 42 lessons)
  const all2ASLessons = [
    ...secondary2ASUnit1Lessons,
    ...secondary2ASUnit1LettresLessons,
    ...secondary2ASUnit2Lessons,
    ...secondary2ASUnit2LettresLessons,
    ...secondary2ASUnit3Lessons,
    ...secondary2ASUnit3LettresLessons,
    ...secondary2ASUnit4LettresLessons
  ];
  const total2ASLessons = all2ASLessons.length;
  const total2ASCards = all2ASLessons.reduce((acc, l) => acc + l.items.length, 0);
  let completed2AS = 0;
  all2ASLessons.forEach((l) => {
    if (data.progress[`secondary_${l.id}`]?.completed) completed2AS++;
  });

  const years: SecondaryYearCardDef[] = [
    {
      id: '1AS',
      numeral: '٠١',
      name: 'الأولى ثانوي — جذع مشترك (1AS)',
      badge: 'المنهاج الوزاري المعتمد (الفصول 1، 2، 3)',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#10b981',
      icon: '📘',
      academicRef: 'الكتاب المدرسي At the Crossroads (الديوان الوطني ONPS)',
      desc: 'منهاج السنة 1 ثانوي الرسمي كاملاً: الفصول الثلاثة (Units 1 - 5)، جمل المنهاج الوزاري الـ 200 حرفياً (شعبتا الآداب والعلوم)، تكنولوجيا الاتصال، الصحافة، البيئة، الأدب والسير الذاتية',
      lessonsCount: total1ASLessons,
      totalCards: total1ASCards,
      completedCount: completed1AS,
      isReady: true
    },
    {
      id: '2AS',
      numeral: '٠٢',
      name: 'الثانية ثانوي (2AS)',
      badge: 'مرحلة التخصص والشعب',
      badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      accentColor: '#0ea5e9',
      icon: '📗',
      academicRef: 'الكتاب المدرسي Getting Through (وزارة التربية الوطنية)',
      desc: 'السنة الثانية ثانوي — التوجيه نحو الشعب العلمية (2AS Science) والشعب الأدبية (2AS Lettres) والمواد التخصصية',
      lessonsCount: total2ASLessons,
      totalCards: total2ASCards,
      completedCount: completed2AS,
      isReady: true
    },
    {
      id: '3AS',
      numeral: '٠٣',
      name: 'الثالثة ثانوي (3AS)',
      badge: 'التحضير الرسمي للبكالوريا',
      badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      accentColor: '#f59e0b',
      icon: '🎯',
      academicRef: 'الكتاب المدرسي New Prospects (الديوان الوطني ONPS)',
      desc: 'السنة الثالثة ثانوي — التحضير لشهادة البكالوريا للشعب العلمية (3AS Science) والشعب الأدبية (3AS Lettres)',
      lessonsCount: total3ASLessons,
      totalCards: total3ASCards,
      completedCount: completed3AS,
      isReady: true
    }
  ];

  // Streams definitions for 2AS and 3AS
  const getStreamsForYear = (year: '2AS' | '3AS'): SecondaryStreamCardDef[] => [
    {
      id: 'science',
      numeral: '٠١',
      name: year === '2AS' ? 'شعبة علمية (2AS Science)' : 'مسار الشعبة العلمية (3AS Science)',
      badge: year === '2AS' ? 'مسار العلوم والتكنولوجيا' : 'علوم تجريبية · رياضيات · تقني رياضي',
      badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      accentColor: '#0ea5e9',
      icon: '🔬',
      academicRef: year === '2AS' ? 'منهاج وزارة التربية — 2AS Science' : 'منهاج وزارة التربية — 3AS Science (BAC)',
      desc: 'تشمل فروع: علوم تجريبية، رياضيات، تقني رياضي (هندسة ميكانيكية، كهربائية، مدنية، طرائق)، وتسيير واقتصاد'
    },
    {
      id: 'lettres',
      numeral: '٠٢',
      name: year === '2AS' ? 'شعبة أدبية (2AS Lettres)' : 'مسار الشعبة الأدبية ولغات (3AS Lettres)',
      badge: year === '2AS' ? 'مسار الآداب واللغات' : 'آداب وفلسفة · لغات أجنبية',
      badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      accentColor: '#f59e0b',
      icon: '📚',
      academicRef: year === '2AS' ? 'منهاج وزارة التربية — 2AS Lettres' : 'منهاج وزارة التربية — 3AS Lettres (BAC)',
      desc: 'تشمل فروع: آداب وفلسفة، ولغات أجنبية (اللغة الإنجليزية، الفرنسية، الإسبانية، الألمانية، الإيطالية)'
    }
  ];

  // Handle clicking on a year card
  const handleYearClick = (yearId: SecondarySchoolYear) => {
    if (yearId === '1AS') {
      onSelectYear('1AS');
    } else {
      setSelectedYear(yearId);
      setNavLayer('streams');
    }
  };

  // Handle clicking on a stream card
  const handleStreamClick = (streamId: 'science' | 'lettres') => {
    setSelectedStream(streamId);
    setNavLayer('subjects');
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 space-y-6 text-right">
      {/* ------------------------------------------------------------- */}
      {/* LAYER 1: السنوات (1AS, 2AS, 3AS) */}
      {/* ------------------------------------------------------------- */}
      {navLayer === 'years' && (
        <>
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
                onClick={() => setIs1ASModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] border border-[#2a2a2a] hover:border-emerald-500 text-emerald-400 hover:text-white text-xs font-serif font-bold transition-all cursor-pointer shadow-sm"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-400" />
                <span>وثيقة منهاج 1AS الرسمي (وزارة التربية)</span>
              </button>
            </div>
          </div>

          {/* Section Header */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0d1620] via-[#091017] to-[#0d0d0d] border border-emerald-500/30 shadow-xl relative overflow-hidden">
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#10241b] border border-emerald-500/40 flex items-center justify-center text-3xl shadow-inner shrink-0">
                  🎯
                </div>
                <div>
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-bold text-emerald-300 mb-1">
                    <span>مرحلة التعليم الثانوي — وزارة التربية الوطنية</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-serif font-bold text-white">
                    المستوى الثانوي (Secondary School — 1AS - 3AS)
                  </h2>
                  <p className="text-xs md:text-sm text-[#999] mt-1 max-w-2xl leading-relaxed">
                    اختر السنة الدراسية للوصول إلى المنهاج المعتمد، ودروس الوحدات الرسمية، وبطاقات المراجعة الذكية المدعمة بالنطق الصوتي والترجمة المرجعية.
                  </p>
                </div>
              </div>

              {activeProfile?.secondaryYear && (
                <div className="p-3 rounded-xl bg-[#141414]/90 border border-emerald-500/30 text-center sm:text-left shrink-0">
                  <span className="text-[10px] text-[#888] block">المستوى المحدد في حسابك:</span>
                  <span className="font-serif font-bold text-sm text-emerald-400">
                    {activeProfile.secondaryYear === '1AS'
                      ? 'الأولى ثانوي (1AS)'
                      : activeProfile.secondaryYear === '2AS'
                      ? 'الثانية ثانوي (2AS)'
                      : 'الثالثة ثانوي (3AS)'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Year Cards Grid */}
          <div className="grid grid-cols-1 gap-4">
            {years.map((year) => {
              const isUserYear = activeProfile?.secondaryYear === year.id;

              return (
                <div
                  key={year.id}
                  onClick={() => handleYearClick(year.id)}
                  className={`group relative overflow-hidden rounded-2xl p-5 md:p-6 transition-all duration-300 cursor-pointer border bg-[#0d0d0d] hover:bg-[#121212] border-[#1f1f1f] hover:border-[#c5a059]/50 hover:-translate-y-0.5 shadow-lg ${
                    isUserYear ? 'ring-1 ring-emerald-500/40' : ''
                  }`}
                >
                  {/* Accent bar */}
                  <div
                    className="absolute top-0 right-0 w-1.5 h-full transition-all duration-300"
                    style={{ backgroundColor: year.accentColor }}
                  />

                  <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pl-1">
                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center justify-center shrink-0">
                        <span className="font-serif text-sm font-bold text-[#c5a059] mb-1">
                          {year.numeral}
                        </span>
                        <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#222] flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform">
                          {year.icon}
                        </div>
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-lg md:text-xl font-serif font-bold text-white group-hover:text-[#c5a059] transition-colors">
                            {year.name}
                          </h3>

                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg border ${year.badgeColor}`}>
                            {year.badge}
                          </span>

                          {isUserYear && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-[10px] font-bold text-emerald-400">
                              <CheckCircle className="w-3 h-3" />
                              <span>سنتك الحالية</span>
                            </span>
                          )}
                        </div>

                        <p className="text-xs md:text-sm text-[#888] leading-relaxed max-w-2xl">
                          {year.desc}
                        </p>

                        <div className="mt-2 text-[11px] text-[#c5a059] font-medium flex items-center gap-1.5 bg-[#080808] px-2.5 py-1 rounded-lg border border-[#1f1f1f] w-fit font-mono">
                          <span>🏛️ {year.academicRef}</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress / Year CTA */}
                    <div className="flex items-center justify-between md:justify-center gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#1f1f1f]">
                      <div className="flex items-center gap-2">
                        {year.id === '1AS' && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setIs1ASModalOpen(true);
                            }}
                            className="p-2 rounded-xl bg-[#161616] hover:bg-[#222] border border-[#333] text-emerald-400 hover:text-white transition-colors cursor-pointer"
                            title="عرض وثيقة منهاج 1AS الرسمي"
                          >
                            <FileText className="w-4 h-4" />
                          </button>
                        )}

                        <div className="px-4 py-2 rounded-xl bg-[#141414] group-hover:bg-[#c5a059] text-white group-hover:text-black font-serif font-bold text-xs transition-all flex items-center gap-1 shadow-md">
                          <span>{year.id === '1AS' ? 'دخول الدروس' : 'اختيار الشعبة'}</span>
                          <span className="text-sm">←</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Secondary Units Section with Requested Filter Bar */}
          <SecondaryUnitsSection
            data={data}
            activeProfile={activeProfile}
            onSelectUnit={(year, stream, unitId) => onSelectYear(year, stream, unitId)}
            onOpen1ASModal={() => setIs1ASModalOpen(true)}
            onOpen2ASModal={() => setIs2ASModalOpen(true)}
            onOpen3ASModal={() => setIs3ASModalOpen(true)}
          />
        </>
      )}

      {/* ------------------------------------------------------------- */}
      {/* LAYER 2: الشعب (2AS Science / Lettres or 3AS Science / Lettres) */}
      {/* ------------------------------------------------------------- */}
      {navLayer === 'streams' && selectedYear && (
        <>
          {/* Top Navigation Bar */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <button
              onClick={() => {
                setNavLayer('years');
                setSelectedYear(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0d0d0d] hover:bg-[#141414] text-[#888] hover:text-white border border-[#1f1f1f] text-xs font-serif font-semibold transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-[#c5a059]" />
              <span>العودة للسنوات الثانوية</span>
            </button>

            {/* Breadcrumbs */}
            <div className="text-xs text-[#777] font-serif">
              <span>الثانوي</span>
              <span className="mx-1.5 text-[#444]">/</span>
              <span className="text-[#c5a059]">
                {selectedYear === '2AS' ? 'الثانية ثانوي (2AS)' : 'الثالثة ثانوي (3AS)'}
              </span>
              <span className="mx-1.5 text-[#444]">/</span>
              <span className="text-white">الشعب</span>
            </div>
          </div>

          {/* Streams Header */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0d1620] via-[#091017] to-[#0d0d0d] border border-sky-500/30 shadow-xl relative overflow-hidden">
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0e1f2b] border border-sky-500/40 flex items-center justify-center text-3xl shadow-inner shrink-0">
                {selectedYear === '2AS' ? '📗' : '🎯'}
              </div>
              <div>
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/30 text-[11px] font-bold text-sky-300 mb-1">
                  <span>
                    {selectedYear === '2AS'
                      ? 'السنة الثانية ثانوي (2AS) — مرحلة التخصص والشعب'
                      : 'السنة الثالثة ثانوي (3AS) — تحضير شهادة البكالوريا BAC'}
                  </span>
                </div>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-white">
                  {selectedYear === '2AS'
                    ? 'اختيار الشعبة — الثانية ثانوي (2AS)'
                    : 'اختيار الشعبة — الثالثة ثانوي (3AS)'}
                </h2>
                <p className="text-xs md:text-sm text-[#999] mt-1 max-w-2xl leading-relaxed">
                  اختر الشعبة للوصول إلى المواد التعليمية المقررة وقسم اللغة الإنجليزية الخاص بشعبتك.
                </p>
              </div>
            </div>
          </div>

          {/* Sub-cards Grid: 2 streams with the exact same design */}
          <div className="grid grid-cols-1 gap-4">
            {getStreamsForYear(selectedYear).map((stream) => (
              <div
                key={stream.id}
                onClick={() => handleStreamClick(stream.id)}
                className="group relative overflow-hidden rounded-2xl p-5 md:p-6 transition-all duration-300 cursor-pointer border bg-[#0d0d0d] hover:bg-[#121212] border-[#1f1f1f] hover:border-[#c5a059]/50 hover:-translate-y-0.5 shadow-lg"
              >
                {/* Accent bar */}
                <div
                  className="absolute top-0 right-0 w-1.5 h-full transition-all duration-300"
                  style={{ backgroundColor: stream.accentColor }}
                />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pl-1">
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center justify-center shrink-0">
                      <span className="font-serif text-sm font-bold text-[#c5a059] mb-1">
                        {stream.numeral}
                      </span>
                      <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#222] flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform">
                        {stream.icon}
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-lg md:text-xl font-serif font-bold text-white group-hover:text-[#c5a059] transition-colors">
                          {stream.name}
                        </h3>

                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg border ${stream.badgeColor}`}>
                          {stream.badge}
                        </span>
                      </div>

                      <p className="text-xs md:text-sm text-[#888] leading-relaxed max-w-2xl">
                        {stream.desc}
                      </p>

                      <div className="mt-2 text-[11px] text-[#c5a059] font-medium flex items-center gap-1.5 bg-[#080808] px-2.5 py-1 rounded-lg border border-[#1f1f1f] w-fit font-mono">
                        <span>🏛️ {stream.academicRef}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#1f1f1f]">
                    <div className="px-4 py-2 rounded-xl bg-[#141414] group-hover:bg-[#c5a059] text-white group-hover:text-black font-serif font-bold text-xs transition-all flex items-center gap-1 shadow-md">
                      <span>دخول الشعبة</span>
                      <span className="text-sm">←</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ------------------------------------------------------------- */}
      {/* LAYER 3: مواد الشعبة (Stream Subjects) */}
      {/* ------------------------------------------------------------- */}
      {navLayer === 'subjects' && selectedYear && selectedStream && (
        <>
          {/* Top Navigation Bar */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <button
              onClick={() => {
                setNavLayer('streams');
                setSelectedStream(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0d0d0d] hover:bg-[#141414] text-[#888] hover:text-white border border-[#1f1f1f] text-xs font-serif font-semibold transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-[#c5a059]" />
              <span>
                العودة لشعب {selectedYear === '2AS' ? 'الثانية ثانوي (2AS)' : 'الثالثة ثانوي (3AS)'}
              </span>
            </button>

            {/* Breadcrumbs */}
            <div className="text-xs text-[#777] font-serif">
              <span>الثانوي</span>
              <span className="mx-1.5 text-[#444]">/</span>
              <span>{selectedYear}</span>
              <span className="mx-1.5 text-[#444]">/</span>
              <span className="text-[#c5a059]">
                {selectedStream === 'science' ? 'شعبة علمية' : 'شعبة أدبية'}
              </span>
              <span className="mx-1.5 text-[#444]">/</span>
              <span className="text-white">مواد الشعبة</span>
            </div>
          </div>

          {/* Stream Subjects Header */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0d1620] via-[#091017] to-[#0d0d0d] border border-[#c5a059]/30 shadow-xl relative overflow-hidden">
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#c5a059]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#1a1710] border border-[#c5a059]/40 flex items-center justify-center text-3xl shadow-inner shrink-0">
                  {selectedStream === 'science' ? '🔬' : '📚'}
                </div>
                <div>
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#c5a059]/15 border border-[#c5a059]/30 text-[11px] font-bold text-[#e6ca85] mb-1">
                    <span>مواد الشعبة — المنهاج الوزاري المعتمد</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-serif font-bold text-white">
                    {selectedStream === 'science'
                      ? selectedYear === '2AS'
                        ? 'مواد شعبة علمية (2AS Science)'
                        : 'مواد شعبة علمية (3AS Science)'
                      : selectedYear === '2AS'
                      ? 'مواد شعبة أدبية (2AS Lettres)'
                      : 'مواد شعبة أدبية (3AS Lettres)'}
                  </h2>
                  <p className="text-xs md:text-sm text-[#999] mt-1 max-w-2xl leading-relaxed">
                    {selectedStream === 'science'
                      ? 'المقرر الدراسي الرسمي للشعب العلمية والتكنولوجية (علوم تجريبية، رياضيات، تقني رياضي، تسيير واقتصاد).'
                      : 'المقرر الدراسي الرسمي لشعب الآداب واللغات الأجنبية (آداب وفلسفة، لغات أجنبية).'}
                  </p>
                </div>
              </div>

              {/* Stream Switcher Quick Button */}
              <div className="shrink-0 flex items-center gap-2">
                <button
                  onClick={() => setSelectedStream(selectedStream === 'science' ? 'lettres' : 'science')}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] text-[#c5a059] border border-[#c5a059]/30 hover:border-[#c5a059] text-xs font-serif transition-colors cursor-pointer shadow-md"
                >
                  <span>🔄</span>
                  <span>التحويل إلى {selectedStream === 'science' ? 'الشعبة الأدبية (Lettres)' : 'الشعبة العلمية (Science)'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Subjects List: English Subject Section */}
          <div className="space-y-4">
            {/* English Subject Card */}
            <div className="relative overflow-hidden rounded-2xl p-6 border bg-[#0d0d0d] border-[#1f1f1f] shadow-lg">
              {/* Accent bar */}
              <div className="absolute top-0 right-0 w-1.5 h-full bg-emerald-500" />

              <div className="relative z-10 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center justify-center shrink-0">
                    <span className="font-serif text-sm font-bold text-[#c5a059] mb-1">٠١</span>
                    <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#222] flex items-center justify-center text-2xl shadow-inner">
                      📘
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-lg md:text-xl font-serif font-bold text-white">
                        مادة اللغة الإنجليزية (English Language)
                      </h3>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-lg border bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
                        المنهاج الوزاري الرسمي
                      </span>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg border ${selectedStream === 'science' ? 'bg-sky-500/15 text-sky-400 border-sky-500/30' : 'bg-amber-500/15 text-amber-400 border-amber-500/30'}`}>
                        {selectedStream === 'science' ? '🔬 مسار الشعب العلمية' : '📚 مسار شعبة الآداب واللغات'}
                      </span>
                    </div>

                    <p className="text-xs md:text-sm text-[#888] leading-relaxed">
                      المقرر الدراسي الرسمي لمادة اللغة الإنجليزية لوزارة التربية الوطنية — الوحدات والكفاءات البيداغوجية المستهدفة وفق الشعبة المختارة.
                    </p>

                    <div className="mt-2 text-[11px] text-[#c5a059] font-medium flex items-center gap-1.5 bg-[#080808] px-2.5 py-1 rounded-lg border border-[#1f1f1f] w-fit font-mono">
                      <span>
                        🏛️ الكتاب المدرسي المقرر (
                        {selectedYear === '2AS' ? 'Getting Through 2AS' : 'New Prospects 3AS'})
                      </span>
                    </div>
                  </div>
                </div>

                {/* For 2AS: Units Segregated by Stream */}
                {selectedYear === '2AS' && selectedStream === 'science' && (
                  <div className="space-y-4">
                    {/* 2AS Science - Unit 1: Signs of the Times */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-sky-950/30 via-[#0d1722]/50 to-[#101924]/30 border border-sky-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                      <div className="flex items-start gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-2xl shrink-0">
                          📗
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-sm md:text-base font-serif font-bold text-sky-200">
                              الوحدة الأولى (Unit 1): Signs of the Times
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/30 font-serif">
                              السداسي الأول • 2AS Science • مقرر رسمي
                            </span>
                          </div>
                          <p className="text-xs text-[#aaa] leading-relaxed">
                            الكتاب المدرسي «Getting Through» — أنماط الحياة والتغيرات الاجتماعية، عادات الماضي used to، المقارنة والتباين، والإنتاج الكتابي.
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-[11px] text-[#888]">
                            <span className="text-sky-400 font-bold">4 حصص تعليمية</span>
                            <span>•</span>
                            <span className="text-[#c5a059] font-bold">16 جملة وبطاقة تعليمية</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center gap-2 shrink-0 self-start sm:self-center">
                        <button
                          onClick={() => onSelectYear('2AS', 'science', 's2as_sci_u1')}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-serif font-bold text-xs transition-all shadow-md cursor-pointer shrink-0"
                        >
                          <span>بدء دراسة الوحدة (4 دروس)</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setIs2ASModalOpen(true)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] text-[#aaa] hover:text-white border border-[#2a2a2a] text-[11px] font-serif transition-colors cursor-pointer shrink-0"
                        >
                          <FileText className="w-3.5 h-3.5 text-sky-400" />
                          <span>وثيقة المنهاج الرسمية</span>
                        </button>
                      </div>
                    </div>

                    {/* 2AS Science - Unit 2: A World of Discovery */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/30 via-[#0b1b15]/50 to-[#0e211a]/30 border border-emerald-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                      <div className="flex items-start gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-2xl shrink-0">
                          🔬
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-sm md:text-base font-serif font-bold text-emerald-200">
                              الوحدة الثانية (Unit 2): A World of Discovery
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-serif">
                              السداسي الأول • 2AS Science • مقرر رسمي
                            </span>
                          </div>
                          <p className="text-xs text-[#aaa] leading-relaxed">
                            الكتاب المدرسي «Getting Through» — عالم الاكتشافات والعلوم، خطوات المنهج التجريبي، علماء الجزائر والعالم، وأسئلة ومقالات البكالوريا BAC.
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-[11px] text-[#888]">
                            <span className="text-emerald-400 font-bold">5 حصص تعليمية</span>
                            <span>•</span>
                            <span className="text-[#c5a059] font-bold">35 جملة وبطاقة + أسئلة BAC</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center gap-2 shrink-0 self-start sm:self-center">
                        <button
                          onClick={() => onSelectYear('2AS', 'science', 's2as_sci_u2')}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-serif font-bold text-xs transition-all shadow-md cursor-pointer shrink-0"
                        >
                          <span>بدء دراسة الوحدة (5 دروس)</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setIs2ASModalOpen(true)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] text-[#aaa] hover:text-white border border-[#2a2a2a] text-[11px] font-serif transition-colors cursor-pointer shrink-0"
                        >
                          <FileText className="w-3.5 h-3.5 text-emerald-400" />
                          <span>منهاج A World of Discovery</span>
                        </button>
                      </div>
                    </div>

                    {/* 2AS Science - Unit 3: Education Matters */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/30 via-[#1e170c]/50 to-[#221a0d]/30 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                      <div className="flex items-start gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-2xl shrink-0">
                          📚
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-sm md:text-base font-serif font-bold text-amber-200">
                              الوحدة الثالثة (Unit 3): Education Matters
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 font-serif">
                              السداسي الثاني • 2AS Science • مقرر رسمي
                            </span>
                          </div>
                          <p className="text-xs text-[#aaa] leading-relaxed">
                            الكتاب المدرسي «Getting Through» — قضايا التعليم والتربية، التفكير الناقد ومحو الأمية، الحد من التسرب المدرسي، ومواضيع البكالوريا BAC.
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-[11px] text-[#888]">
                            <span className="text-amber-400 font-bold">5 حصص تعليمية</span>
                            <span>•</span>
                            <span className="text-[#c5a059] font-bold">35 جملة وبطاقة + أسئلة BAC</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center gap-2 shrink-0 self-start sm:self-center">
                        <button
                          onClick={() => onSelectYear('2AS', 'science', 's2as_sci_u3')}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-serif font-bold text-xs transition-all shadow-md cursor-pointer shrink-0"
                        >
                          <span>بدء دراسة الوحدة (5 دروس)</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setIs2ASModalOpen(true)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] text-[#aaa] hover:text-white border border-[#2a2a2a] text-[11px] font-serif transition-colors cursor-pointer shrink-0"
                        >
                          <FileText className="w-3.5 h-3.5 text-amber-400" />
                          <span>منهاج Education Matters</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* For 2AS: Literary & Languages Units */}
                {selectedYear === '2AS' && selectedStream === 'lettres' && (
                  <div className="space-y-4">
                    {/* Unit 1: Signs of the Time (Lettres et Langues) */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-sky-950/30 via-[#0d1722]/50 to-[#101924]/30 border border-sky-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                      <div className="flex items-start gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-2xl shrink-0">
                          📗
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-sm md:text-base font-serif font-bold text-sky-200">
                              الوحدة الأولى (Unit 1): Signs of the Time
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/30 font-serif">
                              شعبة آداب ولغات • جزء 1 (98 جملة كاملة)
                            </span>
                          </div>
                          <p className="text-xs text-[#aaa] leading-relaxed">
                            الكتاب المدرسي «Getting Through» — أنماط الحياة والتغيرات الاجتماعية، عادات الماضي used to، المقارنة والتباين، والإنتاج الكتابي.
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-[11px] text-[#888]">
                            <span className="text-sky-400 font-bold">7 حصص تعليمية متخصصة</span>
                            <span>•</span>
                            <span className="text-[#c5a059] font-bold">98 جملة وبطاقة تفاعلية كاملة</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center gap-2 shrink-0 self-start sm:self-center">
                        <button
                          onClick={() => onSelectYear('2AS', 'lettres', 's2as_lit_u1')}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-black font-serif font-bold text-xs transition-all shadow-md cursor-pointer shrink-0"
                        >
                          <span>بدء دراسة الوحدة (7 دروس)</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setIs2ASModalOpen(true)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] text-[#aaa] hover:text-white border border-[#2a2a2a] text-[11px] font-serif transition-colors cursor-pointer shrink-0"
                        >
                          <FileText className="w-3.5 h-3.5 text-sky-400" />
                          <span>وثيقة المنهاج الرسمية</span>
                        </button>
                      </div>
                    </div>

                    {/* Unit 2: Make Peace (Lettres et Langues) */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-teal-950/30 via-[#0b1d1f]/50 to-[#0c2427]/30 border border-teal-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                      <div className="flex items-start gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-2xl shrink-0">
                          🕊️
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-sm md:text-base font-serif font-bold text-teal-200">
                              الوحدة الثانية (Unit 2): Make Peace (السلام وحل النزاعات)
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 font-serif">
                              شعبة آداب ولغات • جزء 2 (100 جملة كاملة)
                            </span>
                          </div>
                          <p className="text-xs text-[#aaa] leading-relaxed">
                            الكتاب المدرسي «Getting Through» — ثقافة السلام وحل النزاعات، الوساطة، المنظمات الإنسانية (الأمم المتحدة والهلال الأحمر)، شخصيات السلام (الأمير عبد القادر، غاندي، كينغ)، المبني للمجهول، وأفعال الإلزام والنصح.
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-[11px] text-[#888]">
                            <span className="text-teal-400 font-bold">7 حصص تعليمية متخصصة</span>
                            <span>•</span>
                            <span className="text-[#c5a059] font-bold">100 جملة وبطاقة تفاعلية كاملة</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center gap-2 shrink-0 self-start sm:self-center">
                        <button
                          onClick={() => onSelectYear('2AS', 'lettres', 's2as_lit_u2')}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-black font-serif font-bold text-xs transition-all shadow-md cursor-pointer shrink-0"
                        >
                          <span>بدء دراسة الوحدة (7 دروس)</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setIs2ASModalOpen(true)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] text-[#aaa] hover:text-white border border-[#2a2a2a] text-[11px] font-serif transition-colors cursor-pointer shrink-0"
                        >
                          <FileText className="w-3.5 h-3.5 text-teal-400" />
                          <span>منهاج Make Peace</span>
                        </button>
                      </div>
                    </div>

                    {/* Unit 3: Waste Not, Want Not (Lettres et Langues) */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/30 via-[#0a1e16]/50 to-[#0e271d]/30 border border-emerald-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                      <div className="flex items-start gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-2xl shrink-0">
                          ♻️
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-sm md:text-base font-serif font-bold text-emerald-200">
                              الوحدة الثالثة (Unit 3): Waste Not, Want Not (حماية البيئة وتدوير النفايات)
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-serif">
                              شعبة آداب ولغات • جزء 3 (102 جملة كاملة)
                            </span>
                          </div>
                          <p className="text-xs text-[#aaa] leading-relaxed">
                            الكتاب المدرسي «Getting Through» — حماية البيئة والتنمية المستدامة، معالجة النفايات وإعادة التدوير (Reduce, Reuse, Recycle)، مصادر الطاقة المتجددة، التغير المناخي، المبني للمجهول، وأفعال الإلزام والنصح وروابط السبب والنتيجة.
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-[11px] text-[#888]">
                            <span className="text-emerald-400 font-bold">7 حصص تعليمية متخصصة</span>
                            <span>•</span>
                            <span className="text-[#c5a059] font-bold">102 جملة وبطاقة تفاعلية كاملة</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center gap-2 shrink-0 self-start sm:self-center">
                        <button
                          onClick={() => onSelectYear('2AS', 'lettres', 's2as_lit_u3')}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-serif font-bold text-xs transition-all shadow-md cursor-pointer shrink-0"
                        >
                          <span>بدء دراسة الوحدة (7 دروس)</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setIs2ASModalOpen(true)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] text-[#aaa] hover:text-white border border-[#2a2a2a] text-[11px] font-serif transition-colors cursor-pointer shrink-0"
                        >
                          <FileText className="w-3.5 h-3.5 text-emerald-400" />
                          <span>منهاج Waste Not, Want Not</span>
                        </button>
                      </div>
                    </div>

                    {/* Unit 4: Budding Scientist (Lettres et Langues) */}
                    <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/30 via-[#120f24]/50 to-[#191530]/30 border border-indigo-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
                      <div className="flex items-start gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-2xl shrink-0">
                          🧪
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-sm md:text-base font-serif font-bold text-indigo-200">
                              الوحدة الرابعة (Unit 4): Budding Scientist (العلم والتجارب المخبرية)
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-serif">
                              شعبة آداب ولغات • جزء 4 (100 جملة كاملة)
                            </span>
                          </div>
                          <p className="text-xs text-[#aaa] leading-relaxed">
                            الكتاب المدرسي «Getting Through» — خطوات المنهج العلمي التجريبي، كبار العلماء (نيوتن، آينشتاين، ماري كوري، باستور، فليمنغ)، أجهزة المختبر والقياسات، المبني للمجهول، صيغ الشرط Type 3 والتمني (If only)، البحث العلمي في الجزائر وتفادي الانتحال العلمي (Plagiarism).
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-[11px] text-[#888]">
                            <span className="text-indigo-400 font-bold">7 حصص تعليمية متخصصة</span>
                            <span>•</span>
                            <span className="text-[#c5a059] font-bold">100 جملة وبطاقة تفاعلية كاملة</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center gap-2 shrink-0 self-start sm:self-center">
                        <button
                          onClick={() => onSelectYear('2AS', 'lettres', 's2as_lit_u4')}
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-black font-serif font-bold text-xs transition-all shadow-md cursor-pointer shrink-0"
                        >
                          <span>بدء دراسة الوحدة (7 دروس)</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setIs2ASModalOpen(true)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#1f1f1f] text-[#aaa] hover:text-white border border-[#2a2a2a] text-[11px] font-serif transition-colors cursor-pointer shrink-0"
                        >
                          <FileText className="w-3.5 h-3.5 text-indigo-400" />
                          <span>منهاج Budding Scientist</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* For 3AS: Scientific Stream Units */}
                {selectedYear === '3AS' && selectedStream === 'science' && (
                  <div className="space-y-4">
                    {/* Stream Header & Quick Actions */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#141414] border border-sky-500/30">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">🔬</span>
                        <div>
                          <h4 className="font-serif font-bold text-sm text-sky-300">
                            وحدات مسار الشعبة العلمية (علوم تجريبية · رياضيات · تقني رياضي)
                          </h4>
                          <p className="text-[11px] text-[#888]">
                            3 وحدات دراسية معتمدة • 9 حصص تعليمية • 63 كلمة ومصطلحاً تخصصياً
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <button
                          onClick={() => onSelectYear('3AS', 'science', 'all')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-black font-serif font-bold text-xs transition-all shadow cursor-pointer"
                        >
                          <span>عرض جميع دروس الشعبة العلمية</span>
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setIs3ASModalOpen(true)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#222] text-[#aaa] hover:text-white border border-[#333] text-xs font-serif transition-colors cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 text-sky-400" />
                          <span>الوثيقة الرسمية</span>
                        </button>
                      </div>
                    </div>

                    {/* Unit Cards Grid */}
                    <div className="grid grid-cols-1 gap-4">
                      {units3ASSci.map((unit) => {
                        const pct =
                          unit.lessonsCount > 0
                            ? Math.min(100, Math.round((unit.completedCount / unit.lessonsCount) * 100))
                            : 0;

                        return (
                          <div
                            key={unit.id}
                            onClick={() => onSelectYear('3AS', 'science', unit.id)}
                            className="group relative overflow-hidden rounded-2xl p-5 md:p-6 transition-all duration-300 cursor-pointer border bg-[#0d0d0d] hover:bg-[#121212] border-[#1f1f1f] hover:border-sky-500/50 hover:-translate-y-0.5 shadow-lg"
                          >
                            {/* Accent bar */}
                            <div
                              className="absolute top-0 right-0 w-1.5 h-full transition-all duration-300"
                              style={{ backgroundColor: unit.accentColor }}
                            />

                            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pl-1">
                              <div className="flex items-start gap-4">
                                <div className="flex flex-col items-center justify-center shrink-0">
                                  <span className="font-serif text-sm font-bold text-[#c5a059] mb-1">
                                    {unit.numeral}
                                  </span>
                                  <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#222] flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform">
                                    {unit.icon}
                                  </div>
                                </div>

                                <div>
                                  <div className="flex flex-wrap items-center gap-2 mb-1">
                                    <h3 className="text-base md:text-lg font-serif font-bold text-white group-hover:text-sky-300 transition-colors">
                                      {unit.name}
                                    </h3>

                                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg border ${unit.badgeColor}`}>
                                      {unit.badge}
                                    </span>

                                    {pct === 100 && (
                                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-[10px] font-bold text-emerald-400">
                                        <CheckCircle className="w-3 h-3" />
                                        <span>مكتمل 100%</span>
                                      </span>
                                    )}
                                  </div>

                                  <p className="text-xs md:text-sm text-[#888] leading-relaxed max-w-2xl">
                                    {unit.desc}
                                  </p>

                                  {unit.academicRef && (
                                    <div className="mt-2 text-[11px] text-[#c5a059] font-medium flex items-center gap-1.5 bg-[#080808] px-2.5 py-1 rounded-lg border border-[#1f1f1f] w-fit font-mono">
                                      <span>🏛️ {unit.academicRef}</span>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Progress bar and Entry CTA */}
                              <div className="flex md:flex-col items-center md:items-start justify-between md:justify-center gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#1f1f1f]">
                                <div className="text-left">
                                  <div className="text-xs text-[#888] font-medium">
                                    {unit.completedCount} من {unit.lessonsCount} درس مكتمل ({unit.totalCards} كلمة وجملة)
                                  </div>
                                  <div className="w-32 md:w-36 h-1.5 bg-[#1a1a1a] rounded-full mt-1.5 overflow-hidden border border-[#222]">
                                    <div
                                      className="h-full rounded-full transition-all duration-500"
                                      style={{
                                        width: `${pct}%`,
                                        backgroundColor: unit.accentColor
                                      }}
                                    />
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onSelectYear('3AS', 'science', unit.id);
                                    }}
                                    className="flex items-center gap-1.5 text-xs font-serif font-bold text-sky-400 hover:text-white px-3.5 py-2 rounded-xl bg-[#141414] hover:bg-sky-500 hover:text-black transition-all border border-[#262626] shadow-sm cursor-pointer"
                                  >
                                    <span>عرض التفاصيل</span>
                                    <ChevronLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* For 3AS: Literary & Languages Stream Units */}
                {selectedYear === '3AS' && selectedStream === 'lettres' && (
                  <div className="space-y-4">
                    {/* Stream Header & Quick Actions */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#141414] border border-amber-500/30">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">📚</span>
                        <div>
                          <h4 className="font-serif font-bold text-sm text-amber-300">
                            وحدات مسار الشعبة الأدبية ولغات (آداب وفلسفة · لغات أجنبية)
                          </h4>
                          <p className="text-[11px] text-[#888]">
                            وحدتان دراسيتان تخصصيتان • حصص أدبية وحضارية • منهجية المقال التحليلي للبكالوريا
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <button
                          onClick={() => onSelectYear('3AS', 'lettres', 'all')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-serif font-bold text-xs transition-all shadow cursor-pointer"
                        >
                          <span>عرض جميع دروس الشعبة الأدبية</span>
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setIs3ASModalOpen(true)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#222] text-[#aaa] hover:text-white border border-[#333] text-xs font-serif transition-colors cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 text-amber-400" />
                          <span>الوثيقة الرسمية</span>
                        </button>
                      </div>
                    </div>

                    {/* Unit Cards Grid */}
                    <div className="grid grid-cols-1 gap-4">
                      {units3ASLettres.map((unit) => {
                        const pct =
                          unit.lessonsCount > 0
                            ? Math.min(100, Math.round((unit.completedCount / unit.lessonsCount) * 100))
                            : 0;

                        return (
                          <div
                            key={unit.id}
                            onClick={() => onSelectYear('3AS', 'lettres', unit.id)}
                            className="group relative overflow-hidden rounded-2xl p-5 md:p-6 transition-all duration-300 cursor-pointer border bg-[#0d0d0d] hover:bg-[#121212] border-[#1f1f1f] hover:border-amber-500/50 hover:-translate-y-0.5 shadow-lg"
                          >
                            {/* Accent bar */}
                            <div
                              className="absolute top-0 right-0 w-1.5 h-full transition-all duration-300"
                              style={{ backgroundColor: unit.accentColor }}
                            />

                            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pl-1">
                              <div className="flex items-start gap-4">
                                <div className="flex flex-col items-center justify-center shrink-0">
                                  <span className="font-serif text-sm font-bold text-[#c5a059] mb-1">
                                    {unit.numeral}
                                  </span>
                                  <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#222] flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform">
                                    {unit.icon}
                                  </div>
                                </div>

                                <div>
                                  <div className="flex flex-wrap items-center gap-2 mb-1">
                                    <h3 className="text-base md:text-lg font-serif font-bold text-white group-hover:text-amber-300 transition-colors">
                                      {unit.name}
                                    </h3>

                                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg border ${unit.badgeColor}`}>
                                      {unit.badge}
                                    </span>

                                    {pct === 100 && (
                                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-[10px] font-bold text-emerald-400">
                                        <CheckCircle className="w-3 h-3" />
                                        <span>مكتمل 100%</span>
                                      </span>
                                    )}
                                  </div>

                                  <p className="text-xs md:text-sm text-[#888] leading-relaxed max-w-2xl">
                                    {unit.desc}
                                  </p>

                                  {unit.academicRef && (
                                    <div className="mt-2 text-[11px] text-[#c5a059] font-medium flex items-center gap-1.5 bg-[#080808] px-2.5 py-1 rounded-lg border border-[#1f1f1f] w-fit font-mono">
                                      <span>🏛️ {unit.academicRef}</span>
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Progress bar and Entry CTA */}
                              <div className="flex md:flex-col items-center md:items-start justify-between md:justify-center gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#1f1f1f]">
                                <div className="text-left">
                                  <div className="text-xs text-[#888] font-medium">
                                    {unit.completedCount} من {unit.lessonsCount} درس مكتمل ({unit.totalCards} كلمة وجملة)
                                  </div>
                                  <div className="w-32 md:w-36 h-1.5 bg-[#1a1a1a] rounded-full mt-1.5 overflow-hidden border border-[#222]">
                                    <div
                                      className="h-full rounded-full transition-all duration-500"
                                      style={{
                                        width: `${pct}%`,
                                        backgroundColor: unit.accentColor
                                      }}
                                    />
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onSelectYear('3AS', 'lettres', unit.id);
                                    }}
                                    className="flex items-center gap-1.5 text-xs font-serif font-bold text-amber-400 hover:text-white px-3.5 py-2 rounded-xl bg-[#141414] hover:bg-amber-500 hover:text-black transition-all border border-[#262626] shadow-sm cursor-pointer"
                                  >
                                    <span>عرض التفاصيل</span>
                                    <ChevronLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Official 1AS Modal */}
      <Secondary1ASCurriculumModal
        isOpen={is1ASModalOpen}
        onClose={() => setIs1ASModalOpen(false)}
      />

      {/* Official 2AS Modal */}
      <Secondary2ASCurriculumModal
        isOpen={is2ASModalOpen}
        onClose={() => setIs2ASModalOpen(false)}
      />

      {/* Official 3AS Modal */}
      <Secondary3ASCurriculumModal
        isOpen={is3ASModalOpen}
        onClose={() => setIs3ASModalOpen(false)}
      />
    </div>
  );
};

