import type { Metadata } from 'next';
import { DoctorDirectoryClient } from '@/components/doctors/DoctorDirectoryClient';
import { AnimatedBackgroundImage } from '@/components/ui/AnimatedBackgroundImage';

export const metadata: Metadata = {
  title: 'Our Doctors Directory',
  description:
    'Search and filter fictional demonstration specialists by specialty, available clinic day, consultation type, and experience at LUMERA MEDICAL.',
};

export default function DoctorsPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-[#C7E0CC] bg-[#E1F2E4] py-12 sm:py-14">
        <AnimatedBackgroundImage
          animatedSrc="/images/clinic/hero-bg-animated.webp"
          staticSrc="/images/clinic/hero-clinic.jpg"
          overlayClassName="bg-[#E1F2E4]/90"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#2E7D5B] uppercase">
            Specialist Directory (Sample Data)
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#163626] sm:text-4xl">
            Our Doctors
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#4C6B5B]">
            Browse all clinicians at LUMERA MEDICAL. Filter by specialty, clinic day, or consultation format to preview live slot availability in Asia/Colombo time.
          </p>
          <p className="mt-2 text-xs text-[#4C6B5B]">
            Note: Clinician names, qualifications, and experience histories shown here are fictional demonstration records.
          </p>
        </div>
      </section>

      <section className="bg-[#F3FAF4] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DoctorDirectoryClient />
        </div>
      </section>
    </div>
  );
}
