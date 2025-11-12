import React from 'react';

/**
 * BluePanel (left column)
 * Spec:
 *  - display: flex; flex-direction: column; justify-content: center; align-items: center
 *  - width: 37.5rem; height: 64rem; flex-shrink: 0 (at xl+)
 *  - aspect-ratio: 75 / 128 (on small screens)
 *  - diagonal right edge (clip-path)
 *  - color from design token with safe fallback
 */
type Props = {
  children?: React.ReactNode;
  className?: string;
};

export default function BluePanel({ children, className = '' }: Props) {
  return (
    <div
      className={[
        // positioning & sizing
        'relative isolate',
        // mobile-first: full width banner with aspect; becomes fixed column at xl
        'w-full aspect-[75/128] sm:aspect-[3/2] xl:aspect-auto',
        'xl:w-[37.5rem] xl:h-[64rem] xl:flex-shrink-0',
        // color (token + fallback)
        'bg-[var(--Colors-Surface-Secondary-Invert,#2574BB)]',
        // diagonal right edge – tweak percentages if you need to match Figma exactly
        '[clip-path:polygon(0_0,100%_0,100%_58%,0_100%)]',
        // layout
        'flex flex-col items-center justify-center',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}
