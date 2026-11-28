'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import { signInWithOAuthProvider, signOutAction } from '@/app/actions/auth';
import type { AuthProviderStatus } from '@/auth';

interface LoginClientProps {
  authStatus: AuthProviderStatus;
  sessionUser: {
    name?: string | null;
    email?: string | null;
  } | null;
}

export function LoginClient({ authStatus, sessionUser }: LoginClientProps) {
  const [isPending, startTransition] = useTransition();
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const googleReady = authStatus.googleConfigured && authStatus.secretConfigured;
  const microsoftReady =
    authStatus.microsoftConfigured && authStatus.secretConfigured;

  const handleOAuth = (provider: 'google' | 'microsoft-entra-id') => {
    setAuthNotice(null);
    startTransition(async () => {
      try {
        await signInWithOAuthProvider(provider);
      } catch (err) {
        setAuthNotice(
          err instanceof Error
            ? err.message
            : 'OAuth sign-in requires configured provider credentials in .env.local.'
        );
      }
    });
  };

  return (
    <div className="space-y-6">
      {sessionUser ? (
        <div className="rounded-sm border border-[#2E7D5B] bg-[#E1F2E4] p-5">
          <p className="text-xs font-semibold tracking-wider text-[#2E7D5B] uppercase">
            Authenticated Session Active
          </p>
          <p className="mt-1.5 text-sm font-semibold text-[#163626]">
            Signed in as {sessionUser.name ?? 'Patient Account'}
          </p>
          {sessionUser.email && (
            <p className="text-xs text-[#4C6B5B]">{sessionUser.email}</p>
          )}
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              href="/patient/dashboard"
              className="inline-flex h-10 items-center justify-center rounded-sm bg-[#2E7D5B] px-4 text-xs font-medium text-white hover:bg-[#236247]"
            >
              Go to Patient Dashboard
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="inline-flex h-10 items-center justify-center rounded-sm border border-[#A7D3B1] bg-white px-4 text-xs font-medium text-[#163626] hover:border-[#2E7D5B]"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-[#163626]">
              OAuth Patient Sign-In (Auth.js Server Handlers)
            </h2>
            <p className="mt-1 text-xs text-[#4C6B5B]">
              Server-side OAuth activates automatically when provider credentials are set in <code className="rounded-xs bg-[#F3FAF4] px-1 py-0.5 font-mono text-[11px]">.env.local</code>.
            </p>
          </div>

          {authNotice && (
            <div
              role="alert"
              className="rounded-sm border border-[#E4D1A7] bg-[#FBF4E4] px-3.5 py-2.5 text-xs text-[#785212]"
            >
              {authNotice}
            </div>
          )}

          <button
            type="button"
            disabled={!googleReady || isPending}
            onClick={() => handleOAuth('google')}
            className={`flex h-11 w-full items-center justify-between rounded-sm border px-4 text-sm font-medium transition-colors ${
              googleReady
                ? 'border-[#163626] bg-white text-[#163626] hover:bg-[#F3FAF4]'
                : 'cursor-not-allowed border-[#C7E0CC] bg-[#F3FAF4] text-[#4C6B5B]'
            }`}
          >
            <span>Continue with Google</span>
            <span className="font-mono text-[11px]">
              {googleReady ? 'Configured' : 'Not Configured'}
            </span>
          </button>

          <button
            type="button"
            disabled={!microsoftReady || isPending}
            onClick={() => handleOAuth('microsoft-entra-id')}
            className={`flex h-11 w-full items-center justify-between rounded-sm border px-4 text-sm font-medium transition-colors ${
              microsoftReady
                ? 'border-[#163626] bg-white text-[#163626] hover:bg-[#F3FAF4]'
                : 'cursor-not-allowed border-[#C7E0CC] bg-[#F3FAF4] text-[#4C6B5B]'
            }`}
          >
            <span>Continue with Microsoft</span>
            <span className="font-mono text-[11px]">
              {microsoftReady ? 'Configured' : 'Not Configured'}
            </span>
          </button>

          {(!googleReady || !microsoftReady) && (
            <p className="text-[11px] leading-relaxed text-[#4C6B5B]">
              Social login buttons remain visibly disabled here because <code className="font-mono">AUTH_GOOGLE_ID</code> / <code className="font-mono">AUTH_MICROSOFT_ENTRA_ID_ID</code> and <code className="font-mono">AUTH_SECRET</code> are unset in this demo environment. See <code className="font-mono">.env.example</code>.
            </p>
          )}
        </div>
      )}

      {/* Clearly Separated Demo Preview Access */}
      <div className="border-t border-[#C7E0CC] pt-6">
        <span className="inline-block rounded-sm bg-[#E1F2E4] px-2 py-0.5 text-[11px] font-semibold tracking-wider text-[#2E7D5B] uppercase">
          Standalone Demo Mode — No Real Login
        </span>
        <h2 className="mt-2 text-base font-semibold text-[#163626]">
          Explore Demonstration Portals (Fictional Sample Data)
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[#4C6B5B]">
          Preview each portal using non-sensitive fictional sample records. Demo previews do not represent authenticated clinical access or grant real roles.
        </p>

        <div className="mt-4 space-y-2.5">
          <Link
            href="/patient/dashboard"
            className="flex h-11 w-full items-center justify-between rounded-sm bg-[#2E7D5B] px-4 text-sm font-medium text-white transition-colors hover:bg-[#236247]"
          >
            <span>Enter Demo Patient Portal Preview</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link
            href="/doctor/dashboard"
            className="flex h-11 w-full items-center justify-between rounded-sm border border-[#C7E0CC] bg-white px-4 text-sm font-medium text-[#163626] transition-colors hover:border-[#2E7D5B]"
          >
            <span>Enter Demo Doctor Schedule View</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link
            href="/admin"
            className="flex h-11 w-full items-center justify-between rounded-sm border border-[#C7E0CC] bg-white px-4 text-sm font-medium text-[#163626] transition-colors hover:border-[#2E7D5B]"
          >
            <span>Enter Demo Clinic Admin System</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>

      {/* Privacy & Security Explanation */}
      <div className="rounded-sm border border-[#C7E0CC] bg-[#F3FAF4] p-4 text-xs leading-relaxed text-[#4C6B5B]">
        <p className="font-semibold text-[#163626]">
          Security &amp; Authorization Architecture Note
        </p>
        <p className="mt-1">
          In production, Auth.js runs purely server-side and defaults authenticated users to standard patient access. Administrative and clinician routes require verified server-side role-based access control (RBAC), encrypted database storage, and regulatory healthcare compliance.
        </p>
      </div>
    </div>
  );
}
