import React from 'react';
import DotIndicator from '../DotIndicator/DotIndicator';
import AnimatedLoaderLinear from '../AnimatedLoaderLinear/AnimatedLoaderLinear';

type Props = {
  total?: number; // number of dots
  current?: number; // zero-based active index
  onIndicatorClick?: (index: number) => void;
  className?: string;
};

/**
 * IndicatorsPanel
 * - Simple, centered row of `DotIndicator` components with the
 *   `AnimatedLoaderLinear` shown underneath (centered). This is a small
 *   composition used by the pagination area in the design system.
 */
export default function IndicatorsPanel({
  total = 5,
  current = 0,
  onIndicatorClick,
  className = '',
}: Props) {
  const safeCurrent = Math.max(0, Math.min(total - 1, current));

  const loaderStateFromIndex = (i: number) => {
    const r = i % 5;
    if (r === 0) return 'Start' as const;
    if (r === 1) return 'Step 1' as const;
    if (r === 2) return 'Step 2' as const;
    if (r === 3) return 'Step 3' as const;
    return 'End' as const;
  };

  return (
    <div className={[`flex flex-col items-center`, className].join(' ')}>
      <div className="flex items-center justify-center gap-3">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`indicator-${i}`}
            onClick={() => onIndicatorClick?.(i)}
            className="p-0 bg-transparent border-0"
          >
            <DotIndicator active={i === safeCurrent} onPress={() => onIndicatorClick?.(i)} />
          </button>
        ))}
      </div>

      <div className="mt-3">
        <AnimatedLoaderLinear state={loaderStateFromIndex(safeCurrent)} />
      </div>
    </div>
  );
}
