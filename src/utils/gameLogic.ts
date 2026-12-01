import type {
  AccessoryItem,
  AvatarConfig,
  GeneratedWordSearch,
  HangarooEntry,
  HangarooState,
  PreparedPsasQuestion,
  PsasBankItem,
  PsasLevel,
  StudentProgress,
  TopicId,
  WordSearchPlacement,
  WordSearchWord,
} from '../types/app';

export const ALL_REQUIRED_TOPICS: TopicId[] = [
  'bab7_a',
  'bab7_b',
  'bab7_c',
  'bab8_a',
  'bab8_b',
  'bab8_c',
];

export function isPsasUnlocked(completedTopics: TopicId[]): boolean {
  const completedSet = new Set(completedTopics);
  return ALL_REQUIRED_TOPICS.every((t) => completedSet.has(t));
}

export function getChapterProgress(completedTopics: TopicId[]) {
  const set = new Set(completedTopics);
  const bab7Topics: TopicId[] = ['bab7_a', 'bab7_b', 'bab7_c'];
  const bab8Topics: TopicId[] = ['bab8_a', 'bab8_b', 'bab8_c'];
  const bab7Count = bab7Topics.filter((t) => set.has(t)).length;
  const bab8Count = bab8Topics.filter((t) => set.has(t)).length;
  const totalDone = bab7Count + bab8Count;
  return {
    bab7Count,
    bab7Total: bab7Topics.length,
    bab8Count,
    bab8Total: bab8Topics.length,
    totalDone,
    totalRequired: ALL_REQUIRED_TOPICS.length,
    unlocked: totalDone === ALL_REQUIRED_TOPICS.length,
  };
}

export function shuffleArray<T>(items: T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export function preparePsasExam(
  bank: PsasBankItem[],
  level: PsasLevel,
  count: number = 15,
  rng: () => number = Math.random
): PreparedPsasQuestion[] {
  const exactPool = bank.filter((item) => item.level === level);
  const secondaryPool = bank.filter((item) => item.level !== level);

  const chosenExact = shuffleArray(exactPool, rng);
  const chosenFallback =
    chosenExact.length < count ? shuffleArray(secondaryPool, rng) : [];
  const selected = [...chosenExact, ...chosenFallback].slice(0, Math.min(count, bank.length));

  return selected.map((item, idx) => {
    const narrativeIndex =
      item.narratives.length > 0
        ? Math.floor(rng() * item.narratives.length)
        : 0;
    const prompt = item.narratives[narrativeIndex] ?? item.narratives[0] ?? '';

    const correctText = item.options[item.correctIndex];
    const indexedOptions = item.options.map((text, origIdx) => ({
      text,
      isCorrect: origIdx === item.correctIndex,
    }));
    const shuffledOptions = shuffleArray(indexedOptions, rng);
    let newCorrectIndex = shuffledOptions.findIndex((o) => o.isCorrect);
    if (newCorrectIndex === -1) {
      newCorrectIndex = shuffledOptions.findIndex((o) => o.text === correctText);
    }

    return {
      id: item.id,
      orderNumber: idx + 1,
      sourceRef: item.sourceRef,
      level: item.level,
      competency: item.competency,
      prompt,
      options: shuffledOptions.map((o) => o.text),
      correctIndex: Math.max(0, newCorrectIndex),
      explanation: item.explanation,
      hasInfografik: item.hasInfografik,
      hasShadowDiagram: item.hasShadowDiagram,
    };
  });
}

export function createHangarooState(
  entry: HangarooEntry,
  maxWrong: number = 6
): HangarooState {
  return {
    entry: {
      ...entry,
      word: entry.word.toUpperCase(),
    },
    guessedLetters: [],
    wrongCount: 0,
    maxWrong,
    status: 'PLAYING',
  };
}

export function guessHangarooLetter(
  state: HangarooState,
  rawLetter: string
): HangarooState {
  if (state.status !== 'PLAYING') {
    return state;
  }

  const letter = rawLetter.trim().toUpperCase();
  if (!/^[A-Z]$/.test(letter)) {
    return state;
  }

  if (state.guessedLetters.includes(letter)) {
    return state;
  }

  const nextGuessed = [...state.guessedLetters, letter];
  const targetWord = state.entry.word.toUpperCase();
  const isHit = targetWord.includes(letter);

  const nextWrongCount = isHit ? state.wrongCount : state.wrongCount + 1;
  const targetChars = targetWord.split('').filter((ch) => /[A-Z]/.test(ch));
  const allRevealed =
    targetChars.length > 0 &&
    targetChars.every((ch) => nextGuessed.includes(ch));

  let nextStatus: HangarooState['status'] = 'PLAYING';
  if (nextWrongCount >= state.maxWrong) {
    nextStatus = 'DEAD';
  } else if (allRevealed) {
    nextStatus = 'WON';
  }

  return {
    ...state,
    guessedLetters: nextGuessed,
    wrongCount: nextWrongCount,
    status: nextStatus,
  };
}

const DIRECTIONS: Array<[number, number]> = [
  [0, 1],  // horizontal
  [1, 0],  // vertical
  [1, 1],  // diagonal down-right
];

export function generateWordSearch(
  words: WordSearchWord[],
  size: number = 10,
  rng: () => number = Math.random
): GeneratedWordSearch {
  const grid: string[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => '')
  );
  const placements: WordSearchPlacement[] = [];

  const sorted = [...words]
    .map((w) => ({ ...w, word: w.word.toUpperCase().replace(/[^A-Z]/g, '') }))
    .filter((w) => w.word.length >= 2 && w.word.length <= size)
    .sort((a, b) => b.word.length - a.word.length);

  for (const item of sorted) {
    const clean = item.word;
    let placed = false;
    const dirs = shuffleArray(DIRECTIONS, rng);

    for (let attempt = 0; attempt < 180 && !placed; attempt++) {
      const [dr, dc] = dirs[attempt % dirs.length];
      const maxR = dr === 0 ? size - 1 : size - clean.length;
      const maxC = dc === 0 ? size - 1 : size - clean.length;
      if (maxR < 0 || maxC < 0) continue;

      const startR = Math.floor(rng() * (maxR + 1));
      const startC = Math.floor(rng() * (maxC + 1));

      let fits = true;
      const cells: Array<{ r: number; c: number }> = [];
      for (let i = 0; i < clean.length; i++) {
        const r = startR + dr * i;
        const c = startC + dc * i;
        const existing = grid[r][c];
        if (existing !== '' && existing !== clean[i]) {
          fits = false;
          break;
        }
        cells.push({ r, c });
      }

      if (fits) {
        cells.forEach(({ r, c }, idx) => {
          grid[r][c] = clean[idx];
        });
        placements.push({
          word: clean,
          clue: item.clue,
          cells,
        });
        placed = true;
      }
    }
  }

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === '') {
        grid[r][c] = alphabet[Math.floor(rng() * alphabet.length)];
      }
    }
  }

  return { size, grid, placements };
}

