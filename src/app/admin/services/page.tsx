import type { Metadata } from 'next';
import Link from 'next/link';
import { CLINIC_SERVICES, SPECIALTIES } from '@/data/specialties';
import { formatLkr } from '@/lib/booking-logic';

export const metadata: Metadata = {
  title: 'Clinic Services',
};

export default function AdminServicesPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
          Department Catalogue (Sample Data)
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-[#183234]">
          Outpatient Clinical Services ({CLINIC_SERVICES.length})
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {CLINIC_SERVICES.map((srv) => {
          const spec = SPECIALTIES.find((s) => s.slug === srv.specialtySlug);
          return (
            <article
              key={srv.id}
              className="rounded-sm border border-[#DCE5E1] bg-white p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold text-[#164B4F] uppercase">
                    {spec?.wingName}
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-[#183234]">
                    {srv.name}
                  </h2>
                </div>
                <span className="font-mono text-sm font-semibold text-[#164B4F]">
                  From {formatLkr(srv.baseFeeLkr)}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#647775]">
                {srv.description}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-[#DCE5E1] pt-3 text-xs text-[#647775]">
                <span>Duration: {srv.durationMinutes} mins &middot; {srv.mode}</span>
                <Link
                  href={`/specialties/${srv.specialtySlug}`}
                  className="font-medium text-[#164B4F] hover:underline"
                >
                  Public Page &rarr;
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
