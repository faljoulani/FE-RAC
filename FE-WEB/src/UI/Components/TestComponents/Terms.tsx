import { TextField } from '@sitecore-content-sdk/nextjs';
import React from 'react';

// Modern, accessible header for a Terms of Use page
// - TailwindCSS + Next.js + TypeScript
// - Same props as PrivacyPolicyHeader: title, description, optional lastUpdated
// - Slightly different decorative colors + icon to distinguish the page
//
// Example usage:
// <TermsOfUseHeader
//   title="Terms of Use"
//   description="Please read these terms carefully before using our services."
//   lastUpdated="October 29, 2025"
// />

export type TermsOfUseHeaderProps = {
  title: TextField;
  description: TextField;
  lastUpdated?: string;
  className?: string;
};

export default function TermsOfUseHeader({
  title,
  description,
  lastUpdated,
  className = '',
}: TermsOfUseHeaderProps) {
  return (
    <header
      aria-label="Terms of use header"
      className={[
        'relative isolate overflow-hidden',
        'rounded-3xl border border-slate-200/70 bg-white/70 shadow-sm backdrop-blur',
        'dark:border-neutral-800 dark:bg-neutral-900/60',
        'px-6 py-10 sm:px-10 sm:py-14',
        className,
      ].join(' ')}
    >
      {/* Decorative background: different tones from PrivacyPolicyHeader */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full blur-3xl opacity-40 sm:-left-10 sm:h-96 sm:w-96 bg-[radial-gradient(closest-side,theme(colors.fuchsia.300),transparent_70%)] dark:opacity-25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full blur-3xl opacity-40 sm:-right-10 sm:h-96 sm:w-96 bg-[radial-gradient(closest-side,theme(colors.amber.300),transparent_70%)] dark:opacity-25"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-3 py-1 text-xs font-medium tracking-wide text-slate-600 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300">
          {/* Inline document-shield icon (no external deps) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-4 w-4"
            aria-hidden
          >
            <path d="M9 7h6M9 11h6M9 15h3" strokeLinecap="round" />
            <path
              d="M6 4.5h7.2c.398 0 .78.158 1.06.44l3.3 3.3c.282.28.44.662.44 1.06V19.5A1.5 1.5 0 0116.5 21h-9A1.5 1.5 0 016 19.5v-15A1.5 1.5 0 017.5 3h.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Terms & Conditions
        </div>

        <h1 className="text-balance text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl sm:leading-tight dark:text-white">
          {title.value}
        </h1>

        {lastUpdated && (
          <p className="mt-2 text-sm text-slate-500 dark:text-neutral-400">
            Last updated: <time dateTime={new Date(lastUpdated).toISOString()}>{lastUpdated}</time>
          </p>
        )}

        <p className="mt-4 text-pretty text-base leading-7 text-slate-700 sm:text-lg sm:leading-8 dark:text-neutral-200">
          {description.value}
        </p>

        {/* Optional quick anchors (feel free to remove or adjust IDs to your sections) */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="#acceptable-use"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-400 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600"
          >
            Acceptable use
          </a>
          <a
            href="#limitations"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-400 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600"
          >
            Limitations
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-400 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600"
          >
            Contact us
          </a>
        </div>
      </div>
    </header>
  );
}
