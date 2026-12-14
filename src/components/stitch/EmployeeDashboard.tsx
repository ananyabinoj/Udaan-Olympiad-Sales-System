"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const EmployeeDashboard: React.FC = () => {
  const router = useRouter();
  const [loadingPunch, setLoadingPunch] = useState(false);
  const [punchedIn, setPunchedIn] = useState(false);
  const [employeeName, setEmployeeName] = useState('Personnel');
  const [timeStr, setTimeStr] = useState('00:00:00');
  const [stats, setStats] = useState({
    assigned: { schools: 0 },
    today: { visits: 0, orders: 0, payments: 0, attendanceStatus: 'OFF-DUTY' },
    uniqueVisits: { schools: 0 },
    analysis: { scheduled: 0, completed: 0, running: 0, pending: 0 }
  });

  useEffect(() => {
    const empCode = localStorage.getItem('employeeDetails');
    let employeeId = '';
    if (empCode) {
      const empData = JSON.parse(empCode);
      setEmployeeName(empData.name || 'Team Member'); 
      employeeId = empData.id;
    }

    const fetchStats = async () => {
      try {
        if (employeeId) {
          const res = await api.get('/employee/stats', { params: { employeeId } });
          setStats(res.data);
          setPunchedIn(res.data.today.attendanceStatus === 'Punched In');
        }
      } catch (err) {
        console.error('Failed to fetch employee stats', err);
      }
    };

    fetchStats();

    const timer = setInterval(() => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handlePunch = () => {
    if (!navigator.geolocation) return alert("Geolocation required for attendance.");
    setLoadingPunch(true);
    const gpsOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const empCode = localStorage.getItem('employeeDetails');
        const employeeId = empCode ? JSON.parse(empCode).id : '';

        if (!punchedIn) {
          await api.post('/attendance/punchin', { employeeId, latitude: pos.coords.latitude, longitude: pos.coords.longitude });
          setPunchedIn(true);
          setStats(p => ({ ...p, today: { ...p.today, attendanceStatus: 'Punched In' } }));
        } else {
          await api.post('/attendance/punchout', { employeeId });
          setPunchedIn(false);
          setStats(p => ({ ...p, today: { ...p.today, attendanceStatus: 'Punched Out' } }));
        }
      } catch (err) {
        alert('Attendance sync failed. Please check network.');
      } finally {
        setLoadingPunch(false);
      }
    }, (err) => {
      setLoadingPunch(false);
      const msg = err.code === 1 ? "Location access denied." : "Satellite signal weak. Move to open area.";
      alert(msg + " Cannot record attendance.");
    }, gpsOptions);
  };

  return (
    <div className="bg-[#fafafa] min-h-screen pb-32 text-slate-800 font-sans flex flex-col">
      {/* Dynamic App Bar */}
      <header className="bg-brand-blue text-white px-6 py-10 rounded-b-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="flex justify-between items-center relative z-10">
          <div>
            <p className="text-blue-200 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Field Operations</p>
            <h1 className="text-2xl font-black tracking-tight">{employeeName}</h1>
          </div>
          <button onClick={() => router.push('/notifications')} className="relative p-2 bg-white/10 rounded-2xl active:scale-95 transition-all">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/></svg>
            <span className="absolute top-2 right-2 w-2 h-2 bg-brand-gold rounded-full border-2 border-brand-blue" />
          </button>
        </div>
      </header>

      <main className="px-5 -mt-8 space-y-6 relative z-20">
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 gap-4">
           {[
             { label: 'Assigned', val: stats.assigned.schools, color: 'text-brand-blue', bg: 'bg-white' },
             { label: 'Today Visits', val: stats.today.visits, color: 'text-emerald-600', bg: 'bg-white' },
             { label: 'Unique Visits', val: stats.uniqueVisits.schools, color: 'text-brand-gold', bg: 'bg-white' },
             { label: 'Orders (T)', val: stats.today.orders, color: 'text-indigo-600', bg: 'bg-white' },
           ].map((item, i) => (
             <div key={i} className={`${item.bg} p-5 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center transition-transform active:scale-95`}>
                <span className={`text-2xl font-black ${item.color}`}>{item.val}</span>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">{item.label}</span>
             </div>
           ))}
        </div>

        {/* Attendance Widget */}
        <section className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-100">
           <div className="flex justify-between items-center mb-6">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Duty Status</h2>
              <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${punchedIn ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                {punchedIn ? 'In-Session' : 'On-Hold'}
              </span>
           </div>
           
           <div className="flex items-center gap-6">
              <div className="h-24 w-24 rounded-full bg-slate-50 border-4 border-white shadow-xl flex items-center justify-center">
                 <span className="text-sm font-black text-slate-800 tracking-tighter">{timeStr}</span>
              </div>
              <button 
                onClick={handlePunch}
                disabled={loadingPunch}
                className={`flex-1 h-14 rounded-2xl flex items-center justify-center gap-3 font-black text-xs uppercase tracking-widest shadow-lg transition-all active:scale-95 ${punchedIn ? 'bg-slate-900 shadow-slate-900/20' : 'bg-emerald-600 shadow-emerald-600/20'} text-white`}
              >
                {loadingPunch ? 'Syncing...' : punchedIn ? 'Punch Out' : 'Punch In'}
              </button>
           </div>
        </section>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 pt-2">
           <button 
             onClick={() => punchedIn ? router.push('/visits') : alert('Duty Inactive: Please Punch In before starting a visit.')} 
             className={`${punchedIn ? 'bg-brand-blue shadow-brand-blue/20 shadow-xl' : 'bg-slate-200 text-slate-400 grayscale'} text-white p-5 rounded-[2rem] flex flex-col items-center gap-2 active:scale-95 transition-all`}
           >
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3}/></svg>
             <span className="text-[10px] font-black uppercase tracking-widest">{punchedIn ? 'Start Visit' : 'Duty Locked'}</span>
           </button>
           <button onClick={() => router.push('/schools')} className="bg-white border-2 border-slate-100 p-5 rounded-[2rem] flex flex-col items-center gap-2 active:scale-95 transition-all">
             <svg className="w-6 h-6 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/></svg>
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Directory</span>
           </button>
        </div>
      </main>

    </div>
  );
};

export default EmployeeDashboard;
