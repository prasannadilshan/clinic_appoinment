import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DoctorCard } from '@/components/doctors/DoctorCard';
import { SPECIALTIES } from '@/data/specialties';
import { clinicRepository } from '@/lib/clinic-service';

export function generateStaticParams() {
  return SPECIALTIES.map((spec) => ({ slug: spec.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spec = clinicRepository.getSpecialtyBySlug(slug);
  if (!spec) {
    return { title: 'Specialty Not Found' };
  }
  return {
    title: `${spec.name} Clinic`,
    description: spec.fullDescription,
  };
}

export default async function SpecialtyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const specialty = clinicRepository.getSpecialtyBySlug(slug);

  if (!specialty) {
    notFound();
  }

  const matchingDoctors = clinicRepository.getDoctorsBySpecialtySlug(specialty.slug);

  return (
    <div>
      <section className="border-b border-[#C7E0CC] bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#4C6B5B]">
              <Link href="/" className="hover:text-[#2E7D5B]">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/specialties" className="hover:text-[#2E7D5B]">Specialties</Link>
              <span className="mx-2">/</span>
              <span className="font-medium text-[#163626]">{specialty.name}</span>
            </nav>

            <p className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
              {specialty.wingName}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#163626] sm:text-4xl">
              {specialty.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4C6B5B]">
              {specialty.fullDescription}
            </p>

            <div className="mt-5 rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-4 text-sm text-[#163626]">
              <p className="text-xs font-semibold tracking-wider text-[#2E7D5B] uppercase">
                Consultation Approach
              </p>
              <p className="mt-1 text-sm text-[#4C6B5B]">{specialty.clinicalApproach}</p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/appointments/book?specialty=${specialty.slug}`}
                className="inline-flex h-11 items-center justify-center rounded-sm bg-[#2E7D5B] px-6 text-sm font-medium text-white transition-colors hover:bg-[#236247]"
              >
                Book {specialty.name} Appointment
              </Link>
              <Link
                href="/doctors"
                className="inline-flex h-11 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white px-6 text-sm font-medium text-[#163626] hover:border-[#2E7D5B]"
              >
                All Clinicians
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#C7E0CC] bg-[#E1F2E4]">
              <Image
                src={specialty.imageUrl}
                alt={specialty.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#C7E0CC] bg-[#F3FAF4] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#163626]">
            Outpatient Services &amp; Assessments
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specialty.servicesOffered.map((service) => (
              <div
                key={service}
                className="flex items-start gap-3 rounded-sm border border-[#C7E0CC] bg-white p-4 text-sm text-[#163626]"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 bg-[#2E7D5B]" aria-hidden="true" />
                <span>{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C7E0CC] pb-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
                Fictional Sample Specialists
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#163626]">
                {specialty.name} Clinicians ({matchingDoctors.length})
              </h2>
            </div>
            <Link
              href={`/appointments/book?specialty=${specialty.slug}`}
              className="text-sm font-medium text-[#2E7D5B] hover:underline"
            >
              Schedule in {specialty.name} &rarr;
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {matchingDoctors.map((doc) => (
              <DoctorCard key={doc.id} doctor={doc} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
