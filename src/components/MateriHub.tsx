import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Lock,
  Scale,
  BookOpen,
  Globe2,
  Languages,
  HeartHandshake,
  Sparkles,
  Unlock,
} from 'lucide-react';
import { MATERI_CHAPTERS } from '../data/materiChapters';
import type { MateriChapter, SubjectId, TopicId } from '../types/app';
import { getSubjectProgress, TOPIC_COMPLETION_COINS } from '../utils/gameLogic';
import { Suara } from '../utils/soundEngine';
import type { ActivityAnswer, ActivityResult } from '../firebase/rewards';
import { LatihanMateri } from './LatihanMateri';

interface MateriHubProps {
  completedTopics: TopicId[];
  onCompleteTopic: (topicId: TopicId, score: number, answers: ActivityAnswer[]) => Promise<ActivityResult>;
  onOpenPsas: (subject: SubjectId) => void;
  onOpenArena: () => void;
  initialTopicId?: TopicId;
  accountMode: boolean;
  onAssessmentValidated: (result: ActivityResult) => void;
}

const TopicDiagram: React.FC<{ type: MateriChapter['diagramType'] }> = ({
  type,
}) => {
  if (type === 'pkn_bab1') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0C1530] border border-slate-700"
        role="img"
        aria-label="Garis waktu lahirnya Pancasila 1 Juni, 22 Juni, dan 18 Agustus 1945"
      >
        <rect width="420" height="155" fill="#1E1B4B" />
        <line x1="40" y1="78" x2="380" y2="78" stroke="#FBBF24" strokeWidth="3" />
        <circle cx="80" cy="78" r="10" fill="#F43F5E" stroke="#FFF" strokeWidth="2" />
        <circle cx="210" cy="78" r="10" fill="#F59E0B" stroke="#FFF" strokeWidth="2" />
        <circle cx="340" cy="78" r="10" fill="#10B981" stroke="#FFF" strokeWidth="2" />
        <text x="80" y="50" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="800">1 Juni 1945</text>
        <text x="80" y="108" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="700">Pidato Soekarno</text>
        <text x="80" y="122" textAnchor="middle" fill="#FCA5A5" fontSize="9" fontWeight="700">Sidang BPUPK</text>
        <text x="210" y="50" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="800">22 Juni 1945</text>
        <text x="210" y="108" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="700">Piagam Jakarta</text>
        <text x="210" y="122" textAnchor="middle" fill="#FCD34D" fontSize="9" fontWeight="700">Panitia Sembilan</text>
        <text x="340" y="50" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="800">18 Agt 1945</text>
        <text x="340" y="108" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontWeight="700">Pengesahan UUD</text>
        <text x="340" y="122" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontWeight="700">&amp; Pancasila (PPKI)</text>
      </svg>
    );
  }

  if (type === 'pkn_bab2') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0F172A] border border-slate-700"
        role="img"
        aria-label="Empat macam norma dalam masyarakat dan sanksinya"
      >
        <rect width="420" height="155" fill="#0F172A" />
        <rect x="16" y="16" width="188" height="56" rx="8" fill="#064E3B" stroke="#34D399" />
        <text x="110" y="38" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontWeight="800">1. Norma Agama</text>
        <text x="110" y="56" textAnchor="middle" fill="#D1FAE5" fontSize="9.5">Kitab Suci → Pahala / Dosa</text>
        <rect x="216" y="16" width="188" height="56" rx="8" fill="#1E3A8A" stroke="#60A5FA" />
        <text x="310" y="38" textAnchor="middle" fill="#BFDBFE" fontSize="11" fontWeight="800">2. Norma Kesusilaan</text>
        <text x="310" y="56" textAnchor="middle" fill="#DBEAFE" fontSize="9.5">Hati Nurani → Jujur / Menyesal</text>
        <rect x="16" y="84" width="188" height="56" rx="8" fill="#78350F" stroke="#FBBF24" />
        <text x="110" y="106" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="800">3. Norma Kesopanan</text>
        <text x="110" y="124" textAnchor="middle" fill="#FEF3C7" fontSize="9.5">Kebiasaan (Relatif) → Teguran</text>
        <rect x="216" y="84" width="188" height="56" rx="8" fill="#7F1D1D" stroke="#F87171" />
        <text x="310" y="106" textAnchor="middle" fill="#FECACA" fontSize="11" fontWeight="800">4. Norma Hukum</text>
        <text x="310" y="124" textAnchor="middle" fill="#FEE2E2" fontSize="9.5">Undang-Undang → Denda / Penjara</text>
      </svg>
    );
  }

  if (type === 'pkn_bab3') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0F172A] border border-slate-700"
        role="img"
        aria-label="Keragaman suku, bahasa, rumah adat, dan alat musik Nusantara"
      >
        <rect width="420" height="155" fill="#2E1065" />
        <text x="210" y="28" textAnchor="middle" fill="#FDE047" fontSize="12" fontWeight="800">
          Bhinneka Tunggal Ika • 1.340 Suku • 718 Bahasa Daerah
        </text>
        <rect x="20" y="46" width="120" height="88" rx="10" fill="#4C1D95" stroke="#C4B5FD" />
        <text x="80" y="68" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="800">Gorontalo</text>
        <text x="80" y="88" textAnchor="middle" fill="#DDD6FE" fontSize="9.5">Rumah Dulohupa</text>
        <text x="80" y="104" textAnchor="middle" fill="#DDD6FE" fontSize="9.5">Alat Polopalo</text>
        <text x="80" y="120" textAnchor="middle" fill="#FDE68A" fontSize="9">Binte Buluhuta</text>

        <rect x="150" y="46" width="120" height="88" rx="10" fill="#065F46" stroke="#6EE7B7" />
        <text x="210" y="68" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="800">Maluku</text>
        <text x="210" y="88" textAnchor="middle" fill="#D1FAE5" fontSize="9.5">Rumah Baileo</text>
        <text x="210" y="104" textAnchor="middle" fill="#D1FAE5" fontSize="9.5">Alat Musik Tahuri</text>
        <text x="210" y="120" textAnchor="middle" fill="#FDE68A" fontSize="9">Parang Salawaku</text>

        <rect x="280" y="46" width="120" height="88" rx="10" fill="#9A3412" stroke="#FDBA74" />
        <text x="340" y="68" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="800">NTT</text>
        <text x="340" y="88" textAnchor="middle" fill="#FFEDD5" fontSize="9.5">Rumah Musalaki</text>
        <text x="340" y="104" textAnchor="middle" fill="#FFEDD5" fontSize="9.5">Musik Sasando</text>
        <text x="340" y="120" textAnchor="middle" fill="#FDE68A" fontSize="9">Tari Bonet</text>
      </svg>
    );
  }

  if (type === 'pkn_bab4') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0F172A] border border-slate-700"
        role="img"
        aria-label="Karakteristik wilayah kabupaten/kota dan ikon daerah NKRI"
      >
        <rect width="420" height="155" fill="#0C4A6E" />
        <text x="210" y="26" textAnchor="middle" fill="#FDE047" fontSize="12" fontWeight="800">
          5 Karakter Wilayah &amp; Ikon Daerah Kebanggaan NKRI
        </text>
        <rect x="20" y="42" width="184" height="94" rx="10" fill="#075985" stroke="#7DD3FC" />
        <text x="112" y="64" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="800">5 Bentang Wilayah</text>
        <text x="34" y="84" fill="#BAE6FD" fontSize="9.5">• Pantai: kepiting &amp; penyu</text>
        <text x="34" y="99" fill="#BAE6FD" fontSize="9.5">• Sawah: lahan berair tanam padi</text>
        <text x="34" y="114" fill="#BAE6FD" fontSize="9.5">• Desa &amp; Kota: agraris vs padat</text>
        <text x="34" y="129" fill="#BAE6FD" fontSize="9.5">• Pegunungan: lereng curam &amp; sejuk</text>

        <rect x="216" y="42" width="184" height="94" rx="10" fill="#1E293B" stroke="#FBBF24" />
        <text x="308" y="64" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="800">Ikon Daerah NKRI</text>
        <text x="230" y="84" fill="#F8FAFC" fontSize="9.5">• Monas (DKI Jakarta)</text>
        <text x="230" y="99" fill="#F8FAFC" fontSize="9.5">• Gedung Sate (Bandung, Jabar)</text>
        <text x="230" y="114" fill="#F8FAFC" fontSize="9.5">• Jam Gadang (Bukittinggi, Sumbar)</text>
        <text x="230" y="129" fill="#F8FAFC" fontSize="9.5">• Borobudur (Jateng) &amp; GWK (Bali)</text>
      </svg>
    );
  }

  if (type === 'fq_bab1') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0F172A] border border-slate-700"
        role="img"
        aria-label="Klasifikasi makanan dan hewan halal versus haram dalam Fiqih"
      >
        <rect width="420" height="155" fill="#052E16" />
        <rect x="18" y="20" width="186" height="114" rx="10" fill="#14532D" stroke="#4ADE80" />
        <text x="111" y="44" textAnchor="middle" fill="#86EFAC" fontSize="11.5" fontWeight="800">Halal &amp; Thoyyib</text>
        <text x="30" y="66" fill="#DCFCE7" fontSize="9.5">• Hukum asal: Halal / Mubah</text>
        <text x="30" y="83" fill="#DCFCE7" fontSize="9.5">• Niat kuat ibadah = Berpahala</text>
        <text x="30" y="100" fill="#DCFCE7" fontSize="9.5">• Ikan, udang, cumi, lele pelet</text>
        <text x="30" y="117" fill="#DCFCE7" fontSize="9.5">• Ternak sembelih Basmalah</text>

        <rect x="216" y="20" width="186" height="114" rx="10" fill="#450A0A" stroke="#F87171" />
        <text x="309" y="44" textAnchor="middle" fill="#FCA5A5" fontSize="11.5" fontWeight="800">7 Hewan Haram</text>
        <text x="228" y="66" fill="#FEE2E2" fontSize="9.5">• Babi &amp; hewan bertaring tajam</text>
        <text x="228" y="83" fill="#FEE2E2" fontSize="9.5">• Burung bercakar (elang, rajawali)</text>
        <text x="228" y="100" fill="#FEE2E2" fontSize="9.5">• Ular, kalajengking, tikus, gagak</text>
        <text x="228" y="117" fill="#FEE2E2" fontSize="9.5">• Keledai jinak &amp; hewan menjijikkan</text>
      </svg>
    );
  }

  if (type === 'fq_bab2') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0F172A] border border-slate-700"
        role="img"
        aria-label="Bahaya khamr dan narkotika bagi akal, tubuh, agama, dan pergaulan"
      >
        <rect width="420" height="155" fill="#450A0A" />
        <text x="210" y="28" textAnchor="middle" fill="#FDE047" fontSize="12" fontWeight="800">
          Khamr = "Menutup Akal" → Haram Sedikit Maupun Banyak
        </text>
        <rect x="20" y="44" width="184" height="90" rx="10" fill="#7F1D1D" stroke="#FCA5A5" />
        <text x="112" y="66" textAnchor="middle" fill="#FECACA" fontSize="11" fontWeight="800">Sumber &amp; Jenis Haram</text>
        <text x="32" y="86" fill="#FEE2E2" fontSize="9.5">• Alami: ganja, kecubung, opium</text>
        <text x="32" y="102" fill="#FEE2E2" fontSize="9.5">• Fermentasi tua memabukkan</text>
        <text x="32" y="118" fill="#FEE2E2" fontSize="9.5">• Narkotika: sabu, heroin, ekstasi</text>

        <rect x="216" y="44" width="184" height="90" rx="10" fill="#064E3B" stroke="#34D399" />
        <text x="308" y="66" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontWeight="800">Benteng &amp; Sikap Tegas</text>
        <text x="228" y="86" fill="#D1FAE5" fontSize="9.5">• Tolak tawaran tegas &amp; sopan</text>
        <text x="228" y="102" fill="#D1FAE5" fontSize="9.5">• Perkuat ilmu agama &amp; salat</text>
        <text x="228" y="118" fill="#D1FAE5" fontSize="9.5">• Pilih pergaulan yang sehat</text>
      </svg>
    );
  }

  if (type === 'fq_bab3') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0F172A] border border-slate-700"
        role="img"
        aria-label="Pengecualian 2 bangkai halal, 2 darah halal, jallaalah, dan rukhshah darurat"
      >
        <rect width="420" height="155" fill="#1E1B4B" />
        <text x="210" y="26" textAnchor="middle" fill="#FDE047" fontSize="11.5" fontWeight="800">
          Makanan Haram Lidzatihi &amp; Lighairihi + Pengecualian Syariat
        </text>
        <rect x="18" y="42" width="188" height="94" rx="10" fill="#064E3B" stroke="#34D399" />
        <text x="112" y="64" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontWeight="800">Pengecualian Halal</text>
        <text x="30" y="84" fill="#D1FAE5" fontSize="9.5">• 2 Bangkai Halal: Ikan &amp; Belalang</text>
        <text x="30" y="101" fill="#D1FAE5" fontSize="9.5">• 2 Darah Halal: Hati &amp; Limpa</text>
        <text x="30" y="118" fill="#D1FAE5" fontSize="9.5">• Darurat: sekadar selamat nyawa</text>

        <rect x="214" y="42" width="188" height="94" rx="10" fill="#7C2D12" stroke="#FDBA74" />
        <text x="308" y="64" textAnchor="middle" fill="#FED7AA" fontSize="11" fontWeight="800">Wajib Dijauhi</text>
        <text x="226" y="84" fill="#FFEDD5" fontSize="9.5">• Bangkai darat &amp; darah mengalir</text>
        <text x="226" y="101" fill="#FFEDD5" fontSize="9.5">• Jallaalah (pemakan kotoran)</text>
        <text x="226" y="118" fill="#FFEDD5" fontSize="9.5">• Rokok &amp; harta curian (batil)</text>
      </svg>
    );
  }

  if (type === 'fq_bab4') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0F172A] border border-slate-700"
        role="img"
        aria-label="Teknik sembelihan Dzabh, Nahr, Aqr, dan syarat alat tajam"
      >
        <rect width="420" height="155" fill="#064E3B" />
        <text x="210" y="26" textAnchor="middle" fill="#FDE047" fontSize="12" fontWeight="800">
          Adz-Dzakaah = Sempurnanya Sembelihan (Wajib Basmalah)
        </text>
        <rect x="18" y="44" width="122" height="90" rx="8" fill="#047857" stroke="#6EE7B7" />
        <text x="79" y="68" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="800">Dzabh</text>
        <text x="79" y="88" textAnchor="middle" fill="#D1FAE5" fontSize="9">Leher sapi, kambing,</text>
        <text x="79" y="104" textAnchor="middle" fill="#D1FAE5" fontSize="9">ayam &amp; burung jinak</text>

        <rect x="149" y="44" width="122" height="90" rx="8" fill="#0369A1" stroke="#7DD3FC" />
        <text x="210" y="68" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="800">Nahr</text>
        <text x="210" y="88" textAnchor="middle" fill="#E0F2FE" fontSize="9">Tikam pangkal leher</text>
        <text x="210" y="104" textAnchor="middle" fill="#E0F2FE" fontSize="9">khusus hewan unta</text>

        <rect x="280" y="44" width="122" height="90" rx="8" fill="#991B1B" stroke="#FCA5A5" />
        <text x="341" y="68" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="800">&apos;Aqr &amp; Alat</text>
        <text x="341" y="88" textAnchor="middle" fill="#FEE2E2" fontSize="9">Darurat hewan liar;</text>
        <text x="341" y="104" textAnchor="middle" fill="#FDE047" fontSize="9">Dilarang: Kuku &amp; Gigi</text>
      </svg>
    );
  }

  if (type === 'fq_bab5') {
    return (
      <svg
        viewBox="0 0 420 155"
        className="w-full h-auto rounded-xl bg-[#0F172A] border border-slate-700"
        role="img"
        aria-label="Batas aurat laki-laki dan perempuan serta adab berpakaian"
      >
        <rect width="420" height="155" fill="#1E1B4B" />
        <text x="210" y="26" textAnchor="middle" fill="#FDE047" fontSize="12" fontWeight="800">
          Adab Berpakaian Islami &amp; Batas Aurat Wajib Ditutup
        </text>
        <rect x="18" y="42" width="186" height="94" rx="10" fill="#312E81" stroke="#818CF8" />
        <text x="111" y="64" textAnchor="middle" fill="#C7D2FE" fontSize="11" fontWeight="800">Aurat Laki-Laki</text>
        <text x="30" y="84" fill="#E0E7FF" fontSize="9.5">• Antara pusar hingga lutut</text>
        <text x="30" y="101" fill="#E0E7FF" fontSize="9.5">• Tidak isbal (di bawah mata kaki)</text>
        <text x="30" y="118" fill="#E0E7FF" fontSize="9.5">• Haram emas &amp; kain sutra</text>

        <rect x="216" y="42" width="186" height="94" rx="10" fill="#831843" stroke="#F472B6" />
        <text x="309" y="64" textAnchor="middle" fill="#FBCFE8" fontSize="11" fontWeight="800">Aurat Perempuan</text>
        <text x="228" y="84" fill="#FCE7F3" fontSize="9.5">• Seluruh tubuh selain wajah</text>
        <text x="228" y="101" fill="#FCE7F3" fontSize="9.5">  &amp; kedua telapak tangan</text>
        <text x="228" y="118" fill="#FCE7F3" fontSize="9.5">• Longgar, tebal &amp; tidak pamer</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 155" className="w-full h-auto rounded-xl bg-[#0F172A] border border-slate-700" role="img" aria-label="Peta konsep umum materi bab">
      <rect width="420" height="155" fill="#0F172A" />
      <text x="210" y="28" textAnchor="middle" fill="#FDE68A" fontSize="12" fontWeight="800">Peta Konsep Materi</text>
      <rect x="18" y="48" width="116" height="82" rx="10" fill="#1E3A8A" stroke="#93C5FD" />
      <rect x="152" y="48" width="116" height="82" rx="10" fill="#065F46" stroke="#6EE7B7" />
      <rect x="286" y="48" width="116" height="82" rx="10" fill="#78350F" stroke="#FCD34D" />
      <text x="76" y="80" textAnchor="middle" fill="#DBEAFE" fontSize="11" fontWeight="800">Konsep</text>
      <text x="76" y="99" textAnchor="middle" fill="#DBEAFE" fontSize="9">Apa yang dipelajari</text>
      <text x="210" y="80" textAnchor="middle" fill="#D1FAE5" fontSize="11" fontWeight="800">Contoh</text>
      <text x="210" y="99" textAnchor="middle" fill="#D1FAE5" fontSize="9">Dalam kehidupan</text>
      <text x="344" y="80" textAnchor="middle" fill="#FEF3C7" fontSize="11" fontWeight="800">Penerapan</text>
      <text x="344" y="99" textAnchor="middle" fill="#FEF3C7" fontSize="9">Tindakan nyata</text>
    </svg>
  );
};

export const MateriHub: React.FC<MateriHubProps> = ({
  completedTopics,
  onCompleteTopic,
  onOpenPsas,
  onOpenArena,
  initialTopicId,
  accountMode,
  onAssessmentValidated,
}) => {
  const initialChapter = MATERI_CHAPTERS.find((chapter) => chapter.id === initialTopicId);
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(
    initialChapter?.subject ?? 'bahasa_indonesia'
  );
  const [selectedTopicId, setSelectedTopicId] = useState<TopicId>(
    initialTopicId ?? 'bi_bab4'
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checkedTopic, setCheckedTopic] = useState<Record<string, boolean>>({});
  const [checkpointResults, setCheckpointResults] = useState<Record<string,{correct:number;total:number}>>({});
  const [checkpointBusy, setCheckpointBusy] = useState(false);
  const [checkpointError, setCheckpointError] = useState('');

  const activeSubjectProgress = getSubjectProgress(completedTopics, selectedSubject);
  const subjectCards: Array<{id:SubjectId;title:string;subtitle:string;icon:React.ReactNode;color:string}> = [
    {id:'bahasa_indonesia',title:'Bahasa Indonesia',subtitle:'Belajar Berwirausaha • Cinta Indonesia • Sayangi Bumi',icon:<BookOpen className="w-5 h-5" />,color:'sky'},
    {id:'ipas',title:'IPAS',subtitle:'Ekosistem • Perubahan Diri • Air • Sejarah Daerah',icon:<Globe2 className="w-5 h-5" />,color:'emerald'},
    {id:'bahasa_inggris',title:'Bahasa Inggris',subtitle:'A Market Day • At the Library • Reading Stories',icon:<Languages className="w-5 h-5" />,color:'violet'},
    {id:'pai',title:'Pendidikan Agama Islam',subtitle:'Kebersamaan • Hari Akhir • Pertemanan • Haji • Khulafaurasyidin',icon:<HeartHandshake className="w-5 h-5" />,color:'teal'},
    {id:'pancasila',title:'Pendidikan Pancasila',subtitle:'Keragaman Budaya • Lingkungan Sekitarku',icon:<Scale className="w-5 h-5" />,color:'rose'},
  ];

  const topicsInSubject = MATERI_CHAPTERS.filter(
    (c) => c.subject === selectedSubject
  );
  const activeTopic =
    MATERI_CHAPTERS.find((t) => t.id === selectedTopicId) ?? topicsInSubject[0];
  const isTopicCompleted = completedTopics.includes(activeTopic.id);

  const handleSelectSubject = (subject: SubjectId) => {
    setSelectedSubject(subject);
    const first = MATERI_CHAPTERS.find((t) => t.subject === subject);
    if (first) setSelectedTopicId(first.id);
  };

  const handleCheckCheckpoint = async () => {
    setCheckpointBusy(true);
    setCheckpointError('');
    try {
      const result = await onCompleteTopic(
        activeTopic.id,
        100,
        activeTopic.checkpointQuestions.map((question) => ({
          questionId: question.id,
          selectedAnswer: question.options[answers[question.id]],
        }))
      );
      setCheckpointResults((prev) => ({
        ...prev,
        [activeTopic.id]: { correct: result.correct, total: result.total },
      }));
      setCheckedTopic((prev) => ({ ...prev, [activeTopic.id]: true }));
      Suara.playFeedback(result.correct === result.total ? 'win' : 'wrong');
    } catch (error) {
      setCheckpointError(error instanceof Error ? error.message : 'Jawaban belum dapat diperiksa. Silakan coba lagi.');
    } finally {
      setCheckpointBusy(false);
    }
  };

  const allSelectedInTopic = activeTopic.checkpointQuestions.every(
    (question) => answers[question.id] !== undefined
  );
  const allCorrectInTopic = checkpointResults[activeTopic.id]?.correct === activeTopic.checkpointQuestions.length;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
            Kurikulum Kelas V SD • 5 Mata Pelajaran • 17 Bab Pilihan
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#152440] leading-tight">
            Petualangan Belajar Kelas 5
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Pelajari materi dari lima mata pelajaran, selesaikan Pos Pemahaman setiap bab,
            lalu buka simulasi PSAS setelah seluruh bab pada mata pelajaran tersebut tuntas.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button type="button" onClick={onOpenArena} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 text-sm font-extrabold transition cursor-pointer">
              <Sparkles className="w-4 h-4" /> Main Arena Berhadiah
            </button>
            {activeSubjectProgress.unlocked && (
              <button type="button" onClick={() => onOpenPsas(selectedSubject)} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-extrabold transition cursor-pointer">
                Buka Ujian PSAS {subjectCards.find((item)=>item.id===selectedSubject)?.title}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        <div className="lg:col-span-5 rounded-2xl bg-[#FAF8F2] border border-slate-200 p-4 sm:p-5 space-y-3">
          <div className="font-display text-base font-extrabold text-[#152440]">Progres Mata Pelajaran Terpilih</div>
          <div className="flex items-center justify-between text-sm font-bold">
            <span>{subjectCards.find((item)=>item.id===selectedSubject)?.title}</span>
            <span className="font-mono tabular-nums">{activeSubjectProgress.done}/{activeSubjectProgress.total} Bab</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
            <div className="h-full bg-emerald-500 transition-all duration-500" style={{width:`${activeSubjectProgress.pct}%`}} />
          </div>
          <p className="text-xs text-slate-600">{activeSubjectProgress.unlocked ? 'Semua bab selesai. Simulasi PSAS terbuka.' : `Selesaikan ${activeSubjectProgress.total-activeSubjectProgress.done} bab lagi untuk membuka PSAS.`}</p>
        </div>
      </section>

      {/* Subject Switcher */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {subjectCards.map((subject) => {
          const stats = getSubjectProgress(completedTopics, subject.id);
          const active = selectedSubject === subject.id;
          return (
            <button key={subject.id} type="button" onClick={() => handleSelectSubject(subject.id)}
              className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer flex items-center justify-between gap-3 ${active ? 'border-[#152440] bg-sky-50 shadow-sm' : 'border-slate-200 bg-white hover:bg-slate-50'}`}>
              <div className="min-w-0">
                <div className="font-display text-lg font-extrabold flex items-center gap-2 text-[#152440]">{subject.icon}{subject.title}</div>
                <div className="text-xs font-semibold text-slate-600 mt-1">{subject.subtitle}</div>
                <div className="mt-2 h-1.5 rounded-full bg-slate-200 overflow-hidden"><div className="h-full bg-emerald-500" style={{width:`${stats.pct}%`}} /></div>
              </div>
              <div className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-lg bg-white border border-slate-200 tabular-nums shrink-0">{stats.done}/{stats.total}</div>
            </button>
          );
        })}
      </section>

      {/* Chapter Cards */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
      >
        {topicsInSubject.map((topic) => {
          const done = completedTopics.includes(topic.id);
          const isSelected = topic.id === activeTopic.id;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopicId(topic.id)}
              className={`p-4 rounded-xl border-2 text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                isSelected
                  ? selectedSubject === 'pancasila'
                    ? 'border-rose-500 bg-white shadow-sm'
                    : 'border-emerald-600 bg-white shadow-sm'
                  : 'border-slate-200 bg-white/80 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                  {topic.badge} Bab {topic.babNumber}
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

      {/* Active Chapter Content */}
      <article className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-slate-200">
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-xs font-extrabold uppercase tracking-wider ${
                  activeTopic.subject === 'pancasila'
                    ? 'text-rose-700'
                    : 'text-emerald-700'
                }`}
              >
                {activeTopic.subject === 'pancasila'
                  ? 'Pendidikan Pancasila'
                  : 'Fiqih Islam'}{' '}
                • Bab {activeTopic.babNumber}
              </span>
              {isTopicCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  Bab Selesai
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#152440]">
                {activeTopic.title}
              </h2>
              <p className="text-slate-600 font-semibold text-base">
                {activeTopic.subtitle}
              </p>
              <p className="text-xs font-bold text-slate-500 bg-[#FAF8F2] border border-slate-200 rounded-lg px-3 py-2">
                {activeTopic.kdLabel}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#152440] leading-relaxed bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 font-semibold">
              {activeTopic.summary}
            </p>

            <div className="space-y-4">
              {activeTopic.sections.map((sec, idx) => (
                <div key={idx} className="space-y-2">
                  <h3 className="font-display text-lg font-extrabold text-[#152440]">
                    {sec.heading}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {sec.body}
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                    {sec.points.map((pt, pIdx) => (
                      <li key={pIdx} className="leading-relaxed">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAF8F2] p-5 sm:p-6 flex flex-col gap-5 border-t lg:border-t-0 lg:border-l border-slate-200">
            <div>
              <h3 className="font-display text-base font-extrabold text-[#152440] mb-2">
                Peta Konsep Bab {activeTopic.babNumber}
              </h3>
              <TopicDiagram type={activeTopic.diagramType} />
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2.5">
              <h3 className="font-display text-base font-extrabold text-[#152440]">
                Intisari Wajib Ingat
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                {activeTopic.keyFacts.map((fact, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2.5">
              <h3 className="font-display text-base font-extrabold text-[#152440]">
                {activeTopic.activityTip.title}
              </h3>
              <ol className="space-y-2 text-sm text-slate-700 list-decimal pl-5">
                {activeTopic.activityTip.steps.map((step, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Pos Pemahaman (3 Checkpoints) */}
        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#152440] flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                Pos Pemahaman Bab {activeTopic.babNumber}
              </h3>
              <p className="text-sm text-slate-600">
                Jawab benar seluruh 3 soal di bawah ini untuk menyelesaikan bab dan
                meraih +{TOPIC_COMPLETION_COINS} Koin Avatar!
              </p>
            </div>
            {isTopicCompleted && (
              <div className="text-sm font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                Koin Bab sudah diklaim
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {activeTopic.checkpointQuestions.map((q, qIdx) => {
              const selectedOpt = answers[q.id];
              const isChecked = checkedTopic[activeTopic.id];
              const isQCorrect = selectedOpt === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-[#FAF8F2] p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="font-bold text-sm text-[#152440] leading-snug">
                      {qIdx + 1}. {q.prompt}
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
                                setCheckedTopic((prev) => ({...prev,[activeTopic.id]:false}));
                                setCheckpointResults((prev) => {
                                  const next={...prev}; delete next[activeTopic.id]; return next;
                                });
                              }
                            }}
                            className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm transition cursor-pointer ${optStyle}`}
                          >
                            {String.fromCharCode(65 + optIdx)}. {opt}
                          </button>
                        );
                      })}
                    </div>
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
              disabled={!allSelectedInTopic || checkpointBusy || !accountMode}
              onClick={() => void handleCheckCheckpoint()}
              className="px-5 py-2.5 rounded-xl bg-[#152440] hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-extrabold text-sm transition cursor-pointer"
            >
              {checkpointBusy ? 'Memeriksa di server...' : isTopicCompleted ? 'Periksa Ulang Jawaban' : `Kirim Jawaban & Klaim +${TOPIC_COMPLETION_COINS} Koin`}
            </button>

            {checkpointError && <span role="alert" className="text-sm font-semibold text-rose-700">{checkpointError}</span>}
            {!accountMode && <span className="text-xs text-amber-800">Masuk Google untuk memvalidasi jawaban dan menyimpan progres.</span>}
            {checkedTopic[activeTopic.id] && (
              <span
                className={`text-sm font-extrabold ${
                  allCorrectInTopic ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {allCorrectInTopic
                  ? `Mantap! Semua ${checkpointResults[activeTopic.id]?.total} jawaban benar — bab selesai!`
                  : `Server memeriksa: ${checkpointResults[activeTopic.id]?.correct ?? 0}/${checkpointResults[activeTopic.id]?.total ?? activeTopic.checkpointQuestions.length} benar. Perbaiki jawaban lalu periksa lagi.`}
              </span>
            )}
          </div>
        </div>
      </article>

      <LatihanMateri
        key={selectedSubject}
        subject={selectedSubject}
        accountMode={accountMode}
        onValidated={onAssessmentValidated}
      />
    </div>
  );
};
