import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import MicrosoftEntraID from 'next-auth/providers/microsoft-entra-id';
import type { Provider } from 'next-auth/providers';

export interface AuthProviderStatus {
  googleConfigured: boolean;
  microsoftConfigured: boolean;
  secretConfigured: boolean;
}

export function getAuthProviderStatus(): AuthProviderStatus {
  return {
    googleConfigured: Boolean(
      process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
    ),
    microsoftConfigured: Boolean(
      process.env.AUTH_MICROSOFT_ENTRA_ID_ID &&
        process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET
    ),
    secretConfigured: Boolean(process.env.AUTH_SECRET),
  };
}

const providers: Provider[] = [];

if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) {
  providers.push(
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    })
  );
}

if (
  process.env.AUTH_MICROSOFT_ENTRA_ID_ID &&
  process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET
) {
  providers.push(
    MicrosoftEntraID({
      clientId: process.env.AUTH_MICROSOFT_ENTRA_ID_ID,
      clientSecret: process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET,
      issuer:
        process.env.AUTH_MICROSOFT_ENTRA_ID_ISSUER ??
        'https://login.microsoftonline.com/common/v2.0',
    })
  );
}

const authStatus = getAuthProviderStatus();
const hasLiveOAuth =
  (authStatus.googleConfigured || authStatus.microsoftConfigured) &&
  authStatus.secretConfigured;

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers,
  // Placeholder secret only when OAuth providers are inactive so static builds
  // and unconfigured local portfolio previews never crash.
  secret: process.env.AUTH_SECRET ?? 'lumera-unconfigured-demo-fallback-only',
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/login',
  },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        // Explicit server-side default role: signing in via Google/Microsoft never grants admin privileges.
        token.role = 'patient';
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        (session.user as { role?: string }).role =
          typeof token.role === 'string' ? token.role : 'patient';
      }
      return session;
    },
  },
});

export async function getSafeOAuthSession() {
  if (!hasLiveOAuth) return null;
  try {
    return await auth();
  } catch {
    return null;
  }
}
