import type { Metadata } from 'next';
import { DoctorDirectoryClient } from '@/components/doctors/DoctorDirectoryClient';

export const metadata: Metadata = {
  title: 'Our Doctors Directory',
  description:
    'Search and filter fictional demonstration specialists by specialty, available clinic day, consultation type, and experience at LUMERA MEDICAL.',
};

export default function DoctorsPage() {
  return (
    <div>
      <section className="border-b border-[#DCE5E1] bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#164B4F] uppercase">
            Specialist Directory (Sample Data)
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#183234] sm:text-4xl">
            Our Doctors
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#647775]">
            Browse all clinicians at LUMERA MEDICAL. Filter by specialty, clinic day, or consultation format to preview live slot availability in Asia/Colombo time.
          </p>
          <p className="mt-2 text-xs text-[#647775]">
            Note: Clinician names, qualifications, and experience histories shown here are fictional demonstration records.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8F5] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DoctorDirectoryClient />
        </div>
      </section>
    </div>
  );
}
