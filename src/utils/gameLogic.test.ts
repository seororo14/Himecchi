import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_TOPICS,
  applyCoinResetForDate,
  awardTopicCompletion,
  buildWordSearchGrid,
  calcQuizReward,
  createDefaultProgress,
  equipAvatarItem,
  evaluatePsasScore,
  extractLineCells,
  FIQIH_TOPICS,
  getLocalDateKey,
  getSubjectProgress,
  isPsasUnlocked,
  LEGACY_TO_3D_ITEM_MAP,
  makePsasScoreKey,
  migrateLegacyAvatarConfig,
  migrateLegacyOwnedItems,
  PANCASILA_TOPICS,
  preparePsasExam,
  purchaseAvatarItem,
  setAvatarColor,
  TOPIC_COMPLETION_COINS,
} from './gameLogic.ts';

function makeSeededRng(seed = 42): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

test('separated PSAS unlock gates stay independent for Pendidikan Pancasila (4 bab) and Fiqih (6 bab)', () => {
  assert.equal(PANCASILA_TOPICS.length, 4);
  assert.equal(FIQIH_TOPICS.length, 6);
  assert.equal(ALL_TOPICS.length, 10);

  // Completing all Pancasila chapters unlocks Pancasila PSAS, NOT Fiqih PSAS
  assert.equal(isPsasUnlocked(PANCASILA_TOPICS, 'pancasila'), true);
  assert.equal(isPsasUnlocked(PANCASILA_TOPICS, 'fiqih'), false);

  // Completing all Fiqih chapters unlocks Fiqih PSAS, NOT Pancasila PSAS
  assert.equal(isPsasUnlocked(FIQIH_TOPICS, 'fiqih'), true);
  assert.equal(isPsasUnlocked(FIQIH_TOPICS, 'pancasila'), false);

  const fqPartial = getSubjectProgress(['fq_bab1', 'fq_bab3'], 'fiqih');
  assert.equal(fqPartial.done, 2);
  assert.equal(fqPartial.total, 6);
  assert.equal(fqPartial.unlocked, false);
});

test('PSAS_QUESTION_BANK separates 36 Pancasila and 36 Fiqih questions with >=3 narratives each', async () => {
  const { PSAS_QUESTION_BANK } = await import('../data/psasBank.ts');
  assert.equal(PSAS_QUESTION_BANK.length, 72);

  for (const subject of ['pancasila', 'fiqih'] as const) {
    const subPool = PSAS_QUESTION_BANK.filter((q) => q.subject === subject);
    assert.equal(subPool.length, 36);

    for (const lvl of ['mudah', 'sedang', 'wni_sulit'] as const) {
      const lvlPool = subPool.filter((q) => q.difficulty === lvl);
      assert.equal(lvlPool.length, 12, `${subject}:${lvl} should have 12 questions`);

      const examA = preparePsasExam(PSAS_QUESTION_BANK, subject, lvl, 12, makeSeededRng(101));
      const examB = preparePsasExam(PSAS_QUESTION_BANK, subject, lvl, 12, makeSeededRng(202));

      assert.equal(examA.length, 12);
      assert.ok(examA.every((q) => q.subject === subject && q.difficulty === lvl));
      assert.notDeepEqual(
        examA.map((q) => q.id),
        examB.map((q) => q.id)
      );

      for (const item of examA) {
        const orig = PSAS_QUESTION_BANK.find((b) => b.id === item.id)!;
        assert.ok(orig.narratives.length >= 3, `${orig.id} should have >=3 narratives`);
        assert.ok(orig.narratives.includes(item.prompt));
        assert.equal(item.options.length, 4);
        assert.equal(item.options[item.correctIndex], orig.options[orig.correctIndex]);
      }
    }
  }
});

test('MATERI_CHAPTERS contains 4 Pancasila and 6 Fiqih chapters with 3 checkpoints each', async () => {
  const { MATERI_CHAPTERS } = await import('../data/materiChapters.ts');
  assert.equal(MATERI_CHAPTERS.length, 10);

  for (const ch of MATERI_CHAPTERS) {
    assert.equal(ch.sections.length, 3, `${ch.id} should have 3 sections`);
    assert.equal(ch.checkpointQuestions.length, 3, `${ch.id} should have 3 checkpoints`);
    for (const cp of ch.checkpointQuestions) {
      assert.equal(cp.options.length, 4);
      assert.ok(cp.correctIndex >= 0 && cp.correctIndex < 4);
    }
  }
});

