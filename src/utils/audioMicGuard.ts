import { useEffect, useState } from 'react';

export interface AudioMicSnapshot {
  isSystemSpeaking: boolean;
  isEchoCooldown: boolean;
  isMicLocked: boolean;
}

type Listener = (snap: AudioMicSnapshot) => void;
type MicStopper = () => void;

const ECHO_COOLDOWN_MS = 550;

class AudioMicArbitrator {
  private isSystemSpeaking = false;
  private isEchoCooldown = false;
  private activeUtteranceId = 0;
  private cooldownTimer: number | null = null;
  private safetyTimer: number | null = null;
  private currentAudio: HTMLAudioElement | null = null;
  private currentObjectUrl: string | null = null;
  private activeOnCancel: (() => void) | null = null;
  private listeners = new Set<Listener>();
  private micStoppers = new Set<MicStopper>();
  private activeMicSessions = new Set<string>();

  getSnapshot(): AudioMicSnapshot {
    return {
      isSystemSpeaking: this.isSystemSpeaking,
      isEchoCooldown: this.isEchoCooldown,
      isMicLocked: this.isSystemSpeaking || this.isEchoCooldown,
    };
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  registerMicStopper(stopper: MicStopper): () => void {
    this.micStoppers.add(stopper);
    return () => {
      this.micStoppers.delete(stopper);
    };
  }

  setMicSessionActive(sessionId: string, active: boolean) {
    if (active) {
      this.activeMicSessions.add(sessionId);
    } else {
      this.activeMicSessions.delete(sessionId);
    }
  }

  hasActiveMicrophone(): boolean {
    return this.activeMicSessions.size > 0;
  }

  private emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((l) => l(snap));
  }

  /**
   * Immediately abort any active microphone recording or SpeechRecognition session
   * before system audio starts so the app can never hear its own speaker output.
   */
  abortAllMicrophones() {
    this.micStoppers.forEach((stop) => {
      try {
        stop();
      } catch {
        // Ignore cleanup errors
      }
    });
  }

  private clearTimers() {
    if (this.cooldownTimer !== null) {
      window.clearTimeout(this.cooldownTimer);
      this.cooldownTimer = null;
    }
    if (this.safetyTimer !== null) {
      window.clearTimeout(this.safetyTimer);
      this.safetyTimer = null;
    }
  }

