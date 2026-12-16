import { useSyncExternalStore } from 'react';
import { audioMicGuard } from '../utils/audioMicGuard';
import {
  FennecAgeMode,
  FennecInteractionState,
  FennecVoicePersona,
} from '../data/fennec/phraseTypes';

export interface FennecSpeakOptions {
  soundEnabled: boolean;
  volume: number;
  voicePersona?: FennecVoicePersona;
  mood?: FennecInteractionState | 'preview' | 'calm';
  ageMode?: FennecAgeMode;
  rate?: number;
  allowInterruptSelf?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
}

export interface FennecAudioStatus {
  isLoading: boolean;
  isSpeaking: boolean;
}

type StatusListener = (status: FennecAudioStatus) => void;

class FennecAudioGuard {
  private isFennecSpeaking = false;
  private isFetchingAudio = false;
  private waitUnsubscribe: (() => void) | null = null;
  private waitTimeoutId: number | null = null;
  private requestCounter = 0;
  private clientAudioCache = new Map<string, { audioBase64: string; mimeType: string }>();
  private statusListeners = new Set<StatusListener>();
  private statusSnapshot: FennecAudioStatus = { isLoading: false, isSpeaking: false };

  getAudioStatus = (): FennecAudioStatus => {
    return this.statusSnapshot;
  };

  subscribeAudioStatus = (listener: StatusListener): (() => void) => {
    this.statusListeners.add(listener);
    return () => {
      this.statusListeners.delete(listener);
    };
  };

  private emitStatus() {
    if (
      this.statusSnapshot.isLoading === this.isFetchingAudio &&
      this.statusSnapshot.isSpeaking === this.isFennecSpeaking
    ) {
      return;
    }
    this.statusSnapshot = {
      isLoading: this.isFetchingAudio,
      isSpeaking: this.isFennecSpeaking,
    };
    this.statusListeners.forEach((l) => l(this.statusSnapshot));
  }

  private pickArabicVoice(): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const arabicVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ar'));
    if (arabicVoices.length === 0) return null;

