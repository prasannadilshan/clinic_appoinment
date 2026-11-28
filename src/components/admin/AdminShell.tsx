'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDemoClinic } from '@/context/DemoClinicProvider';
import { formatColomboDate, getColomboToday } from '@/lib/booking-logic';
import { CloseIcon, MenuIcon, ResetIcon } from '@/components/ui/Icons';

const ADMIN_NAV = [
  { label: 'Overview', href: '/admin' },
  { label: 'Appointments', href: '/admin/appointments' },
  { label: 'Doctors', href: '/admin/doctors' },
  { label: 'Schedules', href: '/admin/schedules' },
  { label: 'Patients', href: '/admin/patients' },
  { label: 'Services', href: '/admin/services' },
  { label: 'Settings', href: '/admin/settings' },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { resetDemoData } = useDemoClinic();
  const [sidebarOpenPath, setSidebarOpenPath] = useState<string | null>(null);
  const [accountOpenPath, setAccountOpenPath] = useState<string | null>(null);
  const [resetFeedback, setResetFeedback] = useState(false);

  const sidebarOpen = sidebarOpenPath === pathname;
  const accountOpen = accountOpenPath === pathname;
  const setSidebarOpen = (open: boolean) => setSidebarOpenPath(open ? pathname : null);
  const setAccountOpen = (updater: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof updater === 'function' ? updater(accountOpen) : updater;
    setAccountOpenPath(next ? pathname : null);
  };

  const colomboToday = getColomboToday();

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleReset = () => {
    resetDemoData();
    setResetFeedback(true);
    setTimeout(() => setResetFeedback(false), 2400);
  };

  const sidebarNav = (
    <div className="flex h-full flex-col justify-between bg-[#E1F2E4] text-[#163626]">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-[#C7E0CC] px-5">
          <Link href="/admin" className="flex flex-col leading-none">
            <span className="text-xs font-semibold tracking-[0.16em] text-[#163626] uppercase">
              LUMERA CLINIC OS
            </span>
            <span className="mt-1 text-[10px] tracking-[0.14em] text-[#2E7D5B] uppercase">
              Demo Admin Console
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation sidebar"
            className="rounded-sm p-1 text-[#4C6B5B] hover:text-[#163626] lg:hidden"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Admin Management Navigation" className="p-3">
          <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.16em] text-[#2E7D5B] uppercase">
            Clinic Management
          </p>
          <ul className="space-y-1">
            {ADMIN_NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center justify-between rounded-sm px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#2E7D5B] text-white'
                        : 'text-[#163626] hover:bg-[#D1EAD7]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#A7E3BF]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="border-t border-[#C7E0CC] p-4 text-xs text-[#4C6B5B]">
        <p className="font-semibold text-[#163626]">Demo Access Notice</p>
        <p className="mt-1 leading-relaxed">
          Separate preview using fictional data. Production admin routes require verified server-side RBAC roles.
        </p>
        <div className="mt-3 flex flex-col gap-1.5 border-t border-[#C7E0CC] pt-3">
          <Link href="/" className="font-medium text-[#2E7D5B] hover:underline">
            &larr; Public Clinic Website
          </Link>
          <Link href="/doctor/dashboard" className="text-[#163626] hover:text-[#2E7D5B]">
            Doctor Schedule View
          </Link>
          <Link href="/patient/dashboard" className="text-[#163626] hover:text-[#2E7D5B]">
            Patient Portal Demo
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F3FAF4] text-[#163626]">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#C7E0CC] lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{sidebarNav}</div>
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#163626]/50"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[85vw]">{sidebarNav}</aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Admin Navigation */}
        <header className="sticky top-0 z-30 border-b border-[#C7E0CC] bg-white">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open admin sidebar"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white text-[#163626] lg:hidden"
              >
                <MenuIcon className="h-5 w-5" />
              </button>
              <span className="inline-flex items-center rounded-sm bg-[#E1F2E4] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#2E7D5B] uppercase">
                Demo Admin Preview — Sample Data
              </span>
              <span className="hidden font-mono text-xs text-[#4C6B5B] md:inline">
                {formatColomboDate(colomboToday)} (Asia/Colombo)
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] px-3 text-xs font-medium text-[#163626] hover:border-[#2E7D5B]"
              >
                <ResetIcon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {resetFeedback ? 'Demo Reset' : 'Reset Demo'}
                </span>
              </button>

              <Link
                href="/"
                className="hidden h-9 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white px-3 text-xs font-medium text-[#163626] hover:border-[#2E7D5B] sm:inline-flex"
              >
                Public Site
              </Link>

              {/* Account Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountOpen((o) => !o)}
                  aria-expanded={accountOpen}
                  className="inline-flex h-9 items-center gap-2 rounded-sm border border-[#C7E0CC] bg-white px-3 text-xs font-medium text-[#163626] hover:border-[#2E7D5B]"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2E7D5B] text-[10px] font-semibold text-white">
                    DA
                  </span>
                  <span className="hidden sm:inline">Demo Admin</span>
                </button>

                {accountOpen && (
                  <div className="absolute right-0 mt-2 w-72 rounded-sm border border-[#C7E0CC] bg-white p-4 text-xs shadow-sm">
                    <p className="font-semibold text-[#163626]">
                      Demo Clinic Coordinator
                    </p>
                    <p className="mt-1 text-[#4C6B5B]">
                      Fictional preview role. Signing in with Google/Microsoft OAuth alone never grants admin access in production without server-side RBAC enforcement.
                    </p>
                    <div className="mt-3 flex flex-col gap-1.5 border-t border-[#C7E0CC] pt-3">
                      <Link href="/admin/settings" className="font-medium text-[#2E7D5B] hover:underline">
                        Clinic Settings &amp; Architecture
                      </Link>
                      <Link href="/login" className="text-[#4C6B5B] hover:text-[#163626]">
                        Authentication Page
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
