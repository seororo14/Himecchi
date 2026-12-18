import React, { useEffect, useState } from 'react';
import { ArrowRight, Award, CheckCircle2, GraduationCap, Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import { MATERI_CHAPTERS } from '../data/materiChapters';
import type { PsasDifficulty, PsasScoreKey, SubjectId, TopicId } from '../types/app';
import { getSubjectProgress, makePsasScoreKey } from '../utils/gameLogic';
import { Suara } from '../utils/soundEngine';
import { startTrustedActivity, type ActivityAnswer, type ActivityQuestion, type ActivityResult } from '../firebase/rewards';

interface SimulasiPsasProps {
  completedTopics: TopicId[];
  bestPsasScores: Partial<Record<PsasScoreKey, number>>;
  initialSubject?: SubjectId;
  accountMode: boolean;
  onGoToTopic: (topicId: TopicId) => void;
  onFinishPsas: (sessionId:string,subject:SubjectId,level:PsasDifficulty,answers:ActivityAnswer[])=>Promise<ActivityResult>;
}

const SUBJECTS:Array<{id:SubjectId;title:string;detail:string}>=[
  {id:'bahasa_indonesia',title:'Bahasa Indonesia',detail:'Bab 4–6'},
  {id:'ipas',title:'IPAS',detail:'IPA Bab 3 & 6 • IPS Bab 4 & 5'},
  {id:'bahasa_inggris',title:'Bahasa Inggris',detail:'Chapters 4–6'},
  {id:'pai',title:'Pendidikan Agama Islam',detail:'Bab 6–10'},
  {id:'pancasila',title:'Pendidikan Pancasila',detail:'Bab 3–4'},
];
const LEVELS:Array<{id:PsasDifficulty;title:string;description:string}>=[
  {id:'mudah',title:'Level Mudah',description:'Pemahaman dasar dan pengenalan konsep.'},
  {id:'sedang',title:'Level Sedang',description:'Penerapan konsep dalam situasi sehari-hari.'},
  {id:'wni_sulit',title:'Level HOTS',description:'Analisis, penalaran, dan pemecahan masalah.'},
];

export const SimulasiPsas:React.FC<SimulasiPsasProps>=({completedTopics,bestPsasScores,initialSubject='bahasa_indonesia',accountMode,onGoToTopic,onFinishPsas})=>{
  const [subject,setSubject]=useState<SubjectId>(initialSubject);
  const [level,setLevel]=useState<PsasDifficulty>('mudah');
  const [phase,setPhase]=useState<'lobby'|'exam'|'result'>('lobby');
  const [questions,setQuestions]=useState<ActivityQuestion[]>([]);
  const [sessionId,setSessionId]=useState('');
  const [answers,setAnswers]=useState<Record<string,string>>({});
  const [score,setScore]=useState(0);
  const [earnedCoins,setEarnedCoins]=useState(0);
  const [feedback,setFeedback]=useState<ActivityResult['feedback']>([]);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');

  useEffect(()=>{setSubject(initialSubject);setPhase('lobby');},[initialSubject]);

  const subjectInfo=SUBJECTS.find(item=>item.id===subject)!;
  const subjectProgress=getSubjectProgress(completedTopics,subject);
  const chapters=MATERI_CHAPTERS.filter(chapter=>chapter.subject===subject);
  const best=bestPsasScores[makePsasScoreKey(subject,level)];

  const startExam=async(nextLevel:PsasDifficulty)=>{
    if(!accountMode){setError('Masuk menggunakan akun Google untuk mengikuti PSAS dan memvalidasi nilai.');return;}
    setBusy(true);setError('');
    try{
      const session=await startTrustedActivity({type:'assessment',subject,mode:'psas',difficulty:nextLevel});
      setSessionId(session.sessionId);setQuestions(session.questions);setAnswers({});
      setLevel(nextLevel);setScore(0);setEarnedCoins(0);setPhase('exam');
      Suara.playTone(587.33,0.12,'triangle',0.1);
    }catch(e){setError(e instanceof Error?e.message:'Sesi PSAS belum dapat dimulai.');}
    finally{setBusy(false);}
  };

  const setOption=(question:ActivityQuestion,option:string)=>{
    setAnswers(previous=>{
      if(question.type!=='multiple_select')return {...previous,[question.id]:option};
      let picked:string[]=[];
      try{picked=previous[question.id]?JSON.parse(previous[question.id]):[];}catch{picked=[];}
      const next=picked.includes(option)?picked.filter(value=>value!==option):[...picked,option];
      return {...previous,[question.id]:JSON.stringify(next)};
    });
  };

  const submit=async()=>{
    if(!sessionId||questions.some(question=>answers[question.id]===undefined)){setError('Jawab semua soal terlebih dahulu.');return;}
    setBusy(true);setError('');
    try{
      const result=await onFinishPsas(sessionId,subject,level,questions.map(question=>({questionId:question.id,selectedAnswer:answers[question.id]})));
      const finalScore=Math.round(result.correct/result.total*100);
      setScore(finalScore);setEarnedCoins(result.coinAwarded);setFeedback(result.feedback ?? []);setPhase('result');
      Suara.playFeedback(finalScore>=75?'win':'correct');
    }catch(e){setError(e instanceof Error?e.message:'Jawaban PSAS belum dapat divalidasi.');}
    finally{setBusy(false);}
  };

  return <div className="space-y-6">
    <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
      {SUBJECTS.map(item=>{
        const stats=getSubjectProgress(completedTopics,item.id);
        const active=subject===item.id;
        return <button key={item.id} type="button" disabled={phase==='exam'||busy} onClick={()=>{setSubject(item.id);setPhase('lobby');setQuestions([]);setAnswers({});setError('');}}
          className={`p-4 rounded-2xl border-2 text-left transition flex items-center justify-between gap-3 ${active?'border-[#152440] bg-sky-50 shadow-sm':'border-slate-200 bg-white hover:bg-slate-50'}`}>
          <div><div className="font-extrabold text-[#152440]">{item.title}</div><div className="text-xs text-slate-600 mt-1">{item.detail}</div></div>
          <span className="text-xs font-mono font-extrabold">{stats.done}/{stats.total}</span>
        </button>;
      })}
    </section>

    {!subjectProgress.unlocked?(
      <section className="rounded-2xl border-2 border-amber-300 bg-white p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3"><Lock className="w-8 h-8 text-amber-600"/><div><div className="text-xs font-extrabold uppercase text-amber-700">Akses terkunci</div><h1 className="text-2xl font-extrabold text-[#152440]">PSAS {subjectInfo.title}</h1></div></div>
        <p className="text-slate-600">Selesaikan semua {subjectProgress.total} bab mata pelajaran ini terlebih dahulu. Jawaban Pos Pemahaman akan divalidasi sebelum bab dihitung selesai.</p>
        <div className="h-3 bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-emerald-500" style={{width:`${subjectProgress.pct}%`}}/></div>
        <div className="text-sm font-bold text-slate-600">{subjectProgress.done}/{subjectProgress.total} bab selesai</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">{chapters.map(chapter=>{
          const done=completedTopics.includes(chapter.id);
          return <div key={chapter.id} className="p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-3"><div><div className="text-xs font-bold text-slate-500">Bab {chapter.babNumber}</div><div className="font-bold text-[#152440]">{chapter.title}</div></div>{done?<span className="text-xs font-bold text-emerald-700 flex items-center gap-1"><CheckCircle2 className="w-4 h-4"/>Selesai</span>:<button type="button" onClick={()=>onGoToTopic(chapter.id)} className="px-3 py-2 rounded-lg bg-[#152440] text-white text-xs font-bold">Pelajari <ArrowRight className="inline w-3 h-3"/></button>}</div>;
        })}</div>
      </section>
    ):phase==='lobby'?(
      <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3"><div><div className="text-xs font-extrabold uppercase text-emerald-700 flex items-center gap-2"><ShieldCheck className="w-4 h-4"/>Bank Soal Resmi • 40 Soal</div><h1 className="text-3xl font-extrabold text-[#152440] mt-1">Simulasi PSAS {subjectInfo.title}</h1><p className="text-sm text-slate-600 mt-2">Delapan soal acak per sesi: pilihan tunggal, pilihan ganda kompleks, dan benar/salah. Kunci jawaban disimpan di server dan tidak dikirim ke perangkat siswa.</p></div><div className="text-xs font-bold bg-sky-50 border border-sky-200 rounded-lg px-3 py-2">40 soal dalam bank</div></div>
        {!accountMode&&<p className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">Masuk ke akun Google untuk mengikuti PSAS dan memperoleh hasil yang tervalidasi.</p>}
        {error&&<p role="alert" className="text-sm font-semibold text-rose-700">{error}</p>}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">{LEVELS.map(item=><div key={item.id} className="rounded-xl border border-slate-200 p-4 flex flex-col gap-3"><div><div className="font-extrabold text-[#152440]">{item.title}</div><p className="text-xs text-slate-600 mt-1">{item.description}</p></div>{best!==undefined&&<div className="text-xs font-bold text-emerald-700">Nilai terbaik: {best}</div>}<button type="button" disabled={!accountMode||busy} onClick={()=>void startExam(item.id)} className="mt-auto w-full rounded-lg bg-[#152440] text-white py-2.5 text-sm font-extrabold disabled:bg-slate-300"><GraduationCap className="inline w-4 h-4 mr-1"/>{busy?'Menyiapkan...':'Mulai Simulasi'}</button></div>)}</div>
      </section>
    ):phase==='exam'?(
      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5">
        <div className="flex items-center justify-between gap-3"><div><div className="text-xs font-extrabold text-indigo-700">{subjectInfo.title} • {LEVELS.find(item=>item.id===level)?.title}</div><h1 className="text-2xl font-extrabold text-[#152440]">Simulasi PSAS</h1></div><span className="text-sm font-mono font-bold">{Object.keys(answers).length}/{questions.length} terjawab</span></div>
        {questions.map((question,index)=>{
          let picked:string[]=[];try{picked=question.type==='multiple_select'&&answers[question.id]?JSON.parse(answers[question.id]):[];}catch{picked=[];}
          return <div key={question.id} className="rounded-xl border border-slate-200 p-4 space-y-3"><div className="flex gap-2 items-center text-xs font-extrabold text-slate-500"><span>SOAL {index+1}</span><span className="px-2 py-1 rounded bg-slate-100">{question.type==='multiple_select'?'PILIHAN GANDA KOMPLEKS':question.type==='true_false'?'BENAR / SALAH':'PILIHAN GANDA'}</span></div><p className="font-bold text-[#152440]">{question.prompt}</p><div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{question.options.map((option,i)=>{
            const active=question.type==='multiple_select'?picked.includes(option):answers[question.id]===option;
            return <button key={i} type="button" onClick={()=>setOption(question,option)} className={`text-left rounded-lg border px-3 py-2.5 text-sm font-semibold ${active?'border-[#152440] bg-sky-100':'border-slate-200 bg-slate-50 hover:bg-slate-100'}`}>{question.type==='multiple_select'?(active?'☑':'☐')+' ':''}{question.type==='single_choice'?String.fromCharCode(65+i)+'. ':''}{option}</button>;
          })}</div></div>;
        })}
        {error&&<p role="alert" className="text-sm font-semibold text-rose-700">{error}</p>}
        <div className="flex justify-end"><button type="button" disabled={busy||Object.keys(answers).length!==questions.length} onClick={()=>void submit()} className="px-5 py-3 rounded-xl bg-emerald-600 text-white font-extrabold disabled:bg-slate-300">{busy?'Memeriksa di server...':'Selesai & Nilai Ujian'}</button></div>
      </section>
    ):(
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="text-center space-y-2"><Award className="w-12 h-12 text-amber-500 mx-auto"/><h1 className="text-3xl font-extrabold text-[#152440]">Nilai Kamu: {score}/100</h1><p className="text-sm font-bold text-emerald-700">Jawaban diperiksa server • Hadiah: +{earnedCoins} koin</p><button type="button" onClick={()=>void startExam(level)} className="px-5 py-2.5 rounded-xl bg-[#152440] text-white font-bold"><RotateCcw className="inline w-4 h-4 mr-1"/>Ulangi Simulasi</button><button type="button" onClick={()=>setPhase('lobby')} className="ml-2 px-5 py-2.5 rounded-xl border border-slate-300 font-bold">Pilih Level</button></div>
        <p className="text-center text-sm text-slate-600">Hasil dan pembagian hadiah sudah dihitung berdasarkan kunci jawaban yang tersimpan di server.</p>
        <div className="space-y-3">{(feedback ?? []).map((item,index)=><div key={item.questionId} className={`rounded-xl border p-3 text-sm ${item.correct?'border-emerald-200 bg-emerald-50':'border-amber-200 bg-amber-50'}`}><div className="font-extrabold text-[#152440]">Soal {index+1} • {item.correct?'Benar':'Perlu diperbaiki'}</div><div className="text-xs text-slate-700 mt-1">Kunci: {Array.isArray(item.correctAnswer)?item.correctAnswer.join(', '):item.correctAnswer}</div><p className="text-xs text-slate-700 mt-1">{item.explanation}</p></div>)}</div>
      </section>
    )}
  </div>;
};
