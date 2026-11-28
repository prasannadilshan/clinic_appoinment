import type { Metadata } from 'next';
import { AdminDoctorsClient } from '@/components/admin/AdminDoctorsClient';

export const metadata: Metadata = {
  title: 'Doctors Management',
};

export default function AdminDoctorsPage() {
  return <AdminDoctorsClient />;
}
