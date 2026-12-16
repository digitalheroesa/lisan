import React from 'react';
import { Volume2, VolumeX, Smile, EyeOff, X, Play, Loader2 } from 'lucide-react';
import {
  FennecAgeMode,
  FennecSettingsState,
  FennecVoicePersona,
} from '../../data/fennec/phraseTypes';
import { useFennecAudioStatus } from '../../services/fennecAudioGuard';

interface FennecSettingsProps {
  settings: FennecSettingsState;
  effectiveAgeMode: FennecAgeMode;
  onUpdateSettings: (patch: Partial<FennecSettingsState>) => void;
  onPreviewVoice: () => void;
  onClose: () => void;
}

const AGE_OPTIONS: { value: FennecSettingsState['ageMode']; label: string }[] = [
  { value: 'auto', label: 'تلقائي' },
  { value: 'kids', label: 'أطفال' },
  { value: 'teens', label: 'مراهقون' },
  { value: 'university', label: 'جامعي' },
];

const VOICE_PERSONAS: { value: FennecVoicePersona; label: string; tag: string }[] = [
  { value: 'jamal_maghrebi', label: 'جمال المغاربي', tag: 'دافئ وطبيعي' },
  { value: 'salma_warm', label: 'سلمى الحيوية', tag: 'قريب للبشري' },
  { value: 'mouna_maghrebi', label: 'منى المغاربية', tag: 'ناعم وهادئ' },
  { value: 'hamed_pro', label: 'حامد الإذاعي', tag: 'رخيم وواضح' },
];

const AGE_LABELS: Record<FennecAgeMode, string> = {
  kids: 'أطفال',
  teens: 'مراهقون',
  university: 'جامعيون',
};

