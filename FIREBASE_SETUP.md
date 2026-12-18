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

The active curriculum contains five subjects and 17 selected chapters: Bahasa Indonesia (Bab 4–6), IPAS (IPA Bab 3 and 6; IPS Bab 4 and 5), Bahasa Inggris (Chapters 4–6), PAI (Bab 6–10), and Pendidikan Pancasila (Bab 3–4). The trusted backend owns a 200-question bank (40 per subject): 20 single-choice, 10 multiple-select, and 10 true/false questions per subject, including at least 10 HOTS questions. Practice and PSAS sessions select questions on the server, randomize answer options, and return no answer keys before submission. Chapter checkpoint answers are also validated against server-owned keys. XP is awarded as +2 per unique correct question, +10 for first chapter completion, +10 for completing each PSAS subject/difficulty once, and +15 for the first perfect PSAS at that subject/difficulty. Chapter completion rewards require every checkpoint answer to be correct. Achievement progress is calculated on the server.

Cloud coins are awarded only from validated quiz/chapter/PSAS sessions: +1 per unique correct question, +10 for first chapter completion, +5 for a passing PSAS attempt, or +8 for a perfect PSAS attempt. A shared cap limits cloud coin earnings to 30 per Jakarta calendar day. Avatar purchases use server-owned prices and a Firestore transaction. The browser cannot write coin balances or purchased-item ownership. Spin, matching, word search, and Hangaroo rewards do not yet add cloud coins for signed-in students.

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

The GitHub Actions workflow runs the web TypeScript check, production build, Cloud Functions TypeScript build, a 200-question bank composition check (40 per subject with all three formats and HOTS), and Firestore Rules emulator compilation. Verify the latest run on the Actions tab before merging. After deployment, test a chapter checkpoint, a mixed-format practice session, and PSAS at all three difficulty levels while signed in. Confirm single-choice, exact-set multiple-select, and true/false answers are checked by Cloud Functions; confirm XP/coins update in `users/{uid}` and `leaderboard/{uid}`, and confirm a repeated question/bonus cannot award XP twice.

The achievement catalogue contains 50 Badge/Title definitions. Forty are currently awarded by trusted backend checks for learning milestones, XP thresholds, chapter completion/scores, PSAS attempts/scores, study days, coin milestones, and chapter-score improvement. Ten Arena mini-game achievements are marked Segera aktif until those game modes have server-verifiable sessions. The profile page allows one Title and up to three Badges to be displayed publicly; the public profile document contains only those selected fields and the student's display name. The leaderboard UI shows both XP and coins.

Legacy local coin balances are not imported because browser storage is untrusted. Existing local owned items still need a controlled migration policy. Cloud Functions deployment, Firestore Rules publication/validation, and one-account Preview acceptance testing remain required before Production release.
