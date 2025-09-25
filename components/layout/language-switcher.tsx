'use client';

import clsx from 'clsx';
import { ChevronDown, Globe2 } from 'lucide-react';

import { AppLocale, supportedLocales } from '@/lib/i18n/dictionaries';
import { useLocale } from '@/lib/i18n/locale-context';

export function LanguageSwitcher() {
  const { locale, setLocale, dictionary, direction } = useLocale();

  const alignment = direction === 'rtl' ? 'items-end text-end' : 'items-start text-start';
  const leadingIconClass = direction === 'rtl' ? 'right-4' : 'left-4';
  const trailingIconClass = direction === 'rtl' ? 'left-3' : 'right-3';
  const selectPaddingClass = direction === 'rtl' ? 'pr-12 pl-6 text-end' : 'pl-12 pr-6 text-start';

  return (
    <label className={clsx('flex flex-col gap-2 text-xs font-medium text-muted', alignment)}>
      <span className="text-[0.65rem] uppercase tracking-[0.35em] text-indigo-200">
        {dictionary.navigation.languageSwitcherLabel}
      </span>
      <div
        className={clsx(
          'relative flex w-full max-w-[13rem] items-center overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-r from-indigo-500/15 via-purple-500/10 to-sky-500/15 px-3  text-sm text-foreground shadow-lg shadow-black/20 backdrop-blur-xl transition focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-500/40',
          direction === 'rtl' ? 'pl-4 pr-3' : 'pl-3 pr-4',
        )}
      >
        <Globe2 className={clsx('absolute h-4 w-4 text-indigo-200', leadingIconClass)} />
        <select
          dir={direction}
          value={locale}
          onChange={(event) => setLocale(event.target.value as AppLocale)}
          className={clsx(
            'w-full appearance-none bg-transparent font-semibold text-foreground outline-none focus:outline-none',
            selectPaddingClass,
          )}
        >
          {supportedLocales.map((item) => (
            <option key={item.code} value={item.code}>
              {item.label}
            </option>
          ))}
        </select>
        <ChevronDown className={clsx('pointer-events-none absolute h-4 w-4 text-indigo-200', trailingIconClass)} />
      </div>
    </label>
  );
}
