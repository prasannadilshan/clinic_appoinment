import type { Appointment, BlockedSlot, DayOfWeek, Doctor, TimeSlot } from '@/types/clinic';

export const CLINIC_TIMEZONE = 'Asia/Colombo';

const DAY_INDEX_TO_SHORT: Record<number, DayOfWeek> = {
  0: 'Sun',
  1: 'Mon',
  2: 'Tue',
  3: 'Wed',
  4: 'Thu',
  5: 'Fri',
  6: 'Sat',
};

/** Returns current YYYY-MM-DD in Asia/Colombo regardless of client system timezone. */
export function getColomboToday(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: CLINIC_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

/** Returns current HH:mm in Asia/Colombo (24-hour). */
export function getColomboCurrentTime(): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: CLINIC_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());

  const hour = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  return `${hour}:${minute}`;
}

export function getDayOfWeekForDate(dateStr: string): DayOfWeek {
  const [y, m, d] = dateStr.split('-').map(Number);
  const utcDay = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return DAY_INDEX_TO_SHORT[utcDay] ?? 'Mon';
}

export function addDaysToDate(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export function fromMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatSlotTime12h(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(hour12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function formatColomboDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat('en-LK', {
    timeZone: 'UTC',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(dt);
}

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString('en-LK')}`;
}

/**
 * Generates candidate time slots for a doctor on a given date (YYYY-MM-DD in Asia/Colombo),
 * checking working days, working hours, break windows, past cutoffs, booked appointments,
 * and admin/doctor blocked slots.
 */
export function getDoctorSlotsForDate(params: {
  doctor: Doctor;
  date: string;
  appointments: Appointment[];
  blockedSlots: BlockedSlot[];
  selectedTime?: string;
  ignoreAppointmentId?: string;
}): TimeSlot[] {
  const { doctor, date, appointments, blockedSlots, selectedTime, ignoreAppointmentId } = params;

  if (!doctor.isActive) return [];

  const today = getColomboToday();
  if (date < today) return [];

  const dayShort = getDayOfWeekForDate(date);
  if (!doctor.schedule.workingDays.includes(dayShort)) {
    return [];
  }

  const startMins = toMinutes(doctor.schedule.startTime);
  const endMins = toMinutes(doctor.schedule.endTime);
  const step = Math.max(15, doctor.schedule.slotDurationMinutes);
  const breakStartMins = doctor.schedule.breakStart
    ? toMinutes(doctor.schedule.breakStart)
    : null;
  const breakEndMins = doctor.schedule.breakEnd
    ? toMinutes(doctor.schedule.breakEnd)
    : null;

  const currentColomboTime = getColomboCurrentTime();
  const currentColomboMins = toMinutes(currentColomboTime);

  const bookedTimes = new Set(
    appointments
      .filter(
        (apt) =>
          apt.doctorId === doctor.id &&
          apt.date === date &&
          apt.status !== 'Cancelled' &&
          apt.id !== ignoreAppointmentId
      )
      .map((apt) => apt.time)
  );

  const blockedMap = new Map(
    blockedSlots
      .filter((blk) => blk.doctorId === doctor.id && blk.date === date)
      .map((blk) => [blk.time, blk.reason])
  );

  const slots: TimeSlot[] = [];

  for (let mins = startMins; mins + step <= endMins; mins += step) {
    if (
      breakStartMins !== null &&
      breakEndMins !== null &&
      mins < breakEndMins &&
      mins + step > breakStartMins
    ) {
      continue;
    }

    const hhmm = fromMinutes(mins);
    const label = formatSlotTime12h(hhmm);

    let status: TimeSlot['status'] = 'available';
    let reason: string | undefined;

    if (date === today && mins <= currentColomboMins + 15) {
      status = 'past';
      reason = 'Cutoff passed in Asia/Colombo time';
    } else if (blockedMap.has(hhmm)) {
      status = 'blocked';
      reason = blockedMap.get(hhmm);
    } else if (bookedTimes.has(hhmm)) {
      status = 'booked';
      reason = 'Reserved in demo schedule';
    } else if (selectedTime === hhmm) {
      status = 'selected';
    }

    slots.push({
      time: hhmm,
      label,
      durationMinutes: step,
      status,
      reason,
    });
  }

  return slots;
}

/** Finds the earliest available date & time slot over the next 21 days in Asia/Colombo. */
export function getNextAvailableSlot(params: {
  doctor: Doctor;
  appointments: Appointment[];
  blockedSlots: BlockedSlot[];
  fromDate?: string;
}): { date: string; time: string; label: string } | null {
  const { doctor, appointments, blockedSlots, fromDate } = params;
  if (!doctor.isActive) return null;

  const startDate = fromDate && fromDate >= getColomboToday() ? fromDate : getColomboToday();

  for (let i = 0; i < 21; i++) {
    const candidateDate = addDaysToDate(startDate, i);
    const slots = getDoctorSlotsForDate({
      doctor,
      date: candidateDate,
      appointments,
      blockedSlots,
    });
    const firstAvailable = slots.find((s) => s.status === 'available');
    if (firstAvailable) {
      return {
        date: candidateDate,
        time: firstAvailable.time,
        label: `${formatColomboDate(candidateDate)} · ${firstAvailable.label}`,
      };
    }
  }

  return null;
}

export function validateBookingInput(input: {
  doctor?: Doctor;
  date: string;
  time: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  appointments: Appointment[];
  blockedSlots: BlockedSlot[];
  ignoreAppointmentId?: string;
}): string | null {
  const {
    doctor,
    date,
    time,
    patientName,
    patientEmail,
    patientPhone,
    appointments,
    blockedSlots,
    ignoreAppointmentId,
  } = input;

  if (!doctor || !doctor.isActive) {
    return 'Selected clinician is unavailable for online booking.';
  }

  const today = getColomboToday();
  if (!date || date < today) {
    return 'Past appointment dates cannot be selected.';
  }

  const slots = getDoctorSlotsForDate({
    doctor,
    date,
    appointments,
    blockedSlots,
    ignoreAppointmentId,
  });

  const matchingSlot = slots.find((s) => s.time === time);
  if (!matchingSlot || matchingSlot.status !== 'available') {
    return 'This appointment slot is no longer available in the demo schedule. Please select another time.';
  }

  if (patientName.trim().length < 2) {
    return 'Please enter the patient full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(patientEmail.trim())) {
    return 'Please enter a valid email address for the confirmation preview.';
  }

  const cleanedPhone = patientPhone.replace(/[\s\-()]/g, '');
  if (cleanedPhone.length < 9 || !/^\+?\d+$/.test(cleanedPhone)) {
    return 'Please enter a valid contact phone number (e.g., +94 77 000 0000).';
  }

  return null;
}
