import React, { useEffect, useMemo, useState } from 'react';
import { collection, doc, getDoc, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { Award, Crown, Lock, Save, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { db } from '../firebase/config';
import { saveAchievementShowcase } from '../firebase/rewards';
import { ACHIEVEMENTS, type AchievementTier } from '../data/achievements';

interface Props { uid: string; displayName: string; }

interface PublicProfile {
  uid: string;
  displayName: string;
  titleId: string | null;
  badgeIds: string[];
}

const PENDING_ACHIEVEMENT_IDS = new Set([
  'first_100_coins','first_arena_game','first_matching','first_word_search','first_hangaroo',
  '500_coin_savings','ten_arena_games','five_matching_games','five_word_search_games',
  'comeback_85','1000_lifetime_coins','all_game_modes','ten_hangaroo_games',
  '3000_lifetime_coins','all_modes_ten_times',
]);
const tierLabels: Record<AchievementTier,string> = {
  common:'Common', rare:'Rare', epic:'Epic', legendary:'Legendary', mythical:'Mythical',
};
const tierClasses: Record<AchievementTier,string> = {
  common:'border-slate-300 bg-slate-50 text-slate-700',
  rare:'border-sky-300 bg-sky-50 text-sky-800',
  epic:'border-violet-300 bg-violet-50 text-violet-800',
  legendary:'border-amber-300 bg-amber-50 text-amber-900',
  mythical:'border-fuchsia-300 bg-fuchsia-50 text-fuchsia-900',
};

export const AchievementProfile: React.FC<Props> = ({uid,displayName}) => {
  const [unlocked,setUnlocked] = useState<string[]>([]);
  const [titleId,setTitleId] = useState<string>('');
  const [badgeIds,setBadgeIds] = useState<string[]>([]);
  const [publicProfiles,setPublicProfiles] = useState<PublicProfile[]>([]);
  const [busy,setBusy] = useState(true);
  const [saving,setSaving] = useState(false);
  const [message,setMessage] = useState('');

  useEffect(()=>{
    let live=true;
    void (async()=>{
      if(!db) { if(live) setBusy(false); return; }
      try {
        const [userSnap,publicSnap]=await Promise.all([
          getDoc(doc(db,'users',uid)),
          getDocs(query(collection(db,'publicProfiles'),orderBy('displayName'),limit(100))),
        ]);
        if(!live) return;
        const ids=Array.isArray(userSnap.data()?.unlockedAchievements)
          ? userSnap.data()!.unlockedAchievements as string[] : [];
        const own=publicSnap.docs.find(x=>x.id===uid)?.data() as PublicProfile | undefined;
        setUnlocked(ids);
        setTitleId(own?.titleId ?? '');
        setBadgeIds(Array.isArray(own?.badgeIds)?own!.badgeIds.slice(0,3):[]);
        setPublicProfiles(publicSnap.docs.map(x=>x.data() as PublicProfile));
      } catch(error) {
        console.error('Gagal memuat achievement:',error);
        if(live) setMessage('Data pencapaian belum dapat dimuat.');
      } finally { if(live) setBusy(false); }
    })();
    return ()=>{live=false;};
  },[uid]);

  const owned = useMemo(()=>ACHIEVEMENTS.filter(x=>unlocked.includes(x.id)),[unlocked]);
  const toggleBadge=(id:string)=>{
    setBadgeIds(current=>current.includes(id)?current.filter(x=>x!==id):current.length<3?[...current,id]:current);
  };
  const save=async()=>{
    setSaving(true); setMessage('');
    try {
      await saveAchievementShowcase({titleId:titleId||null,badgeIds});
      setMessage('Profil publik berhasil diperbarui.');
      setPublicProfiles(current=>{
        const next:PublicProfile={uid,displayName,titleId:titleId||null,badgeIds};
        return [...current.filter(x=>x.uid!==uid),next].sort((a,b)=>a.displayName.localeCompare(b.displayName));
      });
    } catch(error) {
      console.error('Gagal menyimpan profil publik:',error);
      setMessage('Belum berhasil menyimpan. Pastikan Badge/Title sudah diperoleh.');
    } finally {setSaving(false);}
  };

  if(busy) return <div className="rounded-2xl bg-white p-8 text-center text-slate-500">Memuat profil pencapaian...</div>;

  return <div className="space-y-7">
    <header className="space-y-2">
      <div className="text-xs font-extrabold uppercase tracking-wider text-violet-700">Koleksi prestasi siswa</div>
      <h1 className="font-display text-3xl font-extrabold text-[#152440]">Profil & Achievement</h1>
      <p className="text-sm text-slate-600 max-w-3xl">Kumpulkan Badge dari aktivitas belajar, pilih satu Title dan maksimal tiga Badge untuk dipamerkan kepada siswa lain.</p>
    </header>

    <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center"><Trophy className="w-7 h-7 text-violet-700"/></div>
        <div><div className="text-xs font-bold uppercase text-slate-500">Profil saya</div><h2 className="text-xl font-extrabold text-[#152440]">{displayName}</h2><p className="text-sm text-slate-500">{owned.length} dari {ACHIEVEMENTS.length} achievement diperoleh</p></div>
      </div>
      <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden"><div className="h-full bg-violet-500 rounded-full" style={{width:`${owned.length/ACHIEVEMENTS.length*100}%`}}/></div>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="text-sm font-bold text-slate-700 space-y-2">Title utama
          <select value={titleId} onChange={e=>setTitleId(e.target.value)} className="w-full rounded-xl border border-slate-300 p-3 bg-white">
            <option value="">Belum memasang Title</option>
            {owned.map(a=><option key={a.id} value={a.id}>{a.title} · {tierLabels[a.tier]}</option>)}
          </select>
        </label>
        <div className="text-sm text-slate-600 flex items-center gap-2"><Crown className="w-5 h-5 text-amber-500"/> Pilih maksimal 3 Badge di koleksi bawah.</div>
      </div>
      <button disabled={saving} onClick={()=>void save()} className="inline-flex items-center gap-2 rounded-xl bg-[#152440] text-white px-5 py-3 font-bold disabled:opacity-50"><Save className="w-4 h-4"/>{saving?'Menyimpan...':'Simpan tampilan profil'}</button>
      {message&&<p role="status" className="text-sm font-semibold text-slate-600">{message}</p>}
      <div className="border-t border-slate-100 pt-4 space-y-3">
        <div className="font-extrabold text-[#152440]">Badge yang dipamerkan ({badgeIds.length}/3)</div>
        {badgeIds.length===0?<p className="text-sm text-slate-500">Belum ada Badge yang dipilih.</p>:<div className="flex flex-wrap gap-2">{badgeIds.map(id=>{const a=ACHIEVEMENTS.find(x=>x.id===id);return a?<span key={id} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${tierClasses[a.tier]}`}>{a.name}</span>:null;})}</div>}
      </div>
    </section>

    <section className="space-y-3">
      <div className="flex items-center justify-between"><h2 className="text-xl font-extrabold text-[#152440]">Koleksi Achievement</h2><span className="text-sm font-bold text-slate-500">{owned.length}/{ACHIEVEMENTS.length}</span></div>
      {(['common','rare','epic','legendary','mythical'] as AchievementTier[]).map(tier=><div key={tier} className="space-y-3">
        <h3 className="font-extrabold text-slate-700">{tierLabels[tier]}</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ACHIEVEMENTS.filter(a=>a.tier===tier).map(a=>{
            const have=unlocked.includes(a.id); const selected=badgeIds.includes(a.id); const available=!PENDING_ACHIEVEMENT_IDS.has(a.id);
            return <article key={a.id} className={`rounded-2xl border p-4 space-y-2 ${have?tierClasses[tier]:'border-slate-200 bg-white'}`}>
              <div className="flex items-center justify-between"><div className="flex items-center gap-2"><Award className="w-5 h-5"/><span className="text-xs font-extrabold uppercase">{tierLabels[tier]}</span></div>{have?<ShieldCheck className="w-5 h-5"/>:<Lock className="w-4 h-4 text-slate-400"/>}</div>
              <div className="font-extrabold">{have?a.name:'???'}</div>
              <p className="text-xs leading-relaxed opacity-80">{a.requirement}</p>
              {have&&available&&<button onClick={()=>toggleBadge(a.id)} className="text-xs font-extrabold underline">{selected?'Hapus dari profil':badgeIds.length<3?'Pamerkan Badge':'Slot Badge penuh'}</button>}
              {!available&&<div className="text-xs font-bold text-slate-500">Segera aktif setelah validasi aktivitas tersedia</div>}
              {!have&&tier==='mythical'&&<div className="text-xs font-bold flex items-center gap-1"><Sparkles className="w-3 h-3"/> Achievement rahasia</div>}
            </article>;
          })}
        </div>
      </div>)}
    </section>

    <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
      <h2 className="text-xl font-extrabold text-[#152440]">Profil siswa yang dipamerkan</h2>
      <p className="text-sm text-slate-500">Siswa lain hanya dapat melihat Title dan maksimal tiga Badge yang dipilih pemilik profil.</p>
      {publicProfiles.length===0?<p className="text-sm text-slate-500">Belum ada siswa yang memasang profil publik.</p>:<div className="divide-y divide-slate-100">{publicProfiles.map(profile=>{
        const title=ACHIEVEMENTS.find(a=>a.id===profile.titleId);
        return <div key={profile.uid} className="py-3 flex flex-wrap items-center justify-between gap-3">
          <div><div className="font-bold text-[#152440]">{profile.displayName}</div><div className="text-xs text-violet-700 font-semibold">{title?.title??'Belum memasang Title'}</div></div>
          <div className="flex flex-wrap gap-1.5">{(profile.badgeIds??[]).slice(0,3).map(id=>{const a=ACHIEVEMENTS.find(x=>x.id===id);return a?<span key={id} className={`rounded-full border px-2 py-1 text-[11px] font-bold ${tierClasses[a.tier]}`}>{a.name}</span>:null;})}</div>
        </div>;
      })}</div>}
    </section>
  </div>;
};
