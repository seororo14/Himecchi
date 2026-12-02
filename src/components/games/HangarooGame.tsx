import React, { useEffect, useState } from 'react';
import { Coins, Heart, RotateCcw, ShieldAlert, Skull, Trophy } from 'lucide-react';
import { HANGAROO_BANK } from '../../data/ipasQuestions';
import {
  calculateHangarooCoins,
  createHangarooState,
  guessHangarooLetter,
  shuffleArray,
} from '../../utils/gameLogic';
import type { AvatarConfig, HangarooState } from '../../types/app';
import { Suara } from '../../utils/soundEngine';

interface HangarooGameProps {
  avatar: AvatarConfig;
  onEarnCoins: (coins: number, reason: string, isCorrect?: boolean) => void;
}

const MAX_WRONG = 6;
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const HangarooStageIllustration: React.FC<{
  wrongCount: number;
  maxWrong: number;
  status: HangarooState['status'];
  avatar: AvatarConfig;
}> = ({ wrongCount, maxWrong, status, avatar }) => {
  const isDead = status === 'DEAD';
  const isWon = status === 'WON';
  const dropOffset = isDead ? 36 : wrongCount * 3;

  return (
    <svg
      viewBox="0 0 280 230"
      className={`w-full max-w-[300px] mx-auto rounded-2xl border-2 transition-colors ${
        isDead
          ? 'bg-rose-950 border-rose-500'
          : isWon
          ? 'bg-emerald-950 border-emerald-400'
          : 'bg-[#0C1530] border-slate-700'
      }`}
      role="img"
      aria-label={
        isDead
          ? 'Karakter siswa kalah dan pingsan karena kesalahan mencapai batas'
          : `Status karakter Hangaroo: salah ${wrongCount} dari ${maxWrong}`
      }
    >
      {/* Gallows / Hazard Beam */}
      <line x1="28" y1="208" x2="252" y2="208" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
      <line x1="56" y1="208" x2="56" y2="24" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
      <line x1="56" y1="24" x2="156" y2="24" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
      <line x1="56" y1="54" x2="86" y2="24" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />

      {/* Rope / Laser Hook */}
      <line
        x1="156"
        y1="24"
        x2="156"
        y2={48 + dropOffset}
        stroke={isDead ? '#F43F5E' : '#FBBF24'}
        strokeWidth="3.5"
        strokeDasharray={wrongCount >= 4 && !isDead ? '4 2' : undefined}
      />

      {/* Trapdoor Platform (cracks as wrongCount grows, opens when DEAD) */}
      {!isDead ? (
        <rect
          x="108"
          y="194"
          width="96"
          height="12"
          rx="4"
          fill={wrongCount >= 4 ? '#F97316' : '#475569'}
        />
      ) : (
        <>
          <line x1="108" y1="196" x2="132" y2="218" stroke="#F43F5E" strokeWidth="6" strokeLinecap="round" />
          <line x1="204" y1="196" x2="180" y2="218" stroke="#F43F5E" strokeWidth="6" strokeLinecap="round" />
        </>
      )}

      {/* Student Character reacting to each mistake (1..6) */}
      <g
        transform={`translate(156, ${isDead ? 118 : 88}) ${
          isDead ? 'rotate(14)' : ''
        }`}
      >
        {/* Head */}
        {wrongCount >= 1 && (
          <g>
            <circle cx="0" cy="-24" r="19" fill={avatar.skinColor} stroke="#1E293B" strokeWidth="2.5" />
            {/* Full hair crown */}
            <path
              d="M-20,-24 A20,21 0 0,1 20,-24 C12,-33 -12,-33 -20,-24 Z"
              fill={avatar.hairColor}
            />
            {isDead ? (
              /* Dead X eyes & tongue/frown */
              <g stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round">
                <line x1="-10" y1="-29" x2="-4" y2="-23" />
                <line x1="-4" y1="-29" x2="-10" y2="-23" />
                <line x1="4" y1="-29" x2="10" y2="-23" />
                <line x1="10" y1="-29" x2="4" y2="-23" />
                <path d="M-7,-12 Q0,-18 7,-12" fill="none" />
              </g>
            ) : isWon ? (
              <g>
                <circle cx="-7" cy="-26" r="2.6" fill="#1E293B" />
                <circle cx="7" cy="-26" r="2.6" fill="#1E293B" />
                <path d="M-8,-17 Q0,-10 8,-17" fill="none" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            ) : wrongCount >= 4 ? (
              /* Worried sweating expression */
              <g>
                <circle cx="-7" cy="-26" r="2.6" fill="#1E293B" />
                <circle cx="7" cy="-26" r="2.6" fill="#1E293B" />
                <path d="M-6,-14 Q0,-18 6,-14" fill="none" stroke="#7C2D12" strokeWidth="2.3" strokeLinecap="round" />
                <path d="M16,-31 Q21,-26 17,-22 Q13,-26 16,-31 Z" fill="#38BDF8" />
              </g>
            ) : (
              <g>
                <circle cx="-7" cy="-26" r="2.5" fill="#1E293B" />
                <circle cx="7" cy="-26" r="2.5" fill="#1E293B" />
                <line x1="-5" y1="-16" x2="5" y2="-16" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
              </g>
            )}
          </g>
        )}

        {/* Torso / Shirt */}
        {wrongCount >= 2 && (
          <rect
            x="-15"
            y="-4"
            width="30"
            height="44"
            rx="8"
            fill={avatar.shirtColor}
            stroke="#1E293B"
            strokeWidth="2.5"
          />
        )}

        {/* Left Arm */}
        {wrongCount >= 3 && (
          <line
            x1="-15"
            y1="4"
            x2={isDead ? '-24' : '-32'}
            y2={isDead ? '34' : '24'}
            stroke={avatar.skinColor}
            strokeWidth="7"
            strokeLinecap="round"
          />
        )}

        {/* Right Arm */}
        {wrongCount >= 4 && (
          <line
            x1="15"
            y1="4"
            x2={isDead ? '24' : '32'}
            y2={isDead ? '34' : '24'}
            stroke={avatar.skinColor}
            strokeWidth="7"
            strokeLinecap="round"
          />
        )}

        {/* Left Leg */}
        {wrongCount >= 5 && (
          <line
            x1="-8"
            y1="40"
            x2={isDead ? '-14' : '-18'}
            y2="76"
            stroke={avatar.pantColor}
            strokeWidth="8"
            strokeLinecap="round"
          />
        )}

        {/* Right Leg */}
        {wrongCount >= 6 && (
          <line
            x1="8"
            y1="40"
            x2={isDead ? '14' : '18'}
            y2="76"
            stroke={avatar.pantColor}
            strokeWidth="8"
            strokeLinecap="round"
          />
        )}

        {/* When 0 mistakes: happy standing intact */}
        {wrongCount === 0 && (
          <text
            x="0"
            y="36"
            textAnchor="middle"
            fill="#99F6E4"
            fontSize="12"
            fontWeight="800"
          >
            Karakter Aman!
          </text>
        )}
      </g>

      {/* Halo / Ghost / Banner when DEAD */}
      {isDead && (
        <g>
          <ellipse cx="156" cy="46" rx="18" ry="5" fill="none" stroke="#FDE047" strokeWidth="2.5" />
          <text x="156" y="220" textAnchor="middle" fill="#FDA4AF" fontSize="13" fontWeight="800">
            GAME OVER — KARAKTER MATI!
          </text>
        </g>
      )}
    </svg>
  );
};

