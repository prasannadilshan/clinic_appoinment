import type { Metadata } from 'next';
import { AdminAppointmentsClient } from '@/components/admin/AdminAppointmentsClient';

export const metadata: Metadata = {
  title: 'Appointments Management',
};

export default function AdminAppointmentsPage() {
  return <AdminAppointmentsClient />;
}
