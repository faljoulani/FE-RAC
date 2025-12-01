import * as React from 'react';
import clsx from 'clsx';
import arrow from '../../../../../assets/imgs/arrow-right.svg';
type QuickActionsProps = {
  /** Left side title text (e.g. "Quick actions") */
  headerLeft?: React.ReactNode;
  /** Text of the right-side action button (e.g. "View all") */
  headerActionLabel?: React.ReactNode;
  /** Content below the header (the actual quick actions) */
  children?: React.ReactNode;
  /** Optional extra classes to tweak layout */
  className?: string;
};

export default function QuickActions({
  headerLeft = 'Quick actions',
  headerActionLabel = 'View all',
  children,
  className,
}: QuickActionsProps) {
  return (
    <section
      className={clsx(
        // layout
        'flex flex-col items-start gap-4 shrink-0',
        // sizing
        'w-[34.3125rem] h-[13.625rem]',
        // padding (top is custom)
        'pt-[0.5625rem] px-6 pb-6',
        // visual
        'rounded bg-white',
        className
      )}
    >
      {/* 🔹 Header row */}
      <div className="flex w-full items-center justify-between py-4 border-b border-[#E4E2DF]">
        {/* LEFT: title */}
        <div className="text-[#164772] text-[1.25rem] leading-[1.75rem] font-bold font-['Frutiger LT Arabic']">
          {headerLeft}
        </div>

        {/* RIGHT: button with text + icon */}
        <button type="button" className="flex items-center justify-center gap-2 p-0">
          {/* Text */}
          <span className="text-[#1F619B] text-base leading-6 font-normal font-['Frutiger LT Arabic']">
            {headerActionLabel}
          </span>

          {/* Icon container */}
          <span className="flex justify-center items-center w-4 h-4">
            {/* Dummy icon image until you import the real one */}
            <img src={arrow?.src} alt="" className="w-4 h-4" />
          </span>
        </button>
      </div>

      {/* 🔹 Body content (we'll design layout next) */}
      {/* 🔹 Body content: quick action items wrapper */}
      <div className="flex h-[6.8125rem] items-start content-start gap-4 shrink-0 self-stretch flex-wrap">
        {children}
      </div>
    </section>
  );
}
