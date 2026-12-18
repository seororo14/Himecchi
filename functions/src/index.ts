import { randomInt } from "node:crypto";
import { getApps, initializeApp } from "firebase-admin/app";
import { getFirestore, FieldValue, Timestamp } from "firebase-admin/firestore";
import { onCall, HttpsError, type CallableRequest } from "firebase-functions/v2/https";
import { logger } from "firebase-functions";
import { ARENA_QUIZ_BANK } from "./data/arenaQuestions";
import { PSAS_QUESTION_BANK } from "./data/psasBank";
import { ASSESSMENT_BANK_2026 } from "./data/assessmentBank2026";
import { MATERI_CHAPTERS } from "./data/materiChapters";
import { AVATAR_SHOP_ITEMS } from "./data/avatarShop";
import type { SubjectId, PsasDifficulty, TopicId } from "./types/app";

const app = getApps()[0] ?? initializeApp();
// This project uses a named Firestore database, not the default database.
const db = getFirestore(app, "leaderboard");
const REGION = "asia-southeast1";
const SESSION_TTL_MS = 20 * 60 * 1000;
const MAX_OPEN_SESSIONS = 3;

type ActivityType = "quiz" | "psas" | "chapter" | "assessment";
type QuestionKind = "single_choice" | "multiple_select" | "true_false";
type PublicQuestion = { id: string; prompt: string; options: string[]; type?: QuestionKind };
type StoredQuestion = PublicQuestion & { correctIndex?: number; correctIndexes?: number[]; correctBoolean?: boolean; explanation?: string };

function requireUid(request: CallableRequest<unknown>): string {
  const uid = request.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Silakan masuk terlebih dahulu.");
  return uid;
}
function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function publicQuestions(rows: Array<{id:string; prompt?:string; narratives?:string[]; options:string[]; correctIndex?:number; correctIndexes?:number[]; correctBoolean?:boolean; explanation?:string; type?:QuestionKind}>): {stored:StoredQuestion[]; visible:PublicQuestion[]} {
  const stored: StoredQuestion[] = rows.map((q) => ({
    id:q.id,prompt:q.prompt ?? q.narratives?.[0] ?? "Pilih jawaban yang benar.",
    options:q.options,correctIndex:q.correctIndex,correctIndexes:q.correctIndexes,
    correctBoolean:q.correctBoolean,explanation:q.explanation,type:q.type,
  }));
  return {stored,visible:stored.map(({id,prompt,options,type})=>({id,prompt,options,type}))};
}
function validateSubject(value: unknown): SubjectId {
  if (!["bahasa_indonesia","ipas","bahasa_inggris","pai","pancasila","fiqih"].includes(String(value))) throw new HttpsError("invalid-argument","Mata pelajaran tidak valid.");
  return value as SubjectId;
}
function selectRequested<T extends {id:string}>(pool:T[], requested:unknown, expected:number): T[] {
  if (!Array.isArray(requested) || requested.length !== expected || requested.some(id=>typeof id !== "string") || new Set(requested).size !== expected) {
    throw new HttpsError("invalid-argument",`Aktivitas harus berisi tepat ${expected} soal yang unik.`);
  }
  const byId = new Map(pool.map(item=>[item.id,item]));
  const selected = requested.map(id=>byId.get(id as string));
  if (selected.some(item=>!item)) throw new HttpsError("invalid-argument","Terdapat soal yang tidak termasuk bank soal resmi.");
  return selected as T[];
}
function validateDifficulty(value: unknown): PsasDifficulty {
  if (value !== "mudah" && value !== "sedang" && value !== "wni_sulit") throw new HttpsError("invalid-argument","Level PSAS tidak valid.");
  return value;
}


function jakartaDayKey(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).format(date);
}

type AchievementStats = {
  activeDays: string[];
  completedTopics: string[];
  chapterScores: Record<string, number>;
  chapterAttempts: Array<{sessionId:string;topicId:string;score:number}>;
  psasAttempts: Array<{sessionId:string;score:number;subject:string;perfect:boolean}>;
  correctAnswers: number;
};

