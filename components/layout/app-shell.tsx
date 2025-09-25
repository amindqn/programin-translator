'use client';

import { PropsWithChildren } from 'react';
import clsx from 'clsx';

import { useLocale } from '@/lib/i18n/locale-context';

interface AppShellProps {
  className?: string;
}

export function AppShell({ children, className }: PropsWithChildren<AppShellProps>) {
  const { direction } = useLocale();
  return (
    <div dir={direction} className="relative min-h-screen overflow-hidden bg-gradient-to-br from-surface via-surface-soft to-background">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-35%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-emerald-400/18 blur-[190px]" />
        <div className="absolute right-[-12%] top-1/3 h-[460px] w-[460px] rounded-full bg-sky-400/18 blur-[220px]" />
        <div className="absolute bottom-[-28%] left-[-18%] h-[480px] w-[540px] rounded-full bg-rose-400/20 blur-[230px]" />
      </div>
      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-20 pt-8 sm:px-6 lg:px-10">
          <main className={clsx('mt-10 flex-1', className)}>{children}</main>
        </div>
      </div>
    </div>
  );
}
