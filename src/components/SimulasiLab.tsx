import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Coins,
  Globe2,
  Sparkles,
  Store,
} from 'lucide-react';
import { ALL_SIMS } from '../simulations/allSims';
import { buatPanggung, buatUI, SimInstance } from '../simulations/simCanvasUtils';
import { SIM_CHALLENGES } from '../data/ipasQuestions';
import { Suara } from '../utils/soundEngine';

interface SimulasiLabProps {
  activeSimId: string;
  onSelectSim: (simId: string) => void;
  completedSimChallenges: string[];
  onCompleteChallenge: (challengeId: string, coins: number) => void;
}

export const SimulasiLab: React.FC<SimulasiLabProps> = ({
  activeSimId,
  onSelectSim,
  completedSimChallenges,
  onCompleteChallenge,
}) => {
  const sim = ALL_SIMS.find((s) => s.id === activeSimId) ?? ALL_SIMS[0];
  const simIndex = ALL_SIMS.indexOf(sim);
  const simsInBab = ALL_SIMS.filter((s) => s.bab === sim.bab);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bacaRef = useRef<HTMLDivElement | null>(null);
  const kontrolRef = useRef<HTMLDivElement | null>(null);

  const [challengePick, setChallengePick] = useState<Record<string, number>>({});
  const [challengeStatus, setChallengeStatus] = useState<
    Record<string, 'correct' | 'wrong'>
  >({});

  // Mount and animate the active Canvas physics simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    const baca = bacaRef.current;
    const kontrol = kontrolRef.current;
    if (!canvas || !baca || !kontrol) return;

    kontrol.innerHTML = '';
    baca.innerHTML = '';
    Suara.diam();

    const panggung = buatPanggung(canvas, sim.tinggi);
    panggung.ukur();
    const ui = buatUI(kontrol, baca, sim.bab);
    const instance: SimInstance = sim.mulai(panggung, ui);
    instance.gambar(0);

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000 || 0);
      lastTime = now;
      if (panggung.ukur() && sim.id === 'pelangi') {
        panggung.c.clearRect(0, 0, panggung.W, panggung.H);
      }
      instance.gambar(dt);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const handleResize = () => {
      if (panggung.ukur()) instance.gambar(0);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      if (instance.berhenti) instance.berhenti();
      Suara.diam();
    };
  }, [sim]);

  const relatedChallenge =
    SIM_CHALLENGES.find((c) => c.simId === sim.id) ??
    SIM_CHALLENGES.find((c) => c.bab === sim.bab);

  const handleSubmitChallenge = (challengeId: string, correctIndex: number, reward: number) => {
    const chosen = challengePick[challengeId];
    if (chosen === undefined) return;
    if (chosen === correctIndex) {
      Suara.playFeedback('coin');
      setChallengeStatus((prev) => ({ ...prev, [challengeId]: 'correct' }));
      onCompleteChallenge(challengeId, reward);
    } else {
      Suara.playFeedback('wrong');
      setChallengeStatus((prev) => ({ ...prev, [challengeId]: 'wrong' }));
    }
  };

  return (
    <div className="space-y-5">
      {/* Chapter Toggle */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSelectSim(ALL_SIMS.find((s) => s.bab === 1)!.id)}
          className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer ${
            sim.bab === 1
              ? 'border-sky-500 bg-sky-100 text-sky-950 shadow-xs'
              : 'border-slate-200 bg-white hover:bg-sky-50/40 text-[#152440]'
          }`}
        >
          <div className="font-display text-lg font-extrabold flex items-center gap-2">
            <Globe2 className="w-5 h-5 text-sky-700" />
            Bab 1: 5 Simulasi Nusantara
          </div>
          <div className="text-xs font-bold text-slate-600">
            Peta Astronomis, Darat vs Laut &amp; Lempeng, Iklim &amp; Ketinggian, Jalur ALKI, Maritim &amp; Agraris
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectSim(ALL_SIMS.find((s) => s.bab === 2)!.id)}
          className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer ${
            sim.bab === 2
              ? 'border-emerald-500 bg-emerald-100 text-emerald-950 shadow-xs'
              : 'border-slate-200 bg-white hover:bg-emerald-50/40 text-[#152440]'
          }`}
        >
          <div className="font-display text-lg font-extrabold flex items-center gap-2">
            <Store className="w-5 h-5 text-emerald-700" />
            Bab 2: 4 Simulasi Ekonomi Daerah
          </div>
          <div className="text-xs font-bold text-slate-600">
            Rantai Produksi-Distribusi-Konsumsi, Piramida Kebutuhan, 4 Faktor Ekonomi, Pelaku Bijak &amp; 3R
          </div>
        </button>
      </div>

      {/* Simulation Tabs */}
      <nav
        aria-label="Daftar Simulasi"
        className="flex flex-wrap gap-2"
      >
        {simsInBab.map((item, idx) => {
          const active = item.id === sim.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSim(item.id)}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition cursor-pointer border ${
                active
                  ? sim.bab === 1
                    ? 'bg-sky-500 border-sky-600 text-white shadow-xs'
                    : 'bg-emerald-600 border-emerald-700 text-white shadow-xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {idx + 1}. {item.tab}
            </button>
          );
        })}
      </nav>

      {/* Title & Lead */}
      <div className="space-y-1">
        <h2
          className={`font-display text-2xl sm:text-3xl font-extrabold ${
            sim.bab === 1 ? 'text-sky-700' : 'text-emerald-700'
          }`}
        >
          {sim.judul}
        </h2>
        <p className="text-slate-600 text-base max-w-3xl">{sim.lead}</p>
      </div>

      {/* Main Lab Stage */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-[#0C1530] w-full">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`Kanvas simulasi: ${sim.judul}`}
            className="block w-full touch-pan-y"
          />
        </div>
        <div
          ref={bacaRef}
          aria-live="polite"
          className="px-4 sm:px-5 py-3.5 border-b border-slate-200 bg-[#FAF8F2] text-sm sm:text-base text-[#152440] tabular-nums min-h-[68px] [&_.besar]:font-display [&_.besar]:text-lg [&_b]:text-[#152440]"
        />
        <div
          ref={kontrolRef}
          className="px-4 sm:px-5 py-4 flex flex-wrap gap-4 items-end bg-white"
        />
      </div>

      {/* Mode Gamifikasi: Menganalisis Simulasi */}
      {relatedChallenge && (
        <section className="rounded-2xl border-2 border-indigo-200 bg-indigo-50/60 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-indigo-700 shrink-0" />
              <h3 className="font-display text-xl font-extrabold text-[#152440]">
                Misi Analisis Simulasi
              </h3>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-100 border border-amber-300 text-amber-950 text-xs font-extrabold tabular-nums">
              {completedSimChallenges.includes(relatedChallenge.id) ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Misi Selesai (+{relatedChallenge.rewardCoins} Koin)
                </>
              ) : (
                <>
                  <Coins className="w-4 h-4 text-amber-600" />
                  Hadiah +{relatedChallenge.rewardCoins} Koin
                </>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-indigo-100 p-4 space-y-3">
            <div className="font-extrabold text-sm text-indigo-900">
              {relatedChallenge.title}
            </div>
            <p className="text-sm text-[#152440] leading-relaxed">
              {relatedChallenge.prompt}
            </p>
            <p className="text-xs font-semibold text-slate-500">
              Petunjuk uji coba: {relatedChallenge.hint}
            </p>

            {relatedChallenge.options &&
              relatedChallenge.correctIndex !== undefined && (
                <div className="space-y-2 pt-1">
                  {relatedChallenge.options.map((opt, idx) => {
                    const picked = challengePick[relatedChallenge.id] === idx;
                    const status = challengeStatus[relatedChallenge.id];
                    const isRight = idx === relatedChallenge.correctIndex;
                    let cls =
                      'border-slate-200 bg-[#FAF8F2] hover:bg-slate-100 text-[#152440]';
                    if (status === 'correct' && isRight) {
                      cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                    } else if (status === 'wrong' && picked) {
                      cls = 'border-rose-400 bg-rose-50 text-rose-900 font-bold';
                    } else if (picked) {
                      cls = 'border-indigo-600 bg-indigo-50 text-indigo-950 font-bold';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setChallengePick((p) => ({
                            ...p,
                            [relatedChallenge.id]: idx,
                          }));
                          setChallengeStatus((p) => {
                            const copy = { ...p };
                            delete copy[relatedChallenge.id];
                            return copy;
                          });
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition cursor-pointer ${cls}`}
                      >
                        {String.fromCharCode(65 + idx)}. {opt}
                      </button>
                    );
                  })}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      disabled={challengePick[relatedChallenge.id] === undefined}
                      onClick={() =>
                        handleSubmitChallenge(
                          relatedChallenge.id,
                          relatedChallenge.correctIndex!,
                          relatedChallenge.rewardCoins
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-300 text-white font-extrabold text-sm transition cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      Periksa Analisis
                    </button>

                    {challengeStatus[relatedChallenge.id] === 'correct' && (
                      <span className="text-sm font-bold text-emerald-700">
                        Tepat sekali! {relatedChallenge.explanation}
                      </span>
                    )}
                    {challengeStatus[relatedChallenge.id] === 'wrong' && (
                      <span className="text-sm font-bold text-rose-700">
                        Belum tepat. Coba gerakkan lagi simulasinya di atas lalu pilih jawaban terbaik!
                      </span>
                    )}
                  </div>
                </div>
              )}
          </div>

          {/* Quick jump to other analysis challenges */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-bold text-slate-600">
              Misi Analisis Lainnya:
            </span>
            {SIM_CHALLENGES.map((sc) => {
              const done = completedSimChallenges.includes(sc.id);
              const isCurrent = sc.simId === sim.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => onSelectSim(sc.simId)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    isCurrent
                      ? 'bg-[#152440] text-white border-[#152440]'
                      : done
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {done ? '✓ ' : ''}
                  {ALL_SIMS.find((s) => s.id === sc.simId)?.tab}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* 4 Structured Explanation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <h3 className="font-display text-lg font-extrabold text-[#152440]">
            Coba ini
          </h3>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700">
            {sim.coba.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <h3 className="font-display text-lg font-extrabold text-[#152440]">
            Kenapa bisa begitu?
          </h3>
          <div
            className="text-sm text-slate-700 space-y-2 [&_ul]:list-disc [&_ul]:pl-5"
            dangerouslySetInnerHTML={{ __html: sim.kenapa }}
          />
        </section>

        <section
          className={`bg-white rounded-2xl border-2 p-5 space-y-2 ${
            sim.bab === 1 ? 'border-sky-400' : 'border-emerald-500'
          }`}
        >
          <h3 className="font-display text-lg font-extrabold text-[#152440]">
            Konsep &amp; Rumus Utama
          </h3>
          <p className="text-sm font-bold text-[#152440]">{sim.hukum.nama}</p>
          <p className="font-mono text-sm font-bold bg-[#FAF8F2] border border-slate-200 rounded-xl px-3 py-2 text-center text-[#152440]">
            {sim.hukum.rumus}
          </p>
          <p className="text-sm text-slate-600">{sim.hukum.arti}</p>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
          <h3 className="font-display text-lg font-extrabold text-[#152440]">
            Ada di sekitarmu
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            {sim.sekitar}
          </p>
        </section>
      </div>

      {/* Prev / Next Navigation */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={simIndex <= 0}
          onClick={() => simIndex > 0 && onSelectSim(ALL_SIMS[simIndex - 1].id)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-bold text-[#152440] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          {simIndex > 0 ? ALL_SIMS[simIndex - 1].tab : 'Awal'}
        </button>
        <button
          type="button"
          disabled={simIndex >= ALL_SIMS.length - 1}
          onClick={() =>
            simIndex < ALL_SIMS.length - 1 &&
            onSelectSim(ALL_SIMS[simIndex + 1].id)
          }
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-bold text-[#152440] cursor-pointer"
        >
          {simIndex < ALL_SIMS.length - 1
            ? ALL_SIMS[simIndex + 1].tab
            : 'Selesai'}
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
