import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DoctorCard } from '@/components/doctors/DoctorCard';
import { CLINIC_INFO } from '@/data/clinic';
import { clinicRepository } from '@/lib/clinic-service';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about LUMERA MEDICAL — our fictional multi-specialty private clinic philosophy, calm clinical architecture, sample leadership team, and safety commitments.',
};

const LEADERSHIP_PROFILES = [
  {
    name: 'Dr. Kavinda Senanayake (Sample Profile)',
    role: 'Fictional Medical Director & Lead General Physician',
    focus: 'Outpatient clinical governance, care coordination protocols, and preventive adult care standards.',
  },
  {
    name: 'Dr. Anushka Wickramasinghe (Sample Profile)',
    role: 'Fictional Head of Specialty Care',
    focus: 'Patient-centred outpatient privacy, multi-disciplinary continuity, and appointment quality reviews.',
  },
  {
    name: 'Devika Wijeratne (Sample Profile)',
    role: 'Fictional Director of Clinic Operations',
    focus: 'Reception hospitality, queue-free scheduling accuracy, and Asia/Colombo appointment flow operations.',
  },
];

export default function AboutPage() {
  const featuredDoctors = clinicRepository.getFeaturedDoctors();

  return (
    <div>
      {/* Header Banner */}
      <section className="border-b border-[#DCE5E1] bg-white py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#164B4F] uppercase">
              About LUMERA MEDICAL
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#183234] sm:text-4xl">
              Built Around Calm, Dignified Outpatient Healthcare
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#647775]">
              LUMERA MEDICAL is a fictional private multi-specialty clinic concept designed for Sri Lanka, demonstrating how thoughtful architecture, unhurried clinical teams, and modern appointment software elevate patient trust.
            </p>
            <p className="mt-3 text-xs text-[#647775]">
              Portfolio note: All leadership titles, clinic buildings, and sample policies shown on this page are fictional demonstration content created by Falconix Technologies.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#DCE5E1] bg-[#E8F1EE]">
              <Image
                src="/images/clinic/consultation-room.jpg"
                alt="Physician listening attentively to a patient inside a private LUMERA MEDICAL suite"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Philosophy */}
      <section className="border-b border-[#DCE5E1] bg-[#F7F8F5] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="rounded-sm border border-[#DCE5E1] bg-white p-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              Our Mission
            </p>
            <h2 className="mt-2 text-xl font-semibold text-[#183234]">
              Accessible, Respectful Specialist Care
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#647775]">
              To deliver structured outpatient consultations across core specialties where patients know exactly when they will be seen, who is caring for them, and what next steps look like.
            </p>
          </div>

          <div className="rounded-sm border border-[#DCE5E1] bg-white p-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              Our Vision
            </p>
            <h2 className="mt-2 text-xl font-semibold text-[#183234]">
              Calm Clinical Standards in Colombo
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#647775]">
              To set a calm, technology-enabled standard for private outpatient care where architectural tranquillity and clear digital scheduling remove friction for patients and families.
            </p>
          </div>

          <div className="rounded-sm border border-[#DCE5E1] bg-white p-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              Patient-First Philosophy
            </p>
            <h2 className="mt-2 text-xl font-semibold text-[#183234]">
              Listening Before Prescribing
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#647775]">
              Appointments prioritize 30- to 45-minute dedicated blocks, transparent LKR consultation fees, and clear communication without overcrowded waiting halls.
            </p>
          </div>
        </div>
      </section>

      {/* Clinical Facilities & Quality Commitments */}
      <section className="border-b border-[#DCE5E1] bg-white py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              Clinical Facilities
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#183234] sm:text-3xl">
              Three Purpose-Designed Outpatient Wings
            </h2>
            <div className="mt-6 space-y-4">
              {CLINIC_INFO.wings.map((wing) => (
                <div
                  key={wing.name}
                  className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-[#183234]">{wing.name}</h3>
                    <span className="text-xs font-medium text-[#164B4F]">{wing.floor}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#647775]">{wing.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              Quality &amp; Safety Commitments (Sample Framework)
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#183234] sm:text-3xl">
              Structured Care Protocols
            </h2>
            <ul className="mt-6 divide-y divide-[#DCE5E1] border-t border-b border-[#DCE5E1]">
              <li className="py-4">
                <h3 className="text-sm font-semibold text-[#183234]">
                  Verified Check-In &amp; Transparent Scheduling
                </h3>
                <p className="mt-1 text-sm text-[#647775]">
                  Fixed appointment intervals minimize waiting room overlap and respect patient schedules.
                </p>
              </li>
              <li className="py-4">
                <h3 className="text-sm font-semibold text-[#183234]">
                  Infection Control &amp; Hygienic Suite Turnaround
                </h3>
                <p className="mt-1 text-sm text-[#647775]">
                  Clinical examination and dental rooms undergo scheduled sanitization protocols between outpatient sessions.
                </p>
              </li>
              <li className="py-4">
                <h3 className="text-sm font-semibold text-[#183234]">
                  Emergency Triage Boundaries
                </h3>
                <p className="mt-1 text-sm text-[#647775]">
                  Online booking clearly directs patients with acute emergencies to 1990 Suwa Seriya or nearest hospital emergency care.
                </p>
              </li>
            </ul>
            <p className="mt-4 text-xs text-[#647775]">
              Note: LUMERA MEDICAL does not claim real hospital accreditations, external regulatory licences, or official clinical certifications in this portfolio demo.
            </p>
          </div>
        </div>
      </section>

      {/* Fictional Leadership */}
      <section className="border-b border-[#DCE5E1] bg-[#E8F1EE] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
            Leadership Overview (Fictional Sample Team)
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#183234] sm:text-3xl">
            Clinical &amp; Operational Stewardship
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {LEADERSHIP_PROFILES.map((leader) => (
              <div
                key={leader.name}
                className="rounded-sm border border-[#C6D8D1] bg-white p-6"
              >
                <p className="text-xs font-semibold text-[#164B4F]">{leader.role}</p>
                <h3 className="mt-1.5 text-base font-semibold text-[#183234]">
                  {leader.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#647775]">
                  {leader.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Team Preview */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE5E1] pb-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
                Medical Team Preview
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#183234] sm:text-3xl">
                Featured Consultants
              </h2>
            </div>
            <Link
              href="/doctors"
              className="text-sm font-medium text-[#164B4F] hover:underline"
            >
              View Full Directory &rarr;
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDoctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} compact />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
