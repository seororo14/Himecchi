import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FlaskConical,
  Globe2,
  Lock,
  Sparkles,
  Store,
  Unlock,
} from 'lucide-react';
import { IPAS_CHAPTERS } from '../data/ipasChapters';
import type { TopicId, TopicMaterial } from '../types/app';
import { getChapterProgress, TOPIC_COMPLETION_COINS } from '../utils/gameLogic';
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
  if (type === 'peta_letak_indonesia') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
        role="img"
        aria-label="Diagram letak geografis dan astronomis Indonesia"
      >
        <rect width="420" height="155" fill="#0B2545" />
        <rect x="75" y="24" width="270" height="106" fill="none" stroke="#FACC15" strokeDasharray="5 4" strokeWidth="1.5" />
        <line x1="20" y1="68" x2="400" y2="68" stroke="#FDE047" strokeDasharray="4 4" strokeWidth="1.5" />
        {/* Pulau skematis */}
        <polygon points="88,46 135,88 122,96 80,55" fill="#34D399" />
        <polygon points="135,96 196,102 192,110 132,104" fill="#34D399" />
        <polygon points="154,50 202,54 196,88 152,82" fill="#34D399" />
        <polygon points="215,54 246,56 236,92 214,84" fill="#34D399" />
        <polygon points="282,72 338,84 338,108 286,96" fill="#34D399" />
        <text x="210" y="16" textAnchor="middle" fill="#BAE6FD" fontSize="10.5" fontWeight="800">
          Benua Asia • 6° LU (P. Miangas) • Samudra Pasifik
        </text>
        <text x="210" y="146" textAnchor="middle" fill="#FDBA74" fontSize="10.5" fontWeight="800">
          Samudra Hindia • 11° LS (P. Rote) • Benua Australia
        </text>
        <text x="40" y="72" textAnchor="middle" fill="#FDE047" fontSize="10" fontWeight="800">
          95° BT
        </text>
        <text x="380" y="72" textAnchor="middle" fill="#FDE047" fontSize="10" fontWeight="800">
          141° BT
        </text>
      </svg>
    );
  }

  if (type === 'khatulistiwa_iklim') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
        role="img"
        aria-label="Diagram ketinggian tempat dari pantai hingga puncak Jayawijaya"
      >
        <rect width="420" height="155" fill="#0E2A47" />
        <rect x="0" y="114" width="110" height="41" fill="#0284C7" />
        <polygon points="95,120 185,104 285,68 375,26 420,56 420,155 95,155" fill="#15803D" />
        <polygon points="354,36 375,26 393,38" fill="#F8FAFC" />
        <circle cx="62" cy="34" r="15" fill="#FACC15" />
        <text x="54" y="136" textAnchor="middle" fill="#E0F2FE" fontSize="10" fontWeight="800">
          Pesisir (Nelayan/Garam)
        </text>
        <text x="175" y="136" textAnchor="middle" fill="#DCFCE7" fontSize="10" fontWeight="800">
          Rendah (Padi)
        </text>
        <text x="275" y="102" textAnchor="middle" fill="#FEF08A" fontSize="10" fontWeight="800">
          Tinggi (Teh &amp; Sayur)
        </text>
        <text x="364" y="18" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontWeight="800">
          Jayawijaya 4.884m
        </text>
      </svg>
    );
  }

  if (type === 'maritim_agraris') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
        role="img"
        aria-label="Perbandingan negara maritim dan agraris Indonesia"
      >
        <rect width="420" height="155" fill="#0C1530" />
        <rect x="16" y="18" width="186" height="118" rx="12" fill="#0C2D48" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="109" y="42" textAnchor="middle" fill="#7DD3FC" fontSize="12" fontWeight="800">
          Negara Maritim (6,32 jt km²)
        </text>
        <text x="109" y="66" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700">
          • Nelayan, Garam, Rumput Laut
        </text>
        <text x="109" y="86" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700">
          • Kapal Pinisi &amp; Punjulharjo
        </text>
        <text x="109" y="106" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700">
          • Jalur ALKI &amp; Wisata Bahari
        </text>

        <rect x="218" y="18" width="186" height="118" rx="12" fill="#14331B" stroke="#4ADE80" strokeWidth="1.5" />
        <text x="311" y="42" textAnchor="middle" fill="#86EFAC" fontSize="12" fontWeight="800">
          Negara Agraris (1,91 jt km²)
        </text>
        <text x="311" y="66" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700">
          • Tanah Subur &amp; Banyak Sungai
        </text>
        <text x="311" y="86" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700">
          • Padi, Teh, Sayur &amp; Rempah
        </text>
        <text x="311" y="106" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="700">
          • Tradisi Seren Taun &amp; Tani
        </text>
      </svg>
    );
  }

  if (type === 'proses_pelaku_ekonomi') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
        role="img"
        aria-label="Diagram alur produksi, distribusi, dan konsumsi"
      >
        <rect width="420" height="155" fill="#0F172A" />
        <rect x="18" y="34" width="110" height="74" rx="10" fill="#065F46" stroke="#34D399" strokeWidth="1.5" />
        <text x="73" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
          1. PRODUKSI
        </text>
        <text x="73" y="82" textAnchor="middle" fill="#D1FAE5" fontSize="9.5" fontWeight="700">
          Kayu → Meja • Jasa
        </text>

        <line x1="130" y1="71" x2="154" y2="71" stroke="#FACC15" strokeWidth="3" />

        <rect x="155" y="34" width="110" height="74" rx="10" fill="#075985" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="210" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
          2. DISTRIBUSI
        </text>
        <text x="210" y="82" textAnchor="middle" fill="#E0F2FE" fontSize="9.5" fontWeight="700">
          Pasar Terapung / Truk
        </text>

        <line x1="267" y1="71" x2="291" y2="71" stroke="#FACC15" strokeWidth="3" />

        <rect x="292" y="34" width="110" height="74" rx="10" fill="#5B21B6" stroke="#A78BFA" strokeWidth="1.5" />
        <text x="347" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
          3. KONSUMSI
        </text>
        <text x="347" y="82" textAnchor="middle" fill="#EDE9FE" fontSize="9.5" fontWeight="700">
          Warga &amp; Pemerintah
        </text>

        <text x="210" y="135" textAnchor="middle" fill="#FDE68A" fontSize="10.5" fontWeight="700">
          Pelaku Ekonomi: Produsen → Distributor → Konsumen
        </text>
      </svg>
    );
  }

  if (type === 'piramida_faktor_ekonomi') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
        role="img"
        aria-label="Diagram piramida kebutuhan dan 4 faktor ekonomi daerah"
      >
        <rect width="420" height="155" fill="#0F172A" />
        <polygon points="95,20 128,58 62,58" fill="#A855F7" />
        <polygon points="60,61 130,61 152,96 38,96" fill="#0EA5E9" />
        <polygon points="36,99 154,99 178,136 12,136" fill="#10B981" />
        <text x="95" y="48" textAnchor="middle" fill="#FFF" fontSize="8.5" fontWeight="800">Tersier</text>
        <text x="95" y="83" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="800">Sekunder (HP)</text>
        <text x="95" y="122" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="800">Primer (Pangan)</text>

        <rect x="200" y="20" width="204" height="116" rx="10" fill="#1E293B" stroke="#334155" />
        <text x="302" y="42" textAnchor="middle" fill="#FDE047" fontSize="11.5" fontWeight="800">
          4 Faktor Ekonomi Daerah
        </text>
        <text x="216" y="64" fill="#6EE7B7" fontSize="10.5" fontWeight="700">1. SDA (Tanah subur, timah)</text>
        <text x="216" y="84" fill="#7DD3FC" fontSize="10.5" fontWeight="700">2. SDM (Pendidikan &amp; terampil)</text>
        <text x="216" y="104" fill="#FDBA74" fontSize="10.5" fontWeight="700">3. Sarana (Jalan, pelabuhan)</text>
        <text x="216" y="124" fill="#E9D5FF" fontSize="10.5" fontWeight="700">4. Teknologi (Mesin, internet)</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 155"
      className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
      role="img"
      aria-label="Diagram pelaku ekonomi bijak dan daur sampah 3R"
    >
      <rect width="420" height="155" fill="#0F172A" />
      <text x="210" y="28" textAnchor="middle" fill="#99F6E4" fontSize="11.5" fontWeight="800">
        Ekstraksi → Produksi → Distribusi → Konsumsi → Residu (Sampah)
      </text>
      <rect x="24" y="48" width="176" height="72" rx="10" fill="#450A0A" stroke="#F87171" />
      <text x="112" y="72" textAnchor="middle" fill="#FECACA" fontSize="11" fontWeight="800">
        Masalah Jika Lalai:
      </text>
      <text x="112" y="92" textAnchor="middle" fill="#FEE2E2" fontSize="9.5" fontWeight="700">
        Hutan gundul, bom karang,
      </text>
      <text x="112" y="106" textAnchor="middle" fill="#FEE2E2" fontSize="9.5" fontWeight="700">
        jalan rusak &amp; TPA menumpuk
      </text>

      <rect x="220" y="48" width="176" height="72" rx="10" fill="#064E3B" stroke="#34D399" />
      <text x="308" y="72" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontWeight="800">
        Pelaku Ekonomi Bijak:
      </text>
      <text x="308" y="92" textAnchor="middle" fill="#D1FAE5" fontSize="9.5" fontWeight="700">
        Jaga alam, konsumsi wajar,
      </text>
      <text x="308" y="106" textAnchor="middle" fill="#D1FAE5" fontSize="9.5" fontWeight="700">
        terapkan 3R (Reduce-Reuse-Recycle)
      </text>
      <text x="210" y="140" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">
        Melindungi kesehatan warga &amp; kelestarian sumber daya alam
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
  const [selectedBab, setSelectedBab] = useState<1 | 2>(
    initialTopicId?.startsWith('bab2') ? 2 : 1
  );
  const [selectedTopicId, setSelectedTopicId] = useState<TopicId>(
    initialTopicId ?? 'bab1_a'
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checkedTopic, setCheckedTopic] = useState<Record<string, boolean>>({});

  const chapterProgress = getChapterProgress(completedTopics);
  const topicsInBab = IPAS_CHAPTERS.filter((t) => t.bab === selectedBab);
  const activeTopic =
    IPAS_CHAPTERS.find((t) => t.id === selectedTopicId) ?? topicsInBab[0];
  const isTopicCompleted = completedTopics.includes(activeTopic.id);

  const handleSelectBab = (bab: 1 | 2) => {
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
      onCompleteTopic(activeTopic.id, TOPIC_COMPLETION_COINS);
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
            <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
              Buku IPAS Kelas V SD • Bab 1 &amp; Bab 2
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#152440] leading-tight">
              Di Mana Indonesia Berada? &amp; Majulah Daerahku!
            </h1>
            <p className="text-slate-600 text-base leading-relaxed max-w-2xl">
              Pelajari semua topik Bab 1 dan Bab 2, uji pemahaman di 9 simulasi
              interaktif, kumpulkan koin di Arena Game untuk mendandani avatarmu,
              dan buka kunci Ujian PSAS IPS!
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
                Bab 1: {chapterProgress.bab1Count}/3 • Bab 2:{' '}
                {chapterProgress.bab2Count}/3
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
            src="/src/assets/images/hero_nusantara_ipas_1796187129775.jpg"
            alt="Ilustrasi Nusantara Maritim Agraris dan Pasar Terapung Kelas 5"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Chapter Switcher + Topic Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleSelectBab(1)}
          className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer flex items-center justify-between gap-3 ${
            selectedBab === 1
              ? 'border-sky-500 bg-sky-100/80 text-sky-950 shadow-sm'
              : 'border-slate-200 bg-white hover:bg-sky-50/40 text-[#152440]'
          }`}
        >
          <div>
            <div className="font-display text-xl font-extrabold flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-sky-700 shrink-0" />
              Bab 1: Di Mana Indonesia Berada?
            </div>
            <div className="text-sm font-semibold text-slate-600 mt-0.5">
              Topik A, B, C • Peta, Khatulistiwa, Maritim &amp; Agraris
            </div>
          </div>
          <div className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-lg bg-white/80 border border-sky-300 tabular-nums shrink-0">
            {chapterProgress.bab1Count}/3
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleSelectBab(2)}
          className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer flex items-center justify-between gap-3 ${
            selectedBab === 2
              ? 'border-emerald-500 bg-emerald-100/80 text-emerald-950 shadow-sm'
              : 'border-slate-200 bg-white hover:bg-emerald-50/40 text-[#152440]'
          }`}
        >
          <div>
            <div className="font-display text-xl font-extrabold flex items-center gap-2">
              <Store className="w-5 h-5 text-emerald-700 shrink-0" />
              Bab 2: Majulah Daerahku!
            </div>
            <div className="text-sm font-semibold text-slate-600 mt-0.5">
              Topik A, B, C • Proses, 4 Faktor &amp; Pelaku Ekonomi Bijak
            </div>
          </div>
          <div className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-lg bg-white/80 border border-emerald-300 tabular-nums shrink-0">
            {chapterProgress.bab2Count}/3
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
                  ? selectedBab === 1
                    ? 'border-sky-500 bg-white shadow-sm'
                    : 'border-emerald-600 bg-white shadow-sm'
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
                    +{TOPIC_COMPLETION_COINS} Koin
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
                  activeTopic.bab === 1 ? 'text-sky-700' : 'text-emerald-700'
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
                activeTopic.bab === 1
                  ? 'bg-sky-500 hover:bg-sky-400 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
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
                meraih +{TOPIC_COMPLETION_COINS} Koin Avatar!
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
              {isTopicCompleted ? 'Periksa Lagi' : `Selesaikan Topik & Klaim +${TOPIC_COMPLETION_COINS} Koin`}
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
