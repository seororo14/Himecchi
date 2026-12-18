/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './firebase/config';
import { signInWithGoogle, signOutStudent } from './firebase/auth';
import { ensureStudentProfile, loadStudentProgress, loadStudentEconomy, saveStudentProgress } from './firebase/studentData';
import { startTrustedActivity, submitTrustedActivity, purchaseTrustedAvatarItem, type ActivityAnswer, type ActivityResult } from './firebase/rewards';
import { Coins, Sparkles } from 'lucide-react';
import { ArenaGame } from './components/ArenaGame';
import { AvatarStudio } from './components/AvatarStudio';
import { MateriHub } from './components/MateriHub';
import { Navbar } from './components/Navbar';
import { AchievementProfile } from './components/AchievementProfile';
import { LeaderboardPage } from './components/LeaderboardPage';
import { SimulasiPsas } from './components/SimulasiPsas';
import { findAvatarItem } from './data/avatar3dCatalog';
import { ACHIEVEMENTS } from './data/achievements';
import type {
  AppTab,
  AvatarColors,
  AvatarConfig,
  AvatarShopCatalogItem,
  AvatarSlot,
  PsasDifficulty,
  StudentProgress,
  SubjectId,
  TopicId,
} from './types/app';
import {
  ALL_TOPICS,
  SUBJECT_TOPICS,
  applyCoinResetForDate,
  awardTopicCompletion,
  createDefaultProgress,
  DEFAULT_AVATAR_COLORS,
  DEFAULT_AVATAR_OUTFIT,
  equipAvatarItem,
  getLocalDateKey,
  isPsasUnlocked,
  makePsasScoreKey,
  migrateLegacyAvatarConfig,
  migrateLegacyOwnedItems,
  purchaseAvatarItem,
  setAvatarColor,
} from './utils/gameLogic';
import { Suara } from './utils/soundEngine';

const STORAGE_KEY = 'petualangan_pkn_fq_v1';
const LEGACY_APP_KEY = 'ipas5_petualangan_v1';
const LEGACY_LEMARI_KEY = 'lemariKarakter.v1';
const UI_PREF_KEY = 'petualangan_ui_v1';

interface UiPrefs {
  studentName: string;
  soundEnabled: boolean;
}

function sanitizeCloudAvatar(avatar: AvatarConfig, ownedItems: string[]): AvatarConfig {
  const outfit = { ...avatar.outfit };
  (Object.keys(DEFAULT_AVATAR_OUTFIT) as AvatarSlot[]).forEach((slot) => {
    const itemId = outfit[slot];
    if (itemId === 'none') return;
    const item = findAvatarItem(slot, itemId);
    if (!item || (item.exclusive && !ownedItems.includes(itemId))) {
      outfit[slot] = DEFAULT_AVATAR_OUTFIT[slot];
    }
  });
  return { ...avatar, outfit };
}

