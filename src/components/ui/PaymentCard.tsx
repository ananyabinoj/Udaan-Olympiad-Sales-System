"use client";

import React from 'react';

interface PaymentCardProps {
  id: string;
  payerName: string;
  amount: string;
  date: string;
  method: string;
  status: 'Verified' | 'Pending Approval' | 'Flagged';
}

export const PaymentCard: React.FC<PaymentCardProps> = ({ 
  id, 
  payerName, 
  amount, 
  date, 
  method, 
  status 
}) => {
  const statusStyles = {
    Verified: 'bg-green-100 text-green-700',
    'Pending Approval': 'bg-amber-100 text-amber-700',
    Flagged: 'bg-red-100 text-red-700',
  };

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-3 transition-colors active:bg-slate-50">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">{id}</span>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${statusStyles[status]}`}>
          {status}
        </span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <h3 className="font-black text-slate-900 leading-tight">{payerName}</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">{date}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-black text-slate-900 leading-none">{amount}</p>
          <p className="text-[10px] font-black text-iase-gold uppercase tracking-tighter mt-1">{method}</p>
        </div>
      </div>
    </div>
  );
};
