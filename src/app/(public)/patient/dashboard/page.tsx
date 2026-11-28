import type { Metadata } from 'next';
import { getSafeOAuthSession } from '@/auth';
import { PatientDashboardClient } from '@/components/portals/PatientDashboardClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Patient Portal (Demo)',
  description:
    'Demonstration patient dashboard showing fictional outpatient appointments, reschedule controls, and sample notification previews.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function PatientDashboardPage() {
  const session = await getSafeOAuthSession();

  return (
    <div className="bg-[#F3FAF4] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PatientDashboardClient oauthUser={session?.user ?? null} />
      </div>
    </div>
  );
}
