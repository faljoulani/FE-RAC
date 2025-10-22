import React from 'react';

// Static Card component (no props) built for Next.js + TypeScript with Tailwind CSS
// - Image (16:9)
// - Title
// - Subtitle
// - Primary & Secondary buttons
// Copy this file as `CardStatic.tsx` and import it anywhere in your Next project.

export default function CardStatic() {
  return (
    <div className="min-h-screen w-full bg-gray-50 dark:bg-neutral-950 flex items-center justify-center p-6">
      <article
        className="w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
        aria-label="Promotional card"
      >
        {/* Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=1400&auto=format&fit=crop"
            alt="A calm, minimal workspace with a plant and a laptop"
            className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.03]"
            loading="lazy"
          />
        </div>

        {/* Body */}
        <div className="space-y-3 p-5">
          <h3 className="text-lg font-semibold leading-tight text-gray-900 dark:text-white">
            Effortless Productivity
          </h3>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-neutral-300">
            Organize your day with a clean, distraction‑free setup. Get started in seconds and stay
            focused.
          </p>

          {/* Actions */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {/* Primary button */}
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm outline-none transition hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-900"
              aria-label="Get started"
            >
              Get started
            </a>

            {/* Secondary button */}
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-900 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:ring-neutral-600 dark:focus-visible:ring-offset-neutral-900"
              aria-label="Learn more"
            >
              Learn more
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
