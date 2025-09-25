'use client';

import clsx from 'clsx';

import { useLocale } from '@/lib/i18n/locale-context';

export function AppHeader() {
  const { dictionary, direction } = useLocale();

  return (
    <header
      className={clsx(
        'flex flex-col gap-6 rounded-3xl border border-border/60 bg-surface/60 px-6 py-5 shadow-xl shadow-black/25 backdrop-blur-xl transition',
        direction === 'rtl' ? 'items-end text-end' : 'items-start text-start',
      )}
    >
      <div
        className={clsx(
          'flex w-full flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between',
          direction === 'rtl' ? 'sm:flex-row-reverse text-end' : 'sm:flex-row text-start',
        )}
      >
        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-[0.4em] text-emerald-200">
            {dictionary.navigation.productName}
          </span>
          <p className="text-sm text-muted/90">{dictionary.navigation.description}</p>
        </div>
      </div>
    </header>
  );
}
