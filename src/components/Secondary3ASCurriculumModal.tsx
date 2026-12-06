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
  Search,
  Scale,
  ShieldCheck,
  Building2,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import {
  SECONDARY_3AS_UNIT1_OFFICIAL_DOC,
  secondary3ASUnit1Lessons
} from '../data/secondary3ASUnit1Curriculum';
import {
  SECONDARY_3AS_UNIT2_OFFICIAL_DOC,
  secondary3ASUnit2Lessons
} from '../data/secondary3ASUnit2Curriculum';
import {
  SECONDARY_3AS_UNIT3_OFFICIAL_DOC,
  secondary3ASUnit3Lessons
} from '../data/secondary3ASUnit3Curriculum';
import {
  SECONDARY_3AS_UNIT1_LETTRES_OFFICIAL_DOC,
  secondary3ASUnit1LettresLessons
} from '../data/secondary3ASUnit1LettresCurriculum';
import {
  SECONDARY_3AS_UNIT2_LETTRES_OFFICIAL_DOC,
  secondary3ASUnit2LettresLessons
} from '../data/secondary3ASUnit2LettresCurriculum';
import {
  SECONDARY_3AS_UNIT3_LETTRES_OFFICIAL_DOC,
  secondary3ASUnit3LettresLessons
} from '../data/secondary3ASUnit3LettresCurriculum';
import {
  SECONDARY_3AS_UNIT4_LETTRES_OFFICIAL_DOC,
  secondary3ASUnit4LettresLessons
} from '../data/secondary3ASUnit4LettresCurriculum';

