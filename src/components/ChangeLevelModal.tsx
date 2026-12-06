import React, { useState } from 'react';
import {
  StudentProfile,
  EducationLevelCategory,
  MiddleSchoolYear,
  SecondarySchoolYear,
  SecondaryStream,
  UniversityYear,
  EnglishProficiencyLevel
} from '../types';
import {
  universityInstitutes,
  secondaryStreamsList,
  AFLOU_WEBSITE_URL
} from '../data/curriculumData';
import { sounds } from '../utils/audioEffects';
import { GraduationCap, BookOpen, Layers, Check, ExternalLink } from 'lucide-react';

interface ChangeLevelModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeProfile: StudentProfile;
  onUpdateLevel: (updatedFields: Partial<StudentProfile>) => void;
}

export const ChangeLevelModal: React.FC<ChangeLevelModalProps> = ({
  isOpen,
  onClose,
  activeProfile,
  onUpdateLevel
}) => {
  const [eduLevel, setEduLevel] = useState<EducationLevelCategory>(activeProfile.educationLevel);
  const [middleYear, setMiddleYear] = useState<MiddleSchoolYear>(
    activeProfile.middleYear || '1AM'
  );
  const [secYear, setSecYear] = useState<SecondarySchoolYear>(
    activeProfile.secondaryYear || '1AS'
  );
  const [secStream, setSecStream] = useState<SecondaryStream>(
    activeProfile.secondaryStream || 'exp_sciences'
  );
  const [uniYear, setUniYear] = useState<UniversityYear>(activeProfile.universityYear || 'L1');
  const [uniInst, setUniInst] = useState<string>(
    activeProfile.universityInstituteId || universityInstitutes[0].id
  );
  const [uniSpec, setUniSpec] = useState<string>(
    activeProfile.universitySpecializationId || universityInstitutes[0].specializations[0].id
  );
  const [customSpec, setCustomSpec] = useState<string>(
    activeProfile.customSpecializationName || ''
  );
  const [engLevel, setEngLevel] = useState<EnglishProficiencyLevel>(activeProfile.englishLevel);

  if (!isOpen) return null;

  const currentInstitute = universityInstitutes.find((inst) => inst.id === uniInst);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playSuccess();
    onUpdateLevel({
      educationLevel: eduLevel,
      middleYear: eduLevel === 'middle' ? middleYear : undefined,
      secondaryYear: eduLevel === 'secondary' ? secYear : undefined,
      secondaryStream: eduLevel === 'secondary' && secYear !== '1AS' ? secStream : undefined,
      universityYear: eduLevel === 'university' ? uniYear : undefined,
      universityInstituteId: eduLevel === 'university' ? uniInst : undefined,
      universitySpecializationId: eduLevel === 'university' ? uniSpec : undefined,
      customSpecializationName:
        eduLevel === 'university' && customSpec.trim() ? customSpec.trim() : undefined,
      englishLevel: engLevel
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#0d0d0d] border border-[#c5a059]/50 rounded-3xl p-6 md:p-8 shadow-2xl overflow-y-auto max-h-[90vh] text-right">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#222]">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059]">
              <Layers className="w-5 h-5 text-[#c5a059]" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-white">
                تغيير المستوى والمسار الدراسي
              </h3>
              <p className="text-xs text-[#888]">
                تعديل المرحلة أو السنة الدراسية أو الشعبة مع الحفاظ التام على كامل تقدمك ونقاطك السابقة
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-xs text-[#777] hover:text-white px-2.5 py-1 rounded bg-[#1a1a1a] border border-[#2a2a2a] cursor-pointer"
          >
            إلغاء
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-6">
          {/* Education Level Selection */}
          <div>
            <label className="block text-xs font-serif font-bold text-[#c5a059] mb-2">
              1. المرحلة التعليمية:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'primary' as EducationLevelCategory, label: 'ابتدائي' },
                { id: 'middle' as EducationLevelCategory, label: 'متوسط' },
                { id: 'secondary' as EducationLevelCategory, label: 'ثانوي' },
                { id: 'university' as EducationLevelCategory, label: 'جامعي' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setEduLevel(item.id);
                    sounds.playClick();
                  }}
                  className={`p-3 rounded-xl border text-xs font-bold font-serif transition-all cursor-pointer ${
                    eduLevel === item.id
                      ? 'bg-[#c5a059] text-black border-[#c5a059]'
                      : 'bg-[#141414] border-[#222] text-[#aaa] hover:text-white hover:border-[#333]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sublevel details based on chosen eduLevel */}
          {eduLevel === 'middle' && (
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222] space-y-2">
              <label className="block text-xs text-[#aaa] font-medium mb-1">
                اختر سنة التعليم المتوسط:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: '1AM' as MiddleSchoolYear, label: 'الأولى متوسط — 1AM' },
                  { id: '2AM' as MiddleSchoolYear, label: 'الثانية متوسط — 2AM' },
                  { id: '3AM' as MiddleSchoolYear, label: 'الثالثة متوسط — 3AM' },
                  { id: '4AM' as MiddleSchoolYear, label: 'الرابعة متوسط — 4AM (BEM)' }
                ].map((y) => (
                  <button
                    key={y.id}
                    type="button"
                    onClick={() => {
                      setMiddleYear(y.id);
                      sounds.playClick();
                    }}
                    className={`p-2.5 rounded-lg border text-xs font-serif font-bold transition-all cursor-pointer ${
                      middleYear === y.id
                        ? 'bg-[#c5a059]/20 border-[#c5a059] text-[#c5a059]'
                        : 'bg-[#181818] border-[#2a2a2a] text-[#aaa]'
                    }`}
                  >
                    {y.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {eduLevel === 'secondary' && (
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222] space-y-4">
              <div>
                <label className="block text-xs text-[#aaa] font-medium mb-2">
                  السنة الدراسية بالثانوي:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: '1AS' as SecondarySchoolYear, label: '1AS جذع مشترك' },
                    { id: '2AS' as SecondarySchoolYear, label: '2AS تحديد الشعبة' },
                    { id: '3AS' as SecondarySchoolYear, label: '3AS بكالوريا BAC' }
                  ].map((y) => (
                    <button
                      key={y.id}
                      type="button"
                      onClick={() => {
                        setSecYear(y.id);
                        sounds.playClick();
                      }}
                      className={`p-2.5 rounded-lg border text-xs font-serif font-bold transition-all cursor-pointer ${
                        secYear === y.id
                          ? 'bg-[#c5a059]/20 border-[#c5a059] text-[#c5a059]'
                          : 'bg-[#181818] border-[#2a2a2a] text-[#aaa]'
                      }`}
                    >
                      {y.label}
                    </button>
                  ))}
                </div>
              </div>

              {secYear !== '1AS' && (
                <div>
                  <label className="block text-xs text-[#aaa] font-medium mb-2">
                    الشعبة الدراسية (شعبة 2AS هي نفسها شعبة 3AS):
                  </label>
                  <div className="space-y-3">
                    {secondaryStreamsList.map((grp) => (
                      <div key={grp.group} className="space-y-1">
                        <div className="text-[11px] text-[#c5a059] font-serif font-bold">
                          {grp.groupNameAr}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {grp.streams.map((st) => (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => {
                                setSecStream(st.id as SecondaryStream);
                                sounds.playClick();
                              }}
                              className={`p-2.5 rounded-lg border text-xs text-right font-serif font-bold transition-all cursor-pointer ${
                                secStream === st.id
                                  ? 'bg-[#c5a059]/20 border-[#c5a059] text-[#c5a059]'
                                  : 'bg-[#181818] border-[#2a2a2a] text-[#aaa]'
                              }`}
                            >
                              {st.nameAr}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {eduLevel === 'university' && (
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222] space-y-4">
              <div>
                <label className="block text-xs text-[#aaa] font-medium mb-2">
                  السنة الجامعية (الهيكل الأكاديمي المعتمد — Licence & Master):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'L1' as UniversityYear, label: 'L1 — سنة أولى ليسانس (S1/S2)' },
                    { id: 'L2' as UniversityYear, label: 'L2 — سنة ثانية ليسانس (S3/S4)' },
                    { id: 'L3' as UniversityYear, label: 'L3 — سنة ثالثة ليسانس (S5/S6)' },
                    { id: 'M1' as UniversityYear, label: 'M1 — سنة أولى ماستر (S1/S2)' },
                    { id: 'M2' as UniversityYear, label: 'M2 — سنة ثانية ماستر (S3/S4)' }
                  ].map((y) => (
                    <button
                      key={y.id}
                      type="button"
                      onClick={() => {
                        setUniYear(y.id);
                        sounds.playClick();
                      }}
                      className={`p-2.5 rounded-lg border text-xs text-right font-serif font-bold transition-all cursor-pointer ${
                        uniYear === y.id
                          ? 'bg-[#c5a059]/20 border-[#c5a059] text-[#c5a059]'
                          : 'bg-[#181818] border-[#2a2a2a] text-[#aaa]'
                      }`}
                    >
                      {y.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* English Proficiency Level */}
          <div>
            <label className="block text-xs font-serif font-bold text-[#c5a059] mb-2">
              2. المستوى اللغوي الحالي:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'beginner' as EnglishProficiencyLevel, label: 'Beginner' },
                { id: 'elementary' as EnglishProficiencyLevel, label: 'Elementary' },
                { id: 'intermediate' as EnglishProficiencyLevel, label: 'Intermediate' },
                { id: 'upper_intermediate' as EnglishProficiencyLevel, label: 'Upper Intermediate' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setEngLevel(item.id);
                    sounds.playClick();
                  }}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    engLevel === item.id
                      ? 'bg-[#c5a059] text-black border-[#c5a059]'
                      : 'bg-[#141414] border-[#222] text-[#aaa] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#222]">
            <button
              type="submit"
              className="flex-1 py-3.5 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              حفظ التعديلات وتحديث المسار التعليمي 💾
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3.5 rounded-xl bg-[#141414] border border-[#2a2a2a] text-xs text-[#aaa] hover:text-white cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
