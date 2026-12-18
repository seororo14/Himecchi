import React, { useEffect, useState } from 'react';
import { Coins, Crown, Medal, Trophy } from 'lucide-react';
import { watchLeaderboard, type StudentProfile } from '../firebase/studentData';

type Metric = 'xp' | 'coins';

export const LeaderboardPage: React.FC = () => {
  const [metric,setMetric]=useState<Metric>('xp');
  const [rows,setRows]=useState<StudentProfile[]>([]);
  const [error,setError]=useState('');

  useEffect(()=>{
    setError('');
    return watchLeaderboard(setRows,(reason)=>setError(reason.message),metric);
  },[metric]);

  return <div className="space-y-6">
    <header className="space-y-2">
      <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">Papan peringkat siswa</div>
      <h1 className="font-display text-3xl font-extrabold text-[#152440]">Leaderboard</h1>
      <p className="text-sm text-slate-600">Lihat perkembangan XP dan jumlah koin yang dikumpulkan siswa. Data diperbarui dari akun Firebase.</p>
    </header>
    <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 gap-1">
      <button onClick={()=>setMetric('xp')} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-extrabold ${metric==='xp'?'bg-[#152440] text-white':'text-slate-600 hover:bg-slate-100'}`}><Trophy className="w-4 h-4"/> Peringkat XP</button>
      <button onClick={()=>setMetric('coins')} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-extrabold ${metric==='coins'?'bg-[#152440] text-white':'text-slate-600 hover:bg-slate-100'}`}><Coins className="w-4 h-4"/> Peringkat Koin</button>
    </div>
    {error&&<div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">{error}</div>}
    <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
      <div className="grid grid-cols-[44px_1fr_auto_auto] gap-3 items-center bg-slate-50 px-4 py-3 text-[11px] font-extrabold uppercase tracking-wide text-slate-500">
        <span>Rank</span><span>Nama siswa</span><span className="text-right">XP</span><span className="text-right">Koin</span>
      </div>
      {rows.length===0?<div className="p-8 text-center text-sm text-slate-500">Belum ada data leaderboard. Selesaikan aktivitas belajar untuk mulai tercatat.</div>:rows.map((row,index)=><div key={row.uid} className="grid grid-cols-[44px_1fr_auto_auto] gap-3 items-center px-4 py-3 border-t border-slate-100">
        <div className="font-extrabold text-slate-500 flex items-center gap-1">{index===0?<Crown className="w-4 h-4 text-amber-500"/>:index===1?<Medal className="w-4 h-4 text-slate-400"/>:index===2?<Medal className="w-4 h-4 text-amber-700"/>:<span>{index+1}</span>}</div>
        <div className="min-w-0"><div className="font-bold text-sm text-[#152440] truncate">{row.displayName||'Siswa'}</div></div>
        <div className={`text-right text-sm font-extrabold tabular-nums ${metric==='xp'?'text-violet-700':'text-slate-600'}`}>{Number(row.xp??0).toLocaleString('id-ID')}</div>
        <div className={`text-right text-sm font-extrabold tabular-nums ${metric==='coins'?'text-amber-700':'text-slate-600'}`}>{Number(row.coins??0).toLocaleString('id-ID')}</div>
      </div>)}
    </section>
  </div>;
};
