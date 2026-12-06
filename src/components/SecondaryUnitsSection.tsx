import React, { useState } from 'react';
import { SecondarySchoolYear, StoredData, StudentProfile } from '../types';
import {
  FileText,
  ChevronLeft,
  Filter,
  CheckCircle,
  GraduationCap,
  Sparkles,
  Layers,
  BookOpen
} from 'lucide-react';

export type SecondaryFilterTab = 'all' | '1AS' | '2AS' | '3AS';

interface SecondaryUnitsSectionProps {
  data: StoredData;
  activeProfile?: StudentProfile | null;
  onSelectUnit: (year: SecondarySchoolYear, stream?: 'science' | 'lettres', unitId?: string) => void;
  onOpen1ASModal: () => void;
  onOpen2ASModal: () => void;
  onOpen3ASModal: () => void;
}

interface SecondaryUnitCardItem {
  id: string;
  year: SecondarySchoolYear;
  stream?: 'science' | 'lettres';
  streamNameAr?: string;
  numeral: string;
  name: string;
  icon: string;
  badge: string;
  badgeColor: string;
  accentColor: string;
  desc: string;
  academicRef: string;
  lessonsCount: number;
  totalCards: number;
}

export const SecondaryUnitsSection: React.FC<SecondaryUnitsSectionProps> = ({
  data,
  activeProfile,
  onSelectUnit,
  onOpen1ASModal,
  onOpen2ASModal,
  onOpen3ASModal
}) => {
  const [activeTab, setActiveTab] = useState<SecondaryFilterTab>('all');

  // Definitions for 1AS Units (At the Crossroads - 5 units)
  const units1AS: SecondaryUnitCardItem[] = [
    {
      id: 's1as_unit1',
      year: '1AS',
      numeral: '٠١',
      name: 'Unit 1: Getting Through (Intercultural Communication & ICT)',
      icon: '💻',
      badge: '1AS جذع مشترك • الفصل الأول',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#10b981',
      desc: 'التبادل الثقافي وتكنولوجيا الاتصال: تشغيل الحاسوب، أوامر البريد الإلكتروني، إعداد ملف التقدم لطلب وظيفة (Job Application Booklet)، وتصميم صفحة ويب.',
      academicRef: 'At the Crossroads — الوحدة 1 (صفحات 12-42) • وثيقة سبتمبر 2018',
      lessonsCount: 4,
      totalCards: 40
    },
    {
      id: 's1as_unit2',
      year: '1AS',
      numeral: '٠٢',
      name: 'Unit 2: Our Findings Show (Communication – The Press & Surveys)',
      icon: '📰',
      badge: '1AS جذع مشترك • الفصل الأول',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#0ea5e9',
      desc: 'الإعلام والصحافة واستطلاعات الرأي: التحويل بين الكلام المباشر وغير المباشر (Reported Speech)، أفعال التحويل، وتلخيص نتائج الاستبيانات الميدانية.',
      academicRef: 'At the Crossroads — الوحدة 2 (صفحات 44-72) • وثيقة سبتمبر 2018',
      lessonsCount: 4,
      totalCards: 40
    },
    {
      id: 's1as_unit3',
      year: '1AS',
      numeral: '٠٣',
      name: 'Unit 3: Back to Nature (Environment, Pollution & Wildlife)',
      icon: '🌿',
      badge: '1AS جذع مشترك • الفصل الثاني',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#84cc16',
      desc: 'البيئة ومكافحة التلوث وحماية الحيوانات المهددة: صيغ الشرط (Zero/First/Second Conditional)، أدوات الربط السببي، وتصميم ميثاق بيئي لحماية الطبيعة.',
      academicRef: 'At the Crossroads — الوحدة 3 (صفحات 74-104) • وثيقة سبتمبر 2018',
      lessonsCount: 4,
      totalCards: 40
    },
    {
      id: 's1as_unit4',
      year: '1AS',
      numeral: '٠٤',
      name: 'Unit 4: Eureka! (Science, Innovation & Technological Inventions)',
      icon: '💡',
      badge: '1AS جذع مشترك • الفصل الثاني',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#f59e0b',
      desc: 'الابتكار والتكنولوجيا والاكتشافات العلمية: أدوات التسليم والنتيجة (so...that)، ضمائر الوصل، وكتابة سيرة ذاتية مفصلة للمخترعين والعلماء.',
      academicRef: 'At the Crossroads — الوحدة 4 (صفحات 106-136) • وثيقة سبتمبر 2018',
      lessonsCount: 4,
      totalCards: 40
    },
    {
      id: 's1as_unit5',
      year: '1AS',
      numeral: '٠٥',
      name: 'Unit 5: Business is Business / Literature (Trade & Consumer Rights)',
      icon: '📚',
      badge: '1AS جذع مشترك • الفصل الثالث',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#8b5cf6',
      desc: 'التجارة، لغة الإشهار، وحقوق المستهلك مع السرد الأدبي: الشرط التخيلي، مراجعة القصص الشعبية، والمراجعة الشاملة لجميع كفاءات السنة الأولى ثانوي.',
      academicRef: 'At the Crossroads — الوحدة 5 (صفحات 138-168) • وثيقة سبتمبر 2018',
      lessonsCount: 4,
      totalCards: 40
    }
  ];

  // Definitions for 2AS Science Units (Getting Through - 3 units)
  const units2ASScience: SecondaryUnitCardItem[] = [
    {
      id: 's2as_sci_u1',
      year: '2AS',
      stream: 'science',
      streamNameAr: 'شعب علمية وتكنولوجية',
      numeral: '٠١',
      name: 'Unit 1: Signs of the Times (Lifestyles & Social Changes)',
      icon: '🕰️',
      badge: '2AS شعب علمية • الفصل الأول',
      badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      accentColor: '#0ea5e9',
      desc: 'أنماط الحياة والتغير الاجتماعي عبر العصور: صيغ المقارنة المعقدة، صيغ العادات الماضية (used to / would)، والتحولات الثقافية والتكنولوجية في الجزائر.',
      academicRef: 'Getting Through — مسار العلوم والتكنولوجيا • الفصل الأول',
      lessonsCount: 4,
      totalCards: 16
    },
    {
      id: 's2as_sci_u2',
      year: '2AS',
      stream: 'science',
      streamNameAr: 'شعب علمية وتكنولوجية',
      numeral: '٠٢',
      name: 'Unit 2: A World of Discovery (Science, Inventions & Innovations)',
      icon: '🔬',
      badge: '2AS شعب علمية • الفصل الثاني',
      badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      accentColor: '#14b8a6',
      desc: 'العلم والاكتشافات والتكنولوجيا الحديثة: صياغة الفرضيات العلمية، المبني للمجهول في التقارير المخبرية، وتحليل أثر التقدم التكنولوجي على الإنسانية.',
      academicRef: 'Getting Through — مسار العلوم والتكنولوجيا • الفصل الثاني',
      lessonsCount: 5,
      totalCards: 35
    },
    {
      id: 's2as_sci_u3',
      year: '2AS',
      stream: 'science',
      streamNameAr: 'شعب علمية وتكنولوجية',
      numeral: '٠٣',
      name: 'Unit 3: Education Matters (Schooling & Global Educational Systems)',
      icon: '🎓',
      badge: '2AS شعب علمية • الفصل الثالث',
      badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      accentColor: '#3b82f6',
      desc: 'التعليم والأنظمة التربوية العالمية: المقارنة بين الأنظمة المدرسية، صياغة التوصيات، والتحضير المنهجي والمعرفي لبكالوريا السنة الثالثة.',
      academicRef: 'Getting Through — مسار العلوم والتكنولوجيا • الفصل الثالث',
      lessonsCount: 5,
      totalCards: 35
    }
  ];

  // Definitions for 2AS Lettres Units (Getting Through - 4 units)
  const units2ASLettres: SecondaryUnitCardItem[] = [
    {
      id: 's2as_lit_u1',
      year: '2AS',
      stream: 'lettres',
      streamNameAr: 'شعبة آداب ولغات أجنبية',
      numeral: '٠١',
      name: 'Unit 1: Signs of the Time (Modern Lifestyle & Cultural Shifts)',
      icon: '⏳',
      badge: '2AS آداب ولغات • السداسي الأول',
      badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      accentColor: '#f59e0b',
      desc: 'المظاهر الحضارية والتحولات الثقافية: معالجة النصوص الأدبية، التعبير عن العادات، والتحليل اللغوي المقارن بين الأجيال في المجتمع المعاصر.',
      academicRef: 'Getting Through — مسار الآداب والفلسفة واللغات • السداسي 1',
      lessonsCount: 7,
      totalCards: 98
    },
    {
      id: 's2as_lit_u2',
      year: '2AS',
      stream: 'lettres',
      streamNameAr: 'شعبة آداب ولغات أجنبية',
      numeral: '٠٢',
      name: 'Unit 2: Make Peace (Peace, Conflict Resolution & Human Rights)',
      icon: '🕊️',
      badge: '2AS آداب ولغات • السداسي الأول',
      badgeColor: 'bg-teal-500/15 text-teal-400 border-teal-500/30',
      accentColor: '#14b8a6',
      desc: 'ثقافة السلام، حل النزاعات، والدبلوماسية وحقوق الإنسان: منظمة الأمم المتحدة واليونيسكو، صياغة مواثيق التعايش السلمي، ومفردات العدالة الدولية.',
      academicRef: 'Getting Through — مسار الآداب والفلسفة واللغات • السداسي 1',
      lessonsCount: 7,
      totalCards: 100
    },
    {
      id: 's2as_lit_u3',
      year: '2AS',
      stream: 'lettres',
      streamNameAr: 'شعبة آداب ولغات أجنبية',
      numeral: '٠٣',
      name: 'Unit 3: Waste Not, Want Not (Environmental Protection & Recycling)',
      icon: '♻️',
      badge: '2AS آداب ولغات • السداسي الثاني',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#10b981',
      desc: 'حماية البيئة وتدوير النفايات والتنمية المستدامة: الجمل الشرطية، أفعال الإلزام والتحذير، ودليل المستهلك الواعي بيئياً.',
      academicRef: 'Getting Through — مسار الآداب والفلسفة واللغات • السداسي 2',
      lessonsCount: 7,
      totalCards: 102
    },
    {
      id: 's2as_lit_u4',
      year: '2AS',
      stream: 'lettres',
      streamNameAr: 'شعبة آداب ولغات أجنبية',
      numeral: '٠٤',
      name: 'Unit 4: Budding Scientist (Scientific Experimentation & Methodology)',
      icon: '🧪',
      badge: '2AS آداب ولغات • السداسي الثاني',
      badgeColor: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
      accentColor: '#6366f1',
      desc: 'العلم والمنهج التجريبي في سياق أدبي: كتابة التقارير العلمية التفسيرية، استقراء النتائج، والمصطلحات المنهجية المتقدمة.',
      academicRef: 'Getting Through — مسار الآداب والفلسفة واللغات • السداسي 2',
      lessonsCount: 7,
      totalCards: 100
    }
  ];

  // Definitions for 3AS Science Units (New Prospects - 4 units)
  const units3ASScience: SecondaryUnitCardItem[] = [
    {
      id: 's3as_sci_u1',
      year: '3AS',
      stream: 'science',
      streamNameAr: 'بكالوريا شعب علمية',
      numeral: '٠١',
      name: 'Unit 1: Ill-Gotten Gains Never Prosper (Ethics in Business)',
      icon: '⚖️',
      badge: '3AS شعب علمية • بكالوريا رسمية',
      badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      accentColor: '#f59e0b',
      desc: 'مكافحة الفساد وتبييض الأموال والتقليد: صياغة التمني والندم (wish / it\'s high time)، جمل الشرط وتوفير الشروط (provided that)، وتحرير مقالات البكالوريا.',
      academicRef: 'New Prospects — الوحدة 1 للشعب العلمية • الكتاب الوزاري 3AS',
      lessonsCount: 4,
      totalCards: 56
    },
    {
      id: 's3as_sci_u2',
      year: '3AS',
      stream: 'science',
      streamNameAr: 'بكالوريا شعب علمية',
      numeral: '٠٢',
      name: 'Unit 2: Safety First (Advertising, Consumers & Food Safety)',
      icon: '🛡️',
      badge: '3AS شعب علمية • بكالوريا رسمية',
      badgeColor: 'bg-teal-500/15 text-teal-400 border-teal-500/30',
      accentColor: '#14b8a6',
      desc: 'الإشهار، سلوك المستهلك، والسلامة الغذائية: التعبير عن النتيجة والتسليم (so...that, although)، الأفعال السببية، وتقييم الحملات الإعلانية.',
      academicRef: 'New Prospects — الوحدة 2 للشعب العلمية • الكتاب الوزاري 3AS',
      lessonsCount: 4,
      totalCards: 55
    },
    {
      id: 's3as_sci_u3',
      year: '3AS',
      stream: 'science',
      streamNameAr: 'بكالوريا شعب علمية',
      numeral: '٠٣',
      name: 'Unit 3: It\'s a Giant Leap for Mankind (Astronomy & Solar System)',
      icon: '🪐',
      badge: '3AS شعب علمية • بكالوريا رسمية',
      badgeColor: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      accentColor: '#0ea5e9',
      desc: 'علم الفلك، غزو الفضاء، والأجرام السماوية: صيغ المقارنة العلمية، أفعال الاحتمال واليقين (must, might, can\'t have been)، وحسابات الأبعاد الكونية.',
      academicRef: 'New Prospects — الوحدة 3 للشعب العلمية • الكتاب الوزاري 3AS',
      lessonsCount: 4,
      totalCards: 55
    },
    {
      id: 's3as_sci_u4',
      year: '3AS',
      stream: 'science',
      streamNameAr: 'بكالوريا شعب علمية',
      numeral: '٠٤',
      name: 'Unit 4: BAC Scientific Essay Writing & Exam Preparation',
      icon: '✍️',
      badge: '3AS شعب علمية • منهجية المقال العلمي',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#10b981',
      desc: 'منهجية تحرير المقال العلمي للبكالوريا: تحليل نصوص القراءة، تقنيات التلخيص، صياغة فقرات الرأي والحلول، ومراجعة مواضيع البكالوريا السابقة.',
      academicRef: 'دليل تصحيح البكالوريا الرسمية — وزارة التربية الوطنية',
      lessonsCount: 2,
      totalCards: 4
    }
  ];

  // Definitions for 3AS Lettres Units (New Prospects - 5 units)
  const units3ASLettres: SecondaryUnitCardItem[] = [
    {
      id: 's3as_lit_u1',
      year: '3AS',
      stream: 'lettres',
      streamNameAr: 'بكالوريا شعبة آداب ولغات',
      numeral: '٠١',
      name: 'Unit 1: Exploring the Past (Ancient Civilizations)',
      icon: '🏛️',
      badge: '3AS آداب ولغات • بكالوريا رسمية',
      badgeColor: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
      accentColor: '#f97316',
      desc: 'الحضارات القديمة (المصرية، البابلية، الإغريقية، الإسلامية): أسباب الصعود والانهيار، صيغ الماضي التام والمستمر، والمقارنة التاريخية الحضارية.',
      academicRef: 'New Prospects — الوحدة 1 لمسار الآداب والفلسفة واللغات',
      lessonsCount: 4,
      totalCards: 56
    },
    {
      id: 's3as_lit_u2',
      year: '3AS',
      stream: 'lettres',
      streamNameAr: 'بكالوريا شعبة آداب ولغات',
      numeral: '٠٢',
      name: 'Unit 2: Ill-Gotten Gains Never Prosper (Ethics in Business)',
      icon: '⚖️',
      badge: '3AS آداب ولغات • بكالوريا رسمية',
      badgeColor: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      accentColor: '#f59e0b',
      desc: 'الأخلاقيات في المعاملات ومكافحة الفساد: التمني بصيغ Wish و It\'s High Time، والمسؤولية الأخلاقية للأفراد والشركات في المجتمع.',
      academicRef: 'New Prospects — الوحدة 2 لمسار الآداب والفلسفة واللغات',
      lessonsCount: 4,
      totalCards: 56
    },
    {
      id: 's3as_lit_u3',
      year: '3AS',
      stream: 'lettres',
      streamNameAr: 'بكالوريا شعبة آداب ولغات',
      numeral: '٠٣',
      name: 'Unit 3: Schools: Different and Alike (Education in the World)',
      icon: '🎓',
      badge: '3AS آداب ولغات • بكالوريا رسمية',
      badgeColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      accentColor: '#10b981',
      desc: 'الأنظمة التعليمية في بريطانيا والولايات المتحدة والجزائر: أدوات التباين والمقارنة (whereas, while, unlike)، والتعبير عن الإلزام والمنع.',
      academicRef: 'New Prospects — الوحدة 3 لمسار الآداب والفلسفة واللغات',
      lessonsCount: 4,
      totalCards: 56
    },
    {
      id: 's3as_lit_u4',
      year: '3AS',
      stream: 'lettres',
      streamNameAr: 'بكالوريا شعبة آداب ولغات',
      numeral: '٠٤',
      name: 'Unit 4: We Are a Family (Feelings, Emotions & Humour)',
      icon: '❤️',
      badge: '3AS آداب ولغات • بكالوريا رسمية',
      badgeColor: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
      accentColor: '#f43f5e',
      desc: 'المشاعر والعواطف والفكاهة ودور الأسرة: تعابير الفرح والحزن، صيغ التفضيل العاطفي، والنصوص الأدبية المعبرة عن التضامن الإنساني.',
      academicRef: 'New Prospects — الوحدة 4 لمسار الآداب والفلسفة واللغات',
      lessonsCount: 4,
      totalCards: 56
    },
    {
      id: 's3as_lit_u5',
      year: '3AS',
      stream: 'lettres',
      streamNameAr: 'بكالوريا شعبة آداب ولغات',
      numeral: '٠٥',
      name: 'Unit 5: BAC Literary Essay & Critical Analysis (منهجية المقال الأدبي والبلاغة)',
      icon: '🖋️',
      badge: '3AS آداب ولغات • التحضير النهائي للبكالوريا',
      badgeColor: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
      accentColor: '#a855f7',
      desc: 'منهجية تحرير المقال الأدبي والنقدي للبكالوريا: تقنيات البلاغة (Rhetoric)، التحليل الأسلوبي، وتحرير فقرات التعبير الكتابي بدرجة الامتياز.',
      academicRef: 'دليل تصحيح البكالوريا الرسمية — شعبة آداب وفلسفة ولغات أجنبية',
      lessonsCount: 1,
      totalCards: 2
    }
  ];

  // Helper to render single unit card in current build card design
  const renderUnitCard = (unit: SecondaryUnitCardItem) => {
    return (
      <div
        key={unit.id}
        onClick={() => onSelectUnit(unit.year, unit.stream, unit.id)}
        className="group relative overflow-hidden rounded-2xl p-5 md:p-6 transition-all duration-300 cursor-pointer border bg-[#0d0d0d] hover:bg-[#121212] border-[#1f1f1f] hover:border-[#c5a059]/50 hover:-translate-y-0.5 shadow-lg"
      >
        {/* Accent bar on right side */}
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
                <h4 className="text-base md:text-lg font-serif font-bold text-white group-hover:text-[#c5a059] transition-colors">
                  {unit.name}
                </h4>

                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-lg border ${unit.badgeColor}`}>
                  {unit.badge}
                </span>

                {unit.streamNameAr && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-[#141414] border border-[#2a2a2a] text-[#aaa]">
                    {unit.streamNameAr}
                  </span>
                )}
              </div>

              <p className="text-xs md:text-sm text-[#888] leading-relaxed max-w-3xl">
                {unit.desc}
              </p>

              <div className="mt-2 text-[11px] text-[#c5a059] font-medium flex items-center gap-1.5 bg-[#080808] px-2.5 py-1 rounded-lg border border-[#1f1f1f] w-fit font-mono">
                <span>🏛️ {unit.academicRef}</span>
              </div>
            </div>
          </div>

          {/* Action CTA and Stats */}
          <div className="flex items-center justify-between md:justify-center gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#1f1f1f]">
            <div className="text-right hidden sm:block">
              <div className="text-[11px] text-[#777] font-mono">
                {unit.lessonsCount} دروس • {unit.totalCards} بطاقة
              </div>
              <div className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 justify-end mt-0.5">
                <CheckCircle className="w-3 h-3" />
                <span>منهاج معتمد</span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectUnit(unit.year, unit.stream, unit.id);
              }}
              className="px-4 py-2 rounded-xl bg-[#141414] group-hover:bg-[#c5a059] text-white group-hover:text-black font-serif font-bold text-xs transition-all flex items-center gap-1 shadow-md cursor-pointer"
            >
              <span>بدء دراسة الوحدة</span>
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="mt-10 pt-8 border-t border-[#1a1a1a]">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded-lg bg-[#c5a059]/10 text-[#c5a059] text-xs font-serif font-bold">
              📚 وحدات المنهاج الرسمي
            </span>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-white">
              بطاقات وحدات التعليم الثانوي (Secondary Curriculum Units)
            </h3>
          </div>
          <p className="text-xs md:text-sm text-[#888]">
            تصفح جميع وحدات التعليم الثانوي المقررة من وزارة التربية الوطنية مع الفصل الصارم بين الشُعب
          </p>
        </div>

        {/* Ministerial Doc Quick Triggers */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpen1ASModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] text-emerald-400 hover:text-white border border-emerald-500/30 text-xs font-semibold transition-all shadow-sm cursor-pointer"
            title="منهاج 1AS الرسمي"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>منهاج 1AS</span>
          </button>

          <button
            type="button"
            onClick={onOpen2ASModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] text-sky-400 hover:text-white border border-sky-500/30 text-xs font-semibold transition-all shadow-sm cursor-pointer"
            title="منهاج 2AS الرسمي"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>منهاج 2AS</span>
          </button>

          <button
            type="button"
            onClick={onOpen3ASModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] text-amber-400 hover:text-white border border-amber-500/30 text-xs font-semibold transition-all shadow-sm cursor-pointer"
            title="منهاج 3AS الرسمي"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>منهاج 3AS</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SHARIT AL-FALTARA (Secondary Filter Bar) Requested by User */}
      {/* «جميع الملفات» · «السنة الأولى 1AS» · «السنة الثانية 2AS» · «السنة الثالثة 3AS» */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#0a0a0a] border border-[#1f1f1f] overflow-x-auto mb-8 shadow-inner">
        <button
          type="button"
          onClick={() => setActiveTab('all')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-serif font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'all'
              ? 'bg-[#c5a059] text-black shadow-md'
              : 'text-[#888] hover:text-white hover:bg-[#141414]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>جميع الملفات</span>
          <span
            className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
              activeTab === 'all' ? 'bg-black/20 text-black' : 'bg-[#181818] text-[#777]'
            }`}
          >
            {units1AS.length + units2ASScience.length + units2ASLettres.length + units3ASScience.length + units3ASLettres.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('1AS')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-serif font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === '1AS'
              ? 'bg-emerald-500 text-black shadow-md'
              : 'text-[#888] hover:text-white hover:bg-[#141414]'
          }`}
        >
          <span>📘</span>
          <span>السنة الأولى 1AS</span>
          <span
            className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
              activeTab === '1AS' ? 'bg-black/20 text-black' : 'bg-[#181818] text-[#777]'
            }`}
          >
            {units1AS.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('2AS')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-serif font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === '2AS'
              ? 'bg-sky-500 text-black shadow-md'
              : 'text-[#888] hover:text-white hover:bg-[#141414]'
          }`}
        >
          <span>📗</span>
          <span>السنة الثانية 2AS</span>
          <span
            className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
              activeTab === '2AS' ? 'bg-black/20 text-black' : 'bg-[#181818] text-[#777]'
            }`}
          >
            {units2ASScience.length + units2ASLettres.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('3AS')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-serif font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === '3AS'
              ? 'bg-amber-500 text-black shadow-md'
              : 'text-[#888] hover:text-white hover:bg-[#141414]'
          }`}
        >
          <span>🎯</span>
          <span>السنة الثالثة 3AS (بكالوريا)</span>
          <span
            className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
              activeTab === '3AS' ? 'bg-black/20 text-black' : 'bg-[#181818] text-[#777]'
            }`}
          >
            {units3ASScience.length + units3ASLettres.length}
          </span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* UNIT CARDS CONTAINER (With strict stream isolation & no mixing) */}
      {/* ========================================================================= */}
      <div className="space-y-8">
        {/* 1AS Units (Shown when 'all' or '1AS') */}
        {(activeTab === 'all' || activeTab === '1AS') && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-[#1f1f1f]">
              <span className="text-xl">📘</span>
              <h4 className="text-lg font-serif font-bold text-emerald-400">
                السنة الأولى ثانوي (1AS) — جذع مشترك (آداب وعلوم)
              </h4>
              <span className="text-xs px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                كتاب At the Crossroads • 5 وحدات
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {units1AS.map(renderUnitCard)}
            </div>
          </div>
        )}

        {/* 2AS Units (Shown when 'all' or '2AS') — Separated strictly by Stream */}
        {(activeTab === 'all' || activeTab === '2AS') && (
          <div className="space-y-6 pt-2">
            <div className="flex items-center gap-2.5 pb-2 border-b border-[#1f1f1f]">
              <span className="text-xl">📗</span>
              <h4 className="text-lg font-serif font-bold text-sky-400">
                السنة الثانية ثانوي (2AS) — مقسومة إلى مسارين مستقلين
              </h4>
              <span className="text-xs px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-400 border border-sky-500/20 font-mono">
                كتاب Getting Through • 7 وحدات معتمدة
              </span>
            </div>

            {/* Stream 1: 2AS Science */}
            <div className="space-y-3 pl-2 border-r-2 border-sky-500/40 pr-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🔬</span>
                  <h5 className="text-sm md:text-base font-serif font-bold text-sky-300">
                    مسار الشعب العلمية والتكنولوجية (2AS Science)
                  </h5>
                  <span className="text-[11px] text-[#777] font-mono">
                    (علوم تجريبية • رياضيات • تقني رياضي)
                  </span>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 font-mono">
                  3 وحدات
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {units2ASScience.map(renderUnitCard)}
              </div>
            </div>

            {/* Stream 2: 2AS Lettres */}
            <div className="space-y-3 pl-2 border-r-2 border-amber-500/40 pr-3 pt-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">📚</span>
                  <h5 className="text-sm md:text-base font-serif font-bold text-amber-300">
                    مسار شعبة الآداب واللغات الأجنبية (2AS Lettres & Langues)
                  </h5>
                  <span className="text-[11px] text-[#777] font-mono">
                    (آداب وفلسفة • لغات أجنبية)
                  </span>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-mono">
                  4 وحدات
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {units2ASLettres.map(renderUnitCard)}
              </div>
            </div>
          </div>
        )}

        {/* 3AS Units (Shown when 'all' or '3AS') — Separated strictly by Stream */}
        {(activeTab === 'all' || activeTab === '3AS') && (
          <div className="space-y-6 pt-2">
            <div className="flex items-center gap-2.5 pb-2 border-b border-[#1f1f1f]">
              <span className="text-xl">🎯</span>
              <h4 className="text-lg font-serif font-bold text-amber-400">
                السنة الثالثة ثانوي (3AS) — التحضير الرسمي لشهادة البكالوريا
              </h4>
              <span className="text-xs px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                كتاب New Prospects • 9 وحدات رسمية
              </span>
            </div>

            {/* Stream 1: 3AS Science */}
            <div className="space-y-3 pl-2 border-r-2 border-sky-500/40 pr-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🔬</span>
                  <h5 className="text-sm md:text-base font-serif font-bold text-sky-300">
                    بكالوريا الشعب العلمية والتكنولوجية (3AS Science)
                  </h5>
                  <span className="text-[11px] text-[#777] font-mono">
                    (علوم تجريبية • رياضيات • تقني رياضي • تسيير واقتصاد)
                  </span>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 font-mono">
                  4 وحدات
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {units3ASScience.map(renderUnitCard)}
              </div>
            </div>

            {/* Stream 2: 3AS Lettres */}
            <div className="space-y-3 pl-2 border-r-2 border-purple-500/40 pr-3 pt-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🏛️</span>
                  <h5 className="text-sm md:text-base font-serif font-bold text-purple-300">
                    بكالوريا شعبة الآداب واللغات الأجنبية (3AS Lettres & Langues)
                  </h5>
                  <span className="text-[11px] text-[#777] font-mono">
                    (آداب وفلسفة • لغات أجنبية)
                  </span>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 font-mono">
                  5 وحدات
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {units3ASLettres.map(renderUnitCard)}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
