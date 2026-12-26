import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const distPath = path.resolve(__dirname, 'dist');
const isRunningUnderTsx = process.execArgv.some((arg) => arg.includes('tsx'));
const isProduction =
  process.env.NODE_ENV === 'production' ||
  (!isRunningUnderTsx &&
    process.env.NODE_ENV !== 'development' &&
    fs.existsSync(path.join(distPath, 'index.html')));

// Shared module-scope Gemini clients (server-side only, safely guarded if key is empty on startup)
const apiKey = process.env.GEMINI_API_KEY || '';

const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Dedicated v1beta client required for speechMetadata and speechConfig
const ttsAi = apiKey
  ? new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

type AccentVoiceId = 'uk_male' | 'uk_female' | 'us_male' | 'us_female';

interface VoiceSpec {
  voiceName: string;
  accentLabel: string;
  lang: 'en-GB' | 'en-US';
  style: string;
}

const VOICE_SPECS: Record<AccentVoiceId, VoiceSpec> = {
  uk_male: {
    voiceName: 'Charon',
    accentLabel: 'British Male (RP)',
    lang: 'en-GB',
    style:
      'Articulate British English (Received Pronunciation, UK) male orator, warm resonant baritone, crisp British consonants and non-rhotic vowels, clear rhetorical delivery',
  },
  uk_female: {
    voiceName: 'Zephyr',
    accentLabel: 'British Female (RP)',
    lang: 'en-GB',
    style:
      'Articulate British English (Received Pronunciation, UK) female speaker, refined clear British diction, expressive persuasive tone',
  },
  us_male: {
    voiceName: 'Puck',
    accentLabel: 'American Male (General American)',
    lang: 'en-US',
    style:
      'Clear General American English (US) male speaker, confident engaging voice, crisp American pronunciation and rhotic r-sounds',
  },
  us_female: {
    voiceName: 'Kore',
    accentLabel: 'American Female (General American)',
    lang: 'en-US',
    style:
      'Clear General American English (US) female speaker, natural expressive American diction, warm persuasive cadence',
  },
};