    return (
      arabicVoices.find((v) => v.lang.toLowerCase().includes('dz')) ||
      arabicVoices.find((v) => v.lang.toLowerCase().includes('ma')) ||
      arabicVoices.find((v) => v.lang.toLowerCase().includes('tn')) ||
      arabicVoices.find((v) => v.lang.toLowerCase().includes('sa')) ||
      arabicVoices[0]
    );
  }

  private clearPendingWait() {
    if (this.waitUnsubscribe) {
      this.waitUnsubscribe();
      this.waitUnsubscribe = null;
    }
    if (this.waitTimeoutId !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.waitTimeoutId);
      this.waitTimeoutId = null;
    }
  }

  isCurrentlySpeaking(): boolean {
    return this.isFennecSpeaking || this.isFetchingAudio;
  }

  stopFennecAudio() {
    this.requestCounter++;
    this.clearPendingWait();
    this.isFetchingAudio = false;
    if (this.isFennecSpeaking) {
      this.isFennecSpeaking = false;
      audioMicGuard.stopAllSystemAudio();
    }
    this.emitStatus();
  }

  private speakFallbackBrowserArabic(
    text: string,
    requestId: number,
    options: FennecSpeakOptions
  ) {
    if (requestId !== this.requestCounter) return;
    if (audioMicGuard.hasActiveMicrophone()) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const arabicVoice = this.pickArabicVoice();
    this.isFennecSpeaking = true;
    this.emitStatus();
    options.onStart?.();

    audioMicGuard.speakWithBrowserTTS(text, {
      lang: arabicVoice?.lang || 'ar-DZ',
      rate: options.rate ?? 1.0,
      pitch: 1.0,
      volume: options.volume,
      voice: arabicVoice,
      onEnd: () => {
        this.isFennecSpeaking = false;
        this.emitStatus();
        options.onEnd?.();
      },
      onCancel: () => {
        this.isFennecSpeaking = false;
        this.emitStatus();
      },
    });
  }

  private playGeneratedAudio(
    audioBase64: string,
    mimeType: string,
    text: string,
    requestId: number,
    options: FennecSpeakOptions
  ) {
    if (requestId !== this.requestCounter) return;
    if (audioMicGuard.hasActiveMicrophone()) return;

    this.isFennecSpeaking = true;
    this.emitStatus();
    options.onStart?.();

    audioMicGuard.playBase64Audio(audioBase64, mimeType, {
      volume: options.volume,
      onEnd: () => {
        this.isFennecSpeaking = false;
        this.emitStatus();
        options.onEnd?.();
      },
      onCancel: () => {
        this.isFennecSpeaking = false;
        this.emitStatus();
      },
      onError: () => {
        this.isFennecSpeaking = false;
        this.emitStatus();
        this.speakFallbackBrowserArabic(text, requestId, options);
      },
    });
  }

  /**
   * Speaks Fennec's Algerian Arabic phrase using authentic ar-DZ neural audio (`/api/speech/fennec-tts`)
   * with automatic browser Arabic TTS fallback:
   * - Never interrupts an active student microphone recording.
   * - Never overlaps an already playing Fennec phrase unless `allowInterruptSelf` is true (e.g. manual replay/preview).
   * - If `allowInterruptSelf` is true (manual click), immediately stops any prior English/Fennec audio so user hears Fennec right away.
   * - Otherwise waits cleanly if English instructional audio is currently speaking.
   */
  speakFennecArabic(text: string, options: FennecSpeakOptions): boolean {
    const cleanText = text.trim();
    if (!options.soundEnabled || options.volume <= 0 || !cleanText) {
      return false;
    }

    if (typeof window === 'undefined') {
      return false;
    }

    // Rule 5 & Section 7: Never interrupt student microphone recording
    if (audioMicGuard.hasActiveMicrophone()) {
      return false;
    }

    if (options.allowInterruptSelf) {
      this.stopFennecAudio();
      audioMicGuard.stopAllSystemAudio();
    } else if (this.isFennecSpeaking || this.isFetchingAudio) {
      // Rule 4: Do not start a new Fennec phrase before the current one finishes
      return false;
    }

    const persona: FennecVoicePersona = options.voicePersona || 'jamal_maghrebi';
    const mood = options.mood || 'calm';
    const ageMode: FennecAgeMode = options.ageMode || 'teens';
    const cacheKey = `${persona}::${cleanText}`;

    const requestId = ++this.requestCounter;
    this.clearPendingWait();

    const executeFetchAndPlay = () => {
      if (requestId !== this.requestCounter) return;
      if (audioMicGuard.hasActiveMicrophone()) return;

      const cached = this.clientAudioCache.get(cacheKey);
      if (cached) {
        this.playGeneratedAudio(cached.audioBase64, cached.mimeType, cleanText, requestId, options);
        return;
      }

      if (typeof fetch !== 'function') {
        this.speakFallbackBrowserArabic(cleanText, requestId, options);
        return;
      }

      this.isFetchingAudio = true;
      this.emitStatus();

      fetch('/api/speech/fennec-tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          voicePersona: persona,
          mood,
          ageMode,
        }),
      })
        .then(async (resp) => {
          const data = await resp.json().catch(() => ({}));
          if (!resp.ok || !data?.audioBase64) {
            throw new Error(data?.error || 'TTS failed');
          }
          return data as { audioBase64: string; mimeType?: string };
        })
        .then((data) => {
          this.isFetchingAudio = false;
          this.emitStatus();
          if (requestId !== this.requestCounter) return;
          if (audioMicGuard.hasActiveMicrophone()) return;

          const mimeType = data.mimeType || 'audio/mpeg';
          if (this.clientAudioCache.size >= 150) {
            const firstKey = this.clientAudioCache.keys().next().value;
            if (firstKey) this.clientAudioCache.delete(firstKey);
          }
          this.clientAudioCache.set(cacheKey, {
            audioBase64: data.audioBase64,
            mimeType,
          });

          const snapNow = audioMicGuard.getSnapshot();
          if (options.allowInterruptSelf || (!snapNow.isSystemSpeaking && !snapNow.isEchoCooldown)) {
            this.playGeneratedAudio(data.audioBase64, mimeType, cleanText, requestId, options);
          } else {
            this.waitUnsubscribe = audioMicGuard.subscribe((nextSnap) => {
              if (!nextSnap.isSystemSpeaking && !nextSnap.isEchoCooldown) {
                this.clearPendingWait();
                this.playGeneratedAudio(data.audioBase64, mimeType, cleanText, requestId, options);
              }
            });
          }
        })
        .catch(() => {
          this.isFetchingAudio = false;
          this.emitStatus();
          if (requestId !== this.requestCounter) return;
          if (audioMicGuard.hasActiveMicrophone()) return;
          this.speakFallbackBrowserArabic(cleanText, requestId, options);
        });
    };

    const snap = audioMicGuard.getSnapshot();
    if (options.allowInterruptSelf || (!snap.isSystemSpeaking && !snap.isEchoCooldown)) {
      executeFetchAndPlay();
      return true;
    }

    // Wait cleanly for English instructional audio to finish instead of cutting it off
    this.waitUnsubscribe = audioMicGuard.subscribe((nextSnap) => {
      if (!nextSnap.isSystemSpeaking && !nextSnap.isEchoCooldown) {
        this.clearPendingWait();
        executeFetchAndPlay();
      }
    });

    this.waitTimeoutId = window.setTimeout(() => {
      this.clearPendingWait();
    }, 6500);

    return true;
  }

  previewAlgerianVoice(
    persona: FennecVoicePersona,
    ageMode: FennecAgeMode,
    volume: number,
    callbacks?: { onStart?: () => void; onEnd?: () => void }
  ): boolean {
    const samplePhrase =
      ageMode === 'university'
        ? 'مرحباً بك في منصة لسان، أنا الفنك مرافقك الجزائري لإتقان النطق بالإنجليزية.'
        : 'أهلاً بك يا بطل! أنا الفنك الجزائري، مع بعض نغلبو أي كلمة بالإنجليزية!';

    return this.speakFennecArabic(samplePhrase, {
      soundEnabled: true,
      volume: Math.max(0.2, volume),
      voicePersona: persona,
      mood: 'preview',
      ageMode,
      allowInterruptSelf: true,
      onStart: callbacks?.onStart,
      onEnd: callbacks?.onEnd,
    });
  }
}

export const fennecAudioGuard = new FennecAudioGuard();

const SERVER_STATUS_SNAPSHOT: FennecAudioStatus = {
  isLoading: false,
  isSpeaking: false,
};

export function useFennecAudioStatus(): FennecAudioStatus {
  return useSyncExternalStore(
    fennecAudioGuard.subscribeAudioStatus,
    fennecAudioGuard.getAudioStatus,
    () => SERVER_STATUS_SNAPSHOT
  );
}
