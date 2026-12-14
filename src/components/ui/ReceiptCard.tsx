"use client";

import React from 'react';

interface ReceiptCardProps {
  receiptId: string;
  payerName: string;
  amount: string;
  date: string;
  method: string;
  onClose?: () => void;
}

export const ReceiptCard: React.FC<ReceiptCardProps> = ({ 
  receiptId, 
  payerName, 
  amount, 
  date, 
  method,
  onClose
}) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 max-w-sm mx-auto">
      <div className="bg-brand-blue p-6 text-center">
        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
          <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-xl font-black text-white uppercase tracking-widest">Payment Received</h2>
        <p className="text-white/60 text-xs mt-1">Digital Receipt Processed Successfully</p>
      </div>
      
      <div className="p-8 space-y-6 relative">
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-3">
            <span className="text-slate-400 font-bold uppercase tracking-tight">Receipt ID</span>
            <span className="text-slate-900 font-black tracking-tighter">{receiptId}</span>
          </div>
          <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-3">
            <span className="text-slate-400 font-bold uppercase tracking-tight">Payer</span>
            <span className="text-slate-900 font-black">{payerName}</span>
          </div>
          <div className="flex justify-between items-center text-sm border-b border-slate-50 pb-3">
            <span className="text-slate-400 font-bold uppercase tracking-tight">Date & Time</span>
            <span className="text-slate-900 font-black">{date}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400 font-bold uppercase tracking-tight">Mode</span>
            <span className="text-iase-gold font-black">{method}</span>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-6 text-center border-2 border-dashed border-slate-200">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Total Amount</p>
          <p className="text-4xl font-black text-brand-blue tracking-tighter">{amount}</p>
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-slate-900 text-white font-black py-4 rounded-xl shadow-lg active:scale-[0.98] transition-all uppercase tracking-widest text-sm"
        >
          Confirm & Done
        </button>
      </div>

      <div className="bg-slate-900 h-2 flex gap-1 justify-center items-center overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="w-4 h-4 rounded-full bg-white -mb-4 shrink-0" />
        ))}
      </div>
    </div>
  );
};
