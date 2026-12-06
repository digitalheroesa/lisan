export const PRONUNCIATION_SYSTEM_TITLE_AR = 'نسبة مطابقة النطق التمريني (Speech Match)';
export const PRONUNCIATION_DISCLAIMER_AR =
  'هذه الخاصية هي محاكٍ تمريني لمساعدتك على التدرب على مخارج الحروف، وليست تقييماً لغوياً معتمداً.';

export interface CharDiffPart {
  char: string;
  status: 'correct' | 'wrong' | 'missing' | 'extra';
}

export interface WordDiffPair {
  expectedWord?: string;
  spokenWord?: string;
  status: 'correct' | 'substituted' | 'missing' | 'extra';
  charDiff?: {
    spokenChars: CharDiffPart[];
    expectedChars: CharDiffPart[];
  };
}

export interface WordStatus {
  word: string;
  status: 'correct' | 'mispronounced' | 'missing';
}

export interface LiveWordTokenState {
  expectedWord: string;
  status: 'correct' | 'wrong' | 'pending';
  spokenWord?: string;
}

export interface LiveSpeechPreview {
  liveTranscript: string;
  tokens: LiveWordTokenState[];
}

export interface PronunciationResult {
  score: number; // 0 to 100
  recognizedText: string;
  isPassed: boolean;
  status: 'excellent' | 'good' | 'retry';
  feedback: string;
  wordDetails?: WordStatus[];
  diffPairs?: WordDiffPair[];
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:'"()/\-_«»“”]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeToken(token: string): string {
  return token
    .toLowerCase()
    .replace(/[^a-z0-9']/g, '')
    .trim();
}

function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}

// Common STT homophones when a student pronounces an isolated single English letter
const LETTER_HOMOPHONES: Record<string, string[]> = {
  a: ['a', 'ay', 'eh', 'hey', 'letter a'],
  b: ['b', 'be', 'bee', 'letter b'],
  c: ['c', 'see', 'sea', 'letter c'],
  d: ['d', 'dee', 'the', 'letter d'],
  e: ['e', 'ee', 'letter e'],
  f: ['f', 'ef', 'eff', 'letter f'],
  g: ['g', 'gee', 'ji', 'letter g'],
  h: ['h', 'aitch', 'age', 'letter h'],
  i: ['i', 'eye', 'aye', 'letter i'],
  j: ['j', 'jay', 'letter j'],
  k: ['k', 'kay', 'okay', 'letter k'],
  l: ['l', 'el', 'ell', 'letter l'],
  m: ['m', 'em', 'letter m'],
  n: ['n', 'en', 'letter n'],
  o: ['o', 'oh', 'owe', 'letter o'],
  p: ['p', 'pea', 'pee', 'letter p'],
  q: ['q', 'cue', 'queue', 'kew', 'letter q'],
  r: ['r', 'are', 'our', 'letter r'],
  s: ['s', 'es', 'ess', 'letter s'],
  t: ['t', 'tea', 'tee', 'letter t'],
  u: ['u', 'you', 'ewe', 'letter u'],
  v: ['v', 'vee', 'we', 'letter v'],
  w: ['w', 'double u', 'double you', 'letter w'],
  x: ['x', 'ex', 'letter x'],
  y: ['y', 'why', 'letter y'],
  z: ['z', 'zee', 'zed', 'said', 'letter z'],
};

/**
 * Aligns two strings character-by-character so we can highlight the exact wrong
 * letters in RED and the exact expected/correct letters in GREEN.
 */
export function alignCharacters(
  spokenRaw: string,
  expectedRaw: string
): { spokenChars: CharDiffPart[]; expectedChars: CharDiffPart[] } {
  const s = spokenRaw.trim();
  const e = expectedRaw.trim();
  const sLow = s.toLowerCase();
  const eLow = e.toLowerCase();
  const m = s.length;
  const n = e.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (sLow[i - 1] === eLow[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }

  const spokenChars: CharDiffPart[] = [];
  const expectedChars: CharDiffPart[] = [];

  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && sLow[i - 1] === eLow[j - 1]) {
      spokenChars.unshift({ char: s[i - 1], status: 'correct' });
      expectedChars.unshift({ char: e[j - 1], status: 'correct' });
      i--;
      j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      spokenChars.unshift({ char: s[i - 1], status: 'wrong' });
      expectedChars.unshift({ char: e[j - 1], status: 'missing' });
      i--;
      j--;
    } else if (i > 0 && (j === 0 || dp[i][j] === dp[i - 1][j] + 1)) {
      spokenChars.unshift({ char: s[i - 1], status: 'extra' });
      i--;
    } else if (j > 0) {
      expectedChars.unshift({ char: e[j - 1], status: 'missing' });
      j--;
    }
  }

