import type { Metadata } from 'next';
import { IBM_Plex_Sans } from 'next/font/google';
import { IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const plexSans = IBM_Plex_Sans({
  variable: '--font-plex-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const plexSansArabic = IBM_Plex_Sans_Arabic({
  variable: '--font-plex-sans-arabic',
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Programin Translator | AI Code Converter',
  description:
    'AI-powered programming language translator that converts code across C, C++, C#, Python, Julia, JavaScript, TypeScript, and more directly in the browser.',
  metadataBase: new URL('https://programin-translator.local'),
  openGraph: {
    title: 'Programin Translator',
    description:
      'Translate code between programming languages using a modern, reactive UI and AI assistance — all without a backend.',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body
        data-dir="rtl"
        data-script="arabic"
        className={`${plexSans.variable} ${plexSans.className} ${plexSansArabic.variable} ${plexSansArabic.className} antialiased bg-surface text-foreground`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