function evaluateServerAchievements(stats: AchievementStats, xp: number, coins: number, lifetimeCoins: number): string[] {
  const days = [...new Set(stats.activeDays)].sort();
  const activeChapters = MATERI_CHAPTERS.filter(chapter=>!chapter.id.startsWith("pkn_") && !chapter.id.startsWith("fq_"));
  const chapters = new Set(stats.completedTopics);
  const psas = stats.psasAttempts;
  const psasCount = (min:number) => psas.filter(x=>x.score>=min).length;
  const perfectPsas = psas.filter(x=>x.perfect).length;
  const allScores = [...Object.values(stats.chapterScores),...psas.map(x=>x.score)];
  const scoreCount = (min:number) => allScores.filter(x=>x>=min).length;
  const perfectCount = allScores.filter(x=>x===100).length;
  const comeback = stats.chapterAttempts.some((first,index)=>first.score<75 && stats.chapterAttempts.slice(index+1).some(next=>next.topicId===first.topicId && next.score>=85));
  const allChapters = activeChapters.every(chapter=>chapters.has(chapter.id));
  const everyChapterAtLeast = (min:number) => allChapters && activeChapters.every(ch=>Number(stats.chapterScores[ch.id] ?? 0)>=min);
  const daySpan = days.length >= 2
    ? new Date(days[days.length-1]+"T00:00:00Z").getTime()-new Date(days[0]+"T00:00:00Z").getTime()
    : 0;
  const rules: Record<string,boolean> = {
    first_step: chapters.size>=1, three_chapters:chapters.size>=3,
    half_chapters:chapters.size>=Math.ceil(MATERI_CHAPTERS.length/2), all_chapters:allChapters,
    master_of_knowledge:everyChapterAtLeast(90),
    eternal_legend:everyChapterAtLeast(95) && psasCount(90)>=20 && perfectPsas>=10 && days.length>=30 && daySpan>=44*86400000 && xp>=500,
    three_study_days:days.length>=3, seven_study_days:days.length>=7, fourteen_study_days:days.length>=14,
    twenty_one_study_days:days.length>=21, thirty_study_days:days.length>=30 && daySpan>=44*86400000,
    forty_five_study_days:days.length>=45 && daySpan>=89*86400000,
    first_100_coins:lifetimeCoins>=100, '500_coin_savings':coins>=500, '1000_lifetime_coins':lifetimeCoins>=1000, '3000_lifetime_coins':lifetimeCoins>=3000,
    first_25_correct:stats.correctAnswers>=25, '50_correct_answers':stats.correctAnswers>=50,
    '100_correct_answers':stats.correctAnswers>=100,
    first_100_xp:xp>=100, '200_xp':xp>=200, '350_xp':xp>=350, '450_xp':xp>=450,
    first_psas:psas.length>=1, five_psas:psas.length>=5,
    ten_psas_85:psasCount(85)>=10, five_psas_90:psasCount(90)>=5, twenty_psas_85:psasCount(85)>=20,
    three_subject_perfect_psas:perfectPsas>=3,
    five_scores_80:scoreCount(80)>=5, five_scores_90:scoreCount(90)>=5, ten_scores_90:scoreCount(90)>=10, twenty_scores_90:scoreCount(90)>=20,
    comeback_85:comeback,
    first_perfect_answer:perfectCount>=1, five_perfect_evaluations:perfectCount>=5, ten_perfect_evaluations:perfectCount>=10,
    five_chapter_perfect:Object.values(stats.chapterScores).filter(x=>x===100).length>=5,
    all_chapters_fifteen_psas:allChapters && psas.length>=15,
    five_subject_psas:["bahasa_indonesia","ipas","bahasa_inggris","pai","pancasila"].every(subject=>psas.some(attempt=>attempt.subject===subject&&attempt.score>=85)),
  };
  return Object.entries(rules).filter(([,earned])=>earned).map(([id])=>id);
}