interface Secondary3ASCurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Secondary3ASCurriculumModal: React.FC<Secondary3ASCurriculumModalProps> = ({
  isOpen,
  onClose
}) => {
  const [selectedUnit, setSelectedUnit] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'competencies' | 'cards'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const doc = selectedUnit === 1 
    ? SECONDARY_3AS_UNIT1_OFFICIAL_DOC 
    : selectedUnit === 2 
    ? SECONDARY_3AS_UNIT2_OFFICIAL_DOC 
    : selectedUnit === 3
    ? SECONDARY_3AS_UNIT3_OFFICIAL_DOC
    : selectedUnit === 4
    ? SECONDARY_3AS_UNIT1_LETTRES_OFFICIAL_DOC
    : selectedUnit === 5
    ? SECONDARY_3AS_UNIT2_LETTRES_OFFICIAL_DOC
    : selectedUnit === 6
    ? SECONDARY_3AS_UNIT3_LETTRES_OFFICIAL_DOC
    : SECONDARY_3AS_UNIT4_LETTRES_OFFICIAL_DOC;
    
  const lessons = selectedUnit === 1 
    ? secondary3ASUnit1Lessons 
    : selectedUnit === 2 
    ? secondary3ASUnit2Lessons 
    : selectedUnit === 3
    ? secondary3ASUnit3Lessons
    : selectedUnit === 4
    ? secondary3ASUnit1LettresLessons
    : selectedUnit === 5
    ? secondary3ASUnit2LettresLessons
    : selectedUnit === 6
    ? secondary3ASUnit3LettresLessons
    : secondary3ASUnit4LettresLessons;

  const unitIcon = selectedUnit === 1 ? '⚖️' : selectedUnit === 2 ? '🛡️' : selectedUnit === 3 ? '🪐' : selectedUnit === 4 ? '🏛️' : selectedUnit === 5 ? '⚖️' : selectedUnit === 6 ? '🎓' : '❤️';

  const allItems = lessons.flatMap((lesson) =>
    lesson.items.map((item) => ({
      ...item,
      lessonName: lesson.name,
      lessonCategory: lesson.category
    }))
  );

  const filteredItems = allItems.filter(
    (item) =>
      item.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.ar.includes(searchQuery) ||
      (item.num && item.num.includes(searchQuery)) ||
      (item.context && item.context.includes(searchQuery))
  );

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

        {/* Unit Selector Tabs (Unit 1 / Unit 2 / Unit 3) */}
        <div className="flex items-center gap-2 mb-4 p-1 rounded-2xl bg-[#141414] border border-[#222] w-fit flex-wrap">
          <button
            onClick={() => { setSelectedUnit(1); setSearchQuery(''); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedUnit === 1
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>⚖️ الوحدة الأولى: Ethics in Business</span>
          </button>
          <button
            onClick={() => { setSelectedUnit(2); setSearchQuery(''); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedUnit === 2
                ? 'bg-teal-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>🛡️ الوحدة الثانية: Safety First</span>
          </button>
          <button
            onClick={() => { setSelectedUnit(3); setSearchQuery(''); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedUnit === 3
                ? 'bg-sky-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>🪐 الوحدة الثالثة: Astronomy</span>
          </button>
          <button
            onClick={() => { setSelectedUnit(4); setSearchQuery(''); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedUnit === 4
                ? 'bg-orange-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>🏛️ الوحدة الأولى (آداب): Ancient Civilizations</span>
          </button>
          <button
            onClick={() => { setSelectedUnit(5); setSearchQuery(''); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedUnit === 5
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>⚖️ الوحدة الثانية (آداب): Ethics in Business</span>
          </button>
          <button
            onClick={() => { setSelectedUnit(6); setSearchQuery(''); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedUnit === 6
                ? 'bg-emerald-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>🎓 الوحدة الثالثة (آداب): Schools: Different & Alike</span>
          </button>
          <button
            onClick={() => { setSelectedUnit(7); setSearchQuery(''); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-serif font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedUnit === 7
                ? 'bg-rose-500 text-black shadow-md'
                : 'text-[#888] hover:text-white'
            }`}
          >
            <span>❤️ الوحدة الرابعة (آداب): We Are a Family</span>
          </button>
        </div>

        {/* Modal Header */}
        <div className="flex items-start gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-amber-950/40 border border-amber-500/40 flex items-center justify-center text-3xl shadow-inner shrink-0">
            {unitIcon}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-serif font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30">
                {doc.ministry} • {doc.phase}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-serif font-bold bg-[#1e1e1e] text-[#aaa] border border-[#333]">
                {doc.term}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wide">
              {doc.unitTitleAr}
            </h2>
            <p className="text-xs sm:text-sm text-amber-300 font-mono mt-0.5">
              {doc.unitTitleEn} • Theme: {doc.theme}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-[#222] pb-3 mb-6 overflow-x-auto text-xs font-serif">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'overview'
                ? 'bg-amber-500 text-black font-bold shadow-md'
                : 'text-[#888] hover:text-white bg-[#141414]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>نظرة عامة والوثيقة الرسمية</span>
          </button>
          <button
            onClick={() => setActiveTab('competencies')}
            className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'competencies'
                ? 'bg-amber-500 text-black font-bold shadow-md'
                : 'text-[#888] hover:text-white bg-[#141414]'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>الكفاءات البيداغوجية ({doc.competencies.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('cards')}
            className={`px-3.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
              activeTab === 'cards'
                ? 'bg-amber-500 text-black font-bold shadow-md'
                : 'text-[#888] hover:text-white bg-[#141414]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>بنك الدروس والبطاقات ({allItems.length})</span>
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
                <div className="text-[11px] text-[#888] font-serif">الكتاب المدرسي المعتمد</div>
                <div className="text-sm font-bold text-white mt-1 font-serif">
                  {doc.officialTextbook}
                </div>
                <div className="text-[11px] text-[#666] mt-0.5">الديوان الوطني للمطبوعات المدرسية ONPS</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
                <div className="text-[11px] text-[#888] font-serif">الفترة والسداسي</div>
                <div className="text-sm font-bold text-amber-300 mt-1 font-serif">
                  {doc.term}
                </div>
                <div className="text-[11px] text-[#666] mt-0.5">الوحدة الأولى الرسمية للبكالوريا</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
                <div className="text-[11px] text-[#888] font-serif">الشعب المعنية</div>
                <div className="text-sm font-bold text-white mt-1 font-serif">
                  {doc.stream}
                </div>
                <div className="text-[11px] text-[#666] mt-0.5">شعب علمية وأدبية مشتركة</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/20 via-[#141414] to-[#141414] border border-amber-500/30">
              <h3 className="text-sm font-serif font-bold text-amber-300 mb-2 flex items-center gap-2">
                <Scale className="w-4 h-4 text-amber-400" />
                <span>الأهداف العامة للوحدة (Ethics in Business)</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#bbb] leading-relaxed font-serif">
                تعد وحدة «Ill-Gotten Gains Never Prosper» الوحدة الافتتاحية الكبرى في منهاج السنة الثالثة ثانوي (3AS) بكتاب New Prospects، وهي من أكثر الوحدات وروداً في مواضيع شهادة البكالوريا لجميع الشعب. تهدف الوحدة إلى بناء وعي نقدي وأخلاقي لدى المترشح للبكالوريا حول مخاطر الفساد المالي والإداري، التمييز بين ما هو قانوني وما هو صواب أخلاقياً، تفكيك جريمة التزييف (Counterfeiting) وتداعياتها القاتلة، استيعاب دور القوانين الجزائرية والمبلغين عن الفساد (Whistleblowers)، والتمكن من كتابة مقالات حجاجية رصينة من 120 إلى 150 كلمة.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#141414] border border-[#222]">
              <h3 className="text-sm font-serif font-bold text-white mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                <span>الحصص التعليمية الست (6 الدروس المعتمدة)</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {lessons.map((lesson, idx) => (
                  <div
                    key={lesson.id}
                    className="p-3 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] flex items-start gap-3"
                  >
                    <span className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center justify-center text-xs font-bold shrink-0 font-mono">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white font-serif">{lesson.name}</div>
                      <div className="text-[11px] text-[#888] line-clamp-2 mt-0.5">
                        {lesson.description}
                      </div>
                      <div className="text-[10px] text-amber-400 font-serif font-bold mt-1">
                        {lesson.items.length} بطاقة تفاعلية
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Competencies */}
        {activeTab === 'competencies' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222]">
              <h3 className="text-sm font-serif font-bold text-white mb-2">
                مصفوفة الكفاءات المستهدفة حسب المنهاج الوزاري الرسمي:
              </h3>
              <p className="text-xs text-[#888] font-serif mb-4">
                تغطي هذه الكفاءات متطلبات مواضيع البكالوريا الرسمية في مجالات الفهم اللغوي، القواعد التركيبية، والتعبير الكتابي الحجاجي.
              </p>
              <div className="space-y-2.5">
                {doc.competencies.map((comp, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#1a1a1a] border border-[#262626] flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#ccc] font-serif leading-relaxed">
                      {comp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Cards & Sentences */}
        {activeTab === 'cards' && (
          <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#888] absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث بالإنجليزية أو العربية أو برقم الجملة [V01], [S10], [BAC]..."
                className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-[#141414] border border-[#2a2a2a] focus:border-amber-500 text-xs sm:text-sm text-white placeholder-[#666] outline-none transition-colors"
              />
            </div>

            <div className="text-xs text-[#888] flex items-center justify-between">
              <span>عرض {filteredItems.length} من أصل {allItems.length} جملة وبطاقة تعليمية</span>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-amber-400 hover:underline cursor-pointer"
                >
                  مسح البحث
                </button>
              )}
            </div>

            {/* Cards List */}
            <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-1">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-[#141414] border border-[#222] hover:border-amber-500/40 transition-all text-right"
                >
                  <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {item.num || 'Card'}
                    </span>
                    <span className="text-[11px] text-[#888] font-serif">
                      {item.lessonName}
                    </span>
                  </div>

                  <div className="text-sm font-serif font-bold text-white mb-1.5" dir="ltr">
                    {item.en}
                  </div>

                  {item.nhqra && (
                    <div className="text-xs text-amber-300/90 font-serif mb-1 bg-amber-950/20 px-2 py-1 rounded-lg inline-block">
                      🗣️ نطق صوتي: {item.nhqra}
                    </div>
                  )}

                  <div className="text-xs text-[#aaa] font-serif leading-relaxed mt-1">
                    {item.ar}
                  </div>

                  {item.context && (
                    <div className="text-[11px] text-[#777] font-serif border-t border-[#222] pt-2 mt-2">
                      💡 {item.context}
                    </div>
                  )}
                </div>
              ))}

              {filteredItems.length === 0 && (
                <div className="text-center py-10 text-xs text-[#777] font-serif">
                  لا توجد نتائج مطابقة لبحثك «{searchQuery}».
                </div>
              )}
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="mt-6 pt-4 border-t border-[#222] flex items-center justify-between text-xs text-[#888]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>منهاج السنة 3 ثانوي — New Prospects (معتمد رسمياً)</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#1a1a1a] hover:bg-[#252525] text-white font-serif transition-colors cursor-pointer"
          >
            إغلاق النافذة
          </button>
        </div>
      </div>
    </div>
  );
};
