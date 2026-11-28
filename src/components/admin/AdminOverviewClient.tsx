'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import {
  computeDashboardMetrics,
  computeSevenDayTrend,
  computeSpecialtyBreakdown,
} from '@/data/dashboard';
import {
  formatColomboDate,
  formatSlotTime12h,
  getColomboToday,
} from '@/lib/booking-logic';
import { StatusBadge } from '@/components/ui/StatusBadge';

export function AdminOverviewClient() {
  const { appointments, doctors } = useDemoClinic();
  const today = getColomboToday();

  const metrics = useMemo(
    () => computeDashboardMetrics(appointments, doctors),
    [appointments, doctors]
  );

  const trend = useMemo(
    () => computeSevenDayTrend(appointments),
    [appointments]
  );

  const specialtyBreakdown = useMemo(
    () => computeSpecialtyBreakdown(appointments),
    [appointments]
  );

  const todayList = useMemo(
    () =>
      appointments
        .filter((a) => a.date === today)
        .sort((a, b) => a.time.localeCompare(b.time)),
    [appointments, today]
  );

  const upcomingList = useMemo(
    () =>
      appointments
        .filter(
          (a) =>
            a.date > today &&
            (a.status === 'Confirmed' || a.status === 'Pending')
        )
        .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
        .slice(0, 5),
    [appointments, today]
  );

  const recentActivity = useMemo(
    () =>
      [...appointments]
        .sort((a, b) =>
          (b.updatedAt ?? b.createdAt).localeCompare(a.updatedAt ?? a.createdAt)
        )
        .slice(0, 6),
    [appointments]
  );

  const maxTrendCount = Math.max(1, ...trend.map((t) => t.count));
  const maxSpecCount = Math.max(1, ...specialtyBreakdown.map((s) => s.count));

  const kpiCards = [
    { label: "Today's Appointments", value: metrics.todayCount, hint: 'Sample data · Today' },
    { label: 'Upcoming Appointments', value: metrics.upcomingCount, hint: 'Confirmed & Pending' },
    { label: 'Active Doctors', value: metrics.activeDoctorsCount, hint: `Out of ${doctors.length} clinicians` },
    { label: 'Completed Appointments', value: metrics.completedCount, hint: 'Sample history' },
    { label: 'Cancelled Appointments', value: metrics.cancelledCount, hint: 'Sample history' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2E7D5B] uppercase">
            Clinic Operations Overview (Demo Data)
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-[#163626]">
            LUMERA MEDICAL Management Dashboard
          </h1>
          <p className="mt-1 text-xs text-[#4C6B5B]">
            All counts, trends, and patient names are non-sensitive fictional demonstration records synced to your local session.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/appointments"
            className="inline-flex h-9 items-center justify-center rounded-sm bg-[#2E7D5B] px-4 text-xs font-medium text-white hover:bg-[#236247]"
          >
            Manage Appointments
          </Link>
          <Link
            href="/admin/schedules"
            className="inline-flex h-9 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white px-4 text-xs font-medium text-[#163626] hover:border-[#2E7D5B]"
          >
            Schedule Matrix
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <section aria-label="Sample Clinic Metrics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpiCards.map((card) => (
          <div
            key={card.label}
            className="rounded-sm border border-[#C7E0CC] bg-white p-4"
          >
            <p className="text-xs font-medium text-[#4C6B5B]">{card.label}</p>
            <p className="mt-2 font-mono text-2xl font-semibold text-[#163626]">
              {card.value}
            </p>
            <p className="mt-1 text-[11px] text-[#2E7D5B]">{card.hint}</p>
          </div>
        ))}
      </section>

      {/* Minimal Accessible Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* 7-Day Trend SVG Chart */}
        <section
          aria-labelledby="trend-chart-heading"
          className="rounded-sm border border-[#C7E0CC] bg-white p-5 lg:col-span-7"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#C7E0CC] pb-3">
            <div>
              <h2 id="trend-chart-heading" className="text-sm font-semibold text-[#163626]">
                Appointment Volume Trend (-3 to +3 Days)
              </h2>
              <p className="text-xs text-[#4C6B5B]">
                Demo appointment distribution across Asia/Colombo clinic days
              </p>
            </div>
            <span className="rounded-sm bg-[#F3FAF4] px-2 py-0.5 text-[11px] text-[#4C6B5B]">
              Sample Data
            </span>
          </div>

          <div className="overflow-x-auto">
            <svg
              viewBox="0 0 560 190"
              role="img"
              aria-label={`7-day sample appointment trend chart: ${trend
                .map((t) => `${t.label} ${t.count}`)
                .join(', ')}`}
              className="h-48 w-full min-w-[420px]"
            >
              {[0, 0.5, 1].map((ratio) => {
                const y = 145 - ratio * 110;
                return (
                  <line
                    key={ratio}
                    x1={24}
                    y1={y}
                    x2={540}
                    y2={y}
                    stroke="#C7E0CC"
                    strokeWidth={1}
                  />
                );
              })}

              {trend.map((pt, idx) => {
                const barWidth = 40;
                const gap = 72;
                const x = 44 + idx * gap;
                const height = Math.max(6, (pt.count / maxTrendCount) * 105);
                const y = 145 - height;
                const isToday = pt.label === 'Today';

                return (
                  <g key={pt.date}>
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={height}
                      rx={2}
                      fill={isToday ? '#2E7D5B' : '#74C69D'}
                    />
                    <text
                      x={x + barWidth / 2}
                      y={y - 6}
                      textAnchor="middle"
                      fontSize={11}
                      fontWeight={600}
                      fill="#163626"
                    >
                      {pt.count}
                    </text>
                    <text
                      x={x + barWidth / 2}
                      y={166}
                      textAnchor="middle"
                      fontSize={11}
                      fill={isToday ? '#2E7D5B' : '#4C6B5B'}
                      fontWeight={isToday ? 600 : 400}
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>

        {/* Appointments by Specialty */}
        <section
          aria-labelledby="specialty-chart-heading"
          className="rounded-sm border border-[#C7E0CC] bg-white p-5 lg:col-span-5"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#C7E0CC] pb-3">
            <div>
              <h2 id="specialty-chart-heading" className="text-sm font-semibold text-[#163626]">
                Appointments by Specialty
              </h2>
              <p className="text-xs text-[#4C6B5B]">Active demo bookings across departments</p>
            </div>
            <span className="rounded-sm bg-[#F3FAF4] px-2 py-0.5 text-[11px] text-[#4C6B5B]">
              Sample Data
            </span>
          </div>

          <ul className="space-y-3">
            {specialtyBreakdown.map((item) => {
              const pct = Math.round((item.count / maxSpecCount) * 100);
              return (
                <li key={item.specialtyId}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-[#163626]">{item.name}</span>
                    <span className="font-mono text-[#4C6B5B]">{item.count}</span>
                  </div>
                  <div
                    className="h-2.5 w-full overflow-hidden rounded-xs bg-[#E1F2E4]"
                    role="progressbar"
                    aria-valuenow={item.count}
                    aria-valuemin={0}
                    aria-valuemax={maxSpecCount}
                    aria-label={`${item.name}: ${item.count} sample appointments`}
                  >
                    <div
                      className="h-full bg-[#2E7D5B]"
                      style={{ width: `${Math.max(4, pct)}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Today's Table + Upcoming & Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Today's Appointment Table */}
        <section className="rounded-sm border border-[#C7E0CC] bg-white p-5 lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#C7E0CC] pb-3">
            <div>
              <h2 className="text-sm font-semibold text-[#163626]">
                Today&rsquo;s Appointments ({formatColomboDate(today)})
              </h2>
              <p className="text-xs text-[#4C6B5B]">
                Demo queue scheduled in Asia/Colombo time
              </p>
            </div>
            <Link
              href="/admin/appointments"
              className="text-xs font-medium text-[#2E7D5B] hover:underline"
            >
              View All Appointments &rarr;
            </Link>
          </div>

          {todayList.length === 0 ? (
            <p className="py-6 text-sm text-[#4C6B5B]">
              No sample appointments scheduled for today.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#C7E0CC] text-[11px] font-semibold text-[#4C6B5B] uppercase">
                    <th className="py-2.5 pr-3">Time</th>
                    <th className="py-2.5 pr-3">Patient (Demo)</th>
                    <th className="py-2.5 pr-3">Clinician</th>
                    <th className="py-2.5 pr-3">Format</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C7E0CC]">
                  {todayList.map((apt) => (
                    <tr key={apt.id}>
                      <td className="py-3 pr-3 font-mono font-medium text-[#2E7D5B]">
                        {formatSlotTime12h(apt.time)}
                      </td>
                      <td className="py-3 pr-3">
                        <p className="font-medium text-[#163626]">{apt.patientName}</p>
                        <p className="font-mono text-[11px] text-[#4C6B5B]">
                          {apt.referenceCode}
                        </p>
                      </td>
                      <td className="py-3 pr-3">
                        <p className="font-medium text-[#163626]">{apt.doctorName}</p>
                        <p className="text-[11px] text-[#4C6B5B]">{apt.specialtyName}</p>
                      </td>
                      <td className="py-3 pr-3 text-[#4C6B5B]">
                        {apt.consultationType}
                      </td>
                      <td className="py-3">
                        <StatusBadge status={apt.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Upcoming & Recent Activity */}
        <div className="space-y-6 lg:col-span-4">
          <section className="rounded-sm border border-[#C7E0CC] bg-white p-5">
            <h2 className="border-b border-[#C7E0CC] pb-2.5 text-sm font-semibold text-[#163626]">
              Upcoming Schedule
            </h2>
            <ul className="mt-3 divide-y divide-[#C7E0CC]">
              {upcomingList.map((apt) => (
                <li key={apt.id} className="py-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#163626]">{apt.doctorName}</span>
                    <StatusBadge status={apt.status} />
                  </div>
                  <p className="mt-1 text-[#4C6B5B]">
                    {apt.patientName} &middot; {formatColomboDate(apt.date)} at{' '}
                    <span className="font-mono">{formatSlotTime12h(apt.time)}</span>
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-sm border border-[#C7E0CC] bg-white p-5">
            <h2 className="border-b border-[#C7E0CC] pb-2.5 text-sm font-semibold text-[#163626]">
              Recent Appointment Activity (Demo)
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs">
              {recentActivity.map((apt) => (
                <li
                  key={apt.id}
                  className="rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-[#2E7D5B]">
                      {apt.referenceCode}
                    </span>
                    <span className="text-[11px] font-medium text-[#163626]">
                      {apt.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[#4C6B5B]">
                    {apt.patientName} with {apt.doctorName}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
