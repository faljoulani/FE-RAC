import React, { useEffect, useRef } from 'react';

export interface CheckboxProps {
  label: string;
  name: string;
  value?: string;
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  position?: 'left' | 'right';
  disabled?: boolean;
  emphasizeSelected?: boolean;
  className?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  label,
  name,
  value,
  checked = false,
  indeterminate = false,
  onChange,
  position = 'left',
  disabled = false,
  emphasizeSelected = true,
  className = '',
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate && !checked;
    }
  }, [indeterminate, checked]);

  const handleChange = () => {
    if (!disabled && onChange) onChange(!checked);
  };

  return (
    <label
      className={[
        'inline-flex select-none items-center gap-[0.5rem] p-[1rem]',
        position === 'left' ? 'flex-row-reverse' : 'flex-row',
        disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
        // focus = border only
        'border-[0.125rem] border-transparent focus-within:border-ocean-600',
        // base bg (selected gets subtle tint like radio)
        emphasizeSelected && checked ? 'bg-ocean-300/20' : 'bg-white',
        // hover bg
        !disabled && (checked ? 'hover:bg-ocean-100' : 'hover:bg-tertiary_hover'),
        // press bg
        !disabled && (checked ? 'active:bg-ocean-200' : 'active:bg-tertiary_press'),
        className,
      ].join(' ')}
    >
      {/* native input for a11y */}
      <input
        ref={inputRef}
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        className="peer sr-only"
      />

      {/* custom box */}
      <span
        aria-hidden="true"
        className={[
          'relative inline-flex items-center justify-center',
          'w-[1.25rem] h-[1.25rem]', // square
          // When checked/indeterminate: base blue + hover/press blues on the BOX
          checked || indeterminate
            ? [
                'border border-icon-secondary bg-icon-secondary',
                // hover → #164772 (icon.secondary_hover), press → #0B2741 (border_focus)
                !disabled &&
                  'peer-hover:bg-icon-secondary_hover peer-hover:border-icon-secondary_hover',
                !disabled && 'active:bg-border_focus active:border-border_focus',
              ].join(' ')
            : 'border border-tertiary_default peer-hover:border-tertiary_hover_2 bg-white',
          // Press ring when NOT selected
          !disabled &&
            !checked &&
            !indeterminate &&
            'active:ring-2 active:ring-tertiary_action active:ring-offset-0',
          // micro press
          !disabled && 'active:scale-95',
          // disabled
          disabled && 'border-grayScale-300 bg-grayScale-100',
        ].join(' ')}
      >
        {/* icon */}
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className={[
            'transition-all duration-200',
            'w-[0.75rem] h-[0.75rem]',
            checked || indeterminate ? 'opacity-100 scale-100' : 'opacity-0 scale-75',
            // checked: stroke-only white; indeterminate: filled white bar
            checked
              ? 'stroke-white fill-none'
              : indeterminate
                ? 'fill-white stroke-none'
                : 'stroke-transparent fill-transparent',
          ].join(' ')}
        >
          {indeterminate && !checked ? (
            <rect x="3" y="9" width="14" height="2" rx="0" />
          ) : (
            <path
              d="M4 10.5L8.5 15L16 6.5"
              stroke="#FFFFFF"
              strokeWidth="2"
              fill="none"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          )}
        </svg>
      </span>

      {/* label */}
      <span
        className={[
          'text-[1rem] leading-[1.5rem]',
          disabled ? 'text-grayScale-500' : 'text-text-secondary',
          emphasizeSelected && checked ? 'text-text-primary font-bold' : 'font-normal',
        ].join(' ')}
      >
        {label}
      </span>
    </label>
  );
};

export default Checkbox;
