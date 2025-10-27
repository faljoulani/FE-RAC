// components/RadioButton.tsx
import React from 'react';

export interface RadioButtonProps {
  label: string;
  name: string;
  value: string;
  checked?: boolean;
  onChange?: (value: string) => void;
  position?: 'left' | 'right';
  disabled?: boolean;
  emphasizeSelected?: boolean;
  className?: string;
}

const RadioButton: React.FC<RadioButtonProps> = ({
  label,
  name,
  value,
  checked = false,
  onChange,
  position = 'left',
  disabled = false,
  emphasizeSelected = true,
  className = '',
}) => {
  const handleChange = () => {
    if (!disabled && onChange) onChange(value);
  };

  return (
    <label
      className={[
        'inline-flex select-none items-center gap-[0.5rem] p-[1rem] ',
        position === 'left' ? 'flex-row-reverse' : 'flex-row',
        disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
        // Focus = border only
        'border-[0.125rem] border-transparent focus-within:border-ocean-600',
        // Base background (selected gets a subtle tint)
        emphasizeSelected && checked ? 'bg-ocean-300/20' : 'bg-white',
        // Hover background (conditional)
        !disabled && (checked ? 'hover:bg-ocean-100' : 'hover:bg-tertiary_hover'),
        // Press background (conditional)
        !disabled && (checked ? 'active:bg-ocean-200' : 'active:bg-tertiary_press'),
        className,
      ].join(' ')}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        className="peer sr-only"
      />

      {/* bullet */}
      <span
        aria-hidden="true"
        className={[
          'relative inline-flex items-center justify-center',
          'w-[1.25rem] h-[1.25rem] rounded-full',
          // RING / BORDER LOGIC:
          // - not selected: normal ring = tertiary_default, hover ring = tertiary_hover_2
          // - selected:     ring = border_focus
          checked
            ? 'border border-border_focus'
            : 'border border-tertiary_default peer-hover:border-tertiary_hover_2',
          'bg-white',
          // inner dot
          "after:content-[''] after:block after:rounded-full after:transition-transform after:duration-200",
          'after:w-[0.625rem] after:h-[0.625rem] after:scale-0',
          checked ? 'after:scale-100 after:bg-icon-secondary' : 'after:bg-transparent',
          // press-only ring when NOT selected
          !disabled && !checked && 'active:ring-2 active:ring-tertiary_action active:ring-offset-0',
          // nice press micro-interaction
          !disabled && 'active:scale-95',
          // disabled
          disabled && 'border-grayScale-300 bg-grayScale-100',
        ].join(' ')}
      />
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

export default RadioButton;
