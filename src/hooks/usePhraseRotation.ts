import { useRef, useCallback } from 'react';
import { FennecAgeMode, FennecInteractionState } from '../data/fennec/phraseTypes';
import { resolvePhraseBank } from '../data/fennec/phrases';

const DEFAULT_HISTORY_LIMIT = 4;

/**
 * Pure stateful rotator ensuring random selection per state while avoiding
 * repeating any of the last 3-5 phrases used in that same state.
 */
export class PhraseRotator {
  private historyByState: Map<FennecInteractionState, string[]> = new Map();
  private historyLimit: number;

  constructor(historyLimit = DEFAULT_HISTORY_LIMIT) {
    this.historyLimit = Math.max(3, Math.min(5, historyLimit));
  }

  pickNext(
    state: FennecInteractionState,
    ageMode: FennecAgeMode,
    humorEnabled: boolean,
    rng: () => number = Math.random
  ): string {
    const bank = resolvePhraseBank(state, ageMode, humorEnabled);
    if (bank.length === 0) return '';
    if (bank.length === 1) return bank[0];

    const recent = this.historyByState.get(state) || [];
    const effectiveWindow = Math.min(this.historyLimit, bank.length - 1);
    const blocked = new Set(recent.slice(-effectiveWindow));

    const candidates = bank.filter((phrase) => !blocked.has(phrase));
    const pool = candidates.length > 0 ? candidates : bank.filter((p) => p !== recent[recent.length - 1]);
    const finalPool = pool.length > 0 ? pool : bank;

    const chosenIdx = Math.floor(rng() * finalPool.length);
    const chosen = finalPool[chosenIdx] ?? bank[0];

    const nextHistory = [...recent, chosen].slice(-this.historyLimit);
    this.historyByState.set(state, nextHistory);
    return chosen;
  }

  getRecentHistory(state: FennecInteractionState): string[] {
    return [...(this.historyByState.get(state) || [])];
  }

  clear() {
    this.historyByState.clear();
  }
}

export function usePhraseRotation(historyLimit = DEFAULT_HISTORY_LIMIT) {
  const rotatorRef = useRef<PhraseRotator | null>(null);
  if (!rotatorRef.current) {
    rotatorRef.current = new PhraseRotator(historyLimit);
  }

  const pickPhrase = useCallback(
    (state: FennecInteractionState, ageMode: FennecAgeMode, humorEnabled: boolean) => {
      return rotatorRef.current!.pickNext(state, ageMode, humorEnabled);
    },
    []
  );

  const resetHistory = useCallback(() => {
    rotatorRef.current?.clear();
  }, []);

  return { pickPhrase, resetHistory };
}