  return { spokenChars, expectedChars };
}

/**
 * Aligns spoken words against expected target words using dynamic programming
 * so substitutions, omissions, and extra words map cleanly to red/green pairs.
 */
function alignWords(spokenTokens: string[], expectedRawTokens: string[]): WordDiffPair[] {
  const sNorm = spokenTokens.map(normalizeToken).filter(Boolean);
  const eNorm = expectedRawTokens.map(normalizeToken);
  const m = sNorm.length;
  const n = eNorm.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (sNorm[i - 1] === eNorm[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        const sim =
          levenshteinDistance(sNorm[i - 1], eNorm[j - 1]) <=
          Math.max(1, Math.floor(Math.max(sNorm[i - 1].length, eNorm[j - 1].length) * 0.45));
        const subCost = sim ? 0.9 : 1.3;
        dp[i][j] = Math.min(
          dp[i - 1][j - 1] + subCost,
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1
        );
      }
    }
  }

  const pairs: WordDiffPair[] = [];
  let i = m;
  let j = n;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && sNorm[i - 1] === eNorm[j - 1]) {
      pairs.unshift({
        expectedWord: expectedRawTokens[j - 1],
        spokenWord: spokenTokens[i - 1],
        status: 'correct',
      });
      i--;
      j--;
    } else if (
      i > 0 &&
      j > 0 &&
      Math.abs(dp[i][j] - (dp[i - 1][j - 1] + (levenshteinDistance(sNorm[i - 1], eNorm[j - 1]) <= Math.max(1, Math.floor(Math.max(sNorm[i - 1].length, eNorm[j - 1].length) * 0.45)) ? 0.9 : 1.3))) < 0.001
    ) {
      const exp = expectedRawTokens[j - 1];
      const spk = spokenTokens[i - 1];
      pairs.unshift({
        expectedWord: exp,
        spokenWord: spk,
        status: 'substituted',
        charDiff: alignCharacters(normalizeToken(spk) || spk, normalizeToken(exp) || exp),
      });
      i--;
      j--;
    } else if (i > 0 && (j === 0 || dp[i][j] >= dp[i - 1][j] + 0.99)) {
      const spk = spokenTokens[i - 1];
      pairs.unshift({
        spokenWord: spk,
        status: 'extra',
      });
      i--;
    } else if (j > 0) {
      const exp = expectedRawTokens[j - 1];
      pairs.unshift({
        expectedWord: exp,
        status: 'missing',
      });
      j--;
    }
  }

  return pairs;
}

