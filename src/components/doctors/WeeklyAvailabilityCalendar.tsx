'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import {
  addDaysToDate,
  formatColomboDate,
  getColomboToday,
  getDayOfWeekForDate,
  getDoctorSlotsForDate,
} from '@/lib/booking-logic';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';

export function WeeklyAvailabilityCalendar({ doctorSlug }: { doctorSlug: string }) {
  const { doctors, appointments, blockedSlots } = useDemoClinic();
  const doctor = doctors.find((d) => d.slug === doctorSlug);
  const today = getColomboToday();
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<{
    date: string;
    time: string;
    label: string;
  } | null>(null);

  const days = useMemo(() => {
    if (!doctor) return [];
    const base = addDaysToDate(today, weekOffset * 7);
    return Array.from({ length: 7 }, (_, i) => {
      const dateStr = addDaysToDate(base, i);
      const dayShort = getDayOfWeekForDate(dateStr);
      const slots = getDoctorSlotsForDate({
        doctor,
        date: dateStr,
        appointments,
        blockedSlots,
        selectedTime:
          selectedSlot?.date === dateStr ? selectedSlot.time : undefined,
      });
      return {
        date: dateStr,
        dayShort,
        formatted: formatColomboDate(dateStr),
        slots,
      };
    });
  }, [appointments, blockedSlots, doctor, selectedSlot, today, weekOffset]);

  if (!doctor) return null;

  return (
    <section
      aria-labelledby="weekly-availability-heading"
      className="rounded-sm border border-[#C7E0CC] bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C7E0CC] pb-4">
        <div>
          <h2
            id="weekly-availability-heading"
            className="text-lg font-semibold text-[#163626]"
          >
            Weekly Appointment Availability
          </h2>
          <p className="text-xs text-[#4C6B5B]">
            All times shown in Sri Lanka local time (Asia/Colombo, UTC+05:30). Slot duration:{' '}
            {doctor.schedule.slotDurationMinutes} minutes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={weekOffset === 0}
            onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
            aria-label="Previous 7 days"
            className="inline-flex h-9 items-center gap-1 rounded-sm border border-[#C7E0CC] bg-white px-3 text-xs font-medium text-[#163626] disabled:cursor-not-allowed disabled:opacity-45 hover:border-[#2E7D5B]"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            Prev Week
          </button>
          <button
            type="button"
            disabled={weekOffset >= 4}
            onClick={() => setWeekOffset((w) => Math.min(4, w + 1))}
            aria-label="Next 7 days"
            className="inline-flex h-9 items-center gap-1 rounded-sm border border-[#C7E0CC] bg-white px-3 text-xs font-medium text-[#163626] disabled:cursor-not-allowed disabled:opacity-45 hover:border-[#2E7D5B]"
          >
            Next Week
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Accessible Legend — never relies on color alone */}
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#4C6B5B]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-xs border border-[#74C69D] bg-white" aria-hidden="true" />
          Open (Selectable)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-xs bg-[#2E7D5B]" aria-hidden="true" />
          Selected
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-xs border border-[#C7E0CC] bg-[#E1F2E4]" aria-hidden="true" />
          Booked / Blocked (Unavailable)
        </span>
      </div>

      {!doctor.isActive ? (
        <div className="mt-5 rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-5 text-sm text-[#4C6B5B]">
          This clinician profile is currently marked inactive in the demo schedule.
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {days.map((day) => {
            const isWorking = doctor.schedule.workingDays.includes(day.dayShort);
            const openCount = day.slots.filter(
              (s) => s.status === 'available' || s.status === 'selected'
            ).length;

            return (
              <div
                key={day.date}
                className={`flex flex-col rounded-sm border p-3 ${
                  isWorking
                    ? 'border-[#C7E0CC] bg-[#F3FAF4]'
                    : 'border-[#C7E0CC] bg-[#F3FAF4]/50'
                }`}
              >
                <div className="border-b border-[#C7E0CC] pb-2">
                  <p className="text-xs font-semibold text-[#163626]">
                    {day.formatted}
                  </p>
                  <p className="text-[11px] text-[#4C6B5B]">
                    {isWorking ? `${openCount} open` : 'Clinic Off'}
                  </p>
                </div>

                {!isWorking ? (
                  <p className="py-6 text-center text-xs text-[#4C6B5B]">
                    Not scheduled
                  </p>
                ) : day.slots.length === 0 ? (
                  <p className="py-6 text-center text-xs text-[#4C6B5B]">
                    No slots
                  </p>
                ) : (
                  <div className="mt-2.5 flex max-h-60 flex-col gap-1.5 overflow-y-auto pr-0.5">
                    {day.slots.map((slot) => {
                      const isAvailable =
                        slot.status === 'available' || slot.status === 'selected';
                      const isSelected = slot.status === 'selected';

                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!isAvailable}
                          onClick={() =>
                            setSelectedSlot({
                              date: day.date,
                              time: slot.time,
                              label: `${day.formatted} · ${slot.label}`,
                            })
                          }
                          aria-pressed={isSelected}
                          title={slot.reason}
                          className={`flex items-center justify-between rounded-sm border px-2 py-1.5 text-left font-mono text-[11px] transition-colors ${
                            isSelected
                              ? 'border-[#2E7D5B] bg-[#2E7D5B] font-semibold text-white'
                              : isAvailable
                              ? 'border-[#A7D3B1] bg-white text-[#163626] hover:border-[#2E7D5B] hover:text-[#2E7D5B]'
                              : 'cursor-not-allowed border-[#C7E0CC] bg-[#E1F2E4] text-[#4C6B5B] line-through'
                          }`}
                        >
                          <span>{slot.label}</span>
                          {!isAvailable && (
                            <span className="ml-1 font-sans text-[10px] no-underline">
                              {slot.status === 'blocked'
                                ? 'Hold'
                                : slot.status === 'booked'
                                ? 'Booked'
                                : 'Past'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {selectedSlot && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#2E7D5B] bg-[#E1F2E4] p-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#2E7D5B] uppercase">
              Selected Time Slot
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#163626]">
              {doctor.name} — {selectedSlot.label} (Asia/Colombo)
            </p>
          </div>
          <Link
            href={`/appointments/book?specialty=${doctor.specialtySlug}&doctor=${doctor.slug}&date=${selectedSlot.date}&slot=${selectedSlot.time}`}
            className="inline-flex h-10 items-center justify-center rounded-sm bg-[#2E7D5B] px-5 text-sm font-medium text-white transition-colors hover:bg-[#236247]"
          >
            Continue to Booking &rarr;
          </Link>
        </div>
      )}
    </section>
  );
}
