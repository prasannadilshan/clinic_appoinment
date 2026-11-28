import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { QuickAppointmentSearch } from '@/components/booking/QuickAppointmentSearch';
import { DoctorCard } from '@/components/doctors/DoctorCard';
import { AnimatedClinicImage } from '@/components/ui/AnimatedClinicImage';
import { CLINIC_INFO } from '@/data/clinic';
import { clinicRepository } from '@/lib/clinic-service';

export const metadata: Metadata = {
  title: 'LUMERA MEDICAL | Private Multi-Specialty Medical Clinic & Appointment Booking',
  description:
    'Compassionate healthcare, experienced medical professionals, and convenient online appointment scheduling across eight clinical specialties in Colombo, Sri Lanka (Portfolio Demo).',
};

const WHY_CHOOSE_ITEMS = [
  {
    num: '01',
    title: 'Convenient, Predictable Scheduling',
    body: 'Browse verified clinic working days, view real-time open time slots in Sri Lanka local time (Asia/Colombo), and confirm or reschedule appointments in moments.',
  },
  {
    num: '02',
    title: 'Experienced Multi-Specialty Teams',
    body: 'Twelve fictional demonstration clinicians collaborate across General Medicine, Cardiology, Pediatrics, Orthopedics, Women’s Health, Dermatology, Dental Care, and Physiotherapy.',
  },
  {
    num: '03',
    title: 'Patient-Focused Outpatient Continuity',
    body: 'Every consultation suite is structured around unhurried 30- to 45-minute appointments, clear consultation fee transparency in LKR, and calm acoustic privacy.',
  },
  {
    num: '04',
    title: 'Modern Diagnostic & Clinical Spaces',
    body: 'Sunlit architectural interiors, dedicated ECG and diagnostic rooms, and gentle paediatric lounges designed to lower stress from reception to consultation.',
  },
  {
    num: '05',
    title: 'Eight Coordinated Specialties Under One Roof',
    body: 'Seamless outpatient care pathways linking primary family medicine with specialist evaluations and Level 3 restorative physiotherapy.',
  },
];

