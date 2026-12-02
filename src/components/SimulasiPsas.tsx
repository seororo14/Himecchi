import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Coins,
  FileText,
  GraduationCap,
  Lock,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { IPAS_CHAPTERS } from '../data/ipasChapters';
import { PSAS_QUESTION_BANK } from '../data/psasBank';
import type { PreparedPsasQuestion, PsasLevel, TopicId } from '../types/app';
import {
  calculatePsasCoins,
  getChapterProgress,
  preparePsasExam,
} from '../utils/gameLogic';
import { Suara } from '../utils/soundEngine';

interface SimulasiPsasProps {
  completedTopics: TopicId[];
  bestPsasScores: Partial<Record<PsasLevel, number>>;
  onGoToTopic: (topicId: TopicId) => void;
  onFinishPsas: (level: PsasLevel, score: number, rewardCoins: number) => void;
}

const LEVEL_INFO: Array<{
  id: PsasLevel;
  title: string;
  badge: string;
  desc: string;
  questionCount: number;
  coinBonus: number;
}> = [
  {
    id: 'mudah',
    title: 'Level Mudah',
    badge: 'Dasar & Pemahaman',
    desc: 'Menguji letak geografis & astronomis Indonesia, iklim tropis, maritim & agraris, tanaman dataran tinggi, pengertian kegiatan ekonomi, dan produksi.',
    questionCount: 12,
    coinBonus: 15,
  },
  {
    id: 'sedang',
    title: 'Level Sedang',
    badge: 'Aplikasi & Konteks',
    desc: 'Menguji dampak positif & negatif jalur ALKI, akulturasi pelabuhan, kerusakan SDA, peran teknologi UMKM, sarana prasarana, serta pengelolaan sampah.',
    questionCount: 12,
    coinBonus: 25,
  },
  {
    id: 'wni_sulit',
    title: 'Level WNI Sulit',
    badge: 'HOTS Isian & Uraian',
    desc: 'Tantangan tinggi dari bagian Isian & Uraian PSAS IPS: analisis keuntungan iklim tropis, profesi pesisir vs dataran tinggi, peran pemerintah sebagai konsumen, serta keterkaitan 4 faktor ekonomi.',
    questionCount: 12,
    coinBonus: 40,
  },
];

const DiagramPetaNusantara: React.FC = () => (
  <div className="rounded-2xl border-2 border-sky-300 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-4 sm:p-5 space-y-2.5 shadow-2xs">
    <div className="flex items-center justify-between gap-2 border-b border-sky-200 pb-2">
      <div className="font-display text-base sm:text-lg font-extrabold text-[#152440]">
        Peta Konsep: Posisi Silang &amp; Letak Astronomis Indonesia
      </div>
      <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
        Ilustrasi Soal IPS
      </span>
    </div>
    <svg
      viewBox="0 0 640 150"
      className="w-full h-auto rounded-xl bg-[#0B2545] border border-slate-300"
      role="img"
      aria-label="Diagram letak geografis antara dua benua dan dua samudra serta lintang bujur Indonesia"
    >
      <rect x="130" y="26" width="380" height="96" fill="none" stroke="#FACC15" strokeDasharray="6 4" strokeWidth="1.8" />
      <line x1="40" y1="70" x2="600" y2="70" stroke="#FDE047" strokeDasharray="4 4" strokeWidth="1.5" />
      <polygon points="155,44 210,88 195,98 145,54" fill="#34D399" />
      <polygon points="212,96 290,104 286,112 208,104" fill="#34D399" />
      <polygon points="235,46 300,52 292,86 234,80" fill="#34D399" />
      <polygon points="325,52 365,54 352,88 324,80" fill="#34D399" />
      <polygon points="415,66 490,78 490,106 420,92" fill="#34D399" />
      <text x="320" y="18" textAnchor="middle" fontSize="12" fontWeight="800" fill="#BAE6FD">
        Benua Asia • 6° LU – 11° LS • Samudra Pasifik
      </text>
      <text x="320" y="140" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FDBA74">
        Samudra Hindia • 95° BT – 141° BT • Benua Australia
      </text>
    </svg>
  </div>
);

