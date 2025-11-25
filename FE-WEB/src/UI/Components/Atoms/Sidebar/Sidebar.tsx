'use client';

import React, { useState } from 'react';

const navItems = ['Inbox', 'Starred', 'Send email', 'Drafts'];

type SidebarProps = {
  activeIndex: number;
  onChange: (index: number) => void;
};

export default function Sidebar({ activeIndex, onChange }: SidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    // hidden on small screens
    <aside
      className={`hidden md:flex relative z-30 h-screen flex-col text-white transition-[width] duration-300 ease-in-out
      ${open ? 'w-60' : 'w-[6.3125rem]'}`}
      style={{
        background: 'linear-gradient(358deg, #502C84 -2.83%, #164772 93.61%)',
      }}
    >
      <div className="relative h-16">
        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
          className="
            flex items-center justify-center
            w-[2.016rem] h-[2rem]
            rounded-full
            hover:bg-white/10
            focus:outline-none
            absolute
            top-[150%]
            -translate-y-1/2
            -right-[1.008rem]
            z-40
          "
        >
          <ArrowCircleIcon
            className={`transition-transform duration-200 bg-ocean-600 rounded-full ${
              open ? 'rotate-180' : 'rotate-0'
            }`}
          />
        </button>
      </div>

      {/* Nav items */}
      <nav className="mt-12 space-y-1">
        {navItems.map((text, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={text}
              onClick={() => onChange(index)}
              className={[
                'group flex items-center text-sm font-medium transition-colors rounded-[0.5rem] h-[3.5rem]',
                // open vs collapsed: width + alignment + gap
                open ? 'w-full justify-start gap-3' : 'w-[3.5rem] justify-center mx-auto',
                // selected vs unselected wrapper (no gap here)
                isActive ? (open ? 'bg-[#A6C6E3] px-4' : 'bg-[#A6C6E3]') : open ? 'pl-4 pr-3' : '',
              ].join(' ')}
            >
              {/* Icon wrapper */}
              <span
                className={[
                  'flex items-center justify-center',
                  'w-6 h-6', // 1.5rem x 1.5rem
                  'flex-shrink-0',
                  isActive ? 'text-[#0B2741]' : 'text-[#EDF4FB]',
                ].join(' ')}
              >
                <GridIcon />
              </span>

              {/* Label */}
              <span
                className={[
                  'whitespace-nowrap transition-all duration-200',
                  open ? 'opacity-100 ml-1' : 'opacity-0 ml-0 w-0 overflow-hidden',
                ].join(' ')}
              >
                {text}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

/** Your circular arrow SVG as React component */
function ArrowCircleIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="27"
      height="27"
      viewBox="0 0 27 27"
      fill="none"
      className={className}
    >
      <path
        d="M13.4399 26.417C6.1708 26.4169 0.249691 20.5405 0.249513 13.334C0.249514 6.12734 6.17069 0.250125 13.4399 0.249999C20.7093 0.249999 26.6304 6.12727 26.6304 13.334C26.6302 20.5406 20.7092 26.417 13.4399 26.417ZM10.8579 18.9248C11.3451 19.4081 12.148 19.4081 12.6353 18.9248L17.3794 14.2178C17.8677 13.7333 17.8677 12.9337 17.3794 12.4492L12.6353 7.74316C12.3842 7.49406 12.064 7.37695 11.7466 7.37695C11.4292 7.37698 11.109 7.4941 10.8579 7.74316C10.3701 8.22752 10.3701 9.02636 10.8579 9.51074L14.7124 13.334L10.8579 17.1562C10.3698 17.6407 10.3697 18.4404 10.8579 18.9248Z"
        fill="#EDF4FB"
        stroke="#1F619B"
        strokeWidth="0.5"
      />
    </svg>
  );
}

/** Grid icon uses currentColor so Tailwind classes can control its color */
function GridIcon() {
  return (
    <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 20" fill="none">
      <path
        d="M18.05 4.81774L12.29 0.78774C10.72 -0.31226 8.31 -0.252259 6.8 0.917741L1.79 4.82774C0.79 5.60774 0 7.20774 0 8.46774V15.3677C0 17.9177 2.07 19.9977 4.62 19.9977H15.4C17.95 19.9977 20.02 17.9277 20.02 15.3777V8.59774C20.02 7.24774 19.15 5.58774 18.05 4.81774ZM10.76 15.9977C10.76 16.4077 10.42 16.7477 10.01 16.7477C9.6 16.7477 9.26 16.4077 9.26 15.9977V12.9977C9.26 12.5877 9.6 12.2477 10.01 12.2477C10.42 12.2477 10.76 12.5877 10.76 12.9977V15.9977Z"
        fill="currentColor"
      />
    </svg>
  );
}
