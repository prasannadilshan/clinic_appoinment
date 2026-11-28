'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import { SPECIALTIES } from '@/data/specialties';
import { formatLkr } from '@/lib/booking-logic';
import type { ConsultationType, DayOfWeek, Doctor } from '@/types/clinic';

const ALL_DAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function AdminDoctorsClient() {
  const { doctors, addDoctor, updateDoctor } = useDemoClinic();

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingDoc, setEditingDoc] = useState<Doctor | null>(null);

  // Add form state
  const [newName, setNewName] = useState('');
  const [newSpecSlug, setNewSpecSlug] = useState(SPECIALTIES[0].slug);
  const [newQuals, setNewQuals] = useState('MBBS (Sample), MD Outpatient Care (Demo)');
  const [newExp, setNewExp] = useState(8);
  const [newFee, setNewFee] = useState(4500);
  const [newDays, setNewDays] = useState<DayOfWeek[]>(['Mon', 'Wed', 'Fri']);
  const [newModes, setNewModes] = useState<ConsultationType[]>([
    'In-Person',
    'Video Consultation',
  ]);
  const [newBio, setNewBio] = useState('');

  // Edit form state
  const [editFee, setEditFee] = useState(4500);
  const [editExp, setEditExp] = useState(10);
  const [editDays, setEditDays] = useState<DayOfWeek[]>([]);
  const [editModes, setEditModes] = useState<ConsultationType[]>([]);

  const handleCreateDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim().length < 3 || newDays.length === 0) return;

    const spec =
      SPECIALTIES.find((s) => s.slug === newSpecSlug) ?? SPECIALTIES[0];

    addDoctor({
      name: newName,
      specialtyId: spec.id,
      specialtySlug: spec.slug,
      specialtyName: spec.name,
      qualifications: newQuals,
      experienceYears: newExp,
      consultationFeeLkr: newFee,
      languages: ['English', 'Sinhala'],
      consultationTypes: newModes,
      workingDays: newDays,
      startTime: '09:00',
      endTime: '16:30',
      slotDurationMinutes: spec.typicalVisitDurationMinutes,
      bio: newBio,
    });

    setNewName('');
    setNewBio('');
    setShowAddForm(false);
  };

  const openEdit = (doc: Doctor) => {
    setEditingDoc(doc);
    setEditFee(doc.consultationFeeLkr);
    setEditExp(doc.experienceYears);
    setEditDays([...doc.schedule.workingDays]);
    setEditModes([...doc.consultationTypes]);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDoc || editDays.length === 0) return;

    updateDoctor(editingDoc.id, {
      consultationFeeLkr: editFee,
      experienceYears: editExp,
      consultationTypes: editModes.length > 0 ? editModes : ['In-Person'],
      availabilitySummary: `${editDays.join(', ')} · ${editingDoc.schedule.startTime}–${editingDoc.schedule.endTime}`,
      schedule: {
        ...editingDoc.schedule,
        workingDays: editDays,
      },
    });
    setEditingDoc(null);
  };

  const toggleDayInList = (list: DayOfWeek[], day: DayOfWeek) =>
    list.includes(day)
      ? list.filter((d) => d !== day)
      : ALL_DAYS.filter((d) => list.includes(d) || d === day);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
            Clinician Roster (Sample Data)
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-[#183234]">
            Doctor Management ({doctors.length} Clinicians)
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="inline-flex h-10 items-center justify-center rounded-sm bg-[#164B4F] px-5 text-xs font-medium text-white hover:bg-[#103A3D]"
        >
          {showAddForm ? 'Close Add Form' : '+ Add Sample Doctor'}
        </button>
      </div>

      {/* Add Sample Doctor Form */}
      {showAddForm && (
        <section className="rounded-sm border border-[#164B4F] bg-white p-6">
          <h2 className="text-base font-semibold text-[#183234]">
            Add Fictional Demo Clinician
          </h2>
          <p className="mt-1 text-xs text-[#647775]">
            Adding a doctor immediately makes them selectable in the public Doctor Directory and Booking flow.
          </p>

          <form onSubmit={handleCreateDoctor} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="add-doc-name" className="mb-1 block text-xs font-medium text-[#183234]">
                  Doctor Name *
                </label>
                <input
                  id="add-doc-name"
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Dr. Sample Name"
                  className="h-10 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-xs"
                />
              </div>

              <div>
                <label htmlFor="add-doc-spec" className="mb-1 block text-xs font-medium text-[#183234]">
                  Specialty
                </label>
                <select
                  id="add-doc-spec"
                  value={newSpecSlug}
                  onChange={(e) => setNewSpecSlug(e.target.value)}
                  className="h-10 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-xs"
                >
                  {SPECIALTIES.map((s) => (
                    <option key={s.id} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="add-doc-fee" className="mb-1 block text-xs font-medium text-[#183234]">
                  Fee (LKR)
                </label>
                <input
                  id="add-doc-fee"
                  type="number"
                  min={1000}
                  step={100}
                  value={newFee}
                  onChange={(e) => setNewFee(Number(e.target.value))}
                  className="h-10 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-xs"
                />
              </div>

              <div>
                <label htmlFor="add-doc-exp" className="mb-1 block text-xs font-medium text-[#183234]">
                  Experience (Years)
                </label>
                <input
                  id="add-doc-exp"
                  type="number"
                  min={1}
                  max={50}
                  value={newExp}
                  onChange={(e) => setNewExp(Number(e.target.value))}
                  className="h-10 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="add-doc-quals" className="mb-1 block text-xs font-medium text-[#183234]">
                  Fictional Qualifications
                </label>
                <input
                  id="add-doc-quals"
                  type="text"
                  value={newQuals}
                  onChange={(e) => setNewQuals(e.target.value)}
                  className="h-10 w-full rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-xs"
                />
              </div>
              <div>
                <span className="mb-1 block text-xs font-medium text-[#183234]">
                  Working Days
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_DAYS.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setNewDays((prev) => toggleDayInList(prev, day))}
                      className={`rounded-sm border px-2.5 py-1.5 text-xs ${
                        newDays.includes(day)
                          ? 'border-[#164B4F] bg-[#164B4F] text-white'
                          : 'border-[#DCE5E1] bg-[#F7F8F5] text-[#647775]'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(['In-Person', 'Video Consultation'] as ConsultationType[]).map((mode) => (
                  <label key={mode} className="inline-flex items-center gap-1.5 text-xs text-[#183234]">
                    <input
                      type="checkbox"
                      checked={newModes.includes(mode)}
                      onChange={() =>
                        setNewModes((prev) =>
                          prev.includes(mode)
                            ? prev.filter((m) => m !== mode)
                            : [...prev, mode]
                        )
                      }
                    />
                    {mode}
                  </label>
                ))}
              </div>
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-sm bg-[#164B4F] px-5 text-xs font-medium text-white"
              >
                Save Sample Clinician
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Edit Modal / Inline Card */}
      {editingDoc && (
        <section className="rounded-sm border border-[#164B4F] bg-[#E8F1EE] p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#183234]">
              Edit {editingDoc.name}
            </h2>
            <button
              type="button"
              onClick={() => setEditingDoc(null)}
              className="text-xs font-medium text-[#183234] hover:underline"
            >
              Cancel
            </button>
          </div>
          <form onSubmit={handleSaveEdit} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="ed-fee" className="mb-1 block text-xs font-medium text-[#183234]">
                Consultation Fee (LKR)
              </label>
              <input
                id="ed-fee"
                type="number"
                value={editFee}
                onChange={(e) => setEditFee(Number(e.target.value))}
                className="h-10 w-full rounded-sm border border-[#B8CCC5] bg-white px-3 text-xs"
              />
            </div>
            <div>
              <label htmlFor="ed-exp" className="mb-1 block text-xs font-medium text-[#183234]">
                Experience (Years)
              </label>
              <input
                id="ed-exp"
                type="number"
                value={editExp}
                onChange={(e) => setEditExp(Number(e.target.value))}
                className="h-10 w-full rounded-sm border border-[#B8CCC5] bg-white px-3 text-xs"
              />
            </div>
            <div>
              <span className="mb-1 block text-xs font-medium text-[#183234]">
                Working Days
              </span>
              <div className="flex flex-wrap gap-1">
                {ALL_DAYS.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setEditDays((prev) => toggleDayInList(prev, day))}
                    className={`rounded-sm border px-2 py-1 text-[11px] ${
                      editDays.includes(day)
                        ? 'border-[#164B4F] bg-[#164B4F] text-white'
                        : 'border-[#DCE5E1] bg-white text-[#647775]'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-3">
              <div className="flex gap-4">
                {(['In-Person', 'Video Consultation'] as ConsultationType[]).map((mode) => (
                  <label key={mode} className="inline-flex items-center gap-1.5 text-xs text-[#183234]">
                    <input
                      type="checkbox"
                      checked={editModes.includes(mode)}
                      onChange={() =>
                        setEditModes((prev) =>
                          prev.includes(mode)
                            ? prev.filter((m) => m !== mode)
                            : [...prev, mode]
                        )
                      }
                    />
                    {mode}
                  </label>
                ))}
              </div>
              <button
                type="submit"
                className="inline-flex h-9 items-center justify-center rounded-sm bg-[#164B4F] px-5 text-xs font-medium text-white"
              >
                Update Clinician
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Doctors List Table */}
      <div className="overflow-hidden rounded-sm border border-[#DCE5E1] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE5E1] bg-[#F7F8F5] text-[11px] font-semibold text-[#647775] uppercase">
                <th className="px-4 py-3">Clinician</th>
                <th className="px-4 py-3">Specialty</th>
                <th className="px-4 py-3">Working Days</th>
                <th className="px-4 py-3">Fee</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE5E1]">
              {doctors.map((doc) => (
                <tr key={doc.id} className={!doc.isActive ? 'bg-[#F7F8F5]/70 opacity-75' : ''}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-sm border border-[#DCE5E1]">
                        <Image
                          src={doc.portraitUrl}
                          alt={doc.portraitAlt}
                          fill
                          sizes="40px"
                          className="object-cover object-top"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-[#183234]">{doc.name}</p>
                        <p className="text-[11px] text-[#647775]">
                          {doc.experienceYears} yrs exp &middot; {doc.consultationTypes.join(', ')}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-[#164B4F]">{doc.specialtyName}</td>
                  <td className="px-4 py-3 text-[#183234]">{doc.schedule.workingDays.join(', ')}</td>
                  <td className="px-4 py-3 font-mono font-medium text-[#183234]">
                    {formatLkr(doc.consultationFeeLkr)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center rounded-sm border px-2 py-0.5 text-[11px] font-medium ${
                        doc.isActive
                          ? 'border-[#B4CCC4] bg-[#E8F1EE] text-[#164B4F]'
                          : 'border-[#DCE5E1] bg-[#F7F8F5] text-[#647775]'
                      }`}
                    >
                      {doc.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(doc)}
                        className="rounded-sm border border-[#DCE5E1] bg-white px-2.5 py-1 text-[11px] font-medium text-[#183234] hover:border-[#164B4F]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateDoctor(doc.id, { isActive: !doc.isActive })
                        }
                        className={`rounded-sm border px-2.5 py-1 text-[11px] font-medium ${
                          doc.isActive
                            ? 'border-[#E6C0C0] bg-[#FBECEC] text-[#842C2C]'
                            : 'border-[#164B4F] bg-[#164B4F] text-white'
                        }`}
                      >
                        {doc.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
