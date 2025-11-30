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
        w-full
        min-h-[13.625rem]        /* allow height to grow on small screens */
        md:pl-[1.5rem]
        pr-0
        py-0
        pl-0
        md:pr-[1.4375rem]
        md"py-[3.1875rem]
        rounded
        bg-ocean-20
        md:bg-white
        
        ${className ?? ''}
      `}
    >
      <div
        className="
          flex
          w-full
          p-4
          items-center
          gap-4
          shrink-0
          flex-wrap              /* allow wrapping on small screens */
          sm:flex-nowrap         /* keep on one line from sm and up */
        "
      >
        {/* Avatar */}
        <div
          className="
            flex-shrink-0
            w-[4rem]
            h-[4rem]
            md:w-[6.875rem]
            md:h-[6.875rem]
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
            flex-1               /* take remaining space */
            min-w-0              /* allow text to shrink/wrap inside flex */
            flex-col
            items-start
            md:gap-[0.75rem]
            gap-0
          "
        >
          {/* TITLE (H2) */}
          <div
            className="
              w-full
              text-[#1F619B]
              font-['Frutiger_LT_Arabic']
              text-[1.125rem]       /* slightly smaller for better responsiveness */
              md:text-[1.5rem]      /* original size on md+ */
              font-bold
              leading-[2.25rem]
              md:leading-[3rem]
              break-words
            "
          >
            {title}
          </div>

          {/* SUBTITLE */}
          <div
            className="
              w-full
              text-[#4E504F]
              font-['Frutiger_LT_Arabic']
              text-[0.875rem]
              md:text-[1.25rem]
              font-normal
              leading-[1.5rem]
              md:leading-[1.75rem]
              break-words
            "
          >
            {subtitle}
          </div>
        </div>
      </div>
    </div>
  );
}
