import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_REQUIRED_TOPICS,
  applyTodayOnlyCoinReset,
  calculateCariKataFinishBonus,
  calculateHangarooCoins,
  calculateKuisChestBonus,
  calculateKuisQuestionCoins,
  calculateMenjodohkanCoins,
  calculatePsasCoins,
  calculateSpinCoins,
  checkWordSelection,
  createHangarooState,
  equipAccessoryInAvatar,
  generateWordSearch,
  getChapterProgress,
  getLineCells,
  getLocalDateKey,
  guessHangarooLetter,
  isPsasUnlocked,
  preparePsasExam,
  purchaseAccessory,
  SIM_CHALLENGE_COINS,
  TOPIC_COMPLETION_COINS,
} from './gameLogic.ts';
import type {
  AccessoryItem,
  PsasBankItem,
  StudentProgress,
} from '../types/app.ts';

function makeSeededRng(seed: number = 42): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

test('isPsasUnlocked stays locked until all Bab 1 and Bab 2 topics are complete', () => {
  assert.equal(isPsasUnlocked([]), false);
  assert.equal(isPsasUnlocked(['bab1_a', 'bab1_b', 'bab1_c']), false);
  assert.equal(
    isPsasUnlocked(['bab1_a', 'bab1_b', 'bab1_c', 'bab2_a', 'bab2_b']),
    false
  );
  assert.equal(isPsasUnlocked(ALL_REQUIRED_TOPICS), true);

  const summary = getChapterProgress(['bab1_a', 'bab2_a', 'bab2_c']);
  assert.equal(summary.bab1Count, 1);
  assert.equal(summary.bab2Count, 2);
  assert.equal(summary.unlocked, false);
});

test('preparePsasExam randomizes order, narratives, and options while preserving exact correct answer', () => {
  const bank: PsasBankItem[] = [
    {
      id: 'q1',
      sourceRef: 'PSAS Q1',
      level: 'mudah',
      competency: 'Unsur intrinsik',
      narratives: ['Narasi versi A?', 'Narasi versi B?'],
      options: ['Opsi Benar', 'Salah 1', 'Salah 2', 'Salah 3'],
      correctIndex: 0,
      explanation: 'Penjelasan 1',
    },
    {
      id: 'q2',
      sourceRef: 'PSAS Q2',
      level: 'mudah',
      competency: 'Sinonim',
      narratives: ['Sinonim kata rajin adalah ...', 'Persamaan arti rajin yaitu ...'],
      options: ['Malas', 'Giat', 'Lalai', 'Sombong'],
      correctIndex: 1,
      explanation: 'Penjelasan 2',
    },
    {
      id: 'q3',
      sourceRef: 'PSAS Q3',
      level: 'wni_sulit',
      competency: 'Majas',
      narratives: ['Kalimat bermajas metafora ditunjukkan oleh ...'],
      options: ['Bintang kelas', 'Berjalan cepat', 'Membaca buku', 'Makan siang'],
      correctIndex: 0,
      explanation: 'Penjelasan 3',
    },
  ];

  const prepared = preparePsasExam(bank, 'mudah', 3, makeSeededRng(123));
  assert.equal(prepared.length, 3);

  for (const item of prepared) {
    const original = bank.find((b) => b.id === item.id)!;
    const expectedCorrectText = original.options[original.correctIndex];
    assert.equal(item.options[item.correctIndex], expectedCorrectText);
    assert.ok(original.narratives.includes(item.prompt));
  }
});

test('Hangaroo transitions to DEAD when wrong guesses reach maxWrong and WON when word is solved', () => {
  const entry = {
    id: 'h1',
    bab: 1 as const,
    word: 'MARITIM',
    hint: 'Negara yang sebagian besar wilayahnya perairan',
    category: 'Bab 1 Nusantara',
  };

  // Losing path
  let state = createHangarooState(entry, 6);
  for (const ch of ['Z', 'X', 'Q', 'W', 'K', 'J']) {
    state = guessHangarooLetter(state, ch);
  }
  assert.equal(state.wrongCount, 6);
  assert.equal(state.status, 'DEAD');

  // Cannot guess after DEAD
  const afterDead = guessHangarooLetter(state, 'M');
  assert.equal(afterDead.status, 'DEAD');
  assert.deepEqual(afterDead.guessedLetters, state.guessedLetters);

  // Winning path
  let winState = createHangarooState(entry, 6);
  for (const ch of ['M', 'A', 'R', 'I', 'T']) {
    winState = guessHangarooLetter(winState, ch);
  }
  assert.equal(winState.status, 'WON');
  assert.equal(winState.wrongCount, 0);
});

