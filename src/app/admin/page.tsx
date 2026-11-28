import type { Metadata } from 'next';
import { AdminOverviewClient } from '@/components/admin/AdminOverviewClient';

export const metadata: Metadata = {
  title: 'Overview',
};

export default function AdminOverviewPage() {
  return <AdminOverviewClient />;
}
