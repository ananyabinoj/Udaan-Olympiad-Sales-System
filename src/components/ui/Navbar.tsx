"use client";

import React from 'react';

interface NavbarProps {
  title: string;
  leftAction?: React.ReactNode;
  rightAction?: React.ReactNode;
  sticky?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  title, 
  leftAction, 
  rightAction, 
  sticky = true,
  className = "",
  children
}) => {
  return (
    <header className={`
      h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between z-40
      ${sticky ? 'sticky top-0' : ''}
      ${className}
    `}>
      <div className="flex items-center gap-3">
        {leftAction}
        <h1 className="text-lg font-black text-slate-800 tracking-tight">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        {rightAction}
        {children}
      </div>
    </header>
  );
};