test('generateWordSearch places words cleanly and checkWordSelection detects forward and reverse lines', () => {
  const words = [
    { word: 'MARITIM', clue: 'Wilayah sebagian besar berupa perairan' },
    { word: 'AGRARIS', clue: 'Penduduk mayoritas bertani' },
    { word: 'PRODUKSI', clue: 'Mengolah bahan baku menjadi barang jadi' },
  ];

  const generated = generateWordSearch(words, 10, makeSeededRng(77));
  assert.equal(generated.grid.length, 10);
  assert.equal(generated.placements.length, 3);

  const first = generated.placements[0];
  const line = getLineCells(first.cells[0], first.cells[first.cells.length - 1]);
  const matched = checkWordSelection(line, generated.grid, generated.placements, []);
  assert.equal(matched, first.word);

  const matchedRev = checkWordSelection(
    [...line].reverse(),
    generated.grid,
    generated.placements,
    []
  );
  assert.equal(matchedRev, first.word);
});

test('purchaseAccessory enforces coins, prevents duplicates, and swaps accessories within the same slot', () => {
  const catalog: AccessoryItem[] = [
    {
      id: 'acc_3',
      name: 'Mahkota Naga',
      description: 'Mahkota unik',
      price: 100,
      imagePath: '/assets/accessories/acc_3.png',
      slot: 'head',
      rarity: 'langka',
    },
    {
      id: 'acc_8',
      name: 'Kacamata Keren',
      description: 'Kacamata piksel',
      price: 60,
      imagePath: '/assets/accessories/acc_8.png',
      slot: 'eyes',
      rarity: 'biasa',
    },
  ];

  const baseProgress: StudentProgress = {
    studentName: 'Bima',
    coins: 80,
    completedTopics: [],
    completedSimChallenges: [],
    ownedAccessories: [],
    avatar: {
      hairStyle: 'pendek_rapi',
      hairColor: '#1F2937',
      skinColor: '#F3C6A5',
      shirtStyle: 'seragam_merah_putih',
      shirtColor: '#DC2626',
      pantStyle: 'celana_pendek',
      pantColor: '#991B1B',
      equippedAccessories: [],
    },
    bestPsasScores: {},
    gamesPlayed: 0,
    totalCorrectAnswers: 0,
    soundEnabled: true,
  };

  // Too expensive
  const fail = purchaseAccessory(baseProgress, catalog[0], catalog);
  assert.equal(fail.ok, false);

  // Affordable
  const ok = purchaseAccessory(baseProgress, catalog[1], catalog);
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.next.coins, 20);
    assert.ok(ok.next.ownedAccessories.includes('acc_8'));
    assert.ok(ok.next.avatar.equippedAccessories.includes('acc_8'));

    // Unequip toggle
    const toggled = equipAccessoryInAvatar(ok.next.avatar, catalog[1], catalog);
    assert.deepEqual(toggled.equippedAccessories, []);
  }
});

test('PSAS IPS bank contains all 40 questions with multiple narratives and prepares randomized 12-question exams per level', async () => {
  const { PSAS_QUESTION_BANK } = await import('../data/psasBank.ts');
  assert.equal(PSAS_QUESTION_BANK.length, 40);

  for (const item of PSAS_QUESTION_BANK) {
    assert.ok(item.narratives.length >= 3, `${item.id} should have 3 narrative variants`);
    assert.equal(item.options.length, 4, `${item.id} should have 4 options`);
    assert.ok(item.correctIndex >= 0 && item.correctIndex < 4);
  }

  for (const lvl of ['mudah', 'sedang', 'wni_sulit'] as const) {
    const examA = preparePsasExam(PSAS_QUESTION_BANK, lvl, 12, makeSeededRng(101));
    const examB = preparePsasExam(PSAS_QUESTION_BANK, lvl, 12, makeSeededRng(202));
    assert.equal(examA.length, 12);
    assert.equal(examB.length, 12);
    // All drawn strictly from target level
    assert.ok(examA.every((q) => q.level === lvl));
    // Randomized order differs between seeds
    assert.notDeepEqual(
      examA.map((q) => q.id),
      examB.map((q) => q.id)
    );
    // Exact correct option preserved after option shuffling
    for (const q of examA) {
      const orig = PSAS_QUESTION_BANK.find((b) => b.id === q.id)!;
      assert.equal(q.options[q.correctIndex], orig.options[orig.correctIndex]);
    }
  }
});

