import React, { useState } from 'react';
import {
  Check,
  Coins,
  Eye,
  Lock,
  Palette,
  Shirt,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  ACCESSORY_CATALOG,
  EXCLUSIVE_HAIR_STYLES,
  HAIR_COLORS,
  HAIR_STYLES,
  PANT_COLORS,
  PANT_STYLES,
  SHIRT_COLORS,
  SHIRT_STYLES,
  SKIN_COLORS,
} from '../data/avatarCatalog';
import type { AccessoryItem, AccessorySlot, AvatarConfig } from '../types/app';
import { equipAccessoryInAvatar } from '../utils/gameLogic';
import { ExclusiveHairPreview, HumanAvatar } from './HumanAvatar';
import { Suara } from '../utils/soundEngine';

interface AvatarStudioProps {
  studentName: string;
  onChangeName: (name: string) => void;
  avatar: AvatarConfig;
  onUpdateAvatar: (next: AvatarConfig) => void;
  coins: number;
  ownedAccessories: string[];
  onBuyAccessory: (item: AccessoryItem) => void;
  onToggleAccessory: (item: AccessoryItem) => void;
}

type ShopCategory = 'semua' | 'aksesoris' | 'baju' | 'rambut';

const SLOT_LABELS: Record<AccessorySlot, string> = {
  back: 'Punggung',
  glove: 'Sarung Tangan',
  tail: 'Ekor',
  eyes: 'Mata',
  head: 'Kepala',
  mask: 'Topeng',
  hand: 'Tangan',
  aura: 'Aura',
  pet: 'Sahabat',
  chest: 'Dada',
  shirt: 'Baju HQ',
  hair: 'Rambut',
};

const SHIRT_CATALOG_IDS = new Set(
  ACCESSORY_CATALOG.filter((item) => item.slot === 'shirt').map((i) => i.id)
);

