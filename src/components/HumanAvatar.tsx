import React from 'react';
import { ACCESSORY_CATALOG } from '../data/avatarCatalog';
import type { AvatarConfig, ExclusiveHairStyleId } from '../types/app';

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

export const ExclusiveHairPreview: React.FC<{
  hairStyleId: ExclusiveHairStyleId;
  className?: string;
}> = ({ hairStyleId, className = 'w-20 h-20' }) => {
  return (
    <svg
      viewBox="30 -10 140 136"
      className={className}
      role="img"
      aria-label={`Pratinjau ${hairStyleId}`}
    >
      {/* Back Hair Layer */}
      <HairBackLayer hairStyle={hairStyleId} hairColor="#1F2937" hairShadow="#111827" />
      {/* Neutral Head Base */}
      <circle cx="62" cy="64" r="7" fill="#DCA982" />
      <circle cx="138" cy="64" r="7" fill="#DCA982" />
      <ellipse cx="100" cy="60" rx="36" ry="35" fill="#F3C6A5" />
      <circle cx="85" cy="59" r="4.4" fill="#1E293B" />
      <circle cx="115" cy="59" r="4.4" fill="#1E293B" />
      <circle cx="86.5" cy="57.5" r="1.5" fill="#FFFFFF" />
      <circle cx="116.5" cy="57.5" r="1.5" fill="#FFFFFF" />
      <path d="M92,73 Q100,79 108,73" fill="none" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" />
      {/* Front Hair Layer */}
      <HairFrontLayer hairStyle={hairStyleId} hairColor="#1F2937" hairShadow="#111827" />
    </svg>
  );
};

