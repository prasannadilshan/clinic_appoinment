'use client';

import React, { useMemo, useState } from 'react';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import {
  addDaysToDate,
  formatColomboDate,
  getColomboToday,
  getDayOfWeekForDate,
  getDoctorSlotsForDate,
} from '@/lib/booking-logic';
import type { DayOfWeek } from '@/types/clinic';

const ALL_DAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function AdminSchedulesClient() {
  const {
    doctors,
    appointments,
    blockedSlots,
    updateDoctor,
    toggleBlockedSlot,
  } = useDemoClinic();

  const today = getColomboToday();
  const [selectedDoctorId, setSelectedDoctorId] = useState(doctors[0]?.id ?? 'doc-1');
  const [weekOffset, setWeekOffset] = useState(0);

  const doctor = useMemo(
    () => doctors.find((d) => d.id === selectedDoctorId) ?? doctors[0],
    [doctors, selectedDoctorId]
  );

  // Detect schedule conflicts (e.g., an active booking sitting inside a blocked slot or outside working days)
  const scheduleConflicts = useMemo(() => {
    if (!doctor) return [];
    const activeApts = appointments.filter(
      (a) =>
        a.doctorId === doctor.id &&
        a.date >= today &&
        a.status !== 'Cancelled'
    );

    const conflicts: { aptId: string; ref: string; detail: string }[] = [];
    for (const apt of activeApts) {
      const blockedMatch = blockedSlots.find(
        (b) => b.doctorId === doctor.id && b.date === apt.date && b.time === apt.time
      );
      if (blockedMatch) {
        conflicts.push({
          aptId: apt.id,
          ref: apt.referenceCode,
          detail: `${formatColomboDate(apt.date)} ${apt.time} has both an active booking (${apt.patientName}) and a blocked override (${blockedMatch.reason}).`,
        });
      }
      const dayShort = getDayOfWeekForDate(apt.date);
      if (!doctor.schedule.workingDays.includes(dayShort)) {
        conflicts.push({
          aptId: apt.id,
          ref: apt.referenceCode,
          detail: `${formatColomboDate(apt.date)} (${dayShort}) is booked for ${apt.patientName}, but ${dayShort} is currently toggled off.`,
        });
      }
    }
    return conflicts;
  }, [appointments, blockedSlots, doctor, today]);

  const weekDates = useMemo(() => {
    if (!doctor) return [];
    const base = addDaysToDate(today, weekOffset * 7);
    return Array.from({ length: 7 }, (_, i) => {
      const date = addDaysToDate(base, i);
      return {
        date,
        dayShort: getDayOfWeekForDate(date),
        label: formatColomboDate(date),
        slots: getDoctorSlotsForDate({
          doctor,
          date,
          appointments,
          blockedSlots,
        }),
      };
    });
  }, [appointments, blockedSlots, doctor, today, weekOffset]);

  if (!doctor) return null;

  const toggleDay = (day: DayOfWeek) => {
    const current = doctor.schedule.workingDays;
    const nextDays = current.includes(day)
      ? current.filter((d) => d !== day)
      : ALL_DAYS.filter((d) => current.includes(d) || d === day);
    if (nextDays.length === 0) return;

    updateDoctor(doctor.id, {
      availabilitySummary: `${nextDays.join(', ')} · ${doctor.schedule.startTime}–${doctor.schedule.endTime}`,
      schedule: { ...doctor.schedule, workingDays: nextDays },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
            Schedule Management (Asia/Colombo)
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-[#163626]">
            Weekly Doctor Schedules &amp; Blocked Slots
          </h1>
          <p className="mt-1 text-xs text-[#4C6B5B]">
            Changes made here update live availability in the public booking flow and doctor directory.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label htmlFor="sched-doc-select" className="text-xs font-medium text-[#163626]">
            Clinician:
          </label>
          <select
            id="sched-doc-select"
            value={doctor.id}
            onChange={(e) => setSelectedDoctorId(e.target.value)}
            className="h-10 rounded-sm border border-[#C7E0CC] bg-white px-3 text-xs font-medium text-[#163626]"
          >
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.specialtyName})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Conflict Indicator Banner */}
      <section
        aria-label="Schedule Conflict Indicators"
        className={`rounded-sm border p-4 text-xs ${
          scheduleConflicts.length > 0
            ? 'border-[#E4D1A7] bg-[#FBF4E4] text-[#785212]'
            : 'border-[#A7D3B1] bg-[#E1F2E4] text-[#2E7D5B]'
        }`}
      >
        <p className="font-semibold uppercase">
          Conflict Indicator:{' '}
          {scheduleConflicts.length === 0
            ? 'No Booking Conflicts Detected'
            : `${scheduleConflicts.length} Schedule Conflict(s) Detected`}
        </p>
        {scheduleConflicts.length > 0 && (
          <ul className="mt-2 list-disc space-y-1 pl-4">
            {scheduleConflicts.map((c) => (
              <li key={c.aptId}>
                <span className="font-mono font-semibold">{c.ref}:</span> {c.detail}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Working Hours & Days Configuration */}
      <section className="rounded-sm border border-[#C7E0CC] bg-white p-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-xs font-semibold text-[#163626] uppercase">
              Working Days ({doctor.name})
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {ALL_DAYS.map((day) => {
                const active = doctor.schedule.workingDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleDay(day)}
                    className={`rounded-sm border px-3 py-1.5 text-xs font-medium ${
                      active
                        ? 'border-[#2E7D5B] bg-[#2E7D5B] text-white'
                        : 'border-[#C7E0CC] bg-[#F3FAF4] text-[#4C6B5B]'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:col-span-7">
            <div>
              <label htmlFor="sched-start" className="mb-1 block text-xs font-medium text-[#163626]">
                Clinic Start
              </label>
              <input
                id="sched-start"
                type="time"
                value={doctor.schedule.startTime}
                onChange={(e) =>
                  e.target.value &&
                  updateDoctor(doctor.id, {
                    availabilitySummary: `${doctor.schedule.workingDays.join(', ')} · ${e.target.value}–${doctor.schedule.endTime}`,
                    schedule: { ...doctor.schedule, startTime: e.target.value },
                  })
                }
                className="h-10 w-full rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] px-2.5 font-mono text-xs"
              />
            </div>
            <div>
              <label htmlFor="sched-end" className="mb-1 block text-xs font-medium text-[#163626]">
                Clinic End
              </label>
              <input
                id="sched-end"
                type="time"
                value={doctor.schedule.endTime}
                onChange={(e) =>
                  e.target.value &&
                  updateDoctor(doctor.id, {
                    availabilitySummary: `${doctor.schedule.workingDays.join(', ')} · ${doctor.schedule.startTime}–${e.target.value}`,
                    schedule: { ...doctor.schedule, endTime: e.target.value },
                  })
                }
                className="h-10 w-full rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] px-2.5 font-mono text-xs"
              />
            </div>
            <div>
              <label htmlFor="sched-dur" className="mb-1 block text-xs font-medium text-[#163626]">
                Slot Duration
              </label>
              <select
                id="sched-dur"
                value={doctor.schedule.slotDurationMinutes}
                onChange={(e) =>
                  updateDoctor(doctor.id, {
                    schedule: {
                      ...doctor.schedule,
                      slotDurationMinutes: Number(e.target.value),
                    },
                  })
                }
                className="h-10 w-full rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] px-2.5 text-xs"
              >
                <option value={20}>20 min</option>
                <option value={30}>30 min</option>
                <option value={45}>45 min</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Calendar Matrix */}
      <section className="rounded-sm border border-[#C7E0CC] bg-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#C7E0CC] pb-3">
          <div>
            <h2 className="text-sm font-semibold text-[#163626]">
              7-Day Slot Availability &amp; Block Controls
            </h2>
            <p className="text-xs text-[#4C6B5B]">
              Click any open slot to block it, or click a blocked slot to reopen it for patient booking.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={weekOffset === 0}
              onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
              className="rounded-sm border border-[#C7E0CC] bg-white px-3 py-1.5 text-xs font-medium disabled:opacity-40"
            >
              Prev 7 Days
            </button>
            <button
              type="button"
              onClick={() => setWeekOffset((w) => w + 1)}
              className="rounded-sm border border-[#C7E0CC] bg-white px-3 py-1.5 text-xs font-medium"
            >
              Next 7 Days
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {weekDates.map((col) => {
            const isWorking = doctor.schedule.workingDays.includes(col.dayShort);
            return (
              <div
                key={col.date}
                className="rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-2.5"
              >
                <div className="border-b border-[#C7E0CC] pb-2">
                  <p className="text-xs font-semibold text-[#163626]">{col.label}</p>
                  <p className="text-[10px] text-[#4C6B5B]">
                    {isWorking ? 'Working Day' : 'Clinic Off'}
                  </p>
                </div>

                {!isWorking ? (
                  <p className="py-5 text-center text-[11px] text-[#4C6B5B]">Off</p>
                ) : (
                  <div className="mt-2 flex max-h-64 flex-col gap-1 overflow-y-auto">
                    {col.slots.map((slot) => {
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
                              col.date,
                              slot.time,
                              'Admin Schedule Block (Demo)'
                            )
                          }
                          className={`rounded-xs border px-2 py-1 text-left text-[11px] ${
                            isBlocked
                              ? 'border-[#E6C0C0] bg-[#FBECEC] font-medium text-[#842C2C]'
                              : isBooked
                              ? 'cursor-not-allowed border-[#A7D3B1] bg-[#E1F2E4] font-medium text-[#2E7D5B]'
                              : isPast
                              ? 'cursor-not-allowed border-[#C7E0CC] bg-white/50 text-[#8FB39B]'
                              : 'border-[#C7E0CC] bg-white text-[#163626] hover:border-[#2E7D5B]'
                          }`}
                        >
                          <span className="block font-mono">{slot.label}</span>
                          <span className="text-[9px]">
                            {isBlocked
                              ? 'Blocked'
                              : isBooked
                              ? 'Booked'
                              : isPast
                              ? 'Past'
                              : 'Open'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
