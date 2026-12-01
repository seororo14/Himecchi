/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Coins, Sparkles } from 'lucide-react';
import { ArenaGame } from './components/ArenaGame';
import { AvatarStudio } from './components/AvatarStudio';
import { MateriHub } from './components/MateriHub';
import { Navbar } from './components/Navbar';
import { SimulasiLab } from './components/SimulasiLab';
import { SimulasiPsas } from './components/SimulasiPsas';
import { ACCESSORY_CATALOG, DEFAULT_AVATAR } from './data/avatarCatalog';
import type {
  AccessoryItem,
  AppTab,
  AvatarConfig,
  PsasLevel,
  StudentProgress,
  TopicId,
} from './types/app';
import {
  equipAccessoryInAvatar,
  isPsasUnlocked,
  purchaseAccessory,
} from './utils/gameLogic';
import { Suara } from './utils/soundEngine';

const STORAGE_KEY = 'ipas5_petualangan_v1';

const INITIAL_PROGRESS: StudentProgress = {
  studentName: 'Bima',
  coins: 60,
  completedTopics: [],
  completedSimChallenges: [],
  ownedAccessories: [],
  avatar: DEFAULT_AVATAR,
  bestPsasScores: {},
  gamesPlayed: 0,
  totalCorrectAnswers: 0,
  soundEnabled: true,
};

function loadProgress(): StudentProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
      avatar: {
        ...DEFAULT_AVATAR,
        ...(parsed.avatar ?? {}),
      },
      completedTopics: Array.isArray(parsed.completedTopics)
        ? parsed.completedTopics
        : [],
      completedSimChallenges: Array.isArray(parsed.completedSimChallenges)
        ? parsed.completedSimChallenges
        : [],
      ownedAccessories: Array.isArray(parsed.ownedAccessories)
        ? parsed.ownedAccessories
        : [],
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<StudentProgress>(loadProgress);
  const [activeTab, setActiveTab] = useState<AppTab>('materi');
  const [activeSimId, setActiveSimId] = useState<string>('lurus');
  const [materiTopicId, setMateriTopicId] = useState<TopicId>('bab7_a');
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    Suara.setEnabled(progress.soundEnabled);
  }, [progress.soundEnabled]);

  const showToast = (text: string) => {
    const id = Date.now();
    setToast({ id, text });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3200);
  };

  const psasUnlocked = isPsasUnlocked(progress.completedTopics);

  const handleEarnCoins = (
    coins: number,
    reason: string,
    isCorrect?: boolean
  ) => {
    setProgress((prev) => ({
      ...prev,
      coins: prev.coins + coins,
      gamesPlayed: prev.gamesPlayed + 1,
      totalCorrectAnswers:
        prev.totalCorrectAnswers + (isCorrect ? 1 : 0),
    }));
    showToast(reason);
  };

  const handleCompleteTopic = (topicId: TopicId, bonusCoins: number) => {
    setProgress((prev) => {
      if (prev.completedTopics.includes(topicId)) {
        return prev;
      }
      showToast(`Topik selesai! +${bonusCoins} Koin Avatar!`);
      return {
        ...prev,
        coins: prev.coins + bonusCoins,
        completedTopics: [...prev.completedTopics, topicId],
        totalCorrectAnswers: prev.totalCorrectAnswers + 2,
      };
    });
  };

  const handleCompleteSimChallenge = (
    challengeId: string,
    rewardCoins: number
  ) => {
    setProgress((prev) => {
      if (prev.completedSimChallenges.includes(challengeId)) {
        return prev;
      }
      showToast(`Analisis simulasi benar! +${rewardCoins} Koin Avatar!`);
      return {
        ...prev,
        coins: prev.coins + rewardCoins,
        completedSimChallenges: [...prev.completedSimChallenges, challengeId],
        totalCorrectAnswers: prev.totalCorrectAnswers + 1,
      };
    });
  };

  const handleFinishPsas = (
    level: PsasLevel,
    score: number,
    rewardCoins: number
  ) => {
    setProgress((prev) => {
      const prevBest = prev.bestPsasScores[level] ?? 0;
      return {
        ...prev,
        coins: prev.coins + rewardCoins,
        bestPsasScores: {
          ...prev.bestPsasScores,
          [level]: Math.max(prevBest, score),
        },
      };
    });
    showToast(`Simulasi PSAS selesai! Nilai ${score}, +${rewardCoins} Koin!`);
  };

  const handleBuyAccessory = (item: AccessoryItem) => {
    setProgress((prev) => {
      const result = purchaseAccessory(prev, item, ACCESSORY_CATALOG);
      if (!result.ok) {
        showToast(result.reason);
        return prev;
      }
      showToast(`Berhasil membeli & memasang ${item.name}!`);
      return result.next;
    });
  };

  const handleToggleAccessory = (item: AccessoryItem) => {
    setProgress((prev) => ({
      ...prev,
      avatar: equipAccessoryInAvatar(prev.avatar, item, ACCESSORY_CATALOG),
    }));
  };

  const handleUpdateAvatar = (nextAvatar: AvatarConfig) => {
    setProgress((prev) => ({
      ...prev,
      avatar: nextAvatar,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#152440]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        coins={progress.coins}
        psasUnlocked={psasUnlocked}
        soundEnabled={progress.soundEnabled}
        onToggleSound={() =>
          setProgress((p) => ({ ...p, soundEnabled: !p.soundEnabled }))
        }
        avatar={progress.avatar}
        studentName={progress.studentName}
      />

      {/* Toast Notification */}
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
            completedTopics={progress.completedTopics}
            onCompleteTopic={handleCompleteTopic}
            onOpenSimulation={(simId) => {
              setActiveSimId(simId);
              setActiveTab('simulasi');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenPsas={() => {
              setActiveTab('psas');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenArena={() => {
              setActiveTab('arena');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'simulasi' && (
          <SimulasiLab
            activeSimId={activeSimId}
            onSelectSim={setActiveSimId}
            completedSimChallenges={progress.completedSimChallenges}
            onCompleteChallenge={handleCompleteSimChallenge}
          />
        )}

        {activeTab === 'arena' && (
          <ArenaGame
            avatar={progress.avatar}
            onEarnCoins={handleEarnCoins}
            onJumpToSimAnalysis={() => {
              setActiveTab('simulasi');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'psas' && (
          <SimulasiPsas
            completedTopics={progress.completedTopics}
            bestPsasScores={progress.bestPsasScores}
            onGoToTopic={(topicId) => {
              setMateriTopicId(topicId);
              setActiveTab('materi');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onFinishPsas={handleFinishPsas}
          />
        )}

        {activeTab === 'avatar' && (
          <AvatarStudio
            studentName={progress.studentName}
            onChangeName={(studentName) =>
              setProgress((p) => ({ ...p, studentName }))
            }
            avatar={progress.avatar}
            onUpdateAvatar={handleUpdateAvatar}
            coins={progress.coins}
            ownedAccessories={progress.ownedAccessories}
            onBuyAccessory={handleBuyAccessory}
            onToggleAccessory={handleToggleAccessory}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white/80 py-5 px-4 text-center text-xs font-semibold text-slate-500">
        Petualangan IPAS Kelas 5 • Sumber Materi: Buku IPAS Kelas V (Bab 7 &amp;
        Bab 8) &amp; Bank Soal PSAS IPA Semester Ganjil Kelas 5
      </footer>
    </div>
  );
}
