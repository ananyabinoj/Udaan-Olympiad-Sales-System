"use client";

import React, { useState, useEffect } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';

const EmployeeOrders: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const empCode = localStorage.getItem('employeeDetails');
        const employeeId = empCode ? JSON.parse(empCode).id : '';
        const res = await api.get('/orders', { params: { employeeId } });
        setOrders(res.data);
      } catch (err) {
        console.error('Failed to fetch orders', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const statusColors: any = {
    'Delivered': 'bg-emerald-50 text-emerald-700 border-emerald-100',
    'Shipped': 'bg-blue-50 text-brand-blue border-blue-100',
    'Pending': 'bg-amber-50 text-brand-gold border-amber-100',
    'Cancelled': 'bg-rose-50 text-rose-700 border-rose-100',
  };

  return (
    <div className="bg-[#fafafa] min-h-screen text-slate-800 font-sans flex flex-col pb-24">
      <header className="bg-brand-blue text-white px-4 py-8 rounded-b-[3rem] shadow-xl sticky top-0 z-50">
        <div className="flex items-center justify-between" style={{ marginTop: '10px' }}>
           <div>
              <h1 className="text-2xl font-black tracking-tight">Order Ledger</h1>
              <p className="text-blue-100 text-[10px] font-bold uppercase tracking-widest mt-1">Track your performance & fulfillment</p>
           </div>
           <button onClick={() => router.push('/orders/new')} className="bg-white/10 p-3 rounded-2xl text-brand-gold active:scale-95 transition-all">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} /></svg>
           </button>
        </div>
      </header>

      <main className="p-5 space-y-4">
        {loading ? (
          <div className="text-center py-20 font-bold text-slate-400">Syncing with server...</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 space-y-4">
             <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-slate-300">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} /></svg>
             </div>
             <p className="font-bold text-slate-400">No orders recorded yet.</p>
             <button onClick={() => router.push('/orders/new')} className="text-brand-blue font-black text-xs uppercase tracking-widest bg-blue-50 px-6 py-3 rounded-xl">Create First Order</button>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex items-center justify-between group active:scale-[0.98] transition-all">
               <div className="flex gap-4 items-center">
                  <div className="h-14 w-14 bg-slate-50 rounded-2xl flex items-center justify-center text-brand-blue font-black text-xs border border-slate-100">
                    {order.schoolId?.name?.charAt(0) || 'S'}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-800 leading-tight">{order.schoolId?.name || 'Academic Institution'}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-tight">{new Date(order.createdAt).toLocaleDateString()}</span>
                      <span className="h-1 w-1 bg-slate-200 rounded-full"></span>
                      <span className="text-[10px] font-black text-brand-blue uppercase tracking-tight">ORD-{order._id.slice(-4).toUpperCase()}</span>
                    </div>
                  </div>
               </div>
               <div className="text-right">
                  <p className="text-sm font-black text-slate-800">₹{(order.totalAmount || 0).toLocaleString()}</p>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest border mt-1 ${statusColors[order.status] || statusColors['Pending']}`}>
                    {order.status}
                  </span>
               </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};

export default EmployeeOrders;
