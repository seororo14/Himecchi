import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  type Unsubscribe,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db } from './config';
import type { AvatarConfig, StudentProgress } from '../types/app';
import { createDefaultProgress } from '../utils/gameLogic';

export interface StudentProfile {
  uid: string;
  displayName: string;
  email: string | null;
  photoURL: string | null;
  avatar: AvatarConfig;
  coins: number;
  xp: number;
  totalScore: number;
  updatedAt?: unknown;
}

function requireDb() {
  if (!db) throw new Error('Firebase belum dikonfigurasi.');
  return db;
}

/**
 * Creates a minimal profile once. Economy and leaderboard fields are initialized
 * to zero and must only be changed by trusted server code.
 */
export async function ensureStudentProfile(user: User): Promise<void> {
  const database = requireDb();
  const profileRef = doc(database, 'users', user.uid);
  const existing = await getDoc(profileRef);
  if (existing.exists()) return;

  const initial = createDefaultProgress();
  await setDoc(profileRef, {
    uid: user.uid,
    displayName: user.displayName?.trim() || 'Siswa Kelas 5',
    email: user.email ?? null,
    photoURL: user.photoURL ?? null,
    avatar: initial.avatar,
    coins: 0,
    xp: 0,
    totalScore: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export function watchStudentProfile(
  uid: string,
  callback: (profile: StudentProfile | null) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  return onSnapshot(
    doc(requireDb(), 'users', uid),
    (snapshot) => callback(snapshot.exists() ? (snapshot.data() as StudentProfile) : null),
    (error) => onError?.(error)
  );
}

export function watchLeaderboard(
  callback: (rows: StudentProfile[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  // Ranking: XP first, then total score. A trusted backend maintains this collection.
  const { collection, limit, orderBy, query, onSnapshot } = requireFirestoreQueryApi();
  const rankingQuery = query(
    collection(requireDb(), 'leaderboard'),
    orderBy('xp', 'desc'),
    orderBy('totalScore', 'desc'),
    limit(100)
  );
  return onSnapshot(
    rankingQuery,
    (snapshot) => callback(snapshot.docs.map((item) => item.data() as StudentProfile)),
    (error) => onError?.(error)
  );
}

function requireFirestoreQueryApi() {
  return importFirestoreQueryApi;
}

import * as importFirestoreQueryApi from 'firebase/firestore';

/** Existing local progress is deliberately not overwritten during sign-in.
 * A later migration step merges it after the student confirms the account link.
 */
export function toLocalProgress(profile: StudentProfile): Partial<StudentProgress> {
  return {
    coins: profile.coins,
    avatar: profile.avatar,
  };
}
