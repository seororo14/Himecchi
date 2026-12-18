import React, { useMemo, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Coins,
  Dices,
  Lock,
  RotateCcw,
  RefreshCw,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  AvatarColors,
  AvatarConfig,
  AvatarMainCategory,
  AvatarShopCatalogItem,
  AvatarSlot,
  AvatarSubCategory,
} from '../types/app';
import {
  AVATAR_ITEMS,
  AVATAR_MAIN_CATS,
  AVATAR_SUB_CATS,
  CLOTH_COLORS,
  EYE_COLORS,
  FACE_GENDERS,
  FACE_STYLES,
  findAvatarItem,
  getExclusiveItems,
  getItemRarity,
  HAIR_COLORS,
  PANTS_COLORS,
  RARITY_LABELS,
} from '../data/avatar3dCatalog';
import { DEFAULT_AVATAR_CONFIG } from '../utils/gameLogic';
import { AvatarStage3D, AvatarStage3DHandle } from './AvatarStage3D';
import { Suara } from '../utils/soundEngine';

interface AvatarStudioProps {
  coins: number;
  ownedItems: string[];
  avatar: AvatarConfig;
  onBuyItem: (item: AvatarShopCatalogItem) => boolean | Promise<boolean>;
  onEquipItem: (slot: AvatarSlot, itemId: string, isExclusive?: boolean) => void;
  onSetColor: (target: keyof AvatarColors, hex: string | null) => void;
  onRandomizeAvatar: (nextAvatar: AvatarConfig) => void;
  onResetAvatar: () => void;
}

const RARITY_STYLES = {
  langka: 'bg-sky-100 text-sky-700 border-sky-200',
  epik: 'bg-purple-100 text-purple-700 border-purple-200',
  legendaris: 'bg-amber-100 text-amber-800 border-amber-300',
};

