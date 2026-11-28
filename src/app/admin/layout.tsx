import type { Metadata } from 'next';
import React from 'react';
import { AdminShell } from '@/components/admin/AdminShell';

export const metadata: Metadata = {
  title: {
    default: 'Clinic Admin Console (Demo)',
    template: '%s | LUMERA Admin (Demo)',
  },
  description:
    'Demonstration clinic management dashboard for appointments, doctors, and schedules using fictional sample records.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
