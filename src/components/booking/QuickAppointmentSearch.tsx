'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import { SPECIALTIES } from '@/data/specialties';
import {
  addDaysToDate,
  formatColomboDate,
  formatLkr,
  getColomboToday,
  getDoctorSlotsForDate,
  getNextAvailableSlot,
} from '@/lib/booking-logic';
import { CalendarIcon, SearchIcon } from '@/components/ui/Icons';

export function QuickAppointmentSearch() {
  const { doctors, appointments, blockedSlots } = useDemoClinic();
  const colomboToday = getColomboToday();
  const defaultDate = addDaysToDate(colomboToday, 1);

  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');
  const [selectedDoctorSlug, setSelectedDoctorSlug] = useState<string>('all');
  const [preferredDate, setPreferredDate] = useState<string>(defaultDate);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const activeDoctors = useMemo(
    () => doctors.filter((d) => d.isActive),
    [doctors]
  );

  const doctorsForDropdown = useMemo(() => {
    if (selectedSpecialty === 'all') return activeDoctors;
    return activeDoctors.filter((d) => d.specialtySlug === selectedSpecialty);
  }, [activeDoctors, selectedSpecialty]);

  const handleSpecialtyChange = (slug: string) => {
    setSelectedSpecialty(slug);
    setSelectedDoctorSlug('all');
  };

  const searchResults = useMemo(() => {
    const filtered = activeDoctors.filter((doc) => {
      if (selectedSpecialty !== 'all' && doc.specialtySlug !== selectedSpecialty) {
        return false;
      }
      if (selectedDoctorSlug !== 'all' && doc.slug !== selectedDoctorSlug) {
        return false;
      }
      return true;
    });

    return filtered.map((doc) => {
      const slotsOnDate = getDoctorSlotsForDate({
        doctor: doc,
        date: preferredDate,
        appointments,
        blockedSlots,
      }).filter((slot) => slot.status === 'available');

      const nextAvailable = getNextAvailableSlot({
        doctor: doc,
        appointments,
        blockedSlots,
        fromDate: preferredDate,
      });

      return {
        doctor: doc,
        availableSlots: slotsOnDate,
        nextAvailable,
      };
    });
  }, [
    activeDoctors,
    appointments,
    blockedSlots,
    preferredDate,
    selectedDoctorSlug,
    selectedSpecialty,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
  };

  return (
    <section
      aria-labelledby="quick-search-heading"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="rounded-sm border border-[#DCE5E1] bg-white p-5 sm:p-7">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-[#DCE5E1] pb-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              Quick Availability Search
            </p>
            <h2
              id="quick-search-heading"
              className="mt-1 text-lg font-semibold text-[#183234] sm:text-xl"
            >
              Find an Open Consultation Slot (Asia/Colombo)
            </h2>
          </div>
          <p className="text-xs text-[#647775]">
            Live sample availability synced with the clinic demo schedule
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12"
        >
          <div className="lg:col-span-3">
            <label
              htmlFor="quick-specialty"
              className="mb-1.5 block text-xs font-medium text-[#183234]"
            >
              Select Specialty
            </label>
            <select
              id="quick-specialty"
              value={selectedSpecialty}
              onChange={(e) => handleSpecialtyChange(e.target.value)}
              className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
            >
              <option value="all">All 8 Specialties</option>
              {SPECIALTIES.map((spec) => (
                <option key={spec.id} value={spec.slug}>
                  {spec.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-4">
            <label
              htmlFor="quick-doctor"
              className="mb-1.5 block text-xs font-medium text-[#183234]"
            >
              Select Doctor
            </label>
            <select
              id="quick-doctor"
              value={selectedDoctorSlug}
              onChange={(e) => setSelectedDoctorSlug(e.target.value)}
              className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
            >
              <option value="all">
                Any Available Clinician ({doctorsForDropdown.length})
              </option>
              {doctorsForDropdown.map((doc) => (
                <option key={doc.id} value={doc.slug}>
                  {doc.name} — {doc.specialtyName}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <label
              htmlFor="quick-date"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#183234]"
            >
              <CalendarIcon className="h-3.5 w-3.5 text-[#164B4F]" />
              Preferred Date
            </label>
            <input
              id="quick-date"
              type="date"
              min={colomboToday}
              value={preferredDate}
              onChange={(e) => {
                if (e.target.value) {
                  setPreferredDate(e.target.value);
                  setHasSearched(true);
                }
              }}
              className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-end lg:col-span-2">
            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-[#164B4F] px-4 text-sm font-medium text-white transition-colors hover:bg-[#103A3D]"
            >
              <SearchIcon className="h-4 w-4" />
              Search Availability
            </button>
          </div>
        </form>

        {hasSearched && (
          <div className="mt-6 border-t border-[#DCE5E1] pt-6" aria-live="polite">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-[#183234]">
                Showing {searchResults.length} matching clinician
                {searchResults.length === 1 ? '' : 's'} for{' '}
                <span className="text-[#164B4F]">
                  {formatColomboDate(preferredDate)}
                </span>
              </p>
              <button
                type="button"
                onClick={() => setHasSearched(false)}
                className="text-xs font-medium text-[#647775] underline-offset-4 hover:text-[#183234] hover:underline"
              >
                Collapse Results
              </button>
            </div>

            {searchResults.length === 0 ? (
              <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-5 text-sm text-[#647775]">
                No clinicians match the current filter selection. Try choosing &ldquo;All 8 Specialties&rdquo;.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {searchResults.slice(0, 6).map(({ doctor, availableSlots, nextAvailable }) => (
                  <div
                    key={doctor.id}
                    className="flex flex-col justify-between rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold tracking-wider text-[#164B4F] uppercase">
                          {doctor.specialtyName}
                        </p>
                        <h3 className="text-base font-semibold text-[#183234]">
                          <Link href={`/doctors/${doctor.slug}`} className="hover:underline">
                            {doctor.name}
                          </Link>
                        </h3>
                        <p className="text-xs text-[#647775]">
                          {doctor.locations[0]} &middot; {formatLkr(doctor.consultationFeeLkr)}
                        </p>
                      </div>
                      <Link
                        href={`/doctors/${doctor.slug}`}
                        className="text-xs font-medium text-[#164B4F] underline-offset-4 hover:underline"
                      >
                        Profile &rarr;
                      </Link>
                    </div>

                    <div className="mt-4">
                      {availableSlots.length > 0 ? (
                        <div>
                          <p className="mb-2 text-xs font-medium text-[#183234]">
                            Open times on {formatColomboDate(preferredDate)}:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {availableSlots.slice(0, 6).map((slot) => (
                              <Link
                                key={slot.time}
                                href={`/appointments/book?specialty=${doctor.specialtySlug}&doctor=${doctor.slug}&date=${preferredDate}&slot=${slot.time}`}
                                className="inline-flex h-9 items-center rounded-sm border border-[#B8CCC5] bg-white px-3 font-mono text-xs font-medium text-[#164B4F] transition-colors hover:border-[#164B4F] hover:bg-[#164B4F] hover:text-white"
                              >
                                {slot.label}
                              </Link>
                            ))}
                            {availableSlots.length > 6 && (
                              <Link
                                href={`/appointments/book?specialty=${doctor.specialtySlug}&doctor=${doctor.slug}&date=${preferredDate}`}
                                className="inline-flex h-9 items-center px-2 text-xs font-medium text-[#164B4F] hover:underline"
                              >
                                +{availableSlots.length - 6} more
                              </Link>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-sm border border-[#DCE5E1] bg-white p-3 text-xs text-[#647775]">
                          <p>
                            No open slots on {formatColomboDate(preferredDate)} (schedule:{' '}
                            {doctor.schedule.workingDays.join(', ')}).
                          </p>
                          {nextAvailable && (
                            <p className="mt-1.5">
                              Next available:{' '}
                              <Link
                                href={`/appointments/book?specialty=${doctor.specialtySlug}&doctor=${doctor.slug}&date=${nextAvailable.date}&slot=${nextAvailable.time}`}
                                className="font-semibold text-[#164B4F] underline-offset-4 hover:underline"
                              >
                                {nextAvailable.label} &rarr;
                              </Link>
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
