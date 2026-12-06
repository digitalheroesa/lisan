import React, { useState } from 'react';
import {
  EducationLevelCategory,
  MiddleSchoolYear,
  SecondarySchoolYear,
  SecondaryStream,
  UniversityYear,
  EnglishProficiencyLevel,
  StudentProfile
} from '../types';
import {
  universityInstitutes,
  secondaryStreamsList,
  AFLOU_UNIVERSITY_NAME_AR,
  AFLOU_WEBSITE_URL,
  englishDeptOfficialModules
} from '../data/curriculumData';
import { PlacementTestModal } from './PlacementTestModal';
import { sounds } from '../utils/audioEffects';
import {
  Sparkles,
  Bot,
  GraduationCap,
  BookOpen,
  Compass,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  ExternalLink,
  Lock,
  User,
  Calendar,
  Layers,
  Award
} from 'lucide-react';

interface ConversationalOnboardingProps {
  onProfileCreated: (profile: StudentProfile) => void;
  onCancel?: () => void;
  existingProfilesCount?: number;
}

type OnboardingStep =
  | 'welcome'
  | 'education_level'
  | 'school_year'
  | 'stream'
  | 'university_institute'
  | 'university_specialization'
  | 'english_level'
  | 'profile_credentials';

const avatars = ['🎓', '🦁', '⚡', '🚀', '🌟', '📚', '🦉', '💡'];

