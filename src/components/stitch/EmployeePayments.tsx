"use client";

import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';

const EmployeePayments: React.FC = () => {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const empCode = localStorage.getItem('employeeDetails');
        const employeeId = empCode ? JSON.parse(empCode).id : '';
        const res = await api.get('/payments', { params: { employeeId } });
        setPayments(res.data);
      } catch (err) {
        console.error('Failed to fetch payments', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  return (
    <div className="bg-[#fafafa] min-h-screen text-slate-800 font-sans flex flex-col pb-24">
      <header className="bg-brand-blue text-white px-4 py-8 rounded-b-[3rem] shadow-xl sticky top-0 z-50">
        <div className="flex items-center justify-between">
           <div>
              <h1 className="text-2xl font-black tracking-tight">Collection Log</h1>
              <p className="text-blue-100 text-[10px] font-bold uppercase tracking-widest mt-1">Audit trail of financial transactions</p>
           </div>
           <button onClick={() => router.push('/payments/collect')} className="bg-white/10 p-3 rounded-2xl text-brand-gold active:scale-95 transition-all">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>
           </button>
        </div>
      </header>

      <main className="p-5 space-y-4">
        {loading ? (
          <div className="text-center py-20 font-bold text-slate-400">Reconciling records...</div>
        ) : payments.length === 0 ? (
          <div className="text-center py-20 space-y-4">
             <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-slate-300">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>
             </div>
             <p className="font-bold text-slate-400">No collections recorded.</p>
          </div>
        ) : (
          payments.map((pay) => (
            <div key={pay._id} className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 space-y-4 group active:scale-[0.98] transition-all">
               <div className="flex justify-between items-start">
                  <div className="flex gap-4 items-center">
                    <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center font-black">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-800">{pay.schoolId?.name || 'Institution'}</h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{new Date(pay.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-slate-800">₹{(pay.amount || 0).toLocaleString()}</span>
                  </div>
               </div>
               <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                  <span className="text-[10px] font-black text-brand-blue uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-lg">{pay.paymentMode || 'UPI'}</span>
                  <span className="text-[10px] font-bold text-slate-400 tracking-tighter">VOUCHER: {pay.receiptNumber || 'REC-9920'}</span>
               </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};

export default EmployeePayments;
