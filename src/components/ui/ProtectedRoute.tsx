"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requireAdmin = false }) => {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      const empCode = localStorage.getItem('employeeDetails');
      const token = localStorage.getItem('token');

      if (!empCode || !token) {
        router.push('/login');
        return;
      }

      try {
        const employee = JSON.parse(empCode);
        
        if (requireAdmin && employee.role !== 'admin') {
          router.push('/dashboard');
          return;
        }

        setIsAuthorized(true);
      } catch (err) {
        localStorage.removeItem('employeeDetails');
        localStorage.removeItem('token');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router, requireAdmin]);

  if (loading || !isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return <>{children}</>;
};
