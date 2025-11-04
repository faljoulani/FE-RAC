// components/ContentItem.tsx
import * as React from 'react';
import clsx from 'clsx';

type Props = React.HTMLAttributes<HTMLDivElement> & {
  label: string;
  selected?: boolean;
  className?: string;
};

export default function ContentItem({ label, selected = false, className, ...rest }: Props) {
  return (
    <div
      tabIndex={0}
      role="button"
      aria-pressed={selected}
      className={clsx(
        // base layout
        'flex w-[7.5rem] justify-center items-center gap-0',
        'py-[var(--Spacing-Spacing-L,16px)] px-[var(--Spacing-Spacing-2XL,24px)]',
        'font-frutiger border transition-colors',
        'border-transparent focus-visible:outline-none',

        // -------- Unselected --------
        !selected && [
          'text-text-secondary',
          'hover:bg-surfaceAction-tertiary_hover',
          'active:bg-surfaceAction-tertiary_press',
          'focus-visible:bg-surfaceAction-focus_bg',
          'focus-visible:border-ocean-800',
          'font-normal', // weight normal when not selected
          // size can stay default unless you also want text-sm/leading-6 here
        ],

        // -------- Selected --------
        selected && [
          // colors (selected)
          'bg-surfaceAction-secondary_default text-icon-secondary',
          'border-borderAction-secondary_default',
          'hover:bg-surfaceAction-secondary_hover hover:text-icon-secondary_hover hover:border-borderAction-secondary_hover',
          'active:bg-surfaceAction-secondary_pressed active:text-icon-secondary_pressed active:border-borderAction-secondary_pressed',

          // focus selected border: 2px solid var(--Colors-Border-Action-Focus, #0B2741)
          'focus-visible:border-2',
          'focus-visible:border-[var(--Colors-Border-Action-Focus,#0B2741)]',

          // ✅ requested typography for selected:
          // font-family: "Frutiger LT Arabic"; font-size: 14px; font-weight: 700; line-height: 24px; font-style: normal
          'text-sm leading-6 font-bold not-italic',
        ],

        className
      )}
      {...rest}
    >
      {label}
    </div>
  );
}
