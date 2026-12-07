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

## 2. Firebase Authentication

In Firebase Console → Authentication → Sign-in method, enable Google. Add the deployed Vercel domain to Authentication → Settings → Authorized domains.

## 3. Firestore

Publish `firestore.rules` in Firebase Console → Firestore Database → Rules.

Collections:
- `users/{uid}`: public-facing profile and server-managed ranking/economy summary.
- `progress/{uid}`: the signed-in student's saved learning progress.
- `leaderboard/{uid}`: ranking projection maintained by trusted server code.

The client is intentionally denied writes to leaderboard documents and protected economy fields. Do not loosen these rules to make client-side coin updates work. A follow-up Cloud Functions implementation must award XP/coins and update leaderboard documents after validating completed activities.

## 4. Install SDK

Run `bun add firebase` (or `npm install firebase`) and commit the generated lockfile.
