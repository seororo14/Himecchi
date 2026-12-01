import React from 'react';
import { ACCESSORY_CATALOG } from '../data/avatarCatalog';
import type { AvatarConfig } from '../types/app';

interface HumanAvatarProps {
  avatar: AvatarConfig;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<HumanAvatarProps['size']>, string> = {
  xs: 'w-10 h-10',
  sm: 'w-20 h-24',
  md: 'w-40 h-48',
  lg: 'w-56 h-64',
};

function darkenHex(hex: string, factor = 0.78): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const r = Math.round(parseInt(clean.slice(0, 2), 16) * factor);
  const g = Math.round(parseInt(clean.slice(2, 4), 16) * factor);
  const b = Math.round(parseInt(clean.slice(4, 6), 16) * factor);
  return `rgb(${r}, ${g}, ${b})`;
}

export const HumanAvatar: React.FC<HumanAvatarProps> = ({
  avatar,
  size = 'lg',
  className = '',
}) => {
  const equippedItems = ACCESSORY_CATALOG.filter((item) =>
    avatar.equippedAccessories.includes(item.id)
  );
  const getSlotItem = (slot: string) =>
    equippedItems.find((item) => item.slot === slot);

  const auraItem = getSlotItem('aura');
  const backItem = getSlotItem('back');
  const tailItem = getSlotItem('tail');
  const headItem = getSlotItem('head');
  const eyesItem = getSlotItem('eyes');
  const chestItem = getSlotItem('chest');
  const gloveItem = getSlotItem('glove');
  const handItem = getSlotItem('hand');
  const petItem = getSlotItem('pet');

  const skinShadow = darkenHex(avatar.skinColor, 0.86);
  const shirtShadow = darkenHex(avatar.shirtColor, 0.82);
  const pantShadow = darkenHex(avatar.pantColor, 0.8);
  const hairShadow = darkenHex(avatar.hairColor, 0.82);

  return (
    <div
      className={`relative select-none inline-flex items-center justify-center ${SIZE_CLASSES[size]} ${className}`}
      aria-label="Avatar Siswa"
    >
      {/* Back Aura Layer (Lingkaran Aura Es) */}
      {auraItem && (
        <img
          src={auraItem.imagePath}
          alt={auraItem.name}
          className="pixel-sprite pointer-events-none absolute z-0 inset-0 w-full h-full opacity-90 scale-110 object-contain"
        />
      )}

      {/* Back Accessory Layer (Kristal Salju Punggung & Mahkota Bola Api Surya) */}
      {backItem && (
        <img
          src={backItem.imagePath}
          alt={backItem.name}
          className={`pixel-sprite pointer-events-none absolute z-0 left-1/2 -translate-x-1/2 object-contain ${
            backItem.id === 'acc_9'
              ? '-top-[3%] w-[118%] h-[74%] opacity-95'
              : 'top-[8%] w-[124%] h-[72%] opacity-95'
          }`}
        />
      )}

      {/* Tail Layer behind hip/legs (Ekor Cambuk Api) */}
      {tailItem && (
        <img
          src={tailItem.imagePath}
          alt={tailItem.name}
          className="pixel-sprite pointer-events-none absolute z-0 top-[48%] right-[3%] w-[46%] h-[42%] object-contain"
        />
      )}

      {/* Main Layered Human SVG */}
      <svg
        viewBox="0 0 200 240"
        className="relative z-10 w-full h-full drop-shadow-sm"
        role="img"
        aria-label="Karakter Siswa Manusia"
      >
        {/* Soft floor shadow */}
        <ellipse cx="100" cy="224" rx="44" ry="8" fill="rgba(21,36,64,0.14)" />

        {/* Back hair for kuncir_dua or hijab */}
        {avatar.hairStyle === 'kuncir_dua' && (
          <g>
            <circle cx="52" cy="70" r="16" fill={hairShadow} />
            <circle cx="148" cy="70" r="16" fill={hairShadow} />
            <circle cx="62" cy="64" r="5" fill="#F59E0B" />
            <circle cx="138" cy="64" r="5" fill="#F59E0B" />
          </g>
        )}
        {avatar.hairStyle === 'topi_hijab' && (
          <path
            d="M52,72 C52,32 148,32 148,72 L152,126 C135,134 65,134 48,126 Z"
            fill={avatar.hairColor}
            stroke={hairShadow}
            strokeWidth="3"
          />
        )}

        {/* Legs / Pants (5 Pant Styles) */}
        <g>
          {/* Bare lower legs if celana_pendek or rok_lipat */}
          {(avatar.pantStyle === 'celana_pendek' ||
            avatar.pantStyle === 'rok_lipat') && (
            <>
              <rect
                x="76"
                y="175"
                width="16"
                height="36"
                rx="6"
                fill={avatar.skinColor}
              />
              <rect
                x="108"
                y="175"
                width="16"
                height="36"
                rx="6"
                fill={avatar.skinColor}
              />
            </>
          )}

          {avatar.pantStyle === 'celana_pendek' && (
            <>
              <rect
                x="72"
                y="152"
                width="24"
                height="30"
                rx="6"
                fill={avatar.pantColor}
              />
              <rect
                x="104"
                y="152"
                width="24"
                height="30"
                rx="6"
                fill={avatar.pantColor}
              />
              <rect x="72" y="150" width="56" height="10" rx="4" fill={pantShadow} />
            </>
          )}

          {avatar.pantStyle === 'celana_panjang' && (
            <>
              <rect
                x="73"
                y="152"
                width="23"
                height="58"
                rx="7"
                fill={avatar.pantColor}
              />
              <rect
                x="104"
                y="152"
                width="23"
                height="58"
                rx="7"
                fill={avatar.pantColor}
              />
              <rect x="73" y="150" width="54" height="10" rx="4" fill={pantShadow} />
            </>
          )}

          {avatar.pantStyle === 'rok_lipat' && (
            <>
              <path
                d="M72,150 L128,150 L138,186 L62,186 Z"
                fill={avatar.pantColor}
                stroke={pantShadow}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <line x1="84" y1="154" x2="80" y2="184" stroke={pantShadow} strokeWidth="2.5" />
              <line x1="100" y1="154" x2="100" y2="184" stroke={pantShadow} strokeWidth="2.5" />
              <line x1="116" y1="154" x2="120" y2="184" stroke={pantShadow} strokeWidth="2.5" />
            </>
          )}

          {avatar.pantStyle === 'cargo_petualang' && (
            <>
              <rect
                x="71"
                y="152"
                width="25"
                height="58"
                rx="7"
                fill={avatar.pantColor}
              />
              <rect
                x="104"
                y="152"
                width="25"
                height="58"
                rx="7"
                fill={avatar.pantColor}
              />
              <rect x="71" y="150" width="58" height="10" rx="4" fill={pantShadow} />
              {/* Cargo pockets */}
              <rect x="68" y="172" width="10" height="16" rx="3" fill={pantShadow} />
              <rect x="122" y="172" width="10" height="16" rx="3" fill={pantShadow} />
            </>
          )}

          {avatar.pantStyle === 'training_sport' && (
            <>
              <rect
                x="73"
                y="152"
                width="23"
                height="58"
                rx="7"
                fill={avatar.pantColor}
              />
              <rect
                x="104"
                y="152"
                width="23"
                height="58"
                rx="7"
                fill={avatar.pantColor}
              />
              <line x1="76" y1="156" x2="76" y2="206" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <line x1="124" y1="156" x2="124" y2="206" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <rect x="73" y="150" width="54" height="9" rx="4" fill={pantShadow} />
            </>
          )}

          {/* Shoes */}
          <rect x="70" y="206" width="26" height="13" rx="6" fill="#1E293B" />
          <rect x="104" y="206" width="26" height="13" rx="6" fill="#1E293B" />
          <rect x="72" y="214" width="22" height="4" rx="2" fill="#FFFFFF" />
          <rect x="106" y="214" width="22" height="4" rx="2" fill="#FFFFFF" />
        </g>

        {/* Arms */}
        <g>
          <rect
            x="48"
            y="104"
            width="16"
            height="46"
            rx="8"
            transform="rotate(10 56 108)"
            fill={avatar.skinColor}
          />
          <rect
            x="136"
            y="104"
            width="16"
            height="46"
            rx="8"
            transform="rotate(-10 144 108)"
            fill={avatar.skinColor}
          />
          {/* Sleeves */}
          <rect
            x="49"
            y="101"
            width="18"
            height="22"
            rx="7"
            transform="rotate(10 58 106)"
            fill={avatar.shirtColor}
          />
          <rect
            x="133"
            y="101"
            width="18"
            height="22"
            rx="7"
            transform="rotate(-10 142 106)"
            fill={avatar.shirtColor}
          />
        </g>

        {/* Torso / Shirt (5 Shirt Styles) */}
        <g>
          <rect
            x="66"
            y="98"
            width="68"
            height="58"
            rx="14"
            fill={avatar.shirtColor}
          />

          {avatar.shirtStyle === 'seragam_merah_putih' && (
            <>
              {/* Collar & tie */}
              <polygon points="84,98 100,113 116,98" fill="#FFFFFF" />
              <polygon points="96,108 104,108 102,138 100,143 98,138" fill={shirtShadow} />
              <rect x="74" y="118" width="14" height="14" rx="2" fill="rgba(255,255,255,0.28)" />
            </>
          )}

          {avatar.shirtStyle === 'kaos_sains' && (
            <>
              <path d="M84,98 Q100,110 116,98" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
              {/* Atom badge */}
              <circle cx="100" cy="126" r="10" fill="rgba(255,255,255,0.22)" />
              <ellipse cx="100" cy="126" rx="9" ry="3.5" fill="none" stroke="#FDE68A" strokeWidth="1.8" transform="rotate(30 100 126)" />
              <ellipse cx="100" cy="126" rx="9" ry="3.5" fill="none" stroke="#FDE68A" strokeWidth="1.8" transform="rotate(-30 100 126)" />
              <circle cx="100" cy="126" r="2.4" fill="#FDE68A" />
            </>
          )}

          {avatar.shirtStyle === 'jaket_eksplorer' && (
            <>
              <line x1="100" y1="98" x2="100" y2="156" stroke="#FFFFFF" strokeWidth="3" />
              <polygon points="86,98 100,112 100,98" fill={shirtShadow} />
              <polygon points="114,98 100,112 100,98" fill={shirtShadow} />
              <rect x="72" y="132" width="18" height="12" rx="3" fill={shirtShadow} />
              <rect x="110" y="132" width="18" height="12" rx="3" fill={shirtShadow} />
            </>
          )}

          {avatar.shirtStyle === 'sweater_pelangi' && (
            <>
              <rect x="66" y="114" width="68" height="7" fill="#FDE68A" opacity="0.88" />
              <rect x="66" y="126" width="68" height="7" fill="#FFFFFF" opacity="0.72" />
              <rect x="66" y="138" width="68" height="6" fill={shirtShadow} />
            </>
          )}

          {avatar.shirtStyle === 'rompi_juara' && (
            <>
              <rect x="86" y="98" width="28" height="58" fill="#FFFFFF" />
              <rect x="66" y="98" width="22" height="58" rx="8" fill={avatar.shirtColor} />
              <rect x="112" y="98" width="22" height="58" rx="8" fill={avatar.shirtColor} />
              <polygon points="100,114 103,121 110,121 104,126 106,133 100,129 94,133 96,126 90,121 97,121" fill="#F59E0B" />
            </>
          )}
        </g>

        {/* Neck */}
        <rect x="90" y="84" width="20" height="18" rx="7" fill={skinShadow} />

        {/* Ears */}
        <circle cx="62" cy="64" r="8" fill={skinShadow} />
        <circle cx="138" cy="64" r="8" fill={skinShadow} />

        {/* Head */}
        <ellipse cx="100" cy="60" rx="36" ry="35" fill={avatar.skinColor} />

        {/* Cheeks */}
        <ellipse cx="76" cy="70" rx="5.5" ry="3.2" fill="#F87171" opacity="0.32" />
        <ellipse cx="124" cy="70" rx="5.5" ry="3.2" fill="#F87171" opacity="0.32" />

        {/* Eyes & Smile */}
        <g>
          <circle cx="85" cy="59" r="4.8" fill="#1E293B" />
          <circle cx="115" cy="59" r="4.8" fill="#1E293B" />
          <circle cx="86.6" cy="57.4" r="1.7" fill="#FFFFFF" />
          <circle cx="116.6" cy="57.4" r="1.7" fill="#FFFFFF" />
          <path
            d="M89,73 Q100,82 111,73"
            fill="none"
            stroke="#7C2D12"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Front Hair Styles (5 Styles) */}
        {avatar.hairStyle === 'pendek_rapi' && (
          <path
            d="M62,56 C62,24 138,24 138,56 C128,43 112,41 100,44 C85,40 72,44 62,56 Z"
            fill={avatar.hairColor}
          />
        )}

        {avatar.hairStyle === 'belah_tengah' && (
          <path
            d="M62,58 C60,22 140,22 138,58 C126,44 108,38 100,49 C92,38 74,44 62,58 Z"
            fill={avatar.hairColor}
          />
        )}

        {avatar.hairStyle === 'kuncir_dua' && (
          <path
            d="M63,56 C63,24 137,24 137,56 C122,42 78,42 63,56 Z"
            fill={avatar.hairColor}
          />
        )}

        {avatar.hairStyle === 'ikal_ceria' && (
          <g fill={avatar.hairColor}>
            <circle cx="66" cy="44" r="11" />
            <circle cx="80" cy="34" r="12" />
            <circle cx="100" cy="30" r="13" />
            <circle cx="120" cy="34" r="12" />
            <circle cx="134" cy="44" r="11" />
            <circle cx="62" cy="54" r="8" />
            <circle cx="138" cy="54" r="8" />
          </g>
        )}

        {avatar.hairStyle === 'topi_hijab' && (
          <path
            d="M59,62 C59,20 141,20 141,62 C133,38 118,33 100,33 C82,33 67,38 59,62 Z"
            fill={avatar.hairColor}
          />
        )}
      </svg>

      {/* Equipped Accessory Sprites (from aksesoris.pdf) */}
      {eyesItem && (
        <img
          src={eyesItem.imagePath}
          alt={eyesItem.name}
          className="pixel-sprite pointer-events-none absolute z-20 top-[20%] left-[49.5%] -translate-x-1/2 -rotate-6 w-[46%] h-[20%] object-contain"
        />
      )}

      {headItem && (
        <img
          src={headItem.imagePath}
          alt={headItem.name}
          className="pixel-sprite pointer-events-none absolute z-20 -top-[7%] left-1/2 -translate-x-1/2 w-[54%] h-[30%] object-contain"
        />
      )}

      {chestItem && (
        <img
          src={chestItem.imagePath}
          alt={chestItem.name}
          className="pixel-sprite pointer-events-none absolute z-20 top-[46%] left-[53%] -translate-x-1/2 w-[18%] h-[16%] object-contain"
        />
      )}

      {gloveItem && (
        <>
          <img
            src={gloveItem.imagePath}
            alt={gloveItem.name}
            className="pixel-sprite pointer-events-none absolute z-20 top-[48%] left-[13.5%] -rotate-6 w-[24%] h-[21%] object-contain"
          />
          <img
            src={gloveItem.imagePath}
            alt={gloveItem.name}
            className="pixel-sprite pointer-events-none absolute z-20 top-[48%] right-[13.5%] rotate-6 -scale-x-100 w-[24%] h-[21%] object-contain"
          />
        </>
      )}

      {handItem && (
        <img
          src={handItem.imagePath}
          alt={handItem.name}
          className="pixel-sprite pointer-events-none absolute z-20 top-[40%] -right-[6%] w-[44%] h-[36%] rotate-[-12deg] object-contain"
        />
      )}

      {petItem && (
        <img
          src={petItem.imagePath}
          alt={petItem.name}
          className="pixel-sprite pointer-events-none absolute z-20 bottom-[3%] -left-[6%] w-[38%] h-[28%] object-contain"
        />
      )}
    </div>
  );
};
