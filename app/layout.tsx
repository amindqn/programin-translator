import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-surface text-foreground`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
