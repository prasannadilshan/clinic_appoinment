'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import {
  addDaysToDate,
  formatColomboDate,
  formatSlotTime12h,
  getColomboToday,
  getDoctorSlotsForDate,
} from '@/lib/booking-logic';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ResetIcon } from '@/components/ui/Icons';
import type { DayOfWeek } from '@/types/clinic';

const ALL_DAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function DoctorDashboardClient() {
  const {
    doctors,
    appointments,
    blockedSlots,
    updateAppointmentStatus,
    updateDoctor,
    toggleBlockedSlot,
    resetDemoData,
  } = useDemoClinic();

  const today = getColomboToday();
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(
    doctors[0]?.id ?? 'doc-1'
  );
  const [manageDate, setManageDate] = useState<string>(addDaysToDate(today, 1));

  const doctor = useMemo(
    () => doctors.find((d) => d.id === selectedDoctorId) ?? doctors[0],
    [doctors, selectedDoctorId]
  );

  const todayAppointments = useMemo(
    () =>
      appointments
        .filter((a) => a.doctorId === doctor?.id && a.date === today)
        .sort((a, b) => a.time.localeCompare(b.time)),
    [appointments, doctor?.id, today]
  );

  const upcomingAppointments = useMemo(
    () =>
      appointments
        .filter(
          (a) =>
            a.doctorId === doctor?.id &&
            a.date > today &&
            a.status !== 'Cancelled'
        )
        .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)),
    [appointments, doctor?.id, today]
  );

  const slotsForManageDate = useMemo(() => {
    if (!doctor) return [];
    return getDoctorSlotsForDate({
      doctor,
      date: manageDate,
      appointments,
      blockedSlots,
    });
  }, [appointments, blockedSlots, doctor, manageDate]);

  if (!doctor) return null;

  const toggleWorkingDay = (day: DayOfWeek) => {
    const current = doctor.schedule.workingDays;
    const nextDays = current.includes(day)
      ? current.filter((d) => d !== day)
      : ALL_DAYS.filter((d) => current.includes(d) || d === day);

    if (nextDays.length === 0) return;

    updateDoctor(doctor.id, {
      availabilitySummary: `${nextDays.join(', ')} · ${doctor.schedule.startTime}–${doctor.schedule.endTime}`,
      schedule: {
        ...doctor.schedule,
        workingDays: nextDays,
      },
    });
  };

  return (
    <div className="space-y-8">
      {/* Doctor Switcher & Header */}
      <div className="rounded-sm border border-[#C7E0CC] bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-sm bg-[#E1F2E4] px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#2E7D5B] uppercase">
              Clinician Schedule Portal — Fictional Demo Mode
            </span>
            <h1 className="mt-2 text-2xl font-semibold text-[#163626] sm:text-3xl">
              {doctor.name}
            </h1>
            <p className="mt-1 text-sm text-[#4C6B5B]">
              {doctor.specialtyName} &middot; {doctor.locations[0]} &middot;{' '}
              <span className="font-medium text-[#163626]">Asia/Colombo</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label htmlFor="doc-switcher" className="sr-only">
                Preview Clinician
              </label>
              <select
                id="doc-switcher"
                value={doctor.id}
                onChange={(e) => setSelectedDoctorId(e.target.value)}
                className="h-10 rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] px-3 text-xs font-medium text-[#163626]"
              >
                {doctors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.specialtyName})
                  </option>
                ))}
              </select>
            </div>
            <Link
              href={`/doctors/${doctor.slug}`}
              className="inline-flex h-10 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white px-4 text-xs font-medium text-[#163626] hover:border-[#2E7D5B]"
            >
              Public Profile
            </Link>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] px-3.5 text-xs font-medium text-[#163626] hover:border-[#2E7D5B]"
            >
              <ResetIcon className="h-3.5 w-3.5" />
              Reset Demo
            </button>
          </div>
        </div>

        <p className="mt-4 border-t border-[#C7E0CC] pt-3 text-xs text-[#4C6B5B]">
          Availability changes or slot blocks made here immediately reflect inside the public booking flow and doctor directory. No clinical EMR notes or prescribing features are included in this demo.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Today & Upcoming */}
        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-sm border border-[#C7E0CC] bg-white p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#C7E0CC] pb-3">
              <div>
                <h2 className="text-base font-semibold text-[#163626]">
                  Today&rsquo;s Schedule ({formatColomboDate(today)})
                </h2>
                <p className="text-xs text-[#4C6B5B]">
                  Sample consultations assigned for today
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#2E7D5B]">
                {todayAppointments.length} Visits
              </span>
            </div>

            {todayAppointments.length === 0 ? (
              <p className="py-4 text-sm text-[#4C6B5B]">
                No sample consultations scheduled for today. Check upcoming visits below or switch clinician above.
              </p>
            ) : (
              <div className="divide-y divide-[#C7E0CC]">
                {todayAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#2E7D5B]">
                          {formatSlotTime12h(apt.time)}
                        </span>
                        <StatusBadge status={apt.status} />
                      </div>
                      <p className="mt-1 text-sm font-medium text-[#163626]">
                        {apt.patientName}
                      </p>
                      <p className="text-xs text-[#4C6B5B]">
                        {apt.consultationType} &middot; {apt.reason ?? 'Outpatient consultation'}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {apt.status !== 'Completed' && apt.status !== 'Cancelled' && (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                          className="rounded-sm border border-[#2E7D5B] bg-white px-2.5 py-1 text-xs font-medium text-[#2E7D5B] hover:bg-[#E1F2E4]"
                        >
                          Mark Completed
                        </button>
                      )}
                      {apt.status === 'Pending' && (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'Confirmed')}
                          className="rounded-sm bg-[#2E7D5B] px-2.5 py-1 text-xs font-medium text-white"
                        >
                          Confirm
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-sm border border-[#C7E0CC] bg-white p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[#C7E0CC] pb-3">
              <h2 className="text-base font-semibold text-[#163626]">
                Upcoming Consultations ({upcomingAppointments.length})
              </h2>
            </div>

            {upcomingAppointments.length === 0 ? (
              <p className="text-sm text-[#4C6B5B]">No upcoming sample bookings found.</p>
            ) : (
              <div className="divide-y divide-[#C7E0CC]">
                {upcomingAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div>
                      <p className="font-medium text-[#163626]">{apt.patientName}</p>
                      <p className="text-xs text-[#4C6B5B]">
                        {formatColomboDate(apt.date)} &middot;{' '}
                        <span className="font-mono">{formatSlotTime12h(apt.time)}</span> &middot;{' '}
                        {apt.consultationType}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={apt.status} />
                      {apt.status !== 'Cancelled' && (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                          className="text-xs font-medium text-[#842C2C] hover:underline"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right: Weekly Availability & Blocked Slots */}
        <div className="space-y-6 lg:col-span-5">
          <section className="rounded-sm border border-[#C7E0CC] bg-white p-6">
            <h2 className="text-base font-semibold text-[#163626]">
              Weekly Working Days
            </h2>
            <p className="mt-1 text-xs text-[#4C6B5B]">
              Toggle active clinic days (updates booking calendar live).
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {ALL_DAYS.map((day) => {
                const active = doctor.schedule.workingDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleWorkingDay(day)}
                    className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#2E7D5B] bg-[#2E7D5B] text-white'
                        : 'border-[#C7E0CC] bg-[#F3FAF4] text-[#4C6B5B] hover:border-[#2E7D5B]'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#C7E0CC] pt-4 text-xs">
              <div>
                <span className="text-[#4C6B5B]">Hours:</span>{' '}
                <span className="font-mono font-medium text-[#163626]">
                  {doctor.schedule.startTime} – {doctor.schedule.endTime}
                </span>
              </div>
              <div>
                <span className="text-[#4C6B5B]">Slot Length:</span>{' '}
                <span className="font-mono font-medium text-[#163626]">
                  {doctor.schedule.slotDurationMinutes} mins
                </span>
              </div>
            </div>
          </section>

          <section className="rounded-sm border border-[#C7E0CC] bg-white p-6">
            <h2 className="text-base font-semibold text-[#163626]">
              Block / Unblock Specific Time Slots
            </h2>
            <p className="mt-1 text-xs text-[#4C6B5B]">
              Select a date to toggle clinical holds or ward round blocks.
            </p>

            <div className="mt-4">
              <label
                htmlFor="doc-block-date"
                className="mb-1.5 block text-xs font-semibold text-[#163626]"
              >
                Schedule Date
              </label>
              <input
                id="doc-block-date"
                type="date"
                min={today}
                value={manageDate}
                onChange={(e) => e.target.value && setManageDate(e.target.value)}
                className="h-10 w-full rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] px-3 text-sm text-[#163626]"
              />
            </div>

            <div className="mt-4">
              {slotsForManageDate.length === 0 ? (
                <p className="text-xs text-[#4C6B5B]">
                  Clinician is off on {formatColomboDate(manageDate)}.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {slotsForManageDate.map((slot) => {
                    const isBooked = slot.status === 'booked';
                    const isBlocked = slot.status === 'blocked';
                    const isPast = slot.status === 'past';

                    return (
                      <button
                        key={slot.time}
                        type="button"
                        disabled={isBooked || isPast}
                        onClick={() =>
                          toggleBlockedSlot(
                            doctor.id,
                            manageDate,
                            slot.time,
                            'Clinician Schedule Hold (Demo)'
                          )
                        }
                        className={`rounded-sm border px-2.5 py-2 text-left text-xs transition-colors ${
                          isBlocked
                            ? 'border-[#842C2C] bg-[#FBECEC] font-medium text-[#842C2C]'
                            : isBooked
                            ? 'cursor-not-allowed border-[#C7E0CC] bg-[#E1F2E4] text-[#2E7D5B]'
                            : isPast
                            ? 'cursor-not-allowed border-[#C7E0CC] bg-[#F3FAF4] text-[#8FB39B]'
                            : 'border-[#A7D3B1] bg-white text-[#163626] hover:border-[#2E7D5B]'
                        }`}
                      >
                        <span className="block font-mono">{slot.label}</span>
                        <span className="text-[10px]">
                          {isBlocked
                            ? 'Blocked (Tap Unblock)'
                            : isBooked
                            ? 'Booked'
                            : isPast
                            ? 'Past'
                            : 'Open (Tap Block)'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          <section className="rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-5 text-xs">
            <h2 className="font-semibold text-[#163626]">
              Account Information (Fictional Profile)
            </h2>
            <p className="mt-1.5 text-[#4C6B5B]">
              {doctor.qualifications} &middot; Languages: {doctor.languages.join(', ')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
