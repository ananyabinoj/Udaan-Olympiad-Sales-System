"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const EmployeeProfile: React.FC = () => {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem('employeeDetails');
    if (data) setUser(JSON.parse(data));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('employeeDetails');
    localStorage.removeItem('userRole');
    router.push('/');
  };

  return (
    <div className="bg-[#fafafa] min-h-screen text-slate-800 font-sans flex flex-col pb-24">
      <header className="bg-brand-blue text-white px-4 py-12 rounded-b-[3rem] shadow-xl text-center">
         <div className="h-24 w-24 bg-white/10 rounded-full border-4 border-white/20 mx-auto flex items-center justify-center text-3xl font-black mb-4">
           {user?.name?.charAt(0) || 'U'}
         </div>
         <h1 className="text-2xl font-black tracking-tight">{user?.name || 'Authorized Personnel'}</h1>
         <p className="text-blue-100 text-[10px] font-bold uppercase tracking-widest mt-1">Personnel Code: {user?.id?.slice(-6).toUpperCase() || 'EMP992'}</p>
      </header>

      <main className="p-6 space-y-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
           <div className="flex justify-between items-center py-2 border-b border-slate-50">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Identity</span>
              <span className="text-xs font-black text-slate-800">{user?.email || 'user@intellect.com'}</span>
           </div>
           <div className="flex justify-between items-center py-2 border-b border-slate-50">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Access Role</span>
              <span className="text-xs font-black text-brand-blue uppercase">Field Employee</span>
           </div>
           <div className="flex justify-between items-center py-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Status</span>
              <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" />
           </div>
        </div>

        <button 
          onClick={handleLogout}
          className="w-full bg-rose-50 text-rose-600 font-black py-5 rounded-[2rem] flex items-center justify-center gap-3 active:scale-95 transition-all uppercase tracking-widest text-xs border border-rose-100"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}/></svg>
          Terminate Session
        </button>
      </main>
    </div>
  );
};

export default EmployeeProfile;
