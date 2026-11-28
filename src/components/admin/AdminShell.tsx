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
    <div className="flex h-full flex-col justify-between bg-[#183234] text-[#E8F1EE]">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-[#29494C] px-5">
          <Link href="/admin" className="flex flex-col leading-none">
            <span className="text-xs font-semibold tracking-[0.16em] text-white uppercase">
              LUMERA CLINIC OS
            </span>
            <span className="mt-1 text-[10px] tracking-[0.14em] text-[#7FA99B] uppercase">
              Demo Admin Console
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation sidebar"
            className="rounded-sm p-1 text-[#C2D1CD] hover:text-white lg:hidden"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Admin Management Navigation" className="p-3">
          <p className="mb-2 px-3 text-[10px] font-semibold tracking-[0.16em] text-[#7FA99B] uppercase">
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
                        ? 'bg-[#164B4F] text-white'
                        : 'text-[#C2D1CD] hover:bg-[#224244] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#7FA99B]"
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

      <div className="border-t border-[#29494C] p-4 text-xs text-[#9BB0AC]">
        <p className="font-semibold text-white">Demo Access Notice</p>
        <p className="mt-1 leading-relaxed">
          Separate preview using fictional data. Production admin routes require verified server-side RBAC roles.
        </p>
        <div className="mt-3 flex flex-col gap-1.5 border-t border-[#29494C] pt-3">
          <Link href="/" className="font-medium text-[#E8F1EE] hover:underline">
            &larr; Public Clinic Website
          </Link>
          <Link href="/doctor/dashboard" className="text-[#C2D1CD] hover:text-white">
            Doctor Schedule View
          </Link>
          <Link href="/patient/dashboard" className="text-[#C2D1CD] hover:text-white">
            Patient Portal Demo
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F7F8F5] text-[#183234]">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#DCE5E1] lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{sidebarNav}</div>
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#183234]/50"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[85vw]">{sidebarNav}</aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Admin Navigation */}
        <header className="sticky top-0 z-30 border-b border-[#DCE5E1] bg-white">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open admin sidebar"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white text-[#183234] lg:hidden"
              >
                <MenuIcon className="h-5 w-5" />
              </button>
              <span className="inline-flex items-center rounded-sm bg-[#E8F1EE] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#164B4F] uppercase">
                Demo Admin Preview — Sample Data
              </span>
              <span className="hidden font-mono text-xs text-[#647775] md:inline">
                {formatColomboDate(colomboToday)} (Asia/Colombo)
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#DCE5E1] bg-[#F7F8F5] px-3 text-xs font-medium text-[#183234] hover:border-[#164B4F]"
              >
                <ResetIcon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {resetFeedback ? 'Demo Reset' : 'Reset Demo'}
                </span>
              </button>

              <Link
                href="/"
                className="hidden h-9 items-center justify-center rounded-sm border border-[#DCE5E1] bg-white px-3 text-xs font-medium text-[#183234] hover:border-[#164B4F] sm:inline-flex"
              >
                Public Site
              </Link>

              {/* Account Menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountOpen((o) => !o)}
                  aria-expanded={accountOpen}
                  className="inline-flex h-9 items-center gap-2 rounded-sm border border-[#DCE5E1] bg-white px-3 text-xs font-medium text-[#183234] hover:border-[#164B4F]"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#164B4F] text-[10px] font-semibold text-white">
                    DA
                  </span>
                  <span className="hidden sm:inline">Demo Admin</span>
                </button>

                {accountOpen && (
                  <div className="absolute right-0 mt-2 w-72 rounded-sm border border-[#DCE5E1] bg-white p-4 text-xs shadow-sm">
                    <p className="font-semibold text-[#183234]">
                      Demo Clinic Coordinator
                    </p>
                    <p className="mt-1 text-[#647775]">
                      Fictional preview role. Signing in with Google/Microsoft OAuth alone never grants admin access in production without server-side RBAC enforcement.
                    </p>
                    <div className="mt-3 flex flex-col gap-1.5 border-t border-[#DCE5E1] pt-3">
                      <Link href="/admin/settings" className="font-medium text-[#164B4F] hover:underline">
                        Clinic Settings &amp; Architecture
                      </Link>
                      <Link href="/login" className="text-[#647775] hover:text-[#183234]">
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
