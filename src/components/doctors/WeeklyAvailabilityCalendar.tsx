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
      className="rounded-sm border border-[#DCE5E1] bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5E1] pb-4">
        <div>
          <h2
            id="weekly-availability-heading"
            className="text-lg font-semibold text-[#183234]"
          >
            Weekly Appointment Availability
          </h2>
          <p className="text-xs text-[#647775]">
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
            className="inline-flex h-9 items-center gap-1 rounded-sm border border-[#DCE5E1] bg-white px-3 text-xs font-medium text-[#183234] disabled:cursor-not-allowed disabled:opacity-45 hover:border-[#164B4F]"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            Prev Week
          </button>
          <button
            type="button"
            disabled={weekOffset >= 4}
            onClick={() => setWeekOffset((w) => Math.min(4, w + 1))}
            aria-label="Next 7 days"
            className="inline-flex h-9 items-center gap-1 rounded-sm border border-[#DCE5E1] bg-white px-3 text-xs font-medium text-[#183234] disabled:cursor-not-allowed disabled:opacity-45 hover:border-[#164B4F]"
          >
            Next Week
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Accessible Legend — never relies on color alone */}
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#647775]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-xs border border-[#7FA99B] bg-white" aria-hidden="true" />
          Open (Selectable)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-xs bg-[#164B4F]" aria-hidden="true" />
          Selected
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-xs border border-[#DCE5E1] bg-[#E8F1EE]" aria-hidden="true" />
          Booked / Blocked (Unavailable)
        </span>
      </div>

      {!doctor.isActive ? (
        <div className="mt-5 rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-5 text-sm text-[#647775]">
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
                    ? 'border-[#DCE5E1] bg-[#F7F8F5]'
                    : 'border-[#DCE5E1] bg-[#F7F8F5]/50'
                }`}
              >
                <div className="border-b border-[#DCE5E1] pb-2">
                  <p className="text-xs font-semibold text-[#183234]">
                    {day.formatted}
                  </p>
                  <p className="text-[11px] text-[#647775]">
                    {isWorking ? `${openCount} open` : 'Clinic Off'}
                  </p>
                </div>

                {!isWorking ? (
                  <p className="py-6 text-center text-xs text-[#647775]">
                    Not scheduled
                  </p>
                ) : day.slots.length === 0 ? (
                  <p className="py-6 text-center text-xs text-[#647775]">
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
                              ? 'border-[#164B4F] bg-[#164B4F] font-semibold text-white'
                              : isAvailable
                              ? 'border-[#B8CCC5] bg-white text-[#183234] hover:border-[#164B4F] hover:text-[#164B4F]'
                              : 'cursor-not-allowed border-[#DCE5E1] bg-[#E8F1EE] text-[#647775] line-through'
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
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#164B4F] bg-[#E8F1EE] p-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#164B4F] uppercase">
              Selected Time Slot
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#183234]">
              {doctor.name} — {selectedSlot.label} (Asia/Colombo)
            </p>
          </div>
          <Link
            href={`/appointments/book?specialty=${doctor.specialtySlug}&doctor=${doctor.slug}&date=${selectedSlot.date}&slot=${selectedSlot.time}`}
            className="inline-flex h-10 items-center justify-center rounded-sm bg-[#164B4F] px-5 text-sm font-medium text-white transition-colors hover:bg-[#103A3D]"
          >
            Continue to Booking &rarr;
          </Link>
        </div>
      )}
    </section>
  );
}
