import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatedBackgroundImage } from '@/components/ui/AnimatedBackgroundImage';
import { clinicRepository } from '@/lib/clinic-service';

export const metadata: Metadata = {
  title: 'Medical Specialties',
  description:
    'Explore eight multi-specialty outpatient departments at LUMERA MEDICAL including General Medicine, Cardiology, Dermatology, Pediatrics, Orthopedics, Dental Care, Women’s Health, and Physiotherapy.',
};

export default function SpecialtiesPage() {
  const specialties = clinicRepository.getSpecialties();
  const doctors = clinicRepository.getDoctors();

  return (
    <div>
      <section className="relative overflow-hidden border-b border-[#C7E0CC] bg-[#E1F2E4] py-12 sm:py-16">
        <AnimatedBackgroundImage
          animatedSrc="/images/clinic/overview-bg-animated.webp"
          staticSrc="/images/clinic/diagnostic-suite.jpg"
          overlayClassName="bg-[#E1F2E4]/90"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#2E7D5B] uppercase">
            Clinical Departments
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#163626] sm:text-4xl">
            Medical Specialties at LUMERA MEDICAL
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#4C6B5B]">
            Eight coordinated outpatient departments housed across our Ward Place, Garden Courtyard, and Mobility &amp; Restorative wings.
          </p>
        </div>
      </section>

      <section className="bg-[#F3FAF4] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {specialties.map((spec) => {
            const matchingDoctors = doctors.filter(
              (d) => d.specialtySlug === spec.slug && d.isActive
            );

            return (
              <article
                key={spec.id}
                className="grid grid-cols-1 overflow-hidden rounded-sm border border-[#C7E0CC] bg-white lg:grid-cols-12"
              >
                <div className="relative aspect-[16/10] w-full bg-[#E1F2E4] lg:col-span-4 lg:aspect-auto lg:min-h-[280px]">
                  <Image
                    src={spec.imageUrl}
                    alt={spec.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold tracking-wider text-[#2E7D5B] uppercase">
                        {spec.wingName}
                      </p>
                      <span className="font-mono text-xs text-[#4C6B5B]">
                        Typical consultation: {spec.typicalVisitDurationMinutes} mins
                      </span>
                    </div>

                    <h2 className="mt-2 text-2xl font-semibold text-[#163626]">
                      <Link href={`/specialties/${spec.slug}`} className="hover:text-[#2E7D5B]">
                        {spec.name}
                      </Link>
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4C6B5B]">
                      {spec.fullDescription}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-6 border-t border-[#C7E0CC] pt-5 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-semibold tracking-wider text-[#163626] uppercase">
                          Services Offered
                        </h3>
                        <ul className="mt-2.5 space-y-1.5 text-xs text-[#4C6B5B]">
                          {spec.servicesOffered.map((service) => (
                            <li key={service} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#2E7D5B]" aria-hidden="true" />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold tracking-wider text-[#163626] uppercase">
                          Available Demo Clinicians ({matchingDoctors.length})
                        </h3>
                        <ul className="mt-2.5 space-y-2 text-xs">
                          {matchingDoctors.map((doc) => (
                            <li key={doc.id}>
                              <Link
                                href={`/doctors/${doc.slug}`}
                                className="font-medium text-[#2E7D5B] underline-offset-4 hover:underline"
                              >
                                {doc.name}
                              </Link>
                              <span className="block text-[#4C6B5B]">
                                {doc.availabilitySummary}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-[#C7E0CC] pt-5">
                    <Link
                      href={`/appointments/book?specialty=${spec.slug}`}
                      className="inline-flex h-10 items-center justify-center rounded-sm bg-[#2E7D5B] px-5 text-xs font-medium text-white transition-colors hover:bg-[#236247]"
                    >
                      Book {spec.name} Appointment
                    </Link>
                    <Link
                      href={`/specialties/${spec.slug}`}
                      className="inline-flex h-10 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white px-5 text-xs font-medium text-[#163626] hover:border-[#2E7D5B]"
                    >
                      Department Details
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
