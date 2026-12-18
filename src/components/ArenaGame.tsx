import React, { useState } from 'react';
import {
  Dices,
  Gift,
  Link2,
  Search,
  Skull,
} from 'lucide-react';
import type { AvatarConfig } from '../types/app';
import type { ActivityAnswer } from '../firebase/rewards';
import { KuisBerhadiah } from './games/KuisBerhadiah';
import { SpinSoal } from './games/SpinSoal';
import { Menjodohkan } from './games/Menjodohkan';
import { CariKata } from './games/CariKata';
import { HangarooGame } from './games/HangarooGame';

export type ArenaMode = 'kuis' | 'spin' | 'jodoh' | 'carikata' | 'hangaroo';

interface ArenaGameProps {
  avatar: AvatarConfig;
  onEarnCoins: (coins: number, reason: string, isCorrect?: boolean) => void;
  onFinishQuiz?: (answers: ActivityAnswer[]) => void;
  accountMode?: boolean;
}

export const ArenaGame: React.FC<ArenaGameProps> = ({
  avatar,
  onEarnCoins,
  onFinishQuiz,
  accountMode = false,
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
      subtitle: 'Roda Koin +2 s.d. +10',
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
      <header className="space-y-1">
        <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
          Arena Gamifikasi Pendidikan Pancasila &amp; Fiqih Kelas 5
        </div>
        <h1 className="font-display text-3xl font-extrabold text-[#152440]">
          Mainkan Mini-Game &amp; Kumpulkan Koin Avatar 3D!
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
          Asah ketangkasanmu lewat 5 mini-game seru dari materi Pendidikan Pancasila
          (Bab 1–4) dan Fiqih (Bab 1–6). Kumpulkan koin hasil berlatih untuk membeli
          rambut, baju, hingga sayap legendaris di Lemari Karakter 3D!
        </p>
      </header>

      {accountMode && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Saldo koin akun hanya bertambah dari aktivitas yang divalidasi server (Kuis Berhadiah, penyelesaian bab, dan simulasi PSAS). Hadiah pada Spin, Menjodohkan, Cari Kata, dan Hangaroo belum masuk ke saldo akun sampai validasi server untuk mode tersebut tersedia.
        </div>
      )}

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

      <section aria-live="polite">
        {mode === 'kuis' && <KuisBerhadiah onEarnCoins={onEarnCoins} onFinishQuiz={onFinishQuiz} />}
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
