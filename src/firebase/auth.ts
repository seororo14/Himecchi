import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { auth, googleProvider, missingFirebaseVariables } from './config';

function requireAuth() {
  if (!auth) throw new Error(`Firebase belum dikonfigurasi. Variabel belum terbaca: ${missingFirebaseVariables.join(', ') || 'konfigurasi Firebase'}.`);
  return auth;
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(requireAuth(), googleProvider);
  return result.user;
}

export async function signOutStudent(): Promise<void> {
  await signOut(requireAuth());
}

export { GoogleAuthProvider };
