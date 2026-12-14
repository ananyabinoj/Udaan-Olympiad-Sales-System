"use client";

import React from 'react';

interface OrderCardProps {
  id: string;
  date: string;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  amount: string;
  schoolName: string;
  itemsCount: number;
}

export const OrderCard: React.FC<OrderCardProps> = ({ 
  id, 
  date, 
  status, 
  amount, 
  schoolName, 
  itemsCount 
}) => {
  const statusColors = {
    Pending: 'bg-amber-100 text-amber-700',
    Shipped: 'bg-blue-100 text-blue-700',
    Delivered: 'bg-green-100 text-green-700',
    Cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-3 active:scale-[0.99] transition-all">
      <div className="flex justify-between items-center">
        <span className="text-xs font-black text-slate-400 tracking-tighter uppercase">#{id}</span>
        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${statusColors[status]}`}>
          {status}
        </span>
      </div>
      
      <div>
        <h3 className="font-black text-slate-900 leading-tight">{schoolName}</h3>
        <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{date} • {itemsCount} items</p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-50">
        <span className="text-sm font-bold text-slate-500 underline underline-offset-4 decoration-2 decoration-brand-blue/20">Details</span>
        <span className="text-lg font-black text-brand-blue">{amount}</span>
      </div>
    </div>
  );
};
