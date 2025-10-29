import { TextField } from '@sitecore-content-sdk/nextjs';
import React from 'react';

// Modern, accessible header for a Privacy Policy page
// - TailwindCSS + Next.js + TypeScript
// - Pass title and description as props; optional lastUpdated for metadata
// - Subtle decorative gradients, glassy card, responsive typography
//
// Example usage:
// <PrivacyPolicyHeader
//   title="Privacy Policy"
//   description="We value your privacy. This policy explains what data we collect, how we use it, and your choices."
//   lastUpdated="October 29, 2025"
// />

export type PrivacyPolicyHeaderProps = {
  title: TextField;
  description: TextField;
  lastUpdated?: string;
  className?: string;
};

export default function PrivacyPolicyHeader({
  title,
  description,
  lastUpdated,
  className = '',
}: PrivacyPolicyHeaderProps) {
  return (
    <header
      aria-label="Privacy policy header"
      className={[
        'relative isolate overflow-hidden',
        'rounded-3xl border border-slate-200/70 bg-white/70 shadow-sm backdrop-blur',
        'dark:border-neutral-800 dark:bg-neutral-900/60',
        'px-6 py-10 sm:px-10 sm:py-14',
        className,
      ].join(' ')}
    >
      {/* Decorative background */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full blur-3xl opacity-40 sm:-right-10 sm:h-96 sm:w-96 bg-[radial-gradient(closest-side,theme(colors.indigo.300),transparent_70%)] dark:opacity-25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full blur-3xl opacity-40 sm:-left-10 sm:h-96 sm:w-96 bg-[radial-gradient(closest-side,theme(colors.sky.300),transparent_70%)] dark:opacity-25"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/70 px-3 py-1 text-xs font-medium tracking-wide text-slate-600 shadow-sm backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300">
          {/* Inline lock icon (no external deps) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-4 w-4"
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.5 10.5V7.875a4.875 4.875 0 10-9.75 0V10.5m-.75 0h11.25A1.5 1.5 0 0119.5 12v6.75A1.5 1.5 0 0118 20.25H6a1.5 1.5 0 01-1.5-1.5V12a1.5 1.5 0 011.5-1.5z"
            />
          </svg>
          Privacy & Data Protection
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

        {/* Optional: quick anchor actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="#your-rights"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-400 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600"
          >
            Your rights
          </a>
          <a
            href="#data-we-collect"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-400 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600"
          >
            Data we collect
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-400 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600"
          >
            Contact us
          </a>
        </div>
      </div>
    </header>
  );
}
