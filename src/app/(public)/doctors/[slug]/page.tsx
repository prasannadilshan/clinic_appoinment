import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { WeeklyAvailabilityCalendar } from '@/components/doctors/WeeklyAvailabilityCalendar';
import { DOCTORS } from '@/data/doctors';
import { formatLkr } from '@/lib/booking-logic';
import { clinicRepository } from '@/lib/clinic-service';

export function generateStaticParams() {
  return DOCTORS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = clinicRepository.getDoctorBySlug(slug);
  if (!doctor) return { title: 'Doctor Profile Not Found' };

  return {
    title: `${doctor.name} — ${doctor.specialtyName}`,
    description: `${doctor.name} (${doctor.specialtyName}) fictional demonstration profile and weekly outpatient schedule at LUMERA MEDICAL.`,
  };
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = clinicRepository.getDoctorBySlug(slug);

  if (!doctor) {
    notFound();
  }

  return (
    <div>
      <section className="border-b border-[#C7E0CC] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#4C6B5B]">
            <Link href="/" className="hover:text-[#2E7D5B]">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/doctors" className="hover:text-[#2E7D5B]">Our Doctors</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-[#163626]">{doctor.name}</span>
          </nav>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-sm border border-[#C7E0CC] bg-[#E1F2E4]">
                <Image
                  src={doctor.portraitUrl}
                  alt={doctor.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C7E0CC] pb-5">
                <div>
                  <Link
                    href={`/specialties/${doctor.specialtySlug}`}
                    className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase hover:underline"
                  >
                    {doctor.specialtyName}
                  </Link>
                  <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#163626] sm:text-4xl">
                    {doctor.name}
                  </h1>
                  <p className="mt-1.5 text-sm text-[#4C6B5B]">
                    {doctor.qualifications}
                  </p>
                </div>

                <div className="rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] px-4 py-3 text-left sm:text-right">
                  <p className="text-[11px] font-medium text-[#4C6B5B] uppercase">
                    Consultation Fee
                  </p>
                  <p className="mt-0.5 font-mono text-xl font-semibold text-[#2E7D5B]">
                    {formatLkr(doctor.consultationFeeLkr)}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#163626]">
                {doctor.bio}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-4 rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold text-[#4C6B5B] uppercase">
                    Experience (Sample)
                  </dt>
                  <dd className="mt-1 font-medium text-[#163626]">
                    {doctor.experienceYears} years clinical experience
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#4C6B5B] uppercase">
                    Languages Spoken
                  </dt>
                  <dd className="mt-1 font-medium text-[#163626]">
                    {doctor.languages.join(', ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#4C6B5B] uppercase">
                    Consultation Locations
                  </dt>
                  <dd className="mt-1 font-medium text-[#163626]">
                    {doctor.locations.join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#4C6B5B] uppercase">
                    Working Days &amp; Hours
                  </dt>
                  <dd className="mt-1 font-medium text-[#163626]">
                    {doctor.schedule.workingDays.join(', ')} ({doctor.schedule.startTime}–{doctor.schedule.endTime})
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#4C6B5B] uppercase">
                    Consultation Formats
                  </dt>
                  <dd className="mt-1 font-medium text-[#163626]">
                    {doctor.consultationTypes.join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#4C6B5B] uppercase">
                    Focus Areas
                  </dt>
                  <dd className="mt-1 text-[#163626]">
                    {doctor.focusAreas.join(' · ')}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/appointments/book?specialty=${doctor.specialtySlug}&doctor=${doctor.slug}`}
                  className="inline-flex h-11 items-center justify-center rounded-sm bg-[#2E7D5B] px-6 text-sm font-medium text-white transition-colors hover:bg-[#236247]"
                >
                  Book Appointment with {doctor.name}
                </Link>
                <span className="text-xs text-[#4C6B5B]">
                  Fictional sample clinician profile — for portfolio demonstration only.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3FAF4] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WeeklyAvailabilityCalendar doctorSlug={doctor.slug} />
        </div>
      </section>
    </div>
  );
}
