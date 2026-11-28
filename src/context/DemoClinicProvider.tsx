'use client';

import React, { createContext, useCallback, useContext, useSyncExternalStore } from 'react';
import {
  clearDemoState,
  createInitialDemoState,
  loadDemoState,
  saveDemoState,
} from '@/lib/storage';
import { validateBookingInput } from '@/lib/booking-logic';
import type {
  Appointment,
  AppointmentStatus,
  BlockedSlot,
  ConsultationType,
  DayOfWeek,
  DemoStoreState,
  Doctor,
} from '@/types/clinic';

export interface CreateAppointmentInput {
  doctorId: string;
  date: string;
  time: string;
  consultationType: ConsultationType;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  reason?: string;
}

export interface AddDoctorInput {
  name: string;
  specialtyId: string;
  specialtySlug: string;
  specialtyName: string;
  qualifications: string;
  experienceYears: number;
  consultationFeeLkr: number;
  languages: string[];
  consultationTypes: ConsultationType[];
  workingDays: DayOfWeek[];
  startTime: string;
  endTime: string;
  slotDurationMinutes: number;
  bio: string;
}

interface DemoClinicContextValue extends DemoStoreState {
  createAppointment: (
    input: CreateAppointmentInput
  ) => { ok: true; appointment: Appointment } | { ok: false; error: string };
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  rescheduleAppointment: (
    id: string,
    newDate: string,
    newTime: string
  ) => { ok: true; appointment: Appointment } | { ok: false; error: string };
  addDoctor: (input: AddDoctorInput) => Doctor;
  updateDoctor: (
    id: string,
    updates: Partial<
      Pick<
        Doctor,
        | 'name'
        | 'consultationFeeLkr'
        | 'experienceYears'
        | 'isActive'
        | 'bio'
        | 'consultationTypes'
        | 'availabilitySummary'
        | 'schedule'
      >
    >
  ) => void;
  toggleBlockedSlot: (doctorId: string, date: string, time: string, reason?: string) => void;
  resetDemoData: () => void;
}

const SERVER_SNAPSHOT: DemoStoreState = createInitialDemoState();
let clientSnapshot: DemoStoreState | null = null;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getClientSnapshot(): DemoStoreState {
  if (clientSnapshot === null) {
    clientSnapshot = loadDemoState();
  }
  return clientSnapshot;
}

function getServerSnapshot(): DemoStoreState {
  return SERVER_SNAPSHOT;
}

const DemoClinicContext = createContext<DemoClinicContextValue | null>(null);

