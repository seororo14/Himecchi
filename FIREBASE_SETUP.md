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

The current cloud progress record stores completed topics, topic scores, best PSAS scores, games played, achievements, and avatar configuration. Coin balance and purchased-item ownership remain local for now. They will be synchronized only after trusted Cloud Functions validate rewards and purchases.

## 5. Install and verify

The branch includes a GitHub Actions workflow to install Firebase, refresh `bun.lock`, run TypeScript checks, and build the production bundle. Check the Actions tab and PR checks before merging.

Do not merge/deploy this draft as a complete leaderboard/economy implementation. The leaderboard UI and trusted reward backend are still pending.
