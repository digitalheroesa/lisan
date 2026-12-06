import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { sounds } from '../utils/audioEffects';
import {
  User,
  Lock,
  PlusCircle,
  Download,
  Upload,
  Trash2,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  ChevronLeft
} from 'lucide-react';

interface StudentProfilesModalProps {
  isOpen: boolean;
  onClose: () => void;
  profiles: StudentProfile[];
  activeProfileId: string | null;
  onSelectProfile: (profile: StudentProfile) => void;
  onAddNewProfile: () => void;
  onDeleteProfile: (profileId: string) => void;
  onImportProfile: (imported: StudentProfile) => void;
}

export const StudentProfilesModal: React.FC<StudentProfilesModalProps> = ({
  isOpen,
  onClose,
  profiles,
  activeProfileId,
  onSelectProfile,
  onAddNewProfile,
  onDeleteProfile,
  onImportProfile
}) => {
  const [selectedProfileForLogin, setSelectedProfileForLogin] = useState<StudentProfile | null>(null);
  const [enteredSecretCode, setEnteredSecretCode] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleUnlockProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!selectedProfileForLogin) return;

    const cleanCode = enteredSecretCode.trim().replace(/\D/g, '');
    if (cleanCode === selectedProfileForLogin.secretCode) {
      sounds.playSuccess();
      onSelectProfile(selectedProfileForLogin);
      setSelectedProfileForLogin(null);
      setEnteredSecretCode('');
      onClose();
    } else {
      sounds.playError();
      setErrorMessage('الرمز السري غير صحيح. تذكر أنه تاريخ ميلادك (DDMMYYYY).');
    }
  };

  const handleExportProfile = (profile: StudentProfile) => {
    sounds.playClick();
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(profile, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `digital_heroes_${profile.name.replace(/\s+/g, '_')}_backup.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && parsed.name && parsed.secretCode) {
          onImportProfile(parsed);
          setImportStatus(`تم استيراد ملف الطالب "${parsed.name}" بنجاح!`);
          sounds.playSuccess();
          setTimeout(() => setImportStatus(null), 4000);
        } else {
          setErrorMessage('ملف JSON غير صالح أو لا يحتوي على بنية طالب الأكاديمية.');
        }
      } catch {
        setErrorMessage('تعذر قراءة الملف. يرجى التأكد من اختيار ملف JSON صحيح.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-xl bg-[#0d0d0d] border border-[#c5a059]/50 rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden text-right">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#222]">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#161616] border border-[#c5a059]/50 flex items-center justify-center text-[#c5a059] text-xl">
              <User className="w-5 h-5 text-[#c5a059]" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-white">
                حسابات الطلاب على هذا الجهاز
              </h3>
              <p className="text-xs text-[#888]">
                إدارة ملفات الطلاب المستقلة وحمايتها بالرمز السري (تاريخ الميلاد)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-xs text-[#777] hover:text-white px-2.5 py-1 rounded bg-[#1a1a1a] border border-[#2a2a2a] cursor-pointer"
          >
            إغلاق
          </button>
        </div>

        {importStatus && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-xs text-emerald-300">
            {importStatus}
          </div>
        )}

        {/* Modal body */}
        {!selectedProfileForLogin ? (
          <div className="mt-6 space-y-5">
            {/* List of Profiles */}
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {profiles.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#666]">
                  لا يوجد طلاب مسجلون بعد. اضغط أدناه لإنشاء حساب طالب جديد.
                </div>
              ) : (
                profiles.map((profile) => {
                  const isActive = profile.id === activeProfileId;
                  const completedLessons = profile.stats?.completedLessonsCount || 0;
                  const points = profile.stats?.points || 0;

                  return (
                    <div
                      key={profile.id}
                      className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                        isActive
                          ? 'bg-[#16140f] border-[#c5a059]'
                          : 'bg-[#121212] border-[#222] hover:border-[#333]'
                      }`}
                    >
                      <div
                        onClick={() => {
                          setSelectedProfileForLogin(profile);
                          setEnteredSecretCode('');
                          setErrorMessage(null);
                        }}
                        className="flex items-center gap-3.5 flex-1 cursor-pointer"
                      >
                        <span className="text-2xl p-2 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a]">
                          {profile.avatar || '🎓'}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-serif font-bold text-sm text-white hover:text-[#c5a059] transition-colors">
                              {profile.name}
                            </span>
                            {isActive && (
                              <span className="px-2 py-0.5 rounded bg-[#c5a059]/20 text-[#c5a059] text-[10px] font-bold">
                                الحساب النشط حالياً
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-[#777] mt-0.5">
                            المرحلة:{' '}
                            {profile.educationLevel === 'primary'
                              ? 'ابتدائي'
                              : profile.educationLevel === 'middle'
                              ? `متوسط (${profile.middleYear || ''})`
                              : profile.educationLevel === 'secondary'
                              ? `ثانوي (${profile.secondaryYear || ''})`
                              : `جامعي (${profile.universityYear || ''})`}{' '}
                            • {completedLessons} درس مكتمل • {points} نقطة
                          </div>
                        </div>
                      </div>

                      {/* Export and Delete actions */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          title="تصدير نسخة احتياطية (JSON)"
                          onClick={() => handleExportProfile(profile)}
                          className="p-2 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-[#c5a059] text-[#aaa] hover:text-[#c5a059] transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          title="حذف هذا الملف"
                          onClick={() => {
                            if (
                              window.confirm(
                                `هل أنت متأكد من رغبتك في حذف ملف الطالب "${profile.name}"؟`
                              )
                            ) {
                              onDeleteProfile(profile.id);
                            }
                          }}
                          className="p-2 rounded-lg bg-[#181818] border border-[#2a2a2a] hover:border-rose-500 text-[#aaa] hover:text-rose-400 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Add New Profile Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAddNewProfile();
                }}
                className="w-full py-3.5 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>تسجيل حساب طالب جديد (إضافة مسار تعليمي)</span>
              </button>
            </div>

            {/* Import Progress JSON file */}
            <div className="p-3.5 rounded-xl bg-[#121212] border border-[#222] flex items-center justify-between">
              <div className="text-xs text-[#aaa]">
                لديك ملف تقدم سابق (JSON)؟ يمكنك استعادته:
              </div>
              <label className="px-3.5 py-1.5 rounded-lg bg-[#1a1a1a] border border-[#333] hover:border-[#c5a059] text-xs text-[#c5a059] font-medium cursor-pointer flex items-center gap-1.5 transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>استيراد ملف</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Data Loss & Privacy Warning Notice */}
            <div className="p-3.5 rounded-xl bg-[#0a0a0a] border border-[#222] text-[11px] text-[#777] leading-relaxed flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
              <span>
                <strong>حماية البيانات والخصوصية المحلية:</strong> تقدمك محفوظ على هذا المتصفح وهذا
                الجهاز حصرياً، ولا يتم نقل أي بيانات لخوادم خارجية. يُنصح بتصدير نسخة احتياطية من
                الملف (JSON) بانتظام.
              </span>
            </div>
          </div>
        ) : (
          /* Secret Code Entry Screen */
          <form onSubmit={handleUnlockProfile} className="mt-6 space-y-5 text-right">
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#222] flex items-center gap-3">
              <span className="text-3xl">{selectedProfileForLogin.avatar || '🎓'}</span>
              <div>
                <div className="font-serif font-bold text-base text-white">
                  {selectedProfileForLogin.name}
                </div>
                <div className="text-xs text-[#888]">
                  أدخل رمزك السري (تاريخ ميلادك بصيغة DDMMYYYY) لفتح الحساب
                </div>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-800/50 text-xs text-rose-300">
                {errorMessage}
              </div>
            )}

            <div>
              <label className="block text-xs text-[#aaa] font-medium mb-1.5 flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-[#c5a059]" />
                <span>الرمز السري (تاريخ الميلاد DDMMYYYY):</span>
              </label>
              <input
                type="password"
                required
                maxLength={8}
                autoFocus
                value={enteredSecretCode}
                onChange={(e) => setEnteredSecretCode(e.target.value.replace(/\D/g, ''))}
                placeholder="مثال: 12052010"
                className="w-full p-3.5 rounded-xl bg-[#141414] border border-[#2a2a2a] text-sm text-white tracking-widest font-mono focus:outline-none focus:border-[#c5a059] text-left"
                dir="ltr"
              />
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 py-3.5 rounded-xl bg-[#c5a059] hover:bg-[#d4af37] text-black font-serif font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                تأكيد الدخول للحساب 🔓
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedProfileForLogin(null);
                  setEnteredSecretCode('');
                  setErrorMessage(null);
                }}
                className="px-4 py-3.5 rounded-xl bg-[#141414] border border-[#2a2a2a] text-xs text-[#aaa] hover:text-white cursor-pointer"
              >
                رجوع
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