export const startActivitySession = onCall({region:REGION, timeoutSeconds:30}, async (request) => {
  const uid = requireUid(request);
  const type = request.data?.type as ActivityType;
  let selected: Array<{id:string;prompt?:string;narratives?:string[];options:string[];correctIndex?:number;correctIndexes?:number[];correctBoolean?:boolean;explanation?:string;type?:QuestionKind}> = [];
  let metadata: Record<string,string> = {};

  if (type === "quiz") {
    const subject = request.data?.subject === "campur" ? "campur" : validateSubject(request.data?.subject);
    const pool = subject === "campur" ? ARENA_QUIZ_BANK : ARENA_QUIZ_BANK.filter(q=>q.subject===subject);
    if (pool.length < 1) throw new HttpsError("failed-precondition","Bank kuis belum tersedia.");
    selected = request.data?.questionIds ? selectRequested(pool,request.data.questionIds,8) : shuffle(pool).slice(0,8);
    metadata = {subject};
  } else if (type === "psas") {
    const subject = validateSubject(request.data?.subject);
    const difficulty = validateDifficulty(request.data?.difficulty);
    const subjectChapters = MATERI_CHAPTERS.filter(chapter=>chapter.subject===subject);
    const chapterClaimRefs = subjectChapters.map(chapter=>db.collection("xpClaims").doc(`${uid}_bonus_chapter_${chapter.id}`));
    const chapterClaims = await db.getAll(...chapterClaimRefs);
    if (chapterClaims.some(claim=>!claim.exists)) {
      throw new HttpsError("failed-precondition","Selesaikan evaluasi semua bab pada mata pelajaran ini sebelum membuka PSAS.");
    }
    const pool = PSAS_QUESTION_BANK.filter(q=>q.subject===subject && q.difficulty===difficulty);
    if (pool.length < 1) throw new HttpsError("failed-precondition","Soal PSAS untuk pilihan ini tidak ditemukan.");
    selected = request.data?.questionIds ? selectRequested(pool,request.data.questionIds,12) : shuffle(pool).slice(0,12);
    metadata = {subject,difficulty};
  } else if (type === "assessment") {
    const subject = validateSubject(request.data?.subject);
    const mode = request.data?.mode === "psas" ? "psas" : "practice";
    const difficulty = mode === "psas" ? validateDifficulty(request.data?.difficulty ?? "sedang") : undefined;
    if (mode === "psas") {
      const subjectChapters = MATERI_CHAPTERS.filter(chapter=>chapter.subject===subject);
      const chapterClaims = await db.getAll(...subjectChapters.map(chapter=>db.collection("xpClaims").doc(`${uid}_bonus_chapter_${chapter.id}`)));
      if (chapterClaims.some(claim=>!claim.exists)) throw new HttpsError("failed-precondition","Selesaikan semua bab mata pelajaran ini sebelum membuka PSAS.");
    }
    const allSubjectQuestions = ASSESSMENT_BANK_2026.filter(question=>question.subject===subject);
    if (allSubjectQuestions.length !== 40) throw new HttpsError("failed-precondition","Bank latihan mata pelajaran belum lengkap.");
    const pool = mode === "psas" ? allSubjectQuestions.filter(question=>question.difficulty===difficulty) : allSubjectQuestions;
    let chosen: typeof allSubjectQuestions;
    if (Array.isArray(request.data?.questionIds)) {
      chosen = selectRequested(pool,request.data.questionIds,8);
    } else if (mode === "psas" && difficulty === "mudah") {
      chosen = [...shuffle(pool.filter(q=>q.type==="single_choice")).slice(0,3),...shuffle(pool.filter(q=>q.type==="true_false")).slice(0,5)];
    } else if (mode === "psas" && difficulty === "sedang") {
      chosen = [...shuffle(pool.filter(q=>q.type==="single_choice")).slice(0,5),...shuffle(pool.filter(q=>q.type==="multiple_select")).slice(0,3)];
    } else if (mode === "psas") {
      chosen = [...shuffle(pool.filter(q=>q.type==="single_choice")).slice(0,2),...shuffle(pool.filter(q=>q.type==="multiple_select")).slice(0,4),...shuffle(pool.filter(q=>q.type==="true_false")).slice(0,2)];
    } else {
      chosen = shuffle(pool).slice(0,8);
    }
    if (chosen.length !== 8) throw new HttpsError("failed-precondition","Komposisi soal untuk sesi ini belum lengkap.");
    selected = shuffle(chosen).map(question=>{
      const options = [...(question.options ?? ["Benar","Salah"])];
      if (question.type === "single_choice") {
        const order = shuffle(options.map((_,index)=>index));
        return {id:question.id,prompt:question.prompt,options:order.map(index=>options[index]),type:question.type,correctIndex:order.indexOf(question.correctOptionIndexes?.[0] ?? -1),explanation:question.explanation};
      }
      if (question.type === "multiple_select") {
        const order = shuffle(options.map((_,index)=>index));
        return {id:question.id,prompt:question.prompt,options:order.map(index=>options[index]),type:question.type,correctIndexes:(question.correctOptionIndexes ?? []).map(index=>order.indexOf(index)).sort((a,b)=>a-b),explanation:question.explanation};
      }
      return {id:question.id,prompt:question.prompt,options,type:question.type,correctBoolean:question.correctBoolean,explanation:question.explanation};
    });
    metadata = {subject,mode,...(difficulty ? {difficulty} : {})};
  } else if (type === "chapter") {
    const topicId = request.data?.topicId as TopicId;
    const chapter = MATERI_CHAPTERS.find(c=>c.id===topicId);
    if (!chapter || !Array.isArray(chapter.checkpointQuestions) || chapter.checkpointQuestions.length < 1) {
      throw new HttpsError("invalid-argument","Bab atau soal evaluasi bab tidak valid.");
    }
    const chapterQuestions = request.data?.questionIds ? selectRequested(chapter.checkpointQuestions,request.data.questionIds,chapter.checkpointQuestions.length) : shuffle(chapter.checkpointQuestions);
    selected = chapterQuestions.map(q=>({id:q.id,prompt:q.prompt,options:q.options,correctIndex:q.correctIndex,explanation:q.explanation}));
    metadata = {topicId};
  } else {
    throw new HttpsError("invalid-argument","Jenis aktivitas tidak dikenal.");
  }

  const open = await db.collection("activitySessions").where("uid","==",uid).where("status","==","open").get();
  const now = Date.now();
  const live = open.docs.filter(d => (d.get("expiresAt") as Timestamp)?.toMillis() > now);
  if (live.length >= MAX_OPEN_SESSIONS) throw new HttpsError("resource-exhausted","Terlalu banyak sesi aktif. Selesaikan sesi sebelumnya terlebih dahulu.");
  const batch = db.batch();
  for (const expired of open.docs.filter(d => !live.some(x=>x.id===d.id))) batch.update(expired.ref,{status:"expired"});
  const {stored,visible} = publicQuestions(selected);
  const ref = db.collection("activitySessions").doc();
  batch.create(ref,{uid,type,metadata,questions:stored,status:"open",createdAt:FieldValue.serverTimestamp(),expiresAt:Timestamp.fromMillis(now+SESSION_TTL_MS)});
  await batch.commit();
  return {sessionId:ref.id,type,metadata,questions:visible,expiresAt:now+SESSION_TTL_MS};
});

