import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { EducationLevelCategory } from '../types';
import { PronunciationResult } from '../utils/pronunciation';
import {
  FennecActiveDisplay,
  FennecAgeMode,
  FennecHelpDetails,
  FennecInteractionState,
  FennecMotion,
  FennecSettingsState,
  FennecVoicePersona,
} from '../data/fennec/phraseTypes';
import { usePhraseRotation } from './usePhraseRotation';
import { fennecAudioGuard } from '../services/fennecAudioGuard';

const FENNEC_SETTINGS_STORAGE_KEY = 'lisan_fennec_settings_v1';

const VALID_VOICE_PERSONAS: ReadonlyArray<FennecVoicePersona> = [
  'jamal_maghrebi',
  'salma_warm',
  'mouna_maghrebi',
  'hamed_pro',
];

function normalizeVoicePersona(raw: unknown): FennecVoicePersona {
  if (raw === 'lively') return 'jamal_maghrebi';
  if (raw === 'calm') return 'mouna_maghrebi';
  if (typeof raw === 'string' && VALID_VOICE_PERSONAS.includes(raw as FennecVoicePersona)) {
    return raw as FennecVoicePersona;
  }
  return DEFAULT_FENNEC_SETTINGS.voicePersona;
}

export const DEFAULT_FENNEC_SETTINGS: FennecSettingsState = {
  visible: true,
  soundEnabled: true,
  volume: 0.85,
  humorEnabled: true,
  ageMode: 'auto',
  voicePersona: 'jamal_maghrebi',
};

export interface FennecActionCallbacks {
  onListenNormal?: () => void;
  onListenSlow?: () => void;
}

export function resolveEffectiveAgeMode(
  ageSetting: FennecSettingsState['ageMode'],
  profileLevel?: EducationLevelCategory | null
): FennecAgeMode {
  if (ageSetting !== 'auto') return ageSetting;
  if (profileLevel === 'university') return 'university';
  if (profileLevel === 'middle' || profileLevel === 'secondary') return 'teens';
  return 'kids';
}

/**
 * Conservative, honest syllable/word segmentation for 3rd-attempt visual aid.
 * Splits multi-word phrases into words, or long single English words into readable vowel-anchored chunks.
 */
export function segmentTargetForDisplay(targetText: string): string[] {
  const cleaned = targetText.trim();
  if (!cleaned) return [];
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (words.length > 1) {
    return words;
  }
  const single = words[0];
  if (single.length <= 4) return [single];
  const chunks = single.match(/[^aeiouyAEIOUY]*[aeiouyAEIOUY]+(?:[^aeiouyAEIOUY](?![aeiouyAEIOUY]))?/g);
  if (!chunks || chunks.length <= 1) return [single];
  return chunks;
}

/**
 * Builds progressive educational assistance strictly from verified SpeechRecognition diff data.
 */
export function buildProgressiveHelp(
  attemptNumber: number,
  targetText: string,
  result: PronunciationResult
): FennecHelpDetails {
  if (attemptNumber <= 1) {
    return {
      attemptNumber: 1,
      hintText: 'استمع للنطق الصحيح مرة أخرى وركّز في البداية والنهاية.',
      action: { label: 'إعادة الاستماع', type: 'listen' },
    };
  }

  if (attemptNumber === 2) {
    const troubledWords = (result.diffPairs || [])
      .filter((p) => (p.status === 'substituted' || p.status === 'missing') && p.expectedWord)
      .map((p) => p.expectedWord!)
      .slice(0, 2);

    const hintText =
      troubledWords.length > 0
        ? `ركّز على نطق: «${troubledWords.join(' ، ')}» مع الاستماع البطيء.`
        : 'استمع للنطق البطيء لتلاحظ طريقة نطق المقاطع بوضوح.';

    return {
      attemptNumber: 2,
      hintText,
      action: { label: 'نطق ببطء', type: 'slow' },
    };
  }

  return {
    attemptNumber,
    hintText: 'تأمّل التقسيم أدناه، استمع للنموذج، ثم أعد المحاولة بهدوء.',
    segmentedWords: segmentTargetForDisplay(targetText),
    action: { label: 'استماع نموذجي', type: 'model' },
  };
}

/**
 * Pure state-transition resolver for the 5 core pronunciation outcomes.
 */
