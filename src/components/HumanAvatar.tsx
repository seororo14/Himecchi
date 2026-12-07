import React from 'react';
import { AvatarConfig } from '../types/app';
import { findAvatarItem, SKIN_PALETTE } from '../data/avatar3dCatalog';

interface HumanAvatarProps {
  avatar: AvatarConfig;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  mood?: 'happy' | 'worried' | 'celebrate';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<HumanAvatarProps['size']>, string> = {
  xs: 'w-8 h-8',
  sm: 'w-14 h-14',
  md: 'w-24 h-24',
  lg: 'w-44 h-44',
};

export const HumanAvatar: React.FC<HumanAvatarProps> = ({
  avatar,
  size = 'md',
  mood = 'happy',
  className = '',
}) => {
  const skinItem =
    SKIN_PALETTE.find((s) => s.id === avatar.outfit.kulit) || SKIN_PALETTE[1];
  const skinColor = skinItem.color || '#f6d2a8';

  const hairItem = findAvatarItem('rambut', avatar.outfit.rambut);
  const hairColor = hairItem?.fixedColor || avatar.colors.rambut || '#4a3026';

  const shirtItem = findAvatarItem('baju', avatar.outfit.baju);
  const shirtColor = avatar.colors.baju || shirtItem?.color || '#3d8bfd';

  const pantsItem = findAvatarItem('celana', avatar.outfit.celana);
  const pantsColor = avatar.colors.celana || pantsItem?.color || '#2c3e75';

  const eyeColor = avatar.colors.mata || '#5b3a29';
  const isMaleFace = avatar.colors.faceGender === 'male';
  const faceStyle = avatar.colors.faceStyle || 'normal';
  const hasDragonMask = avatar.outfit.kepala === 'kx1';
  const hasHeadCrown = avatar.outfit.kepala === 'k2';
  const hasHeadCap = avatar.outfit.kepala === 'k1';
  const hasPeci = avatar.outfit.kepala === 'k5';
  const hasGlasses = avatar.outfit.wajah === 'w1' || avatar.outfit.wajah === 'w2' || avatar.outfit.wajah === 'wx1';
  const hasAura = avatar.outfit.aura && avatar.outfit.aura !== 'none';

  return (
    <svg
      viewBox="0 0 120 120"
      className={`${SIZE_CLASSES[size]} ${className} select-none`}
      aria-label="Lencana avatar siswa"
    >
      {/* Aura latar */}
      {hasAura && (
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke={avatar.outfit.aura === 'ax_es' ? '#38bdf8' : '#fbbf24'}
          strokeWidth="3"
          strokeDasharray="6 4"
        />
      )}

      {/* Sayap punggung ringkas */}
      {avatar.outfit.punggung !== 'none' && (
        <g opacity="0.9">
          <path d="M26 70 Q10 52 24 44 Q38 56 42 74Z" fill="#a78bfa" stroke="#312e81" strokeWidth="2" />
          <path d="M94 70 Q110 52 96 44 Q82 56 78 74Z" fill="#a78bfa" stroke="#312e81" strokeWidth="2" />
        </g>
      )}

      {/* Baju & celana */}
      <rect x="40" y="66" width="40" height="30" rx="10" fill={shirtColor} stroke="#1e293b" strokeWidth="2.5" />
      <rect x="43" y="92" width="14" height="18" rx="4" fill={pantsColor} stroke="#1e293b" strokeWidth="2.2" />
      <rect x="63" y="92" width="14" height="18" rx="4" fill={pantsColor} stroke="#1e293b" strokeWidth="2.2" />

      {/* Tangan */}
      <circle cx="34" cy="78" r="6" fill={skinColor} stroke="#1e293b" strokeWidth="2" />
      <circle cx="86" cy="78" r="6" fill={skinColor} stroke="#1e293b" strokeWidth="2" />

      {/* Leher & kepala */}
      <rect x="54" y="58" width="12" height="10" fill={skinColor} />
      <circle cx="60" cy="41" r="24" fill={skinColor} stroke="#1e293b" strokeWidth="2.5" />

      {hasDragonMask ? (
        <g>
          <circle cx="60" cy="40" r="25" fill="#2f4a35" stroke="#1e293b" strokeWidth="2.5" />
          <path d="M40 24 L32 8 L48 18 Z" fill="#d4c8e0" stroke="#1e293b" strokeWidth="2" />
          <path d="M80 24 L88 8 L72 18 Z" fill="#d4c8e0" stroke="#1e293b" strokeWidth="2" />
          <ellipse cx="50" cy="39" rx="5" ry="3.5" fill="#e8ff8a" />
          <ellipse cx="70" cy="39" rx="5" ry="3.5" fill="#e8ff8a" />
          <path d="M48 52 L54 57 L60 52 L66 57 L72 52" fill="none" stroke="#f8fafc" strokeWidth="2.2" />
        </g>
      ) : (
        <g>
          {/* Rambut */}
          {avatar.outfit.rambut === 'r5' ? (
            <path
              d="M32 45 Q34 12 60 12 Q86 12 88 45 L90 74 Q60 66 30 74 Z"
              fill={hairColor}
              stroke="#1e293b"
              strokeWidth="2.2"
            />
          ) : (
            <path
              d="M35 39 Q36 14 60 14 Q84 14 85 39 Q73 28 60 31 Q47 28 35 39 Z"
              fill={hairColor}
              stroke="#1e293b"
              strokeWidth="2.2"
            />
          )}

          {/* Alis */}
          {isMaleFace && faceStyle === 'vampire' ? (
            <>
              <line x1="45" y1="34" x2="55" y2="37.5" stroke="#1d1216" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="75" y1="34" x2="65" y2="37.5" stroke="#1d1216" strokeWidth="2.4" strokeLinecap="round" />
            </>
          ) : isMaleFace ? (
            <>
              <line x1="46" y1="35.5" x2="55" y2="36" stroke="#2b1b1c" strokeWidth="2" strokeLinecap="round" />
              <line x1="74" y1="35.5" x2="65" y2="36" stroke="#2b1b1c" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : null}

          {/* Mata */}
          {faceStyle === 'emoticon' ? (
            <>
              <circle cx="51" cy="42" r={isMaleFace ? 2.1 : 2.8} fill="#21181c" />
              <circle cx="69" cy="42" r={isMaleFace ? 2.1 : 2.8} fill="#21181c" />
              <circle cx="50.3" cy="41.2" r="0.8" fill="#ffffff" />
              <circle cx="68.3" cy="41.2" r="0.8" fill="#ffffff" />
            </>
          ) : (
            <>
              <circle
                cx="51"
                cy="42"
                r={isMaleFace ? 3.5 : 4}
                fill={
                  faceStyle === 'vampire'
                    ? '#cf2338'
                    : faceStyle === 'cat'
                    ? isMaleFace
                      ? '#d47f2a'
                      : '#2ca8ea'
                    : eyeColor
                }
              />
              <circle
                cx="69"
                cy="42"
                r={isMaleFace ? 3.5 : 4}
                fill={
                  faceStyle === 'vampire'
                    ? '#cf2338'
                    : faceStyle === 'cat'
                    ? isMaleFace
                      ? '#d47f2a'
                      : '#2ca8ea'
                    : eyeColor
                }
              />
              <circle cx="50" cy="40.5" r="1.2" fill="#ffffff" />
              <circle cx="68" cy="40.5" r="1.2" fill="#ffffff" />
            </>
          )}

          {/* Pipi & mulut */}
          {(!isMaleFace || faceStyle === 'emoticon' || faceStyle === 'cat') && (
            <>
              <ellipse cx="45" cy="48" rx="3.5" ry="2" fill="#fb7185" opacity={isMaleFace ? 0.25 : 0.45} />
              <ellipse cx="75" cy="48" rx="3.5" ry="2" fill="#fb7185" opacity={isMaleFace ? 0.25 : 0.45} />
            </>
          )}
          {mood === 'worried' ? (
            <path d="M54 55 Q60 51 66 55" fill="none" stroke="#881337" strokeWidth="2.2" strokeLinecap="round" />
          ) : faceStyle === 'emoticon' ? (
            <line x1="56" y1="53" x2="64" y2="53" stroke="#3a2429" strokeWidth="2" strokeLinecap="round" />
          ) : faceStyle === 'cat' ? (
            <path d="M54 52 Q57 56 60 52 Q63 56 66 52" fill="none" stroke="#4f282e" strokeWidth="2" strokeLinecap="round" />
          ) : isMaleFace && faceStyle === 'vampire' ? (
            <path d="M55 54 Q60 51.5 65 54" fill="none" stroke="#4a252a" strokeWidth="2" strokeLinecap="round" />
          ) : isMaleFace ? (
            <line x1="56" y1="53" x2="64" y2="53" stroke="#5a2d33" strokeWidth="2" strokeLinecap="round" />
          ) : (
            <path d="M55 53 Q60 56 65 53" fill="none" stroke="#68353b" strokeWidth="2" strokeLinecap="round" />
          )}

          {/* Kacamata */}
          {hasGlasses && (
            <g fill="none" stroke="#1e293b" strokeWidth="2">
              <rect x="44" y="37" width="13" height="9" rx="2.5" fill="#0f172a" fillOpacity="0.65" />
              <rect x="63" y="37" width="13" height="9" rx="2.5" fill="#0f172a" fillOpacity="0.65" />
              <line x1="57" y1="41" x2="63" y2="41" />
            </g>
          )}
        </g>
      )}

      {/* Aksesori kepala ringkas */}
      {hasHeadCrown && (
        <path d="M44 19 L48 9 L55 16 L60 7 L65 16 L72 9 L76 19 Z" fill="#facc15" stroke="#854d0e" strokeWidth="1.8" />
      )}
      {hasHeadCap && (
        <path d="M36 25 Q60 11 84 25 L92 27 L36 27 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="2" />
      )}
      {hasPeci && (
        <rect x="42" y="10" width="36" height="12" rx="3" fill="#27272a" stroke="#18181b" strokeWidth="2" />
      )}
    </svg>
  );
};