export const ConversationalOnboarding: React.FC<ConversationalOnboardingProps> = ({
  onProfileCreated,
  onCancel,
  existingProfilesCount = 0
}) => {
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('welcome');

  // Collected fields
  const [educationLevel, setEducationLevel] = useState<EducationLevelCategory | null>(null);
  const [middleYear, setMiddleYear] = useState<MiddleSchoolYear | null>(null);
  const [secondaryYear, setSecondaryYear] = useState<SecondarySchoolYear | null>(null);
  const [secondaryStream, setSecondaryStream] = useState<SecondaryStream | null>(null);
  const [universityYear, setUniversityYear] = useState<UniversityYear | null>(null);
  const [universityInstituteId, setUniversityInstituteId] = useState<string | null>(null);
  const [universitySpecializationId, setUniversitySpecializationId] = useState<string | null>(null);
  const [customSpecializationName, setCustomSpecializationName] = useState<string>('');
  const [englishLevel, setEnglishLevel] = useState<EnglishProficiencyLevel>('beginner');
  const [studentName, setStudentName] = useState('');
  const [secretCode, setSecretCode] = useState(''); // DDMMYYYY
  const [selectedAvatar, setSelectedAvatar] = useState(avatars[0]);

  const [isPlacementTestOpen, setIsPlacementTestOpen] = useState(false);
  const [placementTestScore, setPlacementTestScore] = useState<number | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);

  const selectedInstitute = universityInstitutes.find((inst) => inst.id === universityInstituteId);
  const isEnglishDept =
    selectedInstitute?.specializations.find((s) => s.id === universitySpecializationId)
      ?.isEnglishDept || false;

  const handleEducationLevelSelect = (lvl: EducationLevelCategory) => {
    setEducationLevel(lvl);
    sounds.playClick();
    if (lvl === 'primary') {
      // Primary has NO year division! Single rich path directly.
      setCurrentStep('english_level');
    } else {
      setCurrentStep('school_year');
    }
  };

  const handleMiddleYearSelect = (year: MiddleSchoolYear) => {
    setMiddleYear(year);
    sounds.playClick();
    setCurrentStep('english_level');
  };

  const handleSecondaryYearSelect = (year: SecondarySchoolYear) => {
    setSecondaryYear(year);
    sounds.playClick();
    if (year === '1AS') {
      // Common core, no stream division
      setSecondaryStream(null);
      setCurrentStep('english_level');
    } else {
      // 2AS or 3AS: Mandatory stream question
      setCurrentStep('stream');
    }
  };

  const handleSecondaryStreamSelect = (stream: SecondaryStream) => {
    setSecondaryStream(stream);
    sounds.playClick();
    setCurrentStep('english_level');
  };

  const handleUniversityYearSelect = (year: UniversityYear) => {
    setUniversityYear(year);
    sounds.playClick();
    setCurrentStep('university_institute');
  };

  const handleUniversityInstituteSelect = (instId: string) => {
    setUniversityInstituteId(instId);
    sounds.playClick();
    if (instId === 'other') {
      setUniversitySpecializationId('other');
      setCurrentStep('university_specialization');
    } else {
      setCurrentStep('university_specialization');
    }
  };

  const handleUniversitySpecSelect = (specId: string) => {
    setUniversitySpecializationId(specId);
    sounds.playClick();
    setCurrentStep('english_level');
  };

  const handleEnglishLevelSelect = (lvl: EnglishProficiencyLevel) => {
    setEnglishLevel(lvl);
    sounds.playClick();
    setCurrentStep('profile_credentials');
  };

  const handlePlacementTestComplete = (
    recommendedLevel: EnglishProficiencyLevel,
    score: number
  ) => {
    setEnglishLevel(recommendedLevel);
    setPlacementTestScore(score);
    setIsPlacementTestOpen(false);
    sounds.playSuccess();
    setCurrentStep('profile_credentials');
  };

  const handleFinalizeProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = studentName.trim();
    const cleanCode = secretCode.trim().replace(/\D/g, '');

    if (!trimmedName) {
      setFormError('يرجى إدخال اسم الطالب.');
      return;
    }

    if (cleanCode.length !== 8) {
      setFormError(
        'الرمز السري يجب أن يكون تاريخ ميلادك بالصيغة DDMMYYYY (مثال: 12052010 لـ 12 ماي 2010).'
      );
      return;
    }

    if (!educationLevel) {
      setFormError('يرجى تحديد مرحلتك التعليمية.');
      return;
    }

    const newProfile: StudentProfile = {
      id: 'student_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
      name: trimmedName,
      secretCode: cleanCode,
      avatar: selectedAvatar,
      educationLevel,
      middleYear: middleYear || undefined,
      secondaryYear: secondaryYear || undefined,
      secondaryStream: secondaryStream || undefined,
      universityYear: universityYear || undefined,
      universityInstituteId: universityInstituteId || undefined,
      universitySpecializationId: universitySpecializationId || undefined,
      customSpecializationName: customSpecializationName.trim() || undefined,
      englishLevel,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
      stats: {
        points: 50, // Welcome points
        stars: 1,
        completedLessonsCount: 0,
        streak: 1,
        lastActiveDate: new Date().toISOString().split('T')[0]
      },
      progress: {},
      favorites: [],
      placementTestScore,
      placementTestDate: placementTestScore !== undefined ? new Date().toISOString() : undefined
    };

    sounds.playSuccess();
    onProfileCreated(newProfile);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#e0e0e0] flex flex-col justify-center items-center px-4 py-8 relative overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#c5a059]/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#1a1a1a]/80 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-2xl bg-[#0d0d0d] border border-[#222] rounded-3xl p-6 md:p-10 shadow-2xl">
        {/* Top Motivational Quote Banner */}
        <div className="p-4 rounded-2xl bg-[#121212] border border-[#c5a059]/30 text-center mb-8 relative">
          <div className="text-[#c5a059] text-[11px] font-bold uppercase tracking-widest mb-1 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
            <span>حكمة الانطلاق • أكاديمية أبطال ديجيتال</span>
          </div>
          <p className="text-sm md:text-base font-serif font-bold text-white tracking-wide leading-relaxed">
            "A journey of a thousand miles begins with a single step, and mastering a language begins with a single word."
          </p>
          <p className="text-xs text-[#c5a059] mt-1 font-serif">
            "رحلة الألف ميل تبدأ بخطوة، وإتقان لغة يبدأ بكلمة."
          </p>
        </div>

        {/* Assistant Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#161616] border border-[#c5a059]/50 flex items-center justify-center text-2xl text-[#c5a059] shadow-inner shrink-0">
            <Bot className="w-6 h-6 text-[#c5a059]" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#181818] border border-[#2a2a2a] text-[10px] text-[#c5a059] font-medium mb-1">
              <span>المساعد الذكي للأكاديمية</span>
            </div>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-white">
              أكاديمية أبطال ديجيتال — Digital Heroes Academy
            </h2>
            <p className="text-xs text-[#888] mt-0.5">
              متخصصة حصرياً في تعليم وتدريب اللغة الإنجليزية وفق منهجية تفاعلية شاملة
            </p>
          </div>
        </div>

        {/* STEP 1: WELCOME SCREEN */}
        {currentStep === 'welcome' && (
          <div className="space-y-6 text-right">
            <div className="p-5 rounded-2xl bg-[#141414] border border-[#222] space-y-3">
              <div className="text-sm md:text-base font-serif font-bold text-white leading-relaxed">
                أهلاً بك في أكاديمية أبطال ديجيتال لتعليم اللغة الإنجليزية.
              </div>
              <p className="text-xs text-[#aaa] leading-relaxed">
                أنا مساعدك التعليمي، وسأرافقك خطوة بخطوة في رحلتك لتعلم وإتقان اللغة الإنجليزية (استماعاً، نطقاً، قواعد، ومحادثة).
              </p>
              <p className="text-xs text-[#888] leading-relaxed">
                سنقوم معاً ببناء مسارك التعليمي المخصص بحسب مستواك الدراسي واحتياجاتك الأكاديمية والشخصية.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setCurrentStep('education_level');
                }}
                className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-sm shadow-lg transition-all transform hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>ابدأ رحلة التعلم معي 🚀</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              {existingProfilesCount > 0 && onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="w-full sm:w-auto py-3.5 px-6 rounded-xl bg-[#141414] border border-[#2a2a2a] hover:border-[#444] text-xs text-[#aaa] hover:text-white transition-all cursor-pointer"
                >
                  العودة لقائمة الطلاب المحفوظين
                </button>
              )}
            </div>
          </div>
        )}

        {/* STEP 2: EDUCATION LEVEL */}
        {currentStep === 'education_level' && (
          <div className="space-y-6 text-right">
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
              <div className="text-sm font-serif font-bold text-white mb-1">
                ما هي مرحلتك التعليمية الحالية؟
              </div>
              <div className="text-xs text-[#888]">
                اختر مرحلتك لنخصص لك الدروس والمحتوى الأكاديمي المناسب
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                {
                  id: 'primary' as EducationLevelCategory,
                  nameAr: 'ابتدائي (Primary)',
                  desc: 'مسار ثري ومباشر (الحروف، الأرقام، الألوان، العائلة، الحيوانات، الأطعمة والتعليمات)',
                  icon: '🌱'
                },
                {
                  id: 'middle' as EducationLevelCategory,
                  nameAr: 'متوسط (Middle School)',
                  desc: 'سنوات 1AM إلى 4AM مع التحضير لشهادة BEM والمحادثة اليومية',
                  icon: '📚'
                },
                {
                  id: 'secondary' as EducationLevelCategory,
                  nameAr: 'ثانوي (Secondary School)',
                  desc: 'سنوات 1AS إلى 3AS، الشعب العلمية والأدبية، والتحضير للبكالوريا BAC',
                  icon: '🎯'
                },
                {
                  id: 'university' as EducationLevelCategory,
                  nameAr: 'جامعي (University)',
                  desc: 'معاهد المركز الجامعي شريف بوشوشة - أفلو (قسم الإنجليزية، الإعلام الآلي، الاقتصاد، الحقوق...)',
                  icon: '🎓'
                }
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => handleEducationLevelSelect(lvl.id)}
                  className="p-5 rounded-2xl bg-[#121212] border border-[#222] hover:border-[#c5a059] hover:bg-[#161616] text-right transition-all group cursor-pointer flex flex-col justify-between"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl p-2 rounded-xl bg-[#1a1a1a] border border-[#282828] group-hover:border-[#c5a059]/40">
                      {lvl.icon}
                    </span>
                    <span className="font-serif font-bold text-base text-white group-hover:text-[#c5a059] transition-colors">
                      {lvl.nameAr}
                    </span>
                  </div>
                  <p className="text-xs text-[#888] leading-relaxed">
                    {lvl.desc}
                  </p>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCurrentStep('welcome')}
              className="text-xs text-[#777] hover:text-white flex items-center gap-1 cursor-pointer pt-2"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>الرجوع للسابق</span>
            </button>
          </div>
        )}

        {/* STEP 3: SCHOOL YEAR */}
        {currentStep === 'school_year' && (
          <div className="space-y-6 text-right">
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
              <div className="text-sm font-serif font-bold text-white mb-1">
                في أي سنة دراسية تدرس حالياً؟
              </div>
              <div className="text-xs text-[#888]">
                مرحلة:{' '}
                {educationLevel === 'middle'
                  ? 'التعليم المتوسط'
                  : educationLevel === 'secondary'
                  ? 'التعليم الثانوي'
                  : 'التعليم الجامعي'}
              </div>
            </div>

            {/* Middle School Years */}
            {educationLevel === 'middle' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: '1AM' as MiddleSchoolYear, name: 'السنة الأولى متوسط — 1AM' },
                  { id: '2AM' as MiddleSchoolYear, name: 'السنة الثانية متوسط — 2AM' },
                  { id: '3AM' as MiddleSchoolYear, name: 'السنة الثالثة متوسط — 3AM' },
                  { id: '4AM' as MiddleSchoolYear, name: 'السنة الرابعة متوسط — 4AM (شهادة BEM)' }
                ].map((y) => (
                  <button
                    key={y.id}
                    type="button"
                    onClick={() => handleMiddleYearSelect(y.id)}
                    className="p-4 rounded-xl bg-[#121212] border border-[#222] hover:border-[#c5a059] text-right font-serif font-bold text-xs text-white hover:text-[#c5a059] transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>{y.name}</span>
                    <ArrowLeft className="w-4 h-4 text-[#666]" />
                  </button>
                ))}
              </div>
            )}

            {/* Secondary School Years */}
            {educationLevel === 'secondary' && (
              <div className="grid grid-cols-1 gap-3">
                {[
                  {
                    id: '1AS' as SecondarySchoolYear,
                    name: 'السنة الأولى ثانوي — 1AS (جذع مشترك)',
                    desc: 'جذع مشترك علوم وتكنولوجيا / جذع مشترك آداب — محتوى موحد'
                  },
                  {
                    id: '2AS' as SecondarySchoolYear,
                    name: 'السنة الثانية ثانوي — 2AS (تحديد الشعبة)',
                    desc: 'اختيار الشعبة (علمية أو أدبية) وتثبيتها للبكالوريا'
                  },
                  {
                    id: '3AS' as SecondarySchoolYear,
                    name: 'السنة الثالثة ثانوي — 3AS (شهادة البكالوريا BAC)',
                    desc: 'تحضير مكثف لمواضيع شهادة البكالوريا الرسمية والوحدات الأكاديمية'
                  }
                ].map((y) => (
                  <button
                    key={y.id}
                    type="button"
                    onClick={() => handleSecondaryYearSelect(y.id)}
                    className="p-4 rounded-xl bg-[#121212] border border-[#222] hover:border-[#c5a059] text-right transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-serif font-bold text-sm text-white group-hover:text-[#c5a059]">
                        {y.name}
                      </div>
                      <div className="text-xs text-[#777] mt-0.5">{y.desc}</div>
                    </div>
                    <ArrowLeft className="w-4 h-4 text-[#666]" />
                  </button>
                ))}
              </div>
            )}

            {/* University Years (Locked strictly to L1 — Semester 1 for English Licence) */}
            {educationLevel === 'university' && (
              <div className="grid grid-cols-1 gap-3">
                {[
                  {
                    id: 'L1' as UniversityYear,
                    name: 'السنة الأولى ليسانس لغة إنجليزية — L1 (السداسي الأول S1 • L1-ENG-S1)'
                  }
                ].map((y) => (
                  <button
                    key={y.id}
                    type="button"
                    onClick={() => {
                      setUniversityYear('L1');
                      setUniversityInstituteId('lit_lang');
                      setUniversitySpecializationId('english_dept');
                      sounds.playClick();
                      setCurrentStep('english_level');
                    }}
                    className="p-4 rounded-xl bg-[#121212] border border-[#c5a059]/50 hover:border-[#c5a059] text-right font-serif font-bold text-xs text-white hover:text-[#c5a059] transition-all cursor-pointer flex items-center justify-between"
                  >
                    <span>{y.name}</span>
                    <ArrowLeft className="w-4 h-4 text-[#c5a059]" />
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setCurrentStep('education_level')}
              className="text-xs text-[#777] hover:text-white flex items-center gap-1 cursor-pointer pt-2"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>الرجوع للسابق</span>
            </button>
          </div>
        )}

        {/* STEP 4: SECONDARY STREAM (2AS & 3AS) */}
        {currentStep === 'stream' && (
          <div className="space-y-6 text-right">
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
              <div className="text-sm font-serif font-bold text-white mb-1">
                ما هي شعبتك في التعليم الثانوي ({secondaryYear})؟
              </div>
              <div className="text-xs text-[#888]">
                ملاحظة منهجية: شعبة السنة الثانية ثانوي هي نفسها شعبة البكالوريا وتحدد طبيعة النصوص والمصطلحات الإنجليزية.
              </div>
            </div>

            <div className="space-y-4">
              {secondaryStreamsList.map((grp) => (
                <div key={grp.group} className="space-y-2">
                  <div className="text-xs font-serif font-bold text-[#c5a059] px-1">
                    {grp.groupNameAr}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {grp.streams.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => handleSecondaryStreamSelect(st.id as SecondaryStream)}
                        className="p-3.5 rounded-xl bg-[#121212] border border-[#222] hover:border-[#c5a059] text-right text-xs font-serif font-bold text-white hover:text-[#c5a059] transition-all cursor-pointer flex items-center justify-between"
                      >
                        <span>{st.nameAr}</span>
                        <ArrowLeft className="w-4 h-4 text-[#666]" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCurrentStep('school_year')}
              className="text-xs text-[#777] hover:text-white flex items-center gap-1 cursor-pointer pt-2"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>الرجوع للسابق</span>
            </button>
          </div>
        )}

        {/* STEP 5: UNIVERSITY INSTITUTE */}
        {currentStep === 'university_institute' && (
          <div className="space-y-6 text-right">
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
              <div className="text-sm font-serif font-bold text-white mb-1">
                ما هو معهدك بالمركز الجامعي شريف بوشوشة — أفلو؟
              </div>
              <div className="text-xs text-[#888]">
                اختر المعهد التابع له تخصصك من بين المعاهد الخمسة المعتمدة
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {universityInstitutes.map((inst) => (
                <button
                  key={inst.id}
                  type="button"
                  onClick={() => handleUniversityInstituteSelect(inst.id)}
                  className="p-4 rounded-xl bg-[#121212] border border-[#222] hover:border-[#c5a059] text-right transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{inst.icon}</span>
                    <div>
                      <div className="font-serif font-bold text-xs md:text-sm text-white group-hover:text-[#c5a059]">
                        {inst.nameAr}
                      </div>
                      <div className="text-[11px] text-[#777]">{inst.nameEn}</div>
                    </div>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-[#666]" />
                </button>
              ))}

              {/* Other Institute Option */}
              <button
                type="button"
                onClick={() => handleUniversityInstituteSelect('other')}
                className="p-3.5 rounded-xl bg-[#121212] border border-[#222] hover:border-[#c5a059] text-right text-xs font-serif font-bold text-[#aaa] hover:text-white transition-all cursor-pointer flex items-center justify-between"
              >
                <span>🏛️ تخصص آخر أو جامعة أخرى</span>
                <ArrowLeft className="w-4 h-4 text-[#666]" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setCurrentStep('school_year')}
              className="text-xs text-[#777] hover:text-white flex items-center gap-1 cursor-pointer pt-2"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>الرجوع للسابق</span>
            </button>
          </div>
        )}

        {/* STEP 6: UNIVERSITY SPECIALIZATION */}
        {currentStep === 'university_specialization' && (
          <div className="space-y-6 text-right">
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
              <div className="text-sm font-serif font-bold text-white mb-1">
                ما هو تخصصك الدقيق؟
              </div>
              <div className="text-xs text-[#888]">
                {selectedInstitute ? selectedInstitute.nameAr : 'تخصص جامعي مخصص'}
              </div>
            </div>

            {selectedInstitute ? (
              <div className="space-y-3">
                {selectedInstitute.specializations.map((spec) => (
                  <button
                    key={spec.id}
                    type="button"
                    onClick={() => handleUniversitySpecSelect(spec.id)}
                    className="w-full p-4 rounded-xl bg-[#121212] border border-[#222] hover:border-[#c5a059] text-right transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-serif font-bold text-xs md:text-sm text-white group-hover:text-[#c5a059]">
                        {spec.nameAr}
                      </div>
                      <div className="text-[11px] text-[#777] mt-0.5">
                        {spec.nameEn} • {spec.recommendedEsp}
                      </div>
                    </div>
                    <ArrowLeft className="w-4 h-4 text-[#666]" />
                  </button>
                ))}

                {/* Other Specialization within the institute */}
                <div className="pt-2">
                  <div className="text-xs text-[#888] mb-2">أو اكتب تخصصك يدوياً:</div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customSpecializationName}
                      onChange={(e) => setCustomSpecializationName(e.target.value)}
                      placeholder="مثال: طب عام، هندسة معمارية، بيوتكنولوجيا..."
                      className="flex-1 p-3 rounded-xl bg-[#141414] border border-[#2a2a2a] text-xs text-white placeholder-[#555] focus:outline-none focus:border-[#c5a059]"
                    />
                    <button
                      type="button"
                      disabled={!customSpecializationName.trim()}
                      onClick={() => handleUniversitySpecSelect('custom')}
                      className="px-5 py-3 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] disabled:bg-[#222] disabled:text-[#666] text-black font-serif font-bold text-xs transition-all cursor-pointer"
                    >
                      تأكيد
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Custom Specialization Free Input */
              <div className="space-y-4">
                <input
                  type="text"
                  value={customSpecializationName}
                  onChange={(e) => setCustomSpecializationName(e.target.value)}
                  placeholder="اكتب اسم تخصصك الجامعي (مثال: Medical English, Engineering...)"
                  className="w-full p-3.5 rounded-xl bg-[#141414] border border-[#2a2a2a] text-xs text-white placeholder-[#555] focus:outline-none focus:border-[#c5a059]"
                />
                <button
                  type="button"
                  disabled={!customSpecializationName.trim()}
                  onClick={() => handleUniversitySpecSelect('custom')}
                  className="w-full py-3 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] disabled:bg-[#222] disabled:text-[#666] text-black font-serif font-bold text-xs transition-all cursor-pointer"
                >
                  متابعة إلى تحديد مستوى اللغة
                </button>
              </div>
            )}

            {/* Mandatory English Department notice */}
            <div className="p-3 rounded-xl bg-[#0a0a0a] border border-[#1f1f1f] text-[11px] text-[#777] leading-relaxed">
              🏛️ تنبيه مرجعي: برامج ومقررات المركز الجامعي شريف بوشوشة - أفلو خاضعة للتحيين وفق قرارات الوزارة (MESRS). الموقع الرسمي:{' '}
              <a
                href={AFLOU_WEBSITE_URL}
                target="_blank"
                rel="noreferrer"
                className="text-[#c5a059] hover:underline inline-flex items-center gap-0.5"
              >
                <span>cu-aflou.edu.dz</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setCurrentStep('university_institute')}
              className="text-xs text-[#777] hover:text-white flex items-center gap-1 cursor-pointer pt-2"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>الرجوع للسابق</span>
            </button>
          </div>
        )}

        {/* STEP 7: ENGLISH PROFICIENCY LEVEL / PLACEMENT TEST */}
        {currentStep === 'english_level' && (
          <div className="space-y-6 text-right">
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
              <div className="text-sm font-serif font-bold text-white mb-1">
                هل تعرف مستواك في اللغة الإنجليزية؟
              </div>
              <div className="text-xs text-[#888]">
                يمكنك اختيار مستواك مباشرة أو خوض اختبار تحديد المستوى الذكي المجاني
              </div>
            </div>

            {/* Placement Test Button */}
            <button
              type="button"
              onClick={() => setIsPlacementTestOpen(true)}
              className="w-full p-5 rounded-2xl bg-gradient-to-r from-[#1a1710] to-[#141414] border border-[#c5a059] hover:border-[#d4af37] text-right transition-all cursor-pointer flex items-center justify-between group shadow-lg"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#241e12] border border-[#c5a059]/60 flex items-center justify-center text-xl text-[#c5a059]">
                  🎯
                </div>
                <div>
                  <div className="font-serif font-bold text-sm text-white group-hover:text-[#c5a059]">
                    "لا أعرف مستواي في الإنجليزية"
                  </div>
                  <div className="text-xs text-[#c5a059] mt-0.5 font-sans">
                    بدء اختبار تحديد المستوى الذكي (مفردات، قواعد، استماع ونطق) ➔
                  </div>
                </div>
              </div>
              <Sparkles className="w-5 h-5 text-[#c5a059]" />
            </button>

            <div className="relative flex items-center justify-center my-2">
              <div className="border-t border-[#222] w-full" />
              <span className="bg-[#0d0d0d] px-3 text-[11px] text-[#666]">أو حدد مستواك يدوياً</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { id: 'beginner' as EnglishProficiencyLevel, name: 'Beginner — مبتدئ', desc: 'الحروف والأساسيات الأولى' },
                { id: 'elementary' as EnglishProficiencyLevel, name: 'Elementary — أساسي', desc: 'الجمل البسيطة والمفردات اليومية' },
                { id: 'intermediate' as EnglishProficiencyLevel, name: 'Intermediate — متوسط', desc: 'محادثة وتراكيب ونصوص متنوعة' },
                { id: 'upper_intermediate' as EnglishProficiencyLevel, name: 'Upper Intermediate — فوق المتوسط', desc: 'نصوص أكاديمية متقدمة ومصطلحات تخصصية' }
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => handleEnglishLevelSelect(lvl.id)}
                  className="p-3.5 rounded-xl bg-[#121212] border border-[#222] hover:border-[#c5a059] text-right transition-all cursor-pointer"
                >
                  <div className="font-serif font-bold text-xs text-white hover:text-[#c5a059]">
                    {lvl.name}
                  </div>
                  <div className="text-[11px] text-[#777] mt-0.5">{lvl.desc}</div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                if (educationLevel === 'primary') setCurrentStep('education_level');
                else if (educationLevel === 'university') setCurrentStep('university_specialization');
                else if (educationLevel === 'secondary' && secondaryYear !== '1AS') setCurrentStep('stream');
                else setCurrentStep('school_year');
              }}
              className="text-xs text-[#777] hover:text-white flex items-center gap-1 cursor-pointer pt-2"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>الرجوع للسابق</span>
            </button>
          </div>
        )}

        {/* STEP 8: STUDENT PROFILE CREDENTIALS (NAME + BIRTHDATE SECRET CODE) */}
        {currentStep === 'profile_credentials' && (
          <form onSubmit={handleFinalizeProfile} className="space-y-6 text-right">
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
              <div className="text-sm font-serif font-bold text-white mb-1">
                إنشاء الملف الشخصي المحلي للطالب
              </div>
              <div className="text-xs text-[#888]">
                يحفظ تقدمك وشهاداتك محلياً على هذا الجهاز بدون الحاجة لبريد أو كلمة مرور
              </div>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-800/50 text-xs text-rose-300">
                {formError}
              </div>
            )}

            {/* Avatar Selection */}
            <div>
              <label className="block text-xs text-[#aaa] font-medium mb-2">
                اختر رمز شخصيتك الرمزية (Avatar):
              </label>
              <div className="flex flex-wrap gap-2">
                {avatars.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setSelectedAvatar(av)}
                    className={`w-11 h-11 rounded-xl text-xl flex items-center justify-center transition-all cursor-pointer ${
                      selectedAvatar === av
                        ? 'bg-[#c5a059] text-black border-2 border-white scale-110 shadow-md'
                        : 'bg-[#141414] border border-[#222] hover:border-[#444]'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            {/* Name Input */}
            <div>
              <label className="block text-xs text-[#aaa] font-medium mb-1.5 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>اسم الطالب:</span>
              </label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="اكتب اسمك الكامل أو لقبك التعليمي..."
                className="w-full p-3.5 rounded-xl bg-[#141414] border border-[#2a2a2a] text-xs text-white placeholder-[#555] focus:outline-none focus:border-[#c5a059]"
              />
            </div>

            {/* Secret Code (Birthdate DDMMYYYY) */}
            <div>
              <label className="block text-xs text-[#aaa] font-medium mb-1 flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>الرمز السري = تاريخ ميلادك (DDMMYYYY):</span>
              </label>
              <div className="text-[11px] text-[#777] mb-1.5">
                مثال: إذا كان تاريخ ميلادك 12 ماي 2010 اكتب: <span className="text-[#c5a059] font-mono">12052010</span>
              </div>
              <input
                type="text"
                required
                maxLength={8}
                value={secretCode}
                onChange={(e) => setSecretCode(e.target.value.replace(/\D/g, ''))}
                placeholder="12052010"
                className="w-full p-3.5 rounded-xl bg-[#141414] border border-[#2a2a2a] text-sm text-white tracking-widest font-mono placeholder-[#555] focus:outline-none focus:border-[#c5a059] text-left"
                dir="ltr"
              />
            </div>

            {/* Summary Tag */}
            <div className="p-3.5 rounded-xl bg-[#101010] border border-[#222] text-xs space-y-1">
              <div className="text-[#888]">ملخص مسارك التعليمي:</div>
              <div className="font-serif font-bold text-white flex flex-wrap gap-2 text-[11px]">
                <span className="px-2 py-0.5 rounded bg-[#181818] border border-[#2a2a2a] text-[#c5a059]">
                  {educationLevel === 'primary'
                    ? 'ابتدائي (Primary)'
                    : educationLevel === 'middle'
                    ? `متوسط (${middleYear})`
                    : educationLevel === 'secondary'
                    ? `ثانوي (${secondaryYear}${secondaryStream ? ` • ${secondaryStream}` : ''})`
                    : `جامعي (${universityYear}${universitySpecializationId ? ` • ${universitySpecializationId}` : ''})`}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#181818] border border-[#2a2a2a] text-emerald-400">
                  مستوى الإنجليزية: {englishLevel}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-sm shadow-xl transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              حفظ الملف وبدء رحلة التعلم 🚀
            </button>
          </form>
        )}
      </div>

      {/* Placement Test Modal */}
      <PlacementTestModal
        isOpen={isPlacementTestOpen}
        onClose={() => setIsPlacementTestOpen(false)}
        onComplete={handlePlacementTestComplete}
      />
    </div>
  );
};
