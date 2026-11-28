'use client';

import React from 'react';
import { useDemoClinic } from '@/context/DemoClinicProvider';

export default function AdminPatientsPage() {
  const { patients, appointments } = useDemoClinic();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.14em] text-[#164B4F] uppercase">
          Fictional Non-Sensitive Directory
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-[#183234]">
          Demo Patient Contacts ({patients.length})
        </h1>
        <p className="mt-1 text-xs text-[#647775]">
          Sample outpatient contact profiles only. No medical histories, diagnoses, or national identity numbers are stored in this portfolio demonstration.
        </p>
      </div>

      <div className="overflow-hidden rounded-sm border border-[#DCE5E1] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE5E1] bg-[#F7F8F5] text-[11px] font-semibold text-[#647775] uppercase">
                <th className="px-4 py-3">Patient Name (Demo)</th>
                <th className="px-4 py-3">Placeholder Email</th>
                <th className="px-4 py-3">Demo Phone</th>
                <th className="px-4 py-3">City / Language</th>
                <th className="px-4 py-3 text-right">Sample Bookings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE5E1]">
              {patients.map((pat) => {
                const count = appointments.filter(
                  (a) => a.patientId === pat.id
                ).length;
                return (
                  <tr key={pat.id}>
                    <td className="px-4 py-3 font-medium text-[#183234]">{pat.name}</td>
                    <td className="px-4 py-3 text-[#647775]">{pat.email}</td>
                    <td className="px-4 py-3 font-mono text-[#183234]">{pat.phone}</td>
                    <td className="px-4 py-3 text-[#647775]">
                      {pat.city} &middot; {pat.preferredLanguage}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-[#164B4F]">
                      {count}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
