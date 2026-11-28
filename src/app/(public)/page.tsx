import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { QuickAppointmentSearch } from '@/components/booking/QuickAppointmentSearch';
import { DoctorCard } from '@/components/doctors/DoctorCard';
import { AnimatedBackgroundImage } from '@/components/ui/AnimatedBackgroundImage';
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
      {/* 1. Split-Screen Editorial Hero with Lightweight Animated Background */}
      <section className="relative overflow-hidden border-b border-[#C7E0CC] bg-[#F3FAF4]">
        <AnimatedBackgroundImage
          animatedSrc="/images/clinic/hero-bg-animated.webp"
          staticSrc="/images/clinic/hero-clinic.jpg"
          overlayClassName="bg-[#F3FAF4]/88"
        />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#2E7D5B] uppercase">
              LUMERA MEDICAL &middot; Colombo Multi-Specialty Clinic
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#163626] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Expert Care.
              <br />
              Closer to You.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4C6B5B] sm:text-lg">
              Compassionate healthcare, experienced medical professionals, and convenient appointment scheduling — all in one place.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/appointments/book"
                className="inline-flex h-11 items-center justify-center rounded-sm bg-[#2E7D5B] px-7 text-sm font-medium text-white transition-colors hover:bg-[#236247]"
              >
                Book an Appointment
              </Link>
              <Link
                href="/specialties"
                className="inline-flex h-11 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white px-7 text-sm font-medium text-[#163626] transition-colors hover:border-[#2E7D5B] hover:text-[#2E7D5B]"
              >
                Explore Our Services
              </Link>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-[#C7E0CC] pt-5">
              <div>
                <dt className="text-xs text-[#4C6B5B]">Departments</dt>
                <dd className="mt-1 text-lg font-semibold text-[#163626] sm:text-xl">8 Specialties</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4C6B5B]">Clinicians (Demo)</dt>
                <dd className="mt-1 text-lg font-semibold text-[#163626] sm:text-xl">12 Doctors</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4C6B5B]">Local Time Zone</dt>
                <dd className="mt-1 text-lg font-semibold text-[#163626] sm:text-xl">Colombo</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <AnimatedClinicImage
              priority
              className="mx-auto w-full max-w-[420px] lg:ml-auto lg:mr-0"
              caption="Ward Place Horizon Wing animated clinic walkthrough (compact 147 KB WebP)."
            />
          </div>
        </div>
      </section>

      {/* 2. Quick Appointment Search */}
      <div className="bg-[#F3FAF4] py-10 sm:py-12">
        <QuickAppointmentSearch />
      </div>

      {/* 3. Eight Medical Specialties — Editorial Grid */}
      <section
        aria-labelledby="specialties-heading"
        className="border-t border-[#C7E0CC] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C7E0CC] pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
                Medical Specialties
              </p>
              <h2
                id="specialties-heading"
                className="mt-2 text-3xl font-semibold tracking-tight text-[#163626]"
              >
                Eight Outpatient Departments Under One Roof
              </h2>
            </div>
            <Link
              href="/specialties"
              className="text-sm font-medium text-[#2E7D5B] underline-offset-4 hover:underline"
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
                  className="flex flex-col overflow-hidden rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] transition-colors hover:border-[#74C69D]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E1F2E4]">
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
                      <h3 className="text-lg font-semibold text-[#163626]">
                        <Link
                          href={`/specialties/${spec.slug}`}
                          className="hover:text-[#2E7D5B]"
                        >
                          {spec.name}
                        </Link>
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#4C6B5B]">
                        {spec.shortDescription}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-[#C7E0CC] pt-3.5">
                      <p className="text-xs text-[#4C6B5B]">
                        <span className="font-medium text-[#163626]">
                          {matchingDoctors.length} Doctor
                          {matchingDoctors.length === 1 ? '' : 's'}:
                        </span>{' '}
                        {matchingDoctors.map((d) => d.name).join(', ')}
                      </p>
                      <Link
                        href={`/specialties/${spec.slug}`}
                        className="mt-3 inline-flex text-xs font-semibold text-[#2E7D5B] underline-offset-4 hover:underline"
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
        className="border-t border-[#C7E0CC] bg-[#F3FAF4] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C7E0CC] pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
                Medical Team (Fictional Sample Profiles)
              </p>
              <h2
                id="featured-doctors-heading"
                className="mt-2 text-3xl font-semibold tracking-tight text-[#163626]"
              >
                Meet Our Featured Clinicians
              </h2>
            </div>
            <Link
              href="/doctors"
              className="text-sm font-medium text-[#2E7D5B] underline-offset-4 hover:underline"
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
        className="border-t border-[#C7E0CC] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
              Why Choose LUMERA MEDICAL
            </p>
            <h2
              id="why-choose-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[#163626]"
            >
              Thoughtful Clinical Care Built Around Patient Time
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4C6B5B]">
              {CLINIC_INFO.tagline} Every workflow — from selecting a specialist to checking in at our Ward Place suites — is designed for calm transparency and dependable follow-up.
            </p>
            <div className="relative mt-8 aspect-[16/10] w-full max-w-[440px] overflow-hidden rounded-sm border border-[#C7E0CC] bg-[#E1F2E4]">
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
            <ol className="divide-y divide-[#C7E0CC] border-t border-b border-[#C7E0CC]">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <li
                  key={item.num}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-sm font-semibold text-[#2E7D5B] sm:col-span-2">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-base font-semibold text-[#163626]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4C6B5B]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. Clinic Overview with Subtle Animated Background */}
      <section
        aria-labelledby="clinic-overview-heading"
        className="relative overflow-hidden border-t border-[#C7E0CC] bg-[#E1F2E4] py-16 sm:py-20"
      >
        <AnimatedBackgroundImage
          animatedSrc="/images/clinic/overview-bg-animated.webp"
          staticSrc="/images/clinic/clinic-corridor.jpg"
          overlayClassName="bg-[#E1F2E4]/90"
        />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[16/10] w-full max-w-[480px] overflow-hidden rounded-sm border border-[#A7D3B1] bg-white lg:ml-0">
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
            <p className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
              Clinic Overview
            </p>
            <h2
              id="clinic-overview-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[#163626]"
            >
              A Calm Outpatient Sanctuary in Colombo
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#163626]">
              LUMERA MEDICAL brings outpatient consultations, diagnostic evaluations, and restorative rehabilitation together inside three quiet clinical wings — thoughtfully arranged so families experience clarity rather than hospital congestion.
            </p>

            <div className="mt-6 space-y-3">
              {CLINIC_INFO.wings.map((wing) => (
                <div
                  key={wing.name}
                  className="rounded-sm border border-[#A7D3B1] bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#163626]">
                      {wing.name}
                    </h3>
                    <span className="text-xs font-medium text-[#2E7D5B]">
                      {wing.floor}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#4C6B5B]">{wing.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex h-11 items-center justify-center rounded-sm bg-[#2E7D5B] px-6 text-sm font-medium text-white transition-colors hover:bg-[#236247]"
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
        className="border-t border-[#C7E0CC] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C7E0CC] pb-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
                Sample Patient Feedback — Demonstration Content Only
              </p>
              <h2
                id="testimonials-heading"
                className="mt-2 text-3xl font-semibold tracking-tight text-[#163626]"
              >
                Patient Experience Previews
              </h2>
            </div>
            <span className="rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] px-3 py-1 text-xs text-[#4C6B5B]">
              Fictional sample quotes — not real patient endorsements
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.id}
                className="flex flex-col justify-between rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-6"
              >
                <blockquote className="text-sm leading-relaxed text-[#163626]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-[#C7E0CC] pt-4 text-xs">
                  <p className="font-semibold text-[#163626]">
                    {t.patientDisplayName}
                  </p>
                  <p className="mt-0.5 text-[#4C6B5B]">
                    {t.visitCategory} &middot; {t.city}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[#2E7D5B]">
                    {t.visitDateLabel}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final CTA with Subtle Animated Background */}
      <section className="relative overflow-hidden border-t border-[#C7E0CC] bg-[#E1F2E4] py-16 text-[#163626] sm:py-20">
        <AnimatedBackgroundImage
          animatedSrc="/images/clinic/hero-bg-animated.webp"
          staticSrc="/images/clinic/hero-clinic.jpg"
          overlayClassName="bg-[#E1F2E4]/90"
        />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#2E7D5B] uppercase">
              LUMERA MEDICAL &middot; {CLINIC_INFO.tagline}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#163626] sm:text-4xl">
              Your Health Deserves the Right Care.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4C6B5B]">
              Explore our fictional demonstration directory of specialists, inspect weekly clinic availability in Asia/Colombo time, or test our complete multi-step booking flow.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/doctors"
              className="inline-flex h-12 items-center justify-center rounded-sm bg-[#2E7D5B] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#236247]"
            >
              Find Your Doctor
            </Link>
            <Link
              href="/appointments/book"
              className="inline-flex h-12 items-center justify-center rounded-sm border border-[#A7D3B1] bg-white px-7 text-sm font-medium text-[#163626] transition-colors hover:border-[#2E7D5B]"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
