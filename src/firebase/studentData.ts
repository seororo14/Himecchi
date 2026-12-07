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
  updatedAt?: unknown;
}

/** Deliberately excludes client-controlled coins, XP and purchased-item ownership. */
export type CloudLearningProgress = Pick<
  StudentProgress,
  'completedTopics' | 'topicScores' | 'bestPsasScores' | 'gamesPlayed' | 'unlockedAchievements' | 'avatar'
>;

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
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function loadStudentProgress(uid: string): Promise<CloudLearningProgress | null> {
  const snapshot = await getDoc(doc(requireDb(), 'progress', uid));
  if (!snapshot.exists()) return null;
  const data = snapshot.data();
  return {
    completedTopics: Array.isArray(data.completedTopics) ? data.completedTopics as TopicId[] : [],
    topicScores: (data.topicScores ?? {}) as Partial<Record<TopicId, number>>,
    bestPsasScores: (data.bestPsasScores ?? {}) as Partial<Record<PsasScoreKey, number>>,
    gamesPlayed: Number.isFinite(data.gamesPlayed) ? data.gamesPlayed : 0,
    unlockedAchievements: Array.isArray(data.unlockedAchievements) ? data.unlockedAchievements as string[] : [],
    avatar: (data.avatar ?? createDefaultProgress().avatar) as AvatarConfig,
  };
}

export async function saveStudentProgress(uid: string, progress: StudentProgress): Promise<void> {
  const cloudProgress: CloudLearningProgress = {
    completedTopics: progress.completedTopics,
    topicScores: progress.topicScores,
    bestPsasScores: progress.bestPsasScores,
    gamesPlayed: progress.gamesPlayed,
    unlockedAchievements: progress.unlockedAchievements,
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
  onError?: (error: Error) => void
): Unsubscribe {
  const { collection, limit, orderBy, query } = firestoreQueryApi;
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

import * as firestoreQueryApi from 'firebase/firestore';
