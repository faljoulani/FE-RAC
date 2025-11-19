'use client';

import React from 'react';

type GreetingComponentProps = {
  children?: React.ReactNode;
  className?: string; // extra classes for the OUTER wrapper
  avatarSrc?: string;
  avatarAlt?: string;
};

export default function GreetingComponent({
  children,
  className,
  avatarSrc,
  avatarAlt = 'User avatar',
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
      <div
        className="
          flex
          w-[32.6875rem]
          items-center
          gap-4
          shrink-0
        "
      >
        {avatarSrc && (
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
        )}

        {children}
      </div>
    </div>
  );
}
