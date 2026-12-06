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
  Search
} from 'lucide-react';
import { SECONDARY_2AS_OFFICIAL_DOCUMENT, secondary2ASUnit1Lessons } from '../data/secondary2ASCurriculum';
import { secondary2ASUnit1LettresLessons } from '../data/secondary2ASUnit1LettresCurriculum';
import { SECONDARY_2AS_UNIT2_OFFICIAL_DOCUMENT, secondary2ASUnit2Lessons } from '../data/secondary2ASUnit2Curriculum';
import { SECONDARY_2AS_UNIT2_LETTRES_OFFICIAL_DOC, secondary2ASUnit2LettresLessons } from '../data/secondary2ASUnit2LettresCurriculum';
import { SECONDARY_2AS_UNIT3_OFFICIAL_DOCUMENT, secondary2ASUnit3Lessons } from '../data/secondary2ASUnit3Curriculum';
import { SECONDARY_2AS_UNIT3_LETTRES_OFFICIAL_DOC, secondary2ASUnit3LettresLessons } from '../data/secondary2ASUnit3LettresCurriculum';
import { SECONDARY_2AS_UNIT4_LETTRES_OFFICIAL_DOC, secondary2ASUnit4LettresLessons } from '../data/secondary2ASUnit4LettresCurriculum';