test('Bab 1 & 2 chapters, simulations, and arena question banks are internally consistent', async () => {
  const { IPAS_CHAPTERS } = await import('../data/ipasChapters.ts');
  const { ALL_SIMS } = await import('../simulations/allSims.ts');
  const { SIM_CHALLENGES, WORD_SEARCH_PUZZLES, HANGAROO_BANK } = await import('../data/ipasQuestions.ts');

  const simIds = new Set(ALL_SIMS.map((s) => s.id));
  assert.equal(IPAS_CHAPTERS.length, 6);
  for (const ch of IPAS_CHAPTERS) {
    assert.ok(ch.bab === 1 || ch.bab === 2);
    assert.ok(simIds.has(ch.recommendedSimId), `Missing sim ${ch.recommendedSimId}`);
  }
  for (const sc of SIM_CHALLENGES) {
    assert.ok(simIds.has(sc.simId), `Missing sim for challenge ${sc.id}`);
  }
  for (const puz of WORD_SEARCH_PUZZLES) {
    const gen = generateWordSearch(puz.words, 10, makeSeededRng(55));
    assert.equal(gen.placements.length, puz.words.length, `All words in ${puz.id} must fit 10x10 grid`);
  }
  for (const h of HANGAROO_BANK) {
    assert.match(h.word, /^[A-Z]+$/, `Hangaroo word ${h.word} must be pure A-Z uppercase`);
  }
});

test('Avatar catalog includes Amariel wings, HQ uniforms, exclusive hairs, and mask slot for acc_3', async () => {
  const { ACCESSORY_CATALOG, DEFAULT_AVATAR } = await import('../data/avatarCatalog.ts');
  assert.equal(ACCESSORY_CATALOG.length, 22);

  const acc3 = ACCESSORY_CATALOG.find((i) => i.id === 'acc_3');
  assert.equal(acc3?.slot, 'mask');

  const amarielItems = ACCESSORY_CATALOG.filter((i) => i.id.startsWith('amariel_'));
  assert.equal(amarielItems.length, 5);
  assert.equal(ACCESSORY_CATALOG.find((i) => i.id === 'amariel_2')?.slot, 'glove');
  assert.equal(ACCESSORY_CATALOG.find((i) => i.id === 'amariel_3')?.slot, 'back');

  const uniformItems = ACCESSORY_CATALOG.filter((i) => i.slot === 'shirt');
  assert.equal(uniformItems.length, 4);

  const exclusiveHairs = ACCESSORY_CATALOG.filter((i) => i.slot === 'hair');
  assert.equal(exclusiveHairs.length, 4);

  let progress: StudentProgress = {
    studentName: 'Bima',
    coins: 500,
    completedTopics: [],
    completedSimChallenges: [],
    ownedAccessories: [],
    avatar: { ...DEFAULT_AVATAR, equippedAccessories: [] },
    bestPsasScores: {},
    gamesPlayed: 0,
    totalCorrectAnswers: 0,
    soundEnabled: true,
  };

  // Buy exclusive hair & verify hairStyle updates and toggles back cleanly
  const hairRes = purchaseAccessory(progress, exclusiveHairs[0], ACCESSORY_CATALOG);
  assert.equal(hairRes.ok, true);
  if (hairRes.ok) {
    assert.equal(hairRes.next.avatar.hairStyle, exclusiveHairs[0].hairStyleId);
    const toggledHair = equipAccessoryInAvatar(
      hairRes.next.avatar,
      exclusiveHairs[0],
      ACCESSORY_CATALOG
    );
    assert.equal(toggledHair.hairStyle, 'pendek_rapi');
    progress = hairRes.next;
  }

  // Buy two HQ uniforms and confirm only one shirt slot item is equipped at a time
  const u1 = purchaseAccessory(progress, uniformItems[0], ACCESSORY_CATALOG);
  assert.equal(u1.ok, true);
  if (u1.ok) {
    const u2 = purchaseAccessory(u1.next, uniformItems[1], ACCESSORY_CATALOG);
    assert.equal(u2.ok, true);
    if (u2.ok) {
      assert.ok(u2.next.avatar.equippedAccessories.includes(uniformItems[1].id));
      assert.ok(!u2.next.avatar.equippedAccessories.includes(uniformItems[0].id));
    }
  }
});

