// components/Pagination.tsx
import React, { useMemo, useEffect, useState } from 'react';

type PaginationProps = {
  totalPages: number; // total pages (>= 1)
  currentPage: number; // 1-based
  onPageChange: (page: number) => void;
  siblingCount?: number; // desktop sibling count (default 1)
  className?: string;
  previousLabel?: string;
  nextLabel?: string;
};

const DOTS = '…';

function range(start: number, end: number) {
  const length = end - start + 1;
  return Array.from({ length }, (_, i) => start + i);
}

function usePagination({
  totalPages,
  currentPage,
  siblingCount = 1,
}: {
  totalPages: number;
  currentPage: number;
  siblingCount?: number;
}) {
  return useMemo<(number | string)[]>(() => {
    const totalNumbers = siblingCount * 2 + 5; // first, last, current, 2*siblings
    if (totalNumbers >= totalPages) return range(1, totalPages);

    const leftSibling = Math.max(currentPage - siblingCount, 1);
    const rightSibling = Math.min(currentPage + siblingCount, totalPages);

    const showLeftDots = leftSibling > 2;
    const showRightDots = rightSibling < totalPages - 1;

    const firstPage = 1;
    const lastPage = totalPages;

    if (!showLeftDots && showRightDots) {
      const leftRange = range(1, 3 + 2 * siblingCount);
      return [...leftRange, DOTS, lastPage];
    }

    if (showLeftDots && !showRightDots) {
      const rightRange = range(totalPages - (2 * siblingCount + 2), totalPages);
      return [firstPage, DOTS, ...rightRange];
    }

    const middleRange = range(leftSibling, rightSibling);
    return [firstPage, DOTS, ...middleRange, DOTS, lastPage];
  }, [totalPages, currentPage, siblingCount]);
}

export default function Pagination({
  totalPages,
  currentPage,
  onPageChange,
  siblingCount = 1,
  className = '',
  previousLabel = 'Previous',
  nextLabel = 'Next',
}: PaginationProps) {
  // Compact mode on small screens ⇒ fewer neighbors for better fit
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia('(max-width: 640px)');
    const handler = (e: MediaQueryListEvent | MediaQueryList) =>
      setCompact(!!('matches' in e ? e.matches : (e as MediaQueryList).matches));
    // initial
    handler(mql);
    // subscribe
    mql.addEventListener?.('change', handler as (e: MediaQueryListEvent) => void);
    return () => mql.removeEventListener?.('change', handler as (e: MediaQueryListEvent) => void);
  }, []);

  const effectiveSiblings = compact ? 0 : siblingCount;
  const pages = usePagination({ totalPages, currentPage, siblingCount: effectiveSiblings });

  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  const go = (p: number) => {
    if (p < 1 || p > totalPages || p === currentPage) return;
    onPageChange(p);
  };

  return (
    <nav
      aria-label="Pagination Navigation"
      className={[
        // Wrapper: flex; center; responsive height; max 1240px
        'flex w-full max-w-[1240px] h-[48px] sm:h-[60px] items-center justify-between',
        // horizontal padding for small screens
        'px-2 sm:px-4 mx-auto',
        className,
      ].join(' ')}
    >
      {/* Previous */}
      <button
        type="button"
        onClick={() => canPrev && go(currentPage - 1)}
        disabled={!canPrev}
        className={[
          // pb-1; center; gap adjusts per screen
          'flex pb-1 items-center justify-center gap-2',
          canPrev ? 'text-ocean-600' : 'text-grayScale-400 cursor-not-allowed',
          'select-none',
        ].join(' ')}
      >
        {/* arrow back: 24x24 */}
        <span className="flex w-6 h-6 items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none">
            <path
              d="M9.57 5.93L3.5 12l6.07 6.07"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20.5 12H3.67"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        {/* Hide label on mobile to save space */}
        <span className="hidden sm:inline font-frutiger text-[14px] leading-6">
          {previousLabel}
        </span>
      </button>

      {/* Page numbers rail */}
      <div
        className={[
          // center; gap 24px desktop, 12px mobile; flex: 1 0 0
          'flex flex-1 justify-center items-center min-w-0',
          'gap-3 sm:gap-6',
          // allow horizontal scroll on very narrow screens; keep on one line
          'overflow-x-auto whitespace-nowrap scrollbar-thin scrollbar-thumb-transparent scrollbar-track-transparent',
        ].join(' ')}
      >
        {pages.map((item, idx) => {
          if (item === DOTS) {
            return (
              <span
                key={`dots-${idx}`}
                className="px-1 text-text-primary/70 select-none"
                aria-hidden
              >
                {DOTS}
              </span>
            );
          }

          const pageNum = item as number;
          const selected = pageNum === currentPage;

          return (
            // inside the map(...) loop in Pagination.tsx
            <button
              key={pageNum}
              type="button"
              aria-current={selected ? 'page' : undefined}
              onClick={() => go(pageNum)}
              className={[
                'group flex w-7 flex-col items-center justify-center px-0',
                // Text color base
                selected ? 'text-ocean-600' : 'text-text-primary',

                // Base underline for selected vs transparent for others
                selected ? 'border-b-2 border-ocean-600' : 'border-b-2 border-transparent',

                // Shared
                'rounded-sm sm:h-auto h-8 transition-colors duration-150 ease-out bg-white',
                'focus-visible:outline-none',

                selected
                  ? [
                      // Selected hover/press
                      'hover:bg-surfaceAction-secondary_hover hover:border-borderAction-secondary_hover',
                      'active:bg-surfaceAction-secondary_pressed active:border-borderAction-secondary_pressed',

                      // ✅ Selected FOCUS: full border + colors
                      'focus-visible:border-2',
                      'focus-visible:border-ocean-800',
                      'focus-visible:text-ocean-600',
                      'focus-visible:bg-white',
                    ].join(' ')
                  : [
                      // Unselected hover/press
                      'hover:bg-pagination-hover_bg active:bg-pagination-press_bg',
                      'hover:text-text-primary active:text-text-primary',
                      'rounded-md',

                      // ✅ Unselected FOCUS: full border + colors (restored)
                      'focus-visible:border-2',
                      'focus-visible:border-ocean-800',
                      'focus-visible:text-text-primary',
                      'focus-visible:bg-white',
                    ].join(' '),
              ].join(' ')}
            >
              <span className="font-frutiger text-[14px] leading-6">{pageNum}</span>
            </button>
          );
        })}
      </div>

      {/* Next */}
      <button
        type="button"
        onClick={() => canNext && go(currentPage + 1)}
        disabled={!canNext}
        className={[
          'flex pb-1 items-center justify-center gap-2',
          canNext ? 'text-ocean-600' : 'text-grayScale-400 cursor-not-allowed',
          'select-none',
        ].join(' ')}
      >
        {/* Hide label on mobile to save space */}
        <span className="hidden sm:inline font-frutiger text-[14px] leading-6">{nextLabel}</span>
        <span className="flex w-6 h-6 items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none">
            <path
              d="M14.43 5.93L20.5 12l-6.07 6.07"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3.5 12H20.33"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>
    </nav>
  );
}
