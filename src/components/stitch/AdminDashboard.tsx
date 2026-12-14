"use client";

import React from 'react';
import { StatsCard } from '@/components/ui/StatsCard';
import api from '@/lib/api';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/dashboard');
        setStats(response.data);
      } catch (err) {
        console.error('Error fetching dashboard stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          label="Total Schools" 
          value={loading ? '...' : stats?.totalSchools?.toString() || '0'} 
          color="blue"
          trend={{ value: "+12%", isPositive: true }}
          icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}></path></svg>}
        />
        <StatsCard 
          label="Total Orders" 
          value={loading ? '...' : stats?.totalOrders?.toString() || '0'} 
          color="purple"
          trend={{ value: "+8%", isPositive: true }}
          icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}></path></svg>}
        />
        <StatsCard 
          label="Total Collections" 
          value={loading ? '...' : `₹${stats?.totalPayments?.toLocaleString() || '0'}`} 
          color="gold"
          trend={{ value: "+24%", isPositive: true }}
          icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}></path></svg>}
        />
        <StatsCard 
          label="Active Employees" 
          value={loading ? '...' : stats?.employeePerformance?.length?.toString() || '0'} 
          color="green"
          icon={<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}></path></svg>}
        />
      </section>

      {/* Charts Section Placeholder */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-black text-slate-800 tracking-tight">Daily Orders</h3>
            <select className="text-sm border-slate-200 rounded-lg focus:ring-brand-blue focus:border-brand-blue bg-slate-50 px-3 py-1.5 font-bold text-slate-600 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 bg-slate-50 flex items-center justify-center rounded-2xl border-2 border-dashed border-slate-100">
            <span className="text-slate-400 text-xs font-black uppercase tracking-widest px-8 text-center">Orders Chart Visualization Placeholder</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-black text-slate-800 tracking-tight">Revenue Growth</h3>
            <div className="flex gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-blue-50 text-brand-blue">Registration</span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-50 text-brand-gold">Materials</span>
            </div>
          </div>
          <div className="h-64 bg-slate-50 flex items-center justify-center rounded-2xl border-2 border-dashed border-slate-100">
            <span className="text-slate-400 text-xs font-black uppercase tracking-widest px-8 text-center">Revenue Chart Visualization Placeholder</span>
          </div>
        </div>
      </section>

      {/* Leaderboard Table */}
      <section className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-black text-slate-800 tracking-tight">Top Performance</h3>
          <button className="text-[10px] font-black text-brand-blue uppercase tracking-widest hover:bg-brand-blue/5 px-4 py-2 rounded-xl transition-all">View All Teams</button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Employee</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Assigned</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Orders</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Collections</th>
                <th className="px-8 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Completion</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={5} className="px-8 py-10 text-center text-slate-400 font-bold">Loading performance data...</td></tr>
              ) : stats?.employeePerformance?.map((emp: any, i: number) => (
                <tr key={emp._id || i} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-8 py-5 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`flex-shrink-0 h-10 w-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center font-black text-xs border border-blue-100`}>
                        {emp.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-black text-slate-800">{emp.name}</div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{emp.assignedRegion || 'General'}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 whitespace-nowrap text-sm font-black text-slate-600 text-center">{emp.schoolCount}</td>
                  <td className="px-8 py-5 whitespace-nowrap text-sm font-black text-slate-600 text-center">{emp.orderCount}</td>
                  <td className="px-8 py-5 whitespace-nowrap text-sm font-black text-slate-800">₹{emp.paymentTotal?.toLocaleString()}</td>
                  <td className="px-8 py-5 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 min-w-[100px] h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`bg-brand-blue h-full rounded-full transition-all duration-1000`} style={{ width: `${Math.min((emp.schoolCount / 10) * 100, 100)}%` }}></div>
                      </div>
                      <span className="text-[10px] font-black text-slate-400">{Math.round(Math.min((emp.schoolCount / 10) * 100, 100))}%</span>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && stats?.employeePerformance?.length === 0 && (
                 <tr><td colSpan={5} className="px-8 py-10 text-center text-slate-400 font-bold">No employee data found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;

