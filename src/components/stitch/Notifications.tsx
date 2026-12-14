"use client";

import React from 'react';
import { useRouter } from 'next/navigation';

const Notifications: React.FC = () => {
  const router = useRouter();
  
  const notices = [
    { title: 'New School Assigned', message: 'You have been assigned St. Mary\'s Convent for visitation.', time: '2 hours ago', type: 'system' },
    { title: 'Payment Verified', message: 'The payment of ₹12,500 from Oakridge School has been verified.', time: '5 hours ago', type: 'success' },
    { title: 'Visit Reminder', message: 'Follow-up visit with Modern High School is scheduled for tomorrow.', time: '1 day ago', type: 'reminder' },
  ];

  const typeIcons: any = {
    system: { color: 'bg-blue-50 text-brand-blue', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    success: { color: 'bg-emerald-50 text-emerald-600', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    reminder: { color: 'bg-amber-50 text-brand-gold', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
  };

  return (
    <div className="bg-[#fafafa] min-h-screen text-slate-800 font-sans flex flex-col pb-24">
      <header className="bg-brand-blue text-white px-6 pt-12 pb-14 flex flex-col sticky top-0 z-50 rounded-b-[3rem] shadow-2xl overflow-hidden mb-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl opacity-20" />
        <div className="flex items-center justify-between relative z-10 w-full mb-8">
           <button onClick={() => router.back()} className="p-2.5 bg-white/10 rounded-2xl active:scale-95 transition-all">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3}/></svg>
           </button>
           <button className="text-[10px] font-black uppercase tracking-[0.25em] bg-white text-brand-blue px-5 py-2.5 rounded-2xl shadow-xl active:scale-95 transition-all">
             Clear Feed
           </button>
        </div>
        <div className="relative z-10 pl-1">
           <p className="text-blue-200 text-[10px] font-black uppercase tracking-[0.4em] mb-2 opacity-60">Field Intelligence Unit</p>
           <h1 className="text-4xl font-black tracking-tight leading-none">Alerts Center</h1>
        </div>
      </header>

      <main className="px-5 space-y-4 relative z-20 overflow-y-auto max-h-[calc(100vh-220px)] no-scrollbar pb-12">
        <div className="flex items-center justify-between mb-2">
           <div className="flex items-center gap-2">
              <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Live Feed Synchronized</span>
           </div>
           <span className="text-[10px] font-black text-brand-blue uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-lg">{notices.length} Alerts</span>
        </div>

        {notices.map((note, idx) => (
          <div key={idx} className="bg-white rounded-[2rem] p-5 shadow-lg shadow-slate-200/40 border border-slate-100 flex gap-4 transition-all active:bg-slate-50 relative group">
             <div className={`h-12 w-12 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-inner ${typeIcons[note.type].color}`}>
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path d={typeIcons[note.type].icon} strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} />
               </svg>
             </div>
             <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                   <h4 className="text-sm font-black text-slate-800 tracking-tight leading-tight mb-1">{note.title}</h4>
                   <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest pt-0.5 pl-2">{note.time}</span>
                </div>
                <p className="text-[11px] font-bold text-slate-400 leading-normal pr-4">{note.message}</p>
             </div>
             <div className="absolute right-4 bottom-5 h-1.5 w-1.5 bg-brand-gold rounded-full opacity-60 group-hover:opacity-100" />
          </div>
        ))}
        {notices.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 opacity-30">
             <div className="h-24 w-24 bg-slate-100 rounded-full mb-6" />
             <p className="font-black text-xs uppercase tracking-widest">No Active Alerts</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Notifications;