export const submitActivitySession = onCall({region:REGION, timeoutSeconds:30}, async (request) => {
  const uid = requireUid(request);
  const sessionId = request.data?.sessionId;
  const answers = request.data?.answers;
  if (typeof sessionId !== "string" || !/^[A-Za-z0-9]{20}$/.test(sessionId) || !Array.isArray(answers) || answers.length > 20) {
    throw new HttpsError("invalid-argument","Format jawaban tidak valid.");
  }
  const answerMap = new Map<string,string>();
  for (const item of answers) {
    if (!item || typeof item.questionId !== "string" || typeof item.selectedAnswer !== "string" || item.selectedAnswer.length > 500 || answerMap.has(item.questionId)) {
      throw new HttpsError("invalid-argument","Terdapat jawaban yang tidak valid atau duplikat.");
    }
    answerMap.set(item.questionId,item.selectedAnswer);
  }

  const sessionRef = db.collection("activitySessions").doc(sessionId);
  const result = await db.runTransaction(async tx => {
    const sessionSnap = await tx.get(sessionRef);
    if (!sessionSnap.exists) throw new HttpsError("not-found","Sesi tidak ditemukan.");
    const session = sessionSnap.data()!;
    if (session.uid !== uid) throw new HttpsError("permission-denied","Sesi ini bukan milik akun Anda.");
    if (session.status !== "open") throw new HttpsError("failed-precondition","Sesi sudah digunakan atau ditutup.");
    if ((session.expiresAt as Timestamp).toMillis() <= Date.now()) throw new HttpsError("deadline-exceeded","Waktu sesi sudah habis.");
    const questions = session.questions as StoredQuestion[];
    if (answerMap.size !== questions.length || questions.some(q=>!answerMap.has(q.id))) {
      throw new HttpsError("invalid-argument","Semua soal harus dijawab tepat satu kali.");
    }
    const isCorrect = (question:StoredQuestion):boolean => {
      const answer = answerMap.get(question.id) ?? "";
      if (question.type === "multiple_select") {
        try {
          const picked = JSON.parse(answer) as string[];
          const expected = (question.correctIndexes ?? []).map(index=>question.options[index]).sort();
          return Array.isArray(picked) && picked.length===expected.length && [...picked].sort().every((value,index)=>value===expected[index]);
        } catch { return false; }
      }
      if (question.type === "true_false") return answer === (question.correctBoolean ? "Benar" : "Salah");
      return answer === question.options[question.correctIndex ?? -1];
    };
    const correct = questions.reduce((sum,q)=>sum+(isCorrect(q)?1:0),0);
    const perfect = correct === questions.length;
    const correctQuestions = questions.filter(isCorrect);
    const feedback = questions.map(question=>({
      questionId:question.id,
      correct:isCorrect(question),
      correctAnswer:question.type==="multiple_select"
        ? (question.correctIndexes ?? []).map(index=>question.options[index])
        : question.type==="true_false" ? (question.correctBoolean ? "Benar" : "Salah")
        : (question.options[question.correctIndex ?? -1] ?? ""),
      explanation:question.explanation ?? "",
    }));
    const claimRefs = correctQuestions.map(q=>db.collection("xpClaims").doc(`${uid}_question_${q.id}`));
    const bonusClaims: Array<{key:string;amount:number}> = [];
    // Chapter completion rewards are granted only when every checkpoint answer is correct.
    if (session.type === "chapter" && perfect) bonusClaims.push({key:`chapter_${session.metadata.topicId}`,amount:10});
    const isPsasSession = session.type === "psas" || (session.type === "assessment" && session.metadata.mode === "psas");
    if (isPsasSession) {
      bonusClaims.push({key:`psas_complete_${session.metadata.subject}_${session.metadata.difficulty ?? "mixed"}`,amount:10});
      if (perfect) bonusClaims.push({key:`psas_perfect_${session.metadata.subject}_${session.metadata.difficulty ?? "mixed"}`,amount:15});
    }
    const bonusRefs = bonusClaims.map(claim=>db.collection("xpClaims").doc(`${uid}_bonus_${claim.key}`));
    const coinQuestionRefs = correctQuestions.map(q=>db.collection("coinClaims").doc(`${uid}_question_${q.id}`));
    const chapterCoinRef = session.type === "chapter"
      ? db.collection("coinClaims").doc(`${uid}_chapter_${session.metadata.topicId}`)
      : null;
    const coinClaimRefs = [...coinQuestionRefs,...(chapterCoinRef?[chapterCoinRef]:[])];
    const userRef = db.collection("users").doc(uid);
    const boardRef = db.collection("leaderboard").doc(uid);
    const statsRef = db.collection("achievementStats").doc(uid);
    // Read every XP/coin claim and stats document before writing: transaction retries cannot duplicate rewards.
    const [userSnap,boardSnap,statsSnap,...claimSnaps] = await tx.getAll(userRef,boardRef,statsRef,...claimRefs,...bonusRefs,...coinClaimRefs);
    const questionClaimSnaps = claimSnaps.slice(0,claimRefs.length);
    const bonusClaimSnaps = claimSnaps.slice(claimRefs.length,claimRefs.length+bonusRefs.length);
    const coinClaimSnaps = claimSnaps.slice(claimRefs.length+bonusRefs.length);
    let xp = 0;
    correctQuestions.forEach((question,index)=>{
      if (!questionClaimSnaps[index].exists) {
        xp += 2;
        tx.create(claimRefs[index],{uid,kind:"question",questionId:question.id,createdAt:FieldValue.serverTimestamp()});
      }
    });
    bonusClaims.forEach((claim,index)=>{
      if (!bonusClaimSnaps[index].exists) {
        xp += claim.amount;
        tx.create(bonusRefs[index],{uid,kind:"bonus",claimKey:claim.key,createdAt:FieldValue.serverTimestamp()});
      }
    });
    const previousXp = Number(userSnap.get("xp") ?? boardSnap.get("xp") ?? 0);
    const totalXp = previousXp + xp;
    const oldStats = (statsSnap.exists ? statsSnap.data() : {}) as Partial<AchievementStats>;
    const activeDays = [...new Set([...(oldStats.activeDays ?? []),jakartaDayKey()])].sort();
    const completedTopics = new Set(oldStats.completedTopics ?? []);
    const chapterScores = {...(oldStats.chapterScores ?? {})};
    const chapterAttempts = [...(oldStats.chapterAttempts ?? [])];
    const psasAttempts = [...(oldStats.psasAttempts ?? [])];
    if (session.type === "chapter") {
      if (perfect) completedTopics.add(session.metadata.topicId);
      const chapterScore = Math.round(correct/questions.length*100);
      chapterScores[session.metadata.topicId] = Math.max(Number(chapterScores[session.metadata.topicId] ?? 0),chapterScore);
      chapterAttempts.push({sessionId,topicId:session.metadata.topicId,score:chapterScore});
    }
    if (isPsasSession) psasAttempts.push({sessionId,score:Math.round(correct/questions.length*100),subject:session.metadata.subject,perfect});
    const newlyCorrectCount = correctQuestions.filter((_,i)=>!questionClaimSnaps[i].exists).length;
    const scorePercent = Math.round(correct/questions.length*100);
    const coinDate = jakartaDayKey();
    const previousDailyCoins = userSnap.get("dailyCoinDate") === coinDate ? Number(userSnap.get("dailyCoinEarned") ?? 0) : 0;
    let coinCapacity = Math.max(0,30-previousDailyCoins);
    let coinAwarded = 0;
    const coinQuestionClaimSnaps = coinClaimSnaps.slice(0,coinQuestionRefs.length);
    const chapterCoinClaimSnap = chapterCoinRef ? coinClaimSnaps[coinQuestionRefs.length] : undefined;
    // First-time chapter completion is a larger milestone; question rewards then use any remaining daily allowance.
    if (chapterCoinRef && perfect && chapterCoinClaimSnap && !chapterCoinClaimSnap.exists && coinCapacity >= 10) {
      tx.create(chapterCoinRef,{uid,kind:"chapter_completion",topicId:session.metadata.topicId,createdAt:FieldValue.serverTimestamp()});
      coinCapacity -= 10;
      coinAwarded += 10;
    }
    coinQuestionRefs.forEach((ref,index)=>{
      if (!coinQuestionClaimSnaps[index].exists && coinCapacity > 0) {
        tx.create(ref,{uid,kind:"correct_question",questionId:correctQuestions[index].id,createdAt:FieldValue.serverTimestamp()});
        coinCapacity -= 1;
        coinAwarded += 1;
      }
    });
    if (isPsasSession && scorePercent >= 75) {
      const psasCoinBonus = perfect ? 8 : 5;
      if (coinCapacity >= psasCoinBonus) {
        coinCapacity -= psasCoinBonus;
        coinAwarded += psasCoinBonus;
      }
    }
    const totalCoins = Number(userSnap.get("coins") ?? 0)+coinAwarded;
    const totalCoinsEarned = Number(userSnap.get("totalCoinsEarned") ?? 0)+coinAwarded;
    const newStats: AchievementStats = {
      activeDays, completedTopics:[...completedTopics], chapterScores, chapterAttempts, psasAttempts,
      correctAnswers:Number(oldStats.correctAnswers ?? 0)+newlyCorrectCount,
    };
    const newlyUnlocked = evaluateServerAchievements(newStats,totalXp,totalCoins,totalCoinsEarned);
    const previousUnlocked = Array.isArray(userSnap.get("unlockedAchievements")) ? userSnap.get("unlockedAchievements") as string[] : [];
    const unlockedAchievements = [...new Set([...previousUnlocked,...newlyUnlocked])];
    const previousAwardTimes = (userSnap.get("achievementAwards") ?? {}) as Record<string,unknown>;
    const newAwardTimes = Object.fromEntries(newlyUnlocked.filter(id=>!previousUnlocked.includes(id)).map(id=>[id,FieldValue.serverTimestamp()]));
    const achievementAwards = {...previousAwardTimes,...newAwardTimes};
    const displayName = String(userSnap.get("displayName") ?? userSnap.get("name") ?? "Siswa");
    const totalScore = Number(userSnap.get("totalScore") ?? boardSnap.get("totalScore") ?? 0);
    tx.update(sessionRef,{status:"submitted",submittedAt:FieldValue.serverTimestamp(),correct,total:questions.length,xpAwarded:xp,coinAwarded});
    tx.set(statsRef,{...newStats,updatedAt:FieldValue.serverTimestamp()},{merge:true});
    tx.set(userRef,{xp:totalXp,coins:totalCoins,totalCoinsEarned,dailyCoinDate:coinDate,dailyCoinEarned:previousDailyCoins+coinAwarded,unlockedAchievements,achievementAwards,updatedAt:FieldValue.serverTimestamp()},{merge:true});
    tx.set(boardRef,{uid,displayName,xp:totalXp,coins:totalCoins,totalScore,updatedAt:FieldValue.serverTimestamp()},{merge:true});
    return {correct,total:questions.length,perfect,feedback,xpAwarded:xp,totalXp,coinAwarded,totalCoins,totalCoinsEarned,newlyUnlockedAchievements:newlyUnlocked.filter(id=>!previousUnlocked.includes(id)),activityType:session.type,metadata:session.metadata};
  });
  logger.info("Activity reward granted",{uid,sessionId,xpAwarded:result.xpAwarded,type:result.activityType});
  return result;
});

