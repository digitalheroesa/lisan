import React, { useState } from 'react';
import {
  X,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  ExternalLink,
  Award,
  Layers,
  GraduationCap,
  Sparkles
} from 'lucide-react';
import { MIDDLE_1AM_OFFICIAL_DOCUMENT } from '../data/middle1AMCurriculum';

interface Middle1AMCurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Middle1AMCurriculumModal: React.FC<Middle1AMCurriculumModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'syllabus' | 'pedagogy' | 'distribution' | 'evaluation'>('distribution');

  if (!isOpen) return null;

  const doc = MIDDLE_1AM_OFFICIAL_DOCUMENT;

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
            <span className="px-2.5 py-1 rounded-lg bg-sky-950/40 text-sky-300 border border-sky-500/30 font-serif font-bold">
              📚 الكتاب المدرسي: {doc.officialTextbook}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#161616] text-[#c5a059] border border-[#c5a059]/30 font-serif">
              ⏱️ {doc.weeklyHours}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#161616] text-[#aaa] border border-[#222]">
              📁 {doc.totalFiles} ملفات تعليمية عبر {doc.totalTerms} فصول دراسية
            </span>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#141414] border border-[#222] mb-6 overflow-x-auto text-xs font-serif font-bold">
          <button
            onClick={() => setActiveTab('distribution')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'distribution'
                ? 'bg-[#c5a059] text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            🗓️ التوزيع السنوي المفصل (الفصول الثلاثة)
          </button>
          <button
            onClick={() => setActiveTab('syllabus')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'syllabus'
                ? 'bg-[#c5a059] text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            📋 الإطار المنهجي والملمح الختامي
          </button>
          <button
            onClick={() => setActiveTab('pedagogy')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'pedagogy'
                ? 'bg-[#c5a059] text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            ⚙️ التنظيم البيداغوجي والوسائل
          </button>
          <button
            onClick={() => setActiveTab('evaluation')}
            className={`px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'evaluation'
                ? 'bg-[#c5a059] text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            🎯 التقويم وتوصيات الأستاذ والمراجع
          </button>
        </div>

        {/* Content by Tab */}
        <div className="space-y-6 text-sm leading-relaxed text-[#bbb]">
          {/* TAB 1: Yearly Distribution */}
          {activeTab === 'distribution' && (
            <div className="space-y-4">
              <h3 className="text-base font-serif font-bold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#c5a059]" />
                <span>٤) التوزيع السنوي المفصل لملفات السنة الأولى متوسط (05 ملفات عبر 03 فصول)</span>
              </h3>

              <div className="space-y-3.5">
                {doc.yearlyDistribution.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-2xl bg-[#141414] border border-[#222] hover:border-[#c5a059]/40 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-[#c5a059]/20 text-[#c5a059] font-serif font-bold text-xs flex items-center justify-center border border-[#c5a059]/30">
                          {item.fileNum}
                        </span>
                        <h4 className="font-serif font-bold text-white text-sm sm:text-base">
                          {item.fileNameEn}
                        </h4>
                        <span className="text-xs text-[#888]">({item.fileNameAr})</span>
                      </div>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#1b1b1b] border border-[#333] text-[#c5a059] font-serif font-bold">
                        {item.term}
                      </span>
                    </div>

                    {/* Sequences */}
                    <div className="bg-[#0b0b0b] p-3 rounded-xl border border-[#1a1a1a] mb-3">
                      <div className="text-xs font-serif font-bold text-[#888] mb-1.5">
                        التسلسلات التعليمية (Sequences):
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                        {item.sequences.map((seq, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-2 rounded-lg bg-[#141414] border border-[#222] text-[#ddd] flex items-center gap-1.5"
                          >
                            <span className="text-[#c5a059] font-bold">•</span>
                            <span>{seq}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-2.5 rounded-xl bg-[#101010] border border-[#1f1f1f]">
                        <span className="text-[#c5a059] font-serif font-bold block mb-1">
                          🎯 الكفاءة المستهدفة:
                        </span>
                        <span className="text-[#aaa]">{item.targetedCompetency}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-[#101010] border border-[#1f1f1f]">
                        <span className="text-sky-400 font-serif font-bold block mb-1">
                          📊 محطة التقويم المعتمدة:
                        </span>
                        <span className="text-[#aaa]">{item.evaluation}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: Framework & Learner Profile */}
          {activeTab === 'syllabus' && (
            <div className="space-y-6">
              {/* Framework */}
              <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
                <h3 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#c5a059]" />
                  <span>{doc.framework.title}</span>
                </h3>
                <div className="text-xs sm:text-sm text-[#aaa] whitespace-pre-line leading-relaxed">
                  {doc.framework.content}
                </div>
              </div>

              {/* Learner Profile */}
              <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
                <h3 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#c5a059]" />
                  <span>{doc.profile.title}</span>
                </h3>
                <div className="space-y-2.5">
                  {doc.profile.points.map((point, pIdx) => (
                    <div
                      key={pIdx}
                      className="p-3 rounded-xl bg-[#0b0b0b] border border-[#1f1f1f] text-xs sm:text-sm text-[#ccc] flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Pedagogical Org & Tools */}
          {activeTab === 'pedagogy' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
                <h3 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#c5a059]" />
                  <span>{doc.pedagogicalOrg.title}</span>
                </h3>

                <div className="space-y-2.5 text-xs sm:text-sm">
                  <div className="p-3 rounded-xl bg-[#0b0b0b] border border-[#1f1f1f] text-[#ddd]">
                    • <strong className="text-white">{doc.pedagogicalOrg.weeklyHours}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0b0b0b] border border-[#1f1f1f] text-[#ddd]">
                    • <strong className="text-white">{doc.pedagogicalOrg.filesDistribution}</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0b0b0b] border border-[#1f1f1f] text-[#ddd]">
                    • <strong className="text-white">{doc.pedagogicalOrg.sequenceStructure}</strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#161616] border border-[#c5a059]/30 text-[#e0e0e0]">
                    <span className="text-[#c5a059] font-serif font-bold block mb-1">
                      مسار التسلسل البيداغوجي المعتمد:
                    </span>
                    {doc.pedagogicalOrg.sequenceComponents}
                  </div>
                </div>
              </div>

              {/* Tools */}
              <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
                <h3 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#c5a059]" />
                  <span>{doc.educationalTools.title}</span>
                </h3>
                <div className="space-y-2 text-xs sm:text-sm">
                  {doc.educationalTools.items.map((tool, tIdx) => (
                    <div
                      key={tIdx}
                      className="p-3 rounded-xl bg-[#0b0b0b] border border-[#1f1f1f] text-[#ccc] flex items-center gap-2"
                    >
                      <span className="text-[#c5a059] font-bold">✓</span>
                      <span>{tool}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Evaluation, Tips & References */}
          {activeTab === 'evaluation' && (
            <div className="space-y-6">
              {/* Evaluation */}
              <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
                <h3 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#c5a059]" />
                  <span>{doc.evaluationMethodology.title}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  {doc.evaluationMethodology.items.map((ev, eIdx) => (
                    <div key={eIdx} className="p-3.5 rounded-xl bg-[#0b0b0b] border border-[#1f1f1f]">
                      <span className="text-[#c5a059] font-serif font-bold block mb-1">
                        [{ev.type}]:
                      </span>
                      <span className="text-[#aaa] leading-relaxed">{ev.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Teacher Tips */}
              <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
                <h3 className="text-base font-serif font-bold text-white mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#c5a059]" />
                  <span>{doc.pedagogicalTips.title}</span>
                </h3>
                <div className="space-y-2 text-xs sm:text-sm">
                  {doc.pedagogicalTips.items.map((tip, tipIdx) => (
                    <div
                      key={tipIdx}
                      className="p-3 rounded-xl bg-[#0b0b0b] border border-[#1f1f1f] text-[#ccc] flex items-start gap-2"
                    >
                      <span className="text-[#c5a059] font-bold mt-0.5">•</span>
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verification and Sources */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-[#17140e] to-[#0d0d0d] border border-[#c5a059]/40 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1.5 h-full bg-[#c5a059]" />
                <h3 className="text-base font-serif font-bold text-[#c5a059] mb-2 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#c5a059]" />
                  <span>{doc.officialSources.title}</span>
                </h3>
                <p className="text-xs text-[#999] mb-3 leading-relaxed">
                  روابط مرجعية للتحقق والتحميل من الهيئات الرسمية التابعة لوزارة التربية الوطنية:
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {doc.officialSources.links.map((src, sIdx) => (
                    <a
                      key={sIdx}
                      href={src.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1a] border border-[#c5a059]/40 text-[#c5a059] hover:text-white text-xs font-serif font-bold transition-colors"
                    >
                      <span>{src.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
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
