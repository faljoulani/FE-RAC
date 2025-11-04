// UI/Components/Atoms/ContentTabsList.tsx
import * as React from 'react';
import clsx from 'clsx';
import ContentItem from './ContentItem';

const TABS = [
  { label: 'Tab 1', content: 'Dummy text for Tab 1.' },
  { label: 'Tab 2', content: 'Placeholder content for Tab 2.' },
  { label: 'Tab 3', content: 'Sample copy for Tab 3.' },
  { label: 'Tab 4', content: 'Lorem ipsum for Tab 4.' },
  { label: 'Tab 5', content: 'Demo text for Tab 5.' },
];

export default function ContentTabsList() {
  const [active, setActive] = React.useState(0);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const max = TABS.length - 1;
    let next = active;

    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        next = active === max ? 0 : active + 1;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        next = active === 0 ? max : active - 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = max;
        break;
      default:
        return;
    }
    e.preventDefault();
    setActive(next);
  };

  return (
    <div className="w-full">
      {/* Tabs row (matches your container spec) */}
      <div
        role="tablist"
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        className={clsx(
          'flex w-[680px] items-start gap-0',
          'p-[var(--Spacing-Spacing-None,0)]',
          'border-[#A6C6E3] border[1px]'
        )}
      >
        {TABS.map((t, i) => (
          <ContentItem
            key={t.label}
            label={t.label}
            selected={i === active}
            role="tab"
            aria-selected={i === active}
            aria-controls={`content-tabpanel-${i}`}
            className="cursor-pointer"
            onClick={() => setActive(i)}
            tabIndex={0}
          />
        ))}
      </div>

      {/* Panel */}
      <div
        id={`content-tabpanel-${active}`}
        role="tabpanel"
        aria-labelledby={TABS[active].label}
        className="mt-4 text-text-secondary  "
      >
        {TABS[active].content}
      </div>
    </div>
  );
}