export function evaluatePronunciation(
  spoken: string,
  expected: string,
  ageCategory: 'primary' | 'middle' | 'secondary' | 'university' = 'primary'
): PronunciationResult {
  const sNorm = normalizeText(spoken);
  const eNorm = normalizeText(expected);
  const rawExpectedWords = expected.trim().split(/\s+/).filter(Boolean);
  const rawSpokenWords = spoken.trim().split(/\s+/).filter(Boolean);

  if (!sNorm) {
    return {
      score: 0,
      recognizedText: spoken,
      isPassed: false,
      status: 'retry',
      feedback: 'لم نتمكن من سماعك بوضوح، يرجى التحدث قرب الميكروفون بوضوح.',
      wordDetails: rawExpectedWords.map((w) => ({ word: w, status: 'missing' })),
      diffPairs: rawExpectedWords.map((w) => ({
        expectedWord: w,
        status: 'missing',
      })),
    };
  }

  // Handle single-letter targets accurately (e.g. "A", "B", "R")
  const singleLetterMatch = eNorm.match(/^(?:letter\s+)?([a-z])$/i);
  if (singleLetterMatch) {
    const letter = singleLetterMatch[1].toLowerCase();
    const accepted = LETTER_HOMOPHONES[letter] || [letter];
    const cleanSpokenLetter = sNorm.replace(/^the\s+letter\s+/, '').trim();

    if (accepted.includes(cleanSpokenLetter)) {
      return {
        score: 100,
        recognizedText: spoken,
        isPassed: true,
        status: 'excellent',
        feedback: `نطق سليم للحرف (${letter.toUpperCase()}) 100%! أحسنت.`,
        wordDetails: rawExpectedWords.map((w) => ({ word: w, status: 'correct' })),
        diffPairs: [
          {
            expectedWord: expected.trim(),
            spokenWord: spoken.trim(),
            status: 'correct',
          },
        ],
      };
    } else {
      return {
        score: 20,
        recognizedText: spoken,
        isPassed: false,
        status: 'retry',
        feedback: `الحرف المنطوق "${spoken.trim()}" مختلف عن الحرف الصحيح "${expected.trim()}". انظر المقارنة بالأحمر والأخضر أدناه.`,
        wordDetails: [{ word: expected.trim(), status: 'mispronounced' }],
        diffPairs: [
          {
            expectedWord: expected.trim(),
            spokenWord: spoken.trim(),
            status: 'substituted',
            charDiff: alignCharacters(spoken.trim(), expected.trim()),
          },
        ],
      };
    }
  }

  // Exact full match
  if (sNorm === eNorm) {
    return {
      score: 100,
      recognizedText: spoken,
      isPassed: true,
      status: 'excellent',
      feedback:
        ageCategory === 'primary'
          ? 'نطق ممتاز ومتقن 100%! أحسنت يا بطل!'
          : 'نطق سليم ومطابق 100%! ممتاز جداً.',
      wordDetails: rawExpectedWords.map((w) => ({ word: w, status: 'correct' })),
      diffPairs: rawExpectedWords.map((w, idx) => ({
        expectedWord: w,
        spokenWord: rawSpokenWords[idx] || w,
        status: 'correct',
      })),
    };
  }

  const diffPairs = alignWords(rawSpokenWords, rawExpectedWords);

  let matchedWordCredit = 0;
  const wordDetails: WordStatus[] = [];

  for (const pair of diffPairs) {
    if (!pair.expectedWord) continue;
    if (pair.status === 'correct') {
      matchedWordCredit += 1;
      wordDetails.push({ word: pair.expectedWord, status: 'correct' });
    } else if (pair.status === 'substituted' && pair.spokenWord) {
      const sn = normalizeToken(pair.spokenWord);
      const en = normalizeToken(pair.expectedWord);
      const dist = levenshteinDistance(sn, en);
      const ratio = 1 - dist / Math.max(sn.length, en.length, 1);
      if (ratio >= 0.65) {
        matchedWordCredit += 0.65;
        wordDetails.push({ word: pair.expectedWord, status: 'mispronounced' });
      } else {
        wordDetails.push({ word: pair.expectedWord, status: 'missing' });
      }
    } else {
      wordDetails.push({ word: pair.expectedWord, status: 'missing' });
    }
  }

  const charDist = levenshteinDistance(sNorm, eNorm);
  const maxLen = Math.max(sNorm.length, eNorm.length, 1);
  const charScore = Math.max(0, 1 - charDist / maxLen);

  const extraPenalty = diffPairs.filter((p) => p.status === 'extra').length * 0.05;
  const wordScore = Math.max(
    0,
    matchedWordCredit / Math.max(rawExpectedWords.length, 1) - extraPenalty
  );
  const totalScore = Math.max(
    0,
    Math.min(99, Math.round((wordScore * 0.6 + charScore * 0.4) * 100))
  );

  if (totalScore >= 75) {
    return {
      score: totalScore,
      recognizedText: spoken,
      isPassed: true,
      status: 'excellent',
      feedback: `نطق جيد جداً (${totalScore}%). راجع المقارنة بالأحمر والأخضر لإتقان كل حرف وكلمة.`,
      wordDetails,
      diffPairs,
    };
  } else if (totalScore >= 45) {
    return {
      score: totalScore,
      recognizedText: spoken,
      isPassed: false,
      status: 'good',
      feedback: `قريب! لديك بعض الأخطاء الظاهرة بالأحمر، قارنها بالصحيح الأخضر وأعد النطق (${totalScore}%).`,
      wordDetails,
      diffPairs,
    };
  } else {
    return {
      score: totalScore,
      recognizedText: spoken,
      isPassed: false,
      status: 'retry',
      feedback: `استمع للنموذج أولاً ثم صحّح الكلمات والحروف المعلّمة بالأحمر (${totalScore}%).`,
      wordDetails,
      diffPairs,
    };
  }
}

