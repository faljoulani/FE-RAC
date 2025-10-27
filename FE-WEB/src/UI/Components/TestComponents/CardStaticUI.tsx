import * as React from 'react';
import clsx from 'clsx';
import { SitecoreLink } from '../Atoms/SitecoreLink';

type CardStaticProps = {
  /** Image URL (required) */
  imageSrc: string;
  /** Image alt text (required for a11y) */
  imageAlt: string;

  /** Card title */
  title: string;
  /** Card subtitle/description */
  subtitle?: string;

  /** Primary action */
  primaryLabel: string;
  primaryHref?: string;
  primaryAriaLabel?: string;

  /** Secondary action */
  secondaryLabel?: string;
  secondaryHref?: string;
  secondaryAriaLabel?: string;

  /** Optional wrapper className to adjust spacing/width outside */
  wrapperClassName?: string;
  /** Optional article className to tweak the card itself */
  className?: string;
};

export default function CardStaticUI({
  imageSrc,
  imageAlt,
  title,
  subtitle = '',
  primaryLabel,
  secondaryLabel,

  wrapperClassName,
  className,
}: CardStaticProps) {
  return (
    <div
      className={clsx(
        'min-h-screen w-full bg-gray-50 dark:bg-neutral-950 flex items-center justify-center p-6',
        wrapperClassName
      )}
    >
      <article
        className={clsx(
          'w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900',
          className
        )}
        aria-label="Promotional card"
      >
        {/* Image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover transition-transform duration-300 ease-out hover:scale-[1.03]"
            loading="lazy"
          />
        </div>

        {/* Body */}
        <div className="space-y-3 p-5">
          <h3 className="text-lg font-semibold leading-tight text-gray-900 dark:text-white">
            {title}
          </h3>

          {subtitle ? (
            <p className="text-sm leading-relaxed text-gray-600 dark:text-neutral-300">
              {subtitle}
            </p>
          ) : null}

          {/* Actions */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            {/* Primary button */}
            {/* <a
              href={primaryHref}
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm outline-none transition hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-900"
              aria-label={primaryAriaLabel ?? primaryLabel}
            >
              {primaryLabel}
            </a> */}
            {/* <Link
              field={primaryLabel}
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm outline-none transition hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-900"
            /> */}
            {secondaryLabel ? (
              <SitecoreLink
                linkXml={secondaryLabel}
                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm outline-none transition hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-900"
              />
            ) : null}

            {/* Secondary button (render only if label provided) */}
            {primaryLabel ? (
              // <a
              //   href={secondaryHref}
              //   className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-900 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:ring-neutral-600 dark:focus-visible:ring-offset-neutral-900"
              //   aria-label={secondaryAriaLabel ?? secondaryLabel}
              // >
              //   {secondaryLabel}
              // <Link
              //   field={secondaryLabel}
              //   className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-900 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:ring-neutral-600 dark:focus-visible:ring-offset-neutral-900"
              // />
              <SitecoreLink
                linkXml={primaryLabel}
                className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-900 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800 dark:focus-visible:ring-neutral-600 dark:focus-visible:ring-offset-neutral-900"
              />
            ) : (
              // </a>
              // keep layout stable if only one button
              <span aria-hidden className="hidden sm:block" />
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
