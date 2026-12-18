import {
  AvatarColors,
  AvatarConfig,
  AvatarFaceGender,
  AvatarFaceStyle,
  AvatarOutfit,
  AvatarSlot,
  PsasDifficulty,
  PsasQuestion,
  PsasScoreKey,
  ShuffledPsasQuestion,
  StudentProgress,
  SubjectId,
  TopicId,
} from '../types/app';

export const PANCASILA_TOPICS: TopicId[] = [
  'pkn_bab1',
  'pkn_bab2',
  'pkn_bab3',
  'pkn_bab4',
];

export const FIQIH_TOPICS: TopicId[] = [
  'fq_bab1',
  'fq_bab2',
  'fq_bab3',
  'fq_bab4',
  'fq_bab5',
  'fq_bab6',
];

export const CURRICULUM_2026_TOPICS: TopicId[] = [
  'bi_bab4','bi_bab5','bi_bab6',
  'ipas_ipa_bab3','ipas_ipa_bab6','ipas_ips_bab4','ipas_ips_bab5',
  'en_bab4','en_bab5','en_bab6',
  'pai_bab6','pai_bab7','pai_bab8','pai_bab9','pai_bab10',
  'pp_bab3','pp_bab4',
];

export const ALL_TOPICS: TopicId[] = [...CURRICULUM_2026_TOPICS, ...PANCASILA_TOPICS, ...FIQIH_TOPICS];

export const SUBJECT_TOPICS: Record<SubjectId, TopicId[]> = {
  bahasa_indonesia: ['bi_bab4','bi_bab5','bi_bab6'],
  ipas: ['ipas_ipa_bab3','ipas_ipa_bab6','ipas_ips_bab4','ipas_ips_bab5'],
  bahasa_inggris: ['en_bab4','en_bab5','en_bab6'],
  pai: ['pai_bab6','pai_bab7','pai_bab8','pai_bab9','pai_bab10'],
  pancasila: ['pp_bab3','pp_bab4'],
  fiqih: FIQIH_TOPICS,
};

export const DEFAULT_AVATAR_OUTFIT: AvatarOutfit = {
  rambut: 'r1',
  kulit: 's2',
  baju: 'b1',
  celana: 'c2',
  punggung: 'none',
  kepala: 'none',
  wajah: 'none',
  tangan: 'none',
  pinggang: 'none',
  aura: 'none',
};

export const VALID_FACE_STYLES: AvatarFaceStyle[] = ['normal', 'emoticon', 'cat', 'vampire'];
export const VALID_FACE_GENDERS: AvatarFaceGender[] = ['female', 'male'];

export const DEFAULT_AVATAR_COLORS: AvatarColors = {
  rambut: '#4a3026',
  baju: null,
  celana: null,
  mata: '#5b3a29',
  faceStyle: 'normal',
  faceGender: 'female',
};

export const DEFAULT_AVATAR_CONFIG: AvatarConfig = {
  outfit: { ...DEFAULT_AVATAR_OUTFIT },
  colors: { ...DEFAULT_AVATAR_COLORS },
};

// Migrasi item lama dari katalog 2D ke ID katalog 3D Lemari Karakter
export const LEGACY_TO_3D_ITEM_MAP: Record<string, string> = {
  uniform_1: 'bx1',
  uniform_2: 'bx2',
  uniform_3: 'bx3',
  uniform_4: 'bx4',
  acc_1: 'tx3',
  acc_2: 'px_dog',
  acc_3: 'kx1',
  acc_4: 'ax_es',
  acc_5: 'gx2',
  acc_6: 'tx_mp',
  acc_7: 'px6',
  acc_8: 'wx1',
  acc_9: 'px_surya',
  amariel_1: 'px1',
  amariel_2: 'tx_salju',
  amariel_3: 'px4',
  amariel_4: 'px2',
  amariel_5: 'px3',
  rambut_ex_1: 'rx1',
  rambut_ex_2: 'rx2',
  rambut_ex_3: 'rx3',
  rambut_ex_4: 'rx4',
  hair_1: 'r1',
  hair_2: 'r2',
  hair_3: 'r3',
  hair_4: 'r4',
  hair_5: 'r5',
  skin_1: 's1',
  skin_2: 's2',
  skin_3: 's3',
  skin_4: 's4',
  skin_5: 's5',
  shirt_1: 'b1',
  shirt_2: 'b2',
  shirt_3: 'b3',
  shirt_4: 'b4',
  shirt_5: 'b5',
  pants_1: 'c1',
  pants_2: 'c2',
  pants_3: 'c3',
  pants_4: 'c4',
  pants_5: 'c5',
};

