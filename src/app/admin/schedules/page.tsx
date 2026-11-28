import type { Metadata } from 'next';
import { AdminSchedulesClient } from '@/components/admin/AdminSchedulesClient';

export const metadata: Metadata = {
  title: 'Schedule Management',
};

export default function AdminSchedulesPage() {
  return <AdminSchedulesClient />;
}
