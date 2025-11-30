import * as React from 'react';
import clsx from 'clsx';
import arrow from '../../../../../assets/imgs/arrow-right.svg';

type QuickActionsProps = {
  headerLeft?: React.ReactNode;
  headerActionLabel?: React.ReactNode;
  children?: React.ReactNode;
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
        'flex flex-col items-start gap-4',
        'w-full max-w-full min-h-[13.625rem]',
        'pt-[0.5625rem] px-6 pb-6',
        'rounded md:bg-white bg-ocean-20', // 👈 container bg
        className
      )}
    >
      {/* Header */}
      <div
        className="
          flex w-full items-center justify-between py-4
          md:border-b md:border-[#E4E2DF]  /* 👈 divider only from md+ */
        "
      >
        <div className="text-[#164772] text-[1.25rem] leading-[1.75rem] font-bold font-['Frutiger LT Arabic']">
          {headerLeft}
        </div>

        <button type="button" className="flex items-center justify-center gap-2 p-0">
          <span className="text-[#1F619B] text-base leading-6 font-normal font-['Frutiger LT Arabic']">
            {headerActionLabel}
          </span>

          {/* Arrow: hidden on mobile, visible from md+ */}
          <span className="hidden md:flex justify-center items-center w-4 h-4">
            <img src={arrow?.src} alt="" className="w-4 h-4" />
          </span>
        </button>
      </div>

      {/* Body: scroll only inside here on mobile */}
      <div
        className="
    flex
    flex-nowrap
    items-start
    content-start
    gap-4
    overflow-x-auto
    overflow-y-visible
    w-[80vw]        /* 👈 width relative to screen */
    md:w-full       /* 👈 from md and up: full parent width */
    no-scrollbar
  "
      >
        {children}
      </div>
    </section>
  );
}
