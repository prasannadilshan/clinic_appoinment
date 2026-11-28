'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import { formatLkr, getNextAvailableSlot } from '@/lib/booking-logic';
import type { Doctor } from '@/types/clinic';

interface DoctorCardProps {
  doctor: Doctor;
  compact?: boolean;
}

export function DoctorCard({ doctor, compact = false }: DoctorCardProps) {
  const { appointments, blockedSlots } = useDemoClinic();
  const nextSlot = getNextAvailableSlot({
    doctor,
    appointments,
    blockedSlots,
  });

  return (
    <article className="flex flex-col overflow-hidden rounded-sm border border-[#C7E0CC] bg-white transition-colors hover:border-[#74C69D]">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E1F2E4]">
        <Image
          src={doctor.portraitUrl}
          alt={doctor.portraitAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs font-semibold tracking-[0.1em] text-[#2E7D5B] uppercase">
            {doctor.specialtyName}
          </p>
          <span className="font-mono text-xs font-medium text-[#163626]">
            {formatLkr(doctor.consultationFeeLkr)}
          </span>
        </div>

        <h3 className="mt-1.5 text-lg font-semibold leading-snug text-[#163626]">
          <Link href={`/doctors/${doctor.slug}`} className="hover:text-[#2E7D5B]">
            {doctor.name}
          </Link>
        </h3>

        <p className="mt-1 text-xs leading-relaxed text-[#4C6B5B]">
          {doctor.qualifications}
        </p>

        <div className="mt-4 space-y-1.5 border-t border-[#C7E0CC] pt-3.5 text-xs text-[#4C6B5B]">
          <p>
            <span className="font-medium text-[#163626]">Experience:</span>{' '}
            {doctor.experienceYears} years (Sample)
          </p>
          {!compact && (
            <p>
              <span className="font-medium text-[#163626]">Consultation:</span>{' '}
              {doctor.consultationTypes.join(' · ')}
            </p>
          )}
          <p>
            <span className="font-medium text-[#163626]">Next Available:</span>{' '}
            {nextSlot ? (
              <span className="font-medium text-[#2E7D5B]">{nextSlot.label}</span>
            ) : (
              <span>{doctor.availabilitySummary}</span>
            )}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 pt-1">
          <Link
            href={`/doctors/${doctor.slug}`}
            className="inline-flex h-10 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white px-3 text-xs font-medium text-[#163626] transition-colors hover:border-[#2E7D5B] hover:text-[#2E7D5B]"
          >
            View Profile
          </Link>
          <Link
            href={`/appointments/book?specialty=${doctor.specialtySlug}&doctor=${doctor.slug}`}
            className="inline-flex h-10 items-center justify-center rounded-sm bg-[#2E7D5B] px-3 text-xs font-medium text-white transition-colors hover:bg-[#236247]"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </article>
  );
}
