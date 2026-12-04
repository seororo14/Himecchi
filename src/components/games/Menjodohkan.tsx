import React, { useMemo, useState } from 'react';
import { CheckCircle2, Coins, Link2, RotateCcw } from 'lucide-react';
import { MATCHING_DECKS } from '../../data/arenaQuestions';
import {
  MATCHING_COMPLETE_COINS,
  MATCHING_NO_MISTAKE_BONUS,
  shuffleArray,
} from '../../utils/gameLogic';
import { Suara } from '../../utils/soundEngine';

interface MenjodohkanProps {
  onEarnCoins: (coins: number, reason: string, isCorrect?: boolean) => void;
}

export const Menjodohkan: React.FC<MenjodohkanProps> = ({ onEarnCoins }) => {
  const [deckId, setDeckId] = useState(MATCHING_DECKS[0].id);
  const [seed, setSeed] = useState(1);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [lastReward, setLastReward] = useState(0);

  const activeDeck =
    MATCHING_DECKS.find((d) => d.id === deckId) ?? MATCHING_DECKS[0];

  const shuffledLeft = useMemo(
    () => shuffleArray(activeDeck.pairs),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeDeck, seed]
  );

  const shuffledRight = useMemo(
    () => shuffleArray(activeDeck.pairs),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeDeck, seed]
  );

  const allMatched = matchedIds.length === activeDeck.pairs.length;

  const resetDeck = (nextId?: string) => {
    if (nextId) setDeckId(nextId);
    setSeed((s) => s + 1);
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongPair(null);
    setMistakes(0);
    setLastReward(0);
  };

  const handleRightClick = (rightPairId: string) => {
    if (!selectedLeft || matchedIds.includes(rightPairId)) return;

    if (selectedLeft === rightPairId) {
      const nextMatched = [...matchedIds, rightPairId];
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setWrongPair(null);

      if (nextMatched.length === activeDeck.pairs.length) {
        const reward =
          mistakes === 0
            ? MATCHING_COMPLETE_COINS + MATCHING_NO_MISTAKE_BONUS
            : mistakes <= 2
            ? MATCHING_COMPLETE_COINS
            : Math.max(4, MATCHING_COMPLETE_COINS - 3);
        setLastReward(reward);
        Suara.playFeedback('win');
        onEarnCoins(reward, `Menjodohkan Selesai (+${reward} Koin)`, true);
      } else {
        Suara.playFeedback('correct');
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongPair({ left: selectedLeft, right: rightPairId });
      Suara.playFeedback('wrong');
      setTimeout(() => {
        setWrongPair(null);
        setSelectedLeft(null);
      }, 600);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {MATCHING_DECKS.map((deck) => (
            <button
              key={deck.id}
              type="button"
              onClick={() => resetDeck(deck.id)}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold border transition cursor-pointer ${
                deck.id === activeDeck.id
                  ? 'bg-[#152440] border-[#152440] text-white'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {deck.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 font-mono text-xs font-extrabold tabular-nums">
          <span className="px-3 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-900">
            Cocok: {matchedIds.length}/{activeDeck.pairs.length}
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-700">
            Salah: {mistakes}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold text-slate-600 flex items-center gap-2">
            <Link2 className="w-4 h-4 text-teal-700 shrink-0" />
            Pasangkan seluruh konsep dengan benar! Koin diberikan setelah selesai (0 salah = +
            {MATCHING_COMPLETE_COINS + MATCHING_NO_MISTAKE_BONUS}, 1–2 salah = +{MATCHING_COMPLETE_COINS}, ≥3 salah = +{Math.max(4, MATCHING_COMPLETE_COINS - 3)}).
          </p>
          <button
            type="button"
            onClick={() => resetDeck()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 bg-[#FAF8F2] hover:bg-slate-100 text-xs font-bold text-[#152440] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Acak Ulang
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Konsep / Istilah ({activeDeck.subject === 'pancasila' ? 'Pancasila' : 'Fiqih'})
            </div>
            {shuffledLeft.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isSelected = selectedLeft === pair.id;
              const isWrong = wrongPair?.left === pair.id;
              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => setSelectedLeft(pair.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border-2 font-bold text-sm transition cursor-pointer flex items-center justify-between gap-2 ${
                    isMatched
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 opacity-75 cursor-default'
                      : isWrong
                      ? 'border-rose-500 bg-rose-50 text-rose-900'
                      : isSelected
                      ? 'border-amber-500 bg-amber-100 text-amber-950 shadow-xs'
                      : 'border-slate-200 bg-[#FAF8F2] hover:border-amber-300 text-[#152440]'
                  }`}
                >
                  <span>{pair.left}</span>
                  {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Pengertian / Keterangan
            </div>
            {shuffledRight.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isWrong = wrongPair?.right === pair.id;
              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched || !selectedLeft}
                  onClick={() => handleRightClick(pair.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border-2 text-sm font-semibold transition flex items-center justify-between gap-2 ${
                    isMatched
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 opacity-75 cursor-default'
                      : isWrong
                      ? 'border-rose-500 bg-rose-50 text-rose-900 cursor-pointer'
                      : selectedLeft
                      ? 'border-teal-300 bg-white hover:bg-teal-50 text-[#152440] cursor-pointer shadow-2xs'
                      : 'border-slate-200 bg-slate-50 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <span>{pair.right}</span>
                  {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {allMatched && (
          <div className="rounded-xl border-2 border-emerald-400 bg-emerald-50 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-extrabold text-emerald-900 text-sm">
              <Coins className="w-5 h-5 text-amber-500" />
              Semua pasangan cocok ({mistakes} salah)! Kamu meraih +{lastReward} Koin!
            </div>
            <button
              type="button"
              onClick={() => resetDeck()}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs cursor-pointer"
            >
              Mainkan Lagi
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
