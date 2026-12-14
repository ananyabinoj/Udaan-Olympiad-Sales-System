import AdminLogin from '@/components/stitch/AdminLogin';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Login | Intellect Exam System',
  description: 'Head office access portal',
};

export default function AdminLoginPage() {
  return <AdminLogin />;
}
