// components/StatusDot.tsx
import * as React from 'react';
import clsx from 'clsx';

type DotVariant = 'error' | 'warning' | 'info' | 'success';

export interface StatusDotProps {
  variant: DotVariant;
  className?: string;
}

export function StatusDot({ variant, className }: StatusDotProps) {
  if (variant === 'success') {
    // "fourth": 6x6, border-radius: 6px, bg: Icon-Success (#00B08B)
    return (
      <span
        className={clsx(
          'inline-block h-[6px] w-[6px] rounded-full bg-status-success shrink-0',
          className
        )}
        aria-hidden
      />
    );
  }

  const fillMap: Record<Exclude<DotVariant, 'success'>, string> = {
    error: 'fill-status-error',
    warning: 'fill-status-warning',
    info: 'fill-status-info',
  };

  return (
    <svg
      className={clsx('h-[6px] w-[6px] shrink-0', className)}
      xmlns="http://www.w3.org/2000/svg"
      width="6"
      height="6"
      viewBox="0 0 6 6"
      aria-hidden
    >
      <circle cx="3" cy="3" r="3" className={fillMap[variant]} />
    </svg>
  );
}
