"use client";

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import EmployeeLayout from './EmployeeLayout';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuth, setIsAuth] = React.useState(false);

  React.useEffect(() => {
    const token = localStorage.getItem('token');
    const authPaths = ['/', '/login'];
    
    if (!token && !authPaths.includes(pathname)) {
      router.push('/');
    } else {
      setIsAuth(true);
    }
  }, [pathname, router]);

  // Hide layout for login and admin pages as they have their own layouts
  if (pathname === '/login' || pathname.startsWith('/admin') || pathname === '/') {
    return <>{children}</>;
  }

  // Only render content if authenticated (except for public paths)
  if (!isAuth) return null;

  return (
    <EmployeeLayout>
      {children}
    </EmployeeLayout>
  );
};

export default Layout;

