import type { Metadata } from 'next';
import Link from 'next/link';
import { DoctorDashboardClient } from '@/components/portals/DoctorDashboardClient';
import { BrandMark } from '@/components/ui/BrandMark';
import { DemoNoticeBar } from '@/components/ui/DemoNoticeBar';

export const metadata: Metadata = {
  title: 'Doctor Dashboard (Demo)',
  description:
    'Demonstration clinician schedule and availability management workspace at LUMERA MEDICAL.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function DoctorDashboardPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5] text-[#183234]">
      <DemoNoticeBar />
      <header className="border-b border-[#DCE5E1] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <BrandMark subtitle="CLINICIAN WORKSPACE (DEMO)" />
          <div className="flex items-center gap-3 text-xs font-medium">
            <Link href="/" className="text-[#647775] hover:text-[#183234]">
              Public Clinic
            </Link>
            <Link href="/admin" className="text-[#164B4F] hover:underline">
              Admin Workspace
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <DoctorDashboardClient />
      </main>
    </div>
  );
}
