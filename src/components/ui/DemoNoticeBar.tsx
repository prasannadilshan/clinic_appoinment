'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import { ResetIcon } from './Icons';

export function DemoNoticeBar() {
  const { resetDemoData } = useDemoClinic();
  const [resetToast, setResetToast] = useState(false);

  const handleReset = () => {
    resetDemoData();
    setResetToast(true);
    setTimeout(() => setResetToast(false), 2600);
  };

  return (
    <div className="border-b border-[#DCE5E1] bg-[#E8F1EE] text-[#183234]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center rounded-sm bg-[#164B4F] px-2 py-0.5 text-[11px] font-semibold tracking-wider text-white uppercase">
            Demo Website — Sample Data Only
          </span>
          <span className="text-[#183234]">
            Fictional clinic records in <span className="font-medium">Asia/Colombo</span> time. Not for medical emergencies or real bookings.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <nav aria-label="Demo Workspace Switcher" className="flex items-center gap-3 text-xs font-medium">
            <Link href="/patient/dashboard" className="text-[#164B4F] underline-offset-4 hover:underline">
              Patient Portal
            </Link>
            <span className="text-[#7FA99B]" aria-hidden="true">/</span>
            <Link href="/doctor/dashboard" className="text-[#164B4F] underline-offset-4 hover:underline">
              Doctor View
            </Link>
            <span className="text-[#7FA99B]" aria-hidden="true">/</span>
            <Link href="/admin" className="text-[#164B4F] underline-offset-4 hover:underline">
              Admin System
            </Link>
          </nav>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#B8CCC5] bg-white px-2.5 py-1 text-[11px] font-medium text-[#183234] transition-colors hover:border-[#164B4F] hover:text-[#164B4F]"
            title="Restore initial sample appointments, doctors, and schedules"
          >
            <ResetIcon className="h-3 w-3" />
            {resetToast ? 'Demo Reset' : 'Reset Demo Data'}
          </button>
        </div>
      </div>
    </div>
  );
}
