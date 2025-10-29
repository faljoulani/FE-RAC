import React from 'react';

type Size = 'small' | 'medium' | 'large';
type Variant = 'default' | 'invert' | 'error' | 'info' | 'warning';

const sizeClasses: Record<Size, string> = {
  small: 'px-2 py-1 text-sm gap-1',
  medium: 'px-2 py-1.5 text-base gap-1.5',
  large: 'px-4 py-2 text-xl gap-2',
};

const iconSizes: Record<Size, string> = {
  small: 'h-4 w-4', // 16px
  medium: 'h-5 w-5', // 20px
  large: 'h-6 w-6', // 24px
};

const iconOffsets: Record<Size, string> = {
  small: 'top-[-0.04rem]',
  medium: 'top-[-0.04rem]',
  large: 'top-[-0.15rem]',
};

// background + text per variant
const variantClasses: Record<Variant, string> = {
  default: 'bg-ocean-50 text-ocean-600',
  invert: 'bg-ocean-600 text-ocean-50',

  // 3) Error
  // bg: #FEEBE9, text: #982314
  error: 'bg-[#FEEBE9] text-[#982314]',

  // 4) Info
  // bg: #E6F6FC, text: #045978
  info: 'bg-[#E6F6FC] text-[#045978]',

  // 5) Warning
  // bg: #FFEFE6, text: #8E3400
  warning: 'bg-[#FFEFE6] text-[#8E3400]',
};

// icon color per variant (others inherit container text color)
const variantIconClasses: Partial<Record<Variant, string>> = {
  // Error icon: #F93822
  error: 'text-[#F93822]',
  // Info icon: #00A9E0
  info: 'text-[#00A9E0]',
  // Warning icon: #FF5E00
  warning: 'text-[#FF5E00]',
};

// inline SVG icon that inherits currentColor (set via classes above)
const DotCircleIcon = ({ className = '' }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={className}
  >
    <path
      fill="currentColor"
      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 14.5C10.62 14.5 9.5 13.38 9.5 12C9.5 10.62 10.62 9.5 12 9.5C13.38 9.5 14.5 10.62 14.5 12C14.5 13.38 13.38 14.5 12 14.5Z"
    />
  </svg>
);

export const ActionBadge = ({
  text,
  size = 'medium',
  variant = 'default',
  showIcons = true,
  className = '',
}: {
  text: string;
  size?: Size;
  variant?: Variant;
  showIcons?: boolean;
  className?: string;
}) => {
  const iconTone = variantIconClasses[variant] ?? ''; // inherit when empty

  return (
    <div
      className={`inline-flex items-center justify-center font-medium ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {showIcons && (
        <DotCircleIcon
          className={`${iconSizes[size]} relative align-middle ${iconOffsets[size]} ${iconTone}`}
        />
      )}

      <span className="leading-none align-middle">{text}</span>

      {showIcons && (
        <DotCircleIcon
          className={`${iconSizes[size]} relative align-middle ${iconOffsets[size]} ${iconTone}`}
        />
      )}
    </div>
  );
};