// Ekonomi koin lebih menantang agar siswa berlatih berulang kali sebelum membeli item langka/legendaris
export const TOPIC_COMPLETION_COINS = 10;
export const QUIZ_CORRECT_COINS = 2;
export const QUIZ_STREAK_BONUS = 2;
export const QUIZ_WIN_BONUS = 4;
export const SPIN_WIN_BONUS = 4;
export const MATCHING_COMPLETE_COINS = 8;
export const MATCHING_NO_MISTAKE_BONUS = 5;
export const WORD_SEARCH_COINS = 10;
export const WORD_SEARCH_HINT_COST = 6;
export const HANGAROO_WORD_COINS = 2;
export const HANGAROO_CLEAR_BONUS = 4;
export const PSAS_PERFECT_BONUS = 15;
export const PSAS_PASS_BONUS = 7;

export const COIN_RESET_TARGET_DATES = ['2026-12-01', '2026-12-02'];

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function applyCoinResetForDate(
  progress: StudentProgress,
  todayKey: string = getLocalDateKey()
): StudentProgress {
  if (!COIN_RESET_TARGET_DATES.includes(todayKey)) {
    return progress;
  }
  const applied = Array.isArray(progress.coinResetDatesApplied)
    ? progress.coinResetDatesApplied
    : [];
  if (applied.includes(todayKey)) {
    return progress;
  }
  return {
    ...progress,
    coins: 0,
    totalEarned: 0,
    coinResetDatesApplied: [...applied, todayKey],
  };
}

export function createDefaultProgress(todayKey: string = getLocalDateKey()): StudentProgress {
  const initialApplied = COIN_RESET_TARGET_DATES.includes(todayKey) ? [todayKey] : [];
  return {
    coins: 0,
    totalEarned: 0,
    completedTopics: [],
    topicScores: {},
    bestPsasScores: {},
    gamesPlayed: 0,
    unlockedAchievements: [],
    ownedItems: [],
    avatar: {
      outfit: { ...DEFAULT_AVATAR_OUTFIT },
      colors: { ...DEFAULT_AVATAR_COLORS },
    },
    coinResetDatesApplied: initialApplied,
  };
}

export function migrateLegacyOwnedItems(items: string[]): string[] {
  const result = new Set<string>();
  for (const raw of items) {
    if (typeof raw !== 'string' || !raw) continue;
    const mapped = LEGACY_TO_3D_ITEM_MAP[raw] ?? raw;
    result.add(mapped);
  }
  return Array.from(result);
}

