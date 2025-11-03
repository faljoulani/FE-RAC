// UI/Components/Atoms/Tabs/Tabs.tsx
import React, { useId, useMemo, useRef, useState } from 'react';
import { cn } from '../../../../lib/utils';
import TabItem from '../TabItem/TabItem';

export type Tab = {
  key: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  /** Per-tab direction override; falls back to Tabs' direction prop if not set */
  direction?: 'row' | 'col';
};

type TabsProps = {
  items: Tab[];
  /** Controlled index */
  value?: number;
  /** Uncontrolled initial index */
  defaultValue?: number;
  onChange?: (index: number) => void;
  className?: string;
  /** Direction for TabItem if a tab doesn't specify one (default 'row') */
  direction?: 'row' | 'col';
  /** When true, arrow keys move focus and also activate the tab (roving activation) */
  activateOnFocus?: boolean;
};

export default function Tabs({
  items,
  value,
  defaultValue = 0,
  onChange,
  className,
  direction = 'row',
  activateOnFocus = true,
}: TabsProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const activeIndex = isControlled ? (value as number) : internal;
  const setActive = (i: number) => {
    if (items[i]?.disabled) return;
    if (!isControlled) setInternal(i);
    onChange?.(i);
  };

  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (i: number) => {
    const el = tabRefs.current[i];
    if (el) el.focus();
  };

  const nextEnabled = (start: number, dir: 1 | -1) => {
    const n = items.length;
    let idx = start;
    for (let k = 0; k < n; k++) {
      idx = (idx + dir + n) % n;
      if (!items[idx]?.disabled) return idx;
    }
    return start;
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (e) => {
    const current = activeIndex;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const ni = nextEnabled(current, 1);
      focusTab(ni);
      if (activateOnFocus) setActive(ni);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const pi = nextEnabled(current, -1);
      focusTab(pi);
      if (activateOnFocus) setActive(pi);
    } else if (e.key === 'Home') {
      e.preventDefault();
      const first = items.findIndex((t) => !t.disabled);
      if (first >= 0) {
        focusTab(first);
        if (activateOnFocus) setActive(first);
      }
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = [...items].reverse().findIndex((t) => !t.disabled);
      if (last >= 0) {
        const idx = items.length - 1 - last;
        focusTab(idx);
        if (activateOnFocus) setActive(idx);
      }
    } else if (!activateOnFocus && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      const focused = tabRefs.current.findIndex((el) => el === document.activeElement);
      if (focused >= 0) setActive(focused);
    }
  };

  const ids = useMemo(
    () =>
      items.map((_, i) => ({
        tabId: `${baseId}-tab-${i}`,
        panelId: `${baseId}-panel-${i}`,
      })),
    [items, baseId]
  );

  return (
    <div className={cn('w-full', className)}>
      {/* Tablist */}
      <div
        role="tablist"
        aria-orientation="horizontal"
        onKeyDown={handleKeyDown}
        className="flex flex-wrap gap-2"
      >
        {items.map((t, i) => {
          const selected = i === activeIndex;
          return (
            <TabItem
              key={t.key}
              label={t.label}
              icon={t.icon}
              active={selected}
              disabled={t.disabled}
              direction={t.direction ?? direction}
              onClick={() => setActive(i)}
              className="min-w-[120px]"
              // pass proper aria links via props spread
              {...({
                id: ids[i].tabId,
                'aria-controls': ids[i].panelId,
                ref: (el: HTMLButtonElement | null) => (tabRefs.current[i] = el),
                tabIndex: selected ? 0 : -1,
              } as any)}
            />
          );
        })}
      </div>

      {/* Panels */}
      <div className="mt-4">
        {items.map((t, i) => {
          const selected = i === activeIndex;
          return (
            <div
              key={t.key}
              role="tabpanel"
              id={ids[i].panelId}
              aria-labelledby={ids[i].tabId}
              hidden={!selected}
              className={cn(
                'outline-none',
                // optional subtle panel bg—adjust/remove if not needed
                ''
              )}
            >
              {selected && (
                <div className="p-3 text-[var(--Colors-Text-Secondary,#4E504F)]">
                  {/* by default render label as content placeholder */}
                  <div className="font-frutiger text-[18px] leading-[28px]">{t.label} content</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