function loadUiPrefs(): UiPrefs {
  try {
    const raw = localStorage.getItem(UI_PREF_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UiPrefs>;
      return {
        studentName:
          typeof parsed.studentName === 'string' && parsed.studentName.trim()
            ? parsed.studentName.trim()
            : 'Siswa Kelas 5',
        soundEnabled:
          typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      };
    }
    const legacy = localStorage.getItem(LEGACY_APP_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy) as {
        studentName?: string;
        soundEnabled?: boolean;
      };
      return {
        studentName:
          typeof parsed.studentName === 'string' && parsed.studentName.trim()
            ? parsed.studentName.trim()
            : 'Siswa Kelas 5',
        soundEnabled:
          typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { studentName: 'Siswa Kelas 5', soundEnabled: true };
}

function loadInitialProgress(): {
  progress: StudentProgress;
  resetNotice: string | null;
} {
  const todayKey = getLocalDateKey();
  const base = createDefaultProgress(todayKey);

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StudentProgress>;
      const hydrated: StudentProgress = {
        ...base,
        ...parsed,
        completedTopics: Array.isArray(parsed.completedTopics)
          ? parsed.completedTopics.filter((id): id is TopicId =>
              ALL_TOPICS.includes(id as TopicId)
            )
          : [],
        ownedItems: Array.isArray(parsed.ownedItems)
          ? migrateLegacyOwnedItems(parsed.ownedItems)
          : [],
        avatar: migrateLegacyAvatarConfig(parsed.avatar),
        coinResetDatesApplied: Array.isArray(parsed.coinResetDatesApplied)
          ? parsed.coinResetDatesApplied
          : [],
      };
      const prevCoins = hydrated.coins;
      const afterReset = applyCoinResetForDate(hydrated, todayKey);
      const didReset =
        prevCoins > 0 &&
        afterReset.coins === 0 &&
        !hydrated.coinResetDatesApplied.includes(todayKey);
      return {
        progress: afterReset,
        resetNotice: didReset
          ? 'Reset koin hari ini aktif: koinmu dimulai ulang dari 0. Ayo mainkan game dan pelajari materi!'
          : null,
      };
    }

    // Migrasi otomatis dari versi IPAS 2D atau Lemari Karakter lama bila ada
    const legacyAppRaw = localStorage.getItem(LEGACY_APP_KEY);
    const legacyLemariRaw = localStorage.getItem(LEGACY_LEMARI_KEY);
    if (legacyAppRaw || legacyLemariRaw) {
      const legacyApp = legacyAppRaw ? JSON.parse(legacyAppRaw) : {};
      const legacyLemari = legacyLemariRaw ? JSON.parse(legacyLemariRaw) : {};

      const legacyOwned = [
        ...(Array.isArray(legacyApp.ownedAccessories)
          ? legacyApp.ownedAccessories
          : []),
        ...(Array.isArray(legacyLemari.owned) ? legacyLemari.owned : []),
      ];
      const migratedOwned = migrateLegacyOwnedItems(legacyOwned);
      const migratedAvatar = migrateLegacyAvatarConfig(
        legacyLemari.outfit ? legacyLemari : legacyApp.avatar
      );
      const prevCoins =
        typeof legacyApp.coins === 'number' ? Math.max(0, legacyApp.coins) : 0;

      const hydrated: StudentProgress = {
        ...base,
        coins: prevCoins,
        totalEarned: prevCoins,
        ownedItems: migratedOwned,
        avatar: migratedAvatar,
        coinResetDatesApplied: [],
      };
      const afterReset = applyCoinResetForDate(hydrated, todayKey);
      return {
        progress: afterReset,
        resetNotice:
          migratedOwned.length > 0
            ? 'Item toko avatarmu berhasil dimigrasikan ke Lemari Karakter 3D!'
            : null,
      };
    }
  } catch {
    // fallback to default
  }

  return { progress: base, resetNotice: null };
}

