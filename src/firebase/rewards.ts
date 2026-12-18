import { getFunctions, httpsCallable } from 'firebase/functions';
import { firebaseApp } from './config';
import type { PsasDifficulty, SubjectId, TopicId } from '../types/app';

export interface ActivityQuestion {
  id: string;
  prompt: string;
  options: string[];
  type?: 'single_choice' | 'multiple_select' | 'true_false';
}
export interface ActivitySession {
  sessionId: string;
  type: 'quiz' | 'psas' | 'chapter' | 'assessment';
  metadata: Record<string, string>;
  questions: ActivityQuestion[];
  expiresAt: number;
}
export interface ActivityAnswer {
  questionId: string;
  selectedAnswer: string;
}
export interface ActivityResult {
  correct: number;
  total: number;
  perfect: boolean;
  xpAwarded: number;
  totalXp: number;
  coinAwarded: number;
  totalCoins: number;
  totalCoinsEarned: number;
  newlyUnlockedAchievements?: string[];
  feedback?: Array<{questionId:string;correct:boolean;correctAnswer:string|string[];explanation:string}>;
  activityType: 'quiz' | 'psas' | 'chapter' | 'assessment';
  metadata: Record<string, string>;
}

function functionsClient() {
  if (!firebaseApp) throw new Error('Firebase belum dikonfigurasi.');
  return getFunctions(firebaseApp, 'asia-southeast1');
}

/** Ask the trusted backend for a question session. Answer keys are never returned. */
export async function startTrustedActivity(input:
  | { type: 'quiz'; subject: SubjectId | 'campur'; questionIds?: string[] }
  | { type: 'psas'; subject: SubjectId; difficulty: PsasDifficulty; questionIds?: string[] }
  | { type: 'chapter'; topicId: TopicId; questionIds?: string[] }
  | { type: 'assessment'; subject: SubjectId; questionIds?: string[]; mode?: 'practice' | 'psas'; difficulty?: PsasDifficulty }
): Promise<ActivitySession> {
  const call = httpsCallable<typeof input, ActivitySession>(functionsClient(), 'startActivitySession');
  const response = await call(input);
  return response.data;
}

/** Submit only question IDs and selected indexes; XP is calculated by Cloud Functions. */
export async function submitTrustedActivity(
  sessionId: string,
  answers: ActivityAnswer[]
): Promise<ActivityResult> {
  const call = httpsCallable<{ sessionId: string; answers: ActivityAnswer[] }, ActivityResult>(
    functionsClient(),
    'submitActivitySession'
  );
  const response = await call({ sessionId, answers });
  return response.data;
}

export async function saveAchievementShowcase(input: {titleId: string | null; badgeIds: string[]}): Promise<void> {
  const call = httpsCallable<typeof input, {success:boolean}>(functionsClient(), 'setAchievementShowcase');
  await call(input);
}

export async function purchaseTrustedAvatarItem(itemId: string): Promise<{coins:number;ownedItems:string[]}> {
  const input = {itemId};
  const call = httpsCallable<typeof input, {success:boolean;coins:number;ownedItems:string[];itemId:string}>(functionsClient(), 'purchaseAvatarItem');
  const response = await call(input);
  return {coins:response.data.coins,ownedItems:response.data.ownedItems};
}
