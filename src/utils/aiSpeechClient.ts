import { audioMicGuard } from './audioMicGuard';

export type AccentVoiceId = 'uk_male' | 'uk_female' | 'us_male' | 'us_female';

export interface AccentVoiceOption {
  id: AccentVoiceId;
  accent: 'uk' | 'us';
  gender: 'male' | 'female';
  lang: 'en-GB' | 'en-US';
  titleAr: string;
  accentAr: string;
  genderAr: string;
  shortLabelAr: string;
}

export const ACCENT_VOICE_OPTIONS: AccentVoiceOption[] = [
  {
    id: 'uk_male',
    accent: 'uk',
    gender: 'male',
    lang: 'en-GB',
    titleAr: 'بريطاني — صوت رجل',
    accentAr: 'اللكنة البريطانية (UK)',
    genderAr: 'رجل',
    shortLabelAr: 'UK رجل',
  },
  {
    id: 'uk_female',
    accent: 'uk',
    gender: 'female',
    lang: 'en-GB',
    titleAr: 'بريطاني — صوت امرأة',
    accentAr: 'اللكنة البريطانية (UK)',
    genderAr: 'امرأة',
    shortLabelAr: 'UK امرأة',
  },
  {
    id: 'us_male',
    accent: 'us',
    gender: 'male',
    lang: 'en-US',
    titleAr: 'أمريكي — صوت رجل',
    accentAr: 'اللكنة الأمريكية (US)',
    genderAr: 'رجل',
    shortLabelAr: 'US رجل',
  },
  {
    id: 'us_female',
    accent: 'us',
    gender: 'female',
    lang: 'en-US',
    titleAr: 'أمريكي — صوت امرأة',
    accentAr: 'اللكنة الأمريكية (US)',
    genderAr: 'امرأة',
    shortLabelAr: 'US امرأة',
  },
];

// In-memory cache of generated WAV base64 audio to avoid redundant server calls
const ttsAudioCache = new Map<string, { audioBase64: string; mimeType: string }>();

function pickBrowserVoiceForAccent(voiceId: AccentVoiceId): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  const option = ACCENT_VOICE_OPTIONS.find((v) => v.id === voiceId) || ACCENT_VOICE_OPTIONS[0];
  const langPrefix = option.lang.toLowerCase();

  const matchingLang = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
  const englishPool = matchingLang.length > 0 ? matchingLang : voices.filter((v) => v.lang.startsWith('en'));
  if (englishPool.length === 0) return null;

  const maleHints = ['daniel', 'george', 'arthur', 'ryan', 'guy', 'david', 'mark', 'alex', 'male'];
  const femaleHints = ['libby', 'sonia', 'kate', 'serena', 'samantha', 'zira', 'aria', 'jenny', 'female'];
  const hints = option.gender === 'male' ? maleHints : femaleHints;

  const genderMatched = englishPool.find((v) =>
    hints.some((h) => v.name.toLowerCase().includes(h))
  );
  return genderMatched || englishPool[0];
}

export async function speakWithAccentAI(
  text: string,
  voiceId: AccentVoiceId,
  speed = 1.0,
  callbacks?: {
    onLoadingChange?: (loading: boolean) => void;
    onEngineNotice?: (notice: string | null) => void;
    onEnd?: () => void;
  }
): Promise<void> {
  const cleanText = text.trim();
  if (!cleanText) return;

  const option = ACCENT_VOICE_OPTIONS.find((v) => v.id === voiceId) || ACCENT_VOICE_OPTIONS[0];
  const cacheKey = `${voiceId}::${speed.toFixed(2)}::${cleanText}`;

  // Always abort active mics before fetching/playing TTS
  audioMicGuard.abortAllMicrophones();

  const cached = ttsAudioCache.get(cacheKey);
  if (cached) {
    callbacks?.onEngineNotice?.(null);
    audioMicGuard.playBase64Audio(cached.audioBase64, cached.mimeType, {
      onEnd: callbacks?.onEnd,
      onError: () => {
        audioMicGuard.speakWithBrowserTTS(cleanText, {
          lang: option.lang,
          rate: speed,
          pitch: option.gender === 'female' ? 1.08 : 0.92,
          voice: pickBrowserVoiceForAccent(voiceId),
          onEnd: callbacks?.onEnd,
        });
      },
    });
    return;
  }

  callbacks?.onLoadingChange?.(true);
  try {
    const resp = await fetch('/api/speech/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: cleanText, voiceId, speed }),
    });

    const data = await resp.json();
    callbacks?.onLoadingChange?.(false);

    if (!resp.ok || !data?.audioBase64) {
      throw new Error(data?.error || 'تعذر تشغيل صوت الذكاء الاصطناعي حالياً.');
    }

    ttsAudioCache.set(cacheKey, {
      audioBase64: data.audioBase64,
      mimeType: data.mimeType || 'audio/wav',
    });

    callbacks?.onEngineNotice?.(null);
    audioMicGuard.playBase64Audio(data.audioBase64, data.mimeType || 'audio/wav', {
      onEnd: callbacks?.onEnd,
      onError: () => {
        audioMicGuard.speakWithBrowserTTS(cleanText, {
          lang: option.lang,
          rate: speed,
          pitch: option.gender === 'female' ? 1.08 : 0.92,
          voice: pickBrowserVoiceForAccent(voiceId),
          onEnd: callbacks?.onEnd,
        });
      },
    });
  } catch {
    callbacks?.onLoadingChange?.(false);
    callbacks?.onEngineNotice?.(
      'تم استخدام صوت المتصفح الاحتياطي المطابق للكنة المختارة.'
    );
    audioMicGuard.speakWithBrowserTTS(cleanText, {
      lang: option.lang,
      rate: speed,
      pitch: option.gender === 'female' ? 1.08 : 0.92,
      voice: pickBrowserVoiceForAccent(voiceId),
      onEnd: callbacks?.onEnd,
    });
  }
}

export interface ComposeRhetoricResult {
  en: string;
  ar: string;
  nhqra: string;
  ipa: string;
  rhetoricalTip: string;
  detectedLanguage: 'ar' | 'en' | 'mixed';
}

export async function composeRhetoricWithAI(
  text: string,
  arabicHint?: string
): Promise<ComposeRhetoricResult> {
  const resp = await fetch('/api/rhetoric/compose', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, arabicHint }),
  });

  const data = await resp.json();
  if (!resp.ok) {
    throw new Error(data?.error || 'تعذر معالجة النص بالذكاء الاصطناعي.');
  }

  return data as ComposeRhetoricResult;
}
