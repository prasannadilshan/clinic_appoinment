import React from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/ui/BrandMark';
import { CLINIC_INFO } from '@/data/clinic';
import { SPECIALTIES } from '@/data/specialties';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#DCE5E1] bg-[#183234] text-[#E8F1EE]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark inverted subtitle="YOUR HEALTH. OUR PRIORITY." />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#C2D1CD]">
              A private multi-specialty medical clinic showcase designed for Sri Lanka with international clinical standards, structured outpatient booking, and clear care continuity.
            </p>
            <div className="mt-6 border-l-2 border-[#7FA99B] pl-3.5 text-xs leading-relaxed text-[#C2D1CD]">
              <p className="font-semibold text-white">Demonstration Notice</p>
              <p className="mt-1">
                All physicians, credentials, patient records, schedules, and addresses on this site are fictional sample data for portfolio demonstration by Falconix Technologies.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#7FA99B] uppercase">
              Clinic
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/specialties" className="hover:text-white">Specialties</Link></li>
              <li><Link href="/doctors" className="hover:text-white">Our Doctors</Link></li>
              <li><Link href="/appointments/book" className="hover:text-white">Book Appointment</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#7FA99B] uppercase">
              Specialties
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {SPECIALTIES.map((spec) => (
                <li key={spec.id}>
                  <Link href={`/specialties/${spec.slug}`} className="hover:text-white">
                    {spec.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-[#7FA99B] uppercase">
              Contact & Portals
            </h2>
            <dl className="mt-4 space-y-2.5 text-sm text-[#C2D1CD]">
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
              <Link href="/login" className="font-medium text-white underline-offset-4 hover:underline">
                Patient Portal Sign-In &rarr;
              </Link>
              <Link href="/doctor/dashboard" className="text-[#C2D1CD] hover:text-white">
                Doctor Schedule Demo &rarr;
              </Link>
              <Link href="/admin" className="text-[#C2D1CD] hover:text-white">
                Admin Management Demo &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#2A494B] pt-6 text-xs text-[#9BB0AC]">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} LUMERA MEDICAL (Fictional Portfolio Brand). Built by{' '}
              <span className="font-medium text-white">Falconix Technologies</span>.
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
