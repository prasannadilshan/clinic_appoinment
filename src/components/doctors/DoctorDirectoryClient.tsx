'use client';

import React, { useMemo, useState } from 'react';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import { SPECIALTIES } from '@/data/specialties';
import { DoctorCard } from './DoctorCard';
import { SearchIcon } from '@/components/ui/Icons';
import type { ConsultationType, DayOfWeek } from '@/types/clinic';

const DAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

type SortOption = 'name' | 'experience' | 'fee-asc';

export function DoctorDirectoryClient({
  initialSpecialty = 'all',
}: {
  initialSpecialty?: string;
}) {
  const { doctors } = useDemoClinic();

  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState(initialSpecialty);
  const [availableDay, setAvailableDay] = useState<'all' | DayOfWeek>('all');
  const [consultationType, setConsultationType] = useState<'all' | ConsultationType>('all');
  const [sortBy, setSortBy] = useState<SortOption>('name');

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = doctors.filter((doc) => {
      if (!doc.isActive) return false;
      if (q) {
        const hay = `${doc.name} ${doc.specialtyName} ${doc.bio} ${doc.qualifications}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (specialty !== 'all' && doc.specialtySlug !== specialty) return false;
      if (availableDay !== 'all' && !doc.schedule.workingDays.includes(availableDay)) {
        return false;
      }
      if (
        consultationType !== 'all' &&
        !doc.consultationTypes.includes(consultationType)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'experience') return b.experienceYears - a.experienceYears;
      if (sortBy === 'fee-asc') return a.consultationFeeLkr - b.consultationFeeLkr;
      return a.name.localeCompare(b.name);
    });
  }, [availableDay, consultationType, doctors, query, sortBy, specialty]);

  const hasActiveFilters =
    query.trim() !== '' ||
    specialty !== 'all' ||
    availableDay !== 'all' ||
    consultationType !== 'all' ||
    sortBy !== 'name';

  const resetFilters = () => {
    setQuery('');
    setSpecialty('all');
    setAvailableDay('all');
    setConsultationType('all');
    setSortBy('name');
  };

  return (
    <div>
      <section
        aria-label="Filter Doctors"
        className="rounded-sm border border-[#DCE5E1] bg-white p-5 sm:p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <label
              htmlFor="dir-search"
              className="mb-1.5 block text-xs font-medium text-[#183234]"
            >
              Search by Doctor Name or Focus
            </label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647775]" />
              <input
                id="dir-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Dr. Kavinda or Cardiology"
                className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] pl-9 pr-3 text-sm text-[#183234] placeholder:text-[#647775] focus:border-[#164B4F] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="dir-specialty"
              className="mb-1.5 block text-xs font-medium text-[#183234]"
            >
              Specialty
            </label>
            <select
              id="dir-specialty"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
            >
              <option value="all">All Specialties</option>
              {SPECIALTIES.map((spec) => (
                <option key={spec.id} value={spec.slug}>
                  {spec.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="dir-day"
              className="mb-1.5 block text-xs font-medium text-[#183234]"
            >
              Available Day
            </label>
            <select
              id="dir-day"
              value={availableDay}
              onChange={(e) => setAvailableDay(e.target.value as 'all' | DayOfWeek)}
              className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
            >
              <option value="all">Any Day</option>
              {DAYS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="dir-type"
              className="mb-1.5 block text-xs font-medium text-[#183234]"
            >
              Consultation Type
            </label>
            <select
              id="dir-type"
              value={consultationType}
              onChange={(e) =>
                setConsultationType(e.target.value as 'all' | ConsultationType)
              }
              className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
            >
              <option value="all">All Formats</option>
              <option value="In-Person">In-Person</option>
              <option value="Video Consultation">Video Consultation</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="dir-sort"
              className="mb-1.5 block text-xs font-medium text-[#183234]"
            >
              Sort By
            </label>
            <select
              id="dir-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
            >
              <option value="name">Name (A–Z)</option>
              <option value="experience">Experience (High–Low)</option>
              <option value="fee-asc">Consultation Fee (Low–High)</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE5E1] pt-3.5 text-xs">
          <p className="text-[#647775]" aria-live="polite">
            Showing <span className="font-semibold text-[#183234]">{filteredDoctors.length}</span>{' '}
            fictional demo clinician{filteredDoctors.length === 1 ? '' : 's'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[#164B4F] underline-offset-4 hover:underline"
            >
              Reset All Filters
            </button>
          )}
        </div>
      </section>

      {filteredDoctors.length === 0 ? (
        <div className="mt-8 rounded-sm border border-[#DCE5E1] bg-white p-10 text-center">
          <h2 className="text-lg font-semibold text-[#183234]">
            No clinicians match those filters
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#647775]">
            Try clearing your specialty, day-of-week, or consultation format filters to view all active doctors in the demo directory.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex h-10 items-center justify-center rounded-sm bg-[#164B4F] px-5 text-sm font-medium text-white transition-colors hover:bg-[#103A3D]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredDoctors.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
      )}
    </div>
  );
}