export function resolveOutcomeTransition(
  priorErrors: number,
  isPassed: boolean
): {
  interactionState: FennecInteractionState;
  motion: FennecMotion;
  nextErrors: number;
  autoHideMs?: number;
} {
  if (isPassed) {
    if (priorErrors === 0) {
      return {
        interactionState: 'first_try_success',
        motion: 'success',
        nextErrors: 0,
        autoHideMs: 2800,
      };
    }
    return {
      interactionState: 'retry_success',
      motion: 'retry_success',
      nextErrors: 0,
      autoHideMs: 4000,
    };
  }

  const nextErrors = priorErrors + 1;
  if (nextErrors === 1) {
    return {
      interactionState: 'first_error',
      motion: 'error',
      nextErrors,
    };
  }
  if (nextErrors === 2) {
    return {
      interactionState: 'second_error',
      motion: 'hint',
      nextErrors,
    };
  }
  return {
    interactionState: 'third_error',
    motion: 'funny',
    nextErrors,
  };
}

interface FennecContextValue {
  settings: FennecSettingsState;
  effectiveAgeMode: FennecAgeMode;
  display: FennecActiveDisplay;
  actionCallbacks: FennecActionCallbacks;
  isPracticeScreenActive: boolean;
  registerPracticeHost: () => () => void;
  updateSettings: (patch: Partial<FennecSettingsState>) => void;
  notifyListeningStart: () => void;
  notifyListeningStop: () => void;
  notifyEvaluation: (params: {
    targetKey: string;
    targetText: string;
    result: PronunciationResult;
    callbacks?: FennecActionCallbacks;
  }) => void;
  resetTargetState: (targetKey?: string) => void;
  dismissBubble: () => void;
  previewVoice: () => void;
  replayCurrentPhrase: () => void;
}

const IDLE_DISPLAY: FennecActiveDisplay = {
  interactionState: 'idle',
  motion: 'idle',
  phrase: '',
};

const FennecContext = createContext<FennecContextValue | null>(null);