export const FennecSettings: React.FC<FennecSettingsProps> = ({
  settings,
  effectiveAgeMode,
  onUpdateSettings,
  onPreviewVoice,
  onClose,
}) => {
  const { isLoading, isSpeaking } = useFennecAudioStatus();

  return (
    <div
      dir="rtl"
      className="pointer-events-auto w-[min(300px,calc(100vw-1.5rem))] rounded-2xl bg-[#11100d] border border-[#c5a059]/55 shadow-2xl p-3.5 text-right space-y-3"
    >
      <div className="flex items-center justify-between pb-2 border-b border-[#252118]">
        <div>
          <h4 className="text-xs font-serif font-bold text-[#e5d2a7]">
            إعدادات مرافق الفنك
          </h4>
          <p className="text-[10px] text-[#8f8778] font-serif">
            النمط النشط: {AGE_LABELS[effectiveAgeMode]}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق إعدادات الفنك"
          className="p-1 rounded-lg text-[#888] hover:text-white hover:bg-[#1e1e1e] transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 4 Curated 100% Free Natural Voices + Instant Preview */}
      <div className="space-y-2 p-2.5 rounded-xl bg-[#17140d] border border-[#c5a059]/30">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-serif font-bold text-[#e5d2a7]">
            اختر صوت الفنك المفضّل
          </span>
          <span className="text-[9px] font-serif px-1.5 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/30">
            مجاني 100%
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {VOICE_PERSONAS.map((vp) => {
            const active = settings.voicePersona === vp.value;
            return (
              <button
                key={vp.value}
                type="button"
                onClick={() => onUpdateSettings({ voicePersona: vp.value })}
                className={`py-1.5 px-2 rounded-lg text-right transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#c5a059] text-black'
                    : 'bg-[#111] text-[#ccc] hover:text-white border border-[#2a2a2a]'
                }`}
              >
                <div className="text-[10px] font-serif font-bold leading-tight">
                  {vp.label}
                </div>
                <div
                  className={`text-[9px] font-serif leading-tight ${
                    active ? 'text-black/75' : 'text-[#888]'
                  }`}
                >
                  {vp.tag}
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            if (!settings.soundEnabled) {
              onUpdateSettings({ soundEnabled: true });
            }
            onPreviewVoice();
          }}
          disabled={isLoading}
          className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg bg-[#c5a059] hover:bg-[#d4af37] disabled:opacity-70 text-black text-[11px] font-serif font-bold transition-colors cursor-pointer shadow-sm"
        >
          {isLoading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
          ) : (
            <Play className="w-3 h-3 fill-black shrink-0" />
          )}
          <span>
            {isLoading
              ? 'جاري تجهيز الصوت...'
              : isSpeaking
              ? 'الفنك يتحدث الآن...'
              : 'اسمع الصوت المختار الآن'}
          </span>
        </button>
      </div>

      {/* Sound Enable / Mute */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-serif text-[#ddd] flex items-center gap-1.5">
          {settings.soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-[#c5a059]" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-[#777]" />
          )}
          <span>نطق العبارات الجزائرية</span>
        </span>
        <button
          type="button"
          onClick={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-serif font-bold border transition-colors cursor-pointer ${
            settings.soundEnabled
              ? 'bg-[#c5a059] text-black border-[#c5a059]'
              : 'bg-[#1a1a1a] text-[#999] border-[#2e2e2e]'
          }`}
        >
          {settings.soundEnabled ? 'مفعّل' : 'مكتوم'}
        </button>
      </div>

      {/* Volume Slider */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[11px] font-serif text-[#aaa]">
          <span>مستوى صوت الفنك</span>
          <span className="font-mono tabular-nums text-[#c5a059]">
            {Math.round(settings.volume * 100)}%
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(settings.volume * 100)}
          disabled={!settings.soundEnabled}
          onChange={(e) =>
            onUpdateSettings({ volume: Number(e.target.value) / 100 })
          }
          aria-label="مستوى صوت الفنك"
          className="w-full accent-[#c5a059] cursor-pointer disabled:opacity-40"
        />
      </div>

      {/* Humor Toggle */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-serif text-[#ddd] flex items-center gap-1.5">
          <Smile className="w-3.5 h-3.5 text-[#c5a059]" />
          <span>تفعيل الفكاهة اللطيفة</span>
        </span>
        <button
          type="button"
          onClick={() => onUpdateSettings({ humorEnabled: !settings.humorEnabled })}
          className={`px-2.5 py-1 rounded-lg text-[11px] font-serif font-bold border transition-colors cursor-pointer ${
            settings.humorEnabled
              ? 'bg-[#c5a059] text-black border-[#c5a059]'
              : 'bg-[#1a1a1a] text-[#999] border-[#2e2e2e]'
          }`}
        >
          {settings.humorEnabled ? 'مفعّلة' : 'موقفة'}
        </button>
      </div>

      {/* Age Mode Selector */}
      <div className="space-y-1.5 pt-1 border-t border-[#252118]">
        <span className="block text-[11px] font-serif text-[#aaa]">
          أسلوب الخطاب حسب الفئة العمرية
        </span>
        <div className="grid grid-cols-4 gap-1">
          {AGE_OPTIONS.map((opt) => {
            const active = settings.ageMode === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onUpdateSettings({ ageMode: opt.value })}
                className={`py-1.5 px-1 rounded-lg text-[10px] font-serif font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#c5a059] text-black'
                    : 'bg-[#181818] text-[#aaa] hover:text-white border border-[#2a2a2a]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hide Fennec Option */}
      <div className="pt-1 border-t border-[#252118]">
        <button
          type="button"
          onClick={() => {
            onUpdateSettings({ visible: false });
            onClose();
          }}
          className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-[#181818] hover:bg-[#222] text-[#bbb] hover:text-white border border-[#2a2a2a] text-[11px] font-serif font-bold transition-colors cursor-pointer"
        >
          <EyeOff className="w-3.5 h-3.5 text-[#c5a059]" />
          <span>إخفاء شخصية الفنك (مع استمرار التقييم)</span>
        </button>
      </div>
    </div>
  );
};
