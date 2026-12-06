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
  GraduationCap,
  Sparkles,
  Search
} from 'lucide-react';
import { SECONDARY_1AS_OFFICIAL_DOCUMENT, secondary1ASLessons } from '../data/secondary1ASCurriculum';

interface Secondary1ASCurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Secondary1ASCurriculumModal: React.FC<Secondary1ASCurriculumModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'distribution' | 'sentences' | 'framework' | 'objectives'>('distribution');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const doc = SECONDARY_1AS_OFFICIAL_DOCUMENT;

  // Collect all items from 1AS lessons
  const all1ASItems = secondary1ASLessons.flatMap(lesson => 
    lesson.items.map(item => ({
      ...item,
      lessonName: lesson.name,
      lessonCategory: lesson.category
    }))
  );

  const filteredItems = all1ASItems.filter(item => 
    item.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.ar.includes(searchQuery) ||
    (item.num && item.num.includes(searchQuery)) ||
    (item.context && item.context.includes(searchQuery))
  );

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
            <span className="px-2.5 py-1 rounded-lg bg-[#161616] border border-[#c5a059]/30 text-[#c5a059] font-medium flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{doc.educationalLevel}</span>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#161616] border border-[#333] text-[#aaa] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>الكتاب المعتمد: {doc.officialTextbook}</span>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-[#161616] border border-[#333] text-[#aaa] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>{doc.weeklyHours}</span>
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mb-6 border-b border-[#222] pb-3 overflow-x-auto">
          <button
            onClick={() => setActiveTab('distribution')}
            className={`px-4 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
              activeTab === 'distribution'
                ? 'bg-[#c5a059] text-black shadow-lg shadow-[#c5a059]/20'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>التوزيع السنوي (الفصول 1، 2، 3)</span>
          </button>

          <button
            onClick={() => setActiveTab('sentences')}
            className={`px-4 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
              activeTab === 'sentences'
                ? 'bg-[#c5a059] text-black shadow-lg shadow-[#c5a059]/20'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>جمل المنهاج الرسمي الـ 200 (حرفياً)</span>
          </button>

          <button
            onClick={() => setActiveTab('objectives')}
            className={`px-4 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
              activeTab === 'objectives'
                ? 'bg-[#c5a059] text-black shadow-lg shadow-[#c5a059]/20'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>الأهداف والكفاءات والمعايير التربوية</span>
          </button>

          <button
            onClick={() => setActiveTab('framework')}
            className={`px-4 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer shrink-0 flex items-center gap-1.5 ${
              activeTab === 'framework'
                ? 'bg-[#c5a059] text-black shadow-lg shadow-[#c5a059]/20'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>الإطار المنهجي والملمح الختامي</span>
          </button>
        </div>

        {/* Tab 1: Yearly Distribution across 3 terms */}
        {activeTab === 'distribution' && (
          <div className="space-y-4">
            <p className="text-xs text-[#888] leading-relaxed">
              توزيع المنهاج الرسمي للسنة الأولى ثانوي (1AS) معتمد من المفتشية العامة للتعليم المتوسط والثانوي لوزارة التربية الوطنية، ويشمل الفصول الثلاثة عبر 05 وحدات رئيسية:
            </p>

            <div className="grid grid-cols-1 gap-4">
              {doc.yearlyDistribution.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#121212] border border-[#222] hover:border-[#c5a059]/40 transition-all shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-[#c5a059]/20 border border-[#c5a059]/40 text-[#c5a059] font-bold text-xs flex items-center justify-center">
                        {item.unitNum}
                      </span>
                      <h4 className="font-serif font-bold text-sm text-white">
                        {item.unitNameEn}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#181818] text-[#c5a059] border border-[#c5a059]/30">
                        {item.term}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-[#1a1a1a] text-[#888]">
                        {item.weeks}
                      </span>
                    </div>
                  </div>

                  <div className="text-xs text-[#bbb] font-medium mb-2">
                    {item.unitNameAr}
                  </div>

                  <div className="text-xs text-[#888] bg-[#0a0a0a] p-2.5 rounded-xl border border-[#1f1f1f] space-y-1 mb-2">
                    <div><strong className="text-[#c5a059]">الكفاءة المستهدفة:</strong> {item.competency}</div>
                    <div><strong className="text-blue-400">المشروع الإدماجي:</strong> {item.project}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: The 200 Official Sentences (Verbatim) */}
        {activeTab === 'sentences' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#141414] p-3 rounded-2xl border border-[#222]">
              <div className="text-xs text-[#888]">
                عرض جمل المنهاج الرسمي الـ 200 كاملة حرفياً مع الترجمة المرجعية والنطق الصوتي وسياق الحصة:
              </div>
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث برقم الجملة [1]..[200] أو الكلمة..."
                  className="w-full bg-[#0a0a0a] border border-[#2a2a2a] rounded-xl px-3 py-1.5 text-xs text-white placeholder-[#555] focus:outline-none focus:border-[#c5a059]"
                />
                <Search className="w-3.5 h-3.5 text-[#666] absolute left-3 top-2.5" />
              </div>
            </div>

            <div className="space-y-2.5 max-h-[55vh] overflow-y-auto pr-1">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-[#121212] border border-[#222] hover:border-[#c5a059]/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-xs font-bold text-[#c5a059]">
                      {item.num || item.id}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#181818] text-[#888] border border-[#262626]">
                      {item.lessonCategory}
                    </span>
                  </div>

                  <div className="text-sm font-semibold text-white mb-1" dir="ltr">
                    {item.en}
                  </div>

                  {item.nhqra && (
                    <div className="text-xs text-[#c5a059]/90 font-serif mb-1">
                      🗣️ {item.nhqra}
                    </div>
                  )}

                  <div className="text-xs text-[#aaa]">
                    {item.ar}
                  </div>

                  {item.context && (
                    <div className="mt-2 text-[10px] text-[#666] bg-[#0a0a0a] p-1.5 rounded-lg border border-[#1a1a1a]">
                      📌 {item.context}
                    </div>
                  )}
                </div>
              ))}

              {filteredItems.length === 0 && (
                <div className="text-center py-8 text-xs text-[#666]">
                  لم يتم العثور على نتائج مطابقة لكلمة البحث
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Official Objectives & Standards [45]-[200] */}
        {activeTab === 'objectives' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-2xl bg-[#161616] border border-[#c5a059]/30 text-xs text-[#ccc] leading-relaxed">
              <strong className="text-[#c5a059] block mb-1">
                الأهداف التعليمية والمعايير التربوية الشاملة (من وثيقة إدماج المحتوى الرسمي 2018، الصفحات 3-29):
              </strong>
              تتضمن مخرجات المنهاج المقررة وزارياً لجميع الوحدات الـ 05 (الفصول الثلاثة، شعبتا الآداب والعلوم) مع المعايير الإدارية والتفتيشية الرسمية:
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#121212] border border-[#222]">
                <h4 className="font-serif font-bold text-sm text-[#c5a059] mb-2">
                  الوحدتان 1 و2: الأهداف [45] إلى [67] (التكنولوجيا، المراسلة، والصحافة)
                </h4>
                <ul className="text-xs text-[#aaa] space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>[45-47] التبادل الثقافي عبر الحاسوب، تسمية المكونات التقنية، والأوامر المتسلسلة (First, Then, Next, Finally).</li>
                  <li>[48-51] أفعال الإلزام والضرورة (have to / had to)، المقارنات التكنولوجية، وجمل الغرض (in order to / so as to).</li>
                  <li>[52-58] الضمائر الانعكاسية، الروابط المزدوجة، كتابة رسائل العمل وسيرة ذاتية، وحوارات الاستكشاف.</li>
                  <li>[59-67] قواعد الكلام المنقول (Reported Speech)، أفعال التحويل، وإجراء الاستبيانات الصحفية وتحليل نتائجها.</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#121212] border border-[#222]">
                <h4 className="font-serif font-bold text-sm text-[#c5a059] mb-2">
                  الوحدتان 3 و4: الأهداف [110] إلى [134] (البيئة، التلوث، والابتكارات العلمية)
                </h4>
                <ul className="text-xs text-[#aaa] space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>[110-116] الجمل الشرطية (Conditionals Types 0 & 1)، التنبؤات المناخية والاحتباس الحراري، وصياغة التحذيرات البيئية.</li>
                  <li>[117-124] السبب والنتيجة (because, therefore, so that)، الأفعال المركبة (run out of, rely on)، وكتيبات التوعية الإيكولوجية.</li>
                  <li>[125-134] المبني للمجهول (Passive Voice) في التقارير العلمية، بادئات ولواحق العلوم (bio-, eco-, hydro-)، وتصميم النماذج المخبرية.</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#121212] border border-[#222]">
                <h4 className="font-serif font-bold text-sm text-[#c5a059] mb-2">
                  الوحدة 5 (جذع مشترك آداب): الأهداف [163] إلى [177] (الأدب، الحكايات والسير الذاتية)
                </h4>
                <ul className="text-xs text-[#aaa] space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>[163-167] السرد القصصي في الماضي (Past Simple & Past Continuous) وترتيب أحداث الحكايات الشعبية.</li>
                  <li>[168-171] الماضي التام (Past Perfect) للربط الزمني السببي، وعناصر القصة (plot, characters, moral lesson).</li>
                  <li>[172-177] تحليل الحكايات الرمزية (Fables)، كتابة سيرة غيرية (Biography) لشخصية تاريخية جزائرية، والمشروع الأدبي لإنتاج كتيب حكايات.</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#121212] border border-[#222]">
                <h4 className="font-serif font-bold text-sm text-[#c5a059] mb-2">
                  المعايير المنهجية والتفتيشية: المعايير [178] إلى [200]
                </h4>
                <ul className="text-xs text-[#aaa] space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>[178-185] توزيع التوقيت الرسمي (56 حصة سنوية)، استراتيجية المواءمة البيداغوجية، ومعايير الكفاءة الختامية للطور.</li>
                  <li>[186-193] معايير التقييم البيداغوجي (شبكة تقييم الوضعيات الإدماجية: الوجاهة، الانسجام، الدقة اللغوية، والأصالة).</li>
                  <li>[194-200] أهداف الاستقلالية في التعلم والمواطنة الرقمية، والتوثيق المرجعي لوزارة التربية الوطنية.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Pedagogical Framework */}
        {activeTab === 'framework' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#121212] border border-[#222]">
              <h4 className="font-serif font-bold text-sm text-[#c5a059] mb-2">
                {doc.framework.title}
              </h4>
              <p className="text-xs text-[#aaa] leading-relaxed">
                {doc.framework.content}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#121212] border border-[#222]">
              <h4 className="font-serif font-bold text-sm text-[#c5a059] mb-2">
                {doc.profile.title}
              </h4>
              <ul className="text-xs text-[#aaa] space-y-2 list-disc list-inside leading-relaxed">
                {doc.profile.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="mt-6 pt-4 border-t border-[#222] flex flex-wrap items-center justify-between gap-3 text-xs text-[#888]">
          <span>
            المصدر: {doc.officialDocRef}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#161616] hover:bg-[#202020] text-white border border-[#333] transition-colors cursor-pointer"
          >
            إغلاق الوثيقة
          </button>
        </div>
      </div>
    </div>
  );
};
