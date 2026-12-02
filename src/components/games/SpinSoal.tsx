import React, { useState } from 'react';
import { CheckCircle2, Coins, Dices, Sparkles, XCircle } from 'lucide-react';
import { IPAS_QUIZ_BANK, SPIN_WHEEL_SEGMENTS } from '../../data/ipasQuestions';
import type { IpasQuizQuestion } from '../../types/app';
import { calculateSpinCoins, shuffleArray } from '../../utils/gameLogic';
import { Suara } from '../../utils/soundEngine';

interface SpinSoalProps {
  onEarnCoins: (coins: number, reason: string, isCorrect?: boolean) => void;
}

export const SpinSoal: React.FC<SpinSoalProps> = ({ onEarnCoins }) => {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [landedSeg, setLandedSeg] = useState<
    (typeof SPIN_WHEEL_SEGMENTS)[number] | null
  >(null);
  const [activeQuestion, setActiveQuestion] =
    useState<IpasQuizQuestion | null>(null);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [spinsDone, setSpinsDone] = useState(0);

  const count = SPIN_WHEEL_SEGMENTS.length;
  const segAngle = 360 / count;

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setPickedOpt(null);
    setActiveQuestion(null);
    Suara.playTone(440, 0.08, 'triangle', 0.1, 0);

    const targetIndex = Math.floor(Math.random() * count);
    const chosenSeg = SPIN_WHEEL_SEGMENTS[targetIndex];
    // Pointer is at top (270 deg in standard SVG coordinates where 0 is right).
    // Segment i spans [i*60 - 90, (i+1)*60 - 90] when rotation = 0.
    // Center of segment i relative to top is (i + 0.5)*60.
    // To bring segment center to top (0 deg), rotate by 360 - (i + 0.5)*60.
    const extraSpins = 4 * 360;
    const targetMod = (360 - (targetIndex + 0.5) * segAngle + 360) % 360;
    const currentMod = rotation % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    const nextRotation = rotation + extraSpins + delta;

    setRotation(nextRotation);

    setTimeout(() => {
      setSpinning(false);
      setLandedSeg(chosenSeg);
      const pool = IPAS_QUIZ_BANK.filter((q) => q.topicId === chosenSeg.topicId);
      const baseQ =
        pool[Math.floor(Math.random() * pool.length)] ?? IPAS_QUIZ_BANK[0];
      const correctText = baseQ.options[baseQ.correctIndex];
      const shuffled = shuffleArray(baseQ.options);
      setActiveQuestion({
        ...baseQ,
        options: shuffled,
        correctIndex: shuffled.indexOf(correctText),
      });
      setSpinsDone((n) => n + 1);
      Suara.playTone(660, 0.14, 'triangle', 0.12);
    }, 2200);
  };

  const handleAnswer = (optIdx: number) => {
    if (pickedOpt !== null || !activeQuestion || !landedSeg) return;
    setPickedOpt(optIdx);
    if (optIdx === activeQuestion.correctIndex) {
      const earned = calculateSpinCoins(activeQuestion.points, landedSeg.multiplier);
      Suara.playFeedback('coin');
      onEarnCoins(
        earned,
        `Spin Soal ${landedSeg.multiplier}x (+${earned} Koin)`,
        true
      );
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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Wheel Column */}
      <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col items-center gap-5 shadow-xs">
        <div className="text-center space-y-1">
          <h3 className="font-display text-2xl font-extrabold text-[#152440]">
            Roda Spin Soal Bab 1 &amp; 2
          </h3>
          <p className="text-sm text-slate-600">
            Putar roda untuk memilih subtopik PDF secara acak beserta pengali
            koinnya (1x–3x)!
          </p>
        </div>

        <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
          {/* Top Pointer */}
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
                ? 'transform 2.2s cubic-bezier(0.15, 0.85, 0.25, 1)'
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
                      y="-6"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="800"
                    >
                      {seg.multiplier}x KOIN
                    </text>
                    <text
                      x="0"
                      y="10"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9.5"
                      fontWeight="700"
                    >
                      {seg.label.split(' ').slice(0, 2).join(' ')}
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
        {!activeQuestion || !landedSeg ? (
          <div className="text-center space-y-3 py-10">
            <Sparkles className="w-10 h-10 text-amber-500 mx-auto" />
            <h4 className="font-display text-xl font-extrabold text-[#152440]">
              {spinning
                ? 'Menyiapkan soal dari buku IPAS...'
                : 'Klik "Putar Roda Soal!" untuk memulai'}
            </h4>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Setiap putaran mengambil soal langsung dari materi Bab 1 atau Bab 2
              dan mengalikan koin hadiahmu hingga 3 kali lipat!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <span className="font-bold text-xs uppercase tracking-wider text-slate-600">
                Topik Terpilih: {landedSeg.label}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 border border-amber-300 text-amber-950 font-mono text-xs font-extrabold tabular-nums">
                <Coins className="w-3.5 h-3.5 text-amber-600" />
                Pengali {landedSeg.multiplier}x ({calculateSpinCoins(activeQuestion.points, landedSeg.multiplier)} Koin)
              </span>
            </div>

            <h4 className="font-display text-xl font-extrabold text-[#152440] leading-snug">
              {activeQuestion.question}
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
                    ? `Hebat! Kamu mendapat +${calculateSpinCoins(
                        activeQuestion.points,
                        landedSeg.multiplier
                      )} Koin!`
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
  );
};