test('Arena question banks fit Word Search 10x10 and Hangaroo pure uppercase A-Z', async () => {
  const { ARENA_QUIZ_BANK, MATCHING_DECKS, WORD_SEARCH_PUZZLES, HANGAROO_BANK } =
    await import('../data/arenaQuestions.ts');

  assert.equal(ARENA_QUIZ_BANK.length, 24);
  assert.equal(MATCHING_DECKS.length, 4);

  for (const puz of WORD_SEARCH_PUZZLES) {
    const gen = buildWordSearchGrid(
      puz.words.map((w) => w.word),
      10,
      makeSeededRng(55)
    );
    assert.equal(
      gen.placements.length,
      puz.words.length,
      `All words in ${puz.id} must fit 10x10 grid`
    );

    const first = gen.placements[0];
    const endRow = first.row + first.dr * (first.word.length - 1);
    const endCol = first.col + first.dc * (first.word.length - 1);
    const line = extractLineCells(
      { row: first.row, col: first.col },
      { row: endRow, col: endCol }
    );
    assert.ok(line !== null);
    const extracted = line.map((c) => gen.grid[c.row][c.col]).join('');
    assert.equal(extracted, first.word);
  }

  for (const h of HANGAROO_BANK) {
    assert.match(h.answer, /^[A-Z]+$/, `Hangaroo answer ${h.answer} must be pure A-Z`);
  }
});

test('3D Avatar shop catalog migrates all legacy items, validates purchases, equip rules, and colors', async () => {
  const { AVATAR_ITEMS } = await import('../data/avatar3dCatalog.ts');

  const all3dIds = new Set(
    Object.values(AVATAR_ITEMS)
      .flat()
      .map((item) => item.id)
  );

  for (const [legacyId, targetId] of Object.entries(LEGACY_TO_3D_ITEM_MAP)) {
    assert.ok(
      all3dIds.has(targetId),
      `Legacy ID ${legacyId} -> ${targetId} must exist in AVATAR_ITEMS`
    );
  }

  const migrated = migrateLegacyOwnedItems([
    'uniform_1',
    'amariel_2',
    'rambut_ex_3',
    'acc_3',
    'acc_9',
  ]);
  assert.deepEqual(migrated, ['bx1', 'tx_salju', 'rx3', 'kx1', 'px_surya']);

  const migrated2dAvatar = migrateLegacyAvatarConfig({
    hairStyle: 'rambut_ex_1',
    skinTone: 'skin_3',
    shirtStyle: 'uniform_2',
    pantsStyle: 'pants_4',
    accessory: 'amariel_1',
  });
  assert.equal(migrated2dAvatar.outfit.rambut, 'rx1');
  assert.equal(migrated2dAvatar.outfit.kulit, 's3');
  assert.equal(migrated2dAvatar.outfit.baju, 'bx2');
  assert.equal(migrated2dAvatar.outfit.celana, 'c4');
  assert.equal(migrated2dAvatar.outfit.punggung, 'px1');

  let progress = createDefaultProgress('2026-12-03');
  progress = { ...progress, coins: 120 };

  const targetItem = AVATAR_ITEMS.punggung.find((i) => i.id === 'px1')!;
  const blockedEquip = equipAvatarItem(progress, 'punggung', targetItem.id, true);
  assert.equal(blockedEquip.ok, false);

  const tooPoor = purchaseAvatarItem(progress, {
    id: targetItem.id,
    price: targetItem.price,
    slot: targetItem.slot,
  });
  assert.equal(tooPoor.ok, false);

  const affordableItem = AVATAR_ITEMS.kepala.find((i) => i.id === 'kx1')!;
  const bought = purchaseAvatarItem(
    { ...progress, coins: affordableItem.price + 10 },
    { id: affordableItem.id, price: affordableItem.price, slot: affordableItem.slot }
  );
  assert.equal(bought.ok, true);
  assert.equal(bought.next.coins, 10);
  assert.ok(bought.next.ownedItems.includes(affordableItem.id));
  assert.equal(bought.next.avatar.outfit.kepala, affordableItem.id);

  const colored = setAvatarColor(bought.next, 'rambut', '#e11d48');
  assert.equal(colored.avatar.colors.rambut, '#e11d48');

  assert.equal(migrated2dAvatar.colors.faceStyle, 'normal');
  assert.equal(migrated2dAvatar.colors.faceGender, 'female');
  const emoticonStyled = setAvatarColor(colored, 'faceStyle', 'emoticon');
  assert.equal(emoticonStyled.avatar.colors.faceStyle, 'emoticon');
  const invalidStyled = setAvatarColor(emoticonStyled, 'faceStyle', 'unknown');
  assert.equal(invalidStyled.avatar.colors.faceStyle, 'normal');
  const maleFaced = setAvatarColor(colored, 'faceGender', 'male');
  assert.equal(maleFaced.avatar.colors.faceGender, 'male');
  const invalidGender = setAvatarColor(maleFaced, 'faceGender', 'robot');
  assert.equal(invalidGender.avatar.colors.faceGender, 'female');

  for (const id of ['r6', 'r7', 'r8', 'r9']) {
    const found = AVATAR_ITEMS.rambut.find((r) => r.id === id);
    assert.ok(found, `Free hair ${id} must exist in AVATAR_ITEMS.rambut`);
    assert.equal(found.price, 0);
  }
  for (const id of [
    'rx5', 'rx6', 'rx7', 'rx8', 'rx9', 'rx10', 'rx11',
    'rx12', 'rx13', 'rx14', 'rx15', 'rx16', 'rx17', 'rx18', 'rx19', 'rx20',
  ]) {
    const found = AVATAR_ITEMS.rambut.find((r) => r.id === id);
    assert.ok(found, `Exclusive hair ${id} must exist in AVATAR_ITEMS.rambut`);
    assert.equal(found.exclusive, true);
    assert.ok(found.fixedColor, `${id} should have fixedColor`);
    assert.ok(found.price >= 75 && found.price <= 150, `${id} price must fit economy`);
  }
  assert.equal(
    AVATAR_ITEMS.rambut.filter((r) => r.id.startsWith('rx1') && Number(r.id.slice(2)) >= 12).every((r) => !/afro/i.test(r.name)),
    true,
    'Male hairstyles batch must exclude Afro hairstyle'
  );

  const newOutfitIds = ['bx5', 'bx6', 'bx7', 'bx8', 'bx9'];
  for (const id of newOutfitIds) {
    const found = AVATAR_ITEMS.baju.find((b) => b.id === id);
    assert.ok(found, `Outfit ${id} must exist in AVATAR_ITEMS.baju`);
    assert.equal(found.exclusive, true);
    assert.ok(found.price >= 75 && found.price <= 200, `${id} price must match coin economy`);
  }
  const armorItem = AVATAR_ITEMS.baju.find((b) => b.id === 'bx9')!;
  const boughtArmor = purchaseAvatarItem(
    { ...progress, coins: armorItem.price },
    { id: armorItem.id, price: armorItem.price, slot: armorItem.slot }
  );
  assert.equal(boughtArmor.ok, true);
  assert.equal(boughtArmor.next.coins, 0);
  assert.equal(boughtArmor.next.avatar.outfit.baju, 'bx9');
});

