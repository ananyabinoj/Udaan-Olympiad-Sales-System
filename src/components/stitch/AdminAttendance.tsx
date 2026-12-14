"use client";

import React from 'react';
import api from '@/lib/api';

const AdminAttendance: React.FC = () => {
  const [logs, setLogs] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [dateFilter, setDateFilter] = React.useState('');

  React.useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await api.get('/admin/attendance');
        setLogs(response.data);
      } catch (err) {
        console.error('Error fetching admin attendance', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.employeeId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.employeeId?.assignedRegion?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDate = !dateFilter || new Date(log.punchInTime).toDateString() === new Date(dateFilter).toDateString();
    return matchesSearch && matchesDate;
  });

  const downloadCSV = (period: string = 'current') => {
    let targetLogs = filteredLogs;
    const now = new Date();

    if (period === 'week') {
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(now.getDate() - 7);
      targetLogs = logs.filter(log => new Date(log.punchInTime) >= oneWeekAgo);
    } else if (period === 'current_month') {
      targetLogs = logs.filter(log => {
        const d = new Date(log.punchInTime);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      });
    } else if (period === 'last_month') {
      const lastMonth = new Date();
      lastMonth.setMonth(now.getMonth() - 1);
      targetLogs = logs.filter(log => {
        const d = new Date(log.punchInTime);
        return d.getMonth() === lastMonth.getMonth() && d.getFullYear() === lastMonth.getFullYear();
      });
    } else if (period.startsWith('month_')) {
      const monthIdx = parseInt(period.split('_')[1]);
      targetLogs = logs.filter(log => new Date(log.punchInTime).getMonth() === monthIdx);
    }

    const headers = ['Personnel', 'Sector', 'Punch In', 'Punch Out', 'Duration', 'Coordinates'];
    const rows = targetLogs.map(log => [
      log.employeeId?.name || 'N/A',
      log.employeeId?.assignedRegion || 'N/A',
      new Date(log.punchInTime).toLocaleString(),
      log.punchOutTime ? new Date(log.punchOutTime).toLocaleString() : 'Live',
      log.punchOutTime ? calculateDuration(log.punchInTime, log.punchOutTime) : 'N/A',
      `${log.location?.latitude}, ${log.location?.longitude}`
    ]);

    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    const fileName = period.includes('month') ? `${period.toUpperCase()}_Report` : `Duty_Audit_${period.toUpperCase()}`;
    a.setAttribute('download', `${fileName}_${new Date().toISOString().split('T')[0]}.csv`);
    a.click();
  };

  const calculateDuration = (inTime: string, outTime: string) => {
    if (!inTime || !outTime) return null;
    const diff = new Date(outTime).getTime() - new Date(inTime).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-slate-400">
        <div className="animate-spin h-10 w-10 border-4 border-brand-blue border-t-transparent rounded-full mb-4" />
        <p className="font-black text-xs uppercase tracking-widest text-center">Synchronizing Personnel Duty Logs...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Personnel Duty Matrix</h2>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Attendance verification & shifts audit</p>
        </div>
        
        {/* Streamlined Multi-Control Audit Bar */}
        <div className="flex flex-wrap items-center gap-3 bg-white p-2 rounded-[2rem] border border-slate-100 shadow-sm transition-all hover:border-brand-blue/20">
           {/* Date Focus */}
           <div className="flex items-center gap-2 px-4 py-1.5 border-r border-slate-100">
              <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Day:</span>
              <input 
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="text-[10px] font-black text-slate-700 outline-none bg-transparent cursor-pointer"
              />
           </div>

           {/* Search Pulse */}
           <div className="relative border-r border-slate-100 pr-3">
              <input 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="bg-transparent text-[10px] font-black uppercase tracking-widest px-3 py-1.5 outline-none w-32 focus:w-40 transition-all placeholder:text-slate-300"
              />
           </div>

           {/* Intelligence Period Selection */}
           <select 
              id="reportPeriod"
              className="bg-slate-50 text-[9px] font-black uppercase tracking-widest px-4 py-2 rounded-xl border border-slate-100 outline-none cursor-pointer text-slate-500 appearance-none hover:bg-slate-100 transition-all pr-8 relative"
              style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2394a3b8\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'3\' d=\'M19 9l-7 7-7-7\' /%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '0.75rem' }}
           >
              <option value="current">Current Pivot</option>
              <option value="current_month">Current Month</option>
              <option value="last_month">Last Month</option>
              <option disabled>──────────</option>
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => (
                 <option key={m} value={`month_${i}`}>{m} Report</option>
              ))}
           </select>

           {/* Execution Trigger */}
           <button 
             onClick={() => {
               const period = (document.getElementById('reportPeriod') as HTMLSelectElement).value;
               downloadCSV(period);
             }}
             className="bg-brand-blue text-white px-5 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-xl shadow-brand-blue/20 flex items-center gap-2 hover:bg-brand-blue/90 hover:scale-[1.02] active:scale-95 transition-all"
           >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3}/></svg>
              Generate Audit
           </button>
           
           {dateFilter && (
             <button onClick={() => setDateFilter('')} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
               <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/></svg>
             </button>
           )}
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Personnel Intelligence</th>
                <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Shift Activation</th>
                <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Shift Termination</th>
                <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Deployment Span</th>
                <th className="px-8 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Geographical Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredLogs.map((log) => (
                <tr key={log._id} className="hover:bg-slate-50/30 transition-all group">
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                       <div className="h-10 w-10 rounded-xl bg-slate-100 text-slate-400 group-hover:bg-brand-blue group-hover:text-white flex items-center justify-center font-black text-[10px] transition-all shadow-inner">
                          {log.employeeId?.name?.charAt(0)}
                       </div>
                       <div>
                          <p className="text-sm font-black text-slate-800 tracking-tight">{log.employeeId?.name || 'Deactivated Account'}</p>
                          <p className="text-[10px] font-bold text-brand-gold uppercase tracking-widest mt-0.5">{log.employeeId?.assignedRegion || 'Unassigned Sector'}</p>
                       </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex items-center gap-2 mb-1">
                       <div className="h-2 w-2 bg-emerald-500 rounded-full" />
                       <span className="text-xs font-black text-slate-700">{new Date(log.punchInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(log.punchInTime).toLocaleDateString()}</p>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    {log.punchOutTime ? (
                      <>
                        <div className="flex items-center gap-2 mb-1">
                          <div className="h-2 w-2 bg-rose-500 rounded-full" />
                          <span className="text-xs font-black text-slate-700">{new Date(log.punchOutTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(log.punchOutTime).toLocaleDateString()}</p>
                      </>
                    ) : (
                      <div className="flex items-center gap-2 text-brand-blue animate-pulse">
                         <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3}/></svg>
                         <span className="text-[10px] font-black uppercase tracking-widest">Live On Duty</span>
                      </div>
                    )}
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    {log.punchOutTime ? (
                       <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 inline-block">
                          <p className="text-[11px] font-black text-slate-700">{calculateDuration(log.punchInTime, log.punchOutTime)}</p>
                       </div>
                    ) : (
                       <span className="text-[10px] font-black text-slate-300 uppercase italic tracking-widest">Ongoing...</span>
                    )}
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap text-right">
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${log.location?.latitude},${log.location?.longitude}`}
                      target="_blank"
                      className="inline-flex items-center justify-center p-2.5 bg-slate-50 text-slate-400 hover:text-brand-blue hover:bg-brand-blue/5 border border-slate-200 rounded-xl transition-all shadow-sm active:scale-95 group/btn"
                    >
                      <svg className="w-4 h-4 group-hover/btn:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                         <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                         <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}/>
                      </svg>
                    </a>
                  </td>
                </tr>
              ))}
              {filteredLogs.length === 0 && (
                <tr>
                   <td colSpan={5} className="px-8 py-10 text-center">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No duty logs matched the query</p>
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAttendance;
