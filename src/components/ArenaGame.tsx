import React, { useState } from 'react';
import {
  Compass,
  Dices,
  Gift,
  Link2,
  Search,
  Skull,
} from 'lucide-react';
import { SIM_CHALLENGE_COINS } from '../utils/gameLogic';
import type { AvatarConfig } from '../types/app';
import { KuisBerhadiah } from './games/KuisBerhadiah';
import { SpinSoal } from './games/SpinSoal';
import { Menjodohkan } from './games/Menjodohkan';
import { CariKata } from './games/CariKata';
import { HangarooGame } from './games/HangarooGame';

export type ArenaMode = 'kuis' | 'spin' | 'jodoh' | 'carikata' | 'hangaroo';

interface ArenaGameProps {
  avatar: AvatarConfig;
  onEarnCoins: (coins: number, reason: string, isCorrect?: boolean) => void;
  onJumpToSimAnalysis: () => void;
}

export const ArenaGame: React.FC<ArenaGameProps> = ({
  avatar,
  onEarnCoins,
  onJumpToSimAnalysis,
}) => {
  const [mode, setMode] = useState<ArenaMode>('kuis');

  const modes: Array<{
    id: ArenaMode;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'kuis',
      title: 'Kuis Berhadiah',
      subtitle: 'Streak & Peti Koin',
      icon: <Gift className="w-5 h-5" />,
    },
    {
      id: 'spin',
      title: 'Spin Soal',
      subtitle: 'Roda Pengali 1x–3x',
      icon: <Dices className="w-5 h-5" />,
    },
    {
      id: 'jodoh',
      title: 'Menjodohkan',
      subtitle: 'Pasangkan Konsep',
      icon: <Link2 className="w-5 h-5" />,
    },
    {
      id: 'carikata',
      title: 'Cari Kata',
      subtitle: 'Kata Tersembunyi',
      icon: <Search className="w-5 h-5" />,
    },
    {
      id: 'hangaroo',
      title: 'Hangaroo',
      subtitle: 'Batas 6 Nyawa',
      icon: <Skull className="w-5 h-5" />,
    },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
            Arena Gamifikasi IPAS Bab 1, Bab 2 &amp; PSAS IPS
          </div>
          <h1 className="font-display text-3xl font-extrabold text-[#152440]">
            Mainkan Mini-Game &amp; Kumpulkan Koin Avatar!
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Semua soal bersumber langsung dari materi buku IPAS Kelas 5 Bab 1
            dan Bab 2 serta soal PSAS IPS. Tukarkan koin hasil bermainmu di Toko
            Avatar!
          </p>
        </div>

        <button
          type="button"
          onClick={onJumpToSimAnalysis}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
        >
          <Compass className="w-4 h-4" />
          Menganalisis Simulasi (+{SIM_CHALLENGE_COINS} Koin)
        </button>
      </header>

      {/* 5 Mode Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {modes.map((m) => {
          const active = m.id === mode;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`p-3.5 rounded-2xl border-2 text-left transition cursor-pointer flex items-center gap-3 ${
                active
                  ? 'border-amber-500 bg-amber-100 text-amber-950 shadow-xs'
                  : 'border-slate-200 bg-white hover:bg-amber-50/50 text-[#152440]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  active
                    ? 'bg-amber-400 text-amber-950'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {m.icon}
              </div>
              <div className="min-w-0">
                <div className="font-display text-base font-extrabold leading-tight truncate">
                  {m.title}
                </div>
                <div className="text-xs font-semibold text-slate-600 truncate">
                  {m.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Game */}
      <section aria-live="polite">
        {mode === 'kuis' && <KuisBerhadiah onEarnCoins={onEarnCoins} />}
        {mode === 'spin' && <SpinSoal onEarnCoins={onEarnCoins} />}
        {mode === 'jodoh' && <Menjodohkan onEarnCoins={onEarnCoins} />}
        {mode === 'carikata' && <CariKata onEarnCoins={onEarnCoins} />}
        {mode === 'hangaroo' && (
          <HangarooGame avatar={avatar} onEarnCoins={onEarnCoins} />
        )}
      </section>
    </div>
  );
};
