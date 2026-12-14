"use client";

import React from 'react';
import { Sidebar } from '@/components/ui/Sidebar';
import { Navbar } from '@/components/ui/Navbar';
import { usePathname } from 'next/navigation';

import { ProtectedRoute } from '@/components/ui/ProtectedRoute';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  // Close sidebar on route change (mobile)
  React.useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('employeeDetails');
    window.location.href = '/login';
  };

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // Extract page title from pathname
  const rawTitle = pathname.split('/').pop()?.toUpperCase() || 'ADMIN';
  const displayTitle = rawTitle.replace(/-/g, ' ');

  return (
    <ProtectedRoute requireAdmin={true}>
      <div className="h-screen overflow-hidden flex bg-[#f8fafc]">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
          {/* Abstract Background Decoration */}
          <div className="absolute top-0 right-0 w-1/2 h-64 bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none -z-10" />

          {/* Mobile Top Bar */}
          <div className="lg:hidden h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-30 sticky top-0">
             <button 
               onClick={() => setIsSidebarOpen(true)}
               className="p-2 -ml-2 text-slate-500 hover:text-brand-blue"
             >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}/></svg>
             </button>
             <span className="text-[10px] font-black uppercase tracking-widest text-slate-800">Intellect Admin</span>
             <div className="h-8 w-8 rounded-lg bg-brand-gold/10 flex items-center justify-center text-brand-gold font-black text-[10px]">IA</div>
          </div>

          <Navbar 
            title={displayTitle} 
            className="hidden lg:flex md:px-8 bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-10"
          >
            <div className="hidden md:flex items-center gap-6">
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <svg className="h-4 w-4 text-slate-400 group-focus-within:text-brand-blue transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} />
                  </svg>
                </span>
                <input 
                  className="block w-72 pl-11 pr-4 py-2 border border-slate-200 rounded-2xl text-sm bg-slate-50/50 focus:outline-none focus:ring-4 focus:ring-brand-blue/5 focus:border-brand-blue/30 focus:bg-white transition-all placeholder:font-medium placeholder:text-slate-400" 
                  placeholder="Search analytics, employees..." 
                  type="text"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <button className="p-2.5 text-slate-400 hover:text-brand-blue hover:bg-brand-blue/5 rounded-2xl transition-all relative">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                  </svg>
                  <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
                </button>
                
                <div className="h-10 w-px bg-slate-200 mx-1" />
                
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 pl-2 pr-1 py-1 rounded-2xl hover:bg-red-50 hover:text-red-600 transition-colors group cursor-pointer"
                  title="Logout"
                >
                  <div className="text-right hidden xl:block">
                    <p className="text-[11px] font-black leading-none group-hover:text-red-700">Logout</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 group-hover:text-red-400">Admin</p>
                  </div>
                  <div className="h-9 w-9 rounded-xl bg-slate-100 group-hover:bg-red-100 group-hover:text-red-600 text-slate-600 flex items-center justify-center font-black transition-colors">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                  </div>
                </button>
              </div>
            </div>
          </Navbar>

          <div className="flex-1 overflow-y-auto px-6 py-6 md:px-10 md:py-8 lg:px-12">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
};

export default AdminLayout;
