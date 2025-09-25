'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { Loader2 } from 'lucide-react';
import clsx from 'clsx';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-emerald-400 via-cyan-500 to-sky-500 text-slate-950 shadow-sm hover:from-emerald-500 hover:via-cyan-500 hover:to-sky-400 focus-visible:outline-emerald-400',
  secondary:
    'bg-surface-strong text-foreground border border-border hover:border-emerald-400/70 hover:text-emerald-200 focus-visible:outline-emerald-400',
  ghost:
    'bg-transparent text-foreground hover:bg-surface-strong/50 focus-visible:outline-emerald-300',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-sm font-medium',
  lg: 'h-12 px-6 text-base font-semibold',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading = false, className, children, disabled, ...props }, ref) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        className={clsx(
          'relative inline-flex items-center justify-center gap-2 rounded-xl transition-all focus-visible:outline focus-visible:outline-offset-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60',
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        disabled={isDisabled}
        {...props}
      >
        <span className={clsx(loading && 'opacity-0')}>{children}</span>
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="h-4 w-4 animate-spin" />
          </span>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
