import React from 'react';

/**
 * InnerContent
 * - Holds: [Left visual]  ——gap——  [Right login card]
 * - Figma @ xl+: width 73.25rem, height 32.0625rem, gap 7.5rem, centered
 * - Mobile/Tablet: stacks vertically, full width, auto height
 */
type Props = {
  left: React.ReactNode; // e.g., your photo mosaic
  right: React.ReactNode; // e.g., the login card
  className?: string;
};

export default function InnerContent({ left, right, className = '' }: Props) {
  return (
    <div
      className={[
        // layout
        'flex items-center',
        // mobile-first: stack
        'flex-col gap-8 px-4 sm:px-6',
        // desktop: row with exact Figma size & gap
        'xl:flex-row xl:gap-[7.5rem]',
        'xl:w-full xl:h-full xl:flex-shrink-0',
        className,
      ].join(' ')}
    >
      <div className="w-full xl:w-auto">{left}</div>
      <div className="w-full xl:w-auto">{right}</div>
    </div>
  );
}
