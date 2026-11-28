import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { AppointmentBookingFlow } from '@/components/booking/AppointmentBookingFlow';

export const metadata: Metadata = {
  title: 'Book an Appointment',
  description:
    'Interactive multi-step outpatient appointment booking demonstration at LUMERA MEDICAL in Asia/Colombo time.',
};

export default function BookAppointmentPage() {
  return (
    <div className="bg-[#F7F8F5] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#164B4F] uppercase">
            Interactive Demo Scheduling
          </p>
          <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#183234]">
            Book an Outpatient Appointment
          </h1>
          <p className="mt-2 text-sm text-[#647775]">
            Select your specialty, clinician, preferred date, and open time slot in Sri Lanka local time (Asia/Colombo).
          </p>
        </div>

        <Suspense
          fallback={
            <div className="mx-auto max-w-5xl rounded-sm border border-[#DCE5E1] bg-white p-8 text-sm text-[#647775]">
              Loading appointment booking calendar...
            </div>
          }
        >
          <AppointmentBookingFlow />
        </Suspense>
      </div>
    </div>
  );
}