export function DemoClinicProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const persistState = useCallback((updater: (prev: DemoStoreState) => DemoStoreState) => {
    const current = getClientSnapshot();
    const next = updater(current);
    clientSnapshot = next;
    saveDemoState(next);
    emitChange();
  }, []);

  const createAppointment = useCallback(
    (
      input: CreateAppointmentInput
    ): { ok: true; appointment: Appointment } | { ok: false; error: string } => {
      const current = getClientSnapshot();
      const doctor = current.doctors.find((d) => d.id === input.doctorId);
      const validationError = validateBookingInput({
        doctor,
        date: input.date,
        time: input.time,
        patientName: input.patientName,
        patientEmail: input.patientEmail,
        patientPhone: input.patientPhone,
        appointments: current.appointments,
        blockedSlots: current.blockedSlots,
      });

      if (validationError || !doctor) {
        return {
          ok: false,
          error: validationError ?? 'Unable to verify selected clinician.',
        };
      }

      const uniqueDigits = String(Date.now()).slice(-4);
      const location =
        input.consultationType === 'Video Consultation'
          ? 'LUMERA Telehealth Portal (Demo Video)'
          : doctor.locations[0] ?? 'Ward Place Horizon Wing';

      const existingDemoPatient = current.patients.find(
        (p) => p.email.toLowerCase() === input.patientEmail.trim().toLowerCase()
      );

      const patientId = existingDemoPatient?.id ?? 'pat-demo-1';

      const newAppointment: Appointment = {
        id: `apt-demo-${Date.now()}`,
        referenceCode: `LM-2026-${uniqueDigits}`,
        patientId,
        patientName: input.patientName.trim(),
        patientEmail: input.patientEmail.trim(),
        patientPhone: input.patientPhone.trim(),
        doctorId: doctor.id,
        doctorName: doctor.name,
        specialtyId: doctor.specialtyId,
        specialtyName: doctor.specialtyName,
        date: input.date,
        time: input.time,
        durationMinutes: doctor.schedule.slotDurationMinutes,
        consultationType: input.consultationType,
        location,
        feeLkr: doctor.consultationFeeLkr,
        status: 'Confirmed',
        reason: input.reason?.trim() || 'Outpatient Consultation (Demo)',
        createdAt: new Date().toISOString(),
        isDemoRecord: true,
      };

      persistState((prev) => ({
        ...prev,
        appointments: [newAppointment, ...prev.appointments],
      }));

      return { ok: true, appointment: newAppointment };
    },
    [persistState]
  );

  const updateAppointmentStatus = useCallback(
    (id: string, status: AppointmentStatus) => {
      persistState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((apt) =>
          apt.id === id
            ? { ...apt, status, updatedAt: new Date().toISOString() }
            : apt
        ),
      }));
    },
    [persistState]
  );

  const rescheduleAppointment = useCallback(
    (
      id: string,
      newDate: string,
      newTime: string
    ): { ok: true; appointment: Appointment } | { ok: false; error: string } => {
      const current = getClientSnapshot();
      const existing = current.appointments.find((a) => a.id === id);
      if (!existing) {
        return { ok: false, error: 'Appointment record not found.' };
      }

      const doctor = current.doctors.find((d) => d.id === existing.doctorId);
      const validationError = validateBookingInput({
        doctor,
        date: newDate,
        time: newTime,
        patientName: existing.patientName,
        patientEmail: existing.patientEmail,
        patientPhone: existing.patientPhone,
        appointments: current.appointments,
        blockedSlots: current.blockedSlots,
        ignoreAppointmentId: existing.id,
      });

      if (validationError) {
        return { ok: false, error: validationError };
      }

      const updated: Appointment = {
        ...existing,
        date: newDate,
        time: newTime,
        status: existing.status === 'Cancelled' ? 'Confirmed' : existing.status,
        updatedAt: new Date().toISOString(),
      };

      persistState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((apt) =>
          apt.id === id ? updated : apt
        ),
      }));

      return { ok: true, appointment: updated };
    },
    [persistState]
  );

  const addDoctor = useCallback(
    (input: AddDoctorInput): Doctor => {
      const cleanSlug = input.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      const created: Doctor = {
        id: `doc-custom-${Date.now()}`,
        slug: `${cleanSlug}-${String(Date.now()).slice(-3)}`,
        name: input.name.trim(),
        specialtyId: input.specialtyId,
        specialtySlug: input.specialtySlug,
        specialtyName: input.specialtyName,
        qualifications: input.qualifications.trim() || 'MBBS (Sample Demo Profile)',
        experienceYears: input.experienceYears,
        consultationFeeLkr: input.consultationFeeLkr,
        languages: input.languages.length > 0 ? input.languages : ['English', 'Sinhala'],
        locations: ['Ward Place Horizon Wing — Consulting Suite', 'Video Consultation'],
        consultationTypes:
          input.consultationTypes.length > 0 ? input.consultationTypes : ['In-Person'],
        bio:
          input.bio.trim() ||
          'Fictional clinician added via the LUMERA MEDICAL Demo Admin Directory.',
        focusAreas: ['Outpatient Specialist Consultation', 'Preventive Follow-up'],
        portraitUrl: '/images/doctors/dr-kavinda-senanayake.jpg',
        portraitAlt: `Sample portrait for ${input.name}`,
        featured: false,
        isActive: true,
        availabilitySummary: `${input.workingDays.join(', ')} · ${input.startTime}–${input.endTime}`,
        schedule: {
          workingDays: input.workingDays,
          startTime: input.startTime,
          endTime: input.endTime,
          breakStart: '12:30',
          breakEnd: '13:30',
          slotDurationMinutes: input.slotDurationMinutes,
        },
      };

      persistState((prev) => ({
        ...prev,
        doctors: [created, ...prev.doctors],
      }));

      return created;
    },
    [persistState]
  );

  const updateDoctor = useCallback(
    (
      id: string,
      updates: Partial<
        Pick<
          Doctor,
          | 'name'
          | 'consultationFeeLkr'
          | 'experienceYears'
          | 'isActive'
          | 'bio'
          | 'consultationTypes'
          | 'availabilitySummary'
          | 'schedule'
        >
      >
    ) => {
      persistState((prev) => ({
        ...prev,
        doctors: prev.doctors.map((doc) =>
          doc.id === id ? { ...doc, ...updates } : doc
        ),
      }));
    },
    [persistState]
  );

  const toggleBlockedSlot = useCallback(
    (doctorId: string, date: string, time: string, reason = 'Schedule Hold (Demo)') => {
      persistState((prev) => {
        const exists = prev.blockedSlots.find(
          (b) => b.doctorId === doctorId && b.date === date && b.time === time
        );
        if (exists) {
          return {
            ...prev,
            blockedSlots: prev.blockedSlots.filter((b) => b.id !== exists.id),
          };
        }
        const nextBlock: BlockedSlot = {
          id: `blk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          doctorId,
          date,
          time,
          reason,
        };
        return {
          ...prev,
          blockedSlots: [...prev.blockedSlots, nextBlock],
        };
      });
    },
    [persistState]
  );

  const resetDemoData = useCallback(() => {
    clientSnapshot = clearDemoState();
    emitChange();
  }, []);

  return (
    <DemoClinicContext.Provider
      value={{
        ...state,
        createAppointment,
        updateAppointmentStatus,
        rescheduleAppointment,
        addDoctor,
        updateDoctor,
        toggleBlockedSlot,
        resetDemoData,
      }}
    >
      {children}
    </DemoClinicContext.Provider>
  );
}

export function useDemoClinic(): DemoClinicContextValue {
  const ctx = useContext(DemoClinicContext);
  if (!ctx) {
    throw new Error('useDemoClinic must be used within a DemoClinicProvider');
  }
  return ctx;
}
