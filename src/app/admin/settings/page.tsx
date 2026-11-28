'use client';

import React from 'react';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import { CLINIC_INFO } from '@/data/clinic';
import { NotificationPreviewPanel } from '@/components/ui/NotificationPreviewPanel';
import { ResetIcon } from '@/components/ui/Icons';

export default function AdminSettingsPage() {
  const { appointments, resetDemoData } = useDemoClinic();
  const sampleAppointment = appointments[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
            Clinic Configuration &amp; Architecture
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-[#163626]">
            Demo Settings &amp; Backend Integration Notes
          </h1>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex h-10 items-center gap-2 rounded-sm bg-[#2E7D5B] px-4 text-xs font-medium text-white hover:bg-[#236247]"
        >
          <ResetIcon className="h-3.5 w-3.5" />
          Restore Initial Demo State
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-sm border border-[#C7E0CC] bg-white p-5">
          <h2 className="text-sm font-semibold text-[#163626]">
            Regional &amp; Scheduling Defaults
          </h2>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between border-b border-[#C7E0CC] pb-2">
              <dt className="text-[#4C6B5B]">Clinic Brand (Fictional)</dt>
              <dd className="font-medium text-[#163626]">{CLINIC_INFO.name}</dd>
            </div>
            <div className="flex justify-between border-b border-[#C7E0CC] pb-2">
              <dt className="text-[#4C6B5B]">Default Clinic Timezone</dt>
              <dd className="font-mono font-medium text-[#2E7D5B]">{CLINIC_INFO.timezone} (UTC+05:30)</dd>
            </div>
            <div className="flex justify-between border-b border-[#C7E0CC] pb-2">
              <dt className="text-[#4C6B5B]">Fee Formatting</dt>
              <dd className="font-mono font-medium text-[#163626]">{CLINIC_INFO.currency} (Sri Lankan Rupee)</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#4C6B5B]">Demo State Persistence</dt>
              <dd className="text-[#163626]">Non-sensitive localStorage only</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-sm border border-[#C7E0CC] bg-white p-5">
          <h2 className="text-sm font-semibold text-[#163626]">
            Production Backend Upgrade Path
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#4C6B5B]">
            Built by Falconix Technologies with modular TypeScript repositories (<code className="font-mono">src/lib/clinic-service.ts</code> and <code className="font-mono">src/lib/booking-logic.ts</code>) ready for drop-in Express.js, NestJS, or Spring Boot REST/GraphQL adapters.
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs text-[#163626]">
            <li>Replace browser-only demo state with database transactions &amp; row-level slot locks.</li>
            <li>Enforce server-side Auth.js / RBAC session guards across <code className="font-mono">/admin</code> and <code className="font-mono">/doctor</code> routes.</li>
            <li>Integrate transactional email &amp; Sri Lankan SMS gateways into the notification service layer.</li>
          </ul>
        </section>
      </div>

      {sampleAppointment && (
        <NotificationPreviewPanel
          appointment={sampleAppointment}
          defaultEvent="Confirmation"
        />
      )}
    </div>
  );
}