export function getLineCells(
  start: { r: number; c: number },
  end: { r: number; c: number }
): Array<{ r: number; c: number }> {
  const dr = end.r - start.r;
  const dc = end.c - start.c;

  if (dr === 0 && dc === 0) {
    return [start];
  }

  const absR = Math.abs(dr);
  const absC = Math.abs(dc);
  const isStraight = dr === 0 || dc === 0 || absR === absC;
  if (!isStraight) {
    return [];
  }

  const steps = Math.max(absR, absC);
  const stepR = dr === 0 ? 0 : dr / absR;
  const stepC = dc === 0 ? 0 : dc / absC;

  const cells: Array<{ r: number; c: number }> = [];
  for (let i = 0; i <= steps; i++) {
    cells.push({
      r: start.r + stepR * i,
      c: start.c + stepC * i,
    });
  }
  return cells;
}

export function checkWordSelection(
  selectedCells: Array<{ r: number; c: number }>,
  grid: string[][],
  placements: WordSearchPlacement[],
  foundWords: string[]
): string | null {
  if (selectedCells.length < 2) return null;
  const wordForward = selectedCells.map(({ r, c }) => grid[r]?.[c] ?? '').join('');
  const wordReverse = wordForward.split('').reverse().join('');
  const foundSet = new Set(foundWords);

  for (const p of placements) {
    if (foundSet.has(p.word)) continue;
    if (p.word === wordForward || p.word === wordReverse) {
      return p.word;
    }
  }
  return null;
}

export function purchaseAccessory(
  progress: StudentProgress,
  item: AccessoryItem,
  catalog: AccessoryItem[]
): { ok: true; next: StudentProgress } | { ok: false; reason: string } {
  if (progress.ownedAccessories.includes(item.id)) {
    return { ok: false, reason: 'Aksesoris ini sudah kamu miliki!' };
  }
  if (progress.coins < item.price) {
    return {
      ok: false,
      reason: `Koin kamu belum cukup. Perlu ${item.price - progress.coins} koin lagi!`,
    };
  }

  const nextOwned = [...progress.ownedAccessories, item.id];
  const nextAvatar = equipAccessoryInAvatar(progress.avatar, item, catalog, true);

  return {
    ok: true,
    next: {
      ...progress,
      coins: progress.coins - item.price,
      ownedAccessories: nextOwned,
      avatar: nextAvatar,
    },
  };
}

export function equipAccessoryInAvatar(
  avatar: AvatarConfig,
  item: AccessoryItem,
  catalog: AccessoryItem[],
  forceEquip: boolean = false
): AvatarConfig {
  const isEquipped = avatar.equippedAccessories.includes(item.id);
  if (isEquipped && !forceEquip) {
    return {
      ...avatar,
      equippedAccessories: avatar.equippedAccessories.filter((id) => id !== item.id),
    };
  }

  if (isEquipped && forceEquip) {
    return avatar;
  }

  // Replace any other equipped accessory occupying the same slot
  const sameSlotIds = new Set(
    catalog.filter((c) => c.slot === item.slot).map((c) => c.id)
  );
  const filtered = avatar.equippedAccessories.filter((id) => !sameSlotIds.has(id));
  return {
    ...avatar,
    equippedAccessories: [...filtered, item.id],
  };
}
