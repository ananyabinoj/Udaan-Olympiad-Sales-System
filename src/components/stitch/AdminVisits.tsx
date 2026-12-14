"use client";

import React from 'react';
import api from '@/lib/api';

const AdminVisits: React.FC = () => {
  const [visits, setVisits] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [viewingPhoto, setViewingPhoto] = React.useState<string | null>(null);
  
  // Filters
  const [searchTerm, setSearchTerm] = React.useState('');
  const [outcomeFilter, setOutcomeFilter] = React.useState('All Outcomes');
  const [employeeFilter, setEmployeeFilter] = React.useState('All Personnel');
  const [completedOnly, setCompletedOnly] = React.useState(false);

  React.useEffect(() => {
    const fetchVisits = async () => {
      try {
        const response = await api.get('/admin/visits');
        setVisits(response.data);
      } catch (err) {
        console.error('Error fetching admin visits', err);
      } finally {
        setLoading(false);
      }
    };
    fetchVisits();
  }, []);

  const filteredVisits = visits.filter(v => {
    const matchesSearch = v.schoolId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         v.employeeId?.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesOutcome = outcomeFilter === 'All Outcomes' || v.outcome === outcomeFilter;
    const matchesEmployee = employeeFilter === 'All Personnel' || v.employeeId?.name === employeeFilter;
    const matchesToggle = !completedOnly || v.status === 'completed';
    
    return matchesSearch && matchesOutcome && matchesEmployee && matchesToggle;
  });

  const employees = Array.from(new Set(visits.map(v => v.employeeId?.name).filter(Boolean)));
  const outcomes = Array.from(new Set(visits.map(v => v.outcome).filter(Boolean)));

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-slate-400">
        <div className="animate-spin h-10 w-10 border-4 border-brand-blue border-t-transparent rounded-full mb-4" />
        <p className="font-black text-xs uppercase tracking-widest">Aggregating Field Intelligence...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Visit Audit Log</h2>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Real-time field activity monitoring</p>
        </div>
        
        {/* Advanced Filters Bar */}
        <div className="flex flex-wrap items-center gap-3">
           {/* Modern Toggle Switch */}
           <div 
             onClick={() => setCompletedOnly(!completedOnly)}
             className="flex items-center gap-3 cursor-pointer group bg-white border border-slate-200 rounded-2xl px-4 py-2 hover:border-brand-blue/30 transition-all shadow-sm w-full md:w-auto overflow-hidden shrink-0"
           >
              <div className={`w-8 h-4 rounded-full relative transition-all duration-300 ${completedOnly ? 'bg-emerald-500 shadow-md shadow-emerald-200' : 'bg-slate-200'}`}>
                 <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all duration-300 transform ${completedOnly ? 'translate-x-4.5 shadow-sm' : 'translate-x-0.5 shadow-sm'}`} />
              </div>
              <span className={`text-[9px] font-black uppercase tracking-widest transition-colors ${completedOnly ? 'text-emerald-600' : 'text-slate-400 group-hover:text-slate-600'} truncate`}>
                Mode: {completedOnly ? 'Completed ONLY' : 'Full Spectrum'}
              </span>
           </div>

           <div className="hidden md:block h-4 w-px bg-slate-200" />

           <div className="relative group w-full md:w-auto">
              <input 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="bg-white border border-slate-200 rounded-2xl px-4 py-2 text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-brand-blue/5 outline-none transition-all w-full md:w-48 shadow-sm"
              />
           </div>
           
           <div className="flex gap-2 w-full md:w-auto">
              <select 
                value={outcomeFilter}
                onChange={(e) => setOutcomeFilter(e.target.value)}
                className="flex-1 md:flex-none bg-white border border-slate-200 rounded-2xl px-4 py-2 text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-brand-blue/5 outline-none cursor-pointer shadow-sm"
              >
                <option>All Outcomes</option>
                {outcomes.map(o => <option key={o}>{o}</option>)}
              </select>
              <select 
                value={employeeFilter}
                onChange={(e) => setEmployeeFilter(e.target.value)}
                className="flex-1 md:flex-none bg-white border border-slate-200 rounded-2xl px-4 py-2 text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-brand-blue/5 outline-none cursor-pointer shadow-sm"
              >
                <option>All Personnel</option>
                {employees.map(e => <option key={e}>{e}</option>)}
              </select>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredVisits.map((visit) => (
          <div key={visit._id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row transition-all hover:shadow-xl hover:border-brand-blue/20 group">
            {/* Photo Section */}
            <div className="w-full md:w-64 h-64 md:h-auto bg-slate-100 relative overflow-hidden shrink-0">
               {visit.photo ? (
                 <>
                   <img 
                    src={visit.photo} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 cursor-zoom-in" 
                    alt="Visit Proof"
                    onClick={() => setViewingPhoto(visit.photo)}
                   />
                   <div className="absolute top-4 left-4 flex flex-col gap-2">
                       {visit.visitNumber ? (
                         <div className="animate-in slide-in-from-left-2 duration-300">
                           <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg border border-white/50 shadow-sm mb-1.5">
                              <p className="text-[8px] font-black text-slate-800 uppercase tracking-tight italic">Audit #{visit.visitNumber}</p>
                           </div>
                           <div className="bg-brand-blue/90 backdrop-blur-md px-2 py-1 rounded-lg text-white shadow-sm border border-brand-blue/20">
                              <p className="text-[7px] font-black uppercase tracking-widest">
                                {visit.visitNumber === 1 ? '🥇 Primary Entry' : 
                                 visit.visitNumber === 2 ? '🥈 Strategic Followup' : 
                                 `🎯 Touchpoint #${visit.visitNumber}`}
                              </p>
                           </div>
                         </div>
                       ) : (
                         <div className="bg-white/30 backdrop-blur-xl px-3 py-1.5 rounded-lg border border-white/10 shadow-lg animate-pulse">
                            <p className="text-[7px] font-black text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                               <span className="h-1 w-1 bg-brand-gold rounded-full animate-ping" />
                               In Progress / Abandoned
                            </p>
                         </div>
                       )}
                   </div>
                 </>
               ) : (
                 <div className="w-full h-full flex flex-col items-center justify-center text-slate-300">
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><path d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/></svg>
                    <p className="text-[8px] font-black uppercase mt-2">No Visual Data</p>
                 </div>
               )}
            </div>

            {/* Content Section */}
            <div className="flex-1 p-8 flex flex-col">
               <div className="flex justify-between items-start mb-6">
                  <div className="space-y-1">
                     <h3 className="text-xl font-black text-slate-900 tracking-tight leading-none">{visit.schoolId?.name || 'Institution Deleted'}</h3>
                     <div className="flex items-center gap-2 text-slate-400">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/></svg>
                        <p className="text-xs font-bold leading-none">{visit.schoolId?.address}</p>
                     </div>
                  </div>
                  <div className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${
                    visit.outcome === 'Interested' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                    visit.outcome === 'Follow-up Required' ? 'bg-blue-50 text-brand-blue border border-blue-100' :
                    'bg-slate-50 text-slate-500 border border-slate-100'
                  }`}>
                    {visit.outcome || visit.status}
                  </div>
               </div>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 pt-6 border-t border-slate-50">
                  <div>
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Personnel</label>
                    <p className="text-sm font-black text-slate-800 mt-1">{visit.employeeId?.name || 'N/A'}</p>
                    <p className="text-[10px] font-bold text-slate-400 lowercase">{visit.employeeId?.email}</p>
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Date & Time</label>
                    <p className="text-sm font-black text-slate-800 mt-1">{new Date(visit.date).toLocaleDateString()}</p>
                    <p className="text-xs font-bold text-slate-400">{new Date(visit.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Coordinate Fix</label>
                    <p className="text-sm font-black text-slate-800 mt-1 truncate">{visit.latitude?.toFixed(4)}, {visit.longitude?.toFixed(4)}</p>
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${visit.latitude},${visit.longitude}`} 
                      target="_blank" 
                      className="text-[9px] font-black text-brand-blue hover:underline uppercase tracking-widest mt-1 inline-block"
                    >
                      Open Satellite View
                    </a>
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Session Type</label>
                    <p className="text-sm font-black text-slate-800 mt-1">{visit.visitType || 'Standard Visit'}</p>
                    <div className="flex items-center gap-1 mt-1">
                       <span className={`h-1.5 w-1.5 rounded-full ${visit.status === 'completed' ? 'bg-emerald-500' : 'bg-brand-gold ring-4 ring-gold-500/10'}`} />
                       <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{visit.status === 'completed' ? 'Finalized' : 'In Progress'}</span>
                    </div>
                  </div>
               </div>

               <div className="mt-auto space-y-4">
                  <div className="bg-slate-50/50 rounded-2xl p-5 border border-slate-100">
                     <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                        <svg className="w-3 h-3 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/></svg>
                        Intelligence Summary
                     </label>
                     <p className="text-sm font-bold text-slate-700 italic leading-relaxed">
                        "{visit.feedback || visit.notes || 'No summary provided by personnel.'}"
                     </p>
                  </div>
                  
                  {visit.nextStep && (
                    <div className="flex items-center gap-3 px-2">
                       <div className="h-6 w-px bg-brand-blue/30" />
                       <div>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Strategic Next Step</p>
                          <p className="text-xs font-black text-slate-800 mt-0.5">{visit.nextStep}</p>
                       </div>
                    </div>
                  )}
               </div>
            </div>
          </div>
        ))}

        {visits.length === 0 && (
          <div className="flex flex-col items-center justify-center p-20 text-slate-400 border-2 border-dashed border-slate-200 rounded-[3rem]">
            <p className="font-black text-xs uppercase tracking-widest">No Intelligence Data Captured Yet</p>
          </div>
        )}
      </div>

      {/* Photo Modals */}
      {viewingPhoto && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6 md:p-12 animate-in fade-in duration-300">
           <button onClick={() => setViewingPhoto(null)} className="absolute top-8 right-8 text-white/50 hover:text-white transition-all bg-white/10 p-4 rounded-full">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}/></svg>
           </button>
           <div className="max-w-4xl max-h-full overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/20">
              <img src={viewingPhoto} className="max-w-full max-h-[80vh] object-contain" alt="Deep Scan Verification" />
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminVisits;
