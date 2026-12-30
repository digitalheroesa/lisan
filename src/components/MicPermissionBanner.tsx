import React from 'react';
import { MicOff, RotateCcw } from 'lucide-react';
import type { MicPermissionState } from '../utils/useSafeSpeechPractice';

interface MicPermissionBannerProps {
  permissionState: MicPermissionState;
  micError: string | null;
  onRetryPermission: () => void;
  className?: string;
}

export const MicPermissionBanner: React.FC<MicPermissionBannerProps> = ({
  permissionState,
  micError,
  onRetryPermission,
  className = '',
}) => {
  if (!micError && permissionState !== 'denied') {
    return null;
  }

  const message =
    micError ||
    'تم رفض إذن الميكروفون في المتصفح. اضغط أيقونة القفل أو الإعدادات بجانب الرابط ← الصلاحيات ← الميكروفون ← السماح، ثم أعد المحاولة.';

  return (
    <div
      role="alert"
      dir="rtl"
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-xl border border-amber-500/45 bg-amber-950/35 text-amber-100 text-xs leading-relaxed ${className}`}
    >
      <div className="flex items-start gap-2 min-w-0">
        <MicOff className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <span>{message}</span>
      </div>

      <button
        type="button"
        onClick={onRetryPermission}
        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-serif font-bold text-[11px] shrink-0 whitespace-nowrap cursor-pointer transition-colors"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>السماح بالميكروفون</span>
      </button>
    </div>
  );
};
