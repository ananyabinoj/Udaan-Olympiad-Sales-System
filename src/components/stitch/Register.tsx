"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('field_employee');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/auth/register', {
        name,
        email,
        password,
        role,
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
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #f0f7ff 0%, #e0e7ff 100%)' }}>
      <main className="w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-blue-100 overflow-hidden">
          <section className="pt-8 pb-4 px-8 text-center">
            <h1 className="text-xl font-bold text-slate-800 uppercase tracking-tight leading-tight mb-2">
              Create an Account
            </h1>
            <p className="text-sm text-slate-500">Join the Intellect Sales Team</p>
          </section>

          <section className="px-8 pb-8">
            <form className="space-y-4" onSubmit={handleRegister}>
              {error && (
                <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4 text-sm" role="alert">
                  <p>{error}</p>
                </div>
              )}
              
              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="name">Full Name</label>
                <input 
                  className="block w-full px-4 py-3 rounded-lg border-gray-300 shadow-sm focus:ring-2 focus:ring-iase-blue focus:border-iase-blue transition-all" 
                  id="name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Om Prakash" 
                  required 
                  type="text"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="email">Email</label>
                <input 
                  className="block w-full px-4 py-3 rounded-lg border-gray-300 shadow-sm focus:ring-2 focus:ring-iase-blue focus:border-iase-blue transition-all" 
                  id="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="om@intellect.edu" 
                  required 
                  type="email"
                />
              </div>
              
              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="password">Password</label>
                <input 
                  className="block w-full px-4 py-3 rounded-lg border-gray-300 shadow-sm focus:ring-2 focus:ring-iase-blue focus:border-iase-blue transition-all" 
                  id="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  required 
                  type="password"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700" htmlFor="role">Role</label>
                <select 
                  className="block w-full px-4 py-3 rounded-lg border-gray-300 shadow-sm focus:ring-2 focus:ring-iase-blue focus:border-iase-blue transition-all" 
                  id="role" 
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="field_employee">Field Employee</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              <button 
                className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-sm font-bold text-white transition-all transform mt-4 ${loading ? 'opacity-70 cursor-not-allowed bg-blue-400' : 'bg-iase-blue hover:bg-blue-800 active:scale-[0.98]'}`} 
                style={{ borderBottom: '3px solid #b3922d' }}
                type="submit"
                disabled={loading}
              >
                {loading ? 'REGISTERING...' : 'SIGN UP'}
              </button>
            </form>
            
            <div className="mt-4 text-center">
              <span className="text-sm text-slate-600">Already have an account? </span>
              <button 
                onClick={() => router.push('/login')} 
                className="text-sm font-bold text-iase-blue hover:text-blue-800"
              >
                Sign In Instead
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Register;
