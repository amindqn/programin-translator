import { PropsWithChildren } from 'react';
import clsx from 'clsx';
import { TextDirection } from '@/lib/i18n/dictionaries';

interface CardProps {
  className?: string;
  dir?:TextDirection
}

export function Card({ children, className, dir="ltr" }: PropsWithChildren<CardProps>) {
  return (
    <div
    dir={dir}
      className={clsx(
        'rounded-2xl border border-border bg-surface-strong/80 backdrop-blur-sm shadow-lg shadow-black/20',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: PropsWithChildren<CardProps>) {
  return (
    <div className={clsx('flex flex-col gap-2 border-b border-border px-6 py-5', className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: PropsWithChildren<CardProps>) {
  return <h3 className={clsx('text-lg font-semibold text-foreground', className)}>{children}</h3>;
}

export function CardDescription({ children, className }: PropsWithChildren<CardProps>) {
  return <p className={clsx('text-sm text-muted', className)}>{children}</p>;
}

export function CardContent({ children, className }: PropsWithChildren<CardProps>) {
  return <div className={clsx('px-6 py-5', className)}>{children}</div>;
}
