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
  Cpu,
  Leaf,
  Users,
  Music
} from 'lucide-react';
import { MIDDLE_3AM_OFFICIAL_DOCUMENT } from '../data/middle3AMCurriculum';

interface Middle3AMCurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Middle3AMCurriculumModal: React.FC<Middle3AMCurriculumModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'sequences' | 'yearlyPlan' | 'structure' | 'skills'>('sequences');

  if (!isOpen) return null;

  const doc = MIDDLE_3AM_OFFICIAL_DOCUMENT;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl my-6 bg-[#0d0d0d] border border-amber-500/40 rounded-3xl p-5 sm:p-8 shadow-2xl text-[#e0e0e0] max-h-[92vh] overflow-y-auto text-right">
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
            <div className="w-12 h-12 rounded-2xl bg-[#161616] border border-amber-500/50 flex items-center justify-center text-amber-400 shadow-inner">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-serif font-bold text-amber-400 block">
                {doc.country} • {doc.ministry}
              </span>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-white leading-snug">
                {doc.title}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-[11px] text-[#aaa] mt-3">
            <span className="px-2.5 py-1 rounded-lg bg-[#141414] border border-[#222]">
              📚 الكتاب المعتمد: {doc.officialTextbook}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#141414] border border-[#222]">
              📅 السنة الدراسية: {doc.academicYear}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold">
              🎯 المستوى: {doc.targetLevelCEFR}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#141414] border border-[#222]">
              ⏱️ الحجم الساعي: {doc.weeklyHours}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-6 border-b border-[#1c1c1c] text-xs font-serif font-bold">
          <button
            onClick={() => setActiveTab('sequences')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'sequences'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>المقاطع التعلمية الأربعة (Sequences 1 - 4)</span>
          </button>
          <button
            onClick={() => setActiveTab('yearlyPlan')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'yearlyPlan'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>التوزيع السنوي (33 أسبوعاً)</span>
          </button>
          <button
            onClick={() => setActiveTab('structure')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'structure'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>هيكل الكتاب المدرسي والمراحل الثماني</span>
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'skills'
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>أهداف المنهاج ونظام التقويم</span>
          </button>
        </div>

        {/* Tab 1: Sequences Detailed */}
        {activeTab === 'sequences' && (
          <div className="space-y-6">
            <p className="text-xs text-[#999] leading-relaxed">
              يتوزع المنهاج الدراسي الرسمي للسنة الثالثة متوسط على أربعة (04) مقاطع تعلمية (Sequences) تمتد من الصفحة 10 إلى 146 من الكتاب المدرسي الرسمي، يختتم كل منها بمشروع إدماجي:
            </p>

            <div className="grid grid-cols-1 gap-5">
              {doc.sequencesDetailed.map((seq) => (
                <div
                  key={seq.sequenceNum}
                  className="p-5 rounded-2xl bg-[#121212] border border-[#252525] space-y-4 hover:border-amber-500/40 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#202020]">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-7 h-7 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-xs border border-amber-500/40">
                          {seq.sequenceNum}
                        </span>
                        <h3 className="font-serif font-bold text-white text-base">
                          {seq.nameAr}
                        </h3>
                      </div>
                      <span className="text-xs font-mono text-amber-300/80 dir-ltr inline-block">
                        {seq.nameEn}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
                        {seq.term}
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-[#1a1a1a] text-[#888] text-[10px] font-mono">
                        {seq.pages}
                      </span>
                    </div>
                  </div>

                  {/* Themes */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-serif font-bold text-[#c5a059] block">
                      📖 محاور النصوص والدروس الاستقبالية:
                    </span>
                    <ul className="space-y-1 pr-2">
                      {seq.textThemes.map((theme, idx) => (
                        <li key={idx} className="text-xs text-[#bbb] flex items-start gap-2 leading-relaxed">
                          <span className="text-amber-400 mt-1">•</span>
                          <span>{theme}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Lexis */}
                  <div className="text-xs text-[#bbb] bg-[#161616] p-3 rounded-xl border border-[#222]">
                    <span className="font-serif font-bold text-amber-300 block mb-1">
                      🔤 المفردات والحقل الدلالي:
                    </span>
                    <span className="leading-relaxed">{seq.lexis}</span>
                  </div>

                  {/* Grammar Tools */}
                  <div className="text-xs text-[#bbb] bg-[#161616] p-3 rounded-xl border border-[#222] space-y-1">
                    <span className="font-serif font-bold text-sky-300 block mb-1">
                      📐 القواعد اللغوية (I practise):
                    </span>
                    <ul className="space-y-1 pr-2">
                      {seq.grammar.map((item, idx) => (
                        <li key={idx} className="text-xs text-[#aaa] flex items-start gap-1.5">
                          <span className="text-sky-400">←</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Production */}
                  <div className="text-xs text-[#bbb] bg-[#161616] p-3 rounded-xl border border-[#222]">
                    <span className="font-serif font-bold text-emerald-300 block mb-1">
                      ✍️ الإنتاج والإدماج والمشروع:
                    </span>
                    <span className="leading-relaxed">{seq.production}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Yearly Plan */}
        {activeTab === 'yearlyPlan' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#121212] border border-[#222] text-xs text-[#aaa] leading-relaxed">
              التوزيع السنوي الرسمي لمقرر السنة الثالثة متوسط، موزع على ثلاثة فصول دراسية (نحو 33 أسبوعاً بمعدل حصتين أو ثلاث حصص أسبوعياً):
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs border-collapse">
                <thead>
                  <tr className="bg-[#141414] border-b border-[#222] text-amber-300 font-serif">
                    <th className="p-3">الفصل</th>
                    <th className="p-3">الأسابيع</th>
                    <th className="p-3">الأنشطة والمحتوى البيداغوجي</th>
                    <th className="p-3">طبيعة التقويم</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e1e1e]">
                  {doc.yearlyPlan.map((plan, idx) => (
                    <tr key={idx} className="hover:bg-[#121212] transition-colors">
                      <td className="p-3 font-bold text-white whitespace-nowrap">{plan.term}</td>
                      <td className="p-3 font-mono text-amber-400 whitespace-nowrap">{plan.weeks}</td>
                      <td className="p-3 text-[#ccc] leading-relaxed">{plan.activities}</td>
                      <td className="p-3">
                        <span className="px-2 py-1 rounded-md bg-[#1a1a1a] border border-[#333] text-[11px] text-sky-300 whitespace-nowrap">
                          {plan.evaluation}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Structure */}
        {activeTab === 'structure' && (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-[#121212] border border-[#222] space-y-2 text-xs text-[#aaa] leading-relaxed">
              <span className="font-bold text-white block text-sm">
                كتاب «My Book of English – Middle School Year Three»
              </span>
              <p>
                يتكون الكتاب من {doc.textbookStructure.totalPages} صفحة، يبدأ المحتوى التعلمي فيها من {doc.textbookStructure.contentPages}، وينتظم في 4 مقاطع تعلمية يفتتح كل منها بإعلان المشروع (Project)، ثم تتوزع دروسه على المحطات البيداغوجية الثماني:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {doc.textbookStructure.lessonComponents.map((comp, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#141414] border border-[#222] flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="font-mono font-bold text-amber-300 text-xs block dir-ltr">
                      {comp.name}
                    </span>
                    <span className="text-xs text-[#888]">{comp.skill}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#1a1a1a] border border-[#333] text-[10px] text-sky-400 font-bold">
                    {comp.nature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Skills & Evaluation */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            {/* Objectives */}
            <div className="p-5 rounded-2xl bg-[#121212] border border-[#222] space-y-3">
              <span className="font-serif font-bold text-amber-400 text-sm block">
                🎯 أهداف تدريس الإنجليزية في الطور المتوسط (المنهاج الرسمي):
              </span>
              <ul className="space-y-2 pr-2">
                {doc.objectives.map((obj, idx) => (
                  <li key={idx} className="text-xs text-[#ccc] flex items-start gap-2 leading-relaxed">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Linguistic Skills Summary */}
            <div className="space-y-3">
              <span className="font-serif font-bold text-white text-sm block">
                📋 خلاصة المكتسبات اللغوية لسنة 3 متوسط:
              </span>
              <div className="grid grid-cols-1 gap-2.5">
                {doc.linguisticSkills.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#141414] border border-[#202020] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <span className="font-serif font-bold text-amber-300 text-xs shrink-0 w-44">
                      {item.component}:
                    </span>
                    <span className="text-xs text-[#aaa] leading-relaxed flex-1">
                      {item.skills}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Evaluation System */}
            <div className="p-5 rounded-2xl bg-[#121212] border border-[#222] space-y-3">
              <span className="font-serif font-bold text-sky-400 text-sm block">
                📊 منهاج التقويم المعتمد:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {doc.evaluationSystem.map((ev, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#161616] border border-[#252525] space-y-1">
                    <span className="text-xs font-bold text-white block">{ev.type}</span>
                    <p className="text-[11px] text-[#888] leading-relaxed">{ev.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer actions */}
        <div className="pt-6 mt-6 border-t border-[#222] flex items-center justify-between flex-wrap gap-3">
          <div className="text-[11px] text-[#666] font-mono">
            وثيقة بيداغوجية معتمدة • وزارة التربية الوطنية (ENAG)
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#1a1a1a] hover:bg-[#252525] text-white border border-[#333] text-xs font-serif font-bold transition-colors cursor-pointer"
          >
            إغلاق الوثيقة
          </button>
        </div>
      </div>
    </div>
  );
};