/** Public showcase is updated only after checking server-owned achievement ownership. */
export const setAchievementShowcase = onCall({region:REGION, timeoutSeconds:30}, async (request) => {
  const uid = requireUid(request);
  const titleId = request.data?.titleId;
  const badgeIds = request.data?.badgeIds;
  if (!(titleId === null || typeof titleId === "string") || !Array.isArray(badgeIds) || badgeIds.length > 3 ||
      badgeIds.some((id:unknown)=>typeof id!=="string") || new Set(badgeIds).size !== badgeIds.length) {
    throw new HttpsError("invalid-argument","Pilihan Title atau Badge tidak valid.");
  }
  const userRef = db.collection("users").doc(uid);
  const profileRef = db.collection("publicProfiles").doc(uid);
  await db.runTransaction(async tx => {
    const userSnap = await tx.get(userRef);
    if (!userSnap.exists) throw new HttpsError("failed-precondition","Profil siswa belum tersedia.");
    const unlocked = new Set(Array.isArray(userSnap.get("unlockedAchievements")) ? userSnap.get("unlockedAchievements") as string[] : []);
    if (titleId !== null && !unlocked.has(titleId)) throw new HttpsError("permission-denied","Title tersebut belum diperoleh.");
    if (badgeIds.some((id:string)=>!unlocked.has(id))) throw new HttpsError("permission-denied","Badge yang dipilih belum diperoleh.");
    tx.set(profileRef,{
      uid,
      displayName:String(userSnap.get("displayName") ?? "Siswa"),
      titleId,
      badgeIds,
      updatedAt:FieldValue.serverTimestamp(),
    },{merge:true});
  });
  return {success:true};
});

