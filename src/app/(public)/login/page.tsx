import type { Metadata } from 'next';
import Image from 'next/image';
import { getAuthProviderStatus, getSafeOAuthSession } from '@/auth';
import { LoginClient } from '@/components/auth/LoginClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Patient Portal Sign-In',
  description:
    'Sign in via configured OAuth providers or explore the LUMERA MEDICAL Demo Patient Portal preview.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function LoginPage() {
  const authStatus = getAuthProviderStatus();
  const session = await getSafeOAuthSession();

  return (
    <section className="bg-[#F7F8F5] py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-sm border border-[#DCE5E1] bg-white lg:grid-cols-12">
          {/* Left Visual & Privacy Context */}
          <div className="flex flex-col justify-between bg-[#164B4F] p-8 text-white lg:col-span-5 lg:p-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#7FA99B] uppercase">
                LUMERA MEDICAL &middot; Portal Access
              </p>
              <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Manage Outpatient Appointments With Clarity
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#DCE5E1]">
                View upcoming bookings in Asia/Colombo time, reschedule open slots, or review sample email and SMS notification templates.
              </p>
            </div>

            <div className="relative my-8 aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#2A6266]">
              <Image
                src="/images/clinic/hero-clinic.jpg"
                alt="LUMERA MEDICAL serene clinic lobby"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="border-t border-[#2A6266] pt-4 text-xs leading-relaxed text-[#C2D1CD]">
              <p className="font-semibold text-white">Privacy Commitment</p>
              <p className="mt-1">
                This portfolio demo does not store real patient clinical records, diagnostic files, or OAuth secrets in the browser.
              </p>
            </div>
          </div>

          {/* Right Form & Demo Portal Options */}
          <div className="p-6 sm:p-10 lg:col-span-7">
            <LoginClient
              authStatus={authStatus}
              sessionUser={session?.user ?? null}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
