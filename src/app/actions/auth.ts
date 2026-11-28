'use server';

import { getAuthProviderStatus, signIn, signOut } from '@/auth';

export async function signInWithOAuthProvider(
  provider: 'google' | 'microsoft-entra-id'
) {
  const status = getAuthProviderStatus();
  if (provider === 'google' && (!status.googleConfigured || !status.secretConfigured)) {
    throw new Error('Google OAuth is not configured in this demonstration environment.');
  }
  if (
    provider === 'microsoft-entra-id' &&
    (!status.microsoftConfigured || !status.secretConfigured)
  ) {
    throw new Error('Microsoft OAuth is not configured in this demonstration environment.');
  }

  await signIn(provider, { redirectTo: '/patient/dashboard' });
}

export async function signOutAction() {
  await signOut({ redirectTo: '/login' });
}
