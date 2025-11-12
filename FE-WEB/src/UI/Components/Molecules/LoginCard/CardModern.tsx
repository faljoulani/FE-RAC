'use client';

import React, { useState } from 'react';

/**
 * Modern Card Component - Node 2812:33960
 * (All sizes in rem, no px)
 */

const imgRachubLogo = 'https://www.figma.com/api/mcp/asset/5c565842-d671-4eab-b757-09b06ba5da5d';

export interface CardModernProps {
  onSSO?: () => void;
  language?: 'En' | 'Ar';
  onLanguageChange?: (lang: 'En' | 'Ar') => void;
  className?: string;
}

/* ==== Icons (inherit currentColor, sized via rem classes) ==== */
function GlobeIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <g clipPath="url(#clip0_3517_943)">
        <path
          d="M3 12C3 13.1819 3.23279 14.3522 3.68508 15.4442C4.13738 16.5361 4.80031 17.5282 5.63604 18.364C6.47177 19.1997 7.46392 19.8626 8.55585 20.3149C9.64778 20.7672 10.8181 21 12 21C13.1819 21 14.3522 20.7672 15.4442 20.3149C16.5361 19.8626 17.5282 19.1997 18.364 18.364C19.1997 17.5282 19.8626 16.5361 20.3149 15.4442C20.7672 14.3522 21 13.1819 21 12C21 9.61305 20.0518 7.32387 18.364 5.63604C16.6761 3.94821 14.3869 3 12 3C9.61305 3 7.32387 3.94821 5.63604 5.63604C3.94821 7.32387 3 9.61305 3 12Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.60156 9H20.4016"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.60156 15H20.4016"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.4997 3C9.81501 5.69961 8.92188 8.81787 8.92188 12C8.92188 15.1821 9.81501 18.3004 11.4997 21"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 3C14.1847 5.69961 15.0778 8.81787 15.0778 12C15.0778 15.1821 14.1847 18.3004 12.5 21"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_3517_943">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function ChevronDownIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <g clipPath="url(#clip0_3517_952)">
        <path
          d="M5 7.5L10 12.5L15 7.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_3517_952">
          <rect width="20" height="20" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

/* ==== Component ==== */
export default function CardModern({
  onSSO,
  language = 'En',
  onLanguageChange,
  className = '',
}: CardModernProps) {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  const handleLanguageChange = (lang: 'En' | 'Ar') => {
    onLanguageChange?.(lang);
    setIsLanguageOpen(false);
  };

  return (
    <div
      className={[
        // Base
        'bg-white',
        'rounded', // 0.25rem (replaces 4px)
        // Shadow: 0 0.5rem 0.75rem 0 rgba(0,0,0,.1)
        'shadow-[0_0.5rem_0.75rem_0_rgba(0,0,0,0.1)]',
        // Size
        'w-full',
        'max-w-[32.5rem]', // 520px -> 32.5rem
        // Spacing
        'p-8', // 2rem
        'flex flex-col gap-8',
        className,
      ].join(' ')}
    >
      {/* Header: Logo + Language Selector */}
      <div className="flex items-center justify-between">
        {/* Rachub Logo */}
        <div className="relative h-12 w-[6.4375rem] shrink-0">
          {/* 103px -> 6.4375rem */}
          <img
            src={imgRachubLogo}
            alt="Riyadh Airports"
            className="block h-full w-full object-contain"
          />
        </div>

        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setIsLanguageOpen(!isLanguageOpen)}
            className={[
              'flex items-center gap-2',
              'rounded-[0.4375rem]', // 7px -> 0.4375rem
              'px-3 py-2 pl-3', // Tailwind scale (rem)
              '',
              ,
              'transition-colors',
              'text-[color:var(--Colors-Surface-Secondary-Invert,#1F619B)]',
              'hover:bg-[color:rgb(31_97_155/0.06)]',
              'active:bg-[color:rgb(31_97_155/0.12)]',
            ].join(' ')}
            aria-label="Select language"
            aria-expanded={isLanguageOpen}
            type="button"
          >
            {/* Icons sized via rem */}
            <GlobeIcon className="h-6 w-6 shrink-0" />

            <span className="font-[Readex_Pro] text-sm font-medium">{language}</span>

            <ChevronDownIcon
              className={[
                'h-5 w-5 shrink-0 transition-transform',
                isLanguageOpen ? 'rotate-180' : 'rotate-0',
              ].join(' ')}
            />
          </button>

          {/* Dropdown */}
          {isLanguageOpen && (
            <div
              className={[
                'absolute right-0 top-full mt-1',
                'bg-white rounded-[0.4375rem]', // 7px
                'shadow-[0_0.25rem_0.5rem_0_rgba(0,0,0,0.1)]', // 0 4px 8px 0 -> rem
                'border border-grayScale-200',
                'py-1 px-0',
                'z-50',
              ].join(' ')}
              role="menu"
            >
              {(['En', 'Ar'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleLanguageChange(lang)}
                  className={[
                    'w-full px-4 py-2 text-left',
                    'text-sm font-medium',
                    'transition-colors',
                    language === lang
                      ? 'bg-[color:rgb(31_97_155/0.06)] text-[color:var(--Colors-Surface-Secondary-Invert,#1F619B)]'
                      : 'text-grayScale-900 hover:bg-grayScale-50',
                  ].join(' ')}
                  role="menuitem"
                  type="button"
                >
                  {lang}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col gap-6">
        {/* Heading */}
        <h1
          className={[
            'font-frutiger text-4xl font-bold',
            'leading-[3.5rem]', // 56px -> 3.5rem
            'text-[color:var(--Colors-Surface-Secondary-Invert,#1F619B)]',
            'whitespace-pre-wrap',
          ].join(' ')}
        >
          Login to Riyadh Airports
        </h1>

        {/* Description + Button */}
        <div className="flex flex-col gap-[4.375rem]">
          {/* 70px -> 4.375rem */}
          <p className="font-frutiger text-xl leading-7 text-grayScale-800">
            You&apos;ll be redirected to Microsoft to complete the sign-in.
          </p>

          <button
            onClick={onSSO}
            className={[
              'w-full h-12 rounded transition-colors duration-200',
              'bg-ocean-500 hover:bg-ocean-600 active:bg-ocean-700',
              'disabled:bg-grayScale-300 disabled:cursor-not-allowed',
              'font-frutiger font-bold text-sm text-white',
              'flex items-center justify-center gap-3',
            ].join(' ')}
            aria-label="Log in using SSO"
            type="button"
          >
            Log in using SSO
          </button>
        </div>
      </div>
    </div>
  );
}
