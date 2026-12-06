export interface CardPracticeProgress {
  cardId: string;
  listened: boolean;
  read: boolean;
  pronScores: {
    sentence?: number;
    s1?: number;
    s2?: number;
    p?: number;
  };
  m4Completed: boolean;
  m4Score?: number;
  completed: boolean;
  updatedAt: string;
}

const STORAGE_PREFIX = 'lisan_l1s1_progress_';

export function getCardProgress(profileId: string | undefined, cardId: string): CardPracticeProgress {
  const defaultProg: CardPracticeProgress = {
    cardId,
    listened: false,
    read: false,
    pronScores: {},
    m4Completed: false,
    completed: false,
    updatedAt: new Date().toISOString()
  };

  if (!profileId || typeof window === 'undefined') return defaultProg;

  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${profileId}`);
    if (!raw) return defaultProg;
    const all = JSON.parse(raw);
    return all[cardId] || defaultProg;
  } catch {
    return defaultProg;
  }
}

export function saveCardProgress(
  profileId: string | undefined,
  cardId: string,
  update: Partial<CardPracticeProgress>
): CardPracticeProgress {
  const current = getCardProgress(profileId, cardId);
  const updated: CardPracticeProgress = {
    ...current,
    ...update,
    cardId,
    updatedAt: new Date().toISOString()
  };

  // A card is "completed" when listen, read, and pronounce steps are done
  const hasListen = updated.listened;
  const hasRead = updated.read;
  const hasPron =
    updated.pronScores.sentence !== undefined ||
    updated.pronScores.s1 !== undefined ||
    updated.pronScores.p !== undefined;

  updated.completed = Boolean(hasListen && hasRead && hasPron);

  if (profileId && typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${profileId}`);
      const all = raw ? JSON.parse(raw) : {};
      all[cardId] = updated;
      localStorage.setItem(`${STORAGE_PREFIX}${profileId}`, JSON.stringify(all));
    } catch (e) {
      console.error('Failed to save card progress:', e);
    }
  }

  return updated;
}

export function getWeekSummary(profileId: string | undefined, cardIds: string[]) {
  let completedCount = 0;
  let totalPronSum = 0;
  let pronCount = 0;

  cardIds.forEach((id) => {
    const prog = getCardProgress(profileId, id);
    if (prog.completed) {
      completedCount++;
    }
    const scores = [prog.pronScores.s1, prog.pronScores.s2, prog.pronScores.p].filter(
      (s): s is number => typeof s === 'number'
    );
    if (scores.length > 0) {
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      totalPronSum += avg;
      pronCount++;
    }
  });

  const averagePronunciation = pronCount > 0 ? Math.round(totalPronSum / pronCount) : 0;

  return {
    totalCards: cardIds.length,
    completedCount,
    averagePronunciation
  };
}
