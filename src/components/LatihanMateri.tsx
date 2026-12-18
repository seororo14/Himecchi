import React, { useState } from 'react';
import type { SubjectId } from '../types/app';
import { startTrustedActivity, submitTrustedActivity, type ActivityQuestion, type ActivityResult } from '../firebase/rewards';

interface LatihanMateriProps {
  subject: SubjectId;
  accountMode: boolean;
  onValidated?: (result: ActivityResult) => void;
}

export const LatihanMateri:React.FC<LatihanMateriProps> = ({subject,accountMode,onValidated}) => {
  const [questions,setQuestions]=useState<ActivityQuestion[]>([]);
  const [sessionId,setSessionId]=useState('');
  const [answers,setAnswers]=useState<Record<string,string>>({});
  const [submitted,setSubmitted]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [result,setResult]=useState<ActivityResult|null>(null);

  const start=async()=>{
    if(!accountMode){setError('Masuk menggunakan akun Google untuk memulai latihan dan memvalidasi jawaban.');return;}
    setBusy(true);setError('');
    try{
      const session=await startTrustedActivity({type:'assessment',subject});
      setSessionId(session.sessionId);
      setQuestions(session.questions);
      setAnswers({});
      setSubmitted(false);
      setResult(null);
    }catch(e){setError(e instanceof Error?e.message:'Bank soal belum dapat dimuat.');}
    finally{setBusy(false);}
  };
  const toggleMultiple=(question:ActivityQuestion,option:string)=>{
    let current:string[]=[];
    try{current=answers[question.id]?JSON.parse(answers[question.id]):[];}catch{current=[];}
    const next=current.includes(option)?current.filter(x=>x!==option):[...current,option];
    setAnswers(prev=>({...prev,[question.id]:JSON.stringify(next)}));
  };
  const submit=async()=>{
    if(!sessionId||questions.some(q=>answers[q.id]===undefined)){setError('Jawab semua soal terlebih dahulu.');return;}
    setBusy(true);setError('');
    try{
      const validated=await submitTrustedActivity(sessionId,questions.map(q=>({questionId:q.id,selectedAnswer:answers[q.id]})));
      setResult(validated);setSubmitted(true);onValidated?.(validated);
    }catch(e){setError(e instanceof Error?e.message:'Jawaban belum dapat divalidasi. Silakan coba lagi.');}
    finally{setBusy(false);}
  };

  return <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div><h3 className="font-display text-xl font-extrabold text-[#152440]">Latihan Pengayaan • Bank 40 Soal</h3><p className="text-sm text-slate-600 mt-1">Delapan soal acak dari bank mata pelajaran ini. Tersedia pilihan tunggal, pilihan ganda kompleks, dan benar/salah.</p></div>
      <button type="button" disabled={!accountMode||busy||(questions.length>0&&!submitted)} onClick={()=>void start()} className="px-4 py-2 rounded-xl bg-[#152440] text-white font-extrabold text-sm hover:bg-slate-700 disabled:bg-slate-300">{busy?'Memuat...':submitted?'Acak Soal Baru':questions.length?'Latihan Berjalan':'Mulai Latihan'}</button>
    </div>
    {!accountMode&&<p className="text-sm rounded-xl bg-amber-50 border border-amber-200 text-amber-900 p-3">Masuk ke akun Google agar jawaban diperiksa server dan hasil belajar tercatat dengan aman.</p>}
    {questions.length>0&&<div className="space-y-4">
      {questions.map((q,index)=>{
        let selected:string[]=[];
        try{selected=q.type==='multiple_select'&&answers[q.id]?JSON.parse(answers[q.id]):[];}catch{selected=[];}
        return <div key={q.id} className="rounded-xl border border-slate-200 bg-[#FAF8F2] p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-slate-500"><span>SOAL {index+1}</span><span className="px-2 py-1 rounded-md bg-white border border-slate-200">{q.type==='multiple_select'?'PILIHAN GANDA KOMPLEKS':q.type==='true_false'?'BENAR / SALAH':'PILIHAN GANDA'}</span></div>
          <p className="font-bold text-[#152440]">{q.prompt}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{q.options.map((option,i)=>{
            const active=q.type==='multiple_select'?selected.includes(option):answers[q.id]===option;
            return <button key={i} type="button" disabled={submitted} onClick={()=>q.type==='multiple_select'?toggleMultiple(q,option):setAnswers(prev=>({...prev,[q.id]:option}))} className={`text-left px-3 py-2.5 rounded-lg border text-sm font-semibold ${active?'border-[#152440] bg-sky-100 text-[#152440]':'border-slate-200 bg-white text-slate-700 hover:border-slate-400'} disabled:opacity-80`}>
              {q.type==='multiple_select'?(active?'☑':'☐')+' ':''}{q.type==='single_choice'?String.fromCharCode(65+i)+'. ':''}{option}
            </button>;
          })}</div>
        </div>;
      })}
      {error&&<p role="alert" className="text-sm font-semibold text-rose-700">{error}</p>}
      {submitted&&result?<div className="space-y-3"><div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4"><div className="font-extrabold text-emerald-900">Nilai latihan: {Math.round(result.correct/result.total*100)}/100</div><p className="text-xs text-emerald-800 mt-1">{result.correct} dari {result.total} jawaban benar. Server memvalidasi jawaban dan menerapkan hadiah sesuai aturan akun.</p></div>{result.feedback?.map((item,index)=><div key={item.questionId} className={`rounded-xl border p-3 text-sm ${item.correct?'border-emerald-200 bg-emerald-50':'border-amber-200 bg-amber-50'}`}><div className="font-extrabold text-[#152440]">Soal {index+1} • {item.correct?'Benar':'Perlu diperbaiki'}</div><div className="text-xs text-slate-700 mt-1">Kunci: {Array.isArray(item.correctAnswer)?item.correctAnswer.join(', '):item.correctAnswer}</div><p className="text-xs text-slate-700 mt-1">{item.explanation}</p></div>)}</div>:<div className="flex flex-wrap items-center justify-between gap-3"><span className="text-xs text-slate-500">{Object.keys(answers).length}/{questions.length} soal terjawab</span><button type="button" disabled={busy||Object.keys(answers).length!==questions.length} onClick={()=>void submit()} className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-300 text-white font-extrabold text-sm">{busy?'Memeriksa...':'Kumpulkan Jawaban'}</button></div>}
    </div>}
    {error&&!questions.length&&<p role="alert" className="text-sm font-semibold text-rose-700">{error}</p>}
  </section>;
};
