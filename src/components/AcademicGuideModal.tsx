import React from 'react';
import {
  X,
  BookOpen,
  GraduationCap,
  Award,
  Library,
  Compass,
  CheckCircle2,
  ExternalLink,
  Building2,
  Bookmark
} from 'lucide-react';
import {
  AFLOU_UNIVERSITY_NAME_AR,
  AFLOU_UNIVERSITY_NAME_EN,
  AFLOU_WEBSITE_URL,
  universityInstitutes,
  englishDeptOfficialModules
} from '../data/curriculumData';

interface AcademicGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AcademicGuideModal: React.FC<AcademicGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl my-8 bg-[#0d0d0d] border border-[#c5a059]/40 rounded-2xl p-6 md:p-8 shadow-2xl text-[#e0e0e0] max-h-[90vh] overflow-y-auto text-right">
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-2 rounded-lg bg-[#141414] hover:bg-[#1a1a1a] text-[#888] hover:text-white border border-[#222] transition-colors cursor-pointer"
          title="إغلاق النافذة"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#c5a059]/50 flex items-center justify-center shadow-inner text-[#c5a059]">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-white">
              دليل المرجعية الأكاديمية والجامعية المعتمدة
            </h2>
            <p className="text-xs text-[#888] mt-0.5 font-serif">
              توثيق المناهج الوطنية للتعليم العالي (LMD) والمناهج الوطنية للتربية والتعليم
            </p>
          </div>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-[#aaa]">
          {/* Aflou University Official Center Banner */}
          <section className="bg-gradient-to-r from-[#17140e] to-[#0d0d0d] rounded-2xl p-5 border border-[#c5a059]/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1.5 h-full bg-[#c5a059]" />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2 text-[#c5a059] font-serif font-bold text-base">
                <Building2 className="w-5 h-5 text-[#c5a059]" />
                <span>{AFLOU_UNIVERSITY_NAME_AR}</span>
              </div>
              <a
                href={AFLOU_WEBSITE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1a] border border-[#c5a059]/40 text-[#c5a059] hover:text-white text-xs font-serif font-bold transition-colors w-fit"
              >
                <span>الموقع الرسمي: cu-aflou.edu.dz</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <p className="text-xs text-[#999] leading-relaxed">
              تعتمد المنصة الهيكلة البيداغوجية الرسمية للمركز الجامعي شريف بوشوشة — أفلو، مع تغطية
              معاهده الخمسة وبرامجها المتوافقة مع عروض التكوين الوطنية لوزارة التعليم العالي والبحث
              العلمي (MESRS).
            </p>
          </section>

          {/* The 5 Institutes Grid */}
          <div>
            <h3 className="text-sm font-serif font-bold text-[#c5a059] mb-3 flex items-center gap-1.5">
              <Bookmark className="w-4 h-4" />
              <span>معاهد المركز الجامعي شريف بوشوشة — أفلو (5 معاهد معتمدة):</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {universityInstitutes.map((inst) => (
                <div key={inst.id} className="p-3.5 rounded-xl bg-[#080808] border border-[#222]">
                  <div className="flex items-center gap-2 font-serif font-bold text-xs text-white mb-1.5">
                    <span className="text-lg">{inst.icon}</span>
                    <span>{inst.nameAr}</span>
                  </div>
                  <div className="text-[11px] text-[#777] mb-2">{inst.nameEn}</div>
                  <div className="text-[11px] text-[#aaa] space-y-1">
                    {inst.specializations.slice(0, 3).map((sp) => (
                      <div key={sp.id} className="flex items-center gap-1">
                        <span className="text-[#c5a059]">•</span>
                        <span>{sp.nameAr}</span>
                      </div>
                    ))}
                    {inst.specializations.length > 3 && (
                      <div className="text-[10px] text-[#666]">
                        + {inst.specializations.length - 3} تخصصات إضافية
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* English Department L1-S1 Canevas Details */}
          <section className="bg-[#080808] rounded-2xl p-5 border border-[#1f1f1f] space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2 text-[#c5a059] font-serif font-bold text-base">
                <Compass className="w-5 h-5" />
                <span>مقاييس قسم اللغة الإنجليزية المعتمدة — السنة الأولى السداسي الأول (L1-ENG-S1)</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                program = English Licence | level = L1 | semester = S1
              </span>
            </div>
            <p className="text-xs text-[#888] leading-relaxed">
              المسار الجامعي محمّي بـ Scope Guard ومقتصر حصرياً على مقاييس السداسي الأول (S1) للسنة الأولى ليسانس لغة إنجليزية (9 مقاييس رسمية • 14 أسبوعاً W01–W14). تم عزل مستويات L2 وL3 وMaster والتخصصات الأخرى بالكامل:
            </p>

            <div className="p-4 rounded-xl bg-[#121212] border border-[#222]">
              <div className="font-serif font-bold text-[#c5a059] mb-2 pb-1.5 border-b border-[#222] flex items-center justify-between">
                <span>السنة الأولى ليسانس إنجليزية — السداسي الأول (L1 — Semester 1)</span>
                <span className="text-[11px] font-mono text-[#888]">{englishDeptOfficialModules.L1.length} Modules</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-[#aaa] text-[11px]">
                {englishDeptOfficialModules.L1.map((m, i) => (
                  <li key={i} className="p-2 rounded-lg bg-[#0b0b0b] border border-[#1c1c1c]">
                    <div className="font-bold text-white">• {m.name}</div>
                    <div className="text-[10px] text-[#777] mt-0.5">{m.ar}</div>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Secondary and Middle School Reference */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-xl bg-[#080808] border border-[#1f1f1f]">
              <div className="font-serif font-bold text-[#c5a059] mb-2 flex items-center gap-2">
                <Award className="w-4 h-4" />
                <span>التعليم الثانوي والبكالوريا (1AS, 2AS, 3AS BAC)</span>
              </div>
              <p className="text-xs text-[#888] leading-relaxed mb-2">
                مبني على منهاج وزارة التربية الوطنية وكتاب New Prospects الرسمي، مع تقسيم دقيق بين:
              </p>
              <ul className="text-xs space-y-1 text-[#aaa]">
                <li>• <strong>الشعبة العلمية:</strong> علوم تجريبية، رياضيات، تقني رياضي (نصوص علمية وتكنولوجية).</li>
                <li>• <strong>الشعبة الأدبية واللغات:</strong> آداب وفلسفة، لغات أجنبية (نصوص حضارية وفكرية ولغوية).</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#080808] border border-[#1f1f1f]">
              <div className="font-serif font-bold text-[#c5a059] mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>التعليم المتوسط والابتدائي</span>
              </div>
              <p className="text-xs text-[#888] leading-relaxed mb-2">
                سنوات التعليم المتوسط (1AM, 2AM, 3AM, 4AM شهادة BEM) مبنية على المقاربة بالكفاءات (CBA)، بينما التعليم الابتدائي يركز على الكلمات والعبارات التأسيسية التفاعلية.
              </p>
            </div>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={onClose}
              className="px-8 py-3 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs shadow-md transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              العودة إلى دروس الأكاديمية 🏛️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
