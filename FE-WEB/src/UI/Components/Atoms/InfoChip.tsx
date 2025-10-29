/* eslint-disable jsx-a11y/role-supports-aria-props */
// components/InfoChip.tsx
import React from 'react';

type InfoChipProps = {
  label: string;
  showArrow?: boolean; // trailing chevron (purely visual)
  disabled?: boolean; // non-interactive; just styles
  className?: string;
};

export function InfoChip({
  label,
  showArrow = true,
  disabled = false,
  className = '',
}: InfoChipProps) {
  return (
    <span
      className={[
        'inline-flex items-center justify-center gap-1 px-2 py-1',
        'border bg-grayScale-0',
        'font-frutiger text-[14px] leading-6 font-normal text-text-primary',
        // ocean border when enabled, gray when disabled
        disabled ? 'opacity-60 bg-grayScale-100 border-grayScale-300' : 'border-ocean-600',
        className,
      ].join(' ')}
      role="status"
      aria-disabled={disabled}
    >
      {/* Leading icon */}
      <span className="flex h-5 w-5 items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16.667"
          height="16.667"
          viewBox="0 0 16.667 16.667"
          aria-hidden="true"
        >
          <path
            d="M8.33333 0C3.73333 0 0 3.73333 0 8.33333C0 12.9333 3.73333 16.6667 8.33333 16.6667C12.9333 16.6667 16.6667 12.9333 16.6667 8.33333C16.6667 3.73333 12.9333 0 8.33333 0ZM8.33333 10.4167C7.18333 10.4167 6.25 9.48333 6.25 8.33333C6.25 7.18333 7.18333 6.25 8.33333 6.25C9.48333 6.25 10.4167 7.18333 10.4167 8.33333C10.4167 9.48333 9.48333 10.4167 8.33333 10.4167Z"
            className={disabled ? 'fill-icon-secondary_action_disabled' : 'fill-icon-secondary'}
          />
        </svg>
      </span>

      <span className="select-none">{label}</span>

      {showArrow && (
        <span className="flex h-5 w-5 items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              d="M7.69053 15C7.51501 15 7.33949 14.9391 7.20092 14.8087C6.93303 14.5564 6.93303 14.1389 7.20092 13.8867L11.3303 9.99891L7.20092 6.11111C6.93303 5.85888 6.93303 5.4414 7.20092 5.18917C7.46882 4.93694 7.91224 4.93694 8.18014 5.18917L12.7991 9.53794C13.067 9.79017 13.067 10.2077 12.7991 10.4599L8.18014 14.8087C8.04157 14.9391 7.86605 15 7.69053 15Z"
              className={disabled ? 'fill-icon-secondary_action_disabled' : 'fill-icon-secondary'}
            />
          </svg>
        </span>
      )}
    </span>
  );
}