const HairBackLayer: React.FC<{
  hairStyle: AvatarConfig['hairStyle'];
  hairColor: string;
  hairShadow: string;
}> = ({ hairStyle, hairColor, hairShadow }) => {
  switch (hairStyle) {
    case 'pendek_rapi':
      return (
        <g>
          <ellipse cx="100" cy="49" rx="39" ry="33" fill={hairColor} />
          <path d="M62,56 L62,72 L68,72 Z" fill={hairShadow} />
          <path d="M138,56 L138,72 L132,72 Z" fill={hairShadow} />
        </g>
      );
    case 'belah_tengah':
      return (
        <g>
          <ellipse cx="100" cy="49" rx="39" ry="33" fill={hairColor} />
          <path
            d="M61,50 L58,84 L74,84 L74,60 Z"
            fill={hairShadow}
          />
          <path
            d="M139,50 L142,84 L126,84 L126,60 Z"
            fill={hairShadow}
          />
        </g>
      );
    case 'kuncir_dua':
      return (
        <g>
          <ellipse cx="100" cy="49" rx="39" ry="33" fill={hairColor} />
          {/* Left & Right Pigtails */}
          <path
            d="M63,56 C44,58 40,86 44,108 C52,110 60,104 61,88 C62,74 64,66 66,62 Z"
            fill={hairShadow}
          />
          <path
            d="M137,56 C156,58 160,86 156,108 C148,110 140,104 139,88 C138,74 136,66 134,62 Z"
            fill={hairShadow}
          />
          <circle cx="62" cy="61" r="5.5" fill="#F59E0B" />
          <circle cx="138" cy="61" r="5.5" fill="#F59E0B" />
        </g>
      );
    case 'ikal_ceria':
      return (
        <g fill={hairShadow}>
          <circle cx="60" cy="46" r="14" />
          <circle cx="76" cy="30" r="15" />
          <circle cx="100" cy="24" r="16" />
          <circle cx="124" cy="30" r="15" />
          <circle cx="140" cy="46" r="14" />
          <circle cx="58" cy="64" r="12" />
          <circle cx="142" cy="64" r="12" />
        </g>
      );
    case 'topi_hijab':
      return (
        <g>
          <ellipse cx="100" cy="48" rx="42" ry="33" fill={hairColor} />
          <path
            d="M58,52 L50,122 C68,134 132,134 150,122 L142,52 Z"
            fill={hairColor}
            stroke={hairShadow}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'kuncir_naga':
      return (
        <g>
          {/* Twin Golden Dragon Horns */}
          <g>
            <path
              d="M72,26 L66,6 L73,5 L78,24 Z"
              fill="#EAB308"
              stroke="#92400E"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M68,16 L60,11 L63,8 L70,13 Z"
              fill="#FDE047"
              stroke="#92400E"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M128,26 L134,6 L127,5 L122,24 Z"
              fill="#EAB308"
              stroke="#92400E"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M132,16 L140,11 L137,8 L130,13 Z"
              fill="#FDE047"
              stroke="#92400E"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>
          {/* Long Orange Twin-Tails */}
          <path
            d="M64,48 C44,50 38,94 42,144 C50,146 57,138 58,108 C59,80 62,64 67,56 Z"
            fill="#C2541A"
            stroke="#7C2D12"
            strokeWidth="2"
          />
          <path
            d="M136,48 C156,50 162,94 158,144 C150,146 143,138 142,108 C141,80 138,64 133,56 Z"
            fill="#C2541A"
            stroke="#7C2D12"
            strokeWidth="2"
          />
          {/* Full Orange Crown */}
          <ellipse cx="100" cy="49" rx="40" ry="33" fill="#D96828" />
        </g>
      );
    case 'sanggul_hime':
      return (
        <g>
          {/* Red-and-White Odango Twin Buns */}
          <g>
            {/* Left Bun */}
            <circle cx="52" cy="45" r="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
            <path
              d="M54,32 C64,32 68,40 62,48 C68,54 62,60 54,58 C48,54 48,38 54,32 Z"
              fill="#DC2626"
            />
            <path d="M62,33 L64,58" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
            {/* Right Bun */}
            <circle cx="148" cy="45" r="16" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
            <path
              d="M146,32 C136,32 132,40 138,48 C132,54 138,60 146,58 C152,54 152,38 146,32 Z"
              fill="#DC2626"
            />
            <path d="M138,33 L136,58" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {/* Jet Black Crown */}
          <ellipse cx="100" cy="49" rx="40" ry="33" fill="#1C1917" />
        </g>
      );
    case 'lancip_tinggi':
      return (
        <g>
          {/* Tall Dark-Brown Upward Spikes */}
          <path
            d="M61,58 L58,34 L67,24 L76,8 L86,15 L100,0 L114,15 L124,8 L133,24 L142,34 L139,58 Z"
            fill="#3E2723"
            stroke="#271815"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <ellipse cx="100" cy="49" rx="38" ry="29" fill="#3E2723" />
        </g>
      );
    case 'runcing_petualang':
      return (
        <g>
          {/* Dynamic Spiky Chestnut Silhouette */}
          <path
            d="M58,58 L46,44 L62,32 L56,18 L78,20 L92,6 L112,16 L132,5 L136,24 L154,28 L142,46 L149,58 L136,64 L64,64 Z"
            fill="#7C2D12"
            stroke="#451A03"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      );
    default:
      return <ellipse cx="100" cy="49" rx="39" ry="33" fill={hairColor} />;
  }
};

const HairFrontLayer: React.FC<{
  hairStyle: AvatarConfig['hairStyle'];
  hairColor: string;
  hairShadow: string;
}> = ({ hairStyle, hairColor, hairShadow }) => {
  switch (hairStyle) {
    case 'pendek_rapi':
      return (
        <g fill={hairColor}>
          {/* Crown covering top of scalp cleanly (arc rises to y=17) */}
          <path d="M61,58 A39,38 0 0,1 139,58 L135,55 L125,44 L112,48 L100,40 L86,48 L74,44 L65,55 Z" />
          {/* Sideburns */}
          <path d="M61,52 L67,52 L66,68 L61,63 Z" fill={hairShadow} />
          <path d="M139,52 L133,52 L134,68 L139,63 Z" fill={hairShadow} />
        </g>
      );
    case 'belah_tengah':
      return (
        <g fill={hairColor}>
          <path d="M61,60 A39,38 0 0,1 139,60 C134,47 116,38 100,49 C84,38 66,47 61,60 Z" />
          {/* Curtain side locks */}
          <path d="M61,52 C61,64 64,74 68,78 C68,66 69,56 72,49 Z" fill={hairShadow} />
          <path d="M139,52 C139,64 136,74 132,78 C132,66 131,56 128,49 Z" fill={hairShadow} />
        </g>
      );
    case 'kuncir_dua':
      return (
        <g fill={hairColor}>
          <path d="M61,58 A39,38 0 0,1 139,58 C128,43 114,41 100,46 C86,41 72,43 61,58 Z" />
          <path d="M62,53 L67,53 L66,72 L62,67 Z" fill={hairShadow} />
          <path d="M138,53 L133,53 L134,72 L138,67 Z" fill={hairShadow} />
        </g>
      );
    case 'ikal_ceria':
      return (
        <g fill={hairColor}>
          <circle cx="64" cy="46" r="12" />
          <circle cx="78" cy="34" r="13" />
          <circle cx="100" cy="28" r="14" />
          <circle cx="122" cy="34" r="13" />
          <circle cx="136" cy="46" r="12" />
          <circle cx="80" cy="43" r="9" />
          <circle cx="100" cy="41" r="10" />
          <circle cx="120" cy="43" r="9" />
          <circle cx="61" cy="57" r="7.5" />
          <circle cx="139" cy="57" r="7.5" />
        </g>
      );
    case 'topi_hijab':
      return (
        <g>
          {/* Full forehead drape framing the oval face without exposing scalp */}
          <path
            d="M58,64 A42,40 0 0,1 142,64 C138,40 120,34 100,34 C80,34 62,40 58,64 Z"
            fill={hairColor}
          />
          <path
            d="M60,64 C62,86 78,99 100,99 C122,99 138,86 140,64 C137,80 121,94 100,94 C79,94 63,80 60,64 Z"
            fill={hairShadow}
          />
        </g>
      );
    case 'kuncir_naga':
      return (
        <g>
          {/* Copper-Orange Layered Anime Bangs */}
          <path
            d="M61,58 A39,38 0 0,1 139,58 L135,64 L127,46 L118,54 L109,43 L100,56 L92,43 L81,55 L72,46 L65,64 Z"
            fill="#D96828"
            stroke="#9A3B12"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Gloss Highlight */}
          <path
            d="M78,28 Q94,22 108,27"
            fill="none"
            stroke="#FED7AA"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      );
    case 'sanggul_hime':
      return (
        <g>
          {/* Sleek Black Blunt Hime Bangs + Long Front Side Locks */}
          <path
            d="M61,58 A39,38 0 0,1 139,58 L135,98 L128,96 L128,48 L72,48 L72,96 L65,98 Z"
            fill="#1C1917"
            stroke="#0C0A09"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Subtle Straight Fringe Parting & Gloss */}
          <line x1="90" y1="44" x2="90" y2="48" stroke="#44403C" strokeWidth="1.5" />
          <line x1="110" y1="44" x2="110" y2="48" stroke="#44403C" strokeWidth="1.5" />
          <path d="M80,29 Q100,23 120,29" fill="none" stroke="#57534E" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );
    case 'lancip_tinggi':
      return (
        <g>
          {/* Clean Hairline with Tapered Sideburns */}
          <path
            d="M62,56 L64,34 L82,39 L100,44 L118,39 L136,34 L138,56 L133,63 L131,45 L117,42 L100,46 L83,42 L69,45 L67,63 Z"
            fill="#3E2723"
          />
          <path
            d="M84,22 L100,8 L114,22"
            fill="none"
            stroke="#5D4037"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      );
    case 'runcing_petualang':
      return (
        <g>
          {/* Sweeping Spiky Bangs */}
          <path
            d="M61,56 C63,25 137,25 139,56 L133,64 L123,46 L112,60 L100,43 L87,59 L77,45 L68,58 Z"
            fill="#923916"
            stroke="#451A03"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Warm Highlight */}
          <path
            d="M84,26 Q104,22 120,30"
            fill="none"
            stroke="#F59E0B"
            strokeOpacity="0.65"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      );
    default:
      return null;
  }
};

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
  const maskItem = getSlotItem('mask');
  const eyesItem = getSlotItem('eyes');
  const chestItem = getSlotItem('chest');
  const shirtItem = getSlotItem('shirt');
  const gloveItem = getSlotItem('glove');
  const handItem = getSlotItem('hand');
  const petItem = getSlotItem('pet');

  const skinShadow = darkenHex(avatar.skinColor, 0.86);
  const shirtShadow = darkenHex(avatar.shirtColor, 0.82);
  const pantShadow = darkenHex(avatar.pantColor, 0.8);
  const hairShadow = darkenHex(avatar.hairColor, 0.82);

  // Uniform image placement inside SVG viewBox (0..200 x 0..240)
  const getUniformBox = (shirtId: string) => {
    switch (shirtId) {
      case 'uniform_1':
        return { x: 42, y: 94, width: 116, height: 84 };
      case 'uniform_4':
        return { x: 37, y: 92, width: 126, height: 72 };
      default:
        // uniform_2 & uniform_3 hoodies
        return { x: 43, y: 93, width: 114, height: 72 };
    }
  };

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
          className="pixel-sprite pointer-events-none absolute z-0 inset-0 w-full h-full opacity-95 scale-110 object-contain"
        />
      )}

      {/* Back Accessory Layer (Sayap Amariel, Sabit Api Surya, Kristal Salju, Bola Api Surya) */}
      {backItem && (
        <img
          src={backItem.imagePath}
          alt={backItem.name}
          className={`pixel-sprite pointer-events-none absolute z-0 left-1/2 -translate-x-1/2 object-contain ${
            backItem.id === 'acc_9'
              ? '-top-[3%] w-[118%] h-[74%] opacity-95'
              : backItem.id === 'amariel_3'
              ? 'top-[6%] w-[112%] h-[76%] opacity-95'
              : backItem.id.startsWith('amariel_')
              ? 'top-[15%] w-[112%] h-[62%] opacity-95'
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

        {/* Back Hair & Crown Layer (covers entire upper/back scalp so it never looks like a bandana) */}
        <HairBackLayer
          hairStyle={avatar.hairStyle}
          hairColor={avatar.hairColor}
          hairShadow={hairShadow}
        />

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

        {/* Torso / Shirt Layer: Either HQ Student Uniform Sprite OR Custom 5x5 SVG Shirt */}
        {shirtItem ? (
          <g>
            {/* Hands / Forearms peeking cleanly from uniform sleeves */}
            {shirtItem.id === 'uniform_1' ? (
              <>
                <circle cx="51" cy="166" r="6.2" fill={avatar.skinColor} />
                <circle cx="146" cy="173" r="6.2" fill={avatar.skinColor} />
              </>
            ) : shirtItem.id === 'uniform_4' ? (
              <>
                <rect
                  x="44"
                  y="112"
                  width="13"
                  height="38"
                  rx="6.5"
                  transform="rotate(24 50 118)"
                  fill={avatar.skinColor}
                />
                <rect
                  x="143"
                  y="112"
                  width="13"
                  height="38"
                  rx="6.5"
                  transform="rotate(-24 150 118)"
                  fill={avatar.skinColor}
                />
              </>
            ) : (
              <>
                <circle cx="57" cy="156" r="7" fill={avatar.skinColor} />
                <circle cx="143" cy="160" r="7" fill={avatar.skinColor} />
              </>
            )}

            {/* HQ Uniform Pixel Art Sprite */}
            <image
              href={shirtItem.imagePath}
              {...getUniformBox(shirtItem.id)}
              preserveAspectRatio="xMidYMid meet"
              className="pixel-sprite"
            />
          </g>
        ) : (
          <>
            {/* Standard Arms */}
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

            {/* Standard Torso / Shirt (5 Shirt Styles) */}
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
                  <polygon points="84,98 100,113 116,98" fill="#FFFFFF" />
                  <polygon points="96,108 104,108 102,138 100,143 98,138" fill={shirtShadow} />
                  <rect x="74" y="118" width="14" height="14" rx="2" fill="rgba(255,255,255,0.28)" />
                </>
              )}

              {avatar.shirtStyle === 'kaos_sains' && (
                <>
                  <path d="M84,98 Q100,110 116,98" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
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
          </>
        )}

        {/* Neck */}
        <rect x="90" y="84" width="20" height="16" rx="7" fill={skinShadow} />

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

        {/* Front Hair Layer (5 base + 4 exclusive hairstyles) */}
        <HairFrontLayer
          hairStyle={avatar.hairStyle}
          hairColor={avatar.hairColor}
          hairShadow={hairShadow}
        />

        {/* Dragon Mask (Mahkota Naga Rimba worn as full face mask!) */}
        {maskItem && (
          <image
            href={maskItem.imagePath}
            x="58"
            y="22"
            width="84"
            height="78"
            preserveAspectRatio="xMidYMid meet"
            className="pixel-sprite"
          />
        )}
      </svg>

      {/* Equipped Overlay Accessory Sprites */}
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
            className={`pixel-sprite pointer-events-none absolute z-20 object-contain ${
              gloveItem.id === 'amariel_2'
                ? 'top-[50%] left-[12%] w-[26%] h-[22%]'
                : 'top-[48%] left-[13.5%] -rotate-6 w-[24%] h-[21%]'
            }`}
          />
          <img
            src={gloveItem.imagePath}
            alt={gloveItem.name}
            className={`pixel-sprite pointer-events-none absolute z-20 -scale-x-100 object-contain ${
              gloveItem.id === 'amariel_2'
                ? 'top-[50%] right-[12%] w-[26%] h-[22%]'
                : 'top-[48%] right-[13.5%] rotate-6 w-[24%] h-[21%]'
            }`}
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
