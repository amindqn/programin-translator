'use client';

import { ReactNode, createContext, useContext, useEffect, useMemo, useState } from 'react';

import { AppLocale, LocaleDictionary, dictionaries } from '@/lib/i18n/dictionaries';

interface LocaleContextValue {
  locale: AppLocale;
  direction: LocaleDictionary['direction'];
  script: LocaleDictionary['script'];
  dictionary: LocaleDictionary;
  setLocale: (next: AppLocale) => void;
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

const STORAGE_KEY = 'programin-translator/locale';

interface LocaleProviderProps {
  children: ReactNode;
}

export function LocaleProvider({ children }: LocaleProviderProps) {
  const [locale, setLocale] = useState<AppLocale>('en');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const storedLocale = window.localStorage.getItem(STORAGE_KEY) as AppLocale | null;
    if (storedLocale && storedLocale in dictionaries) {
      setLocale(storedLocale);
    }
  }, []);

  const dictionary = dictionaries[locale];

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = locale;
    document.documentElement.dir = dictionary.direction;
    document.body.dataset.dir = dictionary.direction;
    document.body.dataset.script = dictionary.script;
  }, [dictionary.direction, dictionary.script, locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      dictionary,
      direction: dictionary.direction,
      script: dictionary.script,
    }),
    [dictionary, locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
