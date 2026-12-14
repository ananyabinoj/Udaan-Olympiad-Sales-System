"use client";

import React from 'react';
import api from '@/lib/api';

const AdminPayments: React.FC = () => {
  const [payments, setPayments] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  const fetchPayments = async () => {
    try {
      const res = await api.get('/payments');
      setPayments(res.data);
    } catch (err) {
      console.error('Error fetching payments:', err);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchPayments();
  }, []);

  const statusStyles: { [key: string]: string } = {
    'Verified': 'bg-emerald-50 text-emerald-700 border-emerald-100',
    'Reviewing': 'bg-amber-50 text-brand-gold border-amber-100',
    'Flagged': 'bg-rose-50 text-rose-700 border-rose-100',
    'Success': 'bg-emerald-50 text-emerald-700 border-emerald-100',
  };

  const totalAmount = payments.reduce((acc, p) => acc + (p.amount || 0), 0);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Financial Ledger</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Transaction reconciliation & audit log</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-center">
             <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Total Collected</span>
             <span className="text-lg font-black text-emerald-600 tracking-tight leading-none">₹{(totalAmount/1000).toFixed(2)}K</span>
           </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Transaction</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Payer Entity</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Voucher Value</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Collected By</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={5} className="px-8 py-10 text-center font-bold text-slate-400">Loading payments...</td></tr>
              ) : payments.length === 0 ? (
                <tr><td colSpan={5} className="px-8 py-10 text-center font-bold text-slate-400">No transactions recorded yet.</td></tr>
              ) : payments.map((pay) => (
                <tr key={pay._id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="text-sm font-black text-slate-800 tracking-tight">PAY-{pay._id.slice(-4).toUpperCase()}</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase mt-0.5 tracking-wide">{new Date(pay.createdAt).toLocaleDateString()}</div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="text-sm font-bold text-slate-800">{pay.schoolId?.name || 'Academic Institution'}</div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="text-sm font-black text-slate-800">₹{(pay.amount || 0).toLocaleString()}</div>
                    <div className="text-[10px] font-black text-brand-gold uppercase tracking-widest mt-0.5">{pay.paymentMode || 'UPI'}</div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${statusStyles[pay.status] || statusStyles['Success']}`}>
                      {pay.status || 'Success'}
                    </span>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="text-sm font-bold text-slate-600 font-black">{pay.employeeId?.name || 'Sales Officer'}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPayments;


