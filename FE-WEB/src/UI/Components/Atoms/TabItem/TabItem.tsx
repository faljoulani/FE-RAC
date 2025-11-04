// UI/Components/Atoms/TabItem/TabItem.tsx
import React from 'react';
import { cn } from '../../../../lib/utils';

type Direction = 'row' | 'col';

type Props = {
  label: string;
  icon?: React.ReactNode;
  active?: boolean; // selected
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  direction?: Direction; // default 'row'
};

export default function TabItem({
  label,
  icon,
  active = false,
  disabled = false,
  onClick,
  className = '',
  direction = 'row',
}: Props) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'group inline-flex items-center justify-center',
        // ✅ Respect prop only; do NOT force column when selected
        direction === 'col' ? 'flex-col' : 'flex-row',

        // spacing via tokens
        'py-[var(--Spacing-Spacing-M,12px)] px-[var(--Spacing-Spacing-2XL,24px)]',
        'gap-[var(--spacing-spacingXs,4px)]',

        // visuals
        'outline-none transition-colors',
        'border-2 border-transparent', // avoid layout shift
        disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',

        // ── Background + border states ───────────────────────────────
        active
          ? [
              // default selected
              'bg-[rgba(31,97,155,0.10)]',
              'border-b-2 border-b-[var(--Colors-Border-Action-Secondary-Default,#1F619B)]',

              // hover when selected
              'enabled:hover:bg-[var(--Colors-Surface-Action-Secondary-Hover,#D0E1F0)]',
              'enabled:hover:border-b-[var(--Colors-Border-Action-Secondary-Hover,#164772)]',

              // press when selected
              'enabled:active:bg-[var(--Colors-Surface-Action-Secondary-Press,#A6C6E3)]',
              'enabled:active:border-b-[var(--Colors-Border-Action-Secondary-Press,#0B2741)]',
            ].join(' ')
          : [
              // not selected
              'bg-transparent',
              'enabled:hover:bg-[#F2F0EE]',
              'enabled:active:bg-[#E4E2DF]',
            ].join(' '),

        // Focus: outer border uses focus color; keep bottom border as secondary_default when selected
        'focus-visible:border-[var(--Colors-Border-Action-Focus,#0B2741)]',
        active && 'focus-visible:border-b-[var(--Colors-Border-Action-Secondary-Default,#1F619B)]',

        className
      )}
    >
      {/* Icon 24x24 */}
      <span
        className={cn(
          'inline-flex h-6 w-6 shrink-0 items-center justify-center',
          // default color (not selected)
          'text-[var(--Colors-Text-Secondary,#4E504F)]',

          // not selected hover/press
          !active && 'group-enabled:group-hover:text-[#3B3D3C] group-enabled:active:text-[#303231]',

          // selected defaults: #1F619B
          active && 'text-[var(--Colors-Border-Action-Secondary-Default,#1F619B)]',

          // selected hover → #164772
          active &&
            'group-enabled:group-hover:text-[var(--Colors-Border-Action-Secondary-Hover,#164772)]',

          // selected press → #0B2741
          active &&
            'group-enabled:active:text-[var(--Colors-Border-Action-Secondary-Press,#0B2741)]',

          // focus (not selected): keep #4E504F; focus + selected → back to #1F619B
          'group-focus-visible:text-[#4E504F]',
          active &&
            'group-focus-visible:text-[var(--Colors-Border-Action-Secondary-Default,#1F619B)]'
        )}
      >
        {icon ?? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6">
            <path
              fill="currentColor"
              d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 14.5C10.62 14.5 9.5 13.38 9.5 12C9.5 10.62 10.62 9.5 12 9.5C13.38 9.5 14.5 10.62 14.5 12C14.5 13.38 13.38 14.5 12 14.5Z"
            />
          </svg>
        )}
      </span>

      {/* Label — Intranet/Body/Medium/Regular */}
      <span
        className={cn(
          'font-frutiger text-[18px] leading-[28px] font-normal text-center',
          // default color (not selected)
          'text-[var(--Colors-Text-Secondary,#4E504F)]',

          // not selected hover/press
          !active && 'group-enabled:group-hover:text-[#3B3D3C] group-enabled:active:text-[#303231]',

          // selected defaults: #1F619B
          active && 'text-[var(--Colors-Border-Action-Secondary-Default,#1F619B)]',

          // selected hover → #164772
          active &&
            'group-enabled:group-hover:text-[var(--Colors-Border-Action-Secondary-Hover,#164772)]',

          // selected press → #0B2741
          active &&
            'group-enabled:active:text-[var(--Colors-Border-Action-Secondary-Press,#0B2741)]',

          // focus (not selected): keep #4E504F; focus + selected → back to #1F619B
          'group-focus-visible:text-[#4E504F]',
          active &&
            'group-focus-visible:text-[var(--Colors-Border-Action-Secondary-Default,#1F619B)]'
        )}
        style={{
          fontFamily: '"Frutiger LT Arabic", var(--font-frutiger, system-ui, sans-serif)',
        }}
      >
        {label}
      </span>
    </button>
  );
}