  private cleanupAudioElement() {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.src = '';
      } catch {
        // ignore
      }
      this.currentAudio = null;
    }
    if (this.currentObjectUrl) {
      try {
        URL.revokeObjectURL(this.currentObjectUrl);
      } catch {
        // ignore
      }
      this.currentObjectUrl = null;
    }
  }

  private invokeAndClearOnCancel() {
    if (this.activeOnCancel) {
      const cancelFn = this.activeOnCancel;
      this.activeOnCancel = null;
      try {
        cancelFn();
      } catch {
        // ignore
      }
    }
  }

  private finishSpeaking(utteranceId: number, onComplete?: () => void) {
    if (utteranceId !== this.activeUtteranceId) return;
    this.activeOnCancel = null;
    this.clearTimers();
    this.cleanupAudioElement();
    this.isSystemSpeaking = false;
    this.isEchoCooldown = true;
    this.emit();

    this.cooldownTimer = window.setTimeout(() => {
      if (utteranceId !== this.activeUtteranceId) return;
      this.isEchoCooldown = false;
      this.cooldownTimer = null;
      this.emit();
      if (onComplete) onComplete();
    }, ECHO_COOLDOWN_MS);
  }

  stopAllSystemAudio() {
    this.activeUtteranceId++;
    this.invokeAndClearOnCancel();
    this.clearTimers();
    this.cleanupAudioElement();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }

    const wasSpeaking = this.isSystemSpeaking;
    this.isSystemSpeaking = false;

    if (wasSpeaking) {
      this.isEchoCooldown = true;
      this.emit();
      const id = this.activeUtteranceId;
      this.cooldownTimer = window.setTimeout(() => {
        if (id !== this.activeUtteranceId) return;
        this.isEchoCooldown = false;
        this.cooldownTimer = null;
        this.emit();
      }, 300);
    } else {
      this.isEchoCooldown = false;
      this.emit();
    }
  }

  canStartMicrophone(): { allowed: boolean; reason?: string } {
    if (this.isSystemSpeaking) {
      return {
        allowed: false,
        reason: 'النظام ينطق الآن — استمع أولاً ثم انطق عند انتهاء الصوت.',
      };
    }
    if (this.isEchoCooldown) {
      return {
        allowed: false,
        reason: 'لحظة واحدة لعزل الصدى الصوتي قبل فتح الميكروفون...',
      };
    }
    return { allowed: true };
  }

  speakWithBrowserTTS(
    text: string,
    options?: {
      lang?: string;
      rate?: number;
      pitch?: number;
      volume?: number;
      voice?: SpeechSynthesisVoice | null;
      onEnd?: () => void;
      onCancel?: () => void;
    }
  ) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text.trim()) {
      options?.onEnd?.();
      return;
    }

    // 1. Kill active microphones immediately
    this.abortAllMicrophones();

    // 2. Cancel prior audio & lock mic
    this.activeUtteranceId++;
    const utteranceId = this.activeUtteranceId;
    this.invokeAndClearOnCancel();
    this.activeOnCancel = options?.onCancel || null;
    this.clearTimers();
    this.cleanupAudioElement();

    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }

    this.isSystemSpeaking = true;
    this.isEchoCooldown = false;
    this.emit();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = options?.lang || 'en-US';
    utterance.rate = options?.rate ?? 0.9;
    utterance.pitch = options?.pitch ?? 1.0;
    utterance.volume = Math.max(0, Math.min(1, options?.volume ?? 1.0));
    if (options?.voice) {
      utterance.voice = options.voice;
    }

    const estimatedMs = Math.max(2500, Math.min(25000, text.length * 110 + 1500));
    this.safetyTimer = window.setTimeout(() => {
      this.finishSpeaking(utteranceId, options?.onEnd);
    }, estimatedMs);

    utterance.onend = () => {
      this.finishSpeaking(utteranceId, options?.onEnd);
    };

    utterance.onerror = () => {
      this.finishSpeaking(utteranceId, options?.onEnd);
    };

    window.speechSynthesis.speak(utterance);
  }

  playBase64Audio(
    audioBase64: string,
    mimeType = 'audio/wav',
    options?: {
      playbackRate?: number;
      volume?: number;
      onEnd?: () => void;
      onError?: () => void;
      onCancel?: () => void;
    }
  ) {
    if (typeof window === 'undefined' || !audioBase64) return;

    // 1. Kill active microphones immediately
    this.abortAllMicrophones();

    // 2. Cancel browser TTS & prior audio
    this.activeUtteranceId++;
    const utteranceId = this.activeUtteranceId;
    this.invokeAndClearOnCancel();
    this.activeOnCancel = options?.onCancel || null;
    this.clearTimers();
    this.cleanupAudioElement();

    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }

    this.isSystemSpeaking = true;
    this.isEchoCooldown = false;
    this.emit();

    try {
      const binary = atob(audioBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: mimeType });
      const url = URL.createObjectURL(blob);
      this.currentObjectUrl = url;

      const audio = new Audio(url);
      this.currentAudio = audio;
      if (options?.playbackRate) {
        audio.playbackRate = options.playbackRate;
      }
      if (typeof options?.volume === 'number') {
        audio.volume = Math.max(0, Math.min(1, options.volume));
      }

      audio.onended = () => {
        this.finishSpeaking(utteranceId, options?.onEnd);
      };

      audio.onerror = () => {
        this.finishSpeaking(utteranceId);
        if (options?.onError) options.onError();
      };

      // Safety timeout in case audio element stalls
      this.safetyTimer = window.setTimeout(() => {
        this.finishSpeaking(utteranceId, options?.onEnd);
      }, 30000);

      audio.play().catch(() => {
        this.finishSpeaking(utteranceId);
        if (options?.onError) options.onError();
      });
    } catch {
      this.finishSpeaking(utteranceId);
      if (options?.onError) options.onError();
    }
  }
}

export const audioMicGuard = new AudioMicArbitrator();

export function useAudioMicState(): AudioMicSnapshot {
  const [snap, setSnap] = useState<AudioMicSnapshot>(() => audioMicGuard.getSnapshot());

  useEffect(() => {
    return audioMicGuard.subscribe(setSnap);
  }, []);

  return snap;
}

export async function getEchoCancelledMicStream(): Promise<MediaStream> {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw new Error('المتصفح لا يدعم الوصول إلى الميكروفون.');
  }
  return navigator.mediaDevices.getUserMedia({
    audio: {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    },
  });
}
