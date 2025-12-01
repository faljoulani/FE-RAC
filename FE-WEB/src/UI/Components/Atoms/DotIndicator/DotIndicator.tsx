import React, { useState, useCallback } from 'react';

export type DotState = 'Default' | 'Hover' | 'Press' | 'Focus';

type Props = {
  active?: boolean; // filled (selected) vs outline
  // optional: simulate a runtime state (Hover/Press/Focus). If omitted, the
  // component uses native hover/active/focus styles and emits events.
  state?: DotState;
  onPress?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLButtonElement>) => void;
  onHover?: (isHovering: boolean) => void;
  className?: string;
};

/**
 * DotIndicator
 * - Renders the small circular indicator used in the design system.
 * - Supports runtime states (Default, Hover, Press, Focus) either via the
 *   `state` prop (for design previews) or via real user interaction.
 */
export default function DotIndicator({
  active = false,
  state,
  onPress,
  onFocus,
  onHover,
  className = '',
}: Props) {
  // Sizes and tokens (match design system)
  const outerBase = 'inline-flex items-center justify-center';
  const outerSize = 'w-3 h-3 rounded-full'; // 16px
  const inactiveSize = 'w-1.5 h-1.5'; // ~6px
  const innerActiveSmall = 'w-1 h-1 rounded-full bg-[var(--indicator-fill,#1F619B)]';
  const innerActive = 'w-1.5 h-1.5 rounded-full bg-[var(--indicator-fill,#1F619B)]';
  const inactiveDot = `rounded-full bg-[var(--indicator-fill,#A6A29F)] ${inactiveSize}`;

  const focusRing =
    'absolute -inset-0.5 rounded-full border-2 border-[var(--indicator-focus,#1F619B)]';

  // interactive tracking for native events (only used when caller doesn't
  // simulate via `state` prop)
  const [isHover, setHover] = useState(false);
  const [isPress, setPress] = useState(false);
  const [isFocus, setFocus] = useState(false);

  const handleMouseEnter = useCallback(() => {
    setHover(true);
    onHover?.(true);
  }, [onHover]);
  const handleMouseLeave = useCallback(() => {
    setHover(false);
    setPress(false);
    onHover?.(false);
  }, [onHover]);
  const handleMouseDown = useCallback(() => setPress(true), []);
  const handleMouseUp = useCallback(() => setPress(false), []);
  const handleFocus = useCallback(
    (e: React.FocusEvent<HTMLElement>) => {
      setFocus(true);
      // forward to consumer if they expect a button focus event
      onFocus?.(e as React.FocusEvent<HTMLButtonElement>);
    },
    [onFocus]
  );
  const handleBlur = useCallback(() => setFocus(false), []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLElement>) => {
    // show pressed visual on Space/Enter
    if (e.key === ' ' || e.key === 'Enter') {
      setPress(true);
    }
  }, []);

  const handleKeyUp = useCallback((e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      setPress(false);
    }
  }, []);

  const handleTouchStart = useCallback(() => setPress(true), []);
  const handleTouchEnd = useCallback(() => setPress(false), []);

  // If `state` prop is provided, it overrides live interaction state (used by
  // design preview grids). Otherwise we derive visual state from user events.
  // precedence: simulated `state` prop (preview) -> Press -> Focus -> Hover -> Default
  const visualState: DotState =
    state ?? (isPress ? 'Press' : isFocus ? 'Focus' : isHover ? 'Hover' : 'Default');

  // ActiveDot forwards any DOM event handlers so the component can show
  // hover/press/focus visuals even when rendered as a non-interactive element.
  const ActiveDot = ({
    pressed = false,
    ...rest
  }: { pressed?: boolean } & React.HTMLAttributes<HTMLDivElement>) => (
    <div
      className={`relative ${outerBase} ${outerSize} ${className} ${pressed ? 'scale-95' : ''}`}
      aria-hidden
      {...rest}
    >
      {/* Outer ring for active visual (matches Figma active outer ring) */}
      <div className="absolute -inset-0.5 rounded-full border-2 border-[var(--indicator-outer,#1F619B)]" />
      <div className="w-[62%] h-[62%] rounded-full bg-white flex items-center justify-center">
        <div className={innerActive} />
      </div>
    </div>
  );

  // Render focus state (with ring)
  if (visualState === 'Focus') {
    if (active) {
      return (
        <div
          className={`relative ${outerBase} ${outerSize} ${className}`}
          data-node-id="497:10973"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className={focusRing} />
          <div className="relative w-full h-full flex items-center justify-center">
            <div className="w-[62%] h-[62%] rounded-full bg-white flex items-center justify-center">
              <div className={innerActive} />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        className={`relative inline-flex items-center ${className}`}
        data-node-id="497:10970"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className={`${inactiveSize}`}>
          <div className={inactiveDot} />
        </div>
        <div className={focusRing} />
      </div>
    );
  }

  // If caller passed onPress or onFocus/onHover we'll render a native button so
  // keyboard and pointer interactions are handled accessibly. Otherwise just a
  // presentational element that can be simulated via `state`.
  const interactive = Boolean(onPress || onFocus || onHover);

  // Press state: when active or simulated press
  if (visualState === 'Press') {
    if (active)
      return (
        <ActiveDot
          pressed
          data-node-id="497:10967"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        />
      );

    const content = (
      <div
        className={`${className} inline-block`}
        data-node-id="497:10965"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Pressed visual: show full-color small dot and slight scale */}
        <div className={`${inactiveSize}`}>
          <div className={`${innerActiveSmall} scale-95`} />
        </div>
      </div>
    );

    if (onPress) {
      return (
        <button
          type="button"
          onClick={onPress}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="p-0 bg-transparent border-0"
          aria-pressed={active}
        >
          {content}
        </button>
      );
    }

    return content;
  }

  // Hover state
  if (visualState === 'Hover') {
    if (active)
      return (
        <ActiveDot
          data-node-id="497:10965"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        />
      );

    const content = (
      <div
        className={`${className} inline-block`}
        data-node-id="497:10962"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Hover visual: small filled dot */}
        <div className={`${inactiveSize}`}>
          <div className={`${innerActiveSmall}`} />
        </div>
      </div>
    );

    if (onPress) {
      return (
        <button
          type="button"
          onClick={onPress}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="p-0 bg-transparent border-0"
          aria-pressed={active}
        >
          {content}
        </button>
      );
    }

    return content;
  }

  // Default state
  if (active)
    return (
      <ActiveDot
        data-node-id="497:10957"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      />
    );

  const defaultContent = (
    <div className={`${className} inline-block`} data-node-id="497:10955">
      <div className={inactiveDot} />
    </div>
  );

  // if (interactive) {
  //   return (
  //     <button
  //       type="button"
  //       onClick={onPress}
  //       onMouseEnter={handleMouseEnter}
  //       onMouseLeave={handleMouseLeave}
  //       onMouseDown={handleMouseDown}
  //       onMouseUp={handleMouseUp}
  //       onFocus={handleFocus}
  //       onBlur={handleBlur}
  //       onKeyDown={handleKeyDown}
  //       onKeyUp={handleKeyUp}
  //       onTouchStart={handleTouchStart}
  //       onTouchEnd={handleTouchEnd}
  //       className="p-0 bg-transparent border-0"
  //       aria-pressed={active}
  //     >
  //       {defaultContent}
  //     </button>
  //   );
  // }

  return defaultContent;
}
