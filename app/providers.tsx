'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useState } from 'react';
import { Toaster } from 'sonner';

import { LocaleProvider, useLocale } from '@/lib/i18n/locale-context';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <LocaleProvider>
        {children}
        <LocaleAwareToaster />
      </LocaleProvider>
    </QueryClientProvider>
  );
}

function LocaleAwareToaster() {
  const { direction } = useLocale();

  return <Toaster position="top-center" richColors closeButton dir={direction} />;
}
