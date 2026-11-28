'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import { SPECIALTIES } from '@/data/specialties';
import {
  addDaysToDate,
  formatColomboDate,
  formatLkr,
  getColomboToday,
  getDayOfWeekForDate,
  getDoctorSlotsForDate,
  getNextAvailableSlot,
  validateBookingInput,
} from '@/lib/booking-logic';
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';
import { NotificationPreviewPanel } from '@/components/ui/NotificationPreviewPanel';
import type { Appointment, ConsultationType, Doctor } from '@/types/clinic';

const STEPS = [
  { num: 1, label: 'Specialty' },
  { num: 2, label: 'Doctor' },
  { num: 3, label: 'Date & Time' },
  { num: 4, label: 'Patient Details' },
  { num: 5, label: 'Review' },
  { num: 6, label: 'Confirmation' },
] as const;

const WEEKDAY_HEADERS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const SUGGESTED_REASONS = [
  'Routine preventive consultation',
  'Follow-up visit',
  'New outpatient assessment',
  'Annual wellness check',
];

function getMonthGridDays(year: number, monthIndex0: number): (string | null)[] {
  const firstDay = new Date(Date.UTC(year, monthIndex0, 1));
  // Convert Sunday=0..Saturday=6 into Monday=0..Sunday=6
  const startWeekday = (firstDay.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, monthIndex0 + 1, 0)).getUTCDate();

  const cells: (string | null)[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) {
    const mm = String(monthIndex0 + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    cells.push(`${year}-${mm}-${dd}`);
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

interface InitialBookingParams {
  step: number;
  specialtySlug: string;
  doctorId: string;
  date: string;
  time: string;
  consultationType: ConsultationType;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  reason: string;
  rescheduleTargetId: string | null;
  calendarYear: number;
  calendarMonth0: number;
}

function deriveInitialBookingParams(
  searchParams: ReturnType<typeof useSearchParams>,
  doctors: Doctor[],
  appointments: Appointment[],
  colomboToday: string
): InitialBookingParams {
  const [todayYear, todayMonth] = colomboToday.split('-').map(Number);
  const activeDoctors = doctors.filter((d) => d.isActive);

  const qSpec = searchParams.get('specialty');
  const qDoc = searchParams.get('doctor');
  const qDate = searchParams.get('date');
  const qSlot = searchParams.get('slot');
  const qRescheduleId = searchParams.get('rescheduleId');

  if (qRescheduleId) {
    const existing = appointments.find((a) => a.id === qRescheduleId);
    if (existing) {
      const doc = doctors.find((d) => d.id === existing.doctorId);
      if (doc) {
        const defaultDate = addDaysToDate(colomboToday, 1);
        const [dy, dm] = defaultDate.split('-').map(Number);
        return {
          step: 3,
          specialtySlug: doc.specialtySlug,
          doctorId: doc.id,
          date: defaultDate,
          time: '',
          consultationType: existing.consultationType,
          patientName: existing.patientName,
          patientEmail: existing.patientEmail,
          patientPhone: existing.patientPhone,
          reason: existing.reason ?? '',
          rescheduleTargetId: existing.id,
          calendarYear: dy,
          calendarMonth0: dm - 1,
        };
      }
    }
  }

  const resolvedDoctor = qDoc
    ? activeDoctors.find((d) => d.slug === qDoc || d.id === qDoc)
    : undefined;

  const resolvedSpecSlug =
    resolvedDoctor?.specialtySlug ??
    (qSpec && SPECIALTIES.some((s) => s.slug === qSpec) ? qSpec : '');

  const resolvedDate = qDate && qDate >= colomboToday ? qDate : addDaysToDate(colomboToday, 1);
  const [calYear, calMonth] = resolvedDate.split('-').map(Number);

  const initialConsultationType: ConsultationType =
    resolvedDoctor && !resolvedDoctor.consultationTypes.includes('In-Person')
      ? resolvedDoctor.consultationTypes[0] ?? 'In-Person'
      : 'In-Person';

  const initialStep =
    resolvedDoctor && qDate && qSlot
      ? 4
      : resolvedDoctor
      ? 3
      : resolvedSpecSlug
      ? 2
      : 1;

  return {
    step: initialStep,
    specialtySlug: resolvedSpecSlug,
    doctorId: resolvedDoctor?.id ?? '',
    date: resolvedDate,
    time: qSlot ?? '',
    consultationType: initialConsultationType,
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    reason: '',
    rescheduleTargetId: null,
    calendarYear: Number.isFinite(calYear) ? calYear : todayYear,
    calendarMonth0: Number.isFinite(calMonth) ? calMonth - 1 : todayMonth - 1,
  };
}

export function AppointmentBookingFlow() {
  const searchParams = useSearchParams();
  return <AppointmentBookingFlowInner key={searchParams.toString()} />;
}

function AppointmentBookingFlowInner() {
  const searchParams = useSearchParams();
  const {
    doctors,
    appointments,
    blockedSlots,
    createAppointment,
    rescheduleAppointment,
  } = useDemoClinic();

  const colomboToday = getColomboToday();
  const [todayYear, todayMonth] = colomboToday.split('-').map(Number);

  const [initial] = useState(() =>
    deriveInitialBookingParams(searchParams, doctors, appointments, colomboToday)
  );

  const [step, setStep] = useState<number>(initial.step);
  const [selectedSpecialtySlug, setSelectedSpecialtySlug] = useState<string>(
    initial.specialtySlug
  );
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(initial.doctorId);
  const [selectedDate, setSelectedDate] = useState<string>(initial.date);
  const [selectedTime, setSelectedTime] = useState<string>(initial.time);
  const [consultationType, setConsultationType] = useState<ConsultationType>(
    initial.consultationType
  );
  const [patientName, setPatientName] = useState<string>(initial.patientName);
  const [patientEmail, setPatientEmail] = useState<string>(initial.patientEmail);
  const [patientPhone, setPatientPhone] = useState<string>(initial.patientPhone);
  const [reason, setReason] = useState<string>(initial.reason);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedAppointment, setConfirmedAppointment] =
    useState<Appointment | null>(null);
  const [rescheduleTargetId, setRescheduleTargetId] = useState<string | null>(
    initial.rescheduleTargetId
  );

  const [calendarYear, setCalendarYear] = useState<number>(initial.calendarYear);
  const [calendarMonth0, setCalendarMonth0] = useState<number>(initial.calendarMonth0);

  const activeDoctors = useMemo(
    () => doctors.filter((d) => d.isActive),
    [doctors]
  );

  const selectedSpecialty = useMemo(
    () => SPECIALTIES.find((s) => s.slug === selectedSpecialtySlug),
    [selectedSpecialtySlug]
  );

  const doctorsForSpecialty = useMemo(() => {
    if (!selectedSpecialtySlug) return activeDoctors;
    return activeDoctors.filter((d) => d.specialtySlug === selectedSpecialtySlug);
  }, [activeDoctors, selectedSpecialtySlug]);

  const selectedDoctor = useMemo(
    () => doctors.find((d) => d.id === selectedDoctorId),
    [doctors, selectedDoctorId]
  );

  const monthCells = useMemo(
    () => getMonthGridDays(calendarYear, calendarMonth0),
    [calendarYear, calendarMonth0]
  );

  const monthTitle = useMemo(() => {
    const dt = new Date(Date.UTC(calendarYear, calendarMonth0, 1));
    return new Intl.DateTimeFormat('en-LK', {
      timeZone: 'UTC',
      month: 'long',
      year: 'numeric',
    }).format(dt);
  }, [calendarYear, calendarMonth0]);

  const slotsForSelectedDate = useMemo(() => {
    if (!selectedDoctor || !selectedDate) return [];
    return getDoctorSlotsForDate({
      doctor: selectedDoctor,
      date: selectedDate,
      appointments,
      blockedSlots,
      selectedTime,
      ignoreAppointmentId: rescheduleTargetId ?? undefined,
    });
  }, [
    appointments,
    blockedSlots,
    rescheduleTargetId,
    selectedDate,
    selectedDoctor,
    selectedTime,
  ]);

  const isViewingCurrentMonth =
    calendarYear === todayYear && calendarMonth0 === todayMonth - 1;

  const goPrevMonth = () => {
    if (isViewingCurrentMonth) return;
    if (calendarMonth0 === 0) {
      setCalendarYear((y) => y - 1);
      setCalendarMonth0(11);
    } else {
      setCalendarMonth0((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (calendarMonth0 === 11) {
      setCalendarYear((y) => y + 1);
      setCalendarMonth0(0);
    } else {
      setCalendarMonth0((m) => m + 1);
    }
  };

  const handleSelectSpecialty = (slug: string) => {
    setErrorMsg(null);
    setSelectedSpecialtySlug(slug);
    setSelectedDoctorId('');
    setSelectedTime('');
    setStep(2);
  };

  const handleSelectDoctor = (docId: string) => {
    const doc = doctors.find((d) => d.id === docId);
    if (!doc || !doc.isActive) {
      setErrorMsg('Selected clinician is currently unavailable.');
      return;
    }
    setErrorMsg(null);
    setSelectedDoctorId(docId);
    setSelectedTime('');
    if (!doc.consultationTypes.includes(consultationType)) {
      setConsultationType(doc.consultationTypes[0] ?? 'In-Person');
    }
    const nextAvail = getNextAvailableSlot({
      doctor: doc,
      appointments,
      blockedSlots,
    });
    if (nextAvail) {
      setSelectedDate(nextAvail.date);
      const [y, m] = nextAvail.date.split('-').map(Number);
      setCalendarYear(y);
      setCalendarMonth0(m - 1);
    }
    setStep(3);
  };

  const handleContinueFromDateStep = () => {
    if (!selectedDoctor || !selectedDoctor.isActive) {
      setErrorMsg('Please choose an active clinician first.');
      return;
    }
    const chosenSlot = slotsForSelectedDate.find(
      (s) => s.time === selectedTime && (s.status === 'available' || s.status === 'selected')
    );
    if (!selectedDate || !chosenSlot) {
      setErrorMsg('Please select an available date and time slot in Asia/Colombo time.');
      return;
    }
    setErrorMsg(null);
    setStep(4);
  };

  const handleContinueFromDetails = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErr = validateBookingInput({
      doctor: selectedDoctor,
      date: selectedDate,
      time: selectedTime,
      patientName,
      patientEmail,
      patientPhone,
      appointments,
      blockedSlots,
      ignoreAppointmentId: rescheduleTargetId ?? undefined,
    });

    if (validationErr) {
      setErrorMsg(validationErr);
      return;
    }
    setErrorMsg(null);
    setStep(5);
  };

  const handleConfirmBooking = () => {
    setErrorMsg(null);
    if (rescheduleTargetId) {
      const res = rescheduleAppointment(rescheduleTargetId, selectedDate, selectedTime);
      if (!res.ok) {
        setErrorMsg(res.error);
        return;
      }
      setConfirmedAppointment(res.appointment);
      setStep(6);
      return;
    }

    if (!selectedDoctor) {
      setErrorMsg('Selected clinician is unavailable.');
      return;
    }

    const res = createAppointment({
      doctorId: selectedDoctor.id,
      date: selectedDate,
      time: selectedTime,
      consultationType,
      patientName,
      patientEmail,
      patientPhone,
      reason,
    });

    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }

    setConfirmedAppointment(res.appointment);
    setStep(6);
  };

  const handleStartOver = () => {
    setConfirmedAppointment(null);
    setRescheduleTargetId(null);
    setSelectedSpecialtySlug('');
    setSelectedDoctorId('');
    setSelectedDate(addDaysToDate(colomboToday, 1));
    setSelectedTime('');
    setReason('');
    setErrorMsg(null);
    setStep(1);
  };

  return (
    <div className="mx-auto max-w-5xl">
      {/* Progress Bar */}
      <nav aria-label="Booking Steps" className="mb-8 rounded-sm border border-[#DCE5E1] bg-white p-4 sm:p-5">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
          {STEPS.map((s) => {
            const isCurrent = step === s.num;
            const isComplete = step > s.num;
            const canClickBack = isComplete && step < 6 && !rescheduleTargetId;

            return (
              <li key={s.num}>
                <button
                  type="button"
                  disabled={!canClickBack}
                  onClick={() => canClickBack && setStep(s.num)}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`flex w-full items-center gap-2 rounded-sm border px-2.5 py-2 text-left text-xs transition-colors ${
                    isCurrent
                      ? 'border-[#164B4F] bg-[#164B4F] font-semibold text-white'
                      : isComplete
                      ? 'border-[#B8CCC5] bg-[#E8F1EE] font-medium text-[#164B4F] hover:border-[#164B4F]'
                      : 'border-[#DCE5E1] bg-[#F7F8F5] text-[#647775]'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                      isCurrent
                        ? 'bg-white text-[#164B4F]'
                        : isComplete
                        ? 'bg-[#164B4F] text-white'
                        : 'bg-[#DCE5E1] text-[#183234]'
                    }`}
                  >
                    {isComplete ? <CheckIcon className="h-3 w-3" /> : s.num}
                  </span>
                  <span className="truncate">{s.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {errorMsg && (
        <div
          role="alert"
          className="mb-6 rounded-sm border border-[#D8A4A4] bg-[#FBECEC] px-4 py-3 text-sm font-medium text-[#842C2C]"
        >
          {errorMsg}
        </div>
      )}

      {/* STEP 1 — SELECT SPECIALTY */}
      {step === 1 && (
        <section className="rounded-sm border border-[#DCE5E1] bg-white p-6 sm:p-8">
          <div className="mb-6 border-b border-[#DCE5E1] pb-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              Step 1 of 6
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-[#183234]">
              Select a Medical Specialty
            </h2>
            <p className="mt-1 text-sm text-[#647775]">
              Choose the outpatient department for your appointment at LUMERA MEDICAL.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SPECIALTIES.map((spec) => {
              const count = activeDoctors.filter(
                (d) => d.specialtySlug === spec.slug
              ).length;
              const isSelected = selectedSpecialtySlug === spec.slug;

              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => handleSelectSpecialty(spec.slug)}
                  className={`flex flex-col justify-between rounded-sm border p-5 text-left transition-colors ${
                    isSelected
                      ? 'border-[#164B4F] bg-[#E8F1EE]'
                      : 'border-[#DCE5E1] bg-[#F7F8F5] hover:border-[#164B4F] hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#183234]">
                        {spec.name}
                      </h3>
                      <span className="rounded-sm border border-[#DCE5E1] bg-white px-2 py-0.5 text-[11px] font-medium text-[#164B4F]">
                        {count} clinician{count === 1 ? '' : 's'}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#647775]">
                      {spec.shortDescription}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-medium text-[#164B4F]">
                    Typical duration: {spec.typicalVisitDurationMinutes} mins &rarr;
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* STEP 2 — SELECT DOCTOR */}
      {step === 2 && (
        <section className="rounded-sm border border-[#DCE5E1] bg-white p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5E1] pb-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
                Step 2 of 6 &middot; {selectedSpecialty?.name ?? 'All Specialties'}
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#183234]">
                Select Your Clinician
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-xs font-medium text-[#164B4F] underline-offset-4 hover:underline"
            >
              &larr; Change Specialty
            </button>
          </div>

          {doctorsForSpecialty.length === 0 ? (
            <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-8 text-center">
              <p className="text-sm font-medium text-[#183234]">
                No active clinicians are currently scheduled for this specialty in the demo store.
              </p>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="mt-4 inline-flex h-10 items-center justify-center rounded-sm bg-[#164B4F] px-5 text-sm font-medium text-white"
              >
                Choose Another Specialty
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {doctorsForSpecialty.map((doc) => {
                const nextSlot = getNextAvailableSlot({
                  doctor: doc,
                  appointments,
                  blockedSlots,
                });
                const isSelected = selectedDoctorId === doc.id;

                return (
                  <div
                    key={doc.id}
                    className={`flex flex-col justify-between rounded-sm border p-5 ${
                      isSelected
                        ? 'border-[#164B4F] bg-[#E8F1EE]'
                        : 'border-[#DCE5E1] bg-[#F7F8F5]'
                    }`}
                  >
                    <div className="flex gap-4">
                      <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-sm border border-[#DCE5E1] bg-white">
                        <Image
                          src={doc.portraitUrl}
                          alt={doc.portraitAlt}
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#164B4F] uppercase">
                          {doc.specialtyName}
                        </p>
                        <h3 className="text-base font-semibold text-[#183234]">
                          {doc.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#647775]">
                          {doc.qualifications}
                        </p>
                        <p className="mt-2 font-mono text-xs font-semibold text-[#183234]">
                          {formatLkr(doc.consultationFeeLkr)} &middot;{' '}
                          {doc.schedule.slotDurationMinutes} min
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-1 border-t border-[#DCE5E1] pt-3 text-xs text-[#647775]">
                      <p>
                        <span className="font-medium text-[#183234]">Working Days:</span>{' '}
                        {doc.schedule.workingDays.join(', ')}
                      </p>
                      <p>
                        <span className="font-medium text-[#183234]">Formats:</span>{' '}
                        {doc.consultationTypes.join(' · ')}
                      </p>
                      {nextSlot && (
                        <p>
                          <span className="font-medium text-[#183234]">Earliest Opening:</span>{' '}
                          <span className="font-medium text-[#164B4F]">{nextSlot.label}</span>
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleSelectDoctor(doc.id)}
                        className="inline-flex h-10 flex-1 items-center justify-center rounded-sm bg-[#164B4F] px-4 text-xs font-medium text-white transition-colors hover:bg-[#103A3D]"
                      >
                        Select &amp; View Calendar
                      </button>
                      <Link
                        href={`/doctors/${doc.slug}`}
                        className="inline-flex h-10 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-3 text-xs font-medium text-[#183234] hover:border-[#164B4F]"
                      >
                        Profile
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* STEP 3 — SELECT DATE AND TIME */}
      {step === 3 && (
        <section className="rounded-sm border border-[#DCE5E1] bg-white p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5E1] pb-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
                Step 3 of 6 &middot; {rescheduleTargetId ? 'Rescheduling Slot' : 'Appointment Schedule'}
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#183234]">
                Select Date &amp; Time
              </h2>
              {selectedDoctor && (
                <p className="mt-1 text-sm text-[#647775]">
                  {selectedDoctor.name} ({selectedDoctor.specialtyName}) &middot;{' '}
                  {formatLkr(selectedDoctor.consultationFeeLkr)} &middot; Clinic timezone:{' '}
                  <span className="font-medium text-[#183234]">Asia/Colombo (UTC+05:30)</span>
                </p>
              )}
            </div>
            {!rescheduleTargetId && (
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-xs font-medium text-[#164B4F] underline-offset-4 hover:underline"
              >
                &larr; Change Doctor
              </button>
            )}
          </div>

          {!selectedDoctor || !selectedDoctor.isActive ? (
            <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-6 text-sm text-[#647775]">
              The selected clinician is currently unavailable. Please return to Step 2 to pick another doctor.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Calendar */}
              <div className="lg:col-span-6">
                <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#183234]">
                      {monthTitle}
                    </h3>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={isViewingCurrentMonth}
                        onClick={goPrevMonth}
                        aria-label="Previous month"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white text-[#183234] disabled:cursor-not-allowed disabled:opacity-40 hover:border-[#164B4F]"
                      >
                        <ChevronLeftIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={goNextMonth}
                        aria-label="Next month"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white text-[#183234] hover:border-[#164B4F]"
                      >
                        <ChevronRightIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div
                    role="grid"
                    aria-label="Appointment Calendar"
                    className="grid grid-cols-7 gap-1 text-center"
                  >
                    {WEEKDAY_HEADERS.map((wd) => (
                      <div
                        key={wd}
                        className="py-1.5 text-[11px] font-semibold text-[#647775]"
                      >
                        {wd}
                      </div>
                    ))}

                    {monthCells.map((dateStr, idx) => {
                      if (!dateStr) {
                        return <div key={`empty-${idx}`} className="h-11" />;
                      }

                      const dayNum = Number(dateStr.split('-')[2]);
                      const isPast = dateStr < colomboToday;
                      const dayShort = getDayOfWeekForDate(dateStr);
                      const isWorkingDay =
                        selectedDoctor.schedule.workingDays.includes(dayShort);
                      const isDisabled = isPast || !isWorkingDay;
                      const isSelected = selectedDate === dateStr;
                      const isToday = dateStr === colomboToday;

                      return (
                        <button
                          key={dateStr}
                          type="button"
                          disabled={isDisabled}
                          onClick={() => {
                            setSelectedDate(dateStr);
                            setSelectedTime('');
                            setErrorMsg(null);
                          }}
                          aria-pressed={isSelected}
                          aria-label={`${formatColomboDate(dateStr)}${
                            isDisabled ? ' (Unavailable)' : ' (Available)'
                          }`}
                          className={`relative flex h-11 flex-col items-center justify-center rounded-sm border text-xs transition-colors ${
                            isSelected
                              ? 'border-[#164B4F] bg-[#164B4F] font-semibold text-white'
                              : isDisabled
                              ? 'cursor-not-allowed border-transparent bg-transparent text-[#9EB0AC]'
                              : 'border-[#DCE5E1] bg-white font-medium text-[#183234] hover:border-[#164B4F]'
                          }`}
                        >
                          <span>{dayNum}</span>
                          {isToday && (
                            <span
                              className={`text-[9px] leading-none ${
                                isSelected ? 'text-[#E8F1EE]' : 'text-[#164B4F]'
                              }`}
                            >
                              Today
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-4 text-xs text-[#647775]">
                    Scheduled clinic days: <span className="font-medium text-[#183234]">{selectedDoctor.schedule.workingDays.join(', ')}</span>. Past dates and non-clinic days are disabled.
                  </p>
                </div>
              </div>

              {/* Time Slots */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#183234]">
                      Slots for {formatColomboDate(selectedDate)}
                    </h3>
                    <span className="text-xs text-[#647775]">
                      {selectedDoctor.schedule.slotDurationMinutes} min / visit
                    </span>
                  </div>

                  {/* Legend without color-only dependence */}
                  <div className="mb-4 flex flex-wrap gap-3 text-[11px] text-[#647775]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 border border-[#7FA99B] bg-white" aria-hidden="true" />
                      Open
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 bg-[#164B4F]" aria-hidden="true" />
                      Selected
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 border border-[#DCE5E1] bg-[#E8F1EE]" aria-hidden="true" />
                      Booked / Hold / Cutoff
                    </span>
                  </div>

                  {slotsForSelectedDate.length === 0 ? (
                    <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-6 text-sm text-[#647775]">
                      No consultation hours are configured on{' '}
                      <span className="font-medium text-[#183234]">
                        {formatColomboDate(selectedDate)}
                      </span>
                      . Please select a highlighted working day on the calendar.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {slotsForSelectedDate.map((slot) => {
                        const isSelectable =
                          slot.status === 'available' || slot.status === 'selected';
                        const isSelected = slot.status === 'selected';

                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!isSelectable}
                            onClick={() => {
                              setSelectedTime(slot.time);
                              setErrorMsg(null);
                            }}
                            aria-pressed={isSelected}
                            title={slot.reason}
                            className={`flex min-h-[46px] flex-col items-start justify-center rounded-sm border px-3 py-2 text-left transition-colors ${
                              isSelected
                                ? 'border-[#164B4F] bg-[#164B4F] text-white'
                                : isSelectable
                                ? 'border-[#B8CCC5] bg-white text-[#183234] hover:border-[#164B4F]'
                                : 'cursor-not-allowed border-[#DCE5E1] bg-[#E8F1EE] text-[#647775]'
                            }`}
                          >
                            <span
                              className={`font-mono text-xs font-medium ${
                                !isSelectable ? 'line-through' : ''
                              }`}
                            >
                              {slot.label}
                            </span>
                            <span
                              className={`text-[10px] ${
                                isSelected ? 'text-[#E8F1EE]' : 'text-[#647775]'
                              }`}
                            >
                              {isSelected
                                ? 'Selected'
                                : slot.status === 'available'
                                ? `${slot.durationMinutes} min · Open`
                                : slot.status === 'blocked'
                                ? 'Blocked'
                                : slot.status === 'booked'
                                ? 'Booked'
                                : 'Past'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#DCE5E1] pt-5">
                  {!rescheduleTargetId ? (
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex h-11 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-4 text-sm font-medium text-[#183234] hover:border-[#164B4F]"
                    >
                      Back
                    </button>
                  ) : (
                    <Link
                      href="/patient/dashboard"
                      className="inline-flex h-11 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-4 text-sm font-medium text-[#183234]"
                    >
                      Cancel Reschedule
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleContinueFromDateStep}
                    className="inline-flex h-11 items-center justify-center rounded-sm bg-[#164B4F] px-6 text-sm font-medium text-white transition-colors hover:bg-[#103A3D]"
                  >
                    Continue to Details &rarr;
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* STEP 4 — PATIENT DETAILS */}
      {step === 4 && (
        <section className="rounded-sm border border-[#DCE5E1] bg-white p-6 sm:p-8">
          <div className="mb-6 border-b border-[#DCE5E1] pb-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              Step 4 of 6
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-[#183234]">
              Patient Contact Details
            </h2>
            <p className="mt-1 text-sm text-[#647775]">
              Enter demonstration contact details for booking confirmation preview.
            </p>
          </div>

          <div className="mb-6 rounded-sm border border-[#DCE5E1] bg-[#E8F1EE] p-4 text-xs leading-relaxed text-[#183234]">
            <span className="font-semibold">Privacy Notice (Demo Mode):</span> Do not enter real sensitive medical diagnoses, detailed clinical histories, national ID/passport numbers, or medical documents. Browser storage holds fictional preview details only.
          </div>

          <form onSubmit={handleContinueFromDetails} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="bk-name"
                  className="mb-1.5 block text-xs font-semibold text-[#183234]"
                >
                  Full Name *
                </label>
                <input
                  id="bk-name"
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="e.g. Nimali Perera (Demo)"
                  className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3.5 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="bk-email"
                  className="mb-1.5 block text-xs font-semibold text-[#183234]"
                >
                  Email Address *
                </label>
                <input
                  id="bk-email"
                  type="email"
                  required
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  placeholder="e.g. name@lumeramedical.example"
                  className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3.5 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="bk-phone"
                  className="mb-1.5 block text-xs font-semibold text-[#183234]"
                >
                  Contact Phone Number *
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="e.g. +94 77 000 1234"
                  className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3.5 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-[#183234]">
                  Consultation Type *
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['In-Person', 'Video Consultation'] as ConsultationType[]).map(
                    (mode) => {
                      const supported =
                        selectedDoctor?.consultationTypes.includes(mode) ?? false;
                      const active = consultationType === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          disabled={!supported}
                          onClick={() => setConsultationType(mode)}
                          className={`h-11 rounded-sm border px-3 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#164B4F] bg-[#164B4F] text-white'
                              : supported
                              ? 'border-[#DCE5E1] bg-[#F7F8F5] text-[#183234] hover:border-[#164B4F]'
                              : 'cursor-not-allowed border-[#DCE5E1] bg-[#F7F8F5] text-[#9EB0AC]'
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="bk-reason"
                className="mb-1.5 block text-xs font-semibold text-[#183234]"
              >
                Appointment Reason (Optional, Non-Sensitive)
              </label>
              <div className="mb-2.5 flex flex-wrap gap-2">
                {SUGGESTED_REASONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setReason(item)}
                    className={`rounded-sm border px-2.5 py-1 text-xs transition-colors ${
                      reason === item
                        ? 'border-[#164B4F] bg-[#E8F1EE] font-medium text-[#164B4F]'
                        : 'border-[#DCE5E1] bg-[#F7F8F5] text-[#647775] hover:border-[#7FA99B]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <input
                id="bk-reason"
                type="text"
                maxLength={120}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Brief non-sensitive visit category (e.g., Annual check-up)"
                className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3.5 text-sm text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#DCE5E1] pt-5">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex h-11 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-4 text-sm font-medium text-[#183234] hover:border-[#164B4F]"
              >
                &larr; Back to Date &amp; Time
              </button>
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center rounded-sm bg-[#164B4F] px-6 text-sm font-medium text-white transition-colors hover:bg-[#103A3D]"
              >
                Review Appointment &rarr;
              </button>
            </div>
          </form>
        </section>
      )}

      {/* STEP 5 — REVIEW APPOINTMENT */}
      {step === 5 && selectedDoctor && (
        <section className="rounded-sm border border-[#DCE5E1] bg-white p-6 sm:p-8">
          <div className="mb-6 border-b border-[#DCE5E1] pb-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
              Step 5 of 6
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-[#183234]">
              Review Your Appointment Summary
            </h2>
            <p className="mt-1 text-sm text-[#647775]">
              Verify all consultation details before generating your demonstration confirmation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-5">
              <div className="mb-3 flex items-center justify-between border-b border-[#DCE5E1] pb-2.5">
                <h3 className="text-sm font-semibold text-[#183234]">
                  Clinical Appointment
                </h3>
                {!rescheduleTargetId && (
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs font-medium text-[#164B4F] hover:underline"
                  >
                    Edit Schedule
                  </button>
                )}
              </div>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#647775]">Specialty</dt>
                  <dd className="font-medium text-[#183234]">{selectedDoctor.specialtyName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#647775]">Clinician</dt>
                  <dd className="font-medium text-[#183234]">{selectedDoctor.name}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#647775]">Date</dt>
                  <dd className="font-medium text-[#183234]">{formatColomboDate(selectedDate)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#647775]">Time (Asia/Colombo)</dt>
                  <dd className="font-mono font-medium text-[#164B4F]">
                    {slotsForSelectedDate.find((s) => s.time === selectedTime)?.label ?? selectedTime}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#647775]">Format</dt>
                  <dd className="font-medium text-[#183234]">{consultationType}</dd>
                </div>
                <div className="flex justify-between gap-2 border-t border-[#DCE5E1] pt-2.5">
                  <dt className="font-medium text-[#183234]">Consultation Fee</dt>
                  <dd className="font-mono font-semibold text-[#164B4F]">
                    {formatLkr(selectedDoctor.consultationFeeLkr)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-5">
              <div className="mb-3 flex items-center justify-between border-b border-[#DCE5E1] pb-2.5">
                <h3 className="text-sm font-semibold text-[#183234]">
                  Patient Contact Details
                </h3>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="text-xs font-medium text-[#164B4F] hover:underline"
                >
                  Edit Details
                </button>
              </div>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#647775]">Patient Name</dt>
                  <dd className="font-medium text-[#183234]">{patientName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#647775]">Email</dt>
                  <dd className="font-medium text-[#183234]">{patientEmail}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#647775]">Phone</dt>
                  <dd className="font-medium text-[#183234]">{patientPhone}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#647775]">Visit Reason</dt>
                  <dd className="font-medium text-[#183234]">
                    {reason || 'Outpatient Consultation'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-6 rounded-sm border border-[#DCE5E1] bg-[#E8F1EE] p-4 text-xs leading-relaxed text-[#183234]">
            <p className="font-semibold">Demonstration Booking Scope Notice</p>
            <p className="mt-1">
              Confirming creates a local sample appointment inside your browser state only. It prevents duplicate selection within this browser demonstration but does not represent multi-user server locking, payment processing, or a genuine clinical reservation.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE5E1] pt-5">
            <button
              type="button"
              onClick={() => setStep(4)}
              className="inline-flex h-11 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-4 text-sm font-medium text-[#183234] hover:border-[#164B4F]"
            >
              &larr; Edit Patient Details
            </button>
            <button
              type="button"
              onClick={handleConfirmBooking}
              className="inline-flex h-11 items-center justify-center rounded-sm bg-[#164B4F] px-7 text-sm font-medium text-white transition-colors hover:bg-[#103A3D]"
            >
              {rescheduleTargetId
                ? 'Confirm Rescheduled Appointment'
                : 'Confirm Demo Appointment'}
            </button>
          </div>
        </section>
      )}

      {/* STEP 6 — CONFIRMATION */}
      {step === 6 && confirmedAppointment && (
        <section className="space-y-6">
          <div className="rounded-sm border border-[#164B4F] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE5E1] pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#E8F1EE] px-2.5 py-1 text-xs font-semibold text-[#164B4F]">
                  <CheckIcon className="h-3.5 w-3.5" />
                  Demo Booking Logged — Sample Mode
                </span>
                <h2 className="mt-3 text-2xl font-semibold text-[#183234]">
                  {rescheduleTargetId
                    ? 'Your Demonstration Appointment Has Been Rescheduled'
                    : 'Your Demonstration Appointment Is Confirmed'}
                </h2>
                <p className="mt-1 text-sm text-[#647775]">
                  Created in local demonstration mode — this is not a real medical reservation at a live clinic.
                </p>
              </div>
              <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-4 py-3 text-right">
                <p className="text-[11px] font-medium text-[#647775] uppercase">
                  Sample Reference
                </p>
                <p className="mt-0.5 font-mono text-lg font-semibold text-[#164B4F]">
                  {confirmedAppointment.referenceCode}
                </p>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-3.5">
                <dt className="text-xs text-[#647775]">Clinician</dt>
                <dd className="mt-1 font-semibold text-[#183234]">
                  {confirmedAppointment.doctorName}
                </dd>
                <dd className="text-xs text-[#164B4F]">
                  {confirmedAppointment.specialtyName}
                </dd>
              </div>
              <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-3.5">
                <dt className="text-xs text-[#647775]">Date &amp; Time</dt>
                <dd className="mt-1 font-semibold text-[#183234]">
                  {formatColomboDate(confirmedAppointment.date)}
                </dd>
                <dd className="font-mono text-xs text-[#164B4F]">
                  {slotsForSelectedDate.find((s) => s.time === confirmedAppointment.time)?.label ??
                    confirmedAppointment.time}{' '}
                  (Asia/Colombo)
                </dd>
              </div>
              <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-3.5">
                <dt className="text-xs text-[#647775]">Consultation Format</dt>
                <dd className="mt-1 font-semibold text-[#183234]">
                  {confirmedAppointment.consultationType}
                </dd>
                <dd className="text-xs text-[#647775]">
                  {confirmedAppointment.location}
                </dd>
              </div>
              <div className="rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] p-3.5">
                <dt className="text-xs text-[#647775]">Sample Fee (Pay at Clinic)</dt>
                <dd className="mt-1 font-mono font-semibold text-[#183234]">
                  {formatLkr(confirmedAppointment.feeLkr)}
                </dd>
                <dd className="text-xs text-[#647775]">Demo summary only</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/patient/dashboard"
                className="inline-flex h-11 items-center justify-center rounded-sm bg-[#164B4F] px-6 text-sm font-medium text-white transition-colors hover:bg-[#103A3D]"
              >
                View My Appointments
              </Link>
              <button
                type="button"
                onClick={handleStartOver}
                className="inline-flex h-11 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-5 text-sm font-medium text-[#183234] hover:border-[#164B4F]"
              >
                Book Another Appointment
              </button>
            </div>
          </div>

          <NotificationPreviewPanel
            appointment={confirmedAppointment}
            defaultEvent={rescheduleTargetId ? 'Reschedule' : 'Confirmation'}
          />
        </section>
      )}
    </div>
  );
}
