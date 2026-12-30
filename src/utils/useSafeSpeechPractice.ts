import { useCallback, useEffect, useRef, useState } from 'react';
import {
  audioMicGuard,
  getEchoCancelledMicStream,
  getReadableMicErrorMessage,
  useAudioMicState,
} from './audioMicGuard';

export type MicPermissionState = 'granted' | 'prompt' | 'denied' | 'unknown';

interface UseSafeSpeechPracticeOptions {
  lang?: 'en-US' | 'en-GB';
  continuousMode?: boolean;
  maxDurationMs?: number;
  onTranscript: (transcript: string) => void;
  onInterimTranscript?: (transcript: string) => void;
  onError?: (message: string) => void;
}

const DEFAULT_MAX_DURATION_MS = 60_000;
const RESTART_DELAY_MS = 120;

function pickSupportedRecorderMimeType(): string | undefined {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return undefined;
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  return candidates.find((type) => {
    try {
      return MediaRecorder.isTypeSupported(type);
    } catch {
      return false;
    }
  });
}

export function useSafeSpeechPractice({
  lang = 'en-US',
  continuousMode = false,
  maxDurationMs = DEFAULT_MAX_DURATION_MS,
  onTranscript,
  onInterimTranscript,
  onError,
}: UseSafeSpeechPracticeOptions) {
  const { isSystemSpeaking, isEchoCooldown, isMicLocked } = useAudioMicState();
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [micMode, setMicMode] = useState<'stt' | 'recorder' | 'unsupported'>('stt');
  const [permissionState, setPermissionState] = useState<MicPermissionState>('unknown');
  const [micError, setMicError] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const abortedRef = useRef(false);
  const startingRef = useRef(false);
  const userWantsRecordingRef = useRef(false);
  const finalEmittedRef = useRef(false);
  const permissionStateRef = useRef<MicPermissionState>('unknown');

  // Accumulated transcripts persisted across silent browser STT restarts in continuousMode
  const committedTranscriptRef = useRef('');
  const currentSegmentFinalRef = useRef('');
  const currentSegmentInterimRef = useRef('');
  const latestTranscriptRef = useRef('');

  // Timers for 60s continuous session tracking and auto-restart
  const sessionStartMsRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoStopTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const restartTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onTranscriptRef = useRef(onTranscript);
  const onInterimTranscriptRef = useRef(onInterimTranscript);
  const onErrorRef = useRef(onError);
  const continuousModeRef = useRef(continuousMode);
  const maxDurationMsRef = useRef(maxDurationMs);
  onTranscriptRef.current = onTranscript;
  onInterimTranscriptRef.current = onInterimTranscript;
  onErrorRef.current = onError;
  continuousModeRef.current = continuousMode;
  maxDurationMsRef.current = maxDurationMs;

  const updatePermissionState = useCallback((next: MicPermissionState) => {
    permissionStateRef.current = next;
    setPermissionState(next);
  }, []);

  // Detect browser support & subscribe to live microphone permission status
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

    let statusObj: PermissionStatus | null = null;
    let cancelled = false;
    const handlePermChange = () => {
      if (!statusObj || cancelled) return;
      const state = statusObj.state as MicPermissionState;
      updatePermissionState(state);
      if (state === 'granted') {
        setMicError(null);
      }
    };

    if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'microphone' as PermissionName })
        .then((status) => {
          if (cancelled) return;
          statusObj = status;
          const state = status.state as MicPermissionState;
          updatePermissionState(state);
          status.addEventListener?.('change', handlePermChange);
        })
        .catch(() => {
          // Safari / Firefox / WebView may not expose microphone via Permissions API
        });
    }

    return () => {
      cancelled = true;
      statusObj?.removeEventListener?.('change', handlePermChange);
    };
  }, [updatePermissionState]);

  const clearTimers = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (autoStopTimeoutRef.current) {
      clearTimeout(autoStopTimeoutRef.current);
      autoStopTimeoutRef.current = null;
    }
    if (restartTimeoutRef.current) {
      clearTimeout(restartTimeoutRef.current);
      restartTimeoutRef.current = null;
    }
    sessionStartMsRef.current = null;
  }, []);

  const resetTranscriptBuffers = useCallback(() => {
    committedTranscriptRef.current = '';
    currentSegmentFinalRef.current = '';
    currentSegmentInterimRef.current = '';
    latestTranscriptRef.current = '';
  }, []);

  const buildCombinedTranscript = useCallback(() => {
    const segment = [
      currentSegmentFinalRef.current.trim(),
      currentSegmentInterimRef.current.trim(),
    ]
      .filter(Boolean)
      .join(' ')
      .trim();

    return [committedTranscriptRef.current.trim(), segment]
      .filter(Boolean)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
  }, []);

  const micSessionIdRef = useRef<string>(
    `mic_${Math.random().toString(36).slice(2)}_${Date.now()}`
  );

  const reportError = useCallback((message: string, persistBanner = false) => {
    if (persistBanner) {
      setMicError(message);
    }
    onErrorRef.current?.(message);
  }, []);

  const finalizeContinuousTranscript = useCallback(
    (emitEmptyError = false) => {
      if (finalEmittedRef.current) return;
      const combined = (buildCombinedTranscript() || latestTranscriptRef.current).trim();
      finalEmittedRef.current = true;
      audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
      setIsRecording(false);

      if (abortedRef.current || audioMicGuard.getSnapshot().isMicLocked) {
        return;
      }

      if (combined) {
        setLiveTranscript(combined);
        onTranscriptRef.current(combined);
      } else if (emitEmptyError) {
        reportError('لم نتمكن من التقاط الصوت بوضوح، يرجى التحدث قرب الميكروفون.');
      }
    },
    [buildCombinedTranscript, reportError]
  );

  const stopCleanup = useCallback(
    (abortOnly = false) => {
      userWantsRecordingRef.current = false;
      startingRef.current = false;
      clearTimers();

      if (abortOnly) {
        abortedRef.current = true;
        finalEmittedRef.current = true;
        resetTranscriptBuffers();
        setLiveTranscript('');
        setElapsedMs(0);
      }

      if (recognitionRef.current) {
        const recog = recognitionRef.current;
        if (abortOnly) {
          recognitionRef.current = null;
        }
        try {
          if (abortOnly && typeof recog.abort === 'function') {
            recog.abort();
          } else {
            recog.stop();
          }
        } catch {
          // ignore
        }
      }

      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (abortOnly) {
        mediaRecorderRef.current = null;
      }

      if (abortOnly && mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
        mediaStreamRef.current = null;
      }

      if (abortOnly) {
        setIsRecording(false);
        audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
      }
    },
    [clearTimers, resetTranscriptBuffers]
  );

  // Register stopper with global audio-mic guard (scoped by sessionId so we never self-abort)
  useEffect(() => {
    const sid = micSessionIdRef.current;
    const unregister = audioMicGuard.registerMicStopper(() => {
      stopCleanup(true);
    }, sid);
    return () => {
      audioMicGuard.setMicSessionActive(sid, false);
      unregister();
      stopCleanup(true);
    };
  }, [stopCleanup]);

  useEffect(() => {
    audioMicGuard.setMicSessionActive(micSessionIdRef.current, isRecording || isTranscribing);
  }, [isRecording, isTranscribing]);

  const stopRecording = useCallback(() => {
    const wasUsingMediaRecorder = Boolean(
      mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive'
    );
    const wasContinuous = continuousModeRef.current;

    userWantsRecordingRef.current = false;
    startingRef.current = false;
    clearTimers();

    if (wasUsingMediaRecorder) {
      try {
        mediaRecorderRef.current?.stop();
      } catch {
        // ignore
      }
      return;
    }

    if (recognitionRef.current) {
      const recog = recognitionRef.current;
      recognitionRef.current = null;
      try {
        recog.stop();
      } catch {
        // ignore
      }
    }

    if (wasContinuous) {
      finalizeContinuousTranscript(true);
    } else {
      setIsRecording(false);
      audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
    }
  }, [clearTimers, finalizeContinuousTranscript]);

  const startSessionTimers = useCallback(() => {
    if (!continuousModeRef.current) return;
    if (sessionStartMsRef.current !== null) return;

    const startTime = Date.now();
    sessionStartMsRef.current = startTime;
    setElapsedMs(0);

    timerIntervalRef.current = setInterval(() => {
      if (!sessionStartMsRef.current) return;
      const elapsed = Math.min(maxDurationMsRef.current, Date.now() - sessionStartMsRef.current);
      setElapsedMs(elapsed);
    }, 250);

    autoStopTimeoutRef.current = setTimeout(() => {
      setElapsedMs(maxDurationMsRef.current);
      stopRecording();
    }, maxDurationMsRef.current);
  }, [stopRecording]);

  const startRecorderFallback = useCallback(
    async (existingStream?: MediaStream) => {
      try {
        const stream = existingStream || (await getEchoCancelledMicStream());
        updatePermissionState('granted');
        setMicError(null);

        // If cancelled while waiting for permission popup, release hardware immediately
        if (abortedRef.current || audioMicGuard.getSnapshot().isMicLocked) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        mediaStreamRef.current = stream;
        audioChunksRef.current = [];
        abortedRef.current = false;
        finalEmittedRef.current = false;
        userWantsRecordingRef.current = true;

        const chosenMime = pickSupportedRecorderMimeType();
        let recorder: MediaRecorder;
        try {
          recorder = chosenMime
            ? new MediaRecorder(stream, { mimeType: chosenMime })
            : new MediaRecorder(stream);
        } catch {
          recorder = new MediaRecorder(stream);
        }
        mediaRecorderRef.current = recorder;

        recorder.ondataavailable = (ev) => {
          if (ev.data.size > 0) {
            audioChunksRef.current.push(ev.data);
          }
        };

        recorder.onstop = async () => {
          userWantsRecordingRef.current = false;
          clearTimers();
          mediaRecorderRef.current = null;
          if (mediaStreamRef.current) {
            mediaStreamRef.current.getTracks().forEach((t) => t.stop());
            mediaStreamRef.current = null;
          }
          setIsRecording(false);

          if (abortedRef.current || audioMicGuard.getSnapshot().isMicLocked) {
            return;
          }

          const effectiveMime = recorder.mimeType || chosenMime || 'audio/webm';
          const blob = new Blob(audioChunksRef.current, { type: effectiveMime });
          if (blob.size < 400) {
            reportError('لم يُسجل صوت واضح، يرجى المحاولة مرة أخرى.');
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
              body: JSON.stringify({ audioBase64: base64, mimeType: effectiveMime }),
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
            reportError(
              err instanceof Error ? err.message : 'تعذر تحليل التسجيل الصوتي.'
            );
          }
        };

        // Chunk every 1s so long recordings (up to 60s) stream reliably into memory
        if (continuousModeRef.current) {
          recorder.start(1000);
          startSessionTimers();
        } else {
          recorder.start();
        }
        setIsRecording(true);
      } catch (err: unknown) {
        userWantsRecordingRef.current = false;
        clearTimers();
        setIsRecording(false);
        const mapped = getReadableMicErrorMessage(err);
        if (mapped.code === 'denied') {
          updatePermissionState('denied');
        }
        reportError(mapped.message, mapped.code === 'denied' || mapped.code === 'missing' || mapped.code === 'busy' || mapped.code === 'insecure' || mapped.code === 'unsupported');
      }
    },
    [clearTimers, reportError, startSessionTimers, updatePermissionState]
  );

  const startRecognitionInstance = useCallback(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    currentSegmentFinalRef.current = '';
    currentSegmentInterimRef.current = '';

    const recog = new SpeechRecognition();
    recog.lang = lang;
    recog.continuous = continuousModeRef.current;
    recog.interimResults = true;
    recog.maxAlternatives = 1;

    recog.onresult = (e: any) => {
      if (abortedRef.current || audioMicGuard.getSnapshot().isMicLocked) {
        userWantsRecordingRef.current = false;
        clearTimers();
        setIsRecording(false);
        return;
      }

      updatePermissionState('granted');
      setMicError(null);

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

      currentSegmentFinalRef.current = finalText.trim();
      currentSegmentInterimRef.current = interimText.trim();

      const combined = buildCombinedTranscript();
      latestTranscriptRef.current = combined;
      setLiveTranscript(combined);
      onInterimTranscriptRef.current?.(combined);

      // In standard (single-utterance) mode, finalize immediately when the last phrase is final
      if (!continuousModeRef.current) {
        const lastIdx = (e?.results?.length || 0) - 1;
        const isLastFinal = lastIdx >= 0 && Boolean(e.results[lastIdx]?.isFinal);
        if (isLastFinal && !finalEmittedRef.current) {
          finalEmittedRef.current = true;
          userWantsRecordingRef.current = false;
          audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
          setIsRecording(false);
          recognitionRef.current = null;
          onTranscriptRef.current(combined);
        }
      }
    };

    recog.onerror = async (e: any) => {
      const errorCode = e?.error;

      // Ignore brief pauses/silence in continuous mode so long speeches never cut off
      if (continuousModeRef.current && errorCode === 'no-speech') {
        return;
      }

      // If browser STT fails with network / service-not-allowed / not-allowed, probe getUserMedia
      // and transparently fall back to MediaRecorder + server transcription when mic access works.
      if (
        (errorCode === 'network' ||
          errorCode === 'service-not-allowed' ||
          errorCode === 'not-allowed') &&
        typeof MediaRecorder !== 'undefined' &&
        navigator.mediaDevices?.getUserMedia
      ) {
        if (recognitionRef.current === recog) {
          recognitionRef.current = null;
        }
        if (abortedRef.current || !userWantsRecordingRef.current) return;

        try {
          const stream = await getEchoCancelledMicStream();
          abortedRef.current = false;
          await startRecorderFallback(stream);
        } catch (permErr: unknown) {
          userWantsRecordingRef.current = false;
          clearTimers();
          setIsRecording(false);
          audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
          const mapped = getReadableMicErrorMessage(permErr);
          if (mapped.code === 'denied') {
            updatePermissionState('denied');
          }
          reportError(mapped.message, true);
        }
        return;
      }

      if (errorCode === 'not-allowed' || errorCode === 'audio-capture') {
        userWantsRecordingRef.current = false;
        clearTimers();
        if (recognitionRef.current === recog) {
          recognitionRef.current = null;
        }
        setIsRecording(false);
        audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
        if (errorCode === 'not-allowed') {
          updatePermissionState('denied');
          const mapped = getReadableMicErrorMessage({ name: 'NotAllowedError' });
          reportError(mapped.message, true);
        } else {
          reportError('تعذر التقاط الصوت من الميكروفون. تحقق من توصيل الجهاز وإعداده.', true);
        }
        return;
      }

      if (!continuousModeRef.current && errorCode !== 'aborted') {
        if (recognitionRef.current === recog) {
          recognitionRef.current = null;
        }
        setIsRecording(false);
        if (!abortedRef.current) {
          reportError('لم نتمكن من التقاط الصوت بوضوح، يرجى التحدث قرب الميكروفون.');
        }
      }
    };

    recog.onend = () => {
      // Commit completed segment before potentially restarting
      const segText = [
        currentSegmentFinalRef.current.trim(),
        currentSegmentInterimRef.current.trim(),
      ]
        .filter(Boolean)
        .join(' ')
        .trim();

      if (segText) {
        committedTranscriptRef.current = [committedTranscriptRef.current.trim(), segText]
          .filter(Boolean)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
        latestTranscriptRef.current = committedTranscriptRef.current;
        setLiveTranscript(committedTranscriptRef.current);
      }
      currentSegmentFinalRef.current = '';
      currentSegmentInterimRef.current = '';

      if (recognitionRef.current === recog) {
        recognitionRef.current = null;
      }

      // Do not restart STT if MediaRecorder fallback took over after an STT/permission error
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        return;
      }

      if (abortedRef.current || audioMicGuard.getSnapshot().isMicLocked) {
        userWantsRecordingRef.current = false;
        clearTimers();
        setIsRecording(false);
        audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
        return;
      }

      // Continuous mode: seamlessly restart if browser ended early before manual stop or 60s limit
      if (continuousModeRef.current && userWantsRecordingRef.current) {
        const startedAt = sessionStartMsRef.current;
        const elapsed = startedAt ? Date.now() - startedAt : 0;
        if (elapsed < maxDurationMsRef.current - 250) {
          restartTimeoutRef.current = setTimeout(() => {
            if (
              !userWantsRecordingRef.current ||
              abortedRef.current ||
              audioMicGuard.getSnapshot().isMicLocked ||
              (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive')
            ) {
              return;
            }
            try {
              startRecognitionInstance();
            } catch {
              userWantsRecordingRef.current = false;
              clearTimers();
              finalizeContinuousTranscript(true);
            }
          }, RESTART_DELAY_MS);
          return;
        }
        // Time limit reached
        userWantsRecordingRef.current = false;
        clearTimers();
        finalizeContinuousTranscript(true);
        return;
      }

      // Normal exit (manual stop or single-utterance mode)
      clearTimers();
      if (continuousModeRef.current) {
        finalizeContinuousTranscript(false);
      } else {
        audioMicGuard.setMicSessionActive(micSessionIdRef.current, false);
        setIsRecording(false);
        if (!finalEmittedRef.current && latestTranscriptRef.current.trim()) {
          finalEmittedRef.current = true;
          onTranscriptRef.current(latestTranscriptRef.current.trim());
        }
      }
    };

    recognitionRef.current = recog;
    recog.start();
  }, [
    buildCombinedTranscript,
    clearTimers,
    finalizeContinuousTranscript,
    lang,
    reportError,
    startRecorderFallback,
    updatePermissionState,
  ]);

  const requestMicPermission = useCallback(async (): Promise<boolean> => {
    try {
      const stream = await getEchoCancelledMicStream();
      stream.getTracks().forEach((t) => t.stop());
      updatePermissionState('granted');
      setMicError(null);
      return true;
    } catch (err: unknown) {
      const mapped = getReadableMicErrorMessage(err);
      if (mapped.code === 'denied') {
        updatePermissionState('denied');
      }
      reportError(mapped.message, true);
      return false;
    }
  }, [reportError, updatePermissionState]);

  const startRecording = useCallback(async () => {
    if (startingRef.current) return;

    const check = audioMicGuard.canStartMicrophone();
    if (!check.allowed) {
      reportError(check.reason || 'النظام ينطق الآن، انتظر دورك.');
      return;
    }

    if (isRecording || isTranscribing) {
      stopRecording();
      return;
    }

    // Abort only sibling microphones (never self-abort!)
    audioMicGuard.abortAllMicrophones(micSessionIdRef.current);

    abortedRef.current = false;
    finalEmittedRef.current = false;
    startingRef.current = true;
    setMicError(null);

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    // Proactively verify/request browser microphone permission via getUserMedia
    // when permission isn't already confirmed 'granted' (triggers native browser prompt).
    let preGrantedStream: MediaStream | undefined;
    if (
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices?.getUserMedia &&
      permissionStateRef.current !== 'granted'
    ) {
      try {
        preGrantedStream = await getEchoCancelledMicStream();
        updatePermissionState('granted');
        setMicError(null);
      } catch (err: unknown) {
        startingRef.current = false;
        const mapped = getReadableMicErrorMessage(err);
        if (mapped.code === 'denied') {
          updatePermissionState('denied');
        }
        reportError(mapped.message, true);
        return;
      }

      if (abortedRef.current || audioMicGuard.getSnapshot().isMicLocked) {
        preGrantedStream.getTracks().forEach((t) => t.stop());
        startingRef.current = false;
        return;
      }
    }

    if (!SpeechRecognition) {
      if (typeof MediaRecorder !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
        startingRef.current = false;
        resetTranscriptBuffers();
        setLiveTranscript('');
        setElapsedMs(0);
        await startRecorderFallback(preGrantedStream);
      } else {
        preGrantedStream?.getTracks().forEach((t) => t.stop());
        startingRef.current = false;
        reportError('المتصفح الحالي لا يدعم التقاط الميكروفون للتدرب الصوتي.', true);
      }
      return;
    }

    // Release probe stream tracks so SpeechRecognition has clean exclusive mic hardware access
    if (preGrantedStream) {
      preGrantedStream.getTracks().forEach((t) => t.stop());
      preGrantedStream = undefined;
    }

    try {
      userWantsRecordingRef.current = true;
      resetTranscriptBuffers();
      setLiveTranscript('');
      setElapsedMs(0);

      setIsRecording(true);
      startSessionTimers();
      startRecognitionInstance();
      startingRef.current = false;
    } catch {
      startingRef.current = false;
      if (typeof MediaRecorder !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
        await startRecorderFallback();
      } else {
        userWantsRecordingRef.current = false;
        clearTimers();
        setIsRecording(false);
        reportError('حدث خطأ أثناء تشغيل الميكروفون.', true);
      }
    }
  }, [
    clearTimers,
    isRecording,
    isTranscribing,
    reportError,
    resetTranscriptBuffers,
    startRecognitionInstance,
    startRecorderFallback,
    startSessionTimers,
    stopRecording,
    updatePermissionState,
  ]);

  const clearLiveTranscript = useCallback(() => {
    resetTranscriptBuffers();
    setLiveTranscript('');
    setElapsedMs(0);
  }, [resetTranscriptBuffers]);

  const maxDurationSeconds = Math.max(1, Math.round(maxDurationMs / 1000));
  const elapsedSeconds = Math.min(maxDurationSeconds, Math.floor(elapsedMs / 1000));
  const remainingSeconds = Math.max(0, maxDurationSeconds - elapsedSeconds);
  const elapsedProgress = Math.min(100, Math.round((elapsedMs / Math.max(1, maxDurationMs)) * 100));

  return {
    isRecording,
    isTranscribing,
    liveTranscript,
    elapsedSeconds,
    remainingSeconds,
    maxDurationSeconds,
    elapsedProgress,
    isSystemSpeaking,
    isEchoCooldown,
    isMicLocked,
    permissionState,
    micError,
    micSupported: micMode !== 'unsupported',
    startRecording,
    stopRecording,
    requestMicPermission,
    clearLiveTranscript,
  };
}
