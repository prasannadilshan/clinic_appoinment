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
          <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
            Clinic Configuration &amp; Architecture
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-[#183234]">
            Demo Settings &amp; Backend Integration Notes
          </h1>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex h-10 items-center gap-2 rounded-sm bg-[#164B4F] px-4 text-xs font-medium text-white hover:bg-[#103A3D]"
        >
          <ResetIcon className="h-3.5 w-3.5" />
          Restore Initial Demo State
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-sm border border-[#DCE5E1] bg-white p-5">
          <h2 className="text-sm font-semibold text-[#183234]">
            Regional &amp; Scheduling Defaults
          </h2>
          <dl className="mt-4 space-y-2.5 text-xs">
            <div className="flex justify-between border-b border-[#DCE5E1] pb-2">
              <dt className="text-[#647775]">Clinic Brand (Fictional)</dt>
              <dd className="font-medium text-[#183234]">{CLINIC_INFO.name}</dd>
            </div>
            <div className="flex justify-between border-b border-[#DCE5E1] pb-2">
              <dt className="text-[#647775]">Default Clinic Timezone</dt>
              <dd className="font-mono font-medium text-[#164B4F]">{CLINIC_INFO.timezone} (UTC+05:30)</dd>
            </div>
            <div className="flex justify-between border-b border-[#DCE5E1] pb-2">
              <dt className="text-[#647775]">Fee Formatting</dt>
              <dd className="font-mono font-medium text-[#183234]">{CLINIC_INFO.currency} (Sri Lankan Rupee)</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#647775]">Demo State Persistence</dt>
              <dd className="text-[#183234]">Non-sensitive localStorage only</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-sm border border-[#DCE5E1] bg-white p-5">
          <h2 className="text-sm font-semibold text-[#183234]">
            Production Backend Upgrade Path
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#647775]">
            Built by Falconix Technologies with modular TypeScript repositories (<code className="font-mono">src/lib/clinic-service.ts</code> and <code className="font-mono">src/lib/booking-logic.ts</code>) ready for drop-in Express.js, NestJS, or Spring Boot REST/GraphQL adapters.
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs text-[#183234]">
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