export function migrateLegacyAvatarConfig(raw: unknown): AvatarConfig {
  const fallback: AvatarConfig = {
    outfit: { ...DEFAULT_AVATAR_OUTFIT },
    colors: { ...DEFAULT_AVATAR_COLORS },
  };
  if (!raw || typeof raw !== 'object') return fallback;
  const obj = raw as Record<string, unknown>;

  if (obj.outfit && typeof obj.outfit === 'object') {
    const o = obj.outfit as Record<string, unknown>;
    const outfit: AvatarOutfit = { ...DEFAULT_AVATAR_OUTFIT };
    for (const slot of Object.keys(DEFAULT_AVATAR_OUTFIT) as AvatarSlot[]) {
      const val = o[slot];
      if (typeof val === 'string' && val.length > 0) {
        outfit[slot] = LEGACY_TO_3D_ITEM_MAP[val] ?? val;
      }
    }
    const c = (obj.colors && typeof obj.colors === 'object' ? obj.colors : {}) as Record<string, unknown>;
    const colors: AvatarColors = {
      rambut: typeof c.rambut === 'string' && /^#[0-9a-f]{6}$/i.test(c.rambut) ? c.rambut : DEFAULT_AVATAR_COLORS.rambut,
      baju: typeof c.baju === 'string' && /^#[0-9a-f]{6}$/i.test(c.baju) ? c.baju : null,
      celana: typeof c.celana === 'string' && /^#[0-9a-f]{6}$/i.test(c.celana) ? c.celana : null,
      mata: typeof c.mata === 'string' && /^#[0-9a-f]{6}$/i.test(c.mata) ? c.mata : DEFAULT_AVATAR_COLORS.mata,
      faceStyle:
        typeof c.faceStyle === 'string' && VALID_FACE_STYLES.includes(c.faceStyle as AvatarFaceStyle)
          ? (c.faceStyle as AvatarFaceStyle)
          : DEFAULT_AVATAR_COLORS.faceStyle,
      faceGender:
        typeof c.faceGender === 'string' && VALID_FACE_GENDERS.includes(c.faceGender as AvatarFaceGender)
          ? (c.faceGender as AvatarFaceGender)
          : DEFAULT_AVATAR_COLORS.faceGender,
    };
    return { outfit, colors };
  }

  // Migrasi struktur avatar 2D lama { hairStyle, skinTone, shirtStyle, pantsStyle, accessory }
  const outfit: AvatarOutfit = { ...DEFAULT_AVATAR_OUTFIT };
  if (typeof obj.hairStyle === 'string') {
    outfit.rambut = LEGACY_TO_3D_ITEM_MAP[obj.hairStyle] ?? 'r1';
  }
  if (typeof obj.skinTone === 'string') {
    outfit.kulit = LEGACY_TO_3D_ITEM_MAP[obj.skinTone] ?? 's2';
  }
  if (typeof obj.shirtStyle === 'string') {
    outfit.baju = LEGACY_TO_3D_ITEM_MAP[obj.shirtStyle] ?? 'b1';
  }
  if (typeof obj.pantsStyle === 'string') {
    outfit.celana = LEGACY_TO_3D_ITEM_MAP[obj.pantsStyle] ?? 'c2';
  }
  if (typeof obj.accessory === 'string' && obj.accessory !== 'acc_none') {
    const mapped = LEGACY_TO_3D_ITEM_MAP[obj.accessory];
    if (mapped) {
      if (mapped.startsWith('p')) outfit.punggung = mapped;
      else if (mapped.startsWith('k')) outfit.kepala = mapped;
      else if (mapped.startsWith('w')) outfit.wajah = mapped;
      else if (mapped.startsWith('t')) outfit.tangan = mapped;
      else if (mapped.startsWith('g')) outfit.pinggang = mapped;
      else if (mapped.startsWith('a')) outfit.aura = mapped;
    }
  }
  return {
    outfit,
    colors: { ...DEFAULT_AVATAR_COLORS },
  };
}

