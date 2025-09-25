'use client';

import clsx from 'clsx';

import { LanguageSwitcher } from '@/components/layout/language-switcher';
import { useLocale } from '@/lib/i18n/locale-context';

export function AppFooter() {
  const { dictionary, direction } = useLocale();

  return (
    <footer
      className={clsx(
        'flex flex-col gap-4 rounded-3xl border border-border/60 bg-surface/50 px-6 py-6 text-xs text-muted shadow-lg shadow-black/20 backdrop-blur-xl',
        direction === 'rtl' ? 'items-end text-end' : 'items-start text-start',
      )}
    >
      <LanguageSwitcher />
      <span className="text-[0.7rem] text-muted/80">
        {dictionary.navigation.productName} · {dictionary.navigation.description}
      </span>
    </footer>
  );
}