export const AvatarStudio: React.FC<AvatarStudioProps> = ({
  coins,
  ownedItems,
  avatar,
  onBuyItem,
  onEquipItem,
  onSetColor,
  onRandomizeAvatar,
  onResetAvatar,
}) => {
  const stageRef = useRef<AvatarStage3DHandle | null>(null);
  const [mainTab, setMainTab] = useState<AvatarMainCategory>('rambut');
  const [subTab, setSubTab] = useState<AvatarSubCategory>('punggung');
  const [autoRotate, setAutoRotate] = useState(false);
  const [preview, setPreview] = useState<{
    slot: AvatarSlot;
    item: AvatarShopCatalogItem;
  } | null>(null);
  const [confirmItem, setConfirmItem] = useState<{
    slot: AvatarSlot;
    item: AvatarShopCatalogItem;
  } | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [buying, setBuying] = useState(false);

  const activeSlot: AvatarSlot = mainTab === 'aksesoris' ? subTab : mainTab;
  const exclusiveList = useMemo(() => getExclusiveItems(), []);
  const ownedExclusiveCount = useMemo(
    () => exclusiveList.filter((i) => ownedItems.includes(i.id)).length,
    [exclusiveList, ownedItems]
  );

  const slotItems = AVATAR_ITEMS[activeSlot] || [];
  const freeItems = slotItems.filter((i) => !i.exclusive);
  const exItems = slotItems.filter((i) => i.exclusive);

  const currentEquippedId =
    preview && preview.slot === activeSlot
      ? preview.item.id
      : avatar.outfit[activeSlot];

  const isOwned = (item: AvatarShopCatalogItem) =>
    !item.exclusive || ownedItems.includes(item.id);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((cur) => (cur === msg ? null : cur));
    }, 2600);
  };

  const handleSelectItem = (item: AvatarShopCatalogItem) => {
    if (!isOwned(item)) {
      setPreview({ slot: activeSlot, item });
      Suara.playTone(540, 0.08, 'sine', 0.07);
    } else {
      if (preview && preview.slot === activeSlot) {
        setPreview(null);
      }
      onEquipItem(activeSlot, item.id, item.exclusive);
      Suara.playTone(620, 0.09, 'triangle', 0.08);
    }
  };

  const handleAskBuy = () => {
    if (!preview) return;
    if (coins < preview.item.price) {
      Suara.playFeedback('wrong');
      showToast(
        `Koinmu kurang ${preview.item.price - coins} lagi! Ayo bermain di Arena Game atau selesaikan materi.`
      );
      return;
    }
    setConfirmItem(preview);
  };

  const handleConfirmBuy = async () => {
    if (!confirmItem || buying) return;
    setBuying(true);
    try {
      const ok = await onBuyItem(confirmItem.item);
      if (ok) {
        Suara.playFeedback('coin');
        setPreview(null);
        showToast(`Hore! ${confirmItem.item.name} sekarang resmi menjadi milikmu!`);
      } else {
        Suara.playFeedback('wrong');
        showToast('Pembelian dibatalkan. Periksa saldo koin dan koneksi akun.');
      }
    } finally {
      setConfirmItem(null);
      setBuying(false);
    }
  };

  const handleRandomize = () => {
    setPreview(null);
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    const pickSlot = (slot: AvatarSlot): string => {
      let candidates = (AVATAR_ITEMS[slot] || []).filter(isOwned);
      if (slot !== 'rambut' && slot !== 'kulit' && slot !== 'baju' && slot !== 'celana' && Math.random() < 0.35) {
        const noneCandidate = candidates.filter((c) => c.id === 'none');
        if (noneCandidate.length > 0) return noneCandidate[0].id;
      }
      if (candidates.length === 0) return DEFAULT_AVATAR_CONFIG.outfit[slot];
      return pick(candidates).id;
    };

    const nextAvatar: AvatarConfig = {
      outfit: {
        rambut: pickSlot('rambut'),
        kulit: pickSlot('kulit'),
        baju: pickSlot('baju'),
        celana: pickSlot('celana'),
        punggung: pickSlot('punggung'),
        kepala: pickSlot('kepala'),
        wajah: pickSlot('wajah'),
        tangan: pickSlot('tangan'),
        pinggang: pickSlot('pinggang'),
        aura: pickSlot('aura'),
      },
      colors: {
        rambut: pick(HAIR_COLORS)[0],
        baju: pick(CLOTH_COLORS)[0],
        celana: pick(PANTS_COLORS)[0],
        mata: pick(EYE_COLORS)[0],
        faceStyle: pick(FACE_STYLES).id,
        faceGender: pick(FACE_GENDERS).id,
      },
    };
    onRandomizeAvatar(nextAvatar);
    Suara.playTone(720, 0.1, 'triangle', 0.08);
  };

  const handleReset = () => {
    setPreview(null);
    onResetAvatar();
    showToast('Tampilan karakter kembali ke setelan awal.');
  };

  const handlePhoto = () => {
    stageRef.current?.takePhoto();
    Suara.playFeedback('coin');
    showToast('Foto karakter 3D sudah diunduh!');
  };

  const renderColorSection = () => {
    if (activeSlot === 'rambut') {
      const currentHair = findAvatarItem('rambut', currentEquippedId);
      return (
        <div className="border-b border-[#ece2d4] px-3.5 py-2.5">
          <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7a6f93]">
            Warna Rambut
          </p>
          {currentHair?.fixedColor ? (
            <p className="text-xs font-semibold text-[#7a6f93]">
              ✦ Rambut eksklusif memiliki warna khas istimewa.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {HAIR_COLORS.map(([hex, label]) => {
                const active =
                  avatar.colors.rambut.toLowerCase() === hex.toLowerCase();
                return (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => onSetColor('rambut', hex)}
                    aria-label={label}
                    title={label}
                    style={{ backgroundColor: hex }}
                    className={`h-7 w-7 cursor-pointer rounded-full border-2 border-white transition-transform ${
                      active
                        ? 'scale-110 ring-2 ring-[#7b5cff]'
                        : 'ring-1 ring-[#d8cebe] hover:scale-105'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      );
    }

    if (activeSlot === 'kulit') {
      const currentFaceStyle = avatar.colors.faceStyle || 'normal';
      const currentFaceGender = avatar.colors.faceGender || 'female';
      return (
        <div className="space-y-3 border-b border-[#ece2d4] px-3.5 py-2.5">
          <div>
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7a6f93]">
              Wajah Karakter
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {FACE_GENDERS.map((fg) => {
                const active = currentFaceGender === fg.id;
                return (
                  <button
                    key={fg.id}
                    type="button"
                    onClick={() => onSetColor('faceGender', fg.id)}
                    aria-pressed={active}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-left text-xs font-extrabold transition-all ${
                      active
                        ? 'border-[#7b5cff] bg-[#f4f0ff] text-[#5b3fd6]'
                        : 'border-[#ece2d4] bg-white text-[#2a2140] hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-base leading-none">{fg.icon}</span>
                    <span className="truncate">{fg.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7a6f93]">
              Gaya Wajah
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {FACE_STYLES.map((fs) => {
                const active = currentFaceStyle === fs.id;
                return (
                  <button
                    key={fs.id}
                    type="button"
                    onClick={() => onSetColor('faceStyle', fs.id)}
                    aria-pressed={active}
                    title={fs.desc}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-left text-xs font-extrabold transition-all ${
                      active
                        ? 'border-[#7b5cff] bg-[#f4f0ff] text-[#5b3fd6]'
                        : 'border-[#ece2d4] bg-white text-[#2a2140] hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-base leading-none">{fs.icon}</span>
                    <span className="truncate">{fs.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7a6f93]">
              Warna Mata
            </p>
            <div className="flex flex-wrap gap-2">
              {EYE_COLORS.map(([hex, label]) => {
                const active = avatar.colors.mata.toLowerCase() === hex.toLowerCase();
                return (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => onSetColor('mata', hex)}
                    aria-label={label}
                    title={label}
                    style={{ backgroundColor: hex }}
                    className={`h-7 w-7 cursor-pointer rounded-full border-2 border-white transition-transform ${
                      active
                        ? 'scale-110 ring-2 ring-[#7b5cff]'
                        : 'ring-1 ring-[#d8cebe] hover:scale-105'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    if (activeSlot === 'baju' || activeSlot === 'celana') {
      const currentOutfitItem =
        activeSlot === 'baju' ? findAvatarItem('baju', currentEquippedId) : undefined;
      if (currentOutfitItem?.fixedColor) {
        return (
          <div className="border-b border-[#ece2d4] px-3.5 py-2.5">
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7a6f93]">
              Warna Baju
            </p>
            <p className="text-xs font-semibold text-[#7a6f93]">
              ✦ Baju eksklusif ini memiliki desain dan warna khas tersendiri.
            </p>
          </div>
        );
      }
      const palette = activeSlot === 'baju' ? CLOTH_COLORS : PANTS_COLORS;
      const currentHex = avatar.colors[activeSlot];
      return (
        <div className="border-b border-[#ece2d4] px-3.5 py-2.5">
          <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wider text-[#7a6f93]">
            Warna {activeSlot === 'baju' ? 'Baju' : 'Celana'}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSetColor(activeSlot, null)}
              aria-label="Warna bawaan"
              title="Warna bawaan"
              style={{
                background:
                  'conic-gradient(#ff6b8b,#ffc94a,#3fb37f,#3d8bfd,#8a5cf6,#ff6b8b)',
              }}
              className={`h-7 w-7 cursor-pointer rounded-full border-2 border-white transition-transform ${
                !currentHex
                  ? 'scale-110 ring-2 ring-[#7b5cff]'
                  : 'ring-1 ring-[#d8cebe] hover:scale-105'
              }`}
            />
            {palette.map(([hex, label]) => {
              const active = currentHex?.toLowerCase() === hex.toLowerCase();
              return (
                <button
                  key={hex}
                  type="button"
                  onClick={() => onSetColor(activeSlot, hex)}
                  aria-label={label}
                  title={label}
                  style={{ backgroundColor: hex }}
                  className={`h-7 w-7 cursor-pointer rounded-full border-2 border-white transition-transform ${
                    active
                      ? 'scale-110 ring-2 ring-[#7b5cff]'
                      : 'ring-1 ring-[#d8cebe] hover:scale-105'
                  }`}
                />
              );
            })}
          </div>
        </div>
      );
    }

    return null;
  };

  const renderItemCard = (item: AvatarShopCatalogItem) => {
    const active = item.id === currentEquippedId;
    const owned = isOwned(item);
    const rarity = item.exclusive ? getItemRarity(item) : null;

    let statusLabel = '';
    if (active) statusLabel = owned ? 'Dipakai' : 'Sedang dicoba';
    else if (item.exclusive) statusLabel = owned ? 'Milikmu ✓' : `🪙 ${item.price}`;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelectItem(item)}
        aria-pressed={active}
        title={item.desc || item.name}
        className={`relative flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 px-2 py-2.5 text-center transition-all ${
          active
            ? item.exclusive
              ? 'border-amber-500 bg-amber-50 shadow-[0_3px_0_#f59e0b]'
              : 'border-[#7b5cff] bg-[#f4f0ff] shadow-[0_3px_0_#7b5cff]'
            : item.exclusive
            ? 'border-amber-200 bg-gradient-to-b from-amber-50/70 to-white hover:-translate-y-0.5 hover:shadow-sm'
            : 'border-[#ece2d4] bg-white hover:-translate-y-0.5 hover:shadow-sm'
        }`}
      >
        {item.exclusive && !owned && (
          <span className="absolute top-1.5 right-1.5 text-amber-600" aria-hidden="true">
            <Lock className="h-3.5 w-3.5" />
          </span>
        )}
        {item.fx && (
          <span className="absolute top-1.5 left-1.5 text-xs" title="Memiliki efek visual 3D">
            ✨
          </span>
        )}

        {activeSlot === 'kulit' && item.color ? (
          <span
            className="my-1 h-10 w-10 rounded-full border-2 border-white shadow ring-1 ring-slate-300"
            style={{ backgroundColor: item.color }}
          />
        ) : (
          <span className="flex h-11 items-center justify-center text-3xl leading-none">
            {item.icon}
          </span>
        )}

        <span className="line-clamp-2 text-xs font-extrabold leading-tight text-[#2a2140]">
          {item.name}
        </span>

        {rarity && (
          <span
            className={`mt-0.5 rounded-md border px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${RARITY_STYLES[rarity]}`}
          >
            {RARITY_LABELS[rarity]}
          </span>
        )}

        {statusLabel && (
          <span
            className={`mt-0.5 text-[11px] font-bold ${
              active
                ? item.exclusive
                  ? 'text-amber-700'
                  : 'text-[#7b5cff]'
                : item.exclusive && owned
                ? 'text-emerald-700'
                : 'text-[#7a6f93]'
            }`}
          >
            {statusLabel}
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="space-y-4">
      {/* Header Lemari Karakter */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#2d2366] bg-gradient-to-r from-[#1c1544] to-[#2b1f60] px-5 py-4 text-white shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 via-amber-400 to-violet-500 text-xl font-black shadow">
            ✦
          </div>
          <div>
            <h2 className="font-['Baloo_2'] text-xl font-extrabold leading-tight sm:text-2xl">
              Lemari Karakter &amp; Toko Avatar 3D
            </h2>
            <p className="text-xs font-medium text-indigo-200 sm:text-sm">
              Coba langsung item eksklusif pada model 3D sebelum membeli dengan koin belajarmu.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[#2a2140] shadow">
          <Coins className="h-5 w-5 text-amber-500" />
          <span className="font-['Baloo_2'] text-lg font-extrabold">{coins}</span>
          <span className="text-xs font-bold text-slate-500">Koin</span>
        </div>
      </div>

      {/* Main Split Stage + Panel */}
      <div className="flex flex-col overflow-hidden rounded-3xl border-2 border-[#1c1544] bg-[#120d2b] shadow-lg lg:h-[680px] lg:flex-row">
        {/* Panggung Karakter 3D */}
        <div className="relative h-[380px] shrink-0 overflow-hidden sm:h-[420px] lg:h-full lg:flex-1">
          <AvatarStage3D
            ref={stageRef}
            avatar={avatar}
            preview={preview}
            autoRotate={autoRotate}
          />

          {/* Toolbar di atas Panggung (tanpa backdrop-filter) */}
          <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              aria-pressed={autoRotate}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition-colors ${
                autoRotate
                  ? 'border-white bg-white text-[#2a2140]'
                  : 'border-white/30 bg-[#1c1544]/90 text-white hover:bg-[#2b1f60]'
              }`}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${autoRotate ? 'animate-spin' : ''}`} />
              Putar
            </button>
            <button
              type="button"
              onClick={handleRandomize}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-[#1c1544]/90 px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[#2b1f60]"
            >
              <Dices className="h-3.5 w-3.5" />
              Acak
            </button>
            <button
              type="button"
              onClick={handlePhoto}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-[#1c1544]/90 px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[#2b1f60]"
            >
              <Camera className="h-3.5 w-3.5" />
              Foto
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-[#1c1544]/90 px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-[#2b1f60]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          {/* Preview Purchase Bar */}
          {preview && (
            <div className="absolute bottom-7 left-3 right-3 z-10 mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-amber-200 bg-white px-3.5 py-2.5 shadow-xl">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-2xl">
                {preview.item.icon}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-extrabold text-[#2a2140]">
                  {preview.item.name}
                </p>
                <p className="text-xs font-bold text-slate-600">
                  <span
                    className={`mr-1.5 rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${
                      RARITY_STYLES[getItemRarity(preview.item)]
                    }`}
                  >
                    {RARITY_LABELS[getItemRarity(preview.item)]}
                  </span>
                  Sedang dicoba · 🪙 {preview.item.price} Koin
                </p>
                {preview.item.desc && (
                  <p className="mt-0.5 line-clamp-2 text-[11px] font-semibold text-slate-500">
                    {preview.item.desc}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={handleAskBuy}
                  className="cursor-pointer rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-3.5 py-2 text-xs font-extrabold text-amber-950 shadow-sm hover:brightness-105"
                >
                  Beli
                </button>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="cursor-pointer rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200"
                >
                  Lepas
                </button>
              </div>
            </div>
          )}

          <p className="pointer-events-none absolute bottom-1.5 left-0 right-0 text-center text-[11px] font-semibold text-white/60">
            Seret untuk memutar · scroll/cubit untuk zoom · ketuk karakter untuk melambai
          </p>
        </div>

        {/* Panel Koleksi & Toko */}
        <aside className="flex w-full flex-col border-t-4 border-[#1c1544] bg-[#fffaf3] lg:w-[440px] lg:border-t-0 lg:border-l-4">
          {/* Progress Koleksi Eksklusif */}
          <div className="mx-3 mt-3 rounded-2xl bg-gradient-to-r from-[#2b1f60] to-[#55309a] px-3.5 py-2.5 text-white">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="h-4 w-4 text-amber-300" />
                Koleksi Eksklusif
              </span>
              <span className="text-sm font-extrabold text-amber-300">
                {ownedExclusiveCount}/{exclusiveList.length}
              </span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-300 to-pink-400 transition-all duration-500"
                style={{
                  width: `${
                    exclusiveList.length > 0
                      ? Math.round((ownedExclusiveCount / exclusiveList.length) * 100)
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>

          {/* Main Tabs */}
          <div className="grid grid-cols-5 gap-1 px-3 pt-3 pb-1.5">
            {AVATAR_MAIN_CATS.map((cat) => {
              const active = mainTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setMainTab(cat.id)}
                  className={`flex min-w-0 cursor-pointer flex-col items-center rounded-xl border-2 px-1 py-1.5 text-[11px] font-extrabold transition-all sm:text-xs ${
                    active
                      ? 'border-[#7b5cff] bg-[#f3efff] text-[#5b3fd6] shadow-[0_3px_0_#7b5cff]'
                      : 'border-[#ece2d4] bg-white text-[#7a6f93] hover:bg-slate-50'
                  }`}
                >
                  <span className="text-lg leading-tight">{cat.icon}</span>
                  <span className="max-w-full truncate">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Sub Tabs Aksesoris */}
          {mainTab === 'aksesoris' && (
            <div className="flex flex-wrap gap-1 px-3 py-1">
              {AVATAR_SUB_CATS.map((sub) => {
                const active = subTab === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSubTab(sub.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold transition-colors ${
                      active
                        ? 'bg-[#2a2140] text-white'
                        : 'text-[#7a6f93] hover:bg-[#ece2d4]/50'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Warna */}
          {renderColorSection()}

          {/* Grid Item */}
          <div className="grid flex-1 grid-cols-3 gap-2.5 overflow-y-auto p-3 content-start">
            <div className="col-span-full text-xs font-extrabold uppercase tracking-wide text-[#2a2140]">
              {activeSlot === 'kulit' ? 'Warna Kulit' : 'Koleksi Dasar (Gratis)'}
            </div>
            {freeItems.map(renderItemCard)}

            {exItems.length > 0 && (
              <>
                <div className="col-span-full mt-2 flex items-baseline gap-1.5 text-xs font-extrabold text-amber-800">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  <span>Eksklusif Toko</span>
                  <span className="font-semibold text-[#7a6f93]">
                    · bisa dicoba dulu di karakter
                  </span>
                </div>
                {exItems.map(renderItemCard)}
              </>
            )}
          </div>
        </aside>
      </div>

      {/* Modal Konfirmasi Pembelian */}
      {confirmItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a061e]/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-4xl">
              {confirmItem.item.icon}
            </div>
            <h3 className="font-['Baloo_2'] text-xl font-extrabold text-[#2a2140]">
              Beli {confirmItem.item.name}?
            </h3>
            {confirmItem.item.desc && (
              <p className="mt-1 text-xs font-semibold text-slate-600">
                {confirmItem.item.desc}
              </p>
            )}
            <p className="mt-3 rounded-2xl bg-amber-50 px-3 py-2 text-sm font-bold text-amber-900">
              Harga: 🪙 {confirmItem.item.price} Koin · Sisa nanti: 🪙{' '}
              {coins - confirmItem.item.price} Koin
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setConfirmItem(null)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
                Nanti dulu
              </button>
              <button
                type="button"
                onClick={handleConfirmBuy}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 px-5 py-2.5 text-sm font-extrabold text-amber-950 shadow-sm hover:brightness-105"
              >
                <Check className="h-4 w-4" />
                {buying ? 'Memproses...' : 'Beli Sekarang'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-[#1c1544] px-5 py-2.5 text-center text-sm font-bold text-white shadow-xl"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
};