interface Secondary2ASCurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Secondary2ASCurriculumModal: React.FC<Secondary2ASCurriculumModalProps> = ({
  isOpen,
  onClose
}) => {
  const [selectedUnit, setSelectedUnit] = useState<'1' | '2_lettres' | '2_science' | '3_lettres' | '4_lettres' | '3'>('4_lettres');
  const [activeTab, setActiveTab] = useState<'overview' | 'competencies' | 'cards'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const currentDoc =
    selectedUnit === '1'
      ? SECONDARY_2AS_OFFICIAL_DOCUMENT
      : selectedUnit === '2_lettres'
      ? SECONDARY_2AS_UNIT2_LETTRES_OFFICIAL_DOC
      : selectedUnit === '2_science'
      ? SECONDARY_2AS_UNIT2_OFFICIAL_DOCUMENT
      : selectedUnit === '3_lettres'
      ? SECONDARY_2AS_UNIT3_LETTRES_OFFICIAL_DOC
      : selectedUnit === '4_lettres'
      ? SECONDARY_2AS_UNIT4_LETTRES_OFFICIAL_DOC
      : SECONDARY_2AS_UNIT3_OFFICIAL_DOCUMENT;

  const currentLessons =
    selectedUnit === '1'
      ? [...secondary2ASUnit1LettresLessons, ...secondary2ASUnit1Lessons]
      : selectedUnit === '2_lettres'
      ? secondary2ASUnit2LettresLessons
      : selectedUnit === '2_science'
      ? secondary2ASUnit2Lessons
      : selectedUnit === '3_lettres'
      ? secondary2ASUnit3LettresLessons
      : selectedUnit === '4_lettres'
      ? secondary2ASUnit4LettresLessons
      : secondary2ASUnit3Lessons;

  const currentItems = currentLessons.flatMap((lesson) =>
    lesson.items.map((item) => ({
      ...item,
      lessonName: lesson.name,
      lessonCategory: lesson.category
    }))
  );

  const filteredItems = currentItems.filter(
    (item) =>
      item.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ar.includes(searchQuery) ||
      (item.num && item.num.includes(searchQuery)) ||
      (item.context && item.context.includes(searchQuery))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl my-6 bg-[#0d0d0d] border border-sky-500/40 rounded-3xl p-5 sm:p-8 shadow-2xl text-[#e0e0e0] max-h-[92vh] overflow-y-auto text-right">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-2 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] text-[#888] hover:text-white border border-[#222] transition-colors cursor-pointer"
          title="إغلاق"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-sky-950/40 border border-sky-500/40 flex items-center justify-center text-3xl shadow-inner shrink-0">
            {selectedUnit === '1' ? '📗' : selectedUnit === '2_lettres' ? '🕊️' : selectedUnit === '2_science' ? '🔬' : selectedUnit === '3_lettres' ? '♻️' : selectedUnit === '4_lettres' ? '🧪' : '📚'}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/30 text-[11px] font-bold text-sky-400">
                {currentDoc.country}
              </span>
              <span className="text-xs text-[#777]">•</span>
              <span className="text-xs text-[#999] font-medium">{currentDoc.ministry}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
              {currentDoc.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#aaa] mt-1 font-serif">
              {currentDoc.unitTitleAr} — {currentDoc.unitTitleEn}
            </p>
          </div>
        </div>

        {/* Unit Selector Pills */}
        <div className="flex items-center gap-2 p-1.5 mb-5 rounded-2xl bg-[#141414] border border-[#222] overflow-x-auto">
          <button
            onClick={() => setSelectedUnit('1')}
            className={`px-3.5 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              selectedUnit === '1'
                ? 'bg-sky-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>الوحدة 1: Signs of the Times</span>
          </button>
          <button
            onClick={() => setSelectedUnit('2_lettres')}
            className={`px-3.5 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              selectedUnit === '2_lettres'
                ? 'bg-teal-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>🕊️ الوحدة 2: Make Peace (آداب ولغات)</span>
          </button>
          <button
            onClick={() => setSelectedUnit('2_science')}
            className={`px-3.5 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              selectedUnit === '2_science'
                ? 'bg-emerald-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>🔬 الوحدة 2: A World of Discovery (علوم)</span>
          </button>
          <button
            onClick={() => setSelectedUnit('3_lettres')}
            className={`px-3.5 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              selectedUnit === '3_lettres'
                ? 'bg-emerald-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>♻️ الوحدة 3: Waste Not, Want Not (آداب ولغات)</span>
          </button>
          <button
            onClick={() => setSelectedUnit('4_lettres')}
            className={`px-3.5 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              selectedUnit === '4_lettres'
                ? 'bg-indigo-500 text-white shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>🧪 الوحدة 4: Budding Scientist (آداب ولغات)</span>
          </button>
          <button
            onClick={() => setSelectedUnit('3')}
            className={`px-3.5 py-2 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              selectedUnit === '3'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>الوحدة 3: Education Matters</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-[#222] pb-3 mb-6 overflow-x-auto text-xs font-serif font-bold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'overview'
                ? 'bg-sky-500 text-black shadow-md'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>البطاقة البيداغوجية الرسمية</span>
          </button>
          <button
            onClick={() => setActiveTab('competencies')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'competencies'
                ? 'bg-sky-500 text-black shadow-md'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>الكفاءات والمفاهيم المستهدفة</span>
          </button>
          <button
            onClick={() => setActiveTab('cards')}
            className={`px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'cards'
                ? 'bg-sky-500 text-black shadow-md'
                : 'bg-[#141414] text-[#888] hover:text-white border border-[#222]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>الجمل والبطاقات التعليمية ({currentItems.length})</span>
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-5 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
                <span className="text-xs text-[#888] block mb-1">المستوى التعليمي والشعب:</span>
                <span className="font-bold text-white font-serif">{currentDoc.educationalLevel}</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
                <span className="text-xs text-[#888] block mb-1">الكتاب المدرسي المعتمد:</span>
                <span className="font-bold text-sky-400 font-serif">{currentDoc.officialTextbook}</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
                <span className="text-xs text-[#888] block mb-1">السداسي / الفصل الدراسي:</span>
                <span className="font-bold text-[#e6ca85] font-serif">{currentDoc.term}</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
                <span className="text-xs text-[#888] block mb-1">الوحدة المقررة:</span>
                <span className="font-bold text-white font-serif">{currentDoc.unitTitleEn}</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-sky-950/20 border border-sky-500/30 space-y-2">
              <h3 className="font-serif font-bold text-sky-300 text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>الأهداف العامة لمنهاج 2AS — {currentDoc.unitTitleEn}</span>
              </h3>
              <p className="text-xs text-sky-100/90 leading-relaxed font-serif">
                {selectedUnit === '1' &&
                  'تندرج الوحدة الأولى «Signs of the Times» ضمن السداسي الأول للسنة الثانية ثانوي للشعبتين العلمية والأدبية. تهدف الوحدة إلى تمكين المتعلم من التعبير عن التحولات الاجتماعية وعادات الماضي ومقارنتها بالواقع المعاصر، ودراسة تأثير التكنولوجيا والتنوع الثقافي والهوية الوطنية، مع التمكن من البنى النحوية والصوتية الأساسية.'}
                {selectedUnit === '2_lettres' &&
                  'تندرج الوحدة الثانية «Make Peace» لشعبة آداب ولغات ولغات أجنبية ضمن منهاج Getting Through 2AS (جزء 2). تهدف الوحدة إلى ترسيخ ثقافة السلام، حل النزاعات بالحوار والوساطة، التعرف على هيئات الإغاثة والمنظمات الإنسانية، وتخليد رموز السلام كالمهاتما غاندي ومارتن لوثر كينغ والأمير عبد القادر، والتمكن من المبني للمجهول وأفعال الإلزام والنصح وصيغ الشرط الافتراضية (Conditionals Type 2).'}
                {selectedUnit === '2_science' &&
                  'تندرج الوحدة الثانية «A World of Discovery» للشعب العلمية ضمن منهاج 2AS الرسمي. تهدف الوحدة إلى تمكين المتعلم من التعبير عن عالم الاكتشافات العلمية والاختراعات، وفهم خطوات المنهج التجريبي والبحث العلمي، وتقدير إسهامات علماء المسلمين والعرب والعالم في بناء الحضارة الإنسانية.'}
                {selectedUnit === '3_lettres' &&
                  'تندرج الوحدة الثالثة «Waste Not, Want Not» لشعبة آداب ولغات ولغات أجنبية ضمن منهاج Getting Through 2AS (جزء 3). تهدف الوحدة إلى ترسيخ الوعي البيئي وحماية الطبيعة، الاقتصاد الدائري، استراتيجية التقليل وإعادة الاستخدام وإعادة التدوير (Reduce, Reuse, Recycle)، الطاقات المتجددة ومكافحة التغير المناخي، والتمكن من المبني للمجهول (Passive Voice)، أفعال الإلزام والنصح والحظر (must, should, ought to, mustn\'t)، وروابط السبب والنتيجة (because, since, so, therefore).'}
                {selectedUnit === '4_lettres' &&
                  'تندرج الوحدة الرابعة «Budding Scientist» لشعبة آداب ولغات ولغات أجنبية ضمن منهاج Getting Through 2AS (جزء 4 / السداسي الثاني). تهدف الوحدة إلى استيعاب خطوات المنهج العلمي التجريبي، التعرف على إسهامات كبار العلماء (نيوتن، آينشتاين، ماري كوري، باستور، فليمنغ)، أجهزة المختبر والقياسات الدولية، إرشادات التجارب المخبرية بالصيغ الإلزامية والأمر (Imperatives)، المبني للمجهول (Passive Voice)، الشرط النوع الثالث (Conditional Type 3) والتمني (If only)، البحث العلمي في الجزائر (معهد باستور بالجزائر)، وأخلاقيات البحث العلمي والأمانة الأكاديمية ومحاربة الانتحال (Plagiarism)، وقواعد الكلام المنقول (Reported Speech).'}
                {selectedUnit === '3' &&
                  'تندرج الوحدة الثالثة «Education Matters» ضمن السداسي الثاني لمنهاج 2AS. تهدف الوحدة إلى تعزيز قيم التعلم المستمر، الموازنة بين العلوم والآداب، تنمية مهارات التفكير الناقد ومواجهة التحديات المدرسية والتسرب الدراسي، والتحضير المنهجي لمقالات وامتحانات البكالوريا الرسمية.'}
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Competencies */}
        {activeTab === 'competencies' && (
          <div className="space-y-4 text-sm">
            <h3 className="font-serif font-bold text-white text-base">
              الكفاءات المستهدفة والمحاور اللغوية المقررة:
            </h3>
            <div className="space-y-2.5">
              {currentDoc.competencies.map((comp, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#141414] border border-[#222] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-[#ccc] leading-relaxed font-serif">{comp}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Sentences & Cards */}
        {activeTab === 'cards' && (
          <div className="space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-[#666]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث في نصوص الجمل الرسمية أو الترجمة..."
                className="w-full pr-10 pl-4 py-2 rounded-xl bg-[#141414] border border-[#222] text-xs text-white placeholder-[#666] focus:outline-none focus:border-sky-500"
              />
            </div>

            <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#121212] border border-[#1f1f1f] space-y-2"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#888]">
                    <span className="font-mono text-sky-400">{item.num}</span>
                    <span className="text-[10px] text-[#666] truncate max-w-[200px]">
                      {item.lessonName}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-white dir-ltr text-left">
                    {item.en}
                  </div>
                  <div className="text-xs text-[#c5a059] font-serif">{item.ar}</div>
                  <div className="text-[11px] text-[#888] font-mono dir-ltr text-left">
                    {item.nhqra}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
