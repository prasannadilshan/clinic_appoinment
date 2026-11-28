import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono } from 'next/font/google';
import { DemoClinicProvider } from '@/context/DemoClinicProvider';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.AUTH_URL ?? 'https://lumeramedical.example'
  ),
  title: {
    default: 'LUMERA MEDICAL | Private Multi-Specialty Clinic & Appointment Booking (Demo)',
    template: '%s | LUMERA MEDICAL (Demo)',
  },
  description:
    'Fictional private multi-specialty medical clinic demonstration platform featuring online appointment scheduling in Sri Lanka (Asia/Colombo), doctor directory, patient portal, and clinic management system.',
  openGraph: {
    title: 'LUMERA MEDICAL — Your Health. Our Priority. (Demo)',
    description:
      'Portfolio healthcare appointment booking demonstration built with Next.js by Falconix Technologies.',
    type: 'website',
    locale: 'en_LK',
    siteName: 'LUMERA MEDICAL (Demo)',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F3FAF4] text-[#163626]">
        <DemoClinicProvider>{children}</DemoClinicProvider>
      </body>
    </html>
  );
}
