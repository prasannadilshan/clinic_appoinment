import type { Metadata } from 'next';
import Link from 'next/link';
import { QuickAppointmentSearch } from '@/components/booking/QuickAppointmentSearch';
import { CLINIC_INFO } from '@/data/clinic';

export const metadata: Metadata = {
  title: 'Appointments',
  description:
    'Schedule, review, or reschedule sample outpatient clinic appointments in Asia/Colombo time at LUMERA MEDICAL.',
};

export default function AppointmentsLandingPage() {
  return (
    <div>
      <section className="border-b border-[#C7E0CC] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#2E7D5B] uppercase">
            Outpatient Scheduling
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#163626] sm:text-4xl">
            Appointments &amp; Consultation Booking
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#4C6B5B]">
            Start a structured six-step appointment booking, inspect open times by specialty and clinician in <span className="font-medium text-[#163626]">Asia/Colombo</span> local time, or manage your demo reservations in the Patient Portal.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/appointments/book"
              className="inline-flex h-11 items-center justify-center rounded-sm bg-[#2E7D5B] px-6 text-sm font-medium text-white transition-colors hover:bg-[#236247]"
            >
              Launch 6-Step Booking Flow
            </Link>
            <Link
              href="/patient/dashboard"
              className="inline-flex h-11 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white px-6 text-sm font-medium text-[#163626] hover:border-[#2E7D5B]"
            >
              Manage My Appointments (Demo)
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-[#F3FAF4] py-10">
        <QuickAppointmentSearch />
      </div>

      <section className="border-t border-[#C7E0CC] bg-white py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-6">
            <p className="text-xs font-semibold text-[#2E7D5B] uppercase">Timezone Accuracy</p>
            <h2 className="mt-2 text-lg font-semibold text-[#163626]">Asia/Colombo Standard</h2>
            <p className="mt-2 text-sm text-[#4C6B5B]">
              All appointment times, past-slot cutoffs, and rescheduling windows evaluate against Sri Lanka local time (UTC+05:30).
            </p>
          </div>
          <div className="rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-6">
            <p className="text-xs font-semibold text-[#2E7D5B] uppercase">Consultation Formats</p>
            <h2 className="mt-2 text-lg font-semibold text-[#163626]">In-Person &amp; Telehealth</h2>
            <p className="mt-2 text-sm text-[#4C6B5B]">
              Choose Ward Place clinical rooms or video follow-ups where supported by the selected consultant.
            </p>
          </div>
          <div className="rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-6">
            <p className="text-xs font-semibold text-[#2E7D5B] uppercase">Emergency Notice</p>
            <h2 className="mt-2 text-lg font-semibold text-[#163626]">Planned Visits Only</h2>
            <p className="mt-2 text-sm text-[#4C6B5B]">
              {CLINIC_INFO.emergencyGuidance}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
