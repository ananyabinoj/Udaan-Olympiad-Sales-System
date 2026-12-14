"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ReceiptCard } from '@/components/ui/ReceiptCard';
import api from '@/lib/api';

const PaymentCollectionForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initSchoolId = searchParams?.get('schoolId') || '';

  const [paymentMode, setPaymentMode] = useState<'Cash' | 'UPI' | 'Online'>('Cash');
  const [showReceipt, setShowReceipt] = useState(false);
  const [schools, setSchools] = useState<any[]>([]);
  const [schoolId, setSchoolId] = useState(initSchoolId);
  const [amount, setAmount] = useState('');
  const [receiptDetails, setReceiptDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const empCode = localStorage.getItem('employeeDetails');
        const employeeId = empCode ? JSON.parse(empCode).id : '';
        const res = await api.get('/schools', { params: { employeeId } });
        setSchools(res.data);
      } catch (err) {
        console.error('Failed to fetch schools', err);
      }
    };
    fetchSchools();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolId || !amount) return alert('Please specify institution and amount.');

    setLoading(true);
    try {
      const empCode = localStorage.getItem('employeeDetails');
      const employeeId = empCode ? JSON.parse(empCode).id : '';

      const res = await api.post('/payments', {
        schoolId,
        employeeId,
        amount: Number(amount),
        paymentMode
      });

      setReceiptDetails(res.data.payment);
      setShowReceipt(true);
    } catch (err) {
      console.error(err);
      alert('Transaction Failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#fafafa] min-h-screen text-slate-800 font-sans flex flex-col pb-24">
      <header className="bg-brand-blue text-white px-4 py-8 flex items-center sticky top-0 z-50 rounded-b-[3rem] shadow-xl">
        <button onClick={() => router.back()} className="mr-6 p-2 bg-white/10 rounded-xl active:scale-90 transition-all">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <div>
           <h1 className="text-xl font-black tracking-tight">Revenue Receipt</h1>
           <p className="text-blue-100 text-[9px] font-bold uppercase tracking-[0.2em] mt-1">Cash & Digital Settlement</p>
        </div>
      </header>

      <main className="p-6">
        {!showReceipt ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Payer Institution</label>
               <select 
                 value={schoolId} 
                 onChange={(e) => setSchoolId(e.target.value)}
                 className="w-full bg-white border-2 border-slate-100 rounded-2xl px-4 py-4 text-sm font-black outline-none focus:border-brand-blue appearance-none"
                 required
               >
                 <option value="">Select School...</option>
                 {schools.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
               </select>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 border-2 border-slate-100 space-y-6 shadow-sm text-center">
               <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount to Liquidate (₹)</label>
                  <input 
                    type="number" 
                    value={amount} 
                    onChange={(e) => setAmount(e.target.value)} 
                    placeholder="0.00"
                    className="w-full text-4xl font-black text-center text-slate-900 outline-none placeholder:text-slate-100 mt-2"
                    required
                  />
               </div>

               <div className="grid grid-cols-3 gap-3 pt-4">
                  {(['Cash', 'UPI', 'Online'] as const).map((mode) => (
                    <button 
                      key={mode}
                      type="button"
                      onClick={() => setPaymentMode(mode)}
                      className={`py-3 rounded-xl border-2 font-black text-[10px] uppercase tracking-widest transition-all ${paymentMode === mode ? 'bg-brand-blue border-brand-blue text-white shadow-lg shadow-brand-blue/20' : 'bg-slate-50 border-transparent text-slate-400'}`}
                    >
                      {mode}
                    </button>
                  ))}
               </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-emerald-600 text-white font-black py-5 rounded-[2rem] shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-3 active:scale-95 transition-all uppercase tracking-widest text-xs"
            >
              {loading ? 'Processing...' : 'Authorize Settlement'}
            </button>
          </form>
        ) : (
          <div className="animate-in fade-in zoom-in duration-500 flex flex-col items-center">
             <ReceiptCard 
               receiptId={receiptDetails?.receiptNumber || "REC-99201"}
               payerName={schools.find(s => s._id === receiptDetails?.schoolId)?.name || "Academic Institution"}
               amount={`₹${receiptDetails?.amount || 0}`}
               date={new Date(receiptDetails?.createdAt || Date.now()).toLocaleString()}
               method={receiptDetails?.paymentMode || paymentMode}
               onClose={() => setShowReceipt(false)}
             />
             <button onClick={() => router.push('/payments/history')} className="mt-8 text-brand-blue font-black text-xs uppercase tracking-[0.2em] border-b-2 border-brand-blue pb-1">View Full History</button>
          </div>
        )}
      </main>
    </div>
  );
};

const PaymentCollection: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading Registry...</div>}>
      <PaymentCollectionForm />
    </Suspense>
  );
};

export default PaymentCollection;
