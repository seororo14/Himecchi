import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Coins,
  FileText,
  GraduationCap,
  Lock,
  RotateCcw,
  Scale,
  ShieldCheck,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { MATERI_CHAPTERS } from '../data/materiChapters';
import { PSAS_QUESTION_BANK } from '../data/psasBank';
import type {
  PsasDifficulty,
  PsasScoreKey,
  ShuffledPsasQuestion,
  SubjectId,
  TopicId,
} from '../types/app';
import {
  evaluatePsasScore,
  getSubjectProgress,
  makePsasScoreKey,
  preparePsasExam,
} from '../utils/gameLogic';
import { Suara } from '../utils/soundEngine';
import type { ActivityAnswer } from '../firebase/rewards';

interface SimulasiPsasProps {
  completedTopics: TopicId[];
  bestPsasScores: Partial<Record<PsasScoreKey, number>>;
  initialSubject?: SubjectId;
  onGoToTopic: (topicId: TopicId) => void;
  onFinishPsas: (
    subject: SubjectId,
    level: PsasDifficulty,
    score: number,
    rewardCoins: number,
    answers: ActivityAnswer[]
  ) => void;
}

const LEVEL_INFO: Array<{
  id: PsasDifficulty;
  title: string;
  badge: string;
  descBySubject: Partial<Record<SubjectId, string>>;
  questionCount: number;
  extraBonus: number;
}> = [
  {
    id: 'mudah',
    title: 'Level Mudah',
    badge: 'Dasar & Pemahaman',
    descBySubject: {
      pancasila:
        'Menguji pemahaman dasar sejarah lahirnya Pancasila, pengertian pandangan hidup, 4 macam norma, serta keragaman budaya dan ikon daerah Indonesia.',
      fiqih:
        'Menguji hukum asal halal-thoyyib, arti khamr, pengecualian 2 bangkai halal, arti adz-dzakaah, batas aurat, serta makna tasyabbuh.',
    },
    questionCount: 12,
    extraBonus: 0,
  },
  {
    id: 'sedang',
    title: 'Level Sedang',
    badge: 'Aplikasi & Konteks',
    descBySubject: {
      pancasila:
        'Menguji penerapan nilai Pancasila di rumah/sekolah/masyarakat, studi kasus pelanggaran norma kesusilaan/kesopanan/hukum, dan sikap musyawarah mufakat.',
      fiqih:
        'Menguji hukum lele pakan pelet, bahaya narkotika & dampaknya, klasifikasi hewan haram dan jallaalah, alat sembelihan terlarang, serta adab berpakaian.',
    },
    questionCount: 12,
    extraBonus: 4,
  },
  {
    id: 'wni_sulit',
    title: 'Level WNI Sulit',
    badge: 'HOTS Isian & Uraian',
    descBySubject: {
      pancasila:
        'Tantangan tinggi dari soal Isian & Uraian PSAS Pendidikan Pancasila: analisis kasus hoaks media sosial, fungsi tiga tanggal sejarah Pancasila, serta pelestarian budaya NKRI.',
      fiqih:
        'Tantangan tinggi dari soal Isian & Uraian PSAS Fiqih: kondisi rukhshah darurat, teknik penyembelihan nahr & \'aqr, hukum air fermentasi 5 bulan, serta potongan rambut qaza\'.',
    },
    questionCount: 12,
    extraBonus: 8,
  },
];