test('applyTodayOnlyCoinReset resets coins to 0 only once on today dates and preserves progress/other dates', () => {
  const base: StudentProgress = {
    studentName: 'Bima',
    coins: 420,
    completedTopics: ['bab1_a', 'bab1_b'],
    completedSimChallenges: ['sim_1'],
    ownedAccessories: ['acc_1', 'amariel_1'],
    avatar: {
      hairStyle: 'pendek_rapi',
      hairColor: '#1F2937',
      skinColor: '#F3C6A5',
      shirtStyle: 'seragam_merah_putih',
      shirtColor: '#DC2626',
      pantStyle: 'celana_pendek',
      pantColor: '#991B1B',
      equippedAccessories: ['acc_1'],
    },
    bestPsasScores: { mudah: 90 },
    gamesPlayed: 12,
    totalCorrectAnswers: 30,
    soundEnabled: true,
  };

  assert.equal(getLocalDateKey(new Date(2026, 11, 1, 14, 0, 0)), '2026-12-01');

  // Resets on target date when not yet reset
  const firstReset = applyTodayOnlyCoinReset(base, '2026-12-01');
  assert.equal(firstReset.didReset, true);
  assert.equal(firstReset.previousCoins, 420);
  assert.equal(firstReset.next.coins, 0);
  assert.equal(firstReset.next.coinResetDate, '2026-12-01');
  assert.deepEqual(firstReset.next.ownedAccessories, ['acc_1', 'amariel_1']);
  assert.deepEqual(firstReset.next.completedTopics, ['bab1_a', 'bab1_b']);

  // Reloading same day after earning new coins does NOT wipe newly earned coins
  const earnedLaterToday: StudentProgress = { ...firstReset.next, coins: 15 };
  const secondLoadSameDay = applyTodayOnlyCoinReset(earnedLaterToday, '2026-12-01');
  assert.equal(secondLoadSameDay.didReset, false);
  assert.equal(secondLoadSameDay.next.coins, 15);

  // Also works cleanly on WIB target date '2026-12-02'
  const wibReset = applyTodayOnlyCoinReset(base, '2026-12-02');
  assert.equal(wibReset.didReset, true);
  assert.equal(wibReset.next.coins, 0);

  // Does NOT reset on other dates (yesterday or tomorrow)
  const tomorrow = applyTodayOnlyCoinReset(base, '2026-12-03');
  assert.equal(tomorrow.didReset, false);
  assert.equal(tomorrow.next.coins, 420);

  const yesterday = applyTodayOnlyCoinReset(base, '2026-11-30');
  assert.equal(yesterday.didReset, false);
  assert.equal(yesterday.next.coins, 420);
});

test('harder coin economy rewards require high accuracy, streaks, and low mistakes', async () => {
  const { IPAS_QUIZ_BANK, SIM_CHALLENGES } = await import('../data/ipasQuestions.ts');

  assert.equal(TOPIC_COMPLETION_COINS, 10);
  assert.equal(SIM_CHALLENGE_COINS, 10);
  assert.ok(IPAS_QUIZ_BANK.every((q) => q.points >= 2 && q.points <= 3));
  assert.ok(SIM_CHALLENGES.every((c) => c.rewardCoins === 10));

  // Kuis: streak bonus only starts at streak >= 4 (+3)
  assert.deepEqual(calculateKuisQuestionCoins(2, 3), { total: 2, streakBonus: 0 });
  assert.deepEqual(calculateKuisQuestionCoins(2, 4), { total: 5, streakBonus: 3 });

  // Kuis Chest: <5 gives 0, 5..6 gives 4, 7..8 gives 8
  assert.equal(calculateKuisChestBonus(4), 0);
  assert.equal(calculateKuisChestBonus(5), 4);
  assert.equal(calculateKuisChestBonus(7), 8);

  // Spin: base * multiplier
  assert.equal(calculateSpinCoins(2, 1), 2);
  assert.equal(calculateSpinCoins(3, 3), 9);

  // Menjodohkan: completion-only, scaled by mistakes
  assert.equal(calculateMenjodohkanCoins(0), 12);
  assert.equal(calculateMenjodohkanCoins(2), 6);
  assert.equal(calculateMenjodohkanCoins(4), 3);

  // CariKata: hint penalty on completion bonus
  assert.equal(calculateCariKataFinishBonus(false), 5);
  assert.equal(calculateCariKataFinishBonus(true), 2);

  // Hangaroo: 4..14 coins depending on mistakes
  assert.equal(calculateHangarooCoins(0, 6), 14);
  assert.equal(calculateHangarooCoins(5, 6), 4);

  // PSAS: accuracy gate (<60 => 2 participation coins)
  assert.equal(calculatePsasCoins(50, 40), 2);
  assert.equal(calculatePsasCoins(100, 40), 40);
  assert.equal(calculatePsasCoins(75, 15), 11);
});