export const FennecProvider: React.FC<{
  profileEducationLevel?: EducationLevelCategory | null;
  children: React.ReactNode;
}> = ({ profileEducationLevel, children }) => {
  const [settings, setSettings] = useState<FennecSettingsState>(() => {
    try {
      const saved = localStorage.getItem(FENNEC_SETTINGS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_FENNEC_SETTINGS,
          ...parsed,
          voicePersona: normalizeVoicePersona(parsed.voicePersona),
          volume:
            typeof parsed.volume === 'number'
              ? Math.max(0, Math.min(1, parsed.volume))
              : DEFAULT_FENNEC_SETTINGS.volume,
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_FENNEC_SETTINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(FENNEC_SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage errors
    }
  }, [settings]);

  const effectiveAgeMode = useMemo(
    () => resolveEffectiveAgeMode(settings.ageMode, profileEducationLevel),
    [settings.ageMode, profileEducationLevel]
  );

  const { pickPhrase } = usePhraseRotation(4);
  const [display, setDisplay] = useState<FennecActiveDisplay>(IDLE_DISPLAY);
  const [actionCallbacks, setActionCallbacks] = useState<FennecActionCallbacks>({});
  const [activeHostCount, setActiveHostCount] = useState(0);

  // Track error count per target key in the active session
  const errorCountsRef = useRef<Map<string, number>>(new Map());
  const autoHideTimerRef = useRef<number | null>(null);

  const registerPracticeHost = useCallback(() => {
    setActiveHostCount((c) => c + 1);
    return () => {
      setActiveHostCount((c) => Math.max(0, c - 1));
    };
  }, []);

  const clearAutoHideTimer = useCallback(() => {
    if (autoHideTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(autoHideTimerRef.current);
      autoHideTimerRef.current = null;
    }
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<FennecSettingsState>) => {
      setSettings((prev) => ({ ...prev, ...patch }));
    },
    []
  );

  useEffect(() => {
    if (!settings.soundEnabled || !settings.visible || settings.volume <= 0) {
      fennecAudioGuard.stopFennecAudio();
    }
  }, [settings.soundEnabled, settings.visible, settings.volume]);

  const dismissBubble = useCallback(() => {
    clearAutoHideTimer();
    setDisplay(IDLE_DISPLAY);
  }, [clearAutoHideTimer]);

  const previewVoice = useCallback(() => {
    fennecAudioGuard.previewAlgerianVoice(
      settings.voicePersona,
      effectiveAgeMode,
      settings.volume
    );
  }, [settings.voicePersona, effectiveAgeMode, settings.volume]);

  const replayCurrentPhrase = useCallback(() => {
    if (!display.phrase) return;
    const mood =
      display.interactionState === 'idle' || display.interactionState === 'listening'
        ? 'calm'
        : display.interactionState;
    fennecAudioGuard.speakFennecArabic(display.phrase, {
      soundEnabled: settings.soundEnabled,
      volume: Math.max(0.2, settings.volume),
      voicePersona: settings.voicePersona,
      mood,
      ageMode: effectiveAgeMode,
      allowInterruptSelf: true,
    });
  }, [
    display.phrase,
    display.interactionState,
    settings.soundEnabled,
    settings.volume,
    settings.voicePersona,
    effectiveAgeMode,
  ]);

  const activeTargetKeyRef = useRef<string | null>(null);

  const resetTargetState = useCallback(
    (targetKey?: string) => {
      if (targetKey) {
        errorCountsRef.current.delete(targetKey);
        if (activeTargetKeyRef.current !== targetKey) {
          return;
        }
      } else {
        errorCountsRef.current.clear();
      }
      activeTargetKeyRef.current = null;
      clearAutoHideTimer();
      fennecAudioGuard.stopFennecAudio();
      setActionCallbacks({});
      setDisplay(IDLE_DISPLAY);
    },
    [clearAutoHideTimer]
  );

  const notifyListeningStart = useCallback(() => {
    clearAutoHideTimer();
    fennecAudioGuard.stopFennecAudio();
    if (!settings.visible) return;
    setDisplay({
      interactionState: 'listening',
      motion: 'listening',
      phrase: '',
    });
  }, [clearAutoHideTimer, settings.visible]);

  const notifyListeningStop = useCallback(() => {
    setDisplay((prev) => (prev.interactionState === 'listening' ? IDLE_DISPLAY : prev));
  }, []);

  const notifyEvaluation = useCallback(
    ({
      targetKey,
      targetText,
      result,
      callbacks = {},
    }: {
      targetKey: string;
      targetText: string;
      result: PronunciationResult;
      callbacks?: FennecActionCallbacks;
    }) => {
      clearAutoHideTimer();

      const priorErrors = errorCountsRef.current.get(targetKey) || 0;
      const transition = resolveOutcomeTransition(priorErrors, result.isPassed);
      errorCountsRef.current.set(targetKey, transition.nextErrors);
      activeTargetKeyRef.current = targetKey;

      // Rule 8 of Section 4: if Fennec is hidden, scoring continues silently
      if (!settings.visible) {
        return;
      }

      const phrase = pickPhrase(
        transition.interactionState,
        effectiveAgeMode,
        settings.humorEnabled
      );

      const help =
        !result.isPassed
          ? buildProgressiveHelp(transition.nextErrors, targetText, result)
          : undefined;

      // In university or no-humor mode on 3rd error, keep motion composed (`hint` instead of `funny`)
      const resolvedMotion: FennecMotion =
        transition.motion === 'funny' && (!settings.humorEnabled || effectiveAgeMode === 'university')
          ? 'hint'
          : transition.motion;

      setActionCallbacks(callbacks);
      setDisplay({
        interactionState: transition.interactionState,
        motion: resolvedMotion,
        phrase,
        help,
        autoHideMs: transition.autoHideMs,
      });

      // Speak Algerian Arabic encouragement safely via studio AI voice (with browser fallback)
      if (settings.soundEnabled && settings.volume > 0 && phrase) {
        fennecAudioGuard.speakFennecArabic(phrase, {
          soundEnabled: settings.soundEnabled,
          volume: settings.volume,
          voicePersona: settings.voicePersona,
          mood: transition.interactionState,
          ageMode: effectiveAgeMode,
        });
      }

      if (transition.autoHideMs && typeof window !== 'undefined') {
        autoHideTimerRef.current = window.setTimeout(() => {
          setDisplay(IDLE_DISPLAY);
          autoHideTimerRef.current = null;
        }, transition.autoHideMs);
      }
    },
    [
      clearAutoHideTimer,
      effectiveAgeMode,
      pickPhrase,
      settings.humorEnabled,
      settings.soundEnabled,
      settings.visible,
      settings.voicePersona,
      settings.volume,
    ]
  );

  useEffect(() => {
    return () => {
      clearAutoHideTimer();
      fennecAudioGuard.stopFennecAudio();
    };
  }, [clearAutoHideTimer]);

  const value = useMemo<FennecContextValue>(
    () => ({
      settings,
      effectiveAgeMode,
      display,
      actionCallbacks,
      isPracticeScreenActive: activeHostCount > 0,
      registerPracticeHost,
      updateSettings,
      notifyListeningStart,
      notifyListeningStop,
      notifyEvaluation,
      resetTargetState,
      dismissBubble,
      previewVoice,
      replayCurrentPhrase,
    }),
    [
      settings,
      effectiveAgeMode,
      display,
      actionCallbacks,
      activeHostCount,
      registerPracticeHost,
      updateSettings,
      notifyListeningStart,
      notifyListeningStop,
      notifyEvaluation,
      resetTargetState,
      dismissBubble,
      previewVoice,
      replayCurrentPhrase,
    ]
  );

  return <FennecContext.Provider value={value}>{children}</FennecContext.Provider>;
};

export function useFennec(): FennecContextValue {
  const ctx = useContext(FennecContext);
  if (!ctx) {
    throw new Error('useFennec must be used within a FennecProvider');
  }
  return ctx;
}
