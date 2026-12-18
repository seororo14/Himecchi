import React, { useMemo, useState } from 'react';
import type { AssessmentQuestion, SubjectId } from '../types/app';
import { ASSESSMENT_BANK_2026 } from '../data/assessmentBank2026';
import { startTrustedActivity, submitTrustedActivity, type ActivityResult } from '../firebase/rewards';

interface LatihanMateriProps {
  subject: SubjectId;
  accountMode: boolean;
  onValidated?: (result: ActivityResult) => void;
}

function shuffle<T>(items:T[]):T[] {
  const copy=[...items];
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
  return copy;
}

export const LatihanMateri:React.FC<LatihanMateriProps> = ({subject,accountMode,onValidated}) => {
  const bank=useMemo(()=>ASSESSMENT_BANK_2026.filter(q=>q.subject===subject),[subject]);
  const [questions,setQuestions]=useState<AssessmentQuestion[]>([]);
  const [answers,setAnswers]=useState<Record<string,string>>({});
  const [submitted,setSubmitted]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [score,setScore]=useState<number|null>(null);

  const start=()=>{
    setQuestions(shuffle(bank).slice(0,8));
    setAnswers({});
    setSubmitted(false);
    setScore(null);
    setError('');
  };
  const toggleMultiple=(question:AssessmentQuestion,option:string)=>{
    const current=answers[question.id] ? JSON.parse(answers[question.id]) as string[] : [];
    const next=current.includes(option)?current.filter(x=>x!==option):[...current,option];
    setAnswers(prev=>({...prev,[question.id]:JSON.stringify(next)}));
  };
  const submit=async()=>{
    if(questions.some(q=>answers[q.id]===undefined)) {setError('Jawab semua soal terlebih dahulu.');return;}
    setBusy(true);setError('');
    try{
      if(accountMode){
        const session=await startTrustedActivity({type:'assessment',subject,questionIds:questions.map(q=>q.id)});
        const result=await submitTrustedActivity(session.sessionId,questions.map(q=>({questionId:q.id,selectedAnswer:answers[q.id]})));
        setScore(Math.round(result.correct/result.total*100));
        onValidated?.(result);
      }else{
        const correct=questions.filter(q=>{
          const answer=answers[q.id];
          if(q.type==='multiple_select'){
            try{
              const picked=JSON.parse(answer) as string[];
              const expected=(q.correctOptionIndexes??[]).map(i=>q.options?.[i]??'').sort();
              return picked.length===expected.length&&[...picked].sort().every((v,i)=>v===expected[i]);
            }catch{return false;}
          }
          if(q.type==='true_false')return answer===(q.correctBoolean?'Benar':'Salah');
          return answer===(q.options?.[q.correctOptionIndexes?.[0]??-1]??'');
        }).length;
        setScore(Math.round(correct/questions.length*100));
      }
      setSubmitted(true);
    }catch(e){
      setError(e instanceof Error?e.message:'Jawaban belum dapat divalidasi. Silakan coba lagi.');
    }finally{setBusy(false);}
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-extrabold text-[#152440]">Latihan Pengayaan • Bank 40 Soal</h3>
          <p className="text-sm text-slate-600 mt-1">Delapan soal acak dari bank mata pelajaran ini. Tersedia pilihan tunggal, pilihan ganda kompleks, dan benar/salah.</p>
        </div>
        <button type="button" onClick={start} className="px-4 py-2 rounded-xl bg-[#152440] text-white font-extrabold text-sm hover:bg-slate-700">
          {questions.length?'Acak Soal Baru':'Mulai Latihan'}
        </button>
      </div>
      {questions.length>0&&(
        <div className="space-y-4">
          {questions.map((q,index)=>{
            const picked=answers[q.id]??'';
            const selectedMultiple=picked?JSON.parse(picked) as string[]:[];
            return <div key={q.id} className="rounded-xl border border-slate-200 bg-[#FAF8F2] p-4 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-slate-500">
                <span>SOAL {index+1}</span>
                <span className="px-2 py-1 rounded-md bg-white border border-slate-200">{q.type==='multiple_select'?'PILIHAN GANDA KOMPLEKS':q.type==='true_false'?'BENAR / SALAH':'PILIHAN GANDA'}</span>
                <span className="px-2 py-1 rounded-md bg-white border border-slate-200">{q.difficulty==='HOTS'?'HOTS':q.difficulty.toUpperCase()}</span>
              </div>
              <p className="font-bold text-[#152440]">{q.prompt}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(q.options??['Benar','Salah']).map((option,i)=>{
                  const active=q.type==='multiple_select'?selectedMultiple.includes(option):picked===option;
                  return <button key={i} type="button" disabled={submitted} onClick={()=>{
                    if(q.type==='multiple_select')toggleMultiple(q,option);
                    else setAnswers(prev=>({...prev,[q.id]:option}));
                  }} className={`text-left px-3 py-2.5 rounded-lg border text-sm font-semibold ${active?'border-[#152440] bg-sky-100 text-[#152440]':'border-slate-200 bg-white text-slate-700 hover:border-slate-400'} disabled:opacity-80`}>
                    {q.type==='multiple_select'?(active?'☑':'☐')+' ':''}{q.type==='single_choice'?String.fromCharCode(65+i)+'. ':''}{option}
                  </button>;
                })}
              </div>
              {submitted&&<div className="text-sm rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 p-3"><strong>Pembahasan:</strong> {q.explanation}</div>}
            </div>;
          })}
          {error&&<p role="alert" className="text-sm font-semibold text-rose-700">{error}</p>}
          {submitted?(
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex flex-wrap items-center justify-between gap-3">
              <div><div className="font-extrabold text-emerald-900">Nilai latihan: {score}/100</div><p className="text-xs text-emerald-800">{accountMode?'Jawaban telah diperiksa server. XP dan koin mengikuti aturan akun.':'Latihan selesai. Masuk ke akun untuk validasi dan pencatatan hadiah.'}</p></div>
              <button type="button" onClick={start} className="px-4 py-2 rounded-lg bg-[#152440] text-white font-bold text-sm">Latihan Lagi</button>
            </div>
          ):(
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500">{Object.keys(answers).length}/{questions.length} soal terjawab</span>
              <button type="button" disabled={busy||Object.keys(answers).length!==questions.length} onClick={()=>void submit()} className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-300 text-white font-extrabold text-sm">{busy?'Memeriksa...':'Kumpulkan Jawaban'}</button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
