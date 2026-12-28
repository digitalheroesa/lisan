import { useCallback, useEffect, useState } from 'react';

export const REQUIRED_PRONUNCIATION_ACCURACY = 95;
export const MAX_FAILED_ATTEMPTS = 7;
export const FALLBACK_UNLOCK_MESSAGE_AR =
  'لقد أتممت 7 محاولات، يمكنك الآن الانتقال للتالي ومراجعتها لاحقاً';

const STORAGE_KEY = 'academydigital_pronunciation_gate_v1';

export interface PronunciationGateRecord {
  failedAttempts: number;
  bestScore: number;
  passed: boolean;
}

const DEFAULT_RECORD: PronunciationGateRecord = {
  failedAttempts: 0,
  bestScore: 0,
  passed: false,
};

type GateStore = Record<string, PronunciationGateRecord>;

export function isGateUnlocked(record: PronunciationGateRecord): boolean {
  return (
    record.passed ||
    record.bestScore >= REQUIRED_PRONUNCIATION_ACCURACY ||
    record.failedAttempts >= MAX_FAILED_ATTEMPTS
  );
}

function readGateStore(): GateStore {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as GateStore) : {};
  } catch {
    return {};
  }
}

function writeGateStore(store: GateStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

function getRecord(store: GateStore, itemKey: string): PronunciationGateRecord {
  const existing = store[itemKey];
  if (!existing) return DEFAULT_RECORD;
  return {
    failedAttempts: Number.isFinite(existing.failedAttempts) ? existing.failedAttempts : 0,
    bestScore: Number.isFinite(existing.bestScore) ? existing.bestScore : 0,
    passed: Boolean(existing.passed),
  };
}

export interface PronunciationGateState {
  attempts: number;
  remainingAttempts: number;
  bestScore: number;
  isPassed: boolean;
  isFallbackUnlocked: boolean;
  canProceed: boolean;
  requiredAccuracy: number;
  maxAttempts: number;
  fallbackMessage: string;
  recordAttempt: (score: number) => {
    score: number;
    passed: boolean;
    fallbackUnlocked: boolean;
    canProceed: boolean;
    failedAttempts: number;
  };
  resetItem: () => void;
}

/**
 * Centralized hook enforcing the pronunciation navigation rule across all lessons & exercises:
 * - Next button stays locked (disabled) by default.
 * - Unlocks immediately when pronunciation accuracy >= 95%.
 * - Safety net: unlocks automatically after 7 consecutive failed attempts (persisted in localStorage).
 */
export function usePronunciationGate(itemKey: string): PronunciationGateState {
  const [record, setRecord] = useState<PronunciationGateRecord>(() => {
    if (!itemKey) return DEFAULT_RECORD;
    return getRecord(readGateStore(), itemKey);
  });

  useEffect(() => {
    if (!itemKey) {
      setRecord(DEFAULT_RECORD);
      return;
    }
    setRecord(getRecord(readGateStore(), itemKey));
  }, [itemKey]);

  const recordAttempt = useCallback(
    (rawScore: number) => {
      const normalized = Math.max(0, Math.min(100, Math.round(rawScore)));
      if (!itemKey) {
        const passed = normalized >= REQUIRED_PRONUNCIATION_ACCURACY;
        return {
          score: normalized,
          passed,
          fallbackUnlocked: false,
          canProceed: passed,
          failedAttempts: passed ? 0 : 1,
        };
      }

      const store = readGateStore();
      const prev = getRecord(store, itemKey);
      const passedNow = normalized >= REQUIRED_PRONUNCIATION_ACCURACY;

      const next: PronunciationGateRecord = passedNow
        ? {
            failedAttempts: prev.failedAttempts,
            bestScore: Math.max(prev.bestScore, normalized),
            passed: true,
          }
        : {
            failedAttempts: prev.passed ? prev.failedAttempts : prev.failedAttempts + 1,
            bestScore: Math.max(prev.bestScore, normalized),
            passed: prev.passed,
          };

      store[itemKey] = next;
      writeGateStore(store);
      setRecord(next);

      const fallbackUnlocked = !next.passed && next.failedAttempts >= MAX_FAILED_ATTEMPTS;
      return {
        score: normalized,
        passed: next.passed,
        fallbackUnlocked,
        canProceed: isGateUnlocked(next),
        failedAttempts: next.failedAttempts,
      };
    },
    [itemKey]
  );

  const resetItem = useCallback(() => {
    if (!itemKey) return;
    const store = readGateStore();
    if (store[itemKey]) {
      delete store[itemKey];
      writeGateStore(store);
    }
    setRecord(DEFAULT_RECORD);
  }, [itemKey]);

  const isPassed = record.passed || record.bestScore >= REQUIRED_PRONUNCIATION_ACCURACY;
  const isFallbackUnlocked = !isPassed && record.failedAttempts >= MAX_FAILED_ATTEMPTS;
  const canProceed = isPassed || isFallbackUnlocked;
  const remainingAttempts = Math.max(0, MAX_FAILED_ATTEMPTS - record.failedAttempts);

  return {
    attempts: record.failedAttempts,
    remainingAttempts,
    bestScore: record.bestScore,
    isPassed,
    isFallbackUnlocked,
    canProceed,
    requiredAccuracy: REQUIRED_PRONUNCIATION_ACCURACY,
    maxAttempts: MAX_FAILED_ATTEMPTS,
    fallbackMessage: FALLBACK_UNLOCK_MESSAGE_AR,
    recordAttempt,
    resetItem,
  };
}
