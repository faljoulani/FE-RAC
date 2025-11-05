'use client';

import Link from 'next/link';
import clsx from 'clsx';
import * as React from 'react';
import { usePathname } from 'next/navigation';

type Crumb = { label: string; href: string };

type BreadcrumbProps = {
  items: Crumb[];
  homeHref?: string;
  className?: string;
  /** One or more hrefs that should be styled as “selected”. If omitted, current pathname is used. */
  selectedHref?: string | string[];
  /** Optional matcher if you need custom logic (e.g., startsWith) */
  isSelectedHref?: (href: string) => boolean;
};

const HomeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    {...props}
  >
    <path
      d="M20.0402 6.82L14.2802 2.79C12.7102 1.69 10.3002 1.75 8.79023 2.92L3.78023 6.83C2.78023 7.61 1.99023 9.21 1.99023 10.47V17.37C1.99023 19.92 4.06023 22 6.61023 22H17.3902C19.9402 22 22.0102 19.93 22.0102 17.38V10.6C22.0102 9.25 21.1402 7.59 20.0402 6.82ZM12.7502 18C12.7502 18.41 12.4102 18.75 12.0002 18.75C11.5902 18.75 11.2502 18.41 11.2502 18V15C11.2502 14.59 11.5902 14.25 12.0002 14.25C12.4102 14.25 12.7502 14.59 12.7502 15V18Z"
      fill="currentColor"
    />
  </svg>
);

const ArrowRight: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.83222 6.0672L12.2732 9.46145C12.4184 9.60472 12.5 9.799 12.5 10.0016C12.5 10.2041 12.4184 10.3984 12.2733 10.5417L8.83255 13.9356L8.83194 13.9362C8.69165 14.078 8.50097 14.1606 8.30014 14.1663C8.14425 14.1708 7.99059 14.1287 7.85936 14.0456C7.72813 13.9625 7.62539 13.8422 7.56459 13.7005C7.50379 13.5589 7.48776 13.4024 7.5186 13.2516C7.54938 13.1011 7.62542 12.9633 7.73679 12.856L7.73743 12.8554L10.6306 10.0016L7.7371 7.14743C7.66324 7.07723 7.60425 6.99325 7.56356 6.90038C7.52268 6.80708 7.50109 6.70668 7.50004 6.60506C7.49899 6.50343 7.51851 6.40262 7.55746 6.30852C7.5964 6.21443 7.65399 6.12895 7.72684 6.05708C7.7997 5.98522 7.88636 5.92842 7.98175 5.89C8.07714 5.85158 8.17934 5.83233 8.28237 5.83336C8.3854 5.8344 8.48718 5.85569 8.58176 5.89602C8.67592 5.93616 8.76105 5.99435 8.83222 6.0672Z"
      fill="#4E504F"
    />
  </svg>
);

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  homeHref = '/',
  className,
  selectedHref,
  isSelectedHref,
}) => {
  const pathname = usePathname?.() || '';
  const selectedSet =
    selectedHref == null
      ? null
      : new Set(Array.isArray(selectedHref) ? selectedHref : [selectedHref]);

  const isSelected = (href: string) => {
    if (isSelectedHref) return isSelectedHref(href);
    if (selectedSet) return selectedSet.has(href);
    return pathname === href; // fallback: current route
  };

  return (
    <nav
      aria-label="Breadcrumb"
      className={clsx(
        'flex items-center',
        'py-[var(--Spacing-Spacing-2XL,1.5rem)] px-[var(--Spacing-96,6rem)]',
        'gap-[var(--Spacing-Spacing-S,0.5rem)]',
        className
      )}
    >
      <Link
        href={homeHref}
        aria-label="Home"
        className={[
          'group flex w-7 h-7 items-center justify-center shrink-0',
          'text-icon-secondary hover:text-icon-secondary_hover active:text-icon-secondary_pressed focus-visible:text-icon-secondary_pressed',
          'focus:outline-none focus-visible:border-2 focus-visible:border-borderAction-focus',
        ].join(' ')}
      >
        <HomeIcon className="w-6 h-6" />
      </Link>

      <ol className="flex items-center gap-[var(--Spacing-Spacing-S,0.5rem)]">
        {items.map((item) => {
          const selected = isSelected(item.href);

          return (
            <li key={item.href} className="flex items-center">
              <span className="flex w-5 h-5 items-center justify-center" aria-hidden="true">
                <ArrowRight />
              </span>

              <Link
                href={item.href}
                aria-current={selected ? 'page' : undefined}
                className={clsx(
                  // layout
                  'relative inline-flex flex-col justify-center items-start p-0 gap-0',
                  // base typography (Frutiger, 14px, 24px line-height)
                  'font-frutiger text-[0.875rem] leading-6',
                  // weight + color per state
                  selected
                    ? [
                        'font-normal', // 400
                        'text-text-primary',
                        // lock the look: no hover/press underline when selected
                        'after:hidden pointer-events-none',
                      ]
                    : [
                        'font-light', // 300 (default)
                        'text-text-secondary',
                        // underline animation (hover/press)
                        "after:content-[''] after:absolute after:inset-x-0 after:bottom-0",
                        'after:h-0 after:self-stretch after:border-b after:border-b-transparent',
                        'after:origin-left after:scale-x-0 transition-[transform] duration-150',
                        'hover:after:scale-x-100 hover:after:border-b-[var(--Colors-Border-Action-Primary-Hover,#2574BB)]',
                        'active:after:scale-x-100 active:after:border-b-[var(--Colors-Border-Action-Primary-Press,#164772)]',
                      ]
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
