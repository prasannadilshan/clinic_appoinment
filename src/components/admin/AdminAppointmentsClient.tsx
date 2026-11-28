'use client';

import React, { useMemo, useState } from 'react';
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
import { SearchIcon } from '@/components/ui/Icons';
import type { Appointment, AppointmentStatus } from '@/types/clinic';

const STATUS_OPTIONS: ('All' | AppointmentStatus)[] = [
  'All',
  'Confirmed',
  'Pending',
  'Completed',
  'Cancelled',
];

export function AdminAppointmentsClient() {
  const {
    appointments,
    doctors,
    blockedSlots,
    updateAppointmentStatus,
    rescheduleAppointment,
  } = useDemoClinic();

  const today = getColomboToday();
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [doctorFilter, setDoctorFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'All' | AppointmentStatus>('All');
  const [selectedAptId, setSelectedAptId] = useState<string | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState(addDaysToDate(today, 1));
  const [rescheduleTime, setRescheduleTime] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return appointments
      .filter((a) => {
        if (q) {
          const hay = `${a.referenceCode} ${a.patientName} ${a.doctorName} ${a.specialtyName}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        if (dateFilter && a.date !== dateFilter) return false;
        if (doctorFilter !== 'all' && a.doctorId !== doctorFilter) return false;
        if (statusFilter !== 'All' && a.status !== statusFilter) return false;
        return true;
      })
      .sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));
  }, [appointments, dateFilter, doctorFilter, search, statusFilter]);

  const selectedApt: Appointment | undefined = useMemo(
    () => appointments.find((a) => a.id === selectedAptId),
    [appointments, selectedAptId]
  );

  const selectedDoctor = useMemo(
    () =>
      selectedApt
        ? doctors.find((d) => d.id === selectedApt.doctorId)
        : undefined,
    [doctors, selectedApt]
  );

  const availableSlotsForReschedule = useMemo(() => {
    if (!selectedDoctor || !selectedApt) return [];
    return getDoctorSlotsForDate({
      doctor: selectedDoctor,
      date: rescheduleDate,
      appointments,
      blockedSlots,
      selectedTime: rescheduleTime,
      ignoreAppointmentId: selectedApt.id,
    });
  }, [
    appointments,
    blockedSlots,
    rescheduleDate,
    rescheduleTime,
    selectedApt,
    selectedDoctor,
  ]);

  const handleOpenDetail = (apt: Appointment) => {
    setSelectedAptId(apt.id);
    setRescheduleDate(apt.date >= today ? apt.date : addDaysToDate(today, 1));
    setRescheduleTime('');
    setActionError(null);
  };

  const handleAdminReschedule = () => {
    if (!selectedApt || !rescheduleTime) {
      setActionError('Select an available slot first.');
      return;
    }
    const res = rescheduleAppointment(
      selectedApt.id,
      rescheduleDate,
      rescheduleTime
    );
    if (!res.ok) {
      setActionError(res.error);
      return;
    }
    setActionError(null);
    setRescheduleTime('');
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
          Appointment Management (Demo State)
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-[#183234]">
          All Clinic Appointments ({filtered.length})
        </h1>
      </div>

      {/* Filters */}
      <section className="rounded-sm border border-[#DCE5E1] bg-white p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <label htmlFor="adm-apt-search" className="mb-1 block text-xs font-medium text-[#183234]">
              Search Reference, Patient, or Doctor
            </label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#647775]" />
              <input
                id="adm-apt-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="LM-2026-... or patient name"
                className="h-10 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] pl-9 pr-3 text-xs text-[#183234] focus:border-[#164B4F] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="adm-apt-doc" className="mb-1 block text-xs font-medium text-[#183234]">
              Filter by Doctor
            </label>
            <select
              id="adm-apt-doc"
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
              className="h-10 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-xs text-[#183234]"
            >
              <option value="all">All Clinicians</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="adm-apt-status" className="mb-1 block text-xs font-medium text-[#183234]">
              Status
            </label>
            <select
              id="adm-apt-status"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'All' | AppointmentStatus)
              }
              className="h-10 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-xs text-[#183234]"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="adm-apt-date" className="mb-1 block text-xs font-medium text-[#183234]">
              Filter by Date
            </label>
            <div className="flex gap-2">
              <input
                id="adm-apt-date"
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="h-10 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-xs text-[#183234]"
              />
              {(dateFilter || search || doctorFilter !== 'all' || statusFilter !== 'All') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setDateFilter('');
                    setDoctorFilter('all');
                    setStatusFilter('All');
                  }}
                  className="shrink-0 rounded-sm border border-[#DCE5E1] bg-white px-3 text-xs font-medium text-[#164B4F] hover:border-[#164B4F]"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Table / Cards List */}
        <section className={selectedApt ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <div className="overflow-hidden rounded-sm border border-[#DCE5E1] bg-white">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#647775]">
                No sample appointments match the selected filters.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#DCE5E1] bg-[#F7F8F5] text-[11px] font-semibold text-[#647775] uppercase">
                      <th className="px-4 py-3">Ref / Date</th>
                      <th className="px-4 py-3">Patient (Demo)</th>
                      <th className="px-4 py-3">Clinician</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DCE5E1]">
                    {filtered.map((apt) => (
                      <tr
                        key={apt.id}
                        className={
                          selectedAptId === apt.id ? 'bg-[#E8F1EE]/50' : 'hover:bg-[#F7F8F5]'
                        }
                      >
                        <td className="px-4 py-3">
                          <p className="font-mono font-semibold text-[#164B4F]">
                            {apt.referenceCode}
                          </p>
                          <p className="mt-0.5 text-[#183234]">
                            {formatColomboDate(apt.date)} &middot;{' '}
                            <span className="font-mono">{formatSlotTime12h(apt.time)}</span>
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-[#183234]">{apt.patientName}</p>
                          <p className="text-[11px] text-[#647775]">{apt.consultationType}</p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-[#183234]">{apt.doctorName}</p>
                          <p className="text-[11px] text-[#647775]">{apt.specialtyName}</p>
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={apt.status} />
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex flex-wrap justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleOpenDetail(apt)}
                              className="rounded-sm border border-[#DCE5E1] bg-white px-2.5 py-1 text-[11px] font-medium text-[#183234] hover:border-[#164B4F]"
                            >
                              Manage
                            </button>
                            {apt.status === 'Pending' && (
                              <button
                                type="button"
                                onClick={() => updateAppointmentStatus(apt.id, 'Confirmed')}
                                className="rounded-sm bg-[#164B4F] px-2.5 py-1 text-[11px] font-medium text-white"
                              >
                                Confirm
                              </button>
                            )}
                            {apt.status !== 'Cancelled' && apt.status !== 'Completed' && (
                              <button
                                type="button"
                                onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                                className="rounded-sm border border-[#E6C0C0] bg-[#FBECEC] px-2.5 py-1 text-[11px] font-medium text-[#842C2C]"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Detail & Reschedule Drawer */}
        {selectedApt && (
          <aside
            aria-label="Appointment Details"
            className="rounded-sm border border-[#164B4F] bg-white p-5 lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-2 border-b border-[#DCE5E1] pb-3">
              <div>
                <p className="font-mono text-xs font-semibold text-[#164B4F]">
                  {selectedApt.referenceCode}
                </p>
                <h2 className="mt-0.5 text-lg font-semibold text-[#183234]">
                  {selectedApt.patientName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAptId(null)}
                className="text-xs font-medium text-[#647775] hover:text-[#183234]"
              >
                Close
              </button>
            </div>

            <dl className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <dt className="text-[#647775]">Status</dt>
                <dd><StatusBadge status={selectedApt.status} /></dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#647775]">Clinician</dt>
                <dd className="font-medium text-[#183234]">{selectedApt.doctorName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#647775]">Current Slot</dt>
                <dd className="font-mono font-medium text-[#183234]">
                  {formatColomboDate(selectedApt.date)} · {formatSlotTime12h(selectedApt.time)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#647775]">Contact</dt>
                <dd className="text-[#183234]">{selectedApt.patientPhone}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#647775]">Fee (Sample)</dt>
                <dd className="font-mono font-medium text-[#183234]">{formatLkr(selectedApt.feeLkr)}</dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-[#DCE5E1] pt-4">
              {(['Confirmed', 'Completed', 'Cancelled'] as AppointmentStatus[]).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    disabled={selectedApt.status === st}
                    onClick={() => updateAppointmentStatus(selectedApt.id, st)}
                    className={`rounded-sm border px-3 py-1.5 text-xs font-medium ${
                      selectedApt.status === st
                        ? 'cursor-not-allowed border-[#DCE5E1] bg-[#F7F8F5] text-[#647775]'
                        : 'border-[#164B4F] bg-white text-[#164B4F] hover:bg-[#E8F1EE]'
                    }`}
                  >
                    Mark {st}
                  </button>
                )
              )}
            </div>

            <div className="mt-5 border-t border-[#DCE5E1] pt-4">
              <h3 className="text-xs font-semibold text-[#183234] uppercase">
                Reschedule Appointment
              </h3>
              {actionError && (
                <p className="mt-2 text-xs text-[#842C2C]">{actionError}</p>
              )}
              <div className="mt-3">
                <label htmlFor="adm-resched-date" className="mb-1 block text-xs text-[#647775]">
                  New Date (Asia/Colombo)
                </label>
                <input
                  id="adm-resched-date"
                  type="date"
                  min={today}
                  value={rescheduleDate}
                  onChange={(e) => {
                    if (e.target.value) {
                      setRescheduleDate(e.target.value);
                      setRescheduleTime('');
                    }
                  }}
                  className="h-9 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-2.5 text-xs text-[#183234]"
                />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {availableSlotsForReschedule.length === 0 ? (
                  <p className="col-span-3 text-xs text-[#647775]">
                    Clinician is off on this day.
                  </p>
                ) : (
                  availableSlotsForReschedule.map((slot) => {
                    const open =
                      slot.status === 'available' || slot.status === 'selected';
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        disabled={!open}
                        onClick={() => setRescheduleTime(slot.time)}
                        className={`rounded-sm border px-2 py-1.5 font-mono text-[11px] ${
                          slot.status === 'selected'
                            ? 'border-[#164B4F] bg-[#164B4F] text-white'
                            : open
                            ? 'border-[#B8CCC5] bg-white text-[#183234]'
                            : 'cursor-not-allowed border-[#DCE5E1] bg-[#E8F1EE] text-[#647775] line-through'
                        }`}
                      >
                        {slot.label}
                      </button>
                    );
                  })
                )}
              </div>

              <button
                type="button"
                onClick={handleAdminReschedule}
                className="mt-4 inline-flex h-9 w-full items-center justify-center rounded-sm bg-[#164B4F] text-xs font-medium text-white hover:bg-[#103A3D]"
              >
                Apply Reschedule
              </button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
