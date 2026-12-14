"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

interface SchoolDetailProps {
  schoolId: string;
}

const SchoolDetail: React.FC<SchoolDetailProps> = ({ schoolId }) => {
  const [school, setSchool] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchSchool = async () => {
      try {
        const res = await api.get(`/schools/${schoolId}`);
        setSchool(res.data);
      } catch (err) {
        console.error('Failed to fetch school details', err);
      } finally {
        setLoading(false);
      }
    };
    if (schoolId) fetchSchool();
  }, [schoolId]);

  if (loading) return <div className="p-10 text-center font-bold text-slate-400">Loading school details...</div>;
  if (!school) return <div className="p-10 text-center font-bold text-red-500">School not found.</div>;

  return (
    <div className="bg-[#fafafa] min-h-screen text-slate-800 font-sans flex flex-col pb-24">
      {/* Top Header */}
      <header className="bg-brand-blue text-white px-4 py-6 flex items-center sticky top-0 z-50 rounded-b-[2rem] shadow-xl">
        <button onClick={() => router.back()} className="mr-4 p-2 bg-white/10 rounded-xl">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <h1 className="text-xl font-black tracking-tight">Institutional Profile</h1>
      </header>

      <main className="p-5 space-y-6">
        {/* Info Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-full -mr-16 -mt-16" />
          
          <div>
            <span className="text-[10px] font-black text-brand-gold uppercase tracking-[0.2em]">{school.category || 'K-12'}</span>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight mt-1">{school.name}</h2>
            <p className="text-sm font-bold text-slate-400 mt-1">{school.address}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Board / Affiliation</p>
              <p className="text-sm font-black text-slate-700">{school.board || 'CBSE'}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl">
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Affiliation Code</p>
              <p className="text-sm font-black text-slate-700">{school.affiliationCode || 'SCH-99210'}</p>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-100">
             <div className="flex items-start gap-4">
                <div className="p-2.4 bg-blue-50 text-brand-blue rounded-xl shrink-0 h-10 w-10 flex items-center justify-center font-bold">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>
                </div>
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Decision Maker</p>
                   <p className="text-sm font-black text-slate-800">{school.contactPerson}</p>
                </div>
             </div>

             <div className="flex items-start gap-4">
                <div className="p-2.4 bg-emerald-50 text-emerald-600 rounded-xl shrink-0 h-10 w-10 flex items-center justify-center font-bold">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>
                </div>
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mobile Contact</p>
                   <p className="text-sm font-black text-slate-800">{school.mobile}</p>
                </div>
             </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <button 
            onClick={() => router.push(`/visits?schoolId=${school._id}&type=followup`)}
            className="w-full bg-brand-blue text-white font-black py-4 rounded-2xl shadow-xl shadow-brand-blue/20 flex items-center justify-center gap-3 active:scale-95 transition-all text-sm uppercase tracking-widest"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14" /></svg>
            Initialize Field Visit
          </button>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => router.push(`/orders?schoolId=${school._id}`)}
              className="bg-white border-2 border-slate-100 text-slate-800 font-black py-4 rounded-2xl flex flex-col items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <div className="p-2 bg-amber-50 text-brand-gold rounded-xl">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>
              </div>
              <span className="text-[10px] uppercase tracking-widest">Add Order</span>
            </button>

            <button 
              onClick={() => router.push(`/payments?schoolId=${school._id}`)}
              className="bg-white border-2 border-slate-100 text-slate-800 font-black py-4 rounded-2xl flex flex-col items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2v1m0-1V7m0 1v8" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>
              </div>
              <span className="text-[10px] uppercase tracking-widest">Collect Payment</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SchoolDetail;
