import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  type Unsubscribe,
  collection,
  limit,
  orderBy,
  query,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db } from './config';
import type { AvatarConfig, StudentProgress, TopicId, PsasScoreKey } from '../types/app';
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
  totalCoinsEarned?: number;
  ownedItems?: string[];
  unlockedAchievements?: string[];
  updatedAt?: unknown;
}

/** Deliberately excludes client-controlled coins, XP and purchased-item ownership. */
export type CloudLearningProgress = Pick<
  StudentProgress,
  'completedTopics' | 'topicScores' | 'bestPsasScores' | 'gamesPlayed' | 'avatar'
> & { ownedItems: string[]; coins: number; totalEarned: number };

function requireDb() {
  if (!db) throw new Error('Firebase belum dikonfigurasi.');
  return db;
}

export async function ensureStudentProfile(user: User): Promise<void> {
  const profileRef = doc(requireDb(), 'users', user.uid);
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
    totalCoinsEarned: 0,
    ownedItems: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function loadStudentProgress(uid: string): Promise<CloudLearningProgress | null> {
  const [snapshot, userSnapshot] = await Promise.all([
    getDoc(doc(requireDb(), 'progress', uid)),
    getDoc(doc(requireDb(), 'users', uid)),
  ]);
  if (!snapshot.exists()) return null;
  const data = snapshot.data();
  const userData = userSnapshot.data();
  return {
    completedTopics: Array.isArray(data.completedTopics) ? data.completedTopics as TopicId[] : [],
    topicScores: (data.topicScores ?? {}) as Partial<Record<TopicId, number>>,
    bestPsasScores: (data.bestPsasScores ?? {}) as Partial<Record<PsasScoreKey, number>>,
    gamesPlayed: Number.isFinite(data.gamesPlayed) ? data.gamesPlayed : 0,
    avatar: (data.avatar ?? createDefaultProgress().avatar) as AvatarConfig,
    ownedItems: Array.isArray(userData?.ownedItems) ? userData.ownedItems as string[] : [],
    coins: Number(userData?.coins ?? 0),
    totalEarned: Number(userData?.totalCoinsEarned ?? 0),
  };
}

export async function saveStudentProgress(uid: string, progress: StudentProgress): Promise<void> {
  const cloudProgress: Omit<CloudLearningProgress, 'ownedItems' | 'coins' | 'totalEarned'> = {
    completedTopics: progress.completedTopics,
    topicScores: progress.topicScores,
    bestPsasScores: progress.bestPsasScores,
    gamesPlayed: progress.gamesPlayed,
    avatar: progress.avatar,
  };
  await setDoc(doc(requireDb(), 'progress', uid), {
    ...cloudProgress,
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export function watchStudentProfile(
  uid: string,
  callback: (profile: StudentProfile | null) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  return onSnapshot(
    doc(requireDb(), 'users', uid),
    (snapshot) => callback(snapshot.exists() ? snapshot.data() as StudentProfile : null),
    (error) => onError?.(error)
  );
}

export function watchLeaderboard(
  callback: (rows: StudentProfile[]) => void,
  onError?: (error: Error) => void,
  metric: 'xp' | 'coins' = 'xp'
): Unsubscribe {
  const rankingQuery = metric === 'xp'
    ? query(collection(requireDb(), 'leaderboard'), orderBy('xp', 'desc'), orderBy('totalScore', 'desc'), limit(100))
    : query(collection(requireDb(), 'leaderboard'), orderBy('coins', 'desc'), limit(100));
  return onSnapshot(
    rankingQuery,
    (snapshot) => callback(snapshot.docs.map((item) => item.data() as StudentProfile)),
    (error) => onError?.(error)
  );
}

export async function loadStudentEconomy(uid: string): Promise<{coins:number;totalEarned:number;ownedItems:string[]}> {
  const snapshot = await getDoc(doc(requireDb(), 'users', uid));
  const data = snapshot.data();
  return {
    coins:Number(data?.coins ?? 0),
    totalEarned:Number(data?.totalCoinsEarned ?? 0),
    ownedItems:Array.isArray(data?.ownedItems) ? data.ownedItems as string[] : [],
  };
}