function hasArabicChars(input: string): boolean {
  return /[\u0600-\u06FF]/.test(input);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, aiConfigured: Boolean(process.env.GEMINI_API_KEY) });
  });

  // Persistent automatic student records store (JSON file updated continuously)
  const studentsDataDir = path.resolve(__dirname, 'data');
  const studentsFilePath = path.join(studentsDataDir, 'students_records.json');

  interface StoredStudentRecord {
    id: string;
    name: string;
    secretCode: string;
    educationLevel: string;
    lastLoginAt?: string;
    [key: string]: unknown;
  }

  function isValidStudentRecord(value: unknown): value is StoredStudentRecord {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const obj = value as Record<string, unknown>;
    return (
      typeof obj.id === 'string' &&
      obj.id.trim().length > 0 &&
      obj.id.length <= 120 &&
      typeof obj.name === 'string' &&
      obj.name.trim().length > 0 &&
      obj.name.length <= 160 &&
      typeof obj.secretCode === 'string' &&
      obj.secretCode.length <= 32 &&
      typeof obj.educationLevel === 'string' &&
      obj.educationLevel.length <= 40
    );
  }

  function readStudentsStore(): { profiles: StoredStudentRecord[]; updatedAt: string | null } {
    try {
      if (!fs.existsSync(studentsFilePath)) {
        return { profiles: [], updatedAt: null };
      }
      const raw = fs.readFileSync(studentsFilePath, 'utf8');
      const parsed = JSON.parse(raw);
      const profiles = Array.isArray(parsed?.profiles)
        ? parsed.profiles.filter(isValidStudentRecord)
        : [];
      return {
        profiles,
        updatedAt: typeof parsed?.updatedAt === 'string' ? parsed.updatedAt : null
      };
    } catch {
      return { profiles: [], updatedAt: null };
    }
  }

  function writeStudentsStore(profiles: StoredStudentRecord[]): string {
    const updatedAt = new Date().toISOString();
    fs.mkdirSync(studentsDataDir, { recursive: true });
    const tmpPath = `${studentsFilePath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify({ updatedAt, profiles }, null, 2), 'utf8');
    fs.renameSync(tmpPath, studentsFilePath);
    return updatedAt;
  }

  app.get('/api/students', (_req: Request, res: Response) => {
    const store = readStudentsStore();
    res.json(store);
  });

  app.post('/api/students/sync', (req: Request, res: Response) => {
    try {
      const incomingRaw: unknown[] = Array.isArray(req.body?.profiles)
        ? req.body.profiles
        : req.body?.profile
        ? [req.body.profile]
        : [];

      if (incomingRaw.length === 0) {
        res.status(400).json({ error: 'لا توجد بيانات طلاب صالحة للمزامنة.' });
        return;
      }

      const validIncoming = incomingRaw.filter(isValidStudentRecord).slice(0, 500);
      if (validIncoming.length === 0) {
        res.status(400).json({ error: 'بنية بيانات الطالب غير صالحة.' });
        return;
      }

      const current = readStudentsStore();
      const map = new Map<string, StoredStudentRecord>();
      for (const existing of current.profiles) {
        map.set(existing.id, existing);
      }

      for (const item of validIncoming) {
        const prev = map.get(item.id);
        if (!prev) {
          map.set(item.id, item);
        } else {
          const prevTime = prev.lastLoginAt ? Date.parse(prev.lastLoginAt) : 0;
          const nextTime = item.lastLoginAt ? Date.parse(item.lastLoginAt) : 0;
          if (!Number.isFinite(prevTime) || (Number.isFinite(nextTime) && nextTime >= prevTime)) {
            map.set(item.id, item);
          }
        }
      }

      const merged = Array.from(map.values());
      const updatedAt = writeStudentsStore(merged);
      res.json({ ok: true, count: merged.length, updatedAt });
    } catch {
      res.status(500).json({ error: 'تعذر حفظ بيانات الطلاب تلقائياً.' });
    }
  });

  // Translate / polish Arabic or English composed text + generate Arabic phonetics & IPA
  app.post('/api/rhetoric/compose', async (req: Request, res: Response) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const customArabic = typeof req.body?.arabicHint === 'string' ? req.body.arabicHint.trim() : '';

    if (!rawText) {
      res.status(400).json({ error: 'النص المطلوب فارغ.' });
      return;
    }

    if (!ai) {
      res.status(503).json({ error: 'مفتاح الذكاء الاصطناعي غير مضبوط على الخادم حالياً.' });
      return;
    }

    const inputIsArabic = hasArabicChars(rawText);

    try {
      const prompt = inputIsArabic
        ? `The student entered Arabic text for the English Rhetoric & Oratory Studio:
"${rawText}"

Translate it accurately into natural, eloquent English suitable for speech practice and persuasion. Preserve single words or short phrases if the input is a single word or phrase. Provide:
- en: the natural English translation
- ar: the original Arabic text (cleaned if needed)
- nhqra: intuitive Arabic phonetic transliteration of the English pronunciation (e.g. آي سْپِيكْ إِنْغْلِيشْ)
- ipa: accurate IPA transcription between slashes
- rhetoricalTip: a brief 1-sentence Arabic tip on tone, stress, or emphasis when speaking this aloud
- detectedLanguage: "ar"`
        : `The student entered or assembled English text (letter, word, or sentence) for the English Rhetoric & Oratory Studio:
"${rawText}"
${customArabic ? `Optional Arabic meaning provided by student: "${customArabic}"` : ''}

Do NOT rewrite the student's core meaning or alter single letters/words they want to practice; only normalize spacing if needed. Provide:
- en: the English text ready to practice
- ar: accurate Arabic translation/meaning (use the student's hint if accurate)
- nhqra: intuitive Arabic phonetic transliteration of the English pronunciation
- ipa: accurate IPA transcription between slashes
- rhetoricalTip: a brief 1-sentence Arabic tip on pronouncing the key sounds, stress, or intonation
- detectedLanguage: "en"`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are a bilingual Arabic-English phonetics and rhetoric coach for Algerian university and school students. Output concise, accurate JSON.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              en: { type: Type.STRING, description: 'English target text to pronounce' },
              ar: { type: Type.STRING, description: 'Arabic meaning or original Arabic text' },
              nhqra: { type: Type.STRING, description: 'Arabic phonetic transliteration' },
              ipa: { type: Type.STRING, description: 'IPA transcription' },
              rhetoricalTip: { type: Type.STRING, description: 'Concise Arabic delivery tip' },
              detectedLanguage: { type: Type.STRING, description: 'ar or en' },
            },
            required: ['en', 'ar', 'nhqra', 'ipa', 'rhetoricalTip', 'detectedLanguage'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'فشل في معالجة النص بالذكاء الاصطناعي.';
      res.status(500).json({ error: message });
    }
  });

  // Generate AI TTS WAV audio in 4 distinct voices (UK/US x Male/Female)
  app.post('/api/speech/tts', async (req: Request, res: Response) => {
    const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const requestedVoice = req.body?.voiceId as AccentVoiceId | undefined;
    const speed = typeof req.body?.speed === 'number' ? req.body.speed : 1.0;

    if (!text) {
      res.status(400).json({ error: 'النص المطلوب للنطق فارغ.' });
      return;
    }

    if (!ttsAi) {
      res.status(503).json({ error: 'مفتاح الذكاء الاصطناعي غير مضبوط على الخادم.' });
      return;
    }

    const voiceId: AccentVoiceId =
      requestedVoice && VOICE_SPECS[requestedVoice] ? requestedVoice : 'uk_female';
    const spec = VOICE_SPECS[voiceId];

    const paceStyle =
      speed <= 0.65
        ? 'Speak very slowly and deliberately, separating each word and syllable clearly for a learner.'
        : speed < 0.9
        ? 'Speak at a calm, unhurried teaching pace with clear articulation.'
        : speed > 1.15
        ? 'Speak with brisk, fluent rhetorical energy.'
        : 'Speak at a natural, clear instructional pace.';

    const isSingleLetter = /^[A-Za-z]$/.test(text);
    const spokenText = isSingleLetter
      ? `The letter ${text.toUpperCase()}.`
      : text;

    try {
      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: spokenText,
                speechMetadata: {
                  style: `${spec.style}. ${paceStyle}`,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: spec.voiceName,
              },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({ error: 'لم يتم إرجاع بيانات صوتية من نموذج النطق.' });
        return;
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        voiceId,
        accentLabel: spec.accentLabel,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'تعذر توليد الصوت بالذكاء الاصطناعي.';
      res.status(500).json({ error: message });
    }
  });

  // In-memory cache for Fennec free natural voice clips
  const fennecTtsCache = new Map<string, { audioBase64: string; mimeType: string; voiceName: string }>();

  const FENNEC_FREE_VOICE_MAP: Record<string, string> = {
    jamal_maghrebi: 'ar-MA-JamalNeural',
    salma_warm: 'ar-EG-SalmaNeural',
    mouna_maghrebi: 'ar-MA-MounaNeural',
    hamed_pro: 'ar-SA-HamedNeural',
    // Legacy mappings
    lively: 'ar-MA-JamalNeural',
    calm: 'ar-MA-MounaNeural',
  };

  /**
   * Adds subtle phonetic Tashkeel and smooth breath pauses for Algerian/Arabic words
   * so neural TTS speaks naturally without stumbling over unvocalized Darja.
   */
  function polishArabicForNaturalSpeech(rawText: string): string {
    const replacements: [RegExp, string][] = [
      [/برافو/g, 'بْرافُو'],
      [/جبتها/g, 'جِبْتْها'],
      [/راك\b/g, 'رَاكْ'],
      [/راه\b/g, 'رَاهْ'],
      [/رانا/g, 'رَانَا'],
      [/صحّيت/g, 'صَحِّيتْ'],
      [/صحيت/g, 'صَحِّيتْ'],
      [/فور\b/g, 'فُورْ'],
      [/شاطر/g, 'شَاطِرْ'],
      [/هايلة/g, 'هَايْلَة'],
      [/مليح/g, 'مْلِيحْ'],
      [/صعيبة/g, 'صْعِيبَة'],
      [/بشوية/g, 'بْشْوِيَّة'],
      [/شوية/g, 'شْوِيَّة'],
      [/ماشي مشكل/g, 'مَاشِي مُشْكِلْ'],
      [/ماشي/g, 'مَاشِي'],
      [/بصح/g, 'بَصَّحْ'],
      [/كاين/g, 'كَايِنْ'],
      [/واش/g, 'وَاشْ'],
      [/برك\b/g, 'بَرْكْ'],
      [/هذي/g, 'هَذِي'],
      [/مازال/g, 'مَازَالْ'],
      [/مع بعض/g, 'مَعْ بَعْضْ'],
      [/نغلبو/g, 'نَغْلْبُو'],
      [/نربحوها/g, 'نَرْبْحُوهَا'],
      [/نعاودوها/g, 'نْعَاوْدُوهَا'],
      [/نعاودو/g, 'نْعَاوْدُو'],
      [/عاود اسمعها/g, 'عَاوِدْ اسْمَعْها'],
      [/عاود/g, 'عَاوِدْ'],
      [/صاحبي/g, 'صَاحْبِي'],
      [/يا خويا/g, 'يَا خُويَا'],
      [/الفنك/g, 'الفَنَكْ'],
      [/أهلاً بك يا بطل/g, 'أَهْلاً بِكَ يَا بَطَلْ'],
      [/نجيبوها/g, 'نْجِيبُوهَا'],
      [/تقلّش/g, 'تْتْقَلَّشْ'],
      [/صامدة/g, 'صَامْدَة'],
      [/الغلطة/g, 'الغَلْطَة'],
      [/يعطيك الصحة/g, 'يَعْطِيكْ الصَّحَّة'],
      [/ضربة معلم/g, 'ضَرْبَة مْعَلِّمْ'],
      [/قريب تجيبها/g, 'قْرِيبْ تْجِيبْهَا'],
      [/قلتلك/g, 'قُلْتْلَكْ'],
    ];

    let text = rawText.trim();
    for (const [pattern, replacement] of replacements) {
      text = text.replace(pattern, replacement);
    }
    // Smooth mid-sentence exclamation cuts into natural Arabic comma pauses
    text = text.replace(/!\s+(?=[^\s])/g, '، ');
    return text;
  }

  async function synthesizeFreeNaturalVoice(
    text: string,
    personaKey: string
  ): Promise<{ audioBase64: string; mimeType: string; voiceName: string }> {
    const voiceName = FENNEC_FREE_VOICE_MAP[personaKey] || 'ar-MA-JamalNeural';
    const polishedText = polishArabicForNaturalSpeech(text);

    const tts = new MsEdgeTTS();
    try {
      await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      // Use native untouched voice prosody (no SSML pitch shifting) for maximum human warmth
      const { audioStream } = tts.toStream(polishedText);
      const chunks: Buffer[] = [];
      await Promise.race([
        new Promise<void>((resolve, reject) => {
          audioStream.on('data', (chunk: Buffer) => chunks.push(chunk));
          audioStream.on('end', () => resolve());
          audioStream.on('error', (err: unknown) => reject(err));
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Edge TTS timeout')), 8000)
        ),
      ]);
      const audioBuffer = Buffer.concat(chunks);
      if (audioBuffer.length < 200) {
        throw new Error('Empty Edge TTS audio buffer');
      }
      return {
        audioBase64: audioBuffer.toString('base64'),
        mimeType: 'audio/mpeg',
        voiceName,
      };
    } finally {
      try {
        tts.close();
      } catch {
        // ignore close errors
      }
    }
  }

  // Generate 100% free natural Arabic/Maghrebi neural voice audio for Fennec companion
  app.post('/api/speech/fennec-tts', async (req: Request, res: Response) => {
    const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const persona = typeof req.body?.voicePersona === 'string' ? req.body.voicePersona : 'jamal_maghrebi';
    const mood = typeof req.body?.mood === 'string' ? req.body.mood : 'calm';
    const ageMode: 'kids' | 'teens' | 'university' =
      req.body?.ageMode === 'kids' || req.body?.ageMode === 'university'
        ? req.body.ageMode
        : 'teens';

    if (!text) {
      res.status(400).json({ error: 'النص المطلوب فارغ.' });
      return;
    }

    const resolvedVoice = FENNEC_FREE_VOICE_MAP[persona] || 'ar-MA-JamalNeural';
    const cacheKey = `${resolvedVoice}::${text}`;
    const cached = fennecTtsCache.get(cacheKey);
    if (cached) {
      res.json({
        audioBase64: cached.audioBase64,
        mimeType: cached.mimeType,
        voiceName: cached.voiceName,
        cached: true,
      });
      return;
    }

    const storeAndSend = (result: { audioBase64: string; mimeType: string; voiceName: string }) => {
      if (fennecTtsCache.size >= 300) {
        const oldestKey = fennecTtsCache.keys().next().value;
        if (oldestKey) fennecTtsCache.delete(oldestKey);
      }
      fennecTtsCache.set(cacheKey, result);
      res.json({ ...result, cached: false });
    };

    // Tier 1: 100% Free Natural Neural Voices (Jamal Maghrebi / Salma / Mouna / Hamed)
    try {
      const edgeResult = await synthesizeFreeNaturalVoice(text, persona);
      storeAndSend(edgeResult);
      return;
    } catch {
      // Fall through cleanly to Tier 2 / Tier 3
    }

    // Tier 2: Direct Free Arabic MP3 fallback stream
    try {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ar&client=tw-ob&q=${encodeURIComponent(polishArabicForNaturalSpeech(text))}`;
      const ttsResp = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0',
        },
      });
      if (ttsResp.ok) {
        const arrBuf = await ttsResp.arrayBuffer();
        if (arrBuf.byteLength > 200) {
          storeAndSend({
            audioBase64: Buffer.from(arrBuf).toString('base64'),
            mimeType: 'audio/mpeg',
            voiceName: 'ar-google-free-fallback',
          });
          return;
        }
      }
    } catch {
      // ignore
    }

    // Tier 3: Optional Gemini TTS only if API key exists on server
    if (ttsAi) {
      try {
        const response = await ttsAi.models.generateContent({
          model: 'gemini-3.8-flash-lite-tts',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text,
                  speechMetadata: {
                    style: `Warm natural Maghrebi Arabic voice (${ageMode}, ${mood})`,
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Puck' },
              },
            },
          },
        });

        const base64Audio =
          response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          storeAndSend({
            audioBase64: base64Audio,
            mimeType: 'audio/wav',
            voiceName: 'gemini-Puck',
          });
          return;
        }
      } catch {
        // ignore
      }
    }

    res.status(502).json({ error: 'تعذر توليد الصوت في الوقت الحالي.' });
  });

  // Transcribe recorded student audio verbatim using gemini-3.5-transcribe
  app.post('/api/speech/transcribe', async (req: Request, res: Response) => {
    const audioBase64 = typeof req.body?.audioBase64 === 'string' ? req.body.audioBase64 : '';
    const mimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType : 'audio/webm';

    if (!audioBase64) {
      res.status(400).json({ error: 'لم يتم استلام تسجيل صوتي.' });
      return;
    }

    if (!ai) {
      res.status(503).json({ error: 'مفتاح الذكاء الاصطناعي غير مضبوط على الخادم.' });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-transcribe',
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: audioBase64,
              },
            },
            {
              text: 'Transcribe verbatim the exact English words or letters spoken by the user in this audio. Do NOT auto-correct mispronunciations, grammar, or missing words. If only silence or background noise is heard, return an empty string.',
            },
          ],
        },
      });

      const transcript = (response.text ?? '').trim();
      res.json({ transcript });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'فشل تفريغ الصوت.';
      res.status(500).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Lisan server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
