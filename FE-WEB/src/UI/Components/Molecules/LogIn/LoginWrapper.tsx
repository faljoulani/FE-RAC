import React from 'react';

/**
 * LoginWrapper
 * - Centers the login layout on the page
 * - Constrains to Figma desktop size (90rem × 64rem) at xl+
 * - Uses full viewport on smaller screens
 * - Background defaults to CSS var (--Colors-Greyscale-0, #FFF)
 */
type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function LoginWrapper({ children, className = '' }: Props) {
  return (
    <div className="min-h-dvh w-full bg-white]" role="application" aria-label="Login">
      {/* Page padding on small screens; remove at xl to match Figma edge */}
      <div className="mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        {/* The canvas: mobile=auto height, xl+=fixed 90rem×64rem */}
        <div
          className={[
            // layout
            'mx-auto',
            'w-full',
            'grid',
            // we keep it a single grid container so children can become columns later
            // size: constrain to Figma size only on large desktops
            'xl:max-w-full xl:h-[64rem]',
            // mobile/tablet: take the viewport height
            'xl:rounded-none',
            // subtle frame on light backgrounds (optional; remove if you don’t want it)
            'shadow-none',
            className,
          ].join(' ')}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
