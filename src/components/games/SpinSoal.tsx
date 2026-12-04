import React, { useState } from 'react';
import { CheckCircle2, Coins, Dices, Sparkles, XCircle } from 'lucide-react';
import { ARENA_QUIZ_BANK, SPIN_WHEEL_SEGMENTS } from '../../data/arenaQuestions';
import type { QuizQuestion, SpinWheelSegment, SubjectId } from '../../types/app';
import { shuffleArray } from '../../utils/gameLogic';
import { Suara } from '../../utils/soundEngine';

interface SpinSoalProps {
  onEarnCoins: (coins: number, reason: string, isCorrect?: boolean) => void;
}

export const SpinSoal: React.FC<SpinSoalProps> = ({ onEarnCoins }) => {
  const [filterSubject, setFilterSubject] = useState<'campur' | SubjectId>('campur');
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [landedSeg, setLandedSeg] = useState<SpinWheelSegment | null>(null);
  const [activeQuestion, setActiveQuestion] = useState<QuizQuestion | null>(null);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [spinsDone, setSpinsDone] = useState(0);

  const count = SPIN_WHEEL_SEGMENTS.length;
  const segAngle = 360 / count;

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setPickedOpt(null);
    setActiveQuestion(null);
    setLandedSeg(null);
    Suara.playTone(440, 0.08, 'triangle', 0.1, 0);

    const targetIndex = Math.floor(Math.random() * count);
    const chosenSeg = SPIN_WHEEL_SEGMENTS[targetIndex];
    const extraSpins = 4 * 360;
    const targetMod = (360 - (targetIndex + 0.5) * segAngle + 360) % 360;
    const currentMod = rotation % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    const nextRotation = rotation + extraSpins + delta;

    setRotation(nextRotation);

    setTimeout(() => {
      setSpinning(false);
      setLandedSeg(chosenSeg);
      setSpinsDone((n) => n + 1);

      if (chosenSeg.kind === 'zonk') {
        Suara.playFeedback('wrong');
        return;
      }

      const pool =
        filterSubject === 'campur'
          ? ARENA_QUIZ_BANK
          : ARENA_QUIZ_BANK.filter((q) => q.subject === filterSubject);
      const baseQ =
        pool[Math.floor(Math.random() * pool.length)] ?? ARENA_QUIZ_BANK[0];
      const correctText = baseQ.options[baseQ.correctIndex];
      const shuffled = shuffleArray(baseQ.options);
      setActiveQuestion({
        ...baseQ,
        options: shuffled,
        correctIndex: shuffled.indexOf(correctText),
      });
      Suara.playTone(660, 0.14, 'triangle', 0.12);
    }, 2000);
  };

  const handleAnswer = (optIdx: number) => {
    if (pickedOpt !== null || !activeQuestion || !landedSeg) return;
    setPickedOpt(optIdx);
    if (optIdx === activeQuestion.correctIndex) {
      const earned = landedSeg.coins;
      Suara.playFeedback(landedSeg.kind === 'jackpot' ? 'win' : 'coin');
      onEarnCoins(earned, `Spin Soal ${landedSeg.label} (+${earned} Koin)`, true);
    } else {
      Suara.playFeedback('wrong');
    }
  };

  const polarToCartesian = (cx: number, cy: number, r: number, angleDeg: number) => {
    const a = ((angleDeg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  };

  const describeArc = (startAngle: number, endAngle: number) => {
    const start = polarToCartesian(150, 150, 140, endAngle);
    const end = polarToCartesian(150, 150, 140, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return `M 150 150 L ${start.x} ${start.y} A 140 140 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['campur', 'Campuran Pancasila & Fiqih'],
            ['pancasila', 'Pendidikan Pancasila'],
            ['fiqih', 'Fiqih Islam'],
          ] as Array<['campur' | SubjectId, string]>
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            disabled={spinning}
            onClick={() => setFilterSubject(val)}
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Wheel Column */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col items-center gap-5 shadow-xs">
          <div className="text-center space-y-1">
            <h3 className="font-display text-2xl font-extrabold text-[#152440]">
              Roda Spin Soal Berhadiah
            </h3>
            <p className="text-sm text-slate-600">
              Putar roda untuk menentukan hadiah koin (+2 hingga Jackpot +10) lalu jawab soal Pancasila atau Fiqih!
            </p>
          </div>

          <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-20">
              <svg width="28" height="28" viewBox="0 0 28 28">
                <polygon
                  points="14,26 2,4 26,4"
                  fill="#152440"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
              </svg>
            </div>

            <svg
              viewBox="0 0 300 300"
              className="w-full h-full drop-shadow-md"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: spinning
                  ? 'transform 2.0s cubic-bezier(0.15, 0.85, 0.25, 1)'
                  : 'none',
              }}
            >
              {SPIN_WHEEL_SEGMENTS.map((seg, i) => {
                const start = i * segAngle;
                const end = (i + 1) * segAngle;
                const mid = start + segAngle / 2;
                const labelPos = polarToCartesian(150, 150, 92, mid);
                return (
                  <g key={seg.id}>
                    <path
                      d={describeArc(start, end)}
                      fill={seg.color}
                      stroke="#FFFFFF"
                      strokeWidth="3"
                    />
                    <g
                      transform={`translate(${labelPos.x}, ${labelPos.y}) rotate(${mid})`}
                    >
                      <text
                        x="0"
                        y="4"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="800"
                      >
                        {seg.label}
                      </text>
                    </g>
                  </g>
                );
              })}
              <circle cx="150" cy="150" r="24" fill="#152440" stroke="#FFFFFF" strokeWidth="4" />
              <text x="150" y="154" textAnchor="middle" fill="#FDE047" fontSize="12" fontWeight="800">
                SPIN
              </text>
            </svg>
          </div>

          <button
            type="button"
            disabled={spinning}
            onClick={handleSpin}
            className="w-full py-3 px-5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:bg-slate-200 disabled:text-slate-500 text-amber-950 font-extrabold text-base shadow-xs transition cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <Dices className="w-5 h-5" />
            {spinning
              ? 'Roda Sedang Berputar...'
              : spinsDone > 0
              ? 'Putar Lagi!'
              : 'Putar Roda Soal!'}
          </button>
        </div>

        {/* Question Card Column */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs min-h-[340px] flex flex-col justify-center">
          {landedSeg?.kind === 'zonk' && !spinning ? (
            <div className="text-center space-y-3 py-8">
              <XCircle className="w-12 h-12 text-slate-400 mx-auto" />
              <h4 className="font-display text-2xl font-extrabold text-[#152440]">
                Yah, Kena Zonk 0 Koin!
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Jangan menyerah! Klik "Putar Lagi!" di sebelah kiri untuk memburu Bonus +8 atau Jackpot +10 Koin.
              </p>
            </div>
          ) : !activeQuestion || !landedSeg ? (
            <div className="text-center space-y-3 py-10">
              <Sparkles className="w-10 h-10 text-amber-500 mx-auto" />
              <h4 className="font-display text-xl font-extrabold text-[#152440]">
                {spinning
                  ? 'Mengundi hadiah koin dan soal...'
                  : 'Klik "Putar Roda Soal!" untuk memulai'}
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Setiap putaran menghadirkan soal dari materi Pendidikan Pancasila &amp; Fiqih Kelas 5. Jawab benar untuk langsung mengklaim koin pada roda!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                <span className="font-bold text-xs uppercase tracking-wider text-slate-600">
                  {activeQuestion.subject === 'pancasila'
                    ? 'Pendidikan Pancasila'
                    : 'Fiqih Islam'}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 border border-amber-300 text-amber-950 font-mono text-xs font-extrabold tabular-nums">
                  <Coins className="w-3.5 h-3.5 text-amber-600" />
                  Hadiah Putaran: {landedSeg.label}
                </span>
              </div>

              <h4 className="font-display text-xl font-extrabold text-[#152440] leading-snug">
                {activeQuestion.prompt}
              </h4>

              <div className="space-y-2.5">
                {activeQuestion.options.map((opt, idx) => {
                  const isPicked = pickedOpt === idx;
                  const isRight = idx === activeQuestion.correctIndex;
                  let cls =
                    'border-slate-200 bg-[#FAF8F2] hover:bg-amber-50 text-[#152440]';
                  if (pickedOpt !== null) {
                    if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                    else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-950 font-bold';
                    else cls = 'border-slate-200 bg-slate-50 text-slate-400';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={pickedOpt !== null}
                      onClick={() => handleAnswer(idx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm sm:text-base transition cursor-pointer flex items-center justify-between gap-2 ${cls}`}
                    >
                      <span>
                        {String.fromCharCode(65 + idx)}. {opt}
                      </span>
                      {pickedOpt !== null && isRight && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {pickedOpt !== null && isPicked && !isRight && (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {pickedOpt !== null && (
                <div className="rounded-xl bg-[#FAF8F2] border border-slate-200 p-4 space-y-2">
                  <div
                    className={`font-extrabold text-sm ${
                      pickedOpt === activeQuestion.correctIndex
                        ? 'text-emerald-700'
                        : 'text-rose-700'
                    }`}
                  >
                    {pickedOpt === activeQuestion.correctIndex
                      ? `Hebat! Kamu mendapat +${landedSeg.coins} Koin!`
                      : 'Belum tepat! Putar roda lagi untuk kesempatan berikutnya.'}
                  </div>
                  <p className="text-sm text-slate-700">
                    {activeQuestion.explanation}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
