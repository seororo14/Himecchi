# Firebase trusted activity backend

This package contains callable Cloud Functions for server-issued activity sessions, verified XP/coin rewards, avatar purchases, and achievement profile showcase.

## Security model
- Question selection and answer keys are read from server-side copies of the activity banks.
- `startActivitySession` returns questions without correct answers and stores the answer key in the named Firestore database.
- The client can request a randomized practice or PSAS set by subject and difficulty; the server selects the questions and randomizes answer options. Chapter checkpoint and Arena sessions are verified against their server-side IDs. Official answer keys remain private until submission feedback is returned.
- `submitActivitySession` accepts only question IDs and selected answer text. The server validates the full answer set, expiry, ownership, and one-time use in a Firestore transaction.
- XP is calculated only on the server: +2 per correct response (each unique question can award this once per account); chapter completion adds +10 once per chapter; a completed PSAS adds +10 once per subject/level and a perfect PSAS adds another +15 once per subject/level.
- Cloud coins are awarded only from verified sessions: 1 coin per unique correct question, +10 for a first chapter completion, +5 for a passing PSAS or +8 for a perfect PSAS. The combined daily earning cap is 30 coins per account in Asia/Jakarta time.
- Coin claims are idempotent and separate from XP claims, so an XP claim created before the coin rollout does not block the first legitimate coin award.
- `purchaseAvatarItem` validates the item against the server-owned 39-item price catalogue and updates the account balance/inventory in a Firestore transaction.
- Achievement progress and ownership are computed from trusted server records. `setAchievementShowcase` verifies ownership before allowing one Title and up to three Badge IDs to be shown publicly.
- PSAS sessions require server-recorded completion claims for every chapter checkpoint in that subject.
- Client-submitted XP, coins, scores, or purchase prices are never trusted.
- Sessions expire after 20 minutes and each account may have at most three open sessions.

## Deploy
From the repository root, install dependencies in `functions/`, then run:
```sh
cd functions
npm install
npm run build
cd ..
firebase deploy --project edu-play-kelas5 --only functions,firestore:rules,firestore:indexes
```

The project must be configured for Firebase project `edu-play-kelas5`, and the named Firestore database ID `leaderboard` must already exist in that project. The Cloud Functions service identity needs access to that database.

## Client integration and remaining work
The web client now offers five active subjects, 17 chapter lessons, a 200-question mixed-format bank (40 questions per subject), practice sessions, and PSAS at three difficulty levels. Single-choice, exact-set multiple-select, and true/false answers are checked by Cloud Functions. Answer options are randomized server-side; explanations and correct answers are returned only after submission. Chapter completion rewards are granted only when all checkpoint answers are correct. XP changes are written by Admin SDK to `users/{uid}` and `leaderboard/{uid}`; the leaderboard collection is read-only to clients.

The profile page and XP/coin leaderboard UI are implemented. Ten achievement definitions for Arena mini-game completion are intentionally not awardable until matching, word-search, Hangaroo, and game-mode results have server-verifiable sessions. Those four mini-game modes do not currently add coins to signed-in cloud accounts. Existing local coin balances and owned-item lists are not automatically migrated; legacy local storage is untrusted and needs a controlled migration policy. Cloud Functions deployment, Firestore Rules publication/validation, and Preview end-to-end acceptance tests are still required. Never accept client-submitted coin balances, coin rewards, achievement ownership, or purchase prices as cloud data.