export function shuffleArray<T>(items: T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function isPsasUnlocked(completedTopics: TopicId[], subject: SubjectId): boolean {
  const required = SUBJECT_TOPICS[subject];
  return required.every((t) => completedTopics.includes(t));
}

export function getSubjectProgress(completedTopics: TopicId[], subject: SubjectId) {
  const required = SUBJECT_TOPICS[subject];
  const done = required.filter((t) => completedTopics.includes(t)).length;
  return {
    done,
    total: required.length,
    pct: Math.round((done / required.length) * 100),
    unlocked: done >= required.length,
  };
}

export function makePsasScoreKey(subject: SubjectId, level: PsasDifficulty): PsasScoreKey {
  return `${subject}:${level}`;
}

export function getStudyProgressPercent(completedTopics: TopicId[]): number {
  const valid = completedTopics.filter((id) => CURRICULUM_2026_TOPICS.includes(id));
  return Math.round((valid.length / CURRICULUM_2026_TOPICS.length) * 100);
}

export function awardTopicCompletion(
  progress: StudentProgress,
  topic: TopicId,
  score: number
): { next: StudentProgress; coinsAwarded: number; isFirstTime: boolean } {
  const alreadyCompleted = progress.completedTopics.includes(topic);
  const prevBest = progress.topicScores[topic] ?? 0;
  const bestScore = Math.max(prevBest, score);
  const coinsAwarded = alreadyCompleted ? 0 : TOPIC_COMPLETION_COINS;

  const nextCompleted = alreadyCompleted
    ? progress.completedTopics
    : [...progress.completedTopics, topic];

  const next: StudentProgress = {
    ...progress,
    coins: progress.coins + coinsAwarded,
    totalEarned: progress.totalEarned + coinsAwarded,
    completedTopics: nextCompleted,
    topicScores: {
      ...progress.topicScores,
      [topic]: bestScore,
    },
  };

  return {
    next,
    coinsAwarded,
    isFirstTime: !alreadyCompleted,
  };
}

export function purchaseAvatarItem(
  progress: StudentProgress,
  item: { id: string; price: number; slot: AvatarSlot }
): { ok: boolean; reason?: string; next: StudentProgress } {
  if (progress.ownedItems.includes(item.id)) {
    return { ok: false, reason: 'Item sudah dimiliki.', next: progress };
  }
  if (progress.coins < item.price) {
    return {
      ok: false,
      reason: `Koin kurang! Butuh ${item.price - progress.coins} koin lagi.`,
      next: progress,
    };
  }
  const next: StudentProgress = {
    ...progress,
    coins: progress.coins - item.price,
    ownedItems: [...progress.ownedItems, item.id],
    avatar: {
      ...progress.avatar,
      outfit: {
        ...progress.avatar.outfit,
        [item.slot]: item.id,
      },
    },
  };
  return { ok: true, next };
}

export function equipAvatarItem(
  progress: StudentProgress,
  slot: AvatarSlot,
  itemId: string,
  isExclusive?: boolean
): { ok: boolean; next: StudentProgress } {
  if (isExclusive && itemId !== 'none' && !progress.ownedItems.includes(itemId)) {
    return { ok: false, next: progress };
  }
  return {
    ok: true,
    next: {
      ...progress,
      avatar: {
        ...progress.avatar,
        outfit: {
          ...progress.avatar.outfit,
          [slot]: itemId,
        },
      },
    },
  };
}

export function setAvatarColor(
  progress: StudentProgress,
  target: keyof AvatarColors,
  hex: string | null
): StudentProgress {
  const nextColors: AvatarColors = { ...progress.avatar.colors };
  if (target === 'rambut') {
    nextColors.rambut = hex || DEFAULT_AVATAR_COLORS.rambut;
  } else if (target === 'mata') {
    nextColors.mata = hex || DEFAULT_AVATAR_COLORS.mata;
  } else if (target === 'faceStyle') {
    nextColors.faceStyle =
      hex && VALID_FACE_STYLES.includes(hex as AvatarFaceStyle)
        ? (hex as AvatarFaceStyle)
        : DEFAULT_AVATAR_COLORS.faceStyle;
  } else if (target === 'faceGender') {
    nextColors.faceGender =
      hex && VALID_FACE_GENDERS.includes(hex as AvatarFaceGender)
        ? (hex as AvatarFaceGender)
        : DEFAULT_AVATAR_COLORS.faceGender;
  } else if (target === 'baju') {
    nextColors.baju = hex;
  } else if (target === 'celana') {
    nextColors.celana = hex;
  }
  return {
    ...progress,
    avatar: {
      ...progress.avatar,
      colors: nextColors,
    },
  };
}

export function evaluatePsasScore(correctCount: number, totalQuestions: number): {
  score: number;
  passed: boolean;
  bonusCoins: number;
} {
  if (totalQuestions <= 0) return { score: 0, passed: false, bonusCoins: 0 };
  const score = Math.round((correctCount / totalQuestions) * 100);
  const passed = score >= 75;
  const bonusCoins = score === 100 ? PSAS_PERFECT_BONUS : passed ? PSAS_PASS_BONUS : 0;
  return { score, passed, bonusCoins };
}

export function preparePsasExam(
  bank: PsasQuestion[],
  subject: SubjectId,
  level: PsasDifficulty,
  count = 10,
  rng: () => number = Math.random
): ShuffledPsasQuestion[] {
  const pool = bank.filter((q) => q.subject === subject && q.difficulty === level);
  const picked = shuffleArray(pool, rng).slice(0, Math.min(count, pool.length));

  return picked.map((q) => {
    const narrativeIndex = Math.floor(rng() * q.narratives.length);
    const prompt = q.narratives[narrativeIndex] || q.narratives[0];

    const taggedOptions = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffledOptions = shuffleArray(taggedOptions, rng);
    const newCorrectIndex = shuffledOptions.findIndex((o) => o.isCorrect);

    return {
      id: q.id,
      subject: q.subject,
      topic: q.topic,
      difficulty: q.difficulty,
      badgeLabel: q.badgeLabel,
      prompt,
      options: shuffledOptions.map((o) => o.text),
      correctIndex: newCorrectIndex,
      explanation: q.explanation,
    };
  });
}

export function calcQuizReward(isCorrect: boolean, streakAfterAnswer: number): number {
  if (!isCorrect) return 0;
  const streakBonus = streakAfterAnswer > 0 && streakAfterAnswer % 3 === 0 ? QUIZ_STREAK_BONUS : 0;
  return QUIZ_CORRECT_COINS + streakBonus;
}

export function canAffordHint(coins: number): boolean {
  return coins >= WORD_SEARCH_HINT_COST;
}

export interface WordSearchPlacement {
  word: string;
  row: number;
  col: number;
  dr: number;
  dc: number;
}

export function buildWordSearchGrid(
  words: string[],
  gridSize = 10,
  rng: () => number = Math.random
): { grid: string[][]; placements: WordSearchPlacement[] } {
  const grid: string[][] = Array.from({ length: gridSize }, () =>
    Array.from({ length: gridSize }, () => '')
  );
  const placements: WordSearchPlacement[] = [];
  const directions: [number, number][] = [
    [0, 1],
    [1, 0],
    [1, 1],
    [-1, 1],
  ];

  const sortedWords = [...words]
    .map((w) => w.toUpperCase().replace(/[^A-Z]/g, ''))
    .filter((w) => w.length > 0 && w.length <= gridSize)
    .sort((a, b) => b.length - a.length);

  for (const word of sortedWords) {
    let placed = false;
    const dirs = shuffleArray(directions, rng);

    for (let attempt = 0; attempt < 180 && !placed; attempt++) {
      const [dr, dc] = dirs[attempt % dirs.length];
      const startRow = Math.floor(rng() * gridSize);
      const startCol = Math.floor(rng() * gridSize);
      const endRow = startRow + dr * (word.length - 1);
      const endCol = startCol + dc * (word.length - 1);

      if (endRow < 0 || endRow >= gridSize || endCol < 0 || endCol >= gridSize) {
        continue;
      }

      let fits = true;
      for (let k = 0; k < word.length; k++) {
        const r = startRow + dr * k;
        const c = startCol + dc * k;
        if (grid[r][c] !== '' && grid[r][c] !== word[k]) {
          fits = false;
          break;
        }
      }

      if (fits) {
        for (let k = 0; k < word.length; k++) {
          const r = startRow + dr * k;
          const c = startCol + dc * k;
          grid[r][c] = word[k];
        }
        placements.push({ word, row: startRow, col: startCol, dr, dc });
        placed = true;
      }
    }

    if (!placed) {
      outer: for (const [dr, dc] of directions) {
        for (let r = 0; r < gridSize; r++) {
          for (let c = 0; c < gridSize; c++) {
            const endR = r + dr * (word.length - 1);
            const endC = c + dc * (word.length - 1);
            if (endR < 0 || endR >= gridSize || endC < 0 || endC >= gridSize) continue;
            let fits = true;
            for (let k = 0; k < word.length; k++) {
              const cell = grid[r + dr * k][c + dc * k];
              if (cell !== '' && cell !== word[k]) {
                fits = false;
                break;
              }
            }
            if (fits) {
              for (let k = 0; k < word.length; k++) {
                grid[r + dr * k][c + dc * k] = word[k];
              }
              placements.push({ word, row: r, col: c, dr, dc });
              placed = true;
              break outer;
            }
          }
        }
      }
    }
  }

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = alphabet[Math.floor(rng() * alphabet.length)];
      }
    }
  }

  return { grid, placements };
}

export function extractLineCells(
  start: { row: number; col: number },
  end: { row: number; col: number }
): { row: number; col: number }[] | null {
  const dr = end.row - start.row;
  const dc = end.col - start.col;

  if (dr === 0 && dc === 0) return [{ row: start.row, col: start.col }];
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) {
    return null;
  }

  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  const stepR = Math.sign(dr);
  const stepC = Math.sign(dc);
  const cells: { row: number; col: number }[] = [];

  for (let i = 0; i <= steps; i++) {
    cells.push({
      row: start.row + stepR * i,
      col: start.col + stepC * i,
    });
  }
  return cells;
}

export function formatNumberId(value: number): string {
  return value.toLocaleString('id-ID');
}