/**
 * Prefix-aware incremental word alignment for live real-time speech streaming.
 * Words spoken so far are marked green (correct) or red (wrong), while trailing
 * target words not yet reached remain pending so they don't flash red prematurely.
 */
export function alignLiveInterimWords(
  spokenSoFar: string,
  expected: string
): LiveSpeechPreview {
  const rawExpected = expected.trim().split(/\s+/).filter(Boolean);
  const cleanedSpoken = spokenSoFar.trim();

  if (!cleanedSpoken) {
    return {
      liveTranscript: '',
      tokens: rawExpected.map((w) => ({
        expectedWord: w,
        status: 'pending',
      })),
    };
  }

  const eNormFull = normalizeText(expected);
  const singleLetterMatch = eNormFull.match(/^(?:letter\s+)?([a-z])$/i);
  if (singleLetterMatch) {
    const letter = singleLetterMatch[1].toLowerCase();
    const accepted = LETTER_HOMOPHONES[letter] || [letter];
    const cleanSpokenLetter = normalizeText(cleanedSpoken)
      .replace(/^the\s+letter\s+/, '')
      .trim();
    const matched = accepted.includes(cleanSpokenLetter);
    return {
      liveTranscript: cleanedSpoken,
      tokens: rawExpected.map((w) => ({
        expectedWord: w,
        status: matched ? 'correct' : 'wrong',
        spokenWord: cleanedSpoken,
      })),
    };
  }

  const rawSpoken = cleanedSpoken.split(/\s+/).filter(Boolean);
  const sNorm = rawSpoken.map(normalizeToken).filter(Boolean);
  const eNorm = rawExpected.map(normalizeToken);
  const m = sNorm.length;
  const n = eNorm.length;

  if (m === 0 || n === 0) {
    return {
      liveTranscript: cleanedSpoken,
      tokens: rawExpected.map((w) => ({
        expectedWord: w,
        status: 'pending',
      })),
    };
  }

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i * 1.1;
  for (let j = 0; j <= n; j++) dp[0][j] = j * 0.95;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (sNorm[i - 1] === eNorm[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.min(
          dp[i - 1][j - 1] + 1.0,
          dp[i - 1][j] + 1.1,
          dp[i][j - 1] + 0.95
        );
      }
    }
  }

  // Pick prefix boundary bestJ in [0..n] minimizing cost up to spoken length m
  let bestJ = 0;
  let bestCost = Infinity;
  for (let j = 0; j <= n; j++) {
    if (dp[m][j] <= bestCost) {
      bestCost = dp[m][j];
      bestJ = j;
    }
  }

  const statuses: LiveWordTokenState[] = rawExpected.map((w) => ({
    expectedWord: w,
    status: 'pending',
  }));

  let i = m;
  let j = bestJ;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && sNorm[i - 1] === eNorm[j - 1]) {
      statuses[j - 1] = {
        expectedWord: rawExpected[j - 1],
        status: 'correct',
        spokenWord: rawSpoken[i - 1],
      };
      i--;
      j--;
    } else if (
      i > 0 &&
      j > 0 &&
      Math.abs(dp[i][j] - (dp[i - 1][j - 1] + 1.0)) < 0.001
    ) {
      statuses[j - 1] = {
        expectedWord: rawExpected[j - 1],
        status: 'wrong',
        spokenWord: rawSpoken[i - 1],
      };
      i--;
      j--;
    } else if (i > 0 && (j === 0 || Math.abs(dp[i][j] - (dp[i - 1][j] + 1.1)) < 0.001)) {
      i--;
    } else if (j > 0) {
      statuses[j - 1] = {
        expectedWord: rawExpected[j - 1],
        status: 'wrong',
      };
      j--;
    }
  }

  return {
    liveTranscript: cleanedSpoken,
    tokens: statuses,
  };
}

