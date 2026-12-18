import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Coins,
  Gift,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import trophyImg from '../../assets/images/piala_juara_kelas5_1796090474793.jpg';
import { ARENA_QUIZ_BANK } from '../../data/arenaQuestions';
import type { SubjectId } from '../../types/app';
import {
  calcQuizReward,
  QUIZ_CORRECT_COINS,
  QUIZ_STREAK_BONUS,
  QUIZ_WIN_BONUS,
  shuffleArray,
} from '../../utils/gameLogic';
import { Suara } from '../../utils/soundEngine';
import type { ActivityAnswer } from '../../firebase/rewards';

interface KuisBerhadiahProps {
  onEarnCoins: (coins: number, reason: string, isCorrect?: boolean) => void;
  onFinishQuiz?: (answers: ActivityAnswer[]) => void;
}

type QuizFilter = 'campur' | SubjectId;

export const KuisBerhadiah: React.FC<KuisBerhadiahProps> = ({
  onEarnCoins,
  onFinishQuiz,
}) => {
  const [filterSubject, setFilterSubject] = useState<QuizFilter>('campur');
  const [seed, setSeed] = useState(1);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answerSelections, setAnswerSelections] = useState<Record<string, number>>({});
  const [streak, setStreak] = useState(0);
  const [scoreCoins, setScoreCoins] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [chestOpened, setChestOpened] = useState(false);
  const [chestBonus, setChestBonus] = useState(0);

  const questions = useMemo(() => {
    const pool =
      filterSubject === 'campur'
        ? ARENA_QUIZ_BANK
        : ARENA_QUIZ_BANK.filter((q) => q.subject === filterSubject);
    return shuffleArray(pool)
      .slice(0, 8)
      .map((q) => {
        const correctText = q.options[q.correctIndex];
        const shuffledOpts = shuffleArray(q.options);
        return {
          ...q,
          options: shuffledOpts,
          correctIndex: shuffledOpts.indexOf(correctText),
        };
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterSubject, seed]);

  const finished = idx >= questions.length;
  const currentQ = questions[idx];

  const handleRestart = (nextSubject?: QuizFilter) => {
    if (nextSubject !== undefined) setFilterSubject(nextSubject);
    setSeed((s) => s + 1);
    setIdx(0);
    setSelected(null);
    setStreak(0);
    setScoreCoins(0);
    setCorrectCount(0);
    setChestOpened(false);
    setChestBonus(0);
  };

  const handlePick = (optIdx: number) => {
    if (selected !== null || !currentQ) return;
    setSelected(optIdx);
    const isRight = optIdx === currentQ.correctIndex;
    if (isRight) {
      const nextStreak = streak + 1;
      const gained = calcQuizReward(true, nextStreak);
      setStreak(nextStreak);
      setCorrectCount((c) => c + 1);
      setScoreCoins((s) => s + gained);
      Suara.playFeedback('correct');
      onEarnCoins(gained, `Kuis Berhadiah (+${gained} Koin)`, true);
    } else {
      setStreak(0);
      Suara.playFeedback('wrong');
    }
  };

  const handleOpenChest = () => {
    if (chestOpened) return;
    const bonus =
      correctCount >= 7 ? QUIZ_WIN_BONUS + 4 : correctCount >= 5 ? QUIZ_WIN_BONUS : 0;
    setChestBonus(bonus);
    setChestOpened(true);
    if (bonus > 0) {
      Suara.playFeedback('win');
      onEarnCoins(bonus, `Peti Hadiah Misteri (+${bonus} Koin)`);
    } else {
      Suara.playFeedback('wrong');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['campur', 'Campuran Pancasila & Fiqih'],
              ['pancasila', 'Pendidikan Pancasila'],
              ['fiqih', 'Fiqih Islam'],
            ] as Array<[QuizFilter, string]>
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => handleRestart(val)}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold border transition cursor-pointer ${
                filterSubject === val
                  ? 'bg-[#152440] border-[#152440] text-white'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 font-mono text-sm font-extrabold tabular-nums">
          <span className="px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-950">
            Streak: {streak}x
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-950 inline-flex items-center gap-1.5">
            <Coins className="w-4 h-4 text-amber-600" />
            +{scoreCoins}
          </span>
        </div>
      </div>

      {finished ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center space-y-5 shadow-xs">
          <div className="w-32 h-32 mx-auto rounded-2xl overflow-hidden border-2 border-amber-300 shadow-sm">
            <img
              src={trophyImg}
              alt="Piala Juara Kuis Berhadiah"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-1">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#152440]">
              Kuis Selesai! Hebat Sekali!
            </h3>
            <p className="text-slate-600 font-semibold">
              Kamu menjawab benar{' '}
              <span className="font-extrabold text-[#152440] tabular-nums">
                {correctCount} dari {questions.length}
              </span>{' '}
              soal dan meraih{' '}
              <span className="font-extrabold text-amber-700 tabular-nums">
                {scoreCoins + chestBonus} Koin
              </span>
              .
            </p>
          </div>

          <div className="max-w-md mx-auto rounded-2xl border-2 border-amber-300 bg-amber-50 p-5 space-y-3">
            <div className="font-display text-lg font-extrabold text-amber-950 flex items-center justify-center gap-2">
              <Gift className="w-5 h-5 text-amber-600" />
              Peti Hadiah Misteri Kelas 5
            </div>
            {chestOpened ? (
              chestBonus > 0 ? (
                <div className="text-emerald-800 font-extrabold text-base flex items-center justify-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  Selamat! Kamu mendapat bonus +{chestBonus} Koin Avatar!
                </div>
              ) : (
                <div className="text-rose-800 font-bold text-sm">
                  Peti terkunci! Kamu butuh minimal 5 jawaban benar untuk membuka bonus Peti Hadiah. Ayo main lagi!
                </div>
              )
            ) : (
              <button
                type="button"
                onClick={handleOpenChest}
                className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-extrabold text-sm shadow-xs transition cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                {correctCount >= 5
                  ? 'Buka Peti Hadiah Sekarang!'
                  : 'Cek Peti Hadiah (Syarat Min. 5 Benar)'}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleRestart()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#152440] hover:bg-slate-800 text-white font-extrabold text-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Main Ronde Baru
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-slate-500">
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-[#152440]">
              {currentQ.subject === 'pancasila'
                ? 'Pendidikan Pancasila'
                : 'Fiqih Islam'}{' '}
              • {currentQ.difficulty.toUpperCase()}
            </span>
            <span className="font-mono tabular-nums">
              Soal {idx + 1} / {questions.length} • +{QUIZ_CORRECT_COINS} Koin (Streak +
              {QUIZ_STREAK_BONUS})
            </span>
          </div>

          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 transition-all duration-300"
              style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
            />
          </div>

          <h3 className="font-display text-xl font-extrabold text-[#152440] leading-snug">
            {currentQ.prompt}
          </h3>

          <div className="grid grid-cols-1 gap-2.5">
            {currentQ.options.map((opt, optIdx) => {
              const isPicked = selected === optIdx;
              const isCorrectOpt = optIdx === currentQ.correctIndex;
              let cls =
                'border-slate-200 bg-[#FAF8F2] hover:bg-amber-50/70 text-[#152440]';
              if (selected !== null) {
                if (isCorrectOpt) {
                  cls =
                    'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                } else if (isPicked) {
                  cls = 'border-rose-400 bg-rose-50 text-rose-950 font-bold';
                } else {
                  cls = 'border-slate-200 bg-slate-50 text-slate-400';
                }
              }
              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={selected !== null}
                  onClick={() => handlePick(optIdx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm sm:text-base transition cursor-pointer flex items-center justify-between gap-2 ${cls}`}
                >
                  <span>
                    {String.fromCharCode(65 + optIdx)}. {opt}
                  </span>
                  {selected !== null && isCorrectOpt && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {selected !== null && isPicked && !isCorrectOpt && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="rounded-xl border border-slate-200 bg-[#FAF8F2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div
                  className={`font-extrabold text-sm ${
                    selected === currentQ.correctIndex
                      ? 'text-emerald-700'
                      : 'text-rose-700'
                  }`}
                >
                  {selected === currentQ.correctIndex
                    ? streak > 0 && streak % 3 === 0
                      ? `Benar! +${QUIZ_CORRECT_COINS} Koin + Bonus Streak +${QUIZ_STREAK_BONUS} Koin!`
                      : `Benar! +${QUIZ_CORRECT_COINS} Koin!`
                    : 'Kurang tepat, pelajari penjelasannya ya:'}
                </div>
                <p className="text-sm text-slate-700">{currentQ.explanation}</p>
                <p className="text-xs text-amber-800 font-semibold">
                  Tahukah kamu? {currentQ.funFact}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (idx + 1 >= questions.length) {
                    onFinishQuiz?.(
                      questions.map((q) => ({
                        questionId: q.id,
                        selectedAnswer: q.options[answerSelections[q.id]] ?? '',
                      }))
                    );
                  }
                  setIdx((i) => i + 1);
                  setSelected(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#152440] hover:bg-slate-800 text-white font-extrabold text-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                {idx + 1 >= questions.length ? 'Lihat Hadiah' : 'Soal Berikutnya'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