export const AvatarStudio: React.FC<AvatarStudioProps> = ({
  studentName,
  onChangeName,
  avatar,
  onUpdateAvatar,
  coins,
  ownedAccessories,
  onBuyAccessory,
  onToggleAccessory,
}) => {
  const [studioTab, setStudioTab] = useState<'rambut' | 'pakaian' | 'toko'>(
    'toko'
  );
  const [shopCategory, setShopCategory] = useState<ShopCategory>('semua');
  const [previewItem, setPreviewItem] = useState<AccessoryItem | null>(null);
  const [shopError, setShopError] = useState<string | null>(null);

  const displayedAvatar = previewItem
    ? equipAccessoryInAvatar(avatar, previewItem, ACCESSORY_CATALOG, true)
    : avatar;

  const isExclusiveHairActive = EXCLUSIVE_HAIR_STYLES.some(
    (h) => h.id === displayedAvatar.hairStyle
  );
  const activeUniformId = displayedAvatar.equippedAccessories.find((id) =>
    SHIRT_CATALOG_IDS.has(id)
  );
  const activeCount =
    displayedAvatar.equippedAccessories.length + (isExclusiveHairActive ? 1 : 0);

  const filteredCatalog = ACCESSORY_CATALOG.filter((item) => {
    if (shopCategory === 'semua') return true;
    if (shopCategory === 'baju') return item.slot === 'shirt';
    if (shopCategory === 'rambut') return item.slot === 'hair';
    return item.slot !== 'shirt' && item.slot !== 'hair';
  });

  const handleBuy = (item: AccessoryItem) => {
    if (coins < item.price) {
      Suara.playFeedback('wrong');
      setShopError(
        `Koinmu kurang ${item.price - coins} lagi untuk membeli "${item.name}". Yuk kerjakan soal Bab 1 & Bab 2 atau Arena Game!`
      );
      return;
    }
    setShopError(null);
    setPreviewItem(null);
    Suara.playFeedback('coin');
    onBuyAccessory(item);
  };

  const clearUniformAndUpdate = (patch: Partial<AvatarConfig>) => {
    onUpdateAvatar({
      ...avatar,
      ...patch,
      equippedAccessories: avatar.equippedAccessories.filter(
        (id) => !SHIRT_CATALOG_IDS.has(id)
      ),
    });
  };

  const ownedUniformItems = ACCESSORY_CATALOG.filter(
    (item) => item.slot === 'shirt' && ownedAccessories.includes(item.id)
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Preview Stage */}
      <aside className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs lg:sticky lg:top-22">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
              Studio Karakter Manusia
            </div>
            <h1 className="font-display text-2xl font-extrabold text-[#152440]">
              {studentName || 'Siswa Kelas 5'}
            </h1>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 font-mono text-sm font-extrabold tabular-nums">
            <Coins className="w-4 h-4 text-amber-600" />
            {coins.toLocaleString('id-ID')}
          </div>
        </div>

        {/* Avatar Stage */}
        <div
          className={`rounded-2xl border-2 py-6 px-4 flex flex-col items-center justify-center relative overflow-hidden transition-colors ${
            previewItem
              ? 'bg-gradient-to-b from-sky-100 via-indigo-50 to-amber-50 border-sky-400'
              : 'bg-gradient-to-b from-sky-100 via-[#FAF8F2] to-amber-50 border-slate-200'
          }`}
        >
          {previewItem && (
            <div className="mb-2 w-full rounded-xl bg-sky-900/90 text-white px-3 py-2 flex items-center justify-between gap-2 text-xs font-bold shadow-xs">
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-sky-300 font-extrabold">
                  Mode Preview ({SLOT_LABELS[previewItem.slot]})
                </div>
                <div className="truncate">{previewItem.name}</div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Tutup Preview"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Tutup
              </button>
            </div>
          )}

          <div className="animate-float-slow">
            <HumanAvatar avatar={displayedAvatar} size="lg" />
          </div>
          <div className="mt-2 text-xs font-bold text-slate-600">
            {previewItem
              ? `Pratinjau cara pakai di slot ${SLOT_LABELS[previewItem.slot]}`
              : `Item Eksklusif Terpasang: ${activeCount} item`}
          </div>
        </div>

        {/* Name Input */}
        <div className="space-y-1.5">
          <label
            htmlFor="student-name-input"
            className="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5"
          >
            <User className="w-3.5 h-3.5" />
            Nama Petualangmu
          </label>
          <input
            id="student-name-input"
            type="text"
            maxLength={24}
            value={studentName}
            onChange={(e) => onChangeName(e.target.value)}
            placeholder="Tulis namamu..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF8F2] text-sm font-bold text-[#152440] focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>
      </aside>

      {/* Right Customization & Store */}
      <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-6 shadow-xs">
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          <button
            type="button"
            onClick={() => {
              setPreviewItem(null);
              setStudioTab('rambut');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-extrabold border-2 transition cursor-pointer ${
              studioTab === 'rambut'
                ? 'border-[#152440] bg-[#152440] text-white'
                : 'border-slate-200 bg-[#FAF8F2] text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Palette className="w-4 h-4" />
            Rambut &amp; Kulit (5×5)
          </button>

          <button
            type="button"
            onClick={() => {
              setPreviewItem(null);
              setStudioTab('pakaian');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-extrabold border-2 transition cursor-pointer ${
              studioTab === 'pakaian'
                ? 'border-[#152440] bg-[#152440] text-white'
                : 'border-slate-200 bg-[#FAF8F2] text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Shirt className="w-4 h-4" />
            Baju &amp; Celana (5×5)
          </button>

          <button
            type="button"
            onClick={() => setStudioTab('toko')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-extrabold border-2 transition cursor-pointer ${
              studioTab === 'toko'
                ? 'border-amber-500 bg-amber-400 text-amber-950'
                : 'border-slate-200 bg-[#FAF8F2] text-slate-700 hover:bg-amber-50'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Toko Eksklusif
          </button>
        </div>

        {/* Tab 1: Hair & Skin (5 base models + owned exclusive hairs, 5 hair colors, 5 skin colors) */}
        {studioTab === 'rambut' && (
          <div className="space-y-6">
            <div className="space-y-2.5">
              <h2 className="font-display text-lg font-extrabold text-[#152440]">
                1. Gaya Rambut Standar (5 Model)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {HAIR_STYLES.map((style) => {
                  const active = avatar.hairStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() =>
                        onUpdateAvatar({ ...avatar, hairStyle: style.id })
                      }
                      className={`px-3.5 py-2.5 rounded-xl border-2 text-sm font-bold text-left transition cursor-pointer flex items-center justify-between ${
                        active
                          ? 'border-amber-500 bg-amber-100 text-amber-950'
                          : 'border-slate-200 bg-[#FAF8F2] hover:bg-slate-100 text-[#152440]'
                      }`}
                    >
                      <span>{style.label}</span>
                      {active && <Check className="w-4 h-4 text-amber-700" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-extrabold text-[#152440]">
                  Rambut Eksklusif (Beli Pakai Koin)
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setStudioTab('toko');
                    setShopCategory('rambut');
                  }}
                  className="text-xs font-extrabold text-amber-700 hover:text-amber-800 underline cursor-pointer"
                >
                  Lihat di Toko Rambut
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {EXCLUSIVE_HAIR_STYLES.map((style) => {
                  const owned = ownedAccessories.includes(style.catalogId);
                  const active = avatar.hairStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => {
                        if (owned) {
                          onUpdateAvatar({ ...avatar, hairStyle: style.id });
                        } else {
                          setStudioTab('toko');
                          setShopCategory('rambut');
                        }
                      }}
                      className={`px-3.5 py-2.5 rounded-xl border-2 text-sm font-bold text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'border-purple-500 bg-purple-100 text-purple-950'
                          : owned
                          ? 'border-slate-200 bg-[#FAF8F2] hover:bg-purple-50 text-[#152440]'
                          : 'border-dashed border-slate-300 bg-slate-50 text-slate-500 hover:border-amber-400 hover:text-amber-800'
                      }`}
                    >
                      <span className="truncate">{style.label}</span>
                      {active ? (
                        <Check className="w-4 h-4 text-purple-700 shrink-0" />
                      ) : !owned ? (
                        <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg font-extrabold text-[#152440]">
                2. Warna Rambut (5 Warna)
              </h2>
              {isExclusiveHairActive && (
                <p className="text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-200 rounded-xl px-3 py-2">
                  Rambut eksklusif memiliki warna dan hiasan khas. Pilih salah satu dari 5 model standar untuk mengganti warna rambut.
                </p>
              )}
              <div className="flex flex-wrap gap-3">
                {HAIR_COLORS.map((color) => {
                  const active = avatar.hairColor === color.hex;
                  return (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() =>
                        onUpdateAvatar({ ...avatar, hairColor: color.hex })
                      }
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-xs font-bold transition cursor-pointer ${
                        active
                          ? 'border-[#152440] bg-slate-100 text-[#152440]'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-slate-400 shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg font-extrabold text-[#152440]">
                3. Warna Kulit (5 Warna)
              </h2>
              <div className="flex flex-wrap gap-3">
                {SKIN_COLORS.map((color) => {
                  const active = avatar.skinColor === color.hex;
                  return (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() =>
                        onUpdateAvatar({ ...avatar, skinColor: color.hex })
                      }
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-xs font-bold transition cursor-pointer ${
                        active
                          ? 'border-[#152440] bg-slate-100 text-[#152440]'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-slate-400 shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Shirt & Pants (5 models + 5 colors each + owned HQ uniforms) */}
        {studioTab === 'pakaian' && (
          <div className="space-y-6">
            {ownedUniformItems.length > 0 && (
              <div className="space-y-2.5 pb-4 border-b border-slate-100">
                <h2 className="font-display text-lg font-extrabold text-[#152440]">
                  Seragam HQ Eksklusif Milikmu
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ownedUniformItems.map((u) => {
                    const active = activeUniformId === u.id;
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => onToggleAccessory(u)}
                        className={`px-3.5 py-2.5 rounded-xl border-2 text-sm font-bold text-left transition cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                            : 'border-slate-200 bg-[#FAF8F2] hover:bg-slate-100 text-[#152440]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <img
                            src={u.imagePath}
                            alt={u.name}
                            className="pixel-sprite w-7 h-7 object-contain shrink-0"
                          />
                          <span className="truncate">{u.name}</span>
                        </span>
                        {active && <Check className="w-4 h-4 text-emerald-700 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-extrabold text-[#152440]">
                  1. Model Baju Standar (5 Model)
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setStudioTab('toko');
                    setShopCategory('baju');
                  }}
                  className="text-xs font-extrabold text-amber-700 hover:text-amber-800 underline cursor-pointer"
                >
                  Beli Seragam HQ di Toko
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SHIRT_STYLES.map((style) => {
                  const active = !activeUniformId && avatar.shirtStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => clearUniformAndUpdate({ shirtStyle: style.id })}
                      className={`px-3.5 py-2.5 rounded-xl border-2 text-sm font-bold text-left transition cursor-pointer flex items-center justify-between ${
                        active
                          ? 'border-amber-500 bg-amber-100 text-amber-950'
                          : 'border-slate-200 bg-[#FAF8F2] hover:bg-slate-100 text-[#152440]'
                      }`}
                    >
                      <span>{style.label}</span>
                      {active && <Check className="w-4 h-4 text-amber-700" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg font-extrabold text-[#152440]">
                2. Warna Baju (5 Warna)
              </h2>
              <div className="flex flex-wrap gap-3">
                {SHIRT_COLORS.map((color) => {
                  const active = !activeUniformId && avatar.shirtColor === color.hex;
                  return (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() => clearUniformAndUpdate({ shirtColor: color.hex })}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-xs font-bold transition cursor-pointer ${
                        active
                          ? 'border-[#152440] bg-slate-100 text-[#152440]'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-slate-400 shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <h2 className="font-display text-lg font-extrabold text-[#152440]">
                3. Model Celana / Rok (5 Model)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {PANT_STYLES.map((style) => {
                  const active = avatar.pantStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() =>
                        onUpdateAvatar({ ...avatar, pantStyle: style.id })
                      }
                      className={`px-3.5 py-2.5 rounded-xl border-2 text-sm font-bold text-left transition cursor-pointer flex items-center justify-between ${
                        active
                          ? 'border-teal-500 bg-teal-100 text-teal-950'
                          : 'border-slate-200 bg-[#FAF8F2] hover:bg-slate-100 text-[#152440]'
                      }`}
                    >
                      <span>{style.label}</span>
                      {active && <Check className="w-4 h-4 text-teal-700" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-display text-lg font-extrabold text-[#152440]">
                4. Warna Celana / Rok (5 Warna)
              </h2>
              <div className="flex flex-wrap gap-3">
                {PANT_COLORS.map((color) => {
                  const active = avatar.pantColor === color.hex;
                  return (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() =>
                        onUpdateAvatar({ ...avatar, pantColor: color.hex })
                      }
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-xs font-bold transition cursor-pointer ${
                        active
                          ? 'border-[#152440] bg-slate-100 text-[#152440]'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-slate-400 shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Exclusive Store (Accessories + Amariel Wings + HQ Uniforms + Exclusive Hairs) */}
        {studioTab === 'toko' && (
          <div className="space-y-4">
            <div className="space-y-3">
              <p className="text-sm text-slate-600 font-semibold">
                Gunakan koin dari kuis, spin soal, dan misi simulasi Bab 1 &amp;
                Bab 2 untuk membeli aksesoris, sayap Amariel, baju seragam HQ, dan rambut eksklusif!
              </p>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['semua', `Semua (${ACCESSORY_CATALOG.length})`],
                    ['aksesoris', 'Aksesoris & Sayap (14)'],
                    ['baju', 'Baju Seragam HQ (4)'],
                    ['rambut', 'Rambut Eksklusif (4)'],
                  ] as Array<[ShopCategory, string]>
                ).map(([cat, label]) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setShopCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                      shopCategory === cat
                        ? 'bg-[#152440] border-[#152440] text-white'
                        : 'bg-[#FAF8F2] border-slate-300 text-slate-700 hover:bg-amber-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {shopError && (
              <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-800">
                {shopError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredCatalog.map((item) => {
                const owned = ownedAccessories.includes(item.id);
                const equipped =
                  item.slot === 'hair' && item.hairStyleId
                    ? avatar.hairStyle === item.hairStyleId
                    : avatar.equippedAccessories.includes(item.id);
                const isPreviewing = previewItem?.id === item.id;
                const canAfford = coins >= item.price;

                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border-2 p-4 flex flex-col justify-between gap-3 transition ${
                      isPreviewing
                        ? 'border-sky-500 bg-sky-50/60 shadow-xs'
                        : equipped
                        ? 'border-emerald-500 bg-emerald-50/50'
                        : owned
                        ? 'border-amber-300 bg-amber-50/30'
                        : 'border-slate-200 bg-[#FAF8F2]'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-1 text-xs font-extrabold uppercase tracking-wider">
                        <span
                          className={
                            item.rarity === 'eksklusif'
                              ? 'text-purple-700'
                              : item.rarity === 'langka'
                              ? 'text-amber-700'
                              : 'text-slate-500'
                          }
                        >
                          {item.rarity}
                        </span>
                        <span className="font-mono text-amber-800 inline-flex items-center gap-1 tabular-nums">
                          <Coins className="w-3.5 h-3.5 text-amber-500" />
                          {item.price}
                        </span>
                      </div>

                      <div className="h-24 rounded-xl bg-white border border-slate-200 flex items-center justify-center p-2 relative">
                        {item.slot === 'hair' && item.hairStyleId ? (
                          <ExclusiveHairPreview
                            hairStyleId={item.hairStyleId}
                            className="w-20 h-20"
                          />
                        ) : (
                          <img
                            src={item.imagePath}
                            alt={item.name}
                            className="pixel-sprite w-18 h-18 object-contain"
                          />
                        )}
                        <span className="absolute bottom-1.5 right-1.5 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                          {SLOT_LABELS[item.slot]}
                        </span>
                      </div>

                      <div className="font-display text-base font-extrabold text-[#152440] leading-tight">
                        {item.name}
                      </div>
                      <p className="text-xs text-slate-600 leading-snug">
                        {item.description}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <button
                        type="button"
                        aria-label={`Preview ${item.name}`}
                        onClick={() => {
                          Suara.playTone(460, 0.06, 'sine', 0.06);
                          setPreviewItem((cur) =>
                            cur?.id === item.id ? null : item
                          );
                        }}
                        className={`w-full py-1.5 rounded-xl font-extrabold text-xs border transition cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                          isPreviewing
                            ? 'border-sky-600 bg-sky-600 text-white'
                            : 'border-sky-300 bg-white hover:bg-sky-50 text-sky-800'
                        }`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {isPreviewing ? 'Tutup Preview' : 'Preview Cara Pakai'}
                      </button>

                      {owned ? (
                        <button
                          type="button"
                          onClick={() => {
                            Suara.playTone(540, 0.08, 'triangle', 0.08);
                            setPreviewItem(null);
                            onToggleAccessory(item);
                          }}
                          className={`w-full py-2 rounded-xl font-extrabold text-xs transition cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                            equipped
                              ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                              : 'bg-[#152440] hover:bg-slate-800 text-white'
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          {equipped
                            ? 'Terpasang (Lepas)'
                            : item.slot === 'shirt'
                            ? 'Pakai Baju'
                            : item.slot === 'hair'
                            ? 'Pakai Rambut'
                            : 'Pasang Aksesoris'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleBuy(item)}
                          className={`w-full py-2 rounded-xl font-extrabold text-xs transition cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                            canAfford
                              ? 'bg-amber-400 hover:bg-amber-300 text-amber-950 shadow-2xs'
                              : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                          }`}
                        >
                          <Coins className="w-3.5 h-3.5" />
                          Beli ({item.price} Koin)
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