test('topic awards, coin reset dates, PSAS scoring keys, and quiz rewards work deterministically', () => {
  const base = {
    ...createDefaultProgress('2026-11-30'),
    coins: 350,
    totalEarned: 350,
    ownedItems: ['bx1'],
  };

  assert.equal(getLocalDateKey(new Date(2026, 11, 1, 10, 0, 0)), '2026-12-01');

  const resetDec1 = applyCoinResetForDate(base, '2026-12-01');
  assert.equal(resetDec1.coins, 0);
  assert.deepEqual(resetDec1.ownedItems, ['bx1']);

  const laterDec1 = applyCoinResetForDate({ ...resetDec1, coins: 24 }, '2026-12-01');
  assert.equal(laterDec1.coins, 24);

  const dec3 = applyCoinResetForDate(base, '2026-12-03');
  assert.equal(dec3.coins, 350);

  const firstTopic = awardTopicCompletion(createDefaultProgress('2026-12-03'), 'pkn_bab1', 100);
  assert.equal(firstTopic.isFirstTime, true);
  assert.equal(firstTopic.coinsAwarded, TOPIC_COMPLETION_COINS);
  assert.equal(firstTopic.next.coins, TOPIC_COMPLETION_COINS);

  const repeatTopic = awardTopicCompletion(firstTopic.next, 'pkn_bab1', 100);
  assert.equal(repeatTopic.isFirstTime, false);
  assert.equal(repeatTopic.coinsAwarded, 0);

  assert.equal(makePsasScoreKey('fiqih', 'wni_sulit'), 'fiqih:wni_sulit');
  assert.deepEqual(evaluatePsasScore(12, 12), {
    score: 100,
    passed: true,
    bonusCoins: 15,
  });
  assert.deepEqual(evaluatePsasScore(6, 12), {
    score: 50,
    passed: false,
    bonusCoins: 0,
  });
  assert.equal(calcQuizReward(true, 3), 4);
  assert.equal(calcQuizReward(false, 3), 0);
});
