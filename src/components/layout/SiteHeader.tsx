'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandMark } from '@/components/ui/BrandMark';
import { CloseIcon, MenuIcon } from '@/components/ui/Icons';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Specialties', href: '/specialties' },
  { label: 'Our Doctors', href: '/doctors' },
  { label: 'Appointments', href: '/appointments' },
  { label: 'Contact', href: '/contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C7E0CC] bg-white">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandMark />

        <nav aria-label="Main Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[#2E7D5B]'
                    : 'text-[#4C6B5B] hover:text-[#163626]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-[#2E7D5B]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="inline-flex h-10 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white px-4 text-sm font-medium text-[#163626] transition-colors hover:border-[#2E7D5B] hover:text-[#2E7D5B]"
          >
            Patient Portal
          </Link>
          <Link
            href="/appointments/book"
            className="inline-flex h-10 items-center justify-center rounded-sm bg-[#2E7D5B] px-5 text-sm font-medium text-white transition-colors hover:bg-[#236247]"
          >
            Book Appointment
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpenPath((prev) => (prev === pathname ? null : pathname))}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white text-[#163626] lg:hidden"
        >
          {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#C7E0CC] bg-white px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-sm px-3 py-2.5 text-base font-medium ${
                    active
                      ? 'bg-[#E1F2E4] text-[#2E7D5B]'
                      : 'text-[#163626] hover:bg-[#F3FAF4]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#C7E0CC] pt-5 sm:grid-cols-2">
            <Link
              href="/login"
              className="inline-flex h-11 items-center justify-center rounded-sm border border-[#C7E0CC] bg-white px-4 text-sm font-medium text-[#163626]"
            >
              Patient Portal
            </Link>
            <Link
              href="/appointments/book"
              className="inline-flex h-11 items-center justify-center rounded-sm bg-[#2E7D5B] px-4 text-sm font-medium text-white"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
