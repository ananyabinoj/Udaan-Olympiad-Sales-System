"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

interface SidebarItem {
  name: string;
  path: string;
  icon: string | React.ReactNode;
}

interface SidebarProps {
  items?: SidebarItem[];
  user?: {
    name: string;
    role: string;
    initials: string;
  };
  onLogout?: () => void;
}

const DEFAULT_ADMIN_NAV = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { name: 'Employees', path: '/admin/employees', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
  { name: 'Attendance', path: '/admin/attendance', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
  { name: 'Schools', path: '/admin/schools', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
  { name: 'Visits', path: '/admin/visits', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
  { name: 'Orders', path: '/admin/orders', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
  { name: 'Payments', path: '/admin/payments', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
  { name: 'Reports', path: '/admin/reports', icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
];

export const Sidebar: React.FC<SidebarProps & { isOpen?: boolean; onClose?: () => void }> = ({ 
  items = DEFAULT_ADMIN_NAV, 
  onLogout,
  isOpen,
  onClose
}) => {
  const pathname = usePathname();
  const [user, setUser] = React.useState({ name: 'Admin User', role: 'System Administrator', initials: 'AU' });

  React.useEffect(() => {
    const details = localStorage.getItem('employeeDetails');
    if (details) {
      const data = JSON.parse(details);
      setUser({
        name: data.name || 'Admin User',
        role: data.role === 'admin' ? 'System Administrator' : 'Sales Officer',
        initials: (data.name || 'A').charAt(0).toUpperCase() + ((data.name || '').split(' ')[1]?.charAt(0).toUpperCase() || '')
      });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('employeeDetails');
    window.location.href = '/login';
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-[2px] z-50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 w-72 bg-white border-r border-slate-200/60 flex-shrink-0 flex flex-col z-[60] shadow-[4px_0_24px_rgba(0,0,0,0.02)] transition-transform duration-300 ease-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
      <div className="p-8 pb-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 relative bg-white rounded-xl flex items-center justify-center shadow-lg shadow-slate-100 overflow-hidden">
             <Image 
                src="/logo.jpeg" 
                alt="Logo" 
                fill 
                className="object-cover" 
             />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-slate-800 text-[10px] leading-none tracking-tighter uppercase whitespace-normal break-words w-40">
              Intellect Assessment
            </span>
            <span className="text-[9px] text-brand-gold font-black uppercase tracking-[0.1em] leading-none mt-1">
              Edu-Solutions
            </span>
          </div>
        </div>
        
        {/* Mobile Close Button */}
        <button 
          onClick={onClose}
          className="lg:hidden p-2 -mr-2 text-slate-300 hover:text-rose-500 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}/></svg>
        </button>
      </div>


      <nav className="flex-1 px-4 py-4 space-y-1.5">
        <div className="px-4 mb-4">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Perspective</p>
        </div>
        {items.map((item) => {
          const isActive = pathname === item.path || (item.path !== '/admin/dashboard' && pathname.startsWith(item.path));
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center px-4 py-3.5 text-sm font-black rounded-2xl transition-all group relative overflow-hidden ${
                isActive
                  ? 'text-white bg-brand-blue shadow-xl shadow-brand-blue/25'
                  : 'text-slate-500 hover:text-brand-blue hover:bg-brand-blue/5'
              }`}
            >
              <div className={`mr-4 h-5 w-5 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand-blue'}`}>
                {typeof item.icon === 'string' ? (
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                  </svg>
                ) : (
                  item.icon
                )}
              </div>
              <span className="tracking-tight">{item.name}</span>
              {isActive && (
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/20" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 mt-auto">
        <div className="bg-slate-50 rounded-[2rem] p-4 border border-slate-100/50">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-brand-gold text-white flex items-center justify-center font-black text-sm shadow-lg shadow-brand-gold/20">
              {user.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-black text-slate-900 truncate tracking-tight">{user.name}</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase truncate tracking-widest mt-0.5">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout} 
            className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 bg-white border border-slate-200 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-rose-500 hover:border-rose-100 hover:bg-rose-50 transition-all"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
            </svg>
            Terminal Session
          </button>
        </div>
      </div>
    </aside>
  </>
  );
};

export default Sidebar;
