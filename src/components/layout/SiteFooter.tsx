import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/ui/BrandMark';
import { CLINIC_INFO } from '@/data/clinic';
import { SPECIALTIES } from '@/data/specialties';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#C7E0CC] bg-[#E1F2E4] text-[#163626]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark subtitle="YOUR HEALTH. OUR PRIORITY." />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#4C6B5B]">
              A private multi-specialty medical clinic showcase designed for Sri Lanka with international clinical standards, structured outpatient booking, and clear care continuity.
            </p>
            <div className="mt-6 border-l-2 border-[#2E7D5B] pl-3.5 text-xs leading-relaxed text-[#4C6B5B]">
              <p className="font-semibold text-[#163626]">Demonstration Notice</p>
              <p className="mt-1">
                All physicians, credentials, patient records, schedules, and addresses on this site are fictional sample data for portfolio demonstration by Falconix Technologies.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
              Clinic
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#163626]">
              <li><Link href="/" className="hover:text-[#2E7D5B]">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#2E7D5B]">About Us</Link></li>
              <li><Link href="/specialties" className="hover:text-[#2E7D5B]">Specialties</Link></li>
              <li><Link href="/doctors" className="hover:text-[#2E7D5B]">Our Doctors</Link></li>
              <li><Link href="/appointments/book" className="hover:text-[#2E7D5B]">Book Appointment</Link></li>
              <li><Link href="/contact" className="hover:text-[#2E7D5B]">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
              Specialties
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-[#163626] sm:grid-cols-2 lg:grid-cols-1">
              {SPECIALTIES.map((spec) => (
                <li key={spec.id}>
                  <Link href={`/specialties/${spec.slug}`} className="hover:text-[#2E7D5B]">
                    {spec.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
              Contact &amp; Portals
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm text-[#4C6B5B]">
              <div>
                <dt className="sr-only">Address</dt>
                <dd>{CLINIC_INFO.fictionalAddress}</dd>
              </div>
              <div>
                <dt className="sr-only">Phone</dt>
                <dd>{CLINIC_INFO.fictionalPhone}</dd>
              </div>
              <div>
                <dt className="sr-only">Email</dt>
                <dd>{CLINIC_INFO.fictionalAppointmentsEmail}</dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-col gap-2 text-sm">
              <Link href="/login" className="font-medium text-[#2E7D5B] underline-offset-4 hover:underline">
                Patient Portal Sign-In &rarr;
              </Link>
              <Link href="/doctor/dashboard" className="text-[#163626] hover:text-[#2E7D5B]">
                Doctor Schedule Demo &rarr;
              </Link>
              <Link href="/admin" className="text-[#163626] hover:text-[#2E7D5B]">
                Admin Management Demo &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#C7E0CC] pt-6 text-xs text-[#4C6B5B]">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} LUMERA MEDICAL (Fictional Portfolio Brand). Built by{' '}
              <span className="font-semibold text-[#163626]">Falconix Technologies</span>.
            </p>
            <p>
              Emergency Guidance: In an urgent medical emergency, call 1990 Suwa Seriya or visit your nearest hospital emergency unit.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
