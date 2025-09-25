import { PropsWithChildren } from 'react';
import clsx from 'clsx';

interface BadgeProps {
  variant?: 'default' | 'outline';
  className?: string;
}

export function Badge({ children, className, variant = 'default' }: PropsWithChildren<BadgeProps>) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium',
        variant === 'default'
          ? 'border-transparent bg-emerald-500/20 text-emerald-200'
          : 'border-border text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
