"use client";

import React from 'react';
import api from '@/lib/api';
import { StatsCard } from '@/components/ui/StatsCard';

const AdminReports: React.FC = () => {
  const [stats, setStats] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/dashboard');
        setStats(response.data);
      } catch (err) {
        console.error('Error fetching stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const reports = [
    { title: 'Monthly Sales Summary', type: 'Financial', lastGenerated: new Date().toLocaleDateString(), format: 'PDF' },
    { title: 'Employee Performance Audit', type: 'HR / Operational', lastGenerated: new Date().toLocaleDateString(), format: 'CSV' },
    { title: 'School Network Engagement', type: 'Marketing', lastGenerated: new Date().toLocaleDateString(), format: 'PDF' },
    { title: 'Payment Collection Analysis', type: 'Financial', lastGenerated: new Date().toLocaleDateString(), format: 'Excel' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Intelligence Hub</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Data-driven performance insights</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
          label="Total Revenue" 
          value={loading ? '...' : `₹${stats?.totalRevenue?.toLocaleString() || '0'}`} 
          color="blue"
          icon={<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>}
        />
        <StatsCard 
          label="Active Schools" 
          value={loading ? '...' : stats?.totalSchools?.toString() || '0'} 
          color="gold"
          icon={<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>}
        />
        <StatsCard 
          label="Total Orders" 
          value={loading ? '...' : stats?.totalOrders?.toString() || '0'} 
          color="green"
          icon={<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>}
        />
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Standardized Report Catalog</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {reports.map((report, idx) => (
            <div key={idx} className="px-8 py-6 flex items-center justify-between hover:bg-slate-50/30 transition-all group">
              <div className="flex items-center gap-6">
                <div className="p-3 bg-slate-50 text-slate-300 rounded-2xl group-hover:bg-brand-blue/5 group-hover:text-brand-blue transition-all border border-slate-100">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-800 tracking-tight">{report.title}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{report.type}</span>
                    <span className="h-1 w-1 bg-slate-200 rounded-full"></span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Modified: {report.lastGenerated}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="bg-slate-50 px-3 py-1 rounded-lg border border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">{report.format}</div>
                <button className="text-[10px] font-black text-brand-blue uppercase tracking-[0.2em] bg-brand-blue/5 px-4 py-2 rounded-xl hover:bg-brand-blue hover:text-white transition-all">Download</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminReports;


