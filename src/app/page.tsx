"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Login from '@/components/stitch/Login';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      const empCode = localStorage.getItem('employeeDetails');
      const token = localStorage.getItem('token');

      if (empCode && token) {
        try {
          const employee = JSON.parse(empCode);
          if (employee.role === 'admin') {
            router.replace('/admin/dashboard');
          } else {
            router.replace('/dashboard');
          }
        } catch (err) {
          // If error parsing, stay on login page
        }
      }
    };

    checkAuth();
  }, [router]);

  return <Login />;
}
