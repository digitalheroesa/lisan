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
  HeartPulse,
  ShoppingBag,
  Plane,
  Users,
  Compass
} from 'lucide-react';
import { MIDDLE_2AM_OFFICIAL_DOCUMENT } from '../data/middle2AMCurriculum';

interface Middle2AMCurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Middle2AMCurriculumModal: React.FC<Middle2AMCurriculumModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'sequences' | 'framework' | 'steps' | 'values'>('sequences');

  if (!isOpen) return null;

  const doc = MIDDLE_2AM_OFFICIAL_DOCUMENT;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl my-6 bg-[#0d0d0d] border border-[#c5a059]/40 rounded-3xl p-5 sm:p-8 shadow-2xl text-[#e0e0e0] max-h-[92vh] overflow-y-auto text-right">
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
            <div className="w-12 h-12 rounded-2xl bg-[#161616] border border-[#c5a059]/50 flex items-center justify-center text-[#c5a059] shadow-inner">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-serif font-bold text-[#c5a059] block">
                {doc.country} • {doc.ministry}
              </span>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-white leading-snug">
                {doc.title}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-950/40 text-emerald-300 border border-emerald-500/30 font-serif font-bold">
              📚 الكتاب المدرسي: {doc.officialTextbook}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#161616] text-[#c5a059] border border-[#c5a059]/30 font-serif">
              ⏱️ {doc.weeklyHours}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#161616] text-[#aaa] border border-[#222]">
              📅 السنة الدراسية: {doc.academicYear} • 04 وحدات (Sequences)
            </span>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#141414] border border-[#222] mb-6 overflow-x-auto text-xs font-serif font-bold">
          <button
            onClick={() => setActiveTab('sequences')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'sequences'
                ? 'bg-[#c5a059] text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            🗓️ الوحدات الأربع والمشاريع (Sequences 1 - 4)
          </button>
          <button
            onClick={() => setActiveTab('framework')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'framework'
                ? 'bg-[#c5a059] text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            📋 الإطار العام والكفاءة الختامية
          </button>
          <button
            onClick={() => setActiveTab('steps')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'steps'
                ? 'bg-[#c5a059] text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            ⚙️ المراحل العشر الثابتة والملحقان
          </button>
          <button
            onClick={() => setActiveTab('values')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'values'
                ? 'bg-[#c5a059] text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            🎯 الكفاءات المستعرضة والقيم الوطنية
          </button>
        </div>

        {/* Content by Tab */}
        <div className="space-y-6 text-sm leading-relaxed text-[#bbb]">
          {/* TAB 1: Sequences */}
          {activeTab === 'sequences' && (
            <div className="space-y-4">
              <h3 className="text-base font-serif font-bold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#c5a059]" />
                <span>الوحدات البيداغوجية الأربع للسنة الثانية متوسط (موزعة على الفصول الثلاثة)</span>
              </h3>

              <div className="space-y-4">
                {doc.yearlyDistribution.map((seq, idx) => {
                  const icons = [
                    <Users key={1} className="w-5 h-5 text-[#c5a059]" />,
                    <ShoppingBag key={2} className="w-5 h-5 text-amber-400" />,
                    <HeartPulse key={3} className="w-5 h-5 text-emerald-400" />,
                    <Plane key={4} className="w-5 h-5 text-sky-400" />
                  ];

                  return (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 rounded-2xl bg-[#141414] border border-[#222] hover:border-[#c5a059]/40 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-[#1c1c1c] border border-[#333] flex items-center justify-center">
                            {icons[idx] || <BookOpen className="w-4 h-4 text-[#c5a059]" />}
                          </div>
                          <div>
                            <h4 className="font-serif font-bold text-white text-sm sm:text-base">
                              {seq.nameEn}
                            </h4>
                            <span className="text-xs text-[#888]">({seq.nameAr})</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-950/40 text-emerald-300 border border-emerald-500/30 font-serif font-bold">
                            {seq.term}
                          </span>
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#1b1b1b] border border-[#333] text-[#c5a059] font-mono">
                            {seq.fileProject}
                          </span>
                        </div>
                      </div>

                      {/* Starting off situation */}
                      <div className="bg-[#0b0b0b] p-3 rounded-xl border border-[#1a1a1a] mb-3 text-xs leading-relaxed">
                        <span className="text-[#c5a059] font-serif font-bold block mb-1">
                          📌 وضعية الانطلاق (Starting-off situation):
                        </span>
                        <p className="text-[#aaa]">{seq.startingSituation}</p>
                      </div>

                      {/* Objectives */}
                      <div className="bg-[#101010] p-3 rounded-xl border border-[#1f1f1f] mb-3">
                        <span className="text-xs font-serif font-bold text-white block mb-1.5">
                          🎯 الأهداف التعلمية المستهدفة:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#bbb]">
                          {seq.learningObjectives.map((obj, oIdx) => (
                            <div key={oIdx} className="flex items-start gap-1.5">
                              <span className="text-[#c5a059] font-bold">•</span>
                              <span>{obj}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Grammar and Pronunciation */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="p-2.5 rounded-xl bg-[#0d0d0d] border border-[#1c1c1c]">
                          <span className="text-[#c5a059] font-serif font-bold block mb-1">
                            📐 الموارد اللغوية (Grammar Tools):
                          </span>
                          <span className="text-[#999]">{seq.grammarTools}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#0d0d0d] border border-[#1c1c1c]">
                          <span className="text-sky-400 font-serif font-bold block mb-1">
                            🎙️ النطق والصوتيات (I Pronounce):
                          </span>
                          <span className="text-[#999]">{seq.pronunciation}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: Framework */}
          {activeTab === 'framework' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
                <h3 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#c5a059]" />
                  <span>{doc.framework.title}</span>
                </h3>
                <div className="text-xs sm:text-sm text-[#aaa] whitespace-pre-line leading-relaxed">
                  {doc.framework.content}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
                <h3 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#c5a059]" />
                  <span>{doc.finalCompetency.title}</span>
                </h3>
                <div className="p-4 rounded-xl bg-[#0b0b0b] border border-[#1f1f1f] text-xs sm:text-sm text-[#ddd] leading-relaxed">
                  {doc.finalCompetency.description}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Ten steps and Appendices */}
          {activeTab === 'steps' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
                <h3 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#c5a059]" />
                  <span>المراحل العشر الثابتة لكل Sequence حسب بنية الكتاب المدرسي</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {doc.tenStepsStructure.map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3 rounded-xl bg-[#0b0b0b] border border-[#1f1f1f] text-[#ccc] flex items-center gap-2"
                    >
                      <span className="text-[#c5a059] font-bold">✓</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
                <h3 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#c5a059]" />
                  <span>ملحقا الكتاب المدرسي (Appendices)</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {doc.bookAppendices.map((app, aIdx) => (
                    <div key={aIdx} className="p-4 rounded-xl bg-[#0b0b0b] border border-[#1f1f1f]">
                      <span className="text-[#c5a059] font-serif font-bold block mb-1 text-sm">
                        {app.title}
                      </span>
                      <p className="text-[#aaa] leading-relaxed">{app.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Values and Cross-curricular */}
          {activeTab === 'values' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
                <h3 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#c5a059]" />
                  <span>الكفاءات المستعرضة والقيم (Cross-curricular competencies & Values)</span>
                </h3>
                <div className="space-y-3 text-xs sm:text-sm">
                  {doc.crossCurricularValues.map((val, vIdx) => (
                    <div
                      key={vIdx}
                      className="p-3.5 rounded-xl bg-[#0b0b0b] border border-[#1f1f1f] text-[#ddd] flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                      <span>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
