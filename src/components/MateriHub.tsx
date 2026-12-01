import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FlaskConical,
  Lightbulb,
  Lock,
  Sparkles,
  Unlock,
  Volume2,
} from 'lucide-react';
import { IPAS_CHAPTERS } from '../data/ipasChapters';
import type { TopicId, TopicMaterial } from '../types/app';
import { getChapterProgress } from '../utils/gameLogic';
import { Suara } from '../utils/soundEngine';

interface MateriHubProps {
  completedTopics: TopicId[];
  onCompleteTopic: (topicId: TopicId, bonusCoins: number) => void;
  onOpenSimulation: (simId: string) => void;
  onOpenPsas: () => void;
  onOpenArena: () => void;
  initialTopicId?: TopicId;
}

const TopicDiagram: React.FC<{ type: TopicMaterial['diagramType'] }> = ({
  type,
}) => {
  if (type === 'sifat_cahaya') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
        role="img"
        aria-label="Diagram benda bening, buram, dan gelap"
      >
        <rect width="420" height="155" fill="#0C1530" />
        {[
          { x: 20, label: 'Benda Bening (Kaca)', fill: 'rgba(147,197,253,0.45)', rays: 3 },
          { x: 155, label: 'Benda Buram (Kalkir)', fill: 'rgba(248,250,252,0.65)', rays: 2 },
          { x: 290, label: 'Benda Gelap (Kayu)', fill: '#9A6230', rays: 0 },
        ].map((item) => (
          <g key={item.label} transform={`translate(${item.x}, 16)`}>
            <rect width="110" height="122" rx="10" fill="#16213F" stroke="#2D3B59" />
            <circle cx="18" cy="56" r="9" fill="#FDE047" />
            <line x1="27" y1="50" x2="54" y2="44" stroke="#FDE047" strokeWidth="2.5" />
            <line x1="27" y1="56" x2="54" y2="56" stroke="#FDE047" strokeWidth="2.5" />
            <line x1="27" y1="62" x2="54" y2="68" stroke="#FDE047" strokeWidth="2.5" />
            <rect x="54" y="34" width="10" height="44" rx="2" fill={item.fill} stroke="#93C5FD" strokeWidth="1" />
            {item.rays === 3 && (
              <>
                <line x1="64" y1="44" x2="98" y2="44" stroke="#FDE047" strokeWidth="2.5" />
                <line x1="64" y1="56" x2="98" y2="56" stroke="#FDE047" strokeWidth="2.5" />
                <line x1="64" y1="68" x2="98" y2="68" stroke="#FDE047" strokeWidth="2.5" />
              </>
            )}
            {item.rays === 2 && (
              <>
                <line x1="64" y1="48" x2="96" y2="40" stroke="rgba(253,224,71,0.55)" strokeWidth="2" strokeDasharray="3 3" />
                <line x1="64" y1="60" x2="96" y2="70" stroke="rgba(253,224,71,0.55)" strokeWidth="2" strokeDasharray="3 3" />
              </>
            )}
            {item.rays === 0 && (
              <rect x="64" y="38" width="32" height="36" fill="#060B19" rx="3" />
            )}
            <text
              x="55"
              y="102"
              textAnchor="middle"
              fill="#E2E8F0"
              fontSize="10"
              fontWeight="700"
            >
              {item.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === 'bayangan_matahari') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
        role="img"
        aria-label="Diagram arah bayangan pagi, siang, dan sore"
      >
        <rect width="420" height="115" fill="#13224A" />
        <rect y="115" width="420" height="40" fill="#2E6F40" />
        {/* Pagi */}
        <circle cx="52" cy="36" r="14" fill="#FACC15" />
        <line x1="52" y1="36" x2="128" y2="115" stroke="#FDE68A" strokeDasharray="4 4" strokeWidth="1.5" />
        <rect x="92" y="75" width="7" height="40" fill="#92400E" />
        <line x1="95" y1="115" x2="132" y2="115" stroke="#0B132B" strokeWidth="6" />
        <text x="86" y="138" textAnchor="middle" fill="#FEF3C7" fontSize="11" fontWeight="700">
          Pagi (Bayangan ke Barat)
        </text>
        {/* Siang */}
        <circle cx="215" cy="24" r="14" fill="#FACC15" />
        <rect x="211" y="75" width="7" height="40" fill="#92400E" />
        <circle cx="215" cy="115" r="5" fill="#0B132B" />
        <text x="215" y="138" textAnchor="middle" fill="#FEF3C7" fontSize="11" fontWeight="700">
          Siang Kulminasi (~0 cm)
        </text>
        {/* Sore */}
        <circle cx="372" cy="36" r="14" fill="#FB923C" />
        <line x1="372" y1="36" x2="292" y2="115" stroke="#FDBA74" strokeDasharray="4 4" strokeWidth="1.5" />
        <rect x="328" y="75" width="7" height="40" fill="#92400E" />
        <line x1="331" y1="115" x2="290" y2="115" stroke="#0B132B" strokeWidth="6" />
        <text x="332" y="138" textAnchor="middle" fill="#FEF3C7" fontSize="11" fontWeight="700">
          Sore (Ke Timur)
        </text>
      </svg>
    );
  }

  if (type === 'pelangi_prisma') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
        role="img"
        aria-label="Diagram prisma menguraikan cahaya putih menjadi 7 warna"
      >
        <line x1="28" y1="90" x2="178" y2="72" stroke="#FFFFFF" strokeWidth="5" />
        <polygon
          points="205,22 152,126 258,126"
          fill="rgba(147,197,253,0.18)"
          stroke="#93C5FD"
          strokeWidth="2.5"
        />
        {[
          { c: '#EF4444', y: 54 },
          { c: '#F97316', y: 64 },
          { c: '#EAB308', y: 74 },
          { c: '#22C55E', y: 84 },
          { c: '#3B82F6', y: 94 },
          { c: '#6366F1', y: 104 },
          { c: '#A855F7', y: 114 },
        ].map((band) => (
          <line
            key={band.c}
            x1="226"
            y1="74"
            x2="390"
            y2={band.y}
            stroke={band.c}
            strokeWidth="4.5"
          />
        ))}
        <text x="72" y="108" fill="#E2E8F0" fontSize="11" fontWeight="700">
          Cahaya Putih
        </text>
        <text x="330" y="34" fill="#FDE68A" fontSize="11" fontWeight="700" textAnchor="middle">
          Dispersi (Me-Ji-Ku-Hi-Bi-Ni-U)
        </text>
      </svg>
    );
  }

  if (type === 'sumber_bunyi') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
        role="img"
        aria-label="Diagram gelombang frekuensi tinggi dan rendah"
      >
        <line x1="25" y1="45" x2="395" y2="45" stroke="#334155" strokeDasharray="4 4" />
        <line x1="25" y1="112" x2="395" y2="112" stroke="#334155" strokeDasharray="4 4" />
        {/* High freq */}
        <path
          d="M30,45 Q45,18 60,45 T90,45 T120,45 T150,45 T180,45 T210,45 T240,45"
          fill="none"
          stroke="#4FD8CC"
          strokeWidth="3"
        />
        <text x="255" y="49" fill="#99F6E4" fontSize="11" fontWeight="700">
          Frekuensi Tinggi (Nada Tinggi)
        </text>
        {/* Low freq */}
        <path
          d="M30,112 Q65,78 100,112 T170,112 T240,112"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="3"
        />
        <text x="255" y="116" fill="#FDE68A" fontSize="11" fontWeight="700">
          Frekuensi Rendah (Nada Rendah)
        </text>
      </svg>
    );
  }

  if (type === 'medium_rambat') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
        role="img"
        aria-label="Perbandingan cepat rambat bunyi di padat, cair, gas, dan hampa"
      >
        {[
          { y: 20, label: 'Padat (Besi)', speed: '5.100 m/s', w: 230, color: '#F59E0B' },
          { y: 54, label: 'Cair (Air)', speed: '1.482 m/s', w: 135, color: '#38BDF8' },
          { y: 88, label: 'Gas (Udara)', speed: '343 m/s', w: 68, color: '#4FD8CC' },
          { y: 122, label: 'Hampa Udara', speed: '0 m/s (Diam)', w: 6, color: '#64748B' },
        ].map((row) => (
          <g key={row.label}>
            <text x="16" y={row.y + 13} fill="#E2E8F0" fontSize="11" fontWeight="700">
              {row.label}
            </text>
            <rect x="115" y={row.y} width={row.w} height="18" rx="6" fill={row.color} />
            <text
              x={122 + row.w}
              y={row.y + 13}
              fill="#F8FAFC"
              fontSize="11"
              fontWeight="700"
            >
              {row.speed}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 155"
      className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
      role="img"
      aria-label="Diagram pantulan bunyi ekolokasi"
    >
      <circle cx="72" cy="76" r="18" fill="#1E293B" stroke="#4FD8CC" strokeWidth="2" />
      <text x="72" y="80" textAnchor="middle" fill="#4FD8CC" fontSize="10" fontWeight="800">
        Sumber
      </text>
      <path d="M104,54 A34,34 0 0,1 104,98" fill="none" stroke="#4FD8CC" strokeWidth="3" />
      <path d="M126,42 A52,52 0 0,1 126,110" fill="none" stroke="#4FD8CC" strokeWidth="2.5" />
      <path d="M298,42 A52,52 0 0,0 298,110" fill="none" stroke="#FB923C" strokeWidth="2.5" />
      <path d="M318,54 A34,34 0 0,0 318,98" fill="none" stroke="#FB923C" strokeWidth="3" />
      <rect x="344" y="20" width="16" height="114" rx="4" fill="#94A3B8" />
      <text x="210" y="26" textAnchor="middle" fill="#99F6E4" fontSize="11" fontWeight="700">
        Bunyi Datang -&gt; Memantul pada Benda Keras (Ekolokasi / Gema)
      </text>
      <text x="210" y="138" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
        Benda Lunak (Busa/Karpet) = Menyerap Pantulan (Peredam)
      </text>
    </svg>
  );
};

export const MateriHub: React.FC<MateriHubProps> = ({
  completedTopics,
  onCompleteTopic,
  onOpenSimulation,
  onOpenPsas,
  onOpenArena,
  initialTopicId,
}) => {
  const [selectedBab, setSelectedBab] = useState<7 | 8>(
    initialTopicId?.startsWith('bab8') ? 8 : 7
  );
  const [selectedTopicId, setSelectedTopicId] = useState<TopicId>(
    initialTopicId ?? 'bab7_a'
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checkedTopic, setCheckedTopic] = useState<Record<string, boolean>>({});

  const chapterProgress = getChapterProgress(completedTopics);
  const topicsInBab = IPAS_CHAPTERS.filter((t) => t.bab === selectedBab);
  const activeTopic =
    IPAS_CHAPTERS.find((t) => t.id === selectedTopicId) ?? topicsInBab[0];
  const isTopicCompleted = completedTopics.includes(activeTopic.id);

  const handleSelectBab = (bab: 7 | 8) => {
    setSelectedBab(bab);
    const first = IPAS_CHAPTERS.find((t) => t.bab === bab);
    if (first) setSelectedTopicId(first.id);
  };

  const handleCheckCheckpoint = () => {
    const allCorrect = activeTopic.checkpoint.every(
      (q) => answers[q.id] === q.correctIndex
    );
    setCheckedTopic((prev) => ({ ...prev, [activeTopic.id]: true }));
    if (allCorrect) {
      Suara.playFeedback('win');
      onCompleteTopic(activeTopic.id, 30);
    } else {
      Suara.playFeedback('wrong');
    }
  };

  const allSelectedInTopic = activeTopic.checkpoint.every(
    (q) => answers[q.id] !== undefined
  );
  const allCorrectInTopic = activeTopic.checkpoint.every(
    (q) => answers[q.id] === q.correctIndex
  );

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
              Buku IPAS Kelas V SD • Bab 7 & Bab 8
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#152440] leading-tight">
              Bermain dengan Cahaya &amp; Ramai karena Bunyi
            </h1>
            <p className="text-slate-600 text-base leading-relaxed max-w-2xl">
              Pelajari semua topik Bab 7 dan Bab 8, uji percobaan di 15 simulasi
              interaktif, kumpulkan koin di Arena Game untuk mendandani avatarmu,
              dan buka kunci Ujian PSAS!
            </p>
          </div>

          {/* Structured Progress Meter toward PSAS Unlock */}
          <div className="rounded-xl bg-[#FAF8F2] border border-slate-200 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#152440]">
                {chapterProgress.unlocked ? (
                  <Unlock className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-amber-600 shrink-0" />
                )}
                <span>
                  Progres Syarat Buka Simulasi PSAS ({chapterProgress.totalDone}/
                  {chapterProgress.totalRequired} Topik Selesai)
                </span>
              </div>
              <span className="font-mono text-xs font-bold text-slate-600 tabular-nums">
                Bab 7: {chapterProgress.bab7Count}/3 • Bab 8:{' '}
                {chapterProgress.bab8Count}/3
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-teal-500 transition-all duration-500"
                style={{
                  width: `${Math.round(
                    (chapterProgress.totalDone / chapterProgress.totalRequired) *
                      100
                  )}%`,
                }}
              />
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenSimulation(activeTopic.recommendedSimId)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#152440] text-white text-xs sm:text-sm font-bold hover:bg-slate-800 transition cursor-pointer whitespace-nowrap"
              >
                <FlaskConical className="w-4 h-4" />
                Buka Lab Simulasi
              </button>
              <button
                type="button"
                onClick={onOpenArena}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                Main Arena Berhadiah
              </button>
              {chapterProgress.unlocked && (
                <button
                  type="button"
                  onClick={onOpenPsas}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap"
                >
                  Ujian PSAS Terbuka!
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[220px] bg-slate-100">
          <img
            src="/src/assets/images/hero_petualangan_ipas_1796090473764.jpg"
            alt="Ilustrasi Meja Eksperimen Sains Cahaya dan Bunyi Kelas 5"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Chapter Switcher + Topic Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleSelectBab(7)}
          className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer flex items-center justify-between gap-3 ${
            selectedBab === 7
              ? 'border-amber-500 bg-amber-100/80 text-amber-950 shadow-sm'
              : 'border-slate-200 bg-white hover:bg-amber-50/40 text-[#152440]'
          }`}
        >
          <div>
            <div className="font-display text-xl font-extrabold flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-600 shrink-0" />
              Bab 7: Bermain dengan Cahaya
            </div>
            <div className="text-sm font-semibold text-slate-600 mt-0.5">
              Topik A, B, C • Sifat Cahaya, Bayangan, Pelangi
            </div>
          </div>
          <div className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-lg bg-white/80 border border-amber-300 tabular-nums shrink-0">
            {chapterProgress.bab7Count}/3
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleSelectBab(8)}
          className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer flex items-center justify-between gap-3 ${
            selectedBab === 8
              ? 'border-teal-500 bg-teal-100/80 text-teal-950 shadow-sm'
              : 'border-slate-200 bg-white hover:bg-teal-50/40 text-[#152440]'
          }`}
        >
          <div>
            <div className="font-display text-xl font-extrabold flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-teal-700 shrink-0" />
              Bab 8: Ramai karena Bunyi
            </div>
            <div className="text-sm font-semibold text-slate-600 mt-0.5">
              Topik A, B, C • Getaran, Medium, Gema &amp; Ekolokasi
            </div>
          </div>
          <div className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-lg bg-white/80 border border-teal-300 tabular-nums shrink-0">
            {chapterProgress.bab8Count}/3
          </div>
        </button>
      </section>

      {/* Topic Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {topicsInBab.map((topic) => {
          const done = completedTopics.includes(topic.id);
          const isSelected = topic.id === activeTopic.id;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopicId(topic.id)}
              className={`p-4 rounded-xl border-2 text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                isSelected
                  ? selectedBab === 7
                    ? 'border-amber-500 bg-white shadow-sm'
                    : 'border-teal-600 bg-white shadow-sm'
                  : 'border-slate-200 bg-white/75 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                  {topic.code}
                </span>
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <span className="text-xs font-bold text-amber-700">
                    +30 Koin
                  </span>
                )}
              </div>
              <div className="font-display text-lg font-extrabold text-[#152440] leading-snug">
                {topic.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Topic Content */}
      <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-slate-200">
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-xs font-extrabold uppercase tracking-wider ${
                  activeTopic.bab === 7 ? 'text-amber-700' : 'text-teal-700'
                }`}
              >
                {activeTopic.code}
              </span>
              {isTopicCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  Topik Selesai
                </span>
              )}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#152440]">
              {activeTopic.title}
            </h2>
            <p className="text-slate-600 font-semibold text-base">
              {activeTopic.subtitle}
            </p>

            <div className="space-y-3 text-[#152440] text-base leading-relaxed">
              {activeTopic.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAF8F2] p-5 sm:p-6 flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-slate-200">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
              <img
                src={activeTopic.imagePath}
                alt={`Ilustrasi ${activeTopic.title}`}
                className="w-full h-48 object-cover"
              />
            </div>

            <div>
              <h3 className="font-display text-base font-extrabold text-[#152440] mb-2">
                Diagram Konsep Utama
              </h3>
              <TopicDiagram type={activeTopic.diagramType} />
            </div>

            <button
              type="button"
              onClick={() => onOpenSimulation(activeTopic.recommendedSimId)}
              className={`w-full py-3 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition cursor-pointer shadow-xs ${
                activeTopic.bab === 7
                  ? 'bg-amber-400 hover:bg-amber-300 text-amber-950'
                  : 'bg-teal-500 hover:bg-teal-400 text-white'
              }`}
            >
              <FlaskConical className="w-4 h-4" />
              Uji Langsung di Simulasi Topik Ini
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Key Facts & Experiments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 sm:p-8 bg-[#FAF8F2]/60 border-b border-slate-200">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-2.5">
            <h3 className="font-display text-lg font-extrabold text-[#152440]">
              Intisari Penting
            </h3>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              {activeTopic.keyFacts.map((fact, idx) => (
                <li key={idx} className="leading-relaxed">
                  {fact}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-2.5">
            <h3 className="font-display text-lg font-extrabold text-[#152440]">
              Ayo Lakukan Eksperimen
            </h3>
            <ol className="space-y-2 text-sm text-slate-700 list-decimal pl-5">
              {activeTopic.experiments.map((exp, idx) => (
                <li key={idx} className="leading-relaxed">
                  {exp}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Checkpoint Comprehension Check */}
        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#152440] flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                Pos Pemahaman {activeTopic.code}
              </h3>
              <p className="text-sm text-slate-600">
                Jawab benar 2 soal di bawah ini untuk menandai topik selesai dan
                meraih +30 Koin Avatar!
              </p>
            </div>
            {isTopicCompleted && (
              <div className="text-sm font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                Poin sudah diklaim
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeTopic.checkpoint.map((q, qIdx) => {
              const selectedOpt = answers[q.id];
              const isChecked = checkedTopic[activeTopic.id];
              const isQCorrect = selectedOpt === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-[#FAF8F2] p-4 space-y-3"
                >
                  <div className="font-bold text-sm text-[#152440] leading-snug">
                    {qIdx + 1}. {q.question}
                  </div>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const picked = selectedOpt === optIdx;
                      let optStyle =
                        'border-slate-200 bg-white hover:bg-slate-50 text-slate-700';
                      if (picked && !isChecked) {
                        optStyle =
                          'border-[#152440] bg-slate-100 text-[#152440] font-bold';
                      } else if (isChecked && optIdx === q.correctIndex) {
                        optStyle =
                          'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                      } else if (isChecked && picked && !isQCorrect) {
                        optStyle =
                          'border-rose-400 bg-rose-50 text-rose-900 font-bold';
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            if (checkedTopic[activeTopic.id]) {
                              setCheckedTopic((prev) => ({
                                ...prev,
                                [activeTopic.id]: false,
                              }));
                            }
                          }}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition cursor-pointer ${optStyle}`}
                        >
                          {String.fromCharCode(65 + optIdx)}. {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isChecked && (
                    <div
                      className={`text-xs rounded-lg p-2.5 font-semibold ${
                        isQCorrect
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-amber-100 text-amber-950'
                      }`}
                    >
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              disabled={!allSelectedInTopic}
              onClick={handleCheckCheckpoint}
              className="px-5 py-2.5 rounded-xl bg-[#152440] hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-extrabold text-sm transition cursor-pointer"
            >
              {isTopicCompleted ? 'Periksa Lagi' : 'Selesaikan Topik & Klaim +30 Koin'}
            </button>

            {checkedTopic[activeTopic.id] && (
              <span
                className={`text-sm font-extrabold ${
                  allCorrectInTopic ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {allCorrectInTopic
                  ? 'Mantap! Semua jawaban benar — topik selesai!'
                  : 'Masih ada jawaban yang kurang tepat. Perbaiki lalu periksa lagi ya!'}
              </span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};
