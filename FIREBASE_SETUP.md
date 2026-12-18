# Firebase setup for Himecchi

## 1. Environment variables

Copy `.env.example` to `.env.local` for local development and fill in the Firebase Web App values. In Vercel, add the same variables under Project Settings → Environment Variables.

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_MEASUREMENT_ID` (optional)

The Firebase Web API key is a client identifier, not an Admin SDK private key. Never put service-account JSON or private keys in Vite variables.

## 2. Authentication

In Firebase Console → Authentication → Sign-in method, enable Google. Add the deployed Vercel domain to Authentication → Settings → Authorized domains.

## 3. Firestore database and rules

This project explicitly connects to the existing named Firestore database ID `leaderboard`, not `(default)`.

In Firebase Console, open Firestore Database and select database `leaderboard`. Open its **Rules** tab, replace the rules with the contents of `firestore.rules`, and click **Publish**.

Current browser permissions are intentionally limited:
- `users/{uid}`: a student can read their own profile and update only display name/avatar.
- `progress/{uid}`: a student can read/write their learning progress and avatar.
- Browser writes to profile coins, XP, total score, purchased-item ownership, and leaderboard documents are not permitted.

## 4. Current implementation scope

Google sign-in and sign-out are wired into the navigation. On first sign-in, the app creates a student profile. It loads cloud learning progress when available; otherwise, it migrates the current browser's learning progress to Firestore without clearing localStorage.

The cloud progress record stores completed topics, topic scores, best PSAS scores, games played, and avatar configuration. Trusted Cloud Functions now validate chapter checkpoints, Arena quiz answers, and PSAS answers before awarding XP. XP claims are idempotent per question; chapter and PSAS bonuses are also one-time per chapter or PSAS level. The server updates `users/{uid}.xp` and `leaderboard/{uid}`. PSAS sessions are blocked until the backend has verified every chapter checkpoint for that subject.

Coin balance and purchased-item ownership are still local and are not yet part of the trusted economy backend. Do not treat local coins as a cloud balance or permit browser writes to coin/ownership fields.

## 5. Deploy trusted Cloud Functions

The repository now contains a Node.js 22 Cloud Functions package under `functions/`. From the repository root, select the correct Firebase project and deploy the Functions plus rules and indexes:

```sh
cd functions
npm install
npm run build
cd ..
firebase deploy --project edu-play-kelas5 --only functions,firestore:rules,firestore:indexes
```

The named Firestore database ID `leaderboard` must exist before deployment. The functions use region `asia-southeast1` and the Admin SDK connects to that named database. Never upload a service-account JSON key to GitHub or Vercel; deployment should use Firebase CLI authentication and the managed Functions service identity.

## 6. Verification and remaining work

The GitHub Actions workflow runs the web TypeScript check, production build, and Cloud Functions TypeScript build. Verify the latest run on the Actions tab before merging. After deployment, test a chapter checkpoint, a full Arena quiz, and a PSAS attempt while signed in; confirm XP changes in `users/{uid}` and `leaderboard/{uid}`, and confirm the same question/bonus cannot award XP twice.

The achievement catalogue contains 50 Badge/Title definitions. Trusted server-side achievement checks currently cover learning milestones, XP thresholds, chapter completion and scores, PSAS attempts/scores, study days, and improvement between chapter attempts. Coin and mini-game achievements remain marked as pending until those activity types are validated server-side. The profile page allows one Title and up to three Badges to be displayed publicly; the public profile document contains only those selected fields and the student's display name.\n\nThe leaderboard display UI, trusted coin earning for the four non-quiz mini-games, and controlled migration of legacy local owned items remain unfinished. Deploy Functions and Firestore rules, run Preview acceptance tests, and complete these remaining items before merging. Keep PR #1 as a draft.
