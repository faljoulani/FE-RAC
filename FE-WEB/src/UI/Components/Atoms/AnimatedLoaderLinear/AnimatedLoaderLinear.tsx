import React from 'react';

export type LoaderState = 'Start' | 'Step 1' | 'Step 2' | 'Step 3' | 'End';

type Props = {
  state?: LoaderState;
  className?: string;
};

/**
 * Tailwind + SVG based loader.
 * Replaces image/mask-based implementation with a small circular progress arc.
 * - Start: 0% arc
 * - Step 1..3: 25/50/75% arc
 * - End: 100% arc
 */
export default function AnimatedLoaderLinear({ state = 'Start', className = '' }: Props) {
  // Circle geometry: radius 6 (viewBox 16x16), circumference = 2 * PI * r
  const r = 6;
  const circumference = 2 * Math.PI * r;

  const getProgress = (s: LoaderState) => {
    switch (s) {
      case 'Start':
        return 0;
      case 'Step 1':
        return 0.25;
      case 'Step 2':
        return 0.5;
      case 'Step 3':
        return 0.75;
      case 'End':
        return 1;
      default:
        return 0;
    }
  };

  const progress = getProgress(state);
  const dashoffset = Math.max(0, circumference * (1 - progress));

  return (
    <div className={`relative inline-block w-4 h-4 ${className}`} data-node-id="468:8562">
      <svg
        className="w-4 h-4 block"
        viewBox="0 0 16 16"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        {/* background circle */}
        <circle cx="8" cy="8" r="6" fill="#ffffff" stroke="#E6F6FC" strokeWidth="2" />

        {/* progress arc (rotated -90deg so it starts at top) */}
        <circle
          cx="8"
          cy="8"
          r="6"
          fill="none"
          stroke="#1F619B"
          strokeWidth="2"
          strokeLinecap="round"
          transform="rotate(-90 8 8)"
          strokeDasharray={circumference}
          strokeDashoffset={dashoffset}
        />
      </svg>

      {/* center small dot to mimic original visual */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white flex items-center justify-center">
        <div
          className={`w-1.5 h-1.5 rounded-full ${progress > 0 ? 'bg-[#1F619B]' : 'bg-[#1F619B]'}`}
        />
      </div>
    </div>
  );
}
