import React, { useState } from 'react';
import { Eye, EyeOff, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import { useFennec } from '../../hooks/useFennec';
import { FennecCharacter } from './FennecCharacter';
import { FennecBubble } from './FennecBubble';
import { FennecSettings } from './FennecSettings';

export const FennecDock: React.FC = () => {
  const {
    settings,
    effectiveAgeMode,
    display,
    actionCallbacks,
    isPracticeScreenActive,
    updateSettings,
    dismissBubble,
    previewVoice,
    replayCurrentPhrase,
  } = useFennec();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  if (!isPracticeScreenActive) {
    return null;
  }

  return (
    <div
      className="fixed bottom-3 left-3 z-40 pointer-events-none flex flex-col items-start gap-2"
      aria-live="polite"
    >
      {!settings.visible ? (
        <button
          type="button"
          onClick={() => updateSettings({ visible: true })}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#12100d]/95 hover:bg-[#1a1610] text-[#c5a059] border border-[#c5a059]/40 shadow-lg text-[11px] font-serif font-bold transition-colors cursor-pointer"
          title="إظهار مرافق التعلّم الفنك"
          aria-label="إظهار مرافق التعلّم الفنك"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>إظهار الفنك</span>
        </button>
      ) : (
        <>
          {isSettingsOpen && (
            <FennecSettings
              settings={settings}
              effectiveAgeMode={effectiveAgeMode}
              onUpdateSettings={updateSettings}
              onPreviewVoice={previewVoice}
              onClose={() => setIsSettingsOpen(false)}
            />
          )}

          <FennecBubble
            display={display}
            actionCallbacks={actionCallbacks}
            onReplayPhrase={replayCurrentPhrase}
            onDismiss={dismissBubble}
          />

          <div className="pointer-events-auto flex items-end gap-1.5">
            <FennecCharacter
              motionState={display.motion}
              ageMode={effectiveAgeMode}
              onClick={() => {
                if (display.phrase) {
                  replayCurrentPhrase();
                } else {
                  if (!settings.soundEnabled) {
                    updateSettings({ soundEnabled: true });
                  }
                  previewVoice();
                }
              }}
              title="اضغط لسماع صوت الفنك الجزائري"
            />

            {/* Quick Corner Controls (outside learning card buttons) */}
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() =>
                  updateSettings({ soundEnabled: !settings.soundEnabled })
                }
                title={settings.soundEnabled ? 'كتم صوت الفنك' : 'تشغيل صوت الفنك'}
                aria-label={settings.soundEnabled ? 'كتم صوت الفنك' : 'تشغيل صوت الفنك'}
                className="w-7 h-7 rounded-lg bg-[#12100d] hover:bg-[#1d1912] border border-[#2d271c] hover:border-[#c5a059]/60 flex items-center justify-center text-[#c5a059] transition-colors cursor-pointer shadow-md"
              >
                {settings.soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-[#777]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsSettingsOpen((prev) => !prev)}
                title="إعدادات الفنك"
                aria-label="إعدادات الفنك"
                className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors cursor-pointer shadow-md ${
                  isSettingsOpen
                    ? 'bg-[#c5a059] text-black border-[#c5a059]'
                    : 'bg-[#12100d] hover:bg-[#1d1912] text-[#ccc] border-[#2d271c] hover:border-[#c5a059]/60'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsSettingsOpen(false);
                  updateSettings({ visible: false });
                }}
                title="إخفاء الفنك"
                aria-label="إخفاء الفنك"
                className="w-7 h-7 rounded-lg bg-[#12100d] hover:bg-[#1d1912] border border-[#2d271c] hover:border-[#c5a059]/60 flex items-center justify-center text-[#888] hover:text-white transition-colors cursor-pointer shadow-md"
              >
                <EyeOff className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
