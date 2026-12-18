# Achievement system — PSAS Kelas 5

The canonical 50-item catalogue is in `src/data/achievements.ts`.

## Catalogue composition

- 12 Common
- 12 Rare
- 12 Epic
- 13 Legendary
- 1 Mythical

The catalogue is intentionally reward-neutral: achievements grant recognition (badge/title), not large coin payouts. This avoids recreating the previous coin-inflation problem.

## Additional 25 achievements in this expansion

### Common
- Pemanasan Arena — finish 1 Arena game.
- Pasangan Pertama — finish 1 matching game.
- Pemburu Huruf — finish 1 Cari Kata.
- Penebak Kata — finish 1 Hangaroo.
- Berani Ujian — finish 1 PSAS simulation.
- Jawaban Tepat — score 100 on one chapter evaluation.

### Rare
- Penyuka Latihan — 50 correct answers.
- Pengunjung Arena — finish 10 Arena games.
- Ahli Pasangan — finish 5 matching games.
- Pencari Kata Andal — finish 5 Cari Kata games.
- Dua Pekan Berusaha — study on 14 distinct calendar days.
- Nilai Membanggakan — score at least 90 on 5 distinct evaluations.

### Epic
- Seratus Jawaban Benar — 100 correct answers.
- Serba Bisa — finish at least one game in every Arena mode.
- Penakluk Hangaroo — finish 10 Hangaroo games.
- Tangguh Menghadapi PSAS — 10 distinct PSAS attempts scoring at least 85.
- Tiga Pekan Tekun — study on 21 distinct calendar days.
- Dua Bidang Dikuasai — at least 3 Pancasila and 3 Fiqih PSAS attempts scoring at least 85.

### Legendary
- Veteran Simulasi — 20 distinct PSAS attempts scoring at least 85.
- Bulan Pembelajar — study on 30 distinct days across at least 45 days.
- Arsitek Pengetahuan — earn 450 trusted XP.
- Presisi Ujian — score 100 on 3 distinct PSAS attempts.
- Penguasa Arena — finish every Arena mode at least 10 times.
- Penjaga Kesempurnaan — score 100 on chapter evaluations for 5 distinct chapters.
- Pilar Akademik — study on 45 distinct days across at least 90 days.

The catalogue also contains the previously proposed milestones, including the single Mythical achievement.

## Mythical — Sang Legenda Abadi

All requirements must be met:
1. Complete 100% of available chapters.
2. Score at least 95 on every chapter final evaluation.
3. Complete 20 distinct PSAS simulations with a score of at least 90 each.
4. Score 100 on at least 10 distinct PSAS simulations.
5. Be active on 30 distinct calendar days spanning at least 45 days.
6. Earn at least 500 XP through trusted server-validated learning activities.

A simulation attempt must have a unique server-created session ID. Duplicate submissions must not count.

## Profile and privacy contract

- One equipped title per student.
- Up to three equipped badges per student.
- Other signed-in students may read only the equipped title and equipped badges from the public profile.
- The owner may read their complete achievement collection, including locked achievements.
- Achievement ownership, award timestamps, and progress counters are server-owned.
- Client code must never be allowed to write arbitrary unlocked achievement IDs, active-day counts, PSAS attempt counts, XP, or coin totals.

## Implementation notes

The catalogue defines the canonical labels and requirements. Trusted Cloud Functions evaluate supported learning, XP, coin, and study-day rules and persist awards server-side. The ten game-mode achievements remain disabled until matching, word-search, Hangaroo, and game-mode results have server-verifiable telemetry. Never award them from localStorage or client-reported counters. The profile UI reads public equipped fields separately from private collection data.

This branch remains a draft; do not merge to production until backend validation, Firestore rules, profile visibility, and Preview testing are complete.

## Current implementation status

- The catalogue contains all 50 definitions.
- Trusted Cloud Functions now award achievements from verified chapter, quiz, and PSAS submissions, including XP milestones, chapter completion/mastery, evaluation scores, distinct PSAS attempts, active study dates, and chapter-score improvement.
- The profile page lets a student select one owned Title and up to three owned Badges.
- The callable validates ownership before writing `publicProfiles/{uid}`.
- Other signed-in students can read only the public showcase document; private achievement history and account details remain in the owner's `users/{uid}` document.
- Client Firestore writes to `unlockedAchievements` have been removed. Achievement ownership and progress statistics are server-owned.

The following 10 achievement types remain catalogued but are not yet awardable: Arena/matching/word-search/Hangaroo completion milestones and all-game-mode mastery. Coin-earned and coin-balance milestones are now server-validated. Chapter score improvement is also server-validated. They must remain unavailable until those mini-games have server-verifiable result submissions. Do not infer them from localStorage or client-supplied counters.

Cloud Functions have not yet been deployed, Firestore rules have not yet been published for this revision, and end-to-end Preview acceptance testing is still required. Do not merge or publish this branch until those steps are complete.

## XP threshold calibration

XP is awarded once per unique question ID, plus the one-time chapter and PSAS bonuses. The trusted reward banks contain 136 unique questions (24 Arena quiz, 72 PSAS, and 40 chapter checkpoint questions), so the theoretical upper bound is approximately 522 XP (136 × 2 XP, plus up to 100 chapter-completion XP and 150 PSAS completion/perfect bonuses). XP achievement thresholds are therefore calibrated to 100 / 200 / 350 / 450 / 500 XP. The Mythical 500 XP target requires earning nearly all available XP and is intentionally near the upper bound, but remains mathematically attainable.
