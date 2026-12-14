"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
}

interface BottomNavigationProps {
  items: NavItem[];
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ items }) => {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-6 left-6 right-6 bg-slate-900 rounded-[2.5rem] p-2 flex justify-between items-center shadow-2xl z-[100] border border-white/10">
      {items.map((item) => {
        const isActive = pathname === item.path || (item.path !== '/dashboard' && pathname.startsWith(item.path));
        return (
          <Link 
            key={item.path} 
            href={item.path}
            className={`p-3 rounded-full transition-all active:scale-90 ${
              isActive ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {item.icon}
          </Link>
        );
      })}
    </nav>
  );
};
