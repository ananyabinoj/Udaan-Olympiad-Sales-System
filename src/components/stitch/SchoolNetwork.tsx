"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/ui/Navbar';
import { SearchBar } from '@/components/ui/SearchBar';
import { SchoolCard } from '@/components/ui/SchoolCard';
import api from '@/lib/api';

const SchoolNetwork: React.FC = () => {
  const [schools, setSchools] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [punchedIn, setPunchedIn] = React.useState(false);
  const [activeFilter, setActiveFilter] = React.useState<'All' | 'Pending' | 'Visited' | 'In Progress'>('All');
  const [showFilters, setShowFilters] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const fetchSchools = async () => {
      try {
        const empCode = localStorage.getItem('employeeDetails');
        let employeeId = '';
        if (empCode) {
          const emp = JSON.parse(empCode);
          employeeId = emp.id;
        }

        const response = await api.get('/schools', {
          params: { employeeId }
        });
        
        const statsRes = await api.get('/employee/stats', { params: { employeeId } });
        setPunchedIn(statsRes.data.today.attendanceStatus === 'Punched In');

        // Ensure array, fallback to default if empty for visual sake right now
        if (response.data && Array.isArray(response.data)) {
          setSchools(response.data);
        } else {
          setSchools([]);
        }
      } catch (err: any) {
        setError('Failed to fetch schools');
      } finally {
        setLoading(false);
      }
    };

    fetchSchools();
  }, []);

  const filteredSchools = React.useMemo(() => {
    return schools.filter(s => {
      const vCount = s.visitCount || 0;
      const hasActive = s.hasActiveVisit || false;
      const status = hasActive ? 'In Progress' : vCount > 0 ? 'Visited' : 'Pending';
      
      if (activeFilter === 'All') return true;
      return status === activeFilter;
    });
  }, [schools, activeFilter]);

  const handleCancelVisit = async (visitId: string) => {
    if (!window.confirm('Strategically abort this visit session? All data for this session will be cleared.')) return;
    try {
      await api.delete(`/visits/${visitId}`);
      // Re-fetch schools
      const empCode = localStorage.getItem('employeeDetails');
      const employeeId = empCode ? JSON.parse(empCode).id : '';
      const response = await api.get('/schools', { params: { employeeId } });
      setSchools(response.data);
    } catch (err) {
      alert('Failed to abort session');
    }
  };

  return (
    <div className="bg-gray-50 text-slate-900 min-h-screen flex flex-col pb-20">
      <div className="bg-brand-blue pt-4 pb-6 px-4 space-y-4 shadow-xl">
        <div className="flex items-center justify-between" style={{ marginTop: '17px' }}>
           <h1 className="text-xl font-black text-white tracking-tight">School Directory</h1>
           <button 
             onClick={() => router.push('/notifications')}
             className="relative p-2 bg-white/10 rounded-xl text-brand-gold active:scale-90 transition-all"
           >
             <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}></path></svg>
             <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border-2 border-brand-blue animate-pulse" />
           </button>
        </div>
        <div className="space-y-3">
          <SearchBar 
            placeholder="Search school or address..." 
            onFilterClick={() => setShowFilters(!showFilters)} 
            className={showFilters ? 'filter-active' : ''}
          />
          {showFilters && (
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar animate-in slide-in-from-top-2 duration-300">
              {['All', 'Pending', 'In Progress', 'Visited'].map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f as any)}
                  className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                    activeFilter === f 
                      ? 'bg-brand-gold text-white shadow-lg shadow-brand-gold/20' 
                      : 'bg-white/10 text-white/60 hover:bg-white/20'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <main className="flex-grow p-4 space-y-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center p-12 text-slate-400">
             <div className="animate-spin h-8 w-8 border-4 border-brand-blue border-t-transparent rounded-full mb-4" />
             <p className="font-bold text-xs uppercase tracking-widest">Scanning Network...</p>
          </div>
        ) : filteredSchools.length > 0 ? (
          filteredSchools.map((school, index) => {
            const vCount = school.visitCount || 0;
            const hasActive = school.hasActiveVisit || false;
            
            let status: 'Visited' | 'Pending' | 'Active' | 'Onboarding' | 'Inactive' = 'Pending';
            if (hasActive) status = 'Active'; // Using 'Active' for In-Progress
            else if (vCount > 0) status = 'Visited';

            return (
              <SchoolCard 
                key={school.id || index}
                {...school}
                status={status}
                visitCount={vCount}
                onViewDetails={() => router.push(`/schools/${school.id}`)}
                onCancelVisit={() => handleCancelVisit(school.activeVisitId)}
                onStartVisit={() => {
                  if (!punchedIn) {
                    alert('Duty Inactive: Please Punch In from the Dashboard before visiting schools.');
                    router.push('/dashboard');
                    return;
                  }
                  if (hasActive) {
                    router.push(`/visits?schoolId=${school.id}&resume=true`);
                    return;
                  }
                  const visitType = vCount > 0 ? 'followup' : 'first';
                  router.push(`/visits?schoolId=${school.id}&type=${visitType}`);
                }}
              />
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center p-12 text-slate-400 border-2 border-dashed border-slate-200 rounded-[3rem] mt-4 mx-4">
             <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
               <svg className="h-10 w-10 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}></path></svg>
             </div>
             <p className="font-black text-xs uppercase tracking-widest text-center text-slate-600">No Institutions Assigned</p>
             <p className="text-[10px] font-bold text-slate-400 mt-2 text-center max-w-[200px]">Check with administrator if you believe this is an error.</p>
          </div>
        )}
      </main>

    </div>
  );
};

export default SchoolNetwork;

