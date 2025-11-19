'use client';

import React from 'react';

type GreetingComponentProps = {
  avatarSrc: string;
  avatarAlt?: string;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  className?: string;
};

export default function GreetingComponent({
  avatarSrc,
  avatarAlt = 'User avatar',
  title,
  subtitle,
  className,
}: GreetingComponentProps) {
  return (
    <div
      className={`
        flex
        w-[35.625rem]
        h-[13.625rem]
        pl-[1.5rem]
        pr-[1.4375rem]
        py-[3.1875rem]
        justify-center
        items-center
        rounded
        bg-white
        ${className ?? ''}
      `}
    >
      <div className="flex w-[32.6875rem] items-center gap-4 shrink-0">
        {/* Avatar */}
        <div
          className="
            flex-shrink-0
            w-[6.875rem]
            h-[6.875rem]
            rounded-[624.9375rem]
            border
            border-[#1F619B]
            overflow-hidden
          "
        >
          <img src={avatarSrc} alt={avatarAlt} className="w-full h-full object-cover" />
        </div>

        {/* RIGHT SIDE CONTENT WRAPPER */}
        <div
          className="
            flex
            w-[24.125rem]
            flex-col
            items-start
            gap-[0.75rem]
            shrink-0
          "
        >
          {/* TITLE (H2) */}
          <div
            className="
              self-stretch
              text-[#1F619B]
              font-['Frutiger_LT_Arabic']
              text-[2rem]
              font-bold
              leading-[3rem]
            "
          >
            {title}
          </div>

          {/* SUBTITLE */}
          <div
            className="
              text-[#4E504F]
              font-['Frutiger_LT_Arabic']
              text-[1.25rem]
              font-normal
              leading-[1.75rem]
            "
          >
            {subtitle}
          </div>
        </div>
      </div>
    </div>
  );
}
