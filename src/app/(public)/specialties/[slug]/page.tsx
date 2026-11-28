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
      <section className="border-b border-[#DCE5E1] bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#647775]">
              <Link href="/" className="hover:text-[#164B4F]">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/specialties" className="hover:text-[#164B4F]">Specialties</Link>
              <span className="mx-2">/</span>
              <span className="font-medium text-[#183234]">{specialty.name}</span>
            </nav>

            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              {specialty.wingName}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#183234] sm:text-4xl">
              {specialty.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#647775]">
              {specialty.fullDescription}
            </p>

            <div className="mt-5 rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-4 text-sm text-[#183234]">
              <p className="text-xs font-semibold tracking-wider text-[#164B4F] uppercase">
                Consultation Approach
              </p>
              <p className="mt-1 text-sm text-[#647775]">{specialty.clinicalApproach}</p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/appointments/book?specialty=${specialty.slug}`}
                className="inline-flex h-11 items-center justify-center rounded-sm bg-[#164B4F] px-6 text-sm font-medium text-white transition-colors hover:bg-[#103A3D]"
              >
                Book {specialty.name} Appointment
              </Link>
              <Link
                href="/doctors"
                className="inline-flex h-11 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-6 text-sm font-medium text-[#183234] hover:border-[#164B4F]"
              >
                All Clinicians
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#DCE5E1] bg-[#E8F1EE]">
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

      <section className="border-b border-[#DCE5E1] bg-[#F7F8F5] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-[#183234]">
            Outpatient Services &amp; Assessments
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specialty.servicesOffered.map((service) => (
              <div
                key={service}
                className="flex items-start gap-3 rounded-sm border border-[#DCE5E1] bg-white p-4 text-sm text-[#183234]"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 bg-[#164B4F]" aria-hidden="true" />
                <span>{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE5E1] pb-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
                Fictional Sample Specialists
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#183234]">
                {specialty.name} Clinicians ({matchingDoctors.length})
              </h2>
            </div>
            <Link
              href={`/appointments/book?specialty=${specialty.slug}`}
              className="text-sm font-medium text-[#164B4F] hover:underline"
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
