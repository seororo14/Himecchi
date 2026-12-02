import React from 'react';
import {
  BookOpen,
  Coins,
  FlaskConical,
  Gamepad2,
  GraduationCap,
  Lock,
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
}) => {
  const navItems: Array<{
    id: AppTab;
    label: string;
    icon: React.ReactNode;
    locked?: boolean;
  }> = [
    { id: 'materi', label: 'Materi', icon: <BookOpen className="w-4 h-4 shrink-0" /> },
    { id: 'simulasi', label: 'Simulasi', icon: <FlaskConical className="w-4 h-4 shrink-0" /> },
    { id: 'arena', label: 'Arena Game', icon: <Gamepad2 className="w-4 h-4 shrink-0" /> },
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
    { id: 'avatar', label: 'Avatar', icon: <Sparkles className="w-4 h-4 shrink-0" /> },
  ];

  const mobileLabels: Record<AppTab, string> = {
    materi: 'Materi',
    simulasi: 'Simulasi',
    arena: 'Arena',
    psas: 'PSAS',
    avatar: 'Avatar',
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-3">
        {/* Left Zone: Brand */}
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
              Petualangan IPAS
            </div>
            <div className="hidden sm:block text-xs font-bold text-slate-500 leading-none">
              Kelas 5 • Nusantara &amp; Ekonomi
            </div>
          </div>
        </button>

        {/* Center Zone: Desktop Navigation Tabs */}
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
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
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

        {/* Right Zone: Sound, Coins, Mini Avatar */}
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
            className="inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 font-extrabold text-sm tabular-nums whitespace-nowrap shrink-0"
            title="Koin hadiah untuk belanja aksesoris avatar"
          >
            <Coins className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{coins.toLocaleString('id-ID')}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelectTab('avatar')}
            title={`Profil Avatar: ${studentName}`}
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

      {/* Mobile Navigation Strip (all 5 tabs visible cleanly on 390px) */}
      <nav
        aria-label="Navigasi Mobile"
        className="md:hidden grid grid-cols-5 gap-1 px-2 py-1.5 border-t border-slate-100 bg-white/95"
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
