// components/ButtonInfoChipHover.tsx
import React from 'react';

type Props = {
  label: string;
  showArrow?: boolean;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
};

export function ButtonInfoChip({
  label,
  showArrow = true,
  disabled = false,
  className = '',
  onClick,
}: Props) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={[
        'group inline-flex items-center justify-center gap-1 px-2 py-1',
        'border bg-grayScale-0 border-grayScale-300 enabled:border-ocean-600 disabled:border-grayScale-300',
        'font-frutiger text-[14px] leading-6 font-normal text-text-primary',
        'transition-all duration-150 ease-out',

        // Hover (enabled): border -> #164772 (2px)
        'enabled:hover:border-2 enabled:hover:border-[var(--Colors-Border-Action-Secondary-Hover,#164772)]',

        // Active (enabled): border -> #0B2741 (2px)
        'enabled:active:border-2 enabled:active:border-[var(--Colors-Border-Action-Secondary-Pressed,#0B2741)]',

        // Focus-visible (keyboard)
        'focus:outline-none',
        'focus-visible:border-2 focus-visible:border-[var(--Colors-Border-Action-Secondary-Hover,#164772)]',
        'focus-visible:ring-2 focus-visible:ring-ocean-600/40 focus-visible:ring-offset-2',

        // Disabled
        disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
        className,
      ].join(' ')}
    >
      {/* Leading icon */}
      <span
        className={[
          'flex h-5 w-5 items-center justify-center',
          'text-icon-secondary', // base
          'group-hover:text-icon-secondary_hover', // hover -> #164772
          'group-active:text-icon-secondary_pressed', // active -> #0B2741
          'group-focus-visible:text-icon-secondary_hover', // focus -> #164772
          'group-disabled:text-icon-secondary_action_disabled',
        ].join(' ')}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16.667"
          height="16.667"
          viewBox="0 0 16.667 16.667"
          className="fill-current"
          aria-hidden="true"
        >
          <path d="M8.33333 0C3.73333 0 0 3.73333 0 8.33333C0 12.9333 3.73333 16.6667 8.33333 16.6667C12.9333 16.6667 16.6667 12.9333 16.6667 8.33333C16.6667 3.73333 12.9333 0 8.33333 0ZM8.33333 10.4167C7.18333 10.4167 6.25 9.48333 6.25 8.33333C6.25 7.18333 7.18333 6.25 8.33333 6.25C9.48333 6.25 10.4167 7.18333 10.4167 8.33333C10.4167 9.48333 9.48333 10.4167 8.33333 10.4167Z" />
        </svg>
      </span>

      {/* Label */}
      <span
        className={[
          'select-none',
          // hover/active/focus text -> #303231
          'group-hover:text-text-primary',
          'group-active:text-text-primary',
          'group-focus-visible:text-text-primary',
        ].join(' ')}
      >
        {label}
      </span>

      {showArrow && (
        <span
          className={[
            'flex h-5 w-5 items-center justify-center',
            'text-icon-secondary', // base
            'group-hover:text-icon-secondary_hover', // hover -> #164772
            'group-active:text-icon-secondary_pressed', // active -> #0B2741
            'group-focus-visible:text-icon-secondary_hover',
            'group-disabled:text-icon-secondary_action_disabled',
          ].join(' ')}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            className="fill-current"
            aria-hidden="true"
          >
            <path d="M7.69053 15C7.51501 15 7.33949 14.9391 7.20092 14.8087C6.93303 14.5564 6.93303 14.1389 7.20092 13.8867L11.3303 9.99891L7.20092 6.11111C6.93303 5.85888 6.93303 5.4414 7.20092 5.18917C7.46882 4.93694 7.91224 4.93694 8.18014 5.18917L12.7991 9.53794C13.067 9.79017 13.067 10.2077 12.7991 10.4599L8.18014 14.8087C8.04157 14.9391 7.86605 15 7.69053 15Z" />
          </svg>
        </span>
      )}
    </button>
  );
}