export default function App() {
  const [initialBoot] = useState(loadInitialProgress);
  const [progress, setProgress] = useState<StudentProgress>(initialBoot.progress);
  const [uiPrefs, setUiPrefs] = useState<UiPrefs>(loadUiPrefs);
  const [activeTab, setActiveTab] = useState<AppTab>('materi');
  const [materiTopicId, setMateriTopicId] = useState<TopicId>('bi_bab4');
  const [psasSubject, setPsasSubject] = useState<SubjectId>('bahasa_indonesia');
  const [accountUser, setAccountUser] = useState<User | null>(null);
  const [cloudReady, setCloudReady] = useState(false);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(() =>
    initialBoot.resetNotice ? { id: 1, text: initialBoot.resetNotice } : null
  );

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, setAccountUser);
  }, []);

  // Load the account's learning record once after Google sign-in. If it is a
  // first-time account, migrate the current browser's learning state without
  // deleting the original localStorage record.
  useEffect(() => {
    if (!accountUser) {
      setCloudReady(false);
      return;
    }
    let cancelled = false;
    setCloudReady(false);
    const localAtSignIn = progress;
    void (async () => {
      try {
        await ensureStudentProfile(accountUser);
        const remote = await loadStudentProgress(accountUser.uid);
        if (cancelled) return;
        if (remote) {
          setProgress((current) => ({
            ...current,
            ...remote,
            avatar: sanitizeCloudAvatar(remote.avatar, remote.ownedItems),
          }));
        } else {
          const economy = await loadStudentEconomy(accountUser.uid);
          const safeInitial = {
            ...localAtSignIn,
            ...economy,
            avatar: sanitizeCloudAvatar(localAtSignIn.avatar, economy.ownedItems),
          };
          await saveStudentProgress(accountUser.uid, safeInitial);
          if (!cancelled) setProgress((current) => ({ ...current, ...safeInitial }));
        }
        if (!cancelled) setCloudReady(true);
      } catch (error) {
        console.error('Gagal memuat data akun Firebase:', error);
        if (!cancelled) showToast('Data akun belum dapat disinkronkan. Coba muat ulang.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [accountUser]);

  // Only learning progress and avatar are synced from the browser. Coins,
  // XP and purchased-item ownership remain local until trusted reward functions
  // are deployed, so browser edits cannot write to protected economy fields.
  useEffect(() => {
    if (!accountUser || !cloudReady) return;
    const timer = window.setTimeout(() => {
      void saveStudentProgress(accountUser.uid, progress).catch((error) => {
        console.error('Gagal menyimpan progres Firebase:', error);
      });
    }, 600);
    return () => window.clearTimeout(timer);
  }, [accountUser, cloudReady, progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(UI_PREF_KEY, JSON.stringify(uiPrefs));
    } catch {
      // ignore storage errors
    }
  }, [uiPrefs]);

  useEffect(() => {
    if (!initialBoot.resetNotice) return;
    const timer = setTimeout(() => {
      setToast((current) => (current?.id === 1 ? null : current));
    }, 4500);
    return () => clearTimeout(timer);
  }, [initialBoot.resetNotice]);

  useEffect(() => {
    Suara.setEnabled(uiPrefs.soundEnabled);
  }, [uiPrefs.soundEnabled]);

  const showToast = (text: string) => {
    const id = Date.now();
    setToast({ id, text });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3200);
  };

  const announceAchievements = (ids: string[] = []) => {
    if (!ids.length) return;
    const names = ids.map((id) => ACHIEVEMENTS.find((item) => item.id === id)?.name).filter(Boolean);
    if (names.length) showToast(`Achievement baru diperoleh: ${names.join(', ')}!`);
  };

  const psasUnlocked = (Object.keys(SUBJECT_TOPICS) as SubjectId[])
    .filter((subject) => subject !== 'fiqih')
    .some((subject) => isPsasUnlocked(progress.completedTopics, subject));

  const handleEarnCoins = (coins: number, reason: string) => {
    if (accountUser) return; // Browser-only mini-game rewards are not trusted for account balances.
    setProgress((prev) => ({
      ...prev,
      coins: prev.coins + coins,
      totalEarned: prev.totalEarned + coins,
      gamesPlayed: prev.gamesPlayed + 1,
    }));
    showToast(reason);
  };

  const handleFinishQuiz = (answers: ActivityAnswer[]) => {
    if (!accountUser || !cloudReady) return;
    void (async () => {
      const session = await startTrustedActivity({
        type: 'quiz',
        subject: 'campur',
        questionIds: answers.map((answer) => answer.questionId),
      });
      const result = await submitTrustedActivity(session.sessionId, answers);
      setProgress((prev) => ({ ...prev, coins: result.totalCoins, totalEarned: result.totalCoinsEarned }));
      if (result.xpAwarded > 0) showToast(`Kuis tervalidasi! +${result.xpAwarded} XP, +${result.coinAwarded} koin.`);
      announceAchievements(result.newlyUnlockedAchievements);
    })().catch((error) => {
      console.error('Validasi XP kuis gagal:', error);
      showToast('Kuis selesai, tetapi XP belum tersinkron.');
    });
  };

  const handleCompleteTopic = (topicId: TopicId, score: number, answers: ActivityAnswer[]) => {
    setProgress((prev) => {
      const result = awardTopicCompletion(prev, topicId, score);
      if (result.isFirstTime) {
        showToast(accountUser ? 'Bab selesai! Hasil sedang divalidasi oleh server.' : `Bab selesai! +${result.coinsAwarded} Koin Avatar 3D!`);
      } else {
        showToast('Jawaban benar! Kamu sudah menguasai bab ini.');
      }
      return accountUser ? { ...result.next, coins: prev.coins, totalEarned: prev.totalEarned } : result.next;
    });
    if (accountUser && cloudReady) {
      void (async () => {
        const session = await startTrustedActivity({
          type: 'chapter',
          topicId,
          questionIds: answers.map((answer) => answer.questionId),
        });
        const result = await submitTrustedActivity(session.sessionId, answers);
        setProgress((prev) => ({ ...prev, coins: result.totalCoins, totalEarned: result.totalCoinsEarned }));
        if (result.xpAwarded > 0 || result.coinAwarded > 0) showToast(`Bab tervalidasi! +${result.xpAwarded} XP, +${result.coinAwarded} koin.`);
        announceAchievements(result.newlyUnlockedAchievements);
      })().catch((error) => {
        console.error('Validasi XP bab gagal:', error);
        showToast('Bab tersimpan, tetapi XP belum tersinkron. Silakan coba lagi nanti.');
      });
    }
  };

  const handleFinishPsas = (
    subject: SubjectId,
    level: PsasDifficulty,
    score: number,
    rewardCoins: number,
    answers: ActivityAnswer[]
  ) => {
    const key = makePsasScoreKey(subject, level);
    setProgress((prev) => {
      const prevBest = prev.bestPsasScores[key] ?? 0;
      return {
        ...prev,
        coins: accountUser ? prev.coins : prev.coins + rewardCoins,
        totalEarned: accountUser ? prev.totalEarned : prev.totalEarned + rewardCoins,
        bestPsasScores: {
          ...prev.bestPsasScores,
          [key]: Math.max(prevBest, score),
        },
      };
    });
    const label: Record<SubjectId,string> = {bahasa_indonesia:'Bahasa Indonesia',ipas:'IPAS',bahasa_inggris:'Bahasa Inggris',pai:'PAI',pancasila:'Pendidikan Pancasila',fiqih:'Fiqih'};
    showToast(accountUser ? `PSAS ${label[subject]} selesai! Nilai ${score}. Hasil sedang divalidasi.` : `PSAS ${label[subject]} selesai! Nilai ${score}, +${rewardCoins} Koin!`);
    if (accountUser && cloudReady) {
      void (async () => {
        const session = await startTrustedActivity({
          type: 'assessment',
          subject,
          mode: 'psas',
          difficulty: level,
          questionIds: answers.map((answer) => answer.questionId),
        });
        const result = await submitTrustedActivity(session.sessionId, answers);
        setProgress((prev) => ({ ...prev, coins: result.totalCoins, totalEarned: result.totalCoinsEarned }));
        if (result.xpAwarded > 0 || result.coinAwarded > 0) showToast(`PSAS tervalidasi! +${result.xpAwarded} XP, +${result.coinAwarded} koin.`);
        announceAchievements(result.newlyUnlockedAchievements);
      })().catch((error) => {
        console.error('Validasi XP PSAS gagal:', error);
        showToast('Hasil PSAS tersimpan, tetapi XP belum tersinkron.');
      });
    }
  };

  const handleBuyAvatarItem = async (item: AvatarShopCatalogItem): Promise<boolean> => {
    if (accountUser) {
      try {
        const result = await purchaseTrustedAvatarItem(item.id);
        setProgress((prev) => ({
          ...prev,
          coins: result.coins,
          ownedItems: result.ownedItems,
          avatar: { ...prev.avatar, outfit: { ...prev.avatar.outfit, [item.slot]: item.id } },
        }));
        showToast(`Berhasil membeli & memakai ${item.name}!`);
        return true;
      } catch (error) {
        console.error('Pembelian item Firebase gagal:', error);
        showToast(error instanceof Error ? error.message : 'Pembelian belum berhasil.');
        return false;
      }
    }
    const res = purchaseAvatarItem(progress, { id: item.id, price: item.price, slot: item.slot });
    if (!res.ok) {
      if (res.reason) showToast(res.reason);
      return false;
    }
    setProgress(res.next);
    showToast(`Berhasil membeli & memakai ${item.name}!`);
    return true;
  };

  const handleEquipAvatarItem = (
    slot: AvatarSlot,
    itemId: string,
    isExclusive?: boolean
  ) => {
    const item = findAvatarItem(slot, itemId);
    const mustOwn = Boolean(isExclusive ?? item?.exclusive);
    setProgress((prev) => {
      const res = equipAvatarItem(prev, slot, itemId, mustOwn);
      if (!res.ok) {
        showToast('Item eksklusif ini harus dibeli terlebih dahulu!');
        return prev;
      }
      return res.next;
    });
  };

  const handleSetAvatarColor = (
    target: keyof AvatarColors,
    hex: string | null
  ) => {
    setProgress((prev) => setAvatarColor(prev, target, hex));
  };

  const handleRandomizeAvatar = (nextAvatar: AvatarConfig) => {
    setProgress((prev) => ({
      ...prev,
      avatar: nextAvatar,
    }));
  };

  const handleResetAvatar = () => {
    setProgress((prev) => ({
      ...prev,
      avatar: {
        outfit: { ...DEFAULT_AVATAR_OUTFIT },
        colors: { ...DEFAULT_AVATAR_COLORS },
      },
    }));
    showToast('Tampilan karakter dikembalikan ke setelan awal.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#152440]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        coins={progress.coins}
        psasUnlocked={psasUnlocked}
        soundEnabled={uiPrefs.soundEnabled}
        onToggleSound={() =>
          setUiPrefs((u) => ({ ...u, soundEnabled: !u.soundEnabled }))
        }
        avatar={progress.avatar}
        studentName={accountUser?.displayName || uiPrefs.studentName}
        accountUser={accountUser ? { displayName: accountUser.displayName, photoURL: accountUser.photoURL } : null}
        onSignIn={() => {
          void signInWithGoogle().catch((error: unknown) => {
            console.error('Google sign-in gagal:', error);
            const authError = error as { code?: string; message?: string };
            const errorCode = authError?.code || 'unknown';
            const errorMessage = authError?.message || 'Tidak ada detail dari Firebase.';
            showToast(`Login Google gagal [${errorCode}]. ${errorMessage}`);
          });
        }}
        onSignOut={() => {
          void signOutStudent().catch((error) => {
            console.error('Logout gagal:', error);
            showToast('Belum berhasil keluar dari akun.');
          });
        }}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#152440] text-white border-2 border-amber-400 shadow-lg text-sm font-extrabold"
        >
          <Coins className="w-5 h-5 text-amber-400 shrink-0" />
          <span>{toast.text}</span>
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-6 sm:py-8">
        {activeTab === 'materi' && (
          <MateriHub
            key={materiTopicId}
            initialTopicId={materiTopicId}
            accountMode={Boolean(accountUser && cloudReady)}
            onAssessmentValidated={(result: ActivityResult) => {
              setProgress((prev) => ({...prev, coins:result.totalCoins, totalEarned:result.totalCoinsEarned}));
              showToast(`Latihan tervalidasi! +${result.xpAwarded} XP, +${result.coinAwarded} koin.`);
              announceAchievements(result.newlyUnlockedAchievements);
            }}
            completedTopics={progress.completedTopics}
            onCompleteTopic={handleCompleteTopic}
            onOpenPsas={(subject) => {
              setPsasSubject(subject);
              setActiveTab('psas');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenArena={() => {
              setActiveTab('game');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'game' && (
          <ArenaGame avatar={progress.avatar} onEarnCoins={handleEarnCoins} onFinishQuiz={handleFinishQuiz} accountMode={Boolean(accountUser)} />
        )}

        {activeTab === 'psas' && (
          <SimulasiPsas
            completedTopics={progress.completedTopics}
            bestPsasScores={progress.bestPsasScores}
            initialSubject={psasSubject}
            onGoToTopic={(topicId) => {
              setMateriTopicId(topicId);
              setActiveTab('materi');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onFinishPsas={handleFinishPsas}
          />
        )}

        {activeTab === 'leaderboard' && (
          accountUser ? <LeaderboardPage /> : (
            <section className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-3">
              <h1 className="text-2xl font-extrabold">Masuk untuk melihat leaderboard</h1>
              <p className="text-slate-600">Peringkat XP dan koin tersedia untuk siswa yang masuk ke akun.</p>
            </section>
          )
        )}

        {activeTab === 'profile' && (
          accountUser ? (
            <AchievementProfile uid={accountUser.uid} displayName={accountUser.displayName || 'Siswa Kelas 5'} />
          ) : (
            <section className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-3">
              <h1 className="text-2xl font-extrabold">Masuk untuk melihat Achievement</h1>
              <p className="text-slate-600">Koleksi Badge dan Title tersimpan di akun Google siswa.</p>
            </section>
          )
        )}

        {activeTab === 'avatar' && (
          <AvatarStudio
            coins={progress.coins}
            ownedItems={progress.ownedItems}
            avatar={progress.avatar}
            onBuyItem={handleBuyAvatarItem}
            onEquipItem={handleEquipAvatarItem}
            onSetColor={handleSetAvatarColor}
            onRandomizeAvatar={handleRandomizeAvatar}
            onResetAvatar={handleResetAvatar}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 px-4 text-center text-xs font-semibold text-slate-500">
        Petualangan Belajar Kelas 5 • 5 Mata Pelajaran • Lemari Karakter 3D
      </footer>
    </div>
  );
}
