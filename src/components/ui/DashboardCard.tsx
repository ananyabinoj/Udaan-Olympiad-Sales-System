"use client";

import React from 'react';

interface DashboardCardProps {
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  color?: 'blue' | 'green' | 'gold' | 'purple' | 'red';
  className?: string;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({ 
  label, 
  icon, 
  onClick,
  color = 'blue',
  className = ""
}) => {
  const colorSchemes = {
    blue: {
      bg: 'bg-brand-light-blue',
      icon: 'text-brand-blue',
      hover: 'group-hover:bg-brand-blue group-hover:text-white',
    },
    green: {
      bg: 'bg-green-50',
      icon: 'text-green-600',
      hover: 'group-hover:bg-green-600 group-hover:text-white',
    },
    gold: {
      bg: 'bg-brand-gold/10',
      icon: 'text-brand-gold',
      hover: 'group-hover:bg-brand-gold group-hover:text-white',
    },
    purple: {
      bg: 'bg-purple-50',
      icon: 'text-purple-600',
      hover: 'group-hover:bg-purple-600 group-hover:text-white',
    },
    red: {
      bg: 'bg-red-50',
      icon: 'text-red-500',
      hover: 'group-hover:bg-red-500 group-hover:text-white',
    }
  };

  const scheme = colorSchemes[color];

  return (
    <button 
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center p-6 bg-white border border-slate-100 rounded-2xl shadow-sm 
        active:scale-95 transition-all group select-none hover:border-brand-blue/20
        ${className}
      `}
    >
      <div className={`
        w-12 h-12 ${scheme.bg} rounded-full flex items-center justify-center mb-3 
        ${scheme.hover} transition-colors
      `}>
        <div className={scheme.icon + " group-hover:text-inherit"}>
          {icon}
        </div>
      </div>
      <span className="text-sm font-bold text-slate-700 tracking-tight">{label}</span>
    </button>
  );
};
