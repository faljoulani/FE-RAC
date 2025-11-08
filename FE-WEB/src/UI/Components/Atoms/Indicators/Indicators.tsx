import React, { JSX } from 'react';
import DotIndicator, { type DotState } from '../DotIndicator/DotIndicator';
import AnimatedLoaderLinear from '../AnimatedLoaderLinear/AnimatedLoaderLinear';

interface IndicatorsProps {
  current?: number; // zero-based active index
  onIndicatorClick?: (index: number) => void;
}

/**
 * Compose the Figma indicator variants into a 3x2 grid and add the linear loader.
 * Left column shows inactive variant; right column shows active variant for each row.
 */
const Indicators = ({ current = 0, onIndicatorClick }: IndicatorsProps): JSX.Element => {
  const rows: DotState[] = ['Default', 'Hover', 'Focus'];

  const loaderState = (cur: number) => {
    const r = cur % 5;
    if (r === 0) return 'Start' as const;
    if (r === 1) return 'Step 1' as const;
    if (r === 2) return 'Step 2' as const;
    if (r === 3) return 'Step 3' as const;
    return 'End' as const;
  };

  return (
    <div className="flex flex-col items-center p-6 bg-white">
      <div className="grid grid-cols-2 gap-x-6 gap-y-4 items-center">
        {rows.map((stateVal, rowIndex) => (
          <React.Fragment key={stateVal}>
            {/* left: inactive */}
            <button
              type="button"
              aria-label={`indicator-${stateVal}-inactive`}
              onClick={() => onIndicatorClick?.(rowIndex * 2)}
              className="p-0 bg-transparent border-0"
            >
              <DotIndicator active={false} state={stateVal} />
            </button>

            {/* right: active */}
            <button
              type="button"
              aria-label={`indicator-${stateVal}-active`}
              onClick={() => onIndicatorClick?.(rowIndex * 2 + 1)}
              className="p-0 bg-transparent border-0"
            >
              <DotIndicator active={true} state={stateVal} />
            </button>
          </React.Fragment>
        ))}
      </div>

      {/* Place an animated loader under the grid to demonstrate composition */}
      <div className="mt-4">
        <AnimatedLoaderLinear state={loaderState(current)} />
      </div>
    </div>
  );
};

export default Indicators;