export const HangarooGame: React.FC<HangarooGameProps> = ({
  avatar,
  onEarnCoins,
}) => {
  const [filterBab, setFilterBab] = useState<'campur' | 1 | 2>('campur');
  const [deck, setDeck] = useState(() => shuffleArray(HANGAROO_BANK));
  const [deckIdx, setDeckIdx] = useState(0);
  const [lastBonus, setLastBonus] = useState(0);
  const [gameState, setGameState] = useState<HangarooState>(() =>
    createHangarooState(deck[0], MAX_WRONG)
  );

  const startNewRound = (nextBab?: 'campur' | 1 | 2, advance = false) => {
    const activeBab = nextBab ?? filterBab;
    const pool =
      activeBab === 'campur'
        ? HANGAROO_BANK
        : HANGAROO_BANK.filter((e) => e.bab === activeBab);

    let nextDeck = deck;
    let nextIndex = advance ? deckIdx + 1 : 0;
    if (nextBab !== undefined || nextIndex >= pool.length) {
      nextDeck = shuffleArray(pool);
      nextIndex = 0;
      setDeck(nextDeck);
    } else {
      nextDeck = pool;
    }
    const chosen = nextDeck[nextIndex % nextDeck.length] ?? HANGAROO_BANK[0];
    setDeckIdx(nextIndex);
    setLastBonus(0);
    setGameState(createHangarooState(chosen, MAX_WRONG));
  };

  const handleGuess = (letter: string) => {
    if (gameState.status !== 'PLAYING') return;
    const next = guessHangarooLetter(gameState, letter);
    setGameState(next);

    const isHit = gameState.entry.word.includes(letter);
    if (next.status === 'WON') {
      Suara.playFeedback('win');
      const bonus = calculateHangarooCoins(next.wrongCount, MAX_WRONG);
      setLastBonus(bonus);
      onEarnCoins(bonus, `Menang Hangaroo "${next.entry.word}" (+${bonus} Koin)`, true);
    } else if (next.status === 'DEAD') {
      Suara.playFeedback('dead');
    } else if (isHit) {
      Suara.playTone(620, 0.08, 'triangle', 0.1);
    } else {
      Suara.playFeedback('wrong');
    }
  };

  // Support physical keyboard input for smooth desktop play
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toUpperCase();
      if (/^[A-Z]$/.test(key)) {
        handleGuess(key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const livesLeft = Math.max(0, gameState.maxWrong - gameState.wrongCount);
  const wordChars = gameState.entry.word.split('');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['campur', 'Campuran Bab 1 & 2'],
              [1, 'Bab 1 (Indonesia)'],
              [2, 'Bab 2 (Ekonomi)'],
            ] as Array<['campur' | 1 | 2, string]>
          ).map(([val, label]) => (
            <button
              key={String(val)}
              type="button"
              onClick={() => {
                setFilterBab(val);
                startNewRound(val, false);
              }}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold border transition cursor-pointer ${
                filterBab === val
                  ? 'bg-[#152440] border-[#152440] text-white'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Remaining Lives */}
        <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-xl">
          <span className="text-xs font-extrabold text-slate-600 mr-1">
            Nyawa:
          </span>
          {Array.from({ length: MAX_WRONG }).map((_, i) => (
            <Heart
              key={i}
              className={`w-4 h-4 ${
                i < livesLeft
                  ? 'text-rose-500 fill-rose-500'
                  : 'text-slate-300 fill-slate-200'
              }`}
            />
          ))}
          <span className="ml-1.5 font-mono text-xs font-extrabold text-[#152440] tabular-nums">
            {livesLeft}/{MAX_WRONG}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Visual Character Peril Stage */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col items-center gap-3 shadow-xs">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            {gameState.entry.category}
          </div>

          <HangarooStageIllustration
            wrongCount={gameState.wrongCount}
            maxWrong={gameState.maxWrong}
            status={gameState.status}
            avatar={avatar}
          />

          <div className="text-center text-xs font-bold text-slate-600">
            Batas kesalahan: <span className="font-mono text-[#152440]">{gameState.wrongCount} / {gameState.maxWrong}</span> salah. Jika mencapai {gameState.maxWrong} salah, karakter akan mati!
          </div>
        </div>

        {/* Word Clue + Keyboard */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="rounded-xl bg-[#FAF8F2] border border-slate-200 p-4 space-y-1.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" />
              Petunjuk Pertanyaan
            </div>
            <p className="text-sm sm:text-base font-bold text-[#152440] leading-relaxed">
              {gameState.entry.hint}
            </p>
          </div>

          {/* Letter Slots */}
          <div className="flex flex-wrap items-center justify-center gap-2 py-2">
            {wordChars.map((ch, idx) => {
              const revealed =
                gameState.guessedLetters.includes(ch) ||
                gameState.status === 'DEAD';
              const missedReveal =
                gameState.status === 'DEAD' &&
                !gameState.guessedLetters.includes(ch);
              return (
                <div
                  key={idx}
                  className={`w-10 h-12 sm:w-11 sm:h-13 rounded-xl border-2 flex items-center justify-center font-mono text-xl font-extrabold transition ${
                    missedReveal
                      ? 'bg-rose-50 border-rose-400 text-rose-700'
                      : revealed
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                      : 'bg-[#FAF8F2] border-slate-300 text-transparent'
                  }`}
                >
                  {revealed ? ch : '_'}
                </div>
              );
            })}
          </div>

          {/* End State Banner (WON or DEAD) */}
          {gameState.status === 'DEAD' && (
            <div className="rounded-2xl border-2 border-rose-500 bg-rose-50 p-5 text-center space-y-3">
              <Skull className="w-10 h-10 text-rose-600 mx-auto" />
              <div className="font-display text-2xl font-extrabold text-rose-900">
                Yah, Karaktermu Mati! (Game Over)
              </div>
              <p className="text-sm font-bold text-rose-800">
                Batas {MAX_WRONG} kesalahan tercapai. Kata yang benar adalah:{' '}
                <span className="font-mono bg-white px-2 py-0.5 rounded border border-rose-300 text-[#152440]">
                  {gameState.entry.word}
                </span>
              </p>
              <button
                type="button"
                onClick={() => startNewRound(undefined, true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Coba Kata Lain
              </button>
            </div>
          )}

          {gameState.status === 'WON' && (
            <div className="rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-5 text-center space-y-3">
              <Trophy className="w-10 h-10 text-amber-500 mx-auto" />
              <div className="font-display text-2xl font-extrabold text-emerald-900">
                Selamat! Karaktermu Terselamatkan!
              </div>
              <p className="text-sm font-bold text-emerald-800 inline-flex items-center justify-center gap-1.5">
                <Coins className="w-4 h-4 text-amber-500" />
                Kamu berhasil menebak "{gameState.entry.word}" dan meraih +{lastBonus} Koin!
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => startNewRound(undefined, true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Kata Berikutnya
                </button>
              </div>
            </div>
          )}

          {/* On-Screen A-Z Keyboard */}
          <div className="grid grid-cols-7 sm:grid-cols-9 gap-1.5">
            {ALPHABET.map((letter) => {
              const guessed = gameState.guessedLetters.includes(letter);
              const isHit = guessed && gameState.entry.word.includes(letter);
              const isMiss = guessed && !isHit;
              return (
                <button
                  key={letter}
                  type="button"
                  disabled={guessed || gameState.status !== 'PLAYING'}
                  onClick={() => handleGuess(letter)}
                  className={`h-11 rounded-xl font-mono font-extrabold text-sm border transition cursor-pointer ${
                    isHit
                      ? 'bg-emerald-500 border-emerald-600 text-white'
                      : isMiss
                      ? 'bg-rose-200 border-rose-300 text-rose-700 opacity-65'
                      : 'bg-[#FAF8F2] border-slate-300 hover:bg-amber-100 hover:border-amber-400 text-[#152440]'
                  } disabled:cursor-not-allowed`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
