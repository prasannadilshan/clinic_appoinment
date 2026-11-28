import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactInquiryForm } from '@/components/contact/ContactInquiryForm';
import { CLINIC_INFO } from '@/data/clinic';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact details (fictional demo information), clinic hours in Colombo, general inquiry form, and emergency care guidance for LUMERA MEDICAL.',
};

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-[#DCE5E1] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#164B4F] uppercase">
            Contact &amp; Clinic Hours (Fictional Demo Details)
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#183234] sm:text-4xl">
            Get in Touch with LUMERA MEDICAL
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#647775]">
            Questions regarding specialist clinic schedules, telehealth visits, or outpatient directions in Colombo. All address and contact lines below are clearly fictional portfolio demonstration data.
          </p>
        </div>
      </section>

      {/* Emergency Guidance Banner */}
      <section aria-label="Emergency Guidance" className="border-b border-[#E4D1A7] bg-[#FBF4E4]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#785212] uppercase">
            Important Medical Emergency Notice
          </p>
          <p className="mt-1 text-sm text-[#183234]">
            {CLINIC_INFO.emergencyGuidance}
          </p>
        </div>
      </section>

      <section className="bg-[#F7F8F5] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column — Contact Details & Hours */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-[#DCE5E1] bg-white p-6">
              <h2 className="text-lg font-semibold text-[#183234]">
                Clinic Information (Fictional Demo)
              </h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-[#647775] uppercase">
                    Demo Clinic Location
                  </dt>
                  <dd className="mt-1 text-[#183234]">{CLINIC_INFO.fictionalAddress}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#647775] uppercase">
                    Appointments Desk (Demo Number)
                  </dt>
                  <dd className="mt-1 font-mono text-[#183234]">{CLINIC_INFO.fictionalPhone}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#647775] uppercase">
                    Appointments Email (Placeholder)
                  </dt>
                  <dd className="mt-1 text-[#164B4F]">{CLINIC_INFO.fictionalAppointmentsEmail}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#647775] uppercase">
                    Patient Support Email (Placeholder)
                  </dt>
                  <dd className="mt-1 text-[#164B4F]">{CLINIC_INFO.fictionalSupportEmail}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-sm border border-[#DCE5E1] bg-white p-6">
              <h2 className="text-lg font-semibold text-[#183234]">
                Outpatient Clinic Hours
              </h2>
              <dl className="mt-4 divide-y divide-[#DCE5E1] text-sm">
                {CLINIC_INFO.officeHours.map((row) => (
                  <div key={row.label} className="flex flex-wrap justify-between gap-2 py-2.5">
                    <dt className="font-medium text-[#183234]">{row.label}</dt>
                    <dd className="text-[#647775]">{row.hours}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href="/appointments/book"
                  className="inline-flex h-10 items-center justify-center rounded-sm bg-[#164B4F] px-4 text-xs font-medium text-white hover:bg-[#103A3D]"
                >
                  Book Online Anytime
                </Link>
                <Link
                  href="/doctors"
                  className="inline-flex h-10 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-4 text-xs font-medium text-[#183234] hover:border-[#164B4F]"
                >
                  Doctor Schedules
                </Link>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-sm border border-[#DCE5E1] bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#183234]">
                  Colombo 07 Schematic Map Placeholder
                </h2>
                <span className="text-[11px] font-medium text-[#647775]">Fictional Location</span>
              </div>
              <div className="mt-4 rounded-sm border border-[#DCE5E1] bg-[#E8F1EE] p-5">
                <div className="grid grid-cols-3 gap-2 text-[11px] text-[#183234]">
                  <div className="col-span-3 border-b border-[#B8CCC5] pb-2 font-medium text-[#647775]">
                    Ward Place Boulevard (Schematic Representation)
                  </div>
                  <div className="rounded-sm border border-[#164B4F] bg-white p-3 font-semibold text-[#164B4F] col-span-2">
                    LUMERA MEDICAL (Demo)
                    <span className="mt-1 block text-[10px] font-normal text-[#647775]">
                      Horizon Wing · Courtyard Suites · Rehab Wing
                    </span>
                  </div>
                  <div className="rounded-sm border border-[#C6D8D1] bg-[#F7F8F5] p-3 text-[#647775]">
                    Demo Visitor Drop-Off &amp; Accessible Entrance
                  </div>
                </div>
                <p className="mt-3 text-xs text-[#647775]">
                  Placeholder map displayed because this portfolio project represents a fictional clinic without a live street parcel.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — General Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#DCE5E1] bg-white p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
                General Inquiry (Demo Preview)
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#183234]">
                Send an Administrative Question
              </h2>
              <p className="mt-1.5 mb-6 text-sm text-[#647775]">
                Use this form to test inquiry validation and confirmation preview. Do not enter personal health information or urgent symptoms.
              </p>
              <ContactInquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