const DiagramAlurEkonomi: React.FC = () => (
  <div className="rounded-2xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-4 sm:p-5 space-y-2.5 shadow-2xs">
    <div className="flex items-center justify-between gap-2 border-b border-emerald-200 pb-2">
      <div className="font-display text-base sm:text-lg font-extrabold text-[#152440]">
        Diagram Siklus Kegiatan &amp; Masalah Ekonomi Daerah
      </div>
      <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
        Ilustrasi Soal IPS
      </span>
    </div>
    <svg
      viewBox="0 0 640 130"
      className="w-full h-auto rounded-xl bg-[#0F172A] border border-slate-300"
      role="img"
      aria-label="Alur produksi, distribusi, konsumsi dan faktor penunjangnya"
    >
      <rect x="28" y="28" width="155" height="68" rx="10" fill="#065F46" stroke="#34D399" strokeWidth="2" />
      <text x="105" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFF">1. PRODUKSI</text>
      <text x="105" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#D1FAE5">SDA • Barang &amp; Jasa</text>
      <line x1="186" y1="62" x2="236" y2="62" stroke="#FACC15" strokeWidth="3.5" />
      <rect x="242" y="28" width="155" height="68" rx="10" fill="#075985" stroke="#38BDF8" strokeWidth="2" />
      <text x="319" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFF">2. DISTRIBUSI</text>
      <text x="319" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#E0F2FE">Jalan, Pelabuhan &amp; Pasar</text>
      <line x1="400" y1="62" x2="450" y2="62" stroke="#FACC15" strokeWidth="3.5" />
      <rect x="456" y="28" width="155" height="68" rx="10" fill="#5B21B6" stroke="#A78BFA" strokeWidth="2" />
      <text x="533" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFF">3. KONSUMSI</text>
      <text x="533" y="75" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#EDE9FE">Warga &amp; Sampah 3R</text>
    </svg>
  </div>
);

