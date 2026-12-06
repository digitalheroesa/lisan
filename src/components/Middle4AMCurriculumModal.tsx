import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Award,
  Layers,
  Sparkles,
  Compass,
  GraduationCap,
  Shield,
  HeartHandshake
} from 'lucide-react';
import { MIDDLE_4AM_OFFICIAL_DOCUMENT } from '../data/middle4AMCurriculum';

interface Middle4AMCurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Middle4AMCurriculumModal: React.FC<Middle4AMCurriculumModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'sequences' | 'framework' | 'bemSystem'>('sequences');

  if (!isOpen) return null;

  const doc = MIDDLE_4AM_OFFICIAL_DOCUMENT;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl my-6 bg-[#0d0d0d] border border-emerald-500/40 rounded-3xl p-5 sm:p-8 shadow-2xl text-[#e0e0e0] max-h-[92vh] overflow-y-auto text-right">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-2 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] text-[#888] hover:text-white border border-[#222] transition-colors cursor-pointer"
          title="إغلاق"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Official Header */}
        <div className="pb-5 border-b border-[#222] mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-[#161616] border border-emerald-500/50 flex items-center justify-center text-emerald-400 shadow-inner">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-serif font-bold text-emerald-400 block">
                {doc.country} • {doc.ministry}
              </span>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-white leading-snug">
                {doc.title}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-[11px] text-[#aaa] mt-3">
            <span className="px-2.5 py-1 rounded-lg bg-[#141414] border border-[#222]">
              📚 المرجع: {doc.officialTextbook}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#141414] border border-[#222]">
              📅 السنة الدراسية: {doc.academicYear}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold">
              🎯 إجمالي الحصص: {doc.totalSessions} حصة مرجعية
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#141414] border border-[#222]">
              📜 التحضير الرسمي: شهادة التعليم المتوسط (BEM)
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-6 border-b border-[#1c1c1c] text-xs font-serif font-bold">
          <button
            onClick={() => setActiveTab('sequences')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'sequences'
                ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>المقاطع الثلاثة والمراجعة النهائية (47 حصة)</span>
          </button>
          <button
            onClick={() => setActiveTab('framework')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'framework'
                ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>البنية الثابتة للدرس (رقمي وحضوري)</span>
          </button>
          <button
            onClick={() => setActiveTab('bemSystem')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'bemSystem'
                ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>نظام امتحان شهادة BEM ومعايير التقييم</span>
          </button>
        </div>

        {/* Tab 1: Sequences Detailed */}
        {activeTab === 'sequences' && (
          <div className="space-y-6">
            <p className="text-xs text-[#999] leading-relaxed">
              المخطط السنوي الرسمي الكامل للسنة الرابعة متوسط موزعة عبر الفصول الثلاثة والمراجعة الختامية لشهادة التعليم المتوسط (BEM):
            </p>

            <div className="grid grid-cols-1 gap-5">
              {doc.sequences.map((seq) => (
                <div
                  key={seq.num}
                  className="p-5 rounded-2xl bg-[#121212] border border-[#252525] space-y-4 hover:border-emerald-500/40 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#202020]">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-serif font-bold text-emerald-400">
                          {seq.term}
                        </span>
                        <span className="text-xs text-[#666]">•</span>
                        <span className="text-xs text-[#aaa]">
                          {seq.lessonsCount} حصة تعلمية
                        </span>
                      </div>
                      <h3 className="text-base font-serif font-bold text-white">
                        {seq.nameAr}
                      </h3>
                      <p className="text-xs text-emerald-300 font-mono mt-0.5" dir="ltr">
                        {seq.nameEn}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-[#ccc] space-y-2">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white">الكفاءة الختامية المستهدفة: </strong>
                        <span>{seq.competence}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Framework */}
        {activeTab === 'framework' && (
          <div className="space-y-6 text-xs text-[#ccc] leading-relaxed">
            <div className="p-5 rounded-2xl bg-[#121212] border border-[#222] space-y-4">
              <h3 className="text-sm font-serif font-bold text-emerald-400 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>البنية الثابتة لكل درس (المسار الموحد المعتمد)</span>
              </h3>
              <p className="text-[#aaa]">
                يمر كل درس بمسار منهجي متكامل:
                <strong className="text-white"> أستمع ← أفهم ← أتعلم الكلمات ← أنطق ← أبني الجملة ← أتكلم ← أكتب ← أتقوّم</strong>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="p-4 rounded-xl bg-[#161616] border border-sky-500/20 space-y-2">
                  <div className="font-serif font-bold text-sky-400 text-sm">
                    💻 الجزء الرقمي (45 دقيقة):
                  </div>
                  <ul className="space-y-1 text-[#bbb] list-disc list-inside">
                    <li>5 دقائق: مراجعة الحصة السابقة</li>
                    <li>5 دقائق: تمهيد بالصورة أو السؤال الموجه</li>
                    <li>12 دقيقة: استماع وفهم المسموع</li>
                    <li>7 دقائق: اكتساب المفردات الجديدة</li>
                    <li>7 دقائق: نطق سليم وتسجيل صوتي</li>
                    <li>6 دقائق: بناء الجملة واستنتاج القاعدة</li>
                    <li>3 دقائق: مهمة خروج تقويمية سريعة</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#161616] border border-emerald-500/20 space-y-2">
                  <div className="font-serif font-bold text-emerald-400 text-sm">
                    🏫 الجزء الحضوري في القسم (45 دقيقة):
                  </div>
                  <ul className="space-y-1 text-[#bbb] list-disc list-inside">
                    <li>5 دقائق: إعادة النطق والترديد الجماعي</li>
                    <li>10 دقائق: تصحيح أنشطة الفهم والاستيعاب</li>
                    <li>10 دقائق: تدريب تفاعلي ثنائي (Pair work)</li>
                    <li>10 دقائق: تدوين القاعدة والتطبيقات في الكراس</li>
                    <li>5 دقائق: تعبير شفهي ومحادثة تفاعلية</li>
                    <li>5 دقائق: التقييم التكويني والملاحظات</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: BEM Exam System */}
        {activeTab === 'bemSystem' && (
          <div className="space-y-6 text-xs text-[#ccc] leading-relaxed">
            <div className="p-5 rounded-2xl bg-[#121212] border border-[#222] space-y-4">
              <h3 className="text-sm font-serif font-bold text-emerald-400 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                <span>هيكل امتحان شهادة التعليم المتوسط (BEM) الرسمي</span>
              </h3>
              <p className="text-[#aaa]">
                يتكون اختبار شهادة BEM في مادة اللغة الإنجليزية من جزأين أساسيين على مدار ساعة ونصف:
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#161616] border border-[#2a2a2a] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-white text-sm">
                      Part One: A/ Reading Comprehension (07 pts)
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                      7 نقاط
                    </span>
                  </div>
                  <p className="text-[#aaa]">
                    قراءة سند (سيرة شخصية، وصف معلم، أو قضية مواطنة وبيئة)، الإجابة بصحيح/خطأ، أسئلة مباشرة، المرادفات والأضداد (Synonyms & Opposites).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#161616] border border-[#2a2a2a] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-white text-sm">
                      Part One: B/ Mastery of Language (07 pts)
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                      7 نقاط
                    </span>
                  </div>
                  <p className="text-[#aaa]">
                    أنشطة الترقيم والتصحيح، تصريف الأفعال بين قوسين (Tenses)، المبني للمجهول (Passive Voice)، المقارنة والتفضيل، وجدول تصنيف النطق (-ed أو -s).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#161616] border border-amber-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-amber-300 text-sm">
                      Part Two: Written Production / Situation of Integration (06 pts)
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                      6 نقاط
                    </span>
                  </div>
                  <p className="text-[#aaa]">
                    إنتاج فقرة إدماجية (وصف معلم، سيرة شخصية، تجربة حياة، أو رسالة تحسيسية بيئية) تُصحح وفق المعايير الأربعة: الوجاهة (Relevance)، الانسجام (Coherence)، سلامة اللغة (Correct use of language tools)، والإتقان (Excellence).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-4 border-t border-[#222] mt-6 flex items-center justify-between flex-wrap gap-3 text-xs text-[#777]">
          <span>الجمهورية الجزائرية الديمقراطية الشعبية • وزارة التربية الوطنية</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-serif font-bold transition-colors cursor-pointer"
          >
            إغلاق الوثيقة
          </button>
        </div>
      </div>
    </div>
  );
};
