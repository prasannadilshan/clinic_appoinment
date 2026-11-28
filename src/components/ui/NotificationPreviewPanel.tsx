'use client';

import React, { useState } from 'react';
import { buildNotificationPreviews } from '@/lib/notifications';
import type { Appointment, NotificationPreview } from '@/types/clinic';

interface NotificationPreviewPanelProps {
  appointment: Appointment;
  defaultEvent?: NotificationPreview['eventType'];
}

export function NotificationPreviewPanel({
  appointment,
  defaultEvent = 'Confirmation',
}: NotificationPreviewPanelProps) {
  const previews = buildNotificationPreviews(appointment);
  const initialIndex = Math.max(
    0,
    previews.findIndex((p) => p.eventType === defaultEvent)
  );
  const [selectedId, setSelectedId] = useState<string>(
    previews[initialIndex]?.id ?? previews[0].id
  );

  const active = previews.find((p) => p.id === selectedId) ?? previews[0];

  return (
    <div className="rounded-sm border border-[#C7E0CC] bg-white">
      <div className="border-b border-[#C7E0CC] bg-[#F3FAF4] px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#163626]">
              Sample Notification Previews
            </h3>
            <p className="text-xs text-[#4C6B5B]">
              Preview templates only — no actual emails or SMS messages are sent.
            </p>
          </div>
          <span className="rounded-sm border border-[#C7E0CC] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#4C6B5B]">
            Template Mode
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Notification templates">
          {previews.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-[#2E7D5B] bg-[#2E7D5B] text-white'
                    : 'border-[#C7E0CC] bg-white text-[#163626] hover:border-[#74C69D]'
                }`}
              >
                {item.channel}: {item.eventType}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#C7E0CC] pb-3 text-xs text-[#4C6B5B]">
          <div>
            <span className="font-medium text-[#163626]">Channel:</span> {active.channel} &middot;{' '}
            <span className="font-medium text-[#163626]">To:</span> {active.recipient}
          </div>
          <span>{active.timestampLabel}</span>
        </div>

        {active.subject && (
          <p className="mb-2 text-sm font-semibold text-[#163626]">
            Subject: {active.subject}
          </p>
        )}

        <pre className="whitespace-pre-wrap rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-3.5 font-sans text-xs leading-relaxed text-[#163626] sm:text-sm">
          {active.body}
        </pre>
      </div>
    </div>
  );
}
