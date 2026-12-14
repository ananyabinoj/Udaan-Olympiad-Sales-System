"use client";

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const Login: React.FC = () => {
  const [identifier, setIdentifier] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // In our simplistic model we query by email over the /login endpoint
      // Adjust appropriately if identifier actually means something else
      const response = await api.post('/auth/login', {
        email: identifier,
        password: password,
      });

      if (response.data.employee) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('employeeDetails', JSON.stringify(response.data.employee));

        if (response.data.employee.role === 'admin') {
          router.push('/admin/dashboard');
        } else {
          router.push('/dashboard');
        }
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen relative overflow-hidden flex items-center justify-center bg-[#f8fafc]">
      {/* Universal Background Accents */}
      <div className="absolute top-[-5%] left-[-5%] w-[40%] h-[40%] bg-brand-blue/[0.03] rounded-full filter blur-[100px] animate-pulse" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-brand-gold/[0.03] rounded-full filter blur-[100px] animate-pulse animation-delay-2000" />
      
      <main className="w-full lg:max-w-[1000px] h-full lg:h-auto relative z-10 flex flex-col lg:flex-row items-center justify-center lg:justify-between lg:gap-16">
        
        {/* Brand Side - Optimized Desktop Only */}
        <section className="hidden lg:flex flex-col flex-1 space-y-6 animate-in slide-in-from-left duration-700">
           <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white rounded-xl shadow-sm border border-slate-100 mb-2">
                 <span className="h-1.5 w-1.5 bg-brand-gold rounded-full" />
                 <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Institutional Intelligence Suite</span>
              </div>
              <h2 className="text-4xl xl:text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">
                Empowering the <br/>
                <span className="text-brand-blue">Next Generation</span> <br/>
                of Scholars.
              </h2>
           </div>

           <p className="text-slate-500 text-base font-medium leading-relaxed max-w-sm">
             Welcome to the **Intellect Assessment** secure portal. Synchronized field data for a more efficient education landscape.
           </p>

           <div className="grid grid-cols-2 gap-4 max-w-md pt-2">
              <div className="bg-white/50 backdrop-blur-md p-5 rounded-[1.5rem] border border-white shadow-sm group hover:bg-white transition-all duration-300">
                 <div className="h-8 w-8 bg-brand-blue/10 rounded-lg flex items-center justify-center text-brand-blue mb-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                 </div>
                 <h4 className="font-black text-slate-800 text-[11px] mb-0.5 uppercase tracking-tight">Enterprise Security</h4>
                 <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Military Grade Encryption</p>
              </div>

              <div className="bg-white/50 backdrop-blur-md p-5 rounded-[1.5rem] border border-white shadow-sm group hover:bg-white transition-all duration-300">
                 <div className="h-8 w-8 bg-brand-gold/10 rounded-lg flex items-center justify-center text-brand-gold mb-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                 </div>
                 <h4 className="font-black text-slate-800 text-[11px] mb-0.5 uppercase tracking-tight">Real-time Intel</h4>
                 <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Live Field Sync Enabled</p>
              </div>
           </div>
        </section>

        {/* Global Authentication Interface */}
        <div className="w-full lg:max-w-[440px] h-full lg:h-auto animate-in zoom-in duration-500">
          <div className="bg-white lg:rounded-[2.5rem] lg:shadow-[0_40px_80px_-20px_rgba(30,58,138,0.12)] lg:border lg:border-white h-full lg:h-auto flex flex-col items-center justify-center lg:block p-1.5">
            <div className="lg:bg-slate-50/50 lg:rounded-[2rem] p-8 pt-1 lg:p-5 w-full">
              {/* Header Section */}
              <section className="text-center mb-6 lg:mb-8">
                <div className="flex justify-center mb-6 lg:mb-6">
                  <div className="h-24 w-24 lg:h-28 lg:w-28 relative bg-white p-3 lg:p-3.5 rounded-[2rem] lg:rounded-[2.2rem] overflow-hidden shadow-2xl lg:shadow-xl shadow-slate-200/50 ring-1 ring-slate-100 hover:scale-105 transition-transform duration-300">
                    <Image 
                      src="/logo.jpeg" 
                      alt="Institutional Logo" 
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 112px, 112px"
                      className="object-contain"
                    />
                  </div>
                </div>
                
                <h1 className="text-2xl lg:text-3xl font-black text-slate-800 uppercase tracking-tight leading-none mb-2 lg:mb-2.5">
                  Intellect Assessment
                </h1>
                <p className="text-slate-400 text-[8px] lg:text-[10px] font-black uppercase tracking-[0.4em] mb-6 lg:mb-8">
                  System Entry Portal
                </p>

                <div className="inline-flex items-center gap-2 lg:gap-1.5 px-4 lg:px-3 py-1.5 lg:py-1 bg-white rounded-full shadow-sm border border-slate-100">
                   <span className="h-1.5 w-1.5 lg:h-1 lg:w-1 bg-brand-blue rounded-full animate-pulse" />
                   <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                     Authorized Access
                   </p>
                </div>
              </section>

              {/* Secure Input Protocol */}
              <form className="space-y-4 lg:space-y-6" onSubmit={handleLogin}>
                {error && (
                  <div className="bg-rose-50 border border-rose-100 text-rose-500 py-3 px-5 rounded-2xl text-[10px] font-black text-center animate-shake">
                    {error}
                  </div>
                )}

                <div className="space-y-1.5 lg:space-y-2">
                  <label className="block text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-5" htmlFor="identifier">Rep ID</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-slate-300 group-focus-within:text-brand-blue transition-colors">
                      <svg className="h-4.5 w-4.5 lg:h-5 lg:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} /></svg>
                    </div>
                    <input 
                      className="block w-full pl-16 pr-6 py-4 lg:py-4.5 bg-white border-2 border-slate-100 rounded-[1.8rem] text-slate-800 text-[13px] lg:text-sm font-bold placeholder:text-slate-300 focus:border-brand-blue outline-none transition-all shadow-sm" 
                      id="identifier" 
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="Email Address" 
                      required 
                      type="text"
                    />
                  </div>
                </div>
                
                <div className="space-y-1.5 lg:space-y-2">
                  <label className="block text-[9px] lg:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-5" htmlFor="password">Security Code</label>
                  <div className="relative group">
                     <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-slate-300 group-focus-within:text-brand-blue transition-colors">
                      <svg className="h-4.5 w-4.5 lg:h-5 lg:w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} /></svg>
                    </div>
                    <input 
                      className="block w-full pl-16 pr-6 py-4 lg:py-4.5 bg-white border-2 border-slate-100 rounded-[1.8rem] text-slate-800 text-[13px] lg:text-sm font-bold placeholder:text-slate-300 focus:border-brand-blue outline-none transition-all shadow-sm" 
                      id="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••" 
                      required 
                      type="password"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between px-4 pb-1 text-[9px] lg:text-[10px] font-black uppercase tracking-widest">
                   <div className="flex items-center group cursor-pointer">
                      <input className="h-4 w-4 bg-white border-slate-200 rounded text-brand-blue focus:ring-brand-blue cursor-pointer" id="rem-me" type="checkbox"/>
                      <label className="ml-2.5 text-slate-400 group-hover:text-brand-blue transition-colors cursor-pointer" htmlFor="rem-me">Trust Device</label>
                   </div>
                   <button type="button" className="text-brand-blue hover:text-brand-gold transition-colors font-black">Support?</button>
                </div>

                <button 
                  className="w-full group relative overflow-hidden py-4.5 lg:py-5 rounded-[1.8rem] bg-brand-blue text-white font-black text-[11px] lg:text-xs uppercase tracking-[0.25em] shadow-xl shadow-brand-blue/20 active:scale-[0.98] transition-all disabled:opacity-50"
                  type="submit"
                  disabled={loading}
                >
                  <span className="relative z-10">{loading ? 'Verifying Identity...' : 'Authenticate Identity'}</span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
                </button>
              </form>

              {/* Secure Environment Meta */}
              <footer className="mt-8 lg:mt-12 text-center text-[7px] lg:text-[9px] font-black text-slate-300 uppercase tracking-widest flex items-center justify-center gap-4">
                 <span>v3.0.4 Enterprise</span>
                 <span className="h-1 w-1 bg-slate-200 rounded-full" />
                 <span>Cloud Sync Active</span>
              </footer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
