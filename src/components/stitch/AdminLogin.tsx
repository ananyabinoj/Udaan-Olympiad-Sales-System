"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const AdminLogin: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await api.post('/auth/admin-login', { email, password });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('employeeDetails', JSON.stringify(res.data.employee));
            router.push('/admin/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Admin login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Admin Portal</h1>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Intellect Assessment System</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold border border-red-100 uppercase tracking-wider text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Head Office Email</label>
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all font-bold"
                            placeholder="admin@intellect.com"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Security Key</label>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all font-bold"
                            placeholder="••••••••"
                        />
                    </div>

                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-brand-blue text-white font-black py-4 rounded-2xl shadow-xl shadow-brand-blue/20 active:scale-95 transition-all uppercase tracking-widest text-sm disabled:opacity-50"
                    >
                        {loading ? 'Authenticating...' : 'Enter Dashboard'}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Unauthorized Access is Prohibited</p>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