export const SimulasiPsas: React.FC<SimulasiPsasProps> = ({
  completedTopics,
  bestPsasScores,
  onGoToTopic,
  onFinishPsas,
}) => {
  const progress = getChapterProgress(completedTopics);

  const [selectedLevel, setSelectedLevel] = useState<PsasLevel>('mudah');
  const [phase, setPhase] = useState<'lobby' | 'exam' | 'result'>('lobby');
  const [questions, setQuestions] = useState<PreparedPsasQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [finalScore, setFinalScore] = useState(0);
  const [earnedCoins, setEarnedCoins] = useState(0);

  // Countdown timer during exam
  useEffect(() => {
    if (phase !== 'exam') return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timer);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  // Auto-submit if time runs out
  useEffect(() => {
    if (phase === 'exam' && secondsLeft === 0 && questions.length > 0) {
      handleSubmitExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  // LOCKED GATE SCREEN
  if (!progress.unlocked) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <section className="rounded-2xl border-2 border-amber-300 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center shrink-0">
              <Lock className="w-8 h-8 text-amber-700" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                Akses Terkunci • Progres Terstruktur
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#152440]">
                Simulasi Ujian PSAS IPS Kelas 5
              </h1>
              <p className="text-sm sm:text-base text-slate-600">
                Selesaikan seluruh topik pada{' '}
                <strong className="text-[#152440]">
                  Bab 1 (Di Mana Indonesia Berada?) dan Bab 2 (Majulah Daerahku!)
                </strong>{' '}
                terlebih dahulu agar pembelajaran terstruktur sebelum membuka
                Simulasi Ujian PSAS IPS!
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#FAF8F2] border border-slate-200 p-4 space-y-2">
            <div className="flex items-center justify-between text-sm font-extrabold text-[#152440]">
              <span>Progres Penyelesaian Materi</span>
              <span className="font-mono tabular-nums">
                {progress.totalDone} / {progress.totalRequired} Topik Selesai
              </span>
            </div>
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-teal-500 transition-all"
                style={{
                  width: `${Math.round(
                    (progress.totalDone / progress.totalRequired) * 100
                  )}%`,
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {IPAS_CHAPTERS.map((topic) => {
              const done = completedTopics.includes(topic.id);
              return (
                <div
                  key={topic.id}
                  className={`p-4 rounded-xl border flex items-center justify-between gap-3 ${
                    done
                      ? 'bg-emerald-50 border-emerald-300'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      {topic.code}
                    </div>
                    <div className="font-bold text-sm text-[#152440]">
                      {topic.title}
                    </div>
                  </div>
                  {done ? (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      Selesai
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onGoToTopic(topic.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#152440] hover:bg-slate-800 text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Pelajari
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  const startExam = (level: PsasLevel) => {
    const info = LEVEL_INFO.find((l) => l.id === level) ?? LEVEL_INFO[0];
    const prepared = preparePsasExam(PSAS_QUESTION_BANK, level, info.questionCount);
    setSelectedLevel(level);
    setQuestions(prepared);
    setCurrentIdx(0);
    setAnswers({});
    setSecondsLeft(600);
    setFinalScore(0);
    setEarnedCoins(0);
    setPhase('exam');
    Suara.playTone(587.33, 0.12, 'triangle', 0.1);
  };

  function handleSubmitExam() {
    if (questions.length === 0) return;
    let correct = 0;
    for (const q of questions) {
      if (answers[q.id] === q.correctIndex) correct++;
    }
    const score = Math.round((correct / questions.length) * 100);
    const info = LEVEL_INFO.find((l) => l.id === selectedLevel)!;
    const reward = calculatePsasCoins(score, info.coinBonus);
    setFinalScore(score);
    setEarnedCoins(reward);
    setPhase('result');
    Suara.playFeedback(score >= 70 ? 'win' : 'correct');
    onFinishPsas(selectedLevel, score, reward);
  }

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {phase === 'lobby' && (
        <div className="space-y-6">
          <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  Terbuka • Bank Soal PSAS IPS Semester Ganjil Kelas 5
                </div>
                <h1 className="font-display text-3xl font-extrabold text-[#152440]">
                  Simulasi Ujian PSAS IPS (40 Soal Resmi)
                </h1>
                <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
                  Pilih tingkat kesulitan ujian! Sistem anti-kecurangan otomatis{' '}
                  <strong className="text-[#152440]">
                    mengacak urutan nomor soal, mengacak pilihan A–D, dan
                    mengubah variasi narasi soal
                  </strong>{' '}
                  di setiap sesi ujian.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-extrabold">
                <Shuffle className="w-4 h-4 text-amber-600" />
                Anti-Cheat Aktif
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {LEVEL_INFO.map((lvl) => {
                const best = bestPsasScores[lvl.id];
                return (
                  <div
                    key={lvl.id}
                    className={`rounded-2xl border-2 p-5 flex flex-col justify-between gap-4 transition ${
                      lvl.id === 'wni_sulit'
                        ? 'border-rose-300 bg-rose-50/40'
                        : lvl.id === 'sedang'
                        ? 'border-amber-300 bg-amber-50/40'
                        : 'border-emerald-300 bg-emerald-50/40'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-extrabold uppercase text-slate-600">
                          {lvl.badge}
                        </span>
                        {best !== undefined && (
                          <span className="font-mono text-xs font-extrabold text-emerald-700 tabular-nums">
                            Terbaik: {best}
                          </span>
                        )}
                      </div>
                      <h2 className="font-display text-2xl font-extrabold text-[#152440]">
                        {lvl.title}
                      </h2>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {lvl.desc}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-200/80">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                        <span>{lvl.questionCount} Soal Acak • 10 Menit</span>
                        <span className="inline-flex items-center gap-1 text-amber-800 font-extrabold">
                          <Coins className="w-3.5 h-3.5 text-amber-600" />
                          s.d. +{lvl.coinBonus}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => startExam(lvl.id)}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#152440] hover:bg-slate-800 text-white font-extrabold text-sm transition cursor-pointer inline-flex items-center justify-center gap-2"
                      >
                        <GraduationCap className="w-4 h-4" />
                        Mulai Simulasi {lvl.title}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {phase === 'exam' && questions[currentIdx] && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Question Card */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="space-y-0.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                  {LEVEL_INFO.find((l) => l.id === selectedLevel)?.title} •{' '}
                  {questions[currentIdx].competency}
                </div>
                <div className="font-mono text-xs text-slate-500 font-bold">
                  Soal Acak No. {questions[currentIdx].orderNumber} dari{' '}
                  {questions.length}
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-300 font-mono text-sm font-extrabold text-amber-950 tabular-nums">
                <Clock className="w-4 h-4 text-amber-600" />
                {formatTimer(secondsLeft)}
              </div>
            </div>

            {questions[currentIdx].hasMapDiagram && <DiagramPetaNusantara />}
            {questions[currentIdx].hasEconomyDiagram && <DiagramAlurEkonomi />}

            <div className="font-display text-lg sm:text-xl font-extrabold text-[#152440] whitespace-pre-line leading-relaxed">
              {questions[currentIdx].prompt}
            </div>

            <div className="space-y-2.5">
              {questions[currentIdx].options.map((opt, optIdx) => {
                const isSelected = answers[questions[currentIdx].id] === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [questions[currentIdx].id]: optIdx,
                      }))
                    }
                    className={`w-full text-left px-4 py-3.5 rounded-xl border-2 text-sm sm:text-base font-bold transition cursor-pointer ${
                      isSelected
                        ? 'border-[#152440] bg-slate-100 text-[#152440]'
                        : 'border-slate-200 bg-[#FAF8F2] hover:border-amber-300 text-slate-800'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}. {opt}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 font-bold text-sm text-[#152440] cursor-pointer"
              >
                Sebelumnya
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                  }
                  className="px-5 py-2 rounded-xl bg-[#152440] hover:bg-slate-800 text-white font-extrabold text-sm cursor-pointer"
                >
                  Selanjutnya
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm cursor-pointer shadow-xs"
                >
                  Selesai &amp; Nilai Ujian
                </button>
              )}
            </div>
          </div>

          {/* Question Navigator Sidebar */}
          <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
            <div className="font-display text-lg font-extrabold text-[#152440] flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-600" />
              Navigasi Nomor Soal
            </div>

            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const answered = answers[q.id] !== undefined;
                const active = idx === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-11 rounded-xl font-mono text-sm font-extrabold border-2 transition cursor-pointer ${
                      active
                        ? 'border-[#152440] bg-[#152440] text-white'
                        : answered
                        ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-[#FAF8F2] text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-slate-600 font-semibold">
              Terjawab:{' '}
              <span className="font-mono font-extrabold text-[#152440]">
                {Object.keys(answers).length} / {questions.length}
              </span>
            </div>

            <button
              type="button"
              onClick={handleSubmitExam}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm cursor-pointer"
            >
              Kumpulkan Jawaban Sekarang
            </button>
          </aside>
        </div>
      )}

      {phase === 'result' && (
        <div className="space-y-6">
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center space-y-4 shadow-xs">
            <Award className="w-12 h-12 text-amber-500 mx-auto" />
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Hasil Simulasi {LEVEL_INFO.find((l) => l.id === selectedLevel)?.title}
              </div>
              <h2 className="font-display text-4xl font-extrabold text-[#152440] tabular-nums">
                Nilai Kamu: {finalScore} / 100
              </h2>
              <p className="text-sm sm:text-base font-bold text-emerald-700 inline-flex items-center justify-center gap-1.5">
                <Coins className="w-4 h-4 text-amber-500" />
                Hadiah Simulasi PSAS: +{earnedCoins} Koin Avatar!
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => startExam(selectedLevel)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#152440] hover:bg-slate-800 text-white font-extrabold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi dengan Narasi &amp; Urutan Acak Baru
              </button>
              <button
                type="button"
                onClick={() => setPhase('lobby')}
                className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 font-bold text-sm text-[#152440] cursor-pointer"
              >
                Pilih Level Lain
              </button>
            </div>
          </section>

          {/* Detailed Review */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h3 className="font-display text-xl font-extrabold text-[#152440]">
              Pembahasan Soal Simulasi PSAS
            </h3>
            <div className="space-y-3">
              {questions.map((q) => {
                const picked = answers[q.id];
                const isRight = picked === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`rounded-xl border p-4 space-y-2 ${
                      isRight
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : 'bg-rose-50/50 border-rose-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-bold text-sm text-[#152440] whitespace-pre-line">
                        {q.orderNumber}. {q.prompt}
                      </div>
                      {isRight ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      )}
                    </div>
                    <div className="text-xs font-bold text-slate-700">
                      Jawabanmu:{' '}
                      <span
                        className={
                          isRight ? 'text-emerald-700' : 'text-rose-700'
                        }
                      >
                        {picked !== undefined
                          ? q.options[picked]
                          : '(Tidak dijawab)'}
                      </span>{' '}
                      • Kunci:{' '}
                      <span className="text-emerald-800">
                        {q.options[q.correctIndex]}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{q.explanation}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
