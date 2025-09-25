import { PropsWithChildren } from 'react';
import clsx from 'clsx';

interface AppShellProps {
  className?: string;
}

export function AppShell({ children, className }: PropsWithChildren<AppShellProps>) {
  return (
    <div
      className={clsx(
        'flex min-h-screen flex-col bg-gradient-to-br from-surface via-surface-soft to-background',
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
}
