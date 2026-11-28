import { buildInitialAppointments, DEMO_PATIENTS } from '@/data/appointments';
import { DOCTORS } from '@/data/doctors';
import { buildInitialBlockedSlots } from '@/data/schedules';
import { getColomboToday } from '@/lib/booking-logic';
import type { DemoStoreState } from '@/types/clinic';

const STORAGE_KEY = 'lumera_medical_demo_state_v1';

export function createInitialDemoState(): DemoStoreState {
  const today = getColomboToday();
  return {
    doctors: DOCTORS.map((d) => ({
      ...d,
      languages: [...d.languages],
      locations: [...d.locations],
      consultationTypes: [...d.consultationTypes],
      focusAreas: [...d.focusAreas],
      schedule: {
        ...d.schedule,
        workingDays: [...d.schedule.workingDays],
      },
    })),
    appointments: buildInitialAppointments(today),
    blockedSlots: buildInitialBlockedSlots(today),
    patients: DEMO_PATIENTS.map((p) => ({ ...p })),
    clinicHoursNote:
      'Mon–Fri 07:30–20:00 · Sat 08:00–18:00 · Sun 09:00–14:00 (Asia/Colombo)',
  };
}

/**
 * Loads non-sensitive fictional demonstration records from localStorage.
 * Never store real medical records, credentials, or sensitive PII in browser storage.
 */
export function loadDemoState(): DemoStoreState {
  const fallback = createInitialDemoState();
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<DemoStoreState>;
    if (
      !Array.isArray(parsed.doctors) ||
      !Array.isArray(parsed.appointments) ||
      !Array.isArray(parsed.blockedSlots) ||
      !Array.isArray(parsed.patients)
    ) {
      return fallback;
    }

    return {
      doctors: parsed.doctors,
      appointments: parsed.appointments,
      blockedSlots: parsed.blockedSlots,
      patients: parsed.patients,
      clinicHoursNote:
        typeof parsed.clinicHoursNote === 'string'
          ? parsed.clinicHoursNote
          : fallback.clinicHoursNote,
    };
  } catch {
    return fallback;
  }
}

export function saveDemoState(state: DemoStoreState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly in demo mode
  }
}

export function clearDemoState(): DemoStoreState {
  const fresh = createInitialDemoState();
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return fresh;
}
