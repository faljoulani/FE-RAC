// ArcBadge.tsx
type BadgeTone = 'error' | 'warning' | 'info' | 'success';

const bgByTone: Record<BadgeTone, string> = {
  error: 'bg-surface-error',
  warning: 'bg-surface-warning',
  info: 'bg-surface-info',
  success: 'bg-surface-success',
};

// per-tone text color (unchanged)
const textByTone: Record<BadgeTone, string> = {
  error: 'text-[var(--Colors-Text-Error,#982314)]',
  warning: 'text-[var(--Colors-Text-Warning,#8E3400)]',
  info: 'text-[var(--Colors-Text-Info,#045978)]',
  success: 'text-[var(--Colors-Text-Success,#035E4C)]',
};

export function ArcBadge({
  children,
  tone = 'info',
  className,
  direction = 'column',
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
  direction?: 'column' | 'row';
}) {
  return (
    <span
      className={[
        'inline-flex items-center gap-0 px-1 py-0 ',
        direction === 'column' ? 'flex-col' : 'flex-row',
        bgByTone[tone], // ← background behind text
        'text-[12px] leading-4 font-bold text-center font-frutiger',
        textByTone[tone], // ← text color
        className,
      ].join(' ')}
      role="status"
    >
      {children}
    </span>
  );
}
