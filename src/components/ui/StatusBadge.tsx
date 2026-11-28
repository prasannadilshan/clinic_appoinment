import React from 'react';
import type { AppointmentStatus } from '@/types/clinic';

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  Confirmed: 'bg-[#E1F2E4] text-[#2E7D5B] border-[#A7D3B1]',
  Pending: 'bg-[#FBF4E4] text-[#785212] border-[#E4D1A7]',
  Completed: 'bg-[#EDF2F4] text-[#28424F] border-[#CAD6DC]',
  Cancelled: 'bg-[#FBECEC] text-[#842C2C] border-[#E6C0C0]',
};

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 text-xs font-medium tracking-wide ${STATUS_STYLES[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'Confirmed'
            ? 'bg-[#2E7D5B]'
            : status === 'Pending'
            ? 'bg-[#946618]'
            : status === 'Completed'
            ? 'bg-[#466370]'
            : 'bg-[#A13636]'
        }`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
