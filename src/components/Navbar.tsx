import React from 'react';
import {
  BookOpen,
  Award,
  Trophy,
  Coins,
  Gamepad2,
  GraduationCap,
  Lock,
  LogIn,
  LogOut,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { AppTab, AvatarConfig } from '../types/app';
import { HumanAvatar } from './HumanAvatar';

interface NavbarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  coins: number;
  psasUnlocked: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  avatar: AvatarConfig;
  studentName: string;
  accountUser: { displayName: string | null; photoURL: string | null } | null;
  onSignIn: () => void;
  onSignOut: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  coins,
  psasUnlocked,
  soundEnabled,
  onToggleSound,
  avatar,
  studentName,
  accountUser,
  onSignIn,
  onSignOut,
}) => {
  const navItems: Array<{
    id: AppTab;
    label: string;
    icon: React.ReactNode;
    locked?: boolean;
  }> = [
    { id: 'materi', label: 'Materi', icon: <BookOpen className="w-4 h-4 shrink-0" /> },
    { id: 'game', label: 'Arena Game', icon: <Gamepad2 className="w-4 h-4 shrink-0" /> },
    {
      id: 'psas',
      label: 'Ujian PSAS',
      icon: psasUnlocked ? (
        <GraduationCap className="w-4 h-4 shrink-0" />
      ) : (
        <Lock className="w-4 h-4 shrink-0" />
      ),
      locked: !psasUnlocked,
    },
    { id: 'avatar', label: 'Avatar 3D', icon: <Sparkles className="w-4 h-4 shrink-0" /> },
    { id: 'profile', label: 'Profil', icon: <Award className="w-4 h-4 shrink-0" /> },
    { id: 'leaderboard', label: 'Leaderboard', icon: <Trophy className="w-4 h-4 shrink-0" /> },
  ];

  const mobileLabels: Record<AppTab, string> = {
    materi: 'Materi',
    game: 'Arena',
    psas: 'PSAS',
    avatar: 'Avatar',
    profile: 'Profil',
    leaderboard: 'Rank',
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectTab('materi')}
          className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer group"
        >
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-amber-400 border-2 border-amber-500 flex items-center justify-center shadow-xs group-hover:scale-105 transition">
            <Sparkles className="w-5 h-5 text-amber-950" />
          </div>
          <div>
            <div className="font-display text-base md:text-lg font-extrabold leading-tight text-[#152440] whitespace-nowrap">
              Petualangan Belajar
            </div>
            <div className="hidden sm:block text-xs font-bold text-slate-500 leading-none">
              Kelas 5 • Pancasila &amp; Fiqih
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-1.5 py-1"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                  isActive
                    ? 'bg-[#152440] text-white shadow-sm'
                    : item.locked
                    ? 'text-slate-500 hover:bg-slate-100'
                    : 'text-slate-700 hover:bg-amber-50 hover:text-[#152440]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Zone */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            title={soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
            aria-label={soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
            className="w-9 h-9 md:w-10 md:h-10 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer shrink-0 transition"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-teal-700" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          <div
            data-testid="navbar-coins"
            className="inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 font-extrabold text-sm tabular-nums whitespace-nowrap shrink-0"
            title="Koin hadiah untuk belanja aksesoris avatar 3D"
          >
            <Coins className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{coins.toLocaleString('id-ID')}</span>
          </div>

          {accountUser ? (
            <div className="flex items-center gap-1.5">
              <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-slate-600 max-w-[110px]">
                {accountUser.photoURL ? (
                  <img src={accountUser.photoURL} alt="" className="w-7 h-7 rounded-full border border-slate-200" />
                ) : null}
                <span className="truncate">{accountUser.displayName || 'Akun siswa'}</span>
              </div>
              <button type="button" onClick={onSignOut} title="Keluar dari akun" aria-label="Keluar dari akun" className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button type="button" onClick={onSignIn} className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-[#152440] text-white text-xs sm:text-sm font-extrabold hover:bg-slate-700 whitespace-nowrap">
              <LogIn className="w-4 h-4" />
              <span>Masuk Google</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onSelectTab('avatar')}
            title={`Lemari Karakter 3D: ${studentName}`}
            className="hidden md:inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-xl border border-slate-200 bg-white hover:border-amber-400 transition cursor-pointer shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-[#FAF8F2] overflow-hidden flex items-center justify-center border border-slate-200">
              <HumanAvatar avatar={avatar} size="xs" />
            </div>
            <span className="text-xs font-extrabold text-[#152440] max-w-[84px] truncate">
              {studentName}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Strip (4 tabs cleanly sized) */}
      <nav
        aria-label="Navigasi Mobile"
        className="md:hidden grid grid-cols-3 sm:grid-cols-6 gap-1 px-2 py-1.5 border-t border-slate-100 bg-white"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={`mobile-${item.id}`}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl text-[11px] font-extrabold transition cursor-pointer ${
                isActive
                  ? 'bg-[#152440] text-white shadow-xs'
                  : item.locked
                  ? 'text-slate-500 hover:bg-slate-100'
                  : 'text-slate-700 hover:bg-amber-50 hover:text-[#152440]'
              }`}
            >
              {item.icon}
              <span className="leading-none truncate max-w-full">
                {mobileLabels[item.id]}
              </span>
            </button>
          );
        })}
      </nav>
    </header>
  );
};
