# Firebase trusted activity backend

This package contains callable Cloud Functions for server-issued activity sessions and verified XP rewards.

## Security model
- Question selection and answer keys are read from server-side copies of the activity banks.
- `startActivitySession` returns questions without correct answers and stores the answer key in the named Firestore database.
- `submitActivitySession` accepts only question IDs and selected option indexes. The server validates the full answer set, expiry, ownership, and one-time use in a Firestore transaction.
- XP is calculated only on the server: +2 per correct response; a perfect chapter checkpoint adds +10; a completed PSAS adds +10 and a perfect PSAS adds another +15.
- Client-submitted XP, coins, scores, or purchase prices are never trusted.
- Sessions expire after 20 minutes and each account may have at most three open sessions.

## Deploy
From the repository root, install dependencies in `functions/`, then run:
```sh
cd functions
npm install
npm run build
cd ..
firebase deploy --only functions,firestore:rules
```

The project must be configured for Firebase project `edu-play-kelas5`, and the named Firestore database ID `leaderboard` must already exist in that project. The Cloud Functions service identity needs access to that database.

## Client integration still required
The web client must call these functions through Firebase Functions SDK and render returned question sets. It must stop granting XP locally. Existing local coin rewards are not migrated by this backend yet; do not use client-provided coin values for cloud balance or purchases. The leaderboard reads `leaderboard/{uid}` documents and must never allow client writes.
