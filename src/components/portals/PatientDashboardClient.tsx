'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import {
  addDaysToDate,
  formatColomboDate,
  formatLkr,
  formatSlotTime12h,
  getColomboToday,
  getDoctorSlotsForDate,
} from '@/lib/booking-logic';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { NotificationPreviewPanel } from '@/components/ui/NotificationPreviewPanel';
import { CalendarIcon, ResetIcon } from '@/components/ui/Icons';
import type { Appointment, NotificationPreview } from '@/types/clinic';

interface PatientDashboardClientProps {
  oauthUser: {
    name?: string | null;
    email?: string | null;
  } | null;
}

export function PatientDashboardClient({ oauthUser }: PatientDashboardClientProps) {
  const {
    appointments,
    doctors,
    blockedSlots,
    patients,
    updateAppointmentStatus,
    rescheduleAppointment,
    resetDemoData,
  } = useDemoClinic();

  const colomboToday = getColomboToday();
  const demoPatient = patients[0];

  const oauthEmail = oauthUser?.email?.toLowerCase() ?? null;

  // Show appointments created during this browser session OR assigned to the demo patient profile
  const patientAppointments = useMemo(() => {
    return appointments
      .filter(
        (a) =>
          a.patientId === 'pat-demo-1' ||
          a.id.startsWith('apt-demo-') ||
          (oauthEmail !== null && a.patientEmail.toLowerCase() === oauthEmail)
      )
      .sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));
  }, [appointments, oauthEmail]);

  const upcomingAppointments = useMemo(
    () =>
      patientAppointments.filter(
        (a) =>
          a.date >= colomboToday &&
          (a.status === 'Confirmed' || a.status === 'Pending')
      ),
    [colomboToday, patientAppointments]
  );

  const pastAppointments = useMemo(
    () =>
      patientAppointments.filter(
        (a) =>
          a.date < colomboToday ||
          a.status === 'Completed' ||
          a.status === 'Cancelled'
      ),
    [colomboToday, patientAppointments]
  );

  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [rescheduleApt, setRescheduleApt] = useState<Appointment | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState<string>(
    addDaysToDate(colomboToday, 1)
  );
  const [rescheduleTime, setRescheduleTime] = useState<string>('');
  const [rescheduleError, setRescheduleError] = useState<string | null>(null);
  const [previewTarget, setPreviewTarget] = useState<{
    appointment: Appointment;
    event: NotificationPreview['eventType'];
  } | null>(null);

  const rescheduleDoctor = useMemo(
    () =>
      rescheduleApt
        ? doctors.find((d) => d.id === rescheduleApt.doctorId)
        : undefined,
    [doctors, rescheduleApt]
  );

  const rescheduleSlots = useMemo(() => {
    if (!rescheduleDoctor || !rescheduleApt) return [];
    return getDoctorSlotsForDate({
      doctor: rescheduleDoctor,
      date: rescheduleDate,
      appointments,
      blockedSlots,
      selectedTime: rescheduleTime,
      ignoreAppointmentId: rescheduleApt.id,
    });
  }, [
    appointments,
    blockedSlots,
    rescheduleApt,
    rescheduleDate,
    rescheduleDoctor,
    rescheduleTime,
  ]);

  const openReschedule = (apt: Appointment) => {
    setRescheduleApt(apt);
    setRescheduleDate(
      apt.date >= colomboToday ? apt.date : addDaysToDate(colomboToday, 1)
    );
    setRescheduleTime('');
    setRescheduleError(null);
  };

  const handleConfirmReschedule = () => {
    if (!rescheduleApt) return;
    if (!rescheduleTime) {
      setRescheduleError('Please select a new available time slot.');
      return;
    }
    const res = rescheduleAppointment(
      rescheduleApt.id,
      rescheduleDate,
      rescheduleTime
    );
    if (!res.ok) {
      setRescheduleError(res.error);
      return;
    }
    setPreviewTarget({ appointment: res.appointment, event: 'Reschedule' });
    setRescheduleApt(null);
  };

  const handleCancel = (apt: Appointment) => {
    updateAppointmentStatus(apt.id, 'Cancelled');
    setPreviewTarget({
      appointment: { ...apt, status: 'Cancelled' },
      event: 'Cancellation',
    });
  };

  const displayList =
    activeTab === 'upcoming' ? upcomingAppointments : pastAppointments;

  return (
    <div className="space-y-8">
      {/* Header Welcome Card */}
      <div className="rounded-sm border border-[#DCE5E1] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-sm bg-[#E8F1EE] px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#164B4F] uppercase">
              {oauthUser
                ? 'OAuth Signed-In View + Demo Sample Appointments'
                : 'Demo Patient Preview — Fictional Sample Records Only'}
            </span>
            <h1 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#183234] sm:text-3xl">
              Welcome, {oauthUser?.name ?? demoPatient?.name ?? 'Demo Patient'}
            </h1>
            <p className="mt-1 text-sm text-[#647775]">
              All schedules, references, and notifications shown here are non-sensitive fictional demonstration data in Asia/Colombo time. No real patient health records are stored or accessed.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/appointments/book"
              className="inline-flex h-10 items-center justify-center rounded-sm bg-[#164B4F] px-5 text-xs font-medium text-white hover:bg-[#103A3D]"
            >
              + Book New Appointment
            </Link>
            <Link
              href="/doctors"
              className="inline-flex h-10 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-4 text-xs font-medium text-[#183234] hover:border-[#164B4F]"
            >
              Doctor Directory
            </Link>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3.5 text-xs font-medium text-[#183234] hover:border-[#164B4F]"
            >
              <ResetIcon className="h-3.5 w-3.5" />
              Reset Demo
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Appointments Main Column */}
        <div className="space-y-6 lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#DCE5E1] pb-3">
            <div className="flex gap-2" role="tablist" aria-label="Patient appointment sections">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'upcoming'}
                onClick={() => setActiveTab('upcoming')}
                className={`rounded-sm px-4 py-2 text-xs font-semibold transition-colors ${
                  activeTab === 'upcoming'
                    ? 'bg-[#164B4F] text-white'
                    : 'border border-[#DCE5E1] bg-white text-[#183234] hover:border-[#164B4F]'
                }`}
              >
                Upcoming Appointments ({upcomingAppointments.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'past'}
                onClick={() => setActiveTab('past')}
                className={`rounded-sm px-4 py-2 text-xs font-semibold transition-colors ${
                  activeTab === 'past'
                    ? 'bg-[#164B4F] text-white'
                    : 'border border-[#DCE5E1] bg-white text-[#183234] hover:border-[#164B4F]'
                }`}
              >
                Past &amp; Cancelled ({pastAppointments.length})
              </button>
            </div>
          </div>

          {displayList.length === 0 ? (
            <div className="rounded-sm border border-[#DCE5E1] bg-white p-8 text-center">
              <p className="text-sm font-medium text-[#183234]">
                No {activeTab} demo appointments currently in your list.
              </p>
              <Link
                href="/appointments/book"
                className="mt-4 inline-flex h-10 items-center justify-center rounded-sm bg-[#164B4F] px-5 text-xs font-medium text-white"
              >
                Book a Demo Consultation
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {displayList.map((apt) => {
                const canModify =
                  apt.date >= colomboToday &&
                  (apt.status === 'Confirmed' || apt.status === 'Pending');

                return (
                  <article
                    key={apt.id}
                    className="rounded-sm border border-[#DCE5E1] bg-white p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DCE5E1] pb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-medium text-[#647775]">
                            {apt.referenceCode}
                          </span>
                          <StatusBadge status={apt.status} />
                        </div>
                        <h2 className="mt-2 text-lg font-semibold text-[#183234]">
                          {apt.doctorName}
                        </h2>
                        <p className="text-xs font-medium text-[#164B4F]">
                          {apt.specialtyName}
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="text-sm font-semibold text-[#183234]">
                          {formatColomboDate(apt.date)}
                        </p>
                        <p className="font-mono text-xs font-medium text-[#164B4F]">
                          {formatSlotTime12h(apt.time)} (Asia/Colombo)
                        </p>
                        <p className="mt-1 font-mono text-xs text-[#647775]">
                          {formatLkr(apt.feeLkr)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-2 text-xs text-[#647775] sm:grid-cols-2">
                      <p>
                        <span className="font-medium text-[#183234]">Format:</span>{' '}
                        {apt.consultationType}
                      </p>
                      <p>
                        <span className="font-medium text-[#183234]">Location:</span>{' '}
                        {apt.location}
                      </p>
                      {apt.reason && (
                        <p className="sm:col-span-2">
                          <span className="font-medium text-[#183234]">Note:</span>{' '}
                          {apt.reason}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE5E1] pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewTarget({
                            appointment: apt,
                            event:
                              apt.status === 'Cancelled'
                                ? 'Cancellation'
                                : 'Confirmation',
                          })
                        }
                        className="text-xs font-medium text-[#164B4F] underline-offset-4 hover:underline"
                      >
                        Preview Email / SMS Notifications
                      </button>

                      {canModify && (
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => openReschedule(apt)}
                            className="inline-flex h-9 items-center justify-center rounded-sm border border-[#164B4F] bg-white px-3.5 text-xs font-medium text-[#164B4F] hover:bg-[#E8F1EE]"
                          >
                            Reschedule
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCancel(apt)}
                            className="inline-flex h-9 items-center justify-center rounded-sm border border-[#E6C0C0] bg-[#FBECEC] px-3.5 text-xs font-medium text-[#842C2C] hover:border-[#842C2C]"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Inline Reschedule Panel */}
          {rescheduleApt && (
            <section
              aria-label="Reschedule Appointment"
              className="rounded-sm border border-[#164B4F] bg-white p-6"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#DCE5E1] pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#164B4F] uppercase">
                    Reschedule Demo Appointment
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-[#183234]">
                    {rescheduleApt.doctorName} ({rescheduleApt.referenceCode})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setRescheduleApt(null)}
                  className="text-xs font-medium text-[#647775] hover:text-[#183234]"
                >
                  Close
                </button>
              </div>

              {rescheduleError && (
                <div
                  role="alert"
                  className="mt-4 rounded-sm border border-[#D8A4A4] bg-[#FBECEC] px-3 py-2 text-xs text-[#842C2C]"
                >
                  {rescheduleError}
                </div>
              )}

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pat-resched-date"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#183234]"
                  >
                    <CalendarIcon className="h-3.5 w-3.5 text-[#164B4F]" />
                    Select New Date
                  </label>
                  <input
                    id="pat-resched-date"
                    type="date"
                    min={colomboToday}
                    value={rescheduleDate}
                    onChange={(e) => {
                      if (e.target.value) {
                        setRescheduleDate(e.target.value);
                        setRescheduleTime('');
                        setRescheduleError(null);
                      }
                    }}
                    className="h-11 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-sm text-[#183234]"
                  />
                </div>

                <div>
                  <p className="mb-1.5 text-xs font-semibold text-[#183234]">
                    Clinician Working Days
                  </p>
                  <p className="flex h-11 items-center rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-xs text-[#647775]">
                    {rescheduleDoctor?.schedule.workingDays.join(', ') ?? 'Mon–Fri'} (Asia/Colombo)
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold text-[#183234]">
                  Available Slots on {formatColomboDate(rescheduleDate)}
                </p>
                {rescheduleSlots.length === 0 ? (
                  <p className="text-xs text-[#647775]">
                    Clinician is not scheduled on this day. Please choose a working day above.
                  </p>
                ) : (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {rescheduleSlots.map((slot) => {
                      const open =
                        slot.status === 'available' || slot.status === 'selected';
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!open}
                          onClick={() => setRescheduleTime(slot.time)}
                          className={`rounded-sm border px-2.5 py-2 font-mono text-xs ${
                            slot.status === 'selected'
                              ? 'border-[#164B4F] bg-[#164B4F] font-semibold text-white'
                              : open
                              ? 'border-[#B8CCC5] bg-white text-[#183234] hover:border-[#164B4F]'
                              : 'cursor-not-allowed border-[#DCE5E1] bg-[#E8F1EE] text-[#647775] line-through'
                          }`}
                        >
                          {slot.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="mt-5 flex justify-end gap-2.5 border-t border-[#DCE5E1] pt-4">
                <button
                  type="button"
                  onClick={() => setRescheduleApt(null)}
                  className="inline-flex h-10 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-4 text-xs font-medium text-[#183234]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReschedule}
                  className="inline-flex h-10 items-center justify-center rounded-sm bg-[#164B4F] px-5 text-xs font-medium text-white hover:bg-[#103A3D]"
                >
                  Save New Time
                </button>
              </div>
            </section>
          )}

          {previewTarget && (
            <NotificationPreviewPanel
              appointment={previewTarget.appointment}
              defaultEvent={previewTarget.event}
            />
          )}
        </div>

        {/* Right Sidebar Info */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-sm border border-[#DCE5E1] bg-white p-5">
            <h2 className="text-sm font-semibold text-[#183234]">
              Demo Patient Profile (Non-Sensitive)
            </h2>
            <dl className="mt-4 space-y-2.5 text-xs">
              <div>
                <dt className="text-[#647775]">Display Name</dt>
                <dd className="font-medium text-[#183234]">
                  {oauthUser?.name ?? demoPatient?.name}
                </dd>
              </div>
              <div>
                <dt className="text-[#647775]">Demo Email</dt>
                <dd className="font-medium text-[#183234]">
                  {oauthUser?.email ?? demoPatient?.email}
                </dd>
              </div>
              <div>
                <dt className="text-[#647775]">Sample Phone</dt>
                <dd className="font-mono font-medium text-[#183234]">
                  {demoPatient?.phone}
                </dd>
              </div>
              <div>
                <dt className="text-[#647775]">Preferred Location</dt>
                <dd className="font-medium text-[#183234]">
                  {demoPatient?.preferredLocation}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-sm border border-[#DCE5E1] bg-[#E8F1EE] p-5 text-xs leading-relaxed text-[#183234]">
            <h2 className="font-semibold">Clinic Support &amp; Urgent Care</h2>
            <p className="mt-1.5">
              For planned changes, reschedule directly above. In a medical emergency, call Sri Lanka 1990 Suwa Seriya or go straight to your nearest emergency treatment unit.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-block font-semibold text-[#164B4F] underline-offset-4 hover:underline"
            >
              Clinic Contact Details &rarr;
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
