"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import api from '@/lib/api';

const NewOrderForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initSchoolId = searchParams?.get('schoolId') || '';

  const [schools, setSchools] = useState<any[]>([]);
  const [productList, setProductList] = useState<any[]>([]);
  const [schoolId, setSchoolId] = useState(initSchoolId);
  const [productName, setProductName] = useState('Olympiad Package - Standard');
  const [quantity, setQuantity] = useState('1');
  const [price, setPrice] = useState('500');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const empCode = localStorage.getItem('employeeDetails');
        const employeeId = empCode ? JSON.parse(empCode).id : '';
        const res = await api.get('/schools', { params: { employeeId } });
        setSchools(res.data);
      } catch (err) {
        console.error('Failed to fetch schools', err);
      }
    };
    fetchData();

    const fetchProducts = async () => {
      try {
        const res = await api.get('/products');
        setProductList(res.data);
        const p = res.data.find((item: any) => item.name === productName);
        if (p) setPrice(p.price.toString());
      } catch (err) {
        console.error('Failed to fetch product pricing', err);
      }
    };
    fetchProducts();
  }, []);

  const handleProductChange = (name: string) => {
    setProductName(name);
    const p = productList.find(i => i.name === name);
    if (p) setPrice(p.price.toString());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolId) return alert('Please select a school.');

    setLoading(true);
    try {
      const empCode = localStorage.getItem('employeeDetails');
      const employeeId = empCode ? JSON.parse(empCode).id : '';
      
      await api.post('/orders', {
        schoolId,
        employeeId,
        items: [{ productName, quantity: Number(quantity), price: Number(price) }],
        totalAmount: Number(quantity) * Number(price),
        notes
      });

      alert('Order Placed Successfully!');
      router.push('/orders/history');
    } catch (err) {
      console.error(err);
      alert('Failed to place order.');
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
           <h1 className="text-xl font-black tracking-tight">Acquisition Form</h1>
           <p className="text-blue-100 text-[9px] font-bold uppercase tracking-[0.2em] mt-1">Enrollment & Sales</p>
        </div>
      </header>

      <main className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
             <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Client Institution</label>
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

          <div className="bg-white rounded-3xl p-6 border-2 border-slate-100 space-y-6 shadow-sm">
             <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Product Inventory</label>
                <select 
                  value={productName} 
                  onChange={(e) => handleProductChange(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-transparent rounded-xl px-4 py-3 text-sm font-black outline-none focus:bg-white focus:border-brand-blue appearance-none"
                >
                  {productList.length > 0 ? (
                    productList.map((p: any) => <option key={p._id} value={p.name}>{p.name}</option>)
                  ) : (
                    <>
                      <option>Olympiad Package - Standard</option>
                      <option>Premium Assessment Kit</option>
                      <option>Institutional License (Annual)</option>
                    </>
                  )}
                </select>
             </div>

             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Unit Depth</label>
                  <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} className="w-full bg-slate-50 border-2 border-transparent rounded-xl px-4 py-3 text-sm font-black outline-none focus:bg-white focus:border-brand-blue" />
               </div>
               <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Rate (₹)</label>
                  <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full bg-slate-50 border-2 border-transparent rounded-xl px-4 py-3 text-sm font-black outline-none focus:bg-white focus:border-brand-blue" />
               </div>
             </div>
          </div>

          <div className="bg-blue-50/50 p-6 rounded-3xl border-2 border-brand-blue/10 flex justify-between items-center">
             <span className="text-[10px] font-black text-brand-blue uppercase tracking-widest">Total Transaction</span>
             <span className="text-xl font-black text-slate-900">₹{(Number(quantity) * Number(price)).toLocaleString()}</span>
          </div>

          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Administrative Notes / Fulfillment Instructions" className="w-full bg-white border-2 border-slate-100 rounded-2xl px-4 py-4 text-sm font-black outline-none focus:border-brand-blue resize-none" rows={3} />

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-brand-blue text-white font-black py-5 rounded-[2rem] shadow-xl shadow-brand-blue/20 flex items-center justify-center gap-3 active:scale-95 transition-all uppercase tracking-widest text-xs"
          >
            {loading ? 'Fulfilling...' : 'Confirm Acquisition'}
          </button>
        </form>
      </main>
    </div>
  );
};

const NewOrder: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading Order Form...</div>}>
      <NewOrderForm />
    </Suspense>
  );
};

export default NewOrder;