export default function HomePage() {
  const specialties = clinicRepository.getSpecialties();
  const allDoctors = clinicRepository.getDoctors();
  const featuredDoctors = clinicRepository.getFeaturedDoctors();
  const testimonials = clinicRepository.getTestimonials();

  return (
    <div>
      {/* 1. Split-Screen Editorial Hero */}
      <section className="border-b border-[#DCE5E1] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#164B4F] uppercase">
              LUMERA MEDICAL &middot; Colombo Multi-Specialty Clinic
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#183234] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Expert Care.
              <br />
              Closer to You.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#647775] sm:text-lg">
              Compassionate healthcare, experienced medical professionals, and convenient appointment scheduling — all in one place.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/appointments/book"
                className="inline-flex h-11 items-center justify-center rounded-sm bg-[#164B4F] px-7 text-sm font-medium text-white transition-colors hover:bg-[#103A3D]"
              >
                Book an Appointment
              </Link>
              <Link
                href="/specialties"
                className="inline-flex h-11 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-7 text-sm font-medium text-[#183234] transition-colors hover:border-[#164B4F] hover:text-[#164B4F]"
              >
                Explore Our Services
              </Link>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-[#DCE5E1] pt-5">
              <div>
                <dt className="text-xs text-[#647775]">Departments</dt>
                <dd className="mt-1 text-lg font-semibold text-[#183234] sm:text-xl">8 Specialties</dd>
              </div>
              <div>
                <dt className="text-xs text-[#647775]">Clinicians (Demo)</dt>
                <dd className="mt-1 text-lg font-semibold text-[#183234] sm:text-xl">12 Doctors</dd>
              </div>
              <div>
                <dt className="text-xs text-[#647775]">Local Time Zone</dt>
                <dd className="mt-1 text-lg font-semibold text-[#183234] sm:text-xl">Colombo</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <AnimatedClinicImage
              priority
              className="mx-auto w-full max-w-[460px] lg:ml-auto lg:mr-0"
              caption="Ward Place Horizon Wing animated clinic walkthrough (lightweight WebP preview)."
            />
          </div>
        </div>
      </section>

      {/* 2. Quick Appointment Search */}
      <div className="bg-[#F7F8F5] py-10 sm:py-12">
        <QuickAppointmentSearch />
      </div>

      {/* 3. Eight Medical Specialties — Editorial Grid */}
      <section
        aria-labelledby="specialties-heading"
        className="border-t border-[#DCE5E1] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE5E1] pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
                Medical Specialties
              </p>
              <h2
                id="specialties-heading"
                className="mt-2 text-3xl font-semibold tracking-tight text-[#183234]"
              >
                Eight Outpatient Departments Under One Roof
              </h2>
            </div>
            <Link
              href="/specialties"
              className="text-sm font-medium text-[#164B4F] underline-offset-4 hover:underline"
            >
              View All Specialties &rarr;
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {specialties.map((spec) => {
              const matchingDoctors = allDoctors.filter(
                (d) => d.specialtySlug === spec.slug && d.isActive
              );
              return (
                <article
                  key={spec.id}
                  className="flex flex-col overflow-hidden rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] transition-colors hover:border-[#7FA99B]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8F1EE]">
                    <Image
                      src={spec.imageUrl}
                      alt={spec.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-lg font-semibold text-[#183234]">
                        <Link
                          href={`/specialties/${spec.slug}`}
                          className="hover:text-[#164B4F]"
                        >
                          {spec.name}
                        </Link>
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#647775]">
                        {spec.shortDescription}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-[#DCE5E1] pt-3.5">
                      <p className="text-xs text-[#647775]">
                        <span className="font-medium text-[#183234]">
                          {matchingDoctors.length} Doctor
                          {matchingDoctors.length === 1 ? '' : 's'}:
                        </span>{' '}
                        {matchingDoctors.map((d) => d.name).join(', ')}
                      </p>
                      <Link
                        href={`/specialties/${spec.slug}`}
                        className="mt-3 inline-flex text-xs font-semibold text-[#164B4F] underline-offset-4 hover:underline"
                      >
                        Explore {spec.name} &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Doctors */}
      <section
        aria-labelledby="featured-doctors-heading"
        className="border-t border-[#DCE5E1] bg-[#F7F8F5] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE5E1] pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
                Medical Team (Fictional Sample Profiles)
              </p>
              <h2
                id="featured-doctors-heading"
                className="mt-2 text-3xl font-semibold tracking-tight text-[#183234]"
              >
                Meet Our Featured Clinicians
              </h2>
            </div>
            <Link
              href="/doctors"
              className="text-sm font-medium text-[#164B4F] underline-offset-4 hover:underline"
            >
              Browse All 12 Doctors &rarr;
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDoctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us — Editorial Numbered Composition */}
      <section
        aria-labelledby="why-choose-heading"
        className="border-t border-[#DCE5E1] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              Why Choose LUMERA MEDICAL
            </p>
            <h2
              id="why-choose-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[#183234]"
            >
              Thoughtful Clinical Care Built Around Patient Time
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#647775]">
              {CLINIC_INFO.tagline} Every workflow — from selecting a specialist to checking in at our Ward Place suites — is designed for calm transparency and dependable follow-up.
            </p>
            <div className="relative mt-8 aspect-[16/10] w-full max-w-[440px] overflow-hidden rounded-sm border border-[#DCE5E1] bg-[#E8F1EE]">
              <Image
                src="/images/clinic/diagnostic-suite.jpg"
                alt="Modern clinical examination and diagnostic suite at LUMERA MEDICAL"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#DCE5E1] border-t border-b border-[#DCE5E1]">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <li
                  key={item.num}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-sm font-semibold text-[#164B4F] sm:col-span-2">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-base font-semibold text-[#183234]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#647775]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. Clinic Overview */}
      <section
        aria-labelledby="clinic-overview-heading"
        className="border-t border-[#DCE5E1] bg-[#E8F1EE] py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-sm border border-[#B8CCC5] bg-white lg:ml-0">
              <Image
                src="/images/clinic/clinic-corridor.jpg"
                alt="Quiet courtyard lounge and clinical corridor at LUMERA MEDICAL"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              Clinic Overview
            </p>
            <h2
              id="clinic-overview-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[#183234]"
            >
              A Calm Outpatient Sanctuary in Colombo
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#183234]">
              LUMERA MEDICAL brings outpatient consultations, diagnostic evaluations, and restorative rehabilitation together inside three quiet clinical wings — thoughtfully arranged so families experience clarity rather than hospital congestion.
            </p>

            <div className="mt-6 space-y-3">
              {CLINIC_INFO.wings.map((wing) => (
                <div
                  key={wing.name}
                  className="rounded-sm border border-[#C6D8D1] bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#183234]">
                      {wing.name}
                    </h3>
                    <span className="text-xs font-medium text-[#164B4F]">
                      {wing.floor}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#647775]">{wing.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex h-11 items-center justify-center rounded-sm bg-[#164B4F] px-6 text-sm font-medium text-white transition-colors hover:bg-[#103A3D]"
              >
                About LUMERA MEDICAL
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Fictional Demonstration Patient Testimonials */}
      <section
        aria-labelledby="testimonials-heading"
        className="border-t border-[#DCE5E1] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE5E1] pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
                Sample Patient Feedback — Demonstration Content Only
              </p>
              <h2
                id="testimonials-heading"
                className="mt-2 text-3xl font-semibold tracking-tight text-[#183234]"
              >
                Patient Experience Previews
              </h2>
            </div>
            <span className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 py-1 text-xs text-[#647775]">
              Fictional sample quotes — not real patient endorsements
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.id}
                className="flex flex-col justify-between rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-6"
              >
                <blockquote className="text-sm leading-relaxed text-[#183234]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-[#DCE5E1] pt-4 text-xs">
                  <p className="font-semibold text-[#183234]">
                    {t.patientDisplayName}
                  </p>
                  <p className="mt-0.5 text-[#647775]">
                    {t.visitCategory} &middot; {t.city}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#164B4F]">
                    {t.visitDateLabel}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="border-t border-[#DCE5E1] bg-[#164B4F] py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#7FA99B] uppercase">
              LUMERA MEDICAL &middot; {CLINIC_INFO.tagline}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Your Health Deserves the Right Care.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#DCE5E1]">
              Explore our fictional demonstration directory of specialists, inspect weekly clinic availability in Asia/Colombo time, or test our complete multi-step booking flow.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/doctors"
              className="inline-flex h-12 items-center justify-center rounded-sm bg-white px-7 text-sm font-semibold text-[#164B4F] transition-colors hover:bg-[#E8F1EE]"
            >
              Find Your Doctor
            </Link>
            <Link
              href="/appointments/book"
              className="inline-flex h-12 items-center justify-center rounded-sm border border-[#7FA99B] bg-[#103A3D] px-7 text-sm font-medium text-white transition-colors hover:bg-[#0D3033]"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
