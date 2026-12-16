import { useCallback, useEffect, useRef, useState } from 'react';
import {
  audioMicGuard,
  getEchoCancelledMicStream,
  useAudioMicState,
} from './audioMicGuard';

interface UseSafeSpeechPracticeOptions {
  lang?: 'en-US' | 'en-GB';
  onTranscript: (transcript: string) => void;
  onInterimTranscript?: (transcript: string) => void;
  onError?: (message: string) => void;
}

export function useSafeSpeechPractice({
  lang = 'en-US',
  onTranscript,
  onInterimTranscript,
  onError,
}: UseSafeSpeechPracticeOptions) {
  const { isSystemSpeaking, isEchoCooldown, isMicLocked } = useAudioMicState();
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [micMode, setMicMode] = useState<'stt' | 'recorder' | 'unsupported'>('stt');

  const recognitionRef = useRef<any>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const abortedRef = useRef(false);
  const latestTranscriptRef = useRef('');
  const finalEmittedRef = useRef(false);

  const onTranscriptRef = useRef(onTranscript);
  const onInterimTranscriptRef = useRef(onInterimTranscript);
  const onErrorRef = useRef(onError);
  onTranscriptRef.current = onTranscript;
  onInterimTranscriptRef.current = onInterimTranscript;
  onErrorRef.current = onError;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setMicMode('stt');
    } else if (typeof MediaRecorder !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      setMicMode('recorder');
    } else {
      setMicMode('unsupported');
    }
  }, []);

  const stopCleanup = useCallback((abortOnly = false) => {
    if (abortOnly) {
      abortedRef.current = true;
      latestTranscriptRef.current = '';
      finalEmittedRef.current = true;
      setLiveTranscript('');
    }

    if (recognitionRef.current) {
      try {
        if (abortOnly && typeof recognitionRef.current.abort === 'function') {
          recognitionRef.current.abort();
        } else {
          recognitionRef.current.stop();
        }
      } catch {
        // ignore
      }
      if (abortOnly) {
        recognitionRef.current = null;
      }
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    mediaRecorderRef.current = null;

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }

    setIsRecording(false);
  }, []);

  const micSessionIdRef = useRef<string>(
    `mic_${Math.random().toString(36).slice(2)}_${Date.now()}`
  );

  // Register stopper with global audio-mic guard so system TTS immediately aborts active mics
  useEffect(() => {
    const sid = micSessionIdRef.current;
    const unregister = audioMicGuard.registerMicStopper(() => {
      stopCleanup(true);
    });
    return () => {
      audioMicGuard.setMicSessionActive(sid, false);
      unregister();
      stopCleanup(true);
    };
  }, [stopCleanup]);

  useEffect(() => {
    audioMicGuard.setMicSessionActive(micSessionIdRef.current, isRecording || isTranscribing);
  }, [isRecording, isTranscribing]);

  const startRecorderFallback = useCallback(async () => {
    try {
      const stream = await getEchoCancelledMicStream();
      mediaStreamRef.current = stream;
      audioChunksRef.current = [];
      abortedRef.current = false;

      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : 'audio/mp4';

      const recorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((t) => t.stop());
          mediaStreamRef.current = null;
        }
        setIsRecording(false);

        if (abortedRef.current || audioMicGuard.getSnapshot().isMicLocked) {
          return;
        }

        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        if (blob.size < 400) {
          onErrorRef.current?.('لم يُسجل صوت واضح، يرجى المحاولة مرة أخرى.');
          return;
        }

        setIsTranscribing(true);
        try {
          const base64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              const result = typeof reader.result === 'string' ? reader.result : '';
              const comma = result.indexOf(',');
              resolve(comma >= 0 ? result.slice(comma + 1) : result);
            };
            reader.onerror = () => reject(new Error('تعذر قراءة التسجيل الصوتي.'));
            reader.readAsDataURL(blob);
          });

          const resp = await fetch('/api/speech/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ audioBase64: base64, mimeType }),
          });
          const data = await resp.json();
          if (!resp.ok) {
            throw new Error(data.error || 'تعذر تحليل الصوت.');
          }
          setIsTranscribing(false);
          audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
          if (!abortedRef.current && !audioMicGuard.getSnapshot().isMicLocked) {
            onTranscriptRef.current(data.transcript || '');
          }
        } catch (err: unknown) {
          setIsTranscribing(false);
          audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
          onErrorRef.current?.(
            err instanceof Error ? err.message : 'تعذر تحليل التسجيل الصوتي.'
          );
        }
      };

      recorder.start();
      setIsRecording(true);
    } catch (err: unknown) {
      setIsRecording(false);
      onErrorRef.current?.(
        err instanceof Error
          ? err.message
          : 'تعذر الوصول إلى الميكروفون، يرجى السماح بصلاحية الميكروفون في المتصفح.'
      );
    }
  }, []);

  const startRecording = useCallback(async () => {
    const check = audioMicGuard.canStartMicrophone();
    if (!check.allowed) {
      onErrorRef.current?.(check.reason || 'النظام ينطق الآن، انتظر دورك.');
      return;
    }

    if (isRecording || isTranscribing) {
      stopCleanup(false);
      return;
    }

    // Ensure any sibling microphone (e.g. main card vs compact repeater) aborts cleanly first
    audioMicGuard.abortAllMicrophones();

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      if (typeof MediaRecorder !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
        await startRecorderFallback();
      } else {
        onErrorRef.current?.(
          'المتصفح الحالي لا يدعم التقاط الميكروفون للتدرب الصوتي.'
        );
      }
      return;
    }

    try {
      abortedRef.current = false;
      latestTranscriptRef.current = '';
      finalEmittedRef.current = false;
      setLiveTranscript('');

      const recog = new SpeechRecognition();
      recog.lang = lang;
      recog.continuous = false;
      recog.interimResults = true;
      recog.maxAlternatives = 1;

      recog.onresult = (e: any) => {
        if (abortedRef.current || audioMicGuard.getSnapshot().isMicLocked) {
          setIsRecording(false);
          return;
        }

        let finalText = '';
        let interimText = '';
        for (let idx = 0; idx < (e?.results?.length || 0); idx++) {
          const res = e.results[idx];
          const txt = res?.[0]?.transcript || '';
          if (res?.isFinal) {
            finalText += (finalText ? ' ' : '') + txt;
          } else {
            interimText += (interimText ? ' ' : '') + txt;
          }
        }

        const combined = [finalText, interimText].filter(Boolean).join(' ').trim();
        latestTranscriptRef.current = combined;
        setLiveTranscript(combined);
        onInterimTranscriptRef.current?.(combined);

        const lastIdx = (e?.results?.length || 0) - 1;
        const isLastFinal = lastIdx >= 0 && Boolean(e.results[lastIdx]?.isFinal);
        if (isLastFinal && !finalEmittedRef.current) {
          finalEmittedRef.current = true;
          audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
          setIsRecording(false);
          recognitionRef.current = null;
          onTranscriptRef.current(combined);
        }
      };

      recog.onerror = async (e: any) => {
        recognitionRef.current = null;
        setIsRecording(false);
        if (abortedRef.current) return;

        // If browser STT network/service fails, gracefully fall back to MediaRecorder + server transcribe
        if (
          (e?.error === 'network' || e?.error === 'service-not-allowed') &&
          typeof MediaRecorder !== 'undefined' &&
          navigator.mediaDevices?.getUserMedia
        ) {
          await startRecorderFallback();
          return;
        }

        if (e?.error === 'not-allowed') {
          onErrorRef.current?.('يرجى السماح بصلاحية الميكروفون في المتصفح للتدرب على النطق.');
        } else if (e?.error !== 'aborted') {
          onErrorRef.current?.('لم نتمكن من التقاط الصوت بوضوح، يرجى التحدث قرب الميكروفون.');
        }
      };

      recog.onend = () => {
        audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
        setIsRecording(false);
        recognitionRef.current = null;
        if (
          !abortedRef.current &&
          !audioMicGuard.getSnapshot().isMicLocked &&
          !finalEmittedRef.current &&
          latestTranscriptRef.current.trim()
        ) {
          finalEmittedRef.current = true;
          onTranscriptRef.current(latestTranscriptRef.current.trim());
        }
      };

      recognitionRef.current = recog;
      setIsRecording(true);
      recog.start();
    } catch {
      setIsRecording(false);
      onErrorRef.current?.('حدث خطأ أثناء تشغيل الميكروفون.');
    }
  }, [isRecording, isTranscribing, lang, startRecorderFallback, stopCleanup]);

  const stopRecording = useCallback(() => {
    stopCleanup(false);
  }, [stopCleanup]);

  const clearLiveTranscript = useCallback(() => {
    latestTranscriptRef.current = '';
    setLiveTranscript('');
  }, []);

  return {
    isRecording,
    isTranscribing,
    liveTranscript,
    isSystemSpeaking,
    isEchoCooldown,
    isMicLocked,
    micSupported: micMode !== 'unsupported',
    startRecording,
    stopRecording,
    clearLiveTranscript,
  };
}