/** Purchases use server-owned prices and a transaction over the account's coin balance. */
export const purchaseAvatarItem = onCall({region:REGION, timeoutSeconds:30}, async (request) => {
  const uid = requireUid(request);
  const itemId = request.data?.itemId;
  if (typeof itemId !== "string" || !Object.prototype.hasOwnProperty.call(AVATAR_SHOP_ITEMS,itemId)) {
    throw new HttpsError("invalid-argument","Barang toko tidak dikenal.");
  }
  const item = AVATAR_SHOP_ITEMS[itemId];
  const userRef = db.collection("users").doc(uid);
  const boardRef = db.collection("leaderboard").doc(uid);
  return db.runTransaction(async tx => {
    const userSnap = await tx.get(userRef);
    if (!userSnap.exists) throw new HttpsError("failed-precondition","Profil siswa belum tersedia.");
    const owned = Array.isArray(userSnap.get("ownedItems")) ? userSnap.get("ownedItems") as string[] : [];
    if (owned.includes(itemId)) throw new HttpsError("already-exists","Barang ini sudah dimiliki.");
    const balance = Number(userSnap.get("coins") ?? 0);
    if (balance < item.price) throw new HttpsError("failed-precondition",`Koin tidak cukup. Dibutuhkan ${item.price-balance} koin lagi.`);
    const nextBalance = balance-item.price;
    const nextOwned = [...owned,itemId];
    const displayName = String(userSnap.get("displayName") ?? "Siswa");
    const xp = Number(userSnap.get("xp") ?? 0);
    const totalScore = Number(userSnap.get("totalScore") ?? 0);
    tx.update(userRef,{coins:nextBalance,ownedItems:nextOwned,updatedAt:FieldValue.serverTimestamp()});
    tx.set(boardRef,{uid,displayName,xp,coins:nextBalance,totalScore,updatedAt:FieldValue.serverTimestamp()},{merge:true});
    return {success:true,coins:nextBalance,ownedItems:nextOwned,itemId};
  });
});
