# Firebase trusted activity backend

This package contains callable Cloud Functions for server-issued activity sessions and verified XP rewards.

## Security model
- Question selection and answer keys are read from server-side copies of the activity banks.
- `startActivitySession` returns questions without correct answers and stores the answer key in the named Firestore database.
- The client starts a session using IDs from the displayed quiz, chapter checkpoint, or PSAS set. The backend verifies every ID against its server-side bank and stores the official answer key privately.
- `submitActivitySession` accepts only question IDs and selected answer text. The server validates the full answer set, expiry, ownership, and one-time use in a Firestore transaction.
- XP is calculated only on the server: +2 per correct response (each bank question can award this once per account); a perfect chapter checkpoint adds +10 once per chapter; a completed PSAS adds +10 once per subject/level and a perfect PSAS adds another +15 once per subject/level.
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
The web client now submits chapter checkpoint, Arena quiz, and PSAS answers to these callable functions after a student signs in. XP changes are written by Admin SDK to `users/{uid}` and `leaderboard/{uid}`; the leaderboard collection is read-only to clients.

Cloud coin balance, trusted avatar purchases, migration of local coins/owned items, and the leaderboard display UI are not implemented yet. Existing coin rewards remain local-only. Never accept client-submitted coin balances, coin rewards, or purchase prices as cloud data.
