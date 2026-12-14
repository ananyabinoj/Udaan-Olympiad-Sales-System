"use client";

import React from 'react';

interface SchoolCardProps {
  name: string;
  id: string;
  address: string;
  contactPerson?: string;
  status: 'Visited' | 'Pending' | 'Active' | 'Onboarding' | 'Inactive';
  visitCount?: number;
  onViewDetails?: () => void;
  onStartVisit?: () => void;
  onCancelVisit?: () => void;
}

export const SchoolCard: React.FC<SchoolCardProps> = ({ 
  name, 
  id, 
  address, 
  contactPerson, 
  status,
  visitCount = 0,
  onViewDetails,
  onStartVisit,
  onCancelVisit
}) => {
  const statusColors = {
    Visited: 'bg-green-100 text-green-700',
    Pending: 'bg-amber-100 text-amber-700',
    Active: 'bg-blue-100 text-blue-700',
    Onboarding: 'bg-indigo-100 text-indigo-700',
    Inactive: 'bg-slate-100 text-slate-700',
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-4 transition-all hover:shadow-md active:border-brand-blue/30">
      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0 pr-4">
          <h3 className="text-lg font-black text-slate-900 leading-tight truncate">{name}</h3>
          <p className="text-[10px] font-black tracking-widest text-brand-blue uppercase mt-0.5">{id}</p>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${statusColors[status] || statusColors.Active}`}>
          {status === 'Active' ? 'In Progress' : status}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex gap-2 text-slate-500">
          <svg className="h-4 w-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <p className="text-sm font-medium leading-relaxed">{address}</p>
        </div>
        {contactPerson && (
          <div className="flex gap-2 text-slate-500">
            <svg className="h-4 w-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <p className="text-sm font-medium leading-relaxed">{contactPerson}</p>
          </div>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <button 
          onClick={onViewDetails}
          className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm active:bg-slate-50 transition-colors shadow-sm"
        >
          View Details
        </button>
        {status === 'Active' ? (
          <div className="flex-1 flex gap-2">
            <button 
              onClick={onCancelVisit}
              className="flex-1 py-2.5 px-4 rounded-xl border border-red-200 text-red-600 font-bold text-[10px] uppercase tracking-wider active:bg-red-50 transition-all shadow-sm"
            >
              Cancel
            </button>
            <button 
              onClick={onStartVisit}
              className="flex-1 py-2.5 px-4 rounded-xl bg-amber-600 text-white font-bold text-[10px] uppercase tracking-wider active:brightness-90 transition-all shadow-md shadow-amber-600/10"
            >
              Continue
            </button>
          </div>
        ) : (
          <button 
            onClick={onStartVisit}
            className="flex-1 py-2.5 px-4 rounded-xl bg-brand-blue text-white font-bold text-sm active:brightness-90 transition-all shadow-md shadow-brand-blue/10"
          >
            {visitCount > 0 ? `Start Visit #${visitCount + 1}` : 'Start First Visit'}
          </button>
        )}
      </div>
    </div>
  );
};