export const SimulasiPsas: React.FC<SimulasiPsasProps> = ({
  completedTopics,
  bestPsasScores,
  initialSubject = 'pancasila',
  onGoToTopic,
  onFinishPsas,
}) => {
  const [selectedSubject, setSelectedSubject] =
    useState<SubjectId>(initialSubject);
  const [selectedLevel, setSelectedLevel] = useState<PsasDifficulty>('mudah');
  const [phase, setPhase] = useState<'lobby' | 'exam' | 'result'>('lobby');
  const [questions, setQuestions] = useState<ShuffledPsasQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [finalScore, setFinalScore] = useState(0);
  const [earnedCoins, setEarnedCoins] = useState(0);

  useEffect(() => {
    setSelectedSubject(initialSubject);
    setPhase('lobby');
  }, [initialSubject]);

  const subjectProgress = getSubjectProgress(completedTopics, selectedSubject);
  const subjectChapters = MATERI_CHAPTERS.filter(
    (c) => c.subject === selectedSubject
  );
  const subjectLabel =
    selectedSubject === 'pancasila' ? 'Pendidikan Pancasila' : 'Fiqih Islam';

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

  useEffect(() => {
    if (phase === 'exam' && secondsLeft === 0 && questions.length > 0) {
      handleSubmitExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  const handleSwitchSubject = (nextSub: SubjectId) => {
    setSelectedSubject(nextSub);
    setPhase('lobby');
    setQuestions([]);
    setAnswers({});
  };

  const startExam = (level: PsasDifficulty) => {
    const info = LEVEL_INFO.find((l) => l.id === level) ?? LEVEL_INFO[0];
    const prepared = preparePsasExam(
      PSAS_QUESTION_BANK,
      selectedSubject,
      level,
      info.questionCount
    );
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
    const evaluated = evaluatePsasScore(correct, questions.length);
    const info = LEVEL_INFO.find((l) => l.id === selectedLevel) ?? LEVEL_INFO[0];
    const totalCoins = evaluated.passed
      ? evaluated.bonusCoins + info.extraBonus
      : Math.max(2, Math.floor(evaluated.score / 30));
    setFinalScore(evaluated.score);
    setEarnedCoins(totalCoins);
    setPhase('result');
    Suara.playFeedback(evaluated.passed ? 'win' : 'correct');
    onFinishPsas(
      selectedSubject,
      selectedLevel,
      evaluated.score,
      totalCoins,
      questions.map((q) => ({
        questionId: q.id,
        selectedAnswer: q.options[answers[q.id]] ?? '',
      }))
    );
  }

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const pknProgress = getSubjectProgress(completedTopics, 'pancasila');
  const fqProgress = getSubjectProgress(completedTopics, 'fiqih');

  return (
    <div className="space-y-6">
      {/* Separated Subject Tabs (always visible when in lobby or locked) */}
      {phase !== 'exam' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => handleSwitchSubject('pancasila')}
            className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer flex items-center justify-between gap-3 ${
              selectedSubject === 'pancasila'
                ? 'border-rose-500 bg-rose-50 text-rose-950 shadow-sm'
                : 'border-slate-200 bg-white hover:bg-rose-50/40 text-[#152440]'
            }`}
          >
            <div>
              <div className="font-display text-lg sm:text-xl font-extrabold flex items-center gap-2">
                <Scale className="w-5 h-5 text-rose-600 shrink-0" />
                Ujian PSAS Pendidikan Pancasila
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-600">
                36 Soal Khusus Pendidikan Pancasila (Bab 1–4)
              </div>
            </div>
            <span
              className={`font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg border shrink-0 ${
                pknProgress.unlocked
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                  : 'bg-amber-50 border-amber-300 text-amber-800'
              }`}
            >
              {pknProgress.unlocked
                ? 'Terbuka'
                : `${pknProgress.done}/${pknProgress.total} Bab`}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSwitchSubject('fiqih')}
            className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer flex items-center justify-between gap-3 ${
              selectedSubject === 'fiqih'
                ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-sm'
                : 'border-slate-200 bg-white hover:bg-emerald-50/40 text-[#152440]'
            }`}
          >
            <div>
              <div className="font-display text-lg sm:text-xl font-extrabold flex items-center gap-2">
                <BookOpenCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                Ujian PSAS Fiqih Islam
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-600">
                36 Soal Khusus Fiqih Kelas 5 (Bab 1–6)
              </div>
            </div>
            <span
              className={`font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg border shrink-0 ${
                fqProgress.unlocked
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                  : 'bg-amber-50 border-amber-300 text-amber-800'
              }`}
            >
              {fqProgress.unlocked
                ? 'Terbuka'
                : `${fqProgress.done}/${fqProgress.total} Bab`}
            </span>
          </button>
        </div>
      )}

      {/* LOCKED GATE SCREEN FOR SELECTED SUBJECT */}
      {!subjectProgress.unlocked ? (
        <section className="rounded-2xl border-2 border-amber-300 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center shrink-0">
              <Lock className="w-8 h-8 text-amber-700" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                Akses Terkunci • Khusus {subjectLabel}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#152440]">
                Simulasi Ujian PSAS {subjectLabel}
              </h1>
              <p className="text-sm sm:text-base text-slate-600">
                Selesaikan seluruh {subjectProgress.total} bab pada mata pelajaran{' '}
                <strong className="text-[#152440]">{subjectLabel}</strong> di menu
                Materi terlebih dahulu untuk membuka Simulasi Ujian PSAS pelajaran ini!
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#FAF8F2] border border-slate-200 p-4 space-y-2">
            <div className="flex items-center justify-between text-sm font-extrabold text-[#152440]">
              <span>Progres {subjectLabel}</span>
              <span className="font-mono tabular-nums">
                {subjectProgress.done} / {subjectProgress.total} Bab Selesai
              </span>
            </div>
            <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${
                  selectedSubject === 'pancasila'
                    ? 'bg-rose-500'
                    : 'bg-emerald-600'
                }`}
                style={{ width: `${subjectProgress.pct}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {subjectChapters.map((topic) => {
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
                      Bab {topic.babNumber}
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
      ) : (
        <>
          {phase === 'lobby' && (
            <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    Terbuka • Bank Soal Resmi {subjectLabel}
                  </div>
                  <h1 className="font-display text-3xl font-extrabold text-[#152440]">
                    Simulasi Ujian PSAS {subjectLabel} (36 Soal)
                  </h1>
                  <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
                    Soal khusus mata pelajaran{' '}
                    <strong className="text-[#152440]">{subjectLabel}</strong>.
                    Sistem otomatis{' '}
                    <strong className="text-[#152440]">
                      mengacak nomor urut soal, mengacak pilihan A–D, dan mengubah
                      narasi soal
                    </strong>{' '}
                    setiap kali ujian dimulai!
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs font-extrabold">
                  <Shuffle className="w-4 h-4 text-amber-600" />
                  Urutan, Opsi &amp; Narasi Diacak
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {LEVEL_INFO.map((lvl) => {
                  const best =
                    bestPsasScores[makePsasScoreKey(selectedSubject, lvl.id)];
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
                          {lvl.descBySubject[selectedSubject] ?? 'Materi dan bank soal mata pelajaran ini sedang disiapkan untuk kurikulum baru.'}
                        </p>
                      </div>

                      <div className="space-y-3 pt-2 border-t border-slate-200/80">
                        <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                          <span>{lvl.questionCount} Soal Acak • 10 Menit</span>
                          <span className="inline-flex items-center gap-1 text-amber-800 font-extrabold">
                            <Coins className="w-3.5 h-3.5 text-amber-600" />
                            s.d. +{15 + lvl.extraBonus}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => startExam(lvl.id)}
                          className="w-full py-2.5 px-4 rounded-xl bg-[#152440] hover:bg-slate-800 text-white font-extrabold text-sm transition cursor-pointer inline-flex items-center justify-center gap-2"
                        >
                          <GraduationCap className="w-4 h-4" />
                          Mulai {lvl.title}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {phase === 'exam' && questions[currentIdx] && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="space-y-0.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                      {subjectLabel} •{' '}
                      {LEVEL_INFO.find((l) => l.id === selectedLevel)?.title} •{' '}
                      {questions[currentIdx].badgeLabel}
                    </div>
                    <div className="font-mono text-xs text-slate-500 font-bold">
                      Soal Acak No. {currentIdx + 1} dari {questions.length}
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-300 font-mono text-sm font-extrabold text-amber-950 tabular-nums">
                    <Clock className="w-4 h-4 text-amber-600" />
                    {formatTimer(secondsLeft)}
                  </div>
                </div>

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

              <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-xs">
                <div className="font-display text-lg font-extrabold text-[#152440] flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  Navigasi Nomor Soal
                </div>

                <div className="grid grid-cols-4 gap-2">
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
                    Hasil Simulasi {subjectLabel} •{' '}
                    {LEVEL_INFO.find((l) => l.id === selectedLevel)?.title}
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

              <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
                <h3 className="font-display text-xl font-extrabold text-[#152440]">
                  Pembahasan Soal {subjectLabel}
                </h3>
                <div className="space-y-3">
                  {questions.map((q, qIndex) => {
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
                            {qIndex + 1}. {q.prompt}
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
        </>
      )}
    </div>
  );
};
